import {
  AssessmentQuestionItem,
  CERTIFICATE_MIN_PASS_PCT,
  CertificateEligibility,
  ClassAssessmentRecord,
  CourseLesson,
  CourseRecord,
  GradeLevel,
  TestSubmissionRecord,
} from '../types/course';
import { getDailyAssessmentForGrade } from '../data/classCurriculum';

export interface BuiltModuleTest {
  testId: string;
  title: string;
  description: string;
  passingScorePct: number;
  isTeacherCustom: boolean;
  questions: AssessmentQuestionItem[];
}

const DISTRIBUTED_SYSTEMS_QUESTIONS: AssessmentQuestionItem[] = [
  {
    id: 'mod-dist-1',
    prompt:
      'Which component first distributes incoming client HTTPS requests across healthy application instances?',
    options: [
      'Load Balancer',
      'Analytics Warehouse',
      'Polymer Separator',
      'CSS Stylesheet',
    ],
    correctIndex: 0,
  },
  {
    id: 'mod-dist-2',
    prompt:
      'What primary responsibilities belong to the API Gateway in this architecture?',
    options: [
      'Physical copper foil cooling',
      'Authentication, rate limiting, and request routing',
      'Replacing primary keys with HTML tags',
      'Storing browser cookies permanently',
    ],
    correctIndex: 1,
  },
  {
    id: 'mod-dist-3',
    prompt: 'Why is a Redis TTL cache placed in front of the primary database?',
    options: [
      'To disable HTTPS encryption',
      'To delete write transactions automatically',
      'To serve frequent reads quickly with low latency',
      'To block read replicas from syncing',
    ],
    correctIndex: 2,
  },
  {
    id: 'mod-dist-4',
    prompt:
      'How do read-heavy systems scale database reads without overloading the primary write node?',
    options: [
      'By dropping all indexes',
      'By routing read queries to database read replicas',
      'By writing every query to localStorage',
      'By removing the Load Balancer',
    ],
    correctIndex: 1,
  },
  {
    id: 'mod-dist-5',
    prompt:
      'Which downstream system receives structured operational data for reporting without slowing live API writes?',
    options: [
      'Analytics Warehouse',
      'Browser Popup Blocker',
      'Graphite Anode',
      'Monitor Refresh Rate',
    ],
    correctIndex: 0,
  },
];

const BATTERY_CHEMISTRY_QUESTIONS: AssessmentQuestionItem[] = [
  {
    id: 'mod-bat-1',
    prompt:
      'Which two electrode materials are featured in the Lithium-Ion cell studied in this module?',
    options: [
      'Copper anode and plastic cathode',
      'Graphite anode and LiCoO2 cathode',
      'SQL anode and Redis cathode',
      'Aluminum electrolyte and steel separator',
    ],
    correctIndex: 1,
  },
  {
    id: 'mod-bat-2',
    prompt:
      'What role does the porous polymer separator soaked in electrolyte play inside the cell?',
    options: [
      'It allows Li+ ions to pass while preventing direct electrode short circuits',
      'It generates 220V AC power directly',
      'It blocks both ions and electrons completely',
      'It acts as the external charging cable',
    ],
    correctIndex: 0,
  },
  {
    id: 'mod-bat-3',
    prompt:
      'During the discharge cycle powering a 3.7V load, which way do Li+ ions travel inside the electrolyte?',
    options: [
      'Out of the battery into the charger',
      'From the LiCoO2 cathode back to copper foil only',
      'From the graphite anode through the separator toward the LiCoO2 cathode',
      'They stay stationary during discharge',
    ],
    correctIndex: 2,
  },
  {
    id: 'mod-bat-4',
    prompt:
      'What external voltage source drives the recharge cycle in the lecture diagram?',
    options: [
      'An external 4.2V power source',
      'A 0.5V solar toy cell',
      'A 120V AC wall heater',
      'No voltage source is needed',
    ],
    correctIndex: 0,
  },
  {
    id: 'mod-bat-5',
    prompt:
      'Which metals act as current collectors on the two sides of the Lithium-Ion cell?',
    options: [
      'Wood and glass',
      'Copper and aluminum current collectors',
      'Plastic and paper',
      'Silicon and sulfur',
    ],
    correctIndex: 1,
  },
];

