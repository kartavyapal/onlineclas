import { SubjectCourseSeed } from './subjectCourseTypes';

export const CLASS_9_TO_10_SEEDS: SubjectCourseSeed[] = [
  // ===================== CLASS 9 =====================
  {
    courseId: 'class-9-maths',
    gradeLevel: 'class-9',
    title: 'Class 9 Mathematics: Polynomials, Coordinate Geometry, Triangles & Circles',
    track: 'Class 9 Mathematics',
    description:
      'All Class 9 NCERT Maths chapters: Number Systems, Polynomials, Coordinate Geometry, Linear Equations in 2 Variables, Euclid & Lines, Triangles, Quadrilaterals, Circles, Heron’s Formula, Volumes & Statistics.',
    subjectKind: 'maths',
    modules: [
      {
        id: 'c9-mat-1',
        title: 'Ch 1: Number Systems (Irrationals & Real Exponents)',
        subtitle: 'Rationalizing denominators, √2/√3/√5 & laws of rational exponents',
        topicContext:
          'Class 9 Maths Chapter 1 exploring real numbers, terminating/non-terminating decimals, and surds.',
        keyTopics: [
          'Rational (terminating or repeating decimals) vs Irrational numbers (√2, π)',
          'Converting repeating decimals (0.333..., 1.2727...) into p/q fractions',
          'Rationalizing denominators using conjugate pairs (a + √b)(a - √b) = a² - b',
          'Laws of exponents for positive real bases and fractional powers (a^(m/n))',
        ],
      },
      {
        id: 'c9-mat-2',
        title: 'Ch 2: Polynomials, Remainder/Factor Theorem & Identities',
        subtitle: 'Degrees, zeroes p(2)=0, cubic/trinomial identities & factorisation',
        topicContext:
          'Class 9 Maths Chapter 2 mastering polynomial zeroes, Factor Theorem, and 8 algebraic identities.',
        keyTopics: [
          'Polynomial degrees (linear, quadratic, cubic) and computing zeroes p(c) = 0',
          'Factor Theorem: (x - a) divides p(x) iff p(a) = 0',
          'Factorising quadratics and cubics using Factor Theorem + middle-term split',
          'Identities: (x+y+z)², (x±y)³, x³±y³, and x³+y³+z³ - 3xyz',
        ],
      },
      {
        id: 'c9-mat-3',
        title: 'Ch 3: Coordinate Geometry & Linear Equations in Two Variables',
        subtitle: 'Cartesian quadrants (-3, 4 in Q-II), plotting ax + by + c = 0 lines',
        topicContext:
          'Class 9 Maths Chapters 3–4 plotting points in 4 quadrants and graphing linear equations.',
        keyTopics: [
          'Abscissa (x), Ordinate (y), Origin (0,0), and signs across Quadrants I–IV',
          'Points on x-axis have y = 0; points on y-axis have x = 0',
          'Linear equation ax + by + c = 0 has infinitely many (x, y) solutions',
          'Graphing lines x = k (parallel to y-axis) and y = k (parallel to x-axis)',
        ],
      },
      {
        id: 'c9-mat-4',
        title: 'Ch 4: Euclid’s Geometry, Lines & Angle Theorems',
        subtitle: 'Axioms/postulates, linear pair, angle-sum proof & parallel line theorems',
        topicContext:
          'Class 9 Maths Chapters 5–6 proving angle-sum and parallel-transversal theorems rigorously.',
        keyTopics: [
          'Euclid’s axioms (things equal to same thing are equal) & 5th Postulate',
          'Linear pair axiom & vertically opposite angle equality proof',
          'Parallel line alternate/corresponding/co-interior theorems',
          'Proof of Triangle Angle Sum = 180° and Exterior Angle Theorem',
        ],
      },
      {
        id: 'c9-mat-5',
        title: 'Ch 5: Triangles — Congruence Criteria (SAS, ASA, SSS, RHS)',
        subtitle: 'CPCT proofs, isosceles triangle base-angle theorem & triangle inequalities',
        topicContext:
          'Class 9 Maths Chapter 7 proving geometric congruence and side-angle inequalities.',
        keyTopics: [
          'Congruence criteria: SAS, ASA, AAS, SSS, and RHS (right triangles)',
          'Isosceles triangle theorem: angles opposite equal sides are equal (and converse)',
          'Using CPCT (Corresponding Parts of Congruent Triangles) cleanly in proofs',
          'Longer side faces larger angle; sum of two sides > third side',
        ],
      },
      {
        id: 'c9-mat-6',
        title: 'Ch 6: Quadrilaterals & the Mid-Point Theorem',
        subtitle: 'Parallelogram diagonal properties & mid-point segment || ½ third side',
        topicContext:
          'Class 9 Maths Chapter 8 proving parallelogram theorems and the Mid-Point Theorem.',
        keyTopics: [
          'Diagonal divides a parallelogram into two congruent triangles',
          'Conditions proving a quadrilateral is a parallelogram',
          'Mid-Point Theorem: line joining midpoints of 2 sides is || and ½ of 3rd side',
          'Converse of Mid-Point Theorem in quadrilateral midpoint figures',
        ],
      },
      {
        id: 'c9-mat-7',
        title: 'Ch 7: Circles — Chords, Arcs & Cyclic Quadrilaterals',
        subtitle: 'Perpendicular from centre bisects chord, angle at centre = 2× circumference',
        topicContext:
          'Class 9 Maths Chapter 9 proving chord-distance, subtended-angle, and cyclic theorems.',
        keyTopics: [
          'Equal chords subtend equal angles at centre; perpendicular bisects chord',
          'Equal chords are equidistant from the centre',
          'Angle subtended by an arc at centre = 2 × angle at remaining circle',
          'Angle in a semicircle = 90°; opposite angles of cyclic quad sum to 180°',
        ],
      },
      {
        id: 'c9-mat-8',
        title: 'Ch 8: Heron’s Formula & Surface Areas/Volumes (Cone, Sphere, Hemisphere)',
        subtitle: 'Area = √[s(s-a)(s-b)(s-c)], Cone πrl/⅓πr²h & Sphere 4πr²/4/3πr³',
        topicContext:
          'Class 9 Maths Chapters 10–11 computing triangle area by sides and 3D curved solid metrics.',
        keyTopics: [
          'Heron’s Formula: s = (a+b+c)/2, Area = √[s(s - a)(s - b)(s - c)]',
          'Right Circular Cone: slant height l = √(r²+h²), CSA = πrl, Volume = (1/3)πr²h',
          'Sphere: Surface Area = 4πr², Volume = (4/3)πr³',
          'Hemisphere: CSA = 2πr², TSA = 3πr², Volume = (2/3)πr³',
        ],
      },
      {
        id: 'c9-mat-9',
        title: 'Ch 9: Statistics — Bar Graphs, Histograms & Frequency Polygons',
        subtitle: 'Varying class-width histograms & continuous frequency polygons',
        topicContext:
          'Class 9 Maths Chapter 12 representing grouped statistical data graphically.',
        keyTopics: [
          'Adjusting rectangle heights proportionally for unequal-width histogram classes',
          'Calculating class marks = (Upper Limit + Lower Limit) / 2',
          'Drawing frequency polygons directly using class marks & midpoint closure',
          'Comparing multiple datasets clearly using overlaid frequency polygons',
        ],
      },
    ],
  },
  {
    courseId: 'class-9-science',
    gradeLevel: 'class-9',
    title: 'Class 9 Science: Motion, Laws of Force, Atoms, Mole Concept & Cells',
    track: 'Class 9 Science (Physics, Chemistry & Biology)',
    description:
      'All Class 9 NCERT Science chapters: Matter, Pure Substances, Atoms & Molecules, Atomic Structure (2n²), Cell & Tissues, Motion, Newton’s Laws, Gravitation, Work & Energy, Sound & Food Resources.',
    subjectKind: 'science',
    modules: [
      {
        id: 'c9-sci-1',
        title: 'Ch 1 (Chem): Matter in Our Surroundings & Is Matter Pure?',
        subtitle: 'Latent heat, sublimation, solutions, colloids (Tyndall) & physical vs chemical',
        topicContext:
          'Class 9 Chemistry Chapters 1–2 covering particle kinetics, latent heat, and mixtures.',
        keyTopics: [
          'Evaporation cooling effect (surface area, humidity, wind, temperature) & Kelvin = °C + 273',
          'Latent heat of fusion & vaporisation; sublimation (camphor/naphthalene/dry ice)',
          'True solutions vs Colloids (Tyndall light scattering) vs Suspensions',
          'Concentration mass/volume %, Elements, Compounds & Mixtures',
        ],
      },
      {
        id: 'c9-sci-2',
        title: 'Ch 2 (Chem): Atoms, Molecules & Mole Concept',
        subtitle: 'Laws of conservation/constant proportions, valency, formulae & Avogadro 6.022×10²³',
        topicContext:
          'Class 9 Chemistry Chapter 3 mastering chemical formula writing and molar mass calculations.',
        keyTopics: [
          'Laws of Conservation of Mass (Lavoisier) & Constant Proportions (Proust)',
          'Dalton’s Atomic Theory, IUPAC symbols & atomic mass unit (1/12 of C-12)',
          'Criss-cross method writing ionic formulae (Al₂(SO₄)₃, CaCl₂, Na₂CO₃)',
          'Molecular mass, formula unit mass & Mole Concept (1 mol = 6.022×10²³ particles)',
        ],
      },
      {
        id: 'c9-sci-3',
        title: 'Ch 3 (Chem): Structure of the Atom (Bohr Shells & Isotopes)',
        subtitle: 'Thomson, Rutherford gold-foil, Bohr 2n² (K=2,L=8,M=18), valency & isotopes',
        topicContext:
          'Class 9 Chemistry Chapter 4 tracing subatomic discoveries and electronic shell rules.',
        keyTopics: [
          'Rutherford alpha scattering proved a tiny dense positively charged nucleus',
          'Bohr’s shell capacity 2n² (K=2, L=8, M=18) & octet stability in outer shell',
          'Atomic number Z = protons; Mass number A = protons + neutrons; Valency rules',
          'Isotopes (same Z, diff A: Cl-35/37, U-235, Co-60) vs Isobars (same A, diff Z)',
        ],
      },
      {
        id: 'c9-sci-4',
        title: 'Ch 4 (Bio): The Fundamental Unit of Life (Cell Organelles)',
        subtitle: 'Osmosis, prokaryotic vs eukaryotic, ER, Golgi, mitochondria (ATP) & plastids',
        topicContext:
          'Class 9 Biology Chapter 5 examining membrane transport and eukaryotic cell organelles.',
        keyTopics: [
          'Plasma membrane osmosis in hypotonic, isotonic & hypertonic solutions',
          'Nucleus DNA/chromatin control; Prokaryotes vs Eukaryotes',
          'Organelles: ER (protein/lipid synthesis), Golgi, Lysosomes (suicidal bags), Vacuoles',
          'Mitochondria (ATP powerhouse) & Chloroplast plastids in plants; Mitosis vs Meiosis',
        ],
      },
      {
        id: 'c9-sci-5',
        title: 'Ch 5 (Bio): Plant & Animal Tissues',
        subtitle: 'Meristematic, parenchyma/sclerenchyma, xylem/phloem & epithelial/nervous tissues',
        topicContext:
          'Class 9 Biology Chapter 6 classifying specialized plant and animal tissues.',
        keyTopics: [
          'Plant Meristematic (apical, lateral, intercalary) vs Permanent tissues',
          'Parenchyma (storage), Collenchyma (flexibility), Sclerenchyma (lignified strength)',
          'Complex vascular tissues: Xylem (tracheids/vessels) & Phloem (sieve tubes)',
          'Animal tissues: Epithelial, Connective (blood/bone/ligament), Muscular & Nervous',
        ],
      },
      {
        id: 'c9-sci-6',
        title: 'Ch 6 (Physics): Motion & Three Kinematic Equations',
        subtitle: 'Distance vs displacement, v-t graphs, v=u+at, s=ut+½at² & v²=u²+2as',
        topicContext:
          'Class 9 Physics Chapter 7 deriving and solving graphical & algebraic motion problems.',
        keyTopics: [
          'Scalar Distance vs Vector Displacement; Speed vs Velocity; Acceleration a = (v-u)/t',
          'Slope of s-t graph = velocity; Slope of v-t graph = acceleration; Area under v-t = displacement',
          'Equations of uniform acceleration: v = u + at, s = ut + ½at², v² = u² + 2as',
          'Uniform circular motion: constant speed with continuously changing velocity direction',
        ],
      },
      {
        id: 'c9-sci-7',
        title: 'Ch 7 (Physics): Force & Newton’s Three Laws of Motion',
        subtitle: 'Inertia (Law 1), F = ma (Law 2), Momentum p = mv & Action-Reaction (Law 3)',
        topicContext:
          'Class 9 Physics Chapter 8 mastering dynamics, impulse, and conservation of momentum.',
        keyTopics: [
          'First Law: Inertia resists change in rest or uniform motion (F_net = 0)',
          'Second Law: Force equals rate of change of momentum → F = m × a (1 N = 1 kg·m/s²)',
          'Why cricketers pull hands back when catching fast balls (Δt↑ reduces force)',
          'Third Law: equal and opposite action-reaction forces on different bodies & p conservation',
        ],
      },
      {
        id: 'c9-sci-8',
        title: 'Ch 8 (Physics): Gravitation, Free Fall & Buoyancy',
        subtitle: 'F = GMm/d², g = 9.8 m/s², Mass vs Weight (Moon 1/6th) & Archimedes’ Principle',
        topicContext:
          'Class 9 Physics Chapter 9 exploring universal gravitation, free fall, thrust, and flotation.',
        keyTopics: [
          'Universal Law F = G M m / d²; acceleration due to gravity g = GM/R² = 9.8 m/s²',
          'Mass (kg, constant everywhere) vs Weight W = mg (Newtons, 1/6th on Moon)',
          'Thrust, Fluid Pressure, and Upward Buoyant Force on immersed objects',
          'Archimedes’ Principle (upthrust = weight of displaced fluid) & relative density',
        ],
      },
      {
        id: 'c9-sci-9',
        title: 'Ch 9 (Physics): Work, Kinetic/Potential Energy & Power',
        subtitle: 'W = F·s·cosθ, KE = ½mv², PE = mgh, Energy Conservation & kWh',
        topicContext:
          'Class 9 Physics Chapter 10 quantifying mechanical work, energy conservation, and commercial power.',
        keyTopics: [
          'Work W = F × s (1 Joule = 1 N·m; zero work when force ⊥ displacement)',
          'Kinetic Energy KE = ½mv² and Gravitational Potential Energy PE = mgh',
          'Law of Conservation of Mechanical Energy during free fall (PE + KE = constant)',
          'Power P = W/t (Watt) and commercial electricity unit 1 kWh = 3.6 × 10⁶ Joules',
        ],
      },
      {
        id: 'c9-sci-10',
        title: 'Ch 10 (Physics/Bio): Sound Waves, Ultrasound & Food Resources',
        subtitle: 'v = λν, Echo (≥17.2m), SONAR, Crop Genetics, Manure & Animal Husbandry',
        topicContext:
          'Class 9 Science Chapters 11–12 uniting longitudinal wave acoustics with sustainable food systems.',
        keyTopics: [
          'Sound wave properties: Wavelength λ, Frequency ν, Speed v = λν & loudness/pitch',
          'Reverberation vs Distinct Echo (min distance ~17.2 m at 344 m/s) & SONAR ultrasound',
          'Human ear cochlea/auditory nerve mechanics',
          'Crop variety improvement, organic manure, drip irrigation, poultry & apiculture',
        ],
      },
    ],
  },
  {
    courseId: 'class-9-english',
    gradeLevel: 'class-9',
    title: 'Class 9 English: Integrated Grammar, Descriptive Writing & Passages',
    track: 'Class 9 English',
    description:
      'All Class 9 CBSE English modules: Tenses/Modals/Determiners/Reporting, Error Editing, Descriptive Paragraphs & Diary, Short Stories & Discursive Passages.',
    subjectKind: 'language',
    modules: [
      {
        id: 'c9-eng-1',
        title: 'Ch 1: Integrated Grammar — Tenses, Modals & Concord',
        subtitle: 'Tense consistency in paragraphs, modal nuances & subject-verb agreement',
        topicContext:
          'Class 9 English Grammar Chapter 1 integrating tense sequences, modals, and concord.',
        keyTopics: [
          'Sequence of tenses across complex narratives and factual reports',
          'Modals of deduction, obligation, and polite advice (must, ought to, might)',
          'Subject-verb agreement with collective nouns, fractions, and relative clauses',
          'Determiners precision (few/a few/the few, little/a little/the little)',
        ],
      },
      {
        id: 'c9-eng-2',
        title: 'Ch 2: Reported Speech, Error Correction & Gap Filling',
        subtitle: 'CBSE integrated cloze tasks, dialogue reporting & editing lines',
        topicContext:
          'Class 9 English Grammar Chapter 2 practicing exam-format editing, omission, and narration.',
        keyTopics: [
          'Converting multi-turn comic dialogues cleanly into indirect narration paragraphs',
          'Spotting and fixing incorrect prepositions, articles, and verb tenses',
          'Sentence transformation and clause rearrangement',
          'Contextual cloze gap filling with accurate connectors',
        ],
      },
      {
        id: 'c9-eng-3',
        title: 'Ch 3: Descriptive Paragraphs & Diary Entries',
        subtitle: 'Vivid person/place/event sketches & reflective first-person diary format',
        topicContext:
          'Class 9 English Writing Chapter 3 focusing on sensory description and personal reflection.',
        keyTopics: [
          'Describing a person (traits + achievements), place, or cultural event in 120 words',
          'Diary Entry format: Date, Day, Time, Dear Diary, emotive reflection, Name',
          'Using varied sentence openers and precise sensory adjectives',
          'Adhering strictly to word limits without fluff',
        ],
      },
      {
        id: 'c9-eng-4',
        title: 'Ch 4: Short Story Writing from Prompts & Opening Lines',
        subtitle: 'Character motivation, rising tension, twist/climax & moral resolution',
        topicContext:
          'Class 9 English Writing Chapter 4 developing original 120-word narrative stories.',
        keyTopics: [
          'Building engaging openings directly from visual or text cues',
          'Consistent past tense storytelling with concise natural dialogue',
          'Creating meaningful conflict and believable turning points',
          'Giving every story a fitting title aligned with its central theme',
        ],
      },
      {
        id: 'c9-eng-5',
        title: 'Ch 5: Discursive & Case-Based Reading Comprehension',
        subtitle: 'Analyzing arguments, inference, tone & literary devices in extracts',
        topicContext:
          'Class 9 English Comprehension & Literature analysis module.',
        keyTopics: [
          'Evaluating evidence and statistics in unseen case-based passages',
          'Answering assertion-reason and inference questions accurately',
          'Poetic & prose literary devices: symbolism, irony, refrain, enjambment',
          'Structuring concise 40-word and 100-word extract responses',
        ],
      },
    ],
  },
  {
    courseId: 'class-9-hindi',
    gradeLevel: 'class-9',
    title: 'Class 9 Hindi: उपसर्ग-प्रत्यय, समास, वाक्य भेद, अलंकार व लेखन कौशल',
    track: 'Class 9 Hindi (क्षितिज/कृतिका व व्याकरण)',
    description:
      'कक्षा 9 हिंदी के सभी पाठ: उपसर्ग-प्रत्यय व समास विस्तार, अर्थ की दृष्टि से वाक्य भेद, अलंकार, अपठित गद्यांश/काव्यांश तथा अनुच्छेद/पत्र/संवाद/सूचना।',
    subjectKind: 'language',
    modules: [
      {
        id: 'c9-hin-1',
        title: 'पाठ 1: उपसर्ग, प्रत्यय व समास का सटीक विश्लेषण',
        subtitle: 'एक ही शब्द में उपसर्ग+मूल शब्द+प्रत्यय पृथक्करण और छहों समास',
        topicContext:
          'कक्षा 9 हिंदी व्याकरण पाठ 1 शब्द-निर्माण और समास के परीक्षा उपयोगी नियमों पर केंद्रित।',
        keyTopics: [
          'संस्कृत, हिंदी, उर्दू उपसर्ग व उपसर्ग-प्रत्यय एक साथ अलग करना (अ + मानवीय + ता)',
          'कृत व तद्धित प्रत्यय के सूक्ष्म नियम (-इक, -ई, -आवट, -पन)',
          'समास के छहों भेद व विग्रह से सही भेद पहचानना',
          'कर्मधारय, द्विगु और बहुव्रीहि के परीक्षा-स्तर उदाहरण',
        ],
      },
      {
        id: 'c9-hin-2',
        title: 'पाठ 2: अर्थ की दृष्टि से वाक्य के आठ भेद व रूपांतरण',
        subtitle: 'विधानवाचक से विस्मयादिवाचक तक सभी 8 भेदों में वाक्य परिवर्तन',
        topicContext:
          'कक्षा 9 हिंदी व्याकरण पाठ 2 वाक्य अर्थ-भेदों के सटीक परिवर्तन पर केंद्रित।',
        keyTopics: [
          'विधानवाचक, निषेधवाचक, प्रश्नवाचक और आज्ञावाचक वाक्यों की पहचान',
          'इच्छावाचक, संदेहवाचक, संकेतवाचक (शर्त वाले) व विस्मयादिवाचक भेद',
          'एक ही भाव को बिना अर्थ बिगाड़े अन्य वाक्य भेद में बदलना',
          'परीक्षा में पूछे जाने वाले संकेतवाचक व संदेहवाचक के बारीक अंतर',
        ],
      },
      {
        id: 'c9-hin-3',
        title: 'पाठ 3: अलंकार — शब्दालंकार व अर्थालंकार का काव्यात्मक बोध',
        subtitle: 'अनुप्रास, यमक, श्लेष, उपमा, रूपक, उत्प्रेक्षा, मानवीकरण व अतिशयोक्ति',
        topicContext:
          'कक्षा 9 हिंदी काव्यशास्त्र पाठ 3 जिसमें प्रमुख 8 अलंकारों के उदाहरण सिखाए गए हैं।',
        keyTopics: [
          'शब्दालंकार: अनुप्रास (रघुपति राघव), यमक (काली घटा का घमंड घटा), श्लेष (रहिमन पानी राखिए)',
          'उपमा के 4 अंग (उपमेय, उपमान, वाचक, साधारण धर्म) व रूपक अलंकार',
          'उत्प्रेक्षा (मनु, मानो, जनु, जानो) व अतिशयोक्ति (हनुमान की पूँछ में लगन न पाई आग)',
          'मानवीकरण अलंकार: मेघ आए बड़े बन-ठन के सँवर के',
        ],
      },
      {
        id: 'c9-hin-4',
        title: 'पाठ 4: अपठित गद्यांश, काव्यांश व साहित्यिक भावार्थ',
        subtitle: 'पठित-अपठित अवतरणों से तार्किक प्रश्न एवं दोहे-पदों का भाव-सौंदर्य',
        topicContext:
          'कक्षा 9 पठन कौशल व काव्य-बोध पाठ।',
        keyTopics: [
          'अपठित गद्यांश के वैकल्पिक व वर्णनात्मक प्रश्नों के सटीक उत्तर',
          'अपठित काव्यांश का मुख्य भाव, प्रतीक और शीर्षक चुनना',
          'भक्ति कालीन पद/साखियों का प्रसंग व आशय स्पष्ट करना',
          'गद्य पाठों के व्यंग्य व सामाजिक संदेश का विश्लेषण',
        ],
      },
      {
        id: 'c9-hin-5',
        title: 'पाठ 5: अनुच्छेद, पत्र, संवाद व सूचना लेखन',
        subtitle: 'संकेत-बिंदु अनुच्छेद, अनौपचारिक/औपचारिक पत्र, संवाद व लघु कथा',
        topicContext:
          'कक्षा 9 हिंदी रचनात्मक लेखन के चारों मुख्य प्रश्न-प्रारूप।',
        keyTopics: [
          'संकेत बिंदुओं पर आधारित 120 शब्दों का सारगर्भित अनुच्छेद',
          'औपचारिक व अनौपचारिक पत्र का शुद्ध और प्रभावी प्रारूप',
          'समसामयिक विषय पर 80 शब्दों का रोचक संवाद या सूचना लेखन',
          'ईमेल / लघु कथा लेखन में शीर्षक व नैतिक संदेश',
        ],
      },
    ],
  },
  {
    courseId: 'class-9-social',
    gradeLevel: 'class-9',
    title: 'Class 9 Social Science: Revolutions, Indian Geography, Democracy & Economics',
    track: 'Class 9 Social Science (Hist, Geo, Pol Sci, Eco)',
    description:
      'All Class 9 NCERT History, Geography, Civics & Economics chapters: French/Russian Revolutions, Nazism, India Size/Relief, Rivers, Monsoon Climate, Democracy, Constitution & Poverty/Food Security.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c9-soc-1',
        title: 'Ch 1 (History): The French Revolution (1789)',
        subtitle: 'Three Estates, Bastille, Rights of Man, Reign of Terror & Napoleon',
        topicContext:
          'Class 9 History Chapter 1 analyzing causes, Declaration of Rights, and legacy of 1789.',
        keyTopics: [
          'Three Estates tax inequality (Clergy, Nobility, 3rd Estate) & subsistence crisis',
          'Tennis Court Oath, Bastille storming (14 July 1789) & Rights of Man and Citizen',
          'Jacobin Republic, Robespierre’s Reign of Terror & women’s political clubs',
          'Abolition of slavery & spread of democratic ideals across Europe and India',
        ],
      },
      {
        id: 'c9-soc-2',
        title: 'Ch 2 (History): Socialism in Europe & the Russian Revolution',
        subtitle: 'Liberals/Radicals, 1905 Bloody Sunday, Feb & Oct 1917 Revolutions & USSR',
        topicContext:
          'Class 9 History Chapter 2 tracing socialist ideologies and the 1917 Russian Revolutions.',
        keyTopics: [
          'Liberals, Radicals, Conservatives & Karl Marx’s industrial socialism',
          '1905 Bloody Sunday & Duma parliament under Tsar Nicholas II',
          'February 1917 (Tsar abdicates) vs October 1917 (Lenin’s Bolsheviks take power)',
          'Five-Year Plans, Stalin’s collectivisation & global communist impact',
        ],
      },
      {
        id: 'c9-soc-3',
        title: 'Ch 3 (History): Nazism, Rise of Hitler & Forest/Pastoral Societies',
        subtitle: 'Weimar crisis, Versailles, Holocaust, scientific forestry & colonial pastoralists',
        topicContext:
          'Class 9 History Chapters 3–5 examining interwar fascism and colonial ecological changes.',
        keyTopics: [
          'Weimar Republic hyperinflation, Great Depression & Treaty of Versailles humiliation',
          'Hitler’s Enabling Act (1933), propaganda & crimes of the Holocaust',
          'Colonial Forest Acts, Bastar & Java forest rebellions against timber laws',
          'Pastoralists (Gujjar Bakarwals, Gaddi, Maasai) navigating grazing limits',
        ],
      },
      {
        id: 'c9-soc-4',
        title: 'Ch 4 (Geography): India — Size, Location & Physical Features',
        subtitle: '8°4′N–37°6′N, 68°7′E–97°25′E, IST 82°30′E, Himalayas, Plateau & Islands',
        topicContext:
          'Class 9 Geography Chapters 1–2 covering India’s strategic coordinates and physiography.',
        keyTopics: [
          'Tropic of Cancer (23°30′N) bisects India; 2-hour lag Gujarat–Arunachal unified by IST',
          'Plate tectonics forming Himalayas (Himadri, Himachal, Shiwalik)',
          'Northern Plains (Bhabar, Terai, Bhangar, Khadar) & Peninsular Plateau (Deccan Trap)',
          'Indian Desert, Western/Eastern Ghats & Andaman-Lakshadweep Islands',
        ],
      },
      {
        id: 'c9-soc-5',
        title: 'Ch 5 (Geography): Drainage Systems (Himalayan & Peninsular Rivers)',
        subtitle: 'Indus, Ganga, Brahmaputra vs Narmada, Tapi, Godavari, Krishna & Kaveri',
        topicContext:
          'Class 9 Geography Chapter 3 mapping India’s major river basins, lakes, and conservation.',
        keyTopics: [
          'Perennial Himalayan rivers (Indus, Ganga, Brahmaputra) with deep gorges & meanders',
          'Peninsular West-flowing rift rivers (Narmada, Tapi) vs East-flowing delta rivers',
          'Godavari (Dakshin Ganga), Mahanadi, Krishna & Kaveri basins',
          'Freshwater/saltwater lakes & National River Conservation Plan (NRCP)',
        ],
      },
      {
        id: 'c9-soc-6',
        title: 'Ch 6 (Geography): Climate (Monsoons), Vegetation & Population',
        subtitle: 'ITCZ, Jet Streams, El Niño, 5 forest biomes & demographic growth/density',
        topicContext:
          'Class 9 Geography Chapters 4–6 explaining Indian monsoon mechanisms, ecosystems & population.',
        keyTopics: [
          '6 climate controls: latitude, altitude, pressure/winds, sea distance, ocean currents, relief',
          'Monsoon onset (June), Coriolis deflection, Jet Streams & Retreating Monsoon (Oct–Nov)',
          'Five forest types: Tropical Evergreen, Deciduous, Thorn, Montane & Mangrove',
          'Population density, birth/death rates, adolescent share & National Population Policy',
        ],
      },
      {
        id: 'c9-soc-7',
        title: 'Ch 7 (Pol Sci): What is Democracy? & Constitutional Design',
        subtitle: 'Features of democracy, South Africa apartheid transition & Indian Preamble values',
        topicContext:
          'Class 9 Political Science Chapters 1–2 defining democratic accountability and constitutional values.',
        keyTopics: [
          'Key pillars: elected rulers, free/fair elections, one-person-one-vote, rule of law',
          'Why democracy improves decision quality and protects citizen dignity',
          'Nelson Mandela’s rainbow Constitution after Apartheid',
          'Indian Constituent Assembly & Preamble (Sovereign, Socialist, Secular, Democratic, Republic)',
        ],
      },
      {
        id: 'c9-soc-8',
        title: 'Ch 8 (Pol Sci): Electoral Politics, Institutions & Democratic Rights',
        subtitle: 'Election Commission, Parliament/PM/President/Judiciary & 6 Fundamental Rights',
        topicContext:
          'Class 9 Political Science Chapters 3–5 uniting election mechanics, governance & rights.',
        keyTopics: [
          'Reserved constituencies, voters’ list, Model Code of Conduct & independent EC',
          'Political vs Permanent Executive; Lok Sabha supremacy in money bills',
          'Powers of Prime Minister, Cabinet, President & Independent Supreme Court',
          '6 Fundamental Rights including Article 32 Right to Constitutional Remedies',
        ],
      },
      {
        id: 'c9-soc-9',
        title: 'Ch 9 (Economics): Factors of Production & People as Resource',
        subtitle: 'Land/labour/capital/entrepreneurship, education/health & unemployment types',
        topicContext:
          'Class 9 Economics Chapters 1–2 turning population into skilled human capital.',
        keyTopics: [
          'Four production factors: Land, Labour, Physical Capital (fixed/working) & Human Capital',
          'Green Revolution gains vs groundwater depletion in Palampur-style villages',
          'Economic sectors (Primary, Secondary, Tertiary) & investment in education/health',
          'Seasonal and disguised unemployment in rural areas vs educated urban joblessness',
        ],
      },
      {
        id: 'c9-soc-10',
        title: 'Ch 10 (Economics): Poverty as a Challenge & Food Security in India',
        subtitle: 'Multidimensional poverty, anti-poverty schemes, Buffer Stock (FCI) & PDS',
        topicContext:
          'Class 9 Economics Chapters 3–4 analyzing poverty measures and India’s food security net.',
        keyTopics: [
          'Social exclusion, vulnerability & Poverty Line (consumption/MPI indicators)',
          'Anti-poverty programs: MGNREGA (100-day guarantee), PM Poshan, PMAY',
          'Three pillars of Food Security: Availability, Accessibility & Affordability',
          'MSP, FCI Buffer Stock & Public Distribution System (PDS / Antyodaya cards)',
        ],
      },
    ],
  },
  {
    courseId: 'class-9-cs',
    gradeLevel: 'class-9',
    title: 'Class 9 Computer Science: Architecture, Python Dictionaries/Files, Data & Security',
    track: 'Class 9 Computer Science & IT',
    description:
      'All Class 9 CS modules: CPU/Logic Gates/Memory, Python Dictionaries & File I/O, Spreadsheet Modeling, Cyber Security & Relational Database Design.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c9-cs-1',
        title: 'Ch 1: Computer Architecture, Logic Gates & Memory Hierarchy',
        subtitle: 'Von Neumann cycle, AND/OR/NOT/XOR logic gates & cache vs SSD speed',
        topicContext:
          'Class 9 Computer Science Chapter 1 connecting digital logic gates to CPU instruction cycles.',
        keyTopics: [
          'Von Neumann architecture: Fetch–Decode–Execute instruction cycle',
          'Truth tables for AND, OR, NOT, NAND, NOR, and XOR logic gates',
          'Memory hierarchy: Registers → L1/L2 Cache → RAM → NVMe SSD → Cloud',
          'ASCII vs Unicode UTF-8 character encoding',
        ],
      },
      {
        id: 'c9-cs-2',
        title: 'Ch 2: Advanced Python — Tuples, Dictionaries & File I/O',
        subtitle: 'Key-value maps, immutable tuples, exception handling & reading/writing CSV/text',
        topicContext:
          'Class 9 CS Chapter 2 mastering Python dictionaries and persistent file processing.',
        keyTopics: [
          'Tuples vs Lists (immutability) and Sets (unique elements, union/intersection)',
          'Dictionaries: key-value lookup, .get(), .items(), and nested student records',
          'File handling cleanly with `with open("data.txt", "r") as f:`',
          'Handling runtime errors safely with try / except blocks',
        ],
      },
      {
        id: 'c9-cs-3',
        title: 'Ch 3: Spreadsheet Modeling, Lookup Functions & Data Charts',
        subtitle: '=IF(), =COUNTIF(), conditional formatting & multi-series visual reports',
        topicContext:
          'Class 9 CS Chapter 3 applying conditional logic and statistical summaries in spreadsheets.',
        keyTopics: [
          'Absolute ($A$1) vs Relative (A1) cell references when copying formulas',
          'Logical & conditional formulas: =IF(), =COUNTIF(), =SUMIF()',
          'Data validation rules and conditional colour highlighting',
          'Selecting line, scatter, or stacked bar charts accurately for datasets',
        ],
      },
      {
        id: 'c9-cs-4',
        title: 'Ch 4: Cyber Safety, Digital Footprint & Cryptography Intro',
        subtitle: 'HTTPS/TLS encryption, hashing vs encryption, social engineering & privacy',
        topicContext:
          'Class 9 CS Chapter 4 exploring how cryptography secures internet traffic and identities.',
        keyTopics: [
          'Active vs passive digital footprints and privacy controls',
          'Symmetric vs Asymmetric public-key cryptography & TLS padlocks',
          'Social engineering, baiting, identity theft & reporting cyber incidents',
          'Secure password managers and multi-factor authentication',
        ],
      },
      {
        id: 'c9-cs-5',
        title: 'Ch 5: Database Design, Keys & Normalization Basics',
        subtitle: 'ER entities, Primary/Foreign keys, avoiding redundancy & SQL aggregation',
        topicContext:
          'Class 9 CS Chapter 5 designing multi-table relational schemas cleanly.',
        keyTopics: [
          'Entity-Relationship thinking: Students ↔ Courses ↔ Enrollments',
          'Primary Key uniqueness vs Foreign Key referential integrity',
          'Why storing repeating groups in one table causes update anomalies',
          'Basic SQL INSERT, UPDATE, and aggregate queries (SUM, AVG, MIN, MAX)',
        ],
      },
    ],
  },

  // ===================== CLASS 10 =====================
  {
    courseId: 'class-10-maths',
    gradeLevel: 'class-10',
    title: 'Class 10 Mathematics: Complete NCERT Board Syllabus (All 13 Chapters)',
    track: 'Class 10 Mathematics (Board Exam)',
    description:
      'Every Class 10 NCERT Maths chapter: Real Numbers, Polynomials, Linear Equations, Quadratics, AP, Triangles, Coordinate Geometry, Trigonometry, Heights & Distances, Circles, Sector Areas, Solids & Statistics/Probability.',
    subjectKind: 'maths',
    modules: [
      {
        id: 'c10-mat-1',
        title: 'Ch 1: Real Numbers (FTA, HCF × LCM & Irrationality Proofs)',
        subtitle: 'Prime factorization uniqueness, HCF(a,b)×LCM(a,b)=a×b & proving √2, √3 irrational',
        topicContext:
          'Class 10 Board Maths Chapter 1 mastering Fundamental Theorem of Arithmetic and contradiction proofs.',
        keyTopics: [
          'Fundamental Theorem of Arithmetic: unique prime factorization of composite numbers',
          'Key identity: HCF(a, b) × LCM(a, b) = a × b for two positive integers',
          'Proving 6ⁿ never ends with digit 0 (lacks factor 5)',
          'Proof by contradiction that √2, √3, √5 and 3 + 2√5 are irrational',
        ],
      },
      {
        id: 'c10-mat-2',
        title: 'Ch 2: Polynomials (Zeroes & Coefficient Relationships)',
        subtitle: 'Graphical zeroes, α + β = -b/a, αβ = c/a & forming quadratics',
        topicContext:
          'Class 10 Board Maths Chapter 2 linking roots of quadratic polynomials directly to coefficients.',
        keyTopics: [
          'Number of real zeroes = x-axis intersections of y = p(x)',
          'Sum of zeroes α + β = -b/a and Product αβ = c/a for ax² + bx + c',
          'Forming quadratic polynomial: k[x² - (α + β)x + αβ]',
          'Symmetric root expressions: α² + β² = (α + β)² - 2αβ',
        ],
      },
      {
        id: 'c10-mat-3',
        title: 'Ch 3: Pair of Linear Equations in Two Variables',
        subtitle: 'Consistency ratios (a₁/a₂ vs b₁/b₂ vs c₁/c₂), Substitution & Elimination',
        topicContext:
          'Class 10 Board Maths Chapter 3 solving linear pairs algebraically and classifying lines.',
        keyTopics: [
          'Consistent intersecting (a₁/a₂ ≠ b₁/b₂), Coincident (all equal), Parallel (a₁/a₂=b₁/b₂≠c₁/c₂)',
          'Substitution method and Elimination method for fast board accuracy',
          'Solving two-digit number reversal, upstream/downstream boat & fixed-charge problems',
          'Graphical intersection and shaded triangle area problems',
        ],
      },
      {
        id: 'c10-mat-4',
        title: 'Ch 4: Quadratic Equations & Discriminant Analysis',
        subtitle: 'Quadratic formula x = (-b ± √D)/2a, D = b² - 4ac nature of roots',
        topicContext:
          'Class 10 Board Maths Chapter 4 mastering quadratic roots, discriminant cases & word problems.',
        keyTopics: [
          'Standard form ax² + bx + c = 0 (a ≠ 0) and middle-term factorisation',
          'Quadratic Formula: x = (-b ± √(b² - 4ac)) / 2a',
          'Discriminant D = b² - 4ac: D > 0 (2 distinct real), D = 0 (equal real), D < 0 (no real)',
          'Board word problems: train speed, consecutive integers, two taps filling a tank',
        ],
      },
      {
        id: 'c10-mat-5',
        title: 'Ch 5: Arithmetic Progressions (nth Term & Sum S_n)',
        subtitle: 'a_n = a + (n-1)d, S_n = (n/2)[2a + (n-1)d] & middle term shortcuts',
        topicContext:
          'Class 10 Board Maths Chapter 5 solving sequence terms, finite sums & real AP applications.',
        keyTopics: [
          'Common difference d = a_(k+1) - a_k and nth term a_n = a + (n - 1)d',
          'Sum formulas: S_n = (n/2)[2a + (n - 1)d] = (n/2)(a + l)',
          'Extracting a_n from S_n using a_n = S_n - S_(n-1)',
          'Finding AP terms from end & word sums (installments, potato race, logs)',
        ],
      },
      {
        id: 'c10-mat-6',
        title: 'Ch 6: Similar Triangles (Thales / BPT & Similarity Criteria)',
        subtitle: 'Basic Proportionality Theorem proof & AA/SAS/SSS similarity applications',
        topicContext:
          'Class 10 Board Maths Chapter 6 proving BPT and solving similar-triangle proportion geometry.',
        keyTopics: [
          'Basic Proportionality Theorem (Thales): line || one side divides other two sides equally',
          'Converse of BPT and trapezium diagonal ratio proofs',
          'Similarity criteria: AAA (AA), SAS, and SSS similarity',
          'Shadow-pole height problems and median-proportion board proofs',
        ],
      },
      {
        id: 'c10-mat-7',
        title: 'Ch 7: Coordinate Geometry (Distance & Section Formulae)',
        subtitle: 'd = √[(x₂-x₁)² + (y₂-y₁)²], Section formula & midpoint ratios',
        topicContext:
          'Class 10 Board Maths Chapter 7 analyzing points, segments, collinearity & vertices.',
        keyTopics: [
          'Distance formula √[(x₂ - x₁)² + (y₂ - y₁)²] to classify triangles & quadrilaterals',
          'Equidistant point on x-axis (x, 0) or y-axis (0, y) conditions',
          'Section formula ((m₁x₂ + m₂x₁)/(m₁+m₂), (m₁y₂ + m₂y₁)/(m₁+m₂)) & Midpoint',
          'Finding k:1 ratio in which x-axis or a point divides a segment',
        ],
      },
      {
        id: 'c10-mat-8',
        title: 'Ch 8: Introduction to Trigonometry & Identities',
        subtitle: 'SOH-CAH-TOA, exact 0°–90° table & sin²θ+cos²θ=1, 1+tan²θ=sec²θ, 1+cot²θ=cosec²θ',
        topicContext:
          'Class 10 Board Maths Chapter 8 building trigonometric ratios and proving board identities.',
        keyTopics: [
          'Six ratios: sin, cos, tan, cosec, sec, cot on a right-angled triangle',
          'Exact value table for 0°, 30°, 45°, 60°, and 90° (e.g. sin²45° + cos²45° = 1)',
          'Three Pythagorean identities: sin²θ+cos²θ=1, sec²θ-tan²θ=1, cosec²θ-cot²θ=1',
          'Step-by-step algebraic identity proofs (converting to sin/cos, rationalizing)',
        ],
      },
      {
        id: 'c10-mat-9',
        title: 'Ch 9: Applications of Trigonometry (Heights & Distances)',
        subtitle: 'Line of sight, angle of elevation vs depression & double-triangle problems',
        topicContext:
          'Class 10 Board Maths Chapter 9 solving real elevation/depression geometry problems.',
        keyTopics: [
          'Distinguishing Angle of Elevation (looking up) from Angle of Depression (looking down)',
          'Drawing clean right-triangle diagrams with 30°, 45°, 60° cues',
          'Two-position observer problems (walking toward a tower, ships behind a lighthouse)',
          'Using √3 = 1.732 cleanly in final numerical steps',
        ],
      },
      {
        id: 'c10-mat-10',
        title: 'Ch 10: Circles & Tangent Theorems',
        subtitle: 'Theorem 10.1 (Radius ⊥ Tangent) & Theorem 10.2 (Equal external tangents)',
        topicContext:
          'Class 10 Board Maths Chapter 10 proving tangent length equality and cyclic quadrilateral chords.',
        keyTopics: [
          'Secant (2 intersections) vs Tangent (1 contact point)',
          'Theorem 10.1: Tangent at any point is perpendicular to radius through contact point',
          'Theorem 10.2: Lengths of two tangents drawn from an external point are equal',
          'Board riders: quadrilateral circumscribing circle (AB + CD = AD + BC)',
        ],
      },
      {
        id: 'c10-mat-11',
        title: 'Ch 11: Areas Related to Circles (Sectors & Segments)',
        subtitle: 'Sector area (θ/360)πr², Arc length (θ/360)2πr & Segment area',
        topicContext:
          'Class 10 Board Maths Chapter 11 computing clock-hand sweep areas and circular segments.',
        keyTopics: [
          'Length of arc = (θ / 360°) × 2πr; Area of sector = (θ / 360°) × πr²',
          'Minor segment area = Sector area - Area of triangle (½r² sinθ)',
          'Major sector/segment area = πr² - Minor sector/segment area',
          'Real problems: windshield wipers, clock minute hand & brooch wire lengths',
        ],
      },
      {
        id: 'c10-mat-12',
        title: 'Ch 12: Surface Areas & Volumes (Combinations of Solids)',
        subtitle: 'Hemisphere + Cone, Cylinder + Hemispheres & rocket/capsule/tent problems',
        topicContext:
          'Class 10 Board Maths Chapter 12 calculating exposed TSA and combined volumes of compound solids.',
        keyTopics: [
          'Adding ONLY visible outer curved surfaces (hiding joined flat bases) for TSA',
          'Hemisphere + Cone toy, Cylinder + 2 Hemispheres capsule, Cube + Hemisphere dome',
          'Total Volume = Sum of individual solid volumes (or subtracted conical cavity)',
          'Rate of water flow problems through cylindrical pipes',
        ],
      },
      {
        id: 'c10-mat-13',
        title: 'Ch 13: Statistics (Mean, Median, Mode) & Probability',
        subtitle: 'Assumed mean/step-deviation, grouped Median & Mode, 3M = Mode + 2Mean & cards/dice',
        topicContext:
          'Class 10 Board Maths Chapters 13–14 covering grouped central tendency and probability.',
        keyTopics: [
          'Mean of grouped data: Direct, Assumed Mean (a + Σfᵢdᵢ/Σfᵢ) & Step-Deviation',
          'Mode = l + [(f₁ - f₀)/(2f₁ - f₀ - f₂)] × h; Median = l + [(n/2 - cf)/f] × h',
          'Empirical relation: 3 Median = Mode + 2 Mean',
          'Probability: coins, two dice (36 outcomes), 52 playing cards & P(E) + P(not E) = 1',
        ],
      },
    ],
  },
  {
    courseId: 'class-10-science',
    gradeLevel: 'class-10',
    title: 'Class 10 Science: Complete NCERT Board Syllabus (Phys, Chem, Bio)',
    track: 'Class 10 Science (Board Exam)',
    description:
      'Every Class 10 NCERT Science chapter: Chemical Reactions, Acids/Bases, Metals, Carbon Compounds, Life Processes, Control, Reproduction, Heredity, Light Optics, Human Eye, Electricity, Magnetism & Environment.',
    subjectKind: 'science',
    modules: [
      {
        id: 'c10-sci-1',
        title: 'Ch 1 (Chem): Chemical Reactions & Equations',
        subtitle: 'Balancing equations, Combination, Decomposition, Displacement & Redox',
        topicContext:
          'Class 10 Board Science Chapter 1 mastering reaction types, oxidation-reduction & corrosion.',
        keyTopics: [
          'Balancing equations to obey Law of Conservation of Mass',
          'Combination, Thermal/Electrolytic/Photolytic Decomposition (AgCl → Ag + Cl₂)',
          'Single Displacement (Fe + CuSO₄) & Double Displacement precipitation (BaSO₄)',
          'Redox (Oxidation = +O/-H; Reduction = +H/-O), Corrosion & Rancidity',
        ],
      },
      {
        id: 'c10-sci-2',
        title: 'Ch 2 (Chem): Acids, Bases & Salts (pH Scale & Chlor-Alkali)',
        subtitle: 'pH 0–14 (neutral 7), HCl/NaOH ions, Baking Soda, Washing Soda & POP',
        topicContext:
          'Class 10 Board Science Chapter 2 analyzing pH scale biology and industrial salt preparations.',
        keyTopics: [
          'Acid + Metal → Salt + H₂; Acid + Carbonate → Salt + CO₂ + H₂O',
          'pH scale (0–14): Acid < 7, Pure Water = 7, Base > 7; Tooth decay pH < 5.5',
          'Chlor-Alkali process: 2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂',
          'Bleaching powder (CaOCl₂), Baking soda (NaHCO₃), Washing soda & Plaster of Paris',
        ],
      },
      {
        id: 'c10-sci-3',
        title: 'Ch 3 (Chem): Metals, Non-Metals, Ionic Bonds & Metallurgy',
        subtitle: 'Amphoteric oxides, Reactivity series, Electron-dot structures & Refining',
        topicContext:
          'Class 10 Board Science Chapter 3 exploring reactivity, ionic bonding & ore extraction.',
        keyTopics: [
          'Amphoteric oxides (Al₂O₃, ZnO) reacting with both acids and bases',
          'Reactivity Series (K > Na > Ca > Mg > Al > Zn > Fe > Cu > Ag > Au)',
          'Ionic compounds (high MP, conduct when molten/aqueous) via electron transfer',
          'Roasting (sulphide ores) vs Calcination (carbonate ores), Thermit welding & Refining',
        ],
      },
      {
        id: 'c10-sci-4',
        title: 'Ch 4 (Chem): Carbon & Its Compounds',
        subtitle: 'Catenation, Tetravalency, Homologous series, Functional groups & Soaps',
        topicContext:
          'Class 10 Board Science Chapter 4 mastering organic bonding, IUPAC naming & esters/soaps.',
        keyTopics: [
          'Covalent bonding, catenation & tetravalency; saturated alkanes vs alkenes/alkynes',
          'Homologous series (differ by -CH₂-, 14 u) & functional groups (-OH, -CHO, >C=O, -COOH)',
          'Combustion, Oxidation (alkaline KMnO₄), Addition (hydrogenation) & Substitution',
          'Ethanol & Ethanoic acid esterification vs Soap micelle cleansing action',
        ],
      },
      {
        id: 'c10-sci-5',
        title: 'Ch 5 (Bio): Life Processes — Nutrition, Respiration, Heart & Nephron',
        subtitle: 'Autotrophic starch/chloroplast, ATP pathways, Double Circulation & Excretion',
        topicContext:
          'Class 10 Board Science Chapter 5 detailing human physiology and plant vascular transport.',
        keyTopics: [
          'Photosynthesis light/dark steps, stomata guard cells & human enzymatic digestion',
          'Pyruvate pathways: Yeast ethanol, Muscle lactic acid, Mitochondria (38 ATP)',
          'Human 4-chambered Heart Double Circulation (Pulmonary veins bring O₂ blood)',
          'Nephron ultrafiltration & selective reabsorption + Plant Xylem transpiration pull',
        ],
      },
      {
        id: 'c10-sci-6',
        title: 'Ch 6 (Bio): Control & Coordination (Nervous & Hormones)',
        subtitle: 'Neuron synapse, reflex arc, Fore/Mid/Hind brain, Auxins & Endocrine glands',
        topicContext:
          'Class 10 Board Science Chapter 6 covering animal neural reflexes and plant/human hormones.',
        keyTopics: [
          'Neuron structure (dendrite → cell body → axon → chemical synapse)',
          'Spinal cord Reflex Arc fast protective pathway',
          'Brain divisions: Cerebrum (forebrain), Midbrain, Cerebellum/Pons/Medulla (hindbrain)',
          'Plant Auxin phototropism/Abscisic acid & Human Insulin, Thyroxine, Adrenaline',
        ],
      },
      {
        id: 'c10-sci-7',
        title: 'Ch 7 (Bio): How Do Organisms Reproduce?',
        subtitle: 'Fission, fragmentation, tissue culture, flower double fertilization & STDs',
        topicContext:
          'Class 10 Board Science Chapter 7 comparing DNA copying, asexual & human sexual reproduction.',
        keyTopics: [
          'Fission (Amoeba/Leishmania), Regeneration (Planaria), Budding (Hydra), Spore (Rhizopus)',
          'Flower pollination, pollen tube growth & seed/fruit formation',
          'Human reproductive organs, placenta nutrition & menstrual cycle',
          'Reproductive health, barrier/hormonal/IUCD/surgical contraception methods',
        ],
      },
      {
        id: 'c10-sci-8',
        title: 'Ch 8 (Bio): Heredity & Sex Determination',
        subtitle: 'Mendel’s Monohybrid (3:1) & Dihybrid (9:3:3:1) crosses + XX/XY genetics',
        topicContext:
          'Class 10 Board Science Chapter 8 proving trait inheritance and chromosome sex determination.',
        keyTopics: [
          'Dominant vs Recessive alleles; Genotype vs Phenotype in pea plants',
          'Monohybrid cross F₂ ratio: Phenotypic 3:1, Genotypic 1:2:1',
          'Dihybrid cross (Law of Independent Assortment) F₂ ratio = 9 : 3 : 3 : 1',
          'Human sex determination: Mother (XX) contributes X; Father (XY) determines boy/girl',
        ],
      },
      {
        id: 'c10-sci-9',
        title: 'Ch 9 (Physics): Light — Reflection, Refraction & Mirror/Lens Formulae',
        subtitle: 'Ray diagrams, 1/f = 1/v + 1/u, 1/f = 1/v - 1/u, Snell’s law & Power P = 1/f(m)',
        topicContext:
          'Class 10 Board Science Chapter 9 mastering New Cartesian Sign Convention and numerical optics.',
        keyTopics: [
          'Concave/Convex mirror ray diagrams and Mirror Formula 1/f = 1/v + 1/u, m = -v/u',
          'Snell’s Law of Refraction n = sin i / sin r and absolute refractive index n = c/v',
          'Convex/Concave lens ray diagrams and Lens Formula 1/f = 1/v - 1/u, m = v/u',
          'Power of lens P = 1/f(in metres) measured in Dioptres (D); combination P = P₁ + P₂',
        ],
      },
      {
        id: 'c10-sci-10',
        title: 'Ch 10 (Physics): The Human Eye & the Colourful World',
        subtitle: 'Accommodation, Myopia/Hypermetropia correction, Prism & Rayleigh Scattering',
        topicContext:
          'Class 10 Board Science Chapter 10 explaining vision defects and atmospheric light effects.',
        keyTopics: [
          'Power of accommodation (25 cm near point to ∞) controlled by ciliary muscles',
          'Myopia (concave lens correction) vs Hypermetropia (convex lens) vs Presbyopia',
          'Prism refraction & Newton’s dispersion/recombination of VIBGYOR',
          'Atmospheric refraction (twinkling stars, early sunrise) & blue sky Rayleigh scattering',
        ],
      },
      {
        id: 'c10-sci-11',
        title: 'Ch 11 (Physics): Electricity — Ohm’s Law, Circuits & Power',
        subtitle: 'I = Q/t, V = IR, Resistivity ρl/A, Series/Parallel Resistors (6Ω||3Ω=2Ω) & H = I²Rt',
        topicContext:
          'Class 10 Board Science Chapter 11 mastering circuit calculations, resistance & electric heating.',
        keyTopics: [
          'Current I = Q/t (Ampere), Potential V = W/Q (Volt) & Ohm’s Law V = I × R',
          'Resistance R = ρl/A depends on length, area, material & temperature',
          'Series R_s = R₁ + R₂ vs Parallel 1/R_p = 1/R₁ + 1/R₂ (e.g. 6Ω || 3Ω = 2Ω)',
          'Joule’s Heating Law H = I²Rt & Electric Power P = VI = I²R = V²/R',
        ],
      },
      {
        id: 'c10-sci-12',
        title: 'Ch 12 (Physics): Magnetic Effects of Electric Current',
        subtitle: 'Right-Hand Thumb Rule, Solenoid electromagnet, Fleming’s Left-Hand Rule & Domestic Fuse',
        topicContext:
          'Class 10 Board Science Chapter 12 exploring electromagnetism, motor forces & home safety.',
        keyTopics: [
          'Magnetic field lines never intersect; Maxwell’s Right-Hand Thumb Rule',
          'Current-carrying Solenoid acts like a bar magnet with uniform internal field',
          'Fleming’s Left-Hand Rule: Force on current-carrying conductor (F = BIL)',
          'AC vs DC, 220V/50Hz domestic live (red), neutral (black), earth (green) & fuse/MCB',
        ],
      },
      {
        id: 'c10-sci-13',
        title: 'Ch 13 (Bio/Env): Our Environment (Food Webs, 10% Law & Ozone)',
        subtitle: 'Biodegradable waste, trophic levels, 10% energy flow, biomagnification & CFCs',
        topicContext:
          'Class 10 Board Science Chapter 13 concluding with ecosystem energetics and ozone protection.',
        keyTopics: [
          'Biotic & abiotic ecosystem components; Producers, Consumers & Decomposers',
          'Unidirectional 10% Energy Law across trophic levels (why chains stay 3–4 steps)',
          'Biological magnification of non-biodegradable pesticides like DDT up food chains',
          'Stratospheric Ozone (O₃) shielding UV rays & 1987 Montreal Protocol CFC phaseout',
        ],
      },
    ],
  },
  {
    courseId: 'class-10-english',
    gradeLevel: 'class-10',
    title: 'Class 10 English: Board Grammar, Formal Letters & Analytical Writing',
    track: 'Class 10 English (Board Exam)',
    description:
      'All Class 10 CBSE English modules: Board Integrated Grammar, Formal Letters (Editor/Complaint/Order), Analytical Paragraphs, Unseen Case Passages & Literature.',
    subjectKind: 'language',
    modules: [
      {
        id: 'c10-eng-1',
        title: 'Ch 1: Board Grammar Synthesis (Tenses, Modals, Concord, Reporting)',
        subtitle: 'Mastering CBSE Section-B gap filling, editing & dialogue narration',
        topicContext:
          'Class 10 Board English Chapter 1 drilling every tested CBSE grammar rule.',
        keyTopics: [
          'Determiners, Tense sequence & Modal probability nuances in context',
          'Subject-verb agreement traps (each of, neither, number of vs a number of)',
          'Reported speech conversion across statements, questions & commands',
          'High-accuracy error correction and omission techniques',
        ],
      },
      {
        id: 'c10-eng-2',
        title: 'Ch 2: Formal Letters (Editor, Complaint, Enquiry & Placing Orders)',
        subtitle: 'Standard CBSE block format, crisp 120-word body & formal register',
        topicContext:
          'Class 10 Board English Chapter 2 mastering all four CBSE formal letter categories.',
        keyTopics: [
          'Letter to the Editor highlighting civic/social issues constructively',
          'Complaint letters (defective product warranty) & Course/Tour Enquiry letters',
          'Placing Order letters with neatly formatted itemized tables',
          'Avoiding informal contractions and hitting all marking-scheme criteria',
        ],
      },
      {
        id: 'c10-eng-3',
        title: 'Ch 3: Analytical Paragraph Writing from Charts & Data',
        subtitle: 'Synthesizing pie charts, bar graphs, line trends & SWOT cues in 100–120 words',
        topicContext:
          'Class 10 Board English Chapter 3 turning quantitative visuals into objective prose.',
        keyTopics: [
          'Three-part structure: Opening overview, comparative data analysis, closing takeaway',
          'Using contrast & trend vocabulary (surged, declined steadily, whereas, accounted for)',
          'Evaluating pros/cons cleanly in SWOT-based analytical prompts',
          'Staying strictly objective without adding invented statistics',
        ],
      },
      {
        id: 'c10-eng-4',
        title: 'Ch 4: Unseen Discursive & Case-Based Comprehension',
        subtitle: 'Inference, assertion-reason, tone analysis & precise vocabulary in Section A',
        topicContext:
          'Class 10 Board English Chapter 4 maximizing Section A reading marks with structured skimming.',
        keyTopics: [
          'Discursive passages: thesis, counter-argument & author attitude analysis',
          'Case-based factual passages with tables, surveys & percentages',
          'Solving 40-word inference questions directly anchored in passage text',
          'Identifying exact synonyms/antonyms strictly by paragraph cues',
        ],
      },
      {
        id: 'c10-eng-5',
        title: 'Ch 5: Literature Extract Analysis & Long Answer Structuring',
        subtitle: 'First Flight / Footprints character arcs, irony, poetic imagery & PEEL answers',
        topicContext:
          'Class 10 Board English Chapter 5 organizing high-scoring 40-word & 120-word literature responses.',
        keyTopics: [
          'Tackling unseen-style RTC (Reference to Context) prose & poem extracts',
          'Poetic devices across board syllabus: metaphor, alliteration, symbolism, paradox, oxymoron',
          'PEEL (Point–Evidence–Explain–Link) structure for 6-mark comparative answers',
          'Diary/speech-style extrapolated literature responses cleanly framed',
        ],
      },
    ],
  },
  {
    courseId: 'class-10-hindi',
    gradeLevel: 'class-10',
    title: 'Class 10 Hindi: वाक्य भेद, वाच्य, पद-परिचय, अलंकार व बोर्ड लेखन',
    track: 'Class 10 Hindi Course A/B (Board Exam)',
    description:
      'कक्षा 10 बोर्ड हिंदी के सभी मुख्य अध्याय: रचनानुसार वाक्य भेद, वाच्य व परिवर्तन, पद-परिचय, अलंकार, अपठित बोध और अनुच्छेद/पत्र/स्ववृत्त/ईमेल/विज्ञापन।',
    subjectKind: 'language',
    modules: [
      {
        id: 'c10-hin-1',
        title: 'पाठ 1: रचना के आधार पर वाक्य भेद व रूपांतरण',
        subtitle: 'सरल, संयुक्त व मिश्र वाक्य (संज्ञा, विशेषण, क्रिया-विशेषण उपवाक्य)',
        topicContext:
          'कक्षा 10 बोर्ड हिंदी व्याकरण पाठ 1 वाक्य के तीनों भेदों व आश्रित उपवाक्य पहचान पर आधारित।',
        keyTopics: [
          'सरल वाक्य (एक मुख्य क्रिया) vs संयुक्त वाक्य (समानाधिकरण योजक: और, किंतु, इसलिए)',
          'मिश्र वाक्य (प्रधान + आश्रित उपवाक्य: कि, जो-सो, जब-तब, क्योंकि)',
          'आश्रित उपवाक्य के 3 प्रकार: संज्ञा ("कि"), विशेषण ("जो-जिसे"), क्रिया-विशेषण ("जब/जहाँ/जैसे")',
          'सरल ↔ संयुक्त ↔ मिश्र वाक्य में अर्थ सुरक्षित रखते हुए रूपांतरण',
        ],
      },
      {
        id: 'c10-hin-2',
        title: 'पाठ 2: वाच्य (कर्तृवाच्य, कर्मवाच्य, भाववाच्य व परिवर्तन)',
        subtitle: 'वाच्य के तीनों भेद, "से / के द्वारा" प्रयोग व अकर्मक-सकर्मक नियम',
        topicContext:
          'कक्षा 10 बोर्ड हिंदी व्याकरण पाठ 2 वाच्य पहचान और सटीक परिवर्तन नियमों पर केंद्रित।',
        keyTopics: [
          'कर्तृवाच्य: कर्ता प्रधान; सकर्मक व अकर्मक दोनों क्रियाएँ संभव',
          'कर्मवाच्य: कर्म प्रधान, केवल सकर्मक क्रिया ("द्वारा/से" + जा धातु सहायक)',
          'भाववाच्य: अकर्मक क्रिया, सदैव अन्य पुरुष पुल्लिंग एकवचन ("मुझसे चला नहीं जाता")',
          'बोर्ड परीक्षा के वाच्य परिवर्तन नियमों का गहन अभ्यास',
        ],
      },
      {
        id: 'c10-hin-3',
        title: 'पाठ 3: पद-परिचय (संज्ञा, सर्वनाम, विशेषण, क्रिया व अव्यय)',
        subtitle: 'वाक्य में प्रयुक्त रेखांकित पद का पूर्ण व्याकरणिक परिचय लिखना',
        topicContext:
          'कक्षा 10 बोर्ड हिंदी व्याकरण पाठ 3 में किसी भी रेखांकित पद का सटीक परिचय देने की विधि।',
        keyTopics: [
          'पद (वाक्य में प्रयुक्त शब्द) का संज्ञा/सर्वनाम/विशेषण भेद, लिंग, वचन और कारक बताना',
          'क्रिया पद परिचय: भेद (सकर्मक/अकर्मक), काल, वाच्य, लिंग व वचन',
          'अव्यय पद परिचय: क्रिया-विशेषण/समुच्चयबोधक/संबंधबोधक भेद व संबद्ध पद',
          'एक ही शब्द ("अच्छा", "वह", "एक") के अलग-अलग संदर्भों में पद-परिचय भेद',
        ],
      },
      {
        id: 'c10-hin-4',
        title: 'पाठ 4: अलंकार (श्लेष, उत्प्रेक्षा, अतिशयोक्ति, मानवीकरण) व अपठित बोध',
        subtitle: 'बोर्ड पाठ्यक्रम के प्रमुख अलंकार तथा अपठित गद्यांश-काव्यांश अभ्यास',
        topicContext:
          'कक्षा 10 हिंदी अलंकार व पठन कौशल पाठ।',
        keyTopics: [
          'श्लेष अलंकार (रहिमन पानी राखिए / सुबरन को ढूँढत फिरत)',
          'उत्प्रेक्षा (सोहत ओढ़े पीत पट, मनहुँ नीलमणि शैल पर) व अतिशयोक्ति',
          'मानवीकरण अलंकार (मेघ आए / प्रकृति का मानवीय चित्रण)',
          'अपठित गद्यांश व काव्यांश के बहुविकल्पीय एवं लघु उत्तर अभ्यास',
        ],
      },
      {
        id: 'c10-hin-5',
        title: 'पाठ 5: अनुच्छेद, औपचारिक पत्र, स्ववृत्त (Bio-data), ईमेल व संदेश',
        subtitle: 'सभी बोर्ड लेखन प्रारूपों (120-शब्द अनुच्छेद, 80-शब्द ईमेल/स्ववृत्त) का अभ्यास',
        topicContext:
          'कक्षा 10 बोर्ड हिंदी लेखन खंड (Section D) की संपूर्ण तैयारी।',
        keyTopics: [
          '120 शब्दों का अनुच्छेद लेखन (संकेत बिंदुओं का संतुलित विस्तार)',
          'औपचारिक व अनौपचारिक पत्र + प्रधानाचार्य/संपादक/बैंक प्रबंधक प्रारूप',
          'नौकरी हेतु स्ववृत्त (Bio-data / Resume) अथवा औपचारिक ईमेल लेखन',
          '40 शब्दों का विज्ञापन व शुभकामना/शोक संदेश लेखन (बॉक्स प्रारूप में)',
        ],
      },
    ],
  },
  {
    courseId: 'class-10-social',
    gradeLevel: 'class-10',
    title: 'Class 10 Social Science: Complete NCERT Board Syllabus (Hist, Geo, Civ, Eco)',
    track: 'Class 10 Social Science (Board Exam)',
    description:
      'Every Class 10 NCERT SST unit: Nationalism in Europe & India, Global World & Print, Resources/Forests/Water, Agriculture/Minerals, Industries, Power Sharing/Federalism, Parties, Democracy, Development/Sectors, Money & Globalisation.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c10-soc-1',
        title: 'Ch 1 (History): Rise of Nationalism in Europe (1848–1871)',
        subtitle: 'Frederic Sorrieu, Napoleonic Code, Mazzini, Cavour, Bismarck & Allegories',
        topicContext:
          'Class 10 History Chapter 1 tracing nation-state formation across France, Italy, Germany & Balkans.',
        keyTopics: [
          'Napoleonic Civil Code (1804), Treaty of Vienna (1815) & Zollverein customs union',
          '1848 Revolutions of Liberals & Frankfurt Parliament failure',
          'Unification of Italy (Mazzini, Cavour, Garibaldi) & Germany (Bismarck)',
          'Marianne & Germania female allegories + Balkan nationalist tensions leading to 1914',
        ],
      },
      {
        id: 'c10-soc-2',
        title: 'Ch 2 (History): Nationalism in India (1915–1947)',
        subtitle: 'Satyagraha, Rowlatt/Jallianwala, NCM, Dandi March, Poona Pact & Collective Belonging',
        topicContext:
          'Class 10 History Chapter 2 mastering Gandhian mass movements and Indian national unity.',
        keyTopics: [
          'Champaran, Kheda, Ahmedabad Satyagrahas; Rowlatt Act & Jallianwala Bagh (1919)',
          'Non-Cooperation & Khilafat (1921): towns, Awadh peasants, Gudem Hills & Chauri Chaura',
          'Civil Disobedience (1930 Dandi Salt March), Gandhi-Irwin Pact & Poona Pact (1932)',
          'Cultural unity: Bharat Mata, Vande Mataram, tricolour flags & folk revival',
        ],
      },
      {
        id: 'c10-soc-3',
        title: 'Ch 3 (History): Making of a Global World & Print Culture',
        subtitle: 'Silk Routes, Columbian exchange, Gutenberg press & Indian print social reform',
        topicContext:
          'Class 10 History Chapters 3 & 5 examining early globalization and the print revolution.',
        keyTopics: [
          'Pre-modern Silk Routes, food travels (potato/maize) & smallpox biological conquest',
          'Gutenberg printing press (1448), Protestant Reformation & reading mania',
          '19th-century Indian print: Raja Rammohan Roy, Ambedkar, Phule & Rashsundari Debi',
          'Vernacular Press Act (1878) and newspapers driving nationalist awareness',
        ],
      },
      {
        id: 'c10-soc-4',
        title: 'Ch 4 (Geography): Resources, Forests, Wildlife & Water',
        subtitle: 'Rio Agenda 21, Soil classes, Project Tiger & Multi-purpose Dams vs Rainwater Harvesting',
        topicContext:
          'Class 10 Geography Chapters 1–3 covering sustainable resource planning, biodiversity & water.',
        keyTopics: [
          'Resource planning steps, land degradation causes & soil conservation',
          'Six Indian soil types: Alluvial (Khadar/Bangar), Black Regur, Red/Yellow, Laterite, Arid, Forest',
          'Reserved/Protected forests, Chipko, Beej Bachao Andolan & Project Tiger',
          'Dams ("Temples of Modern India") pros/cons vs traditional rainwater harvesting (khadins, rooftop)',
        ],
      },
      {
        id: 'c10-soc-5',
        title: 'Ch 5 (Geography): Agriculture, Minerals & Energy Resources',
        subtitle: 'Rabi/Kharif/Zaid, Rice/Wheat/Millets/Tea, Iron/Coal/Petroleum & Solar/Wind',
        topicContext:
          'Class 10 Geography Chapters 4–5 mapping crops, mineral belts & clean energy transitions.',
        keyTopics: [
          'Cropping seasons (Rabi, Kharif, Zaid) & conditions for rice, wheat, pulses, sugarcane, cotton',
          'Technological/Institutional reforms: MSP, KCC, crop insurance, Bhoodan–Gramdan',
          'Ferrous/non-ferrous minerals (Bailadila iron, Khetri copper, Koraput bauxite) & hazards',
          'Conventional coal/oil/natural gas vs Non-conventional solar, wind, biogas & geothermal',
        ],
      },
      {
        id: 'c10-soc-6',
        title: 'Ch 6 (Geography): Manufacturing Industries & Lifelines of Economy',
        subtitle: 'Agro/mineral industries, IT/Electronics, NTPC pollution control & Golden Quadrilateral',
        topicContext:
          'Class 10 Geography Chapters 6–7 analyzing industrial growth, environmental control & transport.',
        keyTopics: [
          'Classification of industries (agro, mineral, basic, consumer, public/joint/cooperative)',
          'Cotton textiles, Jute, Sugar, Iron & Steel (Chotanagpur), Aluminium & Bengaluru IT',
          'Controlling industrial air/water/thermal pollution via ETPs and electrostatic precipitators',
          'Major roadways, railways, pipelines, waterways & 12 major seaports',
        ],
      },
      {
        id: 'c10-soc-7',
        title: 'Ch 7 (Pol Sci): Power Sharing & Federalism in India',
        subtitle: 'Belgium accommodation vs Sri Lanka majoritarianism; Union/State/Concurrent Lists & 1992',
        topicContext:
          'Class 10 Civics Chapters 1–2 examining horizontal/vertical power sharing and linguistic states.',
        keyTopics: [
          'Prudential vs Moral reasons for power sharing (Belgium vs Sri Lanka Sinhala Act 1956)',
          'Horizontal sharing (Legislature–Executive–Judiciary) & Vertical Federation',
          'Three Constitutional Lists (Union, State, Concurrent) & Residuary powers',
          'Linguistic states, 22 Scheduled Languages & 1992 Panchayati Raj Decentralisation (1/3 women seats)',
        ],
      },
      {
        id: 'c10-soc-8',
        title: 'Ch 8 (Pol Sci): Gender-Religion-Caste, Political Parties & Outcomes',
        subtitle: '33% Nari Shakti quota, Secularism, Party reforms & Democratic accountability',
        topicContext:
          'Class 10 Civics Chapters 3–5 evaluating social representation, party systems & outcomes.',
        keyTopics: [
          'Gender division, equal wages, Women’s Reservation Act & caste-politics dynamics',
          'Constitutional Secularism safeguarding freedom of religion for all',
          'Party functions, National vs State party criteria & challenges (dynasty, money)',
          'Democratic outcomes: accountable/legitimate government, dignity & accommodation of diversity',
        ],
      },
      {
        id: 'c10-soc-9',
        title: 'Ch 9 (Economics): Development & Sectors of the Indian Economy',
        subtitle: 'Per Capita Income vs UNDP HDI, Sustainability & Primary/Secondary/Tertiary GDP',
        topicContext:
          'Class 10 Economics Chapters 1–2 measuring human development and sector employment shifts.',
        keyTopics: [
          'World Bank Per Capita Income vs UNDP HDI (Income + Literacy/Schooling + Life Expectancy)',
          'Public facilities (BMI, IMR, Net Attendance Ratio) & sustainable groundwater use',
          'Primary, Secondary & Tertiary GDP share vs disguised agricultural employment',
          'Organised vs Unorganised worker protection & MGNREGA 2005 job creation',
        ],
      },
      {
        id: 'c10-soc-10',
        title: 'Ch 10 (Economics): Money, Credit & Self-Help Groups (SHGs)',
        subtitle: 'Double coincidence → fiat currency, RBI, Formal vs Informal debt & SHGs',
        topicContext:
          'Class 10 Economics Chapter 3 contrasting bank credit with exploitative informal moneylenders.',
        keyTopics: [
          'Money eliminates double coincidence of wants; RBI issues currency & supervises banks',
          'Demand deposits, cheques & how banks intermediate between savers and borrowers',
          'Terms of credit: interest rate, collateral, documentation & mode of repayment',
          'Why formal cooperative/bank credit & women’s SHGs prevent rural debt traps',
        ],
      },
      {
        id: 'c10-soc-11',
        title: 'Ch 11 (Economics): Globalisation & the Indian Economy',
        subtitle: 'MNC production networks, Trade barriers, WTO liberalisation & Consumer rights',
        topicContext:
          'Class 10 Economics Chapter 4 analyzing multinational supply chains, 1991 reforms & fair trade.',
        keyTopics: [
          'How MNCs integrate production across countries via JVs, acquisitions & outsourcing',
          'Trade barriers (tariffs/quotas) vs 1991 Indian Liberalisation & WTO rules',
          'Impact of IT/telecom technology on global trade & skilled Indian jobs',
          'Struggle for Fair Globalisation protecting small domestic producers and workers',
        ],
      },
    ],
  },
  {
    courseId: 'class-10-cs',
    gradeLevel: 'class-10',
    title: 'Class 10 Computer Science: Web HTML5/CSS, Python, SQL & Cyber Security',
    track: 'Class 10 Computer Applications & IT',
    description:
      'All Class 10 CS modules: Web Architecture & HTML5/CSS3, Modular Python & Recursion, Relational SQL (JOIN/GROUP BY), Software Engineering & Cyber Ethics.',
    subjectKind: 'social',
    modules: [
      {
        id: 'c10-cs-1',
        title: 'Ch 1: Web Foundations (HTTP/DNS, HTML5 Forms & CSS Flexbox/Grid)',
        subtitle: 'Client-server protocols, semantic HTML5 inputs & responsive CSS layouts',
        topicContext:
          'Class 10 Computer Science Chapter 1 building responsive, accessible web interfaces.',
        keyTopics: [
          'DNS resolution, HTTP vs HTTPS request/response status codes (200, 401, 404)',
          'HTML5 semantic tags (<header>, <main>, <article>, <footer>) & validated <form> inputs',
          'CSS Flexbox & Grid responsive multi-column layout patterns',
          'Web accessibility basics: alt text, keyboard focus & high-contrast typography',
        ],
      },
      {
        id: 'c10-cs-2',
        title: 'Ch 2: Modular Python Programming & Problem Solving',
        subtitle: 'Recursion base cases, sorting/searching, CSV parsing & algorithm complexity',
        topicContext:
          'Class 10 CS Chapter 2 advancing algorithmic Python coding and modular design.',
        keyTopics: [
          'Designing recursive functions cleanly with base case + recursive step',
          'Implementing Linear & Binary Search and Selection/Bubble Sort in Python',
          'Reading/writing structured CSV files and dictionary aggregation',
          'Evaluating time steps (O(n) vs O(log n) intuition)',
        ],
      },
      {
        id: 'c10-cs-3',
        title: 'Ch 3: Relational Databases & SQL (JOIN, GROUP BY & Constraints)',
        subtitle: 'DDL CREATE/ALTER, DML INSERT/UPDATE & aggregate GROUP BY / HAVING / JOIN',
        topicContext:
          'Class 10 CS Chapter 3 mastering relational SQL queries across multiple linked tables.',
        keyTopics: [
          'SQL DDL (CREATE TABLE, NOT NULL, PRIMARY KEY, FOREIGN KEY, UNIQUE)',
          'DML queries: INSERT INTO, UPDATE ... SET, DELETE FROM ... WHERE',
          'Aggregate grouping with GROUP BY, HAVING, COUNT, SUM, AVG',
          'Combining normalized Student & Course tables cleanly with INNER JOIN',
        ],
      },
      {
        id: 'c10-cs-4',
        title: 'Ch 4: Software Testing, Version Control & Cloud Computing',
        subtitle: 'Unit tests, Git commits/branches, IaaS/PaaS/SaaS & deployment reliability',
        topicContext:
          'Class 10 CS Chapter 4 introducing real-world engineering workflows and cloud models.',
        keyTopics: [
          'Why automated unit & boundary tests catch regressions early',
          'Version control basics: repositories, commits, branches & code reviews',
          'Cloud computing service models: IaaS, PaaS, and SaaS with everyday examples',
          'Client-side UI vs server-side API validation principles',
        ],
      },
      {
        id: 'c10-cs-5',
        title: 'Ch 5: Cyber Ethics, E-Commerce & Digital India Governance',
        subtitle: 'IT Act awareness, encryption, netiquette, open-source licenses & e-governance',
        topicContext:
          'Class 10 CS Chapter 5 unifying digital law, secure payments, and ethical citizenship.',
        keyTopics: [
          'Protecting privacy, preventing cyberbullying/plagiarism & understanding IT Act',
          'How TLS, OTPs & UPI authentication keep digital payments secure',
          'Proprietary vs Open-Source licenses (MIT, GPL) & creative attribution',
          'Digital India e-governance portals (DigiLocker, UMANG, UPI) serving citizens',
        ],
      },
    ],
  },
];
