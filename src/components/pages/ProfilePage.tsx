import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileText,
  Gift,
  History,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  ADULT_SCIENCE_OPTIONS,
  BACKUP_LEVEL_OPTIONS,
  CERTIFICATE_MIN_PASS_PCT,
  ClaimedFreeCourseReward,
  CLASS_ONLY_OPTIONS,
  CourseLesson,
  CoursePurchaseRecord,
  CourseRecord,
  EmailAccountRecord,
  formatGradeLevelLabel,
  formatLearningGoalLabel,
  formatPriceLabel,
  GRADE_LEVEL_OPTIONS,
  GradeLevel,
  LearningGoal,
  LectureLanguageMode,
  SOLE_TEACHER_NAME,
  TestSubmissionRecord,
  UserProfileData,
} from '../../types/course';
import {
  AssessmentResultRecord,
  evaluateUserBadges,
  FREE_COURSE_ACHIEVEMENT_TARGET,
} from '../../data/achievementBadges';
import { formatUnlockNumberDisplay } from '../../utils/badgeUnlockCode';

interface ProfilePageProps {
  profile: UserProfileData;
  emailAccounts: EmailAccountRecord[];
  isSignedIn: boolean;
  authReady: boolean;
  authBusy: boolean;
  activeTeacherName?: string;
  assessmentResults: Record<string, AssessmentResultRecord>;
  studentSubmissions?: TestSubmissionRecord[];
  courses: CourseRecord[];
  allPricedCourses?: CourseRecord[];
  allLessons: CourseLesson[];
  getCourseStats: (courseId: string) => { total: number; completed: number };
  claimedFreeCourse: ClaimedFreeCourseReward | null;
  badgeUnlockNumber: string | null;
  studentPurchases?: CoursePurchaseRecord[];
  onOpenUnlockCourse: (course: CourseRecord) => void;
  onOpenCourse: (courseId: string) => void;
  onOpenAssessment: () => void;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onSaveProfile: (updates: {
    displayName: string;
    currentProfession: string;
    previousProfession: string;
    gradeLevel: GradeLevel;
    learningGoal?: LearningGoal;
    preferredLanguage?: LectureLanguageMode;
  }) => Promise<void>;
  languageMode?: LectureLanguageMode;
  onChangeLanguageMode?: (lang: LectureLanguageMode) => void;
  onAddEmail: (
    email: string,
    label: string,
    setAsActive: boolean
  ) => Promise<void>;
  onSetActiveEmail: (emailId: string) => Promise<void>;
  onDeleteEmail: (emailId: string) => Promise<void>;
  hasPasswordProvider?: boolean;
  emailVerified?: boolean;
  onSetOrLinkPassword?: (newPassword: string) => Promise<void>;
  onChangePassword?: (
    currentPassword: string,
    newPassword: string
  ) => Promise<void>;
  onResendVerificationEmail?: () => Promise<void>;
}

const CURRENT_PROFESSION_SUGGESTIONS = [
  'Software Engineer',
  'College Student',
  'Medical Aspirant',
  'Data Analyst',
  'Working Professional',
];

const PREVIOUS_PROFESSION_SUGGESTIONS = [
  'High School Student',
  'Mechanical Engineer',
  'Banking Associate',
  'Fresher / None',
  'Operations Executive',
];

