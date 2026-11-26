import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BookPlus,
  Check,
  CheckCircle2,
  IndianRupee,
  Link2,
  PlayCircle,
  Radio,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  CourseLesson,
  CourseRecord,
  CurrencyCode,
  formatPriceLabel,
  SOLE_TEACHER_NAME,
} from '../../types/course';
import { buildAbsoluteAppUrl, buildAppPath } from '../../utils/urlRouting';

interface CoursesPageProps {
  courses: CourseRecord[];
  activeCourse: CourseRecord;
  activeCourseLessons: CourseLesson[];
  getCourseStats: (courseId: string) => { total: number; completed: number };
  isTeacher: boolean;
  onSelectCourseAndOpenClassroom: (courseId: string) => void;
  onSelectCourse: (courseId: string) => void;
  onOpenLessonInClassroom: (lessonId: string) => void;
  onOpenCreateCourse: () => void;
  onOpenUploadVideo: () => void;
  onOpenLiveClasses: () => void;
  onUpdateCoursePrice: (
    course: CourseRecord,
    price: number,
    currency: CurrencyCode
  ) => Promise<void>;
  onDeleteCourse: (course: CourseRecord) => Promise<void>;
  onRemoveLesson: (lesson: CourseLesson) => Promise<void>;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({
  courses,
  activeCourse,
  activeCourseLessons,
  getCourseStats,
  isTeacher,
  onSelectCourseAndOpenClassroom,
  onSelectCourse,
  onOpenLessonInClassroom,
  onOpenCreateCourse,
  onOpenUploadVideo,
  onOpenLiveClasses,
  onUpdateCoursePrice,
  onDeleteCourse,
  onRemoveLesson,
}) => {
  const [confirmDeleteCourseId, setConfirmDeleteCourseId] = useState<
    string | null
  >(null);
  const [editingPriceCourseId, setEditingPriceCourseId] = useState<
    string | null
  >(null);
  const [draftPrice, setDraftPrice] = useState('0');
  const [draftCurrency, setDraftCurrency] = useState<CurrencyCode>('INR');
  const [savingPrice, setSavingPrice] = useState(false);
  const [copiedCourseId, setCopiedCourseId] = useState<string | null>(null);

  const handleCopyCourseUrl = async (courseId: string) => {
    const shareUrl = buildAbsoluteAppUrl(
      buildAppPath({ page: 'classroom', courseId })
    );
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedCourseId(courseId);
      setTimeout(() => {
        setCopiedCourseId((prev) => (prev === courseId ? null : prev));
      }, 2500);
    } catch {
      // Ignore clipboard failures
    }
  };

  const startPriceEdit = (course: CourseRecord) => {
    setEditingPriceCourseId(course.courseId);
    setDraftPrice(String(course.price ?? 0));
    setDraftCurrency(course.currency || 'INR');
  };

