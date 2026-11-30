import {
  AssessmentQuestionItem,
  ClassAssessmentRecord,
  CourseLesson,
  CourseRecord,
  formatGradeLevelLabel,
  GradeLevel,
  isAdultScienceGradeLevel,
  isBackupGradeLevel,
} from '../types/course';
import {
  CLASS_1_TO_10_EXTRA_COURSES,
  CLASS_1_TO_10_EXTRA_LESSONS,
} from './class1To10Subjects';
import {
  ADULT_SCIENCE_COURSES,
  ADULT_SCIENCE_LESSONS,
} from './adultScienceCourses';

export const CLASS_STARTER_COURSES: CourseRecord[] = [
  // Backup Courses Only (Excluded from Class 1–10 Animated Videos)
  {
    courseId: 'fresher-starter',
    title: 'Fresher Starter: Digital Fluency, Logic & Communication',
    track: 'Fresher Backup Track',
    gradeLevel: 'fresher',
    description:
      'Essential reasoning, clear spoken & written communication, study habits, and computing foundations for freshers.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'intermediate-backup',
    title: 'Intermediate Backup: Core Problem Solving & Data Reasoning',
    track: 'Intermediate Backup Track',
    gradeLevel: 'intermediate',
    description:
      'Strengthen core quantitative reasoning, applied science concepts, structured debugging, and analytical writing.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'professional-backup',
    title: 'Professional Backup: Systems Architecture & Applied Mastery',
    track: 'Professional Backup Track',
    gradeLevel: 'professional',
    description:
      'Refresh distributed systems, performance engineering, technical leadership, and modern AI workflows.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  ...CLASS_1_TO_10_EXTRA_COURSES,
  ...ADULT_SCIENCE_COURSES,
];

export const CLASS_STARTER_LESSONS: CourseLesson[] = [
  // Fresher Backup (Original Study Guide Only — Excluded from Class 1–10 Animated Video Additions)
  {
    id: 'starter-fresher-core',
    courseId: 'fresher-starter',
    order: 1,
    title: 'Fresher Core: Logical Reasoning, Study Habits & Communication',
    subtitle: 'Syllogisms, number progressions, active recall, and professional communication',
    durationLabel: 'Fresher · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Fresher foundational study guide covering deductive syllogisms, difference-pattern sequences (2, 6, 12, 20, 30, 42), active recall, and breaking complex tasks into small verifiable steps.',
    keyTopics: [
      'Deductive logic and Venn diagram syllogisms ("All A are B")',
      'Number series and progressive difference pattern analysis',
      'Breaking real-world problems into clear, small verifiable steps',
      'Quick mental arithmetic for percentage and time-work word problems',
    ],
    personalNotes: '',
    completed: false,
  },

  // Intermediate Backup (Original Study Guide Only — Excluded from Class 1–10 Animated Video Additions)
  {
    id: 'starter-intermediate-core',
    courseId: 'intermediate-backup',
    order: 1,
    title: 'Intermediate Backup: Quantitative & Data Reasoning Guide',
    subtitle: 'Successive percentage shifts, throughput rates, median vs mean, and debugging',
    durationLabel: 'Intermediate · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Intermediate quantitative bridge study guide covering successive percentage changes (+20% then -20% = -4%), throughput scaling (250 records/5s = 3,000/min), and unit normalization.',
    keyTopics: [
      'Calculating compound percentage increases and discounts accurately',
      'Rate & throughput scaling across seconds, minutes, and hours',
      'Proportional allocation, weighted averages, and ratio comparisons',
      'Estimating sanity bounds quickly to catch calculation mistakes',
    ],
    personalNotes: '',
    completed: false,
  },

  // Professional Backup (Original Study Guide Only — Excluded from Class 1–10 Animated Video Additions)
  {
    id: 'starter-professional-core',
    courseId: 'professional-backup',
    order: 1,
    title: 'Professional Backup: Systems Reliability & Architecture Guide',
    subtitle: 'Tail latency (p95/p99), idempotent retries, exponential backoff + jitter',
    durationLabel: 'Professional · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Professional reliability engineering study guide covering p95/p99 tail latency SLOs, idempotent mutation APIs using idempotency keys, and exponential backoff with randomized jitter.',
    keyTopics: [
      'Monitoring p95/p99 tail latency instead of relying on mean response times',
      'Designing idempotent mutation endpoints so retries never double-charge',
      'Preventing thundering-herd retries with exponential backoff + jitter',
      'Setting end-to-end request timeouts and circuit breakers',
    ],
    personalNotes: '',
    completed: false,
  },

  ...CLASS_1_TO_10_EXTRA_LESSONS,
  ...ADULT_SCIENCE_LESSONS,
];

const DAILY_QUESTION_BANKS: Record<Exclude<GradeLevel, 'all'>, AssessmentQuestionItem[]> = {
  'class-1': [
    {
      id: 'c1-1',
      prompt: 'What is 5 + 3?',
      options: ['7', '8', '9', '6'],
      correctIndex: 1,
    },
    {
      id: 'c1-2',
      prompt: 'Which letter is a vowel?',
      options: ['B', 'E', 'T', 'M'],
      correctIndex: 1,
    },
    {
      id: 'c1-3',
      prompt: 'Which number comes right after 19?',
      options: ['18', '21', '20', '10'],
      correctIndex: 2,
    },
    {
      id: 'c1-4',
      prompt: 'What do green plants need from the sky to grow well?',
      options: ['Sunlight', 'Plastic', 'Toys', 'Sand only'],
      correctIndex: 0,
    },
    {
      id: 'c1-5',
      prompt: 'If you have 9 apples and eat 4, how many are left?',
      options: ['4', '6', '5', '3'],
      correctIndex: 2,
    },
    {
      id: 'c1-6',
      prompt: 'How many legs does a cow have?',
      options: ['2', '4', '6', '8'],
      correctIndex: 1,
    },
  ],
  'class-2': [
    {
      id: 'c2-1',
      prompt: 'What is 24 + 15?',
      options: ['38', '39', '40', '29'],
      correctIndex: 1,
    },
    {
      id: 'c2-2',
      prompt: 'Which word in "The dog runs fast" is an action word (verb)?',
      options: ['The', 'dog', 'runs', 'fast'],
      correctIndex: 2,
    },
    {
      id: 'c2-3',
      prompt: 'How many minutes are in 1 hour?',
      options: ['30', '45', '60', '100'],
      correctIndex: 2,
    },
    {
      id: 'c2-4',
      prompt: 'What is 50 - 18?',
      options: ['32', '42', '28', '34'],
      correctIndex: 0,
    },
    {
      id: 'c2-5',
      prompt: 'Which season is usually the coldest in India?',
      options: ['Summer', 'Monsoon', 'Winter', 'Spring'],
      correctIndex: 2,
    },
    {
      id: 'c2-6',
      prompt: 'Which shape has 3 straight sides?',
      options: ['Square', 'Circle', 'Triangle', 'Rectangle'],
      correctIndex: 2,
    },
  ],
  'class-3': [
    {
      id: 'c3-1',
      prompt: 'What is 7 × 6?',
      options: ['36', '42', '48', '40'],
      correctIndex: 1,
    },
    {
      id: 'c3-2',
      prompt: 'Which part of a plant absorbs water from the soil?',
      options: ['Leaf', 'Flower', 'Root', 'Seed'],
      correctIndex: 2,
    },
    {
      id: 'c3-3',
      prompt: 'Which direction does the Sun appear to rise from every morning?',
      options: ['West', 'North', 'East', 'South'],
      correctIndex: 2,
    },
    {
      id: 'c3-4',
      prompt: 'If a pizza is cut into 4 equal slices and you eat 1 slice, what fraction did you eat?',
      options: ['1/2', '1/3', '1/4', '3/4'],
      correctIndex: 2,
    },
    {
      id: 'c3-5',
      prompt: 'What is 36 ÷ 4?',
      options: ['8', '9', '7', '6'],
      correctIndex: 1,
    },
    {
      id: 'c3-6',
      prompt: 'Choose the plural form of "Child":',
      options: ['Childs', 'Childes', 'Children', 'Childrens'],
      correctIndex: 2,
    },
  ],
  'class-4': [
    {
      id: 'c4-1',
      prompt: 'A square has each side equal to 6 cm. What is its perimeter?',
      options: ['12 cm', '18 cm', '24 cm', '36 cm'],
      correctIndex: 2,
    },
    {
      id: 'c4-2',
      prompt: 'Which state of matter has a fixed volume but takes the shape of its container?',
      options: ['Solid', 'Liquid', 'Gas', 'Plasma'],
      correctIndex: 1,
    },
    {
      id: 'c4-3',
      prompt: 'What is 3/8 + 2/8?',
      options: ['5/16', '5/8', '1/8', '6/8'],
      correctIndex: 1,
    },
    {
      id: 'c4-4',
      prompt: 'Which organ pumps blood to every part of the human body?',
      options: ['Lungs', 'Stomach', 'Heart', 'Liver'],
      correctIndex: 2,
    },
    {
      id: 'c4-5',
      prompt: 'What is 144 ÷ 12?',
      options: ['11', '12', '13', '14'],
      correctIndex: 1,
    },
    {
      id: 'c4-6',
      prompt: 'Which gas do humans breathe in to stay alive?',
      options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Argon'],
      correctIndex: 2,
    },
  ],
  'class-5': [
    {
      id: 'c5-1',
      prompt: 'What is the area of a rectangle with length 9 m and breadth 4 m?',
      options: ['13 sq m', '26 sq m', '36 sq m', '18 sq m'],
      correctIndex: 2,
    },
    {
      id: 'c5-2',
      prompt: 'Which planet is known as the Red Planet in our Solar System?',
      options: ['Venus', 'Mars', 'Jupiter', 'Mercury'],
      correctIndex: 1,
    },
    {
      id: 'c5-3',
      prompt: 'Convert 3/4 into a decimal:',
      options: ['0.25', '0.50', '0.75', '0.85'],
      correctIndex: 2,
    },
    {
      id: 'c5-4',
      prompt: 'Which simple machine is used to raise a flag to the top of a flagpole?',
      options: ['Pulley', 'Wedge', 'Screw', 'Inclined plane'],
      correctIndex: 0,
    },
    {
      id: 'c5-5',
      prompt: 'What is 25% of 200?',
      options: ['25', '40', '50', '75'],
      correctIndex: 2,
    },
    {
      id: 'c5-6',
      prompt: 'How long does Earth take to complete one full revolution around the Sun?',
      options: ['24 hours', '1 month', 'About 365 days', '7 days'],
      correctIndex: 2,
    },
  ],
  'class-6': [
    {
      id: 'c6-1',
      prompt: 'Simplify the ratio 18 : 24 to its lowest form:',
      options: ['2 : 3', '3 : 4', '4 : 5', '6 : 8'],
      correctIndex: 1,
    },
    {
      id: 'c6-2',
      prompt: 'If 5x = 35, what is the value of x?',
      options: ['5', '6', '7', '8'],
      correctIndex: 2,
    },
    {
      id: 'c6-3',
      prompt: 'Which material is a good conductor of electricity?',
      options: ['Rubber', 'Plastic', 'Copper wire', 'Dry wood'],
      correctIndex: 2,
    },
    {
      id: 'c6-4',
      prompt: 'What happens when the North pole of one magnet is brought close to the North pole of another magnet?',
      options: ['They attract strongly', 'They repel each other', 'They melt', 'Nothing happens'],
      correctIndex: 1,
    },
    {
      id: 'c6-5',
      prompt: 'What is the LCM of 6 and 8?',
      options: ['14', '24', '48', '12'],
      correctIndex: 1,
    },
    {
      id: 'c6-6',
      prompt: 'Which vitamin deficiency causes scurvy (bleeding gums)?',
      options: ['Vitamin A', 'Vitamin B1', 'Vitamin C', 'Vitamin D'],
      correctIndex: 2,
    },
  ],
  'class-7': [
    {
      id: 'c7-1',
      prompt: 'What is (-8) × (-5) + (-10)?',
      options: ['-50', '30', '40', '-30'],
      correctIndex: 1,
    },
    {
      id: 'c7-2',
      prompt: 'By which process does heat from the Sun reach the Earth through space?',
      options: ['Conduction', 'Convection', 'Radiation', 'Evaporation'],
      correctIndex: 2,
    },
    {
      id: 'c7-3',
      prompt: 'What colour does blue litmus paper turn when dipped into lemon juice (an acid)?',
      options: ['Stays blue', 'Turns green', 'Turns red', 'Turns yellow'],
      correctIndex: 2,
    },
    {
      id: 'c7-4',
      prompt: 'In a triangle, if two angles are 55° and 65°, what is the third angle?',
      options: ['50°', '60°', '70°', '80°'],
      correctIndex: 1,
    },
    {
      id: 'c7-5',
      prompt: 'What type of image is formed by a flat plane mirror?',
      options: ['Inverted and real', 'Erect and virtual', 'Magnified and upside down', 'Blurred only'],
      correctIndex: 1,
    },
    {
      id: 'c7-6',
      prompt: 'If a car travels 180 km in 3 hours, what is its average speed?',
      options: ['45 km/h', '55 km/h', '60 km/h', '90 km/h'],
      correctIndex: 2,
    },
  ],
  'class-8': [
    {
      id: 'c8-1',
      prompt: 'Solve for x: 3x - 7 = 2x + 5',
      options: ['x = 2', 'x = 12', 'x = -2', 'x = 6'],
      correctIndex: 1,
    },
    {
      id: 'c8-2',
      prompt: 'What is the SI unit of pressure (Force divided by Area)?',
      options: ['Newton', 'Joule', 'Pascal', 'Watt'],
      correctIndex: 2,
    },
    {
      id: 'c8-3',
      prompt: 'Which microorganism helps convert milk into curd?',
      options: ['Amoeba', 'Lactobacillus bacteria', 'Rhizopus', 'Yeast'],
      correctIndex: 1,
    },
    {
      id: 'c8-4',
      prompt: 'What is the square root of 1,764? (Hint: 40² = 1,600)',
      options: ['42', '44', '46', '48'],
      correctIndex: 0,
    },
    {
      id: 'c8-5',
      prompt: 'Which bacterium fixes atmospheric nitrogen in the root nodules of leguminous plants?',
      options: ['Salmonella', 'Rhizobium', 'Plasmodium', 'Penicillium'],
      correctIndex: 1,
    },
    {
      id: 'c8-6',
      prompt: 'What is the sum of all exterior angles of any convex polygon?',
      options: ['180°', '270°', '360°', '540°'],
      correctIndex: 2,
    },
  ],
  'class-9': [
    {
      id: 'c9-1',
      prompt: 'If p(x) = x² - 5x + 6, what is the value of p(2)?',
      options: ['0', '2', '4', '-2'],
      correctIndex: 0,
    },
    {
      id: 'c9-2',
      prompt: 'A body of mass 4 kg accelerates at 3 m/s². What net force acts on it?',
      options: ['7 N', '1.33 N', '12 N', '24 N'],
      correctIndex: 2,
    },
    {
      id: 'c9-3',
      prompt: 'Which cell organelle is called the "powerhouse of the cell" because it produces ATP?',
      options: ['Golgi apparatus', 'Mitochondria', 'Lysosome', 'Vacuole'],
      correctIndex: 1,
    },
    {
      id: 'c9-4',
      prompt: 'Which quantity remains constant if an object moves with uniform velocity in a straight line?',
      options: ['Net force = 0 (zero acceleration)', 'Increasing acceleration', 'Increasing weight', 'Changing direction'],
      correctIndex: 0,
    },
    {
      id: 'c9-5',
      prompt: 'What is the maximum number of electrons in the L-shell (n = 2) of an atom?',
      options: ['2', '8', '18', '32'],
      correctIndex: 1,
    },
    {
      id: 'c9-6',
      prompt: 'In the coordinate plane, in which quadrant does the point (-3, 4) lie?',
      options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'],
      correctIndex: 1,
    },
  ],
  'class-10': [
    {
      id: 'c10-1',
      prompt: 'If a quadratic equation ax² + bx + c = 0 has two equal real roots, what is its discriminant D = b² - 4ac?',
      options: ['D > 0', 'D < 0', 'D = 0', 'D = 1'],
      correctIndex: 2,
    },
    {
      id: 'c10-2',
      prompt: 'According to Ohm’s Law, if Voltage = 12 V and Resistance = 4 Ω, what is the electric current I?',
      options: ['48 A', '3 A', '8 A', '0.33 A'],
      correctIndex: 1,
    },
    {
      id: 'c10-3',
      prompt: 'What is the value of sin²(45°) + cos²(45°)?',
      options: ['0', '0.5', '1', '2'],
      correctIndex: 2,
    },
    {
      id: 'c10-4',
      prompt: 'What is the pH value of pure neutral water at 25°C?',
      options: ['0', '5', '7', '14'],
      correctIndex: 2,
    },
    {
      id: 'c10-5',
      prompt: 'Two resistors of 6 Ω and 3 Ω are connected in parallel. What is their equivalent resistance?',
      options: ['9 Ω', '4.5 Ω', '2 Ω', '18 Ω'],
      correctIndex: 2,
    },
    {
      id: 'c10-6',
      prompt: 'In the human heart, which vessels carry oxygenated blood from the lungs back to the left atrium?',
      options: ['Pulmonary veins', 'Pulmonary arteries', 'Vena cava', 'Capillaries only'],
      correctIndex: 0,
    },
  ],
  fresher: [
    {
      id: 'fr-1',
      prompt: 'If all roses are flowers and some flowers fade quickly, which statement is definitely true?',
      options: [
        'All roses fade quickly',
        'Every rose is a flower',
        'No flowers fade quickly',
        'All flowers are roses',
      ],
      correctIndex: 1,
    },
    {
      id: 'fr-2',
      prompt: 'What is the next number in the sequence: 2, 6, 12, 20, 30, __?',
      options: ['36', '40', '42', '44'],
      correctIndex: 2,
    },
    {
      id: 'fr-3',
      prompt: 'Which study technique gives the strongest long-term memory retention?',
      options: [
        'Active recall + daily self-testing',
        'Reading a textbook once without notes',
        'Cramming 1 hour before an exam',
        'Copying text without understanding',
      ],
      correctIndex: 0,
    },
    {
      id: 'fr-4',
      prompt: 'A student scores 45 marks out of 50 in a daily test. What is their percentage?',
      options: ['85%', '88%', '90%', '92%'],
      correctIndex: 2,
    },
    {
      id: 'fr-5',
      prompt: 'When writing an academic or job email, what makes the subject line effective?',
      options: [
        'Leaving the subject blank',
        'Writing a concise 5–8 word summary of the purpose',
        'Writing the entire letter inside the subject line',
        'Using only emojis',
      ],
      correctIndex: 1,
    },
    {
      id: 'fr-6',
      prompt: 'If a project takes 12 hours and you study 1.5 hours each day, how many days will it take?',
      options: ['6 days', '8 days', '9 days', '10 days'],
      correctIndex: 1,
    },
  ],
  intermediate: [
    {
      id: 'int-1',
      prompt: 'A course fee of ₹1,000 is increased by 20% and then discounted by 20%. What is the final price?',
      options: ['₹1,000', '₹960', '₹980', '₹1,040'],
      correctIndex: 1,
    },
    {
      id: 'int-2',
      prompt: 'Which measure of center is LEAST affected by one extremely high outlier value in a dataset?',
      options: ['Mean', 'Median', 'Range', 'Sum'],
      correctIndex: 1,
    },
    {
      id: 'int-3',
      prompt: 'If a script processes 250 records in 5 seconds, how many records can it process in 1 minute at the same rate?',
      options: ['1,500', '2,500', '3,000', '5,000'],
      correctIndex: 2,
    },
    {
      id: 'int-4',
      prompt: 'When debugging a failing module, what is the best first step?',
      options: [
        'Rewrite the entire application from scratch',
        'Reproduce the issue with a minimal test input and isolate the failing step',
        'Ignore the error message and change unrelated files',
        'Delete all logs',
      ],
      correctIndex: 1,
    },
    {
      id: 'int-5',
      prompt: 'Which data structure processes items strictly in First-In, First-Out (FIFO) order?',
      options: ['Stack', 'Queue', 'Binary Tree', 'Hash Set'],
      correctIndex: 1,
    },
    {
      id: 'int-6',
      prompt: 'What does an API status code 401 indicate?',
      options: [
        'Success',
        'Unauthorized / authentication required',
        'Resource created',
        'Internal server crash',
      ],
      correctIndex: 1,
    },
  ],
  professional: [
    {
      id: 'pro-1',
      prompt: 'Why do production engineering teams monitor p95 or p99 latency rather than mean latency alone?',
      options: [
        'Mean latency hides slow tail requests experienced by many real users',
        'Mean latency cannot be calculated for milliseconds',
        'p99 is always smaller than the median',
        'Monitoring averages violates HTTP specs',
      ],
      correctIndex: 0,
    },
    {
      id: 'pro-2',
      prompt: 'What makes a network mutation endpoint idempotent?',
      options: [
        'It only accepts GET requests',
        'Repeating the same request multiple times produces the same server state as executing it once',
        'It disables retries completely',
        'It caches responses forever',
      ],
      correctIndex: 1,
    },
    {
      id: 'pro-3',
      prompt: 'Which strategy prevents thousands of clients from retrying simultaneously after a brief outage?',
      options: [
        'Immediate zero-delay retry loop',
        'Exponential backoff with randomized jitter',
        'Disabling timeouts',
        'Doubling payload size on retry',
      ],
      correctIndex: 1,
    },
    {
      id: 'pro-4',
      prompt: 'In database access design, why is least-privilege authorization enforced server-side or via security rules?',
      options: [
        'Client UI checks can be bypassed by calling the backend API directly',
        'Client browsers do not support JSON',
        'Server rules make CSS load faster',
        'It removes the need for authentication',
      ],
      correctIndex: 0,
    },
    {
      id: 'pro-5',
      prompt: 'What is the primary purpose of an Architecture Decision Record (ADR)?',
      options: [
        'To capture the context, options considered, trade-offs, and rationale behind a technical decision',
        'To replace unit tests',
        'To store database passwords',
        'To auto-format TypeScript files',
      ],
      correctIndex: 0,
    },
    {
      id: 'pro-6',
      prompt: 'When scaling a read-heavy endpoint, what is a key challenge introduced by adding a cache layer?',
      options: [
        'Cache invalidation and stale read consistency',
        'SQL syntax becomes invalid',
        'TLS certificates stop working',
        'CPU clock speed decreases',
      ],
      correctIndex: 0,
    },
  ],
  'adult-science': [
    {
      id: 'ad-1',
      prompt: 'प्रेशर कुकर में दाल खुले पतीले से जल्दी क्यों गल जाती है?',
      options: [
        'फंसी भाप से दबाव और गर्मी 100°C से ऊपर चली जाती है',
        'कुकर के अंदर पानी ठंडा हो जाता है',
        'कुकर का रंग चमकदार होता है',
        'हवा दाल को तोड़ देती है',
      ],
      correctIndex: 0,
    },
    {
      id: 'ad-2',
      prompt: 'साबुन तेल और चिकनाई के दाग को पानी में कैसे छुड़ाता है?',
      options: [
        'तेल को चारों तरफ से घेरकर पानी के साथ बहा ले जाता है',
        'दाग को छिपा देता है',
        'कपड़े को गरम कर देता है',
        'तेल को मीठा बना देता है',
      ],
      correctIndex: 0,
    },
    {
      id: 'ad-3',
      prompt: 'बिजली बोर्ड में MCB स्विच अचानक अपने आप क्यों गिर जाता है?',
      options: [
        'ज्यादा लोड या शॉर्ट-सर्किट होने पर घर व जान की सुरक्षा करने के लिए',
        'बल्ब को तेज करने के लिए',
        'बिजली बिल बढ़ाने के लिए',
        'पंखे की हवा रोकने के लिए',
      ],
      correctIndex: 0,
    },
    {
      id: 'ad-4',
      prompt: 'हमें रोज़ 7–8 घंटे की अच्छी नींद क्यों ज़रूरी है?',
      options: [
        'सोते समय दिमाग यादें संभालता है और शरीर की मरम्मत करता है',
        'आँखों का रंग बदलने के लिए',
        'दाँत तेज़ करने के लिए',
        'बिना नींद भूख खत्म हो जाती है',
      ],
      correctIndex: 0,
    },
    {
      id: 'ad-5',
      prompt: 'गरमी के मौसम में मटके का पानी बिना फ्रिज के ठंडा कैसे रहता है?',
      options: [
        'छोटे छेदों से रिसता पानी भाप बनकर उड़ते हुए अंदर की गर्मी ले जाता है',
        'मिट्टी अंदर बर्फ बनाती है',
        'मटका बिजली खींचता है',
        'पानी जम जाता है',
      ],
      correctIndex: 0,
    },
    {
      id: 'ad-6',
      prompt: 'चाँद हर दिन अलग आकार का क्यों दिखाई देता है?',
      options: [
        'चाँद हमेशा पूरा गोल है, बस सूरज से चमका हुआ हिस्सा अलग कोण से दिखता है',
        'चाँद हर हफ्ते टूटकर छोटा हो जाता है',
        'बादल चाँद को खा जाते हैं',
        'चाँद अपना आकार बदलता रहता है',
      ],
      correctIndex: 0,
    },
  ],
};

export function getTodayDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getAutoUpdatedSyllabusMeta(
  grade: GradeLevel,
  dateKey: string = getTodayDateKey()
): {
  dateKey: string;
  revisionLabel: string;
  dailyFocusTopic: string;
} {
  const resolvedGrade: Exclude<GradeLevel, 'all'> =
    grade === 'all' ? 'class-10' : grade;
  if (isBackupGradeLevel(resolvedGrade)) {
    return {
      dateKey,
      revisionLabel: 'Backup Track · Study Guide',
      dailyFocusTopic: 'Self-paced foundational study guide and module assessment practice',
    };
  }
  const matchingLessons = CLASS_STARTER_LESSONS.filter((lesson) => {
    const course = CLASS_STARTER_COURSES.find(
      (c) => c.courseId === lesson.courseId
    );
    return course?.gradeLevel === resolvedGrade;
  });
  const seed = dateKey
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const allTopics = matchingLessons.flatMap((l) => l.keyTopics);
  const dailyFocusTopic =
    allTopics.length > 0
      ? allTopics[seed % allTopics.length]
      : 'Core syllabus revision and 80%+ module test practice';

  if (isAdultScienceGradeLevel(resolvedGrade)) {
    return {
      dateKey,
      revisionLabel: `Adult Simple Science (Hindi / Hinglish) · ${dateKey}`,
      dailyFocusTopic:
        'रोज़मर्रा का सरल विज्ञान: शरीर, रसोई, बिजली व प्रकृति — कार्टून एनीमेशन और आसान उदाहरणों के साथ',
    };
  }

  return {
    dateKey,
    revisionLabel: `Class 1–10 Animated Syllabus · ${dateKey}`,
    dailyFocusTopic,
  };
}

export function getDailyAssessmentForGrade(
  grade: GradeLevel,
  dateKey: string = getTodayDateKey()
): ClassAssessmentRecord {
  const resolvedGrade: Exclude<GradeLevel, 'all'> =
    grade === 'all' ? 'class-10' : grade;
  const bank = DAILY_QUESTION_BANKS[resolvedGrade] || DAILY_QUESTION_BANKS.fresher;

  // Deterministically rotate 5 questions based on the date so each day feels fresh
  const numericSeed = dateKey
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const startOffset = bank.length > 5 ? numericSeed % bank.length : 0;

  const picked: AssessmentQuestionItem[] = [];
  for (let i = 0; i < Math.min(5, bank.length); i += 1) {
    picked.push(bank[(startOffset + i) % bank.length]);
  }

  const label = formatGradeLevelLabel(resolvedGrade);
  return {
    assessmentId: `daily_${resolvedGrade}_${dateKey}`,
    title: `${label} Daily Basis Assessment (${dateKey})`,
    description: `Today's 5-question daily practice test tailored for ${label} learners. Complete daily tests to track your mastery and earn Achievement Badges.`,
    gradeLevel: resolvedGrade,
    frequency: 'daily',
    scheduledDate: dateKey,
    passingScorePct: 80,
    questions: picked,
    isPublished: true,
    isBuiltInDaily: true,
  };
}
