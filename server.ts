import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import http from 'http';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { GoogleGenAI, type GenerateContentResponse } from '@google/genai';
import { WebSocket, WebSocketServer } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SOLE_TEACHER_EMAIL = 'kartavyapal251@gmail.com';

const app = express();
const PORT = Number(process.env.PORT || 3000);

const VIDEOS_DIR = path.resolve(__dirname, 'public/videos');
const COURSE_MEDIA_DIR = path.resolve(__dirname, 'public/course-media');
const TEMP_AI_DIR = path.resolve(__dirname, 'public/.tmp-ai-uploads');

for (const dir of [VIDEOS_DIR, COURSE_MEDIA_DIR, TEMP_AI_DIR]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface FirebaseAppletConfig {
  projectId: string;
  apiKey: string;
  firestoreDatabaseId: string;
}

function getFirebaseAppletConfig(): FirebaseAppletConfig {
  try {
    const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
    const raw = fs.readFileSync(configPath, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<FirebaseAppletConfig>;
    return {
      projectId: parsed.projectId || '',
      apiKey: parsed.apiKey || '',
      firestoreDatabaseId: parsed.firestoreDatabaseId || '(default)',
    };
  } catch {
    return { projectId: '', apiKey: '', firestoreDatabaseId: '(default)' };
  }
}

async function fetchActiveTeacherFromFirestore(
  idToken: string,
  config: FirebaseAppletConfig
): Promise<{
  teacherEmail: string;
  teacherName: string;
  teacherEmails: string[];
}> {
  const fallback = {
    teacherEmail: SOLE_TEACHER_EMAIL,
    teacherName: 'Kartavya Pal',
    teacherEmails: [SOLE_TEACHER_EMAIL],
  };
  if (!config.projectId) return fallback;

  try {
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      config.projectId
    )}/databases/${encodeURIComponent(
      config.firestoreDatabaseId
    )}/documents/courseSettings/teacherRole`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${idToken}` },
    });
    if (res.status === 404 || !res.ok) {
      return fallback;
    }
    const docData = (await res.json()) as {
      fields?: {
        teacherEmail?: { stringValue?: string };
        teacherName?: { stringValue?: string };
        teacherEmails?: {
          arrayValue?: { values?: Array<{ stringValue?: string }> };
        };
      };
    };
    const emailsSet = new Set<string>([SOLE_TEACHER_EMAIL]);
    const listValues = docData.fields?.teacherEmails?.arrayValue?.values || [];
    for (const item of listValues) {
      const cleaned = (item.stringValue || '').trim().toLowerCase();
      if (cleaned && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
        emailsSet.add(cleaned);
      }
    }
    const name = (docData.fields?.teacherName?.stringValue || '').trim();
    return {
      teacherEmail: SOLE_TEACHER_EMAIL,
      teacherName: name || 'Kartavya Pal',
      teacherEmails: Array.from(emailsSet),
    };
  } catch {
    return fallback;
  }
}

async function verifyTeacherIdToken(
  token: string
): Promise<{ ok: boolean; status: number; error?: string; name?: string }> {
  if (!token) {
    return { ok: false, status: 401, error: 'Authentication required.' };
  }
  const fbConfig = getFirebaseAppletConfig();
  if (!fbConfig.apiKey) {
    return {
      ok: false,
      status: 500,
      error: 'Firebase configuration missing on server.',
    };
  }
  try {
    const verifyRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(fbConfig.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken: token }),
      }
    );
    if (!verifyRes.ok) {
      return { ok: false, status: 401, error: 'Invalid authentication token.' };
    }
    const payload = (await verifyRes.json()) as {
      users?: Array<{
        email?: string;
        emailVerified?: boolean;
        displayName?: string;
      }>;
    };
    const user = payload.users?.[0];
    if (!user || user.emailVerified !== true || !user.email) {
      return {
        ok: false,
        status: 403,
        error: 'Verified Google sign-in is required for teacher actions.',
      };
    }

    const activeTeacher = await fetchActiveTeacherFromFirestore(token, fbConfig);
    const normalizedEmail = user.email.trim().toLowerCase();
    if (!activeTeacher.teacherEmails.includes(normalizedEmail)) {
      return {
        ok: false,
        status: 403,
        error: 'Only an active course teacher can perform this action.',
      };
    }
    return {
      ok: true,
      status: 200,
      name: user.displayName || activeTeacher.teacherName || 'Course Teacher',
    };
  } catch {
    return {
      ok: false,
      status: 500,
      error: 'Unable to verify teacher credentials.',
    };
  }
}

