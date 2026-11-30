export type UserRole = 'teacher' | 'student';

export const SOLE_TEACHER_EMAIL = 'kartavyapal251@gmail.com';
export const SOLE_TEACHER_NAME = 'Kartavya Pal';
export const DEFAULT_COURSE_ID = 'default-systems-track';

export type GradeLevel =
  | 'all'
  | 'fresher'
  | 'intermediate'
  | 'professional'
  | 'class-1'
  | 'class-2'
  | 'class-3'
  | 'class-4'
  | 'class-5'
  | 'class-6'
  | 'class-7'
  | 'class-8'
  | 'class-9'
  | 'class-10'
  | 'adult-science';

export const ALLOWED_GRADE_LEVELS: GradeLevel[] = [
  'all',
  'fresher',
  'intermediate',
  'professional',
  'class-1',
  'class-2',
  'class-3',
  'class-4',
  'class-5',
  'class-6',
  'class-7',
  'class-8',
  'class-9',
  'class-10',
  'adult-science',
];

export const GRADE_LEVEL_OPTIONS: Array<{
  value: GradeLevel;
  label: string;
  shortLabel: string;
}> = [
  { value: 'all', label: 'All Classes (1–10, Adult Science & Backup)', shortLabel: 'All Classes' },
  { value: 'adult-science', label: 'Adult Simple Science (सरल विज्ञान · Hindi / Hinglish)', shortLabel: 'Adult Science' },
  { value: 'fresher', label: 'Fresher (Backup / Starter)', shortLabel: 'Fresher' },
  { value: 'intermediate', label: 'Intermediate (Backup)', shortLabel: 'Intermediate' },
  { value: 'professional', label: 'Professional (Backup)', shortLabel: 'Professional' },
  { value: 'class-1', label: 'Class 1', shortLabel: 'Class 1' },
  { value: 'class-2', label: 'Class 2', shortLabel: 'Class 2' },
  { value: 'class-3', label: 'Class 3', shortLabel: 'Class 3' },
  { value: 'class-4', label: 'Class 4', shortLabel: 'Class 4' },
  { value: 'class-5', label: 'Class 5', shortLabel: 'Class 5' },
  { value: 'class-6', label: 'Class 6', shortLabel: 'Class 6' },
  { value: 'class-7', label: 'Class 7', shortLabel: 'Class 7' },
  { value: 'class-8', label: 'Class 8', shortLabel: 'Class 8' },
  { value: 'class-9', label: 'Class 9', shortLabel: 'Class 9' },
  { value: 'class-10', label: 'Class 10', shortLabel: 'Class 10' },
];

export const STUDENT_CLASS_OPTIONS = GRADE_LEVEL_OPTIONS.filter(
  (g) => g.value !== 'all'
);

export const CLASS_ONLY_OPTIONS = GRADE_LEVEL_OPTIONS.filter((g) =>
  g.value.startsWith('class-')
);

export const BACKUP_LEVEL_OPTIONS = GRADE_LEVEL_OPTIONS.filter(
  (g) =>
    g.value === 'fresher' ||
    g.value === 'intermediate' ||
    g.value === 'professional'
);

export const ADULT_SCIENCE_OPTIONS = GRADE_LEVEL_OPTIONS.filter(
  (g) => g.value === 'adult-science'
);

export function isBackupGradeLevel(grade?: GradeLevel): boolean {
  return (
    grade === 'fresher' ||
    grade === 'intermediate' ||
    grade === 'professional'
  );
}

export function isSchoolClassGradeLevel(grade?: GradeLevel): boolean {
  return typeof grade === 'string' && grade.startsWith('class-');
}

export function isAdultScienceGradeLevel(grade?: GradeLevel): boolean {
  return grade === 'adult-science';
}

export function sanitizeGradeLevel(raw: unknown): GradeLevel {
  if (typeof raw === 'string') {
    const cleaned = raw.trim().toLowerCase() as GradeLevel;
    if (ALLOWED_GRADE_LEVELS.includes(cleaned)) {
      return cleaned;
    }
  }
  return 'fresher';
}

export function formatGradeLevelLabel(grade?: GradeLevel): string {
  if (!grade) return 'All Classes';
  const match = GRADE_LEVEL_OPTIONS.find((g) => g.value === grade);
  return match ? match.shortLabel : 'All Classes';
}

export type LearningGoal = 'studying_in_class' | 'backup' | 'adult_science';

export function sanitizeLearningGoal(raw: unknown): LearningGoal | undefined {
  if (typeof raw === 'string') {
    const cleaned = raw.trim().toLowerCase();
    if (cleaned === 'backup') return 'backup';
    if (cleaned === 'adult_science') return 'adult_science';
    if (cleaned === 'studying_in_class') return 'studying_in_class';
  }
  return undefined;
}

export function formatLearningGoalLabel(goal?: LearningGoal): string {
  if (goal === 'backup') return 'Learn Backup & Revision';
  if (goal === 'adult_science') return 'Adult Simple Science';
  return 'Studying in Class';
}

export type LectureLanguageMode = 'hi' | 'hinglish';

export function sanitizeLectureLanguage(raw: unknown): LectureLanguageMode {
  if (typeof raw === 'string' && raw.trim().toLowerCase() === 'hinglish') {
    return 'hinglish';
  }
  return 'hi';
}

export type CurrencyCode = 'INR' | 'USD' | 'EUR';

