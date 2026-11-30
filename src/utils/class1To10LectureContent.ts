import {
  CourseLesson,
  CourseRecord,
  isAdultScienceGradeLevel,
  isSchoolClassGradeLevel,
  LectureLanguageMode,
} from '../types/course';
import {
  AdultSceneKey,
  getAdultScienceMetaByLessonId,
} from '../data/adultScienceCourses';
import { getBackupModuleMetaByLessonId } from '../data/backupCoursesAndScience';

export type LectureSubjectKind =
  | 'maths'
  | 'science'
  | 'english'
  | 'hindi'
  | 'social'
  | 'cs';

export interface LectureChapterSegment {
  index: number;
  title: string;
  shortLabel: string;
  startSec: number;
  endSec: number;
  boardHeading: string;
  boardPoints: string[];
  workedBoxTitle: string;
  workedBoxLines: string[];
  narrationScript: string;
  captionSummary: string;
}

export interface Class1To10LecturePackage {
  totalDurationSec: number; // 1920s = 32:00 (>= 30 minutes)
  durationFormatted: string;
  subjectKind: LectureSubjectKind;
  isHindiModule: boolean;
  voiceLang: 'hi-IN' | 'en-IN';
  classLabel: string;
  chapters: LectureChapterSegment[];
  structuredNotesMarkdown: string;
  formulasAndRules: string[];
  workedExamples: Array<{ title: string; steps: string[]; answer: string }>;
  commonMistakes: string[];
  isAdultScience?: boolean;
  languageMode?: LectureLanguageMode;
  sceneKey?: AdultSceneKey;
  dailyQuestion?: string;
  analogyText?: string;
  characterQuote?: string;
  everydayTip?: string;
  mythVsTruth?: { myth: string; truth: string };
}

export const LECTURE_TOTAL_DURATION_SEC = 1920; // 32 minutes

export function isClass1To10AnimatedLesson(
  lesson?: CourseLesson,
  course?: CourseRecord
): boolean {
  if (!lesson) return false;
  if (lesson.sourceType !== 'builtin' || !lesson.videoUrl) return false;
  if (getBackupModuleMetaByLessonId(lesson.id)) {
    return true;
  }
  if (course?.gradeLevel && isAdultScienceGradeLevel(course.gradeLevel)) {
    return true;
  }
  if (/^adult-/.test(lesson.id)) {
    return true;
  }
  if (course?.gradeLevel && isSchoolClassGradeLevel(course.gradeLevel)) {
    return true;
  }
  return true;
}

function getGradeNumber(lesson: CourseLesson, course?: CourseRecord): number {
  const gradeStr = course?.gradeLevel || '';
  const matchCourse = gradeStr.match(/^class-(\d+)$/);
  if (matchCourse) return Number(matchCourse[1]);

  const matchId = lesson.id.match(/(?:starter-class-|c)(\d+)/);
  if (matchId) return Number(matchId[1]);

  const matchTitle = lesson.title.match(/Class\s+(\d+)/i);
  if (matchTitle) return Number(matchTitle[1]);

  if (lesson.id.startsWith('lesson-')) return 10;
  return 5;
}

function detectSubjectAndHindi(
  lesson: CourseLesson,
  course?: CourseRecord
): { subjectKind: LectureSubjectKind; isHindiModule: boolean } {
  const backupMeta = getBackupModuleMetaByLessonId(lesson.id);
  if (backupMeta) {
    return { subjectKind: backupMeta.subjectKind, isHindiModule: false };
  }
  if (lesson.id === 'lesson-2-distributed-systems') {
    return { subjectKind: 'cs', isHindiModule: false };
  }
  if (lesson.id === 'lesson-3-battery-chemistry') {
    return { subjectKind: 'science', isHindiModule: false };
  }

  const combined = `${lesson.id} ${lesson.title} ${lesson.subtitle} ${course?.courseId || ''} ${course?.track || ''}`.toLowerCase();
  const hasDevanagari = /[\u0900-\u097F]/.test(
    `${lesson.title} ${lesson.subtitle} ${lesson.topicContext}`
  );

  if (
    hasDevanagari ||
    lesson.id.includes('-hin-') ||
    combined.includes('hindi') ||
    combined.includes('व्याकरण') ||
    combined.includes('वर्णमाला')
  ) {
    return { subjectKind: 'hindi', isHindiModule: true };
  }
  if (
    lesson.id.includes('-cs-') ||
    combined.includes('computer science') ||
    combined.includes('python') ||
    combined.includes('sql') ||
    combined.includes('cyber') ||
    combined.includes('algorithm') ||
    combined.includes('spreadsheet')
  ) {
    return { subjectKind: 'cs', isHindiModule: false };
  }
  if (
    lesson.id.includes('-soc-') ||
    combined.includes('social science') ||
    combined.includes('social studies') ||
    combined.includes('(history)') ||
    combined.includes('(geography)') ||
    combined.includes('(civics)') ||
    combined.includes('(pol sci)') ||
    combined.includes('(economics)')
  ) {
    return { subjectKind: 'social', isHindiModule: false };
  }
  if (
    lesson.id.includes('-mat-') ||
    lesson.id.includes('-core') ||
    combined.includes('math') ||
    combined.includes('arithmetic') ||
    combined.includes('algebra') ||
    combined.includes('geometry') ||
    combined.includes('quadratic') ||
    combined.includes('trigonometry') ||
    combined.includes('fractions') ||
    combined.includes('decimals')
  ) {
    return { subjectKind: 'maths', isHindiModule: false };
  }
  if (
    lesson.id.includes('-sci-') ||
    lesson.id.includes('-evs') ||
    lesson.id.includes('-evs-') ||
    lesson.id.includes('-physics') ||
    lesson.id.includes('-chembio') ||
    combined.includes('science') ||
    combined.includes('physics') ||
    combined.includes('chem') ||
    combined.includes('bio') ||
    combined.includes('evs')
  ) {
    return { subjectKind: 'science', isHindiModule: false };
  }
  if (
    lesson.id.includes('-eng-') ||
    lesson.id.includes('-english') ||
    combined.includes('english') ||
    combined.includes('grammar') ||
    combined.includes('phonics') ||
    combined.includes('essay')
  ) {
    return { subjectKind: 'english', isHindiModule: false };
  }
  return { subjectKind: 'social', isHindiModule: false };
}

