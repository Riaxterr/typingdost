/**
 * TypingDost Universal Multi-Language & Official Script Configuration
 * Every Indian native language supports Easy Phonetic (default) PLUS official
 * government/exam Unicode keyboard layouts using the Hindi-style switcher bar.
 */

const SUPPORTED_LANGUAGES = {
    'hindi': {
        code: 'hi',
        name: 'Hindi',
        nativeName: 'हिन्दी',
        googleFont: 'Noto Sans Devanagari',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: true,
        lineHeight: 1.75,
        layouts: ['phonetic', 'inscript', 'remington-gail', 'krutidev'],
        defaultLayout: 'phonetic',
        seoTitle: 'Hindi Typing Test: Kruti Dev, Mangal & InScript Free',
        seoDescription: 'Free online Hindi typing test with Easy Phonetic, Mangal InScript, Remington GAIL, and Kruti Dev 010 keyboard layouts. Instant WPM score & certificate.',
        seoKeywords: ['hindi typing test', 'mangal inscript typing test', 'remington gail typing test', 'kruti dev 010 typing test', 'hindi phonetic typing test', 'ssc chsl hindi typing'],
        examContext: 'SSC CHSL, SSC CGL, CPCT, UPSSSC, RRB NTPC, High Court LDC & Delhi Police',
        pageUrl: 'hindi-typing-test/'
    },
    'bengali': {
        code: 'bn',
        name: 'Bengali',
        nativeName: 'বাংলা',
        googleFont: 'Noto Sans Bengali',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: true,
        lineHeight: 1.75,
        layouts: ['phonetic', 'inscript', 'bijoy'],
        defaultLayout: 'phonetic',
        seoTitle: 'Bengali Typing Test: Bijoy, InScript & Banglish Free',
        seoDescription: 'Free Bengali typing test online with Easy Phonetic (Banglish), official Bengali InScript, and Bijoy Classic layouts. Instant WPM score & free PDF certificate.',
        seoKeywords: ['bengali typing test', 'bangla inscript typing test', 'bijoy typing test online', 'banglish typing test', 'wbpsc typing practice'],
        examContext: 'WBPSC, West Bengal Police, Kolkata Courts, WB Secretariat',
        pageUrl: 'bengali-typing-test/'
    },
    'marathi': {
        code: 'mr',
        name: 'Marathi',
        nativeName: 'मराठी',
        googleFont: 'Noto Sans Devanagari',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: true,
        lineHeight: 1.75,
        layouts: ['phonetic', 'inscript', 'remington-gail'],
        defaultLayout: 'phonetic',
        seoTitle: 'Marathi Typing Test: InScript, Remington & MPSC Free',
        seoDescription: 'Free Marathi typing test online for MPSC, Talathi & Bombay High Court. Switch smoothly between Easy Phonetic, Mangal InScript, and Remington GAIL.',
        seoKeywords: ['marathi typing test', 'mpsc marathi typing practice', 'marathi inscript typing', 'marathi remington gail', 'marathi phonetic typing test'],
        examContext: 'MPSC Clerk, Talathi Bharti, Bombay High Court, Zilla Parishad',
        pageUrl: 'marathi-typing-test/'
    },
    'tamil': {
        code: 'ta',
        name: 'Tamil',
        nativeName: 'தமிழ்',
        googleFont: 'Noto Sans Tamil',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: true,
        lineHeight: 1.75,
        layouts: ['phonetic', 'tamil-99', 'inscript'],
        defaultLayout: 'phonetic',
        seoTitle: 'Tamil Typing Test: Tamil 99, InScript & Tanglish Free',
        seoDescription: 'Free Tamil typing test online for TNPSC & Madras High Court. Switch between Easy Phonetic (Tanglish), official Tamil 99, and Tamil InScript.',
        seoKeywords: ['tamil typing test', 'tamil 99 typing test online', 'tamil inscript typing', 'tanglish typing test', 'tnpsc typing practice'],
        examContext: 'TNPSC Group 4, Madras High Court, Tamil Nadu Police',
        pageUrl: 'tamil-typing-test/'
    },
    'telugu': {
        code: 'te',
        name: 'Telugu',
        nativeName: 'తెలుగు',
        googleFont: 'Noto Sans Telugu',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: true,
        lineHeight: 1.8,
        layouts: ['phonetic', 'inscript', 'remington-te'],
        defaultLayout: 'phonetic',
        seoTitle: 'Telugu Typing Test: Anu, InScript & Phonetic Free',
        seoDescription: 'Free Telugu typing test online for APPSC, TSPSC & High Courts. Practice with Easy Phonetic, official Telugu InScript, and Anu/Remington layouts.',
        seoKeywords: ['telugu typing test', 'telugu inscript typing test', 'anu telugu typing online', 'appsc telugu typing', 'tspsc typing test online free'],
        examContext: 'APPSC, TSPSC, Andhra & Telangana High Courts, District Courts',
        pageUrl: 'telugu-typing-test/'
    },
    'gujarati': {
        code: 'gu',
        name: 'Gujarati',
        nativeName: 'ગુજરાતી',
        googleFont: 'Noto Sans Gujarati',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: true,
        lineHeight: 1.75,
        layouts: ['phonetic', 'inscript', 'remington-gu'],
        defaultLayout: 'phonetic',
        seoTitle: 'Gujarati Typing Test: Shruti, Terafont & GSSSB Free',
        seoDescription: 'Free Gujarati typing test online for GPSC, GSSSB CCE & High Court. Switch between Easy Phonetic, Shruti InScript, and Terafont/Remington.',
        seoKeywords: ['gujarati typing test', 'shruti inscript typing', 'terafont gujarati typing', 'gsssb typing practice', 'gpsc typing test online free'],
        examContext: 'GSSSB CCE, GPSC, Gujarat High Court, Binsachivalay Clerk',
        pageUrl: 'gujarati-typing-test/'
    },
    'kannada': {
        code: 'kn',
        name: 'Kannada',
        nativeName: 'ಕನ್ನಡ',
        googleFont: 'Noto Sans Kannada',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: true,
        lineHeight: 1.8,
        layouts: ['phonetic', 'inscript', 'nudi'],
        defaultLayout: 'phonetic',
        seoTitle: 'Kannada Typing Test: Nudi, InScript & KPSC Free',
        seoDescription: 'Free Kannada typing test online for KPSC, FDA, SDA & Karnataka High Court. Practice with Easy Phonetic, Kannada InScript, and official Nudi (KaGaPa).',
        seoKeywords: ['kannada typing test', 'nudi typing test online', 'kagapa kannada keyboard', 'kannada inscript typing', 'kpsc kannada typing practice'],
        examContext: 'KPSC, Karnataka High Court, FDA, SDA, District Courts',
        pageUrl: 'kannada-typing-test/'
    },
    'malayalam': {
        code: 'ml',
        name: 'Malayalam',
        nativeName: 'മലയാളം',
        googleFont: 'Noto Sans Malayalam',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: true,
        lineHeight: 1.8,
        layouts: ['phonetic', 'inscript', 'remington-ml'],
        defaultLayout: 'phonetic',
        seoTitle: 'Malayalam Typing Test: ML-TT, InScript & Manglish Free',
        seoDescription: 'Free Malayalam typing test online for Kerala PSC, LDC & Secretariat Assistant. Switch between Easy Phonetic (Manglish), InScript, and ML-TT Remington.',
        seoKeywords: ['malayalam typing test', 'malayalam inscript typing', 'ml-tt remington typing', 'manglish typing test', 'kerala psc typing practice'],
        examContext: 'Kerala PSC, LDC, Secretariat Assistant, Kerala High Court',
        pageUrl: 'malayalam-typing-test/'
    },
    'odia': {
        code: 'or',
        name: 'Odia',
        nativeName: 'ଓଡ଼ିଆ',
        googleFont: 'Noto Sans Oriya',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: true,
        lineHeight: 1.8,
        layouts: ['phonetic', 'inscript', 'akruti'],
        defaultLayout: 'phonetic',
        seoTitle: 'Odia Typing Test: Akruti, InScript & OSSSC Free',
        seoDescription: 'Free Odia typing test online for OSSC, OSSSC & Odisha High Court. Practice with Easy Phonetic, official Odia InScript, and Akruti layouts.',
        seoKeywords: ['odia typing test', 'odia inscript typing test', 'akruti odia typing online', 'ossc typing practice', 'osssc odia typing test'],
        examContext: 'OSSC, OSSSC Junior Clerk, Odisha High Court, RI, Amin',
        pageUrl: 'odia-typing-test/'
    },
    'punjabi': {
        code: 'pa',
        name: 'Punjabi',
        nativeName: 'ਪੰਜਾਬੀ',
        googleFont: 'Noto Sans Gurmukhi',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: true,
        lineHeight: 1.75,
        layouts: ['phonetic', 'inscript', 'asees'],
        defaultLayout: 'phonetic',
        seoTitle: 'Punjabi Typing Test: Raavi, Asees & PSSSB Mock Free',
        seoDescription: 'Free Punjabi typing test online for PSSSB Clerk & Punjab High Court. Switch between Easy Phonetic, Raavi InScript (official), and Asees layout.',
        seoKeywords: ['punjabi typing test', 'raavi inscript typing test', 'asees punjabi typing online', 'psssb punjabi typing practice', 'gurmukhi typing test'],
        examContext: 'PSSSB Clerk, Punjab & Haryana High Court, PSPCL, Punjab Police',
        pageUrl: 'punjabi-typing-test/'
    },
    'urdu': {
        code: 'ur',
        name: 'Urdu',
        nativeName: 'اردو',
        googleFont: 'Noto Nastaliq Urdu',
        fontFallback: 'serif',
        direction: 'rtl',
        requiresComplexLineHeight: true,
        lineHeight: 2.2,
        layouts: ['phonetic', 'urdu-phonetic', 'urdu-inscript'],
        defaultLayout: 'phonetic',
        seoTitle: 'Urdu Typing Test: CRULP, InScript & Roman Urdu Free',
        seoDescription: 'Free Urdu typing test online. Switch seamlessly between Roman Urdu (Easy Phonetic), CRULP Urdu Phonetic (RTL), and official Urdu InScript.',
        seoKeywords: ['urdu typing test', 'urdu phonetic crulp', 'urdu inscript typing', 'roman urdu typing test', 'inpage urdu typing practice'],
        examContext: 'State Urdu Academy, High Court Translator, Secretariat & Academic Typing Tests',
        pageUrl: 'urdu-typing-test/'
    },
    'assamese': {
        code: 'as',
        name: 'Assamese',
        nativeName: 'অসমীয়া',
        googleFont: 'Noto Sans Bengali',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: true,
        lineHeight: 1.75,
        layouts: ['phonetic', 'inscript', 'ramdhenu'],
        defaultLayout: 'phonetic',
        seoTitle: 'Assamese Typing Test: Ramdhenu, InScript & APSC Free',
        seoDescription: 'Free Assamese typing test online for APSC, Gauhati High Court & Assam Police. Switch between Easy Phonetic, Assamese InScript, and Ramdhenu.',
        seoKeywords: ['assamese typing test', 'assamese inscript typing', 'ramdhenu typing online', 'apsc typing practice', 'assamese qwerty typing test'],
        examContext: 'APSC Junior Administrative Assistant, Gauhati High Court, Assam Secretariat',
        pageUrl: 'assamese-typing-test/'
    },
    'arabic': {
        code: 'ar',
        name: 'Arabic',
        nativeName: 'Arabic (Phonetic)',
        googleFont: 'Space Grotesk',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: false,
        lineHeight: 1.6,
        layouts: ['phonetic'],
        defaultLayout: 'phonetic',
        seoTitle: 'Arabic Phonetic Typing Test Online — English QWERTY Typing Speed Test | TypingDost',
        seoDescription: 'Free Arabic phonetic typing test online. Type in Arabizi Roman letters on standard QWERTY keyboard. Check your WPM speed and accuracy with instant certificate.',
        seoKeywords: ['arabic phonetic typing test', 'arabizi typing test', 'arabic typing in english letters', 'arabic qwerty typing speed test online'],
        examContext: 'Global Arabic Translation & Data Entry Certification Tests',
        pageUrl: 'arabic-typing-test/'
    },
    'japanese': {
        code: 'ja',
        name: 'Japanese',
        nativeName: 'Japanese (Romaji)',
        googleFont: 'Space Grotesk',
        fontFallback: 'sans-serif',
        direction: 'ltr',
        requiresComplexLineHeight: false,
        lineHeight: 1.6,
        layouts: ['phonetic'],
        defaultLayout: 'phonetic',
        seoTitle: 'Japanese Romaji Typing Test Online — English QWERTY Typing Speed Test | TypingDost',
        seoDescription: 'Free Japanese Romaji phonetic typing test online. Type in standard English QWERTY characters. Master Japanese typing speed with instant verified PDF certificate.',
        seoKeywords: ['japanese romaji typing test', 'japanese typing in english alphabet', 'romaji typing speed test online free'],
        examContext: 'Global Japanese JLPT & Technical Documentation Typing Tests',
        pageUrl: 'japanese-typing-test/'
    }
};

