import {
  AssessmentQuestionItem,
  CourseLesson,
  CourseRecord,
  LectureLanguageMode,
} from '../types/course';
import { SUBJECT_VIDEO_URLS } from './subjectCourseTypes';

export type AdultSceneKey =
  | 'body_heart'
  | 'body_digestion'
  | 'body_breathing'
  | 'body_brain'
  | 'body_immunity'
  | 'kitchen_heat'
  | 'kitchen_acid_base'
  | 'kitchen_soap'
  | 'kitchen_ferment'
  | 'kitchen_nutrition'
  | 'tech_electricity'
  | 'tech_cooling'
  | 'tech_wireless'
  | 'tech_motor'
  | 'tech_solar'
  | 'nature_rain'
  | 'nature_seasons'
  | 'nature_lightning'
  | 'nature_plants'
  | 'nature_space';

export interface BilingualText {
  hi: string;
  hinglish: string;
}

export interface AdultQuickQuizQuestion {
  id: string;
  prompt: BilingualText;
  options: { hi: string[]; hinglish: string[] };
  correctIndex: number;
  explanation: BilingualText;
}

export interface AdultScienceModuleMeta {
  id: string;
  courseId: string;
  order: number;
  sceneKey: AdultSceneKey;
  title: BilingualText;
  subtitle: BilingualText;
  dailyQuestion: BilingualText;
  analogy: BilingualText;
  characterBubble: BilingualText;
  simpleTakeaways: { hi: string[]; hinglish: string[] };
  steps: { hi: string[]; hinglish: string[] };
  myth: BilingualText;
  truth: BilingualText;
  everydayTip: BilingualText;
  quickQuiz: AdultQuickQuizQuestion[];
  moduleTest: Array<{
    id: string;
    prompt: BilingualText;
    options: { hi: string[]; hinglish: string[] };
    correctIndex: number;
  }>;
}

