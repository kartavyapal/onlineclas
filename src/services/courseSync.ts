import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  AssessmentFrequency,
  AssessmentQuestionItem,
  CERTIFICATE_MIN_PASS_PCT,
  ClaimedFreeCourseReward,
  ClassAssessmentRecord,
  CourseLesson,
  CoursePurchaseMethod,
  CoursePurchaseRecord,
  CoursePurchaseStatus,
  CourseRecord,
  CurrencyCode,
  DEFAULT_COURSE_ID,
  EmailAccountRecord,
  GradeLevel,
  LearningGoal,
  LectureLanguageMode,
  LiveClassRecord,
  LiveClassStatus,
  LiveClassStreamType,
  PublishedCourseModuleRecord,
  sanitizeGradeLevel,
  sanitizeLearningGoal,
  sanitizeLectureLanguage,
  SOLE_TEACHER_EMAIL,
  SOLE_TEACHER_NAME,
  StudentDirectoryRecord,
  TeacherPaymentConfig,
  TeacherRoleConfig,
  TestSubmissionRecord,
  TestSubmissionType,
  UserProfileData,
  UserRole,
  VideoCutSegment,
} from '../types/course';
import { AssessmentResultRecord } from '../data/achievementBadges';
import { isValidUpiIdFormat } from '../utils/badgeUnlockCode';
import { sanitizeCutSegments } from '../utils/videoTrim';

export interface StoredLessonRecord {
  lessonId: string;
  lessonTitle: string;
  isCustomUpload: boolean;
  personalNotes: string;
  completed: boolean;
  moduleTestScore?: number;
  moduleTestTotal?: number;
  moduleTestPct?: number;
  moduleTestPassed?: boolean;
  moduleTestSubmittedAt?: string;
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 128);
  return cleaned || 'item';
}

function sanitizePrice(raw: number): number {
  if (typeof raw !== 'number' || Number.isNaN(raw) || raw < 0) return 0;
  return Math.min(1000000, Math.round(raw * 100) / 100);
}

function sanitizeCurrency(raw: string | undefined): CurrencyCode {
  if (raw === 'USD' || raw === 'EUR' || raw === 'INR') return raw;
  return 'INR';
}

let cachedActiveTeacherEmails: string[] = [SOLE_TEACHER_EMAIL];

export function normalizeTeacherEmails(rawList?: unknown): string[] {
  const set = new Set<string>([SOLE_TEACHER_EMAIL]);
  if (Array.isArray(rawList)) {
    for (const item of rawList) {
      if (typeof item === 'string') {
        const cleaned = item.trim().toLowerCase().slice(0, 254);
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
          set.add(cleaned);
        }
      }
      if (set.size >= 25) break;
    }
  }
  return Array.from(set);
}

export function resolveUserRole(
  email: string | null | undefined,
  activeTeachers: string | string[] = cachedActiveTeacherEmails,
  emailVerified = false
): UserRole {
  if (!emailVerified) return 'student';
  const normalized = (email || '').trim().toLowerCase();
  if (!normalized) return 'student';
  if (normalized === SOLE_TEACHER_EMAIL) return 'teacher';
  if (Array.isArray(activeTeachers)) {
    return activeTeachers.some(
      (item) => item.trim().toLowerCase() === normalized
    )
      ? 'teacher'
      : 'student';
  }
  return activeTeachers.trim().toLowerCase() === normalized
    ? 'teacher'
    : 'student';
}

const writeQueues = new Map<string, Promise<void>>();
const pendingCounts = new Map<string, number>();
const knownExistingDocs = new Set<string>();

export function resetSyncSessionState(): void {
  writeQueues.clear();
  pendingCounts.clear();
  knownExistingDocs.clear();
  cachedActiveTeacherEmails = [SOLE_TEACHER_EMAIL];
}

export function hasPendingLessonWrite(
  uidRaw: string,
  lessonIdRaw: string
): boolean {
  const key = `${sanitizeId(uidRaw)}/${sanitizeId(lessonIdRaw)}`;
  return (pendingCounts.get(key) || 0) > 0;
}

export interface SyncUserProfileResult {
  profile: UserProfileData;
  isNewProfile: boolean;
}

