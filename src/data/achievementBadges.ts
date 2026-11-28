import { CourseLesson, CourseRecord } from '../types/course';

export type AchievementBadgeId =
  | 'curriculum-finisher'
  | 'study-chronicler'
  | 'honor-scholar'
  | 'assessment-mastery'
  | 'perfect-distinction'
  | 'course-honors';

export interface AchievementBadgeDefinition {
  id: AchievementBadgeId;
  title: string;
  subtitle: string;
  requirement: string;
  minScorePct?: number;
  requiresCourseCompletion?: boolean;
  kind: 'curriculum' | 'notes' | 'assessment' | 'honors';
  imageUrl: string;
}

export interface AssessmentResultRecord {
  courseId: string;
  courseTitle: string;
  score: number;
  total: number;
  scorePct: number;
  passed: boolean;
  completedAt: string;
}

export const FREE_COURSE_ACHIEVEMENT_TARGET = 5;

export const ACHIEVEMENT_BADGES: AchievementBadgeDefinition[] = [
  {
    id: 'curriculum-finisher',
    title: 'Curriculum Finisher',
    subtitle: 'Full Module Completion',
    requirement: 'Complete all video modules in any course',
    kind: 'curriculum',
    imageUrl: '/src/assets/images/badge_curriculum_finisher_1795768104083.jpg',
  },
  {
    id: 'study-chronicler',
    title: 'Study Notes Scholar',
    subtitle: 'Active Study Notes',
    requirement: 'Save personal or AI study notes in 2+ video modules',
    kind: 'notes',
    imageUrl: '/src/assets/images/badge_study_notes_scholar_1795768103666.jpg',
  },
  {
    id: 'honor-scholar',
    title: 'Honor Scholar',
    subtitle: 'High-Score Assessment Pass',
    requirement: 'Pass any course assessment with 80%+ score',
    minScorePct: 80,
    kind: 'assessment',
    imageUrl: '/src/assets/images/badge_honor_scholar_1795767830976.jpg',
  },
  {
    id: 'assessment-mastery',
    title: 'Assessment Mastery',
    subtitle: 'Top-Tier Excellence',
    requirement: 'Pass a course assessment with 90%+ score',
    minScorePct: 90,
    kind: 'assessment',
    imageUrl: '/src/assets/images/badge_assessment_mastery_1795767831336.jpg',
  },
  {
    id: 'perfect-distinction',
    title: '100% Distinction',
    subtitle: 'Perfect Assessment Score',
    requirement: 'Achieve 100% on any course assessment',
    minScorePct: 100,
    kind: 'assessment',
    imageUrl: '/src/assets/images/badge_perfect_distinction_1795767832284.jpg',
  },
  {
    id: 'course-honors',
    title: 'Course Honors',
    subtitle: 'Full Curriculum + High Score',
    requirement: 'Pass assessment (80%+) and complete all course modules',
    minScorePct: 80,
    requiresCourseCompletion: true,
    kind: 'honors',
    imageUrl: '/src/assets/images/badge_course_honors_1795767832503.jpg',
  },
];

export interface EvaluatedBadge extends AchievementBadgeDefinition {
  unlocked: boolean;
  bestScorePct: number;
  earnedCourseTitle?: string;
  earnedAt?: string;
}

export function evaluateUserBadges(
  assessmentResults: Record<string, AssessmentResultRecord>,
  courses: CourseRecord[],
  getCourseStats: (courseId: string) => { total: number; completed: number },
  allLessons: CourseLesson[] = []
): {
  badges: EvaluatedBadge[];
  unlockedCount: number;
  totalCount: number;
  highestScorePct: number;
  eligibleForFreeCourse: boolean;
} {
  const results = Object.values(assessmentResults);
  let highestResult: AssessmentResultRecord | undefined;

  for (const res of results) {
    if (!highestResult || res.scorePct > highestResult.scorePct) {
      highestResult = res;
    }
  }

  const highestScorePct = highestResult ? highestResult.scorePct : 0;

  let completedCourseTitle: string | undefined;
  for (const course of courses) {
    const stats = getCourseStats(course.courseId);
    if (stats.total > 0 && stats.completed >= stats.total) {
      completedCourseTitle = course.title;
      break;
    }
  }

  const notedModulesCount = allLessons.filter(
    (l) => l.personalNotes.trim().length > 0
  ).length;

  let honorsResult: AssessmentResultRecord | undefined;
  for (const course of courses) {
    const res = assessmentResults[course.courseId];
    if (!res || !res.passed || res.scorePct < 80) continue;
    const stats = getCourseStats(course.courseId);
    if (stats.total > 0 && stats.completed >= stats.total) {
      if (!honorsResult || res.scorePct > honorsResult.scorePct) {
        honorsResult = res;
      }
    }
  }

  const badges: EvaluatedBadge[] = ACHIEVEMENT_BADGES.map((badge) => {
    if (badge.kind === 'curriculum') {
      return {
        ...badge,
        unlocked: Boolean(completedCourseTitle),
        bestScorePct: highestScorePct,
        earnedCourseTitle: completedCourseTitle,
      };
    }

    if (badge.kind === 'notes') {
      return {
        ...badge,
        unlocked: notedModulesCount >= 2,
        bestScorePct: highestScorePct,
        earnedCourseTitle:
          notedModulesCount >= 2
            ? `${notedModulesCount} Modules with Notes`
            : undefined,
      };
    }

    if (badge.requiresCourseCompletion) {
      return {
        ...badge,
        unlocked: Boolean(honorsResult),
        bestScorePct: honorsResult ? honorsResult.scorePct : highestScorePct,
        earnedCourseTitle: honorsResult?.courseTitle,
        earnedAt: honorsResult?.completedAt,
      };
    }

    const threshold = badge.minScorePct || 80;
    const qualifying = results
      .filter((r) => r.passed && r.scorePct >= threshold)
      .sort((a, b) => b.scorePct - a.scorePct)[0];

    return {
      ...badge,
      unlocked: Boolean(qualifying),
      bestScorePct: qualifying ? qualifying.scorePct : highestScorePct,
      earnedCourseTitle: qualifying?.courseTitle,
      earnedAt: qualifying?.completedAt,
    };
  });

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return {
    badges,
    unlockedCount,
    totalCount: badges.length,
    highestScorePct,
    eligibleForFreeCourse: unlockedCount >= FREE_COURSE_ACHIEVEMENT_TARGET,
  };
}
