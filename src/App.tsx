import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  User,
} from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  LogIn,
  LogOut,
  UserCog,
} from 'lucide-react';
import { auth, authPersistenceReady, googleProvider } from './firebase';
import {
  addCoTeacher,
  addEmailAccount,
  clearUserLessonProgress,
  createClassAssessment,
  createLiveClass,
  createPublishedCourse,
  deleteClassAssessment,
  deleteEmailAccount,
  deleteLiveClass,
  deletePublishedCourse,
  deletePublishedCourseModule,
  hasPendingLessonWrite,
  publishCourseModule,
  removeCoTeacher,
  resetSyncSessionState,
  resolveUserRole,
  saveAssessmentResult,
  saveFreeCourseRewardClaim,
  saveLessonProgress,
  setActiveEmailAccount,
  setBuiltInModuleHidden,
  StoredLessonRecord,
  subscribeToAssessmentResults,
  subscribeToEmailAccounts,
  subscribeToFreeCourseReward,
  subscribeToHiddenBuiltIns,
  subscribeToLessonProgress,
  subscribeToLiveClasses,
  subscribeToPublishedAssessments,
  subscribeToPublishedCourseModules,
  subscribeToPublishedCourses,
  subscribeToStudentDirectory,
  subscribeToTeacherRoleConfig,
  subscribeToUserProfile,
  syncDirectoryCompletionCounts,
  syncUserProfile,
  updateCoursePricing,
  updateLiveClassDetails,
  updateUserGradeLevel,
  updateUserProfileDetails,
  uploadTeacherVideoFile,
} from './services/courseSync';
import {
  AppPage,
  AssessmentFrequency,
  AssessmentQuestionItem,
  BACKUP_LEVEL_OPTIONS,
  ClaimedFreeCourseReward,
  ClassAssessmentRecord,
  CourseLesson,
  CourseRecord,
  CurrencyCode,
  DEFAULT_COURSE_ID,
  EmailAccountRecord,
  formatGradeLevelLabel,
  formatLearningGoalLabel,
  formatPriceLabel,
  GRADE_LEVEL_OPTIONS,
  GradeLevel,
  isBackupGradeLevel,
  isSchoolClassGradeLevel,
  LearningGoal,
  LiveClassRecord,
  LiveClassStatus,
  LiveClassStreamType,
  PublishedCourseModuleRecord,
  sanitizeGradeLevel,
  sanitizeLearningGoal,
  SOLE_TEACHER_EMAIL,
  SOLE_TEACHER_NAME,
  STUDENT_CLASS_OPTIONS,
  StudentDirectoryRecord,
  TeacherRoleConfig,
  UserProfileData,
} from './types/course';
import { INITIAL_LESSONS } from './data/initialCourse';
import {
  CLASS_STARTER_COURSES,
  CLASS_STARTER_LESSONS,
} from './data/classCurriculum';
import {
  AssessmentResultRecord,
  evaluateUserBadges,
} from './data/achievementBadges';
import { TopBar } from './components/TopBar';
import { CompletionGateSection } from './components/CompletionGateSection';
import { UploadVideoModal } from './components/UploadVideoModal';
import {
  CreateCourseModal,
  QueuedCourseModuleDraft,
} from './components/CreateCourseModal';
import { CreateLiveClassModal } from './components/CreateLiveClassModal';
import { CreateAssessmentModal } from './components/CreateAssessmentModal';
import { StudentClassPickerModal } from './components/StudentClassPickerModal';
import { CoursesPage } from './components/pages/CoursesPage';
import { LiveClassesPage } from './components/pages/LiveClassesPage';
import { ClassroomPage } from './components/pages/ClassroomPage';
import { ProfilePage } from './components/pages/ProfilePage';
import { TeacherPage } from './components/pages/TeacherPage';
import { GuestLandingPage } from './components/GuestLandingPage';
import { buildAppPath, parseAppLocation } from './utils/urlRouting';

const STORAGE_KEY = 'luminacourse_progress_v2';
const GUEST_PROFILE_KEY = 'luminacourse_guest_profile_v1';
const GUEST_EMAILS_KEY = 'luminacourse_guest_emails_v1';
const GUEST_ASSESSMENTS_KEY = 'luminacourse_assessments_v1';
const GUEST_FREE_COURSE_KEY = 'luminacourse_free_course_reward_v1';
const SIGNUP_GRADE_SESSION_KEY = 'gyanapulse_signup_grade_v1';
const SIGNUP_GOAL_SESSION_KEY = 'gyanapulse_signup_goal_v1';

const DEFAULT_COURSE: CourseRecord = {
  courseId: DEFAULT_COURSE_ID,
  title: 'Systems & Science Video Lecture Course',
  track: 'Systems & Science Track',
  gradeLevel: 'all',
  description:
    'Watch each video lecture, write your personal study notes, and mark modules complete to track your course progress.',
  price: 0,
  currency: 'INR',
  isPublished: true,
  isDefault: true,
};

interface SavedLessonProgress {
  personalNotes: string;
  completed: boolean;
}

function createDefaultGuestProfile(): UserProfileData {
  return {
    uid: 'guest',
    displayName: 'Guest Student',
    email: 'guest@local.session',
    role: 'student',
    currentProfession: 'Student',
    previousProfession: 'Fresher / None',
    gradeLevel: 'class-10',
    learningGoal: 'studying_in_class',
  };
}