const STARTER_GRADE_MAP: Record<string, Exclude<GradeLevel, 'all'>> = {
  'starter-class-1-core': 'class-1',
  'starter-class-2-core': 'class-2',
  'starter-class-3-core': 'class-3',
  'starter-class-4-core': 'class-4',
  'starter-class-5-core': 'class-5',
  'starter-class-6-core': 'class-6',
  'starter-class-7-core': 'class-7',
  'starter-class-8-core': 'class-8',
  'starter-class-9-core': 'class-9',
  'starter-class-10-core': 'class-10',
  'starter-fresher-core': 'fresher',
  'starter-intermediate-core': 'intermediate',
  'starter-professional-core': 'professional',
};

function buildQuestionsForCustomModule(
  lesson: CourseLesson,
  course?: CourseRecord
): AssessmentQuestionItem[] {
  const courseTitle = course?.title || 'this Gyana Pulse course';
  const courseTrack = course?.track || 'Course Track';
  const topicA =
    lesson.keyTopics[0] || lesson.subtitle || `Core principles of ${lesson.title}`;
  const topicB =
    lesson.keyTopics[1] ||
    lesson.topicContext ||
    `Practical workflow in ${lesson.title}`;
  const contextSnippet = (lesson.topicContext || lesson.subtitle || lesson.title)
    .trim()
    .slice(0, 140);

  return [
    {
      id: `${lesson.id}-q1`,
      prompt: `Which lecture module are you completing right now in ${courseTitle}?`,
      options: [
        'Unrelated Archive Session',
        lesson.title,
        'Offline Driver Setup Only',
        'System Maintenance Log',
      ],
      correctIndex: 1,
    },
    {
      id: `${lesson.id}-q2`,
      prompt: `Which subject track does "${lesson.title}" belong to?`,
      options: [
        courseTrack,
        'Unlisted Legacy Track',
        'Deprecated Hardware Track',
        'Random Media Playlist',
      ],
      correctIndex: 0,
    },
    {
      id: `${lesson.id}-q3`,
      prompt: `Which statement best matches the core concept taught in "${lesson.title}"?`,
      options: [
        'Skip the lecture completely without reviewing key concepts',
        'Disable audio and close the classroom immediately',
        topicA,
        'Avoid taking any study notes or practice checks',
      ],
      correctIndex: 2,
    },
    {
      id: `${lesson.id}-q4`,
      prompt: `According to the lecture overview ("${contextSnippet}"), what should a student master in this module?`,
      options: [
        'Only memorizing random numbers unrelated to the lesson',
        'Deleting personal study notes before finishing',
        'Ignoring teacher instructions and test checks',
        topicB,
      ],
      correctIndex: 3,
    },
    {
      id: `${lesson.id}-q5`,
      prompt: `What minimum Module Test percentage is required to pass "${lesson.title}" and qualify for the Course Certificate?`,
      options: [
        '25% or higher',
        '50% or higher',
        `${CERTIFICATE_MIN_PASS_PCT}% or higher`,
        '10% or higher',
      ],
      correctIndex: 2,
    },
  ];
}

