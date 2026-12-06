import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Gift,
  KeyRound,
  LogIn,
  Radio,
  RotateCcw,
  Share2,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import {
  BACKUP_LEVEL_OPTIONS,
  CLASS_ONLY_OPTIONS,
  CourseRecord,
  formatGradeLevelLabel,
  formatPriceLabel,
  GradeLevel,
  isSchoolClassGradeLevel,
  LearningGoal,
  LiveClassRecord,
  SOLE_TEACHER_NAME,
} from '../types/course';
import {
  ACHIEVEMENT_BADGES,
  FREE_COURSE_ACHIEVEMENT_TARGET,
} from '../data/achievementBadges';
import { getBrandedHomeUrl } from '../utils/urlRouting';
import { AuthModal, AuthModalTab } from './AuthModal';

const HERO_STUDIO_IMAGE =
  '/src/assets/images/hero_luminacourse_studio_1795769088512.jpg';

interface GuestLandingPageProps {
  courses: CourseRecord[];
  liveClasses: LiveClassRecord[];
  activeTeacherName?: string;
  authReady: boolean;
  authBusy: boolean;
  authError: string | null;
  loggedOutNotice?: string | null;
  onSignIn: (
    preferredGradeLevel?: GradeLevel,
    preferredLearningGoal?: LearningGoal
  ) => void;
  onEmailSignUp: (payload: {
    displayName: string;
    email: string;
    password: string;
    gradeLevel: GradeLevel;
    learningGoal: LearningGoal;
  }) => Promise<void>;
  onEmailSignIn: (payload: {
    email: string;
    password: string;
  }) => Promise<void>;
  onSendPasswordReset: (email: string) => Promise<void>;
}