function getSubjectExamplesAndRules(
  gradeNum: number,
  subjectKind: LectureSubjectKind,
  lesson: CourseLesson
): {
  formulasAndRules: string[];
  workedExamples: Array<{ title: string; steps: string[]; answer: string }>;
  commonMistakes: string[];
  realWorldHook: string;
} {
  const backupMeta = getBackupModuleMetaByLessonId(lesson.id);
  if (backupMeta) {
    return {
      realWorldHook: backupMeta.realWorldHook,
      formulasAndRules: backupMeta.formulasAndRules,
      workedExamples: backupMeta.workedExamples,
      commonMistakes: backupMeta.commonMistakes,
    };
  }
  if (lesson.id === 'lesson-2-distributed-systems') {
    return {
      realWorldHook:
        'Every time millions of users open an app together, Load Balancers, API Gateways, Redis Caches, and Database Replicas team up in milliseconds so pages load instantly without crashing!',
      formulasAndRules: [
        'Load Balancer distributes incoming HTTPS requests evenly across healthy App Server instances.',
        'API Gateway checks JWT auth tokens, enforces rate limits, and routes calls to microservices.',
        'Redis In-Memory Cache stores hot reads with a TTL (Time-To-Live) to cut database load by 10×.',
        'Primary DB handles writes safely while Read Replicas scale concurrent read queries smoothly.',
      ],
      workedExamples: [
        {
          title: 'Fun Example 1: Handling 10,000 Requests/Sec Spike',
          steps: [
            'Client traffic hits the Load Balancer over TLS/HTTPS and spreads across 4 App Nodes.',
            'API Gateway blocks spam bursts and forwards verified calls.',
            '85% of repeat reads hit Redis Cache in <2 ms instead of waking the Primary Database.',
          ],
          answer: 'Low-latency, fault-tolerant web traffic pipeline with zero single point of failure',
        },
        {
          title: 'Fun Example 2: Write vs Read Database Separation',
          steps: [
            'New order checkout writes go straight to Primary DB for strict consistency.',
            'Product catalog browsing queries read safely from asynchronous Read Replicas.',
          ],
          answer: 'High write reliability + massively scalable read throughput',
        },
      ],
      commonMistakes: [
        'Letting every user query hit the Primary DB directly without a Redis TTL cache layer.',
        'Forgetting rate-limiting at the API Gateway, exposing backend services to traffic spikes.',
        'Caching fast-changing payment balances without cache invalidation or short TTLs.',
      ],
    };
  }

  if (lesson.id === 'lesson-3-battery-chemistry') {
    return {
      realWorldHook:
        'From your smartphone and laptop to electric cars, Lithium-Ion batteries shuttle tiny Li+ ions back and forth like energetic commuters to store and release clean electrical power!',
      formulasAndRules: [
        'Graphite Anode (-) holds Lithium ions safely between carbon layers when fully charged.',
        'LiCoO₂ Cathode (+) receives Li+ ions during discharge while electrons power your external device.',
        'Polymer Separator allows Li+ ions through liquid electrolyte while blocking direct short-circuit electron contact.',
        'Discharge powers a 3.7V load; Charging pushes Li+ ions back to the anode at ~4.2V.',
      ],
      workedExamples: [
        {
          title: 'Fun Example 1: Discharge Cycle Powering a Device (3.7V)',
          steps: [
            'Li+ ions leave the Graphite Anode and swim across the electrolyte separator to the Cathode.',
            'Meanwhile, freed electrons cannot cross the separator—so they race through your phone circuit!',
          ],
          answer: 'External electron current lights up your screen while Li+ ions balance the cathode',
        },
        {
          title: 'Fun Example 2: Safe Charging Cycle (4.2V)',
          steps: [
            'External charger applies ~4.2V, pulling electrons back via wire and pushing Li+ ions back to Graphite.',
            'BMS (Battery Management System) stops charging at 100% to protect cell longevity.',
          ],
          answer: 'Reversible intercalation stores energy cleanly for hundreds of recharge cycles',
        },
      ],
      commonMistakes: [
        'Thinking electrons swim inside the electrolyte—electrons only travel via the external wire circuit.',
        'Using metal lithium without intercalation layers, which risks needle-like dendrites.',
        'Over-charging past 4.2V or puncturing the polymer separator, causing thermal runaway.',
      ],
    };
  }

  const topic0 = lesson.keyTopics[0] || lesson.subtitle || lesson.title;
  const topic1 = lesson.keyTopics[1] || lesson.topicContext;

  if (subjectKind === 'hindi') {
    if (gradeNum <= 2) {
      return {
        realWorldHook:
          'हिंदी हमारे दैनिक जीवन, बातचीत, कहानी पढ़ने और सुंदर लेखन की नींव है। सही मात्रा और वर्ण की पहचान से हर शब्द पढ़ना आसान हो जाता है।',
        formulasAndRules: [
          'स्वर (अ से अः) बिना किसी अन्य वर्ण की सहायता के स्वतंत्र रूप से बोले जाते हैं।',
          'व्यंजन (क से ज्ञ) का उच्चारण स्वर की सहायता से पूरा होता है।',
          'मात्राएँ: आ (ा), इ (ि), ई (ी), उ (ु), ऊ (ू) व्यंजन के साथ लगकर शब्द का अर्थ बदलती हैं।',
          'सरल वाक्य के अंत में सदैव पूर्ण विराम (।) लगाया जाता है।',
        ],
        workedExamples: [
          {
            title: 'उदाहरण 1: वर्ण और मात्रा जोड़कर शब्द बनाना',
            steps: [
              'अक्षर चुनें: क + म + ल',
              'तीनों अक्षरों को क्रम से जोड़ें → कमल',
              'अब आ (ा) की मात्रा लगाएँ: र + ा + ज + ा → राजा',
            ],
            answer: 'कमल (बिना मात्रा) और राजा (आ की मात्रा वाला शब्द)',
          },
          {
            title: 'उदाहरण 2: सार्थक सरल वाक्य रचना',
            steps: [
              'कर्ता चुनें: रमन',
              'कर्म और क्रिया जोड़ें: पुस्तक पढ़ता है',
              'अंत में पूर्ण विराम (।) लगाएँ',
            ],
            answer: 'रमन पुस्तक पढ़ता है।',
          },
        ],
        commonMistakes: [
          'छोटी इ (ि) की मात्रा अक्षर के आगे और बड़ी ई (ी) की मात्रा अक्षर के पीछे लगती है — इनका क्रम न बदलें।',
          'श, ष और स के उच्चारण में अंतर को ध्यान से सुनकर लिखें।',
          'वाक्य पूरा होने पर (.) के स्थान पर हिंदी में पूर्ण विराम (।) लगाना न भूलें।',
        ],
      };
    }

    if (gradeNum <= 5) {
      return {
        realWorldHook:
          'शुद्ध हिंदी व्याकरण, संज्ञा-सर्वनाम और विलोम-पर्यायवाची शब्दों के ज्ञान से हम अपनी बात स्पष्ट, प्रभावशाली और बिना त्रुटि के लिख व बोल सकते हैं।',
        formulasAndRules: [
          'संज्ञा: किसी व्यक्ति, वस्तु, स्थान या भाव के नाम को संज्ञा कहते हैं (जैसे: हिमालय, पुस्तक, मित्रता)।',
          'सर्वनाम: संज्ञा के स्थान पर आने वाले शब्द सर्वनाम कहलाते हैं (जैसे: वह, हम, तुम, आप)।',
          'विशेषण: संज्ञा या सर्वनाम की विशेषता बताने वाले शब्द विशेषण होते हैं (जैसे: मीठा आम, नीला आकाश)।',
          'वचन व लिंग परिवर्तन में क्रिया का रूप भी कर्ता के अनुसार बदलता है।',
        ],
        workedExamples: [
          {
            title: 'उदाहरण 1: वाक्य में संज्ञा, सर्वनाम और विशेषण पहचानना',
            steps: [
              'दिया गया वाक्य: "मोहन ने मीठा आम खाया और वह प्रसन्न हुआ।"',
              'संज्ञा शब्द: मोहन, आम',
              'विशेषण शब्द: मीठा (आम की विशेषता) | सर्वनाम शब्द: वह',
            ],
            answer: 'संज्ञा = मोहन, आम | विशेषण = मीठा | सर्वनाम = वह',
          },
          {
            title: 'उदाहरण 2: वचन और विलोम अभ्यास',
            steps: [
              'एकवचन से बहुवचन: लड़का → लड़के, पुस्तक → पुस्तकें',
              'विलोम शब्द: प्रकाश ↔ अंधकार, सत्य ↔ असत्य',
            ],
            answer: 'वचन व विलोम से शब्द-भंडार और वाक्य शुद्धता बढ़ती है।',
          },
        ],
        commonMistakes: [
          'स्त्रीलिंग व पुल्लिंग के साथ क्रिया की गलत मात्रा लगाना (जैसे "सीता पढ़ता है" गलत है, सही: "सीता पढ़ती है")।',
          'पर्यायवाची और विलोम शब्दों को आपस में मिला देना।',
          'अनुस्वार (ं) और चंद्रबिंदु (ँ) का सही स्थान पर प्रयोग न करना।',
        ],
      };
    }

    return {
      realWorldHook:
        'माध्यमिक और बोर्ड कक्षाओं (कक्षा 6–10) में संधि, समास, अलंकार, वाच्य, मुहावरे तथा औपचारिक पत्र-लेखन परीक्षा में पूरे अंक दिलाने वाले प्रमुख आधार हैं।',
      formulasAndRules: [
        'संधि: दो निकटवर्ती वर्णों के मेल से होने वाले विकार को संधि कहते हैं (स्वर, व्यंजन और विसर्ग संधि)।',
        'समास: दो या अधिक शब्दों के मेल से नया संक्षिप्त शब्द बनता है (तत्पुरुष, द्वंद्व, द्विगु, बहुव्रीहि आदि)।',
        'वाच्य के तीन भेद: कर्तृवाच्य (कर्ता प्रमुख), कर्मवाच्य (कर्म प्रमुख) और भाववाच्य (भाव प्रमुख)।',
        'औपचारिक पत्र व अनुच्छेद में विषय स्पष्ट, भाषा मर्यादित और निष्कर्ष सटीक होना चाहिए।',
      ],
      workedExamples: [
        {
          title: 'उदाहरण 1: संधि-विच्छेद और समास पहचान',
          steps: [
            'विद्यालय = विद्या + आलय (आ + आ = आ → दीर्घ स्वर संधि)',
            'चौराहा = चार राहों का समूह (पहला पद संख्यावाचक → द्विगु समास)',
            'माता-पिता = माता और पिता (दोनों पद प्रधान → द्वंद्व समास)',
          ],
          answer: 'विद्यालय (दीर्घ संधि), चौराहा (द्विगु समास), माता-पिता (द्वंद्व समास)',
        },
        {
          title: 'उदाहरण 2: रचना के आधार पर वाक्य रूपांतरण',
          steps: [
            'सरल वाक्य: "परिश्रमी छात्र सफल होते हैं।"',
            'मिश्र वाक्य: "जो छात्र परिश्रम करते हैं, वे सफल होते हैं।"',
            'संयुक्त वाक्य: "छात्र परिश्रम करते हैं और सफल होते हैं।"',
          ],
          answer: 'तीनों वाक्यों का अर्थ समान है, केवल संरचना बदली गई है।',
        },
      ],
      commonMistakes: [
        'तत्पुरुष और कर्मधारय समास के विग्रह में कारक चिह्न vs विशेषण-विशेष्य संबंध को गलत पहचानना।',
        'पद-परिचय लिखते समय संज्ञा/क्रिया के लिंग, वचन और काल का उल्लेख छोड़ देना।',
        'औपचारिक पत्र में दिनांक, प्रेषक और विषय लिखने का प्रारूप अधूरा छोड़ना।',
      ],
    };
  }

  if (subjectKind === 'maths') {
    if (gradeNum <= 2) {
      return {
        realWorldHook:
          'We use Class 1–2 Maths every day when counting coins, sharing fruits equally, checking the clock before school, and recognizing shapes around home.',
        formulasAndRules: [
          'Place Value Rule: Every 2-digit number has a Tens digit on the left and a Ones digit on the right (34 = 3 Tens + 4 Ones).',
          'Addition combines groups (Part + Part = Whole); Subtraction finds what remains (Whole - Taken Away = Left).',
          '10 Ones always regroup into 1 Ten during carry-over addition.',
          'Flat 2D shapes are measured by straight sides and corners (Triangle = 3, Square/Rectangle = 4, Circle = 0 corners).',
        ],
        workedExamples: [
          {
            title: 'Example 1: Place Value & Carry-Over Addition (27 + 16)',
            steps: [
              'Line up Tens and Ones: 27 = 2 Tens 7 Ones; 16 = 1 Ten 6 Ones.',
              'Add Ones first: 7 + 6 = 13 → write 3 in Ones, carry 1 Ten.',
              'Add Tens: 2 + 1 + 1 (carried) = 4 Tens.',
            ],
            answer: '27 + 16 = 43',
          },
          {
            title: 'Example 2: Subtraction Word Check (50 - 18)',
            steps: [
              'Start with 5 Tens and 0 Ones.',
              'Borrow 1 Ten so Ones becomes 10 and Tens becomes 4.',
              'Subtract Ones (10 - 8 = 2) and Tens (4 - 1 = 3).',
            ],
            answer: '50 - 18 = 32 (Check: 32 + 18 = 50)',
          },
        ],
        commonMistakes: [
          'Writing 13 in the Ones column without carrying the 1 Ten over to the Tens column.',
          'Adding from the Tens column first instead of starting at the Ones column.',
          'Forgetting to reduce the Tens digit by 1 after borrowing in subtraction.',
        ],
      };
    }

    if (gradeNum <= 5) {
      return {
        realWorldHook:
          'Multiplication, fractions, decimals, percentages, and perimeter/area help us measure rooms, split pizzas fairly, calculate shopping discounts, and read recipes.',
        formulasAndRules: [
          'Multiplication = Repeated Addition (7 × 6 means 6 groups of 7 = 42); Division splits equally.',
          'Fraction = Numerator (selected parts) / Denominator (total equal parts); Equivalent fractions multiply top and bottom by the same non-zero number.',
          'Decimal & Percentage Link: 1/2 = 0.50 = 50%, 1/4 = 0.25 = 25%, 3/4 = 0.75 = 75%.',
          'Perimeter of Rectangle = 2 × (Length + Breadth) | Area of Rectangle = Length × Breadth.',
        ],
        workedExamples: [
          {
            title: 'Example 1: Fraction Addition & Decimal Conversion',
            steps: [
              'Add like fractions: 3/8 + 2/8 = (3 + 2)/8 = 5/8.',
              'Convert 3/4 to decimal: multiply numerator & denominator by 25 → 75/100.',
              'Write 75 hundredths cleanly as a decimal.',
            ],
            answer: '3/8 + 2/8 = 5/8, and 3/4 = 0.75',
          },
          {
            title: 'Example 2: Perimeter vs Area of a 9 m × 4 m Garden',
            steps: [
              'Perimeter (fence around border) = 2 × (9 + 4) = 2 × 13 = 26 m.',
              'Area (grass covering inside) = 9 × 4 = 36 square metres.',
              'Check units: m for Perimeter, sq m (m²) for Area.',
            ],
            answer: 'Perimeter = 26 m, Area = 36 sq m',
          },
        ],
        commonMistakes: [
          'Adding denominators in fractions (writing 3/8 + 2/8 = 5/16 instead of 5/8).',
          'Mixing up Perimeter (boundary length) with Area (inside surface).',
          'Forgetting square units (cm², m²) when writing final Area answers.',
        ],
      };
    }

    if (gradeNum <= 8) {
      return {
        realWorldHook:
          'Middle-school mathematics connects arithmetic to algebra, ratios, integers, Pythagoras/geometry, and compound interest used across engineering, finance, and science.',
        formulasAndRules: [
          'Integer Sign Rules: (+) × (-) = (-), (-) × (-) = (+).',
          'Linear Equation Balance: Whatever operation you perform on the Left-Hand Side (LHS), apply identically to the Right-Hand Side (RHS).',
          'Triangle Angle Sum = 180° | Sum of Exterior Angles of any convex polygon = 360°.',
          'Key Identities: (a + b)² = a² + 2ab + b² | a² - b² = (a - b)(a + b).',
        ],
        workedExamples: [
          {
            title: 'Example 1: Solving Linear Equation (3x - 7 = 2x + 5)',
            steps: [
              'Subtract 2x from both sides: 3x - 2x - 7 = 5 → x - 7 = 5.',
              'Add 7 to both sides: x = 5 + 7 = 12.',
              'Verify LHS & RHS: 3(12) - 7 = 29, and 2(12) + 5 = 29.',
            ],
            answer: 'x = 12 (Verified: LHS = RHS = 29)',
          },
          {
            title: 'Example 2: Ratio Simplification & Compound Percentage Check',
            steps: [
              'Simplify ratio 18 : 24 by dividing both terms by their HCF (6).',
              '18 ÷ 6 = 3 and 24 ÷ 6 = 4 → 3 : 4.',
              'Triangle with angles 55° and 65°: third angle = 180° - (55° + 65°) = 60°.',
            ],
            answer: 'Simplified Ratio = 3 : 4 | Third Triangle Angle = 60°',
          },
        ],
        commonMistakes: [
          'Forgetting to flip the + / - sign when transposing a term across the equals (=) sign.',
          'Writing (-8) × (-5) = -40 instead of +40 (negative times negative is positive).',
          'Expanding (a + b)² as a² + b² and dropping the middle 2ab term.',
        ],
      };
    }

    return {
      realWorldHook:
        'Class 9–10 Mathematics builds the board-exam foundation in polynomials, coordinate geometry, quadratic equations, arithmetic progressions, and trigonometry used in physics and computing.',
      formulasAndRules: [
        'Quadratic Formula: x = (-b ± √(b² - 4ac)) / 2a | Discriminant D = b² - 4ac (D > 0: 2 distinct real roots, D = 0: equal roots, D < 0: no real roots).',
        'Arithmetic Progression (AP): nth term aₙ = a + (n - 1)d | Sum Sₙ = (n/2)[2a + (n - 1)d].',
        'Trigonometric Identities: sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ.',
        'Coordinate Distance Formula: d = √((x₂ - x₁)² + (y₂ - y₁)²) | Heron’s Area = √(s(s-a)(s-b)(s-c)).',
      ],
      workedExamples: [
        {
          title: 'Example 1: Discriminant & Roots of x² - 5x + 6 = 0',
          steps: [
            'Compare with ax² + bx + c = 0: a = 1, b = -5, c = 6.',
            'Compute D = b² - 4ac = (-5)² - 4(1)(6) = 25 - 24 = 1 (> 0, two distinct real roots).',
            'Factorize or apply formula: (x - 2)(x - 3) = 0 → x = 2 or x = 3.',
          ],
          answer: 'D = 1, Roots are x = 2 and x = 3',
        },
        {
          title: 'Example 2: AP 5th Term & Trigonometric Check',
          steps: [
            'Given AP with first term a = 3 and common difference d = 4.',
            'a₅ = a + (5 - 1)d = 3 + 4(4) = 3 + 16 = 19.',
            'Check sin²(45°) + cos²(45°) = (1/√2)² + (1/√2)² = 1/2 + 1/2 = 1.',
          ],
          answer: '5th AP Term = 19 | sin²θ + cos²θ = 1',
        },
      ],
      commonMistakes: [
        'Dropping the negative sign on b when evaluating (-b) or b² in the quadratic formula.',
        'Using n instead of (n - 1) in aₙ = a + (n - 1)d.',
        'Confusing opposite/adjacent sides when switching reference angles in trigonometry.',
      ],
    };
  }

  if (subjectKind === 'science') {
    if (gradeNum <= 4) {
      return {
        realWorldHook:
          'Science and EVS help us understand why green plants need sunlight, how our heart and lungs keep us alive, how water becomes rain, and how to care for our Earth.',
        formulasAndRules: [
          'Living things grow, breathe, respond, need food/water, and reproduce; non-living objects do not.',
          'Plant Parts: Roots absorb water/minerals; Stem transports water up; Leaves make food using sunlight.',
          'Three States of Matter: Solids (fixed shape & volume), Liquids (fixed volume, flow), Gases (fill any space).',
          'Water Cycle: Heating causes Evaporation → Cooling forms clouds (Condensation) → Rain falls (Precipitation).',
        ],
        workedExamples: [
          {
            title: 'Example 1: Tracing the Water Cycle & Plant Survival',
            steps: [
              'Sun warms lake water → liquid evaporates into invisible water vapour.',
              'Vapour cools high in the sky → condenses into tiny cloud droplets → falls as rain.',
              'Rainwater soaks into soil → plant roots absorb it and stems carry it to green leaves.',
            ],
            answer: 'Evaporation → Condensation → Precipitation → Root Absorption',
          },
          {
            title: 'Example 2: Classifying Living vs Matter States',
            steps: [
              'Cow, mango tree, sparrow → Living (grow and breathe).',
              'Ice cube (Solid: fixed shape), Drinking water (Liquid: flows), Air/Steam (Gas: expands).',
            ],
            answer: 'Matter changes state with heating or cooling without vanishing.',
          },
        ],
        commonMistakes: [
          'Mixing up Evaporation (liquid → gas) with Condensation (gas → liquid).',
          'Thinking plants get their food mainly from soil alone instead of making it in green leaves with sunlight.',
          'Forgetting that gases still have mass and take up space even when invisible.',
        ],
      };
    }

    if (gradeNum <= 8) {
      return {
        realWorldHook:
          'Class 5–8 Science reveals how electric circuits light our homes, why pressure makes sharp knives cut easily, how helpful bacteria make curd and enrich soil, and how heat & light travel.',
        formulasAndRules: [
          'Speed = Distance ÷ Time (Convert m/s to km/h by multiplying by 18/5).',
          'Pressure = Force ÷ Area (SI unit: Pascal = N/m²). Smaller contact area produces higher pressure.',
          'Heat Transfer: Conduction (solids), Convection (liquids & gases), Radiation (travels through vacuum from the Sun).',
          'Acids turn Blue Litmus Red (sour taste); Bases turn Red Litmus Blue; Acid + Base → Salt + Water (Neutralization).',
        ],
        workedExamples: [
          {
            title: 'Example 1: Calculating Speed & Pressure',
            steps: [
              'A bus covers 180 km in 3 hours → Speed = 180 ÷ 3 = 60 km/h.',
              'A force of 200 N acts on an area of 2 m² → Pressure = 200 ÷ 2 = 100 Pa.',
              'If the same 200 N acts on 0.5 m², pressure rises to 400 Pa!',
            ],
            answer: 'Speed = 60 km/h | Pressure increases when Area decreases',
          },
          {
            title: 'Example 2: Circuits, Magnets & Litmus Testing',
            steps: [
              'Closed circuit with copper wire (conductor) lights the bulb; rubber gap (insulator) stops current.',
              'North pole near North pole → Repels; North near South → Attracts.',
              'Lemon juice dipped on blue litmus turns Red (confirming an acid).',
            ],
            answer: 'Closed conductor path + unlike magnetic poles attract + acid turns blue litmus red',
          },
        ],
        commonMistakes: [
          'Forgetting that Radiation does NOT need air or solid contact (that is how sunlight reaches Earth).',
          'Reversing the litmus colour test (remember: Acid = Red, Base = Blue).',
          'Thinking smaller area decreases pressure instead of increasing it.',
        ],
      };
    }

    return {
      realWorldHook:
        'Class 9–10 Physics, Chemistry, and Biology form the core scientific toolkit for board exams — governing motion, Newton’s laws, circuits, atomic shells, pH chemistry, and human physiology.',
      formulasAndRules: [
        'Equations of Motion: v = u + at | s = ut + ½at² | v² = u² + 2as | Force F = ma (Newton).',
        'Ohm’s Law & Power: V = I × R | Series R_s = R₁ + R₂ | Parallel 1/R_p = 1/R₁ + 1/R₂ | P = V × I.',
        'Bohr Atomic Shells: Max electrons = 2n² (K=2, L=8, M=18) | 1 Mole = 6.022 × 10²³ particles.',
        'pH Scale (0–14): Acidic < 7 | Pure Neutral Water = 7 | Basic > 7. Mitochondria produce cell ATP; Nephrons filter blood in kidneys.',
      ],
      workedExamples: [
        {
          title: 'Example 1: Newton’s Second Law & Parallel Circuit Calculation',
          steps: [
            'Force on 4 kg mass accelerating at 3 m/s²: F = m × a = 4 × 3 = 12 N.',
            'Parallel resistors 6 Ω and 3 Ω: 1/R_p = 1/6 + 1/3 = 3/6 = 1/2 → R_p = 2 Ω.',
            'With a 12 V battery across 2 Ω: Current I = V / R = 12 / 2 = 6 A.',
          ],
          answer: 'F = 12 N | Parallel R_p = 2 Ω | Total Current = 6 A',
        },
        {
          title: 'Example 2: Balancing Equation, Electron Shell & Double Circulation',
          steps: [
            'Balance H₂ + O₂ → H₂O: 2H₂ + O₂ → 2H₂O (4 H and 2 O atoms on both sides).',
            'Bohr L-shell (n = 2): max capacity = 2(2²) = 8 electrons.',
            'Pulmonary veins bring oxygenated blood from lungs to the heart’s left atrium.',
          ],
          answer: 'Conserved mass in equations, 8 electrons in L-shell, oxygenated pulmonary veins',
        },
      ],
      commonMistakes: [
        'Using R₁ + R₂ for parallel resistors instead of taking the reciprocal 1/R_p = 1/R₁ + 1/R₂.',
        'Changing chemical subscripts (writing H₂O₂ instead of 2H₂O) while balancing equations.',
        'Assuming all arteries carry oxygenated blood (Pulmonary Artery carries deoxygenated blood to lungs).',
      ],
    };
  }

  if (subjectKind === 'english') {
    if (gradeNum <= 4) {
      return {
        realWorldHook:
          'Strong English phonics, grammar, and clear punctuation give us confidence to read stories aloud, write neat paragraphs, and express our ideas anywhere.',
        formulasAndRules: [
          'Five Vowels: A, E, I, O, U; all other 21 letters are Consonants.',
          'Article Rule: Use "an" before vowel sounds (an apple, an umbrella) and "a" before consonant sounds (a book, a dog).',
          'Parts of Speech: Nouns name people/places/things; Verbs show actions; Adjectives describe nouns.',
          'Sentence Rule: Always begin with a Capital letter and end with a Full stop (.) or Question mark (?).',
        ],
        workedExamples: [
          {
            title: 'Example 1: Building Correct Articles & Plurals',
            steps: [
              'Choose article for "umbrella": starts with vowel sound "u" → an umbrella.',
              'Convert singular to plural: cat → cats (-s), box → boxes (-es), child → children (irregular).',
            ],
            answer: 'an umbrella | cats, boxes, children',
          },
          {
            title: 'Example 2: Identifying Parts of Speech in a Sentence',
            steps: [
              'Sentence: "Riya reads a bright book."',
              'Proper Noun: Riya (capitalized) | Action Verb: reads | Adjective: bright | Common Noun: book.',
            ],
            answer: 'Riya (Noun) · reads (Verb) · bright (Adjective) · book (Noun)',
          },
        ],
        commonMistakes: [
          'Forgetting to capitalize proper nouns (names of people, cities, days) or the start of a sentence.',
          'Writing "childs" or "tooths" instead of irregular plurals "children" and "teeth".',
          'Using "a" instead of "an" before words beginning with a vowel sound.',
        ],
      };
    }

    return {
      realWorldHook:
        'Effective English grammar, active-passive transformation, reported speech, and structured essay/letter writing unlock top marks in school exams and real-world communication.',
      formulasAndRules: [
        'Essay / Paragraph Structure: Topic Introduction → Supporting Body Evidence → Clear Conclusion.',
        'Subject-Verb Agreement: Singular subject takes singular verb ("She writes"); Plural takes plural ("They write").',
        'Active → Passive Voice: Object becomes Subject + proper form of "be" + Past Participle (V3) + "by + Agent".',
        'Tense Consistency: Keep time markers aligned across past, present, and future clauses.',
      ],
      workedExamples: [
        {
          title: 'Example 1: Active to Passive Voice & Conjunctions',
          steps: [
            'Active: "The teacher explained the theorem."',
            'Identify Object ("the theorem") and move it to Subject position.',
            'Convert verb ("explained" past simple) → "was explained" + "by the teacher".',
          ],
          answer: 'Passive: "The theorem was explained by the teacher."',
        },
        {
          title: 'Example 2: Structuring a Crisp 3-Part Formal Paragraph',
          steps: [
            'Sentence 1 (Topic): State the central idea clearly.',
            'Sentences 2–3 (Evidence): Give one concrete example or reason using "because" or "therefore".',
            'Sentence 4 (Closing): Summarize the takeaway cleanly.',
          ],
          answer: 'Clear, coherent paragraph with zero tense shifts or fragments.',
        },
      ],
      commonMistakes: [
        'Changing the meaning or tense when converting Active voice to Passive voice.',
        'Writing run-on sentences joined by commas without proper conjunctions (and, but, because).',
        'Skipping formal salutations, subject lines, or sign-offs in formal letters.',
      ],
    };
  }

  if (subjectKind === 'cs') {
    if (gradeNum <= 8) {
      return {
        realWorldHook:
          'Computer Science in Classes 6–8 teaches binary logic, flowcharts, HTML web structure, spreadsheets, and Python fundamentals used across software and data tools.',
        formulasAndRules: [
          'IPO & Binary Rule: Computers process Binary (0 and 1); 1 Byte = 8 Bits, 1 KB = 1024 Bytes.',
          'Flowchart Symbols: Oval (Start/Stop), Parallelogram (Input/Output), Rectangle (Process), Diamond (Decision).',
          'Spreadsheet Rule: Formulas always begin with "=" (e.g., =SUM(A1:A5), =AVERAGE(B1:B5)).',
          'Python Basics: Use clean indentation, descriptive variable names, and if/elif/else or for/while loops.',
        ],
        workedExamples: [
          {
            title: 'Example 1: Binary Conversion & Flowchart Decision Logic',
            steps: [
              'Convert Decimal 13 to Binary: 8 + 4 + 0 + 1 → 1101₂.',
              'Decision diamond checks: Is marks >= 80? If Yes → Output "Pass (80%+)"; Else → "Review Notes".',
            ],
            answer: '13₁₀ = 1101₂ | Clean binary & conditional branching logic',
          },
          {
            title: 'Example 2: Python Loop & HTML Structural Tags',
            steps: [
              'Python loop: for i in range(1, 6): print(i * i) outputs squares 1, 4, 9, 16, 25.',
              'HTML uses semantic elements (<header>, <main>, <table>) rather than deprecated layout tags.',
            ],
            answer: 'Clean iterative Python script + semantic HTML5 document structure',
          },
        ],
        commonMistakes: [
          'Forgetting the leading "=" sign in spreadsheet formulas like =SUM(A1:A5).',
          'Missing the colon (:) or consistent 4-space indentation after Python if/for/while headers.',
          'Confusing Bits (b) with Bytes (B) when calculating file storage sizes.',
        ],
      };
    }

    return {
      realWorldHook:
        'Class 9–10 Computer Science & IT builds exam-ready skills in Python functions/lists/strings, cyber safety, computer networks (LAN/WAN, TCP/IP, HTTPS), and relational SQL databases.',
      formulasAndRules: [
        'Networking Protocols: HTTP/HTTPS (Web), SMTP (Sending Mail), TCP/IP (Packet delivery), DNS (Domain → IP resolution).',
        'Python Data Structures: Strings are immutable sequences; Lists [a, b] are mutable; Dictionaries {key: val} map unique keys.',
        'Relational SQL Rule: Primary Key uniquely identifies every row; Foreign Key enforces referential link across tables.',
        'Cyber Hygiene: Strong unique passphrases, 2FA, HTTPS padlock verification, and never sharing OTPs.',
      ],
      workedExamples: [
        {
          title: 'Example 1: Python Function & String/List Slicing',
          steps: [
            'Given nums = [10, 25, 40, 55], nums[1:3] evaluates to [25, 40] (start inclusive, stop exclusive).',
            'Define def is_passed(score): return score >= 80 cleanly returns boolean True/False.',
          ],
          answer: 'nums[1:3] = [25, 40] and modular boolean validation function',
        },
        {
          title: 'Example 2: Relational SQL Query with WHERE & ORDER BY',
          steps: [
            'Query students scoring 80% or higher from test_scores table:',
            "SELECT student_name, score_pct FROM test_scores WHERE score_pct >= 80 ORDER BY score_pct DESC;",
          ],
          answer: 'Filtered, sorted relational output using standard SQL clauses',
        },
      ],
      commonMistakes: [
        'Forgetting that Python slicing s[a:b] stops at index b - 1 (exclusive upper bound).',
        'Trying to mutate a Python string character directly (e.g., s[0] = "A" raises TypeError).',
        'Writing SQL DELETE or UPDATE statements without a safe WHERE filter.',
      ],
    };
  }

  // Social Studies (History, Geography, Civics, Economics)
  return {
    realWorldHook:
      'History, Geography, Civics, and Economics explain how civilizations evolved, how Earth’s climate and landforms work, and how democratic institutions serve citizens.',
    formulasAndRules: [
      'Geography Grid: Equator (0° Latitude) divides North/South; Prime Meridian (0° Longitude) anchors world time zones (15° = 1 hour).',
      'Indian Democracy: Gram Panchayat / Municipality (Local) → Vidhan Sabha / MLA (State) → Parliament & Independent Judiciary (Union).',
      'Historical Timeline: BCE counts backward toward 1 BCE; CE counts forward cleanly across primary archaeological & textual sources.',
      'Economics Core: Primary (Agriculture/Mining) → Secondary (Manufacturing) → Tertiary (Services, Banking & Transport).',
    ],
    workedExamples: [
      {
        title: 'Example 1: Calculating Time Zones & Democratic Tiers',
        steps: [
          'Every 15° of longitude shifts solar time by 1 hour (East = ahead +, West = behind -). India (82.5°E) is UTC + 5:30.',
          'Local roads & sanitation are handled by Gram Panchayat / Municipality; national defence & currency by Union Parliament.',
        ],
        answer: 'IST = UTC + 5h 30m (82.5°E) | Three-tier federal governance',
      },
      {
        title: 'Example 2: Classifying Economic Sectors & Constitutional Rights',
        steps: [
          'Growing wheat = Primary Sector; Baking bread in a factory = Secondary; Delivering & banking = Tertiary.',
          'Fundamental Rights (Equality, Freedom, Remedies) empower citizens to approach courts if rights are violated.',
        ],
        answer: 'Connected Primary → Secondary → Tertiary chain + enforceable Constitutional Rights',
      },
    ],
    commonMistakes: [
      'Confusing Latitude (horizontal parallels East–West) with Longitude (vertical meridians North–South).',
      'Mixing up state government roles (Vidhan Sabha / MLA) with national Parliament (Lok Sabha / Rajya Sabha).',
      'Assuming Secondary sector creates raw natural crops instead of processing raw materials into goods.',
    ],
  };
}