export const ProfilePage: React.FC<ProfilePageProps> = ({
  profile,
  emailAccounts,
  isSignedIn,
  authReady,
  authBusy,
  activeTeacherName = SOLE_TEACHER_NAME,
  assessmentResults,
  studentSubmissions = [],
  courses,
  allPricedCourses,
  allLessons,
  getCourseStats,
  claimedFreeCourse,
  badgeUnlockNumber,
  studentPurchases = [],
  onOpenUnlockCourse,
  onOpenCourse,
  onOpenAssessment,
  onSignIn,
  onSignOut,
  onSaveProfile,
  languageMode = 'hi',
  onChangeLanguageMode,
  onAddEmail,
  onSetActiveEmail,
  onDeleteEmail,
  hasPasswordProvider = false,
  emailVerified = false,
  onSetOrLinkPassword,
  onChangePassword,
  onResendVerificationEmail,
}) => {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [currentProfession, setCurrentProfession] = useState(
    profile.currentProfession
  );
  const [previousProfession, setPreviousProfession] = useState(
    profile.previousProfession
  );
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>(
    profile.gradeLevel || (profile.role === 'teacher' ? 'all' : 'class-10')
  );
  const [learningGoal, setLearningGoal] = useState<LearningGoal>(
    profile.learningGoal || 'studying_in_class'
  );
  const [newEmail, setNewEmail] = useState('');
  const [newLabel, setNewLabel] = useState('Work');
  const [savingProfile, setSavingProfile] = useState(false);
  const [addingEmail, setAddingEmail] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [sendingVerification, setSendingVerification] = useState(false);

  const badgeSummary = useMemo(
    () => evaluateUserBadges(assessmentResults, courses, getCourseStats, allLessons),
    [assessmentResults, courses, getCourseStats, allLessons]
  );

  const pricedCourses = useMemo(
    () =>
      (allPricedCourses && allPricedCourses.length > 0
        ? allPricedCourses
        : courses
      ).filter((c) => c.price > 0),
    [allPricedCourses, courses]
  );

  const handleCopyUnlockNumber = async () => {
    if (!badgeUnlockNumber) return;
    try {
      await navigator.clipboard.writeText(badgeUnlockNumber);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  const sharedMarks = useMemo(
    () => studentSubmissions.filter((s) => s.sharedWithStudent),
    [studentSubmissions]
  );
  const pendingMarksCount = useMemo(
    () => studentSubmissions.filter((s) => !s.sharedWithStudent).length,
    [studentSubmissions]
  );

  const studentReportSummary = useMemo(() => {
    const isSameLocalDay = (iso?: string) => {
      if (!iso) return false;
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return false;
      const now = new Date();
      return (
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate()
      );
    };

    const totalModules = allLessons.length;
    const completedModules = allLessons.filter((l) => l.completed).length;
    const overallPct =
      totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;
    const notesSavedCount = allLessons.filter(
      (l) => l.personalNotes && l.personalNotes.trim().length > 0
    ).length;
    const moduleTestsPassed = allLessons.filter(
      (l) =>
        Boolean(l.moduleTestPassed) &&
        (l.moduleTestPct || 0) >= CERTIFICATE_MIN_PASS_PCT
    ).length;
    const todaySubmissions = studentSubmissions.filter((s) =>
      isSameLocalDay(s.submittedAt)
    );
    const todayCompletedModules = allLessons.filter(
      (l) =>
        isSameLocalDay(l.completedAt) || isSameLocalDay(l.moduleTestSubmittedAt)
    ).length;

    const courseBreakdowns = courses.map((course) => {
      const stats = getCourseStats(course.courseId);
      const pct =
        stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
      return {
        courseId: course.courseId,
        title: course.title,
        track: course.track,
        completed: stats.completed,
        total: stats.total,
        pct,
      };
    });

    return {
      totalModules,
      completedModules,
      overallPct,
      notesSavedCount,
      moduleTestsPassed,
      todaySubmissions,
      todayCompletedModules,
      courseBreakdowns,
    };
  }, [allLessons, courses, getCourseStats, studentSubmissions]);

  const handleDownloadStudentReport = () => {
    const lines = [
      'GYANA PULSE — COMPLETE STUDENT PROFILE & PROGRESS REPORT',
      `Generated: ${new Date().toLocaleString()}`,
      `Student Name: ${profile.displayName}`,
      `Primary Email: ${profile.email || 'Guest Session'}`,
      `Class / Level: ${formatGradeLevelLabel(profile.gradeLevel)}`,
      `Learning Path: ${formatLearningGoalLabel(profile.learningGoal)}`,
      `Current Profession: ${profile.currentProfession}`,
      `Previous Profession: ${profile.previousProfession}`,
      '',
      '--- TODAY & OVERALL ACTIVITY ---',
      `Modules Completed: ${studentReportSummary.completedModules}/${studentReportSummary.totalModules} (${studentReportSummary.overallPct}%)`,
      `Module Tests Passed (80%+): ${studentReportSummary.moduleTestsPassed}`,
      `Saved Study Notes: ${studentReportSummary.notesSavedCount} chapters`,
      `Tests Submitted Today: ${studentReportSummary.todaySubmissions.length}`,
      `Total Test Submissions: ${studentSubmissions.length} (${sharedMarks.length} shared by teacher, ${pendingMarksCount} pending share)`,
      `Achievement Badges Unlocked: ${badgeSummary.unlockedCount}/${badgeSummary.totalCount}`,
      '',
      '--- SUBJECT-BY-SUBJECT PROGRESS ---',
      ...studentReportSummary.courseBreakdowns.map(
        (c) => `- ${c.track} (${c.title}): ${c.completed}/${c.total} modules (${c.pct}%)`
      ),
      '',
      '--- TEST SUBMISSIONS ---',
      ...(studentSubmissions.length > 0
        ? studentSubmissions.map(
            (s) =>
              `- ${s.testTitle}: ${
                s.sharedWithStudent
                  ? `${s.score}/${s.total} (${s.scorePct}%)`
                  : 'Submitted to Teacher (pending share)'
              } · ${new Date(s.submittedAt).toLocaleString()}`
          )
        : ['- No test submissions yet.']),
    ];

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(profile.displayName || 'student')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}-profile-report.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    setDisplayName(profile.displayName);
    setCurrentProfession(profile.currentProfession);
    setPreviousProfession(profile.previousProfession);
    setGradeLevel(
      profile.gradeLevel || (profile.role === 'teacher' ? 'all' : 'class-10')
    );
    setLearningGoal(profile.learningGoal || 'studying_in_class');
  }, [profile]);

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    if (
      !displayName.trim() ||
      !currentProfession.trim() ||
      !previousProfession.trim()
    ) {
      setErrorMessage(
        'Name, Current Profession, and Previous Profession are all required.'
      );
      return;
    }
    setSavingProfile(true);
    try {
      await onSaveProfile({
        displayName: displayName.trim(),
        currentProfession: currentProfession.trim(),
        previousProfession: previousProfession.trim(),
        gradeLevel,
        ...(profile.role !== 'teacher' ? { learningGoal } : {}),
      });
      setStatusMessage('Role, class level & profession details saved.');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to save profile details.'
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAddEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    const cleaned = newEmail.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(cleaned)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (
      cleaned === profile.email.toLowerCase() ||
      emailAccounts.some((a) => a.email.toLowerCase() === cleaned)
    ) {
      setErrorMessage('This email ID is already added to your account.');
      return;
    }
    setAddingEmail(true);
    try {
      await onAddEmail(
        cleaned,
        newLabel.trim() || 'Alternate',
        emailAccounts.length === 0
      );
      setNewEmail('');
      setStatusMessage(`Added email ID: ${cleaned}`);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to add email ID.'
      );
    } finally {
      setAddingEmail(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">
            Active Course Teacher: {activeTeacherName} · All other learners hold Student role
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Account, Badges, Professions &amp; Email IDs
          </h1>
        </div>

        <div>
          {isSignedIn ? (
            <button
              type="button"
              disabled={authBusy}
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer min-h-[40px]"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Log Out</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={!authReady || authBusy}
              onClick={onSignIn}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer min-h-[40px]"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{authBusy ? 'Signing In...' : 'Sign In'}</span>
            </button>
          )}
        </div>
      </div>

      {errorMessage && (
        <div className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}
      {statusMessage && (
        <div className="flex items-start gap-2.5 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Role Banner */}
      <div className="p-5 bg-white border border-slate-200 rounded-xl flex items-start gap-3">
        <ShieldCheck
          className={`w-5 h-5 shrink-0 mt-0.5 ${
            profile.role === 'teacher' ? 'text-sky-700' : 'text-slate-700'
          }`}
          aria-hidden="true"
        />
        <div className="space-y-0.5 text-sm">
          <p className="font-semibold text-slate-900">
            Assigned Role:{' '}
            {profile.role === 'teacher'
              ? `Teacher (${profile.displayName || activeTeacherName})`
              : 'Student'}
            {' · '}
            Enrolled Class: {formatGradeLevelLabel(profile.gradeLevel)}
            {profile.role !== 'teacher' && (
              <>
                {' · '}
                Path: {formatLearningGoalLabel(profile.learningGoal)}
              </>
            )}
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            {profile.role === 'teacher'
              ? 'You hold active Teacher permissions on Gyana Pulse. You can upload courses, add lecture videos, set prices, publish assessments, host live classes, and appoint additional Teachers.'
              : `Course management permissions belong to ${activeTeacherName} and appointed Teachers. Your account role is Student.`}
          </p>
        </div>
      </div>

      {/* Complete Student Profile & Today's Activity Summary (Students Only) */}
      {profile.role !== 'teacher' && (
        <section
          aria-label="Complete Student Profile and Today Summary"
          className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-800">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Complete Student Dossier &amp; Today&apos;s Summary</span>
              </div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {profile.displayName} — {formatGradeLevelLabel(profile.gradeLevel)} Academic Profile
              </h2>
              <p className="text-xs text-slate-600">
                Full view of your enrolled subjects, study notes, today&apos;s test activity, and teacher-shared scores.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadStudentReport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer shrink-0 min-h-[38px]"
            >
              <Download className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
              <span>Download Full Report (.txt)</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70">
              <p className="text-[11px] font-medium text-slate-500">
                Syllabus Progress
              </p>
              <p className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                {studentReportSummary.completedModules}/
                {studentReportSummary.totalModules} ({studentReportSummary.overallPct}%)
              </p>
            </div>
            <div className="p-3.5 rounded-lg border border-sky-200 bg-sky-50/60">
              <p className="text-[11px] font-medium text-sky-800">
                Today&apos;s Activity
              </p>
              <p className="text-lg font-bold text-sky-900 tabular-nums mt-0.5">
                {studentReportSummary.todaySubmissions.length} Tests ·{' '}
                {studentReportSummary.todayCompletedModules} Modules
              </p>
            </div>
            <div className="p-3.5 rounded-lg border border-emerald-200 bg-emerald-50/60">
              <p className="text-[11px] font-medium text-emerald-800">
                Module Tests Passed
              </p>
              <p className="text-lg font-bold text-emerald-900 tabular-nums mt-0.5">
                {studentReportSummary.moduleTestsPassed} (80%+)
              </p>
            </div>
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70">
              <p className="text-[11px] font-medium text-slate-500">
                Saved Study Notes
              </p>
              <p className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                {studentReportSummary.notesSavedCount} Chapters
              </p>
            </div>
          </div>

          {/* Subject-by-Subject Progress Table */}
          {studentReportSummary.courseBreakdowns.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-slate-800">
                Subject-by-Subject Completion ({studentReportSummary.courseBreakdowns.length} Courses)
              </h3>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                {studentReportSummary.courseBreakdowns.map((c) => (
                  <div
                    key={c.courseId}
                    className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenCourse(c.courseId)}
                      className="text-left font-medium text-slate-900 hover:text-sky-700 cursor-pointer"
                    >
                      {c.track} — {c.title}
                    </button>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-sky-700"
                          style={{ width: `${c.pct}%` }}
                        />
                      </div>
                      <span className="font-mono text-slate-700 tabular-nums">
                        {c.completed}/{c.total} ({c.pct}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Achievement Badges & 5-Achievement Free Paid Course Reward (Students Only) */}
      {profile.role !== 'teacher' && (
        <section
          aria-label="Achievement Badges and Free Course Reward"
          className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5"
        >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-800">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>
                Achievement Badges ({badgeSummary.unlockedCount}/{badgeSummary.totalCount} Unlocked)
              </span>
            </div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Your Earned Achievement Badges &amp; Free Course Reward
            </h2>
            <p className="text-xs text-slate-600">
              Earn at least {FREE_COURSE_ACHIEVEMENT_TARGET} achievements (from completing modules, saving notes, and passing assessments with 80%–100%) to unlock any 1 paid course FREE!
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAssessment}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer shrink-0 min-h-[38px]"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Take Course Assessment</span>
          </button>
        </div>

        {/* Free Paid Course Reward Box */}
        <div
          className={`p-4 sm:p-5 rounded-xl border space-y-3 ${
            claimedFreeCourse
              ? 'bg-emerald-50/70 border-emerald-200'
              : badgeSummary.eligibleForFreeCourse
              ? 'bg-amber-50/70 border-amber-200'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Gift
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  claimedFreeCourse
                    ? 'text-emerald-700'
                    : badgeSummary.eligibleForFreeCourse
                    ? 'text-amber-700'
                    : 'text-slate-600'
                }`}
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-slate-900">
                  {claimedFreeCourse
                    ? `Free Paid Course Claimed: ${claimedFreeCourse.courseTitle}`
                    : badgeSummary.eligibleForFreeCourse
                    ? 'Reward Unlocked! Choose 1 Paid Course for FREE'
                    : `Free Paid Course Progress: ${badgeSummary.unlockedCount}/${FREE_COURSE_ACHIEVEMENT_TARGET} Achievements`}
                </p>
                <p className="text-xs text-slate-600">
                  {claimedFreeCourse
                    ? `Original Price ${formatPriceLabel(
                        claimedFreeCourse.originalPrice,
                        claimedFreeCourse.currency
                      )} → FREE via your 5+ Achievement Badges.`
                    : badgeSummary.eligibleForFreeCourse
                    ? 'You scored 5+ achievements! Pick any priced course below to unlock it completely free.'
                    : `Score ${
                        FREE_COURSE_ACHIEVEMENT_TARGET - badgeSummary.unlockedCount
                      } more achievement badge(s) to unlock any 1 paid course completely free.`}
                </p>
              </div>
            </div>

            {claimedFreeCourse && (
              <button
                type="button"
                onClick={() => onOpenCourse(claimedFreeCourse.courseId)}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer shrink-0"
              >
                Open Free Course
              </button>
            )}
          </div>

          {!claimedFreeCourse && (
            <div className="space-y-2">
              <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    badgeSummary.eligibleForFreeCourse
                      ? 'bg-emerald-600'
                      : 'bg-sky-700'
                  }`}
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round(
                        (badgeSummary.unlockedCount / FREE_COURSE_ACHIEVEMENT_TARGET) * 100
                      )
                    )}%`,
                  }}
                />
              </div>

              {badgeSummary.eligibleForFreeCourse && badgeUnlockNumber && (
                <div className="space-y-3 pt-1">
                  <div className="p-3 bg-white border border-emerald-200 rounded-lg flex flex-wrap items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-semibold text-emerald-800">
                        Your 5-Badge Unlock Number (Required to Unlock 1 Paid Course FREE)
                      </p>
                      <p className="font-mono text-base font-bold text-slate-900 tracking-wider">
                        {formatUnlockNumberDisplay(badgeUnlockNumber)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyUnlockNumber}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg cursor-pointer"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Number</span>
                        </>
                      )}
                    </button>
                  </div>

                  {pricedCourses.length === 0 ? (
                    <p className="text-xs text-slate-600">
                      Your 5-Badge Unlock Number is ready! Whenever a priced course is published in Courses, enter this number to unlock it free.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {pricedCourses.map((course) => (
                        <button
                          key={course.courseId}
                          type="button"
                          onClick={() => onOpenUnlockCourse(course)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
                        >
                          <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {`Enter Number to Unlock "${course.title}" Free (Was ${formatPriceLabel(
                              course.price,
                              course.currency
                            )})`}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {studentPurchases.length > 0 && (
            <div className="pt-2 border-t border-slate-200/80 space-y-1.5">
              <p className="text-xs font-semibold text-slate-800">
                Your UPI QR Course Payments
              </p>
              <div className="flex flex-wrap gap-2">
                {studentPurchases.map((p) => (
                  <button
                    key={p.purchaseId}
                    type="button"
                    onClick={() => onOpenCourse(p.courseId)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg border cursor-pointer ${
                      p.status === 'unlocked'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-red-50 border-red-200 text-red-800'
                    }`}
                  >
                    <span>{p.courseTitle}</span>
                    <span className="font-mono text-[11px]">
                      ({p.status === 'unlocked' ? 'Unlocked' : 'Paused'})
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 6 Generated Badge Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {badgeSummary.badges.map((badge) => (
            <div
              key={badge.id}
              className={`border rounded-xl p-4 flex flex-col items-center text-center space-y-2.5 transition-all ${
                badge.unlocked
                  ? 'bg-white border-sky-200 shadow-xs'
                  : 'bg-slate-50 border-slate-200 opacity-65 grayscale'
              }`}
            >
              <img
                src={badge.imageUrl}
                alt={badge.title}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-xl object-contain bg-white border border-slate-100"
              />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-slate-900">
                  {badge.title}
                </h3>
                <p className="text-[11px] font-medium text-slate-500">
                  {badge.requirement}
                </p>
              </div>
              {badge.unlocked ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                  <span>
                    Unlocked
                    {badge.earnedCourseTitle ? ` · ${badge.earnedCourseTitle}` : ''}
                  </span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md">
                  <Lock className="w-3 h-3" aria-hidden="true" />
                  <span>Locked</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </section>
      )}

      {/* Teacher-Shared Test Marks (Students Only) */}
      {profile.role !== 'teacher' && (
        <section
          aria-label="Teacher Shared Test Marks"
          className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Marks Shared by Your Teacher
              </h2>
              <p className="text-xs text-slate-600">
                Your Module, Course, Daily, and Class test marks go to your Teacher first and appear here once shared.
              </p>
            </div>
            {pendingMarksCount > 0 && (
              <span className="px-2.5 py-1 text-xs font-medium bg-sky-50 text-sky-800 border border-sky-200 rounded-lg tabular-nums">
                {pendingMarksCount} test{pendingMarksCount === 1 ? '' : 's'} pending Teacher share
              </span>
            )}
          </div>

          {sharedMarks.length === 0 ? (
            <p className="text-xs sm:text-sm text-slate-500 py-3">
              {pendingMarksCount > 0
                ? `You have ${pendingMarksCount} submitted test${pendingMarksCount === 1 ? '' : 's'} sent to your Teacher. Your exact marks will appear here once shared.`
                : 'No Teacher-shared test marks yet. Complete any Module or Daily Test in your Classroom or Tests tab.'}
            </p>
          ) : (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {sharedMarks.map((sub) => {
                const passedThreshold =
                  sub.passed && sub.scorePct >= CERTIFICATE_MIN_PASS_PCT;
                return (
                  <div
                    key={sub.submissionId}
                    className="p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {sub.testTitle}
                        </span>
                        <span
                          className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded tabular-nums ${
                            passedThreshold
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {sub.score}/{sub.total} ({sub.scorePct}%)
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        Shared by {sub.sharedBy || activeTeacherName}
                        {sub.sharedAt
                          ? ` on ${new Date(sub.sharedAt).toLocaleDateString()}`
                          : ''}
                        {sub.courseTitle ? ` · ${sub.courseTitle}` : ''}
                      </p>
                      {sub.teacherNote && (
                        <p className="text-xs text-slate-700">
                          Teacher Note: {sub.teacherNote}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Profession & Background Form */}
      <form
        onSubmit={handleProfileSubmit}
        className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
      >
        <h2 className="font-display text-lg font-semibold text-slate-900">
          Profession &amp; Background
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="prof-display-name"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Full Name
            </label>
            <input
              id="prof-display-name"
              type="text"
              maxLength={120}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>

          <div>
            <label
              htmlFor="prof-grade-level"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              {profile.role === 'teacher'
                ? 'Class / Level Scope'
                : learningGoal === 'adult_science'
                ? 'Science Track'
                : learningGoal === 'backup'
                ? 'Backup Experience Level (Fresher / Intermediate / Professional)'
                : 'Enrolled Class Level (Class 1–10)'}
            </label>
            <select
              id="prof-grade-level"
              value={gradeLevel}
              onChange={(e) => setGradeLevel(e.target.value as GradeLevel)}
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              {(profile.role === 'teacher'
                ? GRADE_LEVEL_OPTIONS
                : learningGoal === 'adult_science'
                ? ADULT_SCIENCE_OPTIONS
                : learningGoal === 'backup'
                ? BACKUP_LEVEL_OPTIONS
                : CLASS_ONLY_OPTIONS
              ).map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {profile.role !== 'teacher' && (
            <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="prof-learning-goal"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Learning Path (Class 1–10, Adult Simple Science, or Backup)
                </label>
                <select
                  id="prof-learning-goal"
                  value={learningGoal}
                  onChange={(e) => {
                    const nextGoal = e.target.value as LearningGoal;
                    setLearningGoal(nextGoal);
                    if (nextGoal === 'adult_science') {
                      setGradeLevel('adult-science');
                    } else if (
                      nextGoal === 'backup' &&
                      gradeLevel !== 'fresher' &&
                      gradeLevel !== 'intermediate' &&
                      gradeLevel !== 'professional'
                    ) {
                      setGradeLevel('fresher');
                    } else if (
                      nextGoal === 'studying_in_class' &&
                      !gradeLevel.startsWith('class-')
                    ) {
                      setGradeLevel('class-10');
                    }
                  }}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                >
                  <option value="studying_in_class">
                    Studying in Class (Class 1–10 Full Syllabus &amp; Daily Tests)
                  </option>
                  <option value="adult_science">
                    Adult Simple Science (सरल विज्ञान · Hindi / Hinglish)
                  </option>
                  <option value="backup">
                    I Want to Learn Backup (Fresher, Intermediate or Professional)
                  </option>
                </select>
              </div>

              {onChangeLanguageMode && (
                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-1">
                    Preferred Lecture Language (Adult Simple Science)
                  </span>
                  <div className="inline-flex w-full rounded-lg border border-slate-300 bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => onChangeLanguageMode('hi')}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        languageMode === 'hi'
                          ? 'bg-sky-700 text-white'
                          : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      हिंदी (Simple Hindi)
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeLanguageMode('hinglish')}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        languageMode === 'hinglish'
                          ? 'bg-sky-700 text-white'
                          : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      Hinglish (Easy Mix)
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label
              htmlFor="prof-current"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
            >
              <Briefcase className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>Current Profession</span>
            </label>
            <input
              id="prof-current"
              type="text"
              maxLength={100}
              value={currentProfession}
              onChange={(e) => setCurrentProfession(e.target.value)}
              placeholder="e.g. Software Engineer"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
            <div className="flex flex-wrap gap-1.5">
              {CURRENT_PROFESSION_SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCurrentProfession(item)}
                  className="text-[11px] px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded cursor-pointer transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="prof-previous"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
            >
              <History className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>Previous Profession</span>
            </label>
            <input
              id="prof-previous"
              type="text"
              maxLength={100}
              value={previousProfession}
              onChange={(e) => setPreviousProfession(e.target.value)}
              placeholder="e.g. Mechanical Engineer"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
            <div className="flex flex-wrap gap-1.5">
              {PREVIOUS_PROFESSION_SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPreviousProfession(item)}
                  className="text-[11px] px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded cursor-pointer transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-200">
          <button
            type="submit"
            disabled={savingProfile}
            className="px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 rounded-lg transition-colors cursor-pointer min-h-[40px]"
          >
            {savingProfile ? 'Saving...' : 'Save Profession Details'}
          </button>
        </div>
      </form>

      {/* Multiple Email IDs */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Multiple Email IDs
          </h2>
          <p className="text-xs text-slate-600">
            {isSignedIn
              ? 'Add multiple email IDs (Work, College, Personal) linked to your account. You can also sign out and switch Google accounts anytime.'
              : 'Add multiple email IDs for your local session, or sign in with Google to save them permanently to your account.'}
          </p>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2.5 min-w-0">
              <Mail className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs text-slate-900 truncate">
                {profile.email || 'guest@local.session'}
              </span>
            </div>
            <span className="text-xs font-medium text-slate-600 whitespace-nowrap shrink-0">
              {isSignedIn ? 'Primary Google Auth' : 'Guest Session'}
            </span>
          </div>

          {emailAccounts.map((acc) => (
            <div
              key={acc.emailId}
              className="px-4 py-3 bg-white flex flex-wrap items-center justify-between gap-3 text-sm"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-mono text-xs text-slate-900 truncate">
                    {acc.email}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {acc.label}
                    {acc.isActiveContact ? ' · Active Contact Email' : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!acc.isActiveContact && (
                  <button
                    type="button"
                    onClick={() => onSetActiveEmail(acc.emailId)}
                    className="px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50 border border-sky-200 rounded cursor-pointer transition-colors"
                  >
                    Set Active
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onDeleteEmail(acc.emailId)}
                  className="p-1.5 text-slate-500 hover:text-red-700 rounded cursor-pointer transition-colors"
                  aria-label={`Remove ${acc.email}`}
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAddEmailSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
        >
          <div className="flex-1">
            <label
              htmlFor="add-email-input"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              New Email ID
            </label>
            <input
              id="add-email-input"
              type="email"
              maxLength={254}
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>

          <div className="sm:w-36">
            <label
              htmlFor="add-email-label"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Label
            </label>
            <select
              id="add-email-label"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              <option value="Work">Work</option>
              <option value="College">College</option>
              <option value="Personal">Personal</option>
              <option value="Alternate">Alternate</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={addingEmail}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{addingEmail ? 'Adding...' : 'Add Email ID'}</span>
          </button>
        </form>
      </section>

      {/* Password & Account Login Security */}
      {isSignedIn && (onSetOrLinkPassword || onChangePassword) && (
        <section
          aria-label="Password and Account Login Security"
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-800">
                <KeyRound className="w-4 h-4" aria-hidden="true" />
                <span>Password &amp; Login Security</span>
              </div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {hasPasswordProvider
                  ? 'Change Your Login Password'
                  : 'Create a Password for Email Login'}
              </h2>
              <p className="text-xs text-slate-600">
                {hasPasswordProvider
                  ? 'लॉग आउट करने के बाद आपसे यही ईमेल और पासवर्ड पूछा जाएगा। You can update your password anytime.'
                  : 'Add a personal password to your account so after logging out, you can log back in using your email and password.'}
              </p>
            </div>
            <span
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg border whitespace-nowrap self-start sm:self-auto ${
                hasPasswordProvider
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-sky-50 text-sky-800 border-sky-200'
              }`}
            >
              {hasPasswordProvider ? 'Password Active' : 'Google Only · Set Password'}
            </span>
          </div>

          {!emailVerified && onResendVerificationEmail && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950">
              <span>
                Email verification status: Not verified yet ({profile.email}).
                Verify your email anytime for extra security.
              </span>
              <button
                type="button"
                disabled={sendingVerification}
                onClick={async () => {
                  setErrorMessage(null);
                  setStatusMessage(null);
                  setSendingVerification(true);
                  try {
                    await onResendVerificationEmail();
                    setStatusMessage(
                      `Verification link sent to ${profile.email}. Check your inbox.`
                    );
                  } catch (err) {
                    setErrorMessage(
                      err instanceof Error
                        ? err.message
                        : 'Unable to send verification email.'
                    );
                  } finally {
                    setSendingVerification(false);
                  }
                }}
                className="px-3 py-1.5 text-xs font-semibold text-amber-950 bg-white hover:bg-amber-100 border border-amber-300 rounded-lg cursor-pointer whitespace-nowrap self-start sm:self-auto"
              >
                {sendingVerification
                  ? 'Sending...'
                  : 'Send Verification Email'}
              </button>
            </div>
          )}

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setErrorMessage(null);
              setStatusMessage(null);
              if (newPassword.length < 6) {
                setErrorMessage('New password must be at least 6 characters.');
                return;
              }
              if (newPassword.length > 128) {
                setErrorMessage('New password must be 128 characters or fewer.');
                return;
              }
              if (newPassword !== confirmNewPassword) {
                setErrorMessage('New passwords do not match.');
                return;
              }
              if (hasPasswordProvider && !currentPassword) {
                setErrorMessage('Please enter your current password.');
                return;
              }

              setSavingPassword(true);
              try {
                if (hasPasswordProvider && onChangePassword) {
                  await onChangePassword(currentPassword, newPassword);
                  setStatusMessage(
                    'Password updated! Next time you log out and log in, use your new password.'
                  );
                } else if (onSetOrLinkPassword) {
                  await onSetOrLinkPassword(newPassword);
                  setStatusMessage(
                    'Password created! Next time you log out, you can sign back in with your email and this password.'
                  );
                }
                setCurrentPassword('');
                setNewPassword('');
                setConfirmNewPassword('');
              } catch (err) {
                setErrorMessage(
                  err instanceof Error
                    ? err.message
                    : 'Unable to update password right now.'
                );
              } finally {
                setSavingPassword(false);
              }
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {hasPasswordProvider && (
                <div>
                  <label
                    htmlFor="prof-current-password"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Current Password
                  </label>
                  <div className="relative">
                    <input
                      id="prof-current-password"
                      type={showCurrentPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Current password"
                      className="w-full pl-3.5 pr-9 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword((prev) => !prev)}
                      aria-label={
                        showCurrentPassword
                          ? 'Hide current password'
                          : 'Show current password'
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      {showCurrentPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="prof-new-password"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="prof-new-password"
                    type={showNewPassword ? 'text' : 'password'}
                    minLength={6}
                    maxLength={128}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full pl-3.5 pr-9 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    aria-label={
                      showNewPassword ? 'Hide new password' : 'Show new password'
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    {showNewPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="prof-confirm-password"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Confirm New Password
                </label>
                <input
                  id="prof-confirm-password"
                  type={showNewPassword ? 'text' : 'password'}
                  minLength={6}
                  maxLength={128}
                  autoComplete="new-password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
              <p className="text-[11px] text-slate-500">
                When you click Log Out, your next login will require your email and password.
              </p>
              <button
                type="submit"
                disabled={savingPassword}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer min-h-[40px]"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>
                  {savingPassword
                    ? 'Saving Password...'
                    : hasPasswordProvider
                    ? 'Update Password'
                    : 'Set Password'}
                </span>
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
};
