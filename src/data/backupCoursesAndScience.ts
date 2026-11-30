import {
  AssessmentQuestionItem,
  CourseLesson,
  CourseRecord,
} from '../types/course';
import { SUBJECT_VIDEO_URLS } from './subjectCourseTypes';

export interface BackupQuizItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BackupModuleRichMeta {
  id: string;
  courseId: string;
  order: number;
  levelLabel: 'Fresher' | 'Intermediate' | 'Professional';
  isBackupScience: boolean;
  subjectKind: 'maths' | 'science' | 'english' | 'cs' | 'social';
  sceneKey:
    | 'systems_cloud'
    | 'battery_ions'
    | 'maths_shapes'
    | 'maths_counting'
    | 'maths_fractions'
    | 'maths_algebra_graph'
    | 'science_plants'
    | 'science_body'
    | 'science_animals'
    | 'science_chemistry'
    | 'science_light_sound'
    | 'science_space_force'
    | 'science_electric'
    | 'lang_grammar_story'
    | 'cs_coding_robot';
  title: string;
  subtitle: string;
  topicContext: string;
  keyTopics: string[];
  realWorldHook: string;
  formulasAndRules: string[];
  workedExamples: Array<{ title: string; steps: string[]; answer: string }>;
  commonMistakes: string[];
  quickQuiz: BackupQuizItem[];
  moduleTest: AssessmentQuestionItem[];
}

