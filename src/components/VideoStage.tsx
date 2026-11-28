import React from 'react';
import { BookOpen, CheckCircle2, PlayCircle, Scissors, Trash2 } from 'lucide-react';
import { CourseLesson } from '../types/course';
import { StreamVideoPlayer } from './StreamVideoPlayer';

interface VideoStageProps {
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
}

export const VideoStage: React.FC<VideoStageProps> = ({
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
}) => {
  const canDeleteLesson = (_lesson: CourseLesson) => isTeacher;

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

  return (
    <section id="video-stage" className="space-y-5">
      {/* Curriculum Module Selector Strip */}
      <div
        id="curriculum"
        className="bg-white border border-slate-200 rounded-xl p-2 flex flex-wrap gap-2"
        aria-label="Course Modules"
      >
        {lessons.length === 0 ? (
          <div className="w-full py-4 px-3 text-center text-sm text-slate-500">
            No lecture modules in this course yet.
            {isTeacher ? ' Click "Add Video" above to publish a lecture.' : ''}
          </div>
        ) : (
          lessons.map((lesson) => {
            const isActive = lesson.id === activeLessonId;
            const isCompleted = lesson.completed;
            const showDelete = canDeleteLesson(lesson);

            return (
              <div
                key={lesson.id}
                className={`flex-1 min-w-[210px] rounded-lg border transition-colors flex items-stretch ${
                  isActive
                    ? 'bg-sky-50 border-sky-700 text-slate-900'
                    : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectLesson(lesson.id)}
                  className="flex-1 min-w-0 text-left px-3.5 py-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded-lg"
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span className="font-mono font-semibold text-slate-500 tabular-nums">
                      Module {String(lesson.order).padStart(2, '0')}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium whitespace-nowrap ${
                        isCompleted ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Completed</span>
                        </>
                      ) : (
                        <>
                          <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ready</span>
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {lesson.title}
                  </p>
                </button>

                {showDelete && (
                  <button
                    type="button"
                    onClick={() => onRemoveLesson(lesson)}
                    className="px-2.5 text-slate-400 hover:text-red-700 hover:bg-red-50/70 rounded-r-lg transition-colors cursor-pointer shrink-0 flex items-center"
                    title={`Delete ${lesson.title}`}
                    aria-label={`Delete ${lesson.title}`}
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Interactive Video / Concept Study Theater */}
      {activeLesson ? (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="bg-slate-950 aspect-video w-full relative flex items-center justify-center">
            {activeLesson.sourceType === 'external_stream' &&
            activeLesson.mediaKey ? (
              <StreamVideoPlayer
                key={activeLesson.id}
                mediaKey={activeLesson.mediaKey}
                title={activeLesson.title}
                clipStartSec={activeLesson.clipStartSec}
                cutEndSec={activeLesson.cutEndSec}
                cutSegments={activeLesson.cutSegments}
                maskSubscribeOverlay={activeLesson.maskSubscribeOverlay}
                onProgressPercent={(pct) =>
                  onStreamProgress(activeLesson.id, pct)
                }
              />
            ) : activeLesson.videoUrl ? (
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
                      {activeLesson.title}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-sky-300">
                      Gyana Pulse Verified
                    </span>
                  </div>
                )}
              </div>
            ) : activeLesson.keyTopics && activeLesson.keyTopics.length > 0 ? (
              <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950 p-6 sm:p-10 flex flex-col justify-center overflow-y-auto text-left">
                <div className="max-w-2xl mx-auto w-full space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>{activeLesson.durationLabel}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    {activeLesson.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {activeLesson.topicContext}
                  </p>
                  <ul className="space-y-2 pt-2 border-t border-white/10">
                    {activeLesson.keyTopics.map((topic, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100"
                      >
                        <span className="font-mono text-sky-400 font-semibold shrink-0">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="px-6 text-center space-y-2 max-w-md">
                <p className="font-display text-base font-semibold text-white">
                  Lecture Video Unavailable
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Your personal study notes and completion status for this module remain saved in your account.
                </p>
              </div>
            )}
          </div>

          {/* Lesson Title, Completion & Delete Module Bar */}
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono tabular-nums">
                    Module {String(activeLesson.order).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeLesson.durationLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    Watched {watchedPercent}%
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                  {activeLesson.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {activeLesson.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {isTeacher ? (
                  <button
                    type="button"
                    onClick={onToggleComplete}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 min-h-[44px] ${
                      activeLesson.completed
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                        : 'bg-sky-700 text-white hover:bg-sky-800'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {activeLesson.completed
                        ? 'Module Completed (Preview)'
                        : 'Mark Module Complete (Preview)'}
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
                    className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 min-h-[44px] ${
                      activeLesson.completed && activeLesson.moduleTestPassed
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                        : 'bg-sky-700 text-white hover:bg-sky-800'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {activeLesson.completed && activeLesson.moduleTestPassed
                        ? 'Module Test Passed (80%+)'
                        : 'Take Module Test (80%+ Required)'}
                    </span>
                  </button>
                )}

                {isTeacher && activeLesson.isTeacherPublished && onEditLessonTrim && (
                  <button
                    type="button"
                    onClick={() => onEditLessonTrim(activeLesson)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                  >
                    <Scissors className="w-4 h-4 text-sky-700" aria-hidden="true" />
                    <span>Cut / Hide Subscribe</span>
                  </button>
                )}

                {canDeleteLesson(activeLesson) && (
                  <button
                    type="button"
                    onClick={() => onRemoveLesson(activeLesson)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>Delete Module</span>
                  </button>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <span>
                Watch the video lecture and record your personal study notes in the right panel.
              </span>
              <span className="font-mono font-medium tabular-nums">
                {activeLesson.completed ? 'Status: Completed' : 'Status: In Progress'}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
          {isTeacher
            ? 'Select or add a lecture module to begin watching.'
            : 'Select a lecture module above to begin watching.'}
        </div>
      )}
    </section>
  );
};
