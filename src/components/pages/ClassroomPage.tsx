import React from 'react';
import { ArrowLeft, Award, BookPlus, Upload } from 'lucide-react';
import {
  ClaimedFreeCourseReward,
  CourseLesson,
  CourseRecord,
  formatPriceLabel,
  SOLE_TEACHER_NAME,
} from '../../types/course';
import { VideoStage } from '../VideoStage';
import { StudyAndQuizDeck } from '../StudyAndQuizDeck';

interface ClassroomPageProps {
  activeCourse: CourseRecord;
  courses: CourseRecord[];
  lessons: CourseLesson[];
  activeLesson: CourseLesson | undefined;
  activeLessonId: string;
  onSelectCourse: (courseId: string) => void;
  onSelectLesson: (id: string) => void;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  watchedPercent: number;
  onVideoTimeUpdate: () => void;
  onStreamProgress: (lessonId: string, pct: number) => void;
  onToggleComplete: () => void;
  onSavePersonalNotes: (notesText: string) => void;
  isTeacher: boolean;
  activeTeacherName?: string;
  claimedFreeCourse?: ClaimedFreeCourseReward | null;
  onRemoveLesson: (lesson: CourseLesson) => Promise<void>;
  onBackToCourses: () => void;
  onOpenCompletion: () => void;
  onOpenUploadVideo: () => void;
  onOpenCreateCourse: () => void;
}

export const ClassroomPage: React.FC<ClassroomPageProps> = ({
  activeCourse,
  courses,
  lessons,
  activeLesson,
  activeLessonId,
  onSelectCourse,
  onSelectLesson,
  videoRef,
  watchedPercent,
  onVideoTimeUpdate,
  onStreamProgress,
  onToggleComplete,
  onSavePersonalNotes,
  isTeacher,
  activeTeacherName = SOLE_TEACHER_NAME,
  claimedFreeCourse = null,
  onRemoveLesson,
  onBackToCourses,
  onOpenCompletion,
  onOpenUploadVideo,
  onOpenCreateCourse,
}) => {
  const completedCount = lessons.filter((l) => l.completed).length;
  const overallProgressPercent =
    lessons.length > 0
      ? Math.round((completedCount / lessons.length) * 100)
      : 0;
  const isClaimedFree =
    !isTeacher && claimedFreeCourse?.courseId === activeCourse.courseId;

  return (
    <div className="space-y-7">
      {/* Course Header & Completion Progress */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-slate-200">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <button
              type="button"
              onClick={onBackToCourses}
              className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-sky-900 hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Courses</span>
            </button>
            <span aria-hidden="true">·</span>
            <span>{activeCourse.track}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono font-semibold text-slate-800">
              {isClaimedFree
                ? 'Free (5+ Achievement Reward)'
                : formatPriceLabel(activeCourse.price, activeCourse.currency)}
            </span>
            <span aria-hidden="true">·</span>
            <span>Course Teacher: {activeTeacherName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {lessons.length} Video Module{lessons.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              {activeCourse.title}
            </h1>
            {courses.length > 1 && (
              <select
                aria-label="Switch active course"
                value={activeCourse.courseId}
                onChange={(e) => onSelectCourse(e.target.value)}
                className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                {courses.map((c) => (
                  <option key={c.courseId} value={c.courseId}>
                    {c.title}
                  </option>
                ))}
              </select>
            )}
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {activeCourse.description ||
              'Watch each video lecture, write your personal study notes, and mark modules complete to track your course progress.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
          <div className="w-full sm:w-64 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-slate-600">Course Completion</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {completedCount}/{lessons.length} ({overallProgressPercent}%)
              </span>
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-700 transition-all duration-300"
                style={{ width: `${overallProgressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isTeacher && (
              <>
                <button
                  type="button"
                  onClick={onOpenCreateCourse}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg cursor-pointer"
                >
                  <BookPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Upload Course</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenUploadVideo}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Video</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onOpenCompletion}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg cursor-pointer"
            >
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Certificate</span>
            </button>
          </div>
        </div>
      </section>

      {/* Two-Zone Sandbox Layout (Video Stage + Lecture Guide & Personal Notes) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className={activeLesson ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <VideoStage
            lessons={lessons}
            activeLesson={activeLesson}
            activeLessonId={activeLessonId}
            onSelectLesson={onSelectLesson}
            videoRef={videoRef}
            watchedPercent={watchedPercent}
            onVideoTimeUpdate={onVideoTimeUpdate}
            onStreamProgress={onStreamProgress}
            onToggleComplete={onToggleComplete}
            isTeacher={isTeacher}
            onRemoveLesson={onRemoveLesson}
          />
        </div>

        {activeLesson && (
          <div className="lg:col-span-5">
            <StudyAndQuizDeck
              lesson={activeLesson}
              onSavePersonalNotes={onSavePersonalNotes}
              onToggleComplete={onToggleComplete}
            />
          </div>
        )}
      </div>
    </div>
  );
};
