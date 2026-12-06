import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Scissors,
  Share2,
  Sparkles,
  ThumbsUp,
  Trash2,
} from 'lucide-react';
import {
  CourseLesson,
  CourseRecord,
  LectureLanguageMode,
  SOLE_TEACHER_NAME,
} from '../types/course';
import { StreamVideoPlayer } from './StreamVideoPlayer';
import { AnimatedLecturePlayer } from './AnimatedLecturePlayer';
import {
  buildClass1To10LecturePackage,
  isClass1To10AnimatedLesson,
} from '../utils/class1To10LectureContent';
import { getAdultScienceMetaByLessonId } from '../data/adultScienceCourses';

interface VideoStageProps {
  activeCourse?: CourseRecord;
  lessons: CourseLesson[];
  activeLesson: CourseLesson | undefined;
  activeLessonId: string;
  onSelectLesson: (id: string) => void;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  watchedPercent: number;
  onVideoTimeUpdate: () => void;
  onStreamProgress: (lessonId: string, pct: number) => void;
  onToggleComplete: () => void;
  isTeacher: boolean;
  onRemoveLesson: (lesson: CourseLesson) => void;
  onEditLessonTrim?: (lesson: CourseLesson) => void;
  languageMode?: LectureLanguageMode;
  onChangeLanguageMode?: (lang: LectureLanguageMode) => void;
  onOpenQuickQuiz?: () => void;
  channelName?: string;
  autoplayNext?: boolean;
  isTheaterMode?: boolean;
  onToggleTheaterMode?: () => void;
  renderMode?: 'full' | 'playerOnly' | 'metaOnly';
  seekRequest?: { seq: number; sec: number } | null;
  onRequestSeek?: (sec: number) => void;
}

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const VideoStage: React.FC<VideoStageProps> = ({
  activeCourse,
  lessons,
  activeLesson,
  activeLessonId,
  onSelectLesson,
  videoRef,
  watchedPercent,
  onVideoTimeUpdate,
  onStreamProgress,
  onToggleComplete,
  isTeacher,
  onRemoveLesson,
  onEditLessonTrim,
  languageMode = 'hi',
  onChangeLanguageMode,
  onOpenQuickQuiz,
  channelName = SOLE_TEACHER_NAME,
  autoplayNext = true,
  isTheaterMode = false,
  onToggleTheaterMode,
  renderMode = 'full',
  seekRequest = null,
  onRequestSeek,
}) => {
  const [descExpanded, setDescExpanded] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('gyana_liked_videos_v1');
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [subscribedChannel, setSubscribedChannel] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gyana_channel_followed_v1') === 'true';
    } catch {
      return false;
    }
  });

  const canDeleteLesson = (_lesson: CourseLesson) => isTeacher;

  const activeIndex = lessons.findIndex((l) => l.id === activeLessonId);
  const nextLesson =
    activeIndex >= 0 && activeIndex + 1 < lessons.length
      ? lessons[activeIndex + 1]
      : null;

  const lecturePkg = useMemo(() => {
    if (!activeLesson) return null;
    if (!isClass1To10AnimatedLesson(activeLesson, activeCourse)) return null;
    return buildClass1To10LecturePackage(activeLesson, activeCourse, languageMode);
  }, [activeLesson, activeCourse, languageMode]);

  const isLiked = activeLesson ? Boolean(likedIds[activeLesson.id]) : false;

  const toggleLike = () => {
    if (!activeLesson) return;
    setLikedIds((prev) => {
      const next = { ...prev, [activeLesson.id]: !prev[activeLesson.id] };
      try {
        localStorage.setItem('gyana_liked_videos_v1', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const toggleFollowChannel = () => {
    setSubscribedChannel((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('gyana_channel_followed_v1', String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleShareLink = async () => {
    try {
      const url = typeof window !== 'undefined' ? window.location.href : '';
      if (url && navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setCopiedShare(true);
        window.setTimeout(() => setCopiedShare(false), 2000);
      }
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const handleTimestampSeek = (sec: number) => {
    if (onRequestSeek) {
      onRequestSeek(sec);
      return;
    }
    if (videoRef.current && Number.isFinite(sec)) {
      videoRef.current.currentTime = sec;
      videoRef.current.play().catch(() => {});
    }
  };

  const enforceVideoTrim = (lesson: CourseLesson) => {
    const vid = videoRef.current;
    if (!vid) return;
    const dur = vid.duration;
    const startSec = Math.max(0, lesson.clipStartSec || 0);
    const cutEnd = Math.max(0, lesson.cutEndSec || 0);
    const cur = vid.currentTime || 0;

    if (startSec > 0 && cur < startSec - 0.5) {
      vid.currentTime = startSec;
      return;
    }

    if (Array.isArray(lesson.cutSegments)) {
      for (const seg of lesson.cutSegments) {
        if (cur >= seg.startSec && cur < seg.endSec - 0.25) {
          vid.currentTime = seg.endSec;
          return;
        }
      }
    }

    if (dur && Number.isFinite(dur) && cutEnd > 0) {
      const effectiveEnd = Math.max(startSec + 1, dur - cutEnd);
      if (cur >= effectiveEnd) {
        vid.pause();
        onStreamProgress(lesson.id, 100);
      }
    }
  };

  if (!activeLesson) {
    if (renderMode === 'metaOnly') return null;
    return (
      <section
        id="video-stage"
        className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500"
      >
        {isTeacher
          ? 'Select or add a video module from the playlist to begin.'
          : 'Select a video episode from the playlist to start watching.'}
      </section>
    );
  }

  const isAnimatedClassLecture = isClass1To10AnimatedLesson(
    activeLesson,
    activeCourse
  );
  const adultMeta = getAdultScienceMetaByLessonId(activeLesson.id);
  const displayTitle = adultMeta
    ? adultMeta.title[languageMode]
    : activeLesson.title;
  const displaySubtitle = adultMeta
    ? adultMeta.subtitle[languageMode]
    : activeLesson.subtitle;
  const presenterLabel = lecturePkg?.isAdultScience
    ? languageMode === 'hi'
      ? `ज्ञान दीदी · ${channelName}`
      : `Gyan Didi · ${channelName}`
    : `${channelName} Studio`;

  const renderPlayerFrame = () => (
    <div className="rounded-xl overflow-hidden bg-black border border-slate-800/80 shadow-md">
      {activeLesson.sourceType === 'external_stream' && activeLesson.mediaKey ? (
        <div className="bg-slate-950 aspect-video w-full relative flex items-center justify-center">
          <StreamVideoPlayer
            key={activeLesson.id}
            mediaKey={activeLesson.mediaKey}
            title={displayTitle}
            clipStartSec={activeLesson.clipStartSec}
            cutEndSec={activeLesson.cutEndSec}
            cutSegments={activeLesson.cutSegments}
            maskSubscribeOverlay={activeLesson.maskSubscribeOverlay}
            onProgressPercent={(pct) => onStreamProgress(activeLesson.id, pct)}
          />
        </div>
      ) : isAnimatedClassLecture ? (
        <AnimatedLecturePlayer
          key={activeLesson.id}
          lesson={activeLesson}
          course={activeCourse}
          channelName={channelName}
          languageMode={languageMode}
          onChangeLanguageMode={onChangeLanguageMode}
          onProgressPercent={(pct) => onStreamProgress(activeLesson.id, pct)}
          nextLesson={nextLesson}
          onPlayNextLesson={
            nextLesson ? () => onSelectLesson(nextLesson.id) : undefined
          }
          onOpenQuickQuiz={onOpenQuickQuiz}
          autoplayNext={autoplayNext}
          isTheaterMode={isTheaterMode}
          onToggleTheaterMode={onToggleTheaterMode}
          seekRequest={seekRequest}
        />
      ) : (
        <div className="bg-slate-950 aspect-video w-full relative flex items-center justify-center">
          {activeLesson.videoUrl ? (
            <div className="relative w-full h-full">
              <video
                ref={videoRef}
                key={activeLesson.id}
                src={activeLesson.videoUrl}
                poster={activeLesson.posterUrl || undefined}
                controls
                controlsList="nodownload"
                playsInline
                preload="metadata"
                onLoadedMetadata={() => {
                  if (
                    videoRef.current &&
                    activeLesson.clipStartSec &&
                    activeLesson.clipStartSec > 0
                  ) {
                    videoRef.current.currentTime = activeLesson.clipStartSec;
                  }
                }}
                onTimeUpdate={() => {
                  enforceVideoTrim(activeLesson);
                  onVideoTimeUpdate();
                }}
                onEnded={() => {
                  onStreamProgress(activeLesson.id, 100);
                  if (autoplayNext && nextLesson) {
                    onSelectLesson(nextLesson.id);
                  }
                }}
                className="w-full h-full object-contain"
              >
                Your browser does not support HTML5 video playback.
              </video>
              {activeLesson.maskSubscribeOverlay && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-12 h-10 bg-slate-950/90 border-t border-white/5 px-4 flex items-center justify-between pointer-events-none"
                >
                  <span className="text-[11px] font-medium text-slate-300 truncate">
                    {displayTitle}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-sky-300">
                    Gyana Pulse Studio
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="w-full h-full bg-slate-900 p-6 sm:p-8 flex flex-col justify-between text-left overflow-y-auto">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-xs text-sky-300 font-medium">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Study Guide</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {activeLesson.durationLabel}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-2xl font-semibold text-white">
                  {displayTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeLesson.topicContext || displaySubtitle}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );

  const renderYouTubeWatchMeta = () => (
    <div className="space-y-4">
      {/* Video Headline */}
      <div className="space-y-2">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          {displayTitle}
        </h2>

        {/* Channel & Action Toolbar (YouTube Watch Bar) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 pt-1">
          {/* Creator Channel Strip */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-rose-700 text-white font-display font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
              {(channelName || 'G').charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-slate-900 truncate">
                  {presenterLabel}
                </span>
                <BadgeCheck
                  className="w-4 h-4 text-sky-600 shrink-0"
                  aria-hidden="true"
                />
              </div>
              <p className="text-xs text-slate-500 truncate">
                {activeCourse?.track || 'Educational Channel'} ·{' '}
                <span className="font-mono tabular-nums">
                  {lessons.length} Videos
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={toggleFollowChannel}
              className={`ml-1 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[36px] ${
                subscribedChannel
                  ? 'bg-slate-200 text-slate-900 hover:bg-slate-300'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <Bell className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{subscribedChannel ? 'Followed' : 'Follow Channel'}</span>
            </button>
          </div>

          {/* Action Chips Row (Like, Share, Quick Quiz, Module Test) */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLike}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full border transition-colors cursor-pointer min-h-[36px] ${
                isLiked
                  ? 'bg-red-50 border-red-200 text-red-700'
                  : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200/80'
              }`}
            >
              <ThumbsUp
                className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{isLiked ? 'Liked' : 'Helpful'}</span>
            </button>

            <button
              type="button"
              onClick={handleShareLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-800 rounded-full transition-colors cursor-pointer min-h-[36px]"
            >
              {copiedShare ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span className="text-emerald-700">Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Share</span>
                </>
              )}
            </button>

            {onOpenQuickQuiz && (
              <button
                type="button"
                onClick={onOpenQuickQuiz}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-sky-900 bg-sky-100 hover:bg-sky-200/80 border border-sky-200 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                <span>
                  {adultMeta
                    ? languageMode === 'hi'
                      ? 'क्विक क्विज़ (3)'
                      : 'Quick Quiz (3)'
                    : 'Quick Quiz (3)'}
                </span>
              </button>
            )}

            {isTeacher ? (
              <button
                type="button"
                onClick={onToggleComplete}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  activeLesson.completed
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                    : 'bg-sky-700 text-white hover:bg-sky-800'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {activeLesson.completed ? 'Completed (Preview)' : 'Mark Complete'}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('module-test-panel');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  activeLesson.completed && activeLesson.moduleTestPassed
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                    : 'bg-red-600 text-white hover:bg-red-700'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {activeLesson.completed && activeLesson.moduleTestPassed
                    ? 'Module Test Passed'
                    : 'Module Test (80%+)'}
                </span>
              </button>
            )}

            {isTeacher && activeLesson.isTeacherPublished && onEditLessonTrim && (
              <button
                type="button"
                onClick={() => onEditLessonTrim(activeLesson)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
              >
                <Scissors className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                <span>Trim / Mask</span>
              </button>
            )}

            {canDeleteLesson(activeLesson) && (
              <button
                type="button"
                onClick={() => onRemoveLesson(activeLesson)}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Collapsible YouTube Description & Clickable Timestamp Chapters Box */}
      <div className="bg-slate-100 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-800">
            <span className="font-mono tabular-nums">
              EP {String(activeLesson.order).padStart(2, '0')} of{' '}
              {String(lessons.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {lecturePkg ? lecturePkg.durationFormatted : activeLesson.durationLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              Watched {watchedPercent}%
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={
                activeLesson.completed ? 'text-emerald-700' : 'text-slate-600'
              }
            >
              {activeLesson.completed ? 'Completed' : 'In Progress'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setDescExpanded((v) => !v)}
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 hover:text-sky-700 cursor-pointer"
          >
            <span>{descExpanded ? 'Show less' : 'Timestamps & Summary'}</span>
            {descExpanded ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <p className={`text-sm text-slate-700 leading-relaxed ${descExpanded ? '' : 'line-clamp-2'}`}>
          {displaySubtitle}{' '}
          {activeLesson.topicContext && descExpanded
            ? `— ${activeLesson.topicContext}`
            : ''}
        </p>

        {descExpanded && (
          <div className="pt-2 border-t border-slate-200/80 space-y-3">
            {lecturePkg && lecturePkg.chapters.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Video Chapters (Click Timestamp to Jump)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {lecturePkg.chapters.map((ch) => (
                    <button
                      key={ch.index}
                      type="button"
                      onClick={() => handleTimestampSeek(ch.startSec)}
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white hover:bg-sky-50 border border-slate-200 text-left text-xs transition-colors cursor-pointer"
                    >
                      <span className="font-mono font-semibold text-sky-700 tabular-nums shrink-0">
                        {formatClock(ch.startSec)}
                      </span>
                      <span className="text-slate-800 font-medium truncate">
                        {ch.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeLesson.keyTopics && activeLesson.keyTopics.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Key Topics Covered
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {activeLesson.keyTopics.slice(0, 4).map((topic, idx) => (
                    <div
                      key={idx}
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700"
                    >
                      <span className="font-mono font-semibold text-red-600 mr-1.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  if (renderMode === 'playerOnly') {
    return (
      <section id="video-stage" className="w-full">
        {renderPlayerFrame()}
      </section>
    );
  }

  if (renderMode === 'metaOnly') {
    return <section className="space-y-4">{renderYouTubeWatchMeta()}</section>;
  }

  return (
    <section id="video-stage" className="space-y-4">
      {renderPlayerFrame()}
      {renderYouTubeWatchMeta()}
    </section>
  );
};