async function requireTeacherAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : '';
  const result = await verifyTeacherIdToken(token);
  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }
  return next();
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, COURSE_MEDIA_DIR);
  },
  filename: (_req, file, cb) => {
    const mime = (file.mimetype || '').toLowerCase();
    let ext = '.mp4';
    if (mime === 'video/webm') ext = '.webm';
    else if (mime === 'video/quicktime') ext = '.mov';
    const id = crypto.randomBytes(12).toString('hex');
    cb(null, `lecture_${Date.now()}_${id}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 60 * 1024 * 1024, // 60 MB max
  },
  fileFilter: (_req, file, cb) => {
    const mime = (file.mimetype || '').toLowerCase();
    if (
      mime === 'video/mp4' ||
      mime === 'video/webm' ||
      mime === 'video/quicktime' ||
      mime.startsWith('video/')
    ) {
      cb(null, true);
    } else {
      cb(new Error('Only .mp4, .webm, or .mov video files are supported.'));
    }
  },
});

const tempAiUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, TEMP_AI_DIR);
    },
    filename: (_req, file, cb) => {
      const mime = (file.mimetype || '').toLowerCase();
      let ext = '.mp4';
      if (mime === 'video/webm') ext = '.webm';
      else if (mime === 'video/quicktime') ext = '.mov';
      const id = crypto.randomBytes(8).toString('hex');
      cb(null, `ai_tmp_${Date.now()}_${id}${ext}`);
    },
  }),
  limits: {
    fileSize: 60 * 1024 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    const mime = (file.mimetype || '').toLowerCase();
    if (mime.startsWith('video/')) {
      cb(null, true);
    } else {
      cb(new Error('Only video files are supported for AI note generation.'));
    }
  },
});

function resolveConfinedVideoFile(rawVideoPath: string): {
  filePath: string;
  mimeType: string;
} | null {
  const clean = rawVideoPath.trim().split('?')[0];
  let resolved: string | null = null;

  if (clean.startsWith('/videos/')) {
    const candidate = path.resolve(VIDEOS_DIR, clean.slice('/videos/'.length));
    if (candidate.startsWith(VIDEOS_DIR + path.sep)) {
      resolved = candidate;
    }
  } else if (clean.startsWith('/course-media/')) {
    const candidate = path.resolve(
      COURSE_MEDIA_DIR,
      clean.slice('/course-media/'.length)
    );
    if (candidate.startsWith(COURSE_MEDIA_DIR + path.sep)) {
      resolved = candidate;
    }
  }

  if (!resolved || !fs.existsSync(resolved)) {
    return null;
  }
  const stat = fs.statSync(resolved);
  if (!stat.isFile()) {
    return null;
  }

  const ext = path.extname(resolved).toLowerCase();
  let mimeType = 'video/mp4';
  if (ext === '.webm') mimeType = 'video/webm';
  else if (ext === '.mov') mimeType = 'video/quicktime';

  return { filePath: resolved, mimeType };
}

const PRIMARY_NOTES_MODEL = 'gemini-4-hydrogen';
const FALLBACK_NOTES_MODEL = 'gemini-3.1-flash-lite';

function sleepMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseGeminiErrorDetails(err: unknown): {
  code?: number;
  statusText?: string;
  message: string;
} {
  const rawMessage =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
      ? err
      : 'Unable to analyze video and generate notes right now.';

  const errAny = err as { status?: number; code?: number } | null;
  let code = typeof errAny?.status === 'number'
    ? errAny.status
    : typeof errAny?.code === 'number'
    ? errAny.code
    : undefined;
  let statusText: string | undefined;
  let message = rawMessage;

  const trimmed = rawMessage.trim();
  const jsonStart = trimmed.indexOf('{');
  if (jsonStart >= 0) {
    try {
      const parsed = JSON.parse(trimmed.slice(jsonStart)) as {
        error?: { code?: number; message?: string; status?: string };
      };
      if (parsed?.error) {
        if (typeof parsed.error.code === 'number') code = parsed.error.code;
        if (typeof parsed.error.status === 'string') statusText = parsed.error.status;
        if (typeof parsed.error.message === 'string' && parsed.error.message.trim()) {
          message = parsed.error.message.trim();
        }
      }
    } catch {
      // Keep rawMessage when not JSON
    }
  }

  return { code, statusText, message };
}

function isTransientGeminiError(err: unknown): boolean {
  const details = parseGeminiErrorDetails(err);
  if (
    details.code === 429 ||
    details.code === 500 ||
    details.code === 502 ||
    details.code === 503 ||
    details.code === 504
  ) {
    return true;
  }
  const combined = `${details.statusText || ''} ${details.message}`.toUpperCase();
  return (
    combined.includes('UNAVAILABLE') ||
    combined.includes('HIGH DEMAND') ||
    combined.includes('OVERLOADED') ||
    combined.includes('RESOURCE_EXHAUSTED') ||
    combined.includes('TRY AGAIN LATER') ||
    combined.includes('INTERNAL') ||
    combined.includes('ETIMEDOUT') ||
    combined.includes('ECONNRESET') ||
    combined.includes('FETCH FAILED')
  );
}

function formatReadableGeminiHttpError(err: unknown): {
  status: number;
  error: string;
} {
  const details = parseGeminiErrorDetails(err);
  const combined = `${details.statusText || ''} ${details.message}`.toUpperCase();

  if (
    details.code === 403 ||
    combined.includes('API KEY') ||
    combined.includes('PERMISSION_DENIED') ||
    combined.includes('API_KEY_INVALID')
  ) {
    return {
      status: 403,
      error:
        'Gemini API key permission issue. Please check your GEMINI_API_KEY in Settings > Secrets.',
    };
  }

  if (details.code === 429 || combined.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      error:
        'AI rate limit reached right now. Please wait a few seconds and try again.',
    };
  }

  if (
    details.code === 503 ||
    combined.includes('UNAVAILABLE') ||
    combined.includes('HIGH DEMAND') ||
    combined.includes('OVERLOADED')
  ) {
    return {
      status: 503,
      error:
        'AI model is temporarily experiencing high demand. We retried automatically—please wait a few seconds and click Retry.',
    };
  }

  return {
    status:
      details.code && details.code >= 400 && details.code < 600
        ? details.code
        : 500,
    error: details.message,
  };
}

async function generateContentWithRetryAndFallback(
  ai: GoogleGenAI,
  buildRequest: (model: string) => Parameters<GoogleGenAI['models']['generateContent']>[0]
): Promise<GenerateContentResponse> {
  const modelPlan = [
    { model: PRIMARY_NOTES_MODEL, maxAttempts: 3 },
    { model: FALLBACK_NOTES_MODEL, maxAttempts: 2 },
  ];

  let lastError: unknown;

  for (const plan of modelPlan) {
    for (let attempt = 1; attempt <= plan.maxAttempts; attempt += 1) {
      try {
        return await ai.models.generateContent(buildRequest(plan.model));
      } catch (err: unknown) {
        lastError = err;
        if (!isTransientGeminiError(err)) {
          throw err;
        }
        const isLastAttemptForModel = attempt === plan.maxAttempts;
        if (!isLastAttemptForModel) {
          const jitter = Math.floor(Math.random() * 350);
          const delayMs = 900 * Math.pow(2, attempt - 1) + jitter;
          await sleepMs(delayMs);
        } else {
          await sleepMs(450);
        }
      }
    }
  }

  throw lastError;
}

async function generateNotesFromLocalVideoFile(
  ai: GoogleGenAI,
  filePath: string,
  mimeType: string,
  promptText: string,
  systemInstruction: string
): Promise<string> {
  const sizeBytes = fs.statSync(filePath).size;

  // Use inlineData for files <= 15 MB for fast zero-poll generation
  if (sizeBytes <= 15 * 1024 * 1024) {
    const base64Data = fs.readFileSync(filePath).toString('base64');
    const response = await generateContentWithRetryAndFallback(ai, (model) => ({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType,
              data: base64Data,
            },
          },
          { text: promptText },
        ],
      },
      config: {
        systemInstruction,
      },
    }));
    return (response.text || '').trim();
  }

  // Use Gemini Files API for larger video files (15 MB - 60 MB)
  const uploaded = await ai.files.upload({
    file: filePath,
    config: { mimeType },
  });

  try {
    let activeFile = uploaded;
    const deadline = Date.now() + 90_000;
    while (activeFile.state === 'PROCESSING' && Date.now() < deadline) {
      await new Promise((r) => setTimeout(r, 2000));
      if (!activeFile.name) break;
      activeFile = await ai.files.get({ name: activeFile.name });
    }

    if (activeFile.state !== 'ACTIVE' || !activeFile.uri) {
      throw new Error('Video processing timed out before generating notes.');
    }

    const response = await generateContentWithRetryAndFallback(ai, (model) => ({
      model,
      contents: {
        parts: [
          {
            fileData: {
              fileUri: activeFile.uri!,
              mimeType,
            },
          },
          { text: promptText },
        ],
      },
      config: {
        systemInstruction,
      },
    }));

    return (response.text || '').trim();
  } finally {
    if (uploaded.name) {
      await ai.files.delete({ name: uploaded.name }).catch(() => {});
    }
  }
}

app.use(express.json({ limit: '10mb' }));
app.use('/videos', express.static(VIDEOS_DIR));
app.use('/course-media', express.static(COURSE_MEDIA_DIR));

app.post('/api/upload-video', requireTeacherAuth, (req, res) => {
  upload.single('video')(req, res, (err: unknown) => {
    if (err) {
      const message =
        err instanceof Error ? err.message : 'Video upload failed.';
      return res.status(400).json({ error: message });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No video file was provided.' });
    }
    return res.json({
      mediaUrl: `/course-media/${req.file.filename}`,
      sizeBytes: req.file.size,
    });
  });
});

app.post('/api/generate-video-notes', (req, res) => {
  tempAiUpload.single('video')(req, res, async (uploadErr: unknown) => {
    const tempFilePath = req.file?.path;
    try {
      if (uploadErr) {
        const message =
          uploadErr instanceof Error
            ? uploadErr.message
            : 'Invalid video upload.';
        return res.status(400).json({ error: message });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'AI notes service requires a GEMINI_API_KEY configured in Settings > Secrets.',
        });
      }

      const body = (req.body || {}) as {
        title?: string;
        subtitle?: string;
        topicContext?: string;
        videoPath?: string;
        mediaKey?: string;
      };

      const title = String(body.title || 'Course Lecture').slice(0, 200);
      const subtitle = String(body.subtitle || '').slice(0, 300);
      const topicContext = String(body.topicContext || '').slice(0, 1000);
      const videoPath = String(body.videoPath || '').slice(0, 500);
      const mediaKey = String(body.mediaKey || '').trim();

      const systemInstruction =
        'You are an academic study assistant. Watch and listen carefully to the provided lecture video and write clear, accurate, structured study notes directly from what is shown and explained in the video. Include sections for Lecture Summary, Key Concepts Explained, Step-by-Step Takeaways, and Important Terms/Formulas if shown. Keep notes concise, well-formatted, under 7,000 characters, and do not mention external websites or video hosting URLs.';

      const promptText = `Watch this lecture video carefully and create comprehensive student study notes for the lecture titled "${title}".${
        subtitle ? ` Subtitle: ${subtitle}.` : ''
      }${topicContext ? ` Context: ${topicContext}` : ''}`;

      let notesText = '';

      if (tempFilePath) {
        const mime = (req.file?.mimetype || 'video/mp4').toLowerCase();
        notesText = await generateNotesFromLocalVideoFile(
          ai,
          tempFilePath,
          mime,
          promptText,
          systemInstruction
        );
      } else if (videoPath) {
        const confined = resolveConfinedVideoFile(videoPath);
        if (!confined) {
          return res.status(404).json({
            error: 'Lecture video file could not be located on the server.',
          });
        }
        notesText = await generateNotesFromLocalVideoFile(
          ai,
          confined.filePath,
          confined.mimeType,
          promptText,
          systemInstruction
        );
      } else if (/^[a-zA-Z0-9_\-]{11}$/.test(mediaKey)) {
        const response = await generateContentWithRetryAndFallback(
          ai,
          (model) => ({
            model,
            contents: {
              parts: [
                {
                  fileData: {
                    fileUri: `https://www.youtube.com/watch?v=${mediaKey}`,
                  },
                },
                { text: promptText },
              ],
            },
            config: {
              systemInstruction,
            },
          })
        );
        notesText = (response.text || '').trim();
      } else {
        return res.status(400).json({
          error:
            'No readable video file or stream was attached for AI note generation.',
        });
      }

      if (!notesText) {
        return res.status(502).json({
          error: 'AI did not return any notes for this video. Please try again.',
        });
      }

      return res.json({
        notes: notesText.slice(0, 9500),
      });
    } catch (err: unknown) {
      console.error('AI video notes generation error:', err);
      const formatted = formatReadableGeminiHttpError(err);
      return res.status(formatted.status).json({ error: formatted.error });
    } finally {
      if (tempFilePath && fs.existsSync(tempFilePath)) {
        fs.unlink(tempFilePath, () => {});
      }
    }
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