export const ADULT_SCIENCE_COURSES: CourseRecord[] = [
  {
    courseId: 'adult-sci-body',
    title: 'हमारा शरीर और सेहत (Simple Body & Health Science)',
    track: 'Adult Simple Science · Hindi / Hinglish',
    gradeLevel: 'adult-science',
    description:
      'दिल, पेट, साँस, नींद और इम्यूनिटी कैसे काम करते हैं—बिना किसी कठिन शब्द के, कार्टून कहानी और रोज़मर्रा के उदाहरणों के साथ।',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'adult-sci-kitchen',
    title: 'रसोई और घर का आसान विज्ञान (Kitchen & Home Chemistry)',
    track: 'Adult Simple Science · Hindi / Hinglish',
    gradeLevel: 'adult-science',
    description:
      'प्रेशर कुकर, नींबू और बेकिंग सोडा, साबुन की सफाई, दूध से दही जमना और खाने के पोषण का सरल सच।',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'adult-sci-tech',
    title: 'बिजली, मोबाइल और घर की मशीनें (Electricity & Gadgets)',
    track: 'Adult Simple Science · Hindi / Hinglish',
    gradeLevel: 'adult-science',
    description:
      'बिजली, वोल्टेज, MCB सुरक्षा, फ्रिज-AC की ठंडक, Wi-Fi सिग्नल, मोटर और सोलर पैनल को पानी की पाइप और चुंबक जैसे आसान उदाहरणों से समझें।',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
  {
    courseId: 'adult-sci-nature',
    title: 'प्रकृति, मौसम और अंतरिक्ष (Nature, Weather & Space)',
    track: 'Adult Simple Science · Hindi / Hinglish',
    gradeLevel: 'adult-science',
    description:
      'बादल-बारिश, दिन-रात और मौसम, आकाशीय बिजली से बचाव, पेड़ हवा कैसे साफ करते हैं और चाँद-सूरज का खेल।',
    price: 0,
    currency: 'INR',
    isPublished: true,
    isDefault: true,
  },
];

export const ADULT_SCIENCE_MODULE_META: AdultScienceModuleMeta[] = [
  // ======================== 1. BODY & HEALTH ========================
  {
    id: 'adult-body-1',
    courseId: 'adult-sci-body',
    order: 1,
    sceneKey: 'body_heart',
    title: {
      hi: 'दिल और ब्लड प्रेशर का आसान सच',
      hinglish: 'Dil aur Blood Pressure ka Aasan Sach',
    },
    subtitle: {
      hi: 'दिल घर की पानी की मोटर की तरह पूरे शरीर में खून कैसे पहुंचाता है',
      hinglish: 'Dil ghar ki water motor ki tarah poore body mein khoon kaise pahunchata hai',
    },
    dailyQuestion: {
      hi: 'हमारा दिल बिना थके 24 घंटे पंप कैसे करता है और BP बढ़ने का मतलब क्या है?',
      hinglish: 'Hamara dil bina thake 24 ghante pump kaise karta hai aur BP badhne ka matlab kya hai?',
    },
    analogy: {
      hi: 'जैसे घर की मोटर पाइप के ज़रिए छत तक पानी भेजती है, वैसे दिल नसों के ज़रिए हर अंग तक खून भेजता है।',
      hinglish: 'Jaise ghar ki motor pipe se chhat tak paani bhejti hai, waise dil nason se har hisse tak khoon bhejta hai.',
    },
    characterBubble: {
      hi: 'दिल कोई भावनाओं का बॉक्स नहीं, एक मज़बूत मांस का पंप है!',
      hinglish: 'Dil koi magic box nahi, ek strong muscle pump hai!',
    },
    simpleTakeaways: {
      hi: [
        'दिल एक मिनट में करीब 72 बार धड़ककर ताज़ा ऑक्सीजन वाला खून भेजता है।',
        'नसें लचीली पाइप जैसी होती हैं—उनमें दबाव बढ़ने को ही हाई BP कहते हैं।',
        'सैर, कम नमक और शांत मन से दिल के पंप पर बोझ कम रहता है।',
      ],
      hinglish: [
        'Dil ek minute mein lagbhag 72 baar dhadak kar fresh oxygen wala blood bhejta hai.',
        'Nasein flexible pipe jaisi hoti hain—inmein pressure badhne ko High BP kehte hain.',
        'Roz walk, kam namak aur relax rehne se dil par load kam padta hai.',
      ],
    },
    steps: {
      hi: [
        '1. पहले गंदा (कम ऑक्सीजन वाला) खून शरीर से दिल के दाएं हिस्से में आता है।',
        '2. दिल इसे फेफड़ों में भेजता है जहाँ खून में ताज़ी हवा (ऑक्सीजन) मिल जाती है।',
        '3. अब लाल ताज़ा खून बाएं हिस्से से तेज़ धक्के के साथ पूरे शरीर में जाता है।',
      ],
      hinglish: [
        '1. Pehle bina oxygen wala blood body se dil ke right side mein aata hai.',
        '2. Dil ise phephdon (lungs) mein bhejta hai jahan ismein fresh oxygen milti hai.',
        '3. Ab fresh laal blood left side se pump hokar sir se pair tak pahunchta hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: दिल बाईं तरफ पूरा किनारे पर होता है और सिर्फ चिंता करने से खराब होता है।',
      hinglish: 'Myth: Dil bilkul left side ke kone mein hota hai aur sirf tension se kharab hota hai.',
    },
    truth: {
      hi: 'सच: दिल सीने के बीचों-बीच थोड़ा बाईं ओर झुका होता है, और सही खान-पान व चलने से हमेशा मज़बूत रहता है।',
      hinglish: 'Truth: Dil chhati ke beech mein thoda left jhuka hota hai, aur daily walk + healthy food se fit rehta hai.',
    },
    everydayTip: {
      hi: 'रोज़ 20–30 मिनट तेज़ चलने से नसें खुली रहती हैं और दिल का पंप आराम से काम करता है।',
      hinglish: 'Roz 20-30 minute brisk walk karne se nasein khuli rehti hain aur dil aaram se kaam karta hai.',
    },
    quickQuiz: [
      {
        id: 'ab1-qq1',
        prompt: {
          hi: 'दिल की तुलना किस घर की चीज़ से सबसे सही बैठती है?',
          hinglish: 'Dil ki comparison ghar ki kis cheez se sabse sahi baithti hai?',
        },
        options: {
          hi: ['पानी की मोटर पंप', 'लकड़ी की अलमारी', 'शीशे का गिलास'],
          hinglish: ['Paani ki motor pump', 'Lakdi ki almari', 'Sheeshe ka glass'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'दिल लगातार दबाव बनाकर नसों (पाइप) में खून भेजता है, बिल्कुल पानी के पंप की तरह।',
          hinglish: 'Dil lagatar pressure banakar nason (pipes) mein blood bhejta hai, bilkul water pump ki tarah.',
        },
      },
      {
        id: 'ab1-qq2',
        prompt: {
          hi: 'खून को ताज़ी ऑक्सीजन कहाँ से मिलती है?',
          hinglish: 'Blood ko fresh oxygen kahan se milti hai?',
        },
        options: {
          hi: ['पेट से', 'फेफड़ों (Lungs) से', 'बालों से'],
          hinglish: ['Pet se', 'Phephdon (Lungs) se', 'Baalon se'],
        },
        correctIndex: 1,
        explanation: {
          hi: 'जब हम साँस लेते हैं, तो फेफड़े खून में ऑक्सीजन भर देते हैं।',
          hinglish: 'Jab hum saans lete hain, toh lungs blood mein oxygen bhar dete hain.',
        },
      },
      {
        id: 'ab1-qq3',
        prompt: {
          hi: 'हाई ब्लड प्रेशर (High BP) का सीधा मतलब क्या है?',
          hinglish: 'High Blood Pressure (BP) ka seedha matlab kya hai?',
        },
        options: {
          hi: ['नसों की दीवार पर खून का दबाव ज़्यादा होना', 'खून का रंग बदलना', 'दिल का सो जाना'],
          hinglish: ['Nason ki wall par blood ka pressure zyada hona', 'Blood ka colour badalna', 'Dil ka ruk jaana'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'जैसे संकीर्ण पाइप में पानी का प्रेशर बढ़ता है, वैसे नसों में दबाव बढ़ना हाई BP कहलाता है।',
          hinglish: 'Jaise patle pipe mein paani ka pressure badhta hai, waise nason mein pressure badhna High BP hai.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'ab1-mt1',
        prompt: {
          hi: 'हमारा दिल मुख्य रूप से किस काम के लिए बना है?',
          hinglish: 'Hamara dil main roop se kis kaam ke liye bana hai?',
        },
        options: {
          hi: ['नसों के ज़रिए पूरे शरीर में खून पंप करने के लिए', 'खाना चबाने के लिए', 'आँखों से देखने के लिए', 'हड्डियाँ जोड़ने के लिए'],
          hinglish: ['Nason ke zariye poore body mein blood pump karne ke liye', 'Khaana chabaane ke liye', 'Aankhon se dekhne ke liye', 'Haddiyan jodne ke liye'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab1-mt2',
        prompt: {
          hi: 'दिल एक मिनट में सामान्य रूप से लगभग कितनी बार धड़कता है?',
          hinglish: 'Normal haalat mein dil 1 minute mein lagbhag kitni baar dhadakta hai?',
        },
        options: {
          hi: ['10 बार', '72 बार', '300 बार', '500 बार'],
          hinglish: ['10 baar', '72 baar', '300 baar', '500 baar'],
        },
        correctIndex: 1,
      },
      {
        id: 'ab1-mt3',
        prompt: {
          hi: 'ताज़ा ऑक्सीजन लेने के लिए दिल खून को सबसे पहले कहाँ भेजता है?',
          hinglish: 'Fresh oxygen lene ke liye dil blood ko kahan bhejta hai?',
        },
        options: {
          hi: ['फेफड़ों में', 'नाखूनों में', 'कान में', 'घुटने में'],
          hinglish: ['Phephdon (Lungs) mein', 'Naakhoon mein', 'Kaan mein', 'Ghutne mein'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab1-mt4',
        prompt: {
          hi: 'दिल को स्वस्थ रखने के लिए कौन-सी रोज़ की आदत सबसे मददगार है?',
          hinglish: 'Dil ko healthy rakhne ke liye kaun-si daily aadat sabse helpful hai?',
        },
        options: {
          hi: ['रोज़ 20–30 मिनट पैदल चलना और कम नमक खाना', 'पूरा दिन बिना हिले बैठे रहना', 'बहुत ज़्यादा तला और नमकीन खाना', 'नींद बिल्कुल न लेना'],
          hinglish: ['Roz 20-30 min chalna aur kam namak khaana', 'Poora din bina hile baithe rehna', 'Bahut zyada tala aur namkeen khaana', 'Neend bilkul na lena'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab1-mt5',
        prompt: {
          hi: 'सीने में दिल की असली जगह कहाँ होती है?',
          hinglish: 'Chhati mein dil ki asli jagah kahan hoti hai?',
        },
        options: {
          hi: ['पेट के नीचे', 'सीने के बीच में हल्का बाईं ओर झुका हुआ', 'गर्दन के पीछे', 'दाएं हाथ में'],
          hinglish: ['Pet ke neeche', 'Chhati ke beech mein halka left jhuka hua', 'Gardan ke peeche', 'Right haath mein'],
        },
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'adult-body-2',
    courseId: 'adult-sci-body',
    order: 2,
    sceneKey: 'body_digestion',
    title: {
      hi: 'खाना कैसे पचता है? पेट की स्मार्ट फैक्ट्री',
      hinglish: 'Khaana Kaise Pachta Hai? Pet ki Smart Factory',
    },
    subtitle: {
      hi: 'रोटी-दाल शरीर में जाकर ताकत (ऊर्जा) कैसे बन जाती है',
      hinglish: 'Roti-daal body mein jaakar taakat (energy) kaise ban jaati hai',
    },
    dailyQuestion: {
      hi: 'हम रोटी और सब्ज़ी खाते हैं, पर पैरों को चलने की ताकत कहाँ से मिलती है?',
      hinglish: 'Hum roti aur sabzi khaate hain, par pairon ko chalne ki energy kahan se milti hai?',
    },
    analogy: {
      hi: 'पाचन एक रसोई मिक्सर और छलनी जैसा है—बड़े टुकड़ों को तोड़कर बारीक रस बना देता है ताकि खून सोख ले।',
      hinglish: 'Digestion ek kitchen mixer aur chhalni jaisa hai—bade tukdon ko pees kar patla ras banata hai taaki blood use le sake.',
    },
    characterBubble: {
      hi: 'पाचन मुंह से ही शुरू हो जाता है—चबाना आधा काम आसान कर देता है!',
      hinglish: 'Digestion munh se hi shuru hota hai—achhe se chabaana aadha kaam aasaan kar deta hai!',
    },
    simpleTakeaways: {
      hi: [
        'दाँत और थूक (लार) मुंह में ही खाने को नरम और मीठा बनाना शुरू कर देते हैं।',
        'पेट का हल्का तेज़ाब (Acid) कीटाणु मारता है और खाने का गाढ़ा घोल बनाता है।',
        'छोटी आंत से असली ताकत खून में जाती है और फाइबर पेट साफ रखने में मदद करता है।',
      ],
      hinglish: [
        'Daant aur thook (saliva) munh mein hi khaane ko naram aur digestible banana shuru karte hain.',
        'Pet ka halka acid germs maarta hai aur khaane ka smooth paste banata hai.',
        'Chhoti aant (small intestine) se asli taakat blood mein jaati hai aur fiber pet saaf rakhta hai.',
      ],
    },
    steps: {
      hi: [
        '1. मुँह में चबाना: खाने के छोटे टुकड़े और लार का मिलना।',
        '2. पेट की चक्की: रस और तेज़ाब खाने को बारीक सूप जैसा घोलते हैं।',
        '3. छोटी आंत: जरूरी ताकत खून में सोखी जाती है और बचा कचरा बाहर जाता है।',
      ],
      hinglish: [
        '1. Munh mein chabaana: Khaane ke chhote tukde aur saliva ka mix hona.',
        '2. Pet ki chakki: Digestive juice aur acid khaane ko patle soup jaisa banate hain.',
        '3. Chhoti aant: Kaam ki energy blood mein jaati hai aur waste bahar nikalta hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: खाना केवल पेट में पचता है और तेज़ जल्दी खाने से समय बचता है।',
      hinglish: 'Myth: Khaana sirf pet mein pachta hai aur jaldi-jaldi nigalne se koi farq nahi padta.',
    },
    truth: {
      hi: 'सच: आधा पाचन मुँह में चबाने से होता है—जल्दी खाने से पेट को दुगनी मेहनत करनी पड़ती है और गैस बनती है।',
      hinglish: 'Truth: Aadha digestion munh mein chabaane se hota hai—bina chabaye khaane se pet par load aur gas badhti hai.',
    },
    everydayTip: {
      hi: 'हर निवाला कम से कम 15–20 बार चबाएं और खाने के तुरंत बाद बहुत ठंडा पानी न पिएं।',
      hinglish: 'Har niwala kam se kam 15-20 baar chabayein aur khaane ke turant baad bahut thanda paani na piyein.',
    },
    quickQuiz: [
      {
        id: 'ab2-qq1',
        prompt: {
          hi: 'पाचन की शुरुआत शरीर के किस हिस्से से होती है?',
          hinglish: 'Digestion ki shuruwat body ke kis hisse se hoti hai?',
        },
        options: {
          hi: ['मुँह (दाँत और लार) से', 'घुटनों से', 'दिल से'],
          hinglish: ['Munh (daant aur saliva) se', 'Ghutnon se', 'Dil se'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'मुँह की लार और दाँत सबसे पहले स्टार्च और खाने को तोड़ना शुरू कर देते हैं।',
          hinglish: 'Munh ka saliva aur daant sabse pehle khaane ko todna shuru karte hain.',
        },
      },
      {
        id: 'ab2-qq2',
        prompt: {
          hi: 'पेट के अंदर मौजूद हल्के तेज़ाब का क्या फायदा है?',
          hinglish: 'Pet ke andar maujood halke acid ka kya fayda hai?',
        },
        options: {
          hi: ['खाने के कीटाणु मारना और पचाने में मदद करना', 'बाल बढ़ाना', 'नींद भगाना'],
          hinglish: ['Khaane ke germs maarna aur pachaane mein madad karna', 'Baal badhana', 'Neend bhagana'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'पेट का नेचुरल एसिड हानिकारक कीटाणुओं को खत्म करके खाना गलाता है।',
          hinglish: 'Pet ka natural acid nuksan wale germs ko khatam karke khaane ko galata hai.',
        },
      },
      {
        id: 'ab2-qq3',
        prompt: {
          hi: 'पचे हुए खाने की ताकत खून में मुख्य रूप से कहाँ से मिलती है?',
          hinglish: 'Pache hue khaane ki energy blood mein main roop se kahan se jaati hai?',
        },
        options: {
          hi: ['छोटी आंत से', 'कान से', 'कंधे से'],
          hinglish: ['Chhoti aant (small intestine) se', 'Kaan se', 'Kandhe se'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'छोटी आंत की दीवारें स्पंज की तरह काम के पोषक तत्व सोखकर खून को देती हैं।',
          hinglish: 'Chhoti aant ki walls sponge ki tarah nutrients sokh kar blood ko deti hain.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'ab2-mt1',
        prompt: {
          hi: 'खूब चबाकर खाने से पेट को क्या फायदा होता है?',
          hinglish: 'Khoob chaba kar khaane se pet ko kya fayda hota hai?',
        },
        options: {
          hi: ['पाचन आसान होता है और गैस कम बनती है', 'खाना बिल्कुल नहीं पचता', 'दाँत खराब होते हैं', 'प्यास बंद हो जाती है'],
          hinglish: ['Digestion aasaan hota hai aur gas kam banti hai', 'Khaana bilkul nahi pachta', 'Daant kharab hote hain', 'Pyaas band ho jaati hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab2-mt2',
        prompt: {
          hi: 'पेट में मौजूद पाचन तेज़ाब कौन-सा जरूरी काम करता है?',
          hinglish: 'Pet mein maujood digestive acid kaun-sa zaroori kaam karta hai?',
        },
        options: {
          hi: ['कीटाणु नष्ट करना और खाना घोलना', 'हड्डियाँ बनाना', 'खून पंप करना', 'पसीना निकालना'],
          hinglish: ['Germs khatam karna aur khaana gholna', 'Haddiyan banana', 'Blood pump karna', 'Paseena nikalna'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab2-mt3',
        prompt: {
          hi: 'सब्ज़ी और सलाद का फाइबर (रेशा) किस काम आता है?',
          hinglish: 'Sabzi aur salad ka fiber kis kaam aata hai?',
        },
        options: {
          hi: ['पेट साफ रखने और आंतों की सफाई में', 'चश्मे का नंबर बढ़ाने में', 'बुखार लाने में', 'सिर्फ स्वाद बिगाड़ने में'],
          hinglish: ['Pet saaf rakhne aur aanton ki safai mein', 'Chashme ka number badhane mein', 'Bukhar laane mein', 'Sirf taste bigaadne mein'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab2-mt4',
        prompt: {
          hi: 'पचे हुए खाने से ताकत सोखकर खून तक पहुँचाने का बड़ा काम कहाँ होता है?',
          hinglish: 'Pache hue khaane se energy sokh kar blood tak pahunchane ka main kaam kahan hota hai?',
        },
        options: {
          hi: ['गले में', 'छोटी आंत में', 'फेफड़ों में', 'दिमाग में'],
          hinglish: ['Gale mein', 'Chhoti aant (small intestine) mein', 'Phephdon mein', 'Dimaag mein'],
        },
        correctIndex: 1,
      },
      {
        id: 'ab2-mt5',
        prompt: {
          hi: 'इनमें से कौन-सी आदत अच्छे पाचन के लिए सबसे सही है?',
          hinglish: 'Inmein se kaun-si aadat achhe digestion ke liye sabse sahi hai?',
        },
        options: {
          hi: ['आराम से बैठकर चबाकर खाना', 'भागते हुए 2 मिनट में खाना निगल लेना', 'रात 1 बजे भारी तला खाना', 'बिल्कुल पानी न पीना'],
          hinglish: ['Aaram se baith kar chabaa kar khaana', 'Bhaagte hue 2 minute mein nigal lena', 'Raat 1 baje heavy fried khaana', 'Bilkul paani na peena'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-body-3',
    courseId: 'adult-sci-body',
    order: 3,
    sceneKey: 'body_breathing',
    title: {
      hi: 'साँस लेना, ऑक्सीजन और फेफड़ों का काम',
      hinglish: 'Saans Lena, Oxygen aur Phephdon ka Kaam',
    },
    subtitle: {
      hi: 'नाक से अंदर जाने वाली हवा शरीर की हर कोशिका तक ऊर्जा कैसे जगाती है',
      hinglish: 'Naak se andar jaane wali hawa body ke har hisse mein energy kaise jagati hai',
    },
    dailyQuestion: {
      hi: 'गहरी साँस लेने पर तुरंत ताज़गी और शांत महसूस क्यों होता है?',
      hinglish: 'Gehri saans lene par turant taazgi aur relax kyun mehsoos hota hai?',
    },
    analogy: {
      hi: 'फेफड़े दो स्पंज के गुब्बारे जैसे हैं—ताज़ी ऑक्सीजन अंदर लेते हैं और बेकार धुआँ (CO2) बाहर छोड़ते हैं।',
      hinglish: 'Lungs do sponge ke balloons jaise hain—fresh oxygen andar lete hain aur bekaar hawa (CO2) bahar chhodte hain.',
    },
    characterBubble: {
      hi: 'चूल्हे को जलने के लिए जैसे हवा चाहिए, शरीर में खाने से ताकत बनाने के लिए ऑक्सीजन चाहिए!',
      hinglish: 'Chulhe ko jalne ke liye jaise hawa chahiye, body mein khaane se energy banane ke liye oxygen chahiye!',
    },
    simpleTakeaways: {
      hi: [
        'नाक के बारीक बाल और नमी धूल को छानकर साफ हवा फेफड़ों तक भेजते हैं।',
        'फेफड़ों की लाखों छोटी हवा की थैलियाँ ऑक्सीजन को खून में मिलाती हैं।',
        'साँस बाहर छोड़ते समय शरीर की बेकार गैस (कार्बन डाइऑक्साइड) बाहर निकल जाती है।',
      ],
      hinglish: [
        'Naak ke chhote baal aur nami dhool chhaan kar saaf hawa lungs tak bhejte hain.',
        'Lungs ke laakhon chhote air bubbles oxygen ko blood mein mila dete hain.',
        'Saans bahar chhodte waqt body ki bekaar gas (CO2) bahar nikal jaati hai.',
      ],
    },
    steps: {
      hi: [
        '1. नाक से साँस अंदर खींचना: हवा छनकर और हल्की गर्म होकर नीचे जाती है।',
        '2. फेफड़ों का फैलना: हवा के छोटे गुब्बारे फूलते हैं और खून ऑक्सीजन पकड़ लेता है।',
        '3. साँस बाहर छोड़ना: बेकार गैस बाहर निकलती है और दिमाग शांत होता है।',
      ],
      hinglish: [
        '1. Naak se saans andar lena: Hawa filter aur halka warm hokar neeche jaati hai.',
        '2. Lungs ka phoolna: Chhote air pockets bhar jaate hain aur blood oxygen pakad leta hai.',
        '3. Saans bahar chhodna: Bekaar gas bahar nikalti hai aur mind calm hota hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: मुँह से साँस लेना और नाक से साँस लेना दोनों बिल्कुल एक बराबर हैं।',
      hinglish: 'Myth: Munh se saans lena aur naak se saans lena dono bilkul barabar hain.',
    },
    truth: {
      hi: 'सच: नाक में प्राकृतिक फिल्टर होता है जो धूल रोकता है, जबकि मुँह से साँस लेने पर गला सूखता है और धूल अंदर जाती है।',
      hinglish: 'Truth: Naak mein natural filter hota hai jo dhool rokta hai, jabki munh se saans lene par gala sookhta hai.',
    },
    everydayTip: {
      hi: 'तनाव या थकान लगे तो 5 बार धीरे-धीरे 4 सेकंड गहरी साँस लें और 6 सेकंड में बाहर छोड़ें।',
      hinglish: 'Stress ya thakaan lage toh 5 baar dheere-dheere 4 sec gehri saans lein aur 6 sec mein chhodein.',
    },
    quickQuiz: [
      {
        id: 'ab3-qq1',
        prompt: {
          hi: 'नाक से साँस लेने का सबसे बड़ा फायदा क्या है?',
          hinglish: 'Naak se saans lene ka sabse bada fayda kya hai?',
        },
        options: {
          hi: ['धूल-मिट्टी छन जाती है और हवा साफ मिलती है', 'आँखें बंद हो जाती हैं', 'आवाज़ तेज़ होती है'],
          hinglish: ['Dhool-mitti filter ho jaati hai aur saaf hawa milti hai', 'Aankhein band hoti hain', 'Awaaz tez hoti hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'नाक प्राकृतिक एयर फिल्टर की तरह धूल और कीटाणुओं को बाहर ही रोक लेती है।',
          hinglish: 'Naak ek natural air filter ki tarah dhool aur germs ko bahar rok leti hai.',
        },
      },
      {
        id: 'ab3-qq2',
        prompt: {
          hi: 'साँस छोड़ते समय कौन-सी गैस बाहर निकलती है?',
          hinglish: 'Saans chhodte waqt kaun-si gas bahar nikalti hai?',
        },
        options: {
          hi: ['ताज़ी ऑक्सीजन', 'बेकार कार्बन डाइऑक्साइड (CO2)', 'रसोई की भाप'],
          hinglish: ['Fresh Oxygen', 'Bekaar Carbon Dioxide (CO2)', 'Kitchen steam'],
        },
        correctIndex: 1,
        explanation: {
          hi: 'शरीर ऑक्सीजन का इस्तेमाल करके ऊर्जा बनाता है और बची हुई CO2 गैस बाहर छोड़ता है।',
          hinglish: 'Body oxygen use karke energy banati hai aur bachi hui CO2 gas bahar chhodti hai.',
        },
      },
      {
        id: 'ab3-qq3',
        prompt: {
          hi: 'गहरी साँस लेने से तनाव कम क्यों होता है?',
          hinglish: 'Gehri saans lene se stress kam kyun hota hai?',
        },
        options: {
          hi: ['दिमाग को साफ संकेत मिलता है कि सब सुरक्षित है और ऑक्सीजन बढ़ती है', 'दिल रुक जाता है', 'भूख खत्म हो जाती है'],
          hinglish: ['Dimaag ko calm signal milta hai aur oxygen badhti hai', 'Dil ruk jaata hai', 'Bhookh khatam hoti hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'धीमी गहरी साँस दिमाग की नसों को शांत करती है और दिल की धड़कन संतुलित करती है।',
          hinglish: 'Dheemi gehri saans dimaag ki nerves ko calm karti hai aur heartbeat balance karti hai.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'ab3-mt1',
        prompt: {
          hi: 'हमारे शरीर में फेफड़ों का मुख्य काम क्या है?',
          hinglish: 'Hamare body mein lungs (phephdon) ka main kaam kya hai?',
        },
        options: {
          hi: ['खून में ऑक्सीजन भरना और बेकार गैस बाहर निकालना', 'खाना पीसना', 'हड्डियाँ मज़बूत करना', 'नींद लाना'],
          hinglish: ['Blood mein oxygen bharna aur CO2 bahar nikalna', 'Khaana peesna', 'Haddiyan strong karna', 'Neend laana'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab3-mt2',
        prompt: {
          hi: 'मुँह की तुलना में नाक से साँस लेना बेहतर क्यों माना जाता है?',
          hinglish: 'Munh ke muqable naak se saans lena behtar kyun hai?',
        },
        options: {
          hi: ['नाक धूल और कीटाणु छानने का फिल्टर काम करती है', 'नाक से खाना भी खा सकते हैं', 'मुँह से ऑक्सीजन नहीं जाती', 'नाक ज़्यादा बड़ी होती है'],
          hinglish: ['Naak dhool aur germs chhaanne ka filter kaam karti hai', 'Naak se khaana bhi kha sakte hain', 'Munh se oxygen nahi jaati', 'Naak badi hoti hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab3-mt3',
        prompt: {
          hi: 'दौड़ने या सीढ़ियाँ चढ़ने पर साँस तेज़ क्यों चलने लगती है?',
          hinglish: 'Daudne ya seedhiyan chadhne par saans tez kyun chalne lagti hai?',
        },
        options: {
          hi: ['मांसपेशियों को ज़्यादा काम के लिए ज़्यादा ऑक्सीजन चाहिए होती है', 'फेफड़े छोटे हो जाते हैं', 'खून जमने लगता है', 'हवा कम हो जाती है'],
          hinglish: ['Muscles ko zyada kaam ke liye zyada oxygen chahiye hoti hai', 'Lungs chhote ho jaate hain', 'Blood jamne lagta hai', 'Hawa kam ho jaati hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab3-mt4',
        prompt: {
          hi: 'जब हम साँस बाहर छोड़ते हैं तो मुख्य रूप से कौन-सी गैस बाहर जाती है?',
          hinglish: 'Jab hum saans bahar chhodte hain toh main roop se kaun-si gas bahar jaati hai?',
        },
        options: {
          hi: ['कार्बन डाइऑक्साइड (CO2)', 'हीलियम', 'नाइट्रिक एसिड', 'पानी का तेल'],
          hinglish: ['Carbon Dioxide (CO2)', 'Helium', 'Nitric acid', 'Tel'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab3-mt5',
        prompt: {
          hi: '5 बार धीमी और गहरी साँस लेने से क्या तुरंत असर दिखता है?',
          hinglish: '5 baar dheemi aur gehri saans lene se kya turant asar dikhta hai?',
        },
        options: {
          hi: ['मन शांत होता है और तनाव कम लगता है', 'बुखार बढ़ता है', 'पेट दर्द शुरू होता है', 'दाँत दुखते हैं'],
          hinglish: ['Mann shaant hota hai aur stress kam lagta hai', 'Bukhar badhta hai', 'Pet dard shuru hota hai', 'Daant dukhte hain'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-body-4',
    courseId: 'adult-sci-body',
    order: 4,
    sceneKey: 'body_brain',
    title: {
      hi: 'दिमाग, नींद और याददाश्त का विज्ञान',
      hinglish: 'Dimaag, Neend aur Yaaddasht ka Science',
    },
    subtitle: {
      hi: 'सोते समय दिमाग खुद की सफाई और यादें पक्की कैसे करता है',
      hinglish: 'Sote waqt dimaag khud ki safai aur yaadein pakki kaise karta hai',
    },
    dailyQuestion: {
      hi: 'एक रात कम सोने पर दूसरे दिन चिड़चिड़ापन और भूलने की समस्या क्यों होती है?',
      hinglish: 'Ek raat kam sone par doosre din chidchidapan aur bhoolne ki dikkat kyun hoti hai?',
    },
    analogy: {
      hi: 'रात की नींद दिमाग की नाइट-शिफ्ट सफाई टीम जैसी है—दिन भर का कचरा साफ करती है और जरूरी फाइलें सेव करती है।',
      hinglish: 'Raat ki neend dimaag ki night-shift safai team jaisi hai—din bhar ka waste saaf karke zaroori files save karti hai.',
    },
    characterBubble: {
      hi: 'सोना समय की बर्बादी नहीं—यह दिमाग का सबसे जरूरी रिचार्ज है!',
      hinglish: 'Sona time waste nahi—yeh dimaag ka sabse zaroori recharge hai!',
    },
    simpleTakeaways: {
      hi: [
        'दिमाग लाखों छोटे बिजली के तारों (नर्व्स) की तरह संदेश भेजता है।',
        'गहरी नींद के दौरान दिमाग से दिन भर की थकान वाली गंदगी धुलती है।',
        'सोने से पहले मोबाइल की तेज़ नीली रोशनी दिमाग को "अभी दिन है" का झूठा संकेत देती है।',
      ],
      hinglish: [
        'Dimaag laakhon chhote bijli ke taaron (nerves) ki tarah messages bhejta hai.',
        'Gehri neend ke dauran dimaag se din bhar ki thakaan wali gandagi dhul jaati hai.',
        'Sone se pehle phone ki tez blue light dimaag ko "abhi din hai" ka jhootha signal deti hai.',
      ],
    },
    steps: {
      hi: [
        '1. जागते समय: दिमाग लगातार काम करके फैसले लेता और जानकारी इकट्ठा करता है।',
        '2. नींद की शुरुआत: शरीर का तापमान थोड़ा घटता है और दिमाग शांत होता है।',
        '3. गहरी नींद व सपने: अच्छी यादें पक्की होती हैं और थकान साफ होती है।',
      ],
      hinglish: [
        '1. Jaagte waqt: Dimaag lagatar kaam karke faisle leta aur baatein note karta hai.',
        '2. Neend ki shuruwat: Body ka temperature halka kam hota hai aur dimaag shaant hota hai.',
        '3. Gehri neend & sapne: Kaam ki yaadein pakki hoti hain aur thakaan saaf hoti hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: सिर्फ 4 घंटे सोकर भी हफ्ते भर पूरा तेज दिमाग चलाया जा सकता है।',
      hinglish: 'Myth: Sirf 4 ghante so kar bhi poora hafta tez dimaag chalaya ja sakta hai.',
    },
    truth: {
      hi: 'सच: ज्यादातर बड़ों को रोज़ 7–8 घंटे नींद चाहिए—कम नींद से याददाश्त, मूड और BP सब पर बुरा असर पड़ता है।',
      hinglish: 'Truth: Zyadatar adults ko roz 7-8 ghante neend chahiye—kam neend se memory, mood aur BP par bura asar padta hai.',
    },
    everydayTip: {
      hi: 'सोने से 30 मिनट पहले मोबाइल दूर रखें और कमरे की रोशनी हल्की रखें—नींद जल्दी और गहरी आएगी।',
      hinglish: 'Sone se 30 minute pehle phone door rakhein aur room ki light halka rakhein—neend jaldi aur gehri aayegi.',
    },
    quickQuiz: [
      {
        id: 'ab4-qq1',
        prompt: {
          hi: 'गहरी नींद में दिमाग मुख्य रूप से क्या करता है?',
          hinglish: 'Gehri neend mein dimaag main roop se kya karta hai?',
        },
        options: {
          hi: ['पूरी तरह बंद हो जाता है', 'जरूरी यादें सेव करता और थकान साफ करता है', 'खाना पचाता है'],
          hinglish: ['Poori tarah band ho jaata hai', 'Zaroori yaadein save karta aur thakaan saaf karta hai', 'Khaana pachta hai'],
        },
        correctIndex: 1,
        explanation: {
          hi: 'सोते समय दिमाग खाली नहीं बैठता, बल्कि सफाई और मेमोरी सेविंग का काम करता है।',
          hinglish: 'Sote waqt dimaag khaali nahi baithta, balki safai aur memory saving ka kaam karta hai.',
        },
      },
      {
        id: 'ab4-qq2',
        prompt: {
          hi: 'रात को बिस्तर पर फोन देखने से नींद क्यों उड़ जाती है?',
          hinglish: 'Raat ko bistar par phone dekhne se neend kyun udd jaati hai?',
        },
        options: {
          hi: ['स्क्रीन की नीली रोशनी दिमाग को दिन होने का धोखा देती है', 'फोन भारी होता है', 'आँखें छोटी हो जाती हैं'],
          hinglish: ['Screen ki blue light dimaag ko din hone ka dhokha deti hai', 'Phone bhaari hota hai', 'Aankhein chhoti hoti hain'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'नीली रोशनी सोने वाला हार्मोन (मेलाटोनिन) बनने से रोक देती है।',
          hinglish: 'Blue light sone wala hormone (melatonin) banne se rok deti hai.',
        },
      },
      {
        id: 'ab4-qq3',
        prompt: {
          hi: 'एक स्वस्थ बड़े व्यक्ति को रोज़ कितनी नींद की जरूरत होती है?',
          hinglish: 'Ek healthy adult ko roz kitni neend ki zaroorat hoti hai?',
        },
        options: {
          hi: ['2–3 घंटे', '7–8 घंटे', '16 घंटे'],
          hinglish: ['2-3 ghante', '7-8 ghante', '16 ghante'],
        },
        correctIndex: 1,
        explanation: {
          hi: '7–8 घंटे की अच्छी नींद से दिमाग और शरीर दोनों पूरी तरह तरोताज़ा रहते हैं।',
          hinglish: '7-8 ghante ki achhi neend se dimaag aur body dono fresh rehte hain.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'ab4-mt1',
        prompt: {
          hi: 'सोते समय हमारे दिमाग में कौन-सा जरूरी काम चलता है?',
          hinglish: 'Sote waqt hamare dimaag mein kaun-sa zaroori kaam chalta hai?',
        },
        options: {
          hi: ['दिन की यादें संभालना और थकान की सफाई करना', 'बिल्कुल कोई काम नहीं', 'बालों का रंग बदलना', 'नाखून काटना'],
          hinglish: ['Din ki yaadein sambhalna aur thakaan saaf karna', 'Bilkul koi kaam nahi', 'Baalon ka colour badalna', 'Naakhoon kaatna'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab4-mt2',
        prompt: {
          hi: 'सोने से ठीक पहले मोबाइल स्क्रीन देखने से क्या नुकसान होता है?',
          hinglish: 'Sone se theek pehle mobile screen dekhne se kya nuksan hota hai?',
        },
        options: {
          hi: ['नींद लाने वाला प्राकृतिक सिग्नल रुक जाता है', 'नींद तुरंत दुगनी हो जाती है', 'आँखें हमेशा के लिए बंद होती हैं', 'भूख बढ़ती है'],
          hinglish: ['Neend laane wala natural signal ruk jaata hai', 'Neend turant dugni ho jaati hai', 'Aankhein hamesha band hoti hain', 'Bhookh badhti hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab4-mt3',
        prompt: {
          hi: 'बड़ों के लिए सामान्य रूप से कितनी नींद सबसे बेहतर मानी जाती है?',
          hinglish: 'Adults ke liye normal roop se kitni neend sabse behtar maani jaati hai?',
        },
        options: {
          hi: ['7 से 8 घंटे', '3 घंटे', '1 घंटे', '14 घंटे'],
          hinglish: ['7 se 8 ghante', '3 ghante', '1 ghanta', '14 ghante'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab4-mt4',
        prompt: {
          hi: 'दिमाग शरीर के बाकी हिस्सों को आदेश कैसे भेजता है?',
          hinglish: 'Dimaag body ke baaki hisson ko order kaise bhejta hai?',
        },
        options: {
          hi: ['बारीक नसों के ज़रिए हल्के बिजली संकेतों से', 'हवा में चिल्लाकर', 'हड्डियों को तोड़कर', 'पानी पिलाकर'],
          hinglish: ['Baareek nerves ke zariye halke electric signals se', 'Hawa mein chilla kar', 'Haddiyan tod kar', 'Paani pila kar'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab4-mt5',
        prompt: {
          hi: 'याददाश्त मजबूत रखने का सबसे आसान तरीका क्या है?',
          hinglish: 'Yaaddasht strong rakhne ka sabse aasaan tareeka kya hai?',
        },
        options: {
          hi: ['पूरी नींद, रोज़ थोड़ी कसरत और नई बातें सीखना', 'रात भर जागते रहना', 'बिल्कुल किसी से बात न करना', 'एक ही जगह लेटे रहना'],
          hinglish: ['Poori neend, roz thodi exercise aur nayi cheezein seekhna', 'Raat bhar jaagte rehna', 'Bilkul kisi se baat na karna', 'Ek hi jagah lete rehna'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-body-5',
    courseId: 'adult-sci-body',
    order: 5,
    sceneKey: 'body_immunity',
    title: {
      hi: 'इम्यूनिटी, बुखार और कीटाणुओं से लड़ाई',
      hinglish: 'Immunity, Bukhar aur Germs se Ladaai',
    },
    subtitle: {
      hi: 'शरीर की अंदरूनी पुलिस टीम (WBC) हमें बीमारियों से कैसे बचाती है',
      hinglish: 'Body ki androoni police team (WBC) humein beemariyon se kaise bachati hai',
    },
    dailyQuestion: {
      hi: 'हमें बुखार क्यों आता है और बिना वजह हर जुकाम में एंटीबायोटिक क्यों नहीं लेनी चाहिए?',
      hinglish: 'Humein bukhar kyun aata hai aur har sardi-zukam mein bina doctor antibiotic kyun nahi leni chahiye?',
    },
    analogy: {
      hi: 'इम्यूनिटी हमारे शरीर की सिक्योरिटी गार्ड टीम है—कीटाणु घुसते ही अलार्म बजता है और गार्ड उन्हें घेर लेते हैं।',
      hinglish: 'Immunity hamari body ki security guard team hai—germs ghuste hi alarm bajta hai aur guards unhe gher lete hain.',
    },
    characterBubble: {
      hi: 'हल्का बुखार शरीर का दुश्मन नहीं, बल्कि कीटाणुओं को पसीने से भगाने की चाल है!',
      hinglish: 'Halka bukhar body ka dushman nahi, balki germs ko harane ke liye body ka garm alarm hai!',
    },
    simpleTakeaways: {
      hi: [
        'खून में मौजूद सफेद कोशिकाएं (सफेद सिपाही) बाहर से आए वायरस व बैक्टीरिया से लड़ती हैं।',
        'हल्का बुखार तापमान बढ़ाकर कीटाणुओं की रफ्तार धीमी करता है।',
        'वैक्सीन (टीका) शरीर के गार्ड्स को पहले से दुश्मन की फोटो दिखाकर ट्रेन कर देती है।',
      ],
      hinglish: [
        'Blood mein maujood white cells (safed sipahi) bahar se aaye virus aur bacteria se ladte hain.',
        'Halka bukhar temperature badha kar germs ki speed dheemi kar deta hai.',
        'Vaccine (teeka) body ke guards ko pehle se dushman ki photo dikha kar train kar deti hai.',
      ],
    },
    steps: {
      hi: [
        '1. कीटाणु की एंट्री: हाथ या हवा से छोटे कीटाणु अंदर आते हैं।',
        '2. सिक्योरिटी अलार्म: सफेद सिपाही पहचानकर तापमान थोड़ा बढ़ाते हैं (बुखार)।',
        '3. जीत व याद: कीटाणु साफ होते हैं और शरीर भविष्य के लिए तरीका याद रख लेता है।',
      ],
      hinglish: [
        '1. Germs ki entry: Haath ya hawa se chhote germs andar aate hain.',
        '2. Security alarm: Safed sipahi unhe pehchan kar halka temperature badhate hain (bukhar).',
        '3. Jeet aur yaad: Germs saaf hote hain aur body aage ke liye training yaad rakhti hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: हर छींक या हल्के जुकाम में तुरंत एंटीबायोटिक गोली खा लेनी चाहिए।',
      hinglish: 'Myth: Har chheenk ya halke zukam mein turant antibiotic goli kha leni chahiye.',
    },
    truth: {
      hi: 'सच: आम जुकाम वायरस से होता है जिस पर एंटीबायोटिक काम नहीं करती—बेवजह गोली खाने से बैक्टीरिया ढीठ हो जाते हैं।',
      hinglish: 'Truth: Aam zukam virus se hota hai jis par antibiotic kaam nahi karti—bina zaroorat lene se bacteria dheet ho jaate hain.',
    },
    everydayTip: {
      hi: 'साफ हाथ धोना, मौसमी फल खाना और पूरी नींद लेना इम्यूनिटी के सबसे सस्ते व पक्के तरीके हैं।',
      hinglish: 'Saaf haath dhona, seasonal fruits khaana aur poori neend lena immunity badhane ke sabse pakke tareeke hain.',
    },
    quickQuiz: [
      {
        id: 'ab5-qq1',
        prompt: {
          hi: 'शरीर में कीटाणुओं से लड़ने वाली "पुलिस टीम" किन्हें कहा जाता है?',
          hinglish: 'Body mein germs se ladne wali "police team" kinhe kaha jaata hai?',
        },
        options: {
          hi: ['सफेद रक्त कोशिकाओं (WBC) को', 'दाँतों को', 'बालों को'],
          hinglish: ['Safed blood cells (WBC) ko', 'Daanton ko', 'Baalon ko'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'खून की सफेद कोशिकाएं शरीर के रक्षक सिपाही हैं जो संक्रमण से लड़ती हैं।',
          hinglish: 'Blood ki white cells body ki rakshak sipahi hain jo infection se ladti hain.',
        },
      },
      {
        id: 'ab5-qq2',
        prompt: {
          hi: 'वैक्सीन (टीका) शरीर की मदद कैसे करती है?',
          hinglish: 'Vaccine (teeka) body ki madad kaise karti hai?',
        },
        options: {
          hi: ['शरीर के गार्ड्स को बीमारी से लड़ने की पहले से ट्रेनिंग देकर', 'पेट भरकर', 'नींद लाकर'],
          hinglish: ['Body ke guards ko beemari se ladne ki pehle se training dekar', 'Pet bhar kar', 'Neend laa kar'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'टीका इम्यूनिटी को कमजोर दुश्मन दिखाकर असली हमले से पहले तैयार कर देता है।',
          hinglish: 'Vaccine immunity ko pehle se ready kar deti hai taaki asli attack par turant bachaav ho sake.',
        },
      },
      {
        id: 'ab5-qq3',
        prompt: {
          hi: 'वायरल जुकाम में बिना डॉक्टर की सलाह एंटीबायोटिक क्यों नहीं लेनी चाहिए?',
          hinglish: 'Viral zukam mein bina doctor ki salah antibiotic kyun nahi leni chahiye?',
        },
        options: {
          hi: ['क्योंकि एंटीबायोटिक वायरस पर काम नहीं करती', 'क्योंकि वह मीठी होती है', 'क्योंकि उससे वजन बढ़ता है'],
          hinglish: ['Kyunki antibiotic virus par kaam nahi karti', 'Kyunki woh meethi hoti hai', 'Kyunki usse wazan badhta hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'एंटीबायोटिक सिर्फ बैक्टीरिया पर असर करती है, वायरस वाले जुकाम पर नहीं।',
          hinglish: 'Antibiotic sirf bacteria par kaam karti hai, virus wale zukam par nahi.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'ab5-mt1',
        prompt: {
          hi: 'शरीर की इम्यूनिटी का मुख्य काम क्या होता है?',
          hinglish: 'Body ki immunity ka main kaam kya hota hai?',
        },
        options: {
          hi: ['नुकसानदायक कीटाणुओं और बीमारियों से शरीर की रक्षा करना', 'आवाज़ बदलना', 'कपड़े सुखाना', 'खाना पकाना'],
          hinglish: ['Nuksan wale germs aur beemariyon se body ki raksha karna', 'Awaaz badalna', 'Kapde sukhana', 'Khaana pakana'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab5-mt2',
        prompt: {
          hi: 'हल्का बुखार आने के पीछे शरीर का क्या उद्देश्य होता है?',
          hinglish: 'Halka bukhar aane ke peeche body ka kya maksad hota hai?',
        },
        options: {
          hi: ['गर्मी बढ़ाकर कीटाणुओं को कमजोर करना', 'सोने से रोकना', 'हड्डियाँ पिघलाना', 'प्यास बढ़ाना'],
          hinglish: ['Garmi badha kar germs ko kamzor karna', 'Sone se rokna', 'Haddiyan pighlana', 'Pyaas badhana'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab5-mt3',
        prompt: {
          hi: 'खून में कौन-से कण रक्षक सिपाही की तरह काम करते हैं?',
          hinglish: 'Blood mein kaun-se cells security guard ki tarah kaam karte hain?',
        },
        options: {
          hi: ['सफेद रक्त कोशिकाएं (White Blood Cells)', 'नाखून', 'चर्बी', 'सिर्फ पानी'],
          hinglish: ['White Blood Cells (Safed cells)', 'Naakhoon', 'Charbi', 'Sirf paani'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab5-mt4',
        prompt: {
          hi: 'वैक्सीन लगवाने से शरीर को क्या लाभ होता है?',
          hinglish: 'Vaccine lagwane se body ko kya fayda hota hai?',
        },
        options: {
          hi: ['इम्यूनिटी पहले से दुश्मन को पहचानकर लड़ना सीख लेती है', 'तुरंत भूख लगती है', 'नींद बंद होती है', 'पसीना नहीं आता'],
          hinglish: ['Immunity pehle se dushman ko pehchan kar ladna seekh leti hai', 'Turant bhookh lagti hai', 'Neend band hoti hai', 'Paseena nahi aata'],
        },
        correctIndex: 0,
      },
      {
        id: 'ab5-mt5',
        prompt: {
          hi: 'रोज़मर्रा में इम्यूनिटी मजबूत रखने के लिए सबसे जरूरी क्या है?',
          hinglish: 'Daily life mein immunity strong rakhne ke liye sabse zaroori kya hai?',
        },
        options: {
          hi: ['हाथ धोना, ताज़ा भोजन, कसरत और पूरी नींद', 'हर दिन एंटीबायोटिक खाना', 'पूरी रात जागना', 'बाहर का बासी खाना'],
          hinglish: ['Haath dhona, taaza bhojan, exercise aur poori neend', 'Roz antibiotic khaana', 'Poori raat jaagna', 'Baahar ka baasi khaana'],
        },
        correctIndex: 0,
      },
    ],
  },

  // ======================== 2. KITCHEN & HOME ========================
  {
    id: 'adult-kit-1',
    courseId: 'adult-sci-kitchen',
    order: 1,
    sceneKey: 'kitchen_heat',
    title: {
      hi: 'भाप, उबाल और प्रेशर कुकर का जादू',
      hinglish: 'Bhaap, Ubaal aur Pressure Cooker ka Jaadu',
    },
    subtitle: {
      hi: 'कुकर के अंदर दाल जल्दी क्यों गल जाती है और पहाड़ों पर देर क्यों लगती है',
      hinglish: 'Cooker ke andar daal jaldi kyun gal jaati hai aur pahadon par der kyun lagti hai',
    },
    dailyQuestion: {
      hi: 'खुले पतीले में दाल को आधा घंटा लगता है, पर प्रेशर कुकर में 10 मिनट में कैसे पक जाती है?',
      hinglish: 'Khule pateele mein daal ko aadha ghanta lagta hai, par pressure cooker mein 10 minute mein kaise pak jaati hai?',
    },
    analogy: {
      hi: 'जैसे भीड़ वाले कमरे में गर्मी बढ़ जाती है, वैसे बंद कुकर में फंसी भाप पानी का तापमान 100°C से ऊपर ले जाती है।',
      hinglish: 'Jaise bheed wale band kamre mein garmi badh jaati hai, waise band cooker mein phansi bhaap temperature 100°C se upar le jaati hai.',
    },
    characterBubble: {
      hi: 'कुकर के अंदर भाप का दबाव खाना ज्यादा गर्मी पर जल्दी पका देता है!',
      hinglish: 'Cooker ke andar bhaap ka pressure khaane ko zyada garmi par jaldi paka deta hai!',
    },
    simpleTakeaways: {
      hi: [
        'खुले बर्तन में पानी 100 डिग्री से ऊपर गरम नहीं हो पाता—फालतू गर्मी भाप बनकर उड़ जाती है।',
        'कुकर का बंद ढक्कन भाप को रोकता है जिससे दबाव बढ़ता है और पानी 120 डिग्री तक गरम हो जाता है।',
        'सीटी (Weight) सुरक्षा वाल्व है जो ज्यादा दबाव होने पर भाप बाहर निकाल देती है।',
      ],
      hinglish: [
        'Khule bartan mein paani 100°C se upar garam nahi hota—extra heat bhaap ban kar udd jaati hai.',
        'Cooker ka band dhakkan bhaap ko rokta hai jisse pressure badhta hai aur paani 120°C tak garam hota hai.',
        'Seeti ek safety valve hai jo zyada pressure hone par extra bhaap bahar nikal deti hai.',
      ],
    },
    steps: {
      hi: [
        '1. नीचे से आंच: पानी उबलकर भाप बनता है।',
        '2. रबर रिंग व ढक्कन: भाप बाहर नहीं निकलती और अंदर दबाव बनाती है।',
        '3. तेज गर्मी: ज्यादा गरम भाप दाल-चावल को अंदर तक जल्दी गला देती है।',
      ],
      hinglish: [
        '1. Neeche se aanch: Paani ubal kar bhaap banta hai.',
        '2. Rubber ring & dhakkan: Bhaap bahar nahi jaati aur andar pressure banati hai.',
        '3. Tez garmi: Zyada garam bhaap daal-chawal ko andar tak jaldi gala deti hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: सीटी बार-बार बजने से ही खाना जल्दी पकता है।',
      hinglish: 'Myth: Seeti baar-baar tez bajne se hi khaana jaldi pakta hai.',
    },
    truth: {
      hi: 'सच: सीटी तो सिर्फ अतिरिक्त दबाव निकालती है—पहली सीटी के बाद धीमी आंच पर भी कुकर उतना ही गरम रहता है और गैस बचती है।',
      hinglish: 'Truth: Seeti sirf extra pressure nikalti hai—pehli seeti ke baad gas dheemi karne par bhi utni hi garmi rehti hai aur gas bachti hai.',
    },
    everydayTip: {
      hi: 'पहली सीटी आते ही गैस धीमी कर दें—खाना उतना ही जल्दी पकेगा और रसोई गैस भी बचेगी!',
      hinglish: 'Pehli seeti aate hi gas slow kar dein—khaana utni hi jaldi pakega aur LPG gas bhi bachegi!',
    },
    quickQuiz: [
      {
        id: 'ak1-qq1',
        prompt: {
          hi: 'प्रेशर कुकर में खाना जल्दी पकने का असली कारण क्या है?',
          hinglish: 'Pressure cooker mein khaana jaldi pakne ka asli kaaran kya hai?',
        },
        options: {
          hi: ['बंद भाप से दबाव व गर्मी दोनों बढ़ जाते हैं', 'कुकर का रंग चमकदार होता है', 'पानी ठंडा हो जाता है'],
          hinglish: ['Band bhaap se pressure aur garmi dono badh jaate hain', 'Cooker chamakdar hota hai', 'Paani thanda hota hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'दबाव बढ़ने से पानी 100°C से ऊपर लगभग 120°C पर उबलता है, जिससे खाना जल्दी गलता है।',
          hinglish: 'Pressure badhne se paani 100°C se upar lagbhag 120°C par ubalta hai, jisse khaana jaldi galta hai.',
        },
      },
      {
        id: 'ak1-qq2',
        prompt: {
          hi: 'कुकर की सीटी का असली काम क्या है?',
          hinglish: 'Cooker ki seeti ka asli kaam kya hai?',
        },
        options: {
          hi: ['ज़्यादा दबाव होने पर सुरक्षित तरीके से भाप बाहर निकालना', 'सिर्फ गाना बजाना', 'दाल का रंग बदलना'],
          hinglish: ['Zyada pressure hone par safe tareeke se bhaap bahar nikalna', 'Sirf aawaz karna', 'Daal ka colour badalna'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'सीटी एक सुरक्षा वाल्व है ताकि कुकर के अंदर जरूरत से ज्यादा दबाव न बने।',
          hinglish: 'Seeti ek safety valve hai taaki cooker mein zaroorat se zyada pressure na bane.',
        },
      },
      {
        id: 'ak1-qq3',
        prompt: {
          hi: 'पहली सीटी के बाद गैस धीमी करने से क्या फायदा होता है?',
          hinglish: 'Pehli seeti ke baad gas slow karne se kya fayda hota hai?',
        },
        options: {
          hi: ['गैस बचती है और खाना बराबर पकता है', 'खाना कच्चा रह जाता है', 'कुकर ठंडा हो जाता है'],
          hinglish: ['Gas bachti hai aur khaana barabar pakta hai', 'Khaana kaccha rehta hai', 'Cooker thanda ho jaata hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'एक बार अंदर दबाव बन जाने के बाद उसे बनाए रखने के लिए हल्की आंच काफी होती है।',
          hinglish: 'Ek baar andar pressure ban jaane ke baad use maintain rakhne ke liye slow aanch kaafi hoti hai.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'ak1-mt1',
        prompt: {
          hi: 'खुले पतीले की तुलना में प्रेशर कुकर में दाल जल्दी क्यों गलती है?',
          hinglish: 'Khule pateele ke muqable pressure cooker mein daal jaldi kyun galti hai?',
        },
        options: {
          hi: ['फंसी भाप से दबाव बढ़कर तापमान 100°C से ऊपर चला जाता है', 'कुकर में हवा नहीं होती', 'पानी कम पड़ता है', 'दाल अपने आप टूटती है'],
          hinglish: ['Phansi bhaap se pressure badh kar temperature 100°C se upar jaata hai', 'Cooker mein hawa nahi hoti', 'Paani thanda hota hai', 'Daal apne aap toot jaati hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'abk1-mt2',
        prompt: {
          hi: 'ऊँचे पहाड़ों पर खुले बर्तन में खाना पकने में ज़्यादा समय क्यों लगता है?',
          hinglish: 'Oonche pahadon par khule bartan mein khaana pakne mein zyada time kyun lagta hai?',
        },
        options: {
          hi: ['वहाँ हवा का दबाव कम होता है इसलिए पानी कम गर्मी पर ही उड़ने लगता है', 'वहाँ आग नहीं जलती', 'बर्तन छोटे होते हैं', 'नमक नहीं मिलता'],
          hinglish: ['Wahan hawa ka pressure kam hota hai isliye paani kam garmi par hi bhaap ban jaata hai', 'Wahan aag nahi jalti', 'Bartan chhote hote hain', 'Namak nahi milta'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak1-mt3',
        prompt: {
          hi: 'कुकर के ढक्कन की रबर रिंग (Gasket) का क्या काम है?',
          hinglish: 'Cooker ke dhakkan ki rubber ring (Gasket) ka kya kaam hai?',
        },
        options: {
          hi: ['भाप को किनारों से बाहर निकलने से रोकना', 'बर्तन को भारी बनाना', 'तेल सोखना', 'रंग देना'],
          hinglish: ['Bhaap ko kinaron se bahar nikalne se rokna', 'Bartan ko bhaari banana', 'Tel sokhna', 'Colour dena'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak1-mt4',
        prompt: {
          hi: 'सीटी आने के बाद आंच धीमी करने का क्या परिणाम होता है?',
          hinglish: 'Seeti aane ke baad aanch dheemi karne ka kya nateeja hota hai?',
        },
        options: {
          hi: ['दबाव बना रहता है और ईंधन (गैस) की बचत होती है', 'खाना खराब हो जाता है', 'दबाव शून्य हो जाता है', 'कुकर टूट जाता है'],
          hinglish: ['Pressure bana rehta hai aur gas ki bachat hoti hai', 'Khaana kharab hota hai', 'Pressure zero hota hai', 'Cooker toot jaata hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak1-mt5',
        prompt: {
          hi: 'कुकर बंद रहते समय दबाव बढ़ने पर सुरक्षा कौन देता है?',
          hinglish: 'Cooker band rehte waqt zyada pressure par safety kaun deta hai?',
        },
        options: {
          hi: ['सीटी और सुरक्षा वाल्व (Safety Valve)', 'चम्मच', 'प्लेट', 'पानी की बाल्टी'],
          hinglish: ['Seeti aur Safety Valve', 'Chammach', 'Plate', 'Paani ki baalti'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-kit-2',
    courseId: 'adult-sci-kitchen',
    order: 2,
    sceneKey: 'kitchen_acid_base',
    title: {
      hi: 'नींबू, बेकिंग सोडा और पेट की एसिडिटी',
      hinglish: 'Nimbu, Baking Soda aur Pet ki Acidity',
    },
    subtitle: {
      hi: 'खट्टी और क्षारीय चीज़ें मिलकर एक-दूसरे का असर शांत कैसे करती हैं',
      hinglish: 'Khatti (acid) aur base cheezein milkar ek-doosre ka asar shaant kaise karti hain',
    },
    dailyQuestion: {
      hi: 'पेट में जलन होने पर ईनो/बेकिंग सोडा लेते ही तुरंत राहत क्यों मिलती है?',
      hinglish: 'Pet mein jalan hone par Eno ya baking soda lete hi turant rahat kyun milti hai?',
    },
    analogy: {
      hi: 'एसिड और बेस तराजू के दो पलड़े जैसे हैं—जब पेट में खट्टा एसिड बढ़ जाए, तो हल्का बेस उसे बराबर कर देता है।',
      hinglish: 'Acid aur Base tarazoo ke do paldon jaise hain—jab pet mein khatta acid badh jaaye, toh halka base use balance kar deta hai.',
    },
    characterBubble: {
      hi: 'खट्टा (Acid) + नमकीन/क्षारीय (Base) = शांत पानी और बुलबुले!',
      hinglish: 'Khatta (Acid) + Base = Shaant balance aur halke bubbles!',
    },
    simpleTakeaways: {
      hi: [
        'नींबू, इमली, सिरका और दही में हल्का प्राकृतिक एसिड होता है—इसलिए वे खट्टे लगते हैं।',
        'बेकिंग सोडा, साबुन और एंटासिड (Eno) बेस होते हैं जो एसिड को शांत करते हैं।',
        'हल्दी का दाग साबुन (बेस) लगते ही लाल हो जाता है, और नींबू (एसिड) से फिर पीला हो जाता है!',
      ],
      hinglish: [
        'Nimbu, imli, sirka aur dahi mein halka natural acid hota hai—isliye woh khatte lagte hain.',
        'Baking soda, saboon aur antacid (Eno) base hote hain jo acid ko shaant karte hain.',
        'Haldi ka daag saboon (base) lagte hi laal ho jaata hai, aur nimbu (acid) se phir peela ho jaata hai!',
      ],
    },
    steps: {
      hi: [
        '1. तली या मसालेदार चीज़ से पेट में ज़्यादा एसिड बनना (जलन)।',
        '2. पानी में बेकिंग सोडा/एंटासिड (बेस) पीना।',
        '3. दोनों मिलकर शांत हो जाते हैं और जलन तुरंत कम हो जाती है।',
      ],
      hinglish: [
        '1. Tali ya masaledar cheez se pet mein zyada acid banna (jalan).',
        '2. Paani mein halka base (antacid) peena.',
        '3. Dono milkar neutralize ho jaate hain aur jalan turant kam ho jaati hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: हर एसिड खतरनाक तेज़ाब होता है जिसे छूना भी मना है।',
      hinglish: 'Myth: Har acid khatarnak tezaab hota hai jise khaana ya chhoona mana hai.',
    },
    truth: {
      hi: 'सच: संतरा, नींबू, दही और टमाटर में प्राकृतिक व सुरक्षित एसिड होते हैं जो हमारे खाने को पचाते और स्वाद देते हैं।',
      hinglish: 'Truth: Santra, nimbu, dahi aur tamatar mein natural aur safe acids hote hain jo roz ke khaane ka hissa hain.',
    },
    everydayTip: {
      hi: 'कपड़े पर हल्दी का दाग लगे तो सीधे साबुन रगड़ने से पहले नींबू या सादे पानी से धो लें, लाल धब्बा नहीं पड़ेगा।',
      hinglish: 'Kapde par haldi ka daag lage toh pehle saade paani/nimbu se dho lein, seedhe saboon se woh laal nahi hoga.',
    },
    quickQuiz: [
      {
        id: 'ak2-qq1',
        prompt: {
          hi: 'इनमें से कौन-सी चीज़ प्राकृतिक एसिड (खट्टापन) का उदाहरण है?',
          hinglish: 'Inmein se kaun-si cheez natural acid ka example hai?',
        },
        options: {
          hi: ['नींबू का रस', 'खाने का सोडा', 'चॉक'],
          hinglish: ['Nimbu ka ras', 'Baking soda', 'Chalk'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'नींबू में साइट्रिक एसिड होता है जो खट्टा स्वाद देता है।',
          hinglish: 'Nimbu mein citric acid hota hai jo khatta taste deta hai.',
        },
      },
      {
        id: 'ak2-qq2',
        prompt: {
          hi: 'कपड़े पर हल्दी के दाग पर साबुन लगाने से वह लाल क्यों हो जाता है?',
          hinglish: 'Kapde par haldi ke daag par saboon lagane se woh laal kyun ho jaata hai?',
        },
        options: {
          hi: ['क्योंकि साबुन क्षारीय (Base) होता है और हल्दी प्राकृतिक जांचक है', 'साबुन में लाल रंग होता है', 'पानी गर्म होता है'],
          hinglish: ['Kyunki saboon Base hota hai aur haldi natural indicator hai', 'Saboon mein laal rang hota hai', 'Paani garam hota hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'हल्दी बेस (साबुन) के संपर्क में आते ही लाल भूरा रंग दिखाती है।',
          hinglish: 'Haldi base (saboon) ke touch mein aate hi laal colour dikhati hai.',
        },
      },
      {
        id: 'ak2-qq3',
        prompt: {
          hi: 'पेट की जलन शांत करने वाली दवा (Antacid) किस तरह काम करती है?',
          hinglish: 'Pet ki jalan shaant karne wali dawa (Antacid) kaise kaam karti hai?',
        },
        options: {
          hi: ['हल्का बेस होकर बढ़े हुए एसिड को शांत करती है', 'एसिड को दोगुना करती है', 'खून जमाती है'],
          hinglish: ['Halka base hokar badhe hue acid ko shaant karti hai', 'Acid ko double karti hai', 'Blood jamati hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'हल्का बेस अतिरिक्त पेट के तेज़ाब को शांत करके राहत देता है।',
          hinglish: 'Halka base extra pet ke acid ko neutralize karke turant aaram deta hai.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'ak2-mt1',
        prompt: {
          hi: 'नींबू और बेकिंग सोडा मिलाने पर बुलबुले क्यों निकलते हैं?',
          hinglish: 'Nimbu aur baking soda milane par bubbles kyun nikalte hain?',
        },
        options: {
          hi: ['एसिड और बेस मिलकर गैस के बुलबुले बनाते हैं', 'बर्फ पिघलती है', 'तेल उबलता है', 'धूल उड़ती है'],
          hinglish: ['Acid aur base milkar gas ke bubbles banate hain', 'Barf pighalti hai', 'Tel ubalta hai', 'Dhool udti hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak2-mt2',
        prompt: {
          hi: 'इनमें से किसे हल्का बेस (Base) कहा जाता है?',
          hinglish: 'Inmein se kise halka Base kaha jaata hai?',
        },
        options: {
          hi: ['बेकिंग सोडा और साबुन', 'नींबू का रस', 'सिरका', 'इमली'],
          hinglish: ['Baking soda aur saboon', 'Nimbu ka ras', 'Sirka', 'Imli'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak2-mt3',
        prompt: {
          hi: 'एसिडिटी (खट्टी डकार/जलन) होने पर तुरंत राहत कैसे मिलती है?',
          hinglish: 'Acidity (jalan) hone par turant rahat kaise milti hai?',
        },
        options: {
          hi: ['हल्का बेस (जैसे एंटासिड) लेने से एसिड शांत हो जाता है', 'ज़्यादा मिर्च खाने से', 'बहुत गरम तेल पीने से', 'नींबू पर नमक लगाने से'],
          hinglish: ['Halka base (jaise antacid) lene se acid shaant ho jaata hai', 'Zyada mirch khaane se', 'Garam tel peene se', 'Nimbu par namak lagane se'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak2-mt4',
        prompt: {
          hi: 'रसोई की कौन-सी चीज़ बेस की पहचान करके रंग बदल लेती है?',
          hinglish: 'Kitchen ki kaun-si cheez base ko pehchan kar colour badal leti hai?',
        },
        options: {
          hi: ['हल्दी', 'चीनी', 'आटा', 'चावल'],
          hinglish: ['Haldi', 'Cheeni', 'Aata', 'Chawal'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak2-mt5',
        prompt: {
          hi: 'क्या नींबू और टमाटर जैसे फलों का प्राकृतिक एसिड खाना सुरक्षित है?',
          hinglish: 'Kya nimbu aur tamatar jaise phalon ka natural acid khaana safe hai?',
        },
        options: {
          hi: ['हाँ, ये हल्के व प्राकृतिक होते हैं और सेहत के लिए अच्छे हैं', 'नहीं, इन्हें कभी नहीं छूना चाहिए', 'सिर्फ रात को जहरीले होते हैं', 'इनमें पानी नहीं होता'],
          hinglish: ['Haan, yeh halke aur natural hote hain aur health ke liye achhe hain', 'Nahi, inhe kabhi nahi chhoona chahiye', 'Sirf raat ko zeher hote hain', 'Inmein paani nahi hota'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-kit-3',
    courseId: 'adult-sci-kitchen',
    order: 3,
    sceneKey: 'kitchen_soap',
    title: {
      hi: 'साबुन चिकनाई और मैल कैसे साफ करता है?',
      hinglish: 'Saboon Chiknaai aur Mail Kaise Saaf Karta Hai?',
    },
    subtitle: {
      hi: 'अकेला पानी तेल को नहीं धो सकता, पर साबुन की एक बूंद कमाल कैसे करती है',
      hinglish: 'Akela paani tel ko nahi dho sakta, par saboon ki ek boond kamaal kaise karti hai',
    },
    dailyQuestion: {
      hi: 'हाथ पर लगा तेल सिर्फ पानी से नहीं छूटता, पर साबुन लगाते ही तुरंत गायब क्यों हो जाता है?',
      hinglish: 'Haath par laga tel sirf paani se nahi chhoot-ta, par saboon lagate hi turant saaf kyun ho jaata hai?',
    },
    analogy: {
      hi: 'साबुन का एक कण "दो मुँह वाला दोस्त" है—एक हाथ तेल को पकड़ता है और दूसरा हाथ पानी को, फिर दोनों को बहा ले जाता है।',
      hinglish: 'Saboon ka ek particle "do haath wala dost" hai—ek haath tel ko pakadta hai aur doosra paani ko, phir dono ko baha le jaata hai.',
    },
    characterBubble: {
      hi: 'तेल और पानी कभी दोस्ती नहीं करते, पर साबुन दोनों के बीच पुल बना देता है!',
      hinglish: 'Tel aur paani kabhi dosti nahi karte, par saboon dono ke beech bridge bana deta hai!',
    },
    simpleTakeaways: {
      hi: [
        'चिकनाई व कीटाणुओं के ऊपर तेल की परत होती है, जिससे सादा पानी फिसल जाता है।',
        'साबुन के कण तेल की बूंद को चारों तरफ से घेरकर छोटे गोल गुच्छे बना लेते हैं।',
        '20 सेकंड तक झाग मलने से कीटाणुओं की बाहरी परत भी खुलकर पानी के साथ बह जाती है।',
      ],
      hinglish: [
        'Chiknaai aur germs ke upar oil ki layer hoti hai, jisse saaf paani fisal jaata hai.',
        'Saboon ke particles tel ki boond ko charon taraf se gher kar chhote guchhe bana lete hain.',
        '20 second tak haath malne se germs ki baahri layer khul kar paani ke saath beh jaati hai.',
      ],
    },
    steps: {
      hi: [
        '1. गंदे हाथ/कपड़े पर तेल और धूल चिपकी रहती है।',
        '2. साबुन के कण की पूँछ तेल में घुसकर उसे चारों तरफ से घेर लेती है।',
        '3. सिर वाला हिस्सा पानी से जुड़कर पूरा मैल बहा ले जाता है।',
      ],
      hinglish: [
        '1. Gande haath/kapde par tel aur dhool chipki rehti hai.',
        '2. Saboon ka ek hissa tel mein ghus kar use charon taraf se gher leta hai.',
        '3. Doosra hissa paani se jud kar poora mail baha le jaata hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: जितना ज्यादा झाग बनेगा, साबुन उतना ही कीटाणु मारेगा—सिर्फ पानी से धोना भी काफी है।',
      hinglish: 'Myth: Sirf saade paani se haath dho lena kaafi hai aur bina 20 sec ruke saboon turant kaam kar deta hai.',
    },
    truth: {
      hi: 'सच: साबुन को चिकनाई और कीटाणुओं को घेरने के लिए कम से कम 20 सेकंड मलने की जरूरत होती है।',
      hinglish: 'Truth: Saboon ko chiknaai aur germs ko gher kar todne ke liye kam se kam 20 second malne ki zaroorat hoti hai.',
    },
    everydayTip: {
      hi: 'बर्तन या हाथ धोते समय गुनगुना पानी इस्तेमाल करने से जमा हुआ घी-तेल और जल्दी पिघलकर छूट जाता है।',
      hinglish: 'Bartan ya haath dhote waqt halka gunguna paani use karne se jama hua ghee-tel aur jaldi chhoot jaata hai.',
    },
    quickQuiz: [
      {
        id: 'ak3-qq1',
        prompt: {
          hi: 'अकेला पानी हाथ से तेल क्यों नहीं छुड़ा पाता?',
          hinglish: 'Akela paani haath se tel kyun nahi chhuda paata?',
        },
        options: {
          hi: ['क्योंकि तेल और पानी आपस में नहीं मिलते', 'क्योंकि पानी सफेद होता है', 'क्योंकि तेल ठोस पत्थर है'],
          hinglish: ['Kyunki tel aur paani aapas mein mix nahi hote', 'Kyunki paani safed hota hai', 'Kyunki tel patthar hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'तेल और पानी एक-दूसरे को धक्का देते हैं, इसलिए अकेला पानी चिकनाई को बहा नहीं पाता।',
          hinglish: 'Tel aur paani aapas mein mix nahi hote, isliye akela paani chiknaai ko nahi baha paata.',
        },
      },
      {
        id: 'ak3-qq2',
        prompt: {
          hi: 'साबुन चिकनाई हटाने में कामयाब कैसे होता है?',
          hinglish: 'Saboon chiknaai hatane mein kamyab kaise hota hai?',
        },
        options: {
          hi: ['उसका एक सिरा तेल को और दूसरा सिरा पानी को पकड़ लेता है', 'वह तेल को जला देता है', 'वह पानी को जमा देता है'],
          hinglish: ['Uska ek hissa tel ko aur doosra paani ko pakad leta hai', 'Woh tel ko jala deta hai', 'Woh paani ko jama deta hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'साबुन तेल की बूंद को घेरकर पानी के साथ बहने लायक बना देता है।',
          hinglish: 'Saboon tel ki boond ko gher kar paani ke saath behne laayak bana deta hai.',
        },
      },
      {
        id: 'ak3-qq3',
        prompt: {
          hi: 'साबुन से कम से कम कितनी देर हाथ धोने की सलाह दी जाती है?',
          hinglish: 'Saboon se kam se kam kitni der haath dhone ki salah di jaati hai?',
        },
        options: {
          hi: ['2 सेकंड', '20 सेकंड', '10 मिनट'],
          hinglish: ['2 second', '20 second', '10 minute'],
        },
        correctIndex: 1,
        explanation: {
          hi: '20 सेकंड में साबुन हर उंगली और नाखून के पास के कीटाणुओं को ढीला कर देता है।',
          hinglish: '20 second mein saboon har ungli ke paas ke germs aur tel ko tod kar baha deta hai.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'ak3-mt1',
        prompt: {
          hi: 'तेल और पानी के बीच "पुल" का काम कौन करता है?',
          hinglish: 'Tel aur paani ke beech "bridge" ka kaam kaun karta hai?',
        },
        options: {
          hi: ['साबुन या डिटर्जेंट', 'सूखी मिट्टी', 'लकड़ी', 'कागज'],
          hinglish: ['Saboon ya detergent', 'Sookhi mitti', 'Lakdi', 'Kagaz'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak3-mt2',
        prompt: {
          hi: 'हाथ धोते समय साबुन को कम से कम 20 सेकंड क्यों मलना चाहिए?',
          hinglish: 'Haath dhote waqt saboon ko kam se kam 20 second kyun malna chahiye?',
        },
        options: {
          hi: ['ताकि साबुन तेल और कीटाणुओं की परत को तोड़ सके', 'ताकि पानी ठंडा हो जाए', 'सिर्फ आदत के लिए', 'हाथ सुखाने के लिए'],
          hinglish: ['Taaki saboon tel aur germs ki layer ko tod sake', 'Taaki paani thanda ho jaaye', 'Sirf shauk ke liye', 'Haath sukhane ke liye'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak3-mt3',
        prompt: {
          hi: 'चिकने बर्तन धोने में हल्का गुनगुना पानी मदद क्यों करता है?',
          hinglish: 'Chikne bartan dhone mein halka gunguna paani madad kyun karta hai?',
        },
        options: {
          hi: ['गर्मी से जमा हुआ घी-तेल पिघलकर आसानी से छूटता है', 'बर्तन छोटे हो जाते हैं', 'साबुन गायब हो जाता है', 'बर्तन ठंडे रहते हैं'],
          hinglish: ['Garmi se jama hua ghee-tel pighal kar aasaani se chhoot-ta hai', 'Bartan chhote hote hain', 'Saboon gayab hota hai', 'Bartan thande rehte hain'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak3-mt4',
        prompt: {
          hi: 'साबुन का अणु (कण) तेल की बूंद के साथ क्या करता है?',
          hinglish: 'Saboon ka particle tel ki boond ke saath kya karta hai?',
        },
        options: {
          hi: ['उसे चारों तरफ से घेरकर पानी के साथ बहा ले जाता है', 'उसे लोहे में बदल देता है', 'उसे कपड़ों में पक्का चिपका देता है', 'उसे गायब कर देता है बिना पानी के'],
          hinglish: ['Use charon taraf se gher kar paani ke saath baha le jaata hai', 'Use lohe mein badal deta hai', 'Use kapde mein pakka chipka deta hai', 'Use bina paani udha deta hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak3-mt5',
        prompt: {
          hi: 'खाने से पहले हाथ धोना क्यों जरूरी है?',
          hinglish: 'Khaane se pehle haath dhona kyun zaroori hai?',
        },
        options: {
          hi: ['हाथ के अदृश्य कीटाणु खाने के साथ पेट में जाने से रुकते हैं', 'खाना मीठा लगता है', 'हाथ गरम होते हैं', 'प्यास नहीं लगती'],
          hinglish: ['Haath ke invisible germs khaane ke saath pet mein jaane se rukte hain', 'Khaana meetha lagta hai', 'Haath garam hote hain', 'Pyaas nahi lagti'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-kit-4',
    courseId: 'adult-sci-kitchen',
    order: 4,
    sceneKey: 'kitchen_ferment',
    title: {
      hi: 'दूध से दही और इडली का बैटर कैसे फूलता है?',
      hinglish: 'Doodh se Dahi aur Idli ka Batter Kaise Phoolta Hai?',
    },
    subtitle: {
      hi: 'अच्छे सूक्ष्म जीवाणु (दोस्त बैक्टीरिया) हमारी रसोई में कैसे मदद करते हैं',
      hinglish: 'Achhe friendly bacteria hamari kitchen mein kaise madad karte hain',
    },
    dailyQuestion: {
      hi: 'गुनगुने दूध में एक चम्मच जामन डालते ही रात भर में पूरा बर्तन गाढ़ा दही कैसे बन जाता है?',
      hinglish: 'Gungune doodh mein ek chammach jaman daalte hi raat bhar mein poora bartan gaadha dahi kaise ban jaata hai?',
    },
    analogy: {
      hi: 'जैसे एक अच्छा कारीगर अपनी टीम बढ़ा लेता है, वैसे एक चम्मच दही के अच्छे जीवाणु गुनगुने दूध में करोड़ों दोस्त बना लेते हैं।',
      hinglish: 'Jaise ek achha karigar apni team badha leta hai, waise ek chammach dahi ke achhe bacteria gungune doodh mein crore-on dost bana lete hain.',
    },
    characterBubble: {
      hi: 'सभी बैक्टीरिया दुश्मन नहीं होते—दही और इडली वाले बैक्टीरिया हमारे पेट के पक्के दोस्त हैं!',
      hinglish: 'Saare bacteria dushman nahi hote—dahi aur idli wale bacteria hamare pet ke pakke dost hain!',
    },
    simpleTakeaways: {
      hi: [
        'गुनगुना दूध (ना ज़्यादा गरम, ना ठंडा) अच्छे बैक्टीरिया के बढ़ने के लिए सबसे आरामदेह मौसम है।',
        'ये दोस्त दूध की प्राकृतिक मिठास को हल्के खट्टे रस में बदलते हैं जिससे दूध का प्रोटीन जमकर दही बन जाता है।',
        'इडली, डोसा और ढोकला के घोल में खमीर हवा के छोटे बुलबुले भरकर उसे नरम व स्पंजी बना देता है।',
      ],
      hinglish: [
        'Gunguna doodh (na zyada garam, na thanda) achhe bacteria ke badhne ke liye best mausam hai.',
        'Yeh dost doodh ki natural mithas ko halke khatte ras mein badalte hain jisse doodh jam kar dahi ban jaata hai.',
        'Idli, dosa aur dhokla ke batter mein khameer chhote air bubbles bhar kar use soft aur spongy bana deta hai.',
      ],
    },
    steps: {
      hi: [
        '1. गुनगुने दूध में थोड़ा सा पुराना दही (जामन) मिलाना।',
        '2. गर्म व शांत जगह पर ढककर रखना ताकि अच्छे बैक्टीरिया तेजी से बढ़ें।',
        '3. कुछ घंटों में हल्का खट्टापन और गाढ़ा, पेट के लिए फायदेमंद दही तैयार!',
      ],
      hinglish: [
        '1. Gungune doodh mein thoda sa purana dahi (jaman) milana.',
        '2. Garam aur shaant jagah dhak kar rakhna taaki achhe bacteria tezi se badhein.',
        '3. Kuch ghanton mein halka khattapan aur gaadha, pet ke liye healthy dahi taiyar!',
      ],
    },
    myth: {
      hi: 'अफवाह: सारे कीटाणु/बैक्टीरिया बीमारी फैलाते हैं और फ्रिज के अंदर भी दही जम जाता है।',
      hinglish: 'Myth: Saare bacteria beemari failate hain aur fridge ke andar bhi dahi aaram se jam jaata hai.',
    },
    truth: {
      hi: 'सच: दही व इडली के दोस्त बैक्टीरिया पाचन सुधारते हैं, और ठंड में वे सो जाते हैं इसलिए फ्रिज में दही नहीं जमता।',
      hinglish: 'Truth: Dahi aur idli ke good bacteria digestion sudharte hain, aur thand mein woh so jaate hain isliye fridge mein dahi nahi jamta.',
    },
    everydayTip: {
      hi: 'सर्दियों में दही जमाते वक्त बर्तन को किसी मोटे तौलिये या कैसरोल में लपेटकर रखें—दही बढ़िया और गाढ़ा जमेगा।',
      hinglish: 'Sardiyon mein dahi jamate waqt bartan ko kisi mote towel ya casserole mein lapet kar rakhein—dahi badhiya aur gaadha jamega.',
    },
    quickQuiz: [
      {
        id: 'ak4-qq1',
        prompt: {
          hi: 'बहुत उबलते गरम दूध में जामन डालने पर दही क्यों नहीं जमता?',
          hinglish: 'Bahut ubalte garam doodh mein jaman daalne par dahi kyun nahi jamta?',
        },
        options: {
          hi: ['ज़्यादा गर्मी से अच्छे बैक्टीरिया मर जाते हैं', 'दूध मीठा हो जाता है', 'चम्मच पिघल जाती है'],
          hinglish: ['Zyada garmi se achhe bacteria mar jaate hain', 'Doodh meetha ho jaata hai', 'Chammach pighalti hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'दही जमाने वाले जीवाणु उबलती गर्मी सह नहीं पाते, इसलिए दूध हमेशा गुनगुना होना चाहिए।',
          hinglish: 'Dahi jamane wale bacteria zyada ubaal seh nahi paate, isliye doodh hamesha gunguna hona chahiye.',
        },
      },
      {
        id: 'ak4-qq2',
        prompt: {
          hi: 'इडली या ब्रेड को नरम और जालीदार कौन बनाता है?',
          hinglish: 'Idli ya bread ko soft aur jaalidar kaun banata hai?',
        },
        options: {
          hi: ['खमीर से बनने वाले हवा के बारीक बुलबुले', 'लोहे का टुकड़ा', 'ठंडी बर्फ'],
          hinglish: ['Fermentation se banne wale hawa ke baareek bubbles', 'Lohe ka tukda', 'Thandi barf'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'खमीर उठाने पर हल्की गैस के बुलबुले घोल में फंसकर उसे हल्का व स्पंजी बनाते हैं।',
          hinglish: 'Fermentation ke waqt halki gas ke bubbles batter mein phans kar use halka aur soft banate hain.',
        },
      },
      {
        id: 'ak4-qq3',
        prompt: {
          hi: 'दही खाना हमारे पेट के लिए अच्छा क्यों माना जाता है?',
          hinglish: 'Dahi khaana hamare pet ke liye achha kyun maana jaata hai?',
        },
        options: {
          hi: ['इसमें पाचन में मदद करने वाले अच्छे प्रोबायोटिक जीवाणु होते हैं', 'यह लोहा होता है', 'इससे प्यास बिल्कुल बंद होती है'],
          hinglish: ['Ismein digestion mein madad karne wale achhe probiotic bacteria hote hain', 'Yeh loha hota hai', 'Isse pyaas band hoti hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'दही के अच्छे बैक्टीरिया आंतों को मजबूत और पेट को ठंडा रखते हैं।',
          hinglish: 'Dahi ke good bacteria aanton ko healthy aur pet ko aaram dete hain.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'ak4-mt1',
        prompt: {
          hi: 'दूध से दही जमने में मुख्य भूमिका किसकी होती है?',
          hinglish: 'Doodh se dahi jamne mein main role kiska hota hai?',
        },
        options: {
          hi: ['अच्छे और फायदेमंद बैक्टीरिया (लैक्टोबैसिलस) की', 'चाय की पत्ती की', 'नमक की', 'तेज़ धूप की'],
          hinglish: ['Achhe aur healthy bacteria (Lactobacillus) ki', 'Chai patti ki', 'Namak ki', 'Tez dhoop ki'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak4-mt2',
        prompt: {
          hi: 'दही जमाने के लिए दूध का तापमान कैसा होना चाहिए?',
          hinglish: 'Dahi jamane ke liye doodh ka temperature kaisa hona chahiye?',
        },
        options: {
          hi: ['उंगली सह सके उतना हल्का गुनगुना', 'बर्फ जैसा ठंडा', 'खौलता हुआ उबलता दूध', 'जमा हुआ बर्फ'],
          hinglish: ['Ungli seh sake utna halka gunguna', 'Barf jaisa thanda', 'Khaulta hua ubalta doodh', 'Jama hua barf'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak4-mt3',
        prompt: {
          hi: 'सर्दियों में दही जमाने में ज़्यादा समय क्यों लगता है?',
          hinglish: 'Sardiyon mein dahi jamne mein zyada time kyun lagta hai?',
        },
        options: {
          hi: ['ठंड में अच्छे जीवाणु धीरे-धीरे बढ़ते हैं', 'ठंड में दूध गायब हो जाता है', 'चम्मच काम नहीं करती', 'सूरज नहीं निकलता'],
          hinglish: ['Thand mein achhe bacteria dheere-dheere badhte hain', 'Thand mein doodh gayab hota hai', 'Chammach kaam nahi karti', 'Sooraj nahi nikalta'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak4-mt4',
        prompt: {
          hi: 'इडली के घोल को रात भर रखने से वह फूलकर ऊपर क्यों आ जाता है?',
          hinglish: 'Idli ke batter ko raat bhar rakhne se woh phool kar upar kyun aa jaata hai?',
        },
        options: {
          hi: ['खमीर उठने (Fermentation) से बनी हवा के बुलबुलों के कारण', 'बर्तन छोटा होने से', 'सिर्फ पानी डालने से', 'हवा चलने से'],
          hinglish: ['Fermentation se bani hawa ke bubbles ke kaaran', 'Bartan chhota hone se', 'Sirf paani daalne se', 'Hawa chalne se'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak4-mt5',
        prompt: {
          hi: 'दही जम जाने के बाद उसे फ्रिज में क्यों रख दिया जाता है?',
          hinglish: 'Dahi jam jaane ke baad use fridge mein kyun rakh diya jaata hai?',
        },
        options: {
          hi: ['ताकि ठंड से बैक्टीरिया की रफ्तार थमे और दही ज़्यादा खट्टा न हो', 'ताकि वह फिर से दूध बन जाए', 'ताकि वह पत्थर बन जाए', 'रंग बदलने के लिए'],
          hinglish: ['Taaki thand se bacteria ki speed ruke aur dahi zyada khatta na ho', 'Taaki woh phir doodh ban jaaye', 'Taaki woh patthar bane', 'Colour badalne ke liye'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-kit-5',
    courseId: 'adult-sci-kitchen',
    order: 5,
    sceneKey: 'kitchen_nutrition',
    title: {
      hi: 'विटामिन, प्रोटीन और रोज़ के खाने का बैलेंस',
      hinglish: 'Vitamin, Protein aur Roz ke Khaane ka Balance',
    },
    subtitle: {
      hi: 'हमारी भारतीय थाली में ऊर्जा, मज़बूती और सुरक्षा का सही तालमेल क्या है',
      hinglish: 'Hamari Indian thali mein energy, strength aur protection ka sahi balance kya hai',
    },
    dailyQuestion: {
      hi: 'सिर्फ पेट भर चावल या रोटी खा लेने के बाद भी शरीर में कमज़ोरी क्यों रह जाती है?',
      hinglish: 'Sirf pet bhar chawal ya roti kha lene ke baad bhi body mein kamzori kyun reh jaati hai?',
    },
    analogy: {
      hi: 'घर बनाने के लिए सिर्फ मज़दूर (ऊर्जा) काफी नहीं—ईंट-सीमेंट (प्रोटीन) और पेंट-मरम्मत (विटामिन) भी उतने ही जरूरी हैं।',
      hinglish: 'Ghar banane ke liye sirf mazdoor (energy) kaafi nahi—eent-cement (protein) aur maintenance (vitamins) bhi utne hi zaroori hain.',
    },
    characterBubble: {
      hi: 'दाल-चने से ताकत (प्रोटीन), रोटी से एनर्जी, और सब्ज़ी-फल से बीमारियों से बचाव!',
      hinglish: 'Daal-chane se muscles (protein), roti se energy, aur sabzi-fruit se beemariyon se bachaav!',
    },
    simpleTakeaways: {
      hi: [
        'रोटी, चावल और आलू हमें तुरंत चलने-फिरने की ऊर्जा (Carbs) देते हैं।',
        'दाल, पनीर, दूध, सोया, अंडा या चना मांसपेशियों और टूट-फूट की मरम्मत (Protein) करते हैं।',
        'रंग-बिरंगी सब्ज़ियाँ व फल (विटामिन व मिनरल) आंखों, त्वचा और इम्यूनिटी को चमकदार रखते हैं।',
      ],
      hinglish: [
        'Roti, chawal aur aalu humein roz chalne-phirne ki turant energy (Carbs) dete hain.',
        'Daal, paneer, doodh, soya, anda ya chana muscles aur body ki repair (Protein) karte hain.',
        'Rang-birangi sabziyan aur fruits (Vitamins & Minerals) aankhon, skin aur immunity ko fit rakhte hain.',
      ],
    },
    steps: {
      hi: [
        '1. थाली का आधा हिस्सा: हरी सब्ज़ियाँ व सलाद (विटामिन व फाइबर)।',
        '2. एक-चौथाई हिस्सा: गाढ़ी दाल, दही, पनीर या चना (प्रोटीन)।',
        '3. एक-चौथाई हिस्सा: रोटी या चावल (काम करने की ऊर्जा)।',
      ],
      hinglish: [
        '1. Thali ka aadha hissa: Hari sabziyan aur salad (Vitamins & Fiber).',
        '2. Ek-chauthai hissa: Gaadhi daal, dahi, paneer ya chana (Protein).',
        '3. Ek-chauthai hissa: Roti ya chawal (Kaam karne ki energy).',
      ],
    },
    myth: {
      hi: 'अफवाह: सिर्फ पतली दाल का पानी पी लेने से ही पूरा प्रोटीन मिल जाता है और घी-तेल बिल्कुल जहर है।',
      hinglish: 'Myth: Sirf patli daal ka paani peene se poora protein mil jaata hai aur thoda ghee-tel bhi nuksan karta hai.',
    },
    truth: {
      hi: 'सच: प्रोटीन दाल के दानों में होता है न कि सिर्फ पानी में, और थोड़ा अच्छा घी/तेल कुछ विटामिन पचाने के लिए जरूरी है।',
      hinglish: 'Truth: Asli protein daal ke daanon mein hota hai, aur thoda achha ghee/tel kuch vitamins ko body mein lene ke liye zaroori hai.',
    },
    everydayTip: {
      hi: 'थाली में कम से कम 3 रंग जरूर शामिल करें—जैसे हरी सब्ज़ी, पीली दाल और लाल टमाटर/गाजर सलाद!',
      hinglish: 'Apni thali mein kam se kam 3 colours zaroor rakhein—jaise hari sabzi, peeli daal aur laal tamatar/gajar salad!',
    },
    quickQuiz: [
      {
        id: 'ak5-qq1',
        prompt: {
          hi: 'शरीर की मांसपेशियों की मरम्मत और मजबूती के लिए सबसे जरूरी क्या है?',
          hinglish: 'Body ki muscles ki repair aur strength ke liye sabse zaroori kya hai?',
        },
        options: {
          hi: ['प्रोटीन (दाल, पनीर, चना, दूध)', 'सिर्फ चीनी', 'सिर्फ कोल्ड ड्रिंक'],
          hinglish: ['Protein (daal, paneer, chana, doodh)', 'Sirf cheeni', 'Sirf cold drink'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'प्रोटीन शरीर की ईंट-सीमेंट है जो हर उम्र में ताकत बनाए रखता है।',
          hinglish: 'Protein body ki eent-cement hai jo har umar mein taakat aur muscles banaye rakhta hai.',
        },
      },
      {
        id: 'ak5-qq2',
        prompt: {
          hi: 'सलाद और हरी सब्ज़ियाँ मुख्य रूप से क्या देती हैं?',
          hinglish: 'Salad aur hari sabziyan main roop se kya deti hain?',
        },
        options: {
          hi: ['विटामिन, खनिज और फाइबर', 'सिर्फ नमक', 'तला हुआ तेल'],
          hinglish: ['Vitamins, minerals aur fiber', 'Sirf namak', 'Fried oil'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'ये सुरक्षा कवच और पाचन को दुरुस्त रखने में मदद करती हैं।',
          hinglish: 'Yeh body ki immunity aur digestion ko bilkul fit rakhne mein madad karti hain.',
        },
      },
      {
        id: 'ak5-qq3',
        prompt: {
          hi: 'संतुलित भारतीय थाली का आसान नियम क्या है?',
          hinglish: 'Balanced Indian thali ka aasaan niyam kya hai?',
        },
        options: {
          hi: ['आधी थाली सब्ज़ी-सलाद, चौथाई प्रोटीन और चौथाई रोटी/चावल', 'पूरी थाली सिर्फ मिठाई', 'सिर्फ समोसे'],
          hinglish: ['Aadhi thali sabzi-salad, chauthai protein aur chauthai roti/chawal', 'Poori thali sirf mithai', 'Sirf samose'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'इस अनुपात से ऊर्जा, प्रोटीन और विटामिन सब संतुलित मिलते हैं।',
          hinglish: 'Is ratio se energy, protein aur vitamins sab ek saath balanced milte hain.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'ak5-mt1',
        prompt: {
          hi: 'इनमें से कौन-सा भोजन हमें मुख्य रूप से प्रोटीन देता है?',
          hinglish: 'Inmein se kaun-sa bhojan humein main roop se Protein deta hai?',
        },
        options: {
          hi: ['दालें, चना, पनीर, दूध और सोयाबीन', 'सिर्फ शक्कर', 'केवल सादा पानी', 'नमक'],
          hinglish: ['Daal, chana, paneer, doodh aur soyabean', 'Sirf cheeni', 'Sirf saaf paani', 'Namak'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak5-mt2',
        prompt: {
          hi: 'रोटी और चावल का मुख्य काम शरीर को क्या देना है?',
          hinglish: 'Roti aur chawal ka main kaam body ko kya dena hai?',
        },
        options: {
          hi: ['काम करने की तुरंत ऊर्जा (Carbohydrates)', 'सिर्फ बाल काले करना', 'दाँत निकालना', 'नींद खत्म करना'],
          hinglish: ['Kaam karne ki turant energy (Carbohydrates)', 'Sirf baal kaale karna', 'Daant nikalna', 'Neend khatam karna'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak5-mt3',
        prompt: {
          hi: 'खाने में अलग-अलग रंग के फल व सब्ज़ियाँ क्यों खाने चाहिए?',
          hinglish: 'Khaane mein alag-alag rang ke fruits aur sabziyan kyun khaani chahiye?',
        },
        options: {
          hi: ['हर रंग अलग विटामिन और सुरक्षा तत्व देता है', 'सिर्फ प्लेट सुंदर दिखने के लिए', 'वजन घटाने के लिए खाना छोड़ने को', 'ताकि प्यास न लगे'],
          hinglish: ['Har rang alag vitamin aur safety nutrients deta hai', 'Sirf plate sundar dikhne ke liye', 'Khaana chhodne ke liye', 'Taaki pyaas na lage'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak5-mt4',
        prompt: {
          hi: 'थोड़ी मात्रा में शुद्ध घी या कच्ची घानी का तेल खाने का क्या फायदा है?',
          hinglish: 'Thodi matra mein shuddh ghee ya tel khaane ka kya fayda hai?',
        },
        options: {
          hi: ['कुछ जरूरी विटामिन शरीर में घुलकर काम कर पाते हैं और जोड़ लचीले रहते हैं', 'बिल्कुल कोई फायदा नहीं', 'हड्डियाँ टूटती हैं', 'नींद गायब होती है'],
          hinglish: ['Kuch zaroori vitamins body mein ghul kar kaam karte hain aur joints smooth rehte hain', 'Bilkul koi fayda nahi', 'Haddiyan toot-ti hain', 'Neend gayab hoti hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'ak5-mt5',
        prompt: {
          hi: 'केवल पतली दाल का पानी पीने के बजाय गाढ़ी दाल क्यों खानी चाहिए?',
          hinglish: 'Sirf patli daal ka paani peene ke bajaye gaadhi daal kyun khaani chahiye?',
        },
        options: {
          hi: ['क्योंकि असली प्रोटीन दाल के दानों में होता है', 'पानी बेस्वाद होता है', 'गाढ़ी दाल ठंडी रहती है', 'चम्मच भरने के लिए'],
          hinglish: ['Kyunki asli protein daal ke daanon mein hota hai', 'Paani be-swaad hota hai', 'Gaadhi daal thandi rehti hai', 'Chammach bharne ke liye'],
        },
        correctIndex: 0,
      },
    ],
  },

  // ======================== 3. ELECTRICITY & GADGETS ========================
  {
    id: 'adult-tech-1',
    courseId: 'adult-sci-tech',
    order: 1,
    sceneKey: 'tech_electricity',
    title: {
      hi: 'बिजली, वोल्टेज और MCB स्विच की सुरक्षा',
      hinglish: 'Bijli, Voltage aur MCB Switch ki Suraksha',
    },
    subtitle: {
      hi: 'पाइप में पानी के दबाव जैसा वोल्टेज और घर में शॉर्ट-सर्किट से बचाव',
      hinglish: 'Pipe mein paani ke pressure jaisa Voltage aur ghar mein short-circuit se bachaav',
    },
    dailyQuestion: {
      hi: 'वोल्टेज कम-ज़्यादा होने पर बल्ब धीमा क्यों होता है और MCB अचानक नीचे क्यों गिर जाती है?',
      hinglish: 'Voltage kam-zyada hone par bulb dheema kyun hota hai aur MCB achanak neeche kyun gir jaati hai?',
    },
    analogy: {
      hi: 'बिजली का तार पानी के पाइप जैसा है: वोल्टेज पानी का धक्का (प्रेशर) है और करंट बहते पानी की धार है।',
      hinglish: 'Bijli ka taar paani ke pipe jaisa hai: Voltage paani ka dhakka (pressure) hai aur Current behte paani ki dhaar hai.',
    },
    characterBubble: {
      hi: 'MCB घर का स्मार्ट चौकीदार है—तार गरम होते ही तुरंत बिजली काटकर आग से बचाता है!',
      hinglish: 'MCB ghar ka smart chowkidar hai—taar garam hote hi turant bijli kaat kar aag se bachata hai!',
    },
    simpleTakeaways: {
      hi: [
        'करंट हमेशा पूरा गोल चक्कर (सर्कल) चाहता है—स्विच बंद करते ही रास्ता टूटता है और बल्ब बुझता है।',
        '3-पिन प्लग में ऊपर वाला मोटा पिन "अर्थिंग" है जो करंट का झटका लगने पर उसे ज़मीन में भेज देता है।',
        'एक ही सॉकेट में कई भारी मशीनें (हीटर, गीजर) लगाने से तार गरम होते हैं और MCB ट्रिप हो जाती है।',
      ],
      hinglish: [
        'Current hamesha poora gol rasta (circuit) chahta hai—switch band karte hi rasta toot-ta hai aur bulb bujhta hai.',
        '3-pin plug mein upar wala mota pin "Earthing" hai jo jhatka lagne se pehle extra bijli zameen mein bhej deta hai.',
        'Ek hi socket mein kai heavy machines lagane se taar garam hote hain aur MCB trip ho jaati hai.',
      ],
    },
    steps: {
      hi: [
        '1. खंभे से वोल्टेज धक्का देकर बिजली को घर के तारों में भेजता है।',
        '2. स्विच दबाते ही बल्ब या पंखे तक बिजली का पूरा रास्ता जुड़ जाता है।',
        '3. गलती से ज्यादा बोझ पड़ने पर MCB खुद गिरकर उपकरण व घर सुरक्षित रखती है।',
      ],
      hinglish: [
        '1. Khambhe se Voltage push dekar bijli ko ghar ke taaron mein bhejta hai.',
        '2. Switch dabate hi bulb ya pankhe tak bijli ka poora rasta jud jaata hai.',
        '3. Galti se zyada load padne par MCB khud gir kar machine aur ghar safe rakhti hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: रबर की चप्पल के बिना बिजली छूना ठीक है या बार-बार गिरती MCB को तार से बांध देना चाहिए।',
      hinglish: 'Myth: Baar-baar girne wali MCB ko pakka baandh dena chahiye taaki light na jaaye.',
    },
    truth: {
      hi: 'सच: MCB का गिरना खतरे की चेतावनी है—उसे बांधने से घर के तारों में आग लग सकती है, पहले खराबी ठीक कराएं।',
      hinglish: 'Truth: MCB ka girna khatre ki warning hai—use baandhne se aag lag sakti hai, hamesha fault check karayein.',
    },
    everydayTip: {
      hi: 'गीले हाथों से कभी स्विच न छुएं और कूलर/फ्रिज में हमेशा 3-पिन वाला सही अर्थिंग प्लग ही लगाएं।',
      hinglish: 'Geele haathon se kabhi switch na chhuein aur cooler/fridge mein hamesha 3-pin earthing plug hi lagayein.',
    },
    quickQuiz: [
      {
        id: 'at1-qq1',
        prompt: {
          hi: 'पानी के पाइप वाले उदाहरण में "वोल्टेज" किसकी तरह होता है?',
          hinglish: 'Paani ke pipe wale example mein "Voltage" kiski tarah hota hai?',
        },
        options: {
          hi: ['पानी को आगे धकेलने वाला दबाव (Pressure)', 'पाइप का रंग', 'पानी का स्वाद'],
          hinglish: ['Paani ko aage dhakelne wala Pressure', 'Pipe ka colour', 'Paani ka swaad'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'वोल्टेज वह धक्का है जो बिजली को तारों के अंदर आगे चलाता है।',
          hinglish: 'Voltage woh push (dhakka) hai jo bijli ko taaron mein aage chalata hai.',
        },
      },
      {
        id: 'at1-qq2',
        prompt: {
          hi: '3-पिन प्लग में ऊपर वाला मोटा पिन (Earthing) क्यों होता है?',
          hinglish: '3-pin plug mein upar wala mota pin (Earthing) kyun hota hai?',
        },
        options: {
          hi: ['अतिरिक्त करंट को ज़मीन में भेजकर झटके से बचाने के लिए', 'सिर्फ डिज़ाइन के लिए', 'ताकि प्लग भारी दिखे'],
          hinglish: ['Extra current ko zameen mein bhej kar electric shock se bachane ke liye', 'Sirf design ke liye', 'Taaki plug bhaari lage'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'अगर किसी फ्रिज या कूलर की बॉडी में करंट उतरे, तो अर्थिंग उसे सुरक्षित धरती में भेज देती है।',
          hinglish: 'Agar kisi machine ki body mein current aaye, toh earthing use safe zameen mein bhej deti hai.',
        },
      },
      {
        id: 'at1-qq3',
        prompt: {
          hi: 'घर में MCB बार-बार ट्रिप (बंद) हो तो क्या करना चाहिए?',
          hinglish: 'Ghar mein MCB baar-baar trip (band) ho toh kya karna chahiye?',
        },
        options: {
          hi: ['भारी उपकरण बंद करके तार या शॉर्ट-सर्किट की जांच कराएं', 'MCB को टेप से चिपका दें', 'पानी डालें'],
          hinglish: ['Heavy machines band karke taar ya fault check karayein', 'MCB ko tape se chipka dein', 'Paani daalein'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'MCB खतरे को भांपकर अपने आप बंद होती है—जांच करके ही दोबारा चालू करें।',
          hinglish: 'MCB khatre ko dekh kar band hoti hai—pehle overload ya fault theek karayein.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'at1-mt1',
        prompt: {
          hi: 'बिजली के मामले में "वोल्टेज" को सबसे आसान शब्दों में क्या कहेंगे?',
          hinglish: 'Bijli ke maamle mein "Voltage" ko sabse aasaan shabdon mein kya kahenge?',
        },
        options: {
          hi: ['तारों में बिजली को धकेलने वाला दबाव', 'बल्ब की रोशनी का रंग', 'तार की लंबाई', 'मीटर का डब्बा'],
          hinglish: ['Taaron mein bijli ko dhakelne wala pressure', 'Bulb ki roshni ka rang', 'Taar ki lambai', 'Meter ka dabba'],
        },
        correctIndex: 0,
      },
      {
        id: 'at1-mt2',
        prompt: {
          hi: 'घर के बिजली बोर्ड में MCB स्विच का सबसे बड़ा फायदा क्या है?',
          hinglish: 'Ghar ke bijli board mein MCB switch ka sabse bada fayda kya hai?',
        },
        options: {
          hi: ['शॉर्ट-सर्किट या ज़्यादा लोड होने पर अपने आप बिजली काटकर आग से बचाती है', 'बिजली का बिल आधा करती है', 'पंखा तेज़ चलाती है', 'कमरे में रोशनी फैलाती है'],
          hinglish: ['Short-circuit ya zyada load par apne aap bijli kaat kar aag se bachati hai', 'Bill aadha karti hai', 'Pankha tez chalati hai', 'Room mein roshni karti hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'at1-mt3',
        prompt: {
          hi: 'कंप्यूटर, फ्रिज या कूलर के 3-पिन प्लग का तीसरा (मोटा) पिन क्या काम करता है?',
          hinglish: 'Fridge ya cooler ke 3-pin plug ka teesra (mota) pin kya kaam karta hai?',
        },
        options: {
          hi: ['अर्थिंग (करंट लीक होने पर झटके से सुरक्षा)', 'मशीन को ठंडा करना', 'आवाज़ कम करना', 'सिर्फ पकड़ मजबूत करना'],
          hinglish: ['Earthing (current leak hone par shock se suraksha)', 'Machine thanda karna', 'Awaaz kam karna', 'Sirf pakad banana'],
        },
        correctIndex: 0,
      },
      {
        id: 'at1-mt4',
        prompt: {
          hi: 'स्विच ऑफ करने पर कमरे की लाइट तुरंत क्यों बंद हो जाती है?',
          hinglish: 'Switch off karne par kamre ki light turant kyun band ho jaati hai?',
        },
        options: {
          hi: ['क्योंकि बिजली के बहने का गोल रास्ता बीच से कट जाता है', 'क्योंकि बल्ब टूट जाता है', 'क्योंकि खंभे से तार हट जाता है', 'क्योंकि हवा बंद हो जाती है'],
          hinglish: ['Kyunki bijli ke behne ka gol rasta beech se cut jaata hai', 'Kyunki bulb toot jaata hai', 'Kyunki khambhe se taar hat-ta hai', 'Kyunki hawa band hoti hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'at1-mt5',
        prompt: {
          hi: 'गीले हाथों से बिजली का स्विच न छूने की सलाह क्यों दी जाती है?',
          hinglish: 'Geele haathon se bijli ka switch na chhoone ki salah kyun di jaati hai?',
        },
        options: {
          hi: ['क्योंकि पानी में बिजली तेज़ी से बहती है जिससे करंट का झटका लग सकता है', 'क्योंकि स्विच गंदा हो जाता है', 'क्योंकि लाइट पीली हो जाती है', 'क्योंकि पानी सूख जाता है'],
          hinglish: ['Kyunki paani mein bijli tezi se behti hai jisse shock lag sakta hai', 'Kyunki switch ganda hota hai', 'Kyunki light peeli hoti hai', 'Kyunki paani sookhta hai'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-tech-2',
    courseId: 'adult-sci-tech',
    order: 2,
    sceneKey: 'tech_cooling',
    title: {
      hi: 'फ्रिज और AC कमरा कैसे ठंडा रखते हैं?',
      hinglish: 'Fridge aur AC Kamra Kaise Thanda Rakhte Hain?',
    },
    subtitle: {
      hi: 'ये ठंडक बनाते नहीं, बल्कि अंदर की गर्मी को बाहर फेंक देते हैं!',
      hinglish: 'Yeh thandak banate nahi, balki andar ki garmi ko bahar phenk dete hain!',
    },
    dailyQuestion: {
      hi: 'फ्रिज के अंदर तो इतनी ठंडक होती है, फिर फ्रिज के पीछे या AC के बाहर इतनी गर्म हवा क्यों निकलती है?',
      hinglish: 'Fridge ke andar itni thandak hoti hai, par fridge ke peeche ya AC ke bahar itni garam hawa kyun nikalti hai?',
    },
    analogy: {
      hi: 'जैसे स्पंज गीली मेज़ से पानी सोखकर बाहर सिंक में निचोड़ देता है, वैसे फ्रिज अंदर की गर्मी सोखकर बाहर की हवा में छोड़ता है।',
      hinglish: 'Jaise sponge geeli table se paani sokh kar bahar sink mein nichod deta hai, waise fridge andar ki garmi sokh kar bahar phenkta hai.',
    },
    characterBubble: {
      hi: 'ठंडक कोई अलग चीज़ नहीं—बस गर्मी को एक जगह से उठाकर बाहर कर देना है!',
      hinglish: 'Thandak koi alag cheez nahi—bas garmi ko andar se utha kar bahar nikal dena hai!',
    },
    simpleTakeaways: {
      hi: [
        'जब हाथ पर स्पिरिट या पानी सूखता है तो ठंडा लगता है—भाप बनते समय वह हमारी गर्मी खींच लेती है।',
        'फ्रिज और AC के अंदर खास गैस पाइपों में घूमकर अंदर की गर्मी सोखती है।',
        'कंप्रेसर उस गर्मी को पीछे लगी जाली (या बाहर वाले बॉक्स) से कमरे/बाहर की हवा में छोड़ देता है।',
      ],
      hinglish: [
        'Jab haath par paani ya sanitizer sookhta hai toh thanda lagta hai—evaporate hote waqt woh garmi kheench leta hai.',
        'Fridge aur AC ke andar khaas gas pipes mein ghoom kar andar ki garmi sokh leti hai.',
        'Compressor us garmi ko peeche ki jaali (ya outdoor box) se bahar ki hawa mein chhod deta hai.',
      ],
    },
    steps: {
      hi: [
        '1. अंदर की ठंडी जाली: खास गैस भाप बनकर अंदर के खाने/कमरे की गर्मी सोख लेती है।',
        '2. कंप्रेसर मोटर: इस गरम गैस को दबाकर पीछे के पाइप में भेजती है।',
        '3. बाहर गरमी निकलना: पीछे की जाली से गर्मी बाहर निकलती है और गैस फिर ठंडी होकर लौट आती है।',
      ],
      hinglish: [
        '1. Andar ki thandi coil: Khaas gas bhaap ban kar andar ki garmi sokh leti hai.',
        '2. Compressor motor: Is garam gas ko daba kar peeche ke pipe mein bhejti hai.',
        '3. Baahar garmi nikalna: Peeche ki jaali se garmi bahar jaati hai aur gas phir thandi ho kar laut-ti hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: फ्रिज का दरवाज़ा खुला छोड़ देने से पूरा कमरा AC की तरह ठंडा हो जाएगा।',
      hinglish: 'Myth: Fridge ka darwaza khula chhod dene se poora kamra AC ki tarah thanda ho jaayega.',
    },
    truth: {
      hi: 'सच: फ्रिज कमरे की ही गर्मी निकालकर पीछे से उसी कमरे में वापस फेंक देता है—उल्टा मोटर की गर्मी से कमरा और गर्म हो जाता है!',
      hinglish: 'Truth: Fridge andar ki garmi peeche se usi kamre mein phenk deta hai—motor ki wajah se kamra aur garam ho jaayega!',
    },
    everydayTip: {
      hi: 'AC को 16°C के बजाय 24°C पर चलाने से शरीर को आराम रहता है और बिजली का बिल भी काफी कम आता है।',
      hinglish: 'AC ko 16°C ke bajaye 24°C par chalane se body comfortable rehti hai aur bijli ka bill bhi kaafi kam aata hai.',
    },
    quickQuiz: [
      {
        id: 'at2-qq1',
        prompt: {
          hi: 'फ्रिज के पीछे वाले हिस्से में हल्की गर्मी क्यों महसूस होती है?',
          hinglish: 'Fridge ke peeche wale hisse mein halki garmi kyun mehsoos hoti hai?',
        },
        options: {
          hi: ['क्योंकि वह अंदर की गर्मी को निकालकर बाहर छोड़ता है', 'क्योंकि उसमें हीटर लगा है', 'क्योंकि खाना अंदर गर्म रहता है'],
          hinglish: ['Kyunki woh andar ki garmi nikal kar baahar chhodta hai', 'Kyunki usmein heater laga hai', 'Kyunki andar aag jalti hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'फ्रिज अंदर की गर्मी को बाहर फेंककर ही अंदर ठंडक बनाए रखता है।',
          hinglish: 'Fridge andar ki garmi baahar phenk kar hi andar thandak banata hai.',
        },
      },
      {
        id: 'at2-qq2',
        prompt: {
          hi: 'अगर हम फ्रिज का दरवाज़ा खोल दें तो कमरा ठंडा क्यों नहीं होगा?',
          hinglish: 'Agar hum fridge ka darwaza khula chhod dein toh kamra thanda kyun nahi hoga?',
        },
        options: {
          hi: ['क्योंकि फ्रिज की गर्म हवा भी उसी कमरे में निकलती है', 'क्योंकि बिजली बंद हो जाती है', 'क्योंकि बर्फ उड़ जाती है'],
          hinglish: ['Kyunki fridge ki garam hawa bhi usi kamre mein nikalti hai', 'Kyunki bijli band ho jaati hai', 'Kyunki barf udd jaati hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'AC में गर्म हवा फेंकने वाला हिस्सा घर के बाहर होता है, फ्रिज में पीछे ही होता है।',
          hinglish: 'AC mein garam hawa phenkne wala box ghar ke baahar hota hai, fridge mein kamre ke andar hi.',
        },
      },
      {
        id: 'at2-qq3',
        prompt: {
          hi: 'AC का कौन-सा तापमान सेहत और बिजली बचत दोनों के लिए सबसे अच्छा है?',
          hinglish: 'AC ka kaun-sa temperature health aur bijli bachat dono ke liye best hai?',
        },
        options: {
          hi: ['24°C से 26°C', '10°C', '40°C'],
          hinglish: ['24°C se 26°C', '10°C', '40°C'],
        },
        correctIndex: 0,
        explanation: {
          hi: '24°C पर कंप्रेसर कम मेहनत करता है और बिजली बिल बचता है।',
          hinglish: '24°C par compressor kam load leta hai aur bijli ka bill bachta hai.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'at2-mt1',
        prompt: {
          hi: 'फ्रिज या AC वास्तव में ठंडक कैसे पैदा करते हैं?',
          hinglish: 'Fridge ya AC actually thandak kaise banate hain?',
        },
        options: {
          hi: ['अंदर की गर्मी को सोखकर बाहर फेंक देते हैं', 'बर्फ के टुकड़े छिड़कते हैं', 'अंदर हवा गायब कर देते हैं', 'बिना बिजली के चलते हैं'],
          hinglish: ['Andar ki garmi sokh kar baahar phenk dete hain', 'Barf chhidakte hain', 'Hawa khatam karte hain', 'Bina bijli chalte hain'],
        },
        correctIndex: 0,
      },
      {
        id: 'at2-mt2',
        prompt: {
          hi: 'AC का एक बॉक्स कमरे के बाहर क्यों लगाया जाता है?',
          hinglish: 'AC ka ek box kamre ke baahar kyun lagaya jaata hai?',
        },
        options: {
          hi: ['कमरे के अंदर से खींची गई गर्मी को बाहर की हवा में छोड़ने के लिए', 'बारिश रोकने के लिए', 'चिड़ियों के बैठने के लिए', 'तार छिपाने के लिए'],
          hinglish: ['Kamre ke andar se kheenchi gayi garmi ko baahar ki hawa mein chhodne ke liye', 'Baarish rokne ke liye', 'Sajawat ke liye', 'Taar chhipane ke liye'],
        },
        correctIndex: 0,
      },
      {
        id: 'at2-mt3',
        prompt: {
          hi: 'फ्रिज को दीवार से बिल्कुल सटाकर क्यों नहीं रखना चाहिए?',
          hinglish: 'Fridge ko deewar se bilkul chipka kar kyun nahi rakhna chahiye?',
        },
        options: {
          hi: ['ताकि पीछे की जाली से गर्मी आसानी से बाहर निकल सके', 'ताकि दरवाजा टूट जाए', 'ताकि लाइट बंद रहे', 'ताकि बर्फ न जमे'],
          hinglish: ['Taaki peeche ki jaali se garmi aasaani se baahar nikal sake', 'Taaki darwaza toote', 'Taaki light band rahe', 'Taaki barf na jame'],
        },
        correctIndex: 0,
      },
      {
        id: 'at2-mt4',
        prompt: {
          hi: 'हाथ पर सैनिटाइज़र या पानी लगने पर सूखते समय ठंडा क्यों लगता है?',
          hinglish: 'Haath par paani ya sanitizer lagne par sookhte waqt thanda kyun lagta hai?',
        },
        options: {
          hi: ['उड़ते समय वह त्वचा की हल्की गर्मी अपने साथ खींच लेता है', 'उसमें बर्फ मिली होती है', 'हवा बंद हो जाती है', 'रंग सफेद होता है'],
          hinglish: ['Udte waqt woh skin ki halki garmi apne saath kheench leta hai', 'Usmein barf hoti hai', 'Hawa ruk jaati hai', 'Rang safed hota hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'at2-mt5',
        prompt: {
          hi: 'AC चलाते समय कमरा बंद और परदे लगे रखने से क्या फायदा होता है?',
          hinglish: 'AC chalate waqt kamra band aur parde lage rakhne se kya fayda hota hai?',
        },
        options: {
          hi: ['बाहर की धूप और गर्मी अंदर नहीं आती जिससे बिजली बचती है', 'AC खराब होता है', 'बिजली दुगनी खर्च होती है', 'आवाज़ बढ़ती है'],
          hinglish: ['Baahar ki dhoop aur garmi andar nahi aati jisse bijli bachti hai', 'AC kharab hota hai', 'Bill dugna aata hai', 'Awaaz badhti hai'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-tech-3',
    courseId: 'adult-sci-tech',
    order: 3,
    sceneKey: 'tech_wireless',
    title: {
      hi: 'मोबाइल कॉल, Wi-Fi और बैटरी चार्जिंग का राज़',
      hinglish: 'Mobile Call, Wi-Fi aur Battery Charging ka Raaz',
    },
    subtitle: {
      hi: 'बिना तार के आवाज़ और वीडियो हवा में कैसे सफर करते हैं',
      hinglish: 'Bina taar ke awaaz aur video hawa mein kaise safar karte hain',
    },
    dailyQuestion: {
      hi: 'हमें कोई तार नहीं दिखता, फिर हमारे फोन की आवाज़ हजारों किलोमीटर दूर दूसरे के कान तक कैसे पहुँचती है?',
      hinglish: 'Humein koi taar nahi dikhta, phir hamare phone ki awaaz hazaron km door doosre ke kaan tak kaise pahunchti hai?',
    },
    analogy: {
      hi: 'जैसे रेडियो स्टेशन से गाने अदृश्य तरंगों के जरिए कार के एफएम में बजते हैं, वैसे ही मोबाइल और Wi-Fi अदृश्य रेडियो तरंगों से बात करते हैं।',
      hinglish: 'Jaise radio station ke gaane invisible waves se car ke FM mein bajte hain, waise hi mobile aur Wi-Fi invisible radio waves se baat karte hain.',
    },
    characterBubble: {
      hi: 'मोबाइल की आवाज़ पहले नंबरों (0 और 1) में बदलती है, फिर हवा से होकर टॉवर तक उड़ जाती है!',
      hinglish: 'Mobile ki awaaz pehle numbers (0 aur 1) mein badalti hai, phir hawa ke zariye tower tak udd jaati hai!',
    },
    simpleTakeaways: {
      hi: [
        'फोन का माइक आवाज़ को छोटे बिजली संकेतों (0 और 1) में बदल देता है।',
        'यह संकेत अदृश्य रोशनी जैसी रेडियो तरंगों पर सवार होकर नजदीकी टॉवर या Wi-Fi राउटर तक जाते हैं।',
        'मोबाइल की बैटरी एक रिचार्जेबल गुल्लक है—चार्जर बिजली के कणों को एक हिस्से से दूसरे में जमा करता है।',
      ],
      hinglish: [
        'Phone ka mic awaaz ko chhote digital signals (0 aur 1) mein badal deta hai.',
        'Yeh signals invisible radio waves par sawar ho kar paas ke tower ya Wi-Fi router tak jaate hain.',
        'Mobile battery ek rechargeable gullak hai—charger energy particles ko ek side ikattha karta hai.',
      ],
    },
    steps: {
      hi: [
        '1. बोलना: आवाज़ फोन के अंदर कोड में बदलती है।',
        '2. हवा में सफर: रेडियो तरंगें पलक झपकते ही टॉवर और फाइबर तार से दूसरे शहर जाती हैं।',
        '3. सुनना: सामने वाले का स्पीकर उस कोड को फिर से आपकी असली आवाज़ में बदल देता है।',
      ],
      hinglish: [
        '1. Bolna: Awaaz phone ke andar digital code mein badalti hai.',
        '2. Hawa mein safar: Radio waves palak jhapakte hi tower aur cable se doosre shahar jaati hain.',
        '3. Sunna: Saamne wale ka speaker us code ko phir se aapki asli awaaz mein badal deta hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: बैटरी को हमेशा 0% तक खाली करके फिर 100% चार्ज करने से बैटरी लंबी चलती है।',
      hinglish: 'Myth: Battery ko hamesha 0% tak khaali karke phir 100% charge karne se battery lambi chalti hai.',
    },
    truth: {
      hi: 'सच: आजकल की लिथियम बैटरी 20% से 80–90% के बीच रखने और असली चार्जर इस्तेमाल करने से सालों-साल बढ़िया चलती है।',
      hinglish: 'Truth: Aajkal ki lithium battery 20% se 80-90% ke beech rakhne aur original charger use karne se saalon achhi chalti hai.',
    },
    everydayTip: {
      hi: 'Wi-Fi राउटर को घर के बीचों-बीच और ऊंची जगह रखें—दीवारों और बंद अलमारी के पीछे सिग्नल कमजोर पड़ जाते हैं।',
      hinglish: 'Wi-Fi router ko ghar ke beech aur thodi oonchi jagah rakhein—deewaron aur almari ke peeche signal kamzor ho jaata hai.',
    },
    quickQuiz: [
      {
        id: 'at3-qq1',
        prompt: {
          hi: 'मोबाइल फोन से टॉवर तक संदेश हवा में किस रूप में जाते हैं?',
          hinglish: 'Mobile phone se tower tak messages hawa mein kis roop mein jaate hain?',
        },
        options: {
          hi: ['अदृश्य रेडियो तरंगों (Waves) के रूप में', 'हवा में उड़ते कागज से', 'बिजली के खुले तार से'],
          hinglish: ['Invisible Radio Waves ke roop mein', 'Udte kagaz se', 'Khule taar se'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'जैसे FM रेडियो काम करता है, वैसे ही मोबाइल तरंगें हवा में रोशनी की रफ्तार से चलती हैं।',
          hinglish: 'Jaise FM radio kaam karta hai, waise hi mobile waves hawa mein light ki speed se chalti hain.',
        },
      },
      {
        id: 'at3-qq2',
        prompt: {
          hi: 'मोबाइल बैटरी की उम्र लंबी रखने के लिए सबसे अच्छी आदत क्या है?',
          hinglish: 'Mobile battery ki life lambi rakhne ke liye sabse achhi aadat kya hai?',
        },
        options: {
          hi: ['20% से 80-90% के बीच चार्ज रखें और ज़्यादा गर्म न होने दें', 'रोज़ 0% करके धूप में रखें', 'कटे हुए तार से चार्ज करें'],
          hinglish: ['20% se 80-90% ke beech charge rakhein aur zyada garam na hone dein', 'Roz 0% karke dhoop mein rakhein', 'Kate taar se charge karein'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'लिथियम बैटरी को बार-बार 0% पर लाने से उस पर ज्यादा तनाव पड़ता है।',
          hinglish: 'Lithium battery ko baar-baar 0% par laane aur zyada garmi se uski life kam hoti hai.',
        },
      },
      {
        id: 'at3-qq3',
        prompt: {
          hi: 'मोटे कंक्रीट की दीवार के पार जाने पर Wi-Fi सिग्नल कम क्यों हो जाता है?',
          hinglish: 'Moti deewar ke paar jaane par Wi-Fi signal kam kyun ho jaata hai?',
        },
        options: {
          hi: ['दीवार रेडियो तरंगों का काफी हिस्सा रोक या सोख लेती है', 'Wi-Fi को ठंड लगती है', 'बिजली खत्म होती है'],
          hinglish: ['Deewar radio waves ka kaafi hissa rok ya sokh leti hai', 'Wi-Fi ko thand lagti hai', 'Bijli khatam hoti hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'तरंगें खुली हवा में सबसे आसानी से चलती हैं, मोटी दीवारें उन्हें कमजोर करती हैं।',
          hinglish: 'Waves khuli hawa mein aasaani se chalti hain, moti deewarein unhe kamzor karti hain.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'at3-mt1',
        prompt: {
          hi: 'जब हम फोन पर बोलते हैं तो टॉवर तक आवाज बिना तार के कैसे पहुंचती है?',
          hinglish: 'Jab hum phone par bolte hain toh tower tak awaaz bina taar ke kaise pahunchti hai?',
        },
        options: {
          hi: ['अदृश्य रेडियो तरंगों (Wireless Waves) के ज़रिए', 'हवा की तेज़ आंधी से', 'छोटे पक्षियों से', 'आवाज़ चिल्लाकर'],
          hinglish: ['Invisible Radio Waves ke zariye', 'Hawa ki aandhi se', 'Birds se', 'Zor se chilla kar'],
        },
        correctIndex: 0,
      },
      {
        id: 'at3-mt2',
        prompt: {
          hi: 'फोन के अंदर आवाज को किन आसान अंकों (डिजिटल कोड) में बदला जाता है?',
          hinglish: 'Phone ke andar awaaz ko kin aasaan numbers (digital code) mein badla jaata hai?',
        },
        options: {
          hi: ['0 और 1 के संकेतों में', 'केवल रंगों में', 'नमक के दानों में', 'कागज के टुकड़ों में'],
          hinglish: ['0 aur 1 ke signals mein', 'Sirf colours mein', 'Namak mein', 'Kagaz mein'],
        },
        correctIndex: 0,
      },
      {
        id: 'at3-mt3',
        prompt: {
          hi: 'घर में बेहतर Wi-Fi रेंज पाने के लिए राउटर कहाँ रखना चाहिए?',
          hinglish: 'Ghar mein behtar Wi-Fi range paane ke liye router kahan rakhna chahiye?',
        },
        options: {
          hi: ['खुली, बीच वाली और थोड़ी ऊंची जगह पर', 'लोहे की बंद अलमारी के अंदर', 'बाथरूम के नीचे', 'रसोई के फ्रिज के अंदर'],
          hinglish: ['Khuli, beech wali aur thodi oonchi jagah par', 'Lohe ki band almari ke andar', 'Fridge ke andar', 'Zameen par kone mein'],
        },
        correctIndex: 0,
      },
      {
        id: 'at3-mt4',
        prompt: {
          hi: 'स्मार्टफोन बैटरी को जल्दी खराब होने से कैसे बचाएं?',
          hinglish: 'Smartphone battery ko jaldi kharab hone se kaise bachayein?',
        },
        options: {
          hi: ['असली चार्जर उपयोग करें और चार्ज करते समय फोन को ज़्यादा गर्म न होने दें', 'बैटरी रोज़ 0% पर बंद होने दें', 'तकिए के नीचे रखकर चार्ज करें', 'चार्ज करते समय भारी गेम खेलें'],
          hinglish: ['Original charger use karein aur charge karte waqt phone ko garam na hone dein', 'Roz 0% par band hone dein', 'Takiye ke neeche rakh kar charge karein', 'Dhup mein rakhein'],
        },
        correctIndex: 0,
      },
      {
        id: 'at3-mt5',
        prompt: {
          hi: 'चार्जिंग में लगाते समय बैटरी में वास्तव में क्या होता है?',
          hinglish: 'Charging mein lagate waqt battery mein actually kya hota hai?',
        },
        options: {
          hi: ['बिजली की मदद से बैटरी के अंदर के रासायनिक कण फिर से तैयार होते हैं', 'बैटरी में पानी भरता है', 'फोन का वजन दोगुना होता है', 'सिम कार्ड बदलता है'],
          hinglish: ['Bijli ki madad se battery ke andar ke energy particles phir se store hote hain', 'Battery mein paani bharta hai', 'Phone bhaari hota hai', 'SIM card badalta hai'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-tech-4',
    courseId: 'adult-sci-tech',
    order: 4,
    sceneKey: 'tech_motor',
    title: {
      hi: 'चुंबक, पंखा और मिक्सी की मोटर कैसे घूमती है?',
      hinglish: 'Chumbak, Pankha aur Mixie ki Motor Kaise Ghoomti Hai?',
    },
    subtitle: {
      hi: 'बिजली और चुंबक की जुगलबंदी से घर की मशीनें कैसे चलती हैं',
      hinglish: 'Bijli aur chumbak (magnet) ke khel se ghar ki machines kaise chalti hain',
    },
    dailyQuestion: {
      hi: 'स्विच दबाते ही तार के अंदर की बिजली, पंखे और मिक्सी के ब्लेड को गोल घुमाने की ताकत कहाँ से लाती है?',
      hinglish: 'Switch dabate hi taar ki bijli, pankhe aur mixie ke blade ko gol ghumane ki taakat kahan se laati hai?',
    },
    analogy: {
      hi: 'जैसे दो चुंबक के एक जैसे किनारे एक-दूसरे को धक्का देते हैं, वैसे ही मोटर के अंदर बिजली से बना चुंबक लगातार गोल धक्का देता रहता है।',
      hinglish: 'Jaise do magnets ke same sides ek-doosre ko dhakka dete hain, waise hi motor mein bijli se bana magnet lagatar gol dhakka deta hai.',
    },
    characterBubble: {
      hi: 'बिजली से चुंबक बनता है, और चुंबक से गोल घूमने की ताकत—यही हर मोटर का राज़ है!',
      hinglish: 'Bijli se magnet banta hai, aur magnet ke dhakke se ghoomne ki taakat—yahi har motor ka raaz hai!',
    },
    simpleTakeaways: {
      hi: [
        'जब किसी लपेटे हुए तांबे के तार में बिजली बहती है, तो वह अस्थायी चुंबक बन जाता है।',
        'बाहरी चुंबक और अंदर के बिजली-चुंबक के बीच लगातार "खींचो और धकेलो" से बीच वाली छड़ गोल घूमती है।',
        'इसी मोटर से छत का पंखा, मिक्सी, वॉशिंग मशीन और पानी की मोटर सब चलती हैं।',
      ],
      hinglish: [
        'Jab lipte hue copper ke taar mein bijli behti hai, toh woh temporary magnet ban jaata hai.',
        'Baahar ke magnet aur andar ke bijli-magnet ke beech lagatar dhakke se motor ki rod gol ghoomti hai.',
        'Isi motor se pankha, mixie, washing machine aur paani ki motor sab chalte hain.',
      ],
    },
    steps: {
      hi: [
        '1. बिजली का आना: तांबे की कुंडली (Coil) में करंट आते ही चुंबक बन जाता है।',
        '2. चुंबकीय धक्का: पास रखे चुंबक इसे लगातार आगे की तरफ धकेलते रहते हैं।',
        '3. काम होना: गोल घूमने से पंखा हवा देता है और मिक्सी चटनी पीसती है!',
      ],
      hinglish: [
        '1. Bijli ka aana: Copper coil mein current aate hi magnet ban jaata hai.',
        '2. Magnetic dhakka: Paas rakhe magnets ise lagatar aage ki taraf dhakelte hain.',
        '3. Kaam hona: Gol ghoomne se pankha hawa deta hai aur mixie masala peesti hai!',
      ],
    },
    myth: {
      hi: 'अफवाह: पंखे के अंदर कोई हवा बनाने वाला इंजन होता है।',
      hinglish: 'Myth: Pankhe ke andar koi hawa paida karne wala cylinder ya engine hota hai.',
    },
    truth: {
      hi: 'सच: पंखे में सिर्फ तांबे की मोटर होती है जो तिरछे ब्लेड घुमाती है, और ब्लेड कमरे की ही हवा को नीचे धकेलते हैं।',
      hinglish: 'Truth: Pankhe mein sirf ek chhoti motor hoti hai jo tirchhe blades ghumati hai, aur blades kamre ki hawa ko neeche dhakelte hain.',
    },
    everydayTip: {
      hi: 'मिक्सी अचानक रुक जाए तो नीचे लगा लाल "Overload" बटन दबाने से पहले 2 मिनट मोटर को ठंडा होने दें।',
      hinglish: 'Mixie achanak ruk jaaye toh neeche laga laal "Overload" button dabane se pehle 2 min motor ko thanda hone dein.',
    },
    quickQuiz: [
      {
        id: 'at4-qq1',
        prompt: {
          hi: 'बिजली की मोटर को घुमाने के पीछे मुख्य शक्ति किसकी होती है?',
          hinglish: 'Bijli ki motor ko ghumane ke peeche main taakat kiski hoti hai?',
        },
        options: {
          hi: ['बिजली और चुंबक के बीच का धक्का', 'पानी का दबाव', 'भाप का धुआँ'],
          hinglish: ['Bijli aur chumbak (magnet) ke beech ka dhakka', 'Paani ka pressure', 'Bhaap'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'मोटर बिजली के असर को चुंबक के धक्के में बदलकर गोल घुमाती है।',
          hinglish: 'Motor bijli ki energy ko magnet ke dhakke mein badal kar gol ghumati hai.',
        },
      },
      {
        id: 'at4-qq2',
        prompt: {
          hi: 'पंखा कमरे को ठंडा क्यों महसूस कराता है?',
          hinglish: 'Pankha kamre ko thanda kyun mehsoos karata hai?',
        },
        options: {
          hi: ['हवा चलाकर शरीर के पसीने को सुखाता है जिससे ठंडक लगती है', 'कमरे से बर्फ निकालता है', 'धूप गायब करता है'],
          hinglish: ['Hawa chala kar body ka paseena sukhata hai jisse thandak lagti hai', 'Barf nikalta hai', 'Dhoop khatam karta hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'पंखा तापमान कम नहीं करता, बल्कि हवा बहाकर शरीर से पसीना सुखाता है।',
          hinglish: 'Pankha temperature kam nahi karta, balki hawa chala kar skin par thandak mehsoos karata hai.',
        },
      },
      {
        id: 'at4-qq3',
        prompt: {
          hi: 'मिक्सी के नीचे लाल ओवरलोड बटन किस काम आता है?',
          hinglish: 'Mixie ke neeche laal overload button kis kaam aata hai?',
        },
        options: {
          hi: ['मोटर ज़्यादा गरम होने पर जलने से बचाने के लिए बंद कर देता है', 'रफ्तार दोगुनी करता है', 'लाइट जलाता है'],
          hinglish: ['Motor zyada garam hone par jalne se bachane ke liye band kar deta hai', 'Speed double karta hai', 'Light jalata hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'यह सुरक्षा स्विच मोटर को जलने से बचाता है।',
          hinglish: 'Yeh safety switch zyada load padne par motor ko jalne se bachata hai.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'at4-mt1',
        prompt: {
          hi: 'पंखे, मिक्सी और वॉशिंग मशीन में कौन-सा मुख्य पुर्जा चीजों को गोल घुमाता है?',
          hinglish: 'Pankhe, mixie aur washing machine mein kaun-sa main hissa cheezon ko gol ghumata hai?',
        },
        options: {
          hi: ['इलेक्ट्रिक मोटर (तांबे की कुंडली और चुंबक)', 'बैटरी चार्जर', 'रबर बैंड', 'थर्मामीटर'],
          hinglish: ['Electric Motor (copper coil aur magnet)', 'Battery charger', 'Rubber band', 'Thermometer'],
        },
        correctIndex: 0,
      },
      {
        id: 'at4-mt2',
        prompt: {
          hi: 'मोटर के अंदर तांबे के लपेटे हुए तार में करंट जाने पर वह क्या बन जाता है?',
          hinglish: 'Motor ke andar lipte copper ke taar mein current jaane par woh kya ban jaata hai?',
        },
        options: {
          hi: ['एक अस्थायी चुंबक (Electromagnet)', 'बर्फ का टुकड़ा', 'प्लास्टिक पाइप', 'कांच'],
          hinglish: ['Ek temporary chumbak (Electromagnet)', 'Barf ka tukda', 'Plastic pipe', 'Kanch'],
        },
        correctIndex: 0,
      },
      {
        id: 'at4-mt3',
        prompt: {
          hi: 'जब दो चुंबक के एक जैसे सिरे आमने-सामने आते हैं तो क्या होता है?',
          hinglish: 'Jab do magnets ke same sides saamne aate hain toh kya hota hai?',
        },
        options: {
          hi: ['वे एक-दूसरे को धक्का देकर दूर हटाते हैं', 'वे चिपककर पिघल जाते हैं', 'कुछ नहीं होता', 'वे टूट जाते हैं'],
          hinglish: ['Woh ek-doosre ko dhakka dekar door hatate hain', 'Woh pighal jaate hain', 'Kuch nahi hota', 'Toot jaate hain'],
        },
        correctIndex: 0,
      },
      {
        id: 'at4-mt4',
        prompt: {
          hi: 'कमरे में कोई भी न हो तो पंखा खुला छोड़ने से कमरा ठंडा होगा या नहीं?',
          hinglish: 'Kamre mein koi na ho toh pankha khula chhodne se kamra thanda hoga ya nahi?',
        },
        options: {
          hi: ['नहीं, पंखा सिर्फ हवा घुमाता है, ठंडक शरीर पर हवा लगने से महसूस होती है', 'हाँ, कमरा बर्फ जैसा हो जाएगा', 'हाँ, AC बन जाएगा', 'मोटर बर्फ बनाती है'],
          hinglish: ['Nahi, pankha sirf hawa ghumata hai, thandak body par hawa lagne se lagti hai', 'Haan, kamra barf jaisa hoga', 'Haan, AC ban jaayega', 'Motor barf banati hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'at4-mt5',
        prompt: {
          hi: 'मिक्सी में कड़ा सामान पीसते समय वह अचानक बंद हो जाए तो क्या करें?',
          hinglish: 'Mixie mein hard cheez peeste waqt woh achanak band ho jaaye toh kya karein?',
        },
        options: {
          hi: ['प्लग निकालकर जार हल्का करें, 2 मिनट ठंडा होने दें फिर रीसेट बटन दबाएं', 'ज़ोर से पटकें', 'तुरंत पानी डालें', 'तार काट दें'],
          hinglish: ['Plug nikal kar jar halka karein, 2 min thanda hone dein phir reset button dabayein', 'Zor se patkein', 'Paani daalein', 'Taar kaat dein'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-tech-5',
    courseId: 'adult-sci-tech',
    order: 5,
    sceneKey: 'tech_solar',
    title: {
      hi: 'धूप से बिजली (सोलर पैनल) और LED बल्ब',
      hinglish: 'Dhoop se Bijli (Solar Panel) aur LED Bulb',
    },
    subtitle: {
      hi: 'सूरज की रोशनी से मुफ्त बिजली कैसे बनती है और LED बिल क्यों बचाती है',
      hinglish: 'Sooraj ki roshni se free bijli kaise banti hai aur LED bijli ka bill kyun bachati hai',
    },
    dailyQuestion: {
      hi: 'छत पर रखे नीले सोलर पैनल बिना किसी आवाज या धुएं के धूप से बिजली कैसे बना लेते हैं?',
      hinglish: 'Chhat par rakhe neele solar panel bina kisi aawaz ya dhuen ke dhoop se bijli kaise bana lete hain?',
    },
    analogy: {
      hi: 'सोलर पैनल एक जादुई छलनी जैसा है—जब सूरज की रोशनी के कण इस पर टकराते हैं, तो वे सोए हुए कणों को धक्का देकर बिजली की धारा चला देते हैं।',
      hinglish: 'Solar panel ek magic board jaisa hai—jab dhoop ke chhote particles is par padte hain, toh woh electrons ko dhakka dekar bijli chala dete hain.',
    },
    characterBubble: {
      hi: 'पुराना पीला बल्ब 90% बिजली गर्मी बनाने में बर्बाद करता था—LED सीधी रोशनी बनाती है!',
      hinglish: 'Purana peela bulb 90% bijli garmi mein waste karta tha—LED seedhi roshni banati hai!',
    },
    simpleTakeaways: {
      hi: [
        'सूरज की रोशनी सिर्फ गर्मी नहीं, बल्कि ऊर्जा के छोटे पैकेट लेकर आती है।',
        'सोलर पैनल के खास सिलिकॉन पर धूप पड़ते ही बिना घिसे बिजली बनती है।',
        '9 वॉट का LED बल्ब पुराने 100 वॉट वाले बल्ब जितनी रोशनी 10 गुना कम बिजली में देता है।',
      ],
      hinglish: [
        'Sooraj ki roshni sirf garmi nahi, balki energy ke chhote packets le kar aati hai.',
        'Solar panel ke silicon par dhoop padte hi bina kisi engine ya dhuen ke bijli banti hai.',
        '9 Watt ka LED bulb purane 100 Watt bulb jitni roshni 10 guna kam bijli mein deta hai.',
      ],
    },
    steps: {
      hi: [
        '1. सूरज की किरणें सोलर पैनल की नीली सतह पर पड़ती हैं।',
        '2. बिजली के कण तार से निकलकर इन्वर्टर/बैटरी में पहुँचते हैं।',
        '3. घर की LED लाइटें, पंखे व टीवी कम खर्चे में रोशन हो जाते हैं!',
      ],
      hinglish: [
        '1. Sooraj ki kirnein solar panel ki neeli sheet par padti hain.',
        '2. Bijli ke particles taar se nikal kar inverter/battery mein pahunchte hain.',
        '3. Ghar ki LED lights aur pankhe kam kharch mein chalte hain!',
      ],
    },
    myth: {
      hi: 'अफवाह: सोलर पैनल को बहुत तेज़ लू (गर्मी) चाहिए, ठंडी सुबह की धूप में यह काम नहीं करता।',
      hinglish: 'Myth: Solar panel ko bahut tez garmi (loo) chahiye, thandi dhoop mein yeh kaam nahi karta.',
    },
    truth: {
      hi: 'सच: सोलर पैनल गर्मी से नहीं, बल्कि साफ "रोशनी" से बिजली बनाता है—साफ ठंडी धूप में यह और अच्छा काम करता है!',
      hinglish: 'Truth: Solar panel garmi se nahi, balki saaf "roshni" se bijli banata hai—saaf thandi dhoop mein yeh aur badhiya chalta hai!',
    },
    everydayTip: {
      hi: 'महीने में एक बार सोलर पैनल पर जमी धूल पानी से साफ कर दें—बिजली बनना 15–20% तक बढ़ जाता है।',
      hinglish: 'Mahine mein ek baar solar panel ki dhool paani se saaf kar dein—bijli banna 15-20% badh jaata hai.',
    },
    quickQuiz: [
      {
        id: 'at5-qq1',
        prompt: {
          hi: 'सोलर पैनल बिजली बनाने के लिए सूरज से मुख्य रूप से क्या लेता है?',
          hinglish: 'Solar panel bijli banane ke liye sooraj se main roop se kya leta hai?',
        },
        options: {
          hi: ['सूरज की रोशनी (किरणें)', 'हवा का शोर', 'सिर्फ धुआँ'],
          hinglish: ['Sooraj ki roshni (light rays)', 'Hawa ka shor', 'Sirf dhuaan'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'रोशनी के ऊर्जा कण पैनल में बिजली पैदा करते हैं, इसलिए धूप साफ होनी चाहिए।',
          hinglish: 'Roshni ke energy packets panel mein bijli banate hain, isliye dhoop saaf honi chahiye.',
        },
      },
      {
        id: 'at5-qq2',
        prompt: {
          hi: 'पुराने पीले बल्ब की तुलना में LED बल्ब बिजली बिल कम क्यों करता है?',
          hinglish: 'Purane peele bulb ke muqable LED bulb bijli bill kam kyun karta hai?',
        },
        options: {
          hi: ['क्योंकि LED ज़्यादातर बिजली को गर्मी के बजाय सीधे रोशनी में बदलता है', 'क्योंकि LED में तार नहीं होता', 'क्योंकि LED हल्का पीला होता है'],
          hinglish: ['Kyunki LED zyada bijli ko garmi ke bajaye seedhe roshni mein badalta hai', 'Kyunki LED mein taar nahi hota', 'Kyunki LED peela hota hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'पुराना बल्ब गरम होकर बिजली बर्बाद करता था, LED ठंडी रहकर तेज़ रोशनी देती है।',
          hinglish: 'Purana bulb garam ho kar bijli waste karta tha, LED kam bijli mein tez roshni deti hai.',
        },
      },
      {
        id: 'at5-qq3',
        prompt: {
          hi: 'सोलर पैनल पर धूल जमने से क्या असर पड़ता है?',
          hinglish: 'Solar panel par dhool jamne se kya asar padta hai?',
        },
        options: {
          hi: ['रोशनी कम पहुँचती है और बिजली कम बनती है', 'बिजली दुगनी हो जाती है', 'पैनल उड़ जाता है'],
          hinglish: ['Roshni kam pahunchti hai aur bijli kam banti hai', 'Bijli double hoti hai', 'Panel udd jaata hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'धूल की परत धूप रोकती है, इसलिए पैनल को साफ रखना बहुत आसान और फायदेमंद है।',
          hinglish: 'Dhool ki layer dhoop rokti hai, isliye panel saaf rakhna faydemand hai.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'at5-mt1',
        prompt: {
          hi: 'सोलर पैनल किसकी मदद से बिजली बनाता है?',
          hinglish: 'Solar panel kiski madad se bijli banata hai?',
        },
        options: {
          hi: ['सूरज की रोशनी से', 'डीज़ल जलाकर', 'कोयले से', 'हवा के पंप से'],
          hinglish: ['Sooraj ki roshni se', 'Diesel jala kar', 'Koyle se', 'Paani se'],
        },
        correctIndex: 0,
      },
      {
        id: 'at5-mt2',
        prompt: {
          hi: 'घर में पुराने बल्ब हटाकर LED बल्ब लगाने का सबसे बड़ा फायदा क्या है?',
          hinglish: 'Ghar mein purane bulb hata kar LED lagane ka sabse bada fayda kya hai?',
        },
        options: {
          hi: ['कम बिजली में ज़्यादा रोशनी और लंबा जीवन', 'कमरा ज़्यादा गरम होता है', 'बिजली बिल बढ़ता है', 'रंग काला होता है'],
          hinglish: ['Kam bijli mein zyada roshni aur lambi life', 'Kamra zyada garam hota hai', 'Bill badhta hai', 'Rang kaala hota hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'at5-mt3',
        prompt: {
          hi: 'सोलर पैनल के लिए किस तरह का मौसम सबसे बढ़िया काम करता है?',
          hinglish: 'Solar panel ke liye kis tarah ka mausam sabse badhiya kaam karta hai?',
        },
        options: {
          hi: ['साफ और तेज धूप (भले ही मौसम ठंडा हो)', 'अंधेरी रात', 'घना कोहरा', 'धूल भरी आंधी'],
          hinglish: ['Saaf aur tez dhoop (chahe mausam thanda ho)', 'Andheri raat', 'Ghana kohra', 'Dhool bhari aandhi'],
        },
        correctIndex: 0,
      },
      {
        id: 'at5-mt4',
        prompt: {
          hi: 'सौर ऊर्जा को रात में इस्तेमाल करने के लिए किसकी जरूरत पड़ती है?',
          hinglish: 'Solar energy ko raat mein use karne ke liye kiski zaroorat padti hai?',
        },
        options: {
          hi: ['बैटरी (या नेट-मीटरिंग बिजली ग्रिड) की', 'चूल्हे की', 'फ्रिज के दरवाजे की', 'केवल पंखे की'],
          hinglish: ['Battery (ya power grid) ki', 'Chulhe ki', 'Fridge door ki', 'Sirf pankhe ki'],
        },
        correctIndex: 0,
      },
      {
        id: 'at5-mt5',
        prompt: {
          hi: 'सोलर बिजली को पर्यावरण के लिए अच्छा क्यों माना जाता है?',
          hinglish: 'Solar bijli ko environment ke liye achha kyun maana jaata hai?',
        },
        options: {
          hi: ['इसमें कोई धुआँ या प्रदूषण नहीं निकलता और धूप मुफ्त है', 'यह पानी सुखा देती है', 'यह रात को चमकती है', 'इसमें बहुत शोर होता है'],
          hinglish: ['Ismein koi dhuaan ya pollution nahi nikalta aur dhoop free hai', 'Yeh paani sukhati hai', 'Raat ko chamakti hai', 'Bahut shor hota hai'],
        },
        correctIndex: 0,
      },
    ],
  },

  // ======================== 4. NATURE, WEATHER & SPACE ========================
  {
    id: 'adult-nat-1',
    courseId: 'adult-sci-nature',
    order: 1,
    sceneKey: 'nature_rain',
    title: {
      hi: 'बादल, बारिश और पानी का चक्र',
      hinglish: 'Baadal, Baarish aur Paani ka Cycle',
    },
    subtitle: {
      hi: 'समुद्र का खारा पानी आसमान से मीठी बारिश बनकर कैसे बरसता है',
      hinglish: 'Samudra ka khaara paani aasmaan se meethi baarish ban kar kaise barasta hai',
    },
    dailyQuestion: {
      hi: 'बादल असल में किस चीज़ के बने होते हैं और बारिश का पानी खारा क्यों नहीं होता?',
      hinglish: 'Baadal asal mein kis cheez ke bane hote hain aur baarish ka paani khaara kyun nahi hota?',
    },
    analogy: {
      hi: 'जैसे चाय उबलते वक्त बर्तन के ढक्कन पर साफ बूंदें जम जाती हैं, वैसे ही धूप से उड़ी भाप ऊपर ठंडी होकर बादल और बारिश बनती है।',
      hinglish: 'Jaise chai ubalte waqt bartan ke dhakkan par saaf boondein jam jaati hain, waise hi dhoop se udi bhaap upar thandi ho kar baadal aur baarish banti hai.',
    },
    characterBubble: {
      hi: 'भाप बनते वक्त नमक नीचे ही छूट जाता है—इसलिए बारिश का पानी हमेशा मीठा और साफ होता है!',
      hinglish: 'Bhaap bante waqt namak neeche hi chhoot jaata hai—isliye baarish ka paani hamesha meetha aur saaf hota hai!',
    },
    simpleTakeaways: {
      hi: [
        'सूरज की धूप नदी और समुद्र के पानी को हल्की भाप बनाकर ऊपर भेजती है।',
        'आसमान में ऊंचाई पर ठंड होने से यह भाप पानी की लाखों बारीक बूंदों (बादल) में बदल जाती है।',
        'जब बूंदें आपस में जुड़कर भारी हो जाती हैं, तो धरती की तरफ बारिश बनकर गिरती हैं।',
      ],
      hinglish: [
        'Sooraj ki dhoop nadi aur samudra ke paani ko halki bhaap bana kar upar bhejti hai.',
        'Aasmaan mein upar thand hone se yeh bhaap chhoti boondon (baadal) mein badal jaati hai.',
        'Jab boondein jud kar bhaari ho jaati hain, toh dharti par baarish ban kar barasti hain.',
      ],
    },
    steps: {
      hi: [
        '1. भाप बनना: धूप से पानी हल्का होकर ऊपर उठता है (नमक नीचे रह जाता है)।',
        '2. बादल बनना: ऊंचाई की ठंडी हवा में भाप नन्हीं बूंदों में जम जाती है।',
        '3. बारिश व वापसी: भारी बूंदें खेतों व नदियों में बरसकर फिर समुद्र में लौट आती हैं।',
      ],
      hinglish: [
        '1. Bhaap banna: Dhoop se paani halka ho kar upar uthta hai (namak neeche reh jaata hai).',
        '2. Baadal banna: Oopar ki thandi hawa mein bhaap chhoti boondon mein jam jaati hai.',
        '3. Baarish & wapsi: Bhaari boondein kheton aur nadiyon mein baras kar wapas samudra jaati hain.',
      ],
    },
    myth: {
      hi: 'अफवाह: बादल रुई या सफेद धुएं के बने होते हैं।',
      hinglish: 'Myth: Baadal rui (cotton) ya safed dhuen ke bane hote hain.',
    },
    truth: {
      hi: 'सच: बादल पानी की करोड़ों नन्हीं बूंदों और हल्के बर्फ के कणों से बने होते हैं जो हवा में तैरते रहते हैं।',
      hinglish: 'Truth: Baadal paani ki crore-on nanhi boondon se bane hote hain jo itni halki hoti hain ki hawa mein tairti hain.',
    },
    everydayTip: {
      hi: 'बारिश का पानी छत से इकट्ठा करके बोरवेल या बगीचे में उतारने से भूजल स्तर हमेशा भरा रहता है।',
      hinglish: 'Baarish ka paani chhat se zameen/garden mein utaarne (rainwater harvesting) se ground water level bana rehta hai.',
    },
    quickQuiz: [
      {
        id: 'an1-qq1',
        prompt: {
          hi: 'समुद्र का पानी खारा होने के बावजूद बारिश का पानी मीठा क्यों होता है?',
          hinglish: 'Samudra ka paani khaara hone ke baad bhi baarish ka paani meetha kyun hota hai?',
        },
        options: {
          hi: ['क्योंकि भाप बनते समय केवल शुद्ध पानी उड़ता है, नमक नीचे रह जाता है', 'बादल में चीनी होती है', 'हवा नमक खा लेती है'],
          hinglish: ['Kyunki bhaap bante waqt sirf shuddh paani udta hai, namak neeche reh jaata hai', 'Baadal mein cheeni hoti hai', 'Hawa namak kha leti hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'नमक भारी होने से भाप नहीं बनता और समुद्र में ही छूट जाता है।',
          hinglish: 'Namak bhaap bankar nahi udta aur samudra mein hi reh jaata hai.',
        },
      },
      {
        id: 'an1-qq2',
        prompt: {
          hi: 'बादल असल में किससे बने होते हैं?',
          hinglish: 'Baadal asal mein kisse bane hote hain?',
        },
        options: {
          hi: ['पानी की नन्हीं तैरती बूंदों से', 'सफेद रुई से', 'प्लास्टिक से'],
          hinglish: ['Paani ki nanhi tairti boondon se', 'Safed rui se', 'Plastic se'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'ऊपर ठंडी हवा में भाप बहुत छोटी बूंदें बनाती है, जिसे हम बादल कहते हैं।',
          hinglish: 'Oopar thandi hawa mein bhaap chhoti boondein banati hai, jise hum baadal kehte hain.',
        },
      },
      {
        id: 'an1-qq3',
        prompt: {
          hi: 'बादल से बारिश की बूंदें नीचे क्यों गिरने लगती हैं?',
          hinglish: 'Baadal se baarish ki boondein neeche kyun girne lagti hain?',
        },
        options: {
          hi: ['जब छोटी बूंदें आपस में जुड़कर भारी हो जाती हैं', 'जब सूरज सो जाता है', 'जब हवा रुकती है'],
          hinglish: ['Jab chhoti boondein aapas mein jud kar bhaari ho jaati hain', 'Jab sooraj sota hai', 'Jab hawa rukti hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'भारी होने पर हवा उन्हें रोक नहीं पाती और धरती उन्हें नीचे खींच लेती है।',
          hinglish: 'Bhaari hone par hawa unhe sambhal nahi paati aur woh baarish ban kar neeche aati hain.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'an1-mt1',
        prompt: {
          hi: 'तालाब या समुद्र का पानी हवा में ऊपर कैसे उठता है?',
          hinglish: 'Talaab ya samudra ka paani hawa mein upar kaise uthta hai?',
        },
        options: {
          hi: ['सूरज की गर्मी से भाप बनकर', 'मछलियों के कूदने से', 'नाव चलने से', 'चाँद के खींचने से'],
          hinglish: ['Sooraj ki garmi se bhaap ban kar', 'Machhliyon se', 'Naav se', 'Chaand se'],
        },
        correctIndex: 0,
      },
      {
        id: 'an1-mt2',
        prompt: {
          hi: 'भाप ऊपर जाकर बादल कैसे बनती है?',
          hinglish: 'Bhaap upar jaakar baadal kaise banti hai?',
        },
        options: {
          hi: ['ऊपर की ठंडी हवा से भाप फिर नन्हीं बूंदों में बदल जाती है', 'ऊपर रुई उड़कर आती है', 'धूल चिपक जाती है', 'आग लग जाती है'],
          hinglish: ['Upar ki thandi hawa se bhaap phir nanhi boondon mein badal jaati hai', 'Rui udti hai', 'Dhool chipakti hai', 'Aag lagti hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'an1-mt3',
        prompt: {
          hi: 'बारिश का पानी शुद्ध व मीठा क्यों होता है?',
          hinglish: 'Baarish ka paani shuddh aur meetha kyun hota hai?',
        },
        options: {
          hi: ['क्योंकि भाप बनते वक्त नमक और गंदगी पीछे ही छूट जाते हैं', 'क्योंकि बादल में फिल्टर लगा है', 'क्योंकि तारे पानी धोते हैं', 'नमक हवा में घुल जाता है'],
          hinglish: ['Kyunki bhaap bante waqt namak aur gandagi peeche hi chhoot jaate hain', 'Baadal mein filter hai', 'Taare paani dhote hain', 'Namak ud jaata hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'an1-mt4',
        prompt: {
          hi: 'जब उबलती सब्जी की प्लेट पर अंदर की तरफ पानी की बूंदें दिखती हैं, तो यह किस जैसा है?',
          hinglish: 'Jab ubalti sabzi ki plate ke andar paani ki boondein dikhti hain, toh yeh kis jaisa hai?',
        },
        options: {
          hi: ['बिल्कुल बादल और बारिश बनने की प्रक्रिया जैसा', 'बिजली गिरने जैसा', 'भूकंप जैसा', 'चुंबक जैसा'],
          hinglish: ['Bilkul baadal aur baarish banne ke process jaisa', 'Bijli girne jaisa', 'Bhukamp jaisa', 'Magnet jaisa'],
        },
        correctIndex: 0,
      },
      {
        id: 'an1-mt5',
        prompt: {
          hi: 'धरती पर बारिश के पानी को बचाने का सबसे अच्छा तरीका क्या है?',
          hinglish: 'Dharti par baarish ke paani ko bachane ka sabse achha tareeka kya hai?',
        },
        options: {
          hi: ['छत के साफ पानी को गड्ढे या टैंक में इकट्ठा करना (Rainwater Harvesting)', 'सारा पानी नाले में बहा देना', 'सड़क पक्की कर देना', 'पेड़ काट देना'],
          hinglish: ['Chhat ke saaf paani ko tank ya zameen mein store karna (Rainwater Harvesting)', 'Naale mein baha dena', 'Ped kaat dena', 'Paani phenkna'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-nat-2',
    courseId: 'adult-sci-nature',
    order: 2,
    sceneKey: 'nature_seasons',
    title: {
      hi: 'दिन-रात और गर्मी-सर्दी का मौसम कैसे बदलता है?',
      hinglish: 'Din-Raat aur Garmi-Sardi ka Mausam Kaise Badalta Hai?',
    },
    subtitle: {
      hi: 'धरती के अपने अक्ष पर घूमने और हल्के झुकाव का दिलचस्प खेल',
      hinglish: 'Dharti ke ghoomne aur halke jhukav ka dilchasp khel',
    },
    dailyQuestion: {
      hi: 'दिन और रात रोज़ क्यों बदलते हैं, और हर साल गर्मी के बाद सर्दी क्यों आती है?',
      hinglish: 'Din aur raat roz kyun badalte hain, aur har saal garmi ke baad sardi kyun aati hai?',
    },
    analogy: {
      hi: 'टॉर्च के सामने लट्टू घुमाएं: जो हिस्सा टॉर्च की तरफ है वहाँ दिन है, और लट्टू हल्का झुका हो तो ऊपर-नीचे के मौसम बदलते हैं।',
      hinglish: 'Torch ke saamne lattu ghumayein: jo hissa torch ke saamne hai wahan din hai, aur jhukav ke kaaran garmi-sardi badalte hain.',
    },
    characterBubble: {
      hi: 'सूरज नहीं घूमता—हमारी धरती खुद लट्टू की तरह घूमती और सूरज के चक्कर लगाती है!',
      hinglish: 'Sooraj nahi ghoomta—hamari dharti khud lattu ki tarah ghoomti aur sooraj ke chakkar lagati hai!',
    },
    simpleTakeaways: {
      hi: [
        'धरती हर 24 घंटे में अपनी जगह एक बार घूमती है—इससे दिन और रात होते हैं।',
        'धरती थोड़ी सी (23.5 डिग्री) झुकी हुई है और 365 दिन में सूरज का एक चक्कर लगाती है।',
        'जब हमारा हिस्सा सूरज की तरफ झुका होता है तो सीधी धूप से गर्मी, और दूर झुकने पर सर्दी आती है!',
      ],
      hinglish: [
        'Dharti har 24 ghante mein apni jagah ek baar ghoomti hai—isse din aur raat hote hain.',
        'Dharti thodi si jhuki hui hai aur 365 din mein sooraj ka ek poora chakkar lagati hai.',
        'Jab hamara hissa sooraj ki taraf jhuka hota hai toh seedhi dhoop se garmi, aur door jhukne par sardi aati hai!',
      ],
    },
    steps: {
      hi: [
        '1. रोज़ का चक्कर (24 घंटे): धरती का जो हिस्सा सूरज के सामने आए वहाँ उजाला (दिन)।',
        '2. साल का चक्कर (365 दिन): झुकी हुई धरती सूरज के चारों ओर घूमती है।',
        '3. मौसम बदलना: सूरज की किरणें सीधी पड़ें तो गर्मी, तिरछी पड़ें तो सर्दी!',
      ],
      hinglish: [
        '1. Roz ka chakkar (24 ghante): Jo hissa sooraj ke saamne aaye wahan ujala (Din).',
        '2. Saal ka chakkar (365 din): Jhuki hui dharti sooraj ke charon taraf ghoomti hai.',
        '3. Mausam badalna: Dhoop seedhi pade toh garmi, tirchhi pade toh sardi!',
      ],
    },
    myth: {
      hi: 'अफवाह: गर्मी इसलिए होती है क्योंकि धरती सूरज के बहुत करीब आ जाती है, और सर्दी में बहुत दूर चली जाती है।',
      hinglish: 'Myth: Garmi isliye hoti hai kyunki dharti sooraj ke bilkul paas aa jaati hai.',
    },
    truth: {
      hi: 'सच: मौसम दूरी से नहीं बल्कि धरती के "झुकाव" से बदलते हैं—इसी वजह से जब भारत में जून की गर्मी होती है तब ऑस्ट्रेलिया में सर्दी पड़ती है!',
      hinglish: 'Truth: Mausam doori se nahi balki dharti ke "jhukav" se badalte hain—tabhi jab India mein June ki garmi hoti hai tab Australia mein sardi hoti hai!',
    },
    everydayTip: {
      hi: 'दोपहर में सूरज की किरणें सबसे सीधी आती हैं, इसलिए तेज़ गर्मी में दोपहर 12 से 3 बजे तक धूप से बचना चाहिए।',
      hinglish: 'Dopahar mein sooraj ki kirnein sabse seedhi aati hain, isliye garmi mein 12 se 3 baje ke beech tez dhoop se bachein.',
    },
    quickQuiz: [
      {
        id: 'an2-qq1',
        prompt: {
          hi: 'धरती पर दिन और रात किस वजह से होते हैं?',
          hinglish: 'Dharti par din aur raat kis wajah se hote hain?',
        },
        options: {
          hi: ['धरती के अपनी धुरी पर 24 घंटे में घूमने से', 'चाँद के बुझने से', 'बादलों के आने से'],
          hinglish: ['Dharti ke apni jagah 24 ghante mein ghoomne se', 'Chaand ke bujhne se', 'Baadal aane se'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'धरती घूमती है इसलिए कभी हमारा देश सूरज के सामने होता है तो कभी पीछे।',
          hinglish: 'Dharti ghoomti hai isliye kabhi hamara hissa sooraj ke saamne (din) aur kabhi peeche (raat) hota hai.',
        },
      },
      {
        id: 'an2-qq2',
        prompt: {
          hi: 'गर्मी और सर्दी के मौसम बदलने का असली कारण क्या है?',
          hinglish: 'Garmi aur sardi ke mausam badalne ka asli kaaran kya hai?',
        },
        options: {
          hi: ['धरती का हल्का झुकाव और सूरज का चक्कर लगाना', 'सूरज का बंद होना', 'हवा का रुकना'],
          hinglish: ['Dharti ka halka jhukav aur sooraj ke chakkar lagana', 'Sooraj ka band hona', 'Hawa rukna'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'धरती के झुकाव से धूप कभी सीधी (गर्मी) और कभी तिरछी (सर्दी) पड़ती है।',
          hinglish: 'Dharti ke jhukav se dhoop kabhi seedhi (garmi) aur kabhi tirchhi (sardi) padti hai.',
        },
      },
      {
        id: 'an2-qq3',
        prompt: {
          hi: 'जब भारत में कड़ाके की गर्मी होती है तब ऑस्ट्रेलिया में क्या मौसम होता है?',
          hinglish: 'Jab India mein tez garmi hoti hai tab Australia mein kaun-sa mausam hota hai?',
        },
        options: {
          hi: ['सर्दी का मौसम', 'बिल्कुल वैसी ही लू', 'कोई मौसम नहीं'],
          hinglish: ['Sardi ka mausam', 'Same tez garmi', 'Koi mausam nahi'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'क्योंकि ऑस्ट्रेलिया धरती के निचले हिस्से में है, वहाँ उस समय धूप तिरछी पड़ती है।',
          hinglish: 'Australia dharti ke neeche wale hisse mein hai jahan us waqt dhoop tirchhi padti hai.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'an2-mt1',
        prompt: {
          hi: 'धरती अपनी धुरी पर एक पूरा चक्कर कितने समय में लगाती है?',
          hinglish: 'Dharti apni jagah ek poora chakkar kitne time mein lagati hai?',
        },
        options: {
          hi: ['लगभग 24 घंटे (1 दिन-रात) में', '1 घंटे में', '365 दिन में', '1 महीने में'],
          hinglish: ['Lagbhag 24 ghante (1 din-raat) mein', '1 ghante mein', '365 din mein', '1 mahine mein'],
        },
        correctIndex: 0,
      },
      {
        id: 'an2-mt2',
        prompt: {
          hi: 'सूरज के चारों ओर एक पूरा चक्कर धरती कितने दिन में पूरा करती है?',
          hinglish: 'Sooraj ke charon taraf ek poora chakkar dharti kitne din mein poora karti hai?',
        },
        options: {
          hi: ['लगभग 365 दिन (1 साल)', '7 दिन', '24 घंटे', '30 दिन'],
          hinglish: ['Lagbhag 365 din (1 saal)', '7 din', '24 ghante', '30 din'],
        },
        correctIndex: 0,
      },
      {
        id: 'an2-mt3',
        prompt: {
          hi: 'मौसम (गर्मी-सर्दी) बदलने की सबसे बड़ी वजह क्या है?',
          hinglish: 'Mausam (garmi-sardi) badalne ki sabse badi wajah kya hai?',
        },
        options: {
          hi: ['धरती का अपने अक्ष पर हल्का झुका होना', 'सूरज का रंग बदलना', 'समुद्र का कम होना', 'बादलों की संख्या'],
          hinglish: ['Dharti ka thoda jhuka hona', 'Sooraj ka rang badalna', 'Samudra ka kam hona', 'Baadlon ki ginti'],
        },
        correctIndex: 0,
      },
      {
        id: 'an2-mt4',
        prompt: {
          hi: 'जब हमारे यहाँ रात होती है तब धरती के दूसरी तरफ क्या हो रहा होता है?',
          hinglish: 'Jab hamare yahan raat hoti hai tab dharti ke doosri taraf kya ho raha hota hai?',
        },
        options: {
          hi: ['वहाँ सूरज चमक रहा होता है यानी दिन होता है', 'वहाँ भी अंधेरा होता है', 'वहाँ समय रुक जाता है', 'वहाँ बारिश होती है'],
          hinglish: ['Wahan sooraj chamak raha hota hai yaani din hota hai', 'Wahan bhi raat hoti hai', 'Time ruk jaata hai', 'Wahan barf padti hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'an2-mt5',
        prompt: {
          hi: 'सर्दियों में धूप हल्की और गुनगुनी क्यों लगती है?',
          hinglish: 'Sardiyon mein dhoop halki aur gunguni kyun lagti hai?',
        },
        options: {
          hi: ['क्योंकि सूरज की किरणें तिरछी होकर ज़्यादा क्षेत्र में फैल जाती हैं', 'क्योंकि सूरज बुझ जाता है', 'क्योंकि चाँद आगे आ जाता है', 'हवा गरम होती है'],
          hinglish: ['Kyunki sooraj ki kirnein tirchhi ho kar zyada jagah mein fail jaati hain', 'Sooraj bujh jaata hai', 'Chaand beech mein aata hai', 'Hawa garam hoti hai'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-nat-3',
    courseId: 'adult-sci-nature',
    order: 3,
    sceneKey: 'nature_lightning',
    title: {
      hi: 'बिजली चमकना, गरज और तूफान में सुरक्षा',
      hinglish: 'Bijli Chamakna, Garaj aur Toofan mein Suraksha',
    },
    subtitle: {
      hi: 'आसमान में बिजली कैसे बनती है और गरज बाद में क्यों सुनाई देती है',
      hinglish: 'Aasmaan mein bijli kaise banti hai aur garaj baad mein kyun sunai deti hai',
    },
    dailyQuestion: {
      hi: 'बादलों के बीच इतनी तेज़ बिजली कहाँ से आती है और रोशनी दिखने के बाद आवाज़ देर से क्यों आती है?',
      hinglish: 'Baadlon ke beech itni tez bijli kahan se aati hai aur light dikhne ke baad garaj der se kyun aati hai?',
    },
    analogy: {
      hi: 'जैसे सूखे मौसम में स्वेटर उतारते वक्त हल्की चिंगारी (करंट) निकलती है, वैसे ही बादलों में पानी और बर्फ के कण टकराने से विशाल चिंगारी बनती है।',
      hinglish: 'Jaise sookhe mausam mein sweater utaarte waqt halki chingari nikalti hai, waise hi baadlon mein paani aur barf takrane se badi chingari banti hai.',
    },
    characterBubble: {
      hi: 'रोशनी बहुत तेज़ दौड़ती है इसलिए पहले दिखती है, और आवाज़ पीछे से आती है!',
      hinglish: 'Light bahut tez daudti hai isliye pehle dikhti hai, aur garaj ki aawaz peeche se aati hai!',
    },
    simpleTakeaways: {
      hi: [
        'तूफानी बादलों में ऊपर-नीचे उड़ती हवा से पानी और बर्फ के कण आपस में रगड़ खाकर बिजली का चार्ज बनाते हैं।',
        'जब चार्ज बहुत बढ़ जाता है तो हवा को चीरती हुई एक चमकदार चिंगारी (आकाशीय बिजली) निकलती है।',
        'रोशनी की रफ्तार आवाज़ से लाखों गुना तेज़ होती है—इसलिए पहले चमक दिखती है और फिर बादल गरजते हैं।',
      ],
      hinglish: [
        'Toofani baadlon mein hawa se paani aur barf ke tukde ragad kha kar static charge banate hain.',
        'Jab charge bahut badh jaata hai toh hawa ko cheer kar tez chingari (lightning) nikalti hai.',
        'Light ki speed aawaz se laakhon guna tez hoti hai—isliye pehle chamak dikhti hai aur baad mein garaj sunai deti hai.',
      ],
    },
    steps: {
      hi: [
        '1. बादलों की रगड़: तेज हवा बादल के कणों में ऊपर और नीचे अलग-अलग चार्ज बनाती है।',
        '2. चमक (Lightning): भारी चार्ज आपस में या ऊंचे पेड़/खंभे की तरफ कूदता है।',
        '3. सुरक्षा नियम: पक्के घर के अंदर रहें—पेड़ या खुले खेत में कभी खड़े न हों।',
      ],
      hinglish: [
        '1. Baadlon ki ragad: Tez hawa baadal ke andar upar-neeche alag charge banati hai.',
        '2. Chamak (Lightning): Heavy charge aapas mein ya oonche ped/khambhe ki taraf koodta hai.',
        '3. Safety rule: Pakke ghar ke andar rahein—ped ke neeche ya khule khet mein kabhi khade na hon.',
      ],
    },
    myth: {
      hi: 'अफवाह: बिजली चमकते समय बड़े पेड़ के नीचे खड़े होने से हम बारिश और बिजली दोनों से बच जाएंगे।',
      hinglish: 'Myth: Bijli chamakte waqt bade ped ke neeche khade hone se hum surakshit rehte hain.',
    },
    truth: {
      hi: 'सच: ऊंचा और गीला पेड़ आकाशीय बिजली को सबसे पहले अपनी ओर खींचता है—तूफान में हमेशा पक्की छत या कार के अंदर रहें!',
      hinglish: 'Truth: Ooncha aur geela ped aasmani bijli ko sabse pehle apni taraf kheenchtahai—toofan mein hamesha pakke ghar ke andar rahein!',
    },
    everydayTip: {
      hi: 'चमक दिखने के बाद सेकंड गिनें: अगर 30 सेकंड से पहले गरज सुनाई दे, तो तुरंत किसी पक्के घर के अंदर चले जाएं।',
      hinglish: 'Chamak dikhne ke baad second ginein: agar 30 second se pehle garaj sunai de, toh turant pakke ghar ke andar chale jaayein.',
    },
    quickQuiz: [
      {
        id: 'an3-qq1',
        prompt: {
          hi: 'बिजली चमकने की रोशनी पहले और गरज की आवाज़ बाद में क्यों सुनाई देती है?',
          hinglish: 'Bijli ki roshni pehle aur garaj ki aawaz baad mein kyun sunai deti hai?',
        },
        options: {
          hi: ['क्योंकि रोशनी हवा में आवाज़ से बहुत तेज़ चलती है', 'क्योंकि बादल पहले बंद रहता है', 'आवाज़ बाद में बनती है'],
          hinglish: ['Kyunki light hawa mein aawaz se bahut tez chalti hai', 'Baadal pehle chup rehta hai', 'Aawaz baad mein banti hai'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'दोनों एक ही समय पर बनते हैं, पर रोशनी पलक झपकते आ जाती है और आवाज़ धीरे पहुँचती है।',
          hinglish: 'Dono ek hi waqt bante hain, par light turant pahunchti hai aur aawaz dheere aati hai.',
        },
      },
      {
        id: 'an3-qq2',
        prompt: {
          hi: 'आसमान से बिजली गिरने का खतरा हो तो सबसे सुरक्षित जगह कौन-सी है?',
          hinglish: 'Aasmaan se bijli girne ka khatra ho toh sabse safe jagah kaun-si hai?',
        },
        options: {
          hi: ['पक्के घर के अंदर या बंद कार में', 'ऊंचे पेड़ के नीचे', 'तालाब के अंदर'],
          hinglish: ['Pakke ghar ke andar ya band car mein', 'Oonche ped ke neeche', 'Talaab ke andar'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'ऊंचे पेड़ और पानी बिजली को आकर्षित करते हैं, पक्की इमारत सुरक्षित रखती है।',
          hinglish: 'Oonche ped aur paani bijli ko kheenchte hain, pakka ghar safety deta hai.',
        },
      },
      {
        id: 'an3-qq3',
        prompt: {
          hi: 'ऊंची इमारतों के ऊपर तांबे की नुकीली छड़ (Lightning Rod) क्यों लगाई जाती है?',
          hinglish: 'Oonchi buildings ke upar copper ki rod (Lightning Rod) kyun lagayi jaati hai?',
        },
        options: {
          hi: ['आकाशीय बिजली को सुरक्षित तरीके से सीधे ज़मीन में उतारने के लिए', 'झंडा लगाने के लिए', 'चिड़ियों के लिए'],
          hinglish: ['Aasmani bijli ko safe tareeke se seedhe zameen mein utaarne ke liye', 'Jhanda lagane ke liye', 'Sajawat ke liye'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'यह छड़ इमारत को नुकसान पहुंचाए बिना बिजली को धरती में भेज देती है।',
          hinglish: 'Yeh rod building ko bachate hue saara charge zameen mein bhej deti hai.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'an3-mt1',
        prompt: {
          hi: 'आसमान में बिजली पैदा होने की वजह क्या होती है?',
          hinglish: 'Aasmaan mein bijli paida hone ki wajah kya hoti hai?',
        },
        options: {
          hi: ['बादलों में पानी और बर्फ के कणों की आपसी रगड़ से बना चार्ज', 'तारे टूटने से', 'सूरज की आग से', 'हवाई जहाज से'],
          hinglish: ['Baadlon mein paani aur barf ke tukdon ki ragad se bana charge', 'Taare tootne se', 'Sooraj ki aag se', 'Aeroplane se'],
        },
        correctIndex: 0,
      },
      {
        id: 'an3-mt2',
        prompt: {
          hi: 'चमक और गरज दोनों एक साथ होते हैं, फिर भी चमक पहले क्यों दिखती है?',
          hinglish: 'Chamak aur garaj dono ek saath hote hain, phir bhi chamak pehle kyun dikhti hai?',
        },
        options: {
          hi: ['रोशनी की रफ्तार आवाज़ से बहुत ज़्यादा तेज होती है', 'आँखें कान से बड़ी होती हैं', 'आवाज़ बादल में फंस जाती है', 'बादल नीचे आ जाता है'],
          hinglish: ['Light ki speed aawaz se bahut zyada tez hoti hai', 'Aankhein kaan se badi hoti hain', 'Aawaz baadal mein phans jaati hai', 'Baadal neeche aata hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'an3-mt3',
        prompt: {
          hi: 'बिजली कड़कते समय इनमें से क्या बिल्कुल नहीं करना चाहिए?',
          hinglish: 'Bijli kadakte waqt inmein se kya bilkul nahi karna chahiye?',
        },
        options: {
          hi: ['खुले मैदान में या किसी अकेले ऊंचे पेड़ के नीचे खड़ा होना', 'पक्के कमरे के अंदर बैठना', 'खिड़कियाँ बंद रखना', 'बिजली के प्लग हटाना'],
          hinglish: ['Khule maidaan ya akele oonche ped ke neeche khada hona', 'Pakke kamre ke andar baithna', 'Khidki band rakhna', 'Plug nikal dena'],
        },
        correctIndex: 0,
      },
      {
        id: 'an3-mt4',
        prompt: {
          hi: 'यदि आप खुले मैदान में फंस जाएं और पक्का घर पास न हो तो क्या करना बेहतर है?',
          hinglish: 'Agar aap khule maidaan mein phans jaayein aur pakka ghar paas na ho toh kya karna chahiye?',
        },
        options: {
          hi: ['पेड़ और खंभों से दूर, नीची जगह पर घुटनों के बल सिर झुकाकर बैठें (लेटें नहीं)', 'ऊंचे पेड़ के नीचे खड़े हों', 'छाता खोलकर हवा में उठाएं', 'तालाब में उतर जाएं'],
          hinglish: ['Ped aur khambhon se door neechi jagah par pair jod kar jhuk kar baithein (letein nahi)', 'Ped ke neeche khade hon', 'Chhata upar uthayein', 'Paani mein jaayein'],
        },
        correctIndex: 0,
      },
      {
        id: 'an3-mt5',
        prompt: {
          hi: 'घर की छत पर लगा तांबे का तार (Lightning Arrester) क्या करता है?',
          hinglish: 'Ghar ki chhat par laga copper rod (Lightning Arrester) kya karta hai?',
        },
        options: {
          hi: ['आकाशीय बिजली का असर सीधे मिट्टी में उतारकर घर बचाता है', 'धूप सोखता है', 'टीवी सिग्नल बढ़ाता है', 'बारिश रोकता है'],
          hinglish: ['Aasmani bijli ko seedhe zameen mein utaar kar ghar bachata hai', 'Dhoop sokhta hai', 'TV chalata hai', 'Baarish rokta hai'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-nat-4',
    courseId: 'adult-sci-nature',
    order: 4,
    sceneKey: 'nature_plants',
    title: {
      hi: 'पेड़-पौधे हवा कैसे साफ करते हैं?',
      hinglish: 'Ped-Paudhe Hawa Kaise Saaf Karte Hain?',
    },
    subtitle: {
      hi: 'हरे पत्ते धूप, पानी और खराब हवा से खाना व ताज़ी ऑक्सीजन कैसे बनाते हैं',
      hinglish: 'Hare patte dhoop, paani aur kharab hawa se khaana aur fresh oxygen kaise banate hain',
    },
    dailyQuestion: {
      hi: 'पेड़ न बाजार जाते हैं न गैस जलाते हैं, फिर वे ज़िंदा कैसे रहते हैं और हमारी हवा कैसे शुद्ध करते हैं?',
      hinglish: 'Ped na bazaar jaate hain na gas jalate hain, phir woh zinda kaise rehte hain aur hawa saaf kaise karte hain?',
    },
    analogy: {
      hi: 'पेड़ का हर हरा पत्ता एक छोटी रसोई है—नीचे जड़ों से पानी, हवा से खराब गैस (CO2) और सूरज से धूप लेकर अपना मीठा भोजन बनाता है और तोहफे में ऑक्सीजन छोड़ता है!',
      hinglish: 'Ped ka har hara patta ek chhoti kitchen hai—jadon se paani, hawa se CO2 aur sooraj se dhoop le kar apna khaana banata hai aur gift mein Oxygen deta hai!',
    },
    characterBubble: {
      hi: 'हम खराब हवा (CO2) छोड़ते हैं और पेड़ उसे लेकर हमें जीवन देने वाली ऑक्सीजन लौटाते हैं!',
      hinglish: 'Hum bekaar gas (CO2) chhodte hain aur ped use le kar humein jeene wali Oxygen lautate hain!',
    },
    simpleTakeaways: {
      hi: [
        'पत्तों का हरा रंग ही सूरज की धूप पकड़कर खाना बनाने वाला मुख्य हिस्सा है।',
        'जड़ें मिट्टी से पानी व खनिज खींचकर पतली नलियों से पत्तों तक पहुँचाती हैं।',
        'बदले में पेड़ गाड़ियों व इंसान की छोड़ी कार्बन डाइऑक्साइड सोखकर ताज़ी ऑक्सीजन हवा में छोड़ते हैं।',
      ],
      hinglish: [
        'Patton ka hara rang hi sooraj ki dhoop pakad kar khaana banane wala main hissa hai.',
        'Jadein mitti se paani kheench kar patli pipes se patton tak pahunchati hain.',
        'Badle mein ped hamari chhodi CO2 sokh kar fresh Oxygen hawa mein chhodte hain.',
      ],
    },
    steps: {
      hi: [
        '1. जड़ें पानी पीती हैं और पत्ते हवा से CO2 अंदर लेते हैं।',
        '2. धूप की रोशनी से पत्तों की रसोई में पौधे का भोजन (शुगर) बनता है।',
        '3. ताज़ी ऑक्सीजन बाहर निकलती है और धूल भी पत्तों पर चिपककर कम होती है।',
      ],
      hinglish: [
        '1. Jadein paani peeti hain aur patte hawa se CO2 andar lete hain.',
        '2. Dhoop ki roshni se patton ki kitchen mein paudhe ka bhojan banta hai.',
        '3. Fresh Oxygen baahar nikalti hai aur hawa bhi thandi wa saaf hoti hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: घर के अंदर कोई भी पौधा रखने से रात में भारी खतरा होता है।',
      hinglish: 'Myth: Ghar ke andar koi bhi paudha rakhne se kamre ki saari hawa kharab ho jaati hai.',
    },
    truth: {
      hi: 'सच: गमले के छोटे पौधों से कोई नुकसान नहीं होता—पेड़-पौधे घर की हवा को ताज़ा व मन को खुश रखते हैं (बड़े पेड़ों के नीचे रात को बस हवा का ध्यान रखें)।',
      hinglish: 'Truth: Gamle ke chhote indoor plants bilkul safe hote hain—woh hawa ko fresh aur mann ko shaant rakhte hain.',
    },
    everydayTip: {
      hi: 'बालकनी या आंगन में तुलसी, मनी प्लांट या एलोवेरा जैसे 2–3 पौधे जरूर लगाएं—रोज़ पानी देने से सुकून और ताज़गी दोनों मिलते हैं।',
      hinglish: 'Balcony ya aangan mein Tulsi, Money Plant ya Aloe Vera jaise 2-3 paudhe zaroor lagayein—sukoon aur taazgi dono milte hain.',
    },
    quickQuiz: [
      {
        id: 'an4-qq1',
        prompt: {
          hi: 'पौधों के लिए "रसोई घर" का काम कौन-सा हिस्सा करता है?',
          hinglish: 'Paudhon ke liye "kitchen" ka kaam kaun-sa hissa karta hai?',
        },
        options: {
          hi: ['हरे पत्ते', 'केवल सूखी छाल', 'केवल पत्थर'],
          hinglish: ['Hare patte', 'Sookhi lakdi', 'Patthar'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'हरे पत्तों में धूप की मदद से पौधे का भोजन तैयार होता है।',
          hinglish: 'Hare patton mein dhoop ki madad se paudhe ka bhojan taiyar hota hai.',
        },
      },
      {
        id: 'an4-qq2',
        prompt: {
          hi: 'खाना बनाते समय पेड़ हवा से कौन-सी गैस लेते हैं और कौन-सी देते हैं?',
          hinglish: 'Khaana banate waqt ped hawa se kaun-si gas lete hain aur kaun-si dete hain?',
        },
        options: {
          hi: ['CO2 लेते हैं और ताज़ी ऑक्सीजन देते हैं', 'ऑक्सीजन लेते हैं और धुआँ देते हैं', 'सिर्फ पानी छोड़ते हैं'],
          hinglish: ['CO2 lete hain aur fresh Oxygen dete hain', 'Oxygen lete hain aur dhuaan dete hain', 'Sirf paani chhodte hain'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'पेड़ कार्बन डाइऑक्साइड को सोखकर हमारी सांस के लिए ऑक्सीजन बनाते हैं।',
          hinglish: 'Ped CO2 sokh kar hamare liye fresh Oxygen banate hain.',
        },
      },
      {
        id: 'an4-qq3',
        prompt: {
          hi: 'पौधे की जड़ें मिट्टी से ऊपर पत्तों तक क्या पहुँचाती हैं?',
          hinglish: 'Paudhe ki jadein mitti se upar patton tak kya pahunchati hain?',
        },
        options: {
          hi: ['पानी और जरूरी खनिज', 'बर्फ के टुकड़े', 'तेल'],
          hinglish: ['Paani aur zaroori minerals', 'Barf', 'Tel'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'जड़ें मिट्टी से पानी सोखकर तने की नलियों से ऊपर भेजती हैं।',
          hinglish: 'Jadein mitti se paani sokh kar tane ki pipes se upar bhejti hain.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'an4-mt1',
        prompt: {
          hi: 'पेड़-पौधों के अपना खाना बनाने की प्रक्रिया (प्रकाश संश्लेषण) के लिए क्या-क्या चाहिए?',
          hinglish: 'Ped-paudhon ko apna khaana banane ke liye kya-kya chahiye hota hai?',
        },
        options: {
          hi: ['धूप, पानी, हरे पत्ते और कार्बन डाइऑक्साइड (CO2)', 'सिर्फ रसोई गैस और नमक', 'दूध और चीनी', 'बिजली का तार'],
          hinglish: ['Dhoop, paani, hare patte aur CO2', 'Gas aur namak', 'Doodh aur cheeni', 'Bijli ka taar'],
        },
        correctIndex: 0,
      },
      {
        id: 'an4-mt2',
        prompt: {
          hi: 'पेड़ों से हमें जीवन के लिए सबसे जरूरी कौन-सी गैस मिलती है?',
          hinglish: 'Pedon se humein jeene ke liye sabse zaroori kaun-si gas milti hai?',
        },
        options: {
          hi: ['ऑक्सीजन (Oxygen)', 'धुआँ', 'गैस सिलेंडर वाली गैस', 'कोयला'],
          hinglish: ['Oxygen', 'Dhuaan', 'LPG gas', 'Koyla'],
        },
        correctIndex: 0,
      },
      {
        id: 'an4-mt3',
        prompt: {
          hi: 'ज्यादा पेड़ लगाने से शहर की हवा और गर्मी पर क्या असर पड़ता है?',
          hinglish: 'Zyada ped lagane se shahar ki hawa aur garmi par kya asar padta hai?',
        },
        options: {
          hi: ['हवा साफ होती है, धूल कम होती है और छाया से ठंडक रहती है', 'गर्मी दोगुनी हो जाती है', 'बारिश बंद होती है', 'धूल बढ़ती है'],
          hinglish: ['Hawa saaf hoti hai, dhool kam hoti hai aur chhaya se thandak rehti hai', 'Garmi double hoti hai', 'Baarish band hoti hai', 'Dhool badhti hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'an4-mt4',
        prompt: {
          hi: 'पौधे को बिल्कुल अंधेरी बंद कोठरी में रखने पर वह मुरझा क्यों जाता है?',
          hinglish: 'Paudhe ko bilkul andheri band jagah rakhne par woh murjha kyun jaata hai?',
        },
        options: {
          hi: ['बिना धूप/रोशनी के पत्ते अपना खाना नहीं बना पाते', 'पौधे को डर लगता है', 'हवा भारी हो जाती है', 'रंग काला हो जाता है'],
          hinglish: ['Bina roshni/dhoop ke patte apna khaana nahi bana paate', 'Paudhe ko dar lagta hai', 'Hawa bhaari hoti hai', 'Rang kaala hota hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'an4-mt5',
        prompt: {
          hi: 'मिट्टी से पानी खींचकर पेड़ के ऊपर तक पहुँचाने का काम कौन शुरू करता है?',
          hinglish: 'Mitti se paani kheench kar ped ke upar tak pahunchane ka kaam kaun karta hai?',
        },
        options: {
          hi: ['जड़ें और तने की बारीक नलियाँ', 'केवल फूल', 'सिर्फ फल', 'पत्थर'],
          hinglish: ['Jadein aur tane ki baareek pipes', 'Sirf phool', 'Sirf phal', 'Patthar'],
        },
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'adult-nat-5',
    courseId: 'adult-sci-nature',
    order: 5,
    sceneKey: 'nature_space',
    title: {
      hi: 'चाँद घटता-बढ़ता क्यों है और हमारा सौर मंडल',
      hinglish: 'Chaand Ghat-ta Badhta Kyun Hai aur Hamara Solar System',
    },
    subtitle: {
      hi: 'चाँद की अपनी रोशनी नहीं होती—सूरज की धूप और चक्कर से पूर्णिमा व अमावस्या बनती है',
      hinglish: 'Chaand ki apni roshni nahi hoti—sooraj ki dhoop aur chakkar se Poornima aur Amavasya banti hai',
    },
    dailyQuestion: {
      hi: 'चाँद कभी पूरा गोल, कभी आधा और कभी पतली सी हंसिया जैसा क्यों दिखता है?',
      hinglish: 'Chaand kabhi poora gol, kabhi aadha aur kabhi patle crescent jaisa kyun dikhta hai?',
    },
    analogy: {
      hi: 'अंधेरे कमरे में एक गेंद लेकर टॉर्च के चारों तरफ घुमाएं—गेंद का हमेशा आधा हिस्सा ही चमकता है, पर देखने के कोण से हमें कभी पूरा तो कभी कटा हुआ दिखता है!',
      hinglish: 'Andhere room mein ek ball ko torch ke paas ghumayein—ball ka aadha hissa hamesha chamakta hai, par angle badalne se humein poora ya aadha dikhta hai!',
    },
    characterBubble: {
      hi: 'चाँद कोई बल्ब नहीं—वह तो सूरज की रोशनी का शीशा है जो धरती के चक्कर लगाता है!',
      hinglish: 'Chaand koi bulb nahi—woh sooraj ki roshni ka sheesha hai jo dharti ke chakkar lagata hai!',
    },
    simpleTakeaways: {
      hi: [
        'चाँद के पास अपनी कोई चमक नहीं होती; वह सूरज की धूप पड़ने से चमकता है।',
        'चाँद लगभग 29.5 दिनों में धरती का एक चक्कर पूरा करता है।',
        'जब पूरा चमकता हिस्सा हमारी ओर होता है तब पूर्णिमा, और जब अंधेरा हिस्सा हमारी ओर होता है तब अमावस्या होती है।',
      ],
      hinglish: [
        'Chaand ke paas apni koi light nahi hoti; woh sooraj ki dhoop padne se chamakta hai.',
        'Chaand lagbhag 29.5 din mein dharti ka ek chakkar poora karta hai.',
        'Jab poora chamakta hissa hamari taraf hota hai tab Poornima, aur andhera hissa hamari taraf hone par Amavasya hoti hai.',
      ],
    },
    steps: {
      hi: [
        '1. सूरज हमारे सौर मंडल के बीच में चमकता हुआ आग और रोशनी का गोला है।',
        '2. धरती सहित 8 ग्रह इसके चक्कर लगाते हैं, और चाँद धरती के चारों ओर घूमता है।',
        '3. चक्कर लगाते समय सूरज की धूप चाँद के अलग-अलग हिस्से को चमकाती हुई दिखती है।',
      ],
      hinglish: [
        '1. Sooraj hamare solar system ke beech mein roshni aur garmi dene wala taara hai.',
        '2. Dharti samet 8 grah iske chakkar lagate hain, aur chaand dharti ke charon taraf ghoomta hai.',
        '3. Ghoomte waqt alag angle se humein chaand ghat-ta aur badhta dikhai deta hai.',
      ],
    },
    myth: {
      hi: 'अफवाह: अमावस्या पर चाँद सचमुच टूटकर या गलकर छोटा हो जाता है।',
      hinglish: 'Myth: Amavasya par chaand sachmuch toot kar ya gal kar chhota ho jaata hai.',
    },
    truth: {
      hi: 'सच: चाँद हमेशा पूरा गोल पत्थर का गोला ही रहता है—बस उस पर पड़ने वाली सूरज की रोशनी हमें अलग-अलग आकार में दिखती है!',
      hinglish: 'Truth: Chaand hamesha poora gol hi rehta hai—bas us par padti sooraj ki roshni humein alag shape mein dikhti hai!',
    },
    everydayTip: {
      hi: 'समुद्र में आने वाला ज्वार-भाटा (लहरों का ऊपर-नीचे होना) भी चाँद के ही गुरुत्वाकर्षण (खिंचाव) की वजह से होता है!',
      hinglish: 'Samudra ki lehron ka upar-neeche hona (tides) bhi chaand ke hi khinchav (gravity) ki wajah se hota hai!',
    },
    quickQuiz: [
      {
        id: 'an5-qq1',
        prompt: {
          hi: 'रात में चाँद किसकी रोशनी से चमकता है?',
          hinglish: 'Raat mein chaand kiski roshni se chamakta hai?',
        },
        options: {
          hi: ['सूरज की रोशनी के टकराकर लौटने से', 'अपनी खुद की बैटरी से', 'बिजली के तारों से'],
          hinglish: ['Sooraj ki roshni ke reflect hone se', 'Apni battery se', 'Bijli ke taaron se'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'चाँद शीशे की तरह सूरज की रोशनी को धरती की ओर लौटाता है।',
          hinglish: 'Chaand sheeshe ki tarah sooraj ki roshni ko dharti ki taraf reflect karta hai.',
        },
      },
      {
        id: 'an5-qq2',
        prompt: {
          hi: 'पूर्णिमा और अमावस्या क्यों बदलती रहती हैं?',
          hinglish: 'Poornima aur Amavasya kyun badalti rehti hain?',
        },
        options: {
          hi: ['क्योंकि चाँद धरती के चारों ओर चक्कर लगाता है', 'क्योंकि चाँद पिघलता है', 'बादलों की वजह से'],
          hinglish: ['Kyunki chaand dharti ke charon taraf chakkar lagata hai', 'Kyunki chaand pighalta hai', 'Baadlon ki wajah se'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'चाँद के चक्कर लगाने से चमकते हुए हिस्से का कोण बदलता रहता है।',
          hinglish: 'Chaand ke ghoomne se chamakte hisse ka angle har din thoda badalta rehta hai.',
        },
      },
      {
        id: 'an5-qq3',
        prompt: {
          hi: 'हमारे सौर मंडल का केंद्र क्या है?',
          hinglish: 'Hamare Solar System ka center kya hai?',
        },
        options: {
          hi: ['सूरज', 'चाँद', 'मंगल ग्रह'],
          hinglish: ['Sooraj', 'Chaand', 'Mangal grah'],
        },
        correctIndex: 0,
        explanation: {
          hi: 'सूरज बीच में है और धरती समेत सभी ग्रह उसके चक्कर लगाते हैं।',
          hinglish: 'Sooraj beech mein hai aur dharti samet sabhi grah uske chakkar lagate hain.',
        },
      },
    ],
    moduleTest: [
      {
        id: 'an5-mt1',
        prompt: {
          hi: 'क्या चाँद का आकार सच में हर दिन घटता या बढ़ता है?',
          hinglish: 'Kya chaand ka size sach mein har din ghat-ta ya badhta hai?',
        },
        options: {
          hi: ['नहीं, चाँद हमेशा पूरा गोल रहता है, बस चमकता हिस्सा अलग कोण से दिखता है', 'हाँ, वह आधा टूट जाता है', 'वह पानी से फूलता है', 'वह गायब हो जाता है'],
          hinglish: ['Nahi, chaand hamesha poora gol rehta hai, bas chamakta hissa alag angle se dikhta hai', 'Haan, woh toot jaata hai', 'Paani se phoolta hai', 'Gayab ho jaata hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'an5-mt2',
        prompt: {
          hi: 'चाँद धरती का एक पूरा चक्कर लगभग कितने दिन में लगाता है?',
          hinglish: 'Chaand dharti ka ek poora chakkar lagbhag kitne din mein lagata hai?',
        },
        options: {
          hi: ['लगभग 29.5 दिन (करीब 1 महीना)', '24 घंटे', '365 दिन', '2 दिन'],
          hinglish: ['Lagbhag 29.5 din (kareeb 1 mahina)', '24 ghante', '365 din', '2 din'],
        },
        correctIndex: 0,
      },
      {
        id: 'an5-mt3',
        prompt: {
          hi: 'जब चाँद का पूरा चमकता हुआ गोल चेहरा हमारी तरफ होता है तो उस रात को क्या कहते हैं?',
          hinglish: 'Jab chaand ka poora chamakta gol hissa hamari taraf hota hai toh us raat ko kya kehte hain?',
        },
        options: {
          hi: ['पूर्णिमा (Full Moon)', 'अमावस्या', 'दोपहर', 'सूर्यग्रहण'],
          hinglish: ['Poornima (Full Moon)', 'Amavasya', 'Dopahar', 'Surya Grahan'],
        },
        correctIndex: 0,
      },
      {
        id: 'an5-mt4',
        prompt: {
          hi: 'चाँद में अपनी खुद की रोशनी होती है या नहीं?',
          hinglish: 'Chaand mein apni khud ki light hoti hai ya nahi?',
        },
        options: {
          hi: ['नहीं, वह सूरज की रोशनी से चमकता है', 'हाँ, अंदर बिजली घर है', 'हाँ, आग लगी रहती है', 'सिर्फ बारिश में चमकता है'],
          hinglish: ['Nahi, woh sooraj ki roshni se chamakta hai', 'Haan, andar bijli ghar hai', 'Aag lagi hai', 'Sirf baarish mein chamakta hai'],
        },
        correctIndex: 0,
      },
      {
        id: 'an5-mt5',
        prompt: {
          hi: 'धरती पर हम उछलकर अंतरिक्ष में क्यों नहीं उड़ जाते?',
          hinglish: 'Dharti par hum uchhal kar space mein kyun nahi udd jaate?',
        },
        options: {
          hi: ['धरती के गुरुत्वाकर्षण (Gravity) के अदृश्य खिंचाव की वजह से', 'हवा हमें बांधती है', 'जूतों के वजन से', 'धूप की वजह से'],
          hinglish: ['Dharti ke Gravity (khinchav) ki wajah se', 'Hawa baandhti hai', 'Jooton ke wazan se', 'Dhoop se'],
        },
        correctIndex: 0,
      },
    ],
  },
];

export const ADULT_SCIENCE_LESSONS: CourseLesson[] = ADULT_SCIENCE_MODULE_META.map(
  (meta) => ({
    id: meta.id,
    courseId: meta.courseId,
    order: meta.order,
    title: `${meta.title.hi} · ${meta.title.hinglish}`,
    subtitle: meta.subtitle.hi,
    durationLabel: '32:00 Animated + Voice (Hindi / Hinglish)',
    videoUrl: SUBJECT_VIDEO_URLS.science,
    posterUrl: '',
    sourceType: 'builtin',
    topicContext: `${meta.dailyQuestion.hi} ${meta.analogy.hi}`,
    keyTopics: meta.simpleTakeaways.hi,
    personalNotes: '',
    completed: false,
  })
);

export function getAdultScienceMetaByLessonId(
  lessonId?: string
): AdultScienceModuleMeta | undefined {
  if (!lessonId) return undefined;
  return ADULT_SCIENCE_MODULE_META.find((m) => m.id === lessonId);
}

export function buildAdultQuickQuizForLesson(
  lessonId: string,
  lang: LectureLanguageMode
): Array<{
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}> {
  const meta = getAdultScienceMetaByLessonId(lessonId);
  if (!meta) return [];
  return meta.quickQuiz.map((q) => ({
    id: q.id,
    prompt: q.prompt[lang],
    options: q.options[lang],
    correctIndex: q.correctIndex,
    explanation: q.explanation[lang],
  }));
}

export function buildAdultModuleTestQuestions(
  lessonId: string,
  lang: LectureLanguageMode
): AssessmentQuestionItem[] | null {
  const meta = getAdultScienceMetaByLessonId(lessonId);
  if (!meta) return null;
  return meta.moduleTest.map((q) => ({
    id: `${q.id}-${lang}`,
    prompt: q.prompt[lang],
    options: q.options[lang],
    correctIndex: q.correctIndex,
  }));
}
