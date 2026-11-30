import { SubjectCourseSeed } from './subjectCourseTypes';

export const CLASS_6_TO_8_SEEDS: SubjectCourseSeed[] = [
  // ===================== CLASS 6 =====================
  {
    courseId: 'class-6-maths',
    gradeLevel: 'class-6',
    title: 'Class 6 Mathematics: Whole Numbers, Integers, Algebra, Mensuration & Ratios',
    track: 'Class 6 Mathematics',
    description:
      'All Class 6 NCERT Maths chapters: Knowing Numbers, Whole Numbers, HCF/LCM, Geometry, Shapes, Integers, Fractions/Decimals, Data, Mensuration, Algebra & Ratios.',
    subjectKind: 'maths',
    modules: [
      {
        id: 'c6-mat-1',
        title: 'Ch 1: Knowing Our Numbers & Estimation',
        subtitle: 'Indian/International systems, rounding, brackets & Roman numerals',
        topicContext:
          'Class 6 Maths Chapter 1 covering large-number place values, estimation, and expanding brackets.',
        keyTopics: [
          'Comparing Indian (Lakhs/Crores) vs International (Millions/Billions) notation',
          'Rounding numbers to nearest tens, hundreds, and thousands before estimating',
          'Using brackets safely in arithmetic expressions',
          'Roman numeral rules up to M (1000) and conversion steps',
        ],
      },
      {
        id: 'c6-mat-2',
        title: 'Ch 2: Whole Numbers & Properties',
        subtitle: 'Number line operations, closure, commutativity & distributive law',
        topicContext:
          'Class 6 Maths Chapter 2 exploring whole numbers from 0 and algebraic arithmetic properties.',
        keyTopics: [
          'Successor, predecessor, and adding/subtracting/multiplying on a number line',
          'Commutative and associative properties for fast mental rearrangement',
          'Distributive property of multiplication over addition: a×(b+c) = a×b + a×c',
          'Identity elements: 0 for addition and 1 for multiplication',
        ],
      },
      {
        id: 'c6-mat-3',
        title: 'Ch 3: Playing with Numbers (Divisibility, HCF & LCM)',
        subtitle: 'Prime numbers, Sieve of Eratosthenes, divisibility & HCF × LCM word sums',
        topicContext:
          'Class 6 Maths Chapter 3 mastering factors, multiples, prime factorization, HCF, and LCM.',
        keyTopics: [
          'Divisibility rules for 2, 3, 4, 5, 6, 8, 9, 10, and 11',
          'Prime vs composite vs co-prime numbers',
          'Finding HCF (greatest divisor) and LCM (e.g. LCM of 6 and 8 = 24)',
          'Solving real-world bell-ringing and tile-cutting HCF/LCM problems',
        ],
      },
      {
        id: 'c6-mat-4',
        title: 'Ch 4: Basic Geometrical Ideas & Elementary Shapes',
        subtitle: 'Points, rays, intersecting/parallel lines, angles, triangles & 3D nets',
        topicContext:
          'Class 6 Maths Chapters 4–5 uniting geometric definitions and angle/polygon classification.',
        keyTopics: [
          'Points, line segments, lines, rays, intersecting & parallel lines',
          'Angles measured in degrees (acute, obtuse, right, straight, reflex)',
          'Perpendicular bisectors and classifying triangles by sides & angles',
          'Quadrilaterals (trapezium, parallelogram, rhombus, square) & 3D polyhedra',
        ],
      },
      {
        id: 'c6-mat-5',
        title: 'Ch 5: Integers & Number Line Arithmetic',
        subtitle: 'Negative numbers, additive inverse, ordering & adding/subtracting integers',
        topicContext:
          'Class 6 Maths Chapter 6 introducing positive and negative integers in temperature, altitude, and sums.',
        keyTopics: [
          'Plotting positive (+), zero (0), and negative (-) integers on a number line',
          'Comparing negative values (-2 > -8) and ordering integers',
          'Adding integers using rules (same sign vs opposite signs)',
          'Subtracting an integer by adding its additive inverse',
        ],
      },
      {
        id: 'c6-mat-6',
        title: 'Ch 6: Fractions & Decimals Mastery',
        subtitle: 'Simplest form, unlike fraction addition, tenths/hundredths & conversions',
        topicContext:
          'Class 6 Maths Chapters 7–8 covering fraction arithmetic and decimal place operations.',
        keyTopics: [
          'Converting mixed ↔ improper fractions and finding equivalent fractions',
          'Adding and subtracting unlike fractions via LCM common denominator',
          'Tenths, hundredths, thousandths on a place-value chart',
          'Converting money, length, and mass into decimals and adding/subtracting cleanly',
        ],
      },
      {
        id: 'c6-mat-7',
        title: 'Ch 7: Data Handling & Mensuration (Perimeter & Area)',
        subtitle: 'Tally marks, bar graphs, perimeter formulas & area of rectangles/squares',
        topicContext:
          'Class 6 Maths Chapters 9–10 combining frequency data graphs with boundary & surface calculations.',
        keyTopics: [
          'Organizing raw observations into frequency tally tables',
          'Drawing and reading scaled bar graphs cleanly',
          'Perimeter formulas: regular polygons (n × side), rectangles, squares',
          'Area of rectangles (l × b) and squares (side²) including compound shapes',
        ],
      },
      {
        id: 'c6-mat-8',
        title: 'Ch 8: Introduction to Algebra, Ratios & Proportion',
        subtitle: 'Variables, expressions, linear equations (5x = 35), ratio (18:24) & unitary method',
        topicContext:
          'Class 6 Maths Chapters 11–12 bridging arithmetic to symbolic variables and proportional reasoning.',
        keyTopics: [
          'Writing matchstick patterns as algebraic expressions (2n, 3n + 1)',
          'Solving one-step linear equations (e.g. 5x = 35 → x = 7)',
          'Simplifying ratios in lowest terms (18 : 24 = 3 : 4) with same units',
          'Checking proportion (product of extremes = product of means) & unitary method',
        ],
      },
    ],
  },
  {
    courseId: 'class-6-science',
    gradeLevel: 'class-6',
    title: 'Class 6 Science: Food, Materials, Plants, Motion, Light & Electricity',
    track: 'Class 6 Science',
    description:
      'All Class 6 NCERT Science chapters: Food Nutrients, Materials & Separation, Plants, Body Movements, Habitats, Motion/Measurement, Light & Shadows, Electricity & Magnets.',
    subjectKind: 'science',
    modules: [
      {
        id: 'c6-sci-1',
        title: 'Ch 1: Components of Food & Deficiency Diseases',
        subtitle: 'Carbohydrates, proteins, fats, vitamins, minerals & nutrient tests',
        topicContext:
          'Class 6 Science Chapter 1 testing starch/protein/fat and linking vitamins to deficiency diseases.',
        keyTopics: [
          'Macronutrients: carbohydrates & fats (energy), proteins (body building)',
          'Tests: Iodine turns starch blue-black; Copper sulphate + caustic soda tests protein',
          'Vitamin deficiencies: Vit A (night blindness), B1 (beriberi), C (scurvy), D (rickets)',
          'Mineral roles (Iron → haemoglobin, Calcium → bones, Iodine → goitre)',
        ],
      },
      {
        id: 'c6-sci-2',
        title: 'Ch 2: Sorting Materials & Separation of Substances',
        subtitle: 'Lustre, solubility, filtration, decantation, sieving & evaporation',
        topicContext:
          'Class 6 Science Chapters 2–3 classifying materials and separating mixtures.',
        keyTopics: [
          'Grouping objects by lustre, hardness, transparency, and water solubility',
          'Handpicking, threshing, winnowing, and sieving dry mixtures',
          'Sedimentation, decantation, filtration, evaporation & condensation',
          'Saturated solutions and how heating increases salt solubility',
        ],
      },
      {
        id: 'c6-sci-3',
        title: 'Ch 3: Getting to Know Plants (Roots, Venation & Flowers)',
        subtitle: 'Herbs/shrubs/trees, parallel vs reticulate leaf veins, stamen & pistil',
        topicContext:
          'Class 6 Science Chapter 4 exploring plant classification, transpiration, and flower anatomy.',
        keyTopics: [
          'Herbs, shrubs, trees, creepers, and climbers by stem character',
          'Reticulate venation (taproot plants) vs parallel venation (fibrous root plants)',
          'Transpiration loss of water vapour through leaf stomata',
          'Flower structure: sepals, petals, stamens (anther/filament), pistil (ovary/ovules)',
        ],
      },
      {
        id: 'c6-sci-4',
        title: 'Ch 4: Body Movements & Living Organisms Habitats',
        subtitle: 'Joints, earthworm/fish/bird motion, desert/aquatic adaptations',
        topicContext:
          'Class 6 Science Chapters 5–6 studying skeleton joints, animal gait, and ecosystem adaptations.',
        keyTopics: [
          'Human joints: ball-and-socket, pivot, hinge, and fixed skull joints',
          'Gaits of earthworms (bristles), snails, cockroaches, birds & streamlined fish',
          'Biotic (living) vs Abiotic (sunlight, water, temperature, soil) habitat factors',
          'Adaptations of camels, desert plants, mountain goats & submerged hydrilla',
        ],
      },
      {
        id: 'c6-sci-5',
        title: 'Ch 5: Motion & Measurement of Distances',
        subtitle: 'SI metre units, parallax-free ruler reading, rectilinear/circular/periodic motion',
        topicContext:
          'Class 6 Science Chapter 7 standardizing SI measurement and classifying types of motion.',
        keyTopics: [
          'SI unit of length = metre (1 m = 100 cm = 1000 mm; 1 km = 1000 m)',
          'Measuring curved lines with thread and avoiding parallax eye errors',
          'Rectilinear motion (car on straight road) vs Circular motion (fan blade)',
          'Periodic/oscillatory motion (pendulum, swing) repeating at fixed intervals',
        ],
      },
      {
        id: 'c6-sci-6',
        title: 'Ch 6: Light, Shadows, Pinhole Camera & Reflections',
        subtitle: 'Transparent/translucent/opaque objects, shadow conditions & plane mirrors',
        topicContext:
          'Class 6 Science Chapter 8 demonstrating rectilinear light propagation, pinhole cameras, and shadows.',
        keyTopics: [
          'Luminous vs non-luminous objects and transparent/translucent/opaque materials',
          'Three essentials for a shadow: light source, opaque object, and screen',
          'Pinhole camera forming an inverted real image because light travels straight',
          'Plane mirrors reflecting light rays neatly',
        ],
      },
      {
        id: 'c6-sci-7',
        title: 'Ch 7: Electricity, Circuits, Switches & Conductors',
        subtitle: 'Dry cell terminals (+ / -), closed loops, switches & copper vs rubber',
        topicContext:
          'Class 6 Science Chapter 9 building complete torch circuits and testing conductors.',
        keyTopics: [
          'Electric cell (+ metal cap, - zinc base) and bulb filament structure',
          'Electric current flows only through an unbroken closed circuit',
          'Conductors (copper, aluminium, graphite) vs Insulators (rubber, plastic, air)',
          'Safety habits around domestic plugs, sockets, and switches',
        ],
      },
      {
        id: 'c6-sci-8',
        title: 'Ch 8: Fun with Magnets & Air Around Us',
        subtitle: 'Magnetic poles (N-S), compass, like poles repel & atmosphere gases',
        topicContext:
          'Class 6 Science Chapters 10–11 covering magnetism, compasses, and atmospheric air.',
        keyTopics: [
          'Magnetic materials (iron, nickel, cobalt) vs non-magnetic (wood, copper)',
          'Freely suspended magnet aligns North–South; like poles repel, unlike attract',
          'Storing magnets safely with soft-iron keepers away from heat/drops',
          'Atmosphere composition (78% N₂, 21% O₂, 1% CO₂/water vapour) & oxygen balance',
        ],
      },
    ],
  },
  {
    courseId: 'class-6-english',
    gradeLevel: 'class-6',
    title: 'Class 6 English: Determiners, Perfect Tenses, Voice & Writing',
    track: 'Class 6 English',
    description:
      'All Class 6 English Grammar & Composition modules: Determiners, Tenses, Active/Passive Voice Foundations, Formal Notices & Comprehension.',
    subjectKind: 'language',
    modules: [
      {
        id: 'c6-eng-1',
        title: 'Ch 1: Parts of Speech & Determiners (Articles, Quantifiers)',
        subtitle: 'a/an/the, some/any, much/many, few/a few & possessive determiners',
        topicContext:
          'Class 6 English Grammar Chapter 1 clarifying all 8 parts of speech and determiner precision.',
        keyTopics: [
          'Articles a, an (sound-based vowel rule: an hour), and definite article the',
          'Quantifiers: some vs any, much vs many, little vs few',
          'Demonstrative and distributive determiners (each, every, either, neither)',
          'Distinguishing determiners from pronouns in context',
        ],
      },
      {
        id: 'c6-eng-2',
        title: 'Ch 2: Complete Tenses (Simple, Continuous & Perfect)',
        subtitle: 'Present, Past & Future Perfect structures and timeline mastery',
        topicContext:
          'Class 6 English Grammar Chapter 2 mastering verb forms across all three timelines.',
        keyTopics: [
          'Present Perfect (has/have + V3) vs Simple Past time markers',
          'Past Perfect (had + V3) for earlier completed actions',
          'Future forms: will/shall, going to, and Future Continuous',
          'Irregular past & past participle verb tables (write-wrote-written)',
        ],
      },
      {
        id: 'c6-eng-3',
        title: 'Ch 3: Active & Passive Voice Foundations',
        subtitle: 'Transforming transitive sentences using be + past participle (V3)',
        topicContext:
          'Class 6 English Grammar Chapter 3 introducing voice transformation in simple tenses.',
        keyTopics: [
          'Identifying Subject, Transitive Verb, and Direct Object before converting',
          'Object → New Subject; Verb → am/is/are/was/were + V3 + by Agent',
          'Pronoun case changes (I → by me, they → by them)',
          'Converting Simple Present and Simple Past sentences accurately',
        ],
      },
      {
        id: 'c6-eng-4',
        title: 'Ch 4: Notice Writing, Messages & Formal School Letters',
        subtitle: 'Boxed school notice format, short messages & Principal requests',
        topicContext:
          'Class 6 English Writing Chapter 4 practicing short functional compositions and formal letters.',
        keyTopics: [
          'School Notice format: Institution, NOTICE, Date, Heading, Body (5Ws), Sign',
          'Short 50-word telephone message summary',
          'Formal applications to the Principal (fee concession, library, sports)',
          'Descriptive paragraphs using vivid sensory vocabulary',
        ],
      },
      {
        id: 'c6-eng-5',
        title: 'Ch 5: Unseen Passages, Poetic Devices & Summary Skills',
        subtitle: 'Simile, metaphor, alliteration, inference & context vocabulary',
        topicContext:
          'Class 6 English Reading & Literature module covering prose inference and figures of speech.',
        keyTopics: [
          'Poetic devices: simile (like/as), metaphor, alliteration, rhyme scheme',
          'Finding tone, central theme, and character motives in short stories',
          'Solving multiple-choice and short-answer comprehension cleanly',
          'Choosing synonyms/antonyms strictly matching passage context',
        ],
      },
    ],
  },
  {
    courseId: 'class-6-hindi',
    gradeLevel: 'class-6',
    title: 'Class 6 Hindi: वर्ण-विच्छेद, संधि परिचय, समास, मुहावरे व पत्र',
    track: 'Class 6 Hindi (वसंत व व्याकरण)',
    description:
      'कक्षा 6 हिंदी के सभी पाठ: वर्ण-विच्छेद व संधि, संज्ञा-सर्वनाम-विशेषण, उपसर्ग-प्रत्यय व समास परिचय, मुहावरे-लोकोक्तियाँ और पत्र/अनुच्छेद लेखन।',
    subjectKind: 'language',
    modules: [
      {
        id: 'c6-hin-1',
        title: 'पाठ 1: वर्ण-विच्छेद, उच्चारण स्थान व संधि परिचय',
        subtitle: 'शब्दों का वर्ण-विच्छेद और दीर्घ/गुण स्वर संधि की मूल समझ',
        topicContext:
          'कक्षा 6 हिंदी व्याकरण पाठ 1 जिसमें वर्ण-विच्छेद एवं स्वर संधि के प्रारंभिक नियम सिखाए गए हैं।',
        keyTopics: [
          'वर्ण-विच्छेद: क + अ + म + अ + ल + अ = कमल; क्ष = क् + ष + अ',
          'स्वरों के ह्रस्व, दीर्घ व प्लुत भेद तथा स्पर्श/अंतःस्थ/ऊष्म व्यंजन',
          'संधि का अर्थ एवं दीर्घ संधि नियम (विद्या + आलय = विद्यालय)',
          'गुण संधि के उदाहरण (सूर्य + उदय = सूर्योदय, महा + ईश = महेश)',
        ],
      },
      {
        id: 'c6-hin-2',
        title: 'पाठ 2: संज्ञा, सर्वनाम, विशेषण व क्रिया-विशेषण विस्तार',
        subtitle: 'विकारी बनाम अविकारी शब्द भेद व वाक्य में पद पहचान',
        topicContext:
          'कक्षा 6 हिंदी व्याकरण पाठ 2 विकारी और अविकारी शब्दों के सूक्ष्म भेद पर आधारित।',
        keyTopics: [
          'सर्वनाम के 6 भेद: पुरुषवाचक, निश्चयवाचक, अनिश्चयवाचक, संबंधवाचक, प्रश्नवाचक, निजवाचक',
          'विशेषण की अवस्थाएँ: मूलावस्था, उत्तरावस्था (-तर), उत्तमावस्था (-तम)',
          'सकर्मक (एककर्मक/द्विकर्मक) व अकर्मक क्रिया पहचान',
          'क्रिया-विशेषण (कालवाचक, स्थानवाचक, रीतिवाचक, परिमाणवाचक)',
        ],
      },
      {
        id: 'c6-hin-3',
        title: 'पाठ 3: उपसर्ग, प्रत्यय और समास परिचय',
        subtitle: 'तत्सम/तद्भव उपसर्ग, कृत/तद्धित प्रत्यय एवं समास-विग्रह की नींव',
        topicContext:
          'कक्षा 6 हिंदी शब्द-रचना पाठ जिसमें उपसर्ग, प्रत्यय और समास परिचय शामिल है।',
        keyTopics: [
          'प्रमुख उपसर्ग: प्र-, परा-, अप-, अनु-, वि-, सु-, निर्- से शब्द निर्माण',
          'प्रत्यय (-इक, -ईय, -ता, -त्व, -दार) जोड़ने पर वर्तनी परिवर्तन (समाज + इक = सामाजिक)',
          'समास की परिभाषा, समस्तपद व समास-विग्रह का तरीका',
          'द्वंद्व (माता-पिता) व द्विगु (चौराहा, तिरंगा) समास की सरल पहचान',
        ],
      },
      {
        id: 'c6-hin-4',
        title: 'पाठ 4: विराम चिह्न, मुहावरे-लोकोक्तियाँ व अशुद्धि शोधन',
        subtitle: 'योजक, कोष्ठक, अर्धविराम तथा वाक्य व वर्तनी शुद्धि अभ्यास',
        topicContext:
          'कक्षा 6 हिंदी व्याकरण पाठ 4 शुद्ध लेखन व मुहावरों के सार्थक प्रयोग पर केंद्रित।',
        keyTopics: [
          'अर्धविराम (;), योजक (-), निर्देशक (—) व लाघव चिह्न (डॉ.)',
          'मुहावरे: ईद का चाँद होना, घी के दीये जलाना, दाँतों तले उँगली दबाना',
          'लोकोक्तियाँ: अंधों में काना राजा, नाच न जाने आँगन टेढ़ा',
          'लिंग-वचन-कारक संबंधी सामान्य वाक्य अशुद्धियाँ सुधारना',
        ],
      },
      {
        id: 'c6-hin-5',
        title: 'पाठ 5: औपचारिक/अनौपचारिक पत्र, अनुच्छेद व अपठित बोध',
        subtitle: 'पुस्तकालय/खेल सामग्री पत्र, अनुच्छेद लेखन व गद्यांश प्रश्न',
        topicContext:
          'कक्षा 6 हिंदी लेखन व पठन बोध पाठ।',
        keyTopics: [
          'प्रधानाचार्य को खेल या पुस्तकालय सुविधा हेतु औपचारिक पत्र',
          'छोटे भाई/बहन को समय के सदुपयोग पर अनौपचारिक पत्र',
          '100 शब्दों का सुगठित अनुच्छेद लेखन (प्रस्तावना से निष्कर्ष)',
          'अपठित गद्यांश के तार्किक प्रश्नों के सटीक उत्तर लिखना',
        ],
      },
    ],
  },
  {
    courseId: 'class-6-social',
    gradeLevel: 'class-6',
    title: 'Class 6 Social Science: Ancient History, Earth Geography & Civics',
    track: 'Class 6 Social Science',
    description:
      'All Class 6 NCERT History, Geography & Civics chapters: Early Humans, Harappan Cities, Ashoka, Solar System & Motions, Landforms, India, Diversity & Panchayati Raj.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c6-soc-1',
        title: 'Ch 1 (History): Earliest Societies, Hunter-Gatherers & Farming',
        subtitle: 'Manuscripts, inscriptions, archaeology & Neolithic farming beginnings',
        topicContext:
          'Class 6 History covering how historians reconstruct the past and early human transitions.',
        keyTopics: [
          'Sources: manuscripts, stone inscriptions, coins, and archaeological tools',
          'BCE / CE timeline conventions and Bhimbetka cave paintings',
          'Transition from Palaeolithic hunter-gatherers to Neolithic farmers (Mehrgarh)',
          'Domestication of crops (wheat/barley/rice) and early storage pottery',
        ],
      },
      {
        id: 'c6-soc-2',
        title: 'Ch 2 (History): Indus Valley Cities (Harappa) & Vedic Period',
        subtitle: 'Planned grid drains, Great Bath, Rigveda & Janapadas/Mahajanapadas',
        topicContext:
          'Class 6 History exploring Harappan urban engineering, Vedic hymns, and early kingdoms.',
        keyTopics: [
          'Harappan town planning: Citadel, Lower Town, burnt bricks & covered drains',
          'Mohenjodaro Great Bath, Lothal dockyard, bronze crafts & steatite seals',
          'Early Vedic literature (Rigveda) and agricultural society',
          'Rise of 16 Mahajanapadas (Magadha, Vajji gana-sangha) with fortified capitals',
        ],
      },
      {
        id: 'c6-soc-3',
        title: 'Ch 3 (History): Ashoka’s Empire, Buddhism & Post-Mauryan India',
        subtitle: 'Kalinga war transformation, Ashoka’s Dhamma, Silk Route & Gupta era',
        topicContext:
          'Class 6 History tracing Upanishads, Buddha, Ashoka’s governance, and cultural heritage.',
        keyTopics: [
          'Teachings of Gautama Buddha and Vardhamana Mahavira (ahimsa)',
          'Chandragupta Maurya, Chanakya’s Arthashastra & Ashoka’s Kalinga transformation',
          'Ashoka’s Prakrit rock edicts & Lion Capital of Sarnath',
          'Silk Route trade, Samudragupta prashasti & Nalanda/Ajanta heritage',
        ],
      },
      {
        id: 'c6-soc-4',
        title: 'Ch 4 (Geography): Earth in the Solar System & Latitudes-Longitudes',
        subtitle: 'Stars, planets, globe grid, heat zones & IST (82°30′E)',
        topicContext:
          'Class 6 Geography Chapters 1–2 covering celestial bodies and geographic coordinates.',
        keyTopics: [
          'Sun as star, 8 planets, asteroids, meteoroids & Earth as habitable Blue Planet',
          'Latitudes (Equator, Tropics, Polar Circles) & Torrid/Temperate/Frigid heat zones',
          'Longitudes & calculating local time (15° = 1 hour; 1° = 4 minutes)',
          'India’s standard meridian 82°30′E (IST = GMT + 5h 30m)',
        ],
      },
      {
        id: 'c6-soc-5',
        title: 'Ch 5 (Geography): Motions of the Earth & Major Domains/Landforms',
        subtitle: 'Solstices, equinoxes, lithosphere, hydrosphere, mountains & plains',
        topicContext:
          'Class 6 Geography Chapters 3–5 explaining seasons, domains of Earth, and landforms.',
        keyTopics: [
          '24-hour rotation (day/night) vs 365¼-day revolution with 23.5° axial tilt',
          'Summer Solstice (21 June), Winter Solstice (22 Dec) & Equinoxes (21 Mar / 23 Sep)',
          'Four domains: Lithosphere, Hydrosphere, Atmosphere, and Biosphere',
          'Fold/block/volcanic mountains, mineral plateaus & fertile alluvial plains',
        ],
      },
      {
        id: 'c6-soc-6',
        title: 'Ch 6 (Geography): Our Country India — Relief, Climate & Wildlife',
        subtitle: 'States, Himalayan & Peninsular rivers, monsoons & forest belts',
        topicContext:
          'Class 6 Geography Chapter 6 detailing India’s physical divisions, drainage, and biodiversity.',
        keyTopics: [
          'India’s latitudinal/longitudinal span and 7 land neighbours',
          'Himalayas, Northern Plains, Thar, Deccan Plateau, Coastal Plains & Islands',
          'West-flowing (Narmada/Tapi) vs East-flowing rivers forming deltas',
          'Four seasons of India & conserving natural vegetation and wildlife',
        ],
      },
      {
        id: 'c6-soc-7',
        title: 'Ch 7 (Civics): Diversity, Prejudice & What is Government?',
        subtitle: 'Cultural diversity, equality, levels of government & democracy',
        topicContext:
          'Class 6 Civics Chapters 1–3 exploring diversity, avoiding stereotypes, and democratic rule.',
        keyTopics: [
          'Diversity across Ladakh & Kerala geography, crafts, and festivals',
          'Prejudice, stereotypes vs Dr B. R. Ambedkar’s fight against discrimination',
          'Three levels of government: Local, State, and National (Central)',
          'Universal adult franchise (voting rights) in a representative democracy',
        ],
      },
      {
        id: 'c6-soc-8',
        title: 'Ch 8 (Civics): Panchayati Raj, Rural & Urban Administration',
        subtitle: 'Gram Sabha, Gram Panchayat, Patwari/Tehsildar & Municipal Corporation',
        topicContext:
          'Class 6 Civics Chapters 4–8 explaining grassroots village & city self-governance.',
        keyTopics: [
          'Gram Sabha (all adult voters) electing Ward Panchs & Sarpanch',
          'Three tiers: Gram Panchayat, Panchayat Samiti (Block), Zila Parishad (District)',
          'Rural records (Patwari), land revenue (Tehsildar) & police station SHO',
          'Urban Municipality / Municipal Corporation managing roads, water & waste',
        ],
      },
    ],
  },
  {
    courseId: 'class-6-cs',
    gradeLevel: 'class-6',
    title: 'Class 6 Computer Science: Hardware, OS, Spreadsheets, Algorithms & Cyber Safety',
    track: 'Class 6 Computer Science & IT',
    description:
      'All Class 6 CS modules: Input/Output/Memory (RAM vs ROM), OS & File Management, Word & Spreadsheets, Flowcharts & Scratch Coding, Digital Citizenship.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c6-cs-1',
        title: 'Ch 1: Computer Hardware, CPU, RAM/ROM & Storage',
        subtitle: 'ALU/CU CPU parts, volatile RAM vs non-volatile ROM & secondary drives',
        topicContext:
          'Class 6 Computer Science Chapter 1 mapping internal hardware and memory hierarchy.',
        keyTopics: [
          'Input devices (keyboard, mouse, scanner) → CPU → Output devices (monitor, printer)',
          'CPU components: Arithmetic Logic Unit (ALU) and Control Unit (CU)',
          'Primary memory: RAM (temporary/volatile) vs ROM (permanent startup firmware)',
          'Storage units: Bit, Byte (8 bits), KB, MB, GB, TB on SSD/HDD drives',
        ],
      },
      {
        id: 'c6-cs-2',
        title: 'Ch 2: Operating Systems, Files & Word Processing',
        subtitle: 'GUI OS roles, folder trees, file extensions & formatting documents cleanly',
        topicContext:
          'Class 6 CS Chapter 2 explaining OS management and structured document creation.',
        keyTopics: [
          'Role of Operating Systems (Windows, Linux, macOS, Android) managing hardware/apps',
          'Organizing files cleanly into hierarchical folders and recognizable extensions (.txt, .pdf)',
          'Word processing: headings, alignment, bullet lists, tables & page setup',
          'Keyboard productivity shortcuts (Ctrl+C, Ctrl+V, Ctrl+Z, Ctrl+S)',
        ],
      },
      {
        id: 'c6-cs-3',
        title: 'Ch 3: Spreadsheets — Cells, Formulas & Charts',
        subtitle: 'Rows/columns, =SUM(), =AVERAGE(), =MIN()/=MAX() & bar charts',
        topicContext:
          'Class 6 CS Chapter 3 introducing tabular calculation and charts in spreadsheets.',
        keyTopics: [
          'Workbook, worksheets, rows, columns, and cell addresses (A1, B5)',
          'Writing formulas starting with = (e.g. =SUM(B2:B6), =AVERAGE(C2:C6))',
          'Formatting currency/number cells and sorting columns safely',
          'Creating bar and pie charts from student mark tables',
        ],
      },
      {
        id: 'c6-cs-4',
        title: 'Ch 4: Algorithms, Flowcharts & Block Coding (Scratch)',
        subtitle: 'Step-by-step logic, flowchart symbols, loops & conditional blocks',
        topicContext:
          'Class 6 CS Chapter 4 building algorithmic thinking through flowcharts and visual blocks.',
        keyTopics: [
          'Designing clear finite step-by-step algorithms for real problems',
          'Flowchart symbols: Oval (Start/Stop), Parallelogram (Input/Output), Rectangle (Process), Diamond (Decision)',
          'Repeat loops and If-Else decision branches in Scratch animations',
          'Debugging logic step by step when output differs from expected',
        ],
      },
      {
        id: 'c6-cs-5',
        title: 'Ch 5: Internet Basics & Cyber Safety Rules',
        subtitle: 'Web browsers, URLs, strong passwords, phishing & digital kindness',
        topicContext:
          'Class 6 CS Chapter 5 teaching safe browsing, privacy, and respectful online behaviour.',
        keyTopics: [
          'How web browsers, search engines, and HTTPS URLs work',
          'Creating strong unique passwords and never sharing OTPs or addresses',
          'Spotting suspicious popups/links and checking reliable academic sources',
          'Digital citizenship: polite online communication and balanced screen habits',
        ],
      },
    ],
  },

  // ===================== CLASS 7 =====================
  {
    courseId: 'class-7-maths',
    gradeLevel: 'class-7',
    title: 'Class 7 Mathematics: Integers, Equations, Triangles, Percentages & Exponents',
    track: 'Class 7 Mathematics',
    description:
      'All Class 7 NCERT Maths chapters: Integers, Fractions/Decimals, Data Handling, Simple Equations, Lines & Angles, Triangles, Comparing Quantities, Rational Numbers, Area & Algebra/Exponents.',
    subjectKind: 'maths',
    modules: [
      {
        id: 'c7-mat-1',
        title: 'Ch 1: Integers — Multiplication, Division & Properties',
        subtitle: '(-8)×(-5)+(-10), sign laws, closure & distributive tricks',
        topicContext:
          'Class 7 Maths Chapter 1 mastering multiplication/division of negative integers and properties.',
        keyTopics: [
          'Sign rules: (+)×(-) = (-), (-)×(-) = (+) — e.g. (-8)×(-5) = +40',
          'Division by zero is undefined; a ÷ (-1) = -a',
          'Commutative, associative & distributive shortcuts with negative numbers',
          'Solving multi-operation temperature/elevation/quiz score problems',
        ],
      },
      {
        id: 'c7-mat-2',
        title: 'Ch 2: Fractions & Decimals Operations',
        subtitle: 'Multiplying/dividing fractions, reciprocals & decimal ×/÷ rules',
        topicContext:
          'Class 7 Maths Chapter 2 computing products and quotients of fractions and decimals accurately.',
        keyTopics: [
          'Multiplying fractions and mixed numbers; operator "of" means multiply',
          'Dividing fractions using reciprocal of the divisor',
          'Multiplying decimals by placing total decimal digits carefully',
          'Dividing decimals by converting the divisor to a whole number',
        ],
      },
      {
        id: 'c7-mat-3',
        title: 'Ch 3: Data Handling (Mean, Median, Mode & Double Bar Graphs)',
        subtitle: 'Representative central values, range & double bar graph comparisons',
        topicContext:
          'Class 7 Maths Chapter 3 analyzing datasets using mean, median, mode, and graphs.',
        keyTopics: [
          'Arithmetic Mean = Sum of observations ÷ Count; Range = Max - Min',
          'Mode (most frequent value) and Median (middle value after sorting)',
          'Choosing when median beats mean (when outliers skew data)',
          'Constructing and reading double bar graphs cleanly',
        ],
      },
      {
        id: 'c7-mat-4',
        title: 'Ch 4: Simple Linear Equations',
        subtitle: 'Balancing equations, transposing terms & translating word problems',
        topicContext:
          'Class 7 Maths Chapter 4 solving single-variable linear equations by balancing and transposition.',
        keyTopics: [
          'Setting up algebraic equations from word statements (3x + 5 = 20)',
          'Solving by systematic balancing and sign-changing transposition',
          'Expanding brackets like 4(x - 2) = 12 cleanly',
          'Checking solutions by substituting back into LHS = RHS',
        ],
      },
      {
        id: 'c7-mat-5',
        title: 'Ch 5: Lines, Angles & Parallel Line Transversals',
        subtitle: 'Complementary/supplementary, vertically opposite & alternate interior angles',
        topicContext:
          'Class 7 Maths Chapter 5 proving angle relationships across intersecting and parallel lines.',
        keyTopics: [
          'Complementary (sum = 90°), Supplementary (sum = 180°), and Linear Pair',
          'Vertically opposite angles are equal when two lines intersect',
          'Transversal cutting parallel lines: equal corresponding & alternate interior angles',
          'Checking if two lines are parallel using co-interior angles summing to 180°',
        ],
      },
      {
        id: 'c7-mat-6',
        title: 'Ch 6: Triangles, Exterior Angle & Pythagoras Property',
        subtitle: 'Angle sum 180°, exterior = sum of interior opposites & a² + b² = c²',
        topicContext:
          'Class 7 Maths Chapter 6 mastering triangle properties and right-angled triangles.',
        keyTopics: [
          'Medians vs altitudes and Angle Sum Property (55° + 65° + 60° = 180°)',
          'Exterior angle equals the sum of two interior opposite angles',
          'Triangle inequality: sum of any two sides > third side',
          'Pythagoras theorem in right triangles: Hypotenuse² = Base² + Perpendicular²',
        ],
      },
      {
        id: 'c7-mat-7',
        title: 'Ch 7: Comparing Quantities (Percentages, Profit-Loss & Simple Interest)',
        subtitle: 'Ratio to %, percentage change, SP/CP & SI = (P × R × T)/100',
        topicContext:
          'Class 7 Maths Chapter 7 applying percentages to discounts, profit/loss, and simple interest.',
        keyTopics: [
          'Converting ratios and fractions directly into percentages',
          'Percentage increase/decrease relative to original value',
          'Profit % = (Profit/CP) × 100 and Loss % = (Loss/CP) × 100',
          'Simple Interest formula SI = (P × R × T) / 100 and Amount = P + SI',
        ],
      },
      {
        id: 'c7-mat-8',
        title: 'Ch 8: Rational Numbers (p/q) & Perimeter/Area of Circles & Triangles',
        subtitle: 'Negative rational numbers, Parallelogram/Triangle Area & Circle C = 2πr, A = πr²',
        topicContext:
          'Class 7 Maths Chapters 8–9 covering rational operations and mensuration of triangles & circles.',
        keyTopics: [
          'Standard form of rational numbers p/q (q ≠ 0) and operations',
          'Area of Parallelogram (base × height) and Triangle (½ × base × height)',
          'Circle Circumference C = 2πr = πd and Area A = πr²',
          'Unit conversions (1 m² = 10,000 cm², 1 hectare = 10,000 m²)',
        ],
      },
      {
        id: 'c7-mat-9',
        title: 'Ch 9: Algebraic Expressions, Exponents & Powers (Symmetry/3D)',
        subtitle: 'Like terms, laws of exponents (aᵐ × aⁿ = aᵐ⁺ⁿ), scientific notation & 3D nets',
        topicContext:
          'Class 7 Maths Chapters 10–13 simplifying polynomials, exponent laws, and symmetry/3D solids.',
        keyTopics: [
          'Identifying coefficients, monomials, binomials & adding/subtracting like terms',
          'Exponent laws: aᵐ×aⁿ = aᵐ⁺ⁿ, aᵐ÷aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1',
          'Expressing large numbers in standard scientific form (k × 10ⁿ)',
          'Rotational symmetry order and 3D solid faces, edges, vertices & cross-sections',
        ],
      },
    ],
  },
  {
    courseId: 'class-7-science',
    gradeLevel: 'class-7',
    title: 'Class 7 Science: Heat, Acids-Bases, Respiration, Motion & Light',
    track: 'Class 7 Science',
    description:
      'All Class 7 NCERT Science chapters: Plant/Animal Nutrition, Heat, Acids-Bases-Salts, Chemical Changes, Respiration, Transport, Reproduction, Motion & Time, Electric Effects & Light.',
    subjectKind: 'science',
    modules: [
      {
        id: 'c7-sci-1',
        title: 'Ch 1: Nutrition in Plants & Animals',
        subtitle: 'Photosynthesis equation, heterotrophs, human digestion & ruminant cud',
        topicContext:
          'Class 7 Science Chapters 1–2 covering autotrophic/parasitic plant nutrition and human/animal digestion.',
        keyTopics: [
          'Photosynthesis: 6CO₂ + 6H₂O --(sunlight/chlorophyll)--> C₆H₁₂O₆ + 6O₂',
          'Heterotrophic modes: parasitic (Cuscuta), insectivorous (pitcher plant), Rhizobium symbiosis',
          'Human digestive tract: liver bile, pancreas, small intestine villi & large intestine',
          'Amoeba pseudopodia phagocytosis and grass-eating ruminant digestion',
        ],
      },
      {
        id: 'c7-sci-2',
        title: 'Ch 2: Heat Transfer — Conduction, Convection & Radiation',
        subtitle: 'Thermometers (°C), sea/land breezes, conductors & radiant Sun heat',
        topicContext:
          'Class 7 Science Chapter 3 exploring temperature measurement and the three modes of heat transfer.',
        keyTopics: [
          'Clinical thermometer (35°C–42°C; normal body 37°C) vs Laboratory thermometer',
          'Conduction in solids (metals vs wooden/plastic insulators)',
          'Convection currents in liquids/gases explaining sea breeze (day) & land breeze (night)',
          'Radiation transfers heat across vacuum (Sun to Earth); dark colours absorb more heat',
        ],
      },
      {
        id: 'c7-sci-3',
        title: 'Ch 3: Acids, Bases, Indicators & Neutralisation',
        subtitle: 'Litmus, turmeric, phenolphthalein & Acid + Base → Salt + Water + Heat',
        topicContext:
          'Class 7 Science Chapter 4 testing acidic/basic solutions and daily neutralisation reactions.',
        keyTopics: [
          'Acids (sour: citric, acetic, lactic) turn blue litmus RED',
          'Bases (bitter/soapy: NaOH, Ca(OH)₂) turn red litmus BLUE',
          'Natural indicators: turmeric (red in base) & china rose; synthetic phenolphthalein',
          'Neutralisation in antacids (milk of magnesia), ant stings (baking soda) & soil care',
        ],
      },
      {
        id: 'c7-sci-4',
        title: 'Ch 4: Physical & Chemical Changes, Rusting & Crystallisation',
        subtitle: 'Reversible state changes vs new substances, galvanisation & crystals',
        topicContext:
          'Class 7 Science Chapter 5 contrasting physical and chemical changes with equations.',
        keyTopics: [
          'Physical changes alter shape/state without forming new substances',
          'Chemical changes: Mg + O₂ → MgO, vinegar + baking soda → CO₂ (turns limewater milky)',
          'Iron rusting needs both O₂ and water; prevented by painting, oiling, and galvanisation',
          'Crystallisation obtaining pure copper sulphate crystals from hot saturated solutions',
        ],
      },
      {
        id: 'c7-sci-5',
        title: 'Ch 5: Respiration in Organisms (Aerobic & Anaerobic)',
        subtitle: 'Cellular glucose breakdown, muscle cramps, diaphragm breathing & gills',
        topicContext:
          'Class 7 Science Chapter 6 explaining cellular respiration and animal breathing organs.',
        keyTopics: [
          'Aerobic respiration: Glucose + O₂ → CO₂ + H₂O + high Energy',
          'Anaerobic yeast fermentation (alcohol + CO₂) & muscle cramps (lactic acid)',
          'Inhalation (ribs up/out, diaphragm down) vs Exhalation mechanism',
          'Breathing in earthworms (skin), insects (tracheae/spiracles), fish (gills) & plants',
        ],
      },
      {
        id: 'c7-sci-6',
        title: 'Ch 6: Transportation in Animals & Plants',
        subtitle: '4-chambered heart, arteries/veins/RBCs, kidneys & xylem/phloem transport',
        topicContext:
          'Class 7 Science Chapter 7 studying blood circulation, excretion, and plant vascular tissues.',
        keyTopics: [
          'Blood components: plasma, RBCs (haemoglobin), WBCs (immunity), platelets (clotting)',
          'Arteries (thick-walled from heart) vs Veins (valved to heart) & 4-chambered heart',
          'Excretory system: kidneys filter urea into urine; sweat cools skin',
          'Plant xylem (root water upward) and phloem (leaf sugar translocation)',
        ],
      },
      {
        id: 'c7-sci-7',
        title: 'Ch 7: Reproduction in Plants',
        subtitle: 'Vegetative buds, budding/fragmentation, pollination & double seed dispersal',
        topicContext:
          'Class 7 Science Chapter 8 comparing asexual and sexual reproduction in flowering plants.',
        keyTopics: [
          'Asexual modes: vegetative propagation, yeast budding, Spirogyra fragmentation, fern spores',
          'Unisexual vs bisexual flowers (stamen pollen + pistil ovary/ovules)',
          'Self-pollination vs Cross-pollination by wind, water, and insects',
          'Fertilization forming zygote → embryo (seed) and ripened ovary (fruit)',
        ],
      },
      {
        id: 'c7-sci-8',
        title: 'Ch 8: Motion & Time (Speed & Distance-Time Graphs)',
        subtitle: 'Simple pendulum time period, Speed = D / T (m/s & km/h) & graphs',
        topicContext:
          'Class 7 Science Chapter 9 teaching speed calculations, unit conversions, and d-t graphs.',
        keyTopics: [
          'Simple pendulum: 1 oscillation & Time Period = Total Time ÷ Oscillations',
          'Speed = Distance ÷ Time (e.g. 180 km / 3 h = 60 km/h); km/h × 5/18 = m/s',
          'Odometer (distance) vs Speedometer (instantaneous speed)',
          'Uniform motion gives a straight slanted line on a Distance–Time graph',
        ],
      },
      {
        id: 'c7-sci-9',
        title: 'Ch 9: Electric Current Effects, Magnets & Light (Mirrors/Lenses)',
        subtitle: 'Heating fuse/MCB, electromagnets, plane/curved mirrors & Newton’s 7-colour disc',
        topicContext:
          'Class 7 Science Chapters 10–11 covering circuit heating/magnetic effects and optics.',
        keyTopics: [
          'Circuit diagrams, heating effect (nichrome elements), safety fuses & MCBs',
          'Electromagnets (current coil around iron core) and electric bell working',
          'Plane mirror (virtual, erect, laterally inverted) vs Concave/Convex mirrors & lenses',
          'Dispersion of white sunlight through a prism into 7 rainbow VIBGYOR colours',
        ],
      },
    ],
  },
  {
    courseId: 'class-7-english',
    gradeLevel: 'class-7',
    title: 'Class 7 English: Modals, Reported Speech, Clauses & Letters',
    track: 'Class 7 English',
    description:
      'All Class 7 English Grammar & Writing chapters: Modals & Concord, Direct/Indirect Narration, Clauses, Formal Letters & Story/Comprehension Skills.',
    subjectKind: 'language',
    modules: [
      {
        id: 'c7-eng-1',
        title: 'Ch 1: Modals & Subject-Verb Concord Rules',
        subtitle: 'can/could/may/might/must/should + collective/compound subject agreement',
        topicContext:
          'Class 7 English Grammar Chapter 1 mastering modal auxiliaries and concord rules.',
        keyTopics: [
          'Modals of ability (can/could), permission (may), necessity (must), advice (should)',
          'Subject-verb agreement with "either...or", "neither...nor", and "along with"',
          'Singular verbs with distance, time, and money units ("Ten kilometres is...")',
          'Modal + base V1 rule (never "must to go")',
        ],
      },
      {
        id: 'c7-eng-2',
        title: 'Ch 2: Direct & Indirect (Reported) Speech',
        subtitle: 'Backshifting tenses, changing pronouns & time/place adverbs',
        topicContext:
          'Class 7 English Grammar Chapter 2 teaching declarative and interrogative narration.',
        keyTopics: [
          'Reporting verb "said to" → "told" and removing quotation marks with "that"',
          'Tense backshift when reporting verb is past (is → was, can → could, V2 → had V3)',
          'Pronoun and time shifts (today → that day, tomorrow → the next day, here → there)',
          'Reporting Yes/No questions with "asked if/whether" and Wh- questions',
        ],
      },
      {
        id: 'c7-eng-3',
        title: 'Ch 3: Phrases, Clauses & Simple-Compound-Complex Sentences',
        subtitle: 'Noun, adjective (relative who/which/that) & adverb clauses',
        topicContext:
          'Class 7 English Grammar Chapter 3 analyzing sentence clauses and relative pronouns.',
        keyTopics: [
          'Phrase (no finite verb) vs Independent vs Dependent Clause',
          'Relative adjective clauses using who, whom, whose, which, that',
          'Adverb clauses of time, reason, condition, and contrast',
          'Combining two simple sentences into compound or complex forms',
        ],
      },
      {
        id: 'c7-eng-4',
        title: 'Ch 4: Formal Letters & Narrative Story Writing',
        subtitle: 'Letters to Municipal/Editor/Principal and plot-driven short stories',
        topicContext:
          'Class 7 English Composition Chapter 4 mastering formal block letters and storytelling.',
        keyTopics: [
          'Formal letter block alignment: Sender, Date, Receiver, Subject, Salutation, Body, Sign-off',
          'Writing polite civic complaint letters to authorities',
          'Story arc: characters, conflict, turning point, resolution & title',
          'Dialogue punctuation and vivid action verbs',
        ],
      },
      {
        id: 'c7-eng-5',
        title: 'Ch 5: Literary Comprehension, Inference & Editing',
        subtitle: 'Error spotting, omission exercises, poetic imagery & critical comprehension',
        topicContext:
          'Class 7 English Reading & Grammar editing module.',
        keyTopics: [
          'Passage inference: separating explicit facts from implied reasons',
          'Line-by-line editing for tense, article, and preposition errors',
          'Completing omitted words in cloze grammar passages',
          'Analyzing imagery, personification, and rhyme in Class 7 poetry',
        ],
      },
    ],
  },
  {
    courseId: 'class-7-hindi',
    gradeLevel: 'class-7',
    title: 'Class 7 Hindi: स्वर संधि, समास, अव्यय, अलंकार व निबंध लेखन',
    track: 'Class 7 Hindi (वसंत व व्याकरण)',
    description:
      'कक्षा 7 हिंदी के सभी पाठ: स्वर संधि के पाँचों भेद, समास, क्रिया-विशेषण व अव्यय, अलंकार परिचय, वाक्य शुद्धि और संवाद/निबंध लेखन।',
    subjectKind: 'language',
    modules: [
      {
        id: 'c7-hin-1',
        title: 'पाठ 1: स्वर संधि के पाँचों भेद व शब्द-निर्माण',
        subtitle: 'दीर्घ, गुण, वृद्धि, यण और अयादि स्वर संधि नियम व विच्छेद',
        topicContext:
          'कक्षा 7 हिंदी व्याकरण पाठ 1 में स्वर संधि के सभी पाँच भेदों का क्रमबद्ध अध्ययन।',
        keyTopics: [
          'दीर्घ संधि (पुस्तक + आलय = पुस्तकालय) और गुण संधि (नर + इंद्र = नरेंद्र)',
          'वृद्धि संधि: एक + एक = एकैक, महा + औषध = महौषध',
          'यण संधि: अति + अधिक = अत्यधिक, सु + आगत = स्वागत',
          'अयादि संधि: ने + अन = नयन, पौ + अक = पावक',
        ],
      },
      {
        id: 'c7-hin-2',
        title: 'पाठ 2: समास के प्रमुख भेद व विग्रह अभ्यास',
        subtitle: 'तत्पुरुष, कर्मधारय, द्विगु, द्वंद्व, अव्ययीभाव व बहुव्रीहि परिचय',
        topicContext:
          'कक्षा 7 हिंदी व्याकरण पाठ 2 समस्तपदों के विग्रह और भेद पहचान पर आधारित।',
        keyTopics: [
          'अव्ययीभाव (यथाशक्ति, प्रतिदिन) और तत्पुरुष (रसोईघर, राजपुत्र)',
          'कर्मधारय (नीलकमल — विशेषण-विशेष्य) बनाम बहुव्रीहि (पीतांबर — अन्य अर्थ)',
          'द्विगु (त्रिलोक — संख्या पूर्व) और द्वंद्व (पाप-पुण्य — दोनों प्रधान)',
          'विग्रह के आधार पर समास का सही भेद पहचानना',
        ],
      },
      {
        id: 'c7-hin-3',
        title: 'पाठ 3: अव्यय (क्रिया-विशेषण, संबंधबोधक, समुच्चयबोधक, विस्मयादि)',
        subtitle: 'अविकारी शब्दों के चारों भेद व वाक्य में सटीक प्रयोग',
        topicContext:
          'कक्षा 7 हिंदी व्याकरण पाठ 3 में चारों अविकारी शब्दों की विस्तार से व्याख्या।',
        keyTopics: [
          'क्रिया-विशेषण के भेद: रीति (धीरे-धीरे), काल (कल), स्थान (यहाँ), परिमाण (कम)',
          'संबंधबोधक अव्यय (के सामने, के बिना) vs क्रिया-विशेषण में अंतर',
          'समुच्चयबोधक (और, किंतु, इसलिए, क्योंकि) द्वारा उपवाक्य जोड़ना',
          'विस्मयादिबोधक व निपात (ही, भी, तो) शब्दों का सही उपयोग',
        ],
      },
      {
        id: 'c7-hin-4',
        title: 'पाठ 4: मुहावरे, अलंकार परिचय व वाक्य अशुद्धि शोधन',
        subtitle: 'अनुप्रास व उपमा अलंकार परिचय और पदक्रम/कारक शुद्धि',
        topicContext:
          'कक्षा 7 हिंदी अलंकार परिचय और व्याकरणिक शुद्धता पर आधारित पाठ।',
        keyTopics: [
          'अलंकार परिचय: अनुप्रास (वर्ण की आवृत्ति) और उपमा (सा/सी/समान तुलना)',
          'प्रमुख मुहावरे: चार चाँद लगाना, नाक में दम करना, लोहा मानना',
          'पदक्रम, पुनरुक्ति और कारक संबंधी वाक्य अशुद्धियाँ सुधारना',
          'तत्सम, तद्भव, देशज और विदेशी शब्दों का वर्गीकरण',
        ],
      },
      {
        id: 'c7-hin-5',
        title: 'पाठ 5: औपचारिक पत्र, संवाद व निबंध लेखन',
        subtitle: 'संपादक/स्वास्थ्य अधिकारी पत्र, दो मित्रों का संवाद व 150-शब्द निबंध',
        topicContext:
          'कक्षा 7 रचनात्मक लेखन और अपठित काव्यांश विश्लेषण।',
        keyTopics: [
          'नगर निगम या संपादक को स्वच्छता समस्या पर औपचारिक पत्र',
          'पुस्तक मेले या विज्ञान प्रदर्शनी पर दो विद्यार्थियों का संवाद',
          'निबंध लेखन: डिजिटल शिक्षा, जल संरक्षण, विद्यार्थी और अनुशासन',
          'अपठित गद्यांश व काव्यांश पढ़कर सटीक उत्तर लिखना',
        ],
      },
    ],
  },
  {
    courseId: 'class-7-social',
    gradeLevel: 'class-7',
    title: 'Class 7 Social Science: Medieval India, Environment, Equality & State Govt',
    track: 'Class 7 Social Science',
    description:
      'All Class 7 NCERT History, Geography & Civics chapters: Delhi Sultans, Mughals, Bhakti/Regional Culture, Inside Earth, Air & Water, Habitats, Equality, State Govt & Markets.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c7-soc-1',
        title: 'Ch 1 (History): New Kings, Cholas, Delhi Sultans & Mughals',
        subtitle: 'Chola bronze/sabhas, Sultanate iqta system & Akbar’s Mansabdari/Sulh-i-kul',
        topicContext:
          'Class 7 History covering medieval kingdoms (700–1750 CE), administration, and governance.',
        keyTopics: [
          'Tripartite struggle for Kannauj and Chola village self-government (Uttaramerur)',
          'Delhi Sultanate dynasties (1206–1526), Raziya Sultan & Iqta system',
          'Mughal administration: Akbar’s Mansabdari, Todar Mal’s Zabt & Sulh-i-kul',
          'Architectural styles: Qutub Minar, Taj Mahal & Chahar Bagh gardens',
        ],
      },
      {
        id: 'c7-soc-2',
        title: 'Ch 2 (History): Bhakti Saints, Regional Cultures & 18th-Century States',
        subtitle: 'Kabir, Mirabai, Guru Nanak, classical arts & Marathas/Sikhs/Jats',
        topicContext:
          'Class 7 History exploring devotional movements, regional literature, and later regional states.',
        keyTopics: [
          'Bhakti philosophy of Kabir, Mirabai, Ravidas, Tukaram & Guru Nanak Dev',
          'Sufi silsilas (Chishti) preaching universal compassion and harmony',
          'Growth of classical languages, Kathak/Bharatanatyam & Miniature painting',
          'Emergence of Marathas (Shivaji’s Ashtapradhan & Chauth), Sikhs & Awadh',
        ],
      },
      {
        id: 'c7-soc-3',
        title: 'Ch 3 (Geography): Our Environment & Inside Our Earth (Rocks)',
        subtitle: 'Crust-mantle-core layers, igneous/sedimentary/metamorphic rock cycle & volcanoes',
        topicContext:
          'Class 7 Geography Chapters 1–3 studying Earth’s interior, rock cycle, and landforms.',
        keyTopics: [
          'Natural vs human-modified environment and ecosystem balance',
          'Earth layers: thin Crust (SIAL/SIMA), Mantle, and hot iron-nickel Core (NIFE)',
          'Rock cycle transforming igneous, sedimentary, and metamorphic rocks',
          'Endogenic earthquakes/volcanoes vs Exogenic river meanders, glaciers & sand dunes',
        ],
      },
      {
        id: 'c7-soc-4',
        title: 'Ch 4 (Geography): Atmosphere (Air) & Hydrosphere (Water/Oceans)',
        subtitle: 'Atmospheric layers, pressure/winds, waves, tides & warm/cold ocean currents',
        topicContext:
          'Class 7 Geography Chapters 4–5 analyzing atmospheric layers, rainfall, and ocean circulation.',
        keyTopics: [
          'Five atmospheric layers: Troposphere (weather), Stratosphere (ozone), Mesosphere, Thermosphere, Exosphere',
          'Planetary, seasonal (monsoon), and local winds + convectional/orographic/cyclonic rain',
          'Spring & Neap tides caused by Moon and Sun gravity',
          'Warm (Gulf Stream) vs Cold (Labrador) ocean currents shaping coastal climates',
        ],
      },
      {
        id: 'c7-soc-5',
        title: 'Ch 5 (Geography): Life in Tropical, Subtropical & Desert Regions',
        subtitle: 'Amazon rainforests, Ganga-Brahmaputra basin, Sahara & Ladakh cold desert',
        topicContext:
          'Class 7 Geography Chapters 6–7 comparing human-environment interactions across regions.',
        keyTopics: [
          'Amazon Basin equatorial climate, biodiversity & slash-and-burn farming',
          'Ganga–Brahmaputra subtropical plains, deltas & Sundarbans mangroves',
          'Hot Sahara Desert vs Cold Ladakh Desert (Khardung La, Leh, pashmina)',
          'Sustainable water & forest management in fragile habitats',
        ],
      },
      {
        id: 'c7-soc-6',
        title: 'Ch 6 (Civics): Equality in Democracy & State Government',
        subtitle: 'Article 15, Midday Meal, MLAs, Chief Minister, Governor & Legislature',
        topicContext:
          'Class 7 Civics Chapters 1–3 covering constitutional equality and state legislative governance.',
        keyTopics: [
          'Equal dignity & Universal Adult Franchise guaranteed by Article 15',
          'Government health services (public PHCs vs private) and Midday Meal scheme',
          'State constituencies electing MLAs → Majority Party elects Chief Minister',
          'Governor (state head), Cabinet ministers & Legislative Assembly (Vidhan Sabha)',
        ],
      },
      {
        id: 'c7-soc-7',
        title: 'Ch 7 (Civics): Gender Equality & Understanding Media',
        subtitle: 'Valuing care work, challenging stereotypes, independent journalism & media bias',
        topicContext:
          'Class 7 Civics Chapters 4–6 examining gender equity and critical media literacy.',
        keyTopics: [
          'Recognizing unpaid domestic & care work and equal pay/education rights',
          'Pioneers like Rokeya Sakhawat Hossain, Savitribai Phule & Ramabai',
          'Role of print, broadcast & digital media in setting democratic agendas',
          'Balanced reporting vs commercial/advertising bias in news',
        ],
      },
      {
        id: 'c7-soc-8',
        title: 'Ch 8 (Civics): Markets Around Us & A Shirt in the Market',
        subtitle: 'Weekly markets, neighbourhood shops, malls, wholesalers & fair supply chains',
        topicContext:
          'Class 7 Civics Chapters 7–8 tracing goods from cotton farmers to global retail.',
        keyTopics: [
          'Comparing weekly markets, neighbourhood kirana shops & shopping malls',
          'Retailer → Wholesaler → Manufacturer → Producer supply chain',
          'Why farmers/weavers earn small shares while exporters earn larger margins',
          'Role of weaver cooperatives in ensuring fairer prices and credit',
        ],
      },
    ],
  },
  {
    courseId: 'class-7-cs',
    gradeLevel: 'class-7',
    title: 'Class 7 Computer Science: Number Systems, HTML5, CSS & Python Intro',
    track: 'Class 7 Computer Science & IT',
    description:
      'All Class 7 CS modules: Binary/Decimal/Octal/Hex Number Systems, HTML5 Pages, CSS Styling, Python Variables & Loops Intro, Cyber Hygiene.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c7-cs-1',
        title: 'Ch 1: Binary, Decimal, Octal & Hexadecimal Number Systems',
        subtitle: 'Base-2 binary, base-10 decimal, converting numbers & binary addition',
        topicContext:
          'Class 7 Computer Science Chapter 1 teaching how computers represent data in bits (0 and 1).',
        keyTopics: [
          'Why computers use Binary (Base-2: 0 and 1) rather than Decimal (Base-10)',
          'Converting Decimal to Binary by repeated division by 2 (13 = 1101₂)',
          'Converting Binary to Decimal using positional powers of 2 (1, 2, 4, 8, 16)',
          'Overview of Octal (Base-8) & Hexadecimal (Base-16) and binary addition',
        ],
      },
      {
        id: 'c7-cs-2',
        title: 'Ch 2: HTML5 Web Page Structure, Links & Lists',
        subtitle: '<!DOCTYPE html>, semantic headings, <ul>/<ol> lists, <img> & <a> links',
        topicContext:
          'Class 7 CS Chapter 2 building real structured web pages using HTML5 tags.',
        keyTopics: [
          'HTML5 document skeleton: <!DOCTYPE html>, <html>, <head>, <title>, <body>',
          'Headings (<h1>–<h6>), paragraphs (<p>), ordered (<ol>) & unordered (<ul>) lists',
          'Hyperlinks <a href="..."> and accessible images <img src="..." alt="...">',
          'Building simple data tables with <table>, <tr>, <th>, and <td>',
        ],
      },
      {
        id: 'c7-cs-3',
        title: 'Ch 3: CSS Styling Basics — Colors, Fonts & Box Model',
        subtitle: 'External CSS selectors, typography, background colors, padding & borders',
        topicContext:
          'Class 7 CS Chapter 3 styling HTML5 pages cleanly using Cascading Style Sheets.',
        keyTopics: [
          'Connecting CSS to HTML via <link rel="stylesheet"> and element/class selectors',
          'Styling text color, font-family, font-size, and background-color cleanly',
          'CSS Box Model: content, padding, border, and margin spacing',
          'Maintaining readable colour contrast for accessible pages',
        ],
      },
      {
        id: 'c7-cs-4',
        title: 'Ch 4: Python Variables, Input/Output & Loops Intro',
        subtitle: 'int/float/str/bool types, print()/input(), if-else & for/while loops',
        topicContext:
          'Class 7 CS Chapter 4 transitioning from block coding to text-based Python programming.',
        keyTopics: [
          'Variables and data types: int, float, str, bool',
          'Using print(), input(), and arithmetic operators (+, -, *, /, //, %)',
          'Conditional branching with if, elif, and else',
          'Repeating actions cleanly with for i in range() and while loops',
        ],
      },
      {
        id: 'c7-cs-5',
        title: 'Ch 5: Cyber Hygiene, Phishing Awareness & Copyright',
        subtitle: 'Two-factor auth (2FA), malware types, Creative Commons & digital ethics',
        topicContext:
          'Class 7 CS Chapter 5 deepening online security awareness and ethical digital attribution.',
        keyTopics: [
          'Recognizing phishing emails/messages asking urgently for passwords or OTPs',
          'Malware types (virus, worm, trojan, ransomware) & keeping software updated',
          'Enabling Two-Factor Authentication (2FA) on email and study accounts',
          'Respecting software licenses, copyright, and citing sources properly',
        ],
      },
    ],
  },

  // ===================== CLASS 8 =====================
  {
    courseId: 'class-8-maths',
    gradeLevel: 'class-8',
    title: 'Class 8 Mathematics: Equations, Quadrilaterals, Roots, CI & Mensuration',
    track: 'Class 8 Mathematics',
    description:
      'All Class 8 NCERT Maths chapters: Rational Numbers, Linear Equations, Quadrilaterals, Data & Probability, Squares/Cubes, Compound Interest & GST, Identities, Mensuration, Exponents & Graphs.',
    subjectKind: 'maths',
    modules: [
      {
        id: 'c8-mat-1',
        title: 'Ch 1: Rational Numbers & Properties',
        subtitle: 'Closure, commutativity, associativity, distributive law & number line',
        topicContext:
          'Class 8 Maths Chapter 1 verifying algebraic laws over rational numbers p/q.',
        keyTopics: [
          'Closure & associative properties of rational addition and multiplication',
          'Additive inverse (-a/b) and multiplicative inverse/reciprocal (b/a)',
          'Using distributive property a(b + c) = ab + ac to simplify expressions',
          'Finding infinitely many rational numbers between any two rationals',
        ],
      },
      {
        id: 'c8-mat-2',
        title: 'Ch 2: Linear Equations in One Variable',
        subtitle: 'Variables on both sides (3x - 7 = 2x + 5), cross-multiplication & applications',
        topicContext:
          'Class 8 Maths Chapter 2 solving equations with fractional coefficients and age/digit problems.',
        keyTopics: [
          'Solving linear equations with variables on both sides (3x - 7 = 2x + 5 → x = 12)',
          'Clearing denominators by multiplying through by the LCM',
          'Solving 2-digit number reversal, perimeter, and age word problems',
          'Checking solutions systematically for validity',
        ],
      },
      {
        id: 'c8-mat-3',
        title: 'Ch 3: Understanding Quadrilaterals & Polygons',
        subtitle: 'Exterior angle sum = 360°, interior sum (n-2)×180° & special parallelograms',
        topicContext:
          'Class 8 Maths Chapter 3 mastering polygon angle formulas and quadrilateral theorems.',
        keyTopics: [
          'Interior angle sum of an n-gon = (n - 2) × 180°',
          'Sum of exterior angles of ANY convex polygon = 360°',
          'Parallelogram opposite sides/angles equal; diagonals bisect each other',
          'Unique diagonal traits of Rhombus (⊥ bisectors), Rectangle (equal) & Square',
        ],
      },
      {
        id: 'c8-mat-4',
        title: 'Ch 4: Data Handling, Pie Charts & Probability',
        subtitle: 'Grouped histograms, pie chart central angles (value/total × 360°) & outcomes',
        topicContext:
          'Class 8 Maths Chapter 4 constructing pie charts and calculating classical probabilities.',
        keyTopics: [
          'Drawing grouped frequency tables and histograms cleanly',
          'Calculating pie chart sector angles: (Category / Total) × 360°',
          'Equally likely outcomes in coins, dice, and spinning wheels',
          'Probability formula: P(Event) = Favourable outcomes ÷ Total outcomes (0 ≤ P ≤ 1)',
        ],
      },
      {
        id: 'c8-mat-5',
        title: 'Ch 5: Squares, Square Roots, Cubes & Cube Roots',
        subtitle: 'Pythagorean triplets, prime factorization & long-division square roots',
        topicContext:
          'Class 8 Maths Chapters 5–6 mastering square/cube patterns and root extraction methods.',
        keyTopics: [
          'Properties of square numbers (never end in 2, 3, 7, 8) and odd-sum patterns',
          'Pythagorean triplets (2m, m² - 1, m² + 1) like (3, 4, 5) & (6, 8, 10)',
          'Finding square roots by prime factorization and long division (√1764 = 42)',
          'Cube roots via grouping prime factors in triplets and Hardy–Ramanujan 1729',
        ],
      },
      {
        id: 'c8-mat-6',
        title: 'Ch 6: Comparing Quantities (Discount, GST & Compound Interest)',
        subtitle: 'Successive % shifts, GST tax bills & A = P(1 + R/100)ⁿ',
        topicContext:
          'Class 8 Maths Chapter 7 solving real financial problems with discount, tax, and compounding.',
        keyTopics: [
          'Discount = Marked Price - Selling Price; Discount % on Marked Price',
          'Adding GST tax percentage onto final bill price',
          'Compound Interest formula: A = P(1 + R/100)ⁿ and CI = A - P',
          'Half-yearly compounding (rate R/2, periods 2n) & population growth problems',
        ],
      },
      {
        id: 'c8-mat-7',
        title: 'Ch 7: Algebraic Expressions, Identities & Factorisation',
        subtitle: '(a±b)², (a+b)(a-b), splitting the middle term & polynomial division',
        topicContext:
          'Class 8 Maths Chapters 8 & 12 covering standard quadratic identities and factorisation.',
        keyTopics: [
          'Multiplying binomials/trinomials carefully using distributive expansion',
          'Standard Identities: (a+b)² = a²+2ab+b², (a-b)² = a²-2ab+b², (a+b)(a-b) = a²-b²',
          'Identity IV: (x+a)(x+b) = x² + (a+b)x + ab and splitting the middle term',
          'Factorising by grouping and dividing polynomials by monomials/binomials',
        ],
      },
      {
        id: 'c8-mat-8',
        title: 'Ch 8: Mensuration — Trapezium, Polygons, Cylinders & Cubes',
        subtitle: 'Area of trapezium/rhombus, TSA/LSA and Volumes of cuboid & cylinder (πr²h)',
        topicContext:
          'Class 8 Maths Chapter 9 calculating 2D polygon areas and 3D solid surface areas/volumes.',
        keyTopics: [
          'Area of Trapezium = ½ × h × (a + b); Rhombus = ½ × d₁ × d₂',
          'Cube TSA = 6a², Volume = a³; Cuboid TSA = 2(lb+bh+hl), Volume = lbh',
          'Right Circular Cylinder CSA = 2πrh, TSA = 2πr(r + h), Volume = πr²h',
          'Volume-capacity links: 1 mL = 1 cm³, 1 Litre = 1,000 cm³, 1 m³ = 1,000 Litres',
        ],
      },
      {
        id: 'c8-mat-9',
        title: 'Ch 9: Exponents, Direct/Inverse Proportions & Graphs',
        subtitle: 'Negative exponents a⁻ᵐ = 1/aᵐ, x/y = k vs x·y = k & linear coordinates',
        topicContext:
          'Class 8 Maths Chapters 10, 11 & 13 unifying negative powers, variation, and coordinate graphs.',
        keyTopics: [
          'Negative exponent law a⁻ⁿ = 1/aⁿ and standard small-number notation (e.g. 5 × 10⁻⁶)',
          'Direct proportion (x₁/y₁ = x₂/y₂) vs Inverse proportion (x₁y₁ = x₂y₂)',
          'Plotting coordinates (x, y) on a Cartesian grid',
          'Drawing Time–Distance and Simple Interest linear graphs',
        ],
      },
    ],
  },
  {
    courseId: 'class-8-science',
    gradeLevel: 'class-8',
    title: 'Class 8 Science: Crops, Microbes, Force, Sound, Electricity & Light',
    track: 'Class 8 Science',
    description:
      'All Class 8 NCERT Science chapters: Crop Production, Microorganisms, Coal & Petroleum, Combustion, Wildlife, Reproduction, Force & Pressure, Friction, Sound, Electroplating, Natural Phenomena & Light.',
    subjectKind: 'science',
    modules: [
      {
        id: 'c8-sci-1',
        title: 'Ch 1: Crop Production, Nitrogen & Microorganisms',
        subtitle: 'Kharif/Rabi crops, Lactobacillus, antibiotics, vaccines & Rhizobium cycle',
        topicContext:
          'Class 8 Science Chapters 1–2 covering modern agriculture and beneficial/harmful microbes.',
        keyTopics: [
          'Kharif (rainy) vs Rabi (winter) crops, drip irrigation, manure vs fertilizers',
          'Microorganism groups: bacteria, fungi, protozoa, algae & viruses',
          'Helpful microbes: Lactobacillus (curd), Yeast (bread), Penicillin, Rhizobium (N₂ fixation)',
          'Pasteurisation (70°C then sudden chill) and food preservation methods',
        ],
      },
      {
        id: 'c8-sci-2',
        title: 'Ch 2: Coal, Petroleum, Combustion & Biodiversity Conservation',
        subtitle: 'Fractional distillation, ignition temperature, fire triangle & Red Data Book',
        topicContext:
          'Class 8 Science Chapters 3–5 covering fossil fuels, flame zones, and biosphere reserves.',
        keyTopics: [
          'Carbonisation forming coal (coke/coal tar/gas) & petroleum fractional distillation',
          'Fire triangle: Fuel + Oxygen + Ignition Temperature; CO₂ extinguishers for electrical fires',
          'Three candle flame zones: outer non-luminous blue (hottest), middle yellow, inner dark',
          'Biosphere reserves, endemic species, Red Data Book & reforestation',
        ],
      },
      {
        id: 'c8-sci-3',
        title: 'Ch 3: Reproduction in Animals & Reaching Adolescence',
        subtitle: 'Internal/external fertilisation, metamorphosis, endocrine hormones & health',
        topicContext:
          'Class 8 Science Chapters 6–7 studying animal reproduction and adolescent endocrine changes.',
        keyTopics: [
          'Sexual fertilisation (zygote → embryo → foetus) vs asexual Hydra budding/Amoeba fission',
          'Viviparous vs oviparous animals & frog/silkworm metamorphosis',
          'Endocrine glands & hormones: pituitary, thyroid (thyroxine), pancreas (insulin), adrenal',
          'Chromosomes (XX/XY sex determination), balanced nutrition & hygiene',
        ],
      },
      {
        id: 'c8-sci-4',
        title: 'Ch 4: Force & Pressure (Liquids & Atmospheric Pressure)',
        subtitle: 'Contact/non-contact forces, P = F / A (Pascal) & depth fluid pressure',
        topicContext:
          'Class 8 Science Chapter 8 quantifying pressure and fluid/atmospheric mechanics.',
        keyTopics: [
          'Contact forces (muscular, friction) vs non-contact forces (gravitational, magnetic, electrostatic)',
          'Pressure P = Force ÷ Area (SI unit Pascal N/m²); smaller area gives higher pressure',
          'Liquids exert equal pressure at the same depth and pressure increases with depth',
          'Atmospheric pressure column (~101 kPa) demonstrated by Magdeburg hemispheres',
        ],
      },
      {
        id: 'c8-sci-5',
        title: 'Ch 5: Friction — Types, Advantages & Reduction',
        subtitle: 'Static > sliding > rolling friction, ball bearings, lubricants & streamlining',
        topicContext:
          'Class 8 Science Chapter 9 explaining friction causes, necessary friction, and drag reduction.',
        keyTopics: [
          'Microscopic surface interlocking causes friction opposing relative motion',
          'Order of magnitude: Static friction > Sliding friction > Rolling friction',
          'Desirable friction (walking, brakes, writing) vs wear and tear heat loss',
          'Reducing friction via lubricants, ball bearings & streamlined fluid shapes',
        ],
      },
      {
        id: 'c8-sci-6',
        title: 'Ch 6: Sound — Vibrations, Frequency & Pitch/Loudness',
        subtitle: 'Human vocal cords, amplitude² → loudness, frequency (Hz) → pitch & noise control',
        topicContext:
          'Class 8 Science Chapter 10 exploring acoustic waves, human hearing (20 Hz–20 kHz), and eardrum.',
        keyTopics: [
          'Vibrating objects produce sound; sound needs a medium (cannot travel in vacuum)',
          'Amplitude determines Loudness (decibels); Frequency (Hz) determines Pitch',
          'Human audible range: 20 Hz to 20,000 Hz; infrasonic (<20 Hz) vs ultrasonic (>20 kHz)',
          'Noise pollution hazards and planting roadside trees for sound absorption',
        ],
      },
      {
        id: 'c8-sci-7',
        title: 'Ch 7: Chemical Effects of Electric Current (Electroplating)',
        subtitle: 'Electrolyte conduction, LED testers, electrolysis & chrome/silver plating',
        topicContext:
          'Class 8 Science Chapter 11 demonstrating chemical decomposition and industrial electroplating.',
        keyTopics: [
          'Why tap water/acid/salt solutions conduct while pure distilled water is a poor conductor',
          'Chemical effects: gas bubbles at electrodes, colour shift, metal deposition',
          'Copper electroplating mechanism (anode dissolves, pure metal coats cathode)',
          'Industrial uses: chromium plating on bicycle rims, tin cans, zinc-galvanized bridges',
        ],
      },
      {
        id: 'c8-sci-8',
        title: 'Ch 8: Natural Phenomena (Lightning & Earthquakes)',
        subtitle: 'Static charge, gold-leaf electroscope, lightning conductors & Richter scale',
        topicContext:
          'Class 8 Science Chapter 12 covering atmospheric electrostatics and seismic waves.',
        keyTopics: [
          'Like charges repel, unlike attract; testing charge on a gold-leaf electroscope',
          'Thundercloud charge separation causing lightning & earthing via lightning conductors',
          'Tectonic plate boundaries causing earthquakes measured by seismographs',
          'Richter scale (logarithmic power) & Drop-Cover-Hold safety protocol',
        ],
      },
      {
        id: 'c8-sci-9',
        title: 'Ch 9: Light — Laws of Reflection, Eye & Multiple Images',
        subtitle: 'Angle i = r, kaleidoscopes, human cornea/retina rods-cones & Braille',
        topicContext:
          'Class 8 Science Chapter 13 mastering reflection laws, optical illusions, and human vision.',
        keyTopics: [
          'Laws of Reflection: ∠i = ∠r; incident ray, normal & reflected ray lie in one plane',
          'Regular (mirror) vs Diffused reflection; multiple images formula (360°/θ - 1)',
          'Sunlight splitting into 7 colours (dispersion) and structure of human eye (iris, lens, retina)',
          'Rods (dim light), Cones (colours), Blind Spot & Braille tactile reading system',
        ],
      },
    ],
  },
  {
    courseId: 'class-8-english',
    gradeLevel: 'class-8',
    title: 'Class 8 English: Voice, Narration, Non-Finites, Reports & Articles',
    track: 'Class 8 English',
    description:
      'All Class 8 English Grammar & Composition chapters: Complete Voice, Reported Speech & Conditionals, Gerunds/Infinitives/Participles, Reports & Articles, Comprehension.',
    subjectKind: 'language',
    modules: [
      {
        id: 'c8-eng-1',
        title: 'Ch 1: Active & Passive Voice Across All Tenses',
        subtitle: 'Continuous (being + V3), Perfect (been + V3), Modals & Imperatives',
        topicContext:
          'Class 8 English Grammar Chapter 1 completing passive transformations for all tenses and commands.',
        keyTopics: [
          'Continuous passive: am/is/are/was/were + being + V3',
          'Perfect passive: has/have/had + been + V3',
          'Modal passive (must be completed) and Imperative "Let + object + be + V3"',
          'Converting passive newspaper headlines back into crisp active sentences',
        ],
      },
      {
        id: 'c8-eng-2',
        title: 'Ch 2: Indirect Narration, Imperatives & Conditionals',
        subtitle: 'Reporting commands/exclamations & Zero, First, Second, Third Conditionals',
        topicContext:
          'Class 8 English Grammar Chapter 2 unifying reported speech nuances and if-clauses.',
        keyTopics: [
          'Reporting commands/requests with ordered, advised, requested + to V1',
          'Reporting exclamations with exclaimed with joy/sorrow/surprise',
          'First Conditional (if + present, will + V1) vs Second Conditional (if + past, would + V1)',
          'Third Conditional (if + had V3, would have V3) for unreal past outcomes',
        ],
      },
      {
        id: 'c8-eng-3',
        title: 'Ch 3: Non-Finite Verbs — Infinitives, Gerunds & Participles',
        subtitle: 'to + V1, V-ing as noun vs adjective & past participle modifiers',
        topicContext:
          'Class 8 English Grammar Chapter 3 clarifying non-finite verb functions in advanced syntax.',
        keyTopics: [
          'To-infinitives and bare infinitives (after let, make, modals)',
          'Gerunds (V-ing acting as noun subject/object: "Swimming is healthy")',
          'Present vs Past participles acting as adjectives (boring vs bored)',
          'Combining pairs of choppy sentences smoothly using participles',
        ],
      },
      {
        id: 'c8-eng-4',
        title: 'Ch 4: Report Writing, Articles & Formal Emails',
        subtitle: 'Event reports (past passive), editorial articles & crisp formal email layout',
        topicContext:
          'Class 8 English Composition Chapter 4 building journalistic, persuasive, and email writing skills.',
        keyTopics: [
          'School/News Report: Headline, Byline, Place/Date, Past-tense factual summary',
          'Article Writing: Catchy title, hook intro, cause-effect body, call-to-action conclusion',
          'Formal Email structure: To, Subject, Salutation, concise body, sign-off',
          'Diary entries capturing personal reflection concisely',
        ],
      },
      {
        id: 'c8-eng-5',
        title: 'Ch 5: Critical Reading Comprehension & Synthesis',
        subtitle: 'Discursive/factual passages, integrated grammar editing & literary themes',
        topicContext:
          'Class 8 English Reading & Integrated Grammar mastery module.',
        keyTopics: [
          'Analyzing author purpose, tone, and evidence in unseen discursive texts',
          'Integrated gap-filling, sentence reordering, and editing drills',
          'Identifying irony, symbolism, and metaphor in prose/poetry extracts',
          'Writing 40-word precise factual summaries cleanly',
        ],
      },
    ],
  },
  {
    courseId: 'class-8-hindi',
    gradeLevel: 'class-8',
    title: 'Class 8 Hindi: संधि (व्यंजन/विसर्ग), समास, वाक्य भेद, अलंकार व पत्र',
    track: 'Class 8 Hindi (वसंत व व्याकरण)',
    description:
      'कक्षा 8 हिंदी के सभी पाठ: स्वर-व्यंजन-विसर्ग संधि, सभी 6 समास, रचना व अर्थ के आधार पर वाक्य भेद, प्रमुख अलंकार तथा पत्र/विज्ञापन/निबंध।',
    subjectKind: 'language',
    modules: [
      {
        id: 'c8-hin-1',
        title: 'पाठ 1: संधि — स्वर, व्यंजन और विसर्ग संधि के नियम',
        subtitle: 'दिग्गज, सज्जन, मनोहर, निर्धन व अत्याचार के संधि-विच्छेद नियम',
        topicContext:
          'कक्षा 8 हिंदी व्याकरण पाठ 1 में तीनों संधि प्रकारों (स्वर, व्यंजन, विसर्ग) का पूर्ण परिचय।',
        keyTopics: [
          'व्यंजन संधि के प्रमुख नियम: दिक् + गज = दिग्गज, सत् + जन = सज्जन, उत् + लास = उल्लास',
          'विसर्ग संधि नियम: मनः + हर = मनोहर, निः + धन = निर्धन, नमः + ते = नमस्ते',
          'स्वर संधि पुनरावृत्ति व संधि-विच्छेद पहचान ट्रिक्स',
          'अशुद्ध संधि रूपों से बचकर शुद्ध शब्द-निर्माण',
        ],
      },
      {
        id: 'c8-hin-2',
        title: 'पाठ 2: समास के छह भेद, विग्रह व सूक्ष्म अंतर',
        subtitle: 'कर्मधारय बनाम बहुव्रीहि और द्विगु बनाम बहुव्रीहि की स्पष्ट पहचान',
        topicContext:
          'कक्षा 8 हिंदी व्याकरण पाठ 2 सभी 6 समासों के तुलनात्मक विश्लेषण पर आधारित।',
        keyTopics: [
          'छहों समास: अव्ययीभाव, तत्पुरुष, कर्मधारय, द्विगु, द्वंद्व और बहुव्रीहि',
          'पीतांबर व नीलकंठ में कर्मधारय vs बहुव्रीहि का निर्णय विग्रह के अनुसार',
          'दशानन व चतुर्भुज में द्विगु vs बहुव्रीहि पहचान',
          'समास-विग्रह लिखते समय सटीक कारक व योजक शब्दों का प्रयोग',
        ],
      },
      {
        id: 'c8-hin-3',
        title: 'पाठ 3: अर्थ व रचना के आधार पर वाक्य भेद व रूपांतरण',
        subtitle: '8 अर्थगत भेद एवं सरल, संयुक्त, मिश्र वाक्यों का आपसी परिवर्तन',
        topicContext:
          'कक्षा 8 हिंदी व्याकरण पाठ 3 में वाक्य विश्लेषण और रचनात्मक रूपांतरण सिखाया गया है।',
        keyTopics: [
          'उद्देश्य और विधेय का विस्तार से विश्लेषण',
          'अर्थ के 8 भेद: विधानवाचक, निषेधवाचक, प्रश्नवाचक, आज्ञावाचक, संदेह, इच्छा, संकेत, विस्मयादि',
          'रचना के 3 भेद: सरल, संयुक्त (और/किंतु/परंतु) और मिश्र (जो-सो/यदि-तो/क्योंकि)',
          'सरल से मिश्र व संयुक्त वाक्य में सार्थक रूपांतरण अभ्यास',
        ],
      },
      {
        id: 'c8-hin-4',
        title: 'पाठ 4: शब्दालंकार व अर्थालंकार (अनुप्रास, यमक, श्लेष, उपमा, रूपक)',
        subtitle: 'काव्य पंक्तियों में अलंकार पहचान और मुहावरे-लोकोक्तियाँ',
        topicContext:
          'कक्षा 8 हिंदी काव्य सौंदर्य (अलंकार) एवं मुहावरे-पदबंध पाठ।',
        keyTopics: [
          'शब्दालंकार: अनुप्रास (वर्ण आवृत्ति), यमक (एक शब्द के अलग अर्थ: कनक-कनक), श्लेष (चिपके अर्थ)',
          'अर्थालंकार: उपमा (तुलना), रूपक (अभेद आरोप: मैया मैं तो चंद्र खिलौना लैहों), उत्प्रेक्षा (मानो/जनु)',
          'अतिशयोक्ति अलंकार (बढ़ा-चढ़ाकर वर्णन) के प्रसिद्ध उदाहरण',
          'भाव व प्रसंग के अनुसार मुहावरों और लोकोक्तियों का सटीक प्रयोग',
        ],
      },
      {
        id: 'c8-hin-5',
        title: 'पाठ 5: औपचारिक पत्र, विज्ञापन, सूचना व निबंध लेखन',
        subtitle: 'बैंक/पोस्टमास्टर/प्रधानाचार्य पत्र, आकर्षक विज्ञापन व निबंध रचना',
        topicContext:
          'कक्षा 8 रचनात्मक हिंदी लेखन एवं अपठित गद्यांश/पद्यांश कौशल।',
        keyTopics: [
          'कार्यालयी औपचारिक पत्र (संपादक, बैंक, पुलिस अधीक्षक, प्रधानाचार्य)',
          'बॉक्स में आकर्षक विज्ञापन लेखन (उत्पाद विशेषता, छूट, संपर्क पता)',
          'विद्यालय या कॉलोनी सूचना (Notice) 40–50 शब्दों में लिखना',
          '200 शब्दों का तर्कसंगत निबंध व अपठित पद्यांश विश्लेषण',
        ],
      },
    ],
  },
  {
    courseId: 'class-8-social',
    gradeLevel: 'class-8',
    title: 'Class 8 Social Science: Modern Indian History, Resources & Constitution',
    track: 'Class 8 Social Science',
    description:
      'All Class 8 NCERT History, Geography & Civics chapters: Colonial Rule & 1857, Reforms, National Movement (1870–1947), Resources, Agriculture, Industries, Indian Constitution, Parliament & Judiciary.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c8-soc-1',
        title: 'Ch 1 (History): From Trade to Territory & Ruling the Countryside',
        subtitle: 'Plassey (1757), Buxar (1764), Permanent Settlement, Ryotwari & Indigo Revolt',
        topicContext:
          'Class 8 History Chapters 1–3 examining East India Company conquest and agrarian revenue systems.',
        keyTopics: [
          'Battles of Plassey (1757) and Buxar (1764) granting Diwani rights in Bengal',
          'Subsidiary Alliance (Wellesley) & Doctrine of Lapse (Dalhousie)',
          'Agrarian systems: Permanent Settlement (Cornwallis), Mahalwari & Ryotwari',
          'Indigo cultivation exploitation (Nij/Ryoti) & the 1859 Blue Rebellion',
        ],
      },
      {
        id: 'c8-soc-2',
        title: 'Ch 2 (History): Tribals, 1857 Revolt & Civilising Education',
        subtitle: 'Birsa Munda Ulgulan, 1857 Meerut–Delhi uprising & Wood’s Despatch vs Tagore',
        topicContext:
          'Class 8 History Chapters 4–6 studying tribal resistance, 1857, and colonial schooling debates.',
        keyTopics: [
          'Shifting jhum cultivation, forest laws & Birsa Munda’s Ulgulan movement',
          '1857 Uprising: greased cartridges, Bahadur Shah Zafar, Rani Lakshmibai, Kunwar Singh',
          '1858 Crown takeover, Governor-General becoming Viceroy & army changes',
          'Orientalist vs Anglicist debate (Macaulay), Wood’s Despatch (1854) & Santiniketan',
        ],
      },
      {
        id: 'c8-soc-3',
        title: 'Ch 3 (History): Social Reforms & National Movement (1870–1947)',
        subtitle: 'Rammohan Roy, Jyotirao Phule, Ambedkar, Gandhi, INA & 1947 Independence',
        topicContext:
          'Class 8 History Chapters 7–8 tracing 19th-century reforms and India’s freedom struggle.',
        keyTopics: [
          'Reformers: Raja Rammohan Roy, Ishwarchandra Vidyasagar, Phule, Tarabai Shinde, Periyar',
          'INC foundation (1885), Moderates vs Extremists (Lal-Bal-Pal) & Swadeshi (1905)',
          'Gandhian mass struggles: Non-Cooperation, Civil Disobedience (1930) & Quit India (1942)',
          'Bhagat Singh (HSRA), Subhas Chandra Bose (INA) & 1947 Independence',
        ],
      },
      {
        id: 'c8-soc-4',
        title: 'Ch 4 (Geography): Resources, Land, Soil, Water & Biodiversity',
        subtitle: 'Resource conservation, sustainable development, soil profile & water harvesting',
        topicContext:
          'Class 8 Geography Chapters 1–2 covering natural resource management and ecological balance.',
        keyTopics: [
          'Natural, human-made, and human resources; renewable vs non-renewable reserves',
          'Three Rs & Sustainable Development principles',
          'Soil profile (A/B/C horizons) & erosion control: contour ploughing, shelter belts, mulching',
          'Freshwater scarcity, rainwater harvesting & CITES wildlife protection',
        ],
      },
      {
        id: 'c8-soc-5',
        title: 'Ch 5 (Geography): Agriculture, Major Crops & Industries',
        subtitle: 'Subsistence/commercial farming, rice/wheat/cotton, iron-steel/IT & human capital',
        topicContext:
          'Class 8 Geography Chapters 3–5 analyzing global farm types, industrial location & demographics.',
        keyTopics: [
          'Primary, secondary & tertiary economic sectors; intensive vs commercial farming',
          'Climate & soil needs for rice, wheat, millets, maize, cotton, jute, coffee, tea',
          'Industrial location factors; Jamshedpur (TISCO), Ahmedabad, Osaka & Bengaluru IT hub',
          'Population distribution, density & age-sex pyramids (Human Resources)',
        ],
      },
      {
        id: 'c8-soc-6',
        title: 'Ch 6 (Civics): The Indian Constitution & Secularism',
        subtitle: 'Key features (Federalism, Parliamentary, Rights, Separation of Powers) & Secularism',
        topicContext:
          'Class 8 Civics Chapters 1–2 examining the philosophical foundation of India’s Constitution.',
        keyTopics: [
          'Why democracies need a Constitution to protect citizens and minority rights',
          'Six Fundamental Rights (Equality, Freedom, Against Exploitation, Religion, Culture, Remedies)',
          'Federalism, Parliamentary democracy, Separation of Powers (Legislature/Executive/Judiciary)',
          'Indian Secularism: Principled distance and freedom of conscience without state religion',
        ],
      },
      {
        id: 'c8-soc-7',
        title: 'Ch 7 (Civics): Parliament, Law-Making & Independent Judiciary',
        subtitle: 'Lok Sabha & Rajya Sabha, Question Hour, Supreme/High Courts & PIL',
        topicContext:
          'Class 8 Civics Chapters 3–5 explaining how Parliament passes laws and Courts protect justice.',
        keyTopics: [
          'Lok Sabha (543 elected, PM leads) & Rajya Sabha (states’ council)',
          'Holding Executive accountable via Question Hour and parliamentary committees',
          'Independent Judiciary hierarchy: Supreme Court → High Courts → District Courts',
          'Criminal vs Civil Law, FIR rights & Public Interest Litigation (PIL) access',
        ],
      },
      {
        id: 'c8-soc-8',
        title: 'Ch 8 (Civics): Marginalisation, Social Justice & Public Facilities',
        subtitle: 'Protecting Adivasi/Dalit rights, Article 17 & water/health as Article 21 rights',
        topicContext:
          'Class 8 Civics Chapters 6–8 uniting constitutional justice with universal public services.',
        keyTopics: [
          'Understanding economic, cultural & social marginalisation of Adivasis and minorities',
          'Constitutional safeguards: Article 15, Article 17 (abolition of untouchability), SC/ST Act 1989',
          'Article 21 Right to Life includes safe drinking water, sanitation & public healthcare',
          'Enforcing workplace safety & environmental laws (Bhopal gas tragedy lessons)',
        ],
      },
    ],
  },
  {
    courseId: 'class-8-cs',
    gradeLevel: 'class-8',
    title: 'Class 8 Computer Science: Networks, Python Functions, SQL & AI Ethics',
    track: 'Class 8 Computer Science & IT',
    description:
      'All Class 8 CS modules: Computer Networks & Topologies, Algorithms & Pseudocode, Python Functions & Lists, Relational Databases & SQL, AI & Ethics.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c8-cs-1',
        title: 'Ch 1: Computer Networks, Topologies & Protocols',
        subtitle: 'PAN/LAN/MAN/WAN, Star/Mesh topologies, Routers, TCP/IP & DNS',
        topicContext:
          'Class 8 Computer Science Chapter 1 explaining how devices connect and exchange packets across networks.',
        keyTopics: [
          'Network scales: PAN (Bluetooth), LAN (school lab), MAN (city), WAN (Internet)',
          'Topologies: Star (central switch), Bus, Ring, and Mesh reliability',
          'Hardware: Modem, Router, Switch & transmission media (twisted pair, fibre optic, Wi-Fi)',
          'Protocols: IP addresses, TCP packet reliability, HTTP/HTTPS & DNS',
        ],
      },
      {
        id: 'c8-cs-2',
        title: 'Ch 2: Algorithms, Pseudocode & Trace Tables',
        subtitle: 'Decomposing problems, searching/sorting logic & dry-run trace tables',
        topicContext:
          'Class 8 CS Chapter 2 sharpening structured pseudocode and dry-run verification.',
        keyTopics: [
          'Writing language-independent pseudocode before coding',
          'Linear search vs Binary search step efficiency on sorted lists',
          'Tracing variable state step-by-step using dry-run trace tables',
          'Handling edge cases cleanly (empty lists, zero divisors, negative bounds)',
        ],
      },
      {
        id: 'c8-cs-3',
        title: 'Ch 3: Python Functions, Lists & Strings',
        subtitle: 'def functions, return values, list slicing/methods & string manipulation',
        topicContext:
          'Class 8 CS Chapter 3 building modular Python programs with functions and data collections.',
        keyTopics: [
          'Defining reusable functions with def, parameters, and return statements',
          'Python Lists: indexing, negative indices, slicing, .append(), len(), and loops',
          'String operations: .lower(), .upper(), .split(), palindromes & character counts',
          'Writing clean modular calculators and grade-averaging scripts',
        ],
      },
      {
        id: 'c8-cs-4',
        title: 'Ch 4: Relational Databases & Basic SQL Queries',
        subtitle: 'Tables, Primary Keys, SELECT, FROM, WHERE & ORDER BY queries',
        topicContext:
          'Class 8 CS Chapter 4 introducing structured database tables and querying with SQL.',
        keyTopics: [
          'Database concepts: Tables (relations), Rows (records), Columns (fields), Primary Key',
          'SQL data types (INTEGER, VARCHAR, DATE) and avoiding duplicate rows',
          'Filtering records using SELECT col FROM table WHERE condition',
          'Sorting and counting rows with ORDER BY and COUNT(*)',
        ],
      },
      {
        id: 'c8-cs-5',
        title: 'Ch 5: Artificial Intelligence Basics & Ethical Computing',
        subtitle: 'Rule-based vs ML systems, training data bias, privacy & deepfake awareness',
        topicContext:
          'Class 8 CS Chapter 5 demystifying Machine Learning basics and responsible AI citizenship.',
        keyTopics: [
          'Distinguishing fixed rule-based programs from data-trained Machine Learning',
          'Three AI domains: Computer Vision, Natural Language Processing & Data Science',
          'Why biased or noisy training data leads to unfair AI predictions',
          'Verifying AI outputs, citing human work, and protecting personal data',
        ],
      },
    ],
  },
];