interface LiveRoomClient {
  clientId: string;
  ws: WebSocket;
  name: string;
  role: 'teacher' | 'student';
}

interface LiveChatMessage {
  id: string;
  senderName: string;
  senderRole: 'teacher' | 'student';
  text: string;
  timestamp: string;
}

interface LiveRoomState {
  roomId: string;
  hostClientId: string | null;
  isHostLive: boolean;
  chatEnabled: boolean;
  hostName: string;
  clients: Map<string, LiveRoomClient>;
  chatHistory: LiveChatMessage[];
}

const liveRooms = new Map<string, LiveRoomState>();

function getOrCreateRoom(roomId: string): LiveRoomState {
  let room = liveRooms.get(roomId);
  if (!room) {
    room = {
      roomId,
      hostClientId: null,
      isHostLive: false,
      chatEnabled: true,
      hostName: 'Kartavya Pal',
      clients: new Map(),
      chatHistory: [],
    };
    liveRooms.set(roomId, room);
  }
  return room;
}

function sendWsJson(ws: WebSocket, payload: unknown) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

function broadcastToRoom(room: LiveRoomState, payload: unknown, excludeId?: string) {
  const encoded = JSON.stringify(payload);
  for (const client of room.clients.values()) {
    if (excludeId && client.clientId === excludeId) continue;
    if (client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(encoded);
    }
  }
}

