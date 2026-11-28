import {
  AssessmentQuestionItem,
  ClassAssessmentRecord,
  CourseLesson,
  CourseRecord,
  formatGradeLevelLabel,
  GradeLevel,
} from '../types/course';

export const CLASS_STARTER_COURSES: CourseRecord[] = [
  {
    courseId: 'class-1-foundations',
    title: 'Class 1 Foundations: Numbers, Phonics & Nature',
    track: 'Class 1 Core Subjects',
    gradeLevel: 'class-1',
    description:
      'Counting 1–100, addition & subtraction basics, English vowels & sentences, and living things around us.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'class-2-foundations',
    title: 'Class 2 Explorer: Arithmetic, Grammar & Seasons',
    track: 'Class 2 Core Subjects',
    gradeLevel: 'class-2',
    description:
      'Two-digit arithmetic, telling time, nouns & verbs, and weather & healthy habits.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'class-3-foundations',
    title: 'Class 3 Discovery: Multiplication, Plants & Maps',
    track: 'Class 3 Core Subjects',
    gradeLevel: 'class-3',
    description:
      'Multiplication tables, introductory fractions, plant parts & photosynthesis basics, and directions.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'class-4-foundations',
    title: 'Class 4 Core: Fractions, Matter & Indian Heritage',
    track: 'Class 4 Core Subjects',
    gradeLevel: 'class-4',
    description:
      'Fractions & perimeter, solids-liquids-gases, digestive system basics, and reading comprehension.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'class-5-foundations',
    title: 'Class 5 Mastery: Decimals, Solar System & Essay Skills',
    track: 'Class 5 Core Subjects',
    gradeLevel: 'class-5',
    description:
      'Decimals, percentages, planetary orbits, force & simple machines, and structured writing.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'class-6-foundations',
    title: 'Class 6 Bridge: Ratios, Basic Algebra & Electricity',
    track: 'Class 6 Maths & Science',
    gradeLevel: 'class-6',
    description:
      'Ratios, proportions, variables, electric circuits & magnets, and ancient civilizations.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'class-7-foundations',
    title: 'Class 7 Accelerator: Integers, Heat, Light & Civics',
    track: 'Class 7 Maths & Science',
    gradeLevel: 'class-7',
    description:
      'Integers & linear expressions, heat transfer, reflection & acids/bases, and civic governance.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'class-8-foundations',
    title: 'Class 8 Scholars: Equations, Force & Microorganisms',
    track: 'Class 8 Maths & Science',
    gradeLevel: 'class-8',
    description:
      'Linear equations, squares & cubes, force & pressure, crop science, and microorganisms.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'class-9-foundations',
    title: 'Class 9 Foundation: Polynomials, Motion & Atoms',
    track: 'Class 9 High School',
    gradeLevel: 'class-9',
    description:
      'Polynomials, coordinate geometry, Newton’s laws of motion, atomic structure, and cell biology.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'class-10-boards',
    title: 'Class 10 Board Prep: Quadratics, Reactions & Electricity',
    track: 'Class 10 Board Exam Track',
    gradeLevel: 'class-10',
    description:
      'Quadratic equations, trigonometry, chemical equations, Ohm’s law & optics, and life processes.',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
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
];

export const CLASS_STARTER_LESSONS: CourseLesson[] = [
  {
    id: 'starter-class-1-core',
    courseId: 'class-1-foundations',
    order: 1,
    title: 'Class 1: Numbers 1–100, Vowels & Living Things',
    subtitle: 'Foundational counting, alphabet sounds, and plants/animals around us',
    durationLabel: 'Class 1 · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 1 Core Foundation covering single-digit addition, place value tens/ones, 5 English vowels (A, E, I, O, U), and needs of living things.',
    keyTopics: [
      'Counting forward and backward from 1 to 100 and comparing bigger vs smaller numbers',
      'Single-digit addition and subtraction using everyday objects',
      'Five vowels (A, E, I, O, U) and forming 3-letter CVC words',
      'Living vs non-living things and why plants need sunlight and water',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-2-core',
    courseId: 'class-2-foundations',
    order: 1,
    title: 'Class 2: Two-Digit Sums, Clock Reading & Grammar',
    subtitle: 'Carry-over addition, telling hours & half-hours, and naming/action words',
    durationLabel: 'Class 2 · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 2 Explorer module on 2-digit addition with carry, reading analog clocks, nouns and verbs, and the four seasons.',
    keyTopics: [
      'Adding and subtracting 2-digit numbers with place value (Tens and Ones)',
      'Reading hour hand and minute hand on an analog clock',
      'Identifying nouns (person, place, thing) and verbs (action words)',
      'Healthy habits, balanced food, and seasonal weather patterns',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-3-core',
    courseId: 'class-3-foundations',
    order: 1,
    title: 'Class 3: Multiplication, Fractions & Plant Science',
    subtitle: 'Times tables 2–12, halves/quarters, and how leaves make food',
    durationLabel: 'Class 3 · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 3 Discovery covering multiplication as repeated addition, unit fractions, plant parts (root, stem, leaf), and compass directions.',
    keyTopics: [
      'Multiplication as repeated addition and division as equal sharing',
      'Understanding 1/2, 1/3, and 1/4 of a whole shape',
      'Functions of roots, stems, leaves, and flowers in green plants',
      'Four cardinal directions (North, South, East, West) on simple maps',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-4-core',
    courseId: 'class-4-foundations',
    order: 1,
    title: 'Class 4: Fractions, Perimeter & States of Matter',
    subtitle: 'Equivalent fractions, rectangle perimeter, and solids, liquids & gases',
    durationLabel: 'Class 4 · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 4 Core curriculum on equivalent fractions, perimeter of squares/rectangles, states of matter, and clean water conservation.',
    keyTopics: [
      'Comparing and adding like fractions and finding perimeter of polygons',
      'Properties of solids (fixed shape), liquids (fixed volume), and gases',
      'Human digestive system: mouth, stomach, and nutrient absorption',
      'Writing clear paragraphs with topic sentences and punctuation',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-5-core',
    courseId: 'class-5-foundations',
    order: 1,
    title: 'Class 5: Decimals, Area & Our Solar System',
    subtitle: 'Tenths/hundredths, area of rectangles, and the 8 planets',
    durationLabel: 'Class 5 · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 5 Mastery module covering decimal place value, area vs perimeter, planets orbiting the Sun, and simple machines.',
    keyTopics: [
      'Converting fractions to decimals and computing area = length × breadth',
      'Order of the 8 planets around the Sun and Earth’s rotation vs revolution',
      'Simple machines: lever, pulley, inclined plane, and wheel-and-axle',
      'Active comprehension and structured short essay writing',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-6-core',
    courseId: 'class-6-foundations',
    order: 1,
    title: 'Class 6: Ratios, Algebraic Expressions & Electric Circuits',
    subtitle: 'Proportional reasoning, using variables, and open/closed circuits',
    durationLabel: 'Class 6 · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 6 Maths & Science covering ratio simplification, variables in algebra, conductors vs insulators, and magnetic poles.',
    keyTopics: [
      'Writing and simplifying ratios (a:b) and solving unitary method problems',
      'Representing unknown numbers with variables like x and y',
      'Closed electric circuits, conductors vs insulators, and magnet attraction/repulsion',
      'Early river valley civilizations and civic life in India',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-7-core',
    courseId: 'class-7-foundations',
    order: 1,
    title: 'Class 7: Integers, Heat Transfer & Acids/Bases',
    subtitle: 'Negative numbers, conduction/convection/radiation, and litmus tests',
    durationLabel: 'Class 7 · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 7 Accelerator on integer arithmetic, heat transfer modes, acids/bases/indicators, and reflection in plane mirrors.',
    keyTopics: [
      'Multiplying and dividing positive and negative integers accurately',
      'Heat transfer by conduction (solids), convection (fluids), and radiation',
      'Testing acids and bases using litmus paper and neutralization reactions',
      'State government roles and fundamental citizen responsibilities',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-8-core',
    courseId: 'class-8-foundations',
    order: 1,
    title: 'Class 8: Linear Equations, Force/Pressure & Microbes',
    subtitle: 'Solving one-variable equations, P = F/A, and useful vs harmful microbes',
    durationLabel: 'Class 8 · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 8 Scholars module on linear equations in one variable, pressure = Force / Area, friction, and nitrogen-fixing bacteria.',
    keyTopics: [
      'Solving linear equations (ax + b = c) and word problems with percentages',
      'Force, friction, and why Pressure = Force / Area in liquids and gases',
      'Role of microorganisms in fermentation, vaccines, and nitrogen fixation',
      'Understanding the Indian Constitution and judicial independence',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-9-core',
    courseId: 'class-9-foundations',
    order: 1,
    title: 'Class 9: Polynomials, Newton’s Laws & Cell Structure',
    subtitle: 'Factoring polynomials, v = u + at, F = ma, and eukaryotic organelles',
    durationLabel: 'Class 9 · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 9 Foundation on algebraic identities, equations of uniform acceleration motion, inertia, atomic number vs mass number, and mitochondria.',
    keyTopics: [
      'Degree of polynomials, remainder theorem, and algebraic identities',
      'Three equations of motion and Newton’s First, Second (F = ma), and Third Laws',
      'Mole concept, Bohr atomic shells, and protons/neutrons/electrons',
      'Cell organelles: nucleus, mitochondria (ATP), ribosomes, and plant cell wall',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-10-core',
    courseId: 'class-10-boards',
    order: 1,
    title: 'Class 10 Board Prep: Quadratics, Trigonometry & Ohm’s Law',
    subtitle: 'Discriminant b² - 4ac, sin²θ + cos²θ = 1, V = IR, and redox reactions',
    durationLabel: 'Class 10 · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 10 Board Prep covering quadratic formula, trigonometric identities, Ohm’s Law V = I*R, series/parallel resistors, and balanced chemical equations.',
    keyTopics: [
      'Quadratic formula x = (-b ± √(b² - 4ac)) / 2a and nature of roots',
      'Trigonometric ratios (sin, cos, tan) and heights & distances applications',
      'Ohm’s Law (V = IR), series vs parallel resistance, and mirror/lens formulas',
      'Balancing chemical equations, pH scale (0–14), and cellular respiration',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-fresher-core',
    courseId: 'fresher-starter',
    order: 1,
    title: 'Fresher Orientation: Logical Reasoning & Study Systems',
    subtitle: 'Structured problem-solving, active recall notes, and digital career readiness',
    durationLabel: 'Fresher · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Fresher orientation covering analytical logic patterns, Cornell/active-recall study methods, clear written communication, and foundational problem solving.',
    keyTopics: [
      'Breaking complex problems into smaller testable steps using logical reasoning',
      'Active recall study notes and daily practice assessments for steady growth',
      'Clear professional email and project communication fundamentals',
      'Building consistent daily study schedules and tracking milestone mastery',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-intermediate-core',
    courseId: 'intermediate-backup',
    order: 1,
    title: 'Intermediate Backup: Applied Logic & Quantitative Bridge',
    subtitle: 'Percentage swings, structured problem decomposition, and scientific method',
    durationLabel: 'Intermediate · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Intermediate backup module reinforcing percentage ratios, hypothesis testing, algorithmic thinking, and concise technical documentation.',
    keyTopics: [
      'Compound percentage change, ratio scaling, and rate problems',
      'Breaking real-world workflows into verifiable inputs and outputs',
      'Reading data tables and spotting misleading averages vs medians',
      'Documenting assumptions and edge cases cleanly before implementation',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-professional-core',
    courseId: 'professional-backup',
    order: 1,
    title: 'Professional Backup: Reliability, Scalability & Engineering Trade-offs',
    subtitle: 'Latency budgets, fault isolation, and clear architectural review',
    durationLabel: 'Professional · Study Guide',
    videoUrl: '',
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Professional backup refresher covering p95 latency budgets, idempotency, caching invalidation trade-offs, and crisp architecture decision records.',
    keyTopics: [
      'Measuring p95/p99 tail latency instead of relying on average response time',
      'Designing idempotent retries with exponential backoff and jitter',
      'Balancing consistency vs availability in distributed data stores',
      'Writing concise Architecture Decision Records (ADRs) for engineering teams',
    ],
    personalNotes: '',
    completed: false,
  },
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
};

export function getTodayDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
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
