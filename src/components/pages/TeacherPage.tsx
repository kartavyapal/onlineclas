import React, { useState } from 'react';
import {
  BookPlus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  CourseLesson,
  CourseRecord,
  formatPriceLabel,
  LiveClassRecord,
  SOLE_TEACHER_NAME,
  StudentDirectoryRecord,
} from '../../types/course';
import { INITIAL_LESSONS } from '../../data/initialCourse';
import { TeacherDirectorySection } from '../TeacherDirectorySection';

interface TeacherPageProps {
  courses: CourseRecord[];
  liveClasses: LiveClassRecord[];
  allVisibleLessons: CourseLesson[];
  hiddenBuiltInIds: string[];
  entries: StudentDirectoryRecord[];
  onOpenCreateCourse: () => void;
  onOpenCreateLiveClass: () => void;
  onOpenUploadVideo: () => void;
  onDeleteCourse: (course: CourseRecord) => Promise<void>;
  onDeleteLiveClass: (liveClass: LiveClassRecord) => Promise<void>;
  onRemoveLesson: (lesson: CourseLesson) => Promise<void>;
  onRestoreBuiltInLesson: (lessonId: string) => Promise<void>;
}

export const TeacherPage: React.FC<TeacherPageProps> = ({
  courses,
  liveClasses,
  allVisibleLessons,
  hiddenBuiltInIds,
  entries,
  onOpenCreateCourse,
  onOpenCreateLiveClass,
  onOpenUploadVideo,
  onDeleteCourse,
  onDeleteLiveClass,
  onRemoveLesson,
  onRestoreBuiltInLesson,
}) => {
  const [confirmCourseId, setConfirmCourseId] = useState<string | null>(null);

  const courseNameMap = new Map(courses.map((c) => [c.courseId, c.title]));
  const hiddenBuiltIns = INITIAL_LESSONS.filter((l) =>
    hiddenBuiltInIds.includes(l.id)
  );

  return (
    <div className="space-y-8">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-800">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Sole Teacher Workspace — {SOLE_TEACHER_NAME}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Course, Live Class &amp; Learner Console
          </h1>
          <p className="text-sm text-slate-600">
            Upload courses, schedule live online classes, manage pricing, delete modules, and review enrolled learner professions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCreateLiveClass}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer min-h-[40px]"
          >
            <Plus className="w-4 h-4 text-red-600" aria-hidden="true" />
            <span>Add Live Class</span>
          </button>
          <button
            type="button"
            onClick={onOpenCreateCourse}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer min-h-[40px]"
          >
            <BookPlus className="w-4 h-4" aria-hidden="true" />
            <span>Upload Course</span>
          </button>
          <button
            type="button"
            onClick={onOpenUploadVideo}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer min-h-[40px]"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Add Video Module</span>
          </button>
        </div>
      </section>

      {/* Course & Module Management Table */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Manage Courses, Live Classes &amp; Video Modules
            </h2>
            <p className="text-xs text-slate-600">
              Delete any module, live class, or course directly from the curriculum.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-600 tabular-nums">
            {courses.length} Courses · {liveClasses.length} Live Classes ·{' '}
            {allVisibleLessons.length} Active Modules
          </span>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-2.5 px-4">Module Title</th>
                <th className="py-2.5 px-4">Course</th>
                <th className="py-2.5 px-4">Source</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {allVisibleLessons.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="py-6 px-4 text-center text-xs text-slate-500"
                  >
                    No active modules across courses.
                  </td>
                </tr>
              ) : (
                allVisibleLessons.map((lesson) => (
                  <tr key={lesson.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-4 font-medium text-slate-900">
                      {lesson.title}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">
                      {courseNameMap.get(lesson.courseId || '') ||
                        'Systems & Science Video Lecture Course'}
                    </td>
                    <td className="py-3 px-4 text-xs font-mono text-slate-600">
                      {lesson.sourceType === 'uploaded_file'
                        ? 'Uploaded File'
                        : lesson.sourceType === 'external_stream'
                        ? 'Masked Stream'
                        : lesson.sourceType === 'local'
                        ? 'Local Upload'
                        : 'Starter Module'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onRemoveLesson(lesson)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Delete Module</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Hidden starter modules recovery */}
        {hiddenBuiltIns.length > 0 && (
          <div className="pt-2 space-y-2">
            <p className="text-xs font-semibold text-slate-700">
              Deleted Starter Modules (Can be restored anytime):
            </p>
            <div className="flex flex-wrap gap-2">
              {hiddenBuiltIns.map((hidden) => (
                <button
                  key={hidden.id}
                  type="button"
                  onClick={() => onRestoreBuiltInLesson(hidden.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Restore: {hidden.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Live Classes Overview */}
        {liveClasses.length > 0 && (
          <div className="pt-4 border-t border-slate-200 space-y-2.5">
            <p className="text-xs font-semibold text-slate-700">
              Live Online Classes &amp; Pricing:
            </p>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
              {liveClasses.map((lc) => (
                <div
                  key={lc.classId}
                  className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-900">
                      {lc.title}{' '}
                      <span className="font-mono text-xs text-slate-600 ml-2">
                        ({formatPriceLabel(lc.price, lc.currency)})
                      </span>
                    </p>
                    <p className="text-xs text-slate-500">
                      Status: {lc.status.toUpperCase()} · {lc.durationMinutes} min
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteLiveClass(lc)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete Live Class</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Teacher-created Courses quick delete */}
        {courses.some((c) => !c.isDefault) && (
          <div className="pt-4 border-t border-slate-200 space-y-2.5">
            <p className="text-xs font-semibold text-slate-700">
              Published Custom Courses &amp; Pricing:
            </p>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
              {courses
                .filter((c) => !c.isDefault)
                .map((course) => (
                  <div
                    key={course.courseId}
                    className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">
                        {course.title}{' '}
                        <span className="font-mono text-xs text-slate-600 ml-2">
                          ({formatPriceLabel(course.price, course.currency)})
                        </span>
                      </p>
                      <p className="text-xs text-slate-500">{course.track}</p>
                    </div>
                    {confirmCourseId === course.courseId ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await onDeleteCourse(course);
                            setConfirmCourseId(null);
                          }}
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                        >
                          Confirm Delete Course
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmCourseId(null)}
                          className="px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmCourseId(course.courseId)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Delete Course</span>
                      </button>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}
      </section>

      {/* Enrolled Learners Roster */}
      <TeacherDirectorySection entries={entries} />
    </div>
  );
};
