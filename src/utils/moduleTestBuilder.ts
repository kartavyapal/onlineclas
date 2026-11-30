import {
  AssessmentQuestionItem,
  CERTIFICATE_MIN_PASS_PCT,
  CertificateEligibility,
  ClassAssessmentRecord,
  CourseLesson,
  CourseRecord,
  GradeLevel,
  LectureLanguageMode,
  TestSubmissionRecord,
} from '../types/course';
import { getDailyAssessmentForGrade } from '../data/classCurriculum';
import {
  buildAdultModuleTestQuestions,
  getAdultScienceMetaByLessonId,
} from '../data/adultScienceCourses';
import {
  buildBackupModuleTestQuestions,
  getBackupModuleMetaByLessonId,
} from '../data/backupCoursesAndScience';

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

const STARTER_MODULE_QUESTION_BANKS: Record<string, AssessmentQuestionItem[]> = {
  // Fresher Backup
  'starter-fresher-core': [
    { id: 'frm1-1', prompt: 'If all roses are flowers and some flowers fade quickly, which statement is definitely true?', options: ['All roses fade quickly', 'Every rose is a flower', 'No flowers fade quickly', 'All flowers are roses'], correctIndex: 1 },
    { id: 'frm1-2', prompt: 'What is the next number in the sequence: 2, 6, 12, 20, 30, __?', options: ['36', '40', '42', '44'], correctIndex: 2 },
    { id: 'frm1-3', prompt: 'What is the best approach when solving a complex multi-part problem?', options: ['Break it into small, verifiable steps', 'Guess randomly without checking', 'Skip the first two requirements', 'Ignore edge cases'], correctIndex: 0 },
    { id: 'frm1-4', prompt: 'What is 15% of 200?', options: ['15', '25', '30', '45'], correctIndex: 2 },
    { id: 'frm1-5', prompt: 'In "A = 1, B = 2, C = 3", what is the sum of C + A + B?', options: ['5', '6', '7', '4'], correctIndex: 1 },
  ],

  // Intermediate Backup
  'starter-intermediate-core': [
    { id: 'intm1-1', prompt: 'A course fee of ₹1,000 is increased by 20% and then discounted by 20%. What is the final price?', options: ['₹1,000', '₹960', '₹980', '₹1,040'], correctIndex: 1 },
    { id: 'intm1-2', prompt: 'If a script processes 250 records in 5 seconds, how many records can it process in 1 minute at the same rate?', options: ['1,500', '2,500', '3,000', '5,000'], correctIndex: 2 },
    { id: 'intm1-3', prompt: 'Two numbers are in the ratio 3 : 5 and their sum is 64. What is the larger number?', options: ['24', '32', '40', '48'], correctIndex: 2 },
    { id: 'intm1-4', prompt: 'If average score across 4 tests is 85%, what is the sum of the 4 percentage scores?', options: ['320', '340', '350', '360'], correctIndex: 1 },
    { id: 'intm1-5', prompt: 'Why are sanity bounds helpful after solving a quantitative problem?', options: ['They catch decimal or order-of-magnitude errors early', 'They eliminate the need to read units', 'They make answers negative', 'They disable rounding'], correctIndex: 0 },
  ],

  // Professional Backup
  'starter-professional-core': [
    { id: 'prom1-1', prompt: 'Why do production engineering teams monitor p95 or p99 latency rather than mean latency alone?', options: ['Mean latency hides slow tail requests experienced by many real users', 'Mean latency cannot be calculated for milliseconds', 'p99 is always smaller than the median', 'Monitoring averages violates HTTP specs'], correctIndex: 0 },
    { id: 'prom1-2', prompt: 'What makes a network mutation endpoint idempotent?', options: ['It only accepts GET requests', 'Repeating the same request multiple times produces the same server state as executing it once', 'It disables retries completely', 'It caches responses forever'], correctIndex: 1 },
    { id: 'prom1-3', prompt: 'Which strategy prevents thousands of clients from retrying simultaneously after a brief outage?', options: ['Immediate zero-delay retry loop', 'Exponential backoff with randomized jitter', 'Disabling timeouts', 'Doubling payload size on retry'], correctIndex: 1 },
    { id: 'prom1-4', prompt: 'Why should external network calls always specify explicit request timeouts?', options: ['To prevent stuck connections from exhausting worker threads/memory', 'To force every request to fail', 'To bypass TLS', 'To double bandwidth cost'], correctIndex: 0 },
    { id: 'prom1-5', prompt: 'What does an idempotency key help prevent in payment or checkout APIs?', options: ['Duplicate charges caused by safe client retries', 'HTTPS handshakes', 'Database indexing', 'Password hashing'], correctIndex: 0 },
  ],
};

