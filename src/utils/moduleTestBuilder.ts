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

const STARTER_MODULE_QUESTION_BANKS: Record<string, AssessmentQuestionItem[]> = {
  // Class 1
  'starter-class-1-core': [
    { id: 'c1m1-1', prompt: 'What is 5 + 3?', options: ['7', '8', '9', '6'], correctIndex: 1 },
    { id: 'c1m1-2', prompt: 'Which number comes right after 19?', options: ['18', '21', '20', '10'], correctIndex: 2 },
    { id: 'c1m1-3', prompt: 'In the number 34, how many Tens are there?', options: ['3 Tens', '4 Tens', '34 Tens', '1 Ten'], correctIndex: 0 },
    { id: 'c1m1-4', prompt: 'If you have 9 apples and eat 4, how many are left?', options: ['4', '6', '5', '3'], correctIndex: 2 },
    { id: 'c1m1-5', prompt: 'Which shape is completely round with no corners?', options: ['Square', 'Triangle', 'Rectangle', 'Circle'], correctIndex: 3 },
  ],
  'starter-class-1-english': [
    { id: 'c1m2-1', prompt: 'Which letter is a vowel?', options: ['B', 'E', 'T', 'M'], correctIndex: 1 },
    { id: 'c1m2-2', prompt: 'How many vowels are there in the English alphabet?', options: ['3', '4', '5', '6'], correctIndex: 2 },
    { id: 'c1m2-3', prompt: 'Which of these is a correct 3-letter CVC word?', options: ['cat', 'xqz', 'brt', 'mnp'], correctIndex: 0 },
    { id: 'c1m2-4', prompt: 'Choose the right word before "apple": ___ apple', options: ['a', 'an', 'two', 'are'], correctIndex: 1 },
    { id: 'c1m2-5', prompt: 'What mark goes at the end of a simple telling sentence?', options: ['Full stop (.)', 'Comma only (,)', 'Plus (+)', 'Hyphen (-)'], correctIndex: 0 },
  ],
  'starter-class-1-evs': [
    { id: 'c1m3-1', prompt: 'What do green plants need from the sky to grow well?', options: ['Sunlight', 'Plastic', 'Toys', 'Sand only'], correctIndex: 0 },
    { id: 'c1m3-2', prompt: 'How many legs does a cow have?', options: ['2', '4', '6', '8'], correctIndex: 1 },
    { id: 'c1m3-3', prompt: 'Which of these is a living thing that grows and breathes?', options: ['Wooden chair', 'Glass cup', 'Mango tree', 'Stone'], correctIndex: 2 },
    { id: 'c1m3-4', prompt: 'Which habit keeps our teeth clean and healthy?', options: ['Brushing twice daily', 'Skipping water', 'Eating only candy', 'Never washing hands'], correctIndex: 0 },
    { id: 'c1m3-5', prompt: 'Where do fish naturally live?', options: ['In dry sand', 'In water', 'On treetops', 'Inside books'], correctIndex: 1 },
  ],

  // Class 2
  'starter-class-2-core': [
    { id: 'c2m1-1', prompt: 'What is 24 + 15?', options: ['38', '39', '40', '29'], correctIndex: 1 },
    { id: 'c2m1-2', prompt: 'What is 50 - 18?', options: ['32', '42', '28', '34'], correctIndex: 0 },
    { id: 'c2m1-3', prompt: 'Skip count by 5s: 5, 10, 15, __, 25', options: ['18', '20', '21', '22'], correctIndex: 1 },
    { id: 'c2m1-4', prompt: 'Which shape has 3 straight sides?', options: ['Square', 'Circle', 'Triangle', 'Rectangle'], correctIndex: 2 },
    { id: 'c2m1-5', prompt: 'Which number is an even number?', options: ['13', '27', '44', '51'], correctIndex: 2 },
  ],
  'starter-class-2-english': [
    { id: 'c2m2-1', prompt: 'Which word in "The dog runs fast" is an action word (verb)?', options: ['The', 'dog', 'runs', 'fast'], correctIndex: 2 },
    { id: 'c2m2-2', prompt: 'Which word is a noun (naming word for a place)?', options: ['School', 'Jump', 'Bright', 'Quickly'], correctIndex: 0 },
    { id: 'c2m2-3', prompt: 'What is the plural form of "box"?', options: ['boxs', 'boxes', 'boxies', 'boxen'], correctIndex: 1 },
    { id: 'c2m2-4', prompt: 'Which word describes the colour in "a blue sky"?', options: ['a', 'blue', 'sky', 'runs'], correctIndex: 1 },
    { id: 'c2m2-5', prompt: 'Which sentence uses a capital letter and full stop properly?', options: ['riya reads a book', 'Riya reads a book.', 'riya Reads a book', 'Riya reads a book,'], correctIndex: 1 },
  ],
  'starter-class-2-evs': [
    { id: 'c2m3-1', prompt: 'How many minutes are in 1 hour?', options: ['30', '45', '60', '100'], correctIndex: 2 },
    { id: 'c2m3-2', prompt: 'Which season is usually the coldest in India?', options: ['Summer', 'Monsoon', 'Winter', 'Spring'], correctIndex: 2 },
    { id: 'c2m3-3', prompt: 'How many days are there in one week?', options: ['5', '6', '7', '10'], correctIndex: 2 },
    { id: 'c2m3-4', prompt: 'Which traffic light colour tells vehicles to STOP?', options: ['Green', 'Red', 'Blue', 'White'], correctIndex: 1 },
    { id: 'c2m3-5', prompt: 'Why should we drink clean boiled or filtered water?', options: ['To stay healthy and avoid germs', 'To turn water into ice only', 'To make clothes dirty', 'To stop sleeping'], correctIndex: 0 },
  ],

  // Class 3
  'starter-class-3-core': [
    { id: 'c3m1-1', prompt: 'What is 7 × 6?', options: ['36', '42', '48', '40'], correctIndex: 1 },
    { id: 'c3m1-2', prompt: 'What is 36 ÷ 4?', options: ['8', '9', '7', '6'], correctIndex: 1 },
    { id: 'c3m1-3', prompt: 'If a pizza is cut into 4 equal slices and you eat 1 slice, what fraction did you eat?', options: ['1/2', '1/3', '1/4', '3/4'], correctIndex: 2 },
    { id: 'c3m1-4', prompt: 'How many centimetres are in 1 metre?', options: ['10 cm', '100 cm', '1,000 cm', '50 cm'], correctIndex: 1 },
    { id: 'c3m1-5', prompt: 'Which expression equals 8 + 8 + 8 + 8?', options: ['8 × 3', '8 × 4', '8 + 4', '4 ÷ 8'], correctIndex: 1 },
  ],
  'starter-class-3-science': [
    { id: 'c3m2-1', prompt: 'Which part of a plant absorbs water from the soil?', options: ['Leaf', 'Flower', 'Root', 'Seed'], correctIndex: 2 },
    { id: 'c3m2-2', prompt: 'Which green part of a plant makes food using sunlight?', options: ['Root', 'Leaf', 'Bark', 'Pebble'], correctIndex: 1 },
    { id: 'c3m2-3', prompt: 'What does a seed need to sprout (germinate)?', options: ['Air, water, and warmth', 'Plastic cover', 'Loud music', 'Dark oil'], correctIndex: 0 },
    { id: 'c3m2-4', prompt: 'Animals that eat only plants (like cows and deer) are called:', options: ['Carnivores', 'Herbivores', 'Omnivores', 'Reptiles'], correctIndex: 1 },
    { id: 'c3m2-5', prompt: 'Which part of a plant carries water upward from the roots to the leaves?', options: ['Stem', 'Petal', 'Fruit peel', 'Thorn'], correctIndex: 0 },
  ],
  'starter-class-3-english': [
    { id: 'c3m3-1', prompt: 'Which direction does the Sun appear to rise from every morning?', options: ['West', 'North', 'East', 'South'], correctIndex: 2 },
    { id: 'c3m3-2', prompt: 'Choose the plural form of "Child":', options: ['Childs', 'Childes', 'Children', 'Childrens'], correctIndex: 2 },
    { id: 'c3m3-3', prompt: 'If you face East, which direction is directly behind you?', options: ['North', 'South', 'West', 'Northeast'], correctIndex: 2 },
    { id: 'c3m3-4', prompt: 'Choose the pronoun that replaces "Rohan" in "___ plays cricket":', options: ['She', 'He', 'It', 'They'], correctIndex: 1 },
    { id: 'c3m3-5', prompt: 'Who helps deliver letters and parcels to homes?', options: ['Postman', 'Pilot', 'Diver', 'Astronaut'], correctIndex: 0 },
  ],

  // Class 4
  'starter-class-4-core': [
    { id: 'c4m1-1', prompt: 'A square has each side equal to 6 cm. What is its perimeter?', options: ['12 cm', '18 cm', '24 cm', '36 cm'], correctIndex: 2 },
    { id: 'c4m1-2', prompt: 'What is 3/8 + 2/8?', options: ['5/16', '5/8', '1/8', '6/8'], correctIndex: 1 },
    { id: 'c4m1-3', prompt: 'What is 144 ÷ 12?', options: ['11', '12', '13', '14'], correctIndex: 1 },
    { id: 'c4m1-4', prompt: 'Which fraction is equivalent to 1/2?', options: ['2/3', '3/6', '4/5', '1/4'], correctIndex: 1 },
    { id: 'c4m1-5', prompt: 'Which number is a factor of 24?', options: ['5', '6', '7', '9'], correctIndex: 1 },
  ],
  'starter-class-4-science': [
    { id: 'c4m2-1', prompt: 'Which state of matter has a fixed volume but takes the shape of its container?', options: ['Solid', 'Liquid', 'Gas', 'Plasma'], correctIndex: 1 },
    { id: 'c4m2-2', prompt: 'Which organ pumps blood to every part of the human body?', options: ['Lungs', 'Stomach', 'Heart', 'Liver'], correctIndex: 2 },
    { id: 'c4m2-3', prompt: 'Which gas do humans breathe in to stay alive?', options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Argon'], correctIndex: 2 },
    { id: 'c4m2-4', prompt: 'In the water cycle, liquid water turning into vapour because of heat is called:', options: ['Freezing', 'Evaporation', 'Melting', 'Condensation'], correctIndex: 1 },
    { id: 'c4m2-5', prompt: 'Where does digestion of food begin with chewing and saliva?', options: ['Heart', 'Mouth', 'Lungs', 'Kidneys'], correctIndex: 1 },
  ],
  'starter-class-4-english': [
    { id: 'c4m3-1', prompt: 'What does the first (topic) sentence of a paragraph usually do?', options: ['Introduces the main idea of the paragraph', 'Ends the entire book', 'Lists random numbers', 'Replaces the title'], correctIndex: 0 },
    { id: 'c4m3-2', prompt: 'Which punctuation mark belongs at the end of a direct question?', options: ['Comma (,)', 'Full stop (.)', 'Question mark (?)', 'Colon (:)'], correctIndex: 2 },
    { id: 'c4m3-3', prompt: 'Which mountain range forms the northern boundary of India?', options: ['Western Ghats', 'Himalayas', 'Nilgiris', 'Aravallis'], correctIndex: 1 },
    { id: 'c4m3-4', prompt: 'Why are trees along riverbanks important?', options: ['They prevent soil erosion and clean the air', 'They block sunlight forever', 'They turn water into salt', 'They stop rain'], correctIndex: 0 },
    { id: 'c4m3-5', prompt: 'What is the main purpose of reading comprehension practice?', options: ['Understanding meaning and answering accurately from a passage', 'Skipping every second line', 'Counting commas only', 'Ignoring vocabulary'], correctIndex: 0 },
  ],

  // Class 5
  'starter-class-5-core': [
    { id: 'c5m1-1', prompt: 'What is the area of a rectangle with length 9 m and breadth 4 m?', options: ['13 sq m', '26 sq m', '36 sq m', '18 sq m'], correctIndex: 2 },
    { id: 'c5m1-2', prompt: 'Convert 3/4 into a decimal:', options: ['0.25', '0.50', '0.75', '0.85'], correctIndex: 2 },
    { id: 'c5m1-3', prompt: 'What is 25% of 200?', options: ['25', '40', '50', '75'], correctIndex: 2 },
    { id: 'c5m1-4', prompt: 'An angle measuring exactly 90° is called a:', options: ['Acute angle', 'Right angle', 'Obtuse angle', 'Straight angle'], correctIndex: 1 },
    { id: 'c5m1-5', prompt: 'In 4.72, which digit is in the tenths place?', options: ['4', '7', '2', '0'], correctIndex: 1 },
  ],
  'starter-class-5-science': [
    { id: 'c5m2-1', prompt: 'Which planet is known as the Red Planet in our Solar System?', options: ['Venus', 'Mars', 'Jupiter', 'Mercury'], correctIndex: 1 },
    { id: 'c5m2-2', prompt: 'Which simple machine is used to raise a flag to the top of a flagpole?', options: ['Pulley', 'Wedge', 'Screw', 'Inclined plane'], correctIndex: 0 },
    { id: 'c5m2-3', prompt: 'How long does Earth take to complete one full revolution around the Sun?', options: ['24 hours', '1 month', 'About 365 days', '7 days'], correctIndex: 2 },
    { id: 'c5m2-4', prompt: 'What causes day and night on Earth?', options: ['Earth rotating on its axis once every 24 hours', 'The Moon stopping its orbit', 'Clouds covering stars', 'Ocean waves'], correctIndex: 0 },
    { id: 'c5m2-5', prompt: 'Which is the largest planet in our Solar System?', options: ['Earth', 'Mars', 'Jupiter', 'Mercury'], correctIndex: 2 },
  ],
  'starter-class-5-english': [
    { id: 'c5m3-1', prompt: 'Which three parts structure a clear short essay?', options: ['Introduction, Body, and Conclusion', 'Title only', 'Random quotes only', 'Footer and Page number'], correctIndex: 0 },
    { id: 'c5m3-2', prompt: 'Choose the right conjunction: "She studied hard ___ she wanted to learn well."', options: ['because', 'under', 'quickly', 'above'], correctIndex: 0 },
    { id: 'c5m3-3', prompt: 'Which word is a synonym (similar meaning) of "Rapid"?', options: ['Slow', 'Fast', 'Heavy', 'Quiet'], correctIndex: 1 },
    { id: 'c5m3-4', prompt: 'In a bar graph, what helps you read the exact value of each bar?', options: ['The vertical/horizontal number scale axis', 'Only the border colour', 'Font style', 'Paper size'], correctIndex: 0 },
    { id: 'c5m3-5', prompt: 'Which word is a preposition in "The book is on the table"?', options: ['book', 'is', 'on', 'table'], correctIndex: 2 },
  ],

  // Class 6
  'starter-class-6-core': [
    { id: 'c6m1-1', prompt: 'Simplify the ratio 18 : 24 to its lowest form:', options: ['2 : 3', '3 : 4', '4 : 5', '6 : 8'], correctIndex: 1 },
    { id: 'c6m1-2', prompt: 'If 5x = 35, what is the value of x?', options: ['5', '6', '7', '8'], correctIndex: 2 },
    { id: 'c6m1-3', prompt: 'What is the LCM of 6 and 8?', options: ['14', '24', '48', '12'], correctIndex: 1 },
    { id: 'c6m1-4', prompt: 'If 4 notebooks cost ₹80, what is the cost of 1 notebook?', options: ['₹16', '₹20', '₹24', '₹40'], correctIndex: 1 },
    { id: 'c6m1-5', prompt: 'What is the HCF (Greatest Common Factor) of 12 and 18?', options: ['3', '6', '9', '36'], correctIndex: 1 },
  ],
  'starter-class-6-science': [
    { id: 'c6m2-1', prompt: 'Which material is a good conductor of electricity?', options: ['Rubber', 'Plastic', 'Copper wire', 'Dry wood'], correctIndex: 2 },
    { id: 'c6m2-2', prompt: 'What happens when the North pole of one magnet is brought close to the North pole of another magnet?', options: ['They attract strongly', 'They repel each other', 'They melt', 'Nothing happens'], correctIndex: 1 },
    { id: 'c6m2-3', prompt: 'Which vitamin deficiency causes scurvy (bleeding gums)?', options: ['Vitamin A', 'Vitamin B1', 'Vitamin C', 'Vitamin D'], correctIndex: 2 },
    { id: 'c6m2-4', prompt: 'For electric current to light a bulb, the circuit path must be:', options: ['Open and broken', 'Closed and continuous', 'Wrapped in rubber inside the bulb', 'Disconnected from the cell'], correctIndex: 1 },
    { id: 'c6m2-5', prompt: 'Which nutrient mainly helps build and repair body muscles?', options: ['Proteins', 'Salt only', 'Plastic', 'Chalk'], correctIndex: 0 },
  ],
  'starter-class-6-social': [
    { id: 'c6m3-1', prompt: 'Which famous ancient civilization had planned brick streets and drainage in Harappa and Mohenjo-daro?', options: ['Indus Valley Civilization', 'Aztec Empire', 'Viking Kingdom', 'Inca Empire'], correctIndex: 0 },
    { id: 'c6m3-2', prompt: 'In India, what is the rural local self-government system at the village level called?', options: ['Gram Panchayat', 'Supreme Court', 'Reserve Bank', 'High Commission'], correctIndex: 0 },
    { id: 'c6m3-3', prompt: 'Which imaginary line at 0° latitude divides Earth into Northern and Southern Hemispheres?', options: ['Prime Meridian', 'Equator', 'Tropic of Capricorn', 'Arctic Circle'], correctIndex: 1 },
    { id: 'c6m3-4', prompt: 'What is the standard three-step cycle in basic computing?', options: ['Input → Process → Output', 'Delete → Crash → Reboot', 'Sleep → Close → Forget', 'Print → Paint → Fold'], correctIndex: 0 },
    { id: 'c6m3-5', prompt: 'Why are flowcharts useful before writing computer steps?', options: ['They show the logical sequence of decisions clearly', 'They replace electricity', 'They delete hardware', 'They slow down memory'], correctIndex: 0 },
  ],

  // Class 7
  'starter-class-7-core': [
    { id: 'c7m1-1', prompt: 'What is (-8) × (-5) + (-10)?', options: ['-50', '30', '40', '-30'], correctIndex: 1 },
    { id: 'c7m1-2', prompt: 'In a triangle, if two angles are 55° and 65°, what is the third angle?', options: ['50°', '60°', '70°', '80°'], correctIndex: 1 },
    { id: 'c7m1-3', prompt: 'Simplify the expression: 4a + 3b - a + 2b', options: ['3a + 5b', '5a + 5b', '3a + b', '4a + 5b'], correctIndex: 0 },
    { id: 'c7m1-4', prompt: 'What is (-36) ÷ 6?', options: ['6', '-6', '-30', '30'], correctIndex: 1 },
    { id: 'c7m1-5', prompt: 'What is the Simple Interest on ₹1,000 for 2 years at 5% per year?', options: ['₹50', '₹100', '₹150', '₹200'], correctIndex: 1 },
  ],
  'starter-class-7-science': [
    { id: 'c7m2-1', prompt: 'By which process does heat from the Sun reach the Earth through space?', options: ['Conduction', 'Convection', 'Radiation', 'Evaporation'], correctIndex: 2 },
    { id: 'c7m2-2', prompt: 'What colour does blue litmus paper turn when dipped into lemon juice (an acid)?', options: ['Stays blue', 'Turns green', 'Turns red', 'Turns yellow'], correctIndex: 2 },
    { id: 'c7m2-3', prompt: 'What type of image is formed by a flat plane mirror?', options: ['Inverted and real', 'Erect and virtual', 'Magnified and upside down', 'Blurred only'], correctIndex: 1 },
    { id: 'c7m2-4', prompt: 'Heat transfer through direct contact in a solid metal rod is called:', options: ['Conduction', 'Radiation', 'Sublimation', 'Distillation'], correctIndex: 0 },
    { id: 'c7m2-5', prompt: 'What is produced when an acid reacts with a base in neutralization?', options: ['Salt and water', 'Pure metal only', 'Oxygen gas only', 'Sand'], correctIndex: 0 },
  ],
  'starter-class-7-civics': [
    { id: 'c7m3-1', prompt: 'If a car travels 180 km in 3 hours, what is its average speed?', options: ['45 km/h', '55 km/h', '60 km/h', '90 km/h'], correctIndex: 2 },
    { id: 'c7m3-2', prompt: 'On a distance-time graph, a straight upward-sloping line represents:', options: ['Uniform (constant) speed', 'Zero distance forever', 'Decreasing time', 'Stopped object'], correctIndex: 0 },
    { id: 'c7m3-3', prompt: 'Who represents citizens of a constituency in the State Legislative Assembly (Vidhan Sabha)?', options: ['MLA (Member of Legislative Assembly)', 'Postmaster', 'Station Master', 'Bank Teller'], correctIndex: 0 },
    { id: 'c7m3-4', prompt: 'Why is balanced, fact-checked media important in a democracy?', options: ['It helps citizens stay informed and hold leaders accountable', 'It hides public issues', 'It stops elections', 'It bans schools'], correctIndex: 0 },
    { id: 'c7m3-5', prompt: 'Convert a speed of 10 m/s into km/h (multiply by 18/5):', options: ['18 km/h', '36 km/h', '50 km/h', '72 km/h'], correctIndex: 1 },
  ],

  // Class 8
  'starter-class-8-core': [
    { id: 'c8m1-1', prompt: 'Solve for x: 3x - 7 = 2x + 5', options: ['x = 2', 'x = 12', 'x = -2', 'x = 6'], correctIndex: 1 },
    { id: 'c8m1-2', prompt: 'What is the square root of 1,764? (Hint: 40² = 1,600)', options: ['42', '44', '46', '48'], correctIndex: 0 },
    { id: 'c8m1-3', prompt: 'What is the sum of all exterior angles of any convex polygon?', options: ['180°', '270°', '360°', '540°'], correctIndex: 2 },
    { id: 'c8m1-4', prompt: 'Factorize x² - 9 using a² - b² = (a - b)(a + b):', options: ['(x - 3)(x + 3)', '(x - 9)(x + 1)', '(x - 3)²', '(x + 9)(x - 1)'], correctIndex: 0 },
    { id: 'c8m1-5', prompt: 'What is the cube of 5 (5³)?', options: ['15', '25', '125', '625'], correctIndex: 2 },
  ],
  'starter-class-8-science': [
    { id: 'c8m2-1', prompt: 'What is the SI unit of pressure (Force divided by Area)?', options: ['Newton', 'Joule', 'Pascal', 'Watt'], correctIndex: 2 },
    { id: 'c8m2-2', prompt: 'Which microorganism helps convert milk into curd?', options: ['Amoeba', 'Lactobacillus bacteria', 'Rhizopus', 'Yeast'], correctIndex: 1 },
    { id: 'c8m2-3', prompt: 'Which bacterium fixes atmospheric nitrogen in the root nodules of leguminous plants?', options: ['Salmonella', 'Rhizobium', 'Plasmodium', 'Penicillium'], correctIndex: 1 },
    { id: 'c8m2-4', prompt: 'If the same force acts on a smaller area, what happens to the pressure?', options: ['Pressure increases', 'Pressure becomes zero', 'Pressure vanishes', 'Area increases'], correctIndex: 0 },
    { id: 'c8m2-5', prompt: 'Which unit measures the frequency (pitch) of a sound wave?', options: ['Hertz (Hz)', 'Kilogram', 'Metre', 'Volt'], correctIndex: 0 },
  ],
  'starter-class-8-civics': [
    { id: 'c8m3-1', prompt: 'Crops grown in the rainy monsoon season (June–September), such as paddy and maize, are called:', options: ['Rabi crops', 'Kharif crops', 'Winter flowers only', 'Dry spices'], correctIndex: 1 },
    { id: 'c8m3-2', prompt: 'Which irrigation method delivers water drop by drop directly near plant roots to save water?', options: ['Flood irrigation', 'Drip irrigation', 'Canal overflow', 'Steam spraying'], correctIndex: 1 },
    { id: 'c8m3-3', prompt: 'Why does the Indian Constitution ensure an independent Judiciary?', options: ['So courts can judge fairly without pressure from other branches', 'To close all schools', 'To avoid written laws', 'To stop elections'], correctIndex: 0 },
    { id: 'c8m3-4', prompt: 'Which Fundamental Right protects citizens from unfair discrimination?', options: ['Right to Equality', 'Right to pollute rivers', 'Right to skip school exams', 'Right to ignore safety laws'], correctIndex: 0 },
    { id: 'c8m3-5', prompt: 'What is the supreme law-making body of India at the national level?', options: ['Parliament', 'District Post Office', 'School Board', 'Railway Station'], correctIndex: 0 },
  ],

  // Class 9
  'starter-class-9-core': [
    { id: 'c9m1-1', prompt: 'If p(x) = x² - 5x + 6, what is the value of p(2)?', options: ['0', '2', '4', '-2'], correctIndex: 0 },
    { id: 'c9m1-2', prompt: 'In the coordinate plane, in which quadrant does the point (-3, 4) lie?', options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], correctIndex: 1 },
    { id: 'c9m1-3', prompt: 'What is the degree of the polynomial 4x³ - 2x + 7?', options: ['1', '2', '3', '7'], correctIndex: 2 },
    { id: 'c9m1-4', prompt: 'According to the Remainder Theorem, when p(x) is divided by (x - a), the remainder is:', options: ['p(a)', 'p(-a)', '0 always', 'a²'], correctIndex: 0 },
    { id: 'c9m1-5', prompt: 'Heron’s formula is used to find the area of a triangle when you know:', options: ['All three side lengths', 'Only one angle', 'Only its colour', 'Circle radius only'], correctIndex: 0 },
  ],
  'starter-class-9-physics': [
    { id: 'c9m2-1', prompt: 'A body of mass 4 kg accelerates at 3 m/s². What net force acts on it?', options: ['7 N', '1.33 N', '12 N', '24 N'], correctIndex: 2 },
    { id: 'c9m2-2', prompt: 'Which quantity holds true if an object moves with uniform velocity in a straight line?', options: ['Net force = 0 (zero acceleration)', 'Increasing acceleration', 'Increasing weight', 'Changing direction'], correctIndex: 0 },
    { id: 'c9m2-3', prompt: 'In the equation v = u + at, what does "u" stand for?', options: ['Final velocity', 'Initial velocity', 'Mass', 'Distance'], correctIndex: 1 },
    { id: 'c9m2-4', prompt: 'Which property of an object makes it resist any change in its state of rest or motion?', options: ['Inertia', 'Friction only', 'Color', 'Temperature'], correctIndex: 0 },
    { id: 'c9m2-5', prompt: 'What is the formula for Kinetic Energy of an object of mass m moving at speed v?', options: ['mgh', '½mv²', 'mv', 'F × d²'], correctIndex: 1 },
  ],
  'starter-class-9-chembio': [
    { id: 'c9m3-1', prompt: 'Which cell organelle is called the "powerhouse of the cell" because it produces ATP?', options: ['Golgi apparatus', 'Mitochondria', 'Lysosome', 'Vacuole'], correctIndex: 1 },
    { id: 'c9m3-2', prompt: 'What is the maximum number of electrons in the L-shell (n = 2) of an atom?', options: ['2', '8', '18', '32'], correctIndex: 1 },
    { id: 'c9m3-3', prompt: 'Which subatomic particle carries a positive charge inside the atomic nucleus?', options: ['Electron', 'Proton', 'Neutron', 'Photon'], correctIndex: 1 },
    { id: 'c9m3-4', prompt: 'Approximately how many particles are in 1 mole (Avogadro constant)?', options: ['6.022 × 10²³', '100', '3.14 × 10²', '9.8 × 10⁵'], correctIndex: 0 },
    { id: 'c9m3-5', prompt: 'Which rigid outer layer is found around plant cells but NOT animal cells?', options: ['Cell wall', 'Mitochondria', 'Nucleus', 'Ribosome'], correctIndex: 0 },
  ],

  // Class 10
  'starter-class-10-core': [
    { id: 'c10m1-1', prompt: 'If a quadratic equation ax² + bx + c = 0 has two equal real roots, what is its discriminant D = b² - 4ac?', options: ['D > 0', 'D < 0', 'D = 0', 'D = 1'], correctIndex: 2 },
    { id: 'c10m1-2', prompt: 'What is the value of sin²(45°) + cos²(45°)?', options: ['0', '0.5', '1', '2'], correctIndex: 2 },
    { id: 'c10m1-3', prompt: 'In an Arithmetic Progression (AP) with first term a = 3 and common difference d = 4, what is the 5th term?', options: ['15', '19', '23', '12'], correctIndex: 1 },
    { id: 'c10m1-4', prompt: 'If tan(θ) = 1 for an acute angle θ, what is the measure of θ?', options: ['30°', '45°', '60°', '90°'], correctIndex: 1 },
    { id: 'c10m1-5', prompt: 'When discriminant b² - 4ac > 0, the quadratic equation has:', options: ['Two distinct real roots', 'No real roots', 'Zero solutions', 'Infinite solutions'], correctIndex: 0 },
  ],
  'starter-class-10-physics': [
    { id: 'c10m2-1', prompt: 'According to Ohm’s Law, if Voltage = 12 V and Resistance = 4 Ω, what is the electric current I?', options: ['48 A', '3 A', '8 A', '0.33 A'], correctIndex: 1 },
    { id: 'c10m2-2', prompt: 'Two resistors of 6 Ω and 3 Ω are connected in parallel. What is their equivalent resistance?', options: ['9 Ω', '4.5 Ω', '2 Ω', '18 Ω'], correctIndex: 2 },
    { id: 'c10m2-3', prompt: 'If 3 Ω and 5 Ω resistors are connected in series, what is the total resistance?', options: ['1.87 Ω', '2 Ω', '8 Ω', '15 Ω'], correctIndex: 2 },
    { id: 'c10m2-4', prompt: 'What is the SI unit of power of a lens?', options: ['Dioptre (D)', 'Ohm (Ω)', 'Pascal (Pa)', 'Newton (N)'], correctIndex: 0 },
    { id: 'c10m2-5', prompt: 'Which formula gives electric power dissipated across a device?', options: ['P = V × I', 'P = V / I', 'P = R / I', 'P = I + R'], correctIndex: 0 },
  ],
  'starter-class-10-chembio': [
    { id: 'c10m3-1', prompt: 'What is the pH value of pure neutral water at 25°C?', options: ['0', '5', '7', '14'], correctIndex: 2 },
    { id: 'c10m3-2', prompt: 'In the human heart, which vessels carry oxygenated blood from the lungs back to the left atrium?', options: ['Pulmonary veins', 'Pulmonary arteries', 'Vena cava', 'Capillaries only'], correctIndex: 0 },
    { id: 'c10m3-3', prompt: 'A solution with pH = 2 is:', options: ['Strongly acidic', 'Neutral', 'Strongly basic (alkaline)', 'Pure water'], correctIndex: 0 },
    { id: 'c10m3-4', prompt: 'Why must chemical equations be balanced?', options: ['To satisfy the Law of Conservation of Mass', 'To change oxygen into gold', 'To delete reactants', 'To avoid subscripts'], correctIndex: 0 },
    { id: 'c10m3-5', prompt: 'What is the basic filtration unit inside the human kidney?', options: ['Nephron', 'Alveolus', 'Neuron', 'Villus'], correctIndex: 0 },
  ],

  // Fresher Backup
  'starter-fresher-core': [
    { id: 'frm1-1', prompt: 'If all roses are flowers and some flowers fade quickly, which statement is definitely true?', options: ['All roses fade quickly', 'Every rose is a flower', 'No flowers fade quickly', 'All flowers are roses'], correctIndex: 1 },
    { id: 'frm1-2', prompt: 'What is the next number in the sequence: 2, 6, 12, 20, 30, __?', options: ['36', '40', '42', '44'], correctIndex: 2 },
    { id: 'frm1-3', prompt: 'What is the best approach when solving a complex multi-part problem?', options: ['Break it into small, verifiable steps', 'Guess randomly without checking', 'Skip the first two requirements', 'Ignore edge cases'], correctIndex: 0 },
    { id: 'frm1-4', prompt: 'What is 15% of 200?', options: ['15', '25', '30', '45'], correctIndex: 2 },
    { id: 'frm1-5', prompt: 'In "A = 1, B = 2, C = 3", what is the sum of C + A + B?', options: ['5', '6', '7', '4'], correctIndex: 1 },
  ],
  'starter-fresher-study': [
    { id: 'frm2-1', prompt: 'Which study technique gives the strongest long-term memory retention?', options: ['Active recall + daily self-testing', 'Reading a textbook once without notes', 'Cramming 1 hour before an exam', 'Copying text without understanding'], correctIndex: 0 },
    { id: 'frm2-2', prompt: 'A student scores 45 marks out of 50 in a daily test. What is their percentage?', options: ['85%', '88%', '90%', '92%'], correctIndex: 2 },
    { id: 'frm2-3', prompt: 'If a project takes 12 hours and you study 1.5 hours each day, how many days will it take?', options: ['6 days', '8 days', '9 days', '10 days'], correctIndex: 1 },
    { id: 'frm2-4', prompt: 'What minimum score is needed in each Gyana Pulse Module Test to unlock the Course Certificate?', options: ['50%', '60%', '80%', '40%'], correctIndex: 2 },
    { id: 'frm2-5', prompt: 'How do AI + personal study notes help during revision?', options: ['They summarize key topics for rapid recall before tests', 'They replace taking any test', 'They erase completed progress', 'They hide syllabus chapters'], correctIndex: 0 },
  ],
  'starter-fresher-comms': [
    { id: 'frm3-1', prompt: 'When writing an academic or job email, what makes the subject line effective?', options: ['Leaving the subject blank', 'Writing a concise 5–8 word summary of the purpose', 'Writing the entire letter inside the subject line', 'Using only emojis'], correctIndex: 1 },
    { id: 'frm3-2', prompt: 'Which structure makes a project update crisp and easy for a teacher or manager to read?', options: ['Goal → Evidence / Progress → Next Step', 'Unrelated story → Random numbers', 'All-caps shouting with no spacing', 'One giant 500-word sentence'], correctIndex: 0 },
    { id: 'frm3-3', prompt: 'Why is keeping verified cloud sync active on your study account helpful?', options: ['Progress, notes, and certificates stay backed up across devices', 'It deletes completed modules', 'It disables video playback', 'It hides your name'], correctIndex: 0 },
    { id: 'frm3-4', prompt: 'During an interview or viva, if you do not know a detail, what is best?', options: ['State what you know clearly and explain how you would verify the rest', 'Stay silent for 5 minutes', 'Make up fake numbers', 'End the call immediately'], correctIndex: 0 },
    { id: 'frm3-5', prompt: 'Before submitting an assignment or email, what final check prevents easy mistakes?', options: ['Proofreading names, attachments, and key facts', 'Deleting the main answer', 'Changing the font to invisible', 'Removing the greeting'], correctIndex: 0 },
  ],

  // Intermediate Backup
  'starter-intermediate-core': [
    { id: 'intm1-1', prompt: 'A course fee of ₹1,000 is increased by 20% and then discounted by 20%. What is the final price?', options: ['₹1,000', '₹960', '₹980', '₹1,040'], correctIndex: 1 },
    { id: 'intm1-2', prompt: 'If a script processes 250 records in 5 seconds, how many records can it process in 1 minute at the same rate?', options: ['1,500', '2,500', '3,000', '5,000'], correctIndex: 2 },
    { id: 'intm1-3', prompt: 'Two numbers are in the ratio 3 : 5 and their sum is 64. What is the larger number?', options: ['24', '32', '40', '48'], correctIndex: 2 },
    { id: 'intm1-4', prompt: 'If average score across 4 tests is 85%, what is the sum of the 4 percentage scores?', options: ['320', '340', '350', '360'], correctIndex: 1 },
    { id: 'intm1-5', prompt: 'Why are sanity bounds helpful after solving a quantitative problem?', options: ['They catch decimal or order-of-magnitude errors early', 'They eliminate the need to read units', 'They make answers negative', 'They disable rounding'], correctIndex: 0 },
  ],
  'starter-intermediate-data': [
    { id: 'intm2-1', prompt: 'Which measure of center is LEAST affected by one extremely high outlier value in a dataset?', options: ['Mean', 'Median', 'Range', 'Sum'], correctIndex: 1 },
    { id: 'intm2-2', prompt: 'Which data structure processes items strictly in First-In, First-Out (FIFO) order?', options: ['Stack', 'Queue', 'Binary Tree', 'Hash Set'], correctIndex: 1 },
    { id: 'intm2-3', prompt: 'Which data structure follows Last-In, First-Out (LIFO) order?', options: ['Queue', 'Stack', 'Linked Graph', 'Priority Heap'], correctIndex: 1 },
    { id: 'intm2-4', prompt: 'What is the median of the sorted scores: [65, 72, 80, 88, 95]?', options: ['72', '80', '88', '82'], correctIndex: 1 },
    { id: 'intm2-5', prompt: 'Which lookup structure typically offers O(1) average key lookup?', options: ['Hash map / Hash set', 'Unsorted linked list scan', 'Bubble sort pass', 'Linear file grep'], correctIndex: 0 },
  ],
  'starter-intermediate-debug': [
    { id: 'intm3-1', prompt: 'When debugging a failing module, what is the best first step?', options: ['Rewrite the entire application from scratch', 'Reproduce the issue with a minimal test input and isolate the failing step', 'Ignore the error message and change unrelated files', 'Delete all logs'], correctIndex: 1 },
    { id: 'intm3-2', prompt: 'What does an API status code 401 indicate?', options: ['Success', 'Unauthorized / authentication required', 'Resource created', 'Internal server crash'], correctIndex: 1 },
    { id: 'intm3-3', prompt: 'What does an HTTP 404 status code mean?', options: ['Requested resource was not found', 'Server database succeeded', 'Payment verified', 'Redirect to home'], correctIndex: 0 },
    { id: 'intm3-4', prompt: 'Which boundary inputs should always be tested in numeric form handlers?', options: ['Zero, negative values, and non-numeric strings', 'Only the number 42', 'Only uppercase letters', 'Only dates from 1990'], correctIndex: 0 },
    { id: 'intm3-5', prompt: 'Why document edge cases before writing implementation code?', options: ['It prevents silent logic bugs and clarifies requirements', 'It slows down runtime execution', 'It removes TypeScript checks', 'It disables tests'], correctIndex: 0 },
  ],

  // Professional Backup
  'starter-professional-core': [
    { id: 'prom1-1', prompt: 'Why do production engineering teams monitor p95 or p99 latency rather than mean latency alone?', options: ['Mean latency hides slow tail requests experienced by many real users', 'Mean latency cannot be calculated for milliseconds', 'p99 is always smaller than the median', 'Monitoring averages violates HTTP specs'], correctIndex: 0 },
    { id: 'prom1-2', prompt: 'What makes a network mutation endpoint idempotent?', options: ['It only accepts GET requests', 'Repeating the same request multiple times produces the same server state as executing it once', 'It disables retries completely', 'It caches responses forever'], correctIndex: 1 },
    { id: 'prom1-3', prompt: 'Which strategy prevents thousands of clients from retrying simultaneously after a brief outage?', options: ['Immediate zero-delay retry loop', 'Exponential backoff with randomized jitter', 'Disabling timeouts', 'Doubling payload size on retry'], correctIndex: 1 },
    { id: 'prom1-4', prompt: 'Why should external network calls always specify explicit request timeouts?', options: ['To prevent stuck connections from exhausting worker threads/memory', 'To force every request to fail', 'To bypass TLS', 'To double bandwidth cost'], correctIndex: 0 },
    { id: 'prom1-5', prompt: 'What does an idempotency key help prevent in payment or checkout APIs?', options: ['Duplicate charges caused by safe client retries', 'HTTPS handshakes', 'Database indexing', 'Password hashing'], correctIndex: 0 },
  ],
  'starter-professional-arch': [
    { id: 'prom2-1', prompt: 'When scaling a read-heavy endpoint, what is a key challenge introduced by adding a cache layer?', options: ['Cache invalidation and stale read consistency', 'SQL syntax becomes invalid', 'TLS certificates stop working', 'CPU clock speed decreases'], correctIndex: 0 },
    { id: 'prom2-2', prompt: 'How do database read replicas help scale read-heavy workloads?', options: ['They offload read queries from the primary write database', 'They eliminate primary keys', 'They replace network switches', 'They encrypt local browser storage'], correctIndex: 0 },
    { id: 'prom2-3', prompt: 'Why move heavy analytics exports off the synchronous API request path?', options: ['To keep user-facing latency low and isolate failures', 'To stop storing data', 'To block user logins', 'To remove logging'], correctIndex: 0 },
    { id: 'prom2-4', prompt: 'What is the purpose of bulkhead isolation in distributed services?', options: ['Containing a failing dependency so other independent features stay healthy', 'Merging all services into one shared lock', 'Disabling health checks', 'Ignoring timeouts'], correctIndex: 0 },
    { id: 'prom2-5', prompt: 'What trade-off arises when reading from an asynchronous replica immediately after a write?', options: ['Brief replication lag may return slightly stale data unless read-your-writes is handled', 'CPU usage becomes zero', 'Disk size shrinks', 'CSS fails to load'], correctIndex: 0 },
  ],
  'starter-professional-sec': [
    { id: 'prom3-1', prompt: 'In database access design, why is least-privilege authorization enforced server-side or via security rules?', options: ['Client UI checks can be bypassed by calling the backend API directly', 'Client browsers do not support JSON', 'Server rules make CSS load faster', 'It removes the need for authentication'], correctIndex: 0 },
    { id: 'prom3-2', prompt: 'What is the primary purpose of an Architecture Decision Record (ADR)?', options: ['To capture the context, options considered, trade-offs, and rationale behind a technical decision', 'To replace unit tests', 'To store database passwords', 'To auto-format TypeScript files'], correctIndex: 0 },
    { id: 'prom3-3', prompt: 'Where should private API secrets and third-party service credentials live?', options: ['In server-side environment variables, never hardcoded in client bundles', 'Inside public React components', 'Inside URL query parameters', 'Inside HTML comments'], correctIndex: 0 },
    { id: 'prom3-4', prompt: 'Why validate user-supplied paths against a canonical base directory on file endpoints?', options: ['To prevent directory traversal attacks (../)', 'To speed up font rendering', 'To allow arbitrary root reads', 'To disable MIME types'], correctIndex: 0 },
    { id: 'prom3-5', prompt: 'What is the goal of a blameless postmortem after an incident?', options: ['Identifying systemic root causes and concrete safeguards to prevent recurrence', 'Finding someone to punish without fixing tooling', 'Deleting monitoring alerts', 'Hiding incident metrics'], correctIndex: 0 },
  ],
};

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
