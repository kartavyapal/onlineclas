import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  PlayCircle,
  Award,
  Lock,
  Printer,
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react';
import {
  CERTIFICATE_MIN_PASS_PCT,
  ClassAssessmentRecord,
  CourseLesson,
  CourseRecord,
  GradeLevel,
  SOLE_TEACHER_NAME,
  STUDENT_CLASS_OPTIONS,
  TestSubmissionRecord,
  UserRole,
} from '../types/course';
import { ACADEMY_SEAL_PATH } from '../data/initialCourse';
import { AssessmentResultRecord } from '../data/achievementBadges';
import { CourseAssessmentCard } from './CourseAssessmentCard';
import { DailyAndClassAssessmentsPanel } from './DailyAndClassAssessmentsPanel';
import {
  evaluateCourseCertificateEligibility,
  getBestModulePassPct,
} from '../utils/moduleTestBuilder';

interface CompletionGateSectionProps {
  courseTitle: string;
  courseTrack: string;
  activeCourse: CourseRecord;
  courses: CourseRecord[];
  activeCourseId: string;
  onSelectCourse: (courseId: string) => void;
  lessons: CourseLesson[];
  allLessons: CourseLesson[];
  watchedPercentMap: Record<string, number>;
  assessmentResults: Record<string, AssessmentResultRecord>;
  studentSubmissions?: TestSubmissionRecord[];
  getCourseStats: (courseId: string) => { total: number; completed: number };
  onSubmitAssessment: (
    result: AssessmentResultRecord,
    frequency?: 'daily' | 'class' | 'module'
  ) => Promise<void>;
  onOpenProfileBadges: () => void;
  defaultStudentName?: string;
  userRole?: UserRole;
  isTeacher: boolean;
  selectedGrade: GradeLevel;
  onChangeGrade: (grade: GradeLevel) => void;
  gradeOptions?: typeof STUDENT_CLASS_OPTIONS;
  showGradeSelector?: boolean;
  teacherAssessments: ClassAssessmentRecord[];
  onOpenCreateAssessment?: () => void;
  activeTeacherName?: string;
  currentProfession?: string;
  previousProfession?: string;
  unlockedCourseIds?: Set<string>;
  onOpenUnlockCourse?: (course: CourseRecord) => void;
  onOpenLesson: (lessonId: string) => void;
  onResetProgress: () => void;
}