const INDIC_PASSAGES = {
    'hindi': [
        "Bharat ek vishal aur vividhtapoorn desh hai. Yahan vibhinn dharmon, bhashaon aur sanskritiyon ke log miljul kar rehte hain. Humari ekta hi humari sabse badi taakat hai.",
        "Samay ka sadupyog karna safalta ki kunji hai. Jo vyakti apne samay ka sahi prabandhan karta hai, vah jeevan mein kisi bhi lakshya ko prapt kar sakta hai.",
        "Technology ne humare jeevan ko bahut aasan bana diya hai. Aaj ke digital yug mein sanchar aur soochanaon ka aadan-pradan kuch hi secondon mein ho jata hai."
    ],
    'bengali': [
        "Bharat ekti bishal ebong boichitramoy desh. Ekhane bibhinno dharmo, bhasha ebong sanskritir manush ekshonge baash kore. Amader ektay amader shobcheye boro shokti.",
        "Shomoyer shodbabyabohar kora shafolyer chabikathi. Je byakti tar shomoyer shothik porichalona kore, shey jeevane jekono lokkhyo orjon korte pare.",
        "Projukti amader jeevanke onek shohoj kore tulechhe. Ajker digital yuge jogajog ebong tothyer aadan-prodan koek second-er moddhyei hoye jaay."
    ],
    'marathi': [
        "Bharat ek vishal aani vividhtapoorna desh aahe. Yethe vividh dharma, bhasha aani sanskritinche lok ekatra rahtaat. Aapli ekta hich aapli sarvaat mothi shakti aahe.",
        "Velecha sadupyog karne hi yashachi gurukilli aahe. Jo vyakti aaplya veleche yogya vyavasthapan karto, to jeevanat kontehi dhyey saadhya karu shakto.",
        "Tantradnyanane aaple jeevan khoop sope kele aahe. Aajchya digital yugaat sampreshan aani mahitichi devanghevan kahi secondatach hote."
    ],
    'tamil': [
        "Indhiya oru parandha mattrum panmugaththanmai konda naadu. Ingu palveru madhangal, mozhigal mattrum kalaachaarangalai serndha makkal inaindhu vaazhgindranar.",
        "Nerathai sariyaaga payanpaduthuvathu vetriyin thiravukolagum. Than nerathai sariyaaga nirvagikkum oruvaraala vaazhkkaiyil endha ilakkaiyum adaiya mudiyum.",
        "Thozhilnutpam namadhu vaazhkkaiyai migavum elidhaakkiyulladhu. Indraiya digital yugathil thagaval thodarbu sila nodigalil nadakkiradhu."
    ],
    'telugu': [
        "Bharatadesam oka visalamaina mariyu vaividhyamaina desam. Ikkada vividha mathalu, bhashalu mariyu samskrutulaku chendina prajalu kalisi jeevistunnaru.",
        "Samayanni sarigga viniyoginchukovadam vijayaniki tala chevi. Ee vyakthaithe tana samayanni sarigga nirvahistado, atadu jeevithamlo ediina lakshyanni sadhinchavachu.",
        "Sanketika vijnanam mana jeevithanni chala sulabham chesindi. Nati digital yugamlo samacharam marpudi konni secondlalo jarugutondi."
    ],
    'gujarati': [
        "Bharat ek vishal ane vividhtapoorn desh chhe. Ahi vividh dharmo, bhashao ane sanskritina loko mali-mili ne rahe chhe. Aapni ekta ja aapni sauthi moti shakti chhe.",
        "Samayno sadupyog karvo e safaltani chavi chhe. Je vyakti potana samaynu sachu aayojan kare chhe, te jeevanma koipan lakshya haansal kari shake chhe.",
        "Technology-e aapna jeevanne ghano saral banavi didho chhe. Aajna digital yugma sandeshavyavahar ane mahitini aple matra ketlik secondoma thai jaay chhe."
    ],
    'kannada': [
        "Bharata ondu vishalavada mathu vaividhyamaya desha. Illi vividha dharmagalu, bhashegalu mathu samskrutigala janaru koodi baaluthiddare.",
        "Samayada sadupyoga madoode yashassina heggadilu. Yaaru thamma samayavannu sariyagi nirvahisuttaro, avaru jeevanadalli yavude guri talapabahudu.",
        "Tantrajnana namma jeevanavannu thumba saralavagiside. Ivathina digital yugadalli samparka mathu mahithi vinimaya kelave secondgalalli aaguttade."
    ],
    'malayalam': [
        "Bharatham oru valiya vividhamaya raajyamaanu. Ivide vividha madhangalum, bhaashakalum, samskaaragalum ulla aalukal chernnu kazhiyukayaanu.",
        "Samayam nannaayi upayogikkunnathaaanu vijayathinte thaakkol. Thante samayam sariyaayi manage cheyyunna aalkku jeevithathil ethoru lakshyavum nedaanaakum.",
        "Technology nammude jeevitham valare eluppamaakki maati. Innathe digital yugathil vivarangal panka vekkunnath kure secondil nadakkunnu."
    ],
    'odia': [
        "Bharat gote bishal ebam bibidhtapoorna desh. Eithi bibhinna dharma, bhasha o sanskrutira loka ekathi basabaasa karanti. Aamara ekataa hi aamara sabuthu bada shakti.",
        "Samayara sadupyog kariba safalatara chabikathi. Jie nija samayara sathik porichalana kare, se jeevanare jekounasi lakshya haasal karipariba.",
        "Prayuktyabidya aama jeevanaku bahut sahaja karideichi. Aajira digital jugare jogajoga ebam suchana aadana-pradana kichi secondre hoijaae."
    ],
    'punjabi': [
        "Bharat ik vishal ate vibhinnta vala desh hai. Ithe vakh-vakh dharman, bhashavan ate sabhyacharan de lok mil-jul ke rehnde han. Sadi ekta hi sadi sab ton vaddi taakat hai.",
        "Samey di sahi varton safalta di kunji hai. Jehda vyakti apne samey da sahi prabandhan karda hai, oh jeevan vich kise vi teche nu prapt kar sakda hai.",
        "Technology ne sadi zindagi nu bahut asaan bana ditta hai. Aaj de digital yug vich sanchar ate jankari da aadan-pradan kujh hi secondan vich ho janda hai."
    ],
    'urdu': [
        "Bharat ek wasee aur mutanawwa mulk hai. Yahan mukhtalif mazahib, zubano aur saqafaton ke log mil jul kar rehte hain. Humari ittehad hi humari sab se badi taaqat hai.",
        "Waqt ka sahi istemal kamyaabi ki kunji hai. Jo shakhs apne waqt ka sahi intezam karta hai, woh zindagi mein kisi bhi maqsad ko haasil kar sakta hai.",
        "Technology ne humari zindagi ko bahut asaan bana diya hai. Aaj ke digital daur mein mawasilat aur maloomat ka tabadla chand secondon mein ho jata hai."
    ],
    'assamese': [
        "Bharat ekon bishal aru boichitrapurna desh. Eeyat bibhinna dharma, bhasha aru sanskritir lokashokole ekelega baash kore. Aamar ektayei aamar aatatyatkoi dangor shakti.",
        "Samayar sot byabahar koratuye hoise safalatar chaabikathi. Ji byaktiey nijor samayar sathik byabasthapana kore, teo jeevanot jikono lokhyat upaneet hobo paare.",
        "Prajuktiye aamar jeevan bohut shohoj kori tulise. Aazir digital jugot jogajog aru tathyor aadan-prodan maatro keisecondmanor bhitorotei hoi jaay."
    ],
    'arabic': [
        "Taallam al-kitabah al-saree-ah ala lawhat al-mafatih maharah asasiah fi asrina al-raqami al-hadeeth.",
        "Al-tadreeb al-mustamirr kulla yawm yuhassin sur-atak wa diqqatak fi al-kitabah bi-thiqah tammah.",
        "Haafidh ala asaabi-ak fi saff al-irtikaz li-tahqeeq aala kafa-ah athna-a ikhtibaaraat al-tiba-ah."
    ],
    'japanese': [
        "Mainichi no renshuu de typing sokudo ga sukoshizutsu hayaku narimasu.",
        "Kihon no home position wo mamoru to seikaku ni utsu koto ga dekimasu.",
        "Akiramezu ni tsuzukeru koto ga joutatsu no hiketsu desu."
    ]
};

