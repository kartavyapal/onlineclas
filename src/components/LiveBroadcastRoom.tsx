import React, { useCallback, useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Camera,
  CameraOff,
  MessageSquare,
  MessageSquareOff,
  Mic,
  MicOff,
  MonitorUp,
  Radio,
  Send,
  Square,
  Users,
  Video,
  Volume2,
} from 'lucide-react';
import { LiveClassStreamType } from '../types/course';
import { StreamVideoPlayer } from './StreamVideoPlayer';
import { extractExternalMediaKey } from '../services/courseSync';

interface LiveChatMessage {
  id: string;
  senderName: string;
  senderRole: 'teacher' | 'student';
  text: string;
  timestamp: string;
}

interface LiveBroadcastRoomProps {
  classId: string;
  classTitle: string;
  streamType: LiveClassStreamType;
  mediaKey?: string;
  streamUrl?: string;
  isTeacher: boolean;
  activeTeacherName?: string;
  currentUser: User | null;
  viewerName: string;
  onBroadcastStateChange?: (isLive: boolean) => void;
}

const RTC_CONFIG: RTCConfiguration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
};

function getWebSocketUrl(): string {
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${protocol}//${window.location.host}/ws/live`;
}

function isDirectVideoFileUrl(url: string): boolean {
  const clean = url.split('?')[0].toLowerCase();
  return (
    clean.endsWith('.mp4') ||
    clean.endsWith('.webm') ||
    clean.endsWith('.mov') ||
    clean.endsWith('.m3u8')
  );
}