function getStudentCount(room: LiveRoomState): number {
  let count = 0;
  for (const c of room.clients.values()) {
    if (c.clientId !== room.hostClientId) count += 1;
  }
  return count;
}

function setupLiveWebSocket(server: http.Server) {
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request, socket, head) => {
    const pathname = (request.url || '').split('?')[0];
    if (pathname === '/ws/live') {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    }
  });

  wss.on('connection', (ws) => {
    const clientId = crypto.randomBytes(8).toString('hex');
    let joinedRoomId: string | null = null;

    const cleanupFromRoom = () => {
      if (!joinedRoomId) return;
      const room = liveRooms.get(joinedRoomId);
      if (!room) return;
      room.clients.delete(clientId);

      if (room.hostClientId === clientId) {
        room.hostClientId = null;
        room.isHostLive = false;
        broadcastToRoom(room, { type: 'host:live-ended' });
      } else if (room.hostClientId) {
        const host = room.clients.get(room.hostClientId);
        if (host) {
          sendWsJson(host.ws, {
            type: 'peer:student-left',
            studentClientId: clientId,
          });
        }
      }

      broadcastToRoom(room, {
        type: 'presence:update',
        viewerCount: getStudentCount(room),
      });

      if (room.clients.size === 0 && !room.isHostLive && room.chatHistory.length === 0) {
        liveRooms.delete(joinedRoomId);
      }
      joinedRoomId = null;
    };

    ws.on('message', async (rawData) => {
      let msg: Record<string, unknown>;
      try {
        msg = JSON.parse(String(rawData)) as Record<string, unknown>;
      } catch {
        return;
      }

      const type = typeof msg.type === 'string' ? msg.type : '';

      if (type === 'room:join') {
        const rawRoomId = typeof msg.roomId === 'string' ? msg.roomId.trim() : '';
        if (!/^[a-zA-Z0-9_\-]{1,128}$/.test(rawRoomId)) {
          sendWsJson(ws, { type: 'room:error', error: 'Invalid live class room ID.' });
          return;
        }
        if (joinedRoomId && joinedRoomId !== rawRoomId) {
          cleanupFromRoom();
        }
        joinedRoomId = rawRoomId;
        const room = getOrCreateRoom(rawRoomId);
        const displayName =
          (typeof msg.name === 'string' ? msg.name.trim() : '').slice(0, 80) ||
          'Student';

        let joinedRole: 'teacher' | 'student' = 'student';
        if (typeof msg.idToken === 'string' && msg.idToken.trim()) {
          const authCheck = await verifyTeacherIdToken(msg.idToken.trim());
          if (authCheck.ok) {
            joinedRole = 'teacher';
          }
        }

        room.clients.set(clientId, {
          clientId,
          ws,
          name: displayName,
          role: joinedRole,
        });

        sendWsJson(ws, {
          type: 'room:state',
          clientId,
          roomId: rawRoomId,
          isHostLive: room.isHostLive,
          chatEnabled: room.chatEnabled,
          hostName: room.hostName,
          viewerCount: getStudentCount(room),
          chatHistory: room.chatHistory,
        });

        broadcastToRoom(room, {
          type: 'presence:update',
          viewerCount: getStudentCount(room),
        });

        if (room.isHostLive && room.hostClientId && room.hostClientId !== clientId) {
          const host = room.clients.get(room.hostClientId);
          if (host) {
            sendWsJson(host.ws, {
              type: 'peer:student-joined',
              studentClientId: clientId,
              studentName: displayName,
            });
          }
        }
        return;
      }

      if (!joinedRoomId) return;
      const room = liveRooms.get(joinedRoomId);
      if (!room) return;
      const client = room.clients.get(clientId);
      if (!client) return;

      if (type === 'host:start') {
        const idToken = typeof msg.idToken === 'string' ? msg.idToken : '';
        const authCheck = await verifyTeacherIdToken(idToken);
        if (!authCheck.ok) {
          sendWsJson(ws, {
            type: 'room:error',
            error: authCheck.error || 'Teacher verification failed.',
          });
          return;
        }

        const hostName =
          (typeof msg.hostName === 'string' ? msg.hostName.trim() : '').slice(0, 80) ||
          authCheck.name ||
          'Kartavya Pal';

        client.role = 'teacher';
        client.name = hostName;
        room.hostClientId = clientId;
        room.hostName = hostName;
        room.isHostLive = true;

        broadcastToRoom(room, {
          type: 'host:live-started',
          hostName: room.hostName,
          viewerCount: getStudentCount(room),
        });

        const waitingStudents: Array<{ studentClientId: string; studentName: string }> = [];
        for (const c of room.clients.values()) {
          if (c.clientId !== clientId) {
            waitingStudents.push({
              studentClientId: c.clientId,
              studentName: c.name,
            });
          }
        }
        sendWsJson(ws, {
          type: 'host:peer-list',
          students: waitingStudents,
        });
        return;
      }

      if (type === 'host:stop') {
        if (room.hostClientId !== clientId) return;
        room.hostClientId = null;
        room.isHostLive = false;
        broadcastToRoom(room, { type: 'host:live-ended' });
        return;
      }

      if (type === 'rtc:offer') {
        if (room.hostClientId !== clientId) return;
        const targetId = typeof msg.targetClientId === 'string' ? msg.targetClientId : '';
        const target = room.clients.get(targetId);
        if (target && msg.sdp) {
          sendWsJson(target.ws, {
            type: 'rtc:offer',
            fromClientId: clientId,
            sdp: msg.sdp,
          });
        }
        return;
      }

      if (type === 'rtc:answer') {
        const targetId = typeof msg.targetClientId === 'string' ? msg.targetClientId : '';
        if (!room.hostClientId || targetId !== room.hostClientId) return;
        const host = room.clients.get(room.hostClientId);
        if (host && msg.sdp) {
          sendWsJson(host.ws, {
            type: 'rtc:answer',
            fromClientId: clientId,
            sdp: msg.sdp,
          });
        }
        return;
      }

      if (type === 'rtc:ice') {
        const targetId = typeof msg.targetClientId === 'string' ? msg.targetClientId : '';
        const target = room.clients.get(targetId);
        if (target && msg.candidate) {
          sendWsJson(target.ws, {
            type: 'rtc:ice',
            fromClientId: clientId,
            candidate: msg.candidate,
          });
        }
        return;
      }

      if (type === 'chat:toggle') {
        let allowed = client.role === 'teacher' || room.hostClientId === clientId;
        if (!allowed && typeof msg.idToken === 'string' && msg.idToken.trim()) {
          const authCheck = await verifyTeacherIdToken(msg.idToken.trim());
          if (authCheck.ok) {
            client.role = 'teacher';
            allowed = true;
          }
        }
        if (!allowed) {
          sendWsJson(ws, {
            type: 'room:error',
            error: 'Only the course teacher can enable or pause live chat.',
          });
          return;
        }
        room.chatEnabled =
          typeof msg.enabled === 'boolean' ? msg.enabled : !room.chatEnabled;
        broadcastToRoom(room, {
          type: 'chat:status',
          chatEnabled: room.chatEnabled,
        });
        return;
      }

      if (type === 'chat:send') {
        const isTeacherClient =
          client.role === 'teacher' || room.hostClientId === clientId;
        if (!room.chatEnabled && !isTeacherClient) {
          sendWsJson(ws, {
            type: 'room:error',
            error: 'Live chat is currently paused by the teacher.',
          });
          return;
        }
        const text = (typeof msg.text === 'string' ? msg.text.trim() : '').slice(0, 500);
        if (!text) return;
        const chatMsg: LiveChatMessage = {
          id: `msg_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`,
          senderName: client.name,
          senderRole: isTeacherClient ? 'teacher' : 'student',
          text,
          timestamp: new Date().toISOString(),
        };
        room.chatHistory.push(chatMsg);
        if (room.chatHistory.length > 80) {
          room.chatHistory.shift();
        }
        broadcastToRoom(room, { type: 'chat:message', message: chatMsg });
      }
    });

    ws.on('close', cleanupFromRoom);
    ws.on('error', cleanupFromRoom);
  });
}

async function startServer() {
  const server = http.createServer(app);
  setupLiveWebSocket(server);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: {
          server,
          path: '/__vite_hmr',
        },
        ...(process.env.DISABLE_HMR === 'true' ? { watch: null } : {}),
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Gyana Pulse server running at http://localhost:${PORT}`);
  });
}

startServer();