function formatScheduleLabel(raw: string): string {
  if (!raw) return 'Upcoming Live Cohort';
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export const GuestLandingPage: React.FC<GuestLandingPageProps> = ({
  courses,
  liveClasses,
  activeTeacherName = SOLE_TEACHER_NAME,
  authReady,
  authBusy,
  authError,
  loggedOutNotice,
  onSignIn,
  onEmailSignUp,
  onEmailSignIn,
  onSendPasswordReset,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedBadges, setFailedBadges] = useState<Record<string, boolean>>({});
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<AuthModalTab>('login');
  const [guestGoal, setGuestGoal] =
    useState<LearningGoal>('studying_in_class');
  const [guestGrade, setGuestGrade] = useState<GradeLevel>('all');

  const openAuthModal = (tab: AuthModalTab) => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  const filteredCourses =
    guestGoal === 'adult_science'
      ? courses.filter((c) => c.gradeLevel === 'adult-science')
      : guestGoal === 'backup'
      ? courses.filter((c) => c.gradeLevel === guestGrade)
      : guestGrade === 'all'
      ? courses.filter((c) => isSchoolClassGradeLevel(c.gradeLevel))
      : courses.filter((c) => c.gradeLevel === guestGrade);
  const featuredCourses = filteredCourses.slice(0, 6);

  const filteredLiveClasses =
    guestGoal === 'adult_science'
      ? liveClasses.filter((c) => c.gradeLevel === 'adult-science')
      : guestGoal === 'backup'
      ? liveClasses.filter((c) => c.gradeLevel === guestGrade)
      : guestGrade === 'all'
      ? liveClasses.filter((c) => isSchoolClassGradeLevel(c.gradeLevel))
      : liveClasses.filter((c) => c.gradeLevel === guestGrade);
  const featuredLiveClasses = filteredLiveClasses.slice(0, 4);

  const handleCopyShareUrl = async () => {
    const shareUrl = getBrandedHomeUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2500);
    } catch {
      // Ignore clipboard permission failures
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden flex flex-col">
      {/* Three-Zone Top Navigation Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#ad-top"
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
          >
            Gyana Pulse
          </a>

          <nav
            aria-label="Academy Overview"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#ad-capabilities"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              Features
            </a>
            <a
              href="#ad-courses"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              Courses
            </a>
            <a
              href="#ad-live"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              Live Classes
            </a>
            <a
              href="#ad-rewards"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              Rewards
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={!authReady || authBusy}
              onClick={() => openAuthModal('login')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 disabled:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <KeyRound className="w-4 h-4 text-sky-700" aria-hidden="true" />
              <span>Login</span>
            </button>
            <button
              type="button"
              disabled={!authReady || authBusy}
              onClick={() => openAuthModal('signup')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 min-h-[40px]"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              <span>Create Password</span>
            </button>
          </div>
        </div>
      </header>

      <main id="ad-top" className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-16">
        {loggedOutNotice && (
          <div
            role="status"
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-sky-50 border border-sky-200 rounded-xl text-xs sm:text-sm text-sky-950"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="w-4 h-4 shrink-0 mt-0.5 text-sky-700"
                aria-hidden="true"
              />
              <span>{loggedOutNotice}</span>
            </div>
            <button
              type="button"
              disabled={!authReady || authBusy}
              onClick={() => openAuthModal('login')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer self-start sm:self-auto whitespace-nowrap"
            >
              <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Enter Password to Log In</span>
            </button>
          </div>
        )}

        {authError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs sm:text-sm text-red-900"
          >
            <AlertCircle
              className="w-4 h-4 shrink-0 mt-0.5 text-red-700"
              aria-hidden="true"
            />
            <span>{authError}</span>
          </div>
        )}

        {/* Hero Proposition + Dominant 16:9 Showcase */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-2">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                <span>Gyana Pulse Academy</span>
                <span aria-hidden="true">·</span>
                <span>Class 1 to Class 10, Adult Science &amp; Backup</span>
                <span aria-hidden="true">·</span>
                <span>Teacher: {activeTeacherName}</span>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Class 1–10 &amp; Fresher Video Courses, Daily Assessments &amp; Live Classes
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Create your own account &amp; password (or use Google) to access structured Class 1–10 courses, Adult Simple Science, Backup fun videos, live classes, AI study notes, and Achievement Badges.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={!authReady || authBusy}
                  onClick={() => openAuthModal('signup')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  <UserPlus className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {authBusy
                      ? 'Connecting Account...'
                      : 'Create Password & Sign Up'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={!authReady || authBusy}
                  onClick={() => openAuthModal('login')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 disabled:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  <KeyRound className="w-4 h-4 text-sky-700" aria-hidden="true" />
                  <span>Login with Password</span>
                </button>
              </div>
              <p className="text-xs text-slate-500">
                खुद का पासवर्ड बनाएं। लॉग आउट करने के बाद जब आप वापस आएं, तो अपना ईमेल और पासवर्ड डालकर फिर से लॉगिन कर सकते हैं।
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-full min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!heroImgFailed ? (
                <img
                  src={HERO_STUDIO_IMAGE}
                  alt="Students studying technical lectures and diagrams inside the Gyana Pulse learning studio"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200 flex flex-col items-center justify-center p-8 text-center gap-3">
                  <BookOpen className="w-10 h-10 text-sky-700" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-slate-900">
                    Gyana Pulse Learning Workspace
                  </p>
                  <p className="text-xs text-slate-600 max-w-sm">
                    Structured video lectures, live classes, and automatic study notes.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Interactive Guest Student Path & Class Selector */}
        <section
          id="ad-path"
          aria-label="Guest Learning Path and Class Selection"
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-slate-200">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-sky-800">
                Quick Setup for Guest Students
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Are You Studying in Class or Looking to Learn Backup?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Choose your learning goal and select your class (Class 1–10 or
                Fresher) to preview matching courses and sign up.
              </p>
            </div>

            <button
              type="button"
              disabled={!authReady || authBusy}
              onClick={() => openAuthModal('signup')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>
                Continue as{' '}
                {guestGoal === 'adult_science'
                  ? 'Adult Science Learner'
                  : guestGoal === 'backup'
                  ? 'Backup Learner'
                  : 'Class Student'}{' '}
                (
                {formatGradeLevelLabel(
                  guestGoal === 'adult_science'
                    ? 'adult-science'
                    : guestGrade === 'all'
                    ? 'class-10'
                    : guestGrade
                )}
                )
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-6 space-y-2">
              <p className="text-xs font-semibold text-slate-700">
                1. Choose Your Learning Path
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  aria-pressed={guestGoal === 'studying_in_class'}
                  onClick={() => {
                    setGuestGoal('studying_in_class');
                    if (
                      guestGrade !== 'all' &&
                      !guestGrade.startsWith('class-')
                    ) {
                      setGuestGrade('all');
                    }
                  }}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer space-y-1 ${
                    guestGoal === 'studying_in_class'
                      ? 'bg-sky-50 border-sky-700 text-slate-900'
                      : 'bg-white border-slate-300 hover:border-sky-600 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-900">
                    <BookOpen
                      className={`w-4 h-4 shrink-0 ${
                        guestGoal === 'studying_in_class'
                          ? 'text-sky-700'
                          : 'text-slate-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span>Class 1–10</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Full school syllabus &amp; daily tests.
                  </p>
                </button>

                <button
                  type="button"
                  aria-pressed={guestGoal === 'adult_science'}
                  onClick={() => {
                    setGuestGoal('adult_science');
                    setGuestGrade('adult-science');
                  }}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer space-y-1 ${
                    guestGoal === 'adult_science'
                      ? 'bg-sky-50 border-sky-700 text-slate-900'
                      : 'bg-white border-slate-300 hover:border-sky-600 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-900">
                    <Sparkles
                      className={`w-4 h-4 shrink-0 ${
                        guestGoal === 'adult_science'
                          ? 'text-sky-700'
                          : 'text-slate-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span>Adult Science</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    सरल हिंदी / Hinglish कार्टून विज्ञान।
                  </p>
                </button>

                <button
                  type="button"
                  aria-pressed={guestGoal === 'backup'}
                  onClick={() => {
                    setGuestGoal('backup');
                    if (
                      guestGrade !== 'fresher' &&
                      guestGrade !== 'intermediate' &&
                      guestGrade !== 'professional'
                    ) {
                      setGuestGrade('fresher');
                    }
                  }}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer space-y-1 ${
                    guestGoal === 'backup'
                      ? 'bg-sky-50 border-sky-700 text-slate-900'
                      : 'bg-white border-slate-300 hover:border-sky-600 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-900">
                    <RotateCcw
                      className={`w-4 h-4 shrink-0 ${
                        guestGoal === 'backup'
                          ? 'text-sky-700'
                          : 'text-slate-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span>Learn Backup</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Fun videos, Backup Science &amp; quizzes.
                  </p>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2">
              <p className="text-xs font-semibold text-slate-700">
                {guestGoal === 'adult_science'
                  ? '2. Adult Simple Science (Hindi & Hinglish Cartoon Stories)'
                  : guestGoal === 'backup'
                  ? '2. Select Your Backup Level'
                  : '2. Select Which Class You Are Studying In'}
              </p>
              {guestGoal === 'adult_science' ? (
                <div className="p-3.5 rounded-xl border border-sky-200 bg-sky-50/70 text-xs text-slate-700 leading-relaxed space-y-1">
                  <p className="font-semibold text-sky-900">
                    बड़ों के लिए 4 सरल विज्ञान कोर्स · 20 कार्टून कहानियाँ
                  </p>
                  <p>
                    हमारा शरीर · रसोई का विज्ञान · बिजली व गैजेट्स · प्रकृति व अंतरिक्ष — हिंदी या Hinglish भाषा चुनें।
                  </p>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {guestGoal === 'backup' ? (
                    BACKUP_LEVEL_OPTIONS.map((opt) => {
                      const active = guestGrade === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setGuestGrade(opt.value)}
                          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-sky-700 text-white border-sky-700'
                              : 'bg-white text-slate-700 border-slate-300 hover:border-sky-600 hover:bg-sky-50/50'
                          }`}
                        >
                          {opt.shortLabel}
                        </button>
                      );
                    })
                  ) : (
                    <>
                      <button
                        type="button"
                        aria-pressed={guestGrade === 'all'}
                        onClick={() => setGuestGrade('all')}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                          guestGrade === 'all'
                            ? 'bg-sky-700 text-white border-sky-700'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-sky-600 hover:bg-sky-50/50'
                        }`}
                      >
                        All Classes
                      </button>
                      {CLASS_ONLY_OPTIONS.map((opt) => {
                        const active = guestGrade === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setGuestGrade(opt.value)}
                            className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-sky-700 text-white border-sky-700'
                                : 'bg-white text-slate-700 border-slate-300 hover:border-sky-600 hover:bg-sky-50/50'
                            }`}
                          >
                            {opt.shortLabel}
                          </button>
                        );
                      })}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Full-Width Key Highlights Strip */}
        <section
          aria-label="Platform Highlights"
          className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200"
        >
          <div className="p-5 space-y-1">
            <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
              Class 1–10 + Fresher
            </p>
            <p className="text-xs sm:text-sm text-slate-600">
              Dedicated Grade &amp; Foundation Tracks
            </p>
          </div>
          <div className="p-5 space-y-1">
            <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {courses.length} Courses · Daily Tests
            </p>
            <p className="text-xs sm:text-sm text-slate-600">
              Daily Practice &amp; Class Assessments
            </p>
          </div>
          <div className="p-5 space-y-1">
            <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {liveClasses.length} Live Rooms
            </p>
            <p className="text-xs sm:text-sm text-slate-600">
              Interactive Class 1–10 Live Sessions
            </p>
          </div>
          <div className="p-5 space-y-1">
            <p className="font-mono text-2xl font-bold text-sky-800 tabular-nums">
              {FREE_COURSE_ACHIEVEMENT_TARGET}+ = 1 Free
            </p>
            <p className="text-xs sm:text-sm text-slate-600">
              Student Achievement Badge Reward
            </p>
          </div>
        </section>

        {/* Capabilities Asymmetric Bento Grid */}
        <section id="ad-capabilities" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500">
                Inside the Student Workspace
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
                Everything Included Once You Sign In
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Works on mobile phones, tablets, and desktop browsers
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
              <p className="text-xs font-mono font-medium text-sky-800 tabular-nums">
                01. Class 1–10 &amp; Fresher Curriculum
              </p>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                Grade-Wise Courses, Daily Basis Assessments &amp; Certificates
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dedicated courses and daily practice assessments for Class 1 through Class 10 students as well as Freshers — alongside video lectures, study guides, progress tracking, and printable completion transcripts.
              </p>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
              <p className="text-xs font-mono font-medium text-sky-800 tabular-nums">
                02. Class 1–10 Live Teacher Classroom
              </p>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                Real-Time Screen Share &amp; Live Chat
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Join live classes hosted by {activeTeacherName} for Class 1–10 and Freshers with direct teacher video/screen sharing and moderated classroom chat to ask questions live.
              </p>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
              <p className="text-xs font-mono font-medium text-sky-800 tabular-nums">
                03. Automatic AI Study Notes
              </p>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                AI Watches Course Videos &amp; Writes Notes
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Whenever the teacher publishes a course video, AI analyzes the lecture automatically and generates structured summaries, key concepts, and formulas right inside your notes panel.
              </p>
            </div>

            <div
              id="ad-rewards"
              className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-mono font-medium text-sky-800 tabular-nums">
                    04. Achievement Rewards
                  </p>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    Score 5 Achievement Badges &amp; Claim Any 1 Paid Course Free
                  </h3>
                </div>
                <Gift className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {ACHIEVEMENT_BADGES.map((badge) => (
                  <div
                    key={badge.id}
                    className="border border-slate-200 rounded-lg p-2 text-center space-y-1.5 bg-slate-50/70"
                  >
                    {!failedBadges[badge.id] ? (
                      <img
                        src={badge.imageUrl}
                        alt={badge.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedBadges((prev) => ({
                            ...prev,
                            [badge.id]: true,
                          }))
                        }
                        className="w-11 h-11 mx-auto rounded-md object-contain bg-white"
                      />
                    ) : (
                      <div className="w-11 h-11 mx-auto rounded-md bg-sky-50 flex items-center justify-center">
                        <Award className="w-5 h-5 text-sky-700" aria-hidden="true" />
                      </div>
                    )}
                    <p className="text-[11px] font-semibold text-slate-800 leading-tight line-clamp-2">
                      {badge.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Course Catalog Preview (Read-Only Ad Cards) */}
        <section id="ad-courses" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500">
                Available Catalog · Teacher: {activeTeacherName}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Featured Courses
              </h2>
            </div>
            <button
              type="button"
              disabled={!authReady || authBusy}
              onClick={() => openAuthModal('signup')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 hover:underline cursor-pointer self-start sm:self-auto"
            >
              <span>Create Account to Open Classroom</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {featuredCourses.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
              No featured courses for {formatGradeLevelLabel(guestGrade)} yet. Create a password account or log in to view your classroom workspace.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredCourses.map((course) => (
                <div
                  key={course.courseId}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-medium text-sky-800 truncate">
                        {formatGradeLevelLabel(course.gradeLevel)} · {course.track}
                      </span>
                      <span className="font-mono font-bold text-slate-900 tabular-nums shrink-0">
                        {formatPriceLabel(course.price, course.currency)}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {course.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {course.description ||
                        'Structured lecture videos, AI study notes, and high-score mastery assessment.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={!authReady || authBusy}
                    onClick={() => openAuthModal('login')}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors cursor-pointer min-h-[38px]"
                  >
                    <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Login / Sign Up to Access</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Live Classes Schedule Preview (Only if sessions exist) */}
        {featuredLiveClasses.length > 0 && (
          <section id="ad-live" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200">
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-500">
                  Interactive Live Sessions
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Upcoming &amp; Live Online Classes
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {featuredLiveClasses.map((item) => (
                <div
                  key={item.classId}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span
                        className={`font-semibold ${
                          item.status === 'live'
                            ? 'text-red-700'
                            : 'text-sky-800'
                        }`}
                      >
                        {item.status === 'live'
                          ? 'Live Now'
                          : item.status === 'scheduled'
                          ? 'Scheduled'
                          : 'Replay Available'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{formatScheduleLabel(item.scheduledAt)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {item.durationMinutes} min
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        {formatPriceLabel(item.price, item.currency)}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-slate-900 truncate">
                      {item.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    disabled={!authReady || authBusy}
                    onClick={() => openAuthModal('signup')}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
                  >
                    <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign Up to Join</span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Final Sign-In Conversion Section */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Student &amp; Teacher Portal</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              Ready to Start Learning on Gyana Pulse?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Create your own password (or sign in with Google) and select your studying path (Class 1–10, Adult Simple Science, or Backup) to unlock video lectures, quizzes, AI study notes, live classroom chat, and completion certificates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              disabled={!authReady || authBusy}
              onClick={() => openAuthModal('signup')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              <span>Create Password Account</span>
            </button>
            <button
              type="button"
              disabled={!authReady || authBusy}
              onClick={() => openAuthModal('login')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 disabled:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              <KeyRound className="w-4 h-4 text-sky-700" aria-hidden="true" />
              <span>Login with Password</span>
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-sm font-bold text-slate-900">
              Gyana Pulse
            </span>
            <span aria-hidden="true">·</span>
            <span>Course Teacher: {activeTeacherName}</span>
            <span aria-hidden="true">·</span>
            <span>Sign in required for full classroom access</span>
          </div>

          <button
            type="button"
            onClick={handleCopyShareUrl}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            {copiedUrl ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                <span className="text-emerald-700">Share Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Website Link</span>
              </>
            )}
          </button>
        </div>
      </footer>

      <AuthModal
        isOpen={isAuthModalOpen}
        initialTab={authModalTab}
        initialGrade={
          guestGoal === 'adult_science'
            ? 'adult-science'
            : guestGrade === 'all'
            ? 'class-10'
            : guestGrade
        }
        initialGoal={guestGoal}
        busy={authBusy}
        externalError={authError}
        onClose={() => setIsAuthModalOpen(false)}
        onEmailSignUp={onEmailSignUp}
        onEmailSignIn={onEmailSignIn}
        onSendPasswordReset={onSendPasswordReset}
        onGoogleSignIn={(grade, goal) => {
          if (grade) setGuestGrade(grade);
          if (goal) setGuestGoal(goal);
          onSignIn(grade, goal);
        }}
      />
    </div>
  );
};
