import React from 'react';
import { CheckCircle2, ListVideo, Play, Trash2 } from 'lucide-react';
import {
  CourseLesson,
  CourseRecord,
  LectureLanguageMode,
  SOLE_TEACHER_NAME,
} from '../types/course';
import { getAdultScienceMetaByLessonId } from '../data/adultScienceCourses';
import { YouTubeVideoThumbnail } from './YouTubeVideoThumbnail';

interface YouTubeUpNextPlaylistProps {
  activeCourse?: CourseRecord;
  lessons: CourseLesson[];
  activeLessonId: string;
  watchedPercent: number;
  onSelectLesson: (id: string) => void;
  languageMode?: LectureLanguageMode;
  channelName?: string;
  autoplayNext: boolean;
  onToggleAutoplay: () => void;
  isTeacher: boolean;
  onRemoveLesson?: (lesson: CourseLesson) => void;
}

export const YouTubeUpNextPlaylist: React.FC<YouTubeUpNextPlaylistProps> = ({
  activeCourse,
  lessons,
  activeLessonId,
  watchedPercent,
  onSelectLesson,
  languageMode = 'hi',
  channelName = SOLE_TEACHER_NAME,
  autoplayNext,
  onToggleAutoplay,
  isTeacher,
  onRemoveLesson,
}) => {
  const activeIdx = Math.max(
    0,
    lessons.findIndex((l) => l.id === activeLessonId)
  );

  return (
    <aside
      aria-label="Course video playlist"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs"
    >
      {/* Playlist Header */}
      <div className="px-4 py-3.5 bg-slate-950 text-white flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-red-400 font-bold">
            <ListVideo className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Up Next · Playlist</span>
          </div>
          <h2 className="text-sm font-bold text-white truncate">
            {activeCourse?.title || 'Course Playlist'}
          </h2>
          <p className="text-[11px] text-slate-300 font-mono tabular-nums">
            {channelName} · Video {lessons.length > 0 ? activeIdx + 1 : 0}/{lessons.length}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={autoplayNext}
          onClick={onToggleAutoplay}
          className="shrink-0 inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-200 hover:text-white cursor-pointer pt-0.5"
          title="Automatically play next video"
        >
          <span>Autoplay</span>
          <span
            className={`w-8 h-4.5 rounded-full p-0.5 transition-colors flex items-center ${
              autoplayNext ? 'bg-red-600 justify-end' : 'bg-slate-700 justify-start'
            }`}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-white shadow" />
          </span>
        </button>
      </div>

      {/* Playlist Items */}
      {lessons.length === 0 ? (
        <div className="p-6 text-center text-sm text-slate-500">
          No video episodes published in this playlist yet.
        </div>
      ) : (
        <div className="max-h-[620px] overflow-y-auto divide-y divide-slate-100">
          {lessons.map((lesson, idx) => {
            const isActive = lesson.id === activeLessonId;
            const adultMeta = getAdultScienceMetaByLessonId(lesson.id);
            const displayTitle = adultMeta
              ? adultMeta.title[languageMode]
              : lesson.title;
            const itemProgress = isActive ? watchedPercent : lesson.completed ? 100 : 0;

            return (
              <div
                key={lesson.id}
                className={`flex items-stretch transition-colors ${
                  isActive
                    ? 'bg-red-50/70'
                    : 'bg-white hover:bg-slate-50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectLesson(lesson.id)}
                  className="flex-1 min-w-0 flex items-start gap-2.5 p-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <span className="w-5 shrink-0 pt-6 text-center font-mono text-[11px] font-semibold tabular-nums text-slate-500">
                    {isActive ? (
                      <Play className="w-3.5 h-3.5 text-red-600 fill-current mx-auto" aria-hidden="true" />
                    ) : (
                      String(idx + 1).padStart(2, '0')
                    )}
                  </span>

                  <div className="w-34 sm:w-36 shrink-0">
                    <YouTubeVideoThumbnail
                      lesson={lesson}
                      course={activeCourse}
                      languageMode={languageMode}
                      channelName={channelName}
                      size="sm"
                      isActive={isActive}
                      watchedPercent={itemProgress}
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1 py-0.5">
                    <p
                      className={`text-xs font-bold leading-snug line-clamp-2 ${
                        isActive ? 'text-red-700' : 'text-slate-900'
                      }`}
                    >
                      {displayTitle}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {channelName}
                    </p>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium">
                      {lesson.completed ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                          <span>Completed</span>
                        </span>
                      ) : (
                        <span className="text-slate-500 font-mono tabular-nums">
                          EP {String(lesson.order).padStart(2, '0')}
                        </span>
                      )}
                    </div>
                  </div>
                </button>

                {isTeacher && onRemoveLesson && (
                  <button
                    type="button"
                    onClick={() => onRemoveLesson(lesson)}
                    className="px-2 text-slate-400 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer shrink-0 flex items-center"
                    title={`Delete ${lesson.title}`}
                    aria-label={`Delete ${lesson.title}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
};