function loadGuestProfile(): UserProfileData {
  const fallback = createDefaultGuestProfile();
  try {
    const raw = localStorage.getItem(GUEST_PROFILE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<UserProfileData>;
    return {
      ...fallback,
      displayName:
        typeof parsed.displayName === 'string' && parsed.displayName.trim()
          ? parsed.displayName.slice(0, 120)
          : fallback.displayName,
      currentProfession:
        typeof parsed.currentProfession === 'string' &&
        parsed.currentProfession.trim()
          ? parsed.currentProfession.slice(0, 100)
          : fallback.currentProfession,
      previousProfession:
        typeof parsed.previousProfession === 'string' &&
        parsed.previousProfession.trim()
          ? parsed.previousProfession.slice(0, 100)
          : fallback.previousProfession,
      role: 'student',
    };
  } catch {
    return fallback;
  }
}

function loadGuestEmails(): EmailAccountRecord[] {
  try {
    const raw = localStorage.getItem(GUEST_EMAILS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is EmailAccountRecord =>
        Boolean(item) &&
        typeof item.emailId === 'string' &&
        typeof item.email === 'string' &&
        typeof item.label === 'string'
    );
  } catch {
    return [];
  }
}

function loadLocalLessons(): CourseLesson[] {
  try {
    const savedRaw = localStorage.getItem(STORAGE_KEY);
    if (!savedRaw) return INITIAL_LESSONS;
    const savedMap = JSON.parse(savedRaw) as Record<
      string,
      SavedLessonProgress
    >;
    return INITIAL_LESSONS.map((lesson) => {
      const saved = savedMap[lesson.id];
      if (!saved) return lesson;
      return {
        ...lesson,
        personalNotes:
          typeof saved.personalNotes === 'string'
            ? saved.personalNotes
            : lesson.personalNotes,
        completed: Boolean(saved.completed),
      };
    });
  } catch {
    return INITIAL_LESSONS;
  }
}

function loadLocalAssessments(): Record<string, AssessmentResultRecord> {
  try {
    const raw = localStorage.getItem(GUEST_ASSESSMENTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as Record<string, AssessmentResultRecord>;
  } catch {
    return {};
  }
}

function loadLocalFreeCourseReward(): ClaimedFreeCourseReward | null {
  try {
    const raw = localStorage.getItem(GUEST_FREE_COURSE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ClaimedFreeCourseReward>;
    if (!parsed || typeof parsed.courseId !== 'string') return null;
    return {
      courseId: parsed.courseId,
      courseTitle: String(parsed.courseTitle || 'Free Course'),
      originalPrice: Number(parsed.originalPrice || 0),
      currency:
        parsed.currency === 'USD' || parsed.currency === 'EUR'
          ? parsed.currency
          : 'INR',
      unlockedCount: Number(parsed.unlockedCount || 5),
      claimedAt: String(parsed.claimedAt || new Date().toISOString()),
    };
  } catch {
    return null;
  }
}

export default function App() {
  const initialRoute = useMemo(() => parseAppLocation(), []);
  const [activePage, setActivePage] = useState<AppPage>(initialRoute.page);
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const [teacherRoleConfig, setTeacherRoleConfig] = useState<TeacherRoleConfig>({
    teacherEmail: SOLE_TEACHER_EMAIL,
    teacherName: SOLE_TEACHER_NAME,
    teacherEmails: [SOLE_TEACHER_EMAIL],
  });
  const teacherEmailsRef = useRef<string[]>([SOLE_TEACHER_EMAIL]);
  teacherEmailsRef.current = teacherRoleConfig.teacherEmails;

  const [userProfile, setUserProfile] = useState<UserProfileData>(() =>
    loadGuestProfile()
  );
  const [emailAccounts, setEmailAccounts] = useState<EmailAccountRecord[]>(() =>
    loadGuestEmails()
  );
  const [studentDirectory, setStudentDirectory] = useState<
    StudentDirectoryRecord[]
  >([]);

  const [publishedCourses, setPublishedCourses] = useState<CourseRecord[]>([]);
  const [liveClasses, setLiveClasses] = useState<LiveClassRecord[]>([]);
  const [teacherAssessments, setTeacherAssessments] = useState<
    ClassAssessmentRecord[]
  >([]);
  const [catalogGradeFilter, setCatalogGradeFilter] =
    useState<GradeLevel>('all');
  const [activeCourseId, setActiveCourseId] = useState<string>(
    initialRoute.courseId || DEFAULT_COURSE_ID
  );
  const [activeLiveClassId, setActiveLiveClassId] = useState<string>(
    initialRoute.liveClassId || ''
  );
  const [publishedModules, setPublishedModules] = useState<
    PublishedCourseModuleRecord[]
  >([]);
  const [hiddenBuiltInIds, setHiddenBuiltInIds] = useState<string[]>([]);
  const [localUploads, setLocalUploads] = useState<CourseLesson[]>([]);
  const [assessmentResults, setAssessmentResults] = useState<
    Record<string, AssessmentResultRecord>
  >(() => loadLocalAssessments());
  const [claimedFreeCourse, setClaimedFreeCourse] =
    useState<ClaimedFreeCourseReward | null>(() => loadLocalFreeCourseReward());

  const [progressMap, setProgressMap] = useState<
    Record<string, { personalNotes: string; completed: boolean; title?: string }>
  >(() => {
    const initial: Record<
      string,
      { personalNotes: string; completed: boolean }
    > = {};
    for (const l of loadLocalLessons()) {
      initial[l.id] = {
        personalNotes: l.personalNotes,
        completed: l.completed,
      };
    }
    return initial;
  });

  const [activeLessonId, setActiveLessonId] = useState<string>(
    initialRoute.lessonId || INITIAL_LESSONS[0]?.id || ''
  );
  const [watchedPercentMap, setWatchedPercentMap] = useState<
    Record<string, number>
  >({});
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isCreateCourseOpen, setIsCreateCourseOpen] = useState(false);
  const [isCreateLiveClassOpen, setIsCreateLiveClassOpen] = useState(false);
  const [isCreateAssessmentOpen, setIsCreateAssessmentOpen] = useState(false);
  const [needsOnboardingClassSelection, setNeedsOnboardingClassSelection] =
    useState(false);
  const [savingOnboardingGrade, setSavingOnboardingGrade] = useState(false);
  const [syncedProfileUid, setSyncedProfileUid] = useState<string | null>(null);

  const pendingSignUpGradeRef = useRef<GradeLevel | undefined>(undefined);
  const pendingSignUpGoalRef = useRef<LearningGoal | undefined>(undefined);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressMapRef = useRef(progressMap);
  progressMapRef.current = progressMap;
  const assessmentResultsRef = useRef(assessmentResults);
  assessmentResultsRef.current = assessmentResults;
  const claimedFreeCourseRef = useRef(claimedFreeCourse);
  claimedFreeCourseRef.current = claimedFreeCourse;
  const lastSyncedCountsRef = useRef<{
    uid: string;
    completed: number;
    total: number;
  } | null>(null);

  const isTeacher = Boolean(
    currentUser &&
      (userProfile.role === 'teacher' ||
        resolveUserRole(currentUser.email, teacherRoleConfig.teacherEmails) ===
          'teacher')
  );

  const navigateToPage = (
    page: AppPage,
    overrides?: {
      courseId?: string;
      lessonId?: string;
      liveClassId?: string;
      skipScroll?: boolean;
    }
  ) => {
    const resolvedPage = page === 'teacher' && !isTeacher ? 'courses' : page;
    setActivePage(resolvedPage);
    if (typeof window !== 'undefined') {
      const nextPath = buildAppPath({
        page: resolvedPage,
        courseId: overrides?.courseId ?? activeCourseId,
        lessonId: overrides?.lessonId ?? activeLessonId,
        liveClassId: overrides?.liveClassId ?? activeLiveClassId,
      });
      if (window.location.pathname !== nextPath || window.location.hash) {
        window.history.pushState(null, '', nextPath);
      }
      if (!overrides?.skipScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parseAppLocation();
      if (parsed.courseId) setActiveCourseId(parsed.courseId);
      if (parsed.lessonId) setActiveLessonId(parsed.lessonId);
      if (parsed.liveClassId) setActiveLiveClassId(parsed.liveClassId);
      if (parsed.page === 'teacher' && !isTeacher) {
        setActivePage('courses');
      } else {
        setActivePage(parsed.page);
      }
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, [isTeacher]);

  useEffect(() => {
    if (!isTeacher) {
      setIsUploadOpen(false);
      setIsCreateCourseOpen(false);
      setIsCreateLiveClassOpen(false);
      setIsCreateAssessmentOpen(false);
      if (activePage === 'teacher') {
        setActivePage('courses');
      }
    }
  }, [activePage, isTeacher]);

  // Merge DEFAULT_COURSE & CLASS_STARTER_COURSES with Firestore pricing overrides + custom courses
  const courses = useMemo<CourseRecord[]>(() => {
    const starterCourses = [DEFAULT_COURSE, ...CLASS_STARTER_COURSES];
    const starterIds = new Set(starterCourses.map((c) => c.courseId));

    const mergedStarters: CourseRecord[] = starterCourses.map((starter) => {
      const override = publishedCourses.find(
        (c) => c.courseId === starter.courseId
      );
      return override
        ? {
            ...starter,
            price: override.price,
            currency: override.currency,
            isDefault: true,
          }
        : starter;
    });

    const others = publishedCourses.filter((c) => !starterIds.has(c.courseId));
    return [...mergedStarters, ...others];
  }, [publishedCourses]);

  const studentGoal: LearningGoal = userProfile.learningGoal || 'studying_in_class';
  const studentClassGrade: GradeLevel = isSchoolClassGradeLevel(userProfile.gradeLevel)
    ? userProfile.gradeLevel!
    : 'class-10';
  const studentBackupGrade: GradeLevel = isBackupGradeLevel(catalogGradeFilter)
    ? catalogGradeFilter
    : isBackupGradeLevel(userProfile.gradeLevel)
    ? userProfile.gradeLevel!
    : 'fresher';

  const allowGradeFilter = isTeacher || studentGoal === 'backup';
  const filterGradeOptions = isTeacher
    ? GRADE_LEVEL_OPTIONS
    : studentGoal === 'backup'
    ? BACKUP_LEVEL_OPTIONS
    : [];

  const effectiveGradeFilter: GradeLevel = isTeacher
    ? catalogGradeFilter
    : studentGoal === 'backup'
    ? studentBackupGrade
    : studentClassGrade;

  const scopedCourses = useMemo<CourseRecord[]>(() => {
    if (isTeacher) return courses;
    if (studentGoal === 'backup') {
      return courses.filter((c) => isBackupGradeLevel(c.gradeLevel));
    }
    return courses.filter((c) => c.gradeLevel === studentClassGrade);
  }, [courses, isTeacher, studentGoal, studentClassGrade]);

  const scopedLiveClasses = useMemo<LiveClassRecord[]>(() => {
    if (isTeacher) return liveClasses;
    if (studentGoal === 'backup') {
      return liveClasses.filter((lc) => isBackupGradeLevel(lc.gradeLevel));
    }
    return liveClasses.filter((lc) => lc.gradeLevel === studentClassGrade);
  }, [liveClasses, isTeacher, studentGoal, studentClassGrade]);

  useEffect(() => {
    if (isTeacher) return;
    if (catalogGradeFilter !== effectiveGradeFilter) {
      setCatalogGradeFilter(effectiveGradeFilter);
    }
  }, [isTeacher, catalogGradeFilter, effectiveGradeFilter]);

  useEffect(() => {
    if (scopedCourses.length === 0) return;
    const targetGradeCourses =
      !isTeacher && effectiveGradeFilter !== 'all'
        ? scopedCourses.filter((c) => c.gradeLevel === effectiveGradeFilter)
        : scopedCourses;
    const pool = targetGradeCourses.length > 0 ? targetGradeCourses : scopedCourses;
    if (!pool.some((c) => c.courseId === activeCourseId)) {
      setActiveCourseId(pool[0].courseId);
    }
  }, [scopedCourses, isTeacher, effectiveGradeFilter, activeCourseId]);

  const activeCourse =
    scopedCourses.find((c) => c.courseId === activeCourseId) ||
    scopedCourses[0] ||
    courses[0];

  const allVisibleLessons = useMemo<CourseLesson[]>(() => {
    const hiddenSet = new Set(hiddenBuiltInIds);
    const list: CourseLesson[] = [];

    for (const base of [...INITIAL_LESSONS, ...CLASS_STARTER_LESSONS]) {
      if (hiddenSet.has(base.id)) continue;
      const prog = progressMap[base.id];
      list.push({
        ...base,
        courseId: base.courseId || DEFAULT_COURSE_ID,
        personalNotes: prog?.personalNotes ?? base.personalNotes,
        completed: prog?.completed ?? base.completed,
      });
    }

    for (const pub of publishedModules) {
      const prog = progressMap[pub.moduleId];
      list.push({
        id: pub.moduleId,
        courseId: pub.courseId || DEFAULT_COURSE_ID,
        order: pub.order,
        title: pub.title,
        subtitle: pub.subtitle,
        durationLabel: pub.durationLabel,
        videoUrl:
          pub.sourceType === 'uploaded_file' && pub.mediaUrl
            ? pub.mediaUrl
            : '',
        posterUrl: '',
        sourceType: pub.sourceType,
        mediaKey: pub.mediaKey,
        isTeacherPublished: true,
        topicContext: pub.topicContext || pub.subtitle,
        keyTopics: [],
        personalNotes: prog?.personalNotes ?? '',
        completed: prog?.completed ?? false,
      });
    }

    for (const loc of localUploads) {
      const prog = progressMap[loc.id];
      list.push({
        ...loc,
        courseId: loc.courseId || DEFAULT_COURSE_ID,
        personalNotes: prog?.personalNotes ?? loc.personalNotes,
        completed: prog?.completed ?? loc.completed,
      });
    }

    return list;
  }, [hiddenBuiltInIds, publishedModules, localUploads, progressMap]);

  const scopedLessons = useMemo<CourseLesson[]>(() => {
    if (isTeacher) return allVisibleLessons;
    const allowedCourseIds = new Set(scopedCourses.map((c) => c.courseId));
    return allVisibleLessons.filter((l) =>
      allowedCourseIds.has(l.courseId || DEFAULT_COURSE_ID)
    );
  }, [allVisibleLessons, isTeacher, scopedCourses]);

  const lessons = useMemo<CourseLesson[]>(() => {
    const targetId = activeCourse?.courseId || activeCourseId;
    const scoped = scopedLessons.filter(
      (l) => (l.courseId || DEFAULT_COURSE_ID) === targetId
    );
    return scoped.map((l, idx) => ({
      ...l,
      order: idx + 1,
    }));
  }, [scopedLessons, activeCourse?.courseId, activeCourseId]);

  const latestAllLessonsRef = useRef<CourseLesson[]>(allVisibleLessons);
  latestAllLessonsRef.current = allVisibleLessons;

  useEffect(() => {
    if (lessons.length === 0) {
      setActiveLessonId('');
      return;
    }
    if (!lessons.some((l) => l.id === activeLessonId)) {
      setActiveLessonId(lessons[0].id);
    }
  }, [lessons, activeLessonId]);

  const getCourseStats = (courseId: string) => {
    const matching = allVisibleLessons.filter(
      (l) => (l.courseId || DEFAULT_COURSE_ID) === courseId
    );
    return {
      total: matching.length,
      completed: matching.filter((l) => l.completed).length,
    };
  };

  const badgeSummary = useMemo(
    () =>
      evaluateUserBadges(
        assessmentResults,
        scopedCourses,
        getCourseStats,
        scopedLessons
      ),
    [assessmentResults, scopedCourses, scopedLessons]
  );

  // Public Catalog Summary Listeners (Course Titles/Prices & Live Class Schedule for Advertisement Preview)
  useEffect(() => {
    const unsubCourses = subscribeToPublishedCourses(
      (courseList) => setPublishedCourses(courseList),
      (err) => setSyncError(err.message)
    );

    const unsubLive = subscribeToLiveClasses(
      (classes) => setLiveClasses(classes),
      (err) => setSyncError(err.message)
    );

    return () => {
      unsubCourses();
      unsubLive();
    };
  }, []);

  // Signed-in Only Curriculum Module, Assessments & Settings Listeners (Protected behind Google Sign-In)
  useEffect(() => {
    if (!authReady || !currentUser) {
      setPublishedModules([]);
      setHiddenBuiltInIds([]);
      setTeacherAssessments([]);
      return;
    }

    const unsubModules = subscribeToPublishedCourseModules(
      (modules) => setPublishedModules(modules),
      (err) => setSyncError(err.message)
    );

    const unsubHidden = subscribeToHiddenBuiltIns(
      (ids) => setHiddenBuiltInIds(ids),
      (err) => setSyncError(err.message)
    );

    const unsubClassAssessments = subscribeToPublishedAssessments(
      (items) => setTeacherAssessments(items),
      (err) => setSyncError(err.message)
    );

    return () => {
      unsubModules();
      unsubHidden();
      unsubClassAssessments();
    };
  }, [authReady, currentUser]);

  // Complete mobile/tablet Google Redirect sign-in if returning from redirect
  useEffect(() => {
    getRedirectResult(auth).catch((err: unknown) => {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: string }).code)
          : '';
      if (code && code !== 'auth/no-auth-event') {
        setAuthError(
          err instanceof Error ? err.message : 'Sign-in redirect failed.'
        );
      }
    });
  }, []);

  // Firebase Authentication State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setAuthReady(true);
      setSyncError(null);
      setSyncedProfileUid(null);
      lastSyncedCountsRef.current = null;

      if (user) {
        let preferredGrade = pendingSignUpGradeRef.current;
        let preferredGoal = pendingSignUpGoalRef.current;
        pendingSignUpGradeRef.current = undefined;
        pendingSignUpGoalRef.current = undefined;
        try {
          if (!preferredGrade) {
            const stored = sessionStorage.getItem(SIGNUP_GRADE_SESSION_KEY);
            if (stored && stored !== 'all') {
              preferredGrade = sanitizeGradeLevel(stored);
            }
          }
          if (!preferredGoal) {
            const storedGoal = sessionStorage.getItem(SIGNUP_GOAL_SESSION_KEY);
            preferredGoal = sanitizeLearningGoal(storedGoal);
          }
          sessionStorage.removeItem(SIGNUP_GRADE_SESSION_KEY);
          sessionStorage.removeItem(SIGNUP_GOAL_SESSION_KEY);
        } catch {
          // Ignore sessionStorage errors
        }

        try {
          const allLessons = latestAllLessonsRef.current;
          const completed = allLessons.filter((l) => l.completed).length;
          const { profile: synced, isNewProfile } = await syncUserProfile(
            user,
            completed,
            Math.max(1, allLessons.length),
            teacherEmailsRef.current,
            preferredGrade,
            preferredGoal
          );
          setUserProfile(synced);
          setSyncedProfileUid(user.uid);

          if (synced.role === 'student') {
            if (preferredGrade && preferredGrade !== 'all') {
              setCatalogGradeFilter(synced.gradeLevel || preferredGrade);
              setNeedsOnboardingClassSelection(false);
            } else if (isNewProfile) {
              setNeedsOnboardingClassSelection(true);
            }
          } else {
            setNeedsOnboardingClassSelection(false);
          }
        } catch (err) {
          console.error('Failed to sync profile:', err);
          setSyncError(
            err instanceof Error
              ? err.message
              : 'Unable to sync user profile with database.'
          );
        }
      } else {
        setSyncedProfileUid(null);
        resetSyncSessionState();
        setNeedsOnboardingClassSelection(false);
        setCatalogGradeFilter('all');
        setTeacherRoleConfig({
          teacherEmail: SOLE_TEACHER_EMAIL,
          teacherName: SOLE_TEACHER_NAME,
          teacherEmails: [SOLE_TEACHER_EMAIL],
        });
        const local = loadLocalLessons();
        const nextMap: Record<
          string,
          { personalNotes: string; completed: boolean }
        > = {};
        for (const item of local) {
          nextMap[item.id] = {
            personalNotes: item.personalNotes,
            completed: item.completed,
          };
        }
        setProgressMap(nextMap);
        setAssessmentResults(loadLocalAssessments());
        setClaimedFreeCourse(loadLocalFreeCourseReward());
        setUserProfile(loadGuestProfile());
        setEmailAccounts(loadGuestEmails());
        setStudentDirectory([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Signed-in User Profile, Emails, Active Teacher Role, Assessments & Rewards Listeners
  useEffect(() => {
    if (!authReady || !currentUser) return;

    const unsubProfile = subscribeToUserProfile(
      currentUser.uid,
      (profile) => {
        if (profile) setUserProfile(profile);
      },
      (err) => setSyncError(err.message)
    );

    const unsubEmails = subscribeToEmailAccounts(
      currentUser.uid,
      (emails) => setEmailAccounts(emails),
      (err) => setSyncError(err.message)
    );

    const unsubTeacherRole = subscribeToTeacherRoleConfig(
      (config) => setTeacherRoleConfig(config),
      (err) => setSyncError(err.message)
    );

    const unsubAssessments = subscribeToAssessmentResults(
      currentUser.uid,
      (cloudResults) => {
        const guestResults = assessmentResultsRef.current;
        for (const [cid, localRes] of Object.entries(guestResults)) {
          if (!cloudResults[cid]) {
            saveAssessmentResult(currentUser.uid, localRes).catch(() => {});
          }
        }
        setAssessmentResults((prev) => ({ ...prev, ...cloudResults }));
      },
      (err) => setSyncError(err.message)
    );

    const unsubReward = subscribeToFreeCourseReward(
      currentUser.uid,
      (cloudReward) => {
        if (cloudReward) {
          setClaimedFreeCourse(cloudReward);
        } else if (claimedFreeCourseRef.current) {
          saveFreeCourseRewardClaim(
            currentUser.uid,
            claimedFreeCourseRef.current
          ).catch(() => {});
        }
      },
      (err) => setSyncError(err.message)
    );

    return () => {
      unsubProfile();
      unsubEmails();
      unsubTeacherRole();
      unsubAssessments();
      unsubReward();
    };
  }, [authReady, currentUser]);

  // Automatically align signed-in user's role if Teacher roster updates live
  useEffect(() => {
    if (!authReady || !currentUser) return;
    const expectedRole = resolveUserRole(
      currentUser.email,
      teacherRoleConfig.teacherEmails
    );
    if (userProfile.uid === currentUser.uid && userProfile.role !== expectedRole) {
      const allLessons = latestAllLessonsRef.current;
      const completed = allLessons.filter((l) => l.completed).length;
      syncUserProfile(
        currentUser,
        completed,
        Math.max(1, allLessons.length),
        teacherRoleConfig.teacherEmails
      )
        .then(({ profile: synced }) => setUserProfile(synced))
        .catch(() => {});
    }
  }, [authReady, currentUser, teacherRoleConfig.teacherEmails, userProfile.uid, userProfile.role]);

  // Firestore Teacher Directory Listener (ONLY for active teacher)
  useEffect(() => {
    if (!authReady || !currentUser || !isTeacher) {
      setStudentDirectory([]);
      return;
    }

    const unsubDirectory = subscribeToStudentDirectory(
      (entries) => setStudentDirectory(entries),
      (err) => setSyncError(err.message)
    );

    return () => unsubDirectory();
  }, [authReady, currentUser, isTeacher]);

  // Firestore Real-Time Per-User Progress Listener
  useEffect(() => {
    if (!authReady || !currentUser) return;

    const unsubscribe = subscribeToLessonProgress(
      currentUser.uid,
      (records: Record<string, StoredLessonRecord>) => {
        const snapshotPrev = progressMapRef.current;
        const allLessons = latestAllLessonsRef.current;
        const toUploadFromGuest: CourseLesson[] = [];

        for (const item of allLessons) {
          const prevProg = snapshotPrev[item.id];
          if (
            !records[item.id] &&
            !hasPendingLessonWrite(currentUser.uid, item.id) &&
            prevProg &&
            (prevProg.personalNotes.trim().length > 0 || prevProg.completed)
          ) {
            toUploadFromGuest.push({
              ...item,
              personalNotes: prevProg.personalNotes,
              completed: prevProg.completed,
            });
          }
        }

        setProgressMap((prev) => {
          const next: Record<
            string,
            { personalNotes: string; completed: boolean }
          > = { ...prev };
          for (const [docId, rec] of Object.entries(records)) {
            if (hasPendingLessonWrite(currentUser.uid, docId)) continue;
            next[docId] = {
              personalNotes: rec.personalNotes,
              completed: rec.completed,
            };
          }
          return next;
        });

        for (const guestLesson of toUploadFromGuest) {
          saveLessonProgress(currentUser.uid, guestLesson).catch((err) => {
            console.error('Guest-to-cloud migration failed:', err);
          });
        }
      },
      (err) => setSyncError(err.message)
    );

    return () => unsubscribe();
  }, [authReady, currentUser]);

  useEffect(() => {
    if (!authReady || !currentUser || syncedProfileUid !== currentUser.uid) return;
    const completed = allVisibleLessons.filter((l) => l.completed).length;
    const total = Math.max(1, allVisibleLessons.length);
    const prev = lastSyncedCountsRef.current;
    if (
      prev &&
      prev.uid === currentUser.uid &&
      prev.completed === completed &&
      prev.total === total
    ) {
      return;
    }
    lastSyncedCountsRef.current = { uid: currentUser.uid, completed, total };
    const expectedRole = resolveUserRole(
      currentUser.email,
      teacherRoleConfig.teacherEmails
    );
    syncDirectoryCompletionCounts(
      currentUser.uid,
      completed,
      total,
      expectedRole
    ).catch((err) => {
      console.error('Failed to sync directory counts:', err);
    });
  }, [
    authReady,
    currentUser,
    syncedProfileUid,
    allVisibleLessons,
    teacherRoleConfig.teacherEmails,
  ]);

  useEffect(() => {
    if (currentUser) return;
    try {
      const toSave: Record<string, SavedLessonProgress> = {};
      for (const lesson of allVisibleLessons) {
        if (!lesson.isCustomUpload && !lesson.isTeacherPublished) {
          toSave[lesson.id] = {
            personalNotes: lesson.personalNotes,
            completed: lesson.completed,
          };
        }
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage quota issues
    }
  }, [allVisibleLessons, currentUser]);

  const showNotice = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => {
      setStatusNotice((prev) => (prev === msg ? null : prev));
    }, 4500);
  };

  const handleSignIn = async (
    preferredGradeLevel?: GradeLevel,
    preferredLearningGoal?: LearningGoal
  ) => {
    setAuthBusy(true);
    setAuthError(null);
    if (preferredGradeLevel && preferredGradeLevel !== 'all') {
      const sanitized = sanitizeGradeLevel(preferredGradeLevel);
      pendingSignUpGradeRef.current = sanitized;
      try {
        sessionStorage.setItem(SIGNUP_GRADE_SESSION_KEY, sanitized);
      } catch {
        // Ignore sessionStorage errors
      }
    } else {
      pendingSignUpGradeRef.current = undefined;
      try {
        sessionStorage.removeItem(SIGNUP_GRADE_SESSION_KEY);
      } catch {
        // Ignore sessionStorage errors
      }
    }

    const sanitizedGoal = sanitizeLearningGoal(preferredLearningGoal);
    if (sanitizedGoal) {
      pendingSignUpGoalRef.current = sanitizedGoal;
      try {
        sessionStorage.setItem(SIGNUP_GOAL_SESSION_KEY, sanitizedGoal);
      } catch {
        // Ignore sessionStorage errors
      }
    } else {
      pendingSignUpGoalRef.current = undefined;
      try {
        sessionStorage.removeItem(SIGNUP_GOAL_SESSION_KEY);
      } catch {
        // Ignore sessionStorage errors
      }
    }
    try {
      await authPersistenceReady;
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: string }).code)
          : '';
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to sign in with Google right now.';

      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request'
      ) {
        // User dismissed popup
      } else if (code === 'auth/popup-blocked') {
        const inIframe =
          typeof window !== 'undefined' && window.self !== window.top;
        if (!inIframe) {
          await signInWithRedirect(auth, googleProvider);
          return;
        }
        setAuthError(
          'Your browser blocked the Google sign-in popup. Allow popups or open the URL in a mobile/desktop browser tab and try again.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'This domain is not yet authorized in Firebase Auth. Add this domain in Firebase Console > Authentication > Settings > Authorized domains to enable Google Sign-In.'
        );
      } else {
        setAuthError(msg);
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOut(auth);
      resetSyncSessionState();
      setWatchedPercentMap({});
    } catch (err: unknown) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to sign out right now.'
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const persistLessonIfSignedIn = (updatedLesson: CourseLesson) => {
    if (!currentUser) return;
    saveLessonProgress(currentUser.uid, updatedLesson).catch((err) => {
      console.error('Failed to save lesson progress:', err);
      setSyncError(
        err instanceof Error ? err.message : 'Failed to sync progress to cloud.'
      );
    });
  };

  const activeLesson =
    lessons.find((l) => l.id === activeLessonId) || lessons[0];

  const activeContactEmail =
    emailAccounts.find((e) => e.isActiveContact)?.email ||
    (currentUser ? userProfile.email : '');

  const liveNowCount = liveClasses.filter((c) => c.status === 'live').length;

  const handleSaveProfile = async (updates: {
    displayName: string;
    currentProfession: string;
    previousProfession: string;
    gradeLevel: GradeLevel;
    learningGoal?: LearningGoal;
  }) => {
    if (currentUser) {
      const completed = allVisibleLessons.filter((l) => l.completed).length;
      await updateUserProfileDetails(
        currentUser,
        updates,
        completed,
        Math.max(1, allVisibleLessons.length),
        teacherRoleConfig.teacherEmails
      );
      setUserProfile((prev) => ({
        ...prev,
        displayName: updates.displayName,
        currentProfession: updates.currentProfession,
        previousProfession: updates.previousProfession,
        gradeLevel: updates.gradeLevel,
        ...(updates.learningGoal ? { learningGoal: updates.learningGoal } : {}),
      }));
      setCatalogGradeFilter(updates.gradeLevel);
    } else {
      const nextProfile: UserProfileData = {
        ...userProfile,
        displayName: updates.displayName,
        currentProfession: updates.currentProfession,
        previousProfession: updates.previousProfession,
        gradeLevel: updates.gradeLevel,
        ...(updates.learningGoal ? { learningGoal: updates.learningGoal } : {}),
        role: 'student',
      };
      setUserProfile(nextProfile);
      setCatalogGradeFilter(updates.gradeLevel);
      try {
        localStorage.setItem(GUEST_PROFILE_KEY, JSON.stringify(nextProfile));
      } catch {
        // Ignore storage quota issues
      }
    }
  };

  const handleChangeStudentGrade = (nextGrade: GradeLevel) => {
    setCatalogGradeFilter(nextGrade);
    setUserProfile((prev) => ({
      ...prev,
      gradeLevel: nextGrade,
    }));
    if (currentUser && !isTeacher) {
      updateUserGradeLevel(currentUser.uid, nextGrade).catch(() => {});
    }
  };

  const handleAddEmail = async (
    email: string,
    label: string,
    setAsActive: boolean
  ) => {
    if (currentUser) {
      await addEmailAccount(
        currentUser.uid,
        email,
        label,
        emailAccounts,
        setAsActive
      );
    } else {
      const nextRecord: EmailAccountRecord = {
        emailId: `local_${Date.now()}`,
        email: email.trim().toLowerCase(),
        label,
        isActiveContact: setAsActive,
      };
      const nextList = setAsActive
        ? emailAccounts
            .map((a) => ({ ...a, isActiveContact: false }))
            .concat(nextRecord)
        : emailAccounts.concat(nextRecord);
      setEmailAccounts(nextList);
      try {
        localStorage.setItem(GUEST_EMAILS_KEY, JSON.stringify(nextList));
      } catch {
        // Ignore storage quota issues
      }
    }
  };

  const handleSetActiveEmail = async (emailId: string) => {
    if (currentUser) {
      await setActiveEmailAccount(currentUser.uid, emailId, emailAccounts);
    } else {
      const nextList = emailAccounts.map((a) => ({
        ...a,
        isActiveContact: a.emailId === emailId,
      }));
      setEmailAccounts(nextList);
      try {
        localStorage.setItem(GUEST_EMAILS_KEY, JSON.stringify(nextList));
      } catch {
        // Ignore storage quota issues
      }
    }
  };

  const handleDeleteEmail = async (emailId: string) => {
    if (currentUser) {
      await deleteEmailAccount(currentUser.uid, emailId);
    } else {
      const nextList = emailAccounts.filter((a) => a.emailId !== emailId);
      setEmailAccounts(nextList);
      try {
        localStorage.setItem(GUEST_EMAILS_KEY, JSON.stringify(nextList));
      } catch {
        // Ignore storage quota issues
      }
    }
  };

  const handleVideoTimeUpdate = () => {
    if (!activeLesson) return;
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    const pct = Math.min(
      100,
      Math.round((video.currentTime / video.duration) * 100)
    );
    setWatchedPercentMap((prev) => ({
      ...prev,
      [activeLesson.id]: Math.max(prev[activeLesson.id] || 0, pct),
    }));
  };

  const handleStreamProgress = (lessonId: string, pct: number) => {
    setWatchedPercentMap((prev) => ({
      ...prev,
      [lessonId]: Math.max(prev[lessonId] || 0, pct),
    }));
  };

  const handleUploadLesson = (file: File, customTitle: string) => {
    if (!currentUser || !isTeacher) {
      setSyncError('Only the active course teacher can upload videos.');
      return;
    }
    const newId = `custom-${Date.now()}`;
    const objectUrl = URL.createObjectURL(file);

    const newLesson: CourseLesson = {
      id: newId,
      courseId: activeCourseId,
      order: lessons.length + 1,
      title: customTitle,
      subtitle: `Uploaded video lecture (${file.name})`,
      durationLabel: `${(file.size / (1024 * 1024)).toFixed(1)} MB · Custom Video`,
      videoUrl: objectUrl,
      posterUrl: '',
      sourceType: 'local',
      isCustomUpload: true,
      topicContext: `Uploaded lecture video titled "${customTitle}" (${file.name}).`,
      keyTopics: [],
      personalNotes: '',
      completed: false,
    };

    setLocalUploads((prev) => [...prev, newLesson]);
    setActiveLessonId(newId);
    persistLessonIfSignedIn(newLesson);
    navigateToPage('classroom');
    showNotice(`Added local video module "${customTitle}".`);
  };

  const handlePublishUploadedVideoLesson = async (data: {
    title: string;
    subtitle: string;
    file: File;
  }) => {
    if (!currentUser || !isTeacher) {
      throw new Error('Only the course teacher can publish shared videos.');
    }
    const uploaded = await uploadTeacherVideoFile(currentUser, data.file);
    const created = await publishCourseModule(currentUser.uid, {
      courseId: activeCourseId,
      order: lessons.length + 1,
      title: data.title,
      subtitle: data.subtitle,
      sourceType: 'uploaded_file',
      mediaUrl: uploaded.mediaUrl,
      durationLabel: `${(uploaded.sizeBytes / (1024 * 1024)).toFixed(1)} MB · Uploaded Video`,
    });
    setActiveLessonId(created.moduleId);
    navigateToPage('classroom');
    showNotice(`Published video module "${created.title}".`);
  };

  const handlePublishStreamLesson = async (data: {
    title: string;
    subtitle: string;
    mediaKey: string;
  }) => {
    if (!currentUser || !isTeacher) {
      throw new Error('Only the course teacher can publish shared videos.');
    }
    const created = await publishCourseModule(currentUser.uid, {
      courseId: activeCourseId,
      order: lessons.length + 1,
      title: data.title,
      subtitle: data.subtitle,
      sourceType: 'external_stream',
      mediaKey: data.mediaKey,
    });
    setActiveLessonId(created.moduleId);
    navigateToPage('classroom');
    showNotice(`Published video module "${created.title}".`);
  };

  const handleCreateCourse = async (data: {
    title: string;
    track: string;
    gradeLevel: GradeLevel;
    description: string;
    price: number;
    currency: CurrencyCode;
    modules: QueuedCourseModuleDraft[];
  }) => {
    if (!currentUser || !isTeacher) {
      throw new Error('Only the course teacher can upload courses.');
    }
    const createdCourse = await createPublishedCourse(currentUser.uid, {
      title: data.title,
      track: data.track,
      gradeLevel: data.gradeLevel,
      description: data.description,
      price: data.price,
      currency: data.currency,
    });

    let firstModuleId = '';
    for (let i = 0; i < data.modules.length; i += 1) {
      const mod = data.modules[i];
      if (mod.kind === 'file' && mod.file) {
        const uploaded = await uploadTeacherVideoFile(currentUser, mod.file);
        const createdMod = await publishCourseModule(currentUser.uid, {
          courseId: createdCourse.courseId,
          order: i + 1,
          title: mod.title,
          subtitle: mod.subtitle,
          sourceType: 'uploaded_file',
          mediaUrl: uploaded.mediaUrl,
          durationLabel: `${(uploaded.sizeBytes / (1024 * 1024)).toFixed(1)} MB · Uploaded Video`,
        });
        if (!firstModuleId) firstModuleId = createdMod.moduleId;
      } else if (mod.kind === 'stream' && mod.mediaKey) {
        const createdMod = await publishCourseModule(currentUser.uid, {
          courseId: createdCourse.courseId,
          order: i + 1,
          title: mod.title,
          subtitle: mod.subtitle,
          sourceType: 'external_stream',
          mediaKey: mod.mediaKey,
        });
        if (!firstModuleId) firstModuleId = createdMod.moduleId;
      }
    }

    setActiveCourseId(createdCourse.courseId);
    if (firstModuleId) {
      setActiveLessonId(firstModuleId);
    }
    navigateToPage('classroom');
    showNotice(
      `Course "${createdCourse.title}" (${formatPriceLabel(createdCourse.price, createdCourse.currency)}) uploaded.`
    );
  };

  const handleUpdateCoursePrice = async (
    course: CourseRecord,
    price: number,
    currency: CurrencyCode
  ) => {
    if (!currentUser || !isTeacher) return;
    try {
      await updateCoursePricing(currentUser.uid, course, price, currency);
      showNotice(
        `Updated "${course.title}" price to ${formatPriceLabel(price, currency)}.`
      );
    } catch (err) {
      setSyncError(
        err instanceof Error ? err.message : 'Unable to update course price.'
      );
    }
  };

  const handleDeleteCourse = async (course: CourseRecord) => {
    if (!currentUser || !isTeacher || course.isDefault) return;
    try {
      await deletePublishedCourse(course.courseId);
      if (activeCourseId === course.courseId) {
        setActiveCourseId(DEFAULT_COURSE_ID);
      }
      showNotice(`Deleted course "${course.title}".`);
    } catch (err) {
      setSyncError(
        err instanceof Error ? err.message : 'Unable to delete course.'
      );
    }
  };

  const handleCreateLiveClass = async (data: {
    courseId?: string;
    title: string;
    description: string;
    gradeLevel: GradeLevel;
    scheduledAt: string;
    durationMinutes: number;
    status: LiveClassStatus;
    price: number;
    currency: CurrencyCode;
    streamType: LiveClassStreamType;
    mediaKey?: string;
    streamUrl?: string;
  }) => {
    if (!currentUser || !isTeacher) {
      throw new Error('Only the course teacher can add live online classes.');
    }
    const created = await createLiveClass(currentUser.uid, data);
    setActiveLiveClassId(created.classId);
    navigateToPage('live', { liveClassId: created.classId });
    showNotice(
      `Published live class "${created.title}" (${formatPriceLabel(created.price, created.currency)}).`
    );
  };

  const handleCreateAssessment = async (data: {
    title: string;
    description: string;
    gradeLevel: GradeLevel;
    frequency: AssessmentFrequency;
    scheduledDate?: string;
    courseId?: string;
    passingScorePct: number;
    questions: AssessmentQuestionItem[];
  }) => {
    if (!currentUser || !isTeacher) {
      throw new Error(
        'Only the course teacher can add Class 1-10 or daily assessments.'
      );
    }
    const created = await createClassAssessment(currentUser.uid, data);
    showNotice(
      `Published ${formatGradeLevelLabel(created.gradeLevel)} assessment "${created.title}".`
    );
  };

  const handleDeleteAssessment = async (assessment: ClassAssessmentRecord) => {
    if (!currentUser || !isTeacher) return;
    try {
      await deleteClassAssessment(assessment.assessmentId);
      showNotice(`Deleted assessment "${assessment.title}".`);
    } catch (err) {
      setSyncError(
        err instanceof Error ? err.message : 'Unable to delete assessment.'
      );
    }
  };

  const handleUpdateLiveClassStatus = async (
    classId: string,
    status: LiveClassStatus
  ) => {
    if (!currentUser || !isTeacher) return;
    try {
      await updateLiveClassDetails(classId, { status });
      showNotice(`Updated live class status to ${status.toUpperCase()}.`);
    } catch (err) {
      setSyncError(
        err instanceof Error
          ? err.message
          : 'Unable to update live class status.'
      );
    }
  };

  const handleUpdateLiveClassPrice = async (
    classId: string,
    price: number,
    currency: CurrencyCode
  ) => {
    if (!currentUser || !isTeacher) return;
    try {
      await updateLiveClassDetails(classId, { price, currency });
      showNotice(
        `Updated live class price to ${formatPriceLabel(price, currency)}.`
      );
    } catch (err) {
      setSyncError(
        err instanceof Error ? err.message : 'Unable to update live class price.'
      );
    }
  };

  const handleDeleteLiveClass = async (liveClass: LiveClassRecord) => {
    if (!currentUser || !isTeacher) return;
    try {
      await deleteLiveClass(liveClass.classId);
      showNotice(`Deleted live class "${liveClass.title}".`);
    } catch (err) {
      setSyncError(
        err instanceof Error ? err.message : 'Unable to delete live class.'
      );
    }
  };

  const handleRemoveLesson = async (lesson: CourseLesson) => {
    if (!currentUser || !isTeacher) {
      setSyncError(
        `Only the active course teacher (${teacherRoleConfig.teacherName}) can delete course modules.`
      );
      return;
    }

    if (lesson.isCustomUpload) {
      setLocalUploads((prev) => prev.filter((item) => item.id !== lesson.id));
      showNotice(`Deleted module "${lesson.title}".`);
      return;
    }

    try {
      if (lesson.isTeacherPublished) {
        await deletePublishedCourseModule(lesson.id);
      } else {
        await setBuiltInModuleHidden(
          currentUser.uid,
          lesson.id,
          hiddenBuiltInIds,
          true
        );
      }
      showNotice(`Deleted module "${lesson.title}".`);
    } catch (err) {
      setSyncError(
        err instanceof Error ? err.message : 'Unable to delete module.'
      );
    }
  };

  const handleRestoreBuiltInLesson = async (lessonId: string) => {
    if (!currentUser || !isTeacher) return;
    try {
      await setBuiltInModuleHidden(
        currentUser.uid,
        lessonId,
        hiddenBuiltInIds,
        false
      );
      showNotice('Restored starter module to curriculum.');
    } catch (err) {
      setSyncError(
        err instanceof Error ? err.message : 'Unable to restore module.'
      );
    }
  };

  const handleAddCoTeacher = async (targetEmail: string) => {
    if (!currentUser || !isTeacher) {
      throw new Error('Only an active Teacher can appoint another Teacher.');
    }
    const updated = await addCoTeacher(
      currentUser,
      targetEmail,
      teacherRoleConfig
    );
    setTeacherRoleConfig(updated);
    showNotice(
      `Added ${targetEmail.trim().toLowerCase()} as a Teacher. Your Teacher post remains active.`
    );
  };

  const handleRemoveCoTeacher = async (targetEmail: string) => {
    if (!currentUser || !isTeacher) {
      throw new Error('Only an active Teacher can manage Teacher access.');
    }
    const updated = await removeCoTeacher(
      currentUser,
      targetEmail,
      teacherRoleConfig
    );
    setTeacherRoleConfig(updated);
    showNotice(
      `Removed Teacher access for ${targetEmail.trim().toLowerCase()}.`
    );
  };

  const handleSavePersonalNotes = (notesText: string) => {
    if (!activeLesson) return;
    const clean = notesText.slice(0, 10000);
    setProgressMap((prev) => ({
      ...prev,
      [activeLesson.id]: {
        personalNotes: clean,
        completed: activeLesson.completed,
      },
    }));
    persistLessonIfSignedIn({
      ...activeLesson,
      personalNotes: clean,
    });
  };

  const handleToggleComplete = () => {
    if (!activeLesson) return;
    const nextCompleted = !activeLesson.completed;
    setProgressMap((prev) => ({
      ...prev,
      [activeLesson.id]: {
        personalNotes: activeLesson.personalNotes,
        completed: nextCompleted,
      },
    }));
    persistLessonIfSignedIn({
      ...activeLesson,
      completed: nextCompleted,
      completedAt: nextCompleted ? new Date().toISOString() : undefined,
    });
  };

  const handleResetProgress = async () => {
    const ids = lessons.map((l) => l.id);
    if (currentUser) {
      await clearUserLessonProgress(currentUser.uid, ids).catch((err) => {
        setSyncError(
          err instanceof Error ? err.message : 'Unable to clear cloud progress.'
        );
      });
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    setProgressMap((prev) => {
      const next = { ...prev };
      for (const id of ids) {
        delete next[id];
      }
      return next;
    });
    setWatchedPercentMap((prev) => {
      const next = { ...prev };
      for (const id of ids) {
        delete next[id];
      }
      return next;
    });
    showNotice(`Reset progress for "${activeCourse.title}".`);
  };

  const handleSubmitAssessment = async (result: AssessmentResultRecord) => {
    setAssessmentResults((prev) => {
      const next = { ...prev, [result.courseId]: result };
      if (!currentUser) {
        try {
          localStorage.setItem(GUEST_ASSESSMENTS_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota issues
        }
      }
      return next;
    });

    if (currentUser) {
      await saveAssessmentResult(currentUser.uid, result);
    }

    if (isTeacher) {
      showNotice(
        `Submitted "${result.courseTitle}" preview test (${result.scorePct}%).`
      );
    } else if (result.passed) {
      showNotice(
        `Passed "${result.courseTitle}" assessment (${result.scorePct}%)!`
      );
    } else {
      showNotice(
        `Scored ${result.scorePct}% on "${result.courseTitle}". Aim for 80%+ to master this module.`
      );
    }
  };

  const handleClaimFreeCourse = async (course: CourseRecord) => {
    if (
      isTeacher ||
      !badgeSummary.eligibleForFreeCourse ||
      course.price <= 0 ||
      claimedFreeCourse
    ) {
      return;
    }
    const reward: ClaimedFreeCourseReward = {
      courseId: course.courseId,
      courseTitle: course.title,
      originalPrice: course.price,
      currency: course.currency,
      unlockedCount: badgeSummary.unlockedCount,
      claimedAt: new Date().toISOString(),
    };

    setClaimedFreeCourse(reward);
    if (currentUser) {
      await saveFreeCourseRewardClaim(currentUser.uid, reward);
    } else {
      try {
        localStorage.setItem(GUEST_FREE_COURSE_KEY, JSON.stringify(reward));
      } catch {
        // Ignore storage quota issues
      }
    }
    showNotice(
      `Congratulations! Claimed "${course.title}" (${formatPriceLabel(
        course.price,
        course.currency
      )}) completely FREE with your ${badgeSummary.unlockedCount} Achievements!`
    );
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6">
        <div className="text-center space-y-2">
          <p className="font-display text-xl font-bold text-slate-900">
            Gyana Pulse
          </p>
          <p className="text-xs text-slate-500">Checking account session...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <GuestLandingPage
        courses={courses}
        liveClasses={liveClasses}
        activeTeacherName={teacherRoleConfig.teacherName}
        authReady={authReady}
        authBusy={authBusy}
        authError={authError}
        onSignIn={handleSignIn}
      />
    );
  }

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      <TopBar
        activePage={activePage}
        onNavigatePage={navigateToPage}
        onOpenUpload={() => {
          if (isTeacher) setIsUploadOpen(true);
        }}
        isTeacher={isTeacher}
        liveCount={liveNowCount}
      />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-8 py-7 space-y-6">
        {activePage !== 'profile' && (
          <section
            aria-label="Learner Account Summary"
            className="bg-white border border-slate-200 rounded-xl px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 no-print"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
              <span className="font-semibold text-slate-900">
                {userProfile.displayName}
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span
                className={`font-semibold ${
                  userProfile.role === 'teacher'
                    ? 'text-sky-800'
                    : 'text-slate-700'
                }`}
              >
                {userProfile.role === 'teacher'
                  ? `Teacher (${userProfile.displayName || teacherRoleConfig.teacherName})`
                  : 'Student'}
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-600">
                {userProfile.currentProfession}
              </span>
              {userProfile.role !== 'teacher' && (
                <>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-medium text-sky-800">
                    {formatGradeLevelLabel(userProfile.gradeLevel || 'class-10')}
                    {userProfile.learningGoal
                      ? ` · ${formatLearningGoalLabel(userProfile.learningGoal)}`
                      : ''}
                  </span>
                </>
              )}
              {activeContactEmail && (
                <>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-slate-500">
                    {activeContactEmail}
                  </span>
                </>
              )}
              {currentUser && (
                <>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-medium text-emerald-700">
                    Cloud Synced
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => navigateToPage('profile')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer min-h-[34px]"
              >
                <UserCog className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Profile &amp; Emails</span>
              </button>

              {currentUser ? (
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer min-h-[34px]"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!authReady || authBusy}
                  onClick={() => handleSignIn()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer min-h-[34px]"
                >
                  <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{authBusy ? 'Signing In...' : 'Sign In with Google'}</span>
                </button>
              )}
            </div>
          </section>
        )}

        {(authError || syncError) && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900 no-print"
          >
            <AlertCircle
              className="w-4 h-4 shrink-0 mt-0.5 text-red-700"
              aria-hidden="true"
            />
            <span>{authError || syncError}</span>
          </div>
        )}

        {statusNotice && (
          <div
            role="status"
            className="flex items-center gap-2.5 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900 no-print"
          >
            <CheckCircle2
              className="w-4 h-4 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <span>{statusNotice}</span>
          </div>
        )}

        {/* Active Page View */}
        {activePage === 'courses' && (
          <CoursesPage
            courses={scopedCourses}
            activeCourse={activeCourse}
            activeCourseLessons={lessons}
            selectedGrade={effectiveGradeFilter}
            onChangeGrade={setCatalogGradeFilter}
            gradeOptions={filterGradeOptions}
            showGradeTabs={allowGradeFilter}
            getCourseStats={getCourseStats}
            isTeacher={isTeacher}
            activeTeacherName={teacherRoleConfig.teacherName}
            unlockedBadgeCount={badgeSummary.unlockedCount}
            eligibleForFreeCourse={badgeSummary.eligibleForFreeCourse}
            claimedFreeCourse={claimedFreeCourse}
            onClaimFreeCourse={handleClaimFreeCourse}
            onOpenCompletionBadges={() => navigateToPage('completion')}
            onSelectCourse={(courseId) => setActiveCourseId(courseId)}
            onSelectCourseAndOpenClassroom={(courseId) => {
              setActiveCourseId(courseId);
              navigateToPage('classroom', { courseId, lessonId: '' });
            }}
            onOpenLessonInClassroom={(lessonId) => {
              setActiveLessonId(lessonId);
              navigateToPage('classroom', {
                courseId: activeCourse.courseId,
                lessonId,
              });
            }}
            onOpenCreateCourse={() => {
              if (isTeacher) setIsCreateCourseOpen(true);
            }}
            onOpenUploadVideo={() => {
              if (isTeacher) setIsUploadOpen(true);
            }}
            onOpenLiveClasses={() => navigateToPage('live')}
            onUpdateCoursePrice={handleUpdateCoursePrice}
            onDeleteCourse={handleDeleteCourse}
            onRemoveLesson={handleRemoveLesson}
          />
        )}

        {activePage === 'live' && (
          <LiveClassesPage
            liveClasses={scopedLiveClasses}
            courses={scopedCourses}
            selectedClassId={activeLiveClassId}
            onSelectClass={(classId) => {
              setActiveLiveClassId(classId);
              navigateToPage('live', { liveClassId: classId, skipScroll: true });
            }}
            selectedGrade={effectiveGradeFilter}
            onChangeGrade={setCatalogGradeFilter}
            gradeOptions={filterGradeOptions}
            showGradeTabs={allowGradeFilter}
            isTeacher={isTeacher}
            activeTeacherName={teacherRoleConfig.teacherName}
            currentUser={currentUser}
            viewerName={userProfile.displayName}
            onOpenCreateLiveClass={() => setIsCreateLiveClassOpen(true)}
            onUpdateLiveClassStatus={handleUpdateLiveClassStatus}
            onUpdateLiveClassPrice={handleUpdateLiveClassPrice}
            onDeleteLiveClass={handleDeleteLiveClass}
          />
        )}

        {activePage === 'classroom' && (
          <ClassroomPage
            activeCourse={activeCourse}
            courses={scopedCourses}
            lessons={lessons}
            activeLesson={activeLesson}
            activeLessonId={activeLessonId}
            onSelectCourse={(courseId) => {
              setActiveCourseId(courseId);
              navigateToPage('classroom', {
                courseId,
                lessonId: '',
                skipScroll: true,
              });
            }}
            onSelectLesson={(lessonId) => {
              setActiveLessonId(lessonId);
              navigateToPage('classroom', {
                courseId: activeCourse.courseId,
                lessonId,
                skipScroll: true,
              });
            }}
            videoRef={videoRef}
            watchedPercent={
              activeLesson ? watchedPercentMap[activeLesson.id] || 0 : 0
            }
            onVideoTimeUpdate={handleVideoTimeUpdate}
            onStreamProgress={handleStreamProgress}
            onToggleComplete={handleToggleComplete}
            onSavePersonalNotes={handleSavePersonalNotes}
            isTeacher={isTeacher}
            activeTeacherName={teacherRoleConfig.teacherName}
            claimedFreeCourse={claimedFreeCourse}
            onRemoveLesson={handleRemoveLesson}
            onBackToCourses={() => navigateToPage('courses')}
            onOpenCompletion={() => navigateToPage('completion')}
            onOpenUploadVideo={() => {
              if (isTeacher) setIsUploadOpen(true);
            }}
            onOpenCreateCourse={() => {
              if (isTeacher) setIsCreateCourseOpen(true);
            }}
          />
        )}

        {activePage === 'completion' && (
          <CompletionGateSection
            courseTitle={activeCourse.title}
            courseTrack={activeCourse.track}
            activeCourse={activeCourse}
            courses={scopedCourses}
            activeCourseId={activeCourse.courseId}
            onSelectCourse={(courseId) => setActiveCourseId(courseId)}
            lessons={lessons}
            allLessons={scopedLessons}
            watchedPercentMap={watchedPercentMap}
            assessmentResults={assessmentResults}
            getCourseStats={getCourseStats}
            onSubmitAssessment={handleSubmitAssessment}
            onOpenProfileBadges={() => navigateToPage('profile')}
            defaultStudentName={userProfile.displayName}
            userRole={userProfile.role}
            isTeacher={isTeacher}
            selectedGrade={
              effectiveGradeFilter === 'all' ? 'class-1' : effectiveGradeFilter
            }
            onChangeGrade={handleChangeStudentGrade}
            gradeOptions={
              isTeacher ? STUDENT_CLASS_OPTIONS : filterGradeOptions
            }
            showGradeSelector={allowGradeFilter}
            teacherAssessments={teacherAssessments}
            onOpenCreateAssessment={() => {
              if (isTeacher) setIsCreateAssessmentOpen(true);
            }}
            activeTeacherName={teacherRoleConfig.teacherName}
            currentProfession={userProfile.currentProfession}
            previousProfession={userProfile.previousProfession}
            onOpenLesson={(lessonId) => {
              setActiveLessonId(lessonId);
              navigateToPage('classroom');
            }}
            onResetProgress={handleResetProgress}
          />
        )}

        {activePage === 'profile' && (
          <ProfilePage
            profile={userProfile}
            emailAccounts={emailAccounts}
            isSignedIn={Boolean(currentUser)}
            authReady={authReady}
            authBusy={authBusy}
            activeTeacherName={teacherRoleConfig.teacherName}
            assessmentResults={assessmentResults}
            courses={scopedCourses}
            allLessons={scopedLessons}
            getCourseStats={getCourseStats}
            claimedFreeCourse={claimedFreeCourse}
            onClaimFreeCourse={handleClaimFreeCourse}
            onOpenCourse={(courseId) => {
              setActiveCourseId(courseId);
              navigateToPage('classroom', { courseId, lessonId: '' });
            }}
            onOpenAssessment={() => navigateToPage('completion')}
            onSignIn={() => handleSignIn()}
            onSignOut={handleSignOut}
            onSaveProfile={handleSaveProfile}
            onAddEmail={handleAddEmail}
            onSetActiveEmail={handleSetActiveEmail}
            onDeleteEmail={handleDeleteEmail}
          />
        )}

        {activePage === 'teacher' && isTeacher && (
          <TeacherPage
            courses={courses}
            liveClasses={liveClasses}
            teacherAssessments={teacherAssessments}
            allVisibleLessons={allVisibleLessons}
            hiddenBuiltInIds={hiddenBuiltInIds}
            entries={studentDirectory}
            activeTeacherEmail={teacherRoleConfig.teacherEmail}
            activeTeacherName={teacherRoleConfig.teacherName}
            teacherEmails={teacherRoleConfig.teacherEmails}
            currentTeacherEmail={currentUser.email || ''}
            currentTeacherUid={currentUser.uid}
            onAddCoTeacher={handleAddCoTeacher}
            onRemoveCoTeacher={handleRemoveCoTeacher}
            onOpenCreateCourse={() => setIsCreateCourseOpen(true)}
            onOpenCreateLiveClass={() => setIsCreateLiveClassOpen(true)}
            onOpenCreateAssessment={() => setIsCreateAssessmentOpen(true)}
            onOpenUploadVideo={() => setIsUploadOpen(true)}
            onDeleteCourse={handleDeleteCourse}
            onDeleteLiveClass={handleDeleteLiveClass}
            onDeleteAssessment={handleDeleteAssessment}
            onRemoveLesson={handleRemoveLesson}
            onRestoreBuiltInLesson={handleRestoreBuiltInLesson}
          />
        )}
      </main>

      {isTeacher && (
        <>
          <UploadVideoModal
            isOpen={isUploadOpen}
            onClose={() => setIsUploadOpen(false)}
            isTeacher={isTeacher}
            activeCourseTitle={activeCourse.title}
            onUploadLesson={handleUploadLesson}
            onPublishUploadedVideoLesson={handlePublishUploadedVideoLesson}
            onPublishStreamLesson={handlePublishStreamLesson}
          />
          <CreateCourseModal
            isOpen={isCreateCourseOpen}
            onClose={() => setIsCreateCourseOpen(false)}
            onCreateCourse={handleCreateCourse}
          />
          <CreateLiveClassModal
            isOpen={isCreateLiveClassOpen}
            onClose={() => setIsCreateLiveClassOpen(false)}
            courses={courses}
            onCreateLiveClass={handleCreateLiveClass}
          />
          <CreateAssessmentModal
            isOpen={isCreateAssessmentOpen}
            onClose={() => setIsCreateAssessmentOpen(false)}
            courses={courses}
            onCreateAssessment={handleCreateAssessment}
          />
        </>
      )}

      <StudentClassPickerModal
        isOpen={Boolean(currentUser && !isTeacher && needsOnboardingClassSelection)}
        mode="onboarding"
        studentName={userProfile.displayName}
        initialGrade={userProfile.gradeLevel || 'class-10'}
        initialGoal={userProfile.learningGoal || 'studying_in_class'}
        busy={savingOnboardingGrade}
        onConfirmClass={async (chosenGrade, chosenGoal) => {
          if (!currentUser) return;
          setSavingOnboardingGrade(true);
          try {
            await updateUserGradeLevel(currentUser.uid, chosenGrade, chosenGoal);
            setUserProfile((prev) => ({
              ...prev,
              gradeLevel: chosenGrade,
              learningGoal: chosenGoal,
            }));
            setCatalogGradeFilter(chosenGrade);
            setNeedsOnboardingClassSelection(false);
            showNotice(
              `Saved ${formatGradeLevelLabel(chosenGrade)} (${formatLearningGoalLabel(chosenGoal)}). Courses and Daily Assessments are ready!`
            );
          } catch (err) {
            setSyncError(
              err instanceof Error
                ? err.message
                : 'Unable to save your selected class.'
            );
          } finally {
            setSavingOnboardingGrade(false);
          }
        }}
      />
    </div>
  );
}
