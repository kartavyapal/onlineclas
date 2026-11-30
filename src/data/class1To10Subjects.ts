import {
  buildCoursesAndLessonsFromSeeds,
  SUBJECT_VIDEO_URLS,
} from './subjectCourseTypes';
import { CLASS_1_TO_5_SEEDS } from './subjectsClass1To5';
import { CLASS_6_TO_8_SEEDS } from './subjectsClass6To8';
import { CLASS_9_TO_10_SEEDS } from './subjectsClass9To10';

export { SUBJECT_VIDEO_URLS };

const { courses, lessons } = buildCoursesAndLessonsFromSeeds([
  ...CLASS_1_TO_5_SEEDS,
  ...CLASS_6_TO_8_SEEDS,
  ...CLASS_9_TO_10_SEEDS,
]);

export const CLASS_1_TO_10_EXTRA_COURSES = courses;
export const CLASS_1_TO_10_EXTRA_LESSONS = lessons;
