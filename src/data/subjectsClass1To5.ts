import { SubjectCourseSeed } from './subjectCourseTypes';

export const CLASS_1_TO_5_SEEDS: SubjectCourseSeed[] = [
  // ===================== CLASS 1 =====================
  {
    courseId: 'class-1-maths',
    gradeLevel: 'class-1',
    title: 'Class 1 Mathematics: Numbers, Shapes, Addition & Time',
    track: 'Class 1 Mathematics',
    description:
      'Complete Class 1 Maths syllabus from Shapes & Space, Numbers 1–100, Addition, Subtraction, Time, Measurement, Money & Patterns.',
    subjectKind: 'maths',
    modules: [
      {
        id: 'c1-mat-1',
        title: 'Ch 1: Shapes, Space & Positional Words',
        subtitle: 'Inside-outside, top-bottom, near-far, circles, squares & triangles',
        topicContext:
          'Class 1 Maths Chapter 1 exploring everyday 2D/3D shapes and spatial position words.',
        keyTopics: [
          'Identifying inside vs outside and above vs below positions',
          'Sorting objects that roll (spheres) vs objects that slide (cubes)',
          'Recognizing circle, square, rectangle, and triangle shapes',
          'Comparing bigger-smaller, taller-shorter, and heavier-lighter objects',
        ],
      },
      {
        id: 'c1-mat-2',
        title: 'Ch 2: Numbers from 1 to 9 & Zero Concept',
        subtitle: 'Counting objects 1–9, number names, and understanding Zero (0)',
        topicContext:
          'Class 1 Maths Chapter 2 introducing counting 1 to 9, one-to-one matching, and zero as none.',
        keyTopics: [
          'Counting pictures accurately from 1 to 9 and writing digits',
          'Before, after, and between numbers from 1 to 9',
          'Understanding Zero (0) when zero objects remain',
          'Comparing groups using more, less, and equal',
        ],
      },
      {
        id: 'c1-mat-3',
        title: 'Ch 3: Numbers 10 to 20 (Tens & Ones Bundles)',
        subtitle: 'Making a bundle of 10 sticks and counting from 10 to 20',
        topicContext:
          'Class 1 Maths Chapter 3 building Tens and Ones understanding for numbers 10 to 20.',
        keyTopics: [
          'Grouping 10 ones into 1 bundle of Ten (10 = 1 Ten + 0 Ones)',
          'Writing numbers 11 to 19 as 1 Ten + remaining Ones',
          'Forward and backward counting between 10 and 20',
          'Finding the smallest and largest number in a set up to 20',
        ],
      },
      {
        id: 'c1-mat-4',
        title: 'Ch 4: Numbers 21 to 100 & Number Ordering',
        subtitle: 'Skip counting, number names, tens-ones blocks up to 100',
        topicContext:
          'Class 1 Maths Chapter 4 extending counting, place value, and comparison up to 100.',
        keyTopics: [
          'Reading and writing tens and ones for 2-digit numbers (e.g. 34 = 3 Tens + 4 Ones)',
          'Counting forward and backward smoothly from 1 to 100',
          'Arranging numbers from smallest to largest (ascending order)',
          'Spotting missing numbers in a 1–100 number grid',
        ],
      },
      {
        id: 'c1-mat-5',
        title: 'Ch 5: Addition Basics & Word Stories',
        subtitle: 'Combining groups, adding on the number line, and zero addition',
        topicContext:
          'Class 1 Maths Chapter 5 teaching single-digit and simple 2-digit addition with pictures.',
        keyTopics: [
          'Combining two sets using the plus (+) sign (e.g. 5 + 3 = 8)',
          'Counting forward jumps on a number line to add quickly',
          'Adding zero keeps a number unchanged (7 + 0 = 7)',
          'Solving everyday picture addition word problems',
        ],
      },
      {
        id: 'c1-mat-6',
        title: 'Ch 6: Subtraction Basics (Taking Away)',
        subtitle: 'Crossing out objects, minus (-) sign, and number line jumps back',
        topicContext:
          'Class 1 Maths Chapter 6 mastering subtraction as taking away or finding difference.',
        keyTopics: [
          'Using minus (-) sign to find how many remain (9 - 4 = 5)',
          'Subtracting by jumping backward on a number line',
          'Subtracting zero or subtracting a number from itself (6 - 6 = 0)',
          'Solving daily take-away word stories step by step',
        ],
      },
      {
        id: 'c1-mat-7',
        title: 'Ch 7: Time, Measurement, Money & Patterns',
        subtitle: 'Daily routine times, handspan length, ₹1–₹10 coins & visual patterns',
        topicContext:
          'Class 1 Maths Chapter 7 covering day-night routines, non-standard length, Indian coins, and shape/number patterns.',
        keyTopics: [
          'Sequencing morning, afternoon, evening, and night activities',
          'Measuring lengths with handspans, paces, and pencils',
          'Identifying ₹1, ₹2, ₹5, ₹10 coins and ₹10/₹20/₹50 notes',
          'Continuing repeating shape, colour, and number patterns',
        ],
      },
    ],
  },
  {
    courseId: 'class-1-english',
    gradeLevel: 'class-1',
    title: 'Class 1 English: Phonics, Grammar & Story Reading',
    track: 'Class 1 English',
    description:
      'All Class 1 English modules: Vowels, CVC words, Articles a/an, Nouns, Plurals, Verbs, Adjectives & Guided Reading.',
    subjectKind: 'language',
    modules: [
      {
        id: 'c1-eng-1',
        title: 'Ch 1: Alphabet A–Z, Vowels & Phonics Sounds',
        subtitle: 'Recognizing A, E, I, O, U vowel sounds and 21 consonants',
        topicContext:
          'Class 1 English phonics covering uppercase/lowercase letters, 5 vowels, and consonant blends.',
        keyTopics: [
          'Five English vowels (A, E, I, O, U) and 21 consonant letters',
          'Short vowel sounds in words like apple, egg, ink, orange, umbrella',
          'Matching uppercase (A–Z) and lowercase (a–z) pairs cleanly',
          'Blending starting consonant + vowel sounds aloud',
        ],
      },
      {
        id: 'c1-eng-2',
        title: 'Ch 2: 3-Letter CVC Words & Rhyming Families',
        subtitle: 'Building cat, pen, pin, box, sun and Class 1 sight words',
        topicContext:
          'Class 1 English word-building module practicing CVC patterns and rhyming sets.',
        keyTopics: [
          'Forming 3-letter CVC words (-at, -en, -in, -ox, -un word families)',
          'Identifying rhyming pairs like cat-hat, pen-hen, sun-fun',
          'Reading sight words smoothly: this, that, is, are, my, the',
          'Matching printed words to everyday object pictures',
        ],
      },
      {
        id: 'c1-eng-3',
        title: 'Ch 3: Articles (A / An), This-That & Naming Words',
        subtitle: 'Using "an" before vowels, pointing words, and Nouns',
        topicContext:
          'Class 1 English grammar teaching articles a/an, demonstratives this/that, and naming words.',
        keyTopics: [
          'Using "an" before vowel sounds (an apple, an owl) and "a" before consonants',
          'Naming words (Nouns) for person, place, animal, and thing',
          'Using "This" for near objects and "That" for far objects',
          'Capitalizing special names of people and pets',
        ],
      },
      {
        id: 'c1-eng-4',
        title: 'Ch 4: One & Many (Plurals) & Action Words',
        subtitle: 'Adding -s for plurals and spotting everyday doing verbs',
        topicContext:
          'Class 1 English grammar covering singular-plural nouns and basic action words.',
        keyTopics: [
          'Changing One (singular) to Many (plural) by adding -s (book → books)',
          'Using "is" for one thing and "are" for many things',
          'Action words (verbs) such as run, jump, eat, read, sleep',
          'Simple greeting expressions: Good morning, please, thank you',
        ],
      },
      {
        id: 'c1-eng-5',
        title: 'Ch 5: Describing Words, Pronouns & Punctuation',
        subtitle: 'Colour/size adjectives, I/he/she/it, capitals & full stops',
        topicContext:
          'Class 1 sentence skills covering adjectives, starter pronouns, capital letters, and full stops.',
        keyTopics: [
          'Describing words for colour, shape, and size (red ball, tall tree)',
          'Starter pronouns: I, you, he, she, it, we, they',
          'Starting every sentence with a capital letter and ending with (.)',
          'Using simple position words: in, on, under',
        ],
      },
      {
        id: 'c1-eng-6',
        title: 'Ch 6: Short Stories, Picture Reading & Sentences',
        subtitle: 'Reading 4-line stories and writing neat self-introduction sentences',
        topicContext:
          'Class 1 reading comprehension and guided sentence writing module.',
        keyTopics: [
          'Reading short 4-line animal and nature stories clearly',
          'Answering who, what, and where questions from pictures',
          'Completing fill-in-the-blank sentences using picture clues',
          'Writing 4 neat sentences about "Myself" and "My Family"',
        ],
      },
    ],
  },
  {
    courseId: 'class-1-evs',
    gradeLevel: 'class-1',
    title: 'Class 1 EVS: Body, Living World, Plants, Animals & Safety',
    track: 'Class 1 EVS & Nature',
    description:
      'All Class 1 EVS chapters: My Body & 5 Senses, Living vs Non-Living, Plants, Animals, Food & Hygiene, Family & Seasons.',
    subjectKind: 'science',
    modules: [
      {
        id: 'c1-evs-1',
        title: 'Ch 1: About Me, My Body Parts & Five Sense Organs',
        subtitle: 'Head, hands, legs and how eyes, ears, nose, tongue & skin help us',
        topicContext:
          'Class 1 EVS Chapter 1 teaching external body parts and the 5 sense organs.',
        keyTopics: [
          'Naming external body parts: head, eyes, ears, hands, fingers, knees, feet',
          'Five sense organs: eyes (see), ears (hear), nose (smell), tongue (taste), skin (feel)',
          'Matching each sense organ to daily observations',
          'Taking care of our eyes and ears safely',
        ],
      },
      {
        id: 'c1-evs-2',
        title: 'Ch 2: Living vs Non-Living Things Around Us',
        subtitle: 'How plants and animals grow, breathe & move vs stones and toys',
        topicContext:
          'Class 1 EVS Chapter 2 distinguishing living beings from natural and man-made non-living objects.',
        keyTopics: [
          'Living things grow, breathe, move, eat food, and feel changes',
          'Non-living things like chairs, books, and stones do not grow',
          'Natural things (Sun, moon, rivers, mountains) vs man-made things',
          'Observing our home and classroom surroundings',
        ],
      },
      {
        id: 'c1-evs-3',
        title: 'Ch 3: Plants Around Us & Growth Needs',
        subtitle: 'Big trees, small plants, leaves, flowers & sunlight/water needs',
        topicContext:
          'Class 1 EVS Chapter 3 covering types of plants and why plants need sunlight, air, water, and soil.',
        keyTopics: [
          'Plants need sunlight, clean air, water, and soil to grow green',
          'Identifying big trees (banyan, mango) and small garden herbs (tulsi, rose)',
          'Naming plant parts: roots, stem, green leaves, flowers, and fruits',
          'How plants give us fresh oxygen, fruits, shade, and wood',
        ],
      },
      {
        id: 'c1-evs-4',
        title: 'Ch 4: Domestic, Wild & Water Animals and Homes',
        subtitle: 'Cows, lions, birds, fish, animal homes & number of legs',
        topicContext:
          'Class 1 EVS Chapter 4 exploring domestic pets/farm animals, wild animals, birds, and water life.',
        keyTopics: [
          'Domestic/farm animals (cow, goat, dog, hen) vs wild animals (lion, elephant)',
          'Water animals like fish (living in ponds, rivers, seas) and amphibians (frog)',
          'Animal homes: bird nest, dog kennel, cow shed, bee hive',
          'Counting legs (cow = 4 legs, bird = 2 legs, insects = 6 legs)',
        ],
      },
      {
        id: 'c1-evs-5',
        title: 'Ch 5: Healthy Food, Clean Water & Good Habits',
        subtitle: 'Fresh fruits/vegetables, brushing twice, handwashing & manners',
        topicContext:
          'Class 1 EVS Chapter 5 teaching nutritious meals, water importance, daily hygiene, and manners.',
        keyTopics: [
          'Eating fresh fruits, green vegetables, milk, and grains to grow strong',
          'Drinking clean water and washing fruits before eating',
          'Daily hygiene: brushing teeth twice, bathing, washing hands before meals',
          'Polite golden words: please, thank you, sorry, excuse me',
        ],
      },
      {
        id: 'c1-evs-6',
        title: 'Ch 6: My Family, Neighbourhood, Seasons & Safety',
        subtitle: 'Parents, helpers, sunny/rainy/cold weather & road safety rules',
        topicContext:
          'Class 1 EVS Chapter 6 covering family bonds, school helpers, weather types, and safe behaviour.',
        keyTopics: [
          'Roles of family members and helping parents at home',
          'School & neighbourhood places: classroom, library, park, hospital',
          'Observing sunny, rainy, windy, and cold weather clothes',
          'Safety rules: never play with sharp knives, fire, or electric switches',
        ],
      },
    ],
  },
  {
    courseId: 'class-1-hindi',
    gradeLevel: 'class-1',
    title: 'Class 1 Hindi: हिंदी वर्णमाला, मात्राएँ व सरल शब्द',
    track: 'Class 1 Hindi (रिमझिम व व्याकरण)',
    description:
      'कक्षा 1 हिंदी का पूरा पाठ्यक्रम: स्वर (अ–अः), व्यंजन (क–ज्ञ), बिना मात्रा के शब्द, सभी मात्राएँ, रंग-फल व सरल वाक्य।',
    subjectKind: 'language',
    modules: [
      {
        id: 'c1-hin-1',
        title: 'पाठ 1: हिंदी स्वर (अ–अः) और व्यंजन (क–ज्ञ)',
        subtitle: 'सभी वर्णों की सही पहचान, शुद्ध उच्चारण और लेखन अभ्यास',
        topicContext:
          'कक्षा 1 हिंदी वर्णमाला पाठ जिसमें स्वर (अ से अः) और व्यंजन (क से ज्ञ) सिखाए गए हैं।',
        keyTopics: [
          'स्वर अ, आ, इ, ई, उ, ऊ, ऋ, ए, ऐ, ओ, औ, अं, अः की पहचान',
          'क वर्ग से प वर्ग और य, र, ल, व, श, ष, स, ह व्यंजन का उच्चारण',
          'चित्र देखकर पहला अक्षर पहचानना (अ से अनार, क से कमल)',
          'सही बनावट के साथ सुंदर वर्ण लिखने का अभ्यास',
        ],
      },
      {
        id: 'c1-hin-2',
        title: 'पाठ 2: दो, तीन और चार अक्षर वाले अमात्रिक शब्द',
        subtitle: 'घर, जल, कमल, मटर, अचकन जैसे बिना मात्रा के शब्द पढ़ना',
        topicContext:
          'कक्षा 1 बिना मात्रा वाले सरल शब्द जोड़कर पढ़ने और लिखने का अभ्यास।',
        keyTopics: [
          'दो अक्षर वाले शब्द: घर, जल, फल, नल, बस, चल',
          'तीन अक्षर वाले शब्द: कमल, मटर, सड़क, महल, कलम',
          'चार अक्षर वाले शब्द: अचकन, बरगद, थरमस, उपवन',
          'बिना मात्रा के छोटे वाक्य पढ़कर अर्थ समझना (रमन घर चल।)',
        ],
      },
      {
        id: 'c1-hin-3',
        title: 'पाठ 3: आ (ा), इ (ि) और ई (ी) की मात्राएँ',
        subtitle: 'मात्रा जोड़कर आम, दिन, किताब, माली, नदी जैसे शब्द बनाना',
        topicContext:
          'कक्षा 1 आ, इ तथा ई की मात्राओं की पहचान और शुद्ध उच्चारण।',
        keyTopics: [
          'आ (ा) की मात्रा: आम, काम, राजा, माला, पाठशाला',
          'छोटी इ (ि) की मात्रा (अक्षर से आगे): दिन, किताब, चिड़िया, हिरन',
          'बड़ी ई (ी) की मात्रा (अक्षर के पीछे): नदी, माली, नीला, दीदी',
          'इ और ई की ध्वनि में अंतर पहचानकर लिखना',
        ],
      },
      {
        id: 'c1-hin-4',
        title: 'पाठ 4: उ, ऊ, ए, ऐ, ओ, औ और अं-अः की मात्राएँ',
        subtitle: 'पुल-फूल, केला-थैला, मोर-पौधा और चंद्रबिंदु वाले शब्द',
        topicContext:
          'कक्षा 1 उ से अः तक शेष सभी मात्राओं का क्रमिक अभ्यास।',
        keyTopics: [
          'उ (ु) और ऊ (ू) की मात्रा: गुलाब, पुल, सूरज, फूल, तरबूज',
          'ए (े) और ऐ (ै) की मात्रा: केला, सेब, मेला, थैला, सैनिक',
          'ओ (ो) और औ (ौ) की मात्रा: मोर, तोता, कोयल, पौधा, खिलौना',
          'अं (ं) और चंद्रबिंदु (ँ) वाले शब्द: पतंग, चाँद, आँख, हंस',
        ],
      },
      {
        id: 'c1-hin-5',
        title: 'पाठ 5: रंग, फल, सब्ज़ी, पशु-पक्षी व गिनती (1–20)',
        subtitle: 'दैनिक शब्दावली, फलों-रंगों के नाम और 1 से 20 तक हिंदी गिनती',
        topicContext:
          'कक्षा 1 हिंदी शब्द-भंडार एवं दैनिक सामान्य ज्ञान।',
        keyTopics: [
          'रंगों के नाम: लाल, नीला, पीला, हरा, सफेद, काला, नारंगी',
          'फल व सब्ज़ियाँ: आम, सेब, केला, संतरा, आलू, टमाटर, मटर',
          'पशु-पक्षी: गाय, हाथी, शेर, मोर, तोता, कबूतर',
          'हिंदी गिनती 1 से 20 तक शब्दों व अंकों में (एक, दो, तीन... बीस)',
        ],
      },
      {
        id: 'c1-hin-6',
        title: 'पाठ 6: मेरा परिवार, सप्ताह के दिन व सरल वाक्य रचना',
        subtitle: 'सात दिनों के नाम, कविता पाठ व सुंदर छोटे वाक्य लिखना',
        topicContext:
          'कक्षा 1 वाक्य रचना, सप्ताह के दिन और नैतिक बाल-कविता अभ्यास।',
        keyTopics: [
          'सप्ताह के सात दिन: सोमवार, मंगलवार से रविवार तक क्रम',
          'मेरा परिवार और मेरे विद्यालय पर 4–5 सरल वाक्य',
          'छोटी बाल-कविताओं का लयबद्ध वाचन व भाव समझना',
          'वाक्य के अंत में पूर्ण विराम (।) लगाने की सही आदत',
        ],
      },
    ],
  },

  // ===================== CLASS 2 =====================
  {
    courseId: 'class-2-maths',
    gradeLevel: 'class-2',
    title: 'Class 2 Mathematics: 3-Digit Numbers, Operations, Time & Shapes',
    track: 'Class 2 Mathematics',
    description:
      'All Class 2 Maths chapters: 2D/3D Shapes, Place Value (H-T-O), Skip Counting, Addition, Subtraction, Multiplication Tables, Measurement & Clock.',
    subjectKind: 'maths',
    modules: [
      {
        id: 'c2-mat-1',
        title: 'Ch 1: What is Long, What is Round? (2D & 3D Shapes)',
        subtitle: 'Cube, cuboid, sphere, cylinder, cone, faces, edges & corners',
        topicContext:
          'Class 2 Maths Chapter 1 exploring flat 2D outlines and solid 3D shapes around us.',
        keyTopics: [
          'Recognizing 3D solids: cube, cuboid, cylinder, cone, and sphere',
          'Counting straight sides and corners on triangle, square, and rectangle',
          'Tracing flat 2D faces from 3D objects (e.g. cylinder traces a circle)',
          'Distinguishing curved surfaces from flat surfaces',
        ],
      },
      {
        id: 'c2-mat-2',
        title: 'Ch 2: Counting in Groups & 3-Digit Place Value (H-T-O)',
        subtitle: 'Hundreds, Tens, Ones blocks, expanded form & number comparison',
        topicContext:
          'Class 2 Maths Chapter 2 building 3-digit numbers up to 999 using Hundreds, Tens, and Ones.',
        keyTopics: [
          'Grouping 10 Tens into 1 Hundred (100 = 10 Tens)',
          'Writing 3-digit expanded form (e.g. 346 = 300 + 40 + 6)',
          'Comparing 3-digit numbers using <, >, and = signs',
          'Forming largest and smallest numbers from 3 given digits',
        ],
      },
      {
        id: 'c2-mat-3',
        title: 'Ch 3: Skip Counting, Even & Odd Numbers & Ordinal Order',
        subtitle: 'Skip counting by 2s, 5s, 10s and identifying even vs odd digits',
        topicContext:
          'Class 2 Maths Chapter 3 practicing skip-counting sequences, parity, and 1st–10th positions.',
        keyTopics: [
          'Skip counting forward/backward by 2s, 3s, 5s, and 10s',
          'Even numbers end in 0, 2, 4, 6, 8; odd numbers end in 1, 3, 5, 7, 9',
          'Using ordinal positions from 1st (First) to 10th (Tenth)',
          'Identifying ascending and descending number sequences',
        ],
      },
      {
        id: 'c2-mat-4',
        title: 'Ch 4: 2-Digit & 3-Digit Addition with Regrouping',
        subtitle: 'Adding Ones first, carrying to Tens, and solving money/word sums',
        topicContext:
          'Class 2 Maths Chapter 4 teaching column addition with carryover and mental tricks.',
        keyTopics: [
          'Aligning Hundreds, Tens, and Ones columns neatly before adding',
          'Regrouping (carrying 1 Ten) when Ones add up to 10 or more',
          'Mental addition using tens-first strategy (24 + 15 = 39)',
          'Checking addition word problems with two steps',
        ],
      },
      {
        id: 'c2-mat-5',
        title: 'Ch 5: Subtraction with Borrowing & Check by Addition',
        subtitle: 'Regrouping Tens to Ones (50 - 18 = 32) and difference stories',
        topicContext:
          'Class 2 Maths Chapter 5 mastering column subtraction with borrowing and verification.',
        keyTopics: [
          'Borrowing 1 Ten = 10 Ones when top digit is smaller than bottom digit',
          'Solving 2-digit & 3-digit subtraction (e.g. 50 - 18 = 32)',
          'Verifying subtraction answers using inverse addition (32 + 18 = 50)',
          'Distinguishing addition vs subtraction keywords in word problems',
        ],
      },
      {
        id: 'c2-mat-6',
        title: 'Ch 6: Multiplication as Repeated Addition (Tables 2–10)',
        subtitle: 'Equal groups, multiplication sign (×), and quick recall tables 2 to 10',
        topicContext:
          'Class 2 Maths Chapter 6 introducing multiplication arrays and times tables 2 through 10.',
        keyTopics: [
          'Writing repeated addition as multiplication (4 + 4 + 4 = 3 × 4 = 12)',
          'Building and recalling multiplication tables from 2 to 10',
          'Property of 0 and 1 in multiplication (n × 0 = 0, n × 1 = n)',
          'Introductory equal sharing (division preview) in groups',
        ],
      },
      {
        id: 'c2-mat-7',
        title: 'Ch 7: Length (cm/m), Weight (g/kg) & Capacity (mL/L)',
        subtitle: 'Choosing standard metric units and reading a ruler scale',
        topicContext:
          'Class 2 Maths Chapter 7 exploring standard measurement units for length, mass, and liquid volume.',
        keyTopics: [
          'Using centimetre (cm) for pencils and metre (m) for rooms (1 m = 100 cm)',
          'Comparing heavier and lighter weights in grams (g) and kilograms (kg)',
          'Measuring liquids in millilitres (mL) and litres (L)',
          'Estimating object lengths and reading a centimetre ruler',
        ],
      },
      {
        id: 'c2-mat-8',
        title: 'Ch 8: Clock Time, Calendar Months, Money & Data Tables',
        subtitle: 'Reading o’clock & half-past clocks, 12 months, notes/coins & pictographs',
        topicContext:
          'Class 2 Maths Chapter 8 covering analog time, calendar arithmetic, Indian money, and tally tables.',
        keyTopics: [
          'Reading hour and minute hands (60 minutes = 1 hour; half-past)',
          '7 days in a week and 12 months from January to December',
          'Adding rupees and paise notes/coins for simple shopping bills',
          'Reading picture charts (pictographs) to answer count questions',
        ],
      },
    ],
  },
  {
    courseId: 'class-2-english',
    gradeLevel: 'class-2',
    title: 'Class 2 English: Nouns, Verbs, Adjectives, Prepositions & Stories',
    track: 'Class 2 English',
    description:
      'Complete Class 2 English Grammar & Reading: Common/Proper Nouns, Plurals, Pronouns, Verbs, Adjectives, Prepositions & Comprehension.',
    subjectKind: 'language',
    modules: [
      {
        id: 'c2-eng-1',
        title: 'Ch 1: Common & Proper Nouns and Gender Pairs',
        subtitle: 'General vs special capitalized names and masculine/feminine pairs',
        topicContext:
          'Class 2 English Grammar Chapter 1 distinguishing common nouns from proper nouns and gender words.',
        keyTopics: [
          'Common nouns (city, girl, river) vs Proper nouns (Delhi, Riya, Ganga)',
          'Always starting proper nouns and days/months with a capital letter',
          'Matching gender pairs (boy-girl, king-queen, lion-lioness)',
          'Identifying nouns in everyday classroom sentences',
        ],
      },
      {
        id: 'c2-eng-2',
        title: 'Ch 2: Singular & Plural Forms (-s, -es, -ies)',
        subtitle: 'Forming boxes, babies, leaves, and matching is/are cleanly',
        topicContext:
          'Class 2 English Grammar Chapter 2 teaching plural rules beyond simple -s.',
        keyTopics: [
          'Adding -s to regular nouns (book → books, tree → trees)',
          'Adding -es after s, x, ch, sh, o (box → boxes, mango → mangoes)',
          'Changing consonant + y to -ies (baby → babies, story → stories)',
          'Pairing plural subjects with plural verbs (children play / birds fly)',
        ],
      },
      {
        id: 'c2-eng-3',
        title: 'Ch 3: Pronouns & Helping Verbs (is, am, are, was, were)',
        subtitle: 'Replacing repeated nouns smoothly and matching present/past forms',
        topicContext:
          'Class 2 English Grammar Chapter 3 covering personal pronouns and be-verbs.',
        keyTopics: [
          'Personal pronouns: I, we, you, he, she, it, they',
          'Present helping verbs: I am, he/she/it is, we/you/they are',
          'Past helping verbs: was (singular) vs were (plural/you)',
          'Using has (singular) vs have (I/you/plural)',
        ],
      },
      {
        id: 'c2-eng-4',
        title: 'Ch 4: Action Verbs, Adjectives & Opposite Words',
        subtitle: 'Spotting doing words, colour/quality adjectives & antonyms',
        topicContext:
          'Class 2 English Grammar Chapter 4 on action verbs, describing words, and opposite pairs.',
        keyTopics: [
          'Action verbs showing what someone does (runs, reads, jumps, sings)',
          'Describing words (adjectives) for size, colour, shape, and taste',
          'Common opposite pairs: big-small, hot-cold, fast-slow, happy-sad',
          'Expanding plain sentences with descriptive adjectives',
        ],
      },
      {
        id: 'c2-eng-5',
        title: 'Ch 5: Prepositions & Conjunctions (Joining Words)',
        subtitle: 'Using in, on, under, behind, between and joining with and/but/or',
        topicContext:
          'Class 2 English Grammar Chapter 5 teaching place prepositions and simple conjunctions.',
        keyTopics: [
          'Prepositions showing place: in, on, under, over, behind, in front of',
          'Using "and" to add ideas, "but" for contrast, "or" for choice',
          'Choosing "a", "an", or "the" correctly in short paragraphs',
          'Spotting position phrases in picture descriptions',
        ],
      },
      {
        id: 'c2-eng-6',
        title: 'Ch 6: Punctuation, Jumbled Sentences & Picture Stories',
        subtitle: 'Statements (.) vs questions (?), arranging words & reading answers',
        topicContext:
          'Class 2 English Writing & Comprehension module on punctuation and 5-line story reading.',
        keyTopics: [
          'Ending telling sentences with (.) and asking sentences with (?)',
          'Unscrambling jumbled words into meaningful sentences',
          'Reading 5-sentence short stories and answering key facts',
          'Writing a 5-sentence paragraph on My School or My Favourite Season',
        ],
      },
    ],
  },
  {
    courseId: 'class-2-evs',
    gradeLevel: 'class-2',
    title: 'Class 2 EVS: Body, Plants, Animals, Food, Seasons & Safety',
    track: 'Class 2 EVS & Science',
    description:
      'Complete Class 2 EVS syllabus: Growth & Posture, Plant Types, Animal Uses, Balanced Diet, Houses & Seasons, Transport & Road Safety.',
    subjectKind: 'science',
    modules: [
      {
        id: 'c2-evs-1',
        title: 'Ch 1: Growing Up, Internal Organs & Good Posture',
        subtitle: 'Bones, muscles, brain, heart, lungs & healthy sitting/standing habits',
        topicContext:
          'Class 2 EVS Chapter 1 introducing internal body organs, bones/muscles, and upright posture.',
        keyTopics: [
          'How babies grow into children, adults, and elders over time',
          'Role of skeleton bones & muscles in walking, lifting, and playing',
          'Basic internal organs: brain (thinks), heart (pumps blood), lungs (breathe)',
          'Maintaining straight back posture while reading and sitting',
        ],
      },
      {
        id: 'c2-evs-2',
        title: 'Ch 2: Types of Plants & Things We Get from Plants',
        subtitle: 'Trees, shrubs, herbs, climbers, creepers & daily plant products',
        topicContext:
          'Class 2 EVS Chapter 2 classifying plants by stem height/strength and listing plant uses.',
        keyTopics: [
          'Trees (strong trunk), shrubs (bushy stems), herbs (soft green stems)',
          'Climbers (money plant, pea) needing support vs creepers (pumpkin)',
          'Foods from plants: cereals, pulses, fruits, vegetables, spices, tea',
          'Non-food uses: cotton cloth, paper, timber wood, medicines (tulsi/neem)',
        ],
      },
      {
        id: 'c2-evs-3',
        title: 'Ch 3: Useful Animals, Habitats & Caring for Pets',
        subtitle: 'Milk/wool/honey providers, herbivores vs carnivores & animal care',
        topicContext:
          'Class 2 EVS Chapter 3 covering how animals help us, what they eat, and kindness to animals.',
        keyTopics: [
          'Animals giving us milk (cow/buffalo), wool (sheep), honey (bees)',
          'Plant-eaters vs flesh-eaters vs both-eaters in simple habitats',
          'Land, water, and tree homes of animals and birds',
          'Feeding pets clean food and never teasing street animals',
        ],
      },
      {
        id: 'c2-evs-4',
        title: 'Ch 4: Balanced Meals, Food Groups & Clean Water',
        subtitle: 'Energy-giving, body-building & protective foods plus water purity',
        topicContext:
          'Class 2 EVS Chapter 4 teaching the three food groups, meal manners, and safe drinking water.',
        keyTopics: [
          'Energy-giving foods: rice, wheat rotis, potatoes, ghee/butter',
          'Body-building foods: milk, dal/pulses, paneer, nuts',
          'Protective foods: fresh fruits and green leafy vegetables',
          'Boiling/filtering drinking water and avoiding uncovered junk food',
        ],
      },
      {
        id: 'c2-evs-5',
        title: 'Ch 5: Houses, Seasonal Clothes & Indian Weather',
        subtitle: 'Kuchcha vs pucca houses, Summer, Monsoon, Winter & Spring life',
        topicContext:
          'Class 2 EVS Chapter 5 exploring house types, fabrics (cotton/wool), and India’s main seasons.',
        keyTopics: [
          'Kuchcha houses (mud/straw), pucca houses (brick/cement), igloos & tents',
          'Summer heat: light cotton clothes, cooling drinks, and shade',
          'Monsoon rains: umbrellas, raincoats, and filling ponds/rivers',
          'Winter cold: woollen sweaters/blankets; Spring blooming flowers',
        ],
      },
      {
        id: 'c2-evs-6',
        title: 'Ch 6: Transport, Directions, Festivals & Road Safety',
        subtitle: 'Land/water/air travel, traffic lights, zebra crossing & Earth care',
        topicContext:
          'Class 2 EVS Chapter 6 covering transport modes, traffic rules, harvest/national festivals, and recycling.',
        keyTopics: [
          'Land (train/bus), Water (ship/boat), and Air (aeroplane/helicopter) transport',
          'Traffic lights: Red = Stop, Yellow = Wait/Ready, Green = Go',
          'Crossing roads only at zebra crossings after looking left and right',
          'Celebrating national & harvest festivals and planting saplings',
        ],
      },
    ],
  },
  {
    courseId: 'class-2-hindi',
    gradeLevel: 'class-2',
    title: 'Class 2 Hindi: मात्राएँ, संज्ञा, लिंग-वचन, क्रिया व अनुच्छेद',
    track: 'Class 2 Hindi',
    description:
      'कक्षा 2 हिंदी के सभी पाठ: मात्राएँ व संयुक्ताक्षर, संज्ञा, लिंग, वचन, क्रिया व विशेषण, विलोम-पर्यायवाची और राष्ट्रीय प्रतीक।',
    subjectKind: 'language',
    modules: [
      {
        id: 'c2-hin-1',
        title: 'पाठ 1: सभी मात्राएँ, संयुक्ताक्षर और द्वित्व व्यंजन',
        subtitle: 'क्ष, त्र, ज्ञ, श्र और कच्चा, बच्चा, पत्ता जैसे शब्दों का शुद्ध अभ्यास',
        topicContext:
          'कक्षा 2 हिंदी मात्रा पुनरावृत्ति एवं संयुक्ताक्षर तथा द्वित्व व्यंजन का शुद्ध ज्ञान।',
        keyTopics: [
          'सभी स्वर मात्राओं का अंतर: दिन-दीन, पुल-फूल, मेल-मैल, ओर-और',
          'संयुक्ताक्षर शब्द: कक्षा (क्ष), पत्र (त्र), ज्ञान (ज्ञ), श्रम (श्र)',
          'द्वित्व व संयुक्त व्यंजन: बच्चा, पक्का, प्यारा, बिल्ली',
          'श्रुतलेख (Dictation) से शुद्ध वर्तनी लिखने की आदत',
        ],
      },
      {
        id: 'c2-hin-2',
        title: 'पाठ 2: संज्ञा (नाम वाले शब्द) व वाक्य पहचान',
        subtitle: 'व्यक्ति, वस्तु, स्थान, प्राणी और भाव के सरल नाम वाले शब्द',
        topicContext:
          'कक्षा 2 हिंदी व्याकरण में संज्ञा की परिभाषा और दैनिक उदाहरण।',
        keyTopics: [
          'संज्ञा की सरल परिभाषा: किसी भी नाम बताने वाले शब्द को संज्ञा कहते हैं',
          'व्यक्ति (राम, माँ), वस्तु (कलम, मेज़), स्थान (दिल्ली, स्कूल), प्राणी (हाथी)',
          'वाक्यों में से संज्ञा शब्द छाँटकर रेखांकित करना',
          'चित्र देखकर उससे संबंधित 5 संज्ञा शब्द लिखना',
        ],
      },
      {
        id: 'c2-hin-3',
        title: 'पाठ 3: लिंग (पुल्लिंग-स्त्रीलिंग) और वचन (एकवचन-बहुवचन)',
        subtitle: 'राजा-रानी, लड़का-लड़की तथा तारा-तारे, किताब-किताबें परिवर्तन',
        topicContext:
          'कक्षा 2 हिंदी व्याकरण में लिंग और वचन के नियम तथा वाक्य प्रयोग।',
        keyTopics: [
          'पुल्लिंग और स्त्रीलिंग जोड़े: पिता-माता, शेर-शेरनी, छात्र-छात्रा',
          'एकवचन (एक संख्या) से बहुवचन (अनेक संख्या): लड़का-लड़के, आँख-आँखें',
          'इकारांत व ईकारांत बहुवचन: तितली-तितलियाँ, नदी-नदियाँ',
          'वाक्य में लिंग और वचन के अनुसार सही क्रिया बदलना',
        ],
      },
      {
        id: 'c2-hin-4',
        title: 'पाठ 4: क्रिया (काम वाले शब्द) और विशेषण परिचय',
        subtitle: 'पढ़ना, खेलना, दौड़ना क्रिया व मीठा, बड़ा, लाल जैसे विशेषण',
        topicContext:
          'कक्षा 2 हिंदी व्याकरण जिसमें क्रिया और विशेषण शब्दों का अंतर समझाया गया है।',
        keyTopics: [
          'क्रिया: किसी काम के करने या होने वाले शब्द (लिखना, खाना, सोना)',
          'विशेषण: संज्ञा की विशेषता (रंग, आकार, संख्या, स्वाद) बताने वाले शब्द',
          'उदाहरण: "मीठा आम", "नीला आसमान", "चार किताबें"',
          'उचित क्रिया और विशेषण भरकर वाक्य पूरे करना',
        ],
      },
      {
        id: 'c2-hin-5',
        title: 'पाठ 5: विलोम शब्द, पर्यायवाची व महीनों के नाम',
        subtitle: 'उलटे अर्थ वाले शब्द, समानार्थी शब्द व जनवरी–दिसंबर/ऋतुएँ',
        topicContext:
          'कक्षा 2 हिंदी शब्दावली एवं कैलेंडर व ऋतुओं का ज्ञान।',
        keyTopics: [
          'विलोम शब्द: दिन-रात, ऊपर-नीचे, अंदर-बाहर, हँसना-रोना, अच्छा-बुरा',
          'पर्यायवाची शब्द: सूर्य (सूरज, रवि), पानी (जल, नीर), फूल (पुष्प, सुमन)',
          'साल के 12 महीनों और मुख्य ऋतुओं (गर्मी, वर्षा, सर्दी, बसंत) के नाम',
          'समान ध्वनि वाले तुकांत शब्द (रात-बात, काम-नाम)',
        ],
      },
      {
        id: 'c2-hin-6',
        title: 'पाठ 6: भारत के राष्ट्रीय प्रतीक, कविता व अनुच्छेद पठन',
        subtitle: 'तिरंगा, मोर, बाघ, कमल तथा गद्यांश पढ़कर उत्तर लिखना',
        topicContext:
          'कक्षा 2 सामान्य ज्ञान व अपठित पठन अभ्यास।',
        keyTopics: [
          'राष्ट्रीय प्रतीक: तिरंगा (ध्वज), मोर (पक्षी), बाघ (पशु), कमल (फूल)',
          'पेड़ लगाने, पानी बचाने और स्वच्छता रखने के नियम',
          '5–6 पंक्तियों का गद्यांश पढ़कर सरल प्रश्नों के उत्तर देना',
          '"मेरा प्रिय मित्र" या "मेरा विद्यालय" पर 5 सुंदर वाक्य लिखना',
        ],
      },
    ],
  },

  // ===================== CLASS 3 =====================
  {
    courseId: 'class-3-maths',
    gradeLevel: 'class-3',
    title: 'Class 3 Mathematics: 4-Digit Numbers, Multiplication, Division & Fractions',
    track: 'Class 3 Mathematics',
    description:
      'All Class 3 NCERT Maths chapters: Symmetry & Views, 4-Digit Numbers, Addition/Subtraction, Length, Multiplication, Division, Fractions & Data.',
    subjectKind: 'maths',
    modules: [
      {
        id: 'c3-mat-1',
        title: 'Ch 1: Where to Look From (Symmetry & Views)',
        subtitle: 'Top view vs side/front view and mirror symmetry halves',
        topicContext:
          'Class 3 Maths Chapter 1 exploring perspective views and lines of symmetry.',
        keyTopics: [
          'Drawing top, front, and side views of household objects',
          'Checking whether a shape folds along a mirror line of symmetry',
          'Completing symmetric rangoli and grid patterns',
          'Counting corners, straight edges, and curved edges on tangrams',
        ],
      },
      {
        id: 'c3-mat-2',
        title: 'Ch 2: Numbers up to 10,000 & Place Value',
        subtitle: 'Thousands, Hundreds, Tens, Ones, successor-predecessor & rounding',
        topicContext:
          'Class 3 Maths Chapter 2 reading, writing, expanding, and ordering 4-digit numbers.',
        keyTopics: [
          'Place value & face value in 4-digit numbers (4,528 = 4000+500+20+8)',
          'Finding successor (+1) and predecessor (-1) of any number',
          'Comparing numbers up to 9,999 in ascending & descending order',
          'Skip counting by 10s, 50s, and 100s on number jumps',
        ],
      },
      {
        id: 'c3-mat-3',
        title: 'Ch 3: 3-Digit & 4-Digit Addition and Subtraction',
        subtitle: 'Regrouping across Hundreds/Thousands and multi-step word stories',
        topicContext:
          'Class 3 Maths Chapter 3 mastering column addition, subtraction across zeroes, and estimation.',
        keyTopics: [
          'Adding 3- and 4-digit numbers with multiple carryovers',
          'Subtracting across zeroes (e.g. 500 - 246 = 254)',
          'Estimating sums by rounding to the nearest 10 or 100',
          'Checking subtraction via addition in two-step problems',
        ],
      },
      {
        id: 'c3-mat-4',
        title: 'Ch 4: Length Measurement (cm, m & km)',
        subtitle: 'Converting metres to centimetres (1 m = 100 cm) & comparing distances',
        topicContext:
          'Class 3 Maths Chapter 4 teaching ruler measurement in cm and unit conversions between cm, m, km.',
        keyTopics: [
          '1 metre = 100 centimetres and 1 kilometre = 1,000 metres',
          'Converting mixed units (e.g. 3 m 45 cm = 345 cm)',
          'Adding and subtracting lengths of ribbons, ropes, and paths',
          'Choosing cm, m, or km appropriately for objects and cities',
        ],
      },
      {
        id: 'c3-mat-5',
        title: 'Ch 5: Multiplication Tables & 2-Digit Products',
        subtitle: 'Tables up to 15, multiplying by 10/100 & 2-digit by 1/2-digit sums',
        topicContext:
          'Class 3 Maths Chapter 5 building multi-digit multiplication fluency.',
        keyTopics: [
          'Multiplication properties: commutative order (7×6 = 6×7 = 42)',
          'Multiplying quickly by 10 and 100 (24 × 10 = 240)',
          'Column and expanded box multiplication of 2- and 3-digit numbers',
          'Solving real-life multiplication stories (rows × items)',
        ],
      },
      {
        id: 'c3-mat-6',
        title: 'Ch 6: Division as Equal Sharing & Remainder',
        subtitle: 'Dividend, divisor, quotient, remainder & division-multiplication link',
        topicContext:
          'Class 3 Maths Chapter 6 connecting division with equal sharing and repeated subtraction.',
        keyTopics: [
          'Equal grouping & repeated subtraction model of division (36 ÷ 4 = 9)',
          'Understanding Dividend = Divisor × Quotient + Remainder',
          'Zero rules: 0 ÷ n = 0, and dividing by 1 gives the number itself',
          'Long division of 2-digit & 3-digit numbers by a 1-digit divisor',
        ],
      },
      {
        id: 'c3-mat-7',
        title: 'Ch 7: Introductory Fractions (Halves, Quarters, Thirds)',
        subtitle: 'Numerator & denominator, shaded shapes & comparing like fractions',
        topicContext:
          'Class 3 Maths Chapter 7 introducing parts of a whole and parts of a collection.',
        keyTopics: [
          'Writing fractions as Numerator / Denominator (e.g. 1/4 of a pizza)',
          'Finding half (1/2), quarter (1/4), and three-quarters (3/4) of collections',
          'Comparing like fractions with the same denominator (3/8 > 2/8)',
          'Identifying whole as 2/2, 3/3, or 4/4 equal parts',
        ],
      },
      {
        id: 'c3-mat-8',
        title: 'Ch 8: Time, Weight, Money Bills & Pictographs',
        subtitle: 'Reading clocks to 5 minutes, grams/kg, rate charts & pictograph scales',
        topicContext:
          'Class 3 Maths Chapter 8 uniting clock precision, metric mass/volume, money bills, and data graphs.',
        keyTopics: [
          'Reading quarter-past, half-past, and 5-minute intervals on a clock',
          '1 kg = 1,000 g and 1 Litre = 1,000 mL unit conversions',
          'Preparing simple shopping bills with rupees and paise (₹1 = 100 p)',
          'Interpreting pictographs with 1 symbol = 2 or 5 items',
        ],
      },
    ],
  },
  {
    courseId: 'class-3-science',
    gradeLevel: 'class-3',
    title: 'Class 3 Science: Plants, Seeds, Animals, Birds, Body & Soil',
    track: 'Class 3 Science',
    description:
      'All Class 3 Science chapters: Living Things, Plants & Photosynthesis, Seed Germination, Food Chains, Birds, Human Organs & Soil.',
    subjectKind: 'science',
    modules: [
      {
        id: 'c3-sci-1',
        title: 'Ch 1: Living Organisms & Characteristics of Life',
        subtitle: 'Growth, movement, breathing, nutrition, reproduction & response',
        topicContext:
          'Class 3 Science Chapter 1 examining what defines living plants and animals.',
        keyTopics: [
          'Living beings need food/water, breathe air, grow, and reproduce',
          'How plants respond to sunlight and touch-me-not leaves fold',
          'How animals breathe (lungs, gills in fish, spiracles in insects)',
          'Differences between natural non-living objects and living organisms',
        ],
      },
      {
        id: 'c3-sci-2',
        title: 'Ch 2: Parts of a Plant & Photosynthesis Basics',
        subtitle: 'Taproot vs fibrous root, stem conduction & leaf food-making',
        topicContext:
          'Class 3 Science Chapter 2 teaching plant root systems, stem transport, and photosynthesis.',
        keyTopics: [
          'Taproot (carrot, mustard) vs fibrous roots (wheat, grass) absorbing water',
          'Stem carrying water & minerals up and holding branches toward light',
          'Green leaves with chlorophyll preparing food using sunlight, CO₂ & water',
          'Tiny leaf pores (stomata) that exchange gases with the air',
        ],
      },
      {
        id: 'c3-sci-3',
        title: 'Ch 3: Seed Germination, Flowers & Seed Dispersal',
        subtitle: 'Seed coat, cotyledons, embryo & sprouting conditions (air, water, warmth)',
        topicContext:
          'Class 3 Science Chapter 3 exploring how flowers form fruits/seeds and how seeds sprout.',
        keyTopics: [
          'Parts of a seed: seed coat, stored food (cotyledons), baby plant',
          'Three essentials for germination: air, moisture (water), and warmth',
          'Seed dispersal by wind (dandelion), water (coconut), and animals',
          'Importance of pollination by bees and butterflies',
        ],
      },
      {
        id: 'c3-sci-4',
        title: 'Ch 4: Animal Feeding Habits & Food Chains',
        subtitle: 'Herbivores, carnivores, omnivores, teeth shapes & producer-consumer chains',
        topicContext:
          'Class 3 Science Chapter 4 studying animal diets, specialized teeth, and food chains.',
        keyTopics: [
          'Herbivores (cow, deer) have flat grinding teeth; Carnivores (lion) have sharp canines',
          'Omnivores (bear, crow) eat both plants and animal food',
          'Food chains always begin with green plants (producers): Grass → Deer → Lion',
          'Gnawing animals (squirrel, rat) and lapping/sucking feeders',
        ],
      },
      {
        id: 'c3-sci-5',
        title: 'Ch 5: Birds — Beaks, Claws, Feathers & Nests',
        subtitle: 'How beak and foot shape reveal a bird’s food and habitat',
        topicContext:
          'Class 3 Science Chapter 5 exploring bird flight adaptations, beak types, and nesting.',
        keyTopics: [
          'Flight feathers, down feathers (warmth), and lightweight hollow bones',
          'Beaks adapted to diet: short cracking (sparrow), hooked tearing (eagle), flat filtering (duck)',
          'Bird claws for perching, swimming (webbed feet), and wading',
          'Nest types built by weaverbirds, woodpeckers, and tailorbirds',
        ],
      },
      {
        id: 'c3-sci-6',
        title: 'Ch 6: Human Organ Systems, Soil Layers & Clean Water',
        subtitle: 'Breathing, digestion, circulation, topsoil/humus & water conservation',
        topicContext:
          'Class 3 Science Chapter 6 connecting human organs, soil fertility, and saving water/air.',
        keyTopics: [
          'Organ systems: lungs (breathing), stomach (digestion), heart (pumping blood), brain',
          'Soil layers: dark fertile humus/topsoil, clay, sand, and gravel stones',
          'Earthworms loosening soil and helping plant roots breathe',
          'Rainwater harvesting and keeping air and rivers pollution-free',
        ],
      },
    ],
  },
  {
    courseId: 'class-3-english',
    gradeLevel: 'class-3',
    title: 'Class 3 English: Pronouns, Irregular Plurals, Tenses & Paragraphs',
    track: 'Class 3 English',
    description:
      'All Class 3 English Grammar & Composition chapters: Countable Nouns, Irregular Plurals, Pronouns, Tenses, Degrees & Paragraphs.',
    subjectKind: 'language',
    modules: [
      {
        id: 'c3-eng-1',
        title: 'Ch 1: Nouns, Collective Nouns & Irregular Plurals',
        subtitle: 'Child → children, tooth → teeth, mouse → mice & countable vs uncountable',
        topicContext:
          'Class 3 English Grammar Chapter 1 focusing on collective nouns and irregular plural forms.',
        keyTopics: [
          'Irregular plurals: child → children, tooth → teeth, foot → feet, mouse → mice',
          'Countable nouns (apples, chairs) vs Uncountable nouns (water, sugar, sand)',
          'Collective nouns: a flock of birds, a bunch of keys, a herd of cows',
          'Apostrophe with s (Riya’s bag) to show belonging',
        ],
      },
      {
        id: 'c3-eng-2',
        title: 'Ch 2: Personal & Possessive Pronouns',
        subtitle: 'Subject/object pronouns (he/him, they/them) and mine/yours/theirs',
        topicContext:
          'Class 3 English Grammar Chapter 2 teaching clean pronoun substitution in sentences.',
        keyTopics: [
          'Replacing nouns cleanly (Rohan plays → He plays; Meena & I → We)',
          'Object pronouns after verbs/prepositions (me, him, her, us, them)',
          'Possessive pronouns: my/mine, your/yours, his, her/hers, their/theirs',
          'Avoiding repeated nouns inside a 4-sentence story',
        ],
      },
      {
        id: 'c3-eng-3',
        title: 'Ch 3: Simple Present, Past & Future Tenses',
        subtitle: 'Verb agreement (-s/-es), regular/irregular past & "will" future',
        topicContext:
          'Class 3 English Grammar Chapter 3 mastering the three simple tenses.',
        keyTopics: [
          'Simple Present for daily habits (The Sun rises; She reads daily)',
          'Simple Past regular (-ed) and irregular verbs (go → went, eat → ate)',
          'Simple Future using will/shall (We will visit the museum tomorrow)',
          'Changing affirmative sentences into negative (do not / did not)',
        ],
      },
      {
        id: 'c3-eng-4',
        title: 'Ch 4: Adjectives (Degrees of Comparison) & Adverbs',
        subtitle: 'Positive, comparative (-er) & superlative (-est) + adverbs (-ly)',
        topicContext:
          'Class 3 English Grammar Chapter 4 covering degrees of adjectives and manner adverbs.',
        keyTopics: [
          'Comparing two or more nouns: tall → taller → tallest; good → better → best',
          'Adverbs of manner telling how an action happens (walks slowly, speaks softly)',
          'Conjunctions: and, but, or, because to join clauses',
          'Prefix un- and dis- opposites (happy → unhappy, like → dislike)',
        ],
      },
      {
        id: 'c3-eng-5',
        title: 'Ch 5: Reading Comprehension & Paragraph Writing',
        subtitle: 'Answering unseen passages and writing clean 6-line paragraphs',
        topicContext:
          'Class 3 English Comprehension & Writing module developing reading accuracy and paragraph flow.',
        keyTopics: [
          'Scanning short passages to find exact who/why/how answers',
          'Inferring word meanings from context clues',
          'Planning a 6-sentence paragraph with clear beginning, middle, and ending',
          'Writing an informal thank-you note to a friend or grandparent',
        ],
      },
    ],
  },
  {
    courseId: 'class-3-social',
    gradeLevel: 'class-3',
    title: 'Class 3 Social Studies: Earth, Maps, Directions & Indian Communities',
    track: 'Class 3 Social Studies',
    description:
      'All Class 3 Social Studies chapters: Our Earth & Globes, Cardinal Directions, Continents & Oceans, Indian Cities & Community Helpers.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c3-soc-1',
        title: 'Ch 1: Our Planet Earth, Globes & Flat Maps',
        subtitle: 'Why Earth looks blue from space, globes vs maps, and map legends',
        topicContext:
          'Class 3 Social Studies Chapter 1 comparing 3D globes and 2D flat maps.',
        keyTopics: [
          'Earth’s shape, atmosphere, and why 71% water makes it the Blue Planet',
          'Globe (true 3D model) vs Map (flat drawing easy to carry)',
          'Reading map titles, symbols (keys), and blue-green-brown map colours',
          'Sketching a simple neighbourhood map with landmarks',
        ],
      },
      {
        id: 'c3-soc-2',
        title: 'Ch 2: Four Cardinal Directions & Compass Navigation',
        subtitle: 'North, South, East, West using sunrise orientation and a compass',
        topicContext:
          'Class 3 Social Studies Chapter 2 mastering cardinal directions in real life and on maps.',
        keyTopics: [
          'Sun rises in the East and sets in the West; facing East puts North on your left',
          'Compass needle always points toward Geographic North',
          'Standard map orientation: Top = North, Bottom = South, Right = East, Left = West',
          'Locating school rooms, gates, and nearby buildings using directions',
        ],
      },
      {
        id: 'c3-soc-3',
        title: 'Ch 3: Continents, Oceans & India’s Neighbours',
        subtitle: 'Seven continents, five oceans, Asia, India’s states & borders',
        topicContext:
          'Class 3 Social Studies Chapter 3 introducing world continents, oceans, and India’s location.',
        keyTopics: [
          'Seven continents: Asia (largest), Africa, North/South America, Europe, Australia, Antarctica',
          'Five oceans: Pacific (largest), Atlantic, Indian, Southern, Arctic',
          'India lies in southern Asia bordered by the Indian Ocean, Bay of Bengal & Arabian Sea',
          'New Delhi as capital and neighbouring countries around India',
        ],
      },
      {
        id: 'c3-soc-4',
        title: 'Ch 4: Indian Cities, Transport & Communication',
        subtitle: 'Metro cities, roadways/railways/airways, postal letters & internet',
        topicContext:
          'Class 3 Social Studies Chapter 4 studying major Indian cities and modern travel/communication.',
        keyTopics: [
          'Major Indian cities: Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad',
          'Land, rail, sea/water, and air transport connecting towns and villages',
          'Postal letters & PIN codes vs telephones, emails, and video calls',
          'Respecting traffic signals and clean public transport stations',
        ],
      },
      {
        id: 'c3-soc-5',
        title: 'Ch 5: Community Helpers, Heritage & Festivals of India',
        subtitle: 'Doctors, teachers, farmers, postman & national/harvest festivals',
        topicContext:
          'Class 3 Social Studies Chapter 5 celebrating civic helpers and India’s cultural diversity.',
        keyTopics: [
          'Roles of farmers, teachers, doctors, postmen, police, and sanitation workers',
          'National festivals: Independence Day, Republic Day, Gandhi Jayanti',
          'Harvest & seasonal festivals: Pongal, Baisakhi, Onam, Makar Sankranti, Bihu',
          'Unity in diversity across regional foods, dresses, and languages',
        ],
      },
    ],
  },
  {
    courseId: 'class-3-hindi',
    gradeLevel: 'class-3',
    title: 'Class 3 Hindi: भाषा, संज्ञा-सर्वनाम, पर्यायवाची, क्रिया व अनुच्छेद',
    track: 'Class 3 Hindi',
    description:
      'कक्षा 3 हिंदी के सभी पाठ: भाषा व वर्ण-विचार, लिंग-वचन व सर्वनाम, पर्यायवाची-विलोम, क्रिया व काल तथा अपठित गद्यांश।',
    subjectKind: 'language',
    modules: [
      {
        id: 'c3-hin-1',
        title: 'पाठ 1: भाषा, लिपि, वर्ण-विचार व अनुस्वार-अनुनासिक',
        subtitle: 'मौखिक-लिखित भाषा, देवनागरी लिपि तथा ं / ँ व र के रूप (रेफ/पदेन)',
        topicContext:
          'कक्षा 3 हिंदी व्याकरण पाठ 1 जिसमें भाषा के रूप, देवनागरी लिपि और र के विभिन्न रूप सिखाए गए हैं।',
        keyTopics: [
          'भाषा के दो रूप: मौखिक (बोलकर/सुनकर) और लिखित (लिखकर/पढ़कर)',
          'हिंदी की लिपि देवनागरी है; वर्णों के दो भेद — स्वर व व्यंजन',
          'अनुस्वार (बंदर, पंखा) और अनुनासिक/चंद्रबिंदु (चाँद, गाँव) में अंतर',
          'र के रूप: सामान्य (रथ), रेफ (सूर्य, कर्म), पदेन (प्रणाम, ट्रक)',
        ],
      },
      {
        id: 'c3-hin-2',
        title: 'पाठ 2: संज्ञा, लिंग, वचन और सर्वनाम प्रयोग',
        subtitle: 'पुल्लिंग-स्त्रीलिंग, एकवचन-बहुवचन व मैं/हम/तुम/वह सर्वनाम',
        topicContext:
          'कक्षा 3 हिंदी व्याकरण जिसमें संज्ञा के स्थान पर सर्वनाम और लिंग-वचन नियम शामिल हैं।',
        keyTopics: [
          'पुल्लिंग-स्त्रीलिंग परिवर्तन: राजा-रानी, बालक-बालिका, मोर-मोरनी',
          'एकवचन-बहुवचन: तितली-तितलियाँ, गमला-गमले, वस्तु-वस्तुएँ',
          'सर्वनाम: संज्ञा की पुनरावृत्ति रोकने हेतु मैं, तुम, वह, वे, यह का प्रयोग',
          'वाक्य में कर्ता के लिंग-वचन के अनुसार सही क्रिया रूप चुनना',
        ],
      },
      {
        id: 'c3-hin-3',
        title: 'पाठ 3: पर्यायवाची, विलोम व वाक्यांश के लिए एक शब्द',
        subtitle: 'शब्द-भंडार बढ़ाना और समानार्थी व एक शब्द प्रतिस्थापन',
        topicContext:
          'कक्षा 3 हिंदी शब्दावली पाठ जिसमें पर्यायवाची, विलोम और वाक्यांश के लिए एक शब्द सिखाए गए हैं।',
        keyTopics: [
          'पर्यायवाची: सूर्य (रवि, दिनकर), जल (नीर, सलिल), पेड़ (वृक्ष, तरु)',
          'विलोम शब्द: प्रकाश-अंधकार, सच-झूठ, नया-पुराना, परिश्रम-आलस्य',
          'अनेक शब्दों के लिए एक शब्द: खेती करने वाला (किसान), पढ़ाने वाला (शिक्षक)',
          'सामान्य वर्तनी अशुद्धियों को सुधारकर शुद्ध शब्द लिखना',
        ],
      },
      {
        id: 'c3-hin-4',
        title: 'पाठ 4: क्रिया, विशेषण, काल परिचय व विराम चिह्न',
        subtitle: 'काम वाले शब्द, विशेषता और वर्तमान-भूत-भविष्यत काल की पहचान',
        topicContext:
          'कक्षा 3 हिंदी व्याकरण जिसमें क्रिया, विशेषण और तीनों कालों की प्रारंभिक पहचान शामिल है।',
        keyTopics: [
          'सकर्मक/सरल क्रिया व विशेषण शब्दों को वाक्य से पहचानना',
          'काल के तीन रूप: बीता समय (भूत), चल रहा समय (वर्तमान), आने वाला (भविष्यत)',
          'विराम चिह्न: पूर्ण विराम (।), अल्प विराम (,), प्रश्नवाचक (?)',
          'अशुद्ध वाक्यों को व्याकरण के अनुसार शुद्ध करना',
        ],
      },
      {
        id: 'c3-hin-5',
        title: 'पाठ 5: अपठित गद्यांश, भारतीय नदियाँ व अनुच्छेद लेखन',
        subtitle: 'गद्यांश समझकर उत्तर देना और 6 वाक्यों का सुंदर अनुच्छेद रचना',
        topicContext:
          'कक्षा 3 पठन-बोध, सांस्कृतिक ज्ञान और प्रारंभिक अनुच्छेद लेखन।',
        keyTopics: [
          'अपठित गद्यांश पढ़कर सटीक उत्तर व उपयुक्त शीर्षक चुनना',
          'भारत की पवित्र नदियाँ (गंगा, यमुना, गोदावरी, नर्मदा) व पर्वत',
          'राष्ट्रीय पर्व: 15 अगस्त, 26 जनवरी और 2 अक्टूबर का महत्व',
          '"स्वच्छ विद्यालय" या "मेरा प्रिय त्योहार" पर 6–7 वाक्यों का अनुच्छेद',
        ],
      },
    ],
  },

  // ===================== CLASS 4 =====================
  {
    courseId: 'class-4-maths',
    gradeLevel: 'class-4',
    title: 'Class 4 Mathematics: Large Numbers, Factors, Fractions, Perimeter & Data',
    track: 'Class 4 Mathematics',
    description:
      'All Class 4 Maths chapters: 5/6-Digit Numbers & Roman Numerals, Operations, Multiplication/Division, Factors-Multiples, Fractions, Circles, Perimeter & Charts.',
    subjectKind: 'maths',
    modules: [
      {
        id: 'c4-mat-1',
        title: 'Ch 1: Large Numbers (Lakhs), Place Value & Roman Numerals',
        subtitle: '5- & 6-digit Indian place value, rounding, and I–C Roman numerals',
        topicContext:
          'Class 4 Maths Chapter 1 exploring numbers up to 9,99,999 and Roman numeral rules.',
        keyTopics: [
          'Indian place value periods: Ones, Thousands, and Lakhs',
          'Expanded form and rounding off to nearest 10, 100, and 1,000',
          'Roman numerals I (1), V (5), X (10), L (50), C (100) addition/subtraction rules',
          'Forming largest & smallest 5-digit numbers from given digits',
        ],
      },
      {
        id: 'c4-mat-2',
        title: 'Ch 2: Multi-Digit Addition & Subtraction Problems',
        subtitle: '5-digit column operations, missing digits & two-step bills',
        topicContext:
          'Class 4 Maths Chapter 2 practicing large addition/subtraction and mental estimation.',
        keyTopics: [
          'Adding and subtracting 5-digit numbers accurately with borrowing',
          'Finding missing digits in addition/subtraction puzzles',
          'Estimating sums and differences to check reasonableness',
          'Solving mixed addition-and-subtraction story problems',
        ],
      },
      {
        id: 'c4-mat-3',
        title: 'Ch 3: Multi-Digit Multiplication Mastery',
        subtitle: '3-digit × 2-digit multiplication, lattice/column methods & word problems',
        topicContext:
          'Class 4 Maths Chapter 3 building fast 2-digit and 3-digit multiplication skills.',
        keyTopics: [
          'Multiplying 3-digit numbers by 2-digit multipliers step by step',
          'Mental multiplication using powers of 10 (×10, ×100, ×1000)',
          'Distributive multiplication shortcut (e.g. 25 × 12 = 25 × 10 + 25 × 2)',
          'Solving cost, crate-count, and monthly total problems',
        ],
      },
      {
        id: 'c4-mat-4',
        title: 'Ch 4: Long Division, Factors & Multiples',
        subtitle: 'Dividing by 2-digit divisors, divisibility checks, factors & multiples',
        topicContext:
          'Class 4 Maths Chapter 4 teaching 4-digit division, factor pairs, and common multiples.',
        keyTopics: [
          'Long division by 1-digit and 2-digit divisors (e.g. 144 ÷ 12 = 12)',
          'Finding all factors of a number (factors of 24: 1, 2, 3, 4, 6, 8, 12, 24)',
          'Listing first multiples and spotting common multiples',
          'Simple divisibility tests for 2, 5, and 10',
        ],
      },
      {
        id: 'c4-mat-5',
        title: 'Ch 5: Fractions — Equivalent, Like, Mixed & Operations',
        subtitle: 'Equivalent fractions (1/2 = 3/6), comparing & adding/subtracting fractions',
        topicContext:
          'Class 4 Maths Chapter 5 developing solid fraction equivalence, comparison, and addition.',
        keyTopics: [
          'Generating equivalent fractions by multiplying/dividing top & bottom (1/2 = 3/6)',
          'Adding and subtracting like fractions (3/8 + 2/8 = 5/8)',
          'Proper, improper, and mixed fractions (converting 5/2 = 2½)',
          'Finding fractions of quantities (3/4 of ₹100 = ₹75)',
        ],
      },
      {
        id: 'c4-mat-6',
        title: 'Ch 6: Circles (Radius & Diameter), Angles & 2D Geometry',
        subtitle: 'Center, radius, chord, diameter (d = 2r) & types of polygons',
        topicContext:
          'Class 4 Maths Chapter 6 exploring circle anatomy, polygons, and symmetry.',
        keyTopics: [
          'Circle parts: centre, radius (r), diameter (d = 2 × r), chord, circumference',
          'Drawing neat circles with a compass of a given radius',
          'Classifying triangles, squares, rectangles, and pentagons',
          'Identifying open vs closed curves and multiple lines of symmetry',
        ],
      },
      {
        id: 'c4-mat-7',
        title: 'Ch 7: Perimeter & Area Introduction',
        subtitle: 'Perimeter of squares (4 × side), rectangles (2 × (l + b)) & grid area',
        topicContext:
          'Class 4 Maths Chapter 7 measuring boundary lengths (perimeter) and square-unit area.',
        keyTopics: [
          'Perimeter as total boundary length around any closed polygon',
          'Square perimeter = 4 × side (side 6 cm → 24 cm)',
          'Rectangle perimeter = 2 × (length + breadth)',
          'Estimating area of irregular leaves and rectangles on 1 cm² grid paper',
        ],
      },
      {
        id: 'c4-mat-8',
        title: 'Ch 8: 24-Hour Time, Metric Conversions & Bar Charts',
        subtitle: 'AM/PM vs 24-hour clocks, elapsed time, mL/L & reading bar charts',
        topicContext:
          'Class 4 Maths Chapter 8 uniting timetable math, metric units, and bar graph interpretation.',
        keyTopics: [
          'Converting between 12-hour (AM/PM) and 24-hour railway/bus clocks',
          'Calculating duration (elapsed hours and minutes) and leap years (366 days)',
          'Converting kg ↔ g, L ↔ mL, and km ↔ m cleanly',
          'Reading vertical and horizontal bar charts accurately',
        ],
      },
    ],
  },
  {
    courseId: 'class-4-science',
    gradeLevel: 'class-4',
    title: 'Class 4 Science: Matter, Digestion, Heart/Lungs, Adaptations & Force',
    track: 'Class 4 Science',
    description:
      'All Class 4 Science chapters: States of Matter, Air & Water Cycle, Digestive System, Heart & Lungs, Plant/Animal Adaptations, Force & Energy.',
    subjectKind: 'science',
    modules: [
      {
        id: 'c4-sci-1',
        title: 'Ch 1: States of Matter & Solutions',
        subtitle: 'Solids, liquids, gases, particle spacing & solute-solvent mixtures',
        topicContext:
          'Class 4 Science Chapter 1 exploring solid, liquid, and gas properties plus soluble/insoluble substances.',
        keyTopics: [
          'Solids have fixed shape & volume; liquids take container shape with fixed volume',
          'Gases spread out to fill all available container space',
          'Changes of state: melting, freezing, evaporation, and condensation',
          'Solute (sugar) + Solvent (water) = Solution; separating insoluble sand by filtration',
        ],
      },
      {
        id: 'c4-sci-2',
        title: 'Ch 2: Air, Weather & the Water Cycle',
        subtitle: 'Gases in air, land/sea breezes, cloud formation & rainfall',
        topicContext:
          'Class 4 Science Chapter 2 explaining air composition, wind, humidity, and Earth’s water cycle.',
        keyTopics: [
          'Air composition: 78% nitrogen, 21% oxygen, carbon dioxide & water vapour',
          'Evaporation (heating), condensation (cooling clouds), and precipitation (rain)',
          'How land heats and cools faster than sea causing coastal breezes',
          'Purifying water by sedimentation, decantation, boiling, and chlorination',
        ],
      },
      {
        id: 'c4-sci-3',
        title: 'Ch 3: Teeth Care & the Human Digestive System',
        subtitle: 'Incisors, canines, molars and food path from mouth to intestines',
        topicContext:
          'Class 4 Science Chapter 3 studying tooth types, enamel hygiene, and digestive organs.',
        keyTopics: [
          'Four teeth types: incisors (cutting), canines (tearing), premolars & molars (grinding)',
          'Digestion starts in the mouth with saliva breaking down starch',
          'Food pipe (oesophagus) → Stomach (acid/juices) → Small intestine (absorption)',
          'Large intestine absorbing water and dietary fibre aiding digestion',
        ],
      },
      {
        id: 'c4-sci-4',
        title: 'Ch 4: Human Heart, Blood Circulation & Breathing Lungs',
        subtitle: 'Pumping oxygen-rich blood, inhaling oxygen & exhaling carbon dioxide',
        topicContext:
          'Class 4 Science Chapter 4 covering the circulatory heart-vessel loop and respiratory lungs.',
        keyTopics: [
          'Heart pumps blood continuously through arteries and veins around the body',
          'Lungs inhale Oxygen (O₂) and breathe out Carbon Dioxide (CO₂)',
          'Why pulse rate and breathing speed up during running or exercise',
          'Keeping lungs healthy with fresh air, trees, and dust-free spaces',
        ],
      },
      {
        id: 'c4-sci-5',
        title: 'Ch 5: Plant & Animal Adaptations Across Habitats',
        subtitle: 'Desert cactus spines, lotus floating leaves, polar fur & camouflage',
        topicContext:
          'Class 4 Science Chapter 5 analyzing structural adaptations in desert, aquatic, mountain & polar life.',
        keyTopics: [
          'Desert plants (cactus) store water in thick green stems and have spines',
          'Aquatic plants (lotus, water lily) have hollow stems and waxy leaves',
          'Polar bears have thick blubber fat & white fur; camels store fat in humps',
          'Camouflage and hibernation helping animals survive harsh seasons',
        ],
      },
      {
        id: 'c4-sci-6',
        title: 'Ch 6: Force, Friction, Work & Energy Sources',
        subtitle: 'Push/pull forces, gravity, friction, solar/wind energy & conservation',
        topicContext:
          'Class 4 Science Chapter 6 introducing basic mechanics and renewable vs non-renewable energy.',
        keyTopics: [
          'Force (push/pull) starts motion, stops moving objects, or changes shape',
          'Gravity pulls objects toward Earth; friction slows sliding surfaces',
          'Work is done when a force moves an object through a distance',
          'Renewable solar, wind & hydro energy vs fossil fuels (coal/petroleum)',
        ],
      },
    ],
  },
  {
    courseId: 'class-4-english',
    gradeLevel: 'class-4',
    title: 'Class 4 English: Sentence Types, Tenses, Adverbs & Letters',
    track: 'Class 4 English',
    description:
      'All Class 4 English modules: Sentence Types, Continuous Tenses & Subject-Verb Concord, Adverbs, Punctuation, Paragraphs & Letters.',
    subjectKind: 'language',
    modules: [
      {
        id: 'c4-eng-1',
        title: 'Ch 1: Four Types of Sentences & Subject-Predicate',
        subtitle: 'Assertive, interrogative, imperative & exclamatory sentences',
        topicContext:
          'Class 4 English Grammar Chapter 1 separating Subject from Predicate and classifying 4 sentence types.',
        keyTopics: [
          'Splitting every sentence into Subject (who/what) and Predicate (action/detail)',
          'Declarative/Assertive (.) vs Interrogative (?) questions',
          'Imperative commands/requests vs Exclamatory (!) strong feelings',
          'Converting statements into clear Yes/No and Wh- questions',
        ],
      },
      {
        id: 'c4-eng-2',
        title: 'Ch 2: Continuous Tenses & Subject-Verb Agreement',
        subtitle: 'Present & Past Continuous (-ing) and singular/plural concord rules',
        topicContext:
          'Class 4 English Grammar Chapter 2 practicing continuous verb forms and subject-verb matching.',
        keyTopics: [
          'Present Continuous: is/am/are + verb-ing for actions happening right now',
          'Past Continuous: was/were + verb-ing for ongoing past actions',
          'Subject-Verb Concord: singular subject takes singular verb (She writes)',
          'Using "each", "everyone", and "neither" carefully with singular verbs',
        ],
      },
      {
        id: 'c4-eng-3',
        title: 'Ch 3: Adverbs of Manner, Time, Place & Frequency',
        subtitle: 'Modifying verbs cleanly with -ly adverbs, yesterday, here & always',
        topicContext:
          'Class 4 English Grammar Chapter 3 teaching four types of adverbs and placement in sentences.',
        keyTopics: [
          'Adverbs of manner (-ly): quickly, carefully, politely, bravely',
          'Adverbs of time (today, soon, yesterday) and place (here, outside, upstairs)',
          'Adverbs of frequency: always, often, sometimes, never',
          'Distinguishing adjectives (modifies noun) from adverbs (modifies verb)',
        ],
      },
      {
        id: 'c4-eng-4',
        title: 'Ch 4: Apostrophes, Quotation Marks & Homophones',
        subtitle: 'Contractions (don’t, it’s), direct speech commas & confusing words',
        topicContext:
          'Class 4 English Grammar Chapter 4 covering punctuation accuracy and homophone pairs.',
        keyTopics: [
          'Contraction apostrophes (do not → don’t, we are → we’re)',
          'Possession apostrophes: singular boy’s vs plural boys’',
          'Using speech marks ("...") for spoken dialogue accurately',
          'Homophones in context: their/there/they’re, your/you’re, to/too/two',
        ],
      },
      {
        id: 'c4-eng-5',
        title: 'Ch 5: Paragraph Structure, Informal Letters & Comprehension',
        subtitle: 'Topic sentences, letter layout & fact/inference reading answers',
        topicContext:
          'Class 4 English Composition & Reading module teaching structured paragraphs and informal letters.',
        keyTopics: [
          'Topic sentence + 3 supporting detail sentences + closing line',
          'Informal letter format: sender address, date, greeting, body, sign-off',
          'Answering factual and inference questions from unseen passages',
          'Summarizing a 2-paragraph passage in your own words',
        ],
      },
    ],
  },
  {
    courseId: 'class-4-social',
    gradeLevel: 'class-4',
    title: 'Class 4 Social Studies: Indian Landforms, Soils, Resources & Heritage',
    track: 'Class 4 Social Studies',
    description:
      'All Class 4 Social Studies chapters: Himalayas, Northern Plains, Desert/Plateau/Coasts, Soils & Forests, Water/Crops & Civic Rights.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c4-soc-1',
        title: 'Ch 1: The Himalayas & Northern Fertile Plains',
        subtitle: 'Three Himalayan ranges, glaciers & Ganga-Yamuna-Brahmaputra basin',
        topicContext:
          'Class 4 Geography Chapter 1 studying the Northern Mountains and river-fed plains.',
        keyTopics: [
          'Three Himalayan ranges: Himadri (highest snow peaks), Himachal, Shiwalik',
          'Perennial rivers born in Himalayan glaciers (Ganga, Yamuna, Brahmaputra)',
          'Fertile alluvial soil making Northern Plains India’s food bowl',
          'Protecting Himalayan forests and fragile mountain slopes',
        ],
      },
      {
        id: 'c4-soc-2',
        title: 'Ch 2: Thar Desert, Deccan Plateau, Coasts & Islands',
        subtitle: 'Rajasthan dunes, Southern Plateau minerals, Ghats & island territories',
        topicContext:
          'Class 4 Geography Chapter 2 exploring India’s desert, plateau, coastal, and island regions.',
        keyTopics: [
          'Great Indian Desert (Thar): sand dunes, camel transport, Indira Gandhi Canal',
          'Southern/Deccan Plateau bounded by Western and Eastern Ghats',
          'Major coastal ports along Arabian Sea and Bay of Bengal',
          'Island groups: Andaman & Nicobar Islands and Lakshadweep',
        ],
      },
      {
        id: 'c4-soc-3',
        title: 'Ch 3: Soils of India, Forests & Wildlife Conservation',
        subtitle: 'Alluvial, black, red & laterite soils + national parks and Chipko care',
        topicContext:
          'Class 4 Geography Chapter 3 examining Indian soil types, forest belts, and wildlife protection.',
        keyTopics: [
          'Alluvial soil (grains), Black cotton soil (lava plateau), Red & Mountain soils',
          'Preventing soil erosion through terrace farming and afforestation',
          'Evergreen, deciduous, thorn, and tidal Sundarbans mangrove forests',
          'Project Tiger & National Parks (Jim Corbett, Kaziranga, Gir)',
        ],
      },
      {
        id: 'c4-soc-4',
        title: 'Ch 4: Water Resources, Agriculture & Mineral Wealth',
        subtitle: 'Dams, canals, Kharif vs Rabi crops & coal/iron/petroleum',
        topicContext:
          'Class 4 Social Studies Chapter 4 covering irrigation, major crops, and minerals/industries.',
        keyTopics: [
          'Canals, wells, tubewells, and multipurpose dams (Bhakra Nangal, Hirakud)',
          'Kharif monsoon crops (rice, cotton) vs Rabi winter crops (wheat, mustard)',
          'Metallic minerals (iron, bauxite, copper) vs non-metallic (coal, petroleum)',
          'Saving river water from plastic and factory pollution',
        ],
      },
      {
        id: 'c4-soc-5',
        title: 'Ch 5: Our Rights, Duties, Monuments & National Symbols',
        subtitle: 'Democratic equality, fundamental duties & protecting Indian heritage',
        topicContext:
          'Class 4 Civics & Heritage Chapter 5 introducing citizen duties, diversity, and historic sites.',
        keyTopics: [
          'Fundamental rights and citizen duties (respecting flag, protecting nature)',
          'Iconic heritage sites: Taj Mahal, Red Fort, Qutub Minar, Konark, Hampi',
          'Local municipal & village gram sabha roles in clean cities/villages',
          'Respecting all languages, crafts, and folk arts of India',
        ],
      },
    ],
  },
  {
    courseId: 'class-4-hindi',
    gradeLevel: 'class-4',
    title: 'Class 4 Hindi: संज्ञा के भेद, सर्वनाम-विशेषण, काल, मुहावरे व पत्र',
    track: 'Class 4 Hindi',
    description:
      'कक्षा 4 हिंदी का संपूर्ण पाठ्यक्रम: संज्ञा के भेद, सर्वनाम व विशेषण, काल व विराम चिह्न, मुहावरे-पर्यायवाची और पत्र/कहानी लेखन।',
    subjectKind: 'language',
    modules: [
      {
        id: 'c4-hin-1',
        title: 'पाठ 1: संज्ञा के भेद (व्यक्तिवाचक, जातिवाचक, भाववाचक)',
        subtitle: 'विशेष नाम, वर्ग नाम व गुण-भाव बताने वाली संज्ञाओं की पहचान',
        topicContext:
          'कक्षा 4 हिंदी व्याकरण पाठ 1 में संज्ञा के तीन प्रमुख भेदों की विस्तार से व्याख्या।',
        keyTopics: [
          'व्यक्तिवाचक संज्ञा: किसी विशेष व्यक्ति, स्थान या ग्रंथ का नाम (हिमालय, महात्मा गांधी)',
          'जातिवाचक संज्ञा: पूरी जाति या वर्ग का बोध (नदी, शहर, पुस्तक, बालक)',
          'भाववाचक संज्ञा: गुण, दशा या भाव (मिठास, बचपन, ईमानदारी, मित्रता)',
          'जातिवाचक व विशेषण शब्दों से भाववाचक संज्ञा बनाना (मीठा → मिठास)',
        ],
      },
      {
        id: 'c4-hin-2',
        title: 'पाठ 2: सर्वनाम के भेद व विशेषण-विशेष्य संबंध',
        subtitle: 'पुरुषवाचक, निश्चयवाचक-प्रश्नवाचक सर्वनाम व गुण/संख्या विशेषण',
        topicContext:
          'कक्षा 4 हिंदी व्याकरण पाठ 2 जिसमें सर्वनाम और विशेषण का वाक्य में सही प्रयोग सिखाया गया है।',
        keyTopics: [
          'सर्वनाम के भेद: पुरुषवाचक (मैं, तुम, वह), निश्चयवाचक (यह/वह), प्रश्नवाचक (कौन/क्या)',
          'विशेषण के भेद: गुणवाचक (सुंदर), संख्यावाचक (चार), परिमाणवाचक (दो किलो)',
          'विशेष्य (जिस शब्द की विशेषता बताई जाए) की सही पहचान',
          'अशुद्ध सर्वनाम प्रयोग सुधारकर स्वच्छ वाक्य लिखना',
        ],
      },
      {
        id: 'c4-hin-3',
        title: 'पाठ 3: काल के भेद, क्रिया व विराम चिह्नों का प्रयोग',
        subtitle: 'भूत, वर्तमान व भविष्यत काल परिवर्तन तथा सही विराम चिह्न',
        topicContext:
          'कक्षा 4 हिंदी व्याकरण पाठ 3 में काल पहचान और विराम चिह्न अभ्यास।',
        keyTopics: [
          'भूतकाल (बीता समय), वर्तमान काल (चलता समय) व भविष्यत काल (आने वाला समय)',
          'एक ही वाक्य को तीनों कालों में बदलकर लिखना',
          'विराम चिह्न: पूर्ण विराम (।), अल्प विराम (,), प्रश्नवाचक (?), विस्मयादिबोधक (!)',
          'उद्धरण चिह्न ("...") का संवादों में उपयोग',
        ],
      },
      {
        id: 'c4-hin-4',
        title: 'पाठ 4: मुहावरे, पर्यायवाची व अनेकार्थी शब्द',
        subtitle: 'दैनिक मुहावरों का अर्थ व वाक्य प्रयोग तथा शब्द-भंडार',
        topicContext:
          'कक्षा 4 हिंदी शब्द-संपदा पाठ जिसमें मुहावरे, पर्यायवाची और श्रुतिसम भिन्नार्थक शब्द शामिल हैं।',
        keyTopics: [
          'प्रमुख मुहावरे: आँखों का तारा, नौ दो ग्यारह होना, कमर कसना, अंगूठा दिखाना',
          'पर्यायवाची: कमल (पंकज, नीरज), बादल (मेघ, घन), आकाश (नभ, गगन)',
          'श्रुतिसम भिन्नार्थक शब्द: दिन-दीन, अन्न-अन्य, पवन-पावन',
          'शुद्ध वर्तनी पहचानकर गलत शब्दों को ठीक करना',
        ],
      },
      {
        id: 'c4-hin-5',
        title: 'पाठ 5: अनौपचारिक पत्र, संवाद व कहानी लेखन',
        subtitle: 'मित्र/परिवार को पत्र का प्रारूप, संवाद व नैतिक कहानी रचना',
        topicContext:
          'कक्षा 4 हिंदी लेखन कौशल पाठ जिसमें पत्र, संवाद और कहानी लेखन सिखाया गया है।',
        keyTopics: [
          'अनौपचारिक पत्र के 5 भाग: पता, दिनांक, संबोधन-अभिवादन, विषय-वस्तु, समापन',
          'रूपरेखा (संकेत बिंदुओं) के आधार पर शिक्षाप्रद कहानी और शीर्षक लिखना',
          'दो पात्रों के बीच 6–8 पंक्तियों का सार्थक संवाद लेखन',
          'अपठित गद्यांश का सारांश और मुख्य सीख पहचानना',
        ],
      },
    ],
  },

  // ===================== CLASS 5 =====================
  {
    courseId: 'class-5-maths',
    gradeLevel: 'class-5',
    title: 'Class 5 Mathematics: Crores, HCF/LCM, Decimals, Percentages & Volume',
    track: 'Class 5 Mathematics',
    description:
      'All Class 5 Maths chapters: Indian/International Numbers, HCF & LCM, Fractions, Decimals, Percentages & Profit-Loss, Angles, Area & Volume, Data Graphs.',
    subjectKind: 'maths',
    modules: [
      {
        id: 'c5-mat-1',
        title: 'Ch 1: Large Numbers (Crores) — Indian & International Systems',
        subtitle: 'Lakhs vs Millions, commas placement, rounding & large-number sums',
        topicContext:
          'Class 5 Maths Chapter 1 comparing Indian (Crores/Lakhs) and International (Millions/Billions) systems.',
        keyTopics: [
          'Reading & writing 7- and 8-digit numbers in Indian vs International commas',
          'Equivalence: 10 Lakhs = 1 Million; 1 Crore = 10 Millions',
          'Solving multi-digit multiplication & division word problems',
          'DMAS order of operations in numerical expressions',
        ],
      },
      {
        id: 'c5-mat-2',
        title: 'Ch 2: Prime Factorization, HCF & LCM',
        subtitle: 'Divisibility rules (2,3,4,5,9,10), factor trees, HCF & LCM',
        topicContext:
          'Class 5 Maths Chapter 2 mastering prime vs composite numbers, factor trees, HCF, and LCM.',
        keyTopics: [
          'Prime numbers (2, 3, 5, 7, 11...) vs composite numbers; 1 is neither',
          'Divisibility tests for 2, 3, 4, 5, 6, 9, and 10',
          'Prime factorization using division/factor-tree method',
          'Finding HCF (Highest Common Factor) and LCM (Lowest Common Multiple)',
        ],
      },
      {
        id: 'c5-mat-3',
        title: 'Ch 3: Multiplication & Division of Fractions',
        subtitle: 'Fractions of wholes, multiplying numerators/denominators & reciprocals',
        topicContext:
          'Class 5 Maths Chapter 3 extending fraction operations to multiplication and division.',
        keyTopics: [
          'Reducing fractions to simplest form using HCF',
          'Multiplying two fractions and mixed numbers accurately',
          'Understanding multiplicative inverse (reciprocal of 3/4 is 4/3)',
          'Dividing fractions by multiplying by the reciprocal of the divisor',
        ],
      },
      {
        id: 'c5-mat-4',
        title: 'Ch 4: Decimals — Tenths, Hundredths, Thousandths & Operations',
        subtitle: 'Converting 3/4 = 0.75, decimal place value & four operations',
        topicContext:
          'Class 5 Maths Chapter 4 teaching decimal notation, conversions, and decimal arithmetic.',
        keyTopics: [
          'Decimal places: tenths (0.1), hundredths (0.01), thousandths (0.001)',
          'Converting fractions to decimals (3/4 = 0.75, 1/2 = 0.50) and back',
          'Aligning decimal points strictly when adding or subtracting',
          'Multiplying & dividing decimals by 10, 100, and whole numbers',
        ],
      },
      {
        id: 'c5-mat-5',
        title: 'Ch 5: Percentages, Profit-Loss & Unitary Method',
        subtitle: 'Converting fractions/decimals to %, finding 25% of 200 & unit rates',
        topicContext:
          'Class 5 Maths Chapter 5 connecting fractions and decimals to percentages and money.',
        keyTopics: [
          'Meaning of percent ("per 100"): 25% of 200 = (25/100) × 200 = 50',
          'Converting between fractions, decimals, and percentages',
          'Unitary method: finding cost of 1 item first, then N items',
          'Profit = SP - CP and Loss = CP - SP in simple shop bills',
        ],
      },
      {
        id: 'c5-mat-6',
        title: 'Ch 6: Angles, Protractor Measurement & Triangles',
        subtitle: 'Acute, Right (90°), Obtuse, Straight (180°) & triangle angle sum',
        topicContext:
          'Class 5 Maths Chapter 6 exploring angle classification, protractor reading, and line pairs.',
        keyTopics: [
          'Classifying Acute (<90°), Right (90°), Obtuse (90°–180°), Straight (180°), Reflex',
          'Measuring and drawing exact angles using a protractor',
          'Parallel vs perpendicular lines in geometry',
          'Triangles by sides (equilateral, isosceles, scalene) and angle sum = 180°',
        ],
      },
      {
        id: 'c5-mat-7',
        title: 'Ch 7: Area, Perimeter & Volume of Cubes/Cuboids',
        subtitle: 'Rectangle Area = l × b, Cube Volume = s³ & Cuboid Volume = l × b × h',
        topicContext:
          'Class 5 Maths Chapter 7 mastering 2D area/perimeter and 3D volume formulas.',
        keyTopics: [
          'Area of rectangle (l × b = 9 × 4 = 36 sq m) and square (side × side)',
          'Finding area of composite L-shaped figures by splitting rectangles',
          'Volume of cuboid (l × b × h) and cube (side × side × side) in cm³/m³',
          'Converting square/cubic units in simple packing problems',
        ],
      },
      {
        id: 'c5-mat-8',
        title: 'Ch 8: Averages, Speed-Distance-Time & Data Graphs',
        subtitle: 'Mean average, Speed = Distance ÷ Time, bar graphs & pie charts intro',
        topicContext:
          'Class 5 Maths Chapter 8 covering averages, motion arithmetic, and visual data analysis.',
        keyTopics: [
          'Average = Sum of all observations ÷ Total number of observations',
          'Speed = Distance ÷ Time, Distance = Speed × Time',
          'Converting Celsius (°C) and Fahrenheit (°F) benchmark temperatures',
          'Interpreting bar graphs, line graphs, and circle (chapati/pie) charts',
        ],
      },
    ],
  },
  {
    courseId: 'class-5-science',
    gradeLevel: 'class-5',
    title: 'Class 5 Science: Plants, Skeleton, Brain, Machines, Space & Rocks',
    track: 'Class 5 Science',
    description:
      'All Class 5 Science chapters: Plant Reproduction & Crops, Skeletal/Muscular System, Nervous System, 6 Simple Machines, Solar System, Rocks & Health.',
    subjectKind: 'science',
    modules: [
      {
        id: 'c5-sci-1',
        title: 'Ch 1: Growing Plants, Seed Dispersal & Agriculture',
        subtitle: 'Vegetative propagation (stem/root/leaf), dispersal & Kharif/Rabi crops',
        topicContext:
          'Class 5 Science Chapter 1 exploring plant reproduction beyond seeds and crop farming steps.',
        keyTopics: [
          'Reproduction from stems (rose, potato), roots (sweet potato), leaves (bryophyllum)',
          'Seed dispersal mechanisms by wind, water, explosion, and animals',
          'Steps in agriculture: ploughing, sowing, irrigation, manuring, harvesting, storage',
          'Protecting crops safely from pests and weeds',
        ],
      },
      {
        id: 'c5-sci-2',
        title: 'Ch 2: Human Skeletal & Muscular Systems',
        subtitle: '206 bones, skull, ribcage, backbone, 4 movable joints & muscles',
        topicContext:
          'Class 5 Science Chapter 2 studying the framework of 206 bones, joints, and muscles.',
        keyTopics: [
          'Adult skeleton has 206 bones; skull protects brain; ribcage shields heart/lungs',
          'Vertebral column (33 vertebrae) protects the spinal cord',
          'Joints: hinge (knee/elbow), ball-and-socket (shoulder/hip), pivot (neck), gliding',
          'Voluntary skeletal muscles vs involuntary cardiac & smooth muscles',
        ],
      },
      {
        id: 'c5-sci-3',
        title: 'Ch 3: Nervous System, Brain & Reflex Actions',
        subtitle: 'Cerebrum, cerebellum, medulla, spinal cord, nerves & sense organs',
        topicContext:
          'Class 5 Science Chapter 3 exploring how brain, spinal cord, and nerves coordinate our body.',
        keyTopics: [
          'Brain parts: Cerebrum (thinking/memory), Cerebellum (balance), Medulla (breathing/heartbeat)',
          'Sensory nerves (organs → brain) vs Motor nerves (brain → muscles)',
          'Fast reflex actions controlled by the spinal cord (pulling hand from heat)',
          'Care of eyes, ears, nose, tongue, and skin',
        ],
      },
      {
        id: 'c5-sci-4',
        title: 'Ch 4: Six Simple Machines & Force Mechanics',
        subtitle: 'Lever classes (1,2,3), pulley, inclined plane, wedge, screw & wheel-axle',
        topicContext:
          'Class 5 Science Chapter 4 demonstrating how the 6 simple machines multiply or redirect force.',
        keyTopics: [
          'Lever components (Fulcrum, Load, Effort) and Class 1, 2, 3 examples (scissors, wheelbarrow, tongs)',
          'Fixed and movable pulleys for flagpoles, cranes, and water wells',
          'Inclined plane (ramp), wedge (axe/knife), and screw (jar lid/jack)',
          'Wheel-and-axle mechanisms in bicycles, doorknobs, and steering wheels',
        ],
      },
      {
        id: 'c5-sci-5',
        title: 'Ch 5: The Solar System, Earth Motion & Eclipses',
        subtitle: '8 planets order, rotation (24h), revolution (365d), Moon & eclipses',
        topicContext:
          'Class 5 Science Chapter 5 covering planetary motion, lunar phases, and solar/lunar eclipses.',
        keyTopics: [
          '8 Planets: Mercury, Venus, Earth, Mars (Red Planet), Jupiter, Saturn, Uranus, Neptune',
          'Earth’s 24-hour rotation causes day and night; tilted 365-day revolution causes seasons',
          'Solar Eclipse (Moon between Sun & Earth) vs Lunar Eclipse (Earth between Sun & Moon)',
          'Artificial satellites helping weather forecasts, GPS navigation & TV',
        ],
      },
      {
        id: 'c5-sci-6',
        title: 'Ch 6: Rocks, Minerals, Soil Erosion & Disease Prevention',
        subtitle: 'Igneous, sedimentary & metamorphic rocks, nutrients, vitamins & vaccines',
        topicContext:
          'Class 5 Science Chapter 6 combining geology (rock cycle & soil care) with nutrition & immunity.',
        keyTopics: [
          'Three rock types: Igneous (granite/pumice), Sedimentary (sandstone/limestone), Metamorphic (marble/slate)',
          'Coal and petroleum formation and preventing topsoil wind/water erosion',
          'Deficiency diseases (Vitamin A, B, C, D, Iron, Iodine) & communicable infections',
          'Prevention via clean water, balanced diet, hygiene, and vaccination',
        ],
      },
    ],
  },
  {
    courseId: 'class-5-english',
    gradeLevel: 'class-5',
    title: 'Class 5 English: Clauses, Prefixes, Essays, Formal Letters & Logic',
    track: 'Class 5 English',
    description:
      'All Class 5 English modules: Noun Kinds & Voice Intro, Prepositions & Conjunctions, Prefixes/Suffixes, Structured Essays & Reading Charts.',
    subjectKind: 'language',
    modules: [
      {
        id: 'c5-eng-1',
        title: 'Ch 1: Abstract & Collective Nouns and Perfect Tenses',
        subtitle: 'Honesty/bravery nouns, collective groups & has/have + V3 tenses',
        topicContext:
          'Class 5 English Grammar Chapter 1 exploring noun subtypes and Present/Past Perfect intro.',
        keyTopics: [
          'Abstract nouns naming feelings or qualities (honesty, wisdom, courage)',
          'Collective nouns and countable/uncountable quantifiers (much vs many)',
          'Present Perfect tense (has/have + past participle) for completed actions',
          'Distinguishing transitive verbs (with object) from intransitive verbs',
        ],
      },
      {
        id: 'c5-eng-2',
        title: 'Ch 2: Prepositions, Conjunctions & Complex Clauses',
        subtitle: 'Place/time prepositions and linking ideas with because, although, unless',
        topicContext:
          'Class 5 English Grammar Chapter 2 building multi-clause sentences smoothly.',
        keyTopics: [
          'Prepositions of place, time, and movement (in, on, at, between, across, into)',
          'Coordinating (FANBOYS) vs subordinating conjunctions (because, although, when)',
          'Question tags ("She plays well, doesn’t she?")',
          'Active vs Passive voice introductory transformation',
        ],
      },
      {
        id: 'c5-eng-3',
        title: 'Ch 3: Prefixes, Suffixes, Synonyms, Antonyms & Idioms',
        subtitle: 'Word formation (un-, re-, -ful, -ness), homophones & proverbs',
        topicContext:
          'Class 5 English Vocabulary Chapter 3 expanding root words and figurative idioms.',
        keyTopics: [
          'Prefixes changing meaning: un-, dis-, im-, re-, pre-',
          'Suffixes changing part of speech: -ful, -less, -ness, -ment, -ly',
          'Common idioms & proverbs ("A stitch in time saves nine")',
          'Precision synonyms & antonyms in comprehension passages',
        ],
      },
      {
        id: 'c5-eng-4',
        title: 'Ch 4: Structured 3-Paragraph Essays & Formal Applications',
        subtitle: 'Introduction, body, conclusion essays & school leave/permission letters',
        topicContext:
          'Class 5 English Writing Chapter 4 developing clear formal letters and organized essays.',
        keyTopics: [
          'Organizing essays into Hook/Introduction, 2 Body points, and Conclusion',
          'Formal Principal application format: To, Date, Subject, Salutation, Body, Yours obediently',
          'Cohesive transitions: firstly, furthermore, however, therefore, finally',
          'Self-editing drafts for spelling, capitalization, and tense consistency',
        ],
      },
      {
        id: 'c5-eng-5',
        title: 'Ch 5: Unseen Passages, Data Charts & Reasoning Comprehension',
        subtitle: 'Interpreting tables/bar graphs in English comprehension & inference',
        topicContext:
          'Class 5 English Comprehension Chapter 5 linking passage analysis with visual data reading.',
        keyTopics: [
          'Identifying main idea, tone, and supporting evidence in unseen passages',
          'Reading bar charts and tally tables embedded in comprehension tasks',
          'Drawing valid conclusions from short factual statements',
          'Vocabulary-in-context and title selection questions',
        ],
      },
    ],
  },
  {
    courseId: 'class-5-social',
    gradeLevel: 'class-5',
    title: 'Class 5 Social Studies: Globe Grid, Climates, Freedom Struggle & UN',
    track: 'Class 5 Social Studies',
    description:
      'All Class 5 Social Studies chapters: Latitudes & Longitudes, Heat Zones, World Regions, 1857 Revolt, Freedom Struggle (1885–1947) & United Nations.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c5-soc-1',
        title: 'Ch 1: Latitudes, Longitudes & Geographic Grid',
        subtitle: 'Equator 0°, Tropics of Cancer/Capricorn, Prime Meridian & time zones',
        topicContext:
          'Class 5 Social Studies Chapter 1 teaching how coordinates locate any city on Earth.',
        keyTopics: [
          'Parallels of Latitude: Equator (0°), Tropic of Cancer (23.5°N), Arctic Circle',
          'Meridians of Longitude: Prime Meridian (0° Greenwich) & 180° Date Line',
          'Indian Standard Time (IST) along 82.5°E longitude (+5:30 ahead of GMT)',
          'Finding coordinates where a latitude and longitude intersect',
        ],
      },
      {
        id: 'c5-soc-2',
        title: 'Ch 2: Weather vs Climate & Three Earth Heat Zones',
        subtitle: 'Torrid, Temperate, Frigid zones and factors affecting local climate',
        topicContext:
          'Class 5 Social Studies Chapter 2 explaining climate factors and Earth’s 3 temperature zones.',
        keyTopics: [
          'Weather (daily atmospheric state) vs Climate (30-year average pattern)',
          'Factors shaping climate: latitude, altitude, sea distance, winds & humidity',
          'Three heat zones: Torrid (hot equatorial), Temperate (mild), Frigid (polar)',
          'Why hill stations stay cooler than coastal plains in summer',
        ],
      },
      {
        id: 'c5-soc-3',
        title: 'Ch 3: Major World Regions — Forests, Deserts & Grasslands',
        subtitle: 'Congo equatorial forests, Sahara/Arabian deserts & temperate grasslands',
        topicContext:
          'Class 5 Social Studies Chapter 3 comparing ecosystems and lifestyles across global climate zones.',
        keyTopics: [
          'Equatorial rainforests (Amazon, Congo): tall canopy trees and biodiversity',
          'Hot deserts (Sahara) vs Cold polar tundra (Greenland)',
          'Temperate grasslands: Prairies (North America), Steppes, Pampas & Downs',
          'How human shelter, clothing, and farming adapt to each region',
        ],
      },
      {
        id: 'c5-soc-4',
        title: 'Ch 4: Coming of Europeans & the First War of 1857',
        subtitle: 'East India Company trade, Battle of Plassey & heroes of 1857',
        topicContext:
          'Class 5 Social Studies History Chapter 4 covering early colonial expansion and the 1857 uprising.',
        keyTopics: [
          'European spice traders and rise of the British East India Company',
          'Impact of Battle of Plassey (1757) and Subsidiary Alliance on Indian rulers',
          'Causes of the 1857 Revolt and leaders (Rani Lakshmibai, Mangal Pandey, Tantia Tope)',
          'Social reformers who championed education and equality',
        ],
      },
      {
        id: 'c5-soc-5',
        title: 'Ch 5: India’s Freedom Struggle (1885–1947) & Constitution',
        subtitle: 'INC, Swadeshi, Non-Cooperation, Dandi March, INA, 1947 & 1950',
        topicContext:
          'Class 5 Social Studies History Chapter 5 tracing India’s independence movements and Republic.',
        keyTopics: [
          'Formation of Indian National Congress (1885) & Partition of Bengal / Swadeshi',
          'Mahatma Gandhi’s Non-Cooperation (1920) and Dandi Salt March (1930)',
          'Netaji Subhas Chandra Bose (INA) & Quit India Movement (1942)',
          'Independence (15 Aug 1947) and Constitution led by Dr B. R. Ambedkar (26 Jan 1950)',
        ],
      },
      {
        id: 'c5-soc-6',
        title: 'Ch 6: The United Nations (UN) & Global Cooperation',
        subtitle: 'Founding in 1945, UN organs, UNESCO, UNICEF, WHO & peacekeeping',
        topicContext:
          'Class 5 Social Studies Civics Chapter 6 introducing international peace and humanitarian agencies.',
        keyTopics: [
          'Why the UN was formed in 1945 to maintain peace and human rights',
          'Main UN organs: General Assembly, Security Council & International Court',
          'UN specialized agencies: UNESCO (education/culture), UNICEF (children), WHO (health)',
          'India’s active contributions to UN peacekeeping missions worldwide',
        ],
      },
    ],
  },
  {
    courseId: 'class-5-hindi',
    gradeLevel: 'class-5',
    title: 'Class 5 Hindi: कारक, संयुक्त क्रिया, उपसर्ग-प्रत्यय, पत्र व निबंध',
    track: 'Class 5 Hindi',
    description:
      'कक्षा 5 हिंदी का पूर्ण पाठ्यक्रम: कारक के भेद व विभक्ति, क्रिया-काल व अव्यय, उपसर्ग-प्रत्यय, प्रार्थना/औपचारिक पत्र और निबंध लेखन।',
    subjectKind: 'language',
    modules: [
      {
        id: 'c5-hin-1',
        title: 'पाठ 1: कारक के आठ भेद व विभक्ति चिह्न',
        subtitle: 'कर्ता ने, कर्म को, करण से, अधिकरण में/पर — सही परसर्ग पहचान',
        topicContext:
          'कक्षा 5 हिंदी व्याकरण पाठ 1 में सभी आठ कारक भेद और उनके विभक्ति चिह्नों का अभ्यास।',
        keyTopics: [
          'कर्ता (ने), कर्म (को), करण (से/द्वारा) व संप्रदान (के लिए) कारक',
          'अपादान (से अलग होना) और करण (साधन) कारक के बीच स्पष्ट अंतर',
          'संबंध (का, के, की), अधिकरण (में, पर) और संबोधन (हे! अरे!) कारक',
          'वाक्यों में सही परसर्ग/विभक्ति भरकर शुद्ध अर्थ बनाना',
        ],
      },
      {
        id: 'c5-hin-2',
        title: 'पाठ 2: संयुक्त क्रिया, अव्यय (अविकारी) व काल परिवर्तन',
        subtitle: 'सकर्मक-अकर्मक क्रिया, क्रिया-विशेषण, समुच्चयबोधक व काल रूपांतरण',
        topicContext:
          'कक्षा 5 हिंदी व्याकरण पाठ 2 जिसमें क्रिया के भेद और अविकारी (अव्यय) शब्द सिखाए गए हैं।',
        keyTopics: [
          'कर्म के आधार पर क्रिया के दो भेद: सकर्मक व अकर्मक क्रिया',
          'अव्यय (अविकारी शब्द): क्रिया-विशेषण, संबंधबोधक, समुच्चयबोधक, विस्मयादिबोधक',
          'संयुक्त क्रिया और सहायक क्रिया के प्रयोग',
          'भूत, वर्तमान और भविष्यत काल के उपभेदों में वाक्य रूपांतरण',
        ],
      },
      {
        id: 'c5-hin-3',
        title: 'पाठ 3: उपसर्ग, प्रत्यय, लोकोक्तियाँ व पर्यायवाची विस्तार',
        subtitle: 'शब्द-निर्माण (अ-, सु-, -ता, -वान) तथा कहावतों का सटीक अर्थ',
        topicContext:
          'कक्षा 5 हिंदी शब्द-निर्माण पाठ जिसमें उपसर्ग, प्रत्यय और प्रमुख लोकोक्तियाँ शामिल हैं।',
        keyTopics: [
          'उपसर्ग (मूल शब्द से पहले जुड़ना): अ + ज्ञान = अज्ञान, सु + पुत्र = सुपुत्र',
          'प्रत्यय (मूल शब्द के अंत में जुड़ना): सुंदर + ता = सुंदरता, गुण + वान = गुणवान',
          'लोकोक्तियाँ (कहावतें): आम के आम गुठलियों के दाम, जैसा करोगे वैसा भरोगे',
          'पर्यायवाची, विलोम व वाक्यांश के लिए एक शब्द का अभ्यास',
        ],
      },
      {
        id: 'c5-hin-4',
        title: 'पाठ 4: औपचारिक प्रार्थना-पत्र व अनौपचारिक पत्र लेखन',
        subtitle: 'प्रधानाचार्य को अवकाश/शुल्क माफी पत्र तथा मित्र को बधाई पत्र',
        topicContext:
          'कक्षा 5 लेखन पाठ 4 में औपचारिक और अनौपचारिक दोनों पत्र प्रारूपों का अभ्यास।',
        keyTopics: [
          'प्रधानाचार्य को औपचारिक पत्र: सेवा में, विषय, महोदय, कारण व प्रार्थी',
          'अनौपचारिक पत्र: माता-पिता या मित्र को परीक्षा सफलता/निमंत्रण पत्र',
          'पत्र में विनम्र, संक्षिप्त और शुद्ध भाषा का चयन',
          'सही दिनांक और पता लिखने का मानक तरीका',
        ],
      },
      {
        id: 'c5-hin-5',
        title: 'पाठ 5: निबंध लेखन व अपठित पद्यांश-गद्यांश बोध',
        subtitle: 'विज्ञान के चमत्कार, समय का महत्व व पद्यांश भावार्थ लेखन',
        topicContext:
          'कक्षा 5 रचनात्मक लेखन व पठन बोध पाठ जिसमें निबंध संरचना और काव्यांश प्रश्न शामिल हैं।',
        keyTopics: [
          'निबंध के तीन अंग: प्रस्तावना, विषय-विस्तार (उपशीर्षक) और उपसंहार',
          'महत्वपूर्ण विषय: समय का सदुपयोग, विज्ञान वरदान, पर्यावरण संरक्षण',
          'अपठित पद्यांश (कविता) पढ़कर भाव और प्रश्नों के उत्तर लिखना',
          'अपठित गद्यांश का शीर्षक और संक्षिप्त सार निकालना',
        ],
      },
    ],
  },
];