const NATIVE_SCRIPT_PASSAGES = {
    'hindi': [
        "भारत एक विशाल और विविधतापूर्ण देश है। यहाँ विभिन्न धर्मों, भाषाओं और संस्कृतियों के लोग मिलजुल कर रहते हैं। हमारी एकता ही हमारी सबसे बड़ी ताकत है।",
        "समय का सदुपयोग करना सफलता की कुंजी है। जो व्यक्ति अपने समय का सही प्रबंधन करता है, वह जीवन में किसी भी लक्ष्य को प्राप्त कर सकता है।",
        "सरकारी कार्यालयों में हिंदी टंकण की गति और शुद्धता दोनों आवश्यक हैं। नियमित अभ्यास करने से बिना देखे कुंजीपटल पर सटीक गति प्राप्त होती है।",
        "भारत का संविधान नागरिकों को समान अधिकार और कर्तव्य प्रदान करता है। लोकतंत्र की मजबूती के लिए शिक्षा, न्याय और पारदर्शी प्रशासन अनिवार्य स्तंभ हैं।",
        "प्रतियोगी परीक्षाओं में सफलता के लिए धैर्य, अनुशासन और निरंतर प्रयास आवश्यक है। प्रतिदिन शुद्धता के साथ अभ्यास करने से आत्मविश्वास बढ़ता जाता है।"
    ],
    'marathi': [
        "भारत एक विशाल आणि विविधतापूर्ण देश आहे। येथे विविध धर्म, भाषा आणि संस्कृतीचे लोक एकत्र राहतात। आपली एकता हीच आपली सर्वात मोठी शक्ती आहे।",
        "वेळेचा सदुपयोग करणे ही यशाची गुरुकिल्ली आहे। जो व्यक्ती आपल्या वेळेचे योग्य व्यवस्थापन करतो, तो जीवनात कोणतेही ध्येय साध्य करू शकतो।",
        "शासकीय कार्यालयांमध्ये मराठी टंकलेखनाचा वेग आणि अचूकता दोन्ही अत्यंत महत्त्वाचे आहेत। नियमित सराव केल्याने परीक्षेत उत्तम यश मिळते।"
    ],
    'bengali': [
        "ভারত একটি বিশাল এবং বৈচিত্র্যময় দেশ। এখানে বিভিন্ন ধর্ম, ভাষা এবং সংস্কৃতির মানুষ একসঙ্গে বসবাস করে। আমাদের একতাই আমাদের সবচেয়ে বড় শক্তি।",
        "সময়ের সদ্ব্যবহার করা সাফল্যের চাবিকাঠি। যে ব্যক্তি তার সময়ের সঠিক পরিচালনা করে, সে জীবনে যেকোনো লক্ষ্য অর্জন করতে পারে।",
        "সরকারি পরীক্ষায় বাংলা টাইপিংয়ের গতি এবং নির্ভুলতা উভয়ই অত্যন্ত জরুরি। নিয়মিত অনুশীলন করলে কীবোর্ডে না দেখেও দ্রুত টাইপ করা যায়।"
    ],
    'assamese': [
        "ভাৰত এখন বিশাল আৰু বৈচিত্ৰ্যপূৰ্ণ দেশ। ইয়াত বিভিন্ন ধৰ্ম, ভাষা আৰু সংস্কৃতিৰ লোকসকলে একেলগে বাস কৰে। আমাৰ একতাই আমাৰ আটাইতকৈ ডাঙৰ শক্তি।",
        "সময়ৰ সৎ ব্যৱহাৰ কৰাটোৱেই হৈছে সফলতাৰ চাবিকাঠি। যি ব্যক্তিয়ে নিজৰ সময়ৰ সঠিক ব্যৱস্থাপনা কৰে, তেওঁ জীৱনত যিকোনো লক্ষ্যত উপনীত হব পাৰে।",
        "চৰকাৰী কাৰ্যালয়ত অসমীয়া টাইপিঙৰ গতি আৰু শুদ্ধতা দুয়োটাই অতি প্ৰয়োজনীয়। নিয়মীয়া অভ্যাসৰ দ্বাৰা দ্ৰুত গতি লাভ কৰিব পাৰি।"
    ],
    'punjabi': [
        "ਭਾਰਤ ਇੱਕ ਵਿਸ਼ਾਲ ਅਤੇ ਵਿਭਿੰਨਤਾ ਵਾਲਾ ਦੇਸ਼ ਹੈ। ਇੱਥੇ ਵੱਖ ਵੱਖ ਧਰਮਾਂ, ਭਾਸ਼ਾਵਾਂ ਅਤੇ ਸੱਭਿਆਚਾਰਾਂ ਦੇ ਲੋਕ ਮਿਲ ਜੁਲ ਕੇ ਰਹਿੰਦੇ ਹਨ। ਸਾਡੀ ਏਕਤਾ ਹੀ ਸਾਡੀ ਸਭ ਤੋਂ ਵੱਡੀ ਤਾਕਤ ਹੈ।",
        "ਸਮੇਂ ਦੀ ਸਹੀ ਵਰਤੋਂ ਸਫਲਤਾ ਦੀ ਕੁੰਜੀ ਹੈ। ਜਿਹੜਾ ਵਿਅਕਤੀ ਆਪਣੇ ਸਮੇਂ ਦਾ ਸਹੀ ਪ੍ਰਬੰਧਨ ਕਰਦਾ ਹੈ, ਉਹ ਜੀਵਨ ਵਿੱਚ ਕਿਸੇ ਵੀ ਟੀਚੇ ਨੂੰ ਪ੍ਰਾਪਤ ਕਰ ਸਕਦਾ ਹੈ।",
        "ਸਰਕਾਰੀ ਪ੍ਰੀਖਿਆਵਾਂ ਵਿੱਚ ਪੰਜਾਬੀ ਟਾਈਪਿੰਗ ਦੀ ਗਤੀ ਅਤੇ ਸ਼ੁੱਧਤਾ ਦੋਵੇਂ ਜ਼ਰੂਰੀ ਹਨ। ਰੋਜ਼ਾਨਾ ਅਭਿਆਸ ਨਾਲ ਕੀਬੋਰਡ ਉੱਤੇ ਬਿਨਾਂ ਦੇਖੇ ਤੇਜ਼ ਟਾਈਪਿੰਗ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।"
    ],
    'gujarati': [
        "ભારત એક વિશાળ અને વિવિધતાપૂર્ણ દેશ છે. અહીં વિવિધ ધર્મો, ભાષાઓ અને સંસ્કૃતિના લોકો હળીમળીને રહે છે. આપણી એકતા જ આપણી સૌથી મોટી શક્તિ છે.",
        "સમયનો સદુપયોગ કરવો એ સફળતાની ચાવી છે. જે વ્યક્તિ પોતાના સમયનું સાચું આયોજન કરે છે, તે જીવનમાં કોઈપણ લક્ષ્ય હાંસલ કરી શકે છે.",
        "સરકારી પરીક્ષાઓમાં ગુજરાતી ટાઈપિંગની ઝડપ અને ચોકસાઈ બંને ખૂબ મહત્વપૂર્ણ છે. નિયમિત મહાવરાથી ઉત્તમ પરિણામ મેળવી શકાય છે."
    ],
    'tamil': [
        "இந்தியா ஒரு பரந்த மற்றும் பன்முகத்தன்மை கொண்ட நாடு. இங்கு பல்வேறு மதங்கள், மொழிகள் மற்றும் கலாச்சாரங்களை சேர்ந்த மக்கள் இணைந்து வாழ்கின்றனர்.",
        "நேரத்தை சரியாக பயன்படுத்துவது வெற்றியின் திறவுகோலாகும். தன் நேரத்தை சரியாக நிர்வகிக்கும் ஒருவரால் வாழ்க்கையில் எந்த இலக்கையும் அடைய முடியும்.",
        "அரசு தேர்வுகளில் தமிழ் தட்டச்சு வேகமும் துல்லியமும் மிகவும் அவசியம். தினசரி பயிற்சியின் மூலம் சிறப்பாக தட்டச்சு செய்யலாம்."
    ],
    'telugu': [
        "భారతదేశం ఒక విశాలమైన మరియు వైవిధ్యమైన దేశం. ఇక్కడ వివిధ మతాలు, భాషలు మరియు సంస్కృతులకు చెందిన ప్రజలు కలిసి జీవిస్తున్నారు.",
        "సమయాన్ని సరిగ్గా వినియోగించుకోవడం విజయానికి తాళం చెవి. తన సమయాన్ని సరిగ్గా నిర్వహించే వ్యక్తి జీవితంలో ఏదైనా లక్ష్యాన్ని సాధించవచ్చు.",
        "ప్రభుత్వ పరీక్షలలో తెలుగు టైపింగ్ వేగం మరియు ఖచ్చితత్వం రెండూ చాలా ముఖ్యమైనవి. నిరంతర అభ్యాసంతో మంచి ఫలితం సాధించవచ్చు."
    ],
    'kannada': [
        "ಭಾರತ ಒಂದು ವಿಶಾಲವಾದ ಮತ್ತು ವೈವಿಧ್ಯಮಯ ದೇಶ. ಇಲ್ಲಿ ವಿವಿಧ ಧರ್ಮಗಳು, ಭಾಷೆಗಳು ಮತ್ತು ಸಂಸ್ಕೃತಿಗಳ ಜನರು ಕೂಡಿ ಬಾಳುತ್ತಿದ್ದಾರೆ.",
        "ಸಮಯದ ಸದುಪಯೋಗ ಮಾಡುವುದೇ ಯಶಸ್ಸಿನ ದಾರಿ. ಯಾರು ತಮ್ಮ ಸಮಯವನ್ನು ಸರಿಯಾಗಿ ನಿರ್ವಹಿಸುತ್ತಾರೋ, ಅವರು ಜೀವನದಲ್ಲಿ ಯಾವುದೇ ಗುರಿ ತಲುಪಬಹುದು.",
        "ಸರ್ಕಾರಿ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಕನ್ನಡ ಟೈಪಿಂಗ್ ವೇಗ ಮತ್ತು ನಿಖರತೆ ಎರಡೂ ಅತ್ಯಗತ್ಯ. ಪ್ರತಿದಿನ ಅಭ್ಯಾಸ ಮಾಡುವುದರಿಂದ ಉತ್ತಮ ವೇಗ ಪಡೆಯಬಹುದು."
    ],
    'malayalam': [
        "ഭാരതം ഒരു വലിയ വൈവിധ്യമാർന്ന രാജ്യമാണ്. ഇവിടെ വിവിധ മതങ്ങളും ഭാഷകളും സംസ്കാരങ്ങളും ഉള്ള ആളുകൾ ചേർന്നു കഴിയുകയാണ്.",
        "സമയം നന്നായി ഉപയോഗിക്കുന്നതാണ് വിജയത്തിന്റെ താക്കോൽ. തന്റെ സമയം ശരിയായി കൈകാര്യം ചെയ്യുന്നവർക്ക് ജീവിതത്തിൽ ഏത് ലക്ഷ്യവും നേടാം.",
        "സർക്കാർ പരീക്ഷകളിൽ മലയാളം ടൈപ്പിംഗിന്റെ വേഗതയും കൃത്യതയും വളരെ പ്രധാനമാണ്. നിത്യ പരിശീലനത്തിലൂടെ മികച്ച വേഗത നേടാം."
    ],
    'odia': [
        "ଭାରତ ଗୋଟିଏ ବିଶାଳ ଏବଂ ବିବିଧତାପୂର୍ଣ୍ଣ ଦେଶ। ଏଠାରେ ବିଭିନ୍ନ ଧର୍ମ, ଭାଷା ଓ ସଂସ୍କୃତିର ଲୋକ ଏକାଠି ବସବାସ କରନ୍ତି। ଆମର ଏକତା ହିଁ ଆମର ସବୁଠୁ ବଡ଼ ଶକ୍ତି।",
        "ସମୟର ସଦୁପଯୋଗ କରିବା ସଫଳତାର ଚାବିକାଠି। ଯିଏ ନିଜ ସମୟର ସଠିକ ପରିଚାଳନା କରେ, ସେ ଜୀବନରେ ଯେକୌଣସି ଲକ୍ଷ୍ୟ ହାସଲ କରିପାରିବ।",
        "ସରକାରୀ ପରୀକ୍ଷାରେ ଓଡ଼ିଆ ଟାଇପିଂର ଗତି ଏବଂ ସଠିକତା ଉଭୟ ଅତ୍ୟନ୍ତ ଜରୁରୀ। ନିୟମିତ ଅଭ୍ୟାସ ଦ୍ୱାରା ଭଲ ଗତି ମିଳିଥାଏ।"
    ],
    'urdu': [
        "بھارت ایک وسیع اور متنوع ملک ہے۔ یہاں مختلف مذاہب، زبانوں اور ثقافتوں کے لوگ مل جل کر رہتے ہیں۔ ہمارا اتحاد ہی ہماری سب سے بڑی طاقت ہے۔",
        "وقت کا صحیح استعمال کامیابی کی کنجی ہے۔ جو شخص اپنے وقت کا صحیح انتظام کرتا ہے، وہ زندگی میں کسی بھی مقصد کو حاصل کر سکتا ہے۔",
        "سرکاری امتحانات میں اردو ٹائپنگ کی رفتار اور درستگی دونوں ضروری ہیں۔ روزانہ مشق کرنے سے بہترین مہارت حاصل کی جا سکتی ہے۔"
    ]
};

// Backwards-compatible alias for Devanagari & existing scripts
const DEVANAGARI_PASSAGES = {
    'hindi': NATIVE_SCRIPT_PASSAGES.hindi,
    'marathi': NATIVE_SCRIPT_PASSAGES.marathi
};

if (typeof window !== 'undefined') {
    window.SUPPORTED_LANGUAGES = SUPPORTED_LANGUAGES;
    window.INDIC_PASSAGES = INDIC_PASSAGES;
    window.NATIVE_SCRIPT_PASSAGES = NATIVE_SCRIPT_PASSAGES;
    window.DEVANAGARI_PASSAGES = DEVANAGARI_PASSAGES;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SUPPORTED_LANGUAGES, INDIC_PASSAGES, NATIVE_SCRIPT_PASSAGES, DEVANAGARI_PASSAGES };
}
