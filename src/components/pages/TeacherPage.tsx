import React, { useState } from 'react';
import {
  AlertCircle,
  BookPlus,
  CheckCircle2,
  ClipboardCheck,
  Plus,
  RotateCcw,
  Scissors,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
} from 'lucide-react';
import {
  ClassAssessmentRecord,
  CourseLesson,
  CoursePurchaseRecord,
  CoursePurchaseStatus,
  CourseRecord,
  formatGradeLevelLabel,
  formatPriceLabel,
  LiveClassRecord,
  SOLE_TEACHER_EMAIL,
  SOLE_TEACHER_NAME,
  StudentDirectoryRecord,
  TeacherPaymentConfig,
  TestSubmissionRecord,
} from '../../types/course';
import { INITIAL_LESSONS } from '../../data/initialCourse';
import { TeacherDirectorySection } from '../TeacherDirectorySection';
import { TeacherTestResultsPanel } from '../TeacherTestResultsPanel';
import { TeacherPaymentSettingsPanel } from '../TeacherPaymentSettingsPanel';

interface TeacherPageProps {
  courses: CourseRecord[];
  liveClasses: LiveClassRecord[];
  teacherAssessments: ClassAssessmentRecord[];
  allVisibleLessons: CourseLesson[];
  hiddenBuiltInIds: string[];
  entries: StudentDirectoryRecord[];
  testSubmissions: TestSubmissionRecord[];
  paymentConfig: TeacherPaymentConfig | null;
  coursePurchases: CoursePurchaseRecord[];
  activeTeacherEmail: string;
  activeTeacherName: string;
  teacherEmails: string[];
  currentTeacherEmail: string;
  currentTeacherUid?: string;
  onSavePaymentConfig: (config: TeacherPaymentConfig) => Promise<void>;
  onUpdatePurchaseStatus: (
    purchase: CoursePurchaseRecord,
    status: CoursePurchaseStatus,
    teacherNote?: string
  ) => Promise<void>;
  onDeletePurchase: (purchase: CoursePurchaseRecord) => Promise<void>;
  onAddCoTeacher: (targetEmail: string) => Promise<void>;
  onRemoveCoTeacher: (targetEmail: string) => Promise<void>;
  onShareTestSubmission: (
    submission: TestSubmissionRecord,
    updates: {
      sharedWithStudent: boolean;
      teacherNote?: string;
    }
  ) => Promise<void>;
  onDeleteTestSubmission: (submission: TestSubmissionRecord) => Promise<void>;
  onOpenCreateCourse: () => void;
  onOpenCreateLiveClass: () => void;
  onOpenCreateAssessment: () => void;
  onOpenUploadVideo: () => void;
  onDeleteCourse: (course: CourseRecord) => Promise<void>;
  onDeleteLiveClass: (liveClass: LiveClassRecord) => Promise<void>;
  onDeleteAssessment: (assessment: ClassAssessmentRecord) => Promise<void>;
  onRemoveLesson: (lesson: CourseLesson) => Promise<void>;
  onEditLessonTrim: (lesson: CourseLesson) => void;
  onRestoreBuiltInLesson: (lessonId: string) => Promise<void>;
}

