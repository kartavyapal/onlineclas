import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { VideoCutSegment } from '../types/course';
import { sanitizeCutSegments } from '../utils/videoTrim';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      host?: string;
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiLoadPromise: Promise<YTNamespace> | null = null;

function loadStreamApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Browser environment required'));
  }
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (apiLoadPromise) {
    return apiLoadPromise;
  }

  apiLoadPromise = new Promise<YTNamespace>((resolve, reject) => {
    const existingScript = document.querySelector(
      'script[data-lumina-stream-api="true"]'
    );
    const prevReady = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      if (window.YT) {
        resolve(window.YT);
      } else {
        reject(new Error('Stream player failed to initialize'));
      }
    };

    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.dataset.luminaStreamApi = 'true';
      script.onerror = () => {
        apiLoadPromise = null;
        reject(new Error('Unable to load video stream library'));
      };
      document.head.appendChild(script);
    }
  });

  return apiLoadPromise;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(
      2,
      '0'
    )}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface StreamVideoPlayerProps {
  mediaKey: string;
  title: string;
  clipStartSec?: number;
  cutEndSec?: number;
  cutSegments?: VideoCutSegment[];
  maskSubscribeOverlay?: boolean;
  onProgressPercent: (pct: number) => void;
}

export const StreamVideoPlayer: React.FC<StreamVideoPlayerProps> = ({
  mediaKey,
  title,
  clipStartSec = 0,
  cutEndSec = 0,
  cutSegments,
  maskSubscribeOverlay = true,
  onProgressPercent,
}) => {
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const playerMountId = `gp-lesson-stream-${reactId}`;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const onProgressRef = useRef(onProgressPercent);
  onProgressRef.current = onProgressPercent;
  const shieldTimerRef = useRef<number | null>(null);

  const normalizedCuts = useMemo(
    () => sanitizeCutSegments(cutSegments),
    [cutSegments]
  );
  const cutsRef = useRef<VideoCutSegment[]>(normalizedCuts);
  cutsRef.current = normalizedCuts;

  const safeStartSec = Math.max(0, Math.trunc(clipStartSec || 0));
  const safeCutEndSec = Math.max(0, Math.trunc(cutEndSec || 0));
  const trimBoundsRef = useRef({ start: safeStartSec, cutEnd: safeCutEndSec });
  trimBoundsRef.current = { start: safeStartSec, cutEnd: safeCutEndSec };

  const [ready, setReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [startupShield, setStartupShield] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(safeStartSec);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  const triggerStartupShield = (ms = 4000) => {
    setStartupShield(true);
    if (shieldTimerRef.current !== null) {
      window.clearTimeout(shieldTimerRef.current);
    }
    shieldTimerRef.current = window.setTimeout(() => {
      setStartupShield(false);
      shieldTimerRef.current = null;
    }, ms);
  };

  useEffect(() => {
    return () => {
      if (shieldTimerRef.current !== null) {
        window.clearTimeout(shieldTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    setIsPlaying(false);
    setIsBuffering(false);
    setStartupShield(true);
    setHasEnded(false);
    setCurrentTime(trimBoundsRef.current.start);
    setDuration(0);
    setPlaybackError(null);

    loadStreamApi()
      .then((YT) => {
        if (cancelled) return;
        const mountEl = document.getElementById(playerMountId);
        if (!mountEl) return;

        playerRef.current = new YT.Player(mountEl, {
          host: 'https://www.youtube-nocookie.com',
          videoId: mediaKey,
          width: '100%',
          height: '100%',
          playerVars: {
            controls: 0,
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
            cc_load_policy: 0,
            disablekb: 1,
            fs: 0,
            playsinline: 1,
            start: trimBoundsRef.current.start,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (cancelled) return;
              setReady(true);
              const dur = playerRef.current?.getDuration() || 0;
              if (dur > 0) setDuration(dur);
              if (trimBoundsRef.current.start > 0) {
                playerRef.current?.seekTo(trimBoundsRef.current.start, true);
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const state = event.data;
              if (state === 1) {
                setIsPlaying(true);
                setIsBuffering(false);
                setHasEnded(false);
                triggerStartupShield(4200);
                const dur = playerRef.current?.getDuration() || 0;
                if (dur > 0) setDuration(dur);
              } else if (state === 3) {
                setIsBuffering(true);
                triggerStartupShield(4200);
              } else if (state === 2) {
                setIsPlaying(false);
                setIsBuffering(false);
              } else if (state === 0) {
                setIsPlaying(false);
                setIsBuffering(false);
                setHasEnded(true);
                onProgressRef.current(100);
              }
            },
            onError: () => {
              if (cancelled) return;
              setPlaybackError(
                'This lecture stream is unavailable for embedded playback. Please contact your course teacher.'
              );
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          setPlaybackError('Unable to initialize the lecture video stream.');
        }
      });

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignore cleanup errors
      }
      playerRef.current = null;
    };
  }, [mediaKey, playerMountId]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      const cur = player.getCurrentTime() || 0;
      const dur = player.getDuration() || 0;
      const { start, cutEnd } = trimBoundsRef.current;
      const effectiveStart =
        dur > 0 ? Math.min(start, Math.max(0, dur - 1)) : start;
      const effectiveEnd =
        dur > 0 ? Math.max(effectiveStart + 1, dur - cutEnd) : 0;

      if (dur > 0) {
        setDuration(dur);
      }

      // Skip intro segment if playback sits before clipStartSec
      if (cur < effectiveStart - 0.6) {
        triggerStartupShield(2500);
        player.seekTo(effectiveStart, true);
        setCurrentTime(effectiveStart);
        return;
      }

      // Skip middle cut segments (e.g., "Like & Subscribe" segments)
      for (const seg of cutsRef.current) {
        if (cur >= seg.startSec && cur < seg.endSec - 0.25) {
          const jumpTarget = Math.min(
            effectiveEnd > 0 ? effectiveEnd : seg.endSec,
            seg.endSec
          );
          triggerStartupShield(2500);
          player.seekTo(jumpTarget, true);
          setCurrentTime(jumpTarget);
          return;
        }
      }

      // Auto-stop BEFORE outro / End-Screen cards appear
      if (dur > 0 && effectiveEnd > 0 && cur >= effectiveEnd) {
        player.pauseVideo();
        setIsPlaying(false);
        setIsBuffering(false);
        setHasEnded(true);
        setCurrentTime(effectiveEnd);
        onProgressRef.current(100);
        return;
      }

      setCurrentTime(cur);
      if (dur > 0 && effectiveEnd > effectiveStart) {
        const pct = Math.min(
          100,
          Math.max(
            0,
            Math.round(
              ((cur - effectiveStart) / (effectiveEnd - effectiveStart)) * 100
            )
          )
        );
        onProgressRef.current(pct);
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const effectiveStart =
    duration > 0
      ? Math.min(safeStartSec, Math.max(0, duration - 1))
      : safeStartSec;
  const effectiveEnd =
    duration > 0
      ? Math.max(effectiveStart + 1, duration - safeCutEndSec)
      : 0;
  const trimmedDuration =
    effectiveEnd > effectiveStart ? effectiveEnd - effectiveStart : 0;
  const trimmedCurrentTime = Math.max(
    0,
    Math.min(
      trimmedDuration > 0 ? trimmedDuration : Math.max(0, currentTime - effectiveStart),
      currentTime - effectiveStart
    )
  );

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player || !ready) return;
    if (hasEnded) {
      triggerStartupShield(4200);
      player.seekTo(effectiveStart, true);
      setCurrentTime(effectiveStart);
      setHasEnded(false);
      player.playVideo();
      return;
    }
    if (isPlaying) {
      player.pauseVideo();
    } else {
      if (currentTime < effectiveStart) {
        player.seekTo(effectiveStart, true);
      }
      triggerStartupShield(4200);
      player.playVideo();
    }
  };

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player || !ready) return;
    if (isMuted) {
      player.unMute();
      setIsMuted(false);
    } else {
      player.mute();
      setIsMuted(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const offsetSec = Number(e.target.value);
    let targetRealSec = effectiveStart + offsetSec;
    for (const seg of normalizedCuts) {
      if (targetRealSec >= seg.startSec && targetRealSec < seg.endSec) {
        targetRealSec = seg.endSec;
      }
    }
    if (effectiveEnd > 0) {
      targetRealSec = Math.min(effectiveEnd - 0.5, targetRealSec);
    }
    setCurrentTime(targetRealSec);
    triggerStartupShield(3800);
    playerRef.current?.seekTo(targetRealSec, true);
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen().catch(() => {});
    }
  };

  if (playbackError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-950 text-slate-200 gap-2">
        <AlertCircle className="w-7 h-7 text-amber-400" aria-hidden="true" />
        <p className="text-sm font-medium">{playbackError}</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-slate-950 overflow-hidden select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Edge-cropped, pointer-shielded video stage (removes external chrome & watermarks) */}
      <div className="w-full h-full pointer-events-none scale-[1.09]">
        <div id={playerMountId} className="w-full h-full" />
      </div>

      {/* Permanent Top Header Mask — hides any external video title/channel bar */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 z-20 pointer-events-none transition-all duration-300 flex items-center justify-between px-4 ${
          startupShield
            ? 'h-16 bg-slate-950'
            : 'h-10 bg-gradient-to-b from-slate-950 via-slate-950/90 to-transparent'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span className="text-[11px] font-semibold text-slate-200 truncate">
            Gyana Pulse Classroom · {title}
          </span>
        </div>
      </div>

      {/* Lower-Third Banner Mask — covers on-screen "Like & Subscribe" popups & channel watermarks */}
      {maskSubscribeOverlay && isPlaying && !hasEnded && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-12 z-20 h-11 bg-slate-950/95 border-t border-white/5 px-4 flex items-center justify-between pointer-events-none"
        >
          <span className="text-[11px] font-medium text-slate-300 truncate">
            {title}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-sky-300 bg-sky-950/80 border border-sky-800/60 px-2 py-0.5 rounded shrink-0">
            Gyana Pulse Verified
          </span>
        </div>
      )}

      {/* Startup/Seek Bottom Shield to block transient bottom-right external watermark */}
      {startupShield && isPlaying && !maskSubscribeOverlay && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-12 z-20 h-12 bg-slate-950 pointer-events-none"
        />
      )}

      {/* Transparent full-stage click shield */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
        className="absolute inset-0 z-10 w-full h-full bg-transparent cursor-pointer focus:outline-none"
      />

      {/* 100% Opaque Cover when paused, loading, buffering, or ended — masks external pause/end cards completely */}
      {(!isPlaying || isBuffering || hasEnded) && (
        <div className="absolute inset-0 z-20 bg-slate-950 flex flex-col items-center justify-center gap-4 px-6 text-center pointer-events-none">
          <div className="space-y-1 max-w-md">
            <p className="text-[11px] font-mono uppercase tracking-wider text-sky-400">
              Gyana Pulse Video Lecture
            </p>
            <h3 className="font-display text-base sm:text-lg font-semibold text-white line-clamp-2">
              {title}
            </h3>
          </div>
          <button
            type="button"
            disabled={!ready}
            onClick={togglePlay}
            className="pointer-events-auto inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-600 disabled:bg-slate-700 rounded-full shadow-lg transition-colors cursor-pointer"
          >
            {isBuffering ? (
              <span>Buffering Lecture...</span>
            ) : hasEnded ? (
              <>
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Replay Lecture</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>{ready ? 'Play Lecture' : 'Loading Video...'}</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Custom Gyana Pulse Control Bar */}
      <div className="absolute inset-x-0 bottom-0 z-30 h-12 bg-slate-950 border-t border-white/10 px-4 flex items-center gap-3 text-white">
        <button
          type="button"
          onClick={togglePlay}
          disabled={!ready}
          className="p-1.5 rounded hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-50"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
          )}
        </button>

        <input
          type="range"
          min={0}
          max={trimmedDuration > 0 ? trimmedDuration : 100}
          value={trimmedDuration > 0 ? trimmedCurrentTime : 0}
          onChange={handleSeek}
          disabled={!ready || trimmedDuration <= 0}
          aria-label="Seek lecture timeline"
          className="flex-1 h-1.5 accent-sky-500 cursor-pointer"
        />

        <span className="text-[11px] font-mono tabular-nums text-slate-200 whitespace-nowrap">
          {formatSeconds(trimmedCurrentTime)} / {formatSeconds(trimmedDuration)}
        </span>

        <button
          type="button"
          onClick={toggleMute}
          disabled={!ready}
          className="p-1.5 rounded hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-50"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Volume2 className="w-4 h-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={handleFullscreen}
          className="p-1.5 rounded hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Toggle fullscreen"
        >
          <Maximize2 className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