export function buildModuleTestForLesson(
  lesson: CourseLesson,
  course: CourseRecord | undefined,
  teacherAssessments: ClassAssessmentRecord[]
): BuiltModuleTest {
  const customModuleAssessment = teacherAssessments.find(
    (a) =>
      a.moduleId === lesson.id ||
      (a.frequency === 'module' &&
        a.courseId &&
        lesson.courseId &&
        a.courseId === lesson.courseId &&
        !a.moduleId)
  );

  if (customModuleAssessment && customModuleAssessment.questions.length > 0) {
    return {
      testId: lesson.id,
      title: customModuleAssessment.title,
      description:
        customModuleAssessment.description ||
        `Teacher-published module test for "${lesson.title}". Pass with ${Math.max(
          CERTIFICATE_MIN_PASS_PCT,
          customModuleAssessment.passingScorePct
        )}%+ to qualify for your certificate.`,
      passingScorePct: Math.max(
        CERTIFICATE_MIN_PASS_PCT,
        customModuleAssessment.passingScorePct
      ),
      isTeacherCustom: true,
      questions: customModuleAssessment.questions,
    };
  }

  if (lesson.id === 'lesson-2-distributed-systems') {
    return {
      testId: lesson.id,
      title: `${lesson.title} — Module Test`,
      description: `Pass this module test with at least ${CERTIFICATE_MIN_PASS_PCT}% to mark "${lesson.title}" complete and qualify for the Course Certificate.`,
      passingScorePct: CERTIFICATE_MIN_PASS_PCT,
      isTeacherCustom: false,
      questions: DISTRIBUTED_SYSTEMS_QUESTIONS,
    };
  }

  if (lesson.id === 'lesson-3-battery-chemistry') {
    return {
      testId: lesson.id,
      title: `${lesson.title} — Module Test`,
      description: `Pass this module test with at least ${CERTIFICATE_MIN_PASS_PCT}% to mark "${lesson.title}" complete and qualify for the Course Certificate.`,
      passingScorePct: CERTIFICATE_MIN_PASS_PCT,
      isTeacherCustom: false,
      questions: BATTERY_CHEMISTRY_QUESTIONS,
    };
  }

  const starterGrade = STARTER_GRADE_MAP[lesson.id];
  if (starterGrade) {
    const bank = getDailyAssessmentForGrade(starterGrade, 'module-core');
    return {
      testId: lesson.id,
      title: `${lesson.title} — Module Test`,
      description: `Pass this ${starterGrade.replace('-', ' ').toUpperCase()} module test with at least ${CERTIFICATE_MIN_PASS_PCT}% to complete this module and unlock the Certificate.`,
      passingScorePct: CERTIFICATE_MIN_PASS_PCT,
      isTeacherCustom: false,
      questions: bank.questions,
    };
  }

  return {
    testId: lesson.id,
    title: `${lesson.title} — Module Test`,
    description: `Pass this module test with at least ${CERTIFICATE_MIN_PASS_PCT}% to complete "${lesson.title}" and qualify for the Course Certificate.`,
    passingScorePct: CERTIFICATE_MIN_PASS_PCT,
    isTeacherCustom: false,
    questions: buildQuestionsForCustomModule(lesson, course),
  };
}

export function getBestModulePassPct(
  lesson: CourseLesson,
  studentSubmissions: TestSubmissionRecord[]
): { passed: boolean; bestPct: number; attemptCount: number } {
  const matchingSubs = studentSubmissions.filter(
    (s) =>
      s.testType === 'module' &&
      (s.moduleId === lesson.id || s.testId === lesson.id)
  );
  let bestPct =
    typeof lesson.moduleTestPct === 'number' ? lesson.moduleTestPct : 0;
  let passed =
    Boolean(lesson.moduleTestPassed) && bestPct >= CERTIFICATE_MIN_PASS_PCT;

  for (const sub of matchingSubs) {
    if (sub.scorePct > bestPct) {
      bestPct = sub.scorePct;
    }
    if (sub.passed && sub.scorePct >= CERTIFICATE_MIN_PASS_PCT) {
      passed = true;
    }
  }

  return {
    passed,
    bestPct,
    attemptCount: matchingSubs.length,
  };
}

export function evaluateCourseCertificateEligibility(
  lessons: CourseLesson[],
  studentSubmissions: TestSubmissionRecord[]
): CertificateEligibility {
  if (lessons.length === 0) {
    return {
      eligible: false,
      totalModules: 0,
      passedModuleTests: 0,
      missingLessons: [],
      averageTestPct: 0,
      reason: 'This course has no published modules yet.',
    };
  }

  const missingLessons: CourseLesson[] = [];
  let passedCount = 0;
  let pctSum = 0;

  for (const lesson of lessons) {
    const status = getBestModulePassPct(lesson, studentSubmissions);
    if (status.passed && lesson.completed) {
      passedCount += 1;
      pctSum += status.bestPct;
    } else {
      missingLessons.push(lesson);
    }
  }

  if (missingLessons.length > 0) {
    return {
      eligible: false,
      totalModules: lessons.length,
      passedModuleTests: passedCount,
      missingLessons,
      averageTestPct:
        passedCount > 0 ? Math.round(pctSum / passedCount) : 0,
      reason: `Pass the Module Test with ${CERTIFICATE_MIN_PASS_PCT}%+ inside ${missingLessons.length} remaining module${missingLessons.length === 1 ? '' : 's'} to unlock your Certificate.`,
    };
  }

  return {
    eligible: true,
    totalModules: lessons.length,
    passedModuleTests: passedCount,
    missingLessons: [],
    averageTestPct: Math.round(pctSum / lessons.length),
    reason: `All ${lessons.length} module tests passed with ${CERTIFICATE_MIN_PASS_PCT}%+! Certificate unlocked.`,
  };
}
