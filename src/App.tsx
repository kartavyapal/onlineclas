import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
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
  addEmailAccount,
  clearUserLessonProgress,
  createLiveClass,
  createPublishedCourse,
  deleteEmailAccount,
  deleteLiveClass,
  deletePublishedCourse,
  deletePublishedCourseModule,
  hasPendingLessonWrite,
  publishCourseModule,
  resetSyncSessionState,
  saveLessonProgress,
  setActiveEmailAccount,
  setBuiltInModuleHidden,
  StoredLessonRecord,
  subscribeToEmailAccounts,
  subscribeToHiddenBuiltIns,
  subscribeToLessonProgress,
  subscribeToLiveClasses,
  subscribeToPublishedCourseModules,
  subscribeToPublishedCourses,
  subscribeToStudentDirectory,
  subscribeToUserProfile,
  syncDirectoryCompletionCounts,
  syncUserProfile,
  updateCoursePricing,
  updateLiveClassDetails,
  updateUserProfileDetails,
  uploadTeacherVideoFile,
} from './services/courseSync';
import {
  AppPage,
  CourseLesson,
  CourseRecord,
  CurrencyCode,
  DEFAULT_COURSE_ID,
  EmailAccountRecord,
  formatPriceLabel,
  LiveClassRecord,
  LiveClassStatus,
  LiveClassStreamType,
  PublishedCourseModuleRecord,
  SOLE_TEACHER_NAME,
  StudentDirectoryRecord,
  UserProfileData,
} from './types/course';
import { INITIAL_LESSONS } from './data/initialCourse';
import { TopBar } from './components/TopBar';
import { CompletionGateSection } from './components/CompletionGateSection';
import { UploadVideoModal } from './components/UploadVideoModal';
import {
  CreateCourseModal,
  QueuedCourseModuleDraft,
} from './components/CreateCourseModal';
import { CreateLiveClassModal } from './components/CreateLiveClassModal';
import { CoursesPage } from './components/pages/CoursesPage';
import { LiveClassesPage } from './components/pages/LiveClassesPage';
import { ClassroomPage } from './components/pages/ClassroomPage';
import { ProfilePage } from './components/pages/ProfilePage';
import { TeacherPage } from './components/pages/TeacherPage';
import { buildAppPath, parseAppLocation } from './utils/urlRouting';

const STORAGE_KEY = 'luminacourse_progress_v2';
const GUEST_PROFILE_KEY = 'luminacourse_guest_profile_v1';
const GUEST_EMAILS_KEY = 'luminacourse_guest_emails_v1';