export const CompletionGateSection: React.FC<CompletionGateSectionProps> = ({
  courseTitle,
  courseTrack,
  activeCourse,
  courses,
  activeCourseId,
  onSelectCourse,
  lessons,
  allLessons,
  watchedPercentMap,
  assessmentResults,
  studentSubmissions = [],
  getCourseStats,
  onSubmitAssessment,
  onOpenProfileBadges,
  defaultStudentName,
  userRole = 'student',
  isTeacher,
  selectedGrade,
  onChangeGrade,
  gradeOptions = STUDENT_CLASS_OPTIONS,
  showGradeSelector = true,
  teacherAssessments,
  onOpenCreateAssessment,
  activeTeacherName = SOLE_TEACHER_NAME,
  currentProfession = 'Student',
  previousProfession = 'Fresher / None',
  unlockedCourseIds,
  onOpenUnlockCourse,
  onOpenLesson,
  onResetProgress,
}) => {
  const [studentName, setStudentName] = useState(
    defaultStudentName || 'Student'
  );
  const lastDefaultRef = React.useRef(defaultStudentName || 'Student');
  const [sealBroken, setSealBroken] = useState(false);

  React.useEffect(() => {
    const nextDefault = defaultStudentName || 'Student';
    if (nextDefault !== lastDefaultRef.current) {
      if (
        !studentName ||
        studentName === lastDefaultRef.current ||
        studentName === 'Student'
      ) {
        setStudentName(nextDefault);
      }
      lastDefaultRef.current = nextDefault;
    }
  }, [defaultStudentName, studentName]);

  const completedLessons = lessons.filter((l) => l.completed);
  const isActiveCourseLocked =
    !isTeacher &&
    activeCourse.price > 0 &&
    Boolean(unlockedCourseIds && !unlockedCourseIds.has(activeCourse.courseId));
  const certificateEligibility = useMemo(
    () => evaluateCourseCertificateEligibility(lessons, studentSubmissions),
    [lessons, studentSubmissions]
  );
  const canPrintCertificate =
    isTeacher || (!isActiveCourseLocked && certificateEligibility.eligible);

  return (
    <section id="certificate-gate" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200 no-print">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">
            {courseTrack} · {courseTitle}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Course Progress &amp; Completion Certificate
          </h1>
          <p className="text-sm text-slate-600">
            Track watched lectures, personal study notes, and your printable course completion certificate.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {courses.length > 1 && (
            <div>
              <label htmlFor="completion-course-select" className="sr-only">
                Select Course
              </label>
              <select
                id="completion-course-select"
                value={activeCourseId}
                onChange={(e) => onSelectCourse(e.target.value)}
                className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                {courses.map((c) => (
                  <option key={c.courseId} value={c.courseId}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            type="button"
            onClick={onResetProgress}
            disabled={lessons.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 disabled:text-slate-400 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Course Progress</span>
          </button>
        </div>
      </div>

      {/* Class 1-10 & Backup Daily Basis & Subject Assessments */}
      <DailyAndClassAssessmentsPanel
        selectedGrade={selectedGrade}
        onChangeGrade={onChangeGrade}
        gradeOptions={gradeOptions}
        showGradeSelector={showGradeSelector}
        teacherAssessments={teacherAssessments}
        assessmentResults={assessmentResults}
        studentSubmissions={studentSubmissions}
        isTeacher={isTeacher}
        onSubmitAssessmentResult={onSubmitAssessment}
        onOpenCreateAssessment={onOpenCreateAssessment}
      />

      {/* Tabular Ledger */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto no-print">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th className="py-3 px-4">Module</th>
              <th className="py-3 px-4">Video Watched</th>
              <th className="py-3 px-4">Personal Notes</th>
              <th className="py-3 px-4">Module Test ({CERTIFICATE_MIN_PASS_PCT}%+)</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {lessons.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 px-4 text-center text-xs text-slate-500">
                  No modules found in this course yet.
                </td>
              </tr>
            ) : (
              lessons.map((lesson) => {
                const hasNotes = Boolean(lesson.personalNotes.trim());
                const watchedPct = watchedPercentMap[lesson.id] || 0;
                const modTest = getBestModulePassPct(lesson, studentSubmissions);
                const sharedSub = studentSubmissions.find(
                  (s) =>
                    s.testType === 'module' &&
                    (s.moduleId === lesson.id || s.testId === lesson.id) &&
                    s.sharedWithStudent
                );

                return (
                  <tr key={lesson.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      <span className="font-mono text-xs text-slate-500 mr-2 tabular-nums">
                        {String(lesson.order).padStart(2, '0')}
                      </span>
                      {lesson.title}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-700 tabular-nums">
                      {watchedPct}%
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">
                      {hasNotes ? 'Notes Saved' : 'None'}
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      {modTest.passed ? (
                        <span className="font-semibold text-emerald-700">
                          {sharedSub
                            ? `Passed · Teacher Shared: ${sharedSub.scorePct}%`
                            : 'Passed (80%+) · Sent to Teacher'}
                        </span>
                      ) : modTest.attemptCount > 0 ||
                        typeof lesson.moduleTestPct === 'number' ? (
                        <span className="font-semibold text-amber-700">
                          {sharedSub
                            ? `Below 80% (${sharedSub.scorePct}%) · Retake`
                            : 'Below 80% · Retake Test'}
                        </span>
                      ) : (
                        <span className="text-slate-500">
                          Not Taken (80%+ Required)
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {lesson.completed ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Completed</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                          <PlayCircle className="w-4 h-4" aria-hidden="true" />
                          <span>In Progress</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {isActiveCourseLocked && onOpenUnlockCourse ? (
                        <button
                          type="button"
                          onClick={() => onOpenUnlockCourse(activeCourse)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline cursor-pointer"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Unlock Course</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenLesson(lesson.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900 hover:underline cursor-pointer"
                        >
                          <span>
                            {lesson.completed && modTest.passed
                              ? 'Review'
                              : 'Take Module Test'}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Course Mastery Assessment for Achievement Badges (Students Only) */}
      {userRole !== 'teacher' && (
        <CourseAssessmentCard
          course={activeCourse}
          lessons={lessons}
          allLessons={allLessons}
          existingResult={assessmentResults[activeCourse.courseId]}
          allResults={assessmentResults}
          courses={courses}
          studentSubmissions={studentSubmissions}
          isTeacher={isTeacher}
          getCourseStats={getCourseStats}
          onSubmitAssessment={onSubmitAssessment}
          onOpenProfileBadges={onOpenProfileBadges}
        />
      )}

      {/* Printable Certificate Section (Strictly Locked Until 80%+ Passed in Every Module) */}
      <div className="bg-white border border-slate-300 rounded-xl p-8 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 no-print">
          <div className="flex items-center gap-3">
            {canPrintCertificate ? (
              <Award className="w-6 h-6 text-sky-700" aria-hidden="true" />
            ) : (
              <Lock className="w-6 h-6 text-amber-700" aria-hidden="true" />
            )}
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Course Certificate
              </h2>
              <p className="text-xs text-slate-600 tabular-nums">
                {certificateEligibility.passedModuleTests} of{' '}
                {certificateEligibility.totalModules} module tests passed ({CERTIFICATE_MIN_PASS_PCT}%+ required).
              </p>
            </div>
          </div>

          {canPrintCertificate && (
            <div className="flex items-center gap-3">
              <label htmlFor="cert-student-name" className="sr-only">
                Student Name
              </label>
              <input
                id="cert-student-name"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter your full name"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print Certificate</span>
              </button>
            </div>
          )}
        </div>

        {!canPrintCertificate ? (
          <div className="border border-amber-200 bg-amber-50/70 rounded-xl p-6 sm:p-8 space-y-4 no-print">
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {isActiveCourseLocked
                    ? 'Certificate Locked — Unlock This Priced Course First'
                    : `Certificate Locked — Pass All Module Tests (${CERTIFICATE_MIN_PASS_PCT}%+)`}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {isActiveCourseLocked
                    ? 'Enter your 5-Badge Unlock Number or scan the Teacher’s UPI QR code to unlock this course, complete all modules with 80%+ test scores, and earn your Certificate.'
                    : certificateEligibility.reason}
                </p>
              </div>
            </div>

            {isActiveCourseLocked && onOpenUnlockCourse ? (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenUnlockCourse(activeCourse)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
                >
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <span>Unlock Priced Course</span>
                </button>
              </div>
            ) : (
              certificateEligibility.missingLessons.length > 0 && (
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-semibold text-slate-800">
                    Remaining Modules Requiring {CERTIFICATE_MIN_PASS_PCT}%+ Test Pass:
                  </p>
                  <div className="divide-y divide-amber-200/70 border border-amber-200 rounded-lg bg-white overflow-hidden">
                    {certificateEligibility.missingLessons.map((m) => (
                      <div
                        key={m.id}
                        className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
                      >
                        <span className="font-medium text-slate-900">
                          Module {String(m.order).padStart(2, '0')} · {m.title}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenLesson(m.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
                        >
                          <span>Open Module &amp; Take Test</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        ) : (
          /* Printable Certificate Layout */
          <div className="border border-slate-200 rounded-lg p-8 sm:p-10 text-center space-y-5 bg-slate-50/40">
            <div className="w-16 h-16 mx-auto rounded-full overflow-hidden border border-slate-200 bg-white flex items-center justify-center">
              {!sealBroken ? (
                <img
                  src={ACADEMY_SEAL_PATH}
                  alt="Gyana Pulse Academic Seal"
                  referrerPolicy="no-referrer"
                  onError={() => setSealBroken(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Award className="w-8 h-8 text-sky-700" aria-hidden="true" />
              )}
            </div>
            <div className="space-y-1">
              <p className="text-xs font-mono text-slate-500">
                Gyana Pulse Completion Transcript
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Certificate of Completion
              </h3>
            </div>
            <p className="text-sm text-slate-600">Presented to</p>
            <p className="font-display text-2xl font-semibold text-sky-800">
              {studentName.trim() || 'Student'}
            </p>
            <p className="text-xs text-slate-600">
              Role: {userRole === 'teacher' ? 'Teacher' : 'Student'} · Current Profession: {currentProfession} · Previous Profession: {previousProfession}
            </p>
            <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
              For completing <strong className="font-semibold text-slate-800">{courseTitle}</strong> ({courseTrack}) and passing all {lessons.length} module tests ({CERTIFICATE_MIN_PASS_PCT}%+ pass standard).
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-500 tabular-nums">
              <span>Course Teacher: {activeTeacherName}</span>
              <span aria-hidden="true">·</span>
              <span>Modules Passed (80%+): {completedLessons.length}/{lessons.length}</span>
              <span aria-hidden="true">·</span>
              <span>Issued: {new Date().toLocaleDateString()}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