export function buildClass1To10LecturePackage(
  lesson: CourseLesson,
  course?: CourseRecord,
  languageMode: LectureLanguageMode = 'hi'
): Class1To10LecturePackage {
  const adultMeta = getAdultScienceMetaByLessonId(lesson.id);
  if (adultMeta) {
    const lang: LectureLanguageMode = languageMode === 'hinglish' ? 'hinglish' : 'hi';
    const isHi = lang === 'hi';
    const title = adultMeta.title[lang];
    const subtitle = adultMeta.subtitle[lang];
    const dailyQuestion = adultMeta.dailyQuestion[lang];
    const analogy = adultMeta.analogy[lang];
    const bubble = adultMeta.characterBubble[lang];
    const takeaways = adultMeta.simpleTakeaways[lang];
    const steps = adultMeta.steps[lang];
    const myth = adultMeta.myth[lang];
    const truth = adultMeta.truth[lang];
    const tip = adultMeta.everydayTip[lang];
    const voiceLang: 'hi-IN' | 'en-IN' = isHi ? 'hi-IN' : 'en-IN';

    const chapters: LectureChapterSegment[] = isHi
      ? [
          {
            index: 1,
            title: 'आज का आसान सवाल और कार्टून परिचय',
            shortLabel: 'सवाल (00:00)',
            startSec: 0,
            endSec: 210,
            boardHeading: `अध्याय 01: ${title}`,
            boardPoints: [
              `सरल विज्ञान (बड़ों के लिए) · बिना किसी कठिन किताब या फॉर्मूले के`,
              `आज का सवाल: ${dailyQuestion}`,
              subtitle,
              `ज्ञान दीदी कहती हैं: "${bubble}"`,
            ],
            workedBoxTitle: 'घर का आसान उदाहरण (तुलना)',
            workedBoxLines: [analogy],
            captionSummary: `${dailyQuestion} आइए ज्ञान दीदी के साथ कार्टून कहानी में सरल भाषा में समझते हैं।`,
            narrationScript: `नमस्ते दोस्तों! ज्ञान दीदी की सरल साइंस क्लास में आपका स्वागत है। आज हम बड़े ही आसान शब्दों में समझेंगे: ${title}। क्या आपने कभी सोचा है—${dailyQuestion} कोई कठिन शब्द नहीं, बिल्कुल घर जैसा उदाहरण लीजिए: ${analogy} ${bubble}`,
          },
          {
            index: 2,
            title: 'पहली आसान बात — बुनियादी समझ',
            shortLabel: 'बात 01 (03:30)',
            startSec: 210,
            endSec: 450,
            boardHeading: 'अध्याय 02: पहली सबसे सरल बात',
            boardPoints: [
              takeaways[0],
              analogy,
              'हर बड़ी मशीन या शरीर की क्रिया छोटे-छोटे सरल नियमों पर चलती है।',
            ],
            workedBoxTitle: 'याद रखने वाली पहली बात',
            workedBoxLines: [takeaways[0]],
            captionSummary: takeaways[0],
            narrationScript: `सबसे पहली और आसान बात ध्यान से समझिए: ${takeaways[0]}। इसे ऐसे याद रखें जैसे ${analogy}। जब हम इसे चित्र की तरह देखते हैं तो सब कुछ एक सेकंड में साफ हो जाता है।`,
          },
          {
            index: 3,
            title: 'दूसरी आसान बात — अंदर क्या होता है',
            shortLabel: 'बात 02 (07:30)',
            startSec: 450,
            endSec: 690,
            boardHeading: 'अध्याय 03: दूसरी सरल बात',
            boardPoints: [
              takeaways[1] || takeaways[0],
              steps[0],
              'एनीमेशन में दाईं तरफ देखें कि हर हिस्सा कैसे साथ मिलकर काम करता है।',
            ],
            workedBoxTitle: 'मुख्य बात 02',
            workedBoxLines: [takeaways[1] || takeaways[0], steps[0]],
            captionSummary: takeaways[1] || takeaways[0],
            narrationScript: `अब दूसरी जरूरी बात पर आइए: ${takeaways[1] || takeaways[0]}। कार्टून दृश्य में देखिए, इसकी शुरुआत ऐसे होती है—${steps[0]}।`,
          },
          {
            index: 4,
            title: 'तीसरी आसान बात — हमारे काम की बात',
            shortLabel: 'बात 03 (11:30)',
            startSec: 690,
            endSec: 930,
            boardHeading: 'अध्याय 04: तीसरी सरल बात',
            boardPoints: [
              takeaways[2] || takeaways[0],
              steps[1] || steps[0],
              tip,
            ],
            workedBoxTitle: 'दैनिक जीवन से जुड़ाव',
            workedBoxLines: [takeaways[2] || takeaways[0], tip],
            captionSummary: takeaways[2] || takeaways[0],
            narrationScript: `तीसरी और हमारे रोज़ के जीवन के लिए सबसे काम की बात यह है: ${takeaways[2] || takeaways[0]}। इसके पीछे कारण भी बहुत सीधा है: ${steps[1] || steps[0]}।`,
          },
          {
            index: 5,
            title: 'कार्टून कहानी: 3 आसान कदमों में पूरा खेल',
            shortLabel: 'कहानी (15:30)',
            startSec: 930,
            endSec: 1170,
            boardHeading: 'अध्याय 05: कदम-दर-कदम कार्टून कहानी',
            boardPoints: steps,
            workedBoxTitle: '3 स्टेप में पूरा विज्ञान',
            workedBoxLines: steps,
            captionSummary: `${steps[0]} फिर ${steps[1]} और अंत में ${steps[2]}।`,
            narrationScript: `आइए अब पूरी बात को 3 आसान कदमों वाली कहानी में पिरोते हैं। ${steps[0]} ${steps[1]} ${steps[2]} बस इतना सा है पूरा विज्ञान!`,
          },
          {
            index: 6,
            title: 'घर-परिवार का उदाहरण और तुलना',
            shortLabel: 'उदाहरण (19:30)',
            startSec: 1170,
            endSec: 1470,
            boardHeading: 'अध्याय 06: रोज़मर्रा के उदाहरण से पक्का अभ्यास',
            boardPoints: [
              `असल तुलना: ${analogy}`,
              `ज्ञान दीदी की सीख: ${bubble}`,
              `आज से अपनाएँ: ${tip}`,
            ],
            workedBoxTitle: 'एक लाइन में सारा राज़',
            workedBoxLines: [analogy, tip],
            captionSummary: analogy,
            narrationScript: `अगर कोई आपसे पूछे कि यह सब कैसे काम करता है, तो बस अपना आसान उदाहरण बता दें: ${analogy}। और अपने परिवार को भी यह आसान बात समझाएं: ${tip}`,
          },
          {
            index: 7,
            title: 'अफवाह बनाम विज्ञान का सच',
            shortLabel: 'अफवाह/सच (24:30)',
            startSec: 1470,
            endSec: 1710,
            boardHeading: 'अध्याय 07: गलतफहमी दूर करें — अफवाह बनाम सच',
            boardPoints: [myth, truth, `स्मार्ट आदत: ${tip}`],
            workedBoxTitle: 'सही जानकारी जो हर बड़े को जाननी चाहिए',
            workedBoxLines: [myth, truth],
            captionSummary: `${myth} | ${truth}`,
            narrationScript: `अब बात करते हैं एक आम गलतफहमी की। लोग अक्सर सुनते हैं: ${myth}। लेकिन विज्ञान का सरल सच यह है: ${truth}। सही जानकारी हमें और हमारे परिवार को सुरक्षित व स्वस्थ रखती है।`,
          },
          {
            index: 8,
            title: '1-मिनट रिवीजन, क्विक क्विज़ और टेस्ट तैयारी',
            shortLabel: 'सारांश (28:30)',
            startSec: 1710,
            endSec: 1920,
            boardHeading: 'अध्याय 08: सारांश व मज़ेदार क्विक क्विज़',
            boardPoints: [
              `1. ${takeaways[0]}`,
              `2. ${takeaways[1] || takeaways[0]}`,
              `3. ${takeaways[2] || takeaways[1] || takeaways[0]}`,
              'अब Quick Quiz और Module Test (80%+) देकर अपनी समझ परखें!',
            ],
            workedBoxTitle: 'आज का आसान संकल्प',
            workedBoxLines: [tip, 'भाषा बदलकर (हिंदी / Hinglish) भी दोहरा सकते हैं।'],
            captionSummary: `बधाई हो! आज आपने ${title} को बिना किसी कठिन शब्द के समझ लिया। अब Quick Quiz खेलें!`,
            narrationScript: `बहुत बढ़िया! आपने "${title}" को बिना किसी कठिन शब्द के आसानी से समझ लिया है। याद रखिए: ${tip} अब नीचे या दाईं तरफ Quick Quiz और छोटा सा Module Test हल करके देखें कि आपको सब कितना अच्छे से याद हुआ। शुभकामनाएँ!`,
          },
        ]
      : [
          {
            index: 1,
            title: 'Aaj ka Aasan Sawaal & Cartoon Intro',
            shortLabel: 'Sawaal (00:00)',
            startSec: 0,
            endSec: 210,
            boardHeading: `Chapter 01: ${title}`,
            boardPoints: [
              'Simple Science for Adults · Zero heavy words, full cartoon clarity',
              `Aaj ka sawaal: ${dailyQuestion}`,
              subtitle,
              `Gyan Didi kehti hain: "${bubble}"`,
            ],
            workedBoxTitle: 'Ghar ka Aasan Example (Analogy)',
            workedBoxLines: [analogy],
            captionSummary: `${dailyQuestion} Aaiye Gyan Didi ke saath cartoon story mein samjhein!`,
            narrationScript: `Namaste dosto! Gyan Didi ki simple science class mein aapka swagat hai. Aaj hum bilkul simple words mein samjhenge: ${title}. Kya aapne kabhi socha hai—${dailyQuestion} Koi mushkil textbook shabd nahi, seedha ghar ka example lijiye: ${analogy} ${bubble}`,
          },
          {
            index: 2,
            title: 'Pehli Simple Baat — Basic Idea',
            shortLabel: 'Baat 01 (03:30)',
            startSec: 210,
            endSec: 450,
            boardHeading: 'Chapter 02: Pehli Sabse Simple Baat',
            boardPoints: [
              takeaways[0],
              analogy,
              'Har badi machine ya body ka kaam chhote aur aasaan rules par chalta hai.',
            ],
            workedBoxTitle: 'Yaad Rakhne Wali Baat 01',
            workedBoxLines: [takeaways[0]],
            captionSummary: takeaways[0],
            narrationScript: `Sabse pehli aur zaroori baat dhyan se samjhiye: ${takeaways[0]}. Ise aise yaad rakhein jaise ${analogy}. Jab aap picture ki tarah dekhte hain toh turant samajh aa jaata hai.`,
          },
          {
            index: 3,
            title: 'Doosri Simple Baat — Andar Kya Hota Hai',
            shortLabel: 'Baat 02 (07:30)',
            startSec: 450,
            endSec: 690,
            boardHeading: 'Chapter 03: Doosri Simple Baat',
            boardPoints: [
              takeaways[1] || takeaways[0],
              steps[0],
              'Right side wale cartoon animation mein dekhein har hissa kaise milkar kaam karta hai.',
            ],
            workedBoxTitle: 'Main Point 02',
            workedBoxLines: [takeaways[1] || takeaways[0], steps[0]],
            captionSummary: takeaways[1] || takeaways[0],
            narrationScript: `Ab doosri zaroori baat par aate hain: ${takeaways[1] || takeaways[0]}. Cartoon scene mein dekhiye iski shuruat aise hoti hai—${steps[0]}.`,
          },
          {
            index: 4,
            title: 'Teesri Simple Baat — Roz ki Zindagi mein Use',
            shortLabel: 'Baat 03 (11:30)',
            startSec: 690,
            endSec: 930,
            boardHeading: 'Chapter 04: Teesri Simple Baat',
            boardPoints: [
              takeaways[2] || takeaways[0],
              steps[1] || steps[0],
              tip,
            ],
            workedBoxTitle: 'Daily Life Connection',
            workedBoxLines: [takeaways[2] || takeaways[0], tip],
            captionSummary: takeaways[2] || takeaways[0],
            narrationScript: `Teesri aur hamari daily life ke liye sabse kaam ki baat yeh hai: ${takeaways[2] || takeaways[0]}. Iska reason bhi bilkul seedha hai: ${steps[1] || steps[0]}.`,
          },
          {
            index: 5,
            title: 'Cartoon Story: 3 Aasan Steps mein Poora Khel',
            shortLabel: 'Story (15:30)',
            startSec: 930,
            endSec: 1170,
            boardHeading: 'Chapter 05: Step-by-Step Cartoon Story',
            boardPoints: steps,
            workedBoxTitle: '3 Steps mein Poori Science',
            workedBoxLines: steps,
            captionSummary: `${steps[0]} phir ${steps[1]} aur aakhir mein ${steps[2]}.`,
            narrationScript: `Aaiye ab poori baat ko 3 aasan steps wali story mein dekhte hain. ${steps[0]} ${steps[1]} ${steps[2]} Bas itna simple hai poora science!`,
          },
          {
            index: 6,
            title: 'Ghar-Parivar ka Example aur Analogy',
            shortLabel: 'Example (19:30)',
            startSec: 1170,
            endSec: 1470,
            boardHeading: 'Chapter 06: Daily Example se Pakki Samajh',
            boardPoints: [
              `Real-life tulna: ${analogy}`,
              `Gyan Didi note: ${bubble}`,
              `Aaj se apply karein: ${tip}`,
            ],
            workedBoxTitle: 'Ek Line mein Secret',
            workedBoxLines: [analogy, tip],
            captionSummary: analogy,
            narrationScript: `Agar koi aapse pooche ki yeh sab kaise kaam karta hai, toh bas yeh easy example bata dein: ${analogy}. Aur ghar mein bhi yeh smart tip share karein: ${tip}`,
          },
          {
            index: 7,
            title: 'Myth vs Truth — Afwah aur Sach',
            shortLabel: 'Myth/Truth (24:30)',
            startSec: 1470,
            endSec: 1710,
            boardHeading: 'Chapter 07: Galatfehmi Door Karein — Myth vs Truth',
            boardPoints: [myth, truth, `Smart habit: ${tip}`],
            workedBoxTitle: 'Sahi Jaankari Har Adult ke Liye',
            workedBoxLines: [myth, truth],
            captionSummary: `${myth} | ${truth}`,
            narrationScript: `Ab baat karte hain ek aam galatfehmi ki. Log aksar sunte hain: ${myth}. Lekin science ka simple sach yeh hai: ${truth}. Sahi samajh humein aur hamari family ko safe aur healthy rakhti hai.`,
          },
          {
            index: 8,
            title: '1-Min Revision, Quick Quiz & Test Prep',
            shortLabel: 'Summary (28:30)',
            startSec: 1710,
            endSec: 1920,
            boardHeading: 'Chapter 08: Poora Summary & Quick Quiz',
            boardPoints: [
              `1. ${takeaways[0]}`,
              `2. ${takeaways[1] || takeaways[0]}`,
              `3. ${takeaways[2] || takeaways[1] || takeaways[0]}`,
              'Ab Quick Quiz aur Module Test (80%+) dekar apni samajh check karein!',
            ],
            workedBoxTitle: 'Aaj ka Aasan Tip',
            workedBoxLines: [tip, 'Aap upar Hindi ya Hinglish language kabhi bhi switch kar sakte hain.'],
            captionSummary: `Badhai ho! Aaj aapne ${title} bina kisi mushkil shabd ke seekh liya. Ab Quick Quiz khelein!`,
            narrationScript: `Bahut badhiya! Aapne "${title}" ko bilkul easy words mein samajh liya hai. Yaad rakhiye: ${tip} Ab Quick Quiz aur chhota sa Module Test karke dekhein ki aapko kitna achhe se yaad hua. All the best!`,
          },
        ];

    const structuredNotesMarkdown = isHi
      ? [
          `# ${title} — सरल अध्ययन नोट्स (हिंदी)`,
          ``,
          `## 1. आज का रोज़मर्रा सवाल`,
          `${dailyQuestion}`,
          ``,
          `## 2. घर जैसा आसान उदाहरण`,
          `${analogy}`,
          ``,
          `## 3. 3 सबसे मुख्य बातें`,
          ...takeaways.map((t, i) => `${i + 1}. ${t}`),
          ``,
          `## 4. कदम-दर-कदम कहानी`,
          ...steps.map((s) => `- ${s}`),
          ``,
          `## 5. अफवाह बनाम सच`,
          `- ${myth}`,
          `- ${truth}`,
          ``,
          `## 6. आज की आसान टिप`,
          `${tip}`,
        ].join('\n')
      : [
          `# ${title} — Simple Study Notes (Hinglish)`,
          ``,
          `## 1. Aaj ka Daily Life Sawaal`,
          `${dailyQuestion}`,
          ``,
          `## 2. Ghar Jaisa Aasan Example (Analogy)`,
          `${analogy}`,
          ``,
          `## 3. 3 Sabse Main Baatein`,
          ...takeaways.map((t, i) => `${i + 1}. ${t}`),
          ``,
          `## 4. Step-by-Step Story`,
          ...steps.map((s) => `- ${s}`),
          ``,
          `## 5. Myth vs Truth (Afwah aur Sach)`,
          `- ${myth}`,
          `- ${truth}`,
          ``,
          `## 6. Aaj ka Smart Tip`,
          `${tip}`,
        ].join('\n');

    return {
      totalDurationSec: LECTURE_TOTAL_DURATION_SEC,
      durationFormatted: '32:00',
      subjectKind: 'science',
      isHindiModule: isHi,
      voiceLang,
      classLabel: isHi ? 'सरल विज्ञान (बड़ों के लिए)' : 'Adult Simple Science',
      chapters,
      structuredNotesMarkdown,
      formulasAndRules: takeaways,
      workedExamples: [
        {
          title: isHi ? 'कार्टून कहानी — 3 आसान कदम' : 'Cartoon Story — 3 Simple Steps',
          steps,
          answer: analogy,
        },
        {
          title: isHi ? 'अफवाह बनाम सच' : 'Myth vs Truth',
          steps: [myth, truth],
          answer: tip,
        },
      ],
      commonMistakes: [myth, truth, tip],
      isAdultScience: true,
      languageMode: lang,
      sceneKey: adultMeta.sceneKey,
      dailyQuestion,
      analogyText: analogy,
      characterQuote: bubble,
      everydayTip: tip,
      mythVsTruth: { myth, truth },
    };
  }

  const backupMeta = getBackupModuleMetaByLessonId(lesson.id);
  const gradeNum = getGradeNumber(lesson, course);
  const classLabel = backupMeta
    ? `${backupMeta.levelLabel} ${backupMeta.isBackupScience ? 'Backup Science' : 'Backup'}`
    : lesson.id === 'lesson-2-distributed-systems'
    ? 'Systems Fun Lab'
    : lesson.id === 'lesson-3-battery-chemistry'
    ? 'Battery Fun Lab'
    : `Class ${gradeNum}`;
  const { subjectKind, isHindiModule } = detectSubjectAndHindi(lesson, course);
  const voiceLang: 'hi-IN' | 'en-IN' = isHindiModule ? 'hi-IN' : 'en-IN';
  const knowledge = getSubjectExamplesAndRules(gradeNum, subjectKind, lesson);

  const topics = [
    lesson.keyTopics[0] || lesson.subtitle || `Core introduction to ${lesson.title}`,
    lesson.keyTopics[1] || `Fundamental rules and patterns in ${lesson.title}`,
    lesson.keyTopics[2] || `Step-by-step problem solving in ${lesson.title}`,
    lesson.keyTopics[3] || `Applied practice and mastery checks for ${lesson.title}`,
  ];

  const ex1 = knowledge.workedExamples[0];
  const ex2 = knowledge.workedExamples[1] || knowledge.workedExamples[0];

  const chapters: LectureChapterSegment[] = isHindiModule
    ? [
        {
          index: 1,
          title: 'परिचय, उद्देश्य व दैनिक जीवन से जुड़ाव',
          shortLabel: 'परिचय (00:00)',
          startSec: 0,
          endSec: 210,
          boardHeading: `अध्याय 01: ${lesson.title} — परिचय व लक्ष्य`,
          boardPoints: [
            `कक्षा: ${classLabel} | विषय: ${course?.track || 'हिंदी एवं सामान्य ज्ञान'}`,
            `मुख्य विषय: ${lesson.subtitle}`,
            lesson.topicContext,
            'इस 32 मिनट की मज़ेदार एनिमेटेड कक्षा में हम कार्टून कहानी, उदाहरण व अभ्यास के साथ सब कुछ सीखेंगे!',
          ],
          workedBoxTitle: 'दैनिक जीवन में उपयोग',
          workedBoxLines: [knowledge.realWorldHook],
          captionSummary: `${classLabel} के इस मज़ेदार एनिमेटेड लेक्चर में ${lesson.title} की पूरी रूपरेखा और उद्देश्य समझें।`,
          narrationScript: `नमस्ते प्यारे दोस्तों! ज्ञाना पल्स की मज़ेदार कार्टून और एनिमेशन कक्षा में आपका स्वागत है। आज हम ${classLabel} के शानदार अध्याय "${lesson.title}" को खेल-खेल में शुरू से अंत तक समझेंगे। ${lesson.topicContext} ${knowledge.realWorldHook} दाईं तरफ एनिमेशन देखते रहिए और मज़े से सीखते रहिए!`,
        },
        {
          index: 2,
          title: 'प्रमुख बिंदु 01 — आधारभूत समझ',
          shortLabel: 'बिंदु 01 (03:30)',
          startSec: 210,
          endSec: 450,
          boardHeading: 'अध्याय 02: प्रथम प्रमुख अवधारणा',
          boardPoints: [
            topics[0],
            'मुख्य नियम: ' + knowledge.formulasAndRules[0],
            'ध्यान दें: प्रत्येक वर्ण, मात्रा या शब्द के सही उच्चारण और लेखन का क्रम समझें।',
            'अभ्यास: इस बिंदु से जुड़े कम से कम 5 नए शब्द अपनी कॉपी में बोलकर लिखें।',
          ],
          workedBoxTitle: 'मुख्य नियम 01',
          workedBoxLines: [knowledge.formulasAndRules[0], topics[0]],
          captionSummary: `पहली मुख्य अवधारणा: ${topics[0]}`,
          narrationScript: `आइए अब पहले प्रमुख बिंदु को गहराई से समझते हैं: ${topics[0]}। याद रखिए, ${knowledge.formulasAndRules[0]} जब आप पढ़ते समय अक्षरों और शब्दों को धीरे-धीरे उच्चारित करते हैं, तो लेखन की गलतियाँ स्वतः समाप्त हो जाती हैं।`,
        },
        {
          index: 3,
          title: 'प्रमुख बिंदु 02 — नियम व संरचना',
          shortLabel: 'बिंदु 02 (07:30)',
          startSec: 450,
          endSec: 690,
          boardHeading: 'अध्याय 03: द्वितीय अवधारणा व व्याकरण नियम',
          boardPoints: [
            topics[1],
            'व्याकरण सूत्र: ' + (knowledge.formulasAndRules[1] || knowledge.formulasAndRules[0]),
            'शब्दों के सही रूप बदलने और अर्थ समझने की विधि का अभ्यास करें।',
            'प्रत्येक नियम को उदाहरण के साथ जोड़कर याद रखें।',
          ],
          workedBoxTitle: 'मुख्य नियम 02',
          workedBoxLines: [
            knowledge.formulasAndRules[1] || knowledge.formulasAndRules[0],
            topics[1],
          ],
          captionSummary: `दूसरी मुख्य अवधारणा: ${topics[1]}`,
          narrationScript: `अब दूसरे महत्वपूर्ण भाग की ओर बढ़ते हैं: ${topics[1]}। इस विषय में नियम बहुत स्पष्ट है: ${knowledge.formulasAndRules[1] || knowledge.formulasAndRules[0]}। यदि हम पहले नियम समझ लें और फिर अभ्यास करें, तो किसी भी प्रश्न का उत्तर आसानी से दे सकते हैं।`,
        },
        {
          index: 4,
          title: 'प्रमुख बिंदु 03 — गहराई से विश्लेषण',
          shortLabel: 'बिंदु 03 (11:30)',
          startSec: 690,
          endSec: 930,
          boardHeading: 'अध्याय 04: तृतीय अवधारणा व तुलनात्मक अध्ययन',
          boardPoints: [
            topics[2],
            knowledge.formulasAndRules[2] || knowledge.formulasAndRules[0],
            'सही और गलत प्रयोग की तुलना करके अंतर पहचानें।',
            'स्पष्ट उच्चारण और सुंदर हस्तलेखन पर विशेष ध्यान दें।',
          ],
          workedBoxTitle: 'मुख्य नियम 03',
          workedBoxLines: [
            knowledge.formulasAndRules[2] || knowledge.formulasAndRules[0],
            topics[2],
          ],
          captionSummary: `तीसरी मुख्य अवधारणा: ${topics[2]}`,
          narrationScript: `तीसरे अध्याय में हम सीखते हैं: ${topics[2]}। ध्यान दीजिए, ${knowledge.formulasAndRules[2] || knowledge.formulasAndRules[0]}। परीक्षा में अक्सर इसी भाग से मिलान या सही रूप चुनने वाले प्रश्न पूछे जाते हैं।`,
        },
        {
          index: 5,
          title: 'प्रमुख बिंदु 04 — व्यावहारिक प्रयोग',
          shortLabel: 'बिंदु 04 (15:30)',
          startSec: 930,
          endSec: 1170,
          boardHeading: 'अध्याय 05: चतुर्थ अवधारणा व सृजनात्मक लेखन',
          boardPoints: [
            topics[3],
            knowledge.formulasAndRules[3] || knowledge.formulasAndRules[1],
            'छोटे-छोटे शुद्ध वाक्य बनाकर अपने विचार स्पष्ट लिखें।',
            'अध्ययन किए गए सभी नए शब्दों को नोट्स में रेखांकित करें।',
          ],
          workedBoxTitle: 'मुख्य नियम 04',
          workedBoxLines: [
            knowledge.formulasAndRules[3] || knowledge.formulasAndRules[1],
            topics[3],
          ],
          captionSummary: `चौथी मुख्य अवधारणा: ${topics[3]}`,
          narrationScript: `चौथे प्रमुख बिंदु पर आइए: ${topics[3]}। ${knowledge.formulasAndRules[3] || knowledge.formulasAndRules[1]}। जो भी आप पढ़ते हैं, उसे छोटे और स्पष्ट वाक्यों में लिखने का अभ्यास अवश्य करें।`,
        },
        {
          index: 6,
          title: 'हल किए गए कक्षा उदाहरण (भाग 1 व 2)',
          shortLabel: 'उदाहरण (19:30)',
          startSec: 1170,
          endSec: 1470,
          boardHeading: 'अध्याय 06: क्रमबद्ध हल किए गए उदाहरण',
          boardPoints: [
            ex1.title,
            ...ex1.steps,
            ex2.title + ' → ' + ex2.answer,
          ],
          workedBoxTitle: ex1.title,
          workedBoxLines: [...ex1.steps, `सही उत्तर: ${ex1.answer}`],
          captionSummary: `${ex1.title} और ${ex2.title} का चरण-दर-चरण समाधान।`,
          narrationScript: `अब आइए बोर्ड पर उदाहरणों को क्रम से हल करते हैं। ${ex1.title}: ${ex1.steps.join('। ')}। इस प्रकार उत्तर मिलता है: ${ex1.answer}। इसी तरह ${ex2.title} में: ${ex2.steps.join('। ')}। अंतिम निष्कर्ष: ${ex2.answer}।`,
        },
        {
          index: 7,
          title: 'सामान्य गलतियाँ जिनसे बचना है',
          shortLabel: 'सावधानियाँ (24:30)',
          startSec: 1470,
          endSec: 1710,
          boardHeading: 'अध्याय 07: परीक्षा में होने वाली सामान्य गलतियाँ व बचाव',
          boardPoints: [
            ...knowledge.commonMistakes,
            'उत्तर लिखने के बाद एक बार पूरा वाक्य पढ़कर मात्रा व विराम चिह्न अवश्य जाँचें।',
          ],
          workedBoxTitle: 'गलतियों से बचाव जाँच सूची',
          workedBoxLines: knowledge.commonMistakes,
          captionSummary: 'मात्रा, विराम चिह्न और व्याकरण में होने वाली सामान्य भूलों से बचाव।',
          narrationScript: `विद्यार्थियों, अब उन सामान्य गलतियों को जानते हैं जिनसे परीक्षा में अंक कट जाते हैं। पहला: ${knowledge.commonMistakes[0]}। दूसरा: ${knowledge.commonMistakes[1]}। तीसरा: ${knowledge.commonMistakes[2]}। लिखने के बाद एक बार उत्तर अवश्य पढ़ें।`,
        },
        {
          index: 8,
          title: 'संपूर्ण पुनरावृत्ति व 80%+ मॉड्यूल टेस्ट तैयारी',
          shortLabel: 'पुनरावृत्ति (28:30)',
          startSec: 1710,
          endSec: 1920,
          boardHeading: 'अध्याय 08: संपूर्ण अध्याय सार व टेस्ट तैयारी (80%+ लक्ष्य)',
          boardPoints: [
            `1. ${topics[0]}`,
            `2. ${topics[1]}`,
            `3. ${topics[2]} | 4. ${topics[3]}`,
            'दाईं ओर दिए गए पूरे स्टडी नोट्स दोहराएँ और 80%+ अंकों के साथ मॉड्यूल टेस्ट पास करें।',
          ],
          workedBoxTitle: 'टेस्ट सफलता मंत्र',
          workedBoxLines: [
            'सभी 4 मुख्य बिंदु और दोनों उदाहरण अच्छी तरह दोहरा लिए गए हैं।',
            'अब दाईं तरफ Complete Module Notes पढ़ें और Module Test हल करें।',
          ],
          captionSummary: 'पूरे पाठ की पुनरावृत्ति और 80%+ मॉड्यूल टेस्ट की अंतिम तैयारी।',
          narrationScript: `बधाई हो विद्यार्थियों! आपने ${lesson.title} की यह 32 मिनट की संपूर्ण कक्षा सफलतापूर्वक पूरी कर ली है। हमने चारों प्रमुख बिंदु, सभी व्याकरण सूत्र, हल किए गए उदाहरण और सावधानियाँ विस्तार से समझी हैं। अब दाईं ओर दिए गए संपूर्ण नोट्स को दोहराएँ और 80 प्रतिशत से अधिक अंकों के साथ अपना मॉड्यूल टेस्ट हल करें। शुभकामनाएँ!`,
        },
      ]
    : [
        {
          index: 1,
          title: 'Fun Story Intro & Real-Life Hook',
          shortLabel: 'Intro (00:00)',
          startSec: 0,
          endSec: 210,
          boardHeading: `Chapter 01: ${lesson.title} — Fun Story Intro`,
          boardPoints: [
            `${classLabel} · ${course?.track || 'Subject Curriculum'} · 32:00 Fun Animated Adventure`,
            `Today's Mission: ${lesson.subtitle}`,
            lesson.topicContext,
            'Watch our animated cartoon stage on the right as every rule comes alive step by step!',
          ],
          workedBoxTitle: 'Why This Chapter Matters in Real Life',
          workedBoxLines: [knowledge.realWorldHook],
          captionSummary: `Welcome to ${classLabel}: ${lesson.title}! Watch the fun animation as we master every single concept together.`,
          narrationScript: `Hey superstar! Welcome to this fun 32-minute animated cartoon classroom on Gyana Pulse. Today we are exploring ${classLabel}: ${lesson.title}! ${lesson.topicContext} ${knowledge.realWorldHook} Watch the animated story scene on your right and follow along step by step!`,
        },
        {
          index: 2,
          title: 'Core Concept 01 — Visual Foundation',
          shortLabel: 'Concept 01 (03:30)',
          startSec: 210,
          endSec: 450,
          boardHeading: 'Chapter 02: Core Concept 01 — Foundation',
          boardPoints: [
            topics[0],
            `Key Rule: ${knowledge.formulasAndRules[0]}`,
            'Break the idea into small visual parts before memorizing.',
            'Pause and repeat the core rule aloud to lock it into memory.',
          ],
          workedBoxTitle: 'Foundation Rule 01',
          workedBoxLines: [knowledge.formulasAndRules[0], topics[0]],
          captionSummary: `Concept 01: ${topics[0]}`,
          narrationScript: `Let us begin with our first foundational concept: ${topics[0]}. Keep this golden rule in mind: ${knowledge.formulasAndRules[0]} Always start from the basics and verify each step visually so you never feel confused when questions get longer.`,
        },
        {
          index: 3,
          title: 'Core Concept 02 — Rules & Structure',
          shortLabel: 'Concept 02 (07:30)',
          startSec: 450,
          endSec: 690,
          boardHeading: 'Chapter 03: Core Concept 02 — Rules & Method',
          boardPoints: [
            topics[1],
            `Key Rule: ${knowledge.formulasAndRules[1] || knowledge.formulasAndRules[0]}`,
            'Connect Concept 01 directly to how this second rule behaves.',
            'Check units, signs, or grammar agreement at every line.',
          ],
          workedBoxTitle: 'Core Rule 02',
          workedBoxLines: [
            knowledge.formulasAndRules[1] || knowledge.formulasAndRules[0],
            topics[1],
          ],
          captionSummary: `Concept 02: ${topics[1]}`,
          narrationScript: `Moving into Chapter 3, let us master the second pillar of this lesson: ${topics[1]}. Notice how this works in practice: ${knowledge.formulasAndRules[1] || knowledge.formulasAndRules[0]} Whenever you solve a classroom question, write down the rule first before substituting values or words.`,
        },
        {
          index: 4,
          title: 'Core Concept 03 — Deep Explanation',
          shortLabel: 'Concept 03 (11:30)',
          startSec: 690,
          endSec: 930,
          boardHeading: 'Chapter 04: Core Concept 03 — Deep Dive',
          boardPoints: [
            topics[2],
            `Key Principle: ${knowledge.formulasAndRules[2] || knowledge.formulasAndRules[0]}`,
            'Compare two similar cases carefully to spot the exact difference.',
            'Write clean intermediate steps so teachers can follow your reasoning.',
          ],
          workedBoxTitle: 'Core Principle 03',
          workedBoxLines: [
            knowledge.formulasAndRules[2] || knowledge.formulasAndRules[0],
            topics[2],
          ],
          captionSummary: `Concept 03: ${topics[2]}`,
          narrationScript: `In Chapter 4, we take a deep dive into our third key topic: ${topics[2]}. Remember this principle: ${knowledge.formulasAndRules[2] || knowledge.formulasAndRules[0]} Many exam questions test whether you understand why this works, not just the final word or number.`,
        },
        {
          index: 5,
          title: 'Core Concept 04 — Real Application',
          shortLabel: 'Concept 04 (15:30)',
          startSec: 930,
          endSec: 1170,
          boardHeading: 'Chapter 05: Core Concept 04 — Applied Mastery',
          boardPoints: [
            topics[3],
            `Application Rule: ${knowledge.formulasAndRules[3] || knowledge.formulasAndRules[1]}`,
            'Combine all four concepts together on real multi-step questions.',
            'Cross-check your answer against real-world intuition.',
          ],
          workedBoxTitle: 'Applied Principle 04',
          workedBoxLines: [
            knowledge.formulasAndRules[3] || knowledge.formulasAndRules[1],
            topics[3],
          ],
          captionSummary: `Concept 04: ${topics[3]}`,
          narrationScript: `Now let us examine our fourth essential concept: ${topics[3]}. ${knowledge.formulasAndRules[3] || knowledge.formulasAndRules[1]} Bringing all four concepts together turns isolated facts into true understanding that lasts across every grade.`,
        },
        {
          index: 6,
          title: 'Solved Classroom Examples (Step-by-Step)',
          shortLabel: 'Examples (19:30)',
          startSec: 1170,
          endSec: 1470,
          boardHeading: 'Chapter 06: Worked Classroom Examples',
          boardPoints: [
            ex1.title,
            ...ex1.steps,
            `${ex2.title} → ${ex2.answer}`,
          ],
          workedBoxTitle: ex1.title,
          workedBoxLines: [...ex1.steps, `Final Answer: ${ex1.answer}`],
          captionSummary: `Walkthrough of ${ex1.title} and ${ex2.title} step-by-step.`,
          narrationScript: `Now let us walk through solved classroom examples step by step on the board. First, ${ex1.title}. ${ex1.steps.join('. ')}. That gives us our verified answer: ${ex1.answer}. Next, let us look at ${ex2.title}. ${ex2.steps.join('. ')}. Result: ${ex2.answer}.`,
        },
        {
          index: 7,
          title: 'Common Mistakes & Quick Check Tricks',
          shortLabel: 'Mistakes (24:30)',
          startSec: 1470,
          endSec: 1710,
          boardHeading: 'Chapter 07: Common Mistakes to Avoid',
          boardPoints: [
            ...knowledge.commonMistakes,
            'Always do a 10-second sanity check on units, signs, spelling, and formatting.',
          ],
          workedBoxTitle: 'Exam Accuracy Checklist',
          workedBoxLines: knowledge.commonMistakes,
          captionSummary: 'Spot and avoid the most frequent student mistakes before your module test.',
          narrationScript: `Before taking your test, let us review the three most common mistakes students make in this chapter. First: ${knowledge.commonMistakes[0]} Second: ${knowledge.commonMistakes[1]} Third: ${knowledge.commonMistakes[2]} Catching these mistakes early immediately boosts your accuracy above 80 percent.`,
        },
        {
          index: 8,
          title: 'Full Revision Summary & 80%+ Test Prep',
          shortLabel: 'Summary (28:30)',
          startSec: 1710,
          endSec: 1920,
          boardHeading: 'Chapter 08: Complete Summary & Module Test Prep',
          boardPoints: [
            `01. ${topics[0]}`,
            `02. ${topics[1]}`,
            `03. ${topics[2]} | 04. ${topics[3]}`,
            'Review the Complete Module Notes on the right, then pass the Module Test with 80%+!',
          ],
          workedBoxTitle: 'Ready for the 80%+ Module Test',
          workedBoxLines: [
            'All 4 key concepts + 2 worked examples + common pitfalls reviewed.',
            'Next step: Read the Complete Study Notes and submit your Module Test.',
          ],
          captionSummary: `Complete recap of ${lesson.title}. Review your notes and score 80%+ on the Module Test.`,
          narrationScript: `Congratulations on completing this full 32-minute lecture on ${lesson.title}! We covered every core concept, key formulas and rules, step-by-step solved examples, and common mistakes to avoid. Now review the complete study notes beside this video and take the Module Test with an 80 percent or higher target. Great job!`,
        },
      ];

  const structuredNotesMarkdown = isHindiModule
    ? [
        `# ${lesson.title} — संपूर्ण अध्ययन नोट्स (${classLabel})`,
        ``,
        `## 1. पाठ परिचय व उद्देश्य`,
        `${lesson.topicContext}`,
        `- **दैनिक उपयोग:** ${knowledge.realWorldHook}`,
        ``,
        `## 2. सभी 4 मुख्य अवधारणाएँ (विस्तार से)`,
        `1. **${topics[0]}**`,
        `   - मुख्य बिंदु: ${knowledge.formulasAndRules[0]}`,
        `2. **${topics[1]}**`,
        `   - मुख्य बिंदु: ${knowledge.formulasAndRules[1] || knowledge.formulasAndRules[0]}`,
        `3. **${topics[2]}**`,
        `   - मुख्य बिंदु: ${knowledge.formulasAndRules[2] || knowledge.formulasAndRules[0]}`,
        `4. **${topics[3]}**`,
        `   - मुख्य बिंदु: ${knowledge.formulasAndRules[3] || knowledge.formulasAndRules[1]}`,
        ``,
        `## 3. मुख्य सूत्र व व्याकरण नियम`,
        ...knowledge.formulasAndRules.map((r, i) => `${i + 1}. ${r}`),
        ``,
        `## 4. हल किए गए उदाहरण (Step-by-Step)`,
        ...knowledge.workedExamples.flatMap((ex) => [
          `### ${ex.title}`,
          ...ex.steps.map((s, idx) => `- चरण ${idx + 1}: ${s}`),
          `- **निष्कर्ष / उत्तर:** ${ex.answer}`,
          ``,
        ]),
        `## 5. सामान्य गलतियाँ व मॉड्यूल टेस्ट तैयारी (80%+ लक्ष्य)`,
        ...knowledge.commonMistakes.map((m) => `- सावधानी: ${m}`),
        `- टेस्ट टिप: सभी प्रश्न ध्यान से पढ़कर ऊपर दिए नियमों से उत्तर की जाँच करें।`,
      ].join('\n')
    : [
        `# ${lesson.title} — Complete Study Notes (${classLabel})`,
        ``,
        `## 1. Chapter Overview & Real-World Connection`,
        `${lesson.topicContext}`,
        `- **Why It Matters:** ${knowledge.realWorldHook}`,
        ``,
        `## 2. Detailed Concept-by-Concept Notes`,
        `1. **${topics[0]}**`,
        `   - Key Rule: ${knowledge.formulasAndRules[0]}`,
        `2. **${topics[1]}**`,
        `   - Key Rule: ${knowledge.formulasAndRules[1] || knowledge.formulasAndRules[0]}`,
        `3. **${topics[2]}**`,
        `   - Key Principle: ${knowledge.formulasAndRules[2] || knowledge.formulasAndRules[0]}`,
        `4. **${topics[3]}**`,
        `   - Applied Principle: ${knowledge.formulasAndRules[3] || knowledge.formulasAndRules[1]}`,
        ``,
        `## 3. Essential Formulas, Rules & Definitions`,
        ...knowledge.formulasAndRules.map((r, i) => `${i + 1}. ${r}`),
        ``,
        `## 4. Step-by-Step Worked Examples`,
        ...knowledge.workedExamples.flatMap((ex) => [
          `### ${ex.title}`,
          ...ex.steps.map((s, idx) => `- Step ${idx + 1}: ${s}`),
          `- **Final Answer:** ${ex.answer}`,
          ``,
        ]),
        `## 5. Common Mistakes to Avoid & 80%+ Test Checklist`,
        ...knowledge.commonMistakes.map((m) => `- Watch out: ${m}`),
        `- Exam Tip: Re-check units, signs, and key definitions before submitting your Module Test.`,
      ].join('\n');

  return {
    totalDurationSec: LECTURE_TOTAL_DURATION_SEC,
    durationFormatted: '32:00',
    subjectKind,
    isHindiModule,
    voiceLang,
    classLabel,
    chapters,
    structuredNotesMarkdown,
    formulasAndRules: knowledge.formulasAndRules,
    workedExamples: knowledge.workedExamples,
    commonMistakes: knowledge.commonMistakes,
  };
}
