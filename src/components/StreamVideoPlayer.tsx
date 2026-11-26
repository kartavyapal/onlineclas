import React, { useEffect, useId, useRef, useState } from 'react';
import {
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  AlertCircle,
} from 'lucide-react';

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
  PlayerState?: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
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
  onProgressPercent: (pct: number) => void;
}

export const StreamVideoPlayer: React.FC<StreamVideoPlayerProps> = ({
  mediaKey,
  title,
  onProgressPercent,
}) => {
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const playerMountId = `lumina-stream-${reactId}`;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const onProgressRef = useRef(onProgressPercent);
  onProgressRef.current = onProgressPercent;

  const [ready, setReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    setIsPlaying(false);
    setHasEnded(false);
    setCurrentTime(0);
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
            disablekb: 1,
            fs: 0,
            playsinline: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (cancelled) return;
              setReady(true);
              const dur = playerRef.current?.getDuration() || 0;
              if (dur > 0) setDuration(dur);
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const state = event.data;
              if (state === 1) {
                setIsPlaying(true);
                setHasEnded(false);
                const dur = playerRef.current?.getDuration() || 0;
                if (dur > 0) setDuration(dur);
              } else if (state === 2) {
                setIsPlaying(false);
              } else if (state === 0) {
                setIsPlaying(false);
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
      setCurrentTime(cur);
      if (dur > 0) {
        setDuration(dur);
        const pct = Math.min(100, Math.round((cur / dur) * 100));
        onProgressRef.current(pct);
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player || !ready) return;
    if (hasEnded) {
      player.seekTo(0, true);
      player.playVideo();
      return;
    }
    if (isPlaying) {
      player.pauseVideo();
    } else {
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
    const nextSec = Number(e.target.value);
    setCurrentTime(nextSec);
    playerRef.current?.seekTo(nextSec, true);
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
      {/* Clipped, pointer-shielded embed frame */}
      <div className="w-full h-full pointer-events-none scale-[1.04]">
        <div id={playerMountId} className="w-full h-full" />
      </div>

      {/* Transparent click shield blocks direct iframe clicks/branding */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
        className="absolute inset-0 z-10 w-full h-full bg-transparent cursor-pointer focus:outline-none"
      />

      {/* Custom Center Overlay when paused or ended (masks third-party pause/end cards) */}
      {!isPlaying && (
        <div className="absolute inset-0 z-20 bg-slate-950/75 flex flex-col items-center justify-center gap-3 pointer-events-none">
          <button
            type="button"
            disabled={!ready}
            onClick={togglePlay}
            className="pointer-events-auto inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-600 disabled:bg-slate-700 rounded-full shadow-lg transition-colors cursor-pointer"
          >
            {hasEnded ? (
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

      {/* Custom LuminaCourse Control Bar */}
      <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent px-4 py-3 flex items-center gap-3 text-white">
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
          max={duration > 0 ? duration : 100}
          value={duration > 0 ? currentTime : 0}
          onChange={handleSeek}
          disabled={!ready || duration <= 0}
          aria-label="Seek lecture timeline"
          className="flex-1 h-1.5 accent-sky-500 cursor-pointer"
        />

        <span className="text-[11px] font-mono tabular-nums text-slate-200 whitespace-nowrap">
          {formatSeconds(currentTime)} / {formatSeconds(duration)}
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