const DEFAULT_COURSE: CourseRecord = {
  courseId: DEFAULT_COURSE_ID,
  title: 'Systems & Science Video Lecture Course',
  track: 'Systems & Science Track',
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

export default function App() {
  const initialRoute = useMemo(() => parseAppLocation(), []);
  const [activePage, setActivePage] = useState<AppPage>(initialRoute.page);
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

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

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressMapRef = useRef(progressMap);
  progressMapRef.current = progressMap;
  const lastSyncedCountsRef = useRef<{
    uid: string;
    completed: number;
    total: number;
  } | null>(null);

  const isTeacher = Boolean(currentUser && userProfile.role === 'teacher');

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
    if (activePage === 'teacher' && !isTeacher) {
      setActivePage('courses');
    }
  }, [activePage, isTeacher]);

  // Merge DEFAULT_COURSE with any Firestore pricing override for default-systems-track
  const courses = useMemo<CourseRecord[]>(() => {
    const defaultOverride = publishedCourses.find(
      (c) => c.courseId === DEFAULT_COURSE_ID
    );
    const mergedDefault: CourseRecord = defaultOverride
      ? {
          ...DEFAULT_COURSE,
          price: defaultOverride.price,
          currency: defaultOverride.currency,
          isDefault: true,
        }
      : DEFAULT_COURSE;

    const others = publishedCourses.filter(
      (c) => c.courseId !== DEFAULT_COURSE_ID
    );
    return [mergedDefault, ...others];
  }, [publishedCourses]);

  useEffect(() => {
    if (!courses.some((c) => c.courseId === activeCourseId)) {
      setActiveCourseId(DEFAULT_COURSE_ID);
    }
  }, [courses, activeCourseId]);

  const activeCourse =
    courses.find((c) => c.courseId === activeCourseId) || courses[0];

  const allVisibleLessons = useMemo<CourseLesson[]>(() => {
    const hiddenSet = new Set(hiddenBuiltInIds);
    const list: CourseLesson[] = [];

    for (const base of INITIAL_LESSONS) {
      if (hiddenSet.has(base.id)) continue;
      const prog = progressMap[base.id];
      list.push({
        ...base,
        courseId: DEFAULT_COURSE_ID,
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

  const lessons = useMemo<CourseLesson[]>(() => {
    const scoped = allVisibleLessons.filter(
      (l) => (l.courseId || DEFAULT_COURSE_ID) === activeCourseId
    );
    return scoped.map((l, idx) => ({
      ...l,
      order: idx + 1,
    }));
  }, [allVisibleLessons, activeCourseId]);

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

  // Firebase Authentication State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setAuthReady(true);
      setSyncError(null);
      lastSyncedCountsRef.current = null;

      if (user) {
        try {
          const allLessons = latestAllLessonsRef.current;
          const completed = allLessons.filter((l) => l.completed).length;
          const synced = await syncUserProfile(
            user,
            completed,
            Math.max(1, allLessons.length)
          );
          setUserProfile(synced);
        } catch (err) {
          console.error('Failed to sync profile:', err);
          setSyncError(
            err instanceof Error
              ? err.message
              : 'Unable to sync user profile with database.'
          );
        }
      } else {
        resetSyncSessionState();
        setPublishedCourses([]);
        setPublishedModules([]);
        setLiveClasses([]);
        setHiddenBuiltInIds([]);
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
        setUserProfile(loadGuestProfile());
        setEmailAccounts(loadGuestEmails());
        setStudentDirectory([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Firestore Profile, Emails, Courses, Published Modules, Live Classes & Settings Listeners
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

    const unsubCourses = subscribeToPublishedCourses(
      (courseList) => setPublishedCourses(courseList),
      (err) => setSyncError(err.message)
    );

    const unsubModules = subscribeToPublishedCourseModules(
      (modules) => setPublishedModules(modules),
      (err) => setSyncError(err.message)
    );

    const unsubLive = subscribeToLiveClasses(
      (classes) => setLiveClasses(classes),
      (err) => setSyncError(err.message)
    );

    const unsubHidden = subscribeToHiddenBuiltIns(
      (ids) => setHiddenBuiltInIds(ids),
      (err) => setSyncError(err.message)
    );

    return () => {
      unsubProfile();
      unsubEmails();
      unsubCourses();
      unsubModules();
      unsubLive();
      unsubHidden();
    };
  }, [authReady, currentUser]);

  // Firestore Teacher Directory Listener (ONLY for sole teacher Kartavya Pal)
  useEffect(() => {
    if (!authReady || !currentUser || userProfile.role !== 'teacher') {
      setStudentDirectory([]);
      return;
    }

    const unsubDirectory = subscribeToStudentDirectory(
      (entries) => setStudentDirectory(entries),
      (err) => setSyncError(err.message)
    );

    return () => unsubDirectory();
  }, [authReady, currentUser, userProfile.role]);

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
    if (!authReady || !currentUser) return;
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
    syncDirectoryCompletionCounts(currentUser.uid, completed, total).catch(
      (err) => {
        console.error('Failed to sync directory counts:', err);
      }
    );
  }, [authReady, currentUser, allVisibleLessons]);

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

  const handleSignIn = async () => {
    setAuthBusy(true);
    setAuthError(null);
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
        setAuthError(
          'Your browser blocked the Google sign-in popup. Please allow popups for this site or open the app in a new tab and try again.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'This preview domain is not yet authorized in Firebase Auth. Open the app via the official Development/Shared App URL or add this domain in Firebase Console > Authentication > Settings > Authorized domains.'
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
  }) => {
    if (currentUser) {
      const completed = allVisibleLessons.filter((l) => l.completed).length;
      await updateUserProfileDetails(
        currentUser,
        updates,
        completed,
        Math.max(1, allVisibleLessons.length)
      );
      setUserProfile((prev) => ({
        ...prev,
        displayName: updates.displayName,
        currentProfession: updates.currentProfession,
        previousProfession: updates.previousProfession,
      }));
    } else {
      const nextProfile: UserProfileData = {
        ...userProfile,
        displayName: updates.displayName,
        currentProfession: updates.currentProfession,
        previousProfession: updates.previousProfession,
        role: 'student',
      };
      setUserProfile(nextProfile);
      try {
        localStorage.setItem(GUEST_PROFILE_KEY, JSON.stringify(nextProfile));
      } catch {
        // Ignore storage quota issues
      }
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
    if (lesson.isCustomUpload) {
      setLocalUploads((prev) => prev.filter((item) => item.id !== lesson.id));
      showNotice(`Deleted module "${lesson.title}".`);
      return;
    }

    if (!currentUser || !isTeacher) {
      setSyncError(
        `Only the course teacher (${SOLE_TEACHER_NAME}) can delete published course modules.`
      );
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

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <TopBar
        activePage={activePage}
        onNavigatePage={navigateToPage}
        onOpenUpload={() => setIsUploadOpen(true)}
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
                  ? `Teacher (${SOLE_TEACHER_NAME})`
                  : 'Student'}
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-600">
                {userProfile.currentProfession}
              </span>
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
                  onClick={handleSignIn}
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
            courses={courses}
            activeCourse={activeCourse}
            activeCourseLessons={lessons}
            getCourseStats={getCourseStats}
            isTeacher={isTeacher}
            onSelectCourse={(courseId) => setActiveCourseId(courseId)}
            onSelectCourseAndOpenClassroom={(courseId) => {
              setActiveCourseId(courseId);
              navigateToPage('classroom', { courseId, lessonId: '' });
            }}
            onOpenLessonInClassroom={(lessonId) => {
              setActiveLessonId(lessonId);
              navigateToPage('classroom', {
                courseId: activeCourseId,
                lessonId,
              });
            }}
            onOpenCreateCourse={() => setIsCreateCourseOpen(true)}
            onOpenUploadVideo={() => setIsUploadOpen(true)}
            onOpenLiveClasses={() => navigateToPage('live')}
            onUpdateCoursePrice={handleUpdateCoursePrice}
            onDeleteCourse={handleDeleteCourse}
            onRemoveLesson={handleRemoveLesson}
          />
        )}

        {activePage === 'live' && (
          <LiveClassesPage
            liveClasses={liveClasses}
            courses={courses}
            selectedClassId={activeLiveClassId}
            onSelectClass={(classId) => {
              setActiveLiveClassId(classId);
              navigateToPage('live', { liveClassId: classId, skipScroll: true });
            }}
            isTeacher={isTeacher}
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
            courses={courses}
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
                courseId: activeCourseId,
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
            onRemoveLesson={handleRemoveLesson}
            onBackToCourses={() => navigateToPage('courses')}
            onOpenCompletion={() => navigateToPage('completion')}
            onOpenUploadVideo={() => setIsUploadOpen(true)}
            onOpenCreateCourse={() => setIsCreateCourseOpen(true)}
          />
        )}

        {activePage === 'completion' && (
          <CompletionGateSection
            courseTitle={activeCourse.title}
            courseTrack={activeCourse.track}
            courses={courses}
            activeCourseId={activeCourse.courseId}
            onSelectCourse={(courseId) => setActiveCourseId(courseId)}
            lessons={lessons}
            watchedPercentMap={watchedPercentMap}
            defaultStudentName={userProfile.displayName}
            userRole={userProfile.role}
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
            onSignIn={handleSignIn}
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
            allVisibleLessons={allVisibleLessons}
            hiddenBuiltInIds={hiddenBuiltInIds}
            entries={studentDirectory}
            onOpenCreateCourse={() => setIsCreateCourseOpen(true)}
            onOpenCreateLiveClass={() => setIsCreateLiveClassOpen(true)}
            onOpenUploadVideo={() => setIsUploadOpen(true)}
            onDeleteCourse={handleDeleteCourse}
            onDeleteLiveClass={handleDeleteLiveClass}
            onRemoveLesson={handleRemoveLesson}
            onRestoreBuiltInLesson={handleRestoreBuiltInLesson}
          />
        )}
      </main>

      <UploadVideoModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        isTeacher={isTeacher}
        activeCourseTitle={activeCourse.title}
        onUploadLesson={handleUploadLesson}
        onPublishUploadedVideoLesson={handlePublishUploadedVideoLesson}
        onPublishStreamLesson={handlePublishStreamLesson}
      />

      {isTeacher && (
        <>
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
        </>
      )}
    </div>
  );
}
