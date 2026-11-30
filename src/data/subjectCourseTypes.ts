import { CourseLesson, CourseRecord, GradeLevel } from '../types/course';

export const SUBJECT_VIDEO_URLS = {
  maths: '/videos/gyana-pulse-maths.mp4',
  science: '/videos/gyana-pulse-science.mp4',
  language: '/videos/gyana-pulse-english-hindi.mp4',
  social: '/videos/gyana-pulse-social-cs.mp4',
} as const;

export type SubjectKind = keyof typeof SUBJECT_VIDEO_URLS;

export type SchoolGradeLevel = Exclude<
  GradeLevel,
  'all' | 'fresher' | 'intermediate' | 'professional'
>;

export interface SubjectModuleSeed {
  id: string;
  title: string;
  subtitle: string;
  topicContext: string;
  keyTopics: string[];
}

export interface SubjectCourseSeed {
  courseId: string;
  gradeLevel: SchoolGradeLevel;
  title: string;
  track: string;
  description: string;
  subjectKind: SubjectKind;
  modules: SubjectModuleSeed[];
}

export function buildCoursesAndLessonsFromSeeds(seeds: SubjectCourseSeed[]): {
  courses: CourseRecord[];
  lessons: CourseLesson[];
} {
  const courses: CourseRecord[] = [];
  const lessons: CourseLesson[] = [];

  for (const seed of seeds) {
    const classNum = seed.gradeLevel.replace('class-', 'Class ');
    courses.push({
      courseId: seed.courseId,
      title: seed.title,
      track: seed.track,
      gradeLevel: seed.gradeLevel,
      description: seed.description,
      price: 0,
      currency: 'INR',
      isPublished: true,
      isDefault: true,
    });

    seed.modules.forEach((mod, index) => {
      lessons.push({
        id: mod.id,
        courseId: seed.courseId,
        order: index + 1,
        title: mod.title,
        subtitle: mod.subtitle,
        durationLabel: `${classNum} · 32:00 Animated + Voice`,
        videoUrl: SUBJECT_VIDEO_URLS[seed.subjectKind],
        posterUrl: '',
        sourceType: 'builtin',
        topicContext: mod.topicContext,
        keyTopics: mod.keyTopics,
        personalNotes: '',
        completed: false,
      });
    });
  }

  return { courses, lessons };
}