export function formatPriceLabel(
  price: number | undefined,
  currency: CurrencyCode | undefined
): string {
  const num = typeof price === 'number' && !Number.isNaN(price) ? price : 0;
  if (num <= 0) return 'Free';
  const cur = currency || 'INR';
  const symbol = cur === 'USD' ? '$' : cur === 'EUR' ? '€' : '₹';
  const formatted = Number.isInteger(num) ? num.toLocaleString() : num.toFixed(2);
  return `${symbol}${formatted}`;
}

export interface UserProfileData {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
  currentProfession: string;
  previousProfession: string;
  gradeLevel?: GradeLevel;
  learningGoal?: LearningGoal;
  preferredLanguage?: LectureLanguageMode;
  photoUrl?: string;
}

export interface EmailAccountRecord {
  emailId: string;
  email: string;
  label: string;
  isActiveContact: boolean;
}

export interface StudentDirectoryRecord {
  uid: string;
  displayName: string;
  role: UserRole;
  currentProfession: string;
  previousProfession: string;
  gradeLevel?: GradeLevel;
  learningGoal?: LearningGoal;
  completedModules: number;
  totalModules: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CourseRecord {
  courseId: string;
  title: string;
  track: string;
  gradeLevel?: GradeLevel;
  description: string;
  price: number;
  currency: CurrencyCode;
  isPublished: boolean;
  isDefault?: boolean;
}

export type LessonSourceType =
  | 'builtin'
  | 'external_stream'
  | 'uploaded_file'
  | 'local';

export interface VideoCutSegment {
  startSec: number;
  endSec: number;
}

export interface PublishedCourseModuleRecord {
  moduleId: string;
  courseId: string;
  order: number;
  title: string;
  subtitle: string;
  durationLabel: string;
  sourceType: 'external_stream' | 'uploaded_file';
  mediaKey: string;
  mediaUrl?: string;
  topicContext: string;
  clipStartSec?: number;
  cutEndSec?: number;
  cutSegments?: VideoCutSegment[];
  maskSubscribeOverlay?: boolean;
  isPublished: boolean;
}

export type LiveClassStatus = 'scheduled' | 'live' | 'ended';
export type LiveClassStreamType =
  | 'live_broadcast'
  | 'external_stream'
  | 'live_url';

export interface LiveClassRecord {
  classId: string;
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
  isPublished: boolean;
}

export const CERTIFICATE_MIN_PASS_PCT = 80;

export interface CourseLesson {
  id: string;
  courseId?: string;
  order: number;
  title: string;
  subtitle: string;
  durationLabel: string;
  videoUrl: string;
  posterUrl: string;
  sourceType?: LessonSourceType;
  mediaKey?: string;
  clipStartSec?: number;
  cutEndSec?: number;
  cutSegments?: VideoCutSegment[];
  maskSubscribeOverlay?: boolean;
  isCustomUpload?: boolean;
  isTeacherPublished?: boolean;
  topicContext: string;
  keyTopics: string[];
  personalNotes: string;
  completed: boolean;
  completedAt?: string;
  moduleTestScore?: number;
  moduleTestTotal?: number;
  moduleTestPct?: number;
  moduleTestPassed?: boolean;
  moduleTestSubmittedAt?: string;
}

export type AssessmentFrequency = 'daily' | 'class' | 'module';

export interface AssessmentQuestionItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
}

export interface ClassAssessmentRecord {
  assessmentId: string;
  title: string;
  description: string;
  gradeLevel: GradeLevel;
  frequency: AssessmentFrequency;
  scheduledDate?: string;
  courseId?: string;
  moduleId?: string;
  passingScorePct: number;
  questions: AssessmentQuestionItem[];
  isPublished: boolean;
  isBuiltInDaily?: boolean;
}

export type TestSubmissionType = 'module' | 'course' | 'daily' | 'class';

export interface TestSubmissionRecord {
  submissionId: string;
  studentUid: string;
  studentName: string;
  gradeLevel: GradeLevel;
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
  sharedWithStudent: boolean;
  teacherNote?: string;
  sharedBy?: string;
  sharedAt?: string;
  submittedAt: string;
}

export interface CertificateEligibility {
  eligible: boolean;
  totalModules: number;
  passedModuleTests: number;
  missingLessons: CourseLesson[];
  averageTestPct: number;
  reason: string;
}

export type AppPage =
  | 'courses'
  | 'live'
  | 'classroom'
  | 'completion'
  | 'profile'
  | 'teacher';

export interface TeacherRoleConfig {
  teacherEmail: string;
  teacherName: string;
  previousTeacherEmail?: string;
  teacherEmails: string[];
}

export interface ClaimedFreeCourseReward {
  courseId: string;
  courseTitle: string;
  originalPrice: number;
  currency: CurrencyCode;
  unlockedCount: number;
  unlockCode?: string;
  claimedAt: string;
}

export interface TeacherPaymentConfig {
  upiId: string;
  payeeName: string;
  bankName?: string;
}

export type CoursePurchaseMethod = 'upi_qr' | 'badge_number' | 'teacher_grant';
export type CoursePurchaseStatus = 'unlocked' | 'revoked';

export interface CoursePurchaseRecord {
  purchaseId: string;
  studentUid: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  amount: number;
  currency: CurrencyCode;
  paymentMethod: CoursePurchaseMethod;
  utrReference?: string;
  payeeUpiId?: string;
  status: CoursePurchaseStatus;
  teacherNote?: string;
  verifiedBy?: string;
  createdAt?: string;
}