const STARTER_GRADE_MAP: Record<string, Exclude<GradeLevel, 'all'>> = {
  'starter-fresher-core': 'fresher',
  'starter-intermediate-core': 'intermediate',
  'starter-professional-core': 'professional',
};

function buildQuestionsForCustomModule(
  lesson: CourseLesson,
  course?: CourseRecord
): AssessmentQuestionItem[] {
  const courseTrack = course?.track || 'Subject Curriculum';
  const topicA =
    lesson.keyTopics[0] || lesson.subtitle || `Core principles of ${lesson.title}`;
  const topicB =
    lesson.keyTopics[1] ||
    lesson.topicContext ||
    `Key methods taught in ${lesson.title}`;
  const topicC =
    lesson.keyTopics[2] || `Applied problem solving in ${lesson.title}`;
  const topicD =
    lesson.keyTopics[3] ||
    `Practical review and concept verification for ${lesson.title}`;
  const contextSnippet = (lesson.topicContext || lesson.subtitle || lesson.title)
    .trim()
    .slice(0, 140);

  const isHindiModule =
    lesson.id.includes('-hin-') ||
    /[\u0900-\u097F]/.test(`${lesson.title} ${lesson.subtitle} ${lesson.topicContext}`);

  if (isHindiModule) {
    return [
      {
        id: `${lesson.id}-q1`,
        prompt: `${courseTrack} के अध्याय "${lesson.title}" का प्रथम मुख्य विषय क्या है?`,
        options: [
          topicA,
          'बिना अभ्यास किए पूरा पाठ छोड़ देना',
          'असंबंधित तकनीकी सेटिंग बदलना',
          'बिना उदाहरण पढ़े उत्तर लिखना',
        ],
        correctIndex: 0,
      },
      {
        id: `${lesson.id}-q2`,
        prompt: `पाठ के सारांश ("${contextSnippet}") के अनुसार "${lesson.title}" किस कौशल को विकसित करता है?`,
        options: [
          'व्याकरण नियम व उदाहरण अनदेखा करना',
          topicB,
          'अध्ययन नोट्स को मिटा देना',
          'बिना प्रश्न पढ़े अनुमान लगाना',
        ],
        correctIndex: 1,
      },
      {
        id: `${lesson.id}-q3`,
        prompt: `"${lesson.title}" के अंतर्गत निम्नलिखित में से कौन-सा बिंदु सही है?`,
        options: [
          'हल किए गए उदाहरणों से बचना',
          'असंबंधित तथ्यों को रटना',
          topicC,
          'शुद्ध लेखन का अभ्यास न करना',
        ],
        correctIndex: 2,
      },
      {
        id: `${lesson.id}-q4`,
        prompt: `विद्यार्थी "${lesson.title}" (${lesson.subtitle}) में सीखे गए ज्ञान का उपयोग कैसे करते हैं?`,
        options: [
          'अभ्यास प्रश्न खाली छोड़कर',
          'मात्रा और विराम चिह्नों की उपेक्षा करके',
          'अध्याय से बाहर के शब्द लिखकर',
          topicD,
        ],
        correctIndex: 3,
      },
      {
        id: `${lesson.id}-q5`,
        prompt: `"${lesson.title}" पूरा करने और सर्टिफिकेट के लिए पात्र होने हेतु मॉड्यूल टेस्ट में न्यूनतम कितने प्रतिशत अंक आवश्यक हैं?`,
        options: [
          '25% या अधिक',
          '50% या अधिक',
          `${CERTIFICATE_MIN_PASS_PCT}% या अधिक`,
          '10% या अधिक',
        ],
        correctIndex: 2,
      },
    ];
  }

  return [
    {
      id: `${lesson.id}-q1`,
      prompt: `In ${courseTrack}, which core concept is covered first in "${lesson.title}"?`,
      options: [
        topicA,
        'Skipping the chapter syllabus without practice',
        'Unrelated hardware driver configuration',
        'Closing notes without solving exercises',
      ],
      correctIndex: 0,
    },
    {
      id: `${lesson.id}-q2`,
      prompt: `According to the lesson overview ("${contextSnippet}"), which skill does "${lesson.title}" build?`,
      options: [
        'Ignoring formulas, rules, and textbook examples',
        topicB,
        'Deleting classroom notes before revision',
        'Guessing answers without reading questions',
      ],
      correctIndex: 1,
    },
    {
      id: `${lesson.id}-q3`,
      prompt: `Which statement reflects a key learning point from "${lesson.title}"?`,
      options: [
        'Avoiding worked examples and visual steps',
        'Replacing core concepts with unrelated facts',
        topicC,
        'Skipping daily practice and accuracy checks',
      ],
      correctIndex: 2,
    },
    {
      id: `${lesson.id}-q4`,
      prompt: `How do students apply what they learn in "${lesson.title}" (${lesson.subtitle})?`,
      options: [
        'By leaving practice exercises blank',
        'By ignoring teacher feedback and corrections',
        'By memorizing random numbers outside the chapter',
        topicD,
      ],
      correctIndex: 3,
    },
    {
      id: `${lesson.id}-q5`,
      prompt: `What minimum score is needed in this Module Test to mark "${lesson.title}" complete and qualify for the Course Certificate?`,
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
  teacherAssessments: ClassAssessmentRecord[],
  languageMode: LectureLanguageMode = 'hi'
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

  const adultMeta = getAdultScienceMetaByLessonId(lesson.id);
  const adultQuestions = buildAdultModuleTestQuestions(lesson.id, languageMode);
  if (adultMeta && adultQuestions && adultQuestions.length > 0) {
    const localizedTitle = adultMeta.title[languageMode];
    return {
      testId: lesson.id,
      title:
        languageMode === 'hi'
          ? `${localizedTitle} — मॉड्यूल टेस्ट`
          : `${localizedTitle} — Module Test`,
      description:
        languageMode === 'hi'
          ? `सरल शब्दों वाले इस टेस्ट में कम से कम ${CERTIFICATE_MIN_PASS_PCT}% अंक लाकर मॉड्यूल पूरा करें और सर्टिफिकेट अनलॉक करें।`
          : `Is simple module test mein kam se kam ${CERTIFICATE_MIN_PASS_PCT}% score karke module complete karein aur Certificate paayein.`,
      passingScorePct: CERTIFICATE_MIN_PASS_PCT,
      isTeacherCustom: false,
      questions: adultQuestions,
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

  const backupMeta = getBackupModuleMetaByLessonId(lesson.id);
  const backupQuestions = buildBackupModuleTestQuestions(lesson.id);
  if (backupMeta && backupQuestions && backupQuestions.length > 0) {
    return {
      testId: lesson.id,
      title: `${lesson.title} — Module Test`,
      description: `Pass this ${backupMeta.levelLabel}${backupMeta.isBackupScience ? ' Backup Science' : ' Backup'} test with at least ${CERTIFICATE_MIN_PASS_PCT}% to complete this module and unlock your Certificate.`,
      passingScorePct: CERTIFICATE_MIN_PASS_PCT,
      isTeacherCustom: false,
      questions: backupQuestions,
    };
  }

  const dedicatedQuestions = STARTER_MODULE_QUESTION_BANKS[lesson.id];
  if (dedicatedQuestions && dedicatedQuestions.length > 0) {
    return {
      testId: lesson.id,
      title: `${lesson.title} — Module Test`,
      description: `Pass this module test with at least ${CERTIFICATE_MIN_PASS_PCT}% to mark "${lesson.title}" complete and unlock your Course Certificate.`,
      passingScorePct: CERTIFICATE_MIN_PASS_PCT,
      isTeacherCustom: false,
      questions: dedicatedQuestions,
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