export const TeacherPage: React.FC<TeacherPageProps> = ({
  courses,
  liveClasses,
  teacherAssessments,
  allVisibleLessons,
  hiddenBuiltInIds,
  entries,
  testSubmissions,
  paymentConfig,
  coursePurchases,
  activeTeacherEmail,
  activeTeacherName = SOLE_TEACHER_NAME,
  teacherEmails,
  currentTeacherEmail,
  currentTeacherUid,
  onSavePaymentConfig,
  onUpdatePurchaseStatus,
  onDeletePurchase,
  onAddCoTeacher,
  onRemoveCoTeacher,
  onShareTestSubmission,
  onDeleteTestSubmission,
  onOpenCreateCourse,
  onOpenCreateLiveClass,
  onOpenCreateAssessment,
  onOpenUploadVideo,
  onDeleteCourse,
  onDeleteLiveClass,
  onDeleteAssessment,
  onRemoveLesson,
  onEditLessonTrim,
  onRestoreBuiltInLesson,
}) => {
  const [confirmCourseId, setConfirmCourseId] = useState<string | null>(null);
  const [newTeacherEmail, setNewTeacherEmail] = useState('');
  const [teacherBusy, setTeacherBusy] = useState(false);
  const [teacherError, setTeacherError] = useState<string | null>(null);
  const [teacherSuccess, setTeacherSuccess] = useState<string | null>(null);

  const normalizedCallerEmail = currentTeacherEmail.trim().toLowerCase();

  const handleAppointTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    setTeacherError(null);
    setTeacherSuccess(null);
    const cleaned = newTeacherEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setTeacherError('Please enter a valid Google email address.');
      return;
    }
    setTeacherBusy(true);
    try {
      await onAddCoTeacher(cleaned);
      setNewTeacherEmail('');
      setTeacherSuccess(
        `${cleaned} now has Teacher permissions. Your own Teacher post remains active.`
      );
    } catch (err) {
      setTeacherError(
        err instanceof Error ? err.message : 'Unable to add Teacher.'
      );
    } finally {
      setTeacherBusy(false);
    }
  };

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
            <span>Active Teacher Workspace — {activeTeacherName}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Course, Live Class &amp; Learner Console
          </h1>
          <p className="text-sm text-slate-600">
            Upload Class 1–10 &amp; Backup courses, schedule live classes, publish daily/class assessments, and appoint additional Teachers while keeping your own Teacher post.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCreateAssessment}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer min-h-[40px]"
          >
            <ClipboardCheck className="w-4 h-4 text-sky-700" aria-hidden="true" />
            <span>Add Assessment</span>
          </button>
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
              Manage Courses, Live Classes, Assessments &amp; Video Modules
            </h2>
            <p className="text-xs text-slate-600">
              Delete any module, live class, assessment, or course directly from the curriculum.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-600 tabular-nums">
            {courses.length} Courses · {liveClasses.length} Live Classes ·{' '}
            {teacherAssessments.length} Assessments · {allVisibleLessons.length} Active Modules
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
                        ? 'Private Stream'
                        : lesson.sourceType === 'local'
                        ? 'Local Upload'
                        : 'Starter Module'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        {lesson.isTeacherPublished && (
                          <button
                            type="button"
                            onClick={() => onEditLessonTrim(lesson)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer"
                          >
                            <Scissors className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                            <span>Cut / Subscribe</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onRemoveLesson(lesson)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Delete Module</span>
                        </button>
                      </div>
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
                      {formatGradeLevelLabel(lc.gradeLevel)} · Status: {lc.status.toUpperCase()} · {lc.durationMinutes} min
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

        {/* Teacher-created Class 1-10 & Daily Assessments */}
        {teacherAssessments.length > 0 && (
          <div className="pt-4 border-t border-slate-200 space-y-2.5">
            <p className="text-xs font-semibold text-slate-700">
              Published Class 1–10 &amp; Daily Assessments:
            </p>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
              {teacherAssessments.map((item) => (
                <div
                  key={item.assessmentId}
                  className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-500">
                      {formatGradeLevelLabel(item.gradeLevel)} ·{' '}
                      {item.frequency === 'daily'
                        ? `Daily Assessment${item.scheduledDate ? ` (${item.scheduledDate})` : ''}`
                        : item.frequency === 'module'
                        ? 'Module Test (80%+ Cert Gate)'
                        : 'Class / Subject Test'}{' '}
                      · {item.questions.length} Questions · Pass {item.passingScorePct}%+
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteAssessment(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete Assessment</span>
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
                      <p className="text-xs text-slate-500">
                        {formatGradeLevelLabel(course.gradeLevel)} · {course.track}
                      </p>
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

      {/* Team Teachers — Appoint Teachers Without Leaving Your Post */}
      <section className="bg-white border border-sky-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
              <UserPlus className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Team Teachers — Make Anyone a Teacher
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Grant Teacher permissions to any Google account email. Transfer Power is permanently cancelled—when you make someone else a Teacher, you stay a Teacher too.
              </p>
            </div>
          </div>
          <span className="font-mono text-xs text-slate-600 tabular-nums">
            {teacherEmails.length} Active Teacher{teacherEmails.length === 1 ? '' : 's'}
          </span>
        </div>

        {teacherError && (
          <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
            <span>{teacherError}</span>
          </div>
        )}
        {teacherSuccess && (
          <div className="flex items-start gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
            <span>{teacherSuccess}</span>
          </div>
        )}

        <form
          onSubmit={handleAppointTeacher}
          className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
        >
          <div className="flex-1">
            <label
              htmlFor="appoint-teacher-email"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Google Email to Make Teacher
            </label>
            <input
              id="appoint-teacher-email"
              type="email"
              maxLength={254}
              value={newTeacherEmail}
              onChange={(e) => setNewTeacherEmail(e.target.value)}
              placeholder="colleague@gmail.com"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>
          <button
            type="submit"
            disabled={teacherBusy}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
          >
            <UserPlus className="w-4 h-4" aria-hidden="true" />
            <span>{teacherBusy ? 'Adding...' : 'Make Teacher (Keep My Role)'}</span>
          </button>
        </form>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
          {teacherEmails.map((email) => {
            const isPrimary = email === SOLE_TEACHER_EMAIL || email === activeTeacherEmail;
            const isSelf = email === normalizedCallerEmail;
            return (
              <div
                key={email}
                className="px-4 py-3 bg-white flex flex-wrap items-center justify-between gap-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-slate-900 truncate">
                    {email}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {isPrimary
                      ? `Primary Teacher (${activeTeacherName}) · Permanent`
                      : isSelf
                      ? 'Active Teacher (You)'
                      : 'Appointed Co-Teacher'}
                  </p>
                </div>

                {!isPrimary && !isSelf && (
                  <button
                    type="button"
                    disabled={teacherBusy}
                    onClick={async () => {
                      setTeacherError(null);
                      setTeacherSuccess(null);
                      setTeacherBusy(true);
                      try {
                        await onRemoveCoTeacher(email);
                        setTeacherSuccess(
                          `Removed Teacher access for ${email}.`
                        );
                      } catch (err) {
                        setTeacherError(
                          err instanceof Error
                            ? err.message
                            : 'Unable to remove Teacher.'
                        );
                      } finally {
                        setTeacherBusy(false);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Remove Teacher Role</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bank Account UPI QR Payout & Student Paid Course Unlocks */}
      <TeacherPaymentSettingsPanel
        paymentConfig={paymentConfig}
        purchases={coursePurchases}
        activeTeacherName={activeTeacherName}
        onSavePaymentConfig={onSavePaymentConfig}
        onUpdatePurchaseStatus={onUpdatePurchaseStatus}
        onDeletePurchase={onDeletePurchase}
      />

      {/* Student Test Marks Inbox & Teacher Sharing */}
      <TeacherTestResultsPanel
        submissions={testSubmissions}
        activeTeacherName={activeTeacherName}
        onShareSubmission={onShareTestSubmission}
        onDeleteSubmission={onDeleteTestSubmission}
      />

      {/* Enrolled Learners Roster & Complete Student Profiles */}
      <TeacherDirectorySection
        entries={entries}
        testSubmissions={testSubmissions}
        coursePurchases={coursePurchases}
        courses={courses}
        activeTeacherName={activeTeacherName}
        teacherUid={currentTeacherUid}
      />
    </div>
  );
};
