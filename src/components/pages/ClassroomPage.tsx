import React from 'react';
import {
  ArrowLeft,
  Award,
  BookPlus,
  KeyRound,
  Lock,
  QrCode,
  Upload,
} from 'lucide-react';
import {
  ClaimedFreeCourseReward,
  ClassAssessmentRecord,
  CourseLesson,
  CourseRecord,
  formatPriceLabel,
  LectureLanguageMode,
  SOLE_TEACHER_NAME,
  TeacherPaymentConfig,
  TestSubmissionRecord,
} from '../../types/course';
import { VideoStage } from '../VideoStage';
import { StudyAndQuizDeck } from '../StudyAndQuizDeck';
import { QuickQuizModal } from '../QuickQuizModal';
import { YouTubeUpNextPlaylist } from '../YouTubeUpNextPlaylist';
import { FREE_COURSE_ACHIEVEMENT_TARGET } from '../../data/achievementBadges';
import { formatUnlockNumberDisplay } from '../../utils/badgeUnlockCode';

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
  teacherAssessments?: ClassAssessmentRecord[];
  studentSubmissions?: TestSubmissionRecord[];
  onSubmitModuleTest?: (
    lesson: CourseLesson,
    result: {
      testId: string;
      testTitle: string;
      score: number;
      total: number;
      scorePct: number;
      passed: boolean;
    }
  ) => Promise<void>;
  isTeacher: boolean;
  activeTeacherName?: string;
  claimedFreeCourse?: ClaimedFreeCourseReward | null;
  isCourseUnlocked: boolean;
  unlockedBadgeCount: number;
  eligibleForFreeCourse: boolean;
  badgeUnlockNumber: string | null;
  paymentConfig: TeacherPaymentConfig | null;
  onOpenUnlockCourse: (course: CourseRecord) => void;
  onRemoveLesson: (lesson: CourseLesson) => Promise<void>;
  onEditLessonTrim?: (lesson: CourseLesson) => void;
  onBackToCourses: () => void;
  onOpenCompletion: () => void;
  onOpenUploadVideo: () => void;
  onOpenCreateCourse: () => void;
  languageMode?: LectureLanguageMode;
  onChangeLanguageMode?: (lang: LectureLanguageMode) => void;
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
  teacherAssessments = [],
  studentSubmissions = [],
  onSubmitModuleTest,
  isTeacher,
  activeTeacherName = SOLE_TEACHER_NAME,
  claimedFreeCourse = null,
  isCourseUnlocked,
  unlockedBadgeCount,
  eligibleForFreeCourse,
  badgeUnlockNumber,
  paymentConfig,
  onOpenUnlockCourse,
  onRemoveLesson,
  onEditLessonTrim,
  onBackToCourses,
  onOpenCompletion,
  onOpenUploadVideo,
  onOpenCreateCourse,
  languageMode = 'hi',
  onChangeLanguageMode,
}) => {
  const [isQuickQuizOpen, setIsQuickQuizOpen] = React.useState(false);
  const [isTheaterMode, setIsTheaterMode] = React.useState(false);
  const [autoplayNext, setAutoplayNext] = React.useState(true);
  const [seekRequest, setSeekRequest] = React.useState<{
    seq: number;
    sec: number;
  } | null>(null);
  const completedCount = lessons.filter((l) => l.completed).length;
  const overallProgressPercent =
    lessons.length > 0
      ? Math.round((completedCount / lessons.length) * 100)
      : 0;
  const isClaimedFree =
    !isTeacher && claimedFreeCourse?.courseId === activeCourse.courseId;
  const isLockedForStudent =
    !isTeacher && activeCourse.price > 0 && !isCourseUnlocked;
  const canUseBadgeUnlock =
    isLockedForStudent &&
    eligibleForFreeCourse &&
    !claimedFreeCourse &&
    Boolean(badgeUnlockNumber);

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
              {isTeacher && activeCourse.price > 0
                ? `${formatPriceLabel(activeCourse.price, activeCourse.currency)} (Free for Teacher)`
                : isClaimedFree
                ? 'Free (5+ Achievement Reward)'
                : isCourseUnlocked && activeCourse.price > 0
                ? `${formatPriceLabel(activeCourse.price, activeCourse.currency)} (Unlocked)`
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

      {isLockedForStudent ? (
        <section className="bg-white border border-amber-200 rounded-xl p-6 sm:p-10 max-w-2xl mx-auto text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
            <Lock className="w-7 h-7" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Priced Course Locked —{' '}
              {formatPriceLabel(activeCourse.price, activeCourse.currency)}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {canUseBadgeUnlock && badgeUnlockNumber ? (
                <>
                  You earned{' '}
                  <strong>
                    {unlockedBadgeCount}/{FREE_COURSE_ACHIEVEMENT_TARGET}+ Achievement Badges
                  </strong>
                  ! Enter your personal 8-digit Unlock Number (
                  <span className="font-mono font-bold text-emerald-800">
                    {formatUnlockNumberDisplay(badgeUnlockNumber)}
                  </span>
                  ) to unlock this course completely FREE, or scan the Teacher&apos;s UPI QR code.
                </>
              ) : (
                <>
                  You currently have{' '}
                  <strong>
                    {unlockedBadgeCount}/{FREE_COURSE_ACHIEVEMENT_TARGET} Achievement Badges
                  </strong>
                  .{' '}
                  {claimedFreeCourse
                    ? 'Scan the Teacher’s UPI QR code below to pay directly to their bank account and unlock this course.'
                    : 'Earn 5 Achievement Badges for a free Unlock Number, OR scan the single UPI QR code to pay directly to the Teacher’s bank account.'}
                </>
              )}
            </p>
            {paymentConfig?.payeeName && (
              <p className="text-xs text-slate-500">
                Bank Payee: <strong className="text-slate-700">{paymentConfig.payeeName}</strong>
                {paymentConfig.bankName ? ` (${paymentConfig.bankName})` : ''}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenUnlockCourse(activeCourse)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer min-h-[42px]"
            >
              {canUseBadgeUnlock ? (
                <KeyRound className="w-4 h-4" aria-hidden="true" />
              ) : (
                <QrCode className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {canUseBadgeUnlock
                  ? 'Enter 5-Badge Unlock Number / Pay QR'
                  : `Scan QR & Pay ${formatPriceLabel(
                      activeCourse.price,
                      activeCourse.currency
                    )}`}
              </span>
            </button>

            <button
              type="button"
              onClick={onBackToCourses}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg cursor-pointer min-h-[42px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Courses</span>
            </button>
          </div>
        </section>
      ) : (
        /* YouTube-Style Watch Layout (Primary 16:9 Stage + Description + Notes/Test + Right Up Next Playlist) */
        <div className="space-y-6">
          {isTheaterMode && (
            <div className="bg-slate-950 p-2 sm:p-4 rounded-2xl border border-slate-800 shadow-lg">
              <div className="max-w-5xl mx-auto">
                <VideoStage
                  activeCourse={activeCourse}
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
                  onEditLessonTrim={onEditLessonTrim}
                  languageMode={languageMode}
                  onChangeLanguageMode={onChangeLanguageMode}
                  onOpenQuickQuiz={() => setIsQuickQuizOpen(true)}
                  channelName={activeTeacherName}
                  autoplayNext={autoplayNext}
                  isTheaterMode={isTheaterMode}
                  onToggleTheaterMode={() => setIsTheaterMode((v) => !v)}
                  renderMode="playerOnly"
                  seekRequest={seekRequest}
                  onRequestSeek={(sec) =>
                    setSeekRequest({ seq: Date.now(), sec })
                  }
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-6">
              <VideoStage
                activeCourse={activeCourse}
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
                onEditLessonTrim={onEditLessonTrim}
                languageMode={languageMode}
                onChangeLanguageMode={onChangeLanguageMode}
                onOpenQuickQuiz={() => setIsQuickQuizOpen(true)}
                channelName={activeTeacherName}
                autoplayNext={autoplayNext}
                isTheaterMode={isTheaterMode}
                onToggleTheaterMode={() => setIsTheaterMode((v) => !v)}
                renderMode={isTheaterMode ? 'metaOnly' : 'full'}
                seekRequest={seekRequest}
                onRequestSeek={(sec) =>
                  setSeekRequest({ seq: Date.now(), sec })
                }
              />

              {activeLesson && (
                <StudyAndQuizDeck
                  lesson={activeLesson}
                  course={activeCourse}
                  isTeacher={isTeacher}
                  languageMode={languageMode}
                  onChangeLanguageMode={onChangeLanguageMode}
                  onOpenQuickQuiz={() => setIsQuickQuizOpen(true)}
                  teacherAssessments={teacherAssessments}
                  studentSubmissions={studentSubmissions}
                  onSavePersonalNotes={onSavePersonalNotes}
                  onToggleComplete={onToggleComplete}
                  onSubmitModuleTest={onSubmitModuleTest}
                />
              )}
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-5">
              <YouTubeUpNextPlaylist
                activeCourse={activeCourse}
                lessons={lessons}
                activeLessonId={activeLessonId}
                watchedPercent={watchedPercent}
                onSelectLesson={onSelectLesson}
                languageMode={languageMode}
                channelName={activeTeacherName}
                autoplayNext={autoplayNext}
                onToggleAutoplay={() => setAutoplayNext((v) => !v)}
                isTeacher={isTeacher}
                onRemoveLesson={onRemoveLesson}
              />
            </div>
          </div>
        </div>
      )}

      {activeLesson && (
        <QuickQuizModal
          isOpen={isQuickQuizOpen}
          onClose={() => setIsQuickQuizOpen(false)}
          lesson={activeLesson}
          course={activeCourse}
          languageMode={languageMode}
          onChangeLanguageMode={onChangeLanguageMode}
          onProceedToModuleTest={() => {
            const el = document.getElementById('module-test-panel');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }}
        />
      )}
    </div>
  );
};
