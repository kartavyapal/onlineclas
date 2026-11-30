import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CourseLesson,
  CourseRecord,
  LectureLanguageMode,
} from '../types/course';
import {
  buildClass1To10LecturePackage,
  LECTURE_TOTAL_DURATION_SEC,
  LectureChapterSegment,
} from '../utils/class1To10LectureContent';
import { drawCartoonAdultScienceScene } from '../utils/cartoonScienceRenderer';

interface AnimatedLecturePlayerProps {
  lesson: CourseLesson;
  course?: CourseRecord;
  languageMode?: LectureLanguageMode;
  onChangeLanguageMode?: (lang: LectureLanguageMode) => void;
  onProgressPercent: (pct: number) => void;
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
  maxWidth: number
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
  return lines.slice(0, 3);
}

export const AnimatedLecturePlayer: React.FC<AnimatedLecturePlayerProps> = ({
  lesson,
  course,
  languageMode = 'hi',
  onChangeLanguageMode,
  onProgressPercent,
}) => {
  const pkg = useMemo(
    () => buildClass1To10LecturePackage(lesson, course, languageMode),
    [lesson, course, languageMode]
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeCaption, setActiveCaption] = useState<string>(
    pkg.chapters[0]?.captionSummary || ''
  );
  const [voiceStatusLabel, setVoiceStatusLabel] = useState<string>('Ready');

  const lastReportedPctRef = useRef<number>(-1);
  const speechSessionRef = useRef<number>(0);
  const activeChapterIdxRef = useRef<number>(0);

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
    setVoiceStatusLabel(
      typeof window !== 'undefined' && 'speechSynthesis' in window
        ? 'Voice Ready'
        : 'Visual + Captions Ready'
    );
    lastReportedPctRef.current = -1;
    activeChapterIdxRef.current = 0;
  }, [lesson.id]);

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

  const playChapterChime = useCallback(() => {
    if (isMuted || typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.035, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
      setTimeout(() => {
        ctx.close().catch(() => {});
      }, 400);
    } catch {
      // Ignore Web Audio autoplay restrictions
    }
  }, [isMuted]);

  const speakChapterScript = useCallback(
    (chapter: LectureChapterSegment, speed: number) => {
      speechSessionRef.current += 1;
      const mySession = speechSessionRef.current;

      setActiveCaption(chapter.captionSummary);

      if (
        isMuted ||
        typeof window === 'undefined' ||
        !('speechSynthesis' in window)
      ) {
        setVoiceStatusLabel(isMuted ? 'Voice Muted' : 'Visual Captions Active');
        return;
      }

      const synth = window.speechSynthesis;
      synth.cancel();

      const sentences = splitIntoSpeakableSentences(chapter.narrationScript);
      let sentenceIdx = 0;

      const speakNext = () => {
        if (speechSessionRef.current !== mySession) return;
        if (sentenceIdx >= sentences.length) {
          setVoiceStatusLabel('Reading Board Summary');
          return;
        }
        const sentence = sentences[sentenceIdx];
        setActiveCaption(sentence);
        setVoiceStatusLabel(
          pkg.isAdultScience
            ? pkg.languageMode === 'hi'
              ? 'ज्ञान दीदी (हिंदी आवाज़)'
              : 'Gyan Didi (Hinglish Voice)'
            : pkg.isHindiModule
            ? 'Teacher Voice (Hindi)'
            : 'Teacher Voice Active'
        );

        const utterance = new SpeechSynthesisUtterance(sentence);
        utterance.lang = pkg.voiceLang;
        utterance.rate = Math.min(2, Math.max(0.8, speed));
        utterance.pitch = 1.02;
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
          setVoiceStatusLabel('Captions Active');
        };
        synth.speak(utterance);
      };

      speakNext();
    },
    [
      isMuted,
      pickBestVoice,
      pkg.isAdultScience,
      pkg.isHindiModule,
      pkg.languageMode,
      pkg.voiceLang,
    ]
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
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    if (activeChapterIdxRef.current !== activeChapter.index) {
      activeChapterIdxRef.current = activeChapter.index;
      playChapterChime();
    }
    speakChapterScript(activeChapter, playbackSpeed);
  }, [
    isPlaying,
    activeChapter,
    playbackSpeed,
    isMuted,
    playChapterChime,
    speakChapterScript,
  ]);

  // Animated 60fps HTML5 Canvas Blackboard Rendering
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

      // 1. Deep Indigo Classroom Board Background
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#091120');
      bgGrad.addColorStop(1, '#101B33');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle blueprint grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 48) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // 2. Subject-Specific Animated Graphic Zone (Right Side)
      if (pkg.isAdultScience && pkg.sceneKey) {
        drawCartoonAdultScienceScene(
          ctx,
          pkg.sceneKey,
          pkg.languageMode || 'hi',
          t,
          isPlaying,
          pkg.characterQuote || ''
        );
      } else {
        const cx = 1020;
        const cy = 285;
        ctx.save();
        if (pkg.subjectKind === 'maths') {
          // Rotating geometric triangle + coordinate circle
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 128, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
          ctx.beginPath();
          ctx.moveTo(cx - 165, cy);
          ctx.lineTo(cx + 165, cy);
          ctx.moveTo(cx, cy - 165);
          ctx.lineTo(cx, cy + 165);
          ctx.stroke();

          const angle = (isPlaying ? t * 0.45 : 0.4) % (Math.PI * 2);
          const px = cx + Math.cos(angle) * 128;
          const py = cy + Math.sin(angle) * 128;

          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(px, py);
          ctx.lineTo(px, cy);
          ctx.closePath();
          ctx.stroke();

          ctx.fillStyle = '#34D399';
          ctx.beginPath();
          ctx.arc(px, py, 7, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(226, 232, 240, 0.78)';
          ctx.font = '600 15px monospace';
          ctx.fillText('y = f(x) · Visual Geometry', cx - 108, cy + 178);
        } else if (pkg.subjectKind === 'science') {
          // Bohr atomic orbits / molecular particle dynamics
          const radii = [56, 98, 140];
          radii.forEach((r, idx) => {
            ctx.strokeStyle =
              idx === 1 ? 'rgba(52, 211, 153, 0.35)' : 'rgba(56, 189, 248, 0.3)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();

            const theta = (isPlaying ? t * (1.2 - idx * 0.25) : idx * 1.1) + idx * 2;
            const ex = cx + Math.cos(theta) * r;
            const ey = cy + Math.sin(theta) * r;
            ctx.fillStyle = idx === 1 ? '#34D399' : '#38BDF8';
            ctx.beginPath();
            ctx.arc(ex, ey, 6.5, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.fillStyle = '#F59E0B';
          ctx.beginPath();
          ctx.arc(cx, cy, 16 + Math.sin(t * 2) * 1.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(226, 232, 240, 0.78)';
          ctx.font = '600 15px monospace';
          ctx.fillText('Interactive Concept Model', cx - 108, cy + 178);
        } else if (pkg.subjectKind === 'english' || pkg.subjectKind === 'hindi') {
          // Animated layered grammar / script waveform cards
          for (let card = 0; card < 3; card += 1) {
            const offsetY = Math.sin(t * 1.4 + card) * 6;
            const bx = cx - 135;
            const by = cy - 115 + card * 82 + offsetY;
            ctx.fillStyle =
              card === 0
                ? 'rgba(14, 165, 233, 0.16)'
                : card === 1
                ? 'rgba(16, 185, 129, 0.14)'
                : 'rgba(245, 158, 11, 0.14)';
            ctx.strokeStyle =
              card === 0
                ? 'rgba(56, 189, 248, 0.55)'
                : card === 1
                ? 'rgba(52, 211, 153, 0.5)'
                : 'rgba(251, 191, 36, 0.5)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(bx, by, 270, 60, 10);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#F8FAFC';
            ctx.font = '600 15px sans-serif';
            const label =
              pkg.isHindiModule
                ? ['01. वर्ण व मात्रा ज्ञान', '02. शब्द व वाक्य रचना', '03. शुद्ध लेखन अभ्यास'][card]
                : ['01. Grammar & Vocabulary', '02. Clear Sentence Flow', '03. Guided Writing Practice'][card];
            ctx.fillText(label, bx + 20, by + 36);
          }
        } else {
          // Social & CS flowchart pulse
          const nodes = [
            { y: cy - 105, label: '01. Concept & Context' },
            { y: cy - 10, label: '02. Structure & Logic' },
            { y: cy + 85, label: '03. Verified Outcome' },
          ];
          nodes.forEach((n, idx) => {
            const activePulse = isPlaying && Math.floor(t) % 3 === idx;
            ctx.fillStyle = activePulse
              ? 'rgba(14, 165, 233, 0.25)'
              : 'rgba(15, 23, 42, 0.85)';
            ctx.strokeStyle = activePulse ? '#38BDF8' : 'rgba(148, 163, 184, 0.45)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(cx - 130, n.y - 28, 260, 56, 10);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#F8FAFC';
            ctx.font = '600 15px sans-serif';
            ctx.fillText(n.label, cx - 108, n.y + 6);

            if (idx < 2) {
              ctx.strokeStyle = '#38BDF8';
              ctx.beginPath();
              ctx.moveTo(cx, n.y + 28);
              ctx.lineTo(cx, n.y + 65);
              ctx.stroke();
            }
          });
        }
        ctx.restore();
      }

      // 3. Left / Main Instructional Blackboard Content
      const padLeft = 50;
      const contentWidth = pkg.isAdultScience ? 705 : 740;

      // Chapter Kicker
      ctx.fillStyle = '#38BDF8';
      ctx.font = '600 16px monospace';
      ctx.fillText(
        `${pkg.classLabel.toUpperCase()}  ·  CHAPTER 0${activeChapter.index} OF 08  ·  ${formatClock(
          activeChapter.startSec
        )} – ${formatClock(activeChapter.endSec)}`,
        padLeft,
        62
      );

      // Chapter Heading
      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 30px sans-serif';
      const headingLines = wrapCanvasText(
        ctx,
        activeChapter.boardHeading,
        contentWidth
      );
      let cursorY = 112;
      for (const hl of headingLines) {
        ctx.fillText(hl, padLeft, cursorY);
        cursorY += 38;
      }

      // Animated Underline
      const chapterDuration = Math.max(
        1,
        activeChapter.endSec - activeChapter.startSec
      );
      const chapterProgress = Math.min(
        1,
        Math.max(0.08, (elapsedSec - activeChapter.startSec) / chapterDuration)
      );
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(padLeft, cursorY - 18, Math.round(320 * chapterProgress), 4);

      // Step-by-Step Board Points
      cursorY += 20;
      const visiblePoints = activeChapter.boardPoints.slice(0, 4);
      visiblePoints.forEach((pt, idx) => {
        const threshold = idx * 0.16;
        const alpha =
          elapsedSec === 0 && idx === 0
            ? 1
            : chapterProgress >= threshold
            ? 1
            : 0.32;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#38BDF8';
        ctx.font = '700 16px monospace';
        ctx.fillText(`0${idx + 1}`, padLeft, cursorY);

        ctx.fillStyle = '#E2E8F0';
        ctx.font = '500 19px sans-serif';
        const ptLines = wrapCanvasText(ctx, pt, contentWidth - 44);
        ptLines.forEach((pl, li) => {
          ctx.fillText(pl, padLeft + 40, cursorY + li * 25);
        });
        cursorY += Math.max(40, ptLines.length * 25 + 14);
        ctx.restore();
      });

      // Highlighted Worked Example / Rule Box
      const boxW = pkg.isAdultScience ? 710 : 745;
      const boxY = Math.max(cursorY + 8, 458);
      const boxH = 148;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(padLeft, boxY, boxW, boxH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#34D399';
      ctx.font = '700 15px monospace';
      ctx.fillText(activeChapter.workedBoxTitle, padLeft + 20, boxY + 28);

      ctx.fillStyle = '#F1F5F9';
      ctx.font = '500 17px sans-serif';
      let lineY = boxY + 56;
      activeChapter.workedBoxLines.slice(0, 3).forEach((wl) => {
        const wLines = wrapCanvasText(ctx, `• ${wl}`, boxW - 40);
        wLines.slice(0, 2).forEach((sub) => {
          if (lineY < boxY + boxH - 12) {
            ctx.fillText(sub, padLeft + 20, lineY);
            lineY += 23;
          }
        });
      });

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
  }, [pkg, activeChapter, elapsedSec, isPlaying]);

  const handleTogglePlay = () => {
    if (elapsedSec >= LECTURE_TOTAL_DURATION_SEC) {
      setElapsedSec(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleJumpToChapter = (ch: LectureChapterSegment) => {
    activeChapterIdxRef.current = ch.index;
    setElapsedSec(ch.startSec);
    setActiveCaption(ch.captionSummary);
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  const handleStepSeconds = (delta: number) => {
    setElapsedSec((prev) =>
      Math.max(0, Math.min(LECTURE_TOTAL_DURATION_SEC, prev + delta))
    );
  };

  const handleToggleFullscreen = async () => {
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
  };

  const watchedPct = Math.min(
    100,
    Math.round((elapsedSec / LECTURE_TOTAL_DURATION_SEC) * 100)
  );

  return (
    <div ref={containerRef} className="w-full bg-slate-950">
      {/* 16:9 Animated Blackboard Theater + Synchronized Voice Captions */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          className="w-full h-full object-contain block"
        />

        {/* Bottom Voice Caption Scrim (>=4.5:1 contrast per design guideline) */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 sm:px-6 pt-8 pb-3.5 pointer-events-none">
          <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-sky-300 mb-1">
            <span>
              {isPlaying ? voiceStatusLabel : 'Paused · Click Play for Voice Narration'}
            </span>
            <span className="tabular-nums">
              {formatClock(elapsedSec)} / {pkg.durationFormatted} ({watchedPct}%)
            </span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-white leading-snug line-clamp-2">
            {activeCaption || activeChapter.captionSummary}
          </p>
        </div>

        {!isPlaying && elapsedSec === 0 && (
          <button
            type="button"
            onClick={handleTogglePlay}
            className="absolute inset-0 flex items-center justify-center bg-slate-950/35 hover:bg-slate-950/20 transition-colors cursor-pointer group"
            aria-label="Play 32-minute animated lecture with voice narration"
          >
            <span className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-sky-600 group-hover:bg-sky-500 text-white font-semibold text-sm shadow-lg transition-colors">
              <Play className="w-5 h-5 fill-current" aria-hidden="true" />
              <span>
                {pkg.isAdultScience
                  ? pkg.languageMode === 'hi'
                    ? 'ज्ञान दीदी का कार्टून वीडियो चलाएं (32:00)'
                    : 'Play Cartoon Science + Voice (32:00)'
                  : 'Play 32:00 Animated Lecture & Voice'}
              </span>
            </span>
          </button>
        )}
      </div>

      {/* Interactive Playback & Voice Controls */}
      <div className="bg-slate-900 border-t border-slate-800 px-3 sm:px-4 py-2.5 space-y-2.5">
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={LECTURE_TOTAL_DURATION_SEC}
            value={elapsedSec}
            onChange={(e) => setElapsedSec(Number(e.target.value))}
            aria-label="Lecture timeline scrubber"
            className="w-full accent-sky-500 cursor-pointer"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-600 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px]"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{elapsedSec > 0 ? 'Resume' : 'Play Lecture'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleStepSeconds(-15)}
              title="Back 15 seconds"
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer whitespace-nowrap shrink-0 min-h-[38px]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>15s</span>
            </button>

            <button
              type="button"
              onClick={() => handleStepSeconds(15)}
              title="Forward 15 seconds"
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer whitespace-nowrap shrink-0 min-h-[38px]"
            >
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>15s</span>
            </button>

            <button
              type="button"
              disabled={activeChapter.index <= 1}
              onClick={() => {
                const prevCh = pkg.chapters[activeChapter.index - 2];
                if (prevCh) handleJumpToChapter(prevCh);
              }}
              title="Previous chapter"
              className="p-2 text-slate-200 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded-lg cursor-pointer min-h-[38px]"
              aria-label="Previous chapter"
            >
              <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              disabled={activeChapter.index >= pkg.chapters.length}
              onClick={() => {
                const nextCh = pkg.chapters[activeChapter.index];
                if (nextCh) handleJumpToChapter(nextCh);
              }}
              title="Next chapter"
              className="p-2 text-slate-200 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded-lg cursor-pointer min-h-[38px]"
              aria-label="Next chapter"
            >
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {pkg.isAdultScience && onChangeLanguageMode && (
              <div
                role="group"
                aria-label="Choose Hindi or Hinglish language"
                className="inline-flex items-center rounded-lg border border-slate-700 bg-slate-800 p-0.5 min-h-[38px]"
              >
                <button
                  type="button"
                  onClick={() => onChangeLanguageMode('hi')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    languageMode === 'hi'
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  हिंदी
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLanguageMode('hinglish')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    languageMode === 'hinglish'
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Hinglish
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px] ${
                isMuted
                  ? 'bg-slate-800 border-slate-700 text-slate-300'
                  : 'bg-emerald-950/80 border-emerald-700/70 text-emerald-200'
              }`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Voice Muted</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Voice On</span>
                </>
              )}
            </button>

            <select
              aria-label="Lecture playback speed"
              value={playbackSpeed}
              onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
              className="px-2.5 py-2 text-xs font-mono font-semibold text-slate-100 bg-slate-800 border border-slate-700 rounded-lg cursor-pointer min-h-[38px]"
            >
              <option value={1}>1.0x</option>
              <option value={1.25}>1.25x</option>
              <option value={1.5}>1.5x</option>
              <option value={2}>2.0x</option>
            </select>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="p-2 text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer min-h-[38px]"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* 8-Chapter 32-Minute Interactive Jump Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">
          {pkg.chapters.map((ch) => {
            const isCurrent = ch.index === activeChapter.index;
            return (
              <button
                key={ch.index}
                type="button"
                onClick={() => handleJumpToChapter(ch)}
                className={`px-2.5 py-1.5 text-left rounded-md border text-[11px] transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-sky-950/90 border-sky-500 text-sky-100'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="font-mono text-sky-400 tabular-nums">
                  0{ch.index} · {formatClock(ch.startSec)}
                </div>
                <div className="truncate font-medium">{ch.title}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
