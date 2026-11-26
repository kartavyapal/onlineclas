export type UserRole = 'teacher' | 'student';

export const SOLE_TEACHER_EMAIL = 'kartavyapal251@gmail.com';
export const SOLE_TEACHER_NAME = 'Kartavya Pal';
export const DEFAULT_COURSE_ID = 'default-systems-track';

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
  completedModules: number;
  totalModules: number;
}

export interface CourseRecord {
  courseId: string;
  title: string;
  track: string;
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
  isCustomUpload?: boolean;
  isTeacherPublished?: boolean;
  topicContext: string;
  keyTopics: string[];
  personalNotes: string;
  completed: boolean;
  completedAt?: string;
}

export type AppPage =
  | 'courses'
  | 'live'
  | 'classroom'
  | 'completion'
  | 'profile'
  | 'teacher';