export const BACKUP_COURSES: CourseRecord[] = [
  {
    courseId: 'fresher-starter',
    title: 'Fresher Backup: Fun Logic, Speed Maths & Communication',
    track: 'Fresher Backup · Fun Videos',
    gradeLevel: 'fresher',
    description:
      'Fun animated video lectures covering logical reasoning, speed maths shortcuts, clear communication, and digital fluency with quick quizzes.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'fresher-science',
    title: 'Fresher Backup Science: Everyday Physics, Energy & Body',
    track: 'Fresher Backup Science · Fun Videos',
    gradeLevel: 'fresher',
    description:
      'Fun cartoon science modules explaining motion, kitchen heat, home electricity & MCB safety, human body fuel, and clean solar energy.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'intermediate-backup',
    title: 'Intermediate Backup: Quantitative, Debugging & APIs',
    track: 'Intermediate Backup · Fun Videos',
    gradeLevel: 'intermediate',
    description:
      'Animated step-by-step mastery of compound percentages, throughput scaling, structured debugging, data structures, and REST APIs.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'intermediate-science',
    title: 'Intermediate Backup Science: Chemistry, Optics & Batteries',
    track: 'Intermediate Backup Science · Fun Videos',
    gradeLevel: 'intermediate',
    description:
      'Fun animated Backup Science covering pH & soaps, camera optics, sound waves, lithium-ion batteries, and Wi-Fi/GPS waves.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'professional-backup',
    title: 'Professional Backup: Systems Architecture & Reliability',
    track: 'Professional Backup · Fun Videos',
    gradeLevel: 'professional',
    description:
      'Animated deep dives into p95/p99 tail latency, idempotency, Redis caching, zero-trust security, and production observability.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'professional-science',
    title: 'Professional Backup Science: Chips, Thermal & Clean Tech',
    track: 'Professional Backup Science · Fun Videos',
    gradeLevel: 'professional',
    description:
      'Animated applied science for professionals: silicon transistors, data center cooling, EV grid batteries, fiber photonics, and MEMS/LiDAR.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
];

export const BACKUP_MODULE_META: BackupModuleRichMeta[] = [
  // ======================== FRESHER CORE (4) ========================
  {
    id: 'starter-fresher-core',
    courseId: 'fresher-starter',
    order: 1,
    levelLabel: 'Fresher',
    isBackupScience: false,
    subjectKind: 'maths',
    sceneKey: 'maths_counting',
    title: 'Fresher Core: Logical Reasoning, Syllogisms & Pattern Puzzles',
    subtitle: 'Syllogisms, number progressions, active recall, and structured step-by-step thinking',
    topicContext:
      'Fun animated fresher foundation covering Venn diagram syllogisms ("All A are B"), difference-pattern number sequences (2, 6, 12, 20, 30, 42), active recall, and breaking tasks into small verifiable steps.',
    keyTopics: [
      'Deductive logic and Venn diagram syllogisms ("All A are B")',
      'Number series and progressive difference pattern analysis',
      'Breaking complex problems into small verifiable steps',
      'Active recall loops for rapid skill retention',
    ],
    realWorldHook:
      'Whether solving aptitude puzzles, debugging a form, or planning a project, strong pattern logic turns confusing riddles into calm, predictable steps!',
    formulasAndRules: [
      'Venn Circle Rule: If "All Roses are Flowers", draw the Roses circle completely inside Flowers — never assume the reverse!',
      'Difference Series Trick: Subtract consecutive terms first (6-2=4, 12-6=6, 20-12=8) to spot the hidden step growth.',
      'Stepwise Decomposition: Split any big problem into Input -> Rule -> Check so errors cannot hide.',
      'Active Recall: Testing yourself right after a short animation boosts memory 3x faster than passive re-reading.',
    ],
    workedExamples: [
      {
        title: 'Fun Puzzle 1: Find the Missing Number in 2, 6, 12, 20, 30, __',
        steps: [
          'Check differences between neighbours: +4, +6, +8, +10.',
          'Each jump grows by +2, so the next jump must be +12: 30 + 12 = 42.',
        ],
        answer: '42 (also matches n × (n + 1): 6 × 7 = 42)',
      },
      {
        title: 'Fun Puzzle 2: Deductive Syllogism Check',
        steps: [
          'Given: "All laptops are devices" and "Some devices have touchscreens".',
          'Do all laptops have touchscreens? No—the touchscreen group might only touch non-laptop devices!',
        ],
        answer: 'Only "Every laptop is a device" is guaranteed true',
      },
    ],
    commonMistakes: [
      'Reversing "All A are B" into "All B are A" without checking the Venn diagram.',
      'Guessing the next sequence number before writing down the first-order differences.',
      'Skipping active self-testing after watching a video module.',
    ],
    quickQuiz: [
      {
        id: 'fr1-qq1',
        prompt: 'What comes next in 2, 6, 12, 20, 30, __?',
        options: ['38', '40', '42', '44'],
        correctIndex: 2,
        explanation: 'The gaps grow by +2 each step (+4, +6, +8, +10, +12), so 30 + 12 = 42!',
      },
      {
        id: 'fr1-qq2',
        prompt: 'If ALL mangoes are fruits and SOME fruits are sour, what is 100% certain?',
        options: [
          'All mangoes are sour',
          'Every mango is a fruit',
          'No mango is sweet',
          'All fruits are mangoes',
        ],
        correctIndex: 1,
        explanation: 'The Mango circle sits inside Fruit, so every mango is definitely a fruit!',
      },
      {
        id: 'fr1-qq3',
        prompt: 'Which study habit helps freshers remember concepts longest?',
        options: [
          'Reading passively without checking',
          'Active recall with quick quizzes',
          'Cramming once a month',
          'Skipping worked examples',
        ],
        correctIndex: 1,
        explanation: 'Active recall forces your brain to retrieve concepts, locking them into long-term memory.',
      },
    ],
    moduleTest: [
      { id: 'frm1-1', prompt: 'If all roses are flowers and some flowers fade quickly, which statement is definitely true?', options: ['All roses fade quickly', 'Every rose is a flower', 'No flowers fade quickly', 'All flowers are roses'], correctIndex: 1 },
      { id: 'frm1-2', prompt: 'What is the next number in the sequence: 2, 6, 12, 20, 30, __?', options: ['36', '40', '42', '44'], correctIndex: 2 },
      { id: 'frm1-3', prompt: 'What is the best approach when solving a complex multi-part problem?', options: ['Break it into small, verifiable steps', 'Guess randomly without checking', 'Skip the first two requirements', 'Ignore edge cases'], correctIndex: 0 },
      { id: 'frm1-4', prompt: 'What is 15% of 200?', options: ['15', '25', '30', '45'], correctIndex: 2 },
      { id: 'frm1-5', prompt: 'In "A = 1, B = 2, C = 3", what is the sum of C + A + B?', options: ['5', '6', '7', '4'], correctIndex: 1 },
    ],
  },
  {
    id: 'bk-fr-core-2',
    courseId: 'fresher-starter',
    order: 2,
    levelLabel: 'Fresher',
    isBackupScience: false,
    subjectKind: 'maths',
    sceneKey: 'maths_fractions',
    title: 'Speed Maths: Percentages, Ratios & Mental Shortcuts',
    subtitle: 'Instant 10%/5%/1% splits, ratio sharing, and time-work mental tricks',
    topicContext:
      'Animated mental arithmetic tricks for everyday pricing, test scores, discounts, ratio division, and time-work word problems without needing a calculator.',
    keyTopics: [
      'Breaking any percentage into 10%, 5%, and 1% building blocks',
      'Ratio sharing with total parts (e.g., 3:2 shares)',
      'A% of B equals B% of A symmetry shortcut',
      'Time, speed, and daily study-goal budgeting',
    ],
    realWorldHook:
      'Splitting a restaurant bill, checking a 25% festival discount, or calculating 45/50 marks becomes effortless in 3 seconds with mental percentage blocks!',
    formulasAndRules: [
      '10% Shortcut: Move the decimal 1 place left (10% of 240 = 24; 5% = half = 12; 1% = 2.4).',
      'Flip Trick: X% of Y is ALWAYS equal to Y% of X (e.g., 16% of 50 = 50% of 16 = 8)!',
      'Ratio Parts Rule: For ratio a:b summing to S, 1 part = S ÷ (a + b).',
      'Percentage Score Formula: (Marks Scored ÷ Total Marks) × 100.',
    ],
    workedExamples: [
      {
        title: 'Shortcut 1: Calculate 18% of 50 in 2 Seconds',
        steps: [
          'Use the Flip Trick: 18% of 50 = 50% of 18.',
          'Half of 18 is immediately 9!',
        ],
        answer: '9',
      },
      {
        title: 'Shortcut 2: Divide ₹500 in Ratio 3 : 2',
        steps: [
          'Total parts = 3 + 2 = 5 parts.',
          '1 part = ₹500 ÷ 5 = ₹100 -> Shares are ₹300 and ₹200.',
        ],
        answer: '₹300 and ₹200',
      },
    ],
    commonMistakes: [
      'Dividing by only one ratio number instead of the sum (a + b).',
      'Forgetting that 1% is 1/100th (two decimal places left), not 1/10th.',
      'Confusing discount amount with the final discounted price.',
    ],
    quickQuiz: [
      {
        id: 'fr2-qq1',
        prompt: 'Using the flip trick, what is 24% of 50?',
        options: ['10', '12', '14', '24'],
        correctIndex: 1,
        explanation: '24% of 50 equals 50% of 24, which is simply half of 24 = 12!',
      },
      {
        id: 'fr2-qq2',
        prompt: 'If you score 45 out of 50 on a quiz, what is your percentage?',
        options: ['85%', '88%', '90%', '95%'],
        correctIndex: 2,
        explanation: 'Multiply both numerator and denominator by 2: 45/50 = 90/100 = 90%!',
      },
      {
        id: 'fr2-qq3',
        prompt: 'A ₹600 prize is shared in the ratio 2 : 1. What is the larger share?',
        options: ['₹200', '₹300', '₹400', '₹450'],
        correctIndex: 2,
        explanation: 'Total parts = 2 + 1 = 3. Each part = ₹200, so 2 parts = ₹400!',
      },
    ],
    moduleTest: [
      { id: 'frm2-1', prompt: 'What is 16% of 50?', options: ['6', '8', '10', '12'], correctIndex: 1 },
      { id: 'frm2-2', prompt: 'A student scores 45 out of 50. What is the percentage score?', options: ['85%', '88%', '90%', '92%'], correctIndex: 2 },
      { id: 'frm2-3', prompt: 'Divide ₹1,000 in the ratio 3 : 7. What is the smaller share?', options: ['₹200', '₹300', '₹400', '₹700'], correctIndex: 1 },
      { id: 'frm2-4', prompt: 'A ₹800 jacket has a 25% discount. What is the final price?', options: ['₹550', '₹600', '₹650', '₹700'], correctIndex: 1 },
      { id: 'frm2-5', prompt: 'If a project takes 12 hours and you study 1.5 hours daily, how many days does it take?', options: ['6 days', '8 days', '9 days', '10 days'], correctIndex: 1 },
    ],
  },
  {
    id: 'bk-fr-core-3',
    courseId: 'fresher-starter',
    order: 3,
    levelLabel: 'Fresher',
    isBackupScience: false,
    subjectKind: 'english',
    sceneKey: 'lang_grammar_story',
    title: 'Clear Spoken English, Crisp Emails & Active Communication',
    subtitle: 'Subject-action clarity, concise 5-word email subjects, and active voice',
    topicContext:
      'Fun story-driven guide to writing crisp workplace emails, structuring 60-second self-introductions, using active verbs, and avoiding common spoken grammar traps.',
    keyTopics: [
      'The 3-part concise email formula: Context -> Action -> Deadline',
      'Writing clear 5–8 word email subject lines',
      'Active voice vs wordy passive sentences',
      'Confidence tricks for 60-second introductions',
    ],
    realWorldHook:
      'Clear communication helps teachers, teammates, and interviewers understand your best ideas in the first 10 seconds!',
    formulasAndRules: [
      'Subject Line Rule: Summarize purpose + topic in 5–8 specific words (never leave it blank).',
      'Active Voice: "I completed the report" is clearer and shorter than "The report was completed by me".',
      'BLUF Pattern: Put the Bottom Line Up Front in line 1 so busy readers never miss your main request.',
      '60-Sec Intro Formula: Present Role/Focus -> 1 Concrete Project/Strength -> Next Goal.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Turning a Vague Subject into a Crisp Subject',
        steps: [
          'Weak: "Hello sir please see attached doubt urgent"',
          'Strong: "Request: Review Module 3 Logic Quiz Doubt"',
        ],
        answer: 'Reader immediately knows what it is about and what action is needed',
      },
      {
        title: 'Example 2: Fixing Wordy Passive Sentences',
        steps: [
          'Wordy: "The bugs in the login form were fixed by our team yesterday."',
          'Active: "Our team fixed the login form bugs yesterday."',
        ],
        answer: 'Shorter, stronger, and crystal clear',
      },
    ],
    commonMistakes: [
      'Sending emails with blank subjects or "Hi" only.',
      'Burying the main question at the bottom of a 15-line paragraph.',
      'Using "Revert back" or "Please do the needful" instead of direct clear requests.',
    ],
    quickQuiz: [
      {
        id: 'fr3-qq1',
        prompt: 'What makes a professional or academic email subject line effective?',
        options: [
          'Leaving it blank',
          'A concise 5–8 word summary of the purpose',
          'Writing the entire message inside the subject',
          'Using only emojis',
        ],
        correctIndex: 1,
        explanation: 'A crisp 5–8 word summary lets the reader prioritize and understand the topic immediately.',
      },
      {
        id: 'fr3-qq2',
        prompt: 'Which sentence is written in clear Active Voice?',
        options: [
          'The quiz was solved by Meera.',
          'Meera solved the quiz.',
          'The solving of the quiz happened.',
          'By Meera, solved was the quiz.',
        ],
        correctIndex: 1,
        explanation: 'In Active Voice, the doer ("Meera") leads the action ("solved") cleanly.',
      },
      {
        id: 'fr3-qq3',
        prompt: 'What does BLUF stand for in clear writing?',
        options: [
          'Bottom Line Up Front',
          'Big Long Unsorted File',
          'Bold Letters Under Footer',
          'Basic List Until Friday',
        ],
        correctIndex: 0,
        explanation: 'Bottom Line Up Front puts your key ask or answer in the very first sentence!',
      },
    ],
    moduleTest: [
      { id: 'frm3-1', prompt: 'When writing an academic or job email, what makes the subject line effective?', options: ['Leaving it blank', 'Writing a concise 5–8 word summary of the purpose', 'Putting the entire essay in the subject', 'Only writing "Urgent!!!"'], correctIndex: 1 },
      { id: 'frm3-2', prompt: 'Which sentence uses clear Active Voice?', options: ['The notes were copied by Arjun.', 'Arjun summarized the science notes clearly.', 'Notes are being written by him.', 'It was decided that notes be made.'], correctIndex: 1 },
      { id: 'frm3-3', prompt: 'Where should the main ask or bottom-line point go in a busy message?', options: ['Hidden in the postscript', 'Up front in the opening lines', 'Deleted completely', 'In a separate unlabelled file'], correctIndex: 1 },
      { id: 'frm3-4', prompt: 'Which elements belong in a crisp 60-second introduction?', options: ['Current focus, 1 concrete achievement/skill, and next goal', 'Full childhood story', 'Listing every movie you watched', 'Silence without eye contact'], correctIndex: 0 },
      { id: 'frm3-5', prompt: 'What should you always verify before clicking Send on an important email?', options: ['Recipient, clear subject, tone, and attachments', 'Making the font neon yellow', 'Removing punctuation', 'Sending twice immediately'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-fr-core-4',
    courseId: 'fresher-starter',
    order: 4,
    levelLabel: 'Fresher',
    isBackupScience: false,
    subjectKind: 'cs',
    sceneKey: 'cs_coding_robot',
    title: 'Digital Fluency, Spreadsheets & Smart Computing Basics',
    subtitle: 'Keyboard shortcuts, spreadsheet formulas, cloud safety & cyber smarts',
    topicContext:
      'Fun interactive basics covering how computers organize RAM vs storage, essential spreadsheet formulas (=SUM, =AVERAGE), file hygiene, and avoiding phishing links.',
    keyTopics: [
      'RAM (fast desk space) vs SSD/Disk (filing cabinet)',
      'Spreadsheet formulas: =SUM(), =AVERAGE(), and cell ranges',
      'Cyber hygiene: HTTPS padlock, 2FA, and spotting phishing traps',
      'Smart keyboard shortcuts & structured folder naming',
    ],
    realWorldHook:
      'Knowing why your laptop slows down with 40 tabs—or automating 100 marks in 1 second with =AVERAGE(B2:B20)—feels like having digital superpowers!',
    formulasAndRules: [
      'Memory Analogy: RAM is your study desk (fast, clears when powered off); SSD is your bookshelf (saves files permanently).',
      'Formula Rule: Every spreadsheet formula starts with "=" (e.g. =SUM(A1:A10)).',
      'Byte Ladder: 8 Bits = 1 Byte; 1,024 Bytes ≈ 1 KB; 1,024 KB ≈ 1 MB; 1,024 MB ≈ 1 GB.',
      'OTP & Link Rule: Never click urgent "verify bank/prize" links or share OTPs with anyone.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Computing Class Average in a Sheet',
        steps: [
          'Scores sit in cells B2 through B6.',
          'Type =AVERAGE(B2:B6) in B7 and press Enter to auto-update whenever any score changes.',
        ],
        answer: '=AVERAGE(B2:B6)',
      },
      {
        title: 'Example 2: Spotting a Fake Phishing URL',
        steps: [
          'Compare "https://mybank-verify-login.xyz" vs official "https://www.mybank.com".',
          'Check the real root domain right before the first single "/" — ".xyz" is a spoof!',
        ],
        answer: 'Never enter passwords on lookalike domains; verify root domain + 2FA',
      },
    ],
    commonMistakes: [
      'Forgetting the "=" sign at the start of a spreadsheet formula.',
      'Confusing Bits (network speed Mbps) with Bytes (file size MB).',
      'Saving 50 important documents on Desktop named "untitled_final_final2".',
    ],
    quickQuiz: [
      {
        id: 'fr4-qq1',
        prompt: 'Which memory clears everything when your laptop shuts down?',
        options: ['SSD Drive', 'USB Flash Drive', 'RAM', 'Cloud Backup'],
        correctIndex: 2,
        explanation: 'RAM is fast temporary workspace—when power turns off, RAM clears while SSD keeps your files!',
      },
      {
        id: 'fr4-qq2',
        prompt: 'Every spreadsheet formula must begin with which symbol?',
        options: ['#', '=', '@', '$'],
        correctIndex: 1,
        explanation: 'Starting with "=" tells the spreadsheet to calculate instead of treating text as plain words.',
      },
      {
        id: 'fr4-qq3',
        prompt: 'How many bits make 1 Byte?',
        options: ['2 bits', '4 bits', '8 bits', '16 bits'],
        correctIndex: 2,
        explanation: '1 Byte = 8 bits (such as 01000001 for the letter A).',
      },
    ],
    moduleTest: [
      { id: 'frm4-1', prompt: 'Which component acts like a fast temporary workspace that clears when power turns off?', options: ['SSD', 'RAM', 'Hard Disk', 'Optical Disc'], correctIndex: 1 },
      { id: 'frm4-2', prompt: 'Which formula correctly adds cells A1 through A5 in a spreadsheet?', options: ['SUM(A1:A5)', '=SUM(A1:A5)', '@ADD(A1-A5)', 'TOTAL=A1:A5'], correctIndex: 1 },
      { id: 'frm4-3', prompt: 'How many bits equal 1 Byte?', options: ['4', '8', '16', '32'], correctIndex: 1 },
      { id: 'frm4-4', prompt: 'What is the safest response to an unexpected SMS asking you to click a link and enter your OTP?', options: ['Enter the OTP immediately', 'Ignore/report it and never share OTPs or click unknown links', 'Forward it to friends', 'Reply with your password'], correctIndex: 1 },
      { id: 'frm4-5', prompt: 'Why is 2-Factor Authentication (2FA) helpful?', options: ['It protects your account even if someone guesses your password', 'It deletes your files', 'It slows down your screen', 'It removes HTTPS'], correctIndex: 0 },
    ],
  },

  // ======================== FRESHER BACKUP SCIENCE (5) ========================
  {
    id: 'bk-fr-sci-1',
    courseId: 'fresher-science',
    order: 1,
    levelLabel: 'Fresher',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'science_space_force',
    title: 'Force, Friction & Bicycle Gear Magic',
    subtitle: 'Why brakes stop wheels, why oil smooths chains, and how gears boost climbs',
    topicContext:
      'Fun animated Backup Science showing how push/pull forces, surface friction, levers, and bicycle gears make daily cycling and lifting effortless.',
    keyTopics: [
      'Push, pull, gravity, and balanced vs unbalanced forces',
      'Helpful friction (shoe grip, brakes) vs unwanted friction (rusty chain)',
      'How bicycle gears trade speed for climbing power',
      'Simple levers: crowbars, scissors, and bottle openers',
    ],
    realWorldHook:
      'Ever wondered why cycling uphill feels impossible in top gear, or why rain makes roads slippery? Friction and gear leverage explain it in 1 minute!',
    formulasAndRules: [
      'Newton 1st Law (Inertia): Objects keep resting or moving straight unless a net force nudges them.',
      'Friction Rule: Rough contact creates grip that resists sliding; oil fills tiny bumps to cut wear.',
      'Pressure = Force ÷ Area: Sharp knife edges cut easily because force squeezes onto a tiny area!',
      'Lever Advantage: Pushing farther from the pivot multiplies your lifting force.',
    ],
    workedExamples: [
      {
        title: 'Fun Story 1: Why Brakes Work & Why Chain Oil Helps',
        steps: [
          'Brake pads press rubber against the wheel rim — high friction turns motion energy into slight heat and stops the bike safely.',
          'Adding oil on the chain lowers metal-on-metal friction so pedaling feels butter-smooth.',
        ],
        answer: 'High friction where we want grip; low friction where parts slide',
      },
      {
        title: 'Fun Story 2: Sharp Knife vs Blunt Knife',
        steps: [
          'Same hand force pushes onto a razor-thin edge (tiny area) -> huge cutting pressure!',
          'A wide blunt edge spreads force out -> tomatoes squish instead of slicing.',
        ],
        answer: 'Smaller contact area produces much higher pressure',
      },
    ],
    commonMistakes: [
      'Thinking friction is always bad—without friction, you could not walk or stop a bicycle!',
      'Confusing mass (kg of stuff inside) with weight (gravity pull in Newtons).',
      'Trying to climb a steep hill in the hardest high gear instead of a low torque gear.',
    ],
    quickQuiz: [
      {
        id: 'frs1-qq1',
        prompt: 'Why does a sharp knife cut a tomato much more easily than a blunt knife with the same hand push?',
        options: [
          'The sharp edge has a tiny area, creating much higher pressure',
          'Sharp knives are heavier',
          'Tomatoes soften near shiny steel',
          'Gravity pulls harder on sharp edges',
        ],
        correctIndex: 0,
        explanation: 'Pressure = Force ÷ Area. Focusing force onto a microscopic edge multiplies pressure!',
      },
      {
        id: 'frs1-qq2',
        prompt: 'Why do we put oil on a squeaky bicycle chain?',
        options: [
          'To increase friction',
          'To reduce unwanted friction and metal wear',
          'To make the bicycle heavier',
          'To stop the pedals from turning',
        ],
        correctIndex: 1,
        explanation: 'Oil forms a thin slippery layer between metal links, cutting friction and heat!',
      },
      {
        id: 'frs1-qq3',
        prompt: 'What would happen if friction suddenly disappeared everywhere on Earth?',
        options: [
          'Shoes would slip and cars could not brake',
          'Everything would stick together',
          'Bicycles would go uphill without pedaling',
          'Rain would freeze',
        ],
        correctIndex: 0,
        explanation: 'Walking, tire grip, writing with a pencil, and braking all rely on helpful friction!',
      },
    ],
    moduleTest: [
      { id: 'frsm1-1', prompt: 'What force opposes sliding motion between two touching surfaces?', options: ['Magnetism', 'Friction', 'Buoyancy', 'Sound'], correctIndex: 1 },
      { id: 'frsm1-2', prompt: 'Why do wide truck tires have large surface area?', options: ['To spread heavy weight and reduce pressure on soft ground', 'To eliminate friction', 'To increase puncture risk', 'To float on air'], correctIndex: 0 },
      { id: 'frsm1-3', prompt: 'Which simple machine turns a small force over a long handle into a strong pry force?', options: ['Lever', 'Battery', 'Mirror', 'Fuse'], correctIndex: 0 },
      { id: 'frsm1-4', prompt: 'Why does adding lubricant oil to door hinges stop squeaking?', options: ['It reduces friction between rubbing metal parts', 'It glues the hinge shut', 'It cools the room', 'It adds rust'], correctIndex: 0 },
      { id: 'frsm1-5', prompt: 'If you push a shopping cart twice as hard with the same load, what happens?', options: ['It accelerates faster', 'It moves backward', 'Gravity disappears', 'Its mass doubles'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-fr-sci-2',
    courseId: 'fresher-science',
    order: 2,
    levelLabel: 'Fresher',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'science_chemistry',
    title: 'Heat, Steam Pressure & Kitchen Cooling Physics',
    subtitle: 'Pressure cookers, earthen matka cooling, metal pans & plastic handles',
    topicContext:
      'Fun everyday Backup Science showing how trapped steam cooks food faster, why water cools in a clay matka without electricity, and why pans mix metal bases with wooden handles.',
    keyTopics: [
      'Boiling water, steam pressure, and why pressure cookers cook fast',
      'Evaporation cooling in clay matkas and body sweat',
      'Heat conductors (copper/steel) vs insulators (wood/silicone)',
      'Convection currents in boiling water and room AC placement',
    ],
    realWorldHook:
      'Your own kitchen is a world-class physics lab—every pressure cooker whistle and cool clay pot demonstrates heat laws in action!',
    formulasAndRules: [
      'Pressure Cooker Rule: Trapped steam raises pressure, lifting water’s boiling point above 100°C (~120°C) so pulses soften fast!',
      'Evaporation Cools: Water escaping as vapor carries heat away from the pot or your skin.',
      'Conductor vs Insulator: Metal bottoms pass stove heat fast; plastic/wood handles block heat from burning your hand.',
      'Warm Air Rises: Hot air/water rises (convection) while cool air sinks—so ACs sit near ceilings and heaters near floors.',
    ],
    workedExamples: [
      {
        title: 'Kitchen Mystery 1: How a Clay Matka Cools Water Without a Plug',
        steps: [
          'Microscopic clay pores let tiny droplets seep to the outside surface.',
          'As those droplets evaporate into dry air, they steal heat energy from the water inside!',
        ],
        answer: 'Evaporative cooling lowers water temperature naturally',
      },
      {
        title: 'Kitchen Mystery 2: Why AC Units Are Mounted High on the Wall',
        steps: [
          'Dense cool air sinks downward smoothly, pushing warm room air up toward the AC intake.',
          'The whole room cools evenly without wasting energy!',
        ],
        answer: 'Natural convection loop circulates cool air everywhere',
      },
    ],
    commonMistakes: [
      'Thinking a pressure cooker makes food hotter by magic without steam pressure.',
      'Putting a hot steel spoon into boiling curry and grabbing it bare-handed (metal conducts heat fast!).',
      'Assuming evaporation requires boiling—sweat evaporates at room temperature too.',
    ],
    quickQuiz: [
      {
        id: 'frs2-qq1',
        prompt: 'Why does dal cook much faster inside a closed pressure cooker than an open pot?',
        options: [
          'Trapped steam raises pressure and cooks water above 100°C',
          'The lid blocks oxygen completely',
          'Water freezes slightly inside',
          'The whistle stirs the dal',
        ],
        correctIndex: 0,
        explanation: 'Higher pressure inside the sealed cooker pushes boiling temperature around 120°C, cooking food rapidly!',
      },
      {
        id: 'frs2-qq2',
        prompt: 'Why do frying pans have metal bases and plastic/wooden handles?',
        options: [
          'Metal conducts stove heat to food; plastic insulates your hand',
          'Plastic conducts heat faster than steel',
          'Metal handles melt on gas stoves',
          'Only for color decoration',
        ],
        correctIndex: 0,
        explanation: 'Good conductors heat food quickly, while thermal insulators protect your fingers!',
      },
      {
        id: 'frs2-qq3',
        prompt: 'What cools water inside an earthen clay matka?',
        options: [
          'Evaporation of water through tiny clay pores steals heat',
          'Hidden ice inside the clay',
          'Electricity from the floor',
          'Sunlight warming the lid',
        ],
        correctIndex: 0,
        explanation: 'Evaporation requires heat—each drop escaping the clay pores takes warmth away from the water inside.',
      },
    ],
    moduleTest: [
      { id: 'frsm2-1', prompt: 'What raises the cooking temperature above 100°C inside a pressure cooker?', options: ['Trapped steam pressure', 'Cold air', 'Plastic gaskets melting', 'Adding ice'], correctIndex: 0 },
      { id: 'frsm2-2', prompt: 'Which material is a thermal insulator used for safe cookware handles?', options: ['Copper', 'Aluminum', 'Bakelite / Wood', 'Silver'], correctIndex: 2 },
      { id: 'frsm2-3', prompt: 'Why does sweat cool your skin when a fan blows over it?', options: ['Faster evaporation absorbs heat from your body', 'Fans shoot ice crystals', 'Sweat adds warmth', 'Air blocks heat'], correctIndex: 0 },
      { id: 'frsm2-4', prompt: 'By which process does warm air rise near a heater and cool air sink?', options: ['Convection', 'Magnetism', 'Refraction', 'Filtration'], correctIndex: 0 },
      { id: 'frsm2-5', prompt: 'Why do winter wool sweaters keep you warm?', options: ['Wool traps pockets of still air, which insulates body heat', 'Wool generates electricity', 'Wool creates sunlight', 'Wool freezes cold air outside'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-fr-sci-3',
    courseId: 'fresher-science',
    order: 3,
    levelLabel: 'Fresher',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'science_electric',
    title: 'Home Electricity, LED Bulbs & MCB Safety Switches',
    subtitle: 'Closed circuits, LED savings, earthing wires, and why MCB trips save lives',
    topicContext:
      'Fun animated electrical safety guide explaining closed loops, conductors vs rubber gloves, why LEDs beat hot old bulbs, and how MCB breakers stop short-circuit fires.',
    keyTopics: [
      'Closed circuit loops: Voltage push vs Current flow',
      'Why LED bulbs save ~80% electricity compared to filament bulbs',
      'MCB circuit breakers: Automatic cut-off on overload or short circuit',
      '3-pin plugs and why the thick top Earth pin protects against shocks',
    ],
    realWorldHook:
      'Every flip of a light switch or phone charger uses invisible electron rivers—understanding MCBs and earthing keeps your entire home safe!',
    formulasAndRules: [
      'Closed Loop Rule: Current only flows around a complete unbroken circuit; a switch breaks the loop safely.',
      'LED Advantage: LEDs convert electricity straight into light instead of wasting 90% as heat.',
      'MCB Safety Rule: Excess current heats or magnetizes an MCB latch to snap power OFF in milliseconds.',
      'Earth Pin Rule: If a metal fridge wire touches the body, the Earth pin drains fault current straight into ground.',
    ],
    workedExamples: [
      {
        title: 'Home Check 1: Why Did the MCB Trip When Both Heater & Iron Ran Together?',
        steps: [
          'Both appliances drew huge current simultaneously through one wall circuit.',
          'Before wires could overheat and melt insulation, the MCB detected the overload and snapped OFF!',
        ],
        answer: 'MCB prevented a wire fire—unplug one heavy appliance before resetting',
      },
      {
        title: 'Home Check 2: LED vs 100W Old Filament Bulb',
        steps: [
          'A 12W LED delivers the same brightness as an old 100W glowing-wire bulb.',
          'Over 1,000 hours, 12W uses 12 units vs 100 units—saving 88% on that light bill!',
        ],
        answer: '88% energy saved and cooler rooms',
      },
    ],
    commonMistakes: [
      'Touching switches or plugs with wet hands (tap water conducts electricity!).',
      'Replacing a blown fuse with thick copper wire, disabling overload protection.',
      'Breaking off the thick 3rd Earth pin on heavy metal appliances like irons or geysers.',
    ],
    quickQuiz: [
      {
        id: 'frs3-qq1',
        prompt: 'Why does the MCB switch trip OFF automatically during a short circuit?',
        options: [
          'To cut dangerous excess current before wires overheat or catch fire',
          'To increase electricity bills',
          'To make fans spin backward',
          'Because bulbs need rest',
        ],
        correctIndex: 0,
        explanation: 'An MCB acts like a tireless security guard—tripping instantly when current spikes dangerously!',
      },
      {
        id: 'frs3-qq2',
        prompt: 'Why do LED bulbs save so much electricity compared to old filament bulbs?',
        options: [
          'LEDs turn power directly into light without wasting most energy as heat',
          'LEDs work without any wires',
          'LEDs run on water',
          'LEDs double house voltage',
        ],
        correctIndex: 0,
        explanation: 'Old filament bulbs glow red-hot and waste ~90% energy as heat; LEDs shine cool and bright!',
      },
      {
        id: 'frs3-qq3',
        prompt: 'Why should you NEVER touch electrical switches with wet hands?',
        options: [
          'Impure water conducts electricity easily toward your body',
          'Water makes plastic switches melt',
          'Switches get rusty instantly',
          'It turns LED lights blue',
        ],
        correctIndex: 0,
        explanation: 'Dissolved salts in tap water carry current—always dry your hands thoroughly first!',
      },
    ],
    moduleTest: [
      { id: 'frsm3-1', prompt: 'What must be true for electric current to light a bulb?', options: ['The circuit must form a complete closed loop', 'The wire must be broken in the middle', 'The bulb must be wrapped in rubber', 'Only wood wires can be used'], correctIndex: 0 },
      { id: 'frsm3-2', prompt: 'What is the main safety job of an MCB (Miniature Circuit Breaker)?', options: ['Cut power automatically during overload or short circuits', 'Store backup battery power', 'Boost Wi-Fi speed', 'Cool the refrigerator'], correctIndex: 0 },
      { id: 'frsm3-3', prompt: 'Why does a 3-pin iron plug have a thicker, longer top pin?', options: ['It connects the metal body to Earth safety first before live power', 'It looks stylish', 'It holds extra ink', 'It is a spare plastic pin'], correctIndex: 0 },
      { id: 'frsm3-4', prompt: 'Which material is a safe electrical insulator for wire coatings?', options: ['Copper', 'PVC Plastic / Rubber', 'Aluminum', 'Salt water'], correctIndex: 1 },
      { id: 'frsm3-5', prompt: 'Compared to a 100W filament bulb, a 12W LED gives similar brightness while:', options: ['Using nearly 88% less electricity', 'Getting 10x hotter', 'Tripping the MCB', 'Needing 20 batteries'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-fr-sci-4',
    courseId: 'fresher-science',
    order: 4,
    levelLabel: 'Fresher',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'science_body',
    title: 'Human Body Energy, Digestion Fuel & Sleep Science',
    subtitle: 'Heart pump, lungs oxygen delivery, balanced food fuel & 7-8 hour brain repair',
    topicContext:
      'Fun cartoon tour of the human body: how lungs and heart team up to fuel cells, how digestion breaks food down, why water prevents fatigue, and what the brain cleans during sleep.',
    keyTopics: [
      'Heart & Lungs teamwork: Oxygen in, carbon dioxide out',
      'Carbs (quick fuel), Proteins (brick repair) & Fiber (gut cleaner)',
      'Why dehydration causes headaches and sluggish focus',
      'Deep sleep: Memory sorting and cellular repair',
    ],
    realWorldHook:
      'Your heart beats ~100,000 times a day without a pause—knowing how food, water, and sleep recharge your brain gives you steady all-day energy!',
    formulasAndRules: [
      'Oxygen-Fuel Team: Lungs load oxygen into red blood cells; the Heart pumps it to muscles and brain.',
      'Balanced Plate Rule: Carbs = fuel, Proteins = muscle/cell bricks, Vitamins/Fiber = protection & smooth digestion.',
      'Hydration Rule: Your brain is ~75% water—even mild thirst drops alertness and focus.',
      'Sleep Rule: 7–8 hours of sleep files memories cleanly and clears daytime waste products from brain tissue.',
    ],
    workedExamples: [
      {
        title: 'Body Story 1: Why Climbing Stairs Makes You Breathe Faster',
        steps: [
          'Leg muscles burn extra sugar for energy and need more oxygen fast.',
          'Lungs speed up breathing while your heart pumps faster to deliver oxygen + carry out CO₂!',
        ],
        answer: 'Heart and lungs automatically scale supply to match demand',
      },
      {
        title: 'Body Story 2: Why All-Nighters Backfire Before Exams',
        steps: [
          'Without sleep, the hippocampus cannot transfer facts into stable long-term memory.',
          'Sleeping 7+ hours after studying locks concepts in far better than extra tired reading!',
        ],
        answer: 'Sleep is when your brain saves your study work',
      },
    ],
    commonMistakes: [
      'Replacing water with sugary sodas, which spike energy briefly then crash hard.',
      'Skipping protein and fiber while eating only fried refined carbs.',
      'Scrolling bright screens right up to midnight, delaying deep sleep hormones.',
    ],
    quickQuiz: [
      {
        id: 'frs4-qq1',
        prompt: 'Why is 7–8 hours of sleep critical when you are learning new skills?',
        options: [
          'During sleep, your brain organizes memories and repairs cells',
          'Your heart stops beating during sleep',
          'Sleep erases everything you studied',
          'Lungs turn off completely',
        ],
        correctIndex: 0,
        explanation: 'Sleep acts like the "Save & Clean" cycle for your brain—filing new lessons into long-term memory!',
      },
      {
        id: 'frs4-qq2',
        prompt: 'Which nutrient acts as the main repair material ("building bricks") for muscles and tissues?',
        options: ['Proteins', 'Table salt only', 'Carbon dioxide', 'Plastic fiber'],
        correctIndex: 0,
        explanation: 'Proteins break down into amino acids that rebuild muscles, enzymes, and skin every day.',
      },
      {
        id: 'frs4-qq3',
        prompt: 'Which two organs team up to bring fresh oxygen to your brain?',
        options: [
          'Lungs and Heart',
          'Ears and Teeth',
          'Nails and Hair',
          'Elbows and Knees',
        ],
        correctIndex: 0,
        explanation: 'Lungs absorb oxygen from air, and the Heart pumps oxygen-rich blood to every organ!',
      },
    ],
    moduleTest: [
      { id: 'frsm4-1', prompt: 'Which organ pumps oxygen-rich blood throughout the entire human body?', options: ['Stomach', 'Heart', 'Kidney', 'Liver'], correctIndex: 1 },
      { id: 'frsm4-2', prompt: 'What happens during 7–8 hours of quality night sleep?', options: ['The brain consolidates memories and repairs body tissues', 'Bones dissolve', 'Oxygen stops entering lungs', 'Blood stops flowing'], correctIndex: 0 },
      { id: 'frsm4-3', prompt: 'Why do you breathe faster while jogging?', options: ['Muscles need extra oxygen and produce more CO₂ to exhale', 'Your lungs shrink', 'Gravity increases', 'Eyes need air'], correctIndex: 0 },
      { id: 'frsm4-4', prompt: 'Which nutrient group mainly helps build and repair muscles?', options: ['Proteins', 'Pure sugar', 'Air', 'Chalk'], correctIndex: 0 },
      { id: 'frsm4-5', prompt: 'How does staying well hydrated with plain water help students?', options: ['Supports focus, temperature control, and blood circulation', 'Causes instant sleepiness', 'Blocks digestion', 'Increases fever'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-fr-sci-5',
    courseId: 'fresher-science',
    order: 5,
    levelLabel: 'Fresher',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'science_plants',
    title: 'Solar Power, Clean Water & Everyday Green Science',
    subtitle: 'How rooftop solar works, layered water filtration, and Reduce-Reuse-Recycle',
    topicContext:
      'Fun animated environmental science exploring how sunlight turns into clean electricity on rooftops, how simple sand/charcoal filters clean muddy water, and why plants purify city air.',
    keyTopics: [
      'Photovoltaic solar panels: Turning sunlight photons into electric current',
      'Clean water stages: Sedimentation, filtration & safe boiling',
      'Plants as natural air & carbon-dioxide recyclers (Photosynthesis)',
      'Reduce, Reuse, Recycle & e-waste safety',
    ],
    realWorldHook:
      'Every time sunlight hits a solar calculator or rooftop panel, clean silent electricity is born with zero smoke!',
    formulasAndRules: [
      'Solar Rule: Sunlight knocks electrons loose inside silicon panels -> clean DC electricity (converted to AC by an inverter).',
      'Water Safety Rule: Filters trap dirt/mud; boiling (100°C) kills microscopic germs.',
      'Photosynthesis Trade: Leaves drink CO₂ + water + sunlight to grow food and release fresh Oxygen for us!',
      'Waste Hierarchy: Reducing waste beats reusing, and recycling beats throwing batteries into soil.',
    ],
    workedExamples: [
      {
        title: 'Green Lab 1: Cleaning Muddy Water in 2 Steps',
        steps: [
          'Step 1: Let sand/gravel/charcoal trap floating dirt particles and odors.',
          'Step 2: Boil clear filtered water thoroughly to neutralize invisible microbes!',
        ],
        answer: 'Filtration clears dirt; boiling kills germs',
      },
      {
        title: 'Green Lab 2: Why Rooftop Solar Needs an Inverter',
        steps: [
          'Solar panels generate steady one-way Direct Current (DC).',
          'Home fans, fridges, and TVs run on Alternating Current (AC) — the inverter translates DC to AC smoothly.',
        ],
        answer: 'Panels make DC -> Inverter converts to home AC',
      },
    ],
    commonMistakes: [
      'Assuming crystal-clear water from an unknown tap is automatically germ-free without boiling/purification.',
      'Throwing old batteries in wet kitchen trash where toxic metals leak into soil.',
      'Thinking solar panels require heat—they run on sunlight brightness, even on crisp cool sunny mornings!',
    ],
    quickQuiz: [
      {
        id: 'frs5-qq1',
        prompt: 'What gas do green plants release into the air during daytime photosynthesis?',
        options: ['Oxygen', 'Carbon monoxide', 'Chlorine', 'Helium'],
        correctIndex: 0,
        explanation: 'Green leaves absorb CO₂ and release fresh Oxygen—keeping Earth breathable for animals and humans!',
      },
      {
        id: 'frs5-qq2',
        prompt: 'Why is filtering muddy water followed by boiling better than filtering through cloth alone?',
        options: [
          'Cloth catches mud, while boiling kills microscopic germs too tiny to see',
          'Boiling adds mud back',
          'Cloth turns water into salt',
          'Boiling freezes germs',
        ],
        correctIndex: 0,
        explanation: 'Filtration removes physical dirt, and high boiling heat destroys invisible bacteria and viruses!',
      },
      {
        id: 'frs5-qq3',
        prompt: 'What does a solar panel use directly to create electricity?',
        options: ['Sunlight', 'Rainwater', 'Coal smoke', 'Loud sound'],
        correctIndex: 0,
        explanation: 'Photovoltaic cells capture sunlight particles (photons) and nudge electrons into clean electric current.',
      },
    ],
    moduleTest: [
      { id: 'frsm5-1', prompt: 'What energy source do photovoltaic rooftop panels convert into electricity?', options: ['Sunlight', 'Coal ash', 'Sound waves', 'Plastic'], correctIndex: 0 },
      { id: 'frsm5-2', prompt: 'Why do plants need sunlight, water, and carbon dioxide during the day?', options: ['To perform photosynthesis and make food + oxygen', 'To melt roots', 'To attract dust', 'To stop growing'], correctIndex: 0 },
      { id: 'frsm5-3', prompt: 'Which step kills invisible bacteria and viruses in questionable drinking water?', options: ['Thorough boiling or UV/RO purification', 'Stirring with a spoon', 'Storing in sunlight for 10 seconds', 'Coloring the water'], correctIndex: 0 },
      { id: 'frsm5-4', prompt: 'What should NEVER be thrown into ordinary wet kitchen garbage?', options: ['Old batteries and e-waste', 'Banana peels', 'Tea leaves', 'Vegetable scraps'], correctIndex: 0 },
      { id: 'frsm5-5', prompt: 'In the 3Rs of sustainability, which action saves the most resources first?', options: ['Reduce unnecessary waste from the start', 'Burn plastic', 'Buy double packaging', 'Dump waste in rivers'], correctIndex: 0 },
    ],
  },

  // ======================== INTERMEDIATE CORE (4) ========================
  {
    id: 'starter-intermediate-core',
    courseId: 'intermediate-backup',
    order: 1,
    levelLabel: 'Intermediate',
    isBackupScience: false,
    subjectKind: 'maths',
    sceneKey: 'maths_algebra_graph',
    title: 'Intermediate Core: Compound Percentages, Throughput & Sanity Bounds',
    subtitle: 'Successive percentage shifts, rate scaling, median vs mean, and sanity checks',
    topicContext:
      'Animated intermediate quantitative bridge covering successive percentage shifts (+20% then -20% = -4%), throughput scaling (250 records/5s = 3,000/min), median vs outliers, and sanity checks.',
    keyTopics: [
      'Calculating compound percentage increases and discounts accurately',
      'Rate & throughput scaling across seconds, minutes, and hours',
      'Mean vs Median when datasets have extreme outliers',
      'Estimating sanity bounds quickly to catch calculation mistakes',
    ],
    realWorldHook:
      'Why does +20% followed by -20% NOT return to the original price? And how fast can your script process 10,000 rows? Let us visualize both!',
    formulasAndRules: [
      'Successive Percent Rule: Net change = a + b + (a × b)/100. For +20% and -20%: 20 - 20 - 400/100 = -4%!',
      'Unit Rate Rule: Convert per-N-seconds into per-1-second first, then multiply by 60 for per-minute.',
      'Median Shield: One billionaire in a room of 9 students explodes the Mean, while Median stays honest!',
      'Sanity Check: Always ask "Should the answer be bigger or smaller than my starting value?" before submitting.',
    ],
    workedExamples: [
      {
        title: 'Example 1: ₹1,000 Increased by 20% Then Cut by 20%',
        steps: [
          'Step 1 (+20%): ₹1,000 × 1.20 = ₹1,200.',
          'Step 2 (-20% of ₹1,200): 20% of 1,200 = ₹240 -> ₹1,200 - ₹240 = ₹960!',
        ],
        answer: '₹960 (a net 4% drop, not ₹1,000)',
      },
      {
        title: 'Example 2: Throughput Scaling (250 records in 5 seconds)',
        steps: [
          'Per second rate = 250 ÷ 5 = 50 records/sec.',
          'Per minute (60s) = 50 × 60 = 3,000 records/min.',
        ],
        answer: '3,000 records per minute',
      },
    ],
    commonMistakes: [
      'Assuming +20% and -20% cancel out to zero change.',
      'Multiplying 250 records/5s directly by 60 without dividing by 5 first.',
      'Using Mean instead of Median on skewed salary or latency datasets.',
    ],
    quickQuiz: [
      {
        id: 'in1-qq1',
        prompt: 'A ₹1,000 course goes up 20% and then down 20%. What is its final price?',
        options: ['₹1,000', '₹960', '₹980', '₹1,040'],
        correctIndex: 1,
        explanation: '₹1,000 -> ₹1,200; then 20% off ₹1,200 subtracts ₹240, leaving ₹960!',
      },
      {
        id: 'in1-qq2',
        prompt: 'If a pipeline handles 250 items in 5 seconds, how many items does it handle in 1 minute?',
        options: ['1,500', '2,500', '3,000', '5,000'],
        correctIndex: 2,
        explanation: '250 ÷ 5 = 50/sec. Multiply by 60 seconds = 3,000 items/min!',
      },
      {
        id: 'in1-qq3',
        prompt: 'Which average is LEAST distorted by one extreme outlier?',
        options: ['Mean', 'Median', 'Range', 'Total Sum'],
        correctIndex: 1,
        explanation: 'Median sits right in the middle after sorting, so one huge outlier barely moves it!',
      },
    ],
    moduleTest: [
      { id: 'intm1-1', prompt: 'A course fee of ₹1,000 is increased by 20% and then discounted by 20%. What is the final price?', options: ['₹1,000', '₹960', '₹980', '₹1,040'], correctIndex: 1 },
      { id: 'intm1-2', prompt: 'If a script processes 250 records in 5 seconds, how many records can it process in 1 minute at the same rate?', options: ['1,500', '2,500', '3,000', '5,000'], correctIndex: 2 },
      { id: 'intm1-3', prompt: 'Two numbers are in the ratio 3 : 5 and their sum is 64. What is the larger number?', options: ['24', '32', '40', '48'], correctIndex: 2 },
      { id: 'intm1-4', prompt: 'If average score across 4 tests is 85%, what is the sum of the 4 percentage scores?', options: ['320', '340', '350', '360'], correctIndex: 1 },
      { id: 'intm1-5', prompt: 'Why are sanity bounds helpful after solving a quantitative problem?', options: ['They catch decimal or order-of-magnitude errors early', 'They eliminate the need to read units', 'They make answers negative', 'They disable rounding'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-int-core-2',
    courseId: 'intermediate-backup',
    order: 2,
    levelLabel: 'Intermediate',
    isBackupScience: false,
    subjectKind: 'cs',
    sceneKey: 'cs_coding_robot',
    title: 'Structured Debugging: Isolating Bugs & Reading Stack Traces',
    subtitle: 'Reproduce -> Binary Search -> Root Cause -> Regression Test',
    topicContext:
      'Fun animated debugging detective workflow showing how to reproduce failures cleanly, read stack traces top-to-bottom, bisect suspects in half, and prevent repeat bugs.',
    keyTopics: [
      'Reproducing a bug with minimal reliable test input',
      'Reading stack traces to locate exact file, line & function',
      'Binary search isolation (cutting the search space in half)',
      'Fixing root causes instead of hiding symptoms',
    ],
    realWorldHook:
      'Great engineers do not guess randomly—they act like science detectives who shrink a 1,000-line mystery down to 1 exact line in 3 checks!',
    formulasAndRules: [
      'Repro First: Never change random code before you can reliably trigger the error on command.',
      'Binary Isolation: Put a checkpoint halfway through the flow to eliminate 50% of possibilities each step.',
      'Stack Trace Rule: Read the error message AND the first line inside YOUR source code (above library internals).',
      'Edge Case Rule: Check empty strings, 0, null/undefined, and off-by-one (< vs <=) boundaries first.',
    ],
    workedExamples: [
      {
        title: 'Detective Case 1: Form Fails Only When User Leaves Discount Empty',
        steps: [
          'Notice discount "" parses as NaN in Number(""), making total NaN.',
          'Sanitize empty input to 0 before multiplying and add a regression unit test!',
        ],
        answer: 'Fix root NaN coercion rather than hiding the total badge',
      },
      {
        title: 'Detective Case 2: Binary Search Across 16 Commits',
        steps: [
          'Test commit #8 -> works! Bug is in #9..#16.',
          'Test #12 -> fails! In just 4 checks (log₂ 16 = 4), the exact culprit commit is caught.',
        ],
        answer: '4 checks locate 1 bug out of 16 changes',
      },
    ],
    commonMistakes: [
      'Editing 5 files at once without verifying which change fixed or broke things.',
      'Wrapping failing logic in an empty try/catch block that hides the error silently.',
      'Assuming a bug is in the compiler/browser before checking your own data shape.',
    ],
    quickQuiz: [
      {
        id: 'in2-qq1',
        prompt: 'What is the smartest FIRST step when debugging a failing feature?',
        options: [
          'Rewrite the whole app from scratch',
          'Reproduce the issue with a minimal test input and inspect the error',
          'Delete all logs',
          'Change unrelated CSS colors',
        ],
        correctIndex: 1,
        explanation: 'A minimal reproducible case lets you see the exact breaking data and confirm your fix cleanly!',
      },
      {
        id: 'in2-qq2',
        prompt: 'Why is binary search debugging (checking the midpoint) so fast?',
        options: [
          'It cuts the remaining suspect area in HALF with every check',
          'It skips reading code',
          'It runs twice as many loops',
          'It ignores inputs',
        ],
        correctIndex: 0,
        explanation: 'Cutting 1,000 suspects in half takes only 10 checks (2¹⁰ = 1,024) to pinpoint 1 culprit!',
      },
      {
        id: 'in2-qq3',
        prompt: 'Why is swallowing an error inside an empty catch {} block dangerous?',
        options: [
          'It hides the real bug while leaving corrupted or broken state behind',
          'It speeds up CPUs too much',
          'It forces HTTPS upgrades',
          'It writes extra unit tests automatically',
        ],
        correctIndex: 0,
        explanation: 'Silent failures make root causes invisible and cause confusing bugs much later!',
      },
    ],
    moduleTest: [
      { id: 'intm2-1', prompt: 'When debugging a failing module, what is the best first step?', options: ['Rewrite the entire application', 'Reproduce the issue with a minimal test input and isolate the failing step', 'Ignore the error message', 'Delete all logs'], correctIndex: 1 },
      { id: 'intm2-2', prompt: 'In a stack trace, which line tells you where your own code triggered the error?', options: ['The top-most frame referencing your project file & line number', 'The copyright year', 'The CSS filename', 'Always line 1 of node_modules'], correctIndex: 0 },
      { id: 'intm2-3', prompt: 'What is an "off-by-one" bug?', options: ['Confusing 0-based indices or < vs <= boundary conditions', 'Running on 1 CPU core', 'Having 1 user logged in', 'Using 1 color theme'], correctIndex: 0 },
      { id: 'intm2-4', prompt: 'How many binary checks are needed at most to pinpoint 1 broken step out of 16 sequential steps?', options: ['4 checks', '16 checks', '32 checks', '1 check'], correctIndex: 0 },
      { id: 'intm2-5', prompt: 'Why should you add a quick automated test after fixing a bug?', options: ['To ensure the same bug never sneaks back in future edits', 'To slow down builds forever', 'To erase git history', 'To bypass input validation'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-int-core-3',
    courseId: 'intermediate-backup',
    order: 3,
    levelLabel: 'Intermediate',
    isBackupScience: false,
    subjectKind: 'cs',
    sceneKey: 'cs_coding_robot',
    title: 'Data Structures Visualized: Stacks, Queues & Hash Maps',
    subtitle: 'LIFO plates, FIFO ticket lines, and O(1) instant dictionary lookups',
    topicContext:
      'Fun cartoon visualization of Stacks (LIFO), Queues (FIFO), Arrays, and Hash Maps so choosing the right structure makes code 100x faster.',
    keyTopics: [
      'Stack (LIFO): Browser Back button & Undo stack',
      'Queue (FIFO): Ticket counter, print jobs & message queues',
      'Hash Map / Dictionary: Instant O(1) key -> value lookup',
      'Why scanning a giant list repeatedly slows apps down (O(n) vs O(1))',
    ],
    realWorldHook:
      'Your browser Back button is a Stack, a coffee shop line is a Queue, and your phone contacts lookup is a Hash Map!',
    formulasAndRules: [
      'Stack = LIFO (Last-In, First-Out): Push onto top, Pop from top (like a stack of plates).',
      'Queue = FIFO (First-In, First-Out): Enqueue at back, Dequeue from front (fair line).',
      'Hash Map = O(1) average lookup: Jump straight to key without scanning every item.',
      'Set = Unique collection: Check membership ("already seen?") in O(1) instead of O(n).',
    ],
    workedExamples: [
      {
        title: 'Example 1: Checking Balanced Brackets "({[]})"',
        steps: [
          'Push opening brackets "(", "{", "[" onto a Stack.',
          'Whenever a closing bracket arrives, Pop the top and verify it matches!',
        ],
        answer: 'LIFO Stack validates nested brackets in one clean pass',
      },
      {
        title: 'Example 2: Finding Duplicate Usernames Among 100,000 Users',
        steps: [
          'Slow way: Compare every user against every other -> 10 billion checks!',
          'Fast way: Drop usernames into a Hash Set and check has(name) in O(1) -> ~100,000 checks total.',
        ],
        answer: 'Hash Set cuts runtime from minutes to milliseconds',
      },
    ],
    commonMistakes: [
      'Using Queue (FIFO) when Undo/Redo needs Stack (LIFO) or vice versa.',
      'Running array.includes() inside a large loop (O(n²)) instead of building a Set/Map once.',
      'Expecting a plain Set to preserve key-value pairs instead of just unique keys.',
    ],
    quickQuiz: [
      {
        id: 'in3-qq1',
        prompt: 'Which data structure processes tasks in strict First-In, First-Out (FIFO) order?',
        options: ['Stack', 'Queue', 'Binary Heap', 'Graph'],
        correctIndex: 1,
        explanation: 'A Queue works just like a fair ticket line—whoever arrives first gets served first!',
      },
      {
        id: 'in3-qq2',
        prompt: 'Which structure powers "Undo (Ctrl+Z)" in editors using Last-In, First-Out (LIFO)?',
        options: ['Queue', 'Stack', 'Hash Set', 'SQL Table'],
        correctIndex: 1,
        explanation: 'Your most recent edit sits on top of the Undo Stack, so Ctrl+Z pops and reverses it first!',
      },
      {
        id: 'in3-qq3',
        prompt: 'Why is a Hash Map or Set ideal for checking if a student ID already exists among 50,000 IDs?',
        options: [
          'Instant O(1) average lookup without scanning every item',
          'It sorts photos alphabetically',
          'It deletes duplicates from disk',
          'It draws SVG borders',
        ],
        correctIndex: 0,
        explanation: 'Hash tables compute a direct bucket slot, making lookups almost instantaneous!',
      },
    ],
    moduleTest: [
      { id: 'intm3-1', prompt: 'Which data structure processes items strictly in First-In, First-Out (FIFO) order?', options: ['Stack', 'Queue', 'Hash Map', 'Tree'], correctIndex: 1 },
      { id: 'intm3-2', prompt: 'Which principle does a Stack follow?', options: ['Last-In, First-Out (LIFO)', 'First-In, First-Out (FIFO)', 'Random-In, Random-Out', 'Sorted-Only'], correctIndex: 0 },
      { id: 'intm3-3', prompt: 'What is the average lookup time complexity of a Hash Map by key?', options: ['O(1)', 'O(n²)', 'O(2ⁿ)', 'O(n log n)'], correctIndex: 0 },
      { id: 'intm3-4', prompt: 'Which structure naturally guarantees no duplicate elements?', options: ['Set', 'Stack', 'Queue', 'Linked List'], correctIndex: 0 },
      { id: 'intm3-5', prompt: 'Which everyday app feature is best modeled with a Stack?', options: ['Browser Back navigation & Undo history', 'Print spooler waiting queue', 'Alphabetical phonebook', 'Calendar grid'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-int-core-4',
    courseId: 'intermediate-backup',
    order: 4,
    levelLabel: 'Intermediate',
    isBackupScience: false,
    subjectKind: 'cs',
    sceneKey: 'systems_cloud',
    title: 'REST APIs, Status Codes, Auth & Clean JSON Design',
    subtitle: 'GET/POST/PATCH/DELETE verbs, 200/401/403/404 codes & bearer tokens',
    topicContext:
      'Animated API walkthrough showing how web and mobile clients talk to servers over HTTPS using REST verbs, clean JSON payloads, status codes, and safe auth headers.',
    keyTopics: [
      'HTTP Verbs: GET (read), POST (create), PATCH/PUT (update), DELETE (remove)',
      'Status Codes: 2xx Success, 400 Bad Input, 401 Unauthenticated, 403 Forbidden, 404 Not Found, 5xx Server Error',
      'Bearer Tokens in Authorization headers vs URLs',
      'Validating request payloads on the server before saving',
    ],
    realWorldHook:
      'Every time you tap "Submit Quiz" or load a course card, a tiny JSON envelope with a status code flies over HTTPS between browser and server!',
    formulasAndRules: [
      '401 vs 403 Rule: 401 = "Who are you? Log in first!" | 403 = "I know who you are, and you do NOT have permission!"',
      'GET Safety Rule: GET requests only read data and must NEVER mutate or delete database records.',
      'Validation Rule: Never trust client-only form checks—always validate types and ranges on the backend.',
      'Token Hygiene: Pass auth tokens in Authorization: Bearer <token> headers, never inside query URLs.',
    ],
    workedExamples: [
      {
        title: 'API Story 1: Student Tries to Open Teacher Grading Route',
        steps: [
          'Student has a valid login token (not 401), so server knows their identity.',
          'Role check sees role === "student" != "teacher" -> server rejects with HTTP 403 Forbidden!',
        ],
        answer: 'HTTP 403 Forbidden protects teacher-only actions',
      },
      {
        title: 'API Story 2: Picking the Right Code on Missing Input',
        steps: [
          'User submits empty title or negative price -50 to POST /api/courses.',
          'Server returns HTTP 400 Bad Request with a clear validation message.',
        ],
        answer: 'HTTP 400 catches bad client payloads cleanly',
      },
    ],
    commonMistakes: [
      'Using GET requests to delete or update items (browsers/crawlers may prefetch GET URLs!).',
      'Returning 200 OK with `{ error: "Failed" }` instead of real HTTP 4xx/5xx codes.',
      'Putting private API secrets or user tokens inside query parameters that appear in browser history.',
    ],
    quickQuiz: [
      {
        id: 'in4-qq1',
        prompt: 'What does HTTP status code 401 indicate?',
        options: [
          'Success',
          'Unauthorized — valid login/authentication is required',
          'Page moved permanently',
          'JSON syntax error in CSS',
        ],
        correctIndex: 1,
        explanation: '401 means the request lacks valid authentication credentials!',
      },
      {
        id: 'in4-qq2',
        prompt: 'Which HTTP verb should ONLY read data without changing server state?',
        options: ['POST', 'DELETE', 'GET', 'PATCH'],
        correctIndex: 2,
        explanation: 'GET is strictly for safe, read-only retrieval!',
      },
      {
        id: 'in4-qq3',
        prompt: 'A signed-in student tries to access a teacher-only endpoint. Which code should the server return?',
        options: ['200 OK', '403 Forbidden', '404 Redirect', '100 Continue'],
        correctIndex: 1,
        explanation: 'The user IS logged in, so 403 Forbidden clearly states they lack role permission.',
      },
    ],
    moduleTest: [
      { id: 'intm4-1', prompt: 'What does an API status code 401 indicate?', options: ['Success', 'Unauthorized / authentication required', 'Resource created', 'Internal server crash'], correctIndex: 1 },
      { id: 'intm4-2', prompt: 'Which HTTP status code means the user IS authenticated but lacks permission for the resource?', options: ['200', '403 Forbidden', '301', '502'], correctIndex: 1 },
      { id: 'intm4-3', prompt: 'Which HTTP method is designed strictly for reading data without mutating server state?', options: ['GET', 'POST', 'PUT', 'DELETE'], correctIndex: 0 },
      { id: 'intm4-4', prompt: 'Where should a bearer auth token be sent in API requests?', options: ['In the Authorization HTTP header', 'Hardcoded in public HTML', 'Inside the page title', 'In a visible URL query param'], correctIndex: 0 },
      { id: 'intm4-5', prompt: 'Why must backend APIs still validate inputs even when the frontend form has validation?', options: ['Anyone can send crafted requests directly to the API bypassing the UI', 'Browsers do not support JavaScript', 'Frontend inputs are always encrypted', 'Validation speeds up DNS'], correctIndex: 0 },
    ],
  },

  // ======================== INTERMEDIATE BACKUP SCIENCE (5) ========================
  {
    id: 'bk-int-sci-1',
    courseId: 'intermediate-science',
    order: 1,
    levelLabel: 'Intermediate',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'science_chemistry',
    title: 'Acids, Bases, pH Scale & Soap Grease Magic',
    subtitle: 'How pH 0–14 works, stomach antacids, and why soap micelles wash away oil',
    topicContext:
      'Fun animated chemistry for Intermediate Backup Science showing acids vs bases on the 0–14 pH scale, everyday neutralization, and how soap tails grab oil while heads love water.',
    keyTopics: [
      'pH Scale 0–14: Acid (<7), Neutral Water (7), Base (>7)',
      'Neutralization: Acid + Base -> Salt + Water (antacids calming heartburn)',
      'How soap molecules (oil-loving tail + water-loving head) lift grease',
      'Baking soda vs vinegar fizzing CO₂ chemistry in the kitchen',
    ],
    realWorldHook:
      'Water alone slides right off oily plates—watch how tiny soap "bouncers" surround each drop of oil and escort it down the drain!',
    formulasAndRules: [
      'pH Scale Rule: Pure water is neutral pH 7; lemon juice (~2) is acidic; baking soda (~9) and soap (~10) are basic.',
      'Neutralization Rule: Mild base (antacid) neutralizes excess stomach acid safely into salt + water.',
      'Soap Micelle Rule: Hydrophobic tail dives into grease; hydrophilic head grabs rinse water!',
      'Vinegar + Baking Soda: Acid + bicarbonate creates rapid CO₂ gas bubbles.',
    ],
    workedExamples: [
      {
        title: 'Everyday Lab 1: Why Soap Cuts Oily Kadhai Grease',
        steps: [
          'Soap tails stick into oil drops while water-loving heads point outward toward rinse water.',
          'Tiny spheres called micelles float oil cleanly away with water!',
        ],
        answer: 'Soap bridges oil and water through micelle spheres',
      },
      {
        title: 'Everyday Lab 2: Soothing an Ant Sting or Heartburn',
        steps: [
          'Ant stings inject mild formic acid; stomach burn comes from extra HCl acid.',
          'Applying mild baking soda or sipping a mild antacid base neutralizes excess acid toward pH 7.',
        ],
        answer: 'Mild base neutralizes excess acid cleanly',
      },
    ],
    commonMistakes: [
      'Thinking higher pH means stronger acid—actually LOWER pH (<7) is stronger acid!',
      'Mixing strong household bleach with acid cleaners (releases toxic chlorine gas!).',
      'Assuming water alone dissolves cooking oil without soap.',
    ],
    quickQuiz: [
      {
        id: 'ins1-qq1',
        prompt: 'What is the pH value of pure neutral water at 25°C?',
        options: ['0', '5', '7', '14'],
        correctIndex: 2,
        explanation: '7 sits right in the middle of the 0–14 scale—neither acidic nor basic!',
      },
      {
        id: 'ins1-qq2',
        prompt: 'How does soap remove oily grease that plain water cannot wash away?',
        options: [
          'Soap molecules trap oil droplets inside water-loving micelle spheres',
          'Soap freezes oil into ice',
          'Soap turns oil into metal',
          'Soap evaporates the plate',
        ],
        correctIndex: 0,
        explanation: 'Each soap molecule has an oil-loving tail and a water-loving head—lifting oil straight into rinse water!',
      },
      {
        id: 'ins1-qq3',
        prompt: 'When an antacid (mild base) relieves excess stomach acid, what reaction happens?',
        options: ['Combustion', 'Neutralization', 'Electrolysis', 'Photosynthesis'],
        correctIndex: 1,
        explanation: 'A base neutralizes excess acid into harmless salt and water!',
      },
    ],
    moduleTest: [
      { id: 'intsm1-1', prompt: 'On the 0–14 pH scale, acids have pH values:', options: ['Less than 7', 'Equal to 14 only', 'Always exactly 7', 'Above 20'], correctIndex: 0 },
      { id: 'intsm1-2', prompt: 'Why can soap wash oil off hands when plain water cannot?', options: ['Soap forms micelles with oil-loving tails and water-loving heads', 'Soap melts skin', 'Soap removes hydrogen from water', 'Oil turns into sugar'], correctIndex: 0 },
      { id: 'intsm1-3', prompt: 'What happens chemically when baking soda (base) meets vinegar (acid)?', options: ['Neutralization releases fizzing CO₂ gas', 'Water freezes solid', 'Metal rusts instantly', 'Light bends backward'], correctIndex: 0 },
      { id: 'intsm1-4', prompt: 'Which household liquid typically has a pH around 2–3?', options: ['Lemon juice', 'Pure water', 'Baking soda solution', 'Liquid soap'], correctIndex: 0 },
      { id: 'intsm1-5', prompt: 'Why should household bleach NEVER be mixed with acidic toilet cleaners?', options: ['It can release dangerous toxic chlorine gas', 'It turns water pink', 'It stops drains from flowing', 'It wastes salt'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-int-sci-2',
    courseId: 'intermediate-science',
    order: 2,
    levelLabel: 'Intermediate',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'science_light_sound',
    title: 'Light, Mirrors, Camera Lenses & Optical Fibers',
    subtitle: 'Reflection, refraction bending, eyeglasses & bouncing internet light',
    topicContext:
      'Fun visual optics explaining plane and curved mirrors, why straws look bent in water, how eye glasses fix blurry vision, and how total internal reflection carries internet inside glass fibers.',
    keyTopics: [
      'Reflection laws & why ambulances write text mirrored',
      'Refraction: Why light bends between air, water, and glass lenses',
      'Convex (converging) vs Concave (diverging) eyeglasses & cameras',
      'Total Internal Reflection inside hair-thin fiber optic cables',
    ],
    realWorldHook:
      'Every smartphone selfie, pair of spectacles, and high-speed fiber internet cable relies on steering light rays with mirrors and glass!',
    formulasAndRules: [
      'Reflection Law: Angle of Incidence = Angle of Reflection (bouncing off mirrors symmetrically).',
      'Refraction Rule: Light slows down in glass/water and bends—making pools look shallower than they really are!',
      'Lens Rule: Convex lenses focus rays inward (far-sighted/magnifying); Concave lenses spread rays (near-sighted).',
      'Fiber Optic Rule: Light hitting glass walls at a shallow angle bounces 100% inside (Total Internal Reflection).',
    ],
    workedExamples: [
      {
        title: 'Optics Demo 1: Why Does a Pencil Look Bent in a Glass of Water?',
        steps: [
          'Light rays from the submerged tip speed up when jumping from water into air.',
          'Our brain traces straight lines back, seeing the underwater pencil shifted higher and bent!',
        ],
        answer: 'Refraction bends light across the water-air boundary',
      },
      {
        title: 'Optics Demo 2: Why Car Side Mirrors Say "Objects Are Closer Than They Appear"',
        steps: [
          'Side mirrors are gently curved outward (convex) to give a wider road view.',
          'Wide-view convex mirrors shrink objects slightly, making them look farther away.',
        ],
        answer: 'Convex mirrors widen field of view at the cost of smaller image size',
      },
    ],
    commonMistakes: [
      'Confusing Reflection (light bouncing off a surface) with Refraction (light bending while passing through).',
      'Assuming pools are actually as shallow as they look from above water.',
      'Forgetting that light travels fastest in vacuum (~300,000 km/s) and slightly slower in glass/water.',
    ],
    quickQuiz: [
      {
        id: 'ins2-qq1',
        prompt: 'Why does a spoon standing in a glass of water look bent at the water surface?',
        options: [
          'Refraction bends light rays as they move from water into air',
          'Water softens metal spoons',
          'Gravity bends the spoon',
          'Mirrors inside the glass',
        ],
        correctIndex: 0,
        explanation: 'Light changes speed crossing between water and air, bending its path (Refraction)!',
      },
      {
        id: 'ins2-qq2',
        prompt: 'Which phenomenon traps laser light pulses inside glass fiber-optic internet cables?',
        options: [
          'Total Internal Reflection',
          'Evaporation',
          'Magnetism',
          'Combustion',
        ],
        correctIndex: 0,
        explanation: 'Light bounces cleanly down miles of glass fiber via Total Internal Reflection at high speed!',
      },
      {
        id: 'ins2-qq3',
        prompt: 'Why are convex (outward-curved) mirrors used as car rear-view wing mirrors?',
        options: [
          'They give a much wider field of view of traffic behind',
          'They turn night into day',
          'They make cars invisible',
          'They never reflect headlights',
        ],
        correctIndex: 0,
        explanation: 'Outward-curved convex mirrors capture wide lanes safely in one compact glass!',
      },
    ],
    moduleTest: [
      { id: 'intsm2-1', prompt: 'What causes a swimming pool to look shallower than its real depth?', options: ['Refraction of light moving from water to air', 'Pool tiles shrinking', 'Sound waves', 'Evaporation'], correctIndex: 0 },
      { id: 'intsm2-2', prompt: 'In reflection from a flat mirror, the angle of reflection equals:', options: ['The angle of incidence', 'Double the angle of incidence', 'Zero always', '90 degrees always'], correctIndex: 0 },
      { id: 'intsm2-3', prompt: 'How do optical fibers transmit internet signals across oceans?', options: ['Light pulses bouncing inside glass via Total Internal Reflection', 'Sound waves shouting through tubes', 'Water pressure', 'Static friction'], correctIndex: 0 },
      { id: 'intsm2-4', prompt: 'Which lens curves outward in the center to focus parallel light rays to a point?', options: ['Convex lens', 'Concave lens', 'Flat glass pane', 'Opaque wood'], correctIndex: 0 },
      { id: 'intsm2-5', prompt: 'Why are rainbows visible after rain when the sun shines?', options: ['Raindrops refract and disperse white sunlight into 7 colors', 'Clouds paint colors', 'Moonlight freezes', 'Dust catches fire'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-int-sci-3',
    courseId: 'intermediate-science',
    order: 3,
    levelLabel: 'Intermediate',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'science_light_sound',
    title: 'Sound Waves, Microphones & Noise Cancellation',
    subtitle: 'Vibrations, pitch (Hz), volume (dB), and how headphones erase engine hum',
    topicContext:
      'Fun acoustic physics explaining how air vibrations carry voice, why pitch differs from loudness, why space is silent, and how Active Noise Cancellation uses opposite waves.',
    keyTopics: [
      'Sound needs a medium (air, water, solid)—why outer space is completely silent',
      'Frequency (Hz = Pitch high/low) vs Amplitude (Decibels = Loud/soft)',
      'Microphones & Speakers: Vibrations <-> Electric signals',
      'Active Noise Cancellation (ANC): Wave + Anti-Wave = Silence!',
    ],
    realWorldHook:
      'Put on noise-cancelling headphones on a noisy bus and engine roar vanishes—because tiny mics play an exact upside-down wave!',
    formulasAndRules: [
      'Vibration Rule: Every sound begins with a vibrating object pushing air pressure ripples.',
      'Medium Rule: No air or matter in outer space -> sound waves cannot travel in vacuum.',
      'Frequency vs Amplitude: High frequency (Hz) = high shrill pitch; tall amplitude (dB) = loud volume.',
      'Anti-Noise Rule: A peak (+1) meeting an equal trough (-1) cancels out to flat silence (0)!',
    ],
    workedExamples: [
      {
        title: 'Sound Demo 1: Why You See Lightning Before Hearing Thunder',
        steps: [
          'Light races at ~300,000 km/s (arrives instantaneously).',
          'Sound crawls through air at ~343 m/s (about 3 seconds per kilometer)!',
        ],
        answer: 'Counting seconds ÷ 3 tells you how many km away the lightning struck',
      },
      {
        title: 'Sound Demo 2: How ANC Headphones Silence Plane Hum',
        steps: [
          'Outer mic hears a steady low +1 / -1 hum wave.',
          'Chip generates an inverted -1 / +1 anti-wave in microseconds -> waves cancel!',
        ],
        answer: 'Destructive wave interference creates quiet',
      },
    ],
    commonMistakes: [
      'Thinking astronauts can hear explosions in deep space without radio waves.',
      'Mixing up Frequency (pitch high/low) with Amplitude (volume loud/quiet).',
      'Ignoring ear safety: prolonged 90+ dB volume damages delicate inner ear hair cells.',
    ],
    quickQuiz: [
      {
        id: 'ins3-qq1',
        prompt: 'Why do we see a lightning flash BEFORE we hear the thunder clap?',
        options: [
          'Light travels nearly a million times faster than sound in air',
          'Thunder happens 5 seconds after lightning',
          'Clouds block light',
          'Ears work slower than eyes',
        ],
        correctIndex: 0,
        explanation: 'Light reaches you almost instantly (~300,000 km/s), while sound travels ~343 m/s!',
      },
      {
        id: 'ins3-qq2',
        prompt: 'How do Active Noise Cancellation (ANC) headphones reduce steady hum?',
        options: [
          'They play an equal and opposite sound wave to cancel the noise',
          'They freeze the air around your ears',
          'They disable Bluetooth',
          'They amplify the hum 10x',
        ],
        correctIndex: 0,
        explanation: 'A crest (+1) plus an equal trough (-1) adds up to zero—destructive wave interference!',
      },
      {
        id: 'ins3-qq3',
        prompt: 'Can sound travel across an empty vacuum like outer space?',
        options: [
          'No, sound needs air, water, or solid particles to vibrate',
          'Yes, faster than light',
          'Only on Tuesdays',
          'Only if you shout loudly',
        ],
        correctIndex: 0,
        explanation: 'Sound is a mechanical vibration of particles—no particles means complete silence!',
      },
    ],
    moduleTest: [
      { id: 'intsm3-1', prompt: 'Why can astronauts NOT hear sound directly through outer space vacuum?', options: ['Sound requires a material medium (air, liquid, or solid) to travel', 'Space is too dark', 'Space helmets block light', 'Gravity turns off sound'], correctIndex: 0 },
      { id: 'intsm3-2', prompt: 'Which property of a sound wave determines its musical pitch (high vs low)?', options: ['Frequency (Hz)', 'Color', 'Temperature', 'Mass'], correctIndex: 0 },
      { id: 'intsm3-3', prompt: 'Approximately how fast does sound travel through room-temperature air?', options: ['~343 meters/second', '~300,000 km/second', '1 meter/hour', '0 m/s'], correctIndex: 0 },
      { id: 'intsm3-4', prompt: 'What principle enables Active Noise Cancelling headphones to quiet engine hum?', options: ['Destructive wave interference (anti-noise phase inversion)', 'Chemical burning', 'Refraction in water', 'Static electricity'], correctIndex: 0 },
      { id: 'intsm3-5', prompt: 'Which device converts sound vibrations into an electrical audio signal?', options: ['Microphone', 'Solar heater', 'Convex mirror', 'MCB fuse'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-int-sci-4',
    courseId: 'intermediate-science',
    order: 4,
    levelLabel: 'Intermediate',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'battery_ions',
    title: 'Lithium-Ion Batteries, Motors & Electromagnets',
    subtitle: 'Ion shuttles inside phone batteries, spinning electric motors & induction power',
    topicContext:
      'Fun animated electrochemistry & electromagnetism showing how Li+ ions shuttle in phone/EV batteries, how electric motors spin fans, and how generators make electricity.',
    keyTopics: [
      'Inside a Lithium-Ion battery: Anode, Cathode, Separator & Li+ shuttles',
      'Why fast charging slows down safely near 80%–100%',
      'Electromagnets: Current in a coil creates a controllable magnet',
      'Electric Motors (Electricity -> Motion) vs Generators (Motion -> Electricity)',
    ],
    realWorldHook:
      'The exact same copper-and-magnet physics that spins your ceiling fan also generates electricity at giant dams and runs electric scooters!',
    formulasAndRules: [
      'Battery Rule: During discharge, Li+ ions cross the separator inside while electrons power your phone screen outside!',
      'Motor vs Generator: Motor turns electricity into spin; Generator turns spin into electricity.',
      'Electromagnet Rule: Wrapping current-carrying wire in coils multiplies magnetic strength cleanly.',
      '80% Fast-Charge Rule: BMS lowers charging current above 80% to prevent heat and extend battery lifespan.',
    ],
    workedExamples: [
      {
        title: 'Energy Story 1: Why Regenerative Braking Works on EVs',
        steps: [
          'Pressing brake flips the EV wheel motor into Generator mode!',
          'Wheel spin creates electricity that recharges the Li-ion battery instead of wasting heat on brake pads.',
        ],
        answer: 'One reversible machine drives the car AND recovers braking energy',
      },
      {
        title: 'Energy Story 2: Why You Never Puncture a Swollen Battery',
        steps: [
          'An ultra-thin polymer separator keeps anode and cathode from touching.',
          'Puncturing it causes an instant internal short circuit and intense heat!',
        ],
        answer: 'Always recycle swollen cells safely at e-waste centers',
      },
    ],
    commonMistakes: [
      'Assuming electrons swim through battery liquid—electrons travel OUTSIDE through the wire circuit.',
      'Using cheap uncertified chargers that ignore safe voltage/current limits.',
      'Thinking permanent magnets and electromagnets are unrelated (moving electric charge creates magnetism!).',
    ],
    quickQuiz: [
      {
        id: 'ins4-qq1',
        prompt: 'What happens inside a Lithium-Ion battery while it powers your phone?',
        options: [
          'Li+ ions move inside through the separator while electrons race through your phone circuit',
          'Water boils inside the screen',
          'Copper melts into plastic',
          'Magnets fall out of the battery',
        ],
        correctIndex: 0,
        explanation: 'Ions take the inside electrolyte highway; electrons take the outside wire highway to power your screen!',
      },
      {
        id: 'ins4-qq2',
        prompt: 'What is the difference between an electric motor and an electric generator?',
        options: [
          'Motor: electricity -> motion; Generator: motion -> electricity',
          'Both only make heat',
          'Generators run without magnets',
          'Motors cannot spin',
        ],
        correctIndex: 0,
        explanation: 'They are mirror twins—motors spend electricity to spin, generators harvest spin to make electricity!',
      },
      {
        id: 'ins4-qq3',
        prompt: 'Why does fast charging intentionally slow down between 80% and 100%?',
        options: [
          'To protect battery cells from overheating and wear when nearly full',
          'Because electricity gets heavier',
          'To drain the wall socket',
          'To turn off Wi-Fi',
        ],
        correctIndex: 0,
        explanation: 'The Battery Management System (BMS) tapers current near 100% to keep cells cool and long-lasting!',
      },
    ],
    moduleTest: [
      { id: 'intsm4-1', prompt: 'In a Lithium-Ion battery, which path do electrons take to power a device?', options: ['Through the external wire circuit', 'Directly through the polymer separator liquid', 'Into the surrounding air', 'Only inside the plastic casing'], correctIndex: 0 },
      { id: 'intsm4-2', prompt: 'What does an electric generator convert into electrical energy?', options: ['Mechanical spinning motion', 'Plastic waste', 'Static shadows', 'Pure sound'], correctIndex: 0 },
      { id: 'intsm4-3', prompt: 'Why is a polymer separator essential inside a Li-ion battery?', options: ['It lets Li+ ions pass while blocking direct electron short circuits', 'It freezes the electrolyte', 'It creates Wi-Fi waves', 'It replaces copper'], correctIndex: 0 },
      { id: 'intsm4-4', prompt: 'What happens when electric current flows through a coiled copper wire around iron?', options: ['It forms a controllable electromagnet', 'It turns iron into gold', 'It stops gravity', 'It cools to -50°C'], correctIndex: 0 },
      { id: 'intsm4-5', prompt: 'How does regenerative braking extend electric scooter/car range?', options: ['It runs the wheel motor in reverse as a generator to recharge the battery', 'It burns extra fuel', 'It disconnects the battery', 'It uses parachutes'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-int-sci-5',
    courseId: 'intermediate-science',
    order: 5,
    levelLabel: 'Intermediate',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'systems_cloud',
    title: 'Wi-Fi, Radio Spectrum & GPS Satellite Triangulation',
    subtitle: 'How invisible radio waves carry video & how 4 satellites pinpoint you on Earth',
    topicContext:
      'Fun animated wireless science explaining electromagnetic waves, why 2.4 GHz penetrates walls better than 5 GHz, Bluetooth vs Wi-Fi, and how GPS timing finds your exact street.',
    keyTopics: [
      'Electromagnetic Spectrum: Radio, Wi-Fi, Microwaves & Visible Light',
      '2.4 GHz (longer reach through walls) vs 5 GHz (faster near the router)',
      'Modulation: Encoding binary 0s and 1s onto smooth waves',
      'GPS Trilateration: Timing signals from 4+ satellites in orbit',
    ],
    realWorldHook:
      'Your phone holds no map wires in the sky—yet invisible light-speed radio timestamps from 20,000 km above place your blue dot within 3 meters!',
    formulasAndRules: [
      'Speed Rule: All Wi-Fi, 5G, and radio waves travel at the speed of light (~300,000 km/s).',
      'Wall Penetration Rule: Lower frequency (2.4 GHz) bends around walls better; higher frequency (5 GHz) carries wider data faster up close.',
      'GPS Distance Rule: Distance = Speed of Light × Time Delay (even a 1 microsecond clock error = 300 m off!).',
      '4-Satellite Rule: 3 satellites narrow position in 3D space; a 4th corrects your phone’s clock precision.',
    ],
    workedExamples: [
      {
        title: 'Wireless Puzzle 1: Bedroom Wi-Fi Drops on 5 GHz',
        steps: [
          'Two concrete walls weaken high-frequency 5 GHz waves rapidly.',
          'Switching to 2.4 GHz (or placing router centrally) restores steady bars!',
        ],
        answer: 'Use 5 GHz in the same room for speed; 2.4 GHz across walls for range',
      },
      {
        title: 'Wireless Puzzle 2: How GPS Knows Distance Without Seeing You',
        steps: [
          'Satellite broadcasts "I sent this ping at exact atomic time T₁".',
          'Phone receives it at T₂ and multiplies (T₂ - T₁) × speed of light = exact radius!',
        ],
        answer: 'Intersecting 4 satellite spheres pins your exact location',
      },
    ],
    commonMistakes: [
      'Hiding a Wi-Fi router inside a metal cabinet or behind a fish tank (water and metal block radio waves!).',
      'Confusing Wi-Fi internet speed with GPS location (GPS works offline even in airplane mode!).',
      'Thinking higher GHz always gives better signal across thick walls.',
    ],
    quickQuiz: [
      {
        id: 'ins5-qq1',
        prompt: 'Which Wi-Fi band usually passes through concrete walls BETTER for farther rooms?',
        options: ['2.4 GHz', '5 GHz', 'X-Rays', 'Ultrasound'],
        correctIndex: 0,
        explanation: 'Lower frequency 2.4 GHz waves diffract through walls farther, while 5 GHz shines for speed nearby!',
      },
      {
        id: 'ins5-qq2',
        prompt: 'At what speed do radio, Wi-Fi, and GPS signals travel?',
        options: [
          'Speed of sound (343 m/s)',
          'Speed of light (~300,000 km/s)',
          '100 km/h',
          '10 m/s',
        ],
        correctIndex: 1,
        explanation: 'Radio and Wi-Fi are electromagnetic waves just like light, racing at ~300,000 km/s!',
      },
      {
        id: 'ins5-qq3',
        prompt: 'Why does GPS use at least 4 satellites instead of 1?',
        options: [
          'To intersect 3D distance spheres and synchronize exact atomic clock timing',
          'Because 3 satellites are always asleep',
          'To boost screen brightness',
          'To charge your phone battery',
        ],
        correctIndex: 0,
        explanation: '3 satellites locate 3D space intersections, and the 4th locks out tiny clock-drift errors!',
      },
    ],
    moduleTest: [
      { id: 'intsm5-1', prompt: 'Why does 2.4 GHz Wi-Fi typically reach farther through walls than 5 GHz Wi-Fi?', options: ['Lower-frequency waves attenuate less across obstacles', '2.4 GHz uses copper cables', '5 GHz travels at sound speed', '2.4 GHz turns off encryption'], correctIndex: 0 },
      { id: 'intsm5-2', prompt: 'How does GPS compute your distance from an orbiting satellite?', options: ['Multiplying signal travel time by the speed of light', 'Measuring wind speed', 'Using camera zoom', 'Counting Wi-Fi passwords'], correctIndex: 0 },
      { id: 'intsm5-3', prompt: 'Where should you NEVER place a home Wi-Fi router?', options: ['Inside a closed metal box or right beside water tanks', 'On an open central shelf', 'Away from thick concrete corners', 'With clear line of sight'], correctIndex: 0 },
      { id: 'intsm5-4', prompt: 'Wi-Fi, Bluetooth, and visible light all belong to which wave family?', options: ['Electromagnetic waves', 'Sound compression waves', 'Water ripples', 'Seismic earthquakes'], correctIndex: 0 },
      { id: 'intsm5-5', prompt: 'Does a phone GPS receiver work by receiving broadcasts from satellites or sending heavy video up to space?', options: ['By passively receiving atomic-clock radio signals from satellites', 'By beaming 4K video up to satellites', 'By bouncing sonar off clouds', 'By spinning an internal compass only'], correctIndex: 0 },
    ],
  },

  // ======================== PROFESSIONAL CORE (4) ========================
  {
    id: 'starter-professional-core',
    courseId: 'professional-backup',
    order: 1,
    levelLabel: 'Professional',
    isBackupScience: false,
    subjectKind: 'cs',
    sceneKey: 'systems_cloud',
    title: 'Professional Core: Tail Latency (p95/p99), Idempotency & Jitter',
    subtitle: 'Tail latency SLOs, idempotent payment retries, and exponential backoff + jitter',
    topicContext:
      'Fun animated systems reliability lecture covering why mean latency lies (use p95/p99), idempotent mutation APIs using idempotency keys, explicit timeouts, and backoff with jitter.',
    keyTopics: [
      'Monitoring p95/p99 tail latency instead of relying on mean response times',
      'Designing idempotent mutation endpoints so retries never double-charge',
      'Preventing thundering-herd retries with exponential backoff + jitter',
      'Setting end-to-end request timeouts and circuit breakers',
    ],
    realWorldHook:
      'If your average API latency is 50ms but 1% of requests take 8 seconds, thousands of real checkout users still stare at frozen spinners!',
    formulasAndRules: [
      'p99 Tail Rule: Averages hide slow outliers; p99 guarantees 99 out of 100 requests finish within your SLO budget.',
      'Idempotency Key Rule: Attach a unique client UUID per order so server retries return the stored first result instead of charging twice.',
      'Backoff + Jitter: Wait (base × 2^attempt) + random jitter so recovering servers are not crushed by synchronized storms.',
      'Fail-Fast Timeouts: Every outbound HTTP/DB call MUST have a strict timeout + circuit breaker.',
    ],
    workedExamples: [
      {
        title: 'Prod Scenario 1: Checkout Network Drop After Payment Succeeds',
        steps: [
          'Client never got the 200 ACK because Wi-Fi blinked, so mobile app safely retries with Idempotency-Key: req_94a.',
          'Server sees req_94a already committed -> skips duplicate charge and returns the original receipt!',
        ],
        answer: 'Zero double-charges under unreliable mobile networks',
      },
      {
        title: 'Prod Scenario 2: Stopping a Retry Storm After Brief DB Blip',
        steps: [
          '10,000 clients retry instantly at t = 1.000s -> database crashes again!',
          'Adding Exponential Backoff + Random Jitter spreads traffic smoothly across 1s–16s while DB recovers.',
        ],
        answer: 'Smooth recovery without cascading outages',
      },
    ],
    commonMistakes: [
      'Celebrating a low mean latency while p99 latency spikes past 5 seconds.',
      'Retrying non-idempotent POST /pay calls without an idempotency key.',
      'Using fixed 1s retry intervals across all clients (synchronized thundering herd!).',
    ],
    quickQuiz: [
      {
        id: 'pr1-qq1',
        prompt: 'Why do production teams track p95/p99 latency instead of mean latency alone?',
        options: [
          'Mean hides slow tail requests that frustrate many real users',
          'Means cannot be calculated for milliseconds',
          'p99 is always smaller than median',
          'Averages violate HTTP',
        ],
        correctIndex: 0,
        explanation: 'A few ultra-slow requests ruin UX for thousands of users while barely nudging the average!',
      },
      {
        id: 'pr1-qq2',
        prompt: 'What prevents a retried checkout request from charging a user twice?',
        options: [
          'An Idempotency Key checked atomically on the server',
          'Disabling HTTPS',
          'Increasing font size',
          'Removing database primary keys',
        ],
        correctIndex: 0,
        explanation: 'With an idempotency key, repeating the same request yields the exact same single charge and response!',
      },
      {
        id: 'pr1-qq3',
        prompt: 'Why do we add random "jitter" to exponential retry backoff?',
        options: [
          'To desynchronize thousands of clients so they do not slam a recovering server together',
          'To waste CPU cycles',
          'To bypass authentication',
          'To double payload size',
        ],
        correctIndex: 0,
        explanation: 'Jitter spreads retry bursts evenly over time so recovering services stay healthy!',
      },
    ],
    moduleTest: [
      { id: 'prom1-1', prompt: 'Why do production engineering teams monitor p95 or p99 latency rather than mean latency alone?', options: ['Mean latency hides slow tail requests experienced by many real users', 'Mean latency cannot be calculated for milliseconds', 'p99 is always smaller than the median', 'Monitoring averages violates HTTP specs'], correctIndex: 0 },
      { id: 'prom1-2', prompt: 'What makes a network mutation endpoint idempotent?', options: ['It only accepts GET requests', 'Repeating the same request multiple times produces the same server state as executing it once', 'It disables retries completely', 'It caches responses forever'], correctIndex: 1 },
      { id: 'prom1-3', prompt: 'Which strategy prevents thousands of clients from retrying simultaneously after a brief outage?', options: ['Immediate zero-delay retry loop', 'Exponential backoff with randomized jitter', 'Disabling timeouts', 'Doubling payload size on retry'], correctIndex: 1 },
      { id: 'prom1-4', prompt: 'Why should external network calls always specify explicit request timeouts?', options: ['To prevent stuck connections from exhausting worker threads/memory', 'To force every request to fail', 'To bypass TLS', 'To double bandwidth cost'], correctIndex: 0 },
      { id: 'prom1-5', prompt: 'What does an idempotency key help prevent in payment or checkout APIs?', options: ['Duplicate charges caused by safe client retries', 'HTTPS handshakes', 'Database indexing', 'Password hashing'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-pro-core-2',
    courseId: 'professional-backup',
    order: 2,
    levelLabel: 'Professional',
    isBackupScience: false,
    subjectKind: 'cs',
    sceneKey: 'systems_cloud',
    title: 'Redis Caching, Read Replicas & Database Scaling',
    subtitle: 'Cache-aside TTLs, invalidation pitfalls, indexes & primary-replica splits',
    topicContext:
      'Fun animated architecture guide to scaling read-heavy apps with Redis in-memory caching, B-tree database indexes, read replicas, and avoiding stale-cache nightmares.',
    keyTopics: [
      'Cache-Aside pattern: Check Redis -> Miss -> Query DB -> Populate with TTL',
      'Cache invalidation & preventing thundering cache stampedes',
      'Primary DB (strict writes) + Asynchronous Read Replicas',
      'How B-Tree indexes turn 10M-row table scans into <5ms lookups',
    ],
    realWorldHook:
      'When 100,000 students open the course catalog at 9 AM, Redis serves 95% of reads from RAM in <2ms so your database stays cool and calm!',
    formulasAndRules: [
      'Cache-Aside + TTL: Always attach a sensible Time-To-Live (TTL) so stale entries self-expire safely.',
      'Write-to-Primary Rule: Send mutations to Primary DB; beware tiny replication lag right after a user edits data!',
      'Index Trade-off: Indexes speed up SELECT WHERE queries dramatically while adding tiny overhead to INSERT/UPDATE.',
      'Stampede Shield: Use short lock/coalescing or staggered TTLs when hot keys expire under heavy load.',
    ],
    workedExamples: [
      {
        title: 'Scale Case 1: Fixing a 1,800ms Course Catalog Query',
        steps: [
          'Adding a composite index on (gradeLevel, isPublished) drops DB scan time from 1,800ms to 12ms.',
          'Adding a 60s Redis cache drops repeat response time to <2ms!',
        ],
        answer: 'Indexing fixes cold misses; caching accelerates hot repeats',
      },
      {
        title: 'Scale Case 2: Read-Your-Own-Write Consistency',
        steps: [
          'Student updates profile grade and immediately reloads Profile page.',
          'Route that user’s immediate read to Primary (or invalidate/update cache) so they never see their old grade!',
        ],
        answer: 'Read-your-own-writes avoids confusing stale UI flashes',
      },
    ],
    commonMistakes: [
      'Caching user-private or rapidly changing payment balances with infinite TTL.',
      'Adding 15 unused indexes on write-heavy log tables.',
      'Ignoring replication lag when reading immediately after a user writes.',
    ],
    quickQuiz: [
      {
        id: 'pr2-qq1',
        prompt: 'What is one of the trickiest engineering challenges after adding a cache layer?',
        options: [
          'Cache invalidation and preventing stale reads',
          'SQL syntax stopping completely',
          'TLS expiring immediately',
          'CPU fans spinning backward',
        ],
        correctIndex: 0,
        explanation: 'Keeping cached copies fresh when underlying database rows update is famously one of CS’s hardest problems!',
      },
      {
        id: 'pr2-qq2',
        prompt: 'In a Cache-Aside flow, what happens on a cache MISS?',
        options: [
          'Return 404 forever',
          'Read from the database, store the value in cache with a TTL, and return it',
          'Shut down Redis',
          'Delete the database row',
        ],
        correctIndex: 1,
        explanation: 'Cache-Aside lazily loads missing hot data from DB into RAM with a TTL for subsequent callers!',
      },
      {
        id: 'pr2-qq3',
        prompt: 'What is the trade-off of adding database indexes?',
        options: [
          'Reads get much faster, while writes pay a small index-update cost',
          'Both reads and writes stop',
          'Database storage shrinks to zero',
          'Primary keys stop working',
        ],
        correctIndex: 0,
        explanation: 'Like a book index, indexes make lookups blazingly fast while needing a quick update on new writes.',
      },
    ],
    moduleTest: [
      { id: 'prom2-1', prompt: 'When scaling a read-heavy endpoint, what is a key challenge introduced by adding a cache layer?', options: ['Cache invalidation and stale read consistency', 'SQL syntax becomes invalid', 'TLS certificates stop working', 'CPU clock speed decreases'], correctIndex: 0 },
      { id: 'prom2-2', prompt: 'Why should cached entries almost always include a Time-To-Live (TTL)?', options: ['So stale or unused data expires automatically and bounds memory', 'So keys delete before being read', 'To disable HTTPS', 'To slow down Redis'], correctIndex: 0 },
      { id: 'prom2-3', prompt: 'In a Primary + Read Replica database setup, where do write mutations go?', options: ['Primary database', 'Browser localStorage only', 'Random replica', 'DNS server'], correctIndex: 0 },
      { id: 'prom2-4', prompt: 'How does adding a B-Tree index speed up a SELECT query with a WHERE filter?', options: ['It lets the DB jump straight to matching keys instead of scanning every row', 'It compresses HTML tags', 'It deletes half the table', 'It skips authentication'], correctIndex: 0 },
      { id: 'prom2-5', prompt: 'If a user edits their profile and immediately refreshes, what protects them from seeing old data due to replica lag?', options: ['Read-your-own-writes routing to Primary or refreshing cache on write', 'Waiting 24 hours', 'Turning off indexes', 'Disabling caches globally'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-pro-core-3',
    courseId: 'professional-backup',
    order: 3,
    levelLabel: 'Professional',
    isBackupScience: false,
    subjectKind: 'cs',
    sceneKey: 'cs_coding_robot',
    title: 'Zero-Trust Security, JWT Tokens & Least-Privilege Rules',
    subtitle: 'Server-enforced RBAC, input sanitization, secret hygiene & safe auth',
    topicContext:
      'Fun security engineering walkthrough explaining why UI checks are never security, enforcing least-privilege Firestore/backend rules, parameterizing queries, and keeping secrets out of client bundles.',
    keyTopics: [
      'Server-side / Rules authorization vs bypassable UI hiding',
      'Least-privilege RBAC & field-level write restrictions',
      'Parameterizing queries & escaping untrusted HTML/URLs',
      'Keeping API keys and signing secrets strictly server-side',
    ],
    realWorldHook:
      'Hiding an "Admin" button in CSS takes 1 second for an attacker to bypass with curl—real security lives inside server checks and database rules!',
    formulasAndRules: [
      'Never Trust the Client: Anyone can call your REST/Firestore endpoint directly without your React UI.',
      'Least Privilege: Users read/write ONLY their own UID documents unless explicitly verified as role === "teacher"/"admin".',
      'Zero Secrets in Client: Private keys belong strictly in server env vars, never prefixed with VITE_ or committed to git.',
      'Parameterized Queries: Bind user inputs as data parameters, never concatenated inside raw SQL strings.',
    ],
    workedExamples: [
      {
        title: 'Security Audit 1: Blocking Privilege Escalation on User Profile Update',
        steps: [
          'User sends PATCH /users/me with { displayName: "Ali", role: "teacher" }.',
          'Server/Rules whitelist ONLY editable profile fields and reject client changes to `role`!',
        ],
        answer: 'Field-level rules prevent instant self-promotion attacks',
      },
      {
        title: 'Security Audit 2: Safe Rendering vs Raw HTML Injection',
        steps: [
          'Student pastes `<img src=x onerror=alert(1)>` in notes.',
          'React JSX text binding `{note}` automatically escapes it safely instead of executing scripts!',
        ],
        answer: 'Always use framework data binding; avoid raw innerHTML',
      },
    ],
    commonMistakes: [
      'Hiding an admin panel in React while leaving the backend API route or Firestore rule open.',
      'Allowing users to overwrite `role` or `unlockedCourseIds` on their own profile document.',
      'Putting private third-party API secrets into frontend environment variables.',
    ],
    quickQuiz: [
      {
        id: 'pr3-qq1',
        prompt: 'Why is enforcing access rules on the server or Firestore security rules mandatory even if the UI hides buttons?',
        options: [
          'Client UI checks can be bypassed completely by calling backend APIs directly',
          'Browsers do not support JSON',
          'Server rules make CSS load faster',
          'It removes the need for passwords',
        ],
        correctIndex: 0,
        explanation: 'An attacker does not need your React UI—they can send raw HTTP requests straight to your API!',
      },
      {
        id: 'pr3-qq2',
        prompt: 'What prevents a student from upgrading themselves to "teacher" when editing their profile?',
        options: [
          'Rejecting client writes to the privileged `role` field on the server/rules',
          'Making the profile text bold',
          'Hiding the dropdown in CSS',
          'Using localStorage only',
        ],
        correctIndex: 0,
        explanation: 'Rules and backend validators must explicitly forbid unprivileged users from setting or changing `role`!',
      },
      {
        id: 'pr3-qq3',
        prompt: 'Why should private API keys NEVER live in client-side Vite (`VITE_*`) code?',
        options: [
          'Anything shipped in browser JS can be inspected and stolen by any visitor',
          'Vite deletes all strings',
          'Browsers cannot send headers',
          'It breaks dark mode',
        ],
        correctIndex: 0,
        explanation: 'Browser bundles are public—private keys must stay behind server-side `/api/*` proxy routes!',
      },
    ],
    moduleTest: [
      { id: 'prom3-1', prompt: 'In database access design, why is least-privilege authorization enforced server-side or via security rules?', options: ['Client UI checks can be bypassed by calling the backend API directly', 'Client browsers do not support JSON', 'Server rules make CSS load faster', 'It removes the need for authentication'], correctIndex: 0 },
      { id: 'prom3-2', prompt: 'How do you stop privilege escalation when users update their own profile document?', options: ['Explicitly forbid clients from modifying privileged fields like `role`', 'Hide the role text with CSS display:none', 'Trust req.body.role blindly', 'Disable authentication'], correctIndex: 0 },
      { id: 'prom3-3', prompt: 'Where should sensitive secret keys (like DB passwords or payment secrets) be kept?', options: ['Server-side process.env behind /api/* routes', 'Client-side VITE_ env vars', 'Hardcoded in App.tsx', 'In URL query params'], correctIndex: 0 },
      { id: 'prom3-4', prompt: 'What prevents SQL injection when querying relational databases?', options: ['Parameterized / prepared statements instead of string concatenation', 'Turning off indexes', 'Longer table names', 'Client-side CSS validation'], correctIndex: 0 },
      { id: 'prom3-5', prompt: 'Why is framework text binding safer than raw innerHTML for user-entered notes?', options: ['It escapes HTML tags safely, preventing XSS script execution', 'It compresses images', 'It bypasses CORS', 'It disables fonts'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-pro-core-4',
    courseId: 'professional-backup',
    order: 4,
    levelLabel: 'Professional',
    isBackupScience: false,
    subjectKind: 'cs',
    sceneKey: 'systems_cloud',
    title: 'Observability, SLOs, Alerts & Incident Playbooks',
    subtitle: 'Logs vs Metrics vs Traces, Error Budgets, ADRs & blameless postmortems',
    topicContext:
      'Fun animated production operations lesson on the Three Pillars of Observability, Error Budget alerts, Architecture Decision Records (ADRs), and calm blameless postmortems.',
    keyTopics: [
      'Three Pillars: Metrics (what), Structured Logs (why), Distributed Traces (where)',
      'SLIs, SLOs, and Error Budgets (balancing speed vs reliability)',
      'Architecture Decision Records (ADRs) for team clarity',
      'Blameless postmortems: Fix systems & guardrails, not people',
    ],
    realWorldHook:
      'When an outage hits at 2 AM, good logs, traces, and runbooks turn panic into a 5-minute surgical recovery!',
    formulasAndRules: [
      'Observability Trio: Metrics alert on symptom ("5xx > 1%"); Traces show the slow hop; Logs reveal exact error context.',
      'Structured Logs: Emit JSON with requestId + userId (never log passwords or secret tokens!).',
      'ADR Purpose: Document Context, Options Considered, Decision, and Trade-offs so future engineers know WHY.',
      'Blameless Culture: Human mistakes happen—harden guardrails, alerts, and rollbacks so one click cannot break prod.',
    ],
    workedExamples: [
      {
        title: 'Incident Response 1: Checkout Latency Jumps to 6s After Deploy',
        steps: [
          'Trace immediately spots `payment-service -> fraud-check` taking 5.9s.',
          'Rollback deploy in 2 minutes using error-budget playbook, then add circuit breaker + timeout!',
        ],
        answer: 'Mitigate user impact first, investigate root cause calmly second',
      },
      {
        title: 'Architecture Choice 2: Writing a Clean ADR',
        steps: [
          'Record why Redis TTL cache was chosen over full in-process memory (shared across 4 containers).',
          'Note trade-off: requires cache invalidation on updates.',
        ],
        answer: 'Future teammates understand constraints in 60 seconds',
      },
    ],
    commonMistakes: [
      'Logging sensitive PII, passwords, or JWT tokens in plain server logs.',
      'Paging on-call engineers at 3 AM for noisy alerts that require zero action (alert fatigue!).',
      'Skipping postmortem action items once an outage ends.',
    ],
    quickQuiz: [
      {
        id: 'pr4-qq1',
        prompt: 'What is the primary purpose of an Architecture Decision Record (ADR)?',
        options: [
          'Capture context, alternatives, trade-offs, and rationale behind a technical choice',
          'Replace all unit tests',
          'Store plaintext passwords',
          'Format CSS files',
        ],
        correctIndex: 0,
        explanation: 'ADRs preserve WHY a decision was made so future engineers avoid repeating past debates or breaking key assumptions!',
      },
      {
        id: 'pr4-qq2',
        prompt: 'Which observability pillar tracks a single user request across 5 microservices to pinpoint where time was spent?',
        options: [
          'Distributed Tracing',
          'CSS Grid',
          'Static HTML',
          'Font Caching',
        ],
        correctIndex: 0,
        explanation: 'Distributed traces attach a trace ID across services, showing exact waterfall timings per hop!',
      },
      {
        id: 'pr4-qq3',
        prompt: 'What is the golden rule of a blameless postmortem?',
        options: [
          'Strengthen systems, checks, and guardrails rather than blaming individuals',
          'Fire whoever deployed last',
          'Delete monitoring alerts',
          'Hide incidents from teammates',
        ],
        correctIndex: 0,
        explanation: 'Blameless reviews encourage honest reporting and produce durable automated safety nets!',
      },
    ],
    moduleTest: [
      { id: 'prom4-1', prompt: 'What is the primary purpose of an Architecture Decision Record (ADR)?', options: ['To capture the context, options considered, trade-offs, and rationale behind a technical decision', 'To replace unit tests', 'To store database passwords', 'To auto-format TypeScript files'], correctIndex: 0 },
      { id: 'prom4-2', prompt: 'Which three pillars make up modern system observability?', options: ['Metrics, Structured Logs, and Distributed Traces', 'HTML, CSS, and Images', 'Keyboards, Mice, and Monitors', 'GET, POST, and DELETE'], correctIndex: 0 },
      { id: 'prom4-3', prompt: 'When a production outage occurs, what is the top immediate priority?', options: ['Mitigate user impact (rollback / failover) before deep root-cause debugging', 'Rewrite the database engine', 'Disable all logs', 'Turn off monitoring'], correctIndex: 0 },
      { id: 'prom4-4', prompt: 'What should NEVER appear in application logs?', options: ['Passwords, auth tokens, or private payment secrets', 'Request latency in ms', 'HTTP status codes', 'Non-sensitive request IDs'], correctIndex: 0 },
      { id: 'prom4-5', prompt: 'Why do engineering teams conduct blameless postmortems?', options: ['To identify systemic gaps and automate safety guardrails openly', 'To punish junior developers', 'To delete error budgets', 'To skip testing'], correctIndex: 0 },
    ],
  },

  // ======================== PROFESSIONAL BACKUP SCIENCE (5) ========================
  {
    id: 'bk-pro-sci-1',
    courseId: 'professional-science',
    order: 1,
    levelLabel: 'Professional',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'cs_coding_robot',
    title: 'Silicon Chips, Transistors & Logic Gate Physics',
    subtitle: 'Doped silicon, CMOS switches, nanometer nodes & why heat caps clock speed',
    topicContext:
      'Fun animated semiconductor science explaining how pure sand silicon is doped into N/P switches, how billions of MOSFET transistors build logic gates, and why multi-core beats raw GHz.',
    keyTopics: [
      'Insulators vs Conductors vs Doped Silicon Semiconductors',
      'MOSFET Transistor: Voltage at the Gate opens/closes current flow',
      'NAND/NOR logic gates scaling to billions on a fingernail chip',
      'Why dynamic switching power (P ∝ C·V²·f) pushed CPUs toward multi-core',
    ],
    realWorldHook:
      'Over 50 billion microscopic silicon light switches inside one modern chip flip billions of times a second to run every line of code you write!',
    formulasAndRules: [
      'Doping Rule: Adding tiny Phosphorus (N-type extra electrons) or Boron (P-type holes) turns inert silicon into programmable switches.',
      'CMOS Efficiency: Complementary switches draw big current mainly when flipping 0 <-> 1.',
      'Power Wall: Dynamic power grows as P ∝ C · V² · f — doubling clock speed steeply explodes heat!',
      'Multi-Core Shift: Instead of burning chips at 10 GHz, engineers pack many cool parallel cores + specialized NPUs.',
    ],
    workedExamples: [
      {
        title: 'Chip Physics 1: Why CPU Clock Speeds Stayed Around 3–5 GHz',
        steps: [
          'Raising frequency demands higher voltage, and Power scales with V² × f.',
          'Heat density would exceed a rocket nozzle—so splitting work across 8–64 parallel cores wins!',
        ],
        answer: 'Parallel cores + lower voltage stay within thermal limits',
      },
      {
        title: 'Chip Physics 2: Why Pure Silicon Alone Cannot Run Code',
        steps: [
          'Pure crystal silicon locks electrons tightly in place.',
          'Trace doping + tiny gate electric fields turn channels ON/OFF cleanly!',
        ],
        answer: 'Controlled doping creates binary 1 (ON) and 0 (OFF)',
      },
    ],
    commonMistakes: [
      'Assuming a "3nm process" literally means every transistor wire is 3nm wide (it is a generation node name!).',
      'Thinking higher GHz alone guarantees faster real-world speed over cache size & parallel cores.',
      'Ignoring thermal throttling when laptops run heavy builds without airflow.',
    ],
    quickQuiz: [
      {
        id: 'prs1-qq1',
        prompt: 'What is the fundamental job of a MOSFET transistor inside a CPU?',
        options: [
          'Act as a tiny voltage-controlled electronic switch (ON/OFF)',
          'Store sound waves',
          'Spin cooling fans',
          'Generate solar light',
        ],
        correctIndex: 0,
        explanation: 'Billions of transistors act as ultra-fast ON/OFF switches forming all logic gates and memory!',
      },
      {
        id: 'prs1-qq2',
        prompt: 'Why did chipmakers shift from chasing 10 GHz single cores to multi-core processors?',
        options: [
          'Dynamic heat/power scales steeply with voltage² and frequency (the Power Wall)',
          'Clock frequencies cannot exceed 1 GHz in physics',
          'Software cannot run on 1 core',
          'Silicon melts at 30°C',
        ],
        correctIndex: 0,
        explanation: 'P ∝ C·V²·f caused thermal runaway at ultra-high clocks—parallel cores give more work per Watt!',
      },
      {
        id: 'prs1-qq3',
        prompt: 'Why is pure silicon "doped" with tiny traces of Phosphorus or Boron?',
        options: [
          'To add controllable charge carriers (electrons or holes) so junctions switch cleanly',
          'To paint the chip blue',
          'To make silicon magnetic',
          'To soften the wafer',
        ],
        correctIndex: 0,
        explanation: 'Doping unlocks N-type and P-type regions that power diodes and CMOS transistors!',
      },
    ],
    moduleTest: [
      { id: 'prosm1-1', prompt: 'What primary role do billions of transistors serve inside a microprocessor?', options: ['Ultra-fast voltage-controlled switches representing binary 0 and 1', 'Mini batteries storing energy', 'Optical lenses', 'Sound amplifiers'], correctIndex: 0 },
      { id: 'prosm1-2', prompt: 'In CMOS chips, dynamic switching power scales roughly with:', options: ['Capacitance × Voltage² × Frequency (C·V²·f)', 'Mass ÷ Area', 'Speed of sound', 'Resistance only'], correctIndex: 0 },
      { id: 'prosm1-3', prompt: 'Why did CPUs adopt multi-core architectures instead of scaling single-core GHz endlessly?', options: ['Thermal heat density hit the Power Wall at higher clocks & voltages', 'Multi-core chips need zero electricity', 'Transistors only work in pairs', 'Single cores cannot add integers'], correctIndex: 0 },
      { id: 'prosm1-4', prompt: 'What is semiconductor "doping"?', options: ['Adding controlled trace impurities to pure silicon to tune conductivity', 'Polishing aluminum cases', 'Cooling servers with water', 'Encrypting JSON'], correctIndex: 0 },
      { id: 'prosm1-5', prompt: 'Which basic logic gate outputs 1 only when BOTH inputs are 1?', options: ['AND gate', 'OR gate', 'NOT gate', 'XOR gate'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-pro-sci-2',
    courseId: 'professional-science',
    order: 2,
    levelLabel: 'Professional',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'science_chemistry',
    title: 'Thermodynamics, Liquid Cooling & Data Center Energy',
    subtitle: 'Heat pipes, vapor chambers, PUE efficiency & AI GPU thermal limits',
    topicContext:
      'Fun applied thermodynamics showing where every Watt of server electricity goes (straight into heat!), how vapor chambers move heat silently, and how modern data centers slash PUE.',
    keyTopics: [
      'First & Second Law: 100% of compute electricity turns into heat',
      'Heat Conduction, Convection & Phase-Change Vapor Chambers',
      'Liquid Cooling vs Air Cooling for high-wattage AI GPU racks',
      'PUE (Power Usage Effectiveness): Total Facility Power ÷ IT Compute Power',
    ],
    realWorldHook:
      'A single modern AI server rack radiates as much heat as 30 kitchen ovens—liquid cooling and smart PUE keep the cloud fast and green!',
    formulasAndRules: [
      'Energy Conservation: Every Watt drawn by a CPU/GPU exits as thermal heat that cooling systems must carry away.',
      'PUE Formula: PUE = Total Building Power ÷ IT Server Power (Ideal = 1.0; great hyperscale DCs hit ~1.1).',
      'Phase-Change Heat Pipe: Evaporating liquid absorbs huge latent heat at the hot chip and dumps it at the cool fins!',
      'Specific Heat Advantage: Water carries ~3,500× more heat per liter than air!',
    ],
    workedExamples: [
      {
        title: 'Thermal Math 1: Cutting PUE from 1.8 to 1.15',
        steps: [
          'For 10 MW of servers, PUE 1.8 wastes 8 MW on chillers/fans.',
          'At PUE 1.15, overhead drops to 1.5 MW—saving 6.5 MW continuously!',
        ],
        answer: 'Cold-aisle containment + liquid cooling dramatically cuts energy waste',
      },
      {
        title: 'Thermal Math 2: How Laptop Vapor Chambers Work Without Pumps',
        steps: [
          'Microscopic liquid inside sealed copper vaporizes right over the hot CPU.',
          'Vapor zips to cool fan fins, condenses back, and wicks home silently!',
        ],
        answer: 'Phase-change heat pipes move heat far faster than solid copper',
      },
    ],
    commonMistakes: [
      'Confusing PUE < 1.0 as possible (cooling + power loss always keeps PUE >= 1.0).',
      'Mixing hot exhaust air with cold intake air inside server racks.',
      'Using dry air cooling on ultra-dense GPU racks where direct-to-chip liquid is required.',
    ],
    quickQuiz: [
      {
        id: 'prs2-qq1',
        prompt: 'What does a Data Center PUE (Power Usage Effectiveness) of 1.10 mean?',
        options: [
          'Only 10% extra energy goes to cooling/lighting for every 100% powering servers',
          'Servers are off 90% of the time',
          'Water leaks 10%',
          'Electricity is free',
        ],
        correctIndex: 0,
        explanation: 'Lower PUE closer to 1.0 means nearly every Watt reaches real computing instead of wasted cooling!',
      },
      {
        id: 'prs2-qq2',
        prompt: 'Why is liquid cooling replacing pure air fans in dense AI server clusters?',
        options: [
          'Water absorbs far more heat per unit volume than air',
          'Air conducts heat better than copper',
          'Liquid increases server voltage',
          'Fans produce electricity',
        ],
        correctIndex: 0,
        explanation: 'Water has vastly higher heat capacity and density than air, whisking extreme GPU heat away quietly!',
      },
      {
        id: 'prs2-qq3',
        prompt: 'Ultimately, what happens to nearly 100% of electrical energy consumed by a CPU?',
        options: [
          'It converts into thermal heat energy that must be removed',
          'It stays trapped as mass inside RAM',
          'It turns into oxygen',
          'It disappears completely',
        ],
        correctIndex: 0,
        explanation: 'By conservation of energy, computation work dissipates almost entirely as heat!',
      },
    ],
    moduleTest: [
      { id: 'prosm2-1', prompt: 'How is Data Center Power Usage Effectiveness (PUE) calculated?', options: ['Total Facility Energy ÷ IT Equipment Energy', 'Server RAM ÷ Hard Disk', 'CPU GHz × Fan RPM', 'Voltage × Current'], correctIndex: 0 },
      { id: 'prosm2-2', prompt: 'Why do modern laptops and GPUs use sealed vapor chambers / heat pipes?', options: ['Phase-change evaporation/condensation moves heat rapidly away from hot chips', 'They store backup lithium ions', 'They boost Wi-Fi speed', 'They increase CPU voltage'], correctIndex: 0 },
      { id: 'prosm2-3', prompt: 'Why is direct-to-chip liquid cooling much more effective than air cooling alone?', options: ['Liquids carry thousands of times more heat per unit volume than air', 'Air creates electrical shorts', 'Liquids eliminate all resistance', 'Air freezes above 40°C'], correctIndex: 0 },
      { id: 'prosm2-4', prompt: 'What is the purpose of Hot-Aisle / Cold-Aisle containment in server rooms?', options: ['Prevent hot exhaust air from mixing back into cold server intakes', 'Keep staff warm in winter', 'Slow down network packets', 'Hide cable clutter'], correctIndex: 0 },
      { id: 'prosm2-5', prompt: 'An ideal theoretical PUE value where zero overhead energy is lost to cooling/power is:', options: ['1.0', '0.0', '5.0', '10.0'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-pro-sci-3',
    courseId: 'professional-science',
    order: 3,
    levelLabel: 'Professional',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'battery_ions',
    title: 'Grid-Scale Batteries, EV Powertrains & Smart BMS',
    subtitle: 'LFP vs NMC chemistry, cell balancing, C-rates & renewable grid storage',
    topicContext:
      'Fun deep-dive into clean-tech storage: comparing long-life LFP vs high-density NMC battery chemistries, why BMS cell balancing matters, and how grid batteries stabilize solar/wind power.',
    keyTopics: [
      'LFP (safe, 3,000+ cycles) vs NMC (high energy density per kg)',
      'Battery Management System (BMS): Active/passive cell balancing & thermal cutoffs',
      'C-Rate charging speeds (1C = full charge in 1 hour)',
      'Grid-scale storage smoothing daytime solar peaks into evening demand',
    ],
    realWorldHook:
      'Solar shines brightest at noon, but families cook and run lights at 8 PM—giant container batteries bridge that 8-hour gap seamlessly!',
    formulasAndRules: [
      'LFP vs NMC Trade-off: LFP uses zero cobalt, resists fire, and lasts thousands of cycles; NMC packs more range per kg.',
      'Chain-of-Cells Rule: A battery pack is only as strong as its weakest series cell—BMS balancing keeps all cells equal!',
      'C-Rate Rule: A 100 Ah battery charged at 50 A is charging at 0.5C (~2 hours full).',
      'Grid Inertia: Fast millisecond inverters on battery banks stabilize 50Hz/60Hz grid frequency instantly.',
    ],
    workedExamples: [
      {
        title: 'EV Design 1: Why LFP Dominates City Buses & Stationary Grid Storage',
        steps: [
          'Buses & grid containers charge daily for 8–10 years (3,000+ cycles) and prioritize thermal safety over ultralight weight.',
          'LFP excels at high cycle life, lower cost, and thermal stability!',
        ],
        answer: 'Match chemistry to duty cycle: LFP for longevity & safety; NMC for max weight efficiency',
      },
      {
        title: 'EV Design 2: BMS Balancing Example',
        steps: [
          '100 cells sit in series; Cell #42 reaches 3.65V while others are at 3.45V.',
          'Without BMS balancing, charging stops early, shrinking usable pack range!',
        ],
        answer: 'BMS equalizes cell voltages to unlock full safe pack capacity',
      },
    ],
    commonMistakes: [
      'Charging lithium-ion batteries below freezing (0°C) at high rates—causes metallic lithium plating!',
      'Comparing kW (instant power speed) with kWh (total energy tank capacity).',
      'Ignoring BMS telemetry when building multi-cell packs.',
    ],
    quickQuiz: [
      {
        id: 'prs3-qq1',
        prompt: 'Why is LFP (Lithium Iron Phosphate) favored for stationary grid storage and city buses?',
        options: [
          'Long cycle life, high thermal safety, and zero cobalt',
          'It runs on gasoline',
          'It weighs 10x less than air',
          'It requires no BMS',
        ],
        correctIndex: 0,
        explanation: 'LFP handles thousands of daily charge-discharge cycles safely without cobalt or nickel!',
      },
      {
        id: 'prs3-qq2',
        prompt: 'What is the difference between kW and kWh for an EV or grid battery?',
        options: [
          'kW = power flow rate (speed); kWh = total stored energy capacity (tank size)',
          'Both mean exact same thing',
          'kW measures weight',
          'kWh measures tire pressure',
        ],
        correctIndex: 0,
        explanation: 'Think of kW as pipe width (power now) and kWh as water tank volume (how long it lasts)!',
      },
      {
        id: 'prs3-qq3',
        prompt: 'Why does a BMS (Battery Management System) balance individual series cells?',
        options: [
          'One early-full or weak cell would limit the capacity and safety of the entire string',
          'To turn DC into AC radio',
          'To empty the battery faster',
          'To warm up headlights',
        ],
        correctIndex: 0,
        explanation: 'Balancing ensures every cell shares work evenly so none overcharge or under-discharge!',
      },
    ],
    moduleTest: [
      { id: 'prosm3-1', prompt: 'Which battery chemistry is prized for very high cycle life, thermal stability, and no cobalt?', options: ['LFP (Lithium Iron Phosphate)', 'Lead-water open jar', 'Dry carbon-zinc', 'Nickel-mercury'], correctIndex: 0 },
      { id: 'prosm3-2', prompt: 'What does kWh measure in a battery system?', options: ['Total energy capacity stored', 'Instantaneous voltage only', 'Wire length', 'Ambient humidity'], correctIndex: 0 },
      { id: 'prosm3-3', prompt: 'What is the primary job of a Battery Management System (BMS)?', options: ['Monitor cell voltages/temps, prevent overcharge/overheat, and balance cells', 'Play audio streams', 'Inflate vehicle tires', 'Compress database logs'], correctIndex: 0 },
      { id: 'prosm3-4', prompt: 'Why is fast-charging a Li-ion battery below 0°C harmful?', options: ['It can plate metallic lithium on the anode, damaging capacity and safety', 'The battery turns into solar panels', 'Electrons move too fast in ice', 'It doubles range permanently'], correctIndex: 0 },
      { id: 'prosm3-5', prompt: 'How do grid-scale batteries help renewable solar farms?', options: ['Store surplus midday solar energy and dispatch it during evening peak demand', 'Block afternoon sunlight', 'Replace all transmission lines', 'Heat oceans'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-pro-sci-4',
    courseId: 'professional-science',
    order: 4,
    levelLabel: 'Professional',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'science_light_sound',
    title: 'Photonics, Fiber Lasers & High-Speed Internet Light',
    subtitle: 'Wavelength division multiplexing, fiber loss, undersea cables & latency',
    topicContext:
      'Fun optical engineering tour showing how colored laser pulses inside hair-thin glass fibers carry terabits per second across continents via WDM and optical amplifiers.',
    keyTopics: [
      'Laser coherence vs ordinary LED spread',
      'Wavelength Division Multiplexing (WDM): Dozens of colors in 1 fiber!',
      'Speed of light in glass (~200,000 km/s) sets physical ping floors',
      'Optical EDFA repeaters boosting undersea signals without converting to electricity',
    ],
    realWorldHook:
      'One hair-thin fiber strand carries millions of simultaneous HD video calls by sending 64+ invisible laser colors side by side without mixing!',
    formulasAndRules: [
      'Glass Speed Limit: Light travels in silica fiber at c/n ≈ 200,000 km/s (so ~10,000 km round-trip takes >= 100ms by physics!).',
      'WDM Rainbow Trick: Multiple distinct infrared wavelengths share one fiber simultaneously without interfering.',
      'Total Internal Reflection: Low-index cladding traps laser pulses inside the high-index core.',
      'Optical Repeaters: Erbium-doped amplifiers boost weak undersea light directly in the optical domain!',
    ],
    workedExamples: [
      {
        title: 'Network Physics 1: Calculating Minimum Possible Ping Mumbai <-> London',
        steps: [
          'Distance is ~7,200 km one-way (~14,400 km round-trip through fiber).',
          'Time = 14,400 km ÷ 200,000 km/s ≈ 72 ms theoretical floor (real routes ~115ms)!',
        ],
        answer: 'No code optimization can beat the speed of light in glass',
      },
      {
        title: 'Network Physics 2: Why CDNs Put Edge Servers Nearby',
        steps: [
          'Moving static/cached files from 7,200 km away to a 50 km metro edge POP slashes light travel time by 140×.',
        ],
        answer: 'Edge caching conquers speed-of-light latency limits',
      },
    ],
    commonMistakes: [
      'Assuming light inside glass fiber travels at full vacuum speed 300,000 km/s (refractive index ~1.47 slows it to ~204,000 km/s!).',
      'Bending fiber optic patch cables sharply, causing light to leak out of the cladding.',
      'Confusing bandwidth (Gbps pipe width) with latency (ms travel time).',
    ],
    quickQuiz: [
      {
        id: 'prs4-qq1',
        prompt: 'What does Wavelength Division Multiplexing (WDM) do inside a fiber optic cable?',
        options: [
          'Sends many different light wavelengths (colors) simultaneously down one single fiber',
          'Turns light into sound',
          'Slows packets to 1 byte/sec',
          'Heats undersea water',
        ],
        correctIndex: 0,
        explanation: 'Just like lanes on a highway, separate laser colors carry independent data streams in parallel!',
      },
      {
        id: 'prs4-qq2',
        prompt: 'Why is light slower inside silica glass fiber (~200,000 km/s) than in vacuum (300,000 km/s)?',
        options: [
          'Glass has a refractive index around ~1.47 that slows wave propagation',
          'Glass absorbs all photons permanently',
          'Because routers run on 60Hz AC',
          'Because cables run underwater',
        ],
        correctIndex: 0,
        explanation: 'v = c / n — glass’s refractive index ~1.47 lowers light speed to ~204,000 km/s!',
      },
      {
        id: 'prs4-qq3',
        prompt: 'Why do sharp kinks or tight bends break signal quality in a fiber patch cable?',
        options: [
          'Light hits the boundary too steeply and leaks out instead of reflecting internally',
          'Electrons spill out of the glass',
          'Gravity bends the laser down',
          'Air enters the IP packet',
        ],
        correctIndex: 0,
        explanation: 'Exceeding the critical angle breaks Total Internal Reflection so photons escape!',
      },
    ],
    moduleTest: [
      { id: 'prosm4-1', prompt: 'Approximately how fast does a light signal travel inside silica optical fiber?', options: ['~200,000 km/s (due to refractive index ~1.47)', '343 m/s', '300,000,000 km/s', '1,000 km/s'], correctIndex: 0 },
      { id: 'prosm4-2', prompt: 'How does WDM multiply the capacity of a single glass fiber?', options: ['By transmitting multiple distinct laser wavelengths simultaneously without interference', 'By cooling copper wires to 0K', 'By using louder sound waves', 'By compressing HTML'], correctIndex: 0 },
      { id: 'prosm4-3', prompt: 'Why do global apps use Edge CDN servers close to users?', options: ['To minimize physical light-travel latency limits', 'To eliminate HTTP headers', 'To avoid DNS lookups', 'To disable TLS encryption'], correctIndex: 0 },
      { id: 'prosm4-4', prompt: 'What physical principle keeps laser light guided inside the core of an optical fiber?', options: ['Total Internal Reflection', 'Electrolysis', 'Convection', 'Friction'], correctIndex: 0 },
      { id: 'prosm4-5', prompt: 'What is the difference between Bandwidth and Latency?', options: ['Bandwidth = data volume per second; Latency = travel delay from source to destination', 'Both mean ping in ms', 'Latency measures disk size', 'Bandwidth measures voltage'], correctIndex: 0 },
    ],
  },
  {
    id: 'bk-pro-sci-5',
    courseId: 'professional-science',
    order: 5,
    levelLabel: 'Professional',
    isBackupScience: true,
    subjectKind: 'science',
    sceneKey: 'science_space_force',
    title: 'MEMS Sensors, LiDAR & Robotics Control Physics',
    subtitle: 'Phone gyroscopes, Time-of-Flight laser scanning & PID stability loops',
    topicContext:
      'Fun robotics & sensor physics exploring how microscopic MEMS accelerometers inside phones sense tilt, how LiDAR maps 3D rooms with light pulses, and how PID loops keep drones steady.',
    keyTopics: [
      'MEMS Accelerometers & Gyroscopes etched onto silicon chips',
      'LiDAR Time-of-Flight: Laser bounce timing builds 3D point clouds',
      'Closed-Loop PID Feedback: Proportional, Integral, Derivative stability',
      'Sensor Fusion: Combining IMU + Camera + GPS cleanly',
    ],
    realWorldHook:
      'Every time your phone rotates its screen cleanly or a delivery drone hovers motionless in wind, tiny etched silicon springs and PID math are correcting 500 times per second!',
    formulasAndRules: [
      'MEMS Rule: Microscopic silicon fingers shift capacitance by femtofarads as your phone tilts or shakes!',
      'LiDAR Rule: Distance = (Speed of Light × Round-Trip Time) ÷ 2.',
      'PID Loop: P reacts to current error, I removes lingering drift, D dampens overshoot.',
      'Sensor Fusion: Gyros drift over minutes; accelerometers are noisy in bumps—blending both gives rock-solid orientation!',
    ],
    workedExamples: [
      {
        title: 'Robotics 1: Hovering a Drone Smoothly with PID',
        steps: [
          'Too much P-gain makes the drone wobble wildly past target height.',
          'Adding Derivative (D) damping brakes upward velocity right before hitting target altitude!',
        ],
        answer: 'Damping eliminates oscillation for crisp stable hovering',
      },
      {
        title: 'Robotics 2: LiDAR Mapping a Room Wall',
        steps: [
          'Laser pulse leaves robot and returns in 20 nanoseconds.',
          'Distance = (3×10⁸ m/s × 20×10⁻⁹ s) ÷ 2 = 3.0 meters!',
        ],
        answer: '3.0 meters measured with millimeter precision',
      },
    ],
    commonMistakes: [
      'Relying on an uncorrected gyroscope alone (tiny drift errors accumulate rapidly over time).',
      'Using P-only control without Derivative damping, causing endless oscillation.',
      'Forgetting to divide round-trip LiDAR time by 2 when computing target distance.',
    ],
    quickQuiz: [
      {
        id: 'prs5-qq1',
        prompt: 'Why must round-trip laser travel time be divided by 2 in a LiDAR distance calculation?',
        options: [
          'The light traveled TO the object AND BACK to the sensor',
          'Lasers travel at half the speed of sound',
          'Photons split into two particles',
          'Batteries run at half voltage',
        ],
        correctIndex: 0,
        explanation: 'Distance = (c × t_roundtrip) / 2 because the pulse covered the path twice!',
      },
      {
        id: 'prs5-qq2',
        prompt: 'In a PID robotics control loop, what does the Derivative (D) term prevent?',
        options: [
          'Overshooting and oscillating wildly around the target setpoint',
          'Powering on the motors',
          'Reading sensor packets',
          'Turning off Bluetooth',
        ],
        correctIndex: 0,
        explanation: 'D acts like a smart shock absorber—slowing approach as the robot nears its target!',
      },
      {
        id: 'prs5-qq3',
        prompt: 'What is inside a smartphone that detects screen orientation and step count?',
        options: [
          'A microscopic silicon MEMS accelerometer & gyroscope chip',
          'A tiny glass hourglass',
          'A mercury thermometer',
          'A spinning brass wheel',
        ],
        correctIndex: 0,
        explanation: 'Micro-Electro-Mechanical Systems (MEMS) measure tiny accelerations on a microscopic silicon chip!',
      },
    ],
    moduleTest: [
      { id: 'prosm5-1', prompt: 'What does a MEMS accelerometer inside a smartphone measure?', options: ['Linear acceleration and gravitational tilt direction', 'Internet download speed', 'Battery percentage', 'Audio volume'], correctIndex: 0 },
      { id: 'prosm5-2', prompt: 'If a LiDAR laser pulse takes 20 nanoseconds for a round trip to a wall, how far is the wall? (c = 0.3 m/ns)', options: ['3.0 meters', '6.0 meters', '12.0 meters', '0.3 meters'], correctIndex: 0 },
      { id: 'prosm5-3', prompt: 'Why do drones combine multiple sensors (Gyro + Accelerometer + Barometer/GPS)?', options: ['Sensor fusion cancels individual drift and short-term noise', 'Single sensors cannot connect to copper', 'It reduces battery size to zero', 'It turns off PID loops'], correctIndex: 0 },
      { id: 'prosm5-4', prompt: 'In a PID feedback controller, which term acts like damping to reduce overshoot?', options: ['Derivative (D)', 'Randomizer', 'Voltage multiplier', 'Cache TTL'], correctIndex: 0 },
      { id: 'prosm5-5', prompt: 'What type of 3D output does a scanning LiDAR sensor produce?', options: ['A 3D point cloud of measured distances', 'An MP3 music track', 'An HTML table', 'A SQL schema'], correctIndex: 0 },
    ],
  },
];

export const BACKUP_LESSONS: CourseLesson[] = BACKUP_MODULE_META.map((meta) => {
  const videoUrl =
    meta.subjectKind === 'science'
      ? SUBJECT_VIDEO_URLS.science
      : meta.subjectKind === 'maths'
      ? SUBJECT_VIDEO_URLS.maths
      : meta.subjectKind === 'english'
      ? SUBJECT_VIDEO_URLS.language
      : SUBJECT_VIDEO_URLS.social;

  return {
    id: meta.id,
    courseId: meta.courseId,
    order: meta.order,
    title: meta.title,
    subtitle: meta.subtitle,
    durationLabel: `${meta.levelLabel}${meta.isBackupScience ? ' Science' : ''} · 32:00 Fun Animated + Voice`,
    videoUrl,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext: meta.topicContext,
    keyTopics: meta.keyTopics,
    personalNotes: '',
    completed: false,
  };
});

export function getBackupModuleMetaByLessonId(
  lessonId?: string
): BackupModuleRichMeta | undefined {
  if (!lessonId) return undefined;
  return BACKUP_MODULE_META.find((m) => m.id === lessonId);
}

export function buildBackupQuickQuizForLesson(
  lessonId: string
): BackupQuizItem[] {
  const meta = getBackupModuleMetaByLessonId(lessonId);
  return meta ? meta.quickQuiz : [];
}

export function buildBackupModuleTestQuestions(
  lessonId: string
): AssessmentQuestionItem[] | null {
  const meta = getBackupModuleMetaByLessonId(lessonId);
  return meta ? meta.moduleTest : null;
}
