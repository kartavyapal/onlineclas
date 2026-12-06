import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Captions,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RectangleHorizontal,
  RotateCcw,
  RotateCw,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CourseLesson,
  CourseRecord,
  LectureLanguageMode,
  SOLE_TEACHER_NAME,
} from '../types/course';
import {
  buildClass1To10LecturePackage,
  LECTURE_TOTAL_DURATION_SEC,
  LectureChapterSegment,
} from '../utils/class1To10LectureContent';
import { drawCartoonAdultScienceScene } from '../utils/cartoonScienceRenderer';
import {
  drawFunChapterScene,
  resolveFunSceneKey,
} from '../utils/funChapterAnimator';

interface AnimatedLecturePlayerProps {
  lesson: CourseLesson;
  course?: CourseRecord;
  channelName?: string;
  languageMode?: LectureLanguageMode;
  onChangeLanguageMode?: (lang: LectureLanguageMode) => void;
  onProgressPercent: (pct: number) => void;
  nextLesson?: CourseLesson | null;
  onPlayNextLesson?: () => void;
  onOpenQuickQuiz?: () => void;
  autoplayNext?: boolean;
  isTheaterMode?: boolean;
  onToggleTheaterMode?: () => void;
  seekRequest?: { seq: number; sec: number } | null;
}

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function splitIntoSpeakableSentences(script: string): string[] {
  const raw = script
    .split(/(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return raw.length > 0 ? raw : [script.trim()];
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number = 3
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

function drawStudioPresenterPip(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  t: number,
  isPlaying: boolean,
  isSpeaking: boolean,
  isAdultScience: boolean,
  presenterName: string
) {
  ctx.save();

  // Studio Webcam Card Background
  const pipGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  pipGrad.addColorStop(0, '#1e293b');
  pipGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = pipGrad;
  ctx.strokeStyle = isSpeaking
    ? 'rgba(239, 68, 68, 0.9)'
    : 'rgba(148, 163, 184, 0.45)';
  ctx.lineWidth = isSpeaking ? 2.5 : 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  ctx.stroke();

  // Subtle studio ring light
  const cx = x + 42;
  const cy = y + h / 2 - 4;
  ctx.fillStyle = isAdultScience
    ? 'rgba(245, 158, 11, 0.16)'
    : 'rgba(56, 189, 248, 0.16)';
  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, Math.PI * 2);
  ctx.fill();

  const nod = isPlaying ? Math.sin(t * 2.8) * 2 : 0;
  const blink = isPlaying && Math.sin(t * 1.45) > 0.95;

  // Shoulders
  ctx.fillStyle = isAdultScience ? '#0284c7' : '#dc2626';
  ctx.beginPath();
  ctx.roundRect(cx - 20, cy + 16 + nod, 40, 24, 10);
  ctx.fill();

  // Head
  ctx.fillStyle = '#fdba74';
  ctx.beginPath();
  ctx.arc(cx, cy + nod, 17, 0, Math.PI * 2);
  ctx.fill();

  // Hair / bun
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(cx, cy - 5 + nod, 17, Math.PI, Math.PI * 2);
  ctx.fill();
  if (isAdultScience) {
    ctx.beginPath();
    ctx.arc(cx + 14, cy - 16 + nod, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Eyes
  ctx.fillStyle = '#0f172a';
  if (blink) {
    ctx.fillRect(cx - 8, cy - 1 + nod, 5, 1.5);
    ctx.fillRect(cx + 3, cy - 1 + nod, 5, 1.5);
  } else {
    ctx.beginPath();
    ctx.arc(cx - 6, cy - 1 + nod, 2, 0, Math.PI * 2);
    ctx.arc(cx + 6, cy - 1 + nod, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Animated Speaking Mouth
  if (isSpeaking) {
    const openH = 2.5 + Math.abs(Math.sin(t * 11.5)) * 4.5;
    ctx.fillStyle = '#7c2d12';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 7 + nod, 5.5, openH, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy + 5 + nod, 5.5, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }

  // Presenter Label + Audio Bars on right half of PiP card
  const textX = x + 82;
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 13px sans-serif';
  ctx.fillText(presenterName.slice(0, 14), textX, y + 32);

  ctx.fillStyle = isSpeaking ? '#fca5a5' : '#94a3b8';
  ctx.font = '600 10px monospace';
  ctx.fillText(isSpeaking ? 'EXPLAINING' : 'STUDIO CAM', textX, y + 48);

  // Audio equalizer bars
  for (let b = 0; b < 5; b += 1) {
    const bh = isSpeaking
      ? 5 + Math.abs(Math.sin(t * 9 + b * 1.1)) * 14
      : 4;
    ctx.fillStyle = isSpeaking ? '#ef4444' : '#475569';
    ctx.beginPath();
    ctx.roundRect(textX + b * 10, y + 74 - bh, 6, bh, 2);
    ctx.fill();
  }

  ctx.restore();
}

export const AnimatedLecturePlayer: React.FC<AnimatedLecturePlayerProps> = ({
  lesson,
  course,
  channelName = SOLE_TEACHER_NAME,
  languageMode = 'hi',
  onChangeLanguageMode,
  onProgressPercent,
  nextLesson = null,
  onPlayNextLesson,
  onOpenQuickQuiz,
  autoplayNext = true,
  isTheaterMode = false,
  onToggleTheaterMode,
  seekRequest = null,
}) => {
  const pkg = useMemo(
    () => buildClass1To10LecturePackage(lesson, course, languageMode),
    [lesson, course, languageMode]
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState<number>(0.9);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isHoveringStage, setIsHoveringStage] = useState(false);
  const [hoverTimeInfo, setHoverTimeInfo] = useState<{
    sec: number;
    pct: number;
    chapterTitle: string;
  } | null>(null);
  const [activeCaption, setActiveCaption] = useState<string>(
    pkg.chapters[0]?.captionSummary || ''
  );
  const [isCurrentlySpeaking, setIsCurrentlySpeaking] = useState(false);
  const [autoplayCountdown, setAutoplayCountdown] = useState<number | null>(null);

  const lastReportedPctRef = useRef<number>(-1);
  const speechSessionRef = useRef<number>(0);
  const activeChapterIdxRef = useRef<number>(0);

  const presenterName = pkg.isAdultScience
    ? languageMode === 'hi'
      ? 'ज्ञान दीदी'
      : 'Gyan Didi'
    : channelName || SOLE_TEACHER_NAME;

  const activeChapter: LectureChapterSegment = useMemo(() => {
    const found = pkg.chapters.find(
      (c) => elapsedSec >= c.startSec && elapsedSec < c.endSec
    );
    return found || pkg.chapters[pkg.chapters.length - 1];
  }, [pkg.chapters, elapsedSec]);

  // Reset timeline & cancel voice ONLY when switching lessons (never on live language toggle)
  useEffect(() => {
    speechSessionRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setElapsedSec(0);
    setAutoplayCountdown(null);
    setIsCurrentlySpeaking(false);
    lastReportedPctRef.current = -1;
    activeChapterIdxRef.current = 0;
  }, [lesson.id]);

  // Support external timestamp seek requests (from clickable YouTube description chapters)
  useEffect(() => {
    if (!seekRequest) return;
    const clamped = Math.max(
      0,
      Math.min(LECTURE_TOTAL_DURATION_SEC, seekRequest.sec)
    );
    setElapsedSec(clamped);
    setAutoplayCountdown(null);
    setIsPlaying(true);
  }, [seekRequest]);

  // Keep caption synchronized when toggling Hindi / Hinglish while paused
  useEffect(() => {
    if (!isPlaying) {
      setActiveCaption(activeChapter.captionSummary || '');
    }
  }, [activeChapter.captionSummary, isPlaying]);

  // Cleanup speechSynthesis on unmount
  useEffect(() => {
    return () => {
      speechSessionRef.current += 1;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Report watched percent smoothly
  useEffect(() => {
    const pct = Math.min(
      100,
      Math.round((elapsedSec / LECTURE_TOTAL_DURATION_SEC) * 100)
    );
    if (pct > lastReportedPctRef.current) {
      lastReportedPctRef.current = pct;
      onProgressPercent(pct);
    }
  }, [elapsedSec, onProgressPercent]);

  // Track fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // YouTube End-Screen Autoplay Countdown
  useEffect(() => {
    if (
      elapsedSec >= LECTURE_TOTAL_DURATION_SEC &&
      !isPlaying &&
      autoplayNext &&
      nextLesson &&
      onPlayNextLesson
    ) {
      setAutoplayCountdown(5);
    } else if (elapsedSec < LECTURE_TOTAL_DURATION_SEC) {
      setAutoplayCountdown(null);
    }
  }, [elapsedSec, isPlaying, autoplayNext, nextLesson, onPlayNextLesson]);

  useEffect(() => {
    if (autoplayCountdown === null) return;
    if (autoplayCountdown <= 0) {
      setAutoplayCountdown(null);
      onPlayNextLesson?.();
      return;
    }
    const timer = window.setTimeout(() => {
      setAutoplayCountdown((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [autoplayCountdown, onPlayNextLesson]);

  const pickBestVoice = useCallback(
    (lang: 'hi-IN' | 'en-IN'): SpeechSynthesisVoice | null => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return null;
      }
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return null;

      if (lang === 'hi-IN') {
        return (
          voices.find((v) => v.lang.toLowerCase().startsWith('hi-in')) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
          voices.find((v) => v.name.toLowerCase().includes('hindi')) ||
          voices.find((v) => v.lang.toLowerCase().includes('in')) ||
          voices[0]
        );
      }

      return (
        voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en-us')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
        voices[0]
      );
    },
    []
  );

  const playStudioChime = useCallback(
    (kind: 'intro' | 'chapter') => {
      if (isMuted || volume <= 0.01 || typeof window === 'undefined') return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.03 * volume, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + (kind === 'intro' ? 0.55 : 0.3));
        gain.connect(ctx.destination);

        const osc1 = ctx.createOscillator();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(kind === 'intro' ? 440 : 523.25, now);
        osc1.frequency.exponentialRampToValueAtTime(
          kind === 'intro' ? 659.25 : 659.25,
          now + 0.18
        );
        osc1.connect(gain);
        osc1.start(now);
        osc1.stop(now + (kind === 'intro' ? 0.55 : 0.3));

        setTimeout(() => {
          ctx.close().catch(() => {});
        }, 650);
      } catch {
        // Ignore Web Audio autoplay restrictions
      }
    },
    [isMuted, volume]
  );

  const speakChapterScript = useCallback(
    (chapter: LectureChapterSegment, speed: number) => {
      speechSessionRef.current += 1;
      const mySession = speechSessionRef.current;

      setActiveCaption(chapter.captionSummary);

      if (
        isMuted ||
        volume <= 0.01 ||
        typeof window === 'undefined' ||
        !('speechSynthesis' in window)
      ) {
        setIsCurrentlySpeaking(false);
        return;
      }

      const synth = window.speechSynthesis;
      synth.cancel();

      const sentences = splitIntoSpeakableSentences(chapter.narrationScript);
      let sentenceIdx = 0;

      const speakNext = () => {
        if (speechSessionRef.current !== mySession) return;
        if (sentenceIdx >= sentences.length) {
          setIsCurrentlySpeaking(false);
          return;
        }
        const sentence = sentences[sentenceIdx];
        setActiveCaption(sentence);
        setIsCurrentlySpeaking(true);

        const utterance = new SpeechSynthesisUtterance(sentence);
        utterance.lang = pkg.voiceLang;
        utterance.volume = Math.min(1, Math.max(0, volume));
        utterance.rate = Math.min(2, Math.max(0.8, speed));
        utterance.pitch = 1.03;
        const chosenVoice = pickBestVoice(pkg.voiceLang);
        if (chosenVoice) {
          utterance.voice = chosenVoice;
        }
        utterance.onend = () => {
          if (speechSessionRef.current !== mySession) return;
          sentenceIdx += 1;
          speakNext();
        };
        utterance.onerror = () => {
          if (speechSessionRef.current !== mySession) return;
          setIsCurrentlySpeaking(false);
        };
        synth.speak(utterance);
      };

      speakNext();
    },
    [isMuted, volume, pickBestVoice, pkg.voiceLang]
  );

  // Advance timer when playing
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + playbackSpeed;
        if (next >= LECTURE_TOTAL_DURATION_SEC) {
          setIsPlaying(false);
          onProgressPercent(100);
          return LECTURE_TOTAL_DURATION_SEC;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, playbackSpeed, onProgressPercent]);

  // Speak chapter narration whenever playback starts or enters a new chapter
  useEffect(() => {
    if (!isPlaying) {
      speechSessionRef.current += 1;
      setIsCurrentlySpeaking(false);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    if (elapsedSec <= 2 && activeChapter.index === 1) {
      playStudioChime('intro');
    } else if (activeChapterIdxRef.current !== activeChapter.index) {
      activeChapterIdxRef.current = activeChapter.index;
      playStudioChime('chapter');
    }
    speakChapterScript(activeChapter, playbackSpeed);
  }, [
    isPlaying,
    activeChapter,
    playbackSpeed,
    isMuted,
    playStudioChime,
    speakChapterScript,
  ]);

  // 60fps YouTube Creator Studio Canvas Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderFrame = (nowMs: number) => {
      const t = prefersReducedMotion ? 0 : nowMs / 1000;
      const w = canvas.width;
      const h = canvas.height;

      // 1. Layered YouTube Studio Backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#070b14');
      bgGrad.addColorStop(0.55, '#0f172a');
      bgGrad.addColorStop(1, '#111827');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Dynamic Studio Ambient Spotlights
      const pulse = isPlaying ? Math.sin(t * 1.1) * 18 : 0;
      const orb1 = ctx.createRadialGradient(
        260 + pulse,
        140,
        20,
        260 + pulse,
        140,
        420
      );
      orb1.addColorStop(
        0,
        pkg.isAdultScience
          ? 'rgba(245, 158, 11, 0.14)'
          : 'rgba(14, 165, 233, 0.14)'
      );
      orb1.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = orb1;
      ctx.fillRect(0, 0, w, h);

      const orb2 = ctx.createRadialGradient(
        1040 - pulse,
        520,
        20,
        1040 - pulse,
        520,
        420
      );
      orb2.addColorStop(0, 'rgba(239, 68, 68, 0.12)');
      orb2.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = orb2;
      ctx.fillRect(0, 0, w, h);

      // Subtle Channel Studio Watermark (top-right)
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.font = '700 12px monospace';
      ctx.textAlign = 'right';
      ctx.fillText('GYANA PULSE STUDIO', w - 34, 30);
      ctx.restore();

      // Animated 3.5-Second YouTube Intro Bumper
      if (isPlaying && elapsedSec > 0 && elapsedSec < 3.5) {
        const introProg = Math.min(1, elapsedSec / 3.5);
        ctx.save();
        ctx.fillStyle = 'rgba(220, 38, 38, 0.92)';
        ctx.beginPath();
        ctx.roundRect(w / 2 - 120, 195, 240, 38, 999);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = '700 14px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`EPISODE 0${lesson.order} · ${pkg.classLabel.toUpperCase()}`, w / 2, 219);

        ctx.fillStyle = '#f8fafc';
        ctx.font = '800 42px sans-serif';
        const introTitleLines = wrapCanvasText(ctx, lesson.title, 920, 2);
        introTitleLines.forEach((line, idx) => {
          ctx.fillText(line, w / 2, 290 + idx * 54);
        });

        ctx.fillStyle = '#cbd5e1';
        ctx.font = '600 20px sans-serif';
        ctx.fillText(
          `Presented by ${presenterName} · ${pkg.durationFormatted} Complete Explainer`,
          w / 2,
          422
        );

        // Animated red studio bar sweep
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(w / 2 - 210, 456, 420 * introProg, 5);
        ctx.restore();
      } else {
        // 2. Right Animated Cartoon Scene Stage
        if (pkg.isAdultScience && pkg.sceneKey) {
          drawCartoonAdultScienceScene(
            ctx,
            pkg.sceneKey,
            pkg.languageMode || 'hi',
            t,
            isPlaying,
            pkg.characterQuote || '',
            activeChapter.index
          );
        } else {
          const funSceneKey = resolveFunSceneKey(lesson, pkg.subjectKind);
          drawFunChapterScene(
            ctx,
            funSceneKey,
            pkg.subjectKind,
            pkg.isHindiModule,
            activeChapter.index,
            activeChapter.title,
            t,
            isPlaying
          );
        }

        // Presenter Studio Picture-in-Picture Cam Card (Bottom-Right Corner)
        drawStudioPresenterPip(
          ctx,
          1040,
          536,
          208,
          86,
          t,
          isPlaying,
          isPlaying && !isMuted && isCurrentlySpeaking,
          Boolean(pkg.isAdultScience),
          presenterName
        );

        // 3. Left Creator Explainer Kinetic Cards
        const padLeft = 46;
        const contentWidth = 710;

        // Animated Lower-Third Chapter Transition Banner (first 7s of chapter)
        const chapterElapsed = Math.max(0, elapsedSec - activeChapter.startSec);
        if (chapterElapsed < 7 && elapsedSec > 0) {
          const slide = Math.min(1, chapterElapsed / 0.6);
          const bx = -240 + slide * 286;
          ctx.save();
          ctx.fillStyle = 'rgba(220, 38, 38, 0.95)';
          ctx.beginPath();
          ctx.roundRect(bx, 22, 6, 32, 3);
          ctx.fill();

          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.beginPath();
          ctx.roundRect(bx + 10, 22, 430, 32, 8);
          ctx.fill();

          ctx.fillStyle = '#f8fafc';
          ctx.font = '700 13px sans-serif';
          ctx.fillText(
            `CH 0${activeChapter.index} · ${activeChapter.title}`,
            bx + 22,
            43
          );
          ctx.restore();
        } else {
          // Chapter Kicker Pill
          ctx.fillStyle = '#f87171';
          ctx.font = '700 14px monospace';
          ctx.fillText(
            `EP 0${lesson.order}  ·  CHAPTER 0${activeChapter.index}/08  ·  ${formatClock(
              activeChapter.startSec
            )} – ${formatClock(activeChapter.endSec)}`,
            padLeft,
            48
          );
        }

        // Main Headline
        ctx.fillStyle = '#f8fafc';
        ctx.font = '800 28px sans-serif';
        const headingLines = wrapCanvasText(
          ctx,
          activeChapter.boardHeading,
          contentWidth,
          2
        );
        let cursorY = 92;
        for (const hl of headingLines) {
          ctx.fillText(hl, padLeft, cursorY);
          cursorY += 36;
        }

        // Animated YouTube Red + Sky Accent Underline
        const chapterDuration = Math.max(
          1,
          activeChapter.endSec - activeChapter.startSec
        );
        const chapterProgress = Math.min(
          1,
          Math.max(0.08, (elapsedSec - activeChapter.startSec) / chapterDuration)
        );
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.roundRect(padLeft, cursorY - 18, Math.round(340 * chapterProgress), 4, 2);
        ctx.fill();

        // Kinetic Studio Point Cards
        cursorY += 12;
        const visiblePoints = activeChapter.boardPoints.slice(0, 4);
        const activePtIdx = Math.min(
          visiblePoints.length - 1,
          Math.floor(chapterProgress * visiblePoints.length)
        );

        visiblePoints.forEach((pt, idx) => {
          const threshold = idx * 0.16;
          const isUnlocked = elapsedSec === 0 || chapterProgress >= threshold;
          const isCurrentHighlight = isPlaying && idx === activePtIdx;

          const ptLines = wrapCanvasText(ctx, pt, contentWidth - 78, 2);
          const cardH = Math.max(46, ptLines.length * 22 + 20);

          ctx.save();
          ctx.globalAlpha = isUnlocked ? 1 : 0.36;

          ctx.fillStyle = isCurrentHighlight
            ? 'rgba(14, 116, 144, 0.35)'
            : 'rgba(15, 23, 42, 0.68)';
          ctx.strokeStyle = isCurrentHighlight
            ? 'rgba(56, 189, 248, 0.85)'
            : 'rgba(148, 163, 184, 0.22)';
          ctx.lineWidth = isCurrentHighlight ? 2 : 1;
          ctx.beginPath();
          ctx.roundRect(padLeft, cursorY - 22, contentWidth, cardH, 10);
          ctx.fill();
          ctx.stroke();

          // Number badge
          ctx.fillStyle = isCurrentHighlight ? '#ef4444' : '#38bdf8';
          ctx.beginPath();
          ctx.roundRect(padLeft + 12, cursorY - 12, 30, 24, 6);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.font = '700 13px monospace';
          ctx.fillText(`0${idx + 1}`, padLeft + 18, cursorY + 5);

          ctx.fillStyle = '#f1f5f9';
          ctx.font = '600 17px sans-serif';
          ptLines.forEach((pl, li) => {
            ctx.fillText(pl, padLeft + 54, cursorY + 4 + li * 22);
          });

          cursorY += cardH + 10;
          ctx.restore();
        });

        // Bottom Key Takeaway / Worked Example Card
        const boxW = contentWidth;
        const boxY = Math.max(cursorY + 2, 464);
        const boxH = 148;
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.48)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(padLeft, boxY, boxW, boxH, 12);
        ctx.fill();
        ctx.stroke();

        // Left emerald accent strip
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.roundRect(padLeft, boxY, 6, boxH, [12, 0, 0, 12]);
        ctx.fill();

        ctx.fillStyle = '#34d399';
        ctx.font = '700 14px monospace';
        ctx.fillText(activeChapter.workedBoxTitle.toUpperCase(), padLeft + 22, boxY + 28);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = '500 16px sans-serif';
        let lineY = boxY + 55;
        activeChapter.workedBoxLines.slice(0, 3).forEach((wl) => {
          const wLines = wrapCanvasText(ctx, `• ${wl}`, boxW - 44, 2);
          wLines.forEach((sub) => {
            if (lineY < boxY + boxH - 12) {
              ctx.fillText(sub, padLeft + 22, lineY);
              lineY += 22;
            }
          });
        });
        ctx.restore();
      }

      if (isPlaying && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());
    if (isPlaying) {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [
    lesson,
    pkg,
    activeChapter,
    elapsedSec,
    isPlaying,
    isMuted,
    isCurrentlySpeaking,
    presenterName,
  ]);

  const handleTogglePlay = useCallback(() => {
    setAutoplayCountdown(null);
    if (elapsedSec >= LECTURE_TOTAL_DURATION_SEC) {
      setElapsedSec(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  }, [elapsedSec]);

  const handleJumpToChapter = useCallback(
    (ch: LectureChapterSegment) => {
      activeChapterIdxRef.current = ch.index;
      setAutoplayCountdown(null);
      setElapsedSec(ch.startSec);
      setActiveCaption(ch.captionSummary);
      if (!isPlaying) {
        setIsPlaying(true);
      }
    },
    [isPlaying]
  );

  const handleStepSeconds = useCallback((delta: number) => {
    setAutoplayCountdown(null);
    setElapsedSec((prev) =>
      Math.max(0, Math.min(LECTURE_TOTAL_DURATION_SEC, prev + delta))
    );
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch {
      // Ignore browser fullscreen errors
    }
  }, []);

  const cyclePlaybackSpeed = () => {
    const speeds = [1, 1.25, 1.5, 2];
    const idx = speeds.indexOf(playbackSpeed);
    const nextSpeed = speeds[(idx + 1) % speeds.length];
    setPlaybackSpeed(nextSpeed);
  };

  const handleScrubClickOrMove = (
    e: React.MouseEvent<HTMLDivElement>,
    seek: boolean
  ) => {
    const bar = progressBarRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetSec = Math.round(ratio * LECTURE_TOTAL_DURATION_SEC);
    const ch =
      pkg.chapters.find(
        (c) => targetSec >= c.startSec && targetSec < c.endSec
      ) || pkg.chapters[pkg.chapters.length - 1];
    setHoverTimeInfo({
      sec: targetSec,
      pct: ratio * 100,
      chapterTitle: ch?.title || '',
    });
    if (seek) {
      setAutoplayCountdown(null);
      setElapsedSec(targetSec);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const targetTag = (e.target as HTMLElement)?.tagName?.toLowerCase();
    if (targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select') {
      return;
    }
    if (e.code === 'Space' || e.key.toLowerCase() === 'k') {
      e.preventDefault();
      handleTogglePlay();
    } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'j') {
      e.preventDefault();
      handleStepSeconds(-10);
    } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'l') {
      e.preventDefault();
      handleStepSeconds(10);
    } else if (e.key.toLowerCase() === 'm') {
      e.preventDefault();
      setIsMuted((m) => !m);
    } else if (e.key.toLowerCase() === 'c') {
      e.preventDefault();
      setCaptionsEnabled((c) => !c);
    } else if (e.key.toLowerCase() === 'f') {
      e.preventDefault();
      handleToggleFullscreen();
    } else if (e.key.toLowerCase() === 't' && onToggleTheaterMode) {
      e.preventDefault();
      onToggleTheaterMode();
    }
  };

  const watchedPct = Math.min(
    100,
    Math.round((elapsedSec / LECTURE_TOTAL_DURATION_SEC) * 100)
  );
  const exactProgressPct = Math.min(
    100,
    (elapsedSec / LECTURE_TOTAL_DURATION_SEC) * 100
  );
  const isFinished = elapsedSec >= LECTURE_TOTAL_DURATION_SEC && !isPlaying;
  const showOverlayControls =
    !isPlaying || isHoveringStage || elapsedSec === 0 || isFinished;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHoveringStage(true)}
      onMouseLeave={() => {
        setIsHoveringStage(false);
        setHoverTimeInfo(null);
      }}
      className="w-full bg-black focus:outline-none select-none"
    >
      {/* 16:9 YouTube Video Theater Stage */}
      <div className="relative aspect-video w-full overflow-hidden bg-black group">
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          onClick={handleTogglePlay}
          className="w-full h-full object-contain block cursor-pointer"
        />

        {/* Top Hover Info Overlay */}
        <div
          className={`absolute inset-x-0 top-0 px-4 pt-3 pb-8 bg-gradient-to-b from-black/75 via-black/35 to-transparent flex items-center justify-between gap-3 transition-opacity duration-200 pointer-events-none ${
            showOverlayControls ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="min-w-0 flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shrink-0">
              EP {String(lesson.order).padStart(2, '0')}
            </span>
            <p className="text-xs sm:text-sm font-semibold text-white truncate drop-shadow">
              {lesson.title}
            </p>
          </div>
          <span className="text-[11px] font-medium text-slate-200 shrink-0 hidden sm:inline">
            {presenterName}
          </span>
        </div>

        {/* Center YouTube Opening Play Overlay when at 0:00 */}
        {!isPlaying && elapsedSec === 0 && (
          <button
            type="button"
            onClick={handleTogglePlay}
            className="absolute inset-0 z-10 flex items-center justify-center bg-black/30 hover:bg-black/20 transition-colors cursor-pointer group/play"
            aria-label="Play video lecture"
          >
            <div className="flex flex-col items-center gap-3">
              <span className="w-16 h-11 sm:w-20 sm:h-14 rounded-2xl bg-red-600 group-hover/play:bg-red-500 text-white flex items-center justify-center shadow-2xl transition-transform duration-150 group-hover/play:scale-105">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" aria-hidden="true" />
              </span>
              <span className="px-3 py-1 rounded-full bg-black/80 text-white text-xs font-semibold shadow">
                {pkg.isAdultScience
                  ? languageMode === 'hi'
                    ? 'ज्ञान दीदी का YouTube-स्टाइल वीडियो चलाएं (32:00)'
                    : 'Play Cartoon Science Video (32:00)'
                  : pkg.isHindiModule
                  ? 'मज़ेदार एनिमेटेड वीडियो चलाएं (32:00)'
                  : 'Play Animated Explainer Video (32:00)'}
              </span>
            </div>
          </button>
        )}

        {/* YouTube End Screen Overlay */}
        {isFinished && (
          <div className="absolute inset-0 z-30 bg-slate-950/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8">
            <div className="max-w-2xl w-full grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="space-y-3 text-left">
                <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                  Video Completed · 100%
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  {pkg.isAdultScience && languageMode === 'hi'
                    ? 'पूरा वीडियो देखने के लिए शाबाश!'
                    : 'Great job finishing this video!'}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {pkg.isAdultScience && languageMode === 'hi'
                    ? 'अब नीचे क्विक क्विज़ खेलें या अगला वीडियो देखें।'
                    : 'Try the Quick Fun Quiz or continue straight to the next episode.'}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAutoplayCountdown(null);
                      setElapsedSec(0);
                      setIsPlaying(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Replay</span>
                  </button>
                  {onOpenQuickQuiz && (
                    <button
                      type="button"
                      onClick={onOpenQuickQuiz}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Quick Quiz</span>
                    </button>
                  )}
                </div>
              </div>

              {nextLesson && onPlayNextLesson && (
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
                    <span className="uppercase tracking-wider text-red-400 font-bold">
                      Up Next
                    </span>
                    {autoplayCountdown !== null && (
                      <span className="tabular-nums">
                        Playing in {autoplayCountdown}s
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-white line-clamp-2">
                    EP {String(nextLesson.order).padStart(2, '0')} · {nextLesson.title}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setAutoplayCountdown(null);
                        onPlayNextLesson();
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-500 rounded-lg cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>Play Next Video</span>
                    </button>
                    {autoplayCountdown !== null && (
                      <button
                        type="button"
                        onClick={() => setAutoplayCountdown(null)}
                        className="px-3 py-2 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 rounded-lg cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Live YouTube CC Subtitle Pill (always crisp above bottom scrubber) */}
        {captionsEnabled && (
          <div
            className={`absolute inset-x-0 z-20 flex justify-center px-4 pointer-events-none transition-all duration-200 ${
              showOverlayControls ? 'bottom-16 sm:bottom-20' : 'bottom-4'
            }`}
          >
            <div className="max-w-2xl bg-black/82 text-white px-3.5 py-1.5 rounded-md text-center shadow-lg">
              <p className="text-xs sm:text-sm font-medium leading-snug line-clamp-2">
                {activeCaption || activeChapter.captionSummary}
              </p>
            </div>
          </div>
        )}

        {/* YouTube Bottom Scrubber & Controls Scrim Overlay */}
        <div
          className={`absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-3 sm:px-4 pt-8 pb-2.5 transition-opacity duration-200 ${
            showOverlayControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Hover Timestamp + Chapter Preview Tooltip */}
          {hoverTimeInfo && (
            <div
              className="absolute bottom-14 -translate-x-1/2 bg-black/90 border border-white/15 text-white px-2.5 py-1 rounded text-[11px] pointer-events-none whitespace-nowrap shadow-lg"
              style={{
                left: `${Math.min(90, Math.max(10, hoverTimeInfo.pct))}%`,
              }}
            >
              <span className="font-mono font-bold tabular-nums mr-1.5">
                {formatClock(hoverTimeInfo.sec)}
              </span>
              <span className="text-slate-300">{hoverTimeInfo.chapterTitle}</span>
            </div>
          )}

          {/* Segmented YouTube Red Progress Scrubber */}
          <div
            ref={progressBarRef}
            role="slider"
            aria-label="Video timeline"
            aria-valuemin={0}
            aria-valuemax={LECTURE_TOTAL_DURATION_SEC}
            aria-valuenow={elapsedSec}
            tabIndex={0}
            onMouseMove={(e) => handleScrubClickOrMove(e, false)}
            onMouseLeave={() => setHoverTimeInfo(null)}
            onClick={(e) => handleScrubClickOrMove(e, true)}
            className="relative h-4 flex items-center cursor-pointer group/bar mb-1"
          >
            <div className="relative w-full h-1 group-hover/bar:h-1.5 bg-white/30 rounded-full overflow-hidden transition-all">
              {/* Red watched fill */}
              <div
                className="h-full bg-red-600 relative"
                style={{ width: `${exactProgressPct}%` }}
              />
              {/* 8 Chapter divider notches */}
              {pkg.chapters.slice(1).map((ch) => (
                <span
                  key={ch.index}
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 w-0.5 bg-black/80"
                  style={{
                    left: `${(ch.startSec / LECTURE_TOTAL_DURATION_SEC) * 100}%`,
                  }}
                />
              ))}
            </div>
            {/* Red scrubber thumb */}
            <div
              className="absolute w-3.5 h-3.5 rounded-full bg-red-600 shadow opacity-0 group-hover/bar:opacity-100 -translate-x-1/2 transition-opacity pointer-events-none"
              style={{ left: `${exactProgressPct}%` }}
            />
          </div>

          {/* YouTube Player Control Buttons Row */}
          <div className="flex items-center justify-between gap-2 text-white">
            {/* Left Controls */}
            <div className="flex items-center gap-1 sm:gap-2 min-w-0">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="p-1.5 hover:bg-white/15 rounded-md cursor-pointer"
                aria-label={isPlaying ? 'Pause' : 'Play'}
                title={isPlaying ? 'Pause (k)' : 'Play (k)'}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                )}
              </button>

              {nextLesson && onPlayNextLesson && (
                <button
                  type="button"
                  onClick={onPlayNextLesson}
                  className="p-1.5 hover:bg-white/15 rounded-md cursor-pointer"
                  aria-label={`Next video: ${nextLesson.title}`}
                  title={`Next: ${nextLesson.title}`}
                >
                  <SkipForward className="w-4 h-4 fill-current" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={() => handleStepSeconds(-10)}
                className="p-1.5 hover:bg-white/15 rounded-md cursor-pointer hidden sm:inline-flex items-center gap-0.5 text-[11px] font-mono"
                title="Rewind 10s (j)"
                aria-label="Rewind 10 seconds"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleStepSeconds(10)}
                className="p-1.5 hover:bg-white/15 rounded-md cursor-pointer hidden sm:inline-flex items-center gap-0.5 text-[11px] font-mono"
                title="Forward 10s (l)"
                aria-label="Forward 10 seconds"
              >
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {/* Volume */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  className="p-1.5 hover:bg-white/15 rounded-md cursor-pointer"
                  aria-label={isMuted ? 'Unmute (m)' : 'Mute (m)'}
                  title={isMuted ? 'Unmute (m)' : 'Mute (m)'}
                >
                  {isMuted || volume <= 0.01 ? (
                    <VolumeX className="w-4 h-4 text-slate-300" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setVolume(v);
                    if (v > 0 && isMuted) setIsMuted(false);
                  }}
                  aria-label="Volume level"
                  className="w-12 sm:w-16 accent-white cursor-pointer hidden sm:block"
                />
              </div>

              {/* Timestamp Clock + Active Chapter */}
              <div className="flex items-center gap-1.5 text-xs font-mono tabular-nums pl-1 truncate">
                <span className="text-white font-medium">
                  {formatClock(elapsedSec)}
                </span>
                <span className="text-white/50">/</span>
                <span className="text-white/75">{pkg.durationFormatted}</span>
                <span className="hidden md:inline-flex items-center gap-0.5 text-slate-300 font-sans text-xs ml-2 truncate">
                  <ChevronRight className="w-3.5 h-3.5 text-white/60 shrink-0" aria-hidden="true" />
                  <span className="truncate">{activeChapter.title}</span>
                </span>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              {pkg.isAdultScience && onChangeLanguageMode && (
                <div
                  role="group"
                  aria-label="Audio & caption language"
                  className="inline-flex items-center rounded bg-white/10 p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onChangeLanguageMode('hi')}
                    className={`px-2 py-0.5 text-[11px] font-semibold rounded cursor-pointer ${
                      languageMode === 'hi'
                        ? 'bg-red-600 text-white'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    हिंदी
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLanguageMode('hinglish')}
                    className={`px-2 py-0.5 text-[11px] font-semibold rounded cursor-pointer ${
                      languageMode === 'hinglish'
                        ? 'bg-red-600 text-white'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    Hinglish
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setCaptionsEnabled((c) => !c)}
                title="Subtitles/CC (c)"
                aria-label="Toggle captions"
                className={`p-1.5 hover:bg-white/15 rounded-md cursor-pointer relative ${
                  captionsEnabled ? 'text-white' : 'text-white/55'
                }`}
              >
                <Captions className="w-4 h-4" aria-hidden="true" />
                {captionsEnabled && (
                  <span className="absolute bottom-0.5 left-1.5 right-1.5 h-0.5 bg-red-600 rounded-full" />
                )}
              </button>

              <button
                type="button"
                onClick={cyclePlaybackSpeed}
                title="Playback speed"
                className="px-2 py-1 hover:bg-white/15 rounded-md text-[11px] font-mono font-semibold cursor-pointer tabular-nums"
              >
                {playbackSpeed}x
              </button>

              {onToggleTheaterMode && (
                <button
                  type="button"
                  onClick={onToggleTheaterMode}
                  title={isTheaterMode ? 'Default view (t)' : 'Theater mode (t)'}
                  aria-label={isTheaterMode ? 'Default view' : 'Theater mode'}
                  className="p-1.5 hover:bg-white/15 rounded-md cursor-pointer hidden lg:inline-flex"
                >
                  <RectangleHorizontal className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={handleToggleFullscreen}
                title="Fullscreen (f)"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                className="p-1.5 hover:bg-white/15 rounded-md cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Compact YouTube Video Chapters Bar Beneath Video */}
      <div className="bg-slate-950 border-t border-slate-800 px-3 py-2 flex items-center gap-2 overflow-x-auto">
        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 shrink-0 pr-1">
          Chapters ({watchedPct}%)
        </span>
        {pkg.chapters.map((ch) => {
          const isCurrent = ch.index === activeChapter.index;
          return (
            <button
              key={ch.index}
              type="button"
              onClick={() => handleJumpToChapter(ch)}
              className={`shrink-0 px-2.5 py-1 rounded-md text-left border transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-red-600/20 border-red-500 text-white'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              <span className="font-mono text-[10px] text-red-400 mr-1.5 tabular-nums">
                {formatClock(ch.startSec)}
              </span>
              <span className="text-[11px] font-medium whitespace-nowrap">
                {ch.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
