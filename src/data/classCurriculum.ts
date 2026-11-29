import {
  AssessmentQuestionItem,
  ClassAssessmentRecord,
  CourseLesson,
  CourseRecord,
  formatGradeLevelLabel,
  GradeLevel,
} from '../types/course';
import { DEFAULT_ANIMATED_VIDEO_URL } from './initialCourse';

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
  // Class 1 (3 Modules)
  {
    id: 'starter-class-1-core',
    courseId: 'class-1-foundations',
    order: 1,
    title: 'Class 1 Maths: Numbers 1–100 & Single-Digit Arithmetic',
    subtitle: 'Forward/backward counting, tens & ones place value, addition & subtraction',
    durationLabel: 'Class 1 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 1 Mathematics module covering counting from 1 to 100, comparing bigger and smaller numbers, tens/ones blocks, and single-digit addition and subtraction.',
    keyTopics: [
      'Counting forward and backward from 1 to 100 and number ordering',
      'Place value basics: grouping objects into Tens and Ones',
      'Single-digit addition and subtraction using visual number lines',
      'Recognizing basic shapes: circle, square, triangle, and rectangle',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-1-english',
    courseId: 'class-1-foundations',
    order: 2,
    title: 'Class 1 English: Vowels, Phonics & 3-Letter Words',
    subtitle: 'Five vowels (A, E, I, O, U), consonant blends, and simple reading sentences',
    durationLabel: 'Class 1 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 1 English Phonics module introducing the 5 English vowels, short vowel sounds, 3-letter CVC words, and forming neat short sentences with capital letters and full stops.',
    keyTopics: [
      'Identifying the five vowels (A, E, I, O, U) and 21 consonants',
      'Building 3-letter CVC words like cat, pen, pin, box, and sun',
      'Using "a" and "an" correctly before singular naming words',
      'Starting sentences with a capital letter and ending with a full stop',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-1-evs',
    courseId: 'class-1-foundations',
    order: 3,
    title: 'Class 1 EVS: Living Things, Plants & Our Surroundings',
    subtitle: 'Living vs non-living things, plant needs, animals, and clean daily habits',
    durationLabel: 'Class 1 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 1 Environmental Studies covering living vs non-living things, how plants need sunlight and water to grow, domestic and wild animals, and staying clean and healthy.',
    keyTopics: [
      'Difference between living things (grow, breathe) and non-living things',
      'Why green plants need sunlight, air, soil, and water to grow',
      'Animal homes, legs count, and foods animals eat',
      'Personal hygiene, brushing teeth, and keeping classrooms clean',
    ],
    personalNotes: '',
    completed: false,
  },

  // Class 2 (3 Modules)
  {
    id: 'starter-class-2-core',
    courseId: 'class-2-foundations',
    order: 1,
    title: 'Class 2 Maths: Two-Digit Sums, Borrowing & Shapes',
    subtitle: 'Carry-over addition, subtraction with borrowing, and 2D/3D patterns',
    durationLabel: 'Class 2 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 2 Mathematics covering two-digit addition with carry-over, subtraction with regrouping, skip counting by 2s, 5s, and 10s, and flat vs solid shapes.',
    keyTopics: [
      'Adding and subtracting 2-digit numbers using Tens and Ones columns',
      'Skip counting in 2s, 5s, and 10s up to 200',
      'Even and odd numbers and comparing three-digit numbers',
      'Identifying sides and corners of triangles, squares, and cubes',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-2-english',
    courseId: 'class-2-foundations',
    order: 2,
    title: 'Class 2 English: Nouns, Verbs & Clear Sentences',
    subtitle: 'Naming words, action words, singular/plural, and describing words',
    durationLabel: 'Class 2 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 2 English Grammar focusing on nouns (person, place, animal, thing), action verbs, simple describing adjectives, and forming singular and plural nouns.',
    keyTopics: [
      'Identifying nouns for people, places, animals, and everyday objects',
      'Spotting action words (verbs) like runs, writes, and jumps in sentences',
      'Describing words (adjectives) for colour, size, and number',
      'Converting singular nouns to plurals using -s and -es',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-2-evs',
    courseId: 'class-2-foundations',
    order: 3,
    title: 'Class 2 EVS: Telling Time, Seasons & Healthy Habits',
    subtitle: 'Reading analog clocks, calendar months, Indian seasons, and balanced meals',
    durationLabel: 'Class 2 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 2 EVS & Life Skills covering reading hours and 60-minute intervals on a clock, days of the week, Summer/Monsoon/Winter seasons, and nutritious food groups.',
    keyTopics: [
      'Reading hour hand and minute hand on an analog clock (60 minutes = 1 hour)',
      'Days of the week, months of the year, and leap year basics',
      'Seasonal weather changes: Summer, Monsoon, Winter, and Spring',
      'Balanced meals, clean drinking water, and road safety rules',
    ],
    personalNotes: '',
    completed: false,
  },

  // Class 3 (3 Modules)
  {
    id: 'starter-class-3-core',
    courseId: 'class-3-foundations',
    order: 1,
    title: 'Class 3 Maths: Multiplication, Division & Unit Fractions',
    subtitle: 'Times tables 2–12, equal sharing division, and halves/quarters',
    durationLabel: 'Class 3 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 3 Mathematics module teaching multiplication as repeated addition, division as equal grouping, and understanding unit fractions like 1/2, 1/3, and 1/4.',
    keyTopics: [
      'Mastering multiplication tables 2 to 12 as repeated addition',
      'Solving division problems using equal groups and remainder checks',
      'Understanding numerator and denominator in 1/2, 1/3, and 1/4',
      'Measuring length in centimetres/metres and weight in grams/kilograms',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-3-science',
    courseId: 'class-3-foundations',
    order: 2,
    title: 'Class 3 Science: Plant Parts, Leaves & Animal Habitats',
    subtitle: 'How roots, stems, leaves, and seeds work together in nature',
    durationLabel: 'Class 3 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 3 Science covering root water absorption, stem transport, how green leaves make food using sunlight, seed germination, and herbivore/carnivore/omnivore diets.',
    keyTopics: [
      'Roots absorbing water & minerals and anchoring plants in soil',
      'Stems carrying water upward and green leaves making plant food',
      'Parts of a flower and how seeds germinate into baby plants',
      'Animal feeding habits: herbivores, carnivores, and omnivores',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-3-english',
    courseId: 'class-3-foundations',
    order: 3,
    title: 'Class 3 English & Social: Grammar, Plurals & Directions',
    subtitle: 'Irregular plurals, pronouns, cardinal directions (N/S/E/W), and simple maps',
    durationLabel: 'Class 3 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 3 Language & Social Studies covering irregular plurals like child/children, pronouns, reading simple neighbourhood maps, and locating North, South, East, and West.',
    keyTopics: [
      'Irregular plurals (child → children, tooth → teeth) and pronouns',
      'Past, present, and future verb forms in short everyday sentences',
      'Finding North, South, East, and West using the rising Sun',
      'Reading map symbols, landmarks, and community helper roles',
    ],
    personalNotes: '',
    completed: false,
  },

  // Class 4 (3 Modules)
  {
    id: 'starter-class-4-core',
    courseId: 'class-4-foundations',
    order: 1,
    title: 'Class 4 Maths: Equivalent Fractions, Division & Perimeter',
    subtitle: 'Adding like fractions, factors/multiples, and rectangle/square perimeter',
    durationLabel: 'Class 4 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 4 Mathematics on equivalent and like fractions, long division by 1-digit and 2-digit numbers, factors and multiples, and computing perimeter of squares and rectangles.',
    keyTopics: [
      'Finding equivalent fractions and adding/subtracting like fractions',
      'Long division (such as 144 ÷ 12) and checking with multiplication',
      'Factors, multiples, and prime vs composite numbers up to 50',
      'Calculating perimeter of squares (4 × side) and rectangles',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-4-science',
    courseId: 'class-4-foundations',
    order: 2,
    title: 'Class 4 Science: States of Matter, Breathing & Digestion',
    subtitle: 'Solids, liquids & gases, water cycle, heart & lungs, and digestion',
    durationLabel: 'Class 4 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 4 Science covering properties of solids, liquids, and gases, evaporation and condensation in the water cycle, oxygen breathing, blood circulation, and digestion.',
    keyTopics: [
      'Solids (fixed shape), liquids (fixed volume, flow), and gases (expand freely)',
      'Human heart pumping blood and lungs taking in oxygen',
      'Human digestive path: mouth, food pipe, stomach, and intestines',
      'Water cycle stages: evaporation, condensation, and precipitation',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-4-english',
    courseId: 'class-4-foundations',
    order: 3,
    title: 'Class 4 English & Heritage: Paragraphs & Indian Geography',
    subtitle: 'Structured paragraph writing, comprehension, and rivers & landforms of India',
    durationLabel: 'Class 4 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 4 English & Heritage combining clear paragraph writing, reading comprehension skills, and India’s major mountains, plains, rivers, and cultural diversity.',
    keyTopics: [
      'Writing well-structured paragraphs with topic sentences and punctuation',
      'Reading passages and answering inference questions accurately',
      'Major landforms of India: Himalayas, Northern Plains, and Coastal Plains',
      'Protecting forests, clean rivers, and local heritage monuments',
    ],
    personalNotes: '',
    completed: false,
  },

  // Class 5 (3 Modules)
  {
    id: 'starter-class-5-core',
    courseId: 'class-5-foundations',
    order: 1,
    title: 'Class 5 Maths: Decimals, Percentages & Area vs Perimeter',
    subtitle: 'Fraction-to-decimal conversion, percentage basics, and area = length × breadth',
    durationLabel: 'Class 5 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 5 Mathematics covering tenths/hundredths decimals, converting fractions like 3/4 to 0.75, calculating percentages (25% of 200), and computing area vs perimeter.',
    keyTopics: [
      'Decimal place value (tenths, hundredths) and fraction conversion',
      'Calculating percentages of quantities and simple profit/loss',
      'Computing area of rectangles (length × breadth) and squares',
      'Types of angles: acute, right (90°), obtuse, and straight angles',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-5-science',
    courseId: 'class-5-foundations',
    order: 2,
    title: 'Class 5 Science: Solar System, Earth’s Motion & Machines',
    subtitle: 'The 8 planets, rotation vs revolution, and 6 simple machines',
    durationLabel: 'Class 5 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 5 Science exploring the 8 planets of the Solar System, Earth’s 24-hour rotation vs 365-day revolution, lunar phases, and simple machines like levers and pulleys.',
    keyTopics: [
      'Order and features of the 8 planets orbiting the Sun (including Mars)',
      'Earth’s 24-hour rotation (day/night) vs 365-day revolution (seasons)',
      'Simple machines: lever, pulley, inclined plane, wedge, screw, wheel-and-axle',
      'Skeleton, joints, and nervous system reflex actions',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-5-english',
    courseId: 'class-5-foundations',
    order: 3,
    title: 'Class 5 English & Logic: Essay Skills & Data Charts',
    subtitle: 'Short essay organization, prepositions/conjunctions, and reading bar graphs',
    durationLabel: 'Class 5 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 5 Language & Reasoning covering structured 3-paragraph essays, conjunctions and prepositions, synonyms/antonyms, and interpreting tally and bar charts.',
    keyTopics: [
      'Planning introduction, body, and conclusion in short essays',
      'Using conjunctions (and, but, because) and prepositions accurately',
      'Vocabulary building with prefixes, suffixes, and synonyms',
      'Reading bar charts and pictorial data tables cleanly',
    ],
    personalNotes: '',
    completed: false,
  },

  // Class 6 (3 Modules)
  {
    id: 'starter-class-6-core',
    courseId: 'class-6-foundations',
    order: 1,
    title: 'Class 6 Maths: Ratios, LCM/HCF & Algebraic Variables',
    subtitle: 'Ratio simplification, unitary method, LCM/HCF, and expressions with x & y',
    durationLabel: 'Class 6 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 6 Mathematics introducing ratio simplification (18:24 = 3:4), unitary method problems, LCM & HCF of whole numbers, and solving basic equations like 5x = 35.',
    keyTopics: [
      'Writing and simplifying ratios (a:b) and solving unitary method problems',
      'Prime factorization to find LCM and HCF of two numbers',
      'Representing unknown numbers with algebraic variables (x, y)',
      'Symmetry, line segments, and basic geometric constructions',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-6-science',
    courseId: 'class-6-foundations',
    order: 2,
    title: 'Class 6 Science: Electric Circuits, Magnets & Nutrition',
    subtitle: 'Conductors vs insulators, magnetic poles, and essential vitamins',
    durationLabel: 'Class 6 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 6 Science covering closed electric circuits, copper conductors vs rubber insulators, attraction/repulsion of magnetic poles, and nutrients/vitamins like Vitamin C.',
    keyTopics: [
      'Open vs closed electric circuits, cells, switches, and bulbs',
      'Conductors (copper, aluminum) vs insulators (rubber, dry wood)',
      'Magnetic poles: like poles repel (N–N), opposite poles attract (N–S)',
      'Balanced diet, carbohydrates, proteins, and vitamin deficiency diseases',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-6-social',
    courseId: 'class-6-foundations',
    order: 3,
    title: 'Class 6 Social & Computing: Ancient Civilizations & Logic',
    subtitle: 'Indus Valley cities, local Panchayati Raj governance, and binary/digital basics',
    durationLabel: 'Class 6 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 6 Social Studies & Digital Literacy exploring early river valley civilizations (Harappa/Mohenjo-daro), rural and urban local governance, and step-by-step computer logic.',
    keyTopics: [
      'Town planning and trade in the Indus Valley Civilization',
      'Latitudes, longitudes, and Earth’s time zones',
      'Panchayati Raj and municipal local governance in India',
      'Input–Process–Output model and basic flowchart logic',
    ],
    personalNotes: '',
    completed: false,
  },

  // Class 7 (3 Modules)
  {
    id: 'starter-class-7-core',
    courseId: 'class-7-foundations',
    order: 1,
    title: 'Class 7 Maths: Integers, Triangles & Linear Expressions',
    subtitle: 'Positive/negative integer rules, angle-sum 180°, and algebraic expressions',
    durationLabel: 'Class 7 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 7 Mathematics covering multiplication/division of negative integers, angle-sum property of triangles (180°), congruence criteria, and simplifying algebraic expressions.',
    keyTopics: [
      'Sign rules for multiplying and dividing negative and positive integers',
      'Triangle angle-sum property (A + B + C = 180°) and exterior angles',
      'Simple interest, profit/loss percentages, and rational numbers',
      'Collecting like terms and evaluating algebraic expressions',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-7-science',
    courseId: 'class-7-foundations',
    order: 2,
    title: 'Class 7 Science: Heat Transfer, Acids/Bases & Light',
    subtitle: 'Conduction, convection, radiation, litmus indicators, and plane mirror images',
    durationLabel: 'Class 7 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 7 Science covering heat transfer via conduction, convection, and radiation from the Sun, testing acids and bases with litmus paper, and reflection in plane mirrors.',
    keyTopics: [
      'Conduction in solids, convection in liquids/gases, and radiation in vacuum',
      'Testing acids (blue litmus → red) and bases (red litmus → blue)',
      'Neutralization reactions and everyday physical vs chemical changes',
      'Plane mirror image properties: erect, virtual, and laterally inverted',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-7-civics',
    courseId: 'class-7-foundations',
    order: 3,
    title: 'Class 7 Motion & Civics: Speed Graphs & State Governance',
    subtitle: 'Distance-time graphs (Speed = Distance / Time) and state democracy roles',
    durationLabel: 'Class 7 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 7 Applied Science & Civics teaching speed = distance / time calculations, uniform vs non-uniform motion graphs, and how state legislatures and media work in democracy.',
    keyTopics: [
      'Calculating average speed = total distance ÷ total time (km/h & m/s)',
      'Plotting and reading distance-time motion graphs',
      'How state legislative assemblies make laws and manage public health',
      'Role of responsible media and equality in a democracy',
    ],
    personalNotes: '',
    completed: false,
  },

  // Class 8 (3 Modules)
  {
    id: 'starter-class-8-core',
    courseId: 'class-8-foundations',
    order: 1,
    title: 'Class 8 Maths: Linear Equations, Roots & Polygons',
    subtitle: 'Solving ax + b = cx + d, squares/square roots, and polygon exterior angles',
    durationLabel: 'Class 8 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 8 Mathematics covering linear equations in one variable, finding squares and square roots (such as √1764 = 42), compound interest, and exterior angle sum = 360°.',
    keyTopics: [
      'Solving linear equations (3x - 7 = 2x + 5) and word problems',
      'Squares, cubes, and prime-factorization / division square roots',
      'Sum of exterior angles of any convex polygon = 360°',
      'Compound interest formula and algebraic factorization identities',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-8-science',
    courseId: 'class-8-foundations',
    order: 2,
    title: 'Class 8 Science: Force, Pressure (P = F/A) & Microbes',
    subtitle: 'Pascals pressure unit, friction, Lactobacillus, and Rhizobium nitrogen fixation',
    durationLabel: 'Class 8 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 8 Science on Force and Pressure (SI unit Pascal = N/m²), fluid and atmospheric pressure, helpful microorganisms (Lactobacillus & Rhizobium), and vaccines.',
    keyTopics: [
      'Calculating Pressure = Force / Area and understanding the Pascal unit',
      'Static, sliding, and rolling friction and methods to reduce wear',
      'Helpful microbes: Lactobacillus in curd and Rhizobium nitrogen fixation',
      'Sound wave amplitude (loudness) vs frequency (pitch in Hertz)',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-8-civics',
    courseId: 'class-8-foundations',
    order: 3,
    title: 'Class 8 Applied & Civics: Crop Science & Constitution',
    subtitle: 'Kharif/Rabi agriculture, conservation, and Indian Constitution & Judiciary',
    durationLabel: 'Class 8 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 8 Agriculture & Civics covering Kharif and Rabi crops, modern irrigation (drip & sprinkler), biodiversity conservation, Fundamental Rights, and judicial independence.',
    keyTopics: [
      'Kharif vs Rabi crops, soil preparation, and water-saving drip irrigation',
      'Fossil fuels conservation and preventing air/water pollution',
      'Key features of the Indian Constitution and Fundamental Rights',
      'Role of an independent judiciary and Parliament in lawmaking',
    ],
    personalNotes: '',
    completed: false,
  },

  // Class 9 (3 Modules)
  {
    id: 'starter-class-9-core',
    courseId: 'class-9-foundations',
    order: 1,
    title: 'Class 9 Maths: Polynomials, Coordinate Plane & Geometry',
    subtitle: 'Evaluating p(x), remainder theorem, quadrants, and Heron’s formula',
    durationLabel: 'Class 9 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 9 Mathematics covering degree and zeros of polynomials p(x), factor & remainder theorems, plotting points across Cartesian Quadrants I–IV, and triangle congruence.',
    keyTopics: [
      'Evaluating polynomials p(x), finding zeros, and Factor Theorem',
      'Algebraic identities: (x + y)², (x - y)², x² - y², and (x + y)³',
      'Cartesian coordinate quadrants: (+,+), (-,+), (-,-), (+,-)',
      'Lines, angles, triangle congruence (SAS, ASA, SSS), and Heron’s formula',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-9-physics',
    courseId: 'class-9-foundations',
    order: 2,
    title: 'Class 9 Physics: Motion Equations & Newton’s Laws',
    subtitle: 'v = u + at, s = ut + ½at², inertia, and Force F = ma',
    durationLabel: 'Class 9 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 9 Physics exploring distance vs displacement, velocity-time graphs, the three equations of uniformly accelerated motion, inertia, F = ma, and universal gravitation.',
    keyTopics: [
      'Deriving and applying v = u + at, s = ut + ½at², and v² = u² + 2as',
      'Newton’s First Law (Inertia) and uniform straight-line motion (F_net = 0)',
      'Newton’s Second Law (F = ma) and conservation of linear momentum',
      'Kinetic energy (½mv²), potential energy (mgh), and universal gravitation',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-9-chembio',
    courseId: 'class-9-foundations',
    order: 3,
    title: 'Class 9 Chem & Bio: Atomic Shells, Mole & Cell Organelles',
    subtitle: 'Bohr shells (2n²), mole concept, nucleus, and mitochondria (ATP)',
    durationLabel: 'Class 9 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 9 Chemistry & Biology covering Bohr’s electron shell capacity (K=2, L=8, M=18), atomic mass vs atomic number, eukaryotic cell organelles, and plant vs animal tissues.',
    keyTopics: [
      'Bohr atomic model: maximum electrons in shell n equals 2n² (L-shell = 8)',
      'Protons, neutrons, electrons, isotopes, and Avogadro mole concept',
      'Mitochondria (ATP powerhouse), ribosomes, lysosomes, and nucleus',
      'Plant cell wall & chloroplasts vs animal plasma membrane',
    ],
    personalNotes: '',
    completed: false,
  },

  // Class 10 (3 Modules)
  {
    id: 'starter-class-10-core',
    courseId: 'class-10-boards',
    order: 1,
    title: 'Class 10 Maths: Quadratics, AP & Trigonometry',
    subtitle: 'Discriminant b² - 4ac, sin²θ + cos²θ = 1, and heights & distances',
    durationLabel: 'Class 10 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 10 Board Mathematics covering quadratic formula and discriminant analysis (D > 0, D = 0, D < 0), Arithmetic Progressions, and trigonometric identities & applications.',
    keyTopics: [
      'Quadratic formula x = (-b ± √(b² - 4ac)) / 2a and equal-roots condition D = 0',
      'Arithmetic Progressions: nth term a_n = a + (n - 1)d and sum S_n',
      'Trigonometric identities: sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ',
      'Angle of elevation and depression problems in board exams',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-10-physics',
    courseId: 'class-10-boards',
    order: 2,
    title: 'Class 10 Physics: Ohm’s Law, Circuits & Optics',
    subtitle: 'V = IR, series/parallel resistors, and concave/convex mirrors & lenses',
    durationLabel: 'Class 10 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 10 Board Physics mastering Ohm’s Law (V = IR), equivalent resistance in series and parallel combinations, electric power P = VI, and mirror/lens sign conventions.',
    keyTopics: [
      'Ohm’s Law (I = V / R) and Joule’s law of heating (H = I²Rt)',
      'Series (R_s = R1 + R2) vs parallel (1/R_p = 1/R1 + 1/R2) resistors',
      'Magnetic field around current-carrying conductors and Fleming’s rules',
      'Mirror formula (1/f = 1/v + 1/u) and lens power in Dioptres',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-class-10-chembio',
    courseId: 'class-10-boards',
    order: 3,
    title: 'Class 10 Chem & Bio: Reactions, pH Scale & Life Processes',
    subtitle: 'Redox equations, pH 0–14, carbon compounds, and heart/nephron circulation',
    durationLabel: 'Class 10 · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Class 10 Board Chemistry & Biology covering balancing redox equations, pH scale (neutral = 7), carbon covalent bonding, double blood circulation, and nephron filtration.',
    keyTopics: [
      'Balancing combination, decomposition, displacement, and redox equations',
      'pH scale (acid < 7, neutral water = 7, base > 7) and salts',
      'Homologous series of alkanes, alkenes, alkynes, and functional groups',
      'Double circulation in human heart (pulmonary veins/arteries) & respiration',
    ],
    personalNotes: '',
    completed: false,
  },

  // Fresher Backup (3 Modules)
  {
    id: 'starter-fresher-core',
    courseId: 'fresher-starter',
    order: 1,
    title: 'Fresher Core: Logical Reasoning & Pattern Recognition',
    subtitle: 'Syllogisms, number progressions, and structured problem decomposition',
    durationLabel: 'Fresher · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Fresher foundational reasoning module covering deductive syllogisms, difference-pattern sequences (2, 6, 12, 20, 30, 42), and breaking complex tasks into testable steps.',
    keyTopics: [
      'Deductive logic and Venn diagram syllogisms ("All A are B")',
      'Number series and progressive difference pattern analysis',
      'Breaking real-world problems into clear, small verifiable steps',
      'Quick mental arithmetic for percentage and time-work word problems',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-fresher-study',
    courseId: 'fresher-starter',
    order: 2,
    title: 'Fresher Mastery: Active Recall & Daily Exam Systems',
    subtitle: 'Spaced repetition, AI note synthesis, and 80%+ self-testing workflows',
    durationLabel: 'Fresher · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Fresher study systems module teaching why active recall plus daily self-testing beats passive re-reading, how to plan daily study hours, and tracking accuracy scores.',
    keyTopics: [
      'Active recall vs passive re-reading for long-term memory retention',
      'Converting lecture videos into structured personal & AI study notes',
      'Planning daily study blocks (e.g., 12 hours ÷ 1.5 hrs/day = 8 days)',
      'Diagnosing weak topics from 80%+ daily and module test feedback',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-fresher-comms',
    courseId: 'fresher-starter',
    order: 3,
    title: 'Fresher Career: Digital Fluency & Professional Writing',
    subtitle: 'Clear emails, concise subject lines, and foundational computing workflows',
    durationLabel: 'Fresher · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Fresher career-readiness module covering crisp 5–8 word email subject lines, structured status updates, file/cloud safety habits, and collaborative classroom etiquette.',
    keyTopics: [
      'Writing clear, respectful academic and professional emails with concise subjects',
      'Structuring answers using Goal → Evidence → Actionable Next Step',
      'Essential digital hygiene: cloud sync, verified accounts, and data backup',
      'Preparing confidently for viva questions, interviews, and team projects',
    ],
    personalNotes: '',
    completed: false,
  },

  // Intermediate Backup (3 Modules)
  {
    id: 'starter-intermediate-core',
    courseId: 'intermediate-backup',
    order: 1,
    title: 'Intermediate Maths: Percentage Swings & Throughput Rates',
    subtitle: 'Successive percentage shifts, ratios, and rate-time computations',
    durationLabel: 'Intermediate · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Intermediate quantitative bridge covering successive percentage changes (+20% then -20% = -4%), throughput scaling (250 records/5s = 3,000/min), and unit normalization.',
    keyTopics: [
      'Calculating compound percentage increases and discounts accurately',
      'Rate & throughput scaling across seconds, minutes, and hours',
      'Proportional allocation, weighted averages, and ratio comparisons',
      'Estimating sanity bounds quickly to catch calculation mistakes',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-intermediate-data',
    courseId: 'intermediate-backup',
    order: 2,
    title: 'Intermediate Data: Statistics, Queues & Core Structures',
    subtitle: 'Mean vs median outliers, FIFO queues, stacks, and data interpretation',
    durationLabel: 'Intermediate · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Intermediate data reasoning exploring why Median resists extreme outliers better than Mean, FIFO Queue vs LIFO Stack structures, and reading operational tables cleanly.',
    keyTopics: [
      'Why Median stays stable when datasets contain extreme outliers',
      'Queue (FIFO: First-In, First-Out) vs Stack (LIFO) processing rules',
      'Comparing hash lookups, arrays, and sorted trees for search tasks',
      'Avoiding misleading chart scales and correlation-vs-causation traps',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-intermediate-debug',
    courseId: 'intermediate-backup',
    order: 3,
    title: 'Intermediate Systems: Debugging, Edge Cases & HTTP APIs',
    subtitle: 'Minimal repro steps, HTTP status codes (401/403/404), and clean documentation',
    durationLabel: 'Intermediate · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Intermediate applied engineering covering isolating bugs with minimal reproducible inputs, understanding HTTP codes (200 OK, 401 Unauthorized, 404 Not Found), and input validation.',
    keyTopics: [
      'Reproducing defects with minimal test inputs to isolate the failing step',
      'Understanding HTTP status families: 2xx Success, 4xx Client/Auth (401), 5xx Server',
      'Validating boundary inputs: empty strings, zero, and negative values',
      'Documenting assumptions and edge cases clearly before coding',
    ],
    personalNotes: '',
    completed: false,
  },

  // Professional Backup (3 Modules)
  {
    id: 'starter-professional-core',
    courseId: 'professional-backup',
    order: 1,
    title: 'Professional Systems: Tail Latency (p95/p99) & Idempotency',
    subtitle: 'Why averages lie, exponential backoff with jitter, and safe retries',
    durationLabel: 'Professional · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Professional reliability engineering covering p95/p99 tail latency SLOs, idempotent mutation APIs using idempotency keys, and exponential backoff with randomized jitter.',
    keyTopics: [
      'Monitoring p95/p99 tail latency instead of relying on mean response times',
      'Designing idempotent mutation endpoints so retries never double-charge',
      'Preventing thundering-herd retries with exponential backoff + jitter',
      'Setting end-to-end request timeouts and circuit breakers',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-professional-arch',
    courseId: 'professional-backup',
    order: 2,
    title: 'Professional Architecture: Caching, Replicas & Trade-offs',
    subtitle: 'TTL cache invalidation, read replicas, and CAP consistency trade-offs',
    durationLabel: 'Professional · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Professional distributed architecture covering read-through/write-through cache invalidation risks, replica lag handling, and balancing consistency vs availability.',
    keyTopics: [
      'Managing cache invalidation, TTL expiration, and stale-read risks',
      'Scaling read-heavy traffic with replicas while keeping writes consistent',
      'Decoupling slow analytics pipelines from synchronous user request paths',
      'Isolating blast radius via bulkheads and stateless service tiers',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'starter-professional-sec',
    courseId: 'professional-backup',
    order: 3,
    title: 'Professional Security & Leadership: Least Privilege & ADRs',
    subtitle: 'Server-side authorization rules, token verification, and crisp ADRs',
    durationLabel: 'Professional · 00:20 Animated',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext:
      'Professional security and technical leadership covering server-side least-privilege access control, preventing direct API bypasses, and writing Architecture Decision Records (ADRs).',
    keyTopics: [
      'Enforcing least-privilege authorization server-side & in security rules',
      'Why UI-only hiding never replaces backend token & role verification',
      'Writing Architecture Decision Records (Context, Options, Trade-offs, Rationale)',
      'Running blameless postmortems focused on systemic safeguards',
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

  return {
    dateKey,
    revisionLabel: `Auto-Updated Syllabus · ${dateKey}`,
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