  const handleSaveCoursePrice = async (course: CourseRecord) => {
    const parsed = Number(draftPrice);
    if (Number.isNaN(parsed) || parsed < 0 || parsed > 1000000) return;
    setSavingPrice(true);
    try {
      await onUpdateCoursePrice(course, parsed, draftCurrency);
      setEditingPriceCourseId(null);
    } finally {
      setSavingPrice(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-medium text-slate-500">
            Course Catalog · Sole Course Teacher: {SOLE_TEACHER_NAME}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Courses &amp; Video Curriculum
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Select a course to watch lecture modules, generate AI study notes, and track completion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenLiveClasses}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer min-h-[40px]"
          >
            <Radio className="w-4 h-4 text-red-600" aria-hidden="true" />
            <span>Live Classes</span>
          </button>

          {isTeacher && (
            <button
              type="button"
              onClick={onOpenCreateCourse}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer min-h-[40px]"
            >
              <BookPlus className="w-4 h-4" aria-hidden="true" />
              <span>Upload Course</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenUploadVideo}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer min-h-[40px]"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>{isTeacher ? 'Add Video Module' : 'Upload Video'}</span>
          </button>
        </div>
      </section>

      {/* Courses Grid */}
      <section
        aria-label="Available Courses"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {courses.map((course) => {
          const isActive = course.courseId === activeCourse.courseId;
          const stats = getCourseStats(course.courseId);
          const pct =
            stats.total > 0
              ? Math.round((stats.completed / stats.total) * 100)
              : 0;
          const isConfirming = confirmDeleteCourseId === course.courseId;
          const isEditingPrice = editingPriceCourseId === course.courseId;

          return (
            <div
              key={course.courseId}
              className={`bg-white border rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors ${
                isActive
                  ? 'border-sky-700 ring-1 ring-sky-700/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-medium text-sky-800 truncate">
                    {course.track}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {formatPriceLabel(course.price, course.currency)}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">
                      {stats.total} Module{stats.total === 1 ? '' : 's'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCourse(course.courseId)}
                  className="text-left block w-full cursor-pointer group"
                >
                  <h2 className="font-display text-lg font-semibold text-slate-900 group-hover:text-sky-700 transition-colors">
                    {course.title}
                  </h2>
                </button>

                <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                  {course.description ||
                    'Watch each video lecture, write your personal study notes, and mark modules complete.'}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>Progress</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {stats.completed}/{stats.total} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-sky-700 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {isTeacher && isEditingPrice && (
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                    <p className="text-[11px] font-semibold text-slate-700">
                      Set Course Price (0 for Free)
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        max={1000000}
                        step="any"
                        value={draftPrice}
                        onChange={(e) => setDraftPrice(e.target.value)}
                        className="w-24 px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-sky-600"
                      />
                      <select
                        value={draftCurrency}
                        onChange={(e) =>
                          setDraftCurrency(e.target.value as CurrencyCode)
                        }
                        className="px-2 py-1.5 text-xs bg-white border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-sky-600"
                      >
                        <option value="INR">INR</option>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                      </select>
                      <button
                        type="button"
                        disabled={savingPrice}
                        onClick={() => handleSaveCoursePrice(course)}
                        className="px-2.5 py-1.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingPriceCourseId(null)}
                        className="px-2 py-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSelectCourseAndOpenClassroom(course.courseId)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
                    >
                      <span>Open Classroom</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyCourseUrl(course.courseId)}
                      className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                      title="Copy direct course URL"
                    >
                      {copiedCourseId === course.courseId ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span className="text-emerald-700">Copied URL</span>
                        </>
                      ) : (
                        <>
                          <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>
                  </div>

                  {isTeacher && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => startPriceEdit(course)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                      >
                        <IndianRupee className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Set Price</span>
                      </button>

                      {!course.isDefault &&
                        (isConfirming ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={async () => {
                                await onDeleteCourse(course);
                                setConfirmDeleteCourseId(null);
                              }}
                              className="px-2.5 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-md cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteCourseId(null)}
                              className="px-2 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCourseId(course.courseId)}
                            className="p-1.5 text-slate-400 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title={`Delete ${course.title}`}
                            aria-label={`Delete ${course.title}`}
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Active Course Modules Directory */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-sky-700" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-slate-900">
              Modules in {activeCourse.title}
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {formatPriceLabel(activeCourse.price, activeCourse.currency)}
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-slate-500 tabular-nums">
              {activeCourseLessons.length} Module
              {activeCourseLessons.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>

        {activeCourseLessons.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 space-y-3">
            <p>No video modules in this course yet.</p>
            {isTeacher && (
              <button
                type="button"
                onClick={onOpenUploadVideo}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add First Video Module</span>
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {activeCourseLessons.map((lesson) => {
              const canDelete = isTeacher || Boolean(lesson.isCustomUpload);
              return (
                <div
                  key={lesson.id}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold tabular-nums">
                        Module {String(lesson.order).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{lesson.durationLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          lesson.completed ? 'text-emerald-700' : 'text-slate-600'
                        }`}
                      >
                        {lesson.completed ? (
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
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                      {lesson.title}
                    </h3>
                    <p className="text-xs text-slate-600 truncate max-w-2xl">
                      {lesson.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenLessonInClassroom(lesson.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
                    >
                      <span>Watch Lecture</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => onRemoveLesson(lesson)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Delete Module</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
