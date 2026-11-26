import { AppPage } from '../types/course';

export interface ParsedRoute {
  page: AppPage;
  courseId?: string;
  lessonId?: string;
  liveClassId?: string;
}

const VALID_PAGES: AppPage[] = [
  'courses',
  'live',
  'classroom',
  'completion',
  'profile',
  'teacher',
];

export function parseAppLocation(
  pathname = typeof window !== 'undefined' ? window.location.pathname : '/',
  hash = typeof window !== 'undefined' ? window.location.hash : ''
): ParsedRoute {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const segments = cleanPath.split('/').filter(Boolean).map(decodeURIComponent);

  if (segments.length > 0) {
    const head = segments[0] as AppPage;
    if (VALID_PAGES.includes(head)) {
      if (head === 'live') {
        return {
          page: 'live',
          liveClassId: segments[1] || undefined,
        };
      }
      if (head === 'classroom') {
        return {
          page: 'classroom',
          courseId: segments[1] || undefined,
          lessonId: segments[2] || undefined,
        };
      }
      if (head === 'completion') {
        return {
          page: 'completion',
          courseId: segments[1] || undefined,
        };
      }
      if (head === 'courses' && segments[1]) {
        return {
          page: 'classroom',
          courseId: segments[1],
          lessonId: segments[2] || undefined,
        };
      }
      return { page: head };
    }
  }

  // Fallback support for hash URLs like #live or #classroom
  const hashClean = hash.replace(/^#\/?/, '').trim();
  if (hashClean) {
    const hashSegs = hashClean.split('/').filter(Boolean).map(decodeURIComponent);
    const hashHead = hashSegs[0] as AppPage;
    if (VALID_PAGES.includes(hashHead)) {
      if (hashHead === 'live') {
        return { page: 'live', liveClassId: hashSegs[1] || undefined };
      }
      if (hashHead === 'classroom') {
        return {
          page: 'classroom',
          courseId: hashSegs[1] || undefined,
          lessonId: hashSegs[2] || undefined,
        };
      }
      return { page: hashHead };
    }
  }

  return { page: 'courses' };
}

export function buildAppPath(params: {
  page: AppPage;
  courseId?: string;
  lessonId?: string;
  liveClassId?: string;
}): string {
  switch (params.page) {
    case 'live':
      return params.liveClassId
        ? `/live/${encodeURIComponent(params.liveClassId)}`
        : '/live';
    case 'classroom':
      if (params.courseId && params.lessonId) {
        return `/classroom/${encodeURIComponent(params.courseId)}/${encodeURIComponent(params.lessonId)}`;
      }
      if (params.courseId) {
        return `/classroom/${encodeURIComponent(params.courseId)}`;
      }
      return '/classroom';
    case 'completion':
      return params.courseId
        ? `/completion/${encodeURIComponent(params.courseId)}`
        : '/completion';
    case 'profile':
      return '/profile';
    case 'teacher':
      return '/teacher';
    case 'courses':
    default:
      return '/courses';
  }
}

export function buildAbsoluteAppUrl(path: string): string {
  if (typeof window === 'undefined') return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${window.location.origin}${normalized}`;
}