export async function syncUserProfile(
  user: User,
  completedModules = 0,
  totalModules = 2,
  activeTeachers: string | string[] = cachedActiveTeacherEmails,
  preferredGradeLevel?: GradeLevel,
  preferredLearningGoal?: LearningGoal,
  preferredDisplayName?: string
): Promise<SyncUserProfileResult> {
  const uid = sanitizeId(user.uid);
  const teacherRoleRef = doc(db, 'courseSettings', 'teacherRole');
  let teacherRoleSnap: Awaited<ReturnType<typeof getDoc>> | null = null;
  let resolvedTeacherEmails = Array.isArray(activeTeachers)
    ? normalizeTeacherEmails(activeTeachers)
    : normalizeTeacherEmails([activeTeachers]);

  try {
    teacherRoleSnap = await getDoc(teacherRoleRef);
    if (teacherRoleSnap.exists()) {
      const data = teacherRoleSnap.data() as Record<string, unknown>;
      if (Array.isArray(data.teacherEmails)) {
        resolvedTeacherEmails = normalizeTeacherEmails(data.teacherEmails);
      }
    }
  } catch {
    // Fallback to passed list if teacherRole doc cannot be read yet
  }
  cachedActiveTeacherEmails = resolvedTeacherEmails;

  const role = resolveUserRole(
    user.email,
    resolvedTeacherEmails,
    Boolean(user.emailVerified)
  );
  const profilePath = `users/${uid}/private/profile`;
  const dirPath = `studentDirectory/${uid}`;
  const profileRef = doc(db, 'users', uid, 'private', 'profile');
  const dirRef = doc(db, 'studentDirectory', uid);

  const displayName = (
    preferredDisplayName?.trim() ||
    user.displayName ||
    user.email?.split('@')[0] ||
    (role === 'teacher' ? 'Kartavya Pal' : 'Student')
  ).slice(0, 120);
  const email = (user.email || 'unknown@example.com').slice(0, 254);
  const photoUrl = (user.photoURL || '').slice(0, 1000);

  const defaultCurrent =
    role === 'teacher' ? 'Course Teacher & Educator' : 'Student';
  const defaultPrevious =
    role === 'teacher' ? 'Academic Researcher' : 'High School / Fresher';

  const hasExplicitStudentGrade =
    role === 'student' &&
    Boolean(preferredGradeLevel && preferredGradeLevel !== 'all');
  const sanitizedPreferred = hasExplicitStudentGrade
    ? sanitizeGradeLevel(preferredGradeLevel)
    : undefined;
  const sanitizedPreferredGoal =
    role === 'student'
      ? sanitizeLearningGoal(preferredLearningGoal)
      : undefined;

  try {
    const snap = await getDoc(profileRef);
    const isNewProfile = !snap.exists();
    let currentProfession = defaultCurrent;
    let previousProfession = defaultPrevious;
    let savedDisplayName = displayName;
    let gradeLevel: GradeLevel =
      role === 'teacher'
        ? 'all'
        : sanitizedPreferred || 'class-10';
    let learningGoal: LearningGoal | undefined =
      role === 'student'
        ? sanitizedPreferredGoal || 'studying_in_class'
        : undefined;

    if (isNewProfile) {
      await setDoc(profileRef, {
        uid,
        displayName,
        email,
        role,
        currentProfession,
        previousProfession,
        gradeLevel,
        ...(learningGoal ? { learningGoal } : {}),
        ...(photoUrl ? { photoUrl } : {}),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const existingData = snap.data();
      currentProfession =
        typeof existingData.currentProfession === 'string' &&
        existingData.currentProfession.trim()
          ? existingData.currentProfession.slice(0, 100)
          : defaultCurrent;
      previousProfession =
        typeof existingData.previousProfession === 'string' &&
        existingData.previousProfession.trim()
          ? existingData.previousProfession.slice(0, 100)
          : defaultPrevious;
      savedDisplayName =
        typeof existingData.displayName === 'string' &&
        existingData.displayName.trim()
          ? existingData.displayName.slice(0, 120)
          : displayName;
      gradeLevel =
        sanitizedPreferred ||
        (typeof existingData.gradeLevel === 'string'
          ? sanitizeGradeLevel(existingData.gradeLevel)
          : role === 'teacher'
          ? 'all'
          : 'class-10');
      learningGoal =
        role === 'student'
          ? sanitizedPreferredGoal ||
            sanitizeLearningGoal(existingData.learningGoal) ||
            'studying_in_class'
          : undefined;
      const existingLang =
        typeof existingData.preferredLanguage === 'string'
          ? sanitizeLectureLanguage(existingData.preferredLanguage)
          : undefined;

      await updateDoc(profileRef, {
        displayName: savedDisplayName,
        email,
        role,
        currentProfession,
        previousProfession,
        gradeLevel,
        ...(learningGoal ? { learningGoal } : {}),
        ...(existingLang ? { preferredLanguage: existingLang } : {}),
        ...(photoUrl ? { photoUrl } : {}),
        ...(!existingData.createdAt ? { createdAt: serverTimestamp() } : {}),
        updatedAt: serverTimestamp(),
      });
    }

    try {
      const dirSnap = await getDoc(dirRef);
      if (!dirSnap.exists()) {
        await setDoc(dirRef, {
          uid,
          displayName: savedDisplayName,
          role,
          currentProfession,
          previousProfession,
          gradeLevel,
          ...(learningGoal ? { learningGoal } : {}),
          completedModules: Math.max(0, Math.min(5000, completedModules)),
          totalModules: Math.max(1, Math.min(5000, totalModules)),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        const existingDir = dirSnap.data();
        await updateDoc(dirRef, {
          displayName: savedDisplayName,
          role,
          currentProfession,
          previousProfession,
          gradeLevel,
          ...(learningGoal ? { learningGoal } : {}),
          completedModules: Math.max(0, Math.min(5000, completedModules)),
          totalModules: Math.max(1, Math.min(5000, totalModules)),
          ...(!existingDir.createdAt ? { createdAt: serverTimestamp() } : {}),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (dirErr) {
      handleFirestoreError(dirErr, OperationType.WRITE, dirPath);
    }

    if (role === 'teacher') {
      const existingData = teacherRoleSnap?.exists()
        ? (teacherRoleSnap.data() as Record<string, unknown>)
        : null;
      const needsTeacherRoleBootstrap =
        !existingData ||
        existingData.teacherEmail !== SOLE_TEACHER_EMAIL ||
        !Array.isArray(existingData.teacherEmails) ||
        !existingData.teacherEmails.includes(SOLE_TEACHER_EMAIL);
      if (needsTeacherRoleBootstrap) {
        setDoc(teacherRoleRef, {
          teacherEmail: SOLE_TEACHER_EMAIL,
          teacherName: SOLE_TEACHER_NAME,
          previousTeacherEmail: SOLE_TEACHER_EMAIL,
          teacherEmails: resolvedTeacherEmails,
          updatedBy: uid,
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    }

    return {
      isNewProfile,
      profile: {
        uid,
        displayName: savedDisplayName,
        email,
        role,
        currentProfession,
        previousProfession,
        gradeLevel,
        learningGoal,
        preferredLanguage:
          !isNewProfile && typeof snap.data()?.preferredLanguage === 'string'
            ? sanitizeLectureLanguage(snap.data()?.preferredLanguage)
            : undefined,
        photoUrl: photoUrl || undefined,
      },
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, profilePath);
  }
}

export async function updateUserProfileDetails(
  user: User,
  updates: {
    displayName: string;
    currentProfession: string;
    previousProfession: string;
    gradeLevel?: GradeLevel;
    learningGoal?: LearningGoal;
    preferredLanguage?: LectureLanguageMode;
  },
  completedModules: number,
  totalModules: number,
  activeTeachers: string | string[] = cachedActiveTeacherEmails
): Promise<void> {
  const uid = sanitizeId(user.uid);
  const role = resolveUserRole(
    user.email,
    activeTeachers,
    Boolean(user.emailVerified)
  );
  const profilePath = `users/${uid}/private/profile`;
  const dirPath = `studentDirectory/${uid}`;

  const displayName = updates.displayName.trim().slice(0, 120) || 'Student';
  const currentProfession =
    updates.currentProfession.trim().slice(0, 100) || 'Student';
  const previousProfession =
    updates.previousProfession.trim().slice(0, 100) || 'Fresher / None';
  const gradeLevel = sanitizeGradeLevel(updates.gradeLevel || 'class-10');
  const learningGoal =
    role === 'student' ? sanitizeLearningGoal(updates.learningGoal) : undefined;
  const preferredLanguage = updates.preferredLanguage
    ? sanitizeLectureLanguage(updates.preferredLanguage)
    : undefined;
  const email = (user.email || 'unknown@example.com').slice(0, 254);

  try {
    const profileRef = doc(db, 'users', uid, 'private', 'profile');
    const snap = await getDoc(profileRef);
    if (!snap.exists()) {
      await setDoc(profileRef, {
        uid,
        displayName,
        email,
        role,
        currentProfession,
        previousProfession,
        gradeLevel,
        ...(learningGoal ? { learningGoal } : {}),
        ...(preferredLanguage ? { preferredLanguage } : {}),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(profileRef, {
        displayName,
        role,
        currentProfession,
        previousProfession,
        gradeLevel,
        ...(learningGoal ? { learningGoal } : {}),
        ...(preferredLanguage ? { preferredLanguage } : {}),
        ...(!snap.data().createdAt ? { createdAt: serverTimestamp() } : {}),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, profilePath);
  }

  try {
    const dirRef = doc(db, 'studentDirectory', uid);
    const dirSnap = await getDoc(dirRef);
    if (!dirSnap.exists()) {
      await setDoc(dirRef, {
        uid,
        displayName,
        role,
        currentProfession,
        previousProfession,
        gradeLevel,
        ...(learningGoal ? { learningGoal } : {}),
        completedModules: Math.max(0, Math.min(5000, completedModules)),
        totalModules: Math.max(1, Math.min(5000, totalModules)),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(dirRef, {
        displayName,
        role,
        currentProfession,
        previousProfession,
        gradeLevel,
        ...(learningGoal ? { learningGoal } : {}),
        completedModules: Math.max(0, Math.min(5000, Math.round(completedModules))),
        totalModules: Math.max(1, Math.min(5000, Math.round(totalModules))),
        ...(!dirSnap.data().createdAt ? { createdAt: serverTimestamp() } : {}),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, dirPath);
  }
}

export async function updateUserGradeLevel(
  uidRaw: string,
  gradeLevelRaw: GradeLevel,
  learningGoalRaw?: LearningGoal
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  const gradeLevel = sanitizeGradeLevel(gradeLevelRaw);
  const learningGoal = sanitizeLearningGoal(learningGoalRaw);
  const expectedRole = resolveUserRole(
    auth.currentUser?.email,
    cachedActiveTeacherEmails,
    Boolean(auth.currentUser?.emailVerified)
  );
  const profilePath = `users/${uid}/private/profile`;
  const dirPath = `studentDirectory/${uid}`;

  try {
    const profileRef = doc(db, 'users', uid, 'private', 'profile');
    const snap = await getDoc(profileRef);
    if (snap.exists()) {
      const existing = snap.data();
      await updateDoc(profileRef, {
        ...(existing.role !== expectedRole ? { role: expectedRole } : {}),
        gradeLevel,
        ...(learningGoal ? { learningGoal } : {}),
        ...(!existing.createdAt ? { createdAt: serverTimestamp() } : {}),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, profilePath);
  }

  try {
    const dirRef = doc(db, 'studentDirectory', uid);
    const dirSnap = await getDoc(dirRef);
    if (dirSnap.exists()) {
      const existingDir = dirSnap.data();
      await updateDoc(dirRef, {
        ...(existingDir.role !== expectedRole ? { role: expectedRole } : {}),
        gradeLevel,
        ...(learningGoal ? { learningGoal } : {}),
        ...(!existingDir.createdAt ? { createdAt: serverTimestamp() } : {}),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, dirPath);
  }
}

export async function updateUserPreferredLanguage(
  uidRaw: string,
  languageRaw: LectureLanguageMode
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  const preferredLanguage = sanitizeLectureLanguage(languageRaw);
  const profilePath = `users/${uid}/private/profile`;
  try {
    const profileRef = doc(db, 'users', uid, 'private', 'profile');
    const snap = await getDoc(profileRef);
    if (snap.exists()) {
      const existing = snap.data();
      await updateDoc(profileRef, {
        preferredLanguage,
        ...(!existing.createdAt ? { createdAt: serverTimestamp() } : {}),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, profilePath);
  }
}

export async function syncDirectoryCompletionCounts(
  uidRaw: string,
  completedModules: number,
  totalModules: number,
  expectedRole?: UserRole
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  const dirRef = doc(db, 'studentDirectory', uid);
  const resolvedRole =
    expectedRole ||
    resolveUserRole(
      auth.currentUser?.email,
      cachedActiveTeacherEmails,
      Boolean(auth.currentUser?.emailVerified)
    );
  try {
    const snap = await getDoc(dirRef);
    if (snap.exists()) {
      const existing = snap.data();
      const hasValidLearningGoal =
        existing.learningGoal === 'studying_in_class' ||
        existing.learningGoal === 'backup' ||
        existing.learningGoal === 'adult_science';
      await updateDoc(dirRef, {
        ...(existing.role !== resolvedRole ? { role: resolvedRole } : {}),
        ...(!existing.createdAt ? { createdAt: serverTimestamp() } : {}),
        ...(typeof existing.displayName !== 'string' || !existing.displayName.trim()
          ? { displayName: resolvedRole === 'teacher' ? SOLE_TEACHER_NAME : 'Student' }
          : {}),
        ...(typeof existing.currentProfession !== 'string' || !existing.currentProfession.trim()
          ? {
              currentProfession:
                resolvedRole === 'teacher' ? 'Course Teacher & Educator' : 'Student',
            }
          : {}),
        ...(typeof existing.previousProfession !== 'string' || !existing.previousProfession.trim()
          ? {
              previousProfession:
                resolvedRole === 'teacher'
                  ? 'Academic Researcher'
                  : 'High School / Fresher',
            }
          : {}),
        ...('learningGoal' in existing && !hasValidLearningGoal
          ? { learningGoal: deleteField() }
          : {}),
        completedModules: Math.max(0, Math.min(5000, Math.round(completedModules))),
        totalModules: Math.max(1, Math.min(5000, Math.round(totalModules))),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `studentDirectory/${uid}`);
  }
}

export function subscribeToUserProfile(
  uidRaw: string,
  onUpdate: (profile: UserProfileData | null) => void,
  onError: (err: Error) => void
): () => void {
  const uid = sanitizeId(uidRaw);
  const path = `users/${uid}/private/profile`;
  return onSnapshot(
    doc(db, 'users', uid, 'private', 'profile'),
    (snap) => {
      if (!snap.exists()) {
        onUpdate(null);
        return;
      }
      const d = snap.data();
      onUpdate({
        uid: String(d.uid || uid),
        displayName: String(d.displayName || 'Student'),
        email: String(d.email || ''),
        role: d.role === 'teacher' ? 'teacher' : 'student',
        currentProfession: String(d.currentProfession || 'Student'),
        previousProfession: String(d.previousProfession || 'Fresher / None'),
        gradeLevel:
          typeof d.gradeLevel === 'string'
            ? sanitizeGradeLevel(d.gradeLevel)
            : d.role === 'teacher'
            ? 'all'
            : 'class-10',
        learningGoal: sanitizeLearningGoal(d.learningGoal),
        preferredLanguage:
          typeof d.preferredLanguage === 'string'
            ? sanitizeLectureLanguage(d.preferredLanguage)
            : undefined,
        photoUrl: typeof d.photoUrl === 'string' ? d.photoUrl : undefined,
      });
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeToEmailAccounts(
  uidRaw: string,
  onUpdate: (emails: EmailAccountRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const uid = sanitizeId(uidRaw);
  const path = `users/${uid}/emailAccounts`;
  const q = query(
    collection(db, 'users', uid, 'emailAccounts'),
    where('userId', '==', uid)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: EmailAccountRecord[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          emailId: String(d.emailId || docSnap.id),
          email: String(d.email || ''),
          label: String(d.label || 'Alternate'),
          isActiveContact: Boolean(d.isActiveContact),
        });
      });
      onUpdate(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function addEmailAccount(
  uidRaw: string,
  emailRaw: string,
  labelRaw: string,
  existingEmails: EmailAccountRecord[],
  setAsActive = false
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  const email = emailRaw.trim().toLowerCase().slice(0, 254);
  const label = labelRaw.trim().slice(0, 40) || 'Alternate';
  const emailId = sanitizeId(
    `em_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
  );
  const path = `users/${uid}/emailAccounts/${emailId}`;

  try {
    if (setAsActive) {
      for (const existingItem of existingEmails) {
        if (existingItem.isActiveContact) {
          await updateDoc(
            doc(
              db,
              'users',
              uid,
              'emailAccounts',
              sanitizeId(existingItem.emailId)
            ),
            {
              isActiveContact: false,
              updatedAt: serverTimestamp(),
            }
          );
        }
      }
    }

    await setDoc(doc(db, 'users', uid, 'emailAccounts', emailId), {
      userId: uid,
      emailId,
      email,
      label,
      isActiveContact: Boolean(setAsActive),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function setActiveEmailAccount(
  uidRaw: string,
  targetEmailIdRaw: string,
  existingEmails: EmailAccountRecord[]
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  const targetId = sanitizeId(targetEmailIdRaw);
  const path = `users/${uid}/emailAccounts/${targetId}`;

  try {
    for (const item of existingEmails) {
      const id = sanitizeId(item.emailId);
      const shouldBeActive = id === targetId;
      if (item.isActiveContact !== shouldBeActive) {
        await updateDoc(doc(db, 'users', uid, 'emailAccounts', id), {
          isActiveContact: shouldBeActive,
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteEmailAccount(
  uidRaw: string,
  emailIdRaw: string
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  const emailId = sanitizeId(emailIdRaw);
  const path = `users/${uid}/emailAccounts/${emailId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'emailAccounts', emailId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export function subscribeToStudentDirectory(
  onUpdate: (entries: StudentDirectoryRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'studentDirectory';
  return onSnapshot(
    collection(db, 'studentDirectory'),
    (snapshot) => {
      const list: StudentDirectoryRecord[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const rawCreated = d.createdAt as { toDate?: () => Date } | string | undefined;
        const rawUpdated = d.updatedAt as { toDate?: () => Date } | string | undefined;
        const createdAt =
          typeof rawCreated === 'string'
            ? rawCreated
            : rawCreated?.toDate?.()?.toISOString?.();
        const updatedAt =
          typeof rawUpdated === 'string'
            ? rawUpdated
            : rawUpdated?.toDate?.()?.toISOString?.();
        list.push({
          uid: String(d.uid || docSnap.id),
          displayName: String(d.displayName || 'Student'),
          role: d.role === 'teacher' ? 'teacher' : 'student',
          currentProfession: String(d.currentProfession || 'Student'),
          previousProfession: String(d.previousProfession || 'Fresher / None'),
          gradeLevel:
            typeof d.gradeLevel === 'string'
              ? sanitizeGradeLevel(d.gradeLevel)
              : undefined,
          learningGoal: sanitizeLearningGoal(d.learningGoal),
          completedModules: Number(d.completedModules || 0),
          totalModules: Number(d.totalModules || 2),
          createdAt,
          updatedAt,
        });
      });
      onUpdate(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeToLessonProgress(
  uidRaw: string,
  onUpdate: (records: Record<string, StoredLessonRecord>) => void,
  onError: (err: Error) => void
): () => void {
  const uid = sanitizeId(uidRaw);
  const path = `users/${uid}/lessonProgress`;
  const q = query(
    collection(db, 'users', uid, 'lessonProgress'),
    where('userId', '==', uid)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const mapped: Record<string, StoredLessonRecord> = {};
      snapshot.forEach((docSnap) => {
        if (
          docSnap.id.startsWith('assessment_') ||
          docSnap.id.startsWith('reward_')
        ) {
          return;
        }
        knownExistingDocs.add(`${uid}/${docSnap.id}`);
        const d = docSnap.data();
        const ans = (
          d.answers && typeof d.answers === 'object' ? d.answers : {}
        ) as Record<string, unknown>;
        const moduleTestScore =
          typeof ans.moduleTestScore === 'number'
            ? Math.trunc(ans.moduleTestScore)
            : undefined;
        const moduleTestTotal =
          typeof ans.moduleTestTotal === 'number'
            ? Math.trunc(ans.moduleTestTotal)
            : undefined;
        const moduleTestPct =
          typeof ans.moduleTestPct === 'number'
            ? Math.trunc(ans.moduleTestPct)
            : undefined;
        const moduleTestPassed =
          typeof ans.moduleTestPassed === 'boolean'
            ? ans.moduleTestPassed
            : typeof moduleTestPct === 'number'
            ? moduleTestPct >= CERTIFICATE_MIN_PASS_PCT
            : undefined;
        const moduleTestSubmittedAt =
          typeof ans.moduleTestSubmittedAt === 'string'
            ? ans.moduleTestSubmittedAt
            : undefined;

        mapped[docSnap.id] = {
          lessonId: String(d.lessonId || docSnap.id),
          lessonTitle: String(d.lessonTitle || ''),
          isCustomUpload: Boolean(d.isCustomUpload),
          personalNotes:
            typeof d.personalNotes === 'string' ? d.personalNotes : '',
          completed: Boolean(d.passed),
          moduleTestScore,
          moduleTestTotal,
          moduleTestPct,
          moduleTestPassed,
          moduleTestSubmittedAt,
        };
      });
      onUpdate(mapped);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function saveLessonProgress(
  uidRaw: string,
  lesson: CourseLesson
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  const lessonId = sanitizeId(lesson.id);
  const key = `${uid}/${lessonId}`;
  const path = `users/${uid}/lessonProgress/${lessonId}`;

  const safeNotes = (lesson.personalNotes || '').slice(0, 10000);
  const completed = Boolean(lesson.completed);

  const answersPayload: Record<string, unknown> = {};
  if (typeof lesson.moduleTestScore === 'number') {
    answersPayload.moduleTestScore = Math.max(
      0,
      Math.min(50, Math.trunc(lesson.moduleTestScore))
    );
  }
  if (typeof lesson.moduleTestTotal === 'number') {
    answersPayload.moduleTestTotal = Math.max(
      1,
      Math.min(50, Math.trunc(lesson.moduleTestTotal))
    );
  }
  if (typeof lesson.moduleTestPct === 'number') {
    answersPayload.moduleTestPct = Math.max(
      0,
      Math.min(100, Math.trunc(lesson.moduleTestPct))
    );
  }
  if (typeof lesson.moduleTestPassed === 'boolean') {
    answersPayload.moduleTestPassed = lesson.moduleTestPassed;
  }
  if (
    typeof lesson.moduleTestSubmittedAt === 'string' &&
    lesson.moduleTestSubmittedAt.trim()
  ) {
    answersPayload.moduleTestSubmittedAt = lesson.moduleTestSubmittedAt.slice(
      0,
      60
    );
  }

  const safeScore =
    typeof lesson.moduleTestScore === 'number'
      ? Math.max(0, Math.min(50, Math.trunc(lesson.moduleTestScore)))
      : completed
      ? 1
      : 0;
  const safeTotal =
    typeof lesson.moduleTestTotal === 'number'
      ? Math.max(1, Math.min(50, Math.trunc(lesson.moduleTestTotal)))
      : 1;

  pendingCounts.set(key, (pendingCounts.get(key) || 0) + 1);

  const prevPromise = writeQueues.get(key) || Promise.resolve();
  const nextPromise = prevPromise
    .catch(() => {})
    .then(async () => {
      const ref = doc(db, 'users', uid, 'lessonProgress', lessonId);
      try {
        let exists = knownExistingDocs.has(key);
        let existingAnswers: Record<string, unknown> = {};
        if (!exists) {
          const snap = await getDoc(ref);
          exists = snap.exists();
          if (exists) {
            knownExistingDocs.add(key);
            const rawAns = snap.data()?.answers;
            if (rawAns && typeof rawAns === 'object') {
              existingAnswers = rawAns as Record<string, unknown>;
            }
          }
        } else {
          // If updating notes only without moduleTest fields in memory, keep any stored test fields
          if (Object.keys(answersPayload).length === 0) {
            const snap = await getDoc(ref);
            const rawAns = snap.exists() ? snap.data()?.answers : undefined;
            if (rawAns && typeof rawAns === 'object') {
              existingAnswers = rawAns as Record<string, unknown>;
            }
          }
        }

        const mergedAnswers =
          Object.keys(answersPayload).length > 0
            ? answersPayload
            : existingAnswers;

        if (!exists) {
          await setDoc(ref, {
            userId: uid,
            lessonId,
            lessonTitle: lesson.title.slice(0, 200) || 'Lesson',
            isCustomUpload: Boolean(lesson.isCustomUpload),
            personalNotes: safeNotes,
            notes: null,
            questions: [],
            answers: mergedAnswers,
            submitted: completed || Boolean(mergedAnswers.moduleTestSubmittedAt),
            score: safeScore,
            total: safeTotal,
            passed: completed,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          knownExistingDocs.add(key);
        } else {
          await updateDoc(ref, {
            lessonTitle: lesson.title.slice(0, 200) || 'Lesson',
            personalNotes: safeNotes,
            notes: null,
            questions: [],
            answers: mergedAnswers,
            submitted: completed || Boolean(mergedAnswers.moduleTestSubmittedAt),
            score: safeScore,
            total: safeTotal,
            passed: completed,
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      } finally {
        const remaining = (pendingCounts.get(key) || 1) - 1;
        if (remaining <= 0) {
          pendingCounts.delete(key);
        } else {
          pendingCounts.set(key, remaining);
        }
      }
    });

  writeQueues.set(key, nextPromise);
  return nextPromise;
}

export async function clearUserLessonProgress(
  uidRaw: string,
  lessonIds: string[]
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  for (const rawId of lessonIds) {
    const lessonId = sanitizeId(rawId);
    const key = `${uid}/${lessonId}`;
    const path = `users/${uid}/lessonProgress/${lessonId}`;
    try {
      await (writeQueues.get(key) || Promise.resolve()).catch(() => {});
      await deleteDoc(doc(db, 'users', uid, 'lessonProgress', lessonId));
      knownExistingDocs.delete(key);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  }
}

export function subscribeToAssessmentResults(
  uidRaw: string,
  onUpdate: (results: Record<string, AssessmentResultRecord>) => void,
  onError: (err: Error) => void
): () => void {
  const uid = sanitizeId(uidRaw);
  const path = `users/${uid}/lessonProgress`;
  const q = query(
    collection(db, 'users', uid, 'lessonProgress'),
    where('userId', '==', uid)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const mapped: Record<string, AssessmentResultRecord> = {};
      snapshot.forEach((docSnap) => {
        if (!docSnap.id.startsWith('assessment_')) return;
        const d = docSnap.data();
        const ans = (d.answers && typeof d.answers === 'object' ? d.answers : {}) as Record<
          string,
          unknown
        >;
        const courseId = String(
          ans.courseId || docSnap.id.slice('assessment_'.length)
        );
        const courseTitle = String(
          ans.courseTitle || d.lessonTitle || 'Course Assessment'
        );
        const score = Number(d.score || 0);
        const total = Math.max(1, Number(d.total || 5));
        const scorePct =
          typeof ans.scorePct === 'number'
            ? Number(ans.scorePct)
            : Math.round((score / total) * 100);
        mapped[courseId] = {
          courseId,
          courseTitle,
          score,
          total,
          scorePct,
          passed: Boolean(d.passed),
          completedAt:
            typeof ans.completedAt === 'string'
              ? ans.completedAt
              : new Date().toISOString(),
        };
      });
      onUpdate(mapped);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function saveAssessmentResult(
  uidRaw: string,
  result: AssessmentResultRecord
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  const docId = sanitizeId(`assessment_${result.courseId}`);
  const path = `users/${uid}/lessonProgress/${docId}`;
  const ref = doc(db, 'users', uid, 'lessonProgress', docId);

  const safeScore = Math.max(0, Math.min(50, Math.trunc(result.score)));
  const safeTotal = Math.max(1, Math.min(50, Math.trunc(result.total)));

  try {
    const snap = await getDoc(ref);
    const payload = {
      lessonTitle: result.courseTitle.slice(0, 200) || 'Course Assessment',
      personalNotes: '',
      notes: null,
      questions: [],
      answers: {
        courseId: result.courseId.slice(0, 128),
        courseTitle: result.courseTitle.slice(0, 200),
        scorePct: Math.max(0, Math.min(100, Math.round(result.scorePct))),
        completedAt: result.completedAt,
      },
      submitted: true,
      score: safeScore,
      total: safeTotal,
      passed: Boolean(result.passed),
      updatedAt: serverTimestamp(),
    };

    if (!snap.exists()) {
      await setDoc(ref, {
        userId: uid,
        lessonId: docId,
        isCustomUpload: false,
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, payload);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export function subscribeToFreeCourseReward(
  uidRaw: string,
  onUpdate: (reward: ClaimedFreeCourseReward | null) => void,
  onError: (err: Error) => void
): () => void {
  const uid = sanitizeId(uidRaw);
  const docId = 'reward_free_course';
  const path = `users/${uid}/lessonProgress/${docId}`;
  return onSnapshot(
    doc(db, 'users', uid, 'lessonProgress', docId),
    (snap) => {
      if (!snap.exists()) {
        onUpdate(null);
        return;
      }
      const d = snap.data();
      const ans = (d.answers && typeof d.answers === 'object' ? d.answers : {}) as Record<
        string,
        unknown
      >;
      if (!ans.courseId) {
        onUpdate(null);
        return;
      }
      onUpdate({
        courseId: String(ans.courseId),
        courseTitle: String(ans.courseTitle || d.lessonTitle || 'Course'),
        originalPrice: sanitizePrice(Number(ans.originalPrice || 0)),
        currency: sanitizeCurrency(
          typeof ans.currency === 'string' ? ans.currency : undefined
        ),
        unlockedCount: Number(d.score || 5),
        unlockCode:
          typeof ans.unlockCode === 'string' && ans.unlockCode.trim()
            ? ans.unlockCode.trim()
            : undefined,
        claimedAt:
          typeof ans.claimedAt === 'string'
            ? ans.claimedAt
            : new Date().toISOString(),
      });
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function saveFreeCourseRewardClaim(
  uidRaw: string,
  reward: ClaimedFreeCourseReward
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  const docId = 'reward_free_course';
  const path = `users/${uid}/lessonProgress/${docId}`;
  const ref = doc(db, 'users', uid, 'lessonProgress', docId);

  try {
    const snap = await getDoc(ref);
    const payload = {
      lessonTitle: reward.courseTitle.slice(0, 200) || 'Free Reward Course',
      personalNotes: '',
      notes: null,
      questions: [],
      answers: {
        courseId: reward.courseId.slice(0, 128),
        courseTitle: reward.courseTitle.slice(0, 200),
        originalPrice: sanitizePrice(reward.originalPrice),
        currency: sanitizeCurrency(reward.currency),
        ...(reward.unlockCode
          ? { unlockCode: String(reward.unlockCode).slice(0, 24) }
          : {}),
        claimedAt: reward.claimedAt,
      },
      submitted: true,
      score: Math.max(5, Math.min(50, Math.trunc(reward.unlockedCount))),
      total: 6,
      passed: true,
      updatedAt: serverTimestamp(),
    };

    if (!snap.exists()) {
      await setDoc(ref, {
        userId: uid,
        lessonId: docId,
        isCustomUpload: false,
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, payload);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export function extractExternalMediaKey(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z0-9_\-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const normalized =
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? trimmed
        : `https://${trimmed}`;
    const parsed = new URL(normalized);
    const host = parsed.hostname.toLowerCase();

    if (host.includes('youtu.be')) {
      const candidate = parsed.pathname.replace(/^\/+/, '').split('/')[0] || '';
      return /^[a-zA-Z0-9_\-]{11}$/.test(candidate) ? candidate : null;
    }

    if (host.includes('youtube.com') || host.includes('youtube-nocookie.com')) {
      const vParam = parsed.searchParams.get('v') || '';
      if (/^[a-zA-Z0-9_\-]{11}$/.test(vParam)) return vParam;

      const segments = parsed.pathname.split('/').filter(Boolean);
      for (const prefix of ['embed', 'shorts', 'live', 'v']) {
        const idx = segments.indexOf(prefix);
        if (idx !== -1 && segments[idx + 1]) {
          const candidate = segments[idx + 1];
          if (/^[a-zA-Z0-9_\-]{11}$/.test(candidate)) return candidate;
        }
      }
    }
  } catch {
    return null;
  }

  return null;
}

export async function uploadTeacherVideoFile(
  user: User,
  file: File
): Promise<{ mediaUrl: string; sizeBytes: number }> {
  const token = await user.getIdToken();
  const formData = new FormData();
  formData.append('video', file);

  const response = await fetch('/api/upload-video', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = (await response.json().catch(() => ({}))) as {
    mediaUrl?: string;
    sizeBytes?: number;
    error?: string;
  };

  if (!response.ok || !data.mediaUrl) {
    throw new Error(data.error || 'Unable to upload lecture video file.');
  }

  return {
    mediaUrl: data.mediaUrl,
    sizeBytes: Number(data.sizeBytes || file.size),
  };
}

export function subscribeToPublishedCourses(
  onUpdate: (courses: CourseRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'courses';
  const q = query(
    collection(db, 'courses'),
    where('isPublished', '==', true)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: CourseRecord[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          courseId: String(d.courseId || docSnap.id),
          title: String(d.title || 'Course'),
          track: String(d.track || 'General Track'),
          gradeLevel:
            typeof d.gradeLevel === 'string'
              ? sanitizeGradeLevel(d.gradeLevel)
              : 'all',
          description: String(d.description || ''),
          price: sanitizePrice(Number(d.price || 0)),
          currency: sanitizeCurrency(
            typeof d.currency === 'string' ? d.currency : undefined
          ),
          isPublished: Boolean(d.isPublished),
        });
      });
      onUpdate(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function createPublishedCourse(
  uidRaw: string,
  payload: {
    title: string;
    track: string;
    gradeLevel?: GradeLevel;
    description: string;
    price: number;
    currency: CurrencyCode;
  }
): Promise<CourseRecord> {
  const uid = sanitizeId(uidRaw);
  const courseId = sanitizeId(
    `crs_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
  );
  const path = `courses/${courseId}`;

  const price = sanitizePrice(payload.price);
  const currency = sanitizeCurrency(payload.currency);
  const gradeLevel = sanitizeGradeLevel(payload.gradeLevel || 'all');

  const docData = {
    courseId,
    title: payload.title.trim().slice(0, 200) || 'Untitled Course',
    track: payload.track.trim().slice(0, 100) || 'General Track',
    gradeLevel,
    description: payload.description.trim().slice(0, 1000),
    price,
    currency,
    isPublished: true,
    createdBy: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'courses', courseId), docData);
    return {
      courseId: docData.courseId,
      title: docData.title,
      track: docData.track,
      gradeLevel,
      description: docData.description,
      price,
      currency,
      isPublished: true,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateCoursePricing(
  uidRaw: string,
  course: CourseRecord,
  priceRaw: number,
  currencyRaw: CurrencyCode
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  const courseId = sanitizeId(course.courseId);
  const price = sanitizePrice(priceRaw);
  const currency = sanitizeCurrency(currencyRaw);
  const path = `courses/${courseId}`;
  const ref = doc(db, 'courses', courseId);

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        courseId,
        title: course.title.trim().slice(0, 200) || 'Course',
        track: course.track.trim().slice(0, 100) || 'General Track',
        description: course.description.trim().slice(0, 1000),
        price,
        currency,
        isPublished: true,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        price,
        currency,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function deletePublishedCourse(
  courseIdRaw: string
): Promise<void> {
  const courseId = sanitizeId(courseIdRaw);
  const path = `courses/${courseId}`;
  try {
    const modulesSnap = await getDocs(
      query(
        collection(db, 'courseModules'),
        where('isPublished', '==', true),
        where('courseId', '==', courseId)
      )
    );
    for (const modDoc of modulesSnap.docs) {
      await deleteDoc(doc(db, 'courseModules', modDoc.id));
    }
    await deleteDoc(doc(db, 'courses', courseId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export function subscribeToPublishedCourseModules(
  onUpdate: (modules: PublishedCourseModuleRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'courseModules';
  const q = query(
    collection(db, 'courseModules'),
    where('isPublished', '==', true)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: PublishedCourseModuleRecord[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const sourceType =
          d.sourceType === 'uploaded_file' ? 'uploaded_file' : 'external_stream';
        list.push({
          moduleId: String(d.moduleId || docSnap.id),
          courseId:
            typeof d.courseId === 'string' && d.courseId.trim()
              ? d.courseId
              : DEFAULT_COURSE_ID,
          order: Number(d.order || 1),
          title: String(d.title || 'Course Lecture'),
          subtitle: String(d.subtitle || 'Course lecture module'),
          durationLabel: String(d.durationLabel || 'Video Lecture'),
          sourceType,
          mediaKey: String(d.mediaKey || 'uploaded'),
          mediaUrl: typeof d.mediaUrl === 'string' ? d.mediaUrl : undefined,
          topicContext: String(d.topicContext || ''),
          clipStartSec:
            typeof d.clipStartSec === 'number' && d.clipStartSec >= 0
              ? Math.trunc(d.clipStartSec)
              : 0,
          cutEndSec:
            typeof d.cutEndSec === 'number' && d.cutEndSec >= 0
              ? Math.trunc(d.cutEndSec)
              : 0,
          cutSegments: sanitizeCutSegments(d.cutSegments),
          maskSubscribeOverlay:
            typeof d.maskSubscribeOverlay === 'boolean'
              ? d.maskSubscribeOverlay
              : sourceType === 'external_stream',
          isPublished: Boolean(d.isPublished),
        });
      });
      list.sort((a, b) => a.order - b.order);
      onUpdate(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function publishCourseModule(
  uidRaw: string,
  payload: {
    courseId: string;
    order: number;
    title: string;
    subtitle: string;
    sourceType: 'external_stream' | 'uploaded_file';
    mediaKey?: string;
    mediaUrl?: string;
    durationLabel?: string;
    clipStartSec?: number;
    cutEndSec?: number;
    cutSegments?: VideoCutSegment[];
    maskSubscribeOverlay?: boolean;
  }
): Promise<PublishedCourseModuleRecord> {
  const uid = sanitizeId(uidRaw);
  const courseId = sanitizeId(payload.courseId || DEFAULT_COURSE_ID);
  const moduleId = sanitizeId(
    `mod_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
  );
  const mediaKey = sanitizeId(payload.mediaKey || moduleId);
  const path = `courseModules/${moduleId}`;

  const clipStartSec = Math.max(
    0,
    Math.min(7200, Math.trunc(payload.clipStartSec ?? 0))
  );
  const cutEndSec = Math.max(
    0,
    Math.min(
      7200,
      Math.trunc(
        payload.cutEndSec ?? (payload.sourceType === 'external_stream' ? 10 : 0)
      )
    )
  );
  const cutSegments = sanitizeCutSegments(payload.cutSegments);
  const maskSubscribeOverlay =
    typeof payload.maskSubscribeOverlay === 'boolean'
      ? payload.maskSubscribeOverlay
      : payload.sourceType === 'external_stream';

  const docData: Record<string, unknown> = {
    moduleId,
    courseId,
    order: Math.max(1, Math.min(200, Math.trunc(payload.order))),
    title: payload.title.trim().slice(0, 200) || 'Course Lecture',
    subtitle:
      payload.subtitle.trim().slice(0, 300) ||
      'Course lecture module published by teacher',
    durationLabel:
      (payload.durationLabel || 'Video Lecture').trim().slice(0, 80) ||
      'Video Lecture',
    sourceType: payload.sourceType,
    mediaKey,
    topicContext:
      payload.subtitle.trim().slice(0, 1000) ||
      payload.title.trim().slice(0, 1000),
    clipStartSec,
    cutEndSec,
    cutSegments,
    maskSubscribeOverlay,
    isPublished: true,
    createdBy: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (payload.sourceType === 'uploaded_file' && payload.mediaUrl) {
    docData.mediaUrl = payload.mediaUrl.slice(0, 500);
  }

  try {
    await setDoc(doc(db, 'courseModules', moduleId), docData);
    return {
      moduleId,
      courseId,
      order: Number(docData.order),
      title: String(docData.title),
      subtitle: String(docData.subtitle),
      durationLabel: String(docData.durationLabel),
      sourceType: payload.sourceType,
      mediaKey,
      mediaUrl: payload.mediaUrl,
      topicContext: String(docData.topicContext),
      clipStartSec,
      cutEndSec,
      cutSegments,
      maskSubscribeOverlay,
      isPublished: true,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateCourseModuleTrim(
  moduleIdRaw: string,
  updates: {
    clipStartSec: number;
    cutEndSec: number;
    cutSegments: VideoCutSegment[];
    maskSubscribeOverlay: boolean;
  }
): Promise<void> {
  const moduleId = sanitizeId(moduleIdRaw);
  const path = `courseModules/${moduleId}`;
  const clipStartSec = Math.max(
    0,
    Math.min(7200, Math.trunc(updates.clipStartSec || 0))
  );
  const cutEndSec = Math.max(
    0,
    Math.min(7200, Math.trunc(updates.cutEndSec || 0))
  );
  const cutSegments = sanitizeCutSegments(updates.cutSegments);
  const maskSubscribeOverlay = Boolean(updates.maskSubscribeOverlay);

  try {
    await updateDoc(doc(db, 'courseModules', moduleId), {
      clipStartSec,
      cutEndSec,
      cutSegments,
      maskSubscribeOverlay,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deletePublishedCourseModule(
  moduleIdRaw: string
): Promise<void> {
  const moduleId = sanitizeId(moduleIdRaw);
  const path = `courseModules/${moduleId}`;
  try {
    await deleteDoc(doc(db, 'courseModules', moduleId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export function subscribeToLiveClasses(
  onUpdate: (classes: LiveClassRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'liveClasses';
  const q = query(
    collection(db, 'liveClasses'),
    where('isPublished', '==', true)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: LiveClassRecord[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const status: LiveClassStatus =
          d.status === 'live'
            ? 'live'
            : d.status === 'ended'
            ? 'ended'
            : 'scheduled';
        const streamType: LiveClassStreamType =
          d.streamType === 'live_broadcast'
            ? 'live_broadcast'
            : d.streamType === 'live_url'
            ? 'live_url'
            : 'external_stream';

        list.push({
          classId: String(d.classId || docSnap.id),
          courseId:
            typeof d.courseId === 'string' && d.courseId.trim()
              ? d.courseId
              : undefined,
          title: String(d.title || 'Live Online Class'),
          description: String(d.description || ''),
          gradeLevel:
            typeof d.gradeLevel === 'string'
              ? sanitizeGradeLevel(d.gradeLevel)
              : 'all',
          scheduledAt: String(d.scheduledAt || ''),
          durationMinutes: Math.max(5, Math.min(600, Number(d.durationMinutes || 60))),
          status,
          price: sanitizePrice(Number(d.price || 0)),
          currency: sanitizeCurrency(
            typeof d.currency === 'string' ? d.currency : undefined
          ),
          streamType,
          mediaKey: typeof d.mediaKey === 'string' ? d.mediaKey : undefined,
          streamUrl: typeof d.streamUrl === 'string' ? d.streamUrl : undefined,
          isPublished: Boolean(d.isPublished),
        });
      });
      list.sort((a, b) => {
        const rank = (s: LiveClassStatus) =>
          s === 'live' ? 0 : s === 'scheduled' ? 1 : 2;
        const diff = rank(a.status) - rank(b.status);
        if (diff !== 0) return diff;
        return a.scheduledAt.localeCompare(b.scheduledAt);
      });
      onUpdate(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function createLiveClass(
  uidRaw: string,
  payload: {
    courseId?: string;
    title: string;
    description: string;
    gradeLevel?: GradeLevel;
    scheduledAt: string;
    durationMinutes: number;
    status: LiveClassStatus;
    price: number;
    currency: CurrencyCode;
    streamType: LiveClassStreamType;
    mediaKey?: string;
    streamUrl?: string;
  }
): Promise<LiveClassRecord> {
  const uid = sanitizeId(uidRaw);
  const classId = sanitizeId(
    `live_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
  );
  const path = `liveClasses/${classId}`;

  const price = sanitizePrice(payload.price);
  const currency = sanitizeCurrency(payload.currency);
  const gradeLevel = sanitizeGradeLevel(payload.gradeLevel || 'all');
  const durationMinutes = Math.max(
    5,
    Math.min(600, Math.trunc(payload.durationMinutes || 60))
  );

  const docData: Record<string, unknown> = {
    classId,
    title: payload.title.trim().slice(0, 200) || 'Live Online Class',
    description: payload.description.trim().slice(0, 1000),
    gradeLevel,
    scheduledAt:
      payload.scheduledAt.trim().slice(0, 80) || new Date().toISOString(),
    durationMinutes,
    status: payload.status,
    price,
    currency,
    streamType: payload.streamType,
    isPublished: true,
    createdBy: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (payload.courseId && payload.courseId.trim()) {
    docData.courseId = sanitizeId(payload.courseId);
  }
  if (payload.streamType === 'external_stream' && payload.mediaKey) {
    docData.mediaKey = sanitizeId(payload.mediaKey);
  }
  if (payload.streamType === 'live_url' && payload.streamUrl) {
    docData.streamUrl = payload.streamUrl.trim().slice(0, 1000);
  }

  try {
    await setDoc(doc(db, 'liveClasses', classId), docData);
    return {
      classId,
      courseId:
        typeof docData.courseId === 'string' ? docData.courseId : undefined,
      title: String(docData.title),
      description: String(docData.description),
      gradeLevel,
      scheduledAt: String(docData.scheduledAt),
      durationMinutes,
      status: payload.status,
      price,
      currency,
      streamType: payload.streamType,
      mediaKey:
        typeof docData.mediaKey === 'string' ? docData.mediaKey : undefined,
      streamUrl:
        typeof docData.streamUrl === 'string' ? docData.streamUrl : undefined,
      isPublished: true,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateLiveClassDetails(
  classIdRaw: string,
  updates: {
    status?: LiveClassStatus;
    price?: number;
    currency?: CurrencyCode;
  }
): Promise<void> {
  const classId = sanitizeId(classIdRaw);
  const path = `liveClasses/${classId}`;
  const patch: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (updates.status) patch.status = updates.status;
  if (typeof updates.price === 'number') patch.price = sanitizePrice(updates.price);
  if (updates.currency) patch.currency = sanitizeCurrency(updates.currency);

  try {
    await updateDoc(doc(db, 'liveClasses', classId), patch);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteLiveClass(classIdRaw: string): Promise<void> {
  const classId = sanitizeId(classIdRaw);
  const path = `liveClasses/${classId}`;
  try {
    await deleteDoc(doc(db, 'liveClasses', classId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export function subscribeToPublishedAssessments(
  onUpdate: (assessments: ClassAssessmentRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'assessments';
  const q = query(
    collection(db, 'assessments'),
    where('isPublished', '==', true)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: ClassAssessmentRecord[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const frequency: AssessmentFrequency =
          d.frequency === 'daily'
            ? 'daily'
            : d.frequency === 'module'
            ? 'module'
            : 'class';
        const rawQuestions = Array.isArray(d.questions) ? d.questions : [];
        const questions: AssessmentQuestionItem[] = rawQuestions
          .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
          .slice(0, 20)
          .map((qItem, idx) => ({
            id: String(qItem.id || `q_${idx + 1}`),
            prompt: String(qItem.prompt || ''),
            options: Array.isArray(qItem.options)
              ? qItem.options.map(String).slice(0, 6)
              : ['Option A', 'Option B', 'Option C', 'Option D'],
            correctIndex: Math.max(0, Math.min(5, Math.trunc(Number(qItem.correctIndex || 0)))),
          }))
          .filter((qItem) => qItem.prompt.trim().length > 0);

        if (questions.length === 0) return;

        list.push({
          assessmentId: String(d.assessmentId || docSnap.id),
          title: String(d.title || 'Class Assessment'),
          description: String(d.description || ''),
          gradeLevel: sanitizeGradeLevel(d.gradeLevel || 'all'),
          frequency,
          scheduledDate:
            typeof d.scheduledDate === 'string' ? d.scheduledDate : undefined,
          courseId:
            typeof d.courseId === 'string' && d.courseId.trim()
              ? d.courseId
              : undefined,
          moduleId:
            typeof d.moduleId === 'string' && d.moduleId.trim()
              ? d.moduleId
              : undefined,
          passingScorePct: Math.max(
            1,
            Math.min(100, Math.trunc(Number(d.passingScorePct || 80)))
          ),
          questions,
          isPublished: Boolean(d.isPublished),
        });
      });
      onUpdate(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function createClassAssessment(
  uidRaw: string,
  payload: {
    title: string;
    description: string;
    gradeLevel: GradeLevel;
    frequency: AssessmentFrequency;
    scheduledDate?: string;
    courseId?: string;
    moduleId?: string;
    passingScorePct: number;
    questions: AssessmentQuestionItem[];
  }
): Promise<ClassAssessmentRecord> {
  const uid = sanitizeId(uidRaw);
  const assessmentId = sanitizeId(
    `assess_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
  );
  const path = `assessments/${assessmentId}`;

  const gradeLevel = sanitizeGradeLevel(payload.gradeLevel || 'class-1');
  const frequency: AssessmentFrequency =
    payload.frequency === 'daily'
      ? 'daily'
      : payload.frequency === 'module'
      ? 'module'
      : 'class';
  const passingScorePct = Math.max(
    1,
    Math.min(100, Math.trunc(payload.passingScorePct || 80))
  );

  const sanitizedQuestions: AssessmentQuestionItem[] = payload.questions
    .slice(0, 20)
    .map((q, idx) => ({
      id: sanitizeId(q.id || `q_${idx + 1}`),
      prompt: q.prompt.trim().slice(0, 400),
      options: q.options.slice(0, 4).map((o) => o.trim().slice(0, 200)),
      correctIndex: Math.max(0, Math.min(3, Math.trunc(q.correctIndex || 0))),
    }))
    .filter((q) => q.prompt.length > 0 && q.options.every((o) => o.length > 0));

  if (sanitizedQuestions.length === 0) {
    throw new Error('Please add at least 1 complete question with options.');
  }

  const docData: Record<string, unknown> = {
    assessmentId,
    title: payload.title.trim().slice(0, 200) || 'Class Assessment',
    description: payload.description.trim().slice(0, 1000),
    gradeLevel,
    frequency,
    passingScorePct,
    questions: sanitizedQuestions,
    isPublished: true,
    createdBy: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (payload.scheduledDate && payload.scheduledDate.trim()) {
    docData.scheduledDate = payload.scheduledDate.trim().slice(0, 30);
  }
  if (payload.courseId && payload.courseId.trim()) {
    docData.courseId = sanitizeId(payload.courseId);
  }
  if (payload.moduleId && payload.moduleId.trim()) {
    docData.moduleId = sanitizeId(payload.moduleId);
  }

  try {
    await setDoc(doc(db, 'assessments', assessmentId), docData);
    return {
      assessmentId,
      title: String(docData.title),
      description: String(docData.description),
      gradeLevel,
      frequency,
      scheduledDate:
        typeof docData.scheduledDate === 'string'
          ? docData.scheduledDate
          : undefined,
      courseId:
        typeof docData.courseId === 'string' ? docData.courseId : undefined,
      moduleId:
        typeof docData.moduleId === 'string' ? docData.moduleId : undefined,
      passingScorePct,
      questions: sanitizedQuestions,
      isPublished: true,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteClassAssessment(
  assessmentIdRaw: string
): Promise<void> {
  const assessmentId = sanitizeId(assessmentIdRaw);
  const path = `assessments/${assessmentId}`;
  try {
    await deleteDoc(doc(db, 'assessments', assessmentId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

function parseTestSubmissionDoc(
  docId: string,
  d: Record<string, unknown>
): TestSubmissionRecord {
  const rawType = d.testType;
  const testType: TestSubmissionType =
    rawType === 'module' ||
    rawType === 'course' ||
    rawType === 'daily' ||
    rawType === 'class'
      ? rawType
      : 'module';

  return {
    submissionId: String(d.submissionId || docId),
    studentUid: String(d.studentUid || ''),
    studentName: String(d.studentName || 'Student'),
    gradeLevel: sanitizeGradeLevel(d.gradeLevel || 'class-10'),
    testType,
    testId: String(d.testId || docId),
    testTitle: String(d.testTitle || 'Assessment'),
    courseId:
      typeof d.courseId === 'string' && d.courseId.trim()
        ? d.courseId
        : undefined,
    courseTitle:
      typeof d.courseTitle === 'string' && d.courseTitle.trim()
        ? d.courseTitle
        : undefined,
    moduleId:
      typeof d.moduleId === 'string' && d.moduleId.trim()
        ? d.moduleId
        : undefined,
    moduleTitle:
      typeof d.moduleTitle === 'string' && d.moduleTitle.trim()
        ? d.moduleTitle
        : undefined,
    score: Math.max(0, Math.trunc(Number(d.score || 0))),
    total: Math.max(1, Math.trunc(Number(d.total || 1))),
    scorePct: Math.max(0, Math.min(100, Math.trunc(Number(d.scorePct || 0)))),
    passed: Boolean(d.passed),
    sharedWithStudent: Boolean(d.sharedWithStudent),
    teacherNote:
      typeof d.teacherNote === 'string' && d.teacherNote.trim()
        ? d.teacherNote
        : undefined,
    sharedBy:
      typeof d.sharedBy === 'string' && d.sharedBy.trim()
        ? d.sharedBy
        : undefined,
    sharedAt:
      typeof d.sharedAt === 'string' && d.sharedAt.trim()
        ? d.sharedAt
        : undefined,
    submittedAt:
      typeof d.submittedAt === 'string' && d.submittedAt.trim()
        ? d.submittedAt
        : new Date().toISOString(),
  };
}

export function subscribeToStudentTestSubmissions(
  uidRaw: string,
  onUpdate: (submissions: TestSubmissionRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const uid = sanitizeId(uidRaw);
  const path = 'testSubmissions';
  const q = query(
    collection(db, 'testSubmissions'),
    where('studentUid', '==', uid)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: TestSubmissionRecord[] = [];
      snapshot.forEach((docSnap) => {
        list.push(
          parseTestSubmissionDoc(
            docSnap.id,
            docSnap.data() as Record<string, unknown>
          )
        );
      });
      list.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
      onUpdate(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeToAllTestSubmissions(
  onUpdate: (submissions: TestSubmissionRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'testSubmissions';
  return onSnapshot(
    collection(db, 'testSubmissions'),
    (snapshot) => {
      const list: TestSubmissionRecord[] = [];
      snapshot.forEach((docSnap) => {
        list.push(
          parseTestSubmissionDoc(
            docSnap.id,
            docSnap.data() as Record<string, unknown>
          )
        );
      });
      list.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
      onUpdate(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function createTestSubmission(
  uidRaw: string,
  payload: {
    studentName: string;
    gradeLevel?: GradeLevel;
    testType: TestSubmissionType;
    testId: string;
    testTitle: string;
    courseId?: string;
    courseTitle?: string;
    moduleId?: string;
    moduleTitle?: string;
    score: number;
    total: number;
    scorePct: number;
    passed: boolean;
  }
): Promise<TestSubmissionRecord> {
  const studentUid = sanitizeId(uidRaw);
  const submissionId = sanitizeId(
    `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
  );
  const path = `testSubmissions/${submissionId}`;

  const safeTotal = Math.max(1, Math.min(50, Math.trunc(payload.total)));
  const safeScore = Math.max(0, Math.min(safeTotal, Math.trunc(payload.score)));
  const safeScorePct = Math.max(
    0,
    Math.min(100, Math.trunc(payload.scorePct))
  );
  const gradeLevel = sanitizeGradeLevel(payload.gradeLevel || 'class-10');
  const submittedAt = new Date().toISOString().slice(0, 60);

  const docData: Record<string, unknown> = {
    submissionId,
    studentUid,
    studentName: payload.studentName.trim().slice(0, 120) || 'Student',
    gradeLevel,
    testType: payload.testType,
    testId: sanitizeId(payload.testId),
    testTitle: payload.testTitle.trim().slice(0, 200) || 'Assessment',
    score: safeScore,
    total: safeTotal,
    scorePct: safeScorePct,
    passed: Boolean(payload.passed),
    sharedWithStudent: false,
    submittedAt,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (payload.courseId && payload.courseId.trim()) {
    docData.courseId = sanitizeId(payload.courseId);
  }
  if (payload.courseTitle && payload.courseTitle.trim()) {
    docData.courseTitle = payload.courseTitle.trim().slice(0, 200);
  }
  if (payload.moduleId && payload.moduleId.trim()) {
    docData.moduleId = sanitizeId(payload.moduleId);
  }
  if (payload.moduleTitle && payload.moduleTitle.trim()) {
    docData.moduleTitle = payload.moduleTitle.trim().slice(0, 200);
  }

  try {
    await setDoc(doc(db, 'testSubmissions', submissionId), docData);
    return {
      submissionId,
      studentUid,
      studentName: String(docData.studentName),
      gradeLevel,
      testType: payload.testType,
      testId: String(docData.testId),
      testTitle: String(docData.testTitle),
      courseId:
        typeof docData.courseId === 'string' ? docData.courseId : undefined,
      courseTitle:
        typeof docData.courseTitle === 'string'
          ? docData.courseTitle
          : undefined,
      moduleId:
        typeof docData.moduleId === 'string' ? docData.moduleId : undefined,
      moduleTitle:
        typeof docData.moduleTitle === 'string'
          ? docData.moduleTitle
          : undefined,
      score: safeScore,
      total: safeTotal,
      scorePct: safeScorePct,
      passed: Boolean(payload.passed),
      sharedWithStudent: false,
      submittedAt,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function shareTestSubmissionWithStudent(
  submissionIdRaw: string,
  updates: {
    sharedWithStudent: boolean;
    teacherNote?: string;
    sharedBy?: string;
  }
): Promise<void> {
  const submissionId = sanitizeId(submissionIdRaw);
  const path = `testSubmissions/${submissionId}`;
  const cleanNote = (updates.teacherNote || '').trim().slice(0, 500);
  const cleanSharedBy = (updates.sharedBy || SOLE_TEACHER_NAME)
    .trim()
    .slice(0, 120);

  const patch: Record<string, unknown> = {
    sharedWithStudent: Boolean(updates.sharedWithStudent),
    updatedAt: serverTimestamp(),
  };

  if (updates.sharedWithStudent) {
    patch.sharedBy = cleanSharedBy || SOLE_TEACHER_NAME;
    patch.sharedAt = new Date().toISOString().slice(0, 60);
    if (cleanNote) {
      patch.teacherNote = cleanNote;
    } else {
      patch.teacherNote = deleteField();
    }
  } else {
    patch.sharedBy = deleteField();
    patch.sharedAt = deleteField();
    if (cleanNote) {
      patch.teacherNote = cleanNote;
    } else {
      patch.teacherNote = deleteField();
    }
  }

  try {
    await updateDoc(doc(db, 'testSubmissions', submissionId), patch);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteTestSubmission(
  submissionIdRaw: string
): Promise<void> {
  const submissionId = sanitizeId(submissionIdRaw);
  const path = `testSubmissions/${submissionId}`;
  try {
    await deleteDoc(doc(db, 'testSubmissions', submissionId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export function subscribeToHiddenBuiltIns(
  onUpdate: (hiddenIds: string[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'courseSettings/hiddenBuiltIns';
  return onSnapshot(
    doc(db, 'courseSettings', 'hiddenBuiltIns'),
    (snap) => {
      if (!snap.exists()) {
        onUpdate([]);
        return;
      }
      const d = snap.data();
      const ids = Array.isArray(d.hiddenIds)
        ? d.hiddenIds.map(String).slice(0, 20)
        : [];
      onUpdate(ids);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function setBuiltInModuleHidden(
  uidRaw: string,
  moduleIdRaw: string,
  currentHiddenIds: string[],
  hide = true
): Promise<void> {
  const uid = sanitizeId(uidRaw);
  const moduleId = sanitizeId(moduleIdRaw);
  const path = 'courseSettings/hiddenBuiltIns';
  const nextSet = new Set(currentHiddenIds);
  if (hide) {
    nextSet.add(moduleId);
  } else {
    nextSet.delete(moduleId);
  }
  const hiddenIds = Array.from(nextSet).slice(0, 20);

  try {
    await setDoc(doc(db, 'courseSettings', 'hiddenBuiltIns'), {
      hiddenIds,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export function subscribeToTeacherRoleConfig(
  onUpdate: (config: TeacherRoleConfig) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'courseSettings/teacherRole';
  return onSnapshot(
    doc(db, 'courseSettings', 'teacherRole'),
    (snap) => {
      const rawEmails = snap.exists() ? snap.data().teacherEmails : undefined;
      const teacherEmails = normalizeTeacherEmails(rawEmails);
      cachedActiveTeacherEmails = teacherEmails;
      onUpdate({
        teacherEmail: SOLE_TEACHER_EMAIL,
        teacherName: SOLE_TEACHER_NAME,
        previousTeacherEmail: SOLE_TEACHER_EMAIL,
        teacherEmails,
      });
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function addCoTeacher(
  currentTeacherUser: User,
  targetEmailRaw: string,
  currentConfig: TeacherRoleConfig
): Promise<TeacherRoleConfig> {
  const targetEmail = targetEmailRaw.trim().toLowerCase().slice(0, 254);
  const currentEmail = (currentTeacherUser.email || '')
    .trim()
    .toLowerCase()
    .slice(0, 254);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetEmail)) {
    throw new Error('Please enter a valid Google email address.');
  }
  if (!currentEmail) {
    throw new Error('Signed-in teacher email is missing.');
  }

  const existingEmails = normalizeTeacherEmails(currentConfig.teacherEmails);
  if (existingEmails.includes(targetEmail)) {
    throw new Error(`${targetEmail} already has Teacher permissions.`);
  }
  if (existingEmails.length >= 25) {
    throw new Error('Maximum of 25 Teachers reached.');
  }

  const nextEmails = normalizeTeacherEmails([
    ...existingEmails,
    currentEmail,
    targetEmail,
  ]);
  const uid = sanitizeId(currentTeacherUser.uid);
  const path = 'courseSettings/teacherRole';

  try {
    await setDoc(doc(db, 'courseSettings', 'teacherRole'), {
      teacherEmail: SOLE_TEACHER_EMAIL,
      teacherName: SOLE_TEACHER_NAME,
      previousTeacherEmail: SOLE_TEACHER_EMAIL,
      teacherEmails: nextEmails,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
    cachedActiveTeacherEmails = nextEmails;
    return {
      teacherEmail: SOLE_TEACHER_EMAIL,
      teacherName: SOLE_TEACHER_NAME,
      previousTeacherEmail: SOLE_TEACHER_EMAIL,
      teacherEmails: nextEmails,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function removeCoTeacher(
  currentTeacherUser: User,
  targetEmailRaw: string,
  currentConfig: TeacherRoleConfig
): Promise<TeacherRoleConfig> {
  const targetEmail = targetEmailRaw.trim().toLowerCase().slice(0, 254);
  const currentEmail = (currentTeacherUser.email || '')
    .trim()
    .toLowerCase()
    .slice(0, 254);

  if (targetEmail === SOLE_TEACHER_EMAIL) {
    throw new Error(
      `Primary Teacher (${SOLE_TEACHER_EMAIL}) cannot be removed.`
    );
  }
  if (targetEmail === currentEmail) {
    throw new Error('You cannot remove your own Teacher role.');
  }

  const existingEmails = normalizeTeacherEmails(currentConfig.teacherEmails);
  const nextEmails = normalizeTeacherEmails(
    existingEmails.filter((email) => email !== targetEmail).concat(currentEmail)
  );
  const uid = sanitizeId(currentTeacherUser.uid);
  const path = 'courseSettings/teacherRole';

  try {
    await setDoc(doc(db, 'courseSettings', 'teacherRole'), {
      teacherEmail: SOLE_TEACHER_EMAIL,
      teacherName: SOLE_TEACHER_NAME,
      previousTeacherEmail: SOLE_TEACHER_EMAIL,
      teacherEmails: nextEmails,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
    cachedActiveTeacherEmails = nextEmails;
    return {
      teacherEmail: SOLE_TEACHER_EMAIL,
      teacherName: SOLE_TEACHER_NAME,
      previousTeacherEmail: SOLE_TEACHER_EMAIL,
      teacherEmails: nextEmails,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export function subscribeToTeacherPaymentConfig(
  onUpdate: (config: TeacherPaymentConfig | null) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'courseSettings/paymentConfig';
  return onSnapshot(
    doc(db, 'courseSettings', 'paymentConfig'),
    (snap) => {
      if (!snap.exists()) {
        onUpdate(null);
        return;
      }
      const d = snap.data() as Record<string, unknown>;
      const upiId = typeof d.upiId === 'string' ? d.upiId.trim() : '';
      const payeeName =
        typeof d.payeeName === 'string' && d.payeeName.trim()
          ? d.payeeName.trim()
          : SOLE_TEACHER_NAME;
      if (!upiId) {
        onUpdate(null);
        return;
      }
      onUpdate({
        upiId,
        payeeName,
        bankName:
          typeof d.bankName === 'string' && d.bankName.trim()
            ? d.bankName.trim()
            : undefined,
      });
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function saveTeacherPaymentConfig(
  uidRaw: string,
  config: TeacherPaymentConfig
): Promise<TeacherPaymentConfig> {
  const uid = sanitizeId(uidRaw);
  const upiId = config.upiId.trim().slice(0, 120);
  const payeeName =
    config.payeeName.trim().slice(0, 120) || SOLE_TEACHER_NAME;
  const bankName = (config.bankName || '').trim().slice(0, 120);

  if (!isValidUpiIdFormat(upiId)) {
    throw new Error(
      'Please enter a valid UPI ID linked to your bank account (for example name@oksbi or mobile@ybl).'
    );
  }

  const path = 'courseSettings/paymentConfig';
  try {
    await setDoc(doc(db, 'courseSettings', 'paymentConfig'), {
      upiId,
      payeeName,
      ...(bankName ? { bankName } : {}),
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
    return {
      upiId,
      payeeName,
      ...(bankName ? { bankName } : {}),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

function parseCoursePurchaseDoc(
  docId: string,
  d: Record<string, unknown>
): CoursePurchaseRecord {
  const rawMethod = String(d.paymentMethod || 'upi_qr');
  const paymentMethod: CoursePurchaseMethod =
    rawMethod === 'badge_number' || rawMethod === 'teacher_grant'
      ? rawMethod
      : 'upi_qr';
  const status: CoursePurchaseStatus =
    d.status === 'revoked' ? 'revoked' : 'unlocked';

  let createdAtIso: string | undefined;
  const rawCreated = d.createdAt as { toDate?: () => Date } | string | undefined;
  if (rawCreated && typeof rawCreated === 'object' && typeof rawCreated.toDate === 'function') {
    createdAtIso = rawCreated.toDate().toISOString();
  } else if (typeof rawCreated === 'string') {
    createdAtIso = rawCreated;
  }

  return {
    purchaseId: String(d.purchaseId || docId),
    studentUid: String(d.studentUid || ''),
    studentName: String(d.studentName || 'Student'),
    courseId: String(d.courseId || ''),
    courseTitle: String(d.courseTitle || 'Course'),
    amount: sanitizePrice(Number(d.amount || 0)),
    currency: sanitizeCurrency(
      typeof d.currency === 'string' ? d.currency : undefined
    ),
    paymentMethod,
    utrReference:
      typeof d.utrReference === 'string' && d.utrReference.trim()
        ? d.utrReference.trim()
        : undefined,
    payeeUpiId:
      typeof d.payeeUpiId === 'string' && d.payeeUpiId.trim()
        ? d.payeeUpiId.trim()
        : undefined,
    status,
    teacherNote:
      typeof d.teacherNote === 'string' && d.teacherNote.trim()
        ? d.teacherNote.trim()
        : undefined,
    verifiedBy:
      typeof d.verifiedBy === 'string' && d.verifiedBy.trim()
        ? d.verifiedBy.trim()
        : undefined,
    createdAt: createdAtIso,
  };
}

export function subscribeToStudentCoursePurchases(
  uidRaw: string,
  onUpdate: (purchases: CoursePurchaseRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const uid = sanitizeId(uidRaw);
  const path = 'coursePurchases';
  const q = query(
    collection(db, 'coursePurchases'),
    where('studentUid', '==', uid)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const list: CoursePurchaseRecord[] = [];
      snapshot.forEach((docSnap) => {
        list.push(
          parseCoursePurchaseDoc(
            docSnap.id,
            docSnap.data() as Record<string, unknown>
          )
        );
      });
      list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
      onUpdate(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeToAllCoursePurchases(
  onUpdate: (purchases: CoursePurchaseRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'coursePurchases';
  return onSnapshot(
    collection(db, 'coursePurchases'),
    (snapshot) => {
      const list: CoursePurchaseRecord[] = [];
      snapshot.forEach((docSnap) => {
        list.push(
          parseCoursePurchaseDoc(
            docSnap.id,
            docSnap.data() as Record<string, unknown>
          )
        );
      });
      list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
      onUpdate(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function createUpiCoursePurchase(
  uidRaw: string,
  payload: {
    studentName: string;
    courseId: string;
    courseTitle: string;
    amount: number;
    currency: CurrencyCode;
    utrReference: string;
    payeeUpiId?: string;
  }
): Promise<CoursePurchaseRecord> {
  const studentUid = sanitizeId(uidRaw);
  const courseId = sanitizeId(payload.courseId).slice(0, 80);
  const purchaseId = `${studentUid}__${courseId}`;
  const path = `coursePurchases/${purchaseId}`;

  const amount = Math.max(0.01, sanitizePrice(payload.amount));
  const currency = sanitizeCurrency(payload.currency);
  const utrReference = payload.utrReference
    .trim()
    .replace(/[^a-zA-Z0-9\-]/g, '')
    .slice(0, 40);

  if (utrReference.length < 6) {
    throw new Error('Please enter a valid 6–40 character UPI Ref / UTR number.');
  }

  const docData: Record<string, unknown> = {
    purchaseId,
    studentUid,
    studentName: payload.studentName.trim().slice(0, 120) || 'Student',
    courseId,
    courseTitle: payload.courseTitle.trim().slice(0, 200) || 'Course',
    amount,
    currency,
    paymentMethod: 'upi_qr',
    utrReference,
    ...(payload.payeeUpiId && payload.payeeUpiId.trim()
      ? { payeeUpiId: payload.payeeUpiId.trim().slice(0, 120) }
      : {}),
    status: 'unlocked',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'coursePurchases', purchaseId), docData);
    return {
      purchaseId,
      studentUid,
      studentName: String(docData.studentName),
      courseId,
      courseTitle: String(docData.courseTitle),
      amount,
      currency,
      paymentMethod: 'upi_qr',
      utrReference,
      payeeUpiId:
        typeof docData.payeeUpiId === 'string' ? docData.payeeUpiId : undefined,
      status: 'unlocked',
      createdAt: new Date().toISOString(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateCoursePurchaseStatus(
  purchaseIdRaw: string,
  updates: {
    status: CoursePurchaseStatus;
    teacherNote?: string;
    verifiedBy?: string;
  }
): Promise<void> {
  const purchaseId = sanitizeId(purchaseIdRaw);
  const path = `coursePurchases/${purchaseId}`;
  const cleanNote = (updates.teacherNote || '').trim().slice(0, 500);
  const cleanVerifiedBy = (updates.verifiedBy || SOLE_TEACHER_NAME)
    .trim()
    .slice(0, 120);

  const patch: Record<string, unknown> = {
    status: updates.status,
    verifiedBy: cleanVerifiedBy || SOLE_TEACHER_NAME,
    updatedAt: serverTimestamp(),
  };
  if (cleanNote) {
    patch.teacherNote = cleanNote;
  } else {
    patch.teacherNote = deleteField();
  }

  try {
    await updateDoc(doc(db, 'coursePurchases', purchaseId), patch);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteCoursePurchase(
  purchaseIdRaw: string
): Promise<void> {
  const purchaseId = sanitizeId(purchaseIdRaw);
  const path = `coursePurchases/${purchaseId}`;
  try {
    await deleteDoc(doc(db, 'coursePurchases', purchaseId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}
