import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  BookPlus,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Gift,
  IndianRupee,
  KeyRound,
  Landmark,
  Link2,
  Lock,
  PlayCircle,
  QrCode,
  Radio,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ClaimedFreeCourseReward,
  CourseLesson,
  CourseRecord,
  CurrencyCode,
  formatGradeLevelLabel,
  formatPriceLabel,
  GRADE_LEVEL_OPTIONS,
  GradeLevel,
  isAdultScienceGradeLevel,
  LearningGoal,
  LectureLanguageMode,
  SOLE_TEACHER_NAME,
  TeacherPaymentConfig,
} from '../../types/course';
import { getAdultScienceMetaByLessonId } from '../../data/adultScienceCourses';
import { buildAbsoluteAppUrl, buildAppPath } from '../../utils/urlRouting';
import { FREE_COURSE_ACHIEVEMENT_TARGET } from '../../data/achievementBadges';
import { formatUnlockNumberDisplay } from '../../utils/badgeUnlockCode';
import { getAutoUpdatedSyllabusMeta } from '../../data/classCurriculum';
import { YouTubeVideoThumbnail } from '../YouTubeVideoThumbnail';

interface CoursesPageProps {
  courses: CourseRecord[];
  allPricedCourses: CourseRecord[];
  activeCourse: CourseRecord;
  activeCourseLessons: CourseLesson[];
  selectedGrade: GradeLevel;
  onChangeGrade: (grade: GradeLevel) => void;
  gradeOptions?: typeof GRADE_LEVEL_OPTIONS;
  showGradeTabs?: boolean;
  getCourseStats: (courseId: string) => { total: number; completed: number };
  isTeacher: boolean;
  activeTeacherName?: string;
  unlockedBadgeCount: number;
  eligibleForFreeCourse: boolean;
  claimedFreeCourse: ClaimedFreeCourseReward | null;
  badgeUnlockNumber: string | null;
  unlockedCourseIds: Set<string>;
  paymentConfig: TeacherPaymentConfig | null;
  onOpenUnlockCourse: (course: CourseRecord) => void;
  onOpenTeacherPayments?: () => void;
  onOpenCompletionBadges: () => void;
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
  studentGoal?: LearningGoal;
  languageMode?: LectureLanguageMode;
  onChangeLanguageMode?: (lang: LectureLanguageMode) => void;
  onSwitchStudentGoal?: (goal: LearningGoal) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({
  courses,
  allPricedCourses,
  activeCourse,
  activeCourseLessons,
  selectedGrade,
  onChangeGrade,
  gradeOptions = GRADE_LEVEL_OPTIONS,
  showGradeTabs = true,
  getCourseStats,
  isTeacher,
  activeTeacherName = SOLE_TEACHER_NAME,
  unlockedBadgeCount,
  eligibleForFreeCourse,
  claimedFreeCourse,
  badgeUnlockNumber,
  unlockedCourseIds,
  paymentConfig,
  onOpenUnlockCourse,
  onOpenTeacherPayments,
  onOpenCompletionBadges,
  onSelectCourseAndOpenClassroom,
  onSelectCourse,
  onOpenLessonInClassroom,
  onOpenCreateCourse,
  onOpenUploadVideo,
  onOpenLiveClasses,
  onUpdateCoursePrice,
  onDeleteCourse,
  onRemoveLesson,
  studentGoal = 'studying_in_class',
  languageMode = 'hi',
  onChangeLanguageMode,
  onSwitchStudentGoal,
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
  const [copiedBadgeCode, setCopiedBadgeCode] = useState(false);

  const filteredCourses = useMemo(() => {
    if (selectedGrade === 'all') return courses;
    return courses.filter((c) => c.gradeLevel === selectedGrade);
  }, [courses, selectedGrade]);

  const autoSyllabusMeta = useMemo(
    () => getAutoUpdatedSyllabusMeta(selectedGrade),
    [selectedGrade]
  );

  const activeCourseInFiltered =
    filteredCourses.some((c) => c.courseId === activeCourse?.courseId) ||
    allPricedCourses.some((c) => c.courseId === activeCourse?.courseId);

  const isActiveCourseLockedForStudent =
    !isTeacher &&
    Boolean(activeCourse) &&
    activeCourse.price > 0 &&
    !unlockedCourseIds.has(activeCourse.courseId);

  const handleCopyUnlockCode = async () => {
    if (!badgeUnlockNumber) return;
    try {
      await navigator.clipboard.writeText(badgeUnlockNumber);
      setCopiedBadgeCode(true);
      setTimeout(() => setCopiedBadgeCode(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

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
            Course Catalog · Active Course Teacher: {activeTeacherName} ·{' '}
            <span className="font-mono text-sky-800">
              {autoSyllabusMeta.revisionLabel}
            </span>
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Courses &amp; Video Curriculum
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {isTeacher
              ? 'Manage Class 1 to Class 10 animated courses, Adult Simple Science (Hindi / Hinglish), & Backup + Backup Science fun videos.'
              : showGradeTabs
              ? 'Explore Fresher, Intermediate & Professional Backup & Backup Science fun animated videos, Quick Quizzes, study notes, and 80%+ assessments.'
              : isAdultScienceGradeLevel(selectedGrade)
              ? 'बड़ों के लिए सरल शब्दों में कार्टून साइंस — हिंदी या Hinglish में देखें, क्विक क्विज़ खेलें और आसान नोट्स डाउनलोड करें।'
              : `Explore ${formatGradeLevelLabel(selectedGrade)} all-subject courses and modules, watch animated lectures, generate AI study notes, and take assessments.`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!isTeacher && onSwitchStudentGoal && (
            <button
              type="button"
              onClick={() =>
                onSwitchStudentGoal(
                  studentGoal === 'adult_science'
                    ? 'studying_in_class'
                    : 'adult_science'
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>
                {studentGoal === 'adult_science'
                  ? 'Back to My Curriculum'
                  : 'Simple Science (सरल विज्ञान · Hindi/Hinglish)'}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenCompletionBadges}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer min-h-[40px]"
          >
            <ClipboardCheck className="w-4 h-4 text-sky-700" aria-hidden="true" />
            <span>Daily &amp; Class Tests</span>
          </button>
          <button
            type="button"
            onClick={onOpenLiveClasses}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer min-h-[40px]"
          >
            <Radio className="w-4 h-4 text-red-600" aria-hidden="true" />
            <span>Live Classes</span>
          </button>

          {isTeacher && (
            <>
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
            </>
          )}
        </div>
      </section>

      {/* Class / Backup Filter Bar */}
      <section aria-label="Course Curriculum Scope" className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-700">
            {showGradeTabs && gradeOptions.length > 0
              ? isTeacher
                ? 'Select Class (Class 1–10, Adult Science & Backup Levels)'
                : 'Select Backup Level (Includes Core + Backup Science Fun Videos)'
              : `Curriculum: ${formatGradeLevelLabel(selectedGrade)}`}
          </span>
          <div className="flex items-center gap-3">
            {(isAdultScienceGradeLevel(selectedGrade) ||
              isAdultScienceGradeLevel(activeCourse?.gradeLevel)) &&
              onChangeLanguageMode && (
                <div
                  role="group"
                  aria-label="Adult Science Language"
                  className="inline-flex items-center rounded-lg border border-slate-300 bg-slate-100 p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onChangeLanguageMode('hi')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                      languageMode === 'hi'
                        ? 'bg-sky-700 text-white'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    हिंदी
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLanguageMode('hinglish')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                      languageMode === 'hinglish'
                        ? 'bg-sky-700 text-white'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    Hinglish
                  </button>
                </div>
              )}
            <span className="font-mono tabular-nums">
              Showing {filteredCourses.length} Course{filteredCourses.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>
        <p className="text-xs text-slate-600 truncate">
          <span className="font-semibold text-slate-800">Today&apos;s Syllabus Focus:</span>{' '}
          {autoSyllabusMeta.dailyFocusTopic}
        </p>
        {showGradeTabs && gradeOptions.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {gradeOptions.map((opt) => {
              const active = selectedGrade === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChangeGrade(opt.value)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-sky-700 text-white border-sky-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {opt.shortLabel}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* 5-Achievement Free Paid Course Banner (Students Only) */}
      {!isTeacher && (
        <section className="bg-white border border-slate-200 rounded-xl px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm">
            <Gift
              className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${
                claimedFreeCourse
                  ? 'text-emerald-700'
                  : eligibleForFreeCourse
                  ? 'text-amber-700'
                  : 'text-sky-700'
              }`}
              aria-hidden="true"
            />
            <div className="space-y-1 text-slate-700">
              {claimedFreeCourse ? (
                <span>
                  <strong className="text-emerald-800">Free Course Unlocked:</strong>{' '}
                  &ldquo;{claimedFreeCourse.courseTitle}&rdquo; unlocked FREE with your 5+ Achievement Badges. Scan QR to unlock other priced courses.
                </span>
              ) : eligibleForFreeCourse && badgeUnlockNumber ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span>
                    <strong className="text-amber-800">
                      {unlockedBadgeCount}/{FREE_COURSE_ACHIEVEMENT_TARGET}+ Badges Earned!
                    </strong>{' '}
                    Your 5-Badge Unlock Number:
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 border border-emerald-200 rounded-md font-mono font-bold text-emerald-900">
                    {formatUnlockNumberDisplay(badgeUnlockNumber)}
                    <button
                      type="button"
                      onClick={handleCopyUnlockCode}
                      className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
                      title="Copy Unlock Number"
                    >
                      {copiedBadgeCode ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </span>
                  <span>
                    Enter this number on any priced course below to unlock 1 course FREE.
                  </span>
                </div>
              ) : (
                <span>
                  <strong className="text-slate-900">
                    {unlockedBadgeCount}/{FREE_COURSE_ACHIEVEMENT_TARGET} Badges:
                  </strong>{' '}
                  Earn 5 Achievement Badges to receive a free Unlock Number, OR scan the Teacher&apos;s UPI QR code on any priced course.
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCompletionBadges}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Earn Badges</span>
          </button>
        </section>
      )}

      {/* All Priced Courses Showcase (Visible to Both Teacher & Students) */}
      {allPricedCourses.length > 0 && (
        <section
          aria-label="All Priced Courses"
          className="bg-white border border-sky-200 rounded-xl p-5 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
                <IndianRupee className="w-4 h-4" aria-hidden="true" />
                <span>
                  All Priced Courses ({allPricedCourses.length})
                </span>
              </div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {isTeacher
                  ? 'Paid Courses — Teacher Free Access'
                  : 'Premium & Priced Courses'}
              </h2>
              <p className="text-xs text-slate-600">
                {isTeacher
                  ? 'Teachers open every priced course completely FREE without any QR scan or badge number gate.'
                  : eligibleForFreeCourse && !claimedFreeCourse
                  ? 'Enter your 5-Badge Unlock Number to open 1 priced course FREE, or scan the Teacher’s UPI QR code.'
                  : 'Students without 5 badges can scan the single UPI QR code to pay directly to the Teacher’s bank account and unlock the course.'}
              </p>
            </div>

            {isTeacher && onOpenTeacherPayments && (
              <button
                type="button"
                onClick={onOpenTeacherPayments}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg cursor-pointer shrink-0 self-start sm:self-auto"
              >
                <Landmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {paymentConfig?.upiId ? 'Bank UPI QR Active' : 'Link Bank UPI QR'}
                </span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allPricedCourses.map((course) => {
              const stats = getCourseStats(course.courseId);
              const isUnlocked = isTeacher || unlockedCourseIds.has(course.courseId);
              const canUseBadgeCode =
                !isTeacher &&
                !isUnlocked &&
                eligibleForFreeCourse &&
                !claimedFreeCourse &&
                Boolean(badgeUnlockNumber);
              const isEditingPricedCard = editingPriceCourseId === `priced:${course.courseId}`;

              return (
                <div
                  key={`priced-${course.courseId}`}
                  className={`border rounded-xl p-4 flex flex-col justify-between gap-3 ${
                    isUnlocked
                      ? 'bg-slate-50/70 border-slate-200'
                      : 'bg-amber-50/30 border-amber-200'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-sky-800 truncate">
                        {formatGradeLevelLabel(course.gradeLevel)} · {course.track}
                      </span>
                      <span className="font-mono font-bold text-slate-900 tabular-nums shrink-0">
                        {formatPriceLabel(course.price, course.currency)}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {course.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-mono text-slate-500 tabular-nums">
                        {stats.total} Module{stats.total === 1 ? '' : 's'}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      {isTeacher ? (
                        <span className="font-semibold text-emerald-700">
                          Teacher Free Access
                        </span>
                      ) : isUnlocked ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                          <span>Unlocked</span>
                        </span>
                      ) : canUseBadgeCode ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-800">
                          <KeyRound className="w-3 h-3" aria-hidden="true" />
                          <span>Locked · Enter 5-Badge Number or Pay QR</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-800">
                          <Lock className="w-3 h-3" aria-hidden="true" />
                          <span>Locked · Scan QR to Pay</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {isTeacher && isEditingPricedCard && (
                    <div className="p-2.5 bg-white border border-slate-200 rounded-lg space-y-2">
                      <p className="text-[11px] font-semibold text-slate-700">
                        Update Price (0 for Free)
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

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/80">
                    {isTeacher ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onSelectCourseAndOpenClassroom(course.courseId)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
                        >
                          <span>Open Free (Teacher)</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingPriceCourseId(`priced:${course.courseId}`);
                            setDraftPrice(String(course.price ?? 0));
                            setDraftCurrency(course.currency || 'INR');
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg cursor-pointer"
                        >
                          <IndianRupee className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Set Price</span>
                        </button>
                      </>
                    ) : isUnlocked ? (
                      <button
                        type="button"
                        onClick={() => onSelectCourseAndOpenClassroom(course.courseId)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer"
                      >
                        <span>Open Classroom</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenUnlockCourse(course)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
                      >
                        {canUseBadgeCode ? (
                          <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {canUseBadgeCode
                            ? 'Enter 5-Badge Number / Pay QR'
                            : `Scan QR & Pay (${formatPriceLabel(
                                course.price,
                                course.currency
                              )})`}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-slate-900">
            No Courses Added for {formatGradeLevelLabel(selectedGrade)} Yet
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {isTeacher
              ? `Click "Upload Course" above to publish a course for ${formatGradeLevelLabel(selectedGrade)}.`
              : `${activeTeacherName} has not added any extra courses for ${formatGradeLevelLabel(selectedGrade)} yet.`}
          </p>
        </section>
      ) : (
        <section
          aria-label="Available Courses"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filteredCourses.map((course) => {
            const isActive = course.courseId === activeCourse.courseId;
          const stats = getCourseStats(course.courseId);
          const pct =
            stats.total > 0
              ? Math.round((stats.completed / stats.total) * 100)
              : 0;
          const isConfirming = confirmDeleteCourseId === course.courseId;
          const isEditingPrice = editingPriceCourseId === course.courseId;
          const isCourseUnlocked = isTeacher || unlockedCourseIds.has(course.courseId);
          const isPricedLocked = !isTeacher && course.price > 0 && !isCourseUnlocked;
          const canUseBadgeForThisCourse =
            isPricedLocked &&
            eligibleForFreeCourse &&
            !claimedFreeCourse &&
            Boolean(badgeUnlockNumber);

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
                    {formatGradeLevelLabel(course.gradeLevel)} · {course.track}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    {!isTeacher &&
                    claimedFreeCourse?.courseId === course.courseId ? (
                      <span className="font-mono font-bold text-emerald-700 tabular-nums">
                        <span className="line-through text-slate-400 mr-1.5">
                          {formatPriceLabel(course.price, course.currency)}
                        </span>
                        Free (Unlocked)
                      </span>
                    ) : !isTeacher && course.price > 0 && isCourseUnlocked ? (
                      <span className="font-mono font-bold text-emerald-700 tabular-nums">
                        Unlocked
                      </span>
                    ) : (
                      <span className="font-mono font-bold text-slate-900 tabular-nums">
                        {formatPriceLabel(course.price, course.currency)}
                        {isTeacher && course.price > 0 ? ' (Teacher Free)' : ''}
                      </span>
                    )}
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
                    {isPricedLocked ? (
                      <button
                        type="button"
                        onClick={() => onOpenUnlockCourse(course)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
                      >
                        {canUseBadgeForThisCourse ? (
                          <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {canUseBadgeForThisCourse
                            ? 'Enter 5-Badge Number / Pay QR'
                            : 'Scan QR & Unlock'}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectCourseAndOpenClassroom(course.courseId)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
                      >
                        <span>
                          {isTeacher && course.price > 0
                            ? 'Open Classroom (Free)'
                            : 'Open Classroom'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}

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
      )}

      {/* Active Course Modules — YouTube Channel Video Gallery */}
      {activeCourse && activeCourseInFiltered && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {(activeTeacherName || 'G').charAt(0).toUpperCase()}
              </span>
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Videos in {activeCourse.title}
                </h2>
                <p className="text-[11px] text-slate-500">
                  {activeTeacherName} · {activeCourseLessons.length} Video Episode
                  {activeCourseLessons.length === 1 ? '' : 's'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {formatPriceLabel(activeCourse.price, activeCourse.currency)}
              </span>
              {activeCourseLessons.length > 0 && !isActiveCourseLockedForStudent && (
                <button
                  type="button"
                  onClick={() => onOpenLessonInClassroom(activeCourseLessons[0].id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-full transition-colors cursor-pointer"
                >
                  <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play All</span>
                </button>
              )}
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
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {activeCourseLessons.map((lesson) => {
                const canDelete = isTeacher;
                const adultMeta = getAdultScienceMetaByLessonId(lesson.id);
                const videoTitle = adultMeta
                  ? adultMeta.title[languageMode]
                  : lesson.title;
                const videoSubtitle = adultMeta
                  ? adultMeta.subtitle[languageMode]
                  : lesson.subtitle;

                return (
                  <article
                    key={lesson.id}
                    className="flex flex-col justify-between gap-2.5 group"
                  >
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          isActiveCourseLockedForStudent
                            ? onOpenUnlockCourse(activeCourse)
                            : onOpenLessonInClassroom(lesson.id)
                        }
                        className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-lg"
                      >
                        <YouTubeVideoThumbnail
                          lesson={lesson}
                          course={activeCourse}
                          languageMode={languageMode}
                          channelName={activeTeacherName}
                          size="md"
                          isLocked={isActiveCourseLockedForStudent}
                        />
                      </button>

                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {(activeTeacherName || 'G').charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <button
                            type="button"
                            onClick={() =>
                              isActiveCourseLockedForStudent
                                ? onOpenUnlockCourse(activeCourse)
                                : onOpenLessonInClassroom(lesson.id)
                            }
                            className="text-left block w-full cursor-pointer"
                          >
                            <h3 className="text-sm font-bold text-slate-900 group-hover:text-red-700 leading-snug line-clamp-2 transition-colors">
                              {videoTitle}
                            </h3>
                          </button>
                          <p className="text-xs text-slate-500 line-clamp-1">
                            {videoSubtitle}
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                            <span className="font-mono tabular-nums">
                              EP {String(lesson.order).padStart(2, '0')}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`inline-flex items-center gap-1 font-medium ${
                                lesson.completed ? 'text-emerald-700' : 'text-slate-600'
                              }`}
                            >
                              {lesson.completed ? (
                                <>
                                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                                  <span>Watched</span>
                                </>
                              ) : (
                                <span>Ready</span>
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {canDelete && (
                      <div className="flex justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => onRemoveLesson(lesson)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-md transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