export const LiveBroadcastRoom: React.FC<LiveBroadcastRoomProps> = ({
  classId,
  classTitle,
  streamType,
  mediaKey,
  streamUrl,
  isTeacher,
  activeTeacherName = 'Course Teacher',
  currentUser,
  viewerName,
  onBroadcastStateChange,
}) => {
  const [wsConnected, setWsConnected] = useState(false);
  const [isHostLive, setIsHostLive] = useState(false);
  const [chatEnabled, setChatEnabled] = useState(true);
  const [hostName, setHostName] = useState(activeTeacherName);
  const [viewerCount, setViewerCount] = useState(0);
  const [chatMessages, setChatMessages] = useState<LiveChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [roomError, setRoomError] = useState<string | null>(null);

  // Teacher local studio state
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [micEnabled, setMicEnabled] = useState(true);
  const [camEnabled, setCamEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [needsAudioUnmute, setNeedsAudioUnmute] = useState(false);

  const wsRef = useRef<WebSocket | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const hostPeersRef = useRef<Map<string, RTCPeerConnection>>(new Map());
  const studentPeerRef = useRef<RTCPeerConnection | null>(null);
  const isBroadcastingRef = useRef(false);
  const micEnabledRef = useRef(true);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  isBroadcastingRef.current = isBroadcasting;
  micEnabledRef.current = micEnabled;

  const sendWs = useCallback((payload: unknown) => {
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
    }
  }, []);

  const closeAllPeers = useCallback(() => {
    for (const pc of hostPeersRef.current.values()) {
      pc.close();
    }
    hostPeersRef.current.clear();
    if (studentPeerRef.current) {
      studentPeerRef.current.close();
      studentPeerRef.current = null;
    }
  }, []);

  const stopLocalMedia = useCallback(() => {
    if (localStreamRef.current) {
      for (const track of localStreamRef.current.getTracks()) {
        track.stop();
      }
      localStreamRef.current = null;
    }
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = null;
    }
    setIsBroadcasting(false);
    setIsScreenSharing(false);
  }, []);

  const createOfferForStudent = useCallback(
    async (studentClientId: string) => {
      const stream = localStreamRef.current;
      if (!stream) return;

      const existing = hostPeersRef.current.get(studentClientId);
      if (existing) {
        existing.close();
      }

      const pc = new RTCPeerConnection(RTC_CONFIG);
      hostPeersRef.current.set(studentClientId, pc);

      for (const track of stream.getTracks()) {
        pc.addTrack(track, stream);
      }

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          sendWs({
            type: 'rtc:ice',
            targetClientId: studentClientId,
            candidate: event.candidate.toJSON(),
          });
        }
      };

      pc.onconnectionstatechange = () => {
        if (
          pc.connectionState === 'failed' ||
          pc.connectionState === 'closed'
        ) {
          pc.close();
          if (hostPeersRef.current.get(studentClientId) === pc) {
            hostPeersRef.current.delete(studentClientId);
          }
        }
      };

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      sendWs({
        type: 'rtc:offer',
        targetClientId: studentClientId,
        sdp: offer,
      });
    },
    [sendWs]
  );

  // WebSocket Room Connection (active for ALL live class types so chat always works)
  useEffect(() => {
    let closedByEffect = false;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let attempt = 0;

    const connect = () => {
      if (closedByEffect) return;
      const ws = new WebSocket(getWebSocketUrl());
      wsRef.current = ws;

      ws.onopen = async () => {
        attempt = 0;
        setWsConnected(true);
        setRoomError(null);
        let idToken = '';
        if (isTeacher && currentUser) {
          idToken = await currentUser.getIdToken().catch(() => '');
        }
        if (ws.readyState !== WebSocket.OPEN) return;
        ws.send(
          JSON.stringify({
            type: 'room:join',
            roomId: classId,
            name: viewerName || 'Learner',
            ...(idToken ? { idToken } : {}),
          })
        );
      };

      ws.onmessage = async (event) => {
        let msg: Record<string, unknown>;
        try {
          msg = JSON.parse(String(event.data)) as Record<string, unknown>;
        } catch {
          return;
        }

        const type = typeof msg.type === 'string' ? msg.type : '';

        if (type === 'room:error') {
          setRoomError(String(msg.error || 'Live classroom error.'));
          return;
        }

        if (type === 'room:state') {
          setIsHostLive(Boolean(msg.isHostLive));
          if (typeof msg.chatEnabled === 'boolean') {
            setChatEnabled(msg.chatEnabled);
          }
          setHostName(String(msg.hostName || 'Kartavya Pal'));
          setViewerCount(Number(msg.viewerCount || 0));
          if (Array.isArray(msg.chatHistory)) {
            setChatMessages(msg.chatHistory as LiveChatMessage[]);
          }
          return;
        }

        if (type === 'chat:status') {
          setChatEnabled(Boolean(msg.chatEnabled));
          return;
        }

        if (type === 'presence:update') {
          setViewerCount(Number(msg.viewerCount || 0));
          return;
        }

        if (type === 'host:live-started') {
          setIsHostLive(true);
          setHostName(String(msg.hostName || 'Kartavya Pal'));
          if (typeof msg.viewerCount === 'number') {
            setViewerCount(msg.viewerCount);
          }
          return;
        }

        if (type === 'host:live-ended') {
          setIsHostLive(false);
          if (studentPeerRef.current) {
            studentPeerRef.current.close();
            studentPeerRef.current = null;
          }
          if (remoteVideoRef.current) {
            remoteVideoRef.current.srcObject = null;
          }
          return;
        }

        if (type === 'host:peer-list' && isBroadcastingRef.current) {
          const students = Array.isArray(msg.students)
            ? (msg.students as Array<{ studentClientId: string }>)
            : [];
          for (const st of students) {
            if (st.studentClientId) {
              await createOfferForStudent(st.studentClientId);
            }
          }
          return;
        }

        if (type === 'peer:student-joined' && isBroadcastingRef.current) {
          const studentId = String(msg.studentClientId || '');
          if (studentId) {
            await createOfferForStudent(studentId);
          }
          return;
        }

        if (type === 'peer:student-left') {
          const studentId = String(msg.studentClientId || '');
          const pc = hostPeersRef.current.get(studentId);
          if (pc) {
            pc.close();
            hostPeersRef.current.delete(studentId);
          }
          return;
        }

        if (type === 'rtc:offer') {
          const hostClientId = String(msg.fromClientId || '');
          const sdp = msg.sdp as RTCSessionDescriptionInit | undefined;
          if (!hostClientId || !sdp) return;

          if (studentPeerRef.current) {
            studentPeerRef.current.close();
          }

          const pc = new RTCPeerConnection(RTC_CONFIG);
          studentPeerRef.current = pc;

          const inboundStream = new MediaStream();
          pc.ontrack = (trackEvent) => {
            if (trackEvent.streams && trackEvent.streams[0]) {
              if (remoteVideoRef.current) {
                remoteVideoRef.current.srcObject = trackEvent.streams[0];
                remoteVideoRef.current.play().catch(() => {
                  setNeedsAudioUnmute(true);
                });
              }
            } else {
              inboundStream.addTrack(trackEvent.track);
              if (remoteVideoRef.current) {
                remoteVideoRef.current.srcObject = inboundStream;
                remoteVideoRef.current.play().catch(() => {
                  setNeedsAudioUnmute(true);
                });
              }
            }
          };

          pc.onicecandidate = (iceEvent) => {
            if (iceEvent.candidate) {
              sendWs({
                type: 'rtc:ice',
                targetClientId: hostClientId,
                candidate: iceEvent.candidate.toJSON(),
              });
            }
          };

          await pc.setRemoteDescription(new RTCSessionDescription(sdp));
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          sendWs({
            type: 'rtc:answer',
            targetClientId: hostClientId,
            sdp: answer,
          });
          return;
        }

        if (type === 'rtc:answer') {
          const fromId = String(msg.fromClientId || '');
          const sdp = msg.sdp as RTCSessionDescriptionInit | undefined;
          const pc = hostPeersRef.current.get(fromId);
          if (pc && sdp) {
            await pc.setRemoteDescription(new RTCSessionDescription(sdp));
          }
          return;
        }

        if (type === 'rtc:ice') {
          const fromId = String(msg.fromClientId || '');
          const candidate = msg.candidate as RTCIceCandidateInit | undefined;
          if (!candidate) return;
          const hostPc = hostPeersRef.current.get(fromId);
          if (hostPc) {
            await hostPc.addIceCandidate(new RTCIceCandidate(candidate)).catch(() => {});
          } else if (studentPeerRef.current) {
            await studentPeerRef.current
              .addIceCandidate(new RTCIceCandidate(candidate))
              .catch(() => {});
          }
          return;
        }

        if (type === 'chat:message' && msg.message) {
          const incoming = msg.message as LiveChatMessage;
          setChatMessages((prev) => {
            if (prev.some((m) => m.id === incoming.id)) return prev;
            return [...prev.slice(-79), incoming];
          });
        }
      };

      ws.onclose = () => {
        setWsConnected(false);
        if (!closedByEffect) {
          const delay = Math.min(5000, 1000 * Math.pow(1.5, attempt));
          attempt += 1;
          reconnectTimer = setTimeout(connect, delay);
        }
      };
    };

    connect();

    return () => {
      closedByEffect = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      if (wsRef.current) {
        if (isBroadcastingRef.current) {
          sendWs({ type: 'host:stop' });
        }
        wsRef.current.close();
        wsRef.current = null;
      }
      closeAllPeers();
      stopLocalMedia();
    };
  }, [
    classId,
    isTeacher,
    currentUser,
    viewerName,
    closeAllPeers,
    createOfferForStudent,
    sendWs,
    stopLocalMedia,
  ]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const startTeacherBroadcast = async (mode: 'camera' | 'screen') => {
    setRoomError(null);
    if (!currentUser) {
      setRoomError('Please sign in as Kartavya Pal before starting a live class.');
      return;
    }

    try {
      let stream: MediaStream;
      if (mode === 'screen') {
        const screenStream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
          audio: true,
        });
        try {
          const micStream = await navigator.mediaDevices.getUserMedia({
            audio: true,
            video: false,
          });
          for (const audioTrack of micStream.getAudioTracks()) {
            audioTrack.enabled = micEnabledRef.current;
            screenStream.addTrack(audioTrack);
          }
        } catch {
          // Proceed with screen stream even if microphone is unavailable
        }
        stream = screenStream;
      } else {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: true,
        });
        for (const audioTrack of stream.getAudioTracks()) {
          audioTrack.enabled = micEnabledRef.current;
        }
      }

      stopLocalMedia();
      localStreamRef.current = stream;
      setIsBroadcasting(true);
      setIsScreenSharing(mode === 'screen');
      setCamEnabled(stream.getVideoTracks().some((t) => t.enabled));

      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
        localVideoRef.current.play().catch(() => {});
      }

      const primaryVideoTrack = stream.getVideoTracks()[0];
      if (primaryVideoTrack) {
        primaryVideoTrack.onended = () => {
          stopTeacherBroadcast();
        };
      }

      const idToken = await currentUser.getIdToken();
      sendWs({
        type: 'host:start',
        roomId: classId,
        idToken,
        hostName: viewerName || 'Kartavya Pal',
      });
      onBroadcastStateChange?.(true);
    } catch (err) {
      setRoomError(
        err instanceof Error
          ? err.message
          : 'Camera or screen permission was denied. Allow browser access to go live.'
      );
    }
  };

  const stopTeacherBroadcast = () => {
    sendWs({ type: 'host:stop' });
    closeAllPeers();
    stopLocalMedia();
    onBroadcastStateChange?.(false);
  };

  const toggleMic = () => {
    const next = !micEnabled;
    setMicEnabled(next);
    const stream = localStreamRef.current;
    if (stream) {
      for (const track of stream.getAudioTracks()) {
        track.enabled = next;
      }
    }
  };

  const toggleCamera = () => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const next = !camEnabled;
    for (const track of stream.getVideoTracks()) {
      track.enabled = next;
    }
    setCamEnabled(next);
  };

  const handleToggleChatEnabled = async () => {
    if (!isTeacher || !currentUser) return;
    setRoomError(null);
    const idToken = await currentUser.getIdToken().catch(() => '');
    sendWs({
      type: 'chat:toggle',
      enabled: !chatEnabled,
      idToken,
    });
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    if (!chatEnabled && !isTeacher) return;
    sendWs({ type: 'chat:send', text: trimmed });
    setChatInput('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 bg-slate-950">
      {/* Live Video Stage */}
      <div className="lg:col-span-8 flex flex-col">
        <div className="aspect-video w-full relative bg-slate-950 flex items-center justify-center overflow-hidden">
          {streamType === 'external_stream' && mediaKey ? (
            <StreamVideoPlayer
              key={classId}
              mediaKey={mediaKey}
              title={classTitle}
              cutEndSec={0}
              maskSubscribeOverlay={true}
              onProgressPercent={() => {}}
            />
          ) : streamType === 'live_url' && streamUrl ? (
            extractExternalMediaKey(streamUrl) ? (
              <StreamVideoPlayer
                key={classId}
                mediaKey={extractExternalMediaKey(streamUrl)!}
                title={classTitle}
                cutEndSec={0}
                maskSubscribeOverlay={true}
                onProgressPercent={() => {}}
              />
            ) : isDirectVideoFileUrl(streamUrl) ? (
              <video
                key={classId}
                src={streamUrl}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              >
                Your browser does not support live video playback.
              </video>
            ) : (
              <iframe
                key={classId}
                src={streamUrl}
                title={classTitle}
                allow="camera; microphone; fullscreen; autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            )
          ) : isTeacher ? (
            isBroadcasting ? (
              <video
                ref={localVideoRef}
                muted
                autoPlay
                playsInline
                className="w-full h-full object-contain bg-black"
              />
            ) : (
              <div className="p-6 text-center max-w-md space-y-4">
                <div className="w-12 h-12 rounded-full bg-red-600/20 border border-red-500/40 flex items-center justify-center mx-auto">
                  <Video className="w-6 h-6 text-red-400" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-white">
                    Live Class Studio Ready
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Go live directly with your camera, microphone, or screen share. Connected students watch live and can chat with you here.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => startTeacherBroadcast('camera')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                  >
                    <Camera className="w-4 h-4" aria-hidden="true" />
                    <span>Go Live with Camera</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => startTeacherBroadcast('screen')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg cursor-pointer"
                  >
                    <MonitorUp className="w-4 h-4" aria-hidden="true" />
                    <span>Share Screen Live</span>
                  </button>
                </div>
              </div>
            )
          ) : isHostLive ? (
            <>
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                controls
                className="w-full h-full object-contain bg-black"
              />
              {needsAudioUnmute && (
                <button
                  type="button"
                  onClick={() => {
                    if (remoteVideoRef.current) {
                      remoteVideoRef.current.muted = false;
                      remoteVideoRef.current.play().catch(() => {});
                    }
                    setNeedsAudioUnmute(false);
                  }}
                  className="absolute bottom-14 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg shadow-lg cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>Enable Live Class Audio</span>
                </button>
              )}
            </>
          ) : (
            <div className="p-6 text-center max-w-md space-y-2.5">
              <Radio
                className="w-8 h-8 text-slate-400 mx-auto"
                aria-hidden="true"
              />
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                Waiting for {hostName} to Start Live Class
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Stay on this page for &ldquo;{classTitle}&rdquo;. You can chat with the teacher on the right while waiting.
              </p>
            </div>
          )}

          {/* Top Live Overlay */}
          <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
            {(isBroadcasting || isHostLive) && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white bg-red-600/95 rounded-md">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span>LIVE</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-slate-100 bg-slate-900/80 border border-slate-700/70 rounded-md tabular-nums">
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {viewerCount} {viewerCount === 1 ? 'Viewer' : 'Viewers'}
              </span>
            </span>
          </div>
        </div>

        {/* Teacher Controls Bar (Mic Mute, Screen Share, Enable Chat) */}
        {isTeacher && (
          <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {streamType === 'live_broadcast' && !isBroadcasting && (
                <>
                  <button
                    type="button"
                    onClick={() => startTeacherBroadcast('camera')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Start Camera</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => startTeacherBroadcast('screen')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg cursor-pointer"
                  >
                    <MonitorUp className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Share Screen</span>
                  </button>
                </>
              )}

              {streamType === 'live_broadcast' && (
                <button
                  type="button"
                  onClick={toggleMic}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                    micEnabled
                      ? 'bg-slate-800 text-white hover:bg-slate-700'
                      : 'bg-amber-600 text-white hover:bg-amber-700'
                  }`}
                >
                  {micEnabled ? (
                    <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <MicOff className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{micEnabled ? 'Mic On (Click to Mute)' : 'Mic Muted'}</span>
                </button>
              )}

              {streamType === 'live_broadcast' && isBroadcasting && (
                <>
                  {!isScreenSharing && (
                    <button
                      type="button"
                      onClick={toggleCamera}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                        camEnabled
                          ? 'bg-slate-800 text-white hover:bg-slate-700'
                          : 'bg-amber-600 text-white hover:bg-amber-700'
                      }`}
                    >
                      {camEnabled ? (
                        <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <CameraOff className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{camEnabled ? 'Camera On' : 'Camera Off'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      startTeacherBroadcast(isScreenSharing ? 'camera' : 'screen')
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer"
                  >
                    <MonitorUp className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isScreenSharing ? 'Switch to Camera' : 'Share Screen'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={stopTeacherBroadcast}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Stop Broadcast</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handleToggleChatEnabled}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                  chatEnabled
                    ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                    : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                }`}
              >
                {chatEnabled ? (
                  <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <MessageSquareOff className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{chatEnabled ? 'Chat Enabled' : 'Enable Chat'}</span>
              </button>
            </div>

            {roomError && (
              <p className="text-xs text-red-300">{roomError}</p>
            )}
          </div>
        )}

        {!isTeacher && roomError && (
          <div className="px-4 py-2.5 bg-red-950/70 border-t border-red-900 text-xs text-red-200">
            {roomError}
          </div>
        )}
      </div>

      {/* Live Chat Box (Students <-> Teacher) */}
      <aside
        aria-label="Live Class Chat with Teacher"
        className="lg:col-span-4 bg-white border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col h-[380px] lg:h-auto lg:max-h-[540px]"
      >
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Live Chat with Teacher
            </h3>
            <p className="text-[11px] text-slate-500">
              {chatEnabled
                ? 'Students & teacher can chat live'
                : 'Student chat paused by teacher'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {isTeacher && (
              <button
                type="button"
                onClick={handleToggleChatEnabled}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded cursor-pointer ${
                  chatEnabled
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
                }`}
              >
                {chatEnabled ? 'Pause Chat' : 'Enable Chat'}
              </button>
            )}
            <span
              className={`text-[11px] font-medium ${
                wsConnected ? 'text-emerald-700' : 'text-slate-500'
              }`}
            >
              {wsConnected ? 'Live' : 'Connecting...'}
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 bg-slate-50/70">
          {chatMessages.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-8">
              {chatEnabled
                ? `Send a message to chat with ${hostName} during this online class.`
                : 'Chat is currently paused by the teacher.'}
            </p>
          ) : (
            chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`p-2.5 rounded-lg text-xs space-y-0.5 ${
                  msg.senderRole === 'teacher'
                    ? 'bg-sky-50 border border-sky-200'
                    : 'bg-white border border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900">
                    {msg.senderName}
                    {msg.senderRole === 'teacher' && (
                      <span className="ml-1.5 text-[10px] font-semibold text-sky-700">
                        (Teacher)
                      </span>
                    )}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
                <p className="text-slate-700 leading-relaxed break-words">
                  {msg.text}
                </p>
              </div>
            ))
          )}
          <div ref={chatEndRef} />
        </div>

        <form
          onSubmit={handleSendChat}
          className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
        >
          <input
            type="text"
            maxLength={500}
            disabled={!chatEnabled && !isTeacher}
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder={
              !chatEnabled && !isTeacher
                ? 'Teacher paused student chat...'
                : isTeacher
                ? 'Reply to students...'
                : 'Chat with teacher...'
            }
            className="flex-1 px-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 disabled:bg-slate-100 disabled:text-slate-400"
          />
          <button
            type="submit"
            disabled={!wsConnected || !chatInput.trim() || (!chatEnabled && !isTeacher)}
            className="inline-flex items-center justify-center p-2 text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 rounded-lg cursor-pointer"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </aside>
    </div>
  );
};
