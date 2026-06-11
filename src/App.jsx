import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════
   LANGUAGE CONFIG
═══════════════════════════════════════════════ */
const LANGS = [
  { code: "en", flag: "🇬🇧", label: "EN", name: "English" },
  { code: "ru", flag: "🇷🇺", label: "RU", name: "Русский" },
  { code: "kz", flag: "🇰🇿", label: "ҚАЗ", name: "Қазақша" },
  { code: "zh", flag: "🇨🇳", label: "中文", name: "中文" },
  { code: "hi", flag: "🇮🇳", label: "हिन्दी", name: "हिन्दी" },
];

/* ═══════════════════════════════════════════════
   UI STRINGS
═══════════════════════════════════════════════ */
const UI = {
  en: {
    appName: "Dala Guide",
    appTag: "Your guide to Kazakhstan",
    cultureBtn: "Culture Guide",
    tickerLabel: "Cultural tip:",
    eyebrow: "Discover Kazakhstan",
    heroEm: "Wild, Beautiful, Yours.",
    heroTitle1: "Explore",
    heroTitle2: "Almaty Region",
    heroDesc: "Mountains, canyons, nomad culture — all within reach.",
    statLoc: "Locations",
    statTips: "Cultural Tips",
    statAI: "AI Planner",
    search: "Search places...",
    aiBtn: "Plan my trip",
    tabs: ["All", "Nature", "Adventure", "Culture", "Food & Café"],
    secLabel: "Explore",
    noResults: "No places found",
    noResultsSub: "Try a different search or category",
    dist: "From Almaty",
    dur: "Duration",
    price: "Cost",
    season: "Best season",
    tip: "Local tip",
    doLabel: "Do",
    dontLabel: "Don't",
    cultTitle: "Kazakhstan Culture Guide",
    cultSub: "Essential customs and etiquette for respectful travel",
    fAll: "All",
    fDo: "✅ Do's",
    fDont: "❌ Don'ts",
    close: "Close",
    aiTitle: "Dala — AI Travel Planner",
    aiSub: "Powered by Claude · Ask anything about Almaty region",
    aiPh: "e.g. 3-day itinerary for nature lovers...",
    aiWelcome: "Salam! 👋 I'm Dala, your guide to Kazakhstan. Tell me your interests and I'll craft the perfect itinerary!",
    prompts: [
      "Plan a 3-day nature trip",
      "Best places for adventure",
      "Cultural sites near Almaty",
      "Local food recommendations",
      "Winter activities in Almaty",
    ],
    thinking: "Thinking...",
    send: "Send",
    journeyBtn: "My Journey",
    markVisited: "Mark as Visited",
    unmarkVisited: "Remove Visit",
    visitedLabel: "✓ Visited",
    journeyTitle: "My Journey",
    journeySub: "Track your Kazakhstan adventure",
    placesVisited: "places visited",
    achievements: "Achievements",
    shareTrip: "Share My Trip",
    progress: "Progress",
    notUnlocked: "Not yet unlocked",
    resetProgress: "Reset all progress",
    resetConfirm: "Reset all visited places and achievements?",
    shareCopied: "Copied to clipboard!",
    catProgress: ["Nature", "Adventure", "Culture", "Food"],
    journeyEmpty: "Start exploring! Mark places as visited to track your journey.",
    statsTitle: "Trip Stats",
    statKm: "km explored",
    statDays: "days of travel",
  },
  ru: {
    appName: "Dala Guide",
    appTag: "Ваш путеводитель по Казахстану",
    cultureBtn: "Культурный гид",
    tickerLabel: "Культурный совет:",
    eyebrow: "Откройте Казахстан",
    heroEm: "Дикий. Красивый. Ваш.",
    heroTitle1: "Исследуйте",
    heroTitle2: "Алматинскую область",
    heroDesc: "Горы, каньоны, кочевая культура — всё рядом.",
    statLoc: "Локации",
    statTips: "Советов",
    statAI: "AI Планнер",
    search: "Поиск мест...",
    aiBtn: "Спланировать поездку",
    tabs: ["Все", "Природа", "Активности", "Культура", "Еда и кафе"],
    secLabel: "Исследовать",
    noResults: "Места не найдены",
    noResultsSub: "Попробуйте другой запрос или категорию",
    dist: "От Алматы",
    dur: "Длительность",
    price: "Стоимость",
    season: "Лучший сезон",
    tip: "Совет местного",
    doLabel: "Нужно",
    dontLabel: "Нельзя",
    cultTitle: "Культурный гид по Казахстану",
    cultSub: "Основные обычаи и этикет для уважительного путешествия",
    fAll: "Все",
    fDo: "✅ Нужно",
    fDont: "❌ Нельзя",
    close: "Закрыть",
    aiTitle: "Дала — AI Планировщик",
    aiSub: "На базе Claude · Спросите всё об Алматинской области",
    aiPh: "Например: маршрут на 3 дня для любителей природы...",
    aiWelcome: "Салем! 👋 Я Дала — ваш гид по Казахстану. Расскажите о своих интересах, и я составлю идеальный маршрут!",
    prompts: [
      "Маршрут на 3 дня в природе",
      "Лучшие места для активного отдыха",
      "Культурные объекты у Алматы",
      "Рекомендации по местной еде",
      "Зимние развлечения в Алматы",
    ],
    thinking: "Думаю...",
    send: "Отправить",
    journeyBtn: "Мой маршрут",
    markVisited: "Отметить посещённым",
    unmarkVisited: "Убрать отметку",
    visitedLabel: "✓ Посещено",
    journeyTitle: "Мой маршрут",
    journeySub: "Отслеживайте своё путешествие по Казахстану",
    placesVisited: "мест посещено",
    achievements: "Достижения",
    shareTrip: "Поделиться поездкой",
    progress: "Прогресс",
    notUnlocked: "Ещё не получено",
    resetProgress: "Сбросить прогресс",
    resetConfirm: "Сбросить все посещённые места и достижения?",
    shareCopied: "Скопировано!",
    catProgress: ["Природа", "Активности", "Культура", "Еда"],
    journeyEmpty: "Начните исследовать! Отмечайте посещённые места.",
    statsTitle: "Статистика поездки",
    statKm: "км исследовано",
    statDays: "дней путешествия",
  },
  kz: {
    appName: "Дала Гид",
    appTag: "Қазақстан бойынша нұсқаулық",
    cultureBtn: "Мәдени нұсқаулық",
    tickerLabel: "Мәдени кеңес:",
    eyebrow: "Қазақстанды ашыңыз",
    heroEm: "Жабайы. Сұлу. Сіздікі.",
    heroTitle1: "Алматы",
    heroTitle2: "облысын зерттеңіз",
    heroDesc: "Таулар, шатқалдар, көшпенді мәдениет — бәрі жақын.",
    statLoc: "Орын",
    statTips: "Кеңес",
    statAI: "AI Жоспарлаушы",
    search: "Орын іздеу...",
    aiBtn: "Сапарды жоспарлау",
    tabs: ["Барлығы", "Табиғат", "Белсенді", "Мәдениет", "Тамақ"],
    secLabel: "Зерттеу",
    noResults: "Орын табылмады",
    noResultsSub: "Басқа сөз немесе санатты қолданып көріңіз",
    dist: "Алматыдан",
    dur: "Ұзақтығы",
    price: "Бағасы",
    season: "Жақсы мезгіл",
    tip: "Жергілікті кеңес",
    doLabel: "Керек",
    dontLabel: "Болмайды",
    cultTitle: "Қазақстан мәдени нұсқаулығы",
    cultSub: "Сыйлы саяхат үшін негізгі дәстүрлер мен этикет",
    fAll: "Барлығы",
    fDo: "✅ Керек",
    fDont: "❌ Болмайды",
    close: "Жабу",
    aiTitle: "Дала — AI Жоспарлаушы",
    aiSub: "Claude негізінде · Алматы облысы туралы сұраңыз",
    aiPh: "Мысалы: табиғат сүйерлерге 3 күндік маршрут...",
    aiWelcome: "Сәлем! 👋 Мен Дала — сіздің Қазақстан бойынша нұсқаушыңызмын. Қызығушылықтарыңызды айтыңыз!",
    prompts: [
      "3 күндік табиғат сапары",
      "Белсенді демалысқа орындар",
      "Алматы маңындағы тарихи орындар",
      "Ұлттық тағамдар",
      "Алматыдағы қысқы демалыс",
    ],
    thinking: "Ойлануда...",
    send: "Жіберу",
    journeyBtn: "Менің сапарым",
    markVisited: "Барылды деп белгілеу",
    unmarkVisited: "Белгіні алу",
    visitedLabel: "✓ Барылды",
    journeyTitle: "Менің сапарым",
    journeySub: "Қазақстан бойынша сапарыңызды қадағалаңыз",
    placesVisited: "орын барылды",
    achievements: "Жетістіктер",
    shareTrip: "Сапармен бөлісу",
    progress: "Прогресс",
    notUnlocked: "Әлі алынбаған",
    resetProgress: "Прогрессті қалпына келтіру",
    resetConfirm: "Барлық барылған орындар мен жетістіктерді қалпына келтіру?",
    shareCopied: "Көшірілді!",
    catProgress: ["Табиғат", "Белсенді", "Мәдениет", "Тамақ"],
    journeyEmpty: "Зерттеуді бастаңыз! Барылған орындарды белгілеңіз.",
    statsTitle: "Сапар статистикасы",
    statKm: "км зерттелді",
    statDays: "саяхат күні",
  },
  zh: {
    appName: "达拉指南",
    appTag: "您的哈萨克斯坦向导",
    cultureBtn: "文化指南",
    tickerLabel: "文化小贴士：",
    eyebrow: "探索哈萨克斯坦",
    heroEm: "狂野·美丽·属于你。",
    heroTitle1: "探索",
    heroTitle2: "阿拉木图地区",
    heroDesc: "山脉、峡谷、游牧文化——触手可及。",
    statLoc: "景点",
    statTips: "文化贴士",
    statAI: "AI规划师",
    search: "搜索地点...",
    aiBtn: "规划我的旅程",
    tabs: ["全部", "自然", "探险", "文化", "美食"],
    secLabel: "探索",
    noResults: "未找到地点",
    noResultsSub: "请尝试其他关键词或类别",
    dist: "距阿拉木图",
    dur: "时长",
    price: "费用",
    season: "最佳季节",
    tip: "本地建议",
    doLabel: "应该",
    dontLabel: "禁止",
    cultTitle: "哈萨克斯坦文化指南",
    cultSub: "尊重旅行所需的基本习俗与礼仪",
    fAll: "全部",
    fDo: "✅ 应该做",
    fDont: "❌ 禁止做",
    close: "关闭",
    aiTitle: "达拉 — AI旅行规划师",
    aiSub: "由Claude驱动 · 询问阿拉木图地区任何问题",
    aiPh: "例如：自然爱好者的3天行程...",
    aiWelcome: "你好！👋 我是达拉，您的哈萨克斯坦向导。告诉我您的兴趣，我来为您制定完美行程！",
    prompts: [
      "规划3天自然之旅",
      "最佳探险地点",
      "阿拉木图附近文化景点",
      "当地美食推荐",
      "阿拉木图冬季活动",
    ],
    thinking: "思考中...",
    send: "发送",
    journeyBtn: "我的旅程",
    markVisited: "标记为已访问",
    unmarkVisited: "取消标记",
    visitedLabel: "✓ 已访问",
    journeyTitle: "我的旅程",
    journeySub: "追踪您的哈萨克斯坦探险之旅",
    placesVisited: "个地点已访问",
    achievements: "成就",
    shareTrip: "分享我的旅程",
    progress: "进度",
    notUnlocked: "尚未解锁",
    resetProgress: "重置进度",
    resetConfirm: "重置所有已访问地点和成就？",
    shareCopied: "已复制！",
    catProgress: ["自然", "探险", "文化", "美食"],
    journeyEmpty: "开始探索！标记已访问的地点以追踪您的旅程。",
    statsTitle: "旅行统计",
    statKm: "公里探索",
    statDays: "旅行天数",
  },
  hi: {
    appName: "दाला गाइड",
    appTag: "कज़ाकस्तान के लिए आपका मार्गदर्शक",
    cultureBtn: "सांस्कृतिक गाइड",
    tickerLabel: "सांस्कृतिक सुझाव:",
    eyebrow: "कज़ाकस्तान खोजें",
    heroEm: "जंगली। सुंदर। आपका।",
    heroTitle1: "अलमाटी क्षेत्र",
    heroTitle2: "को एक्सप्लोर करें",
    heroDesc: "पहाड़, घाटियाँ, खानाबदोश संस्कृति — सब कुछ पास में।",
    statLoc: "स्थान",
    statTips: "सांस्कृतिक सुझाव",
    statAI: "AI प्लानर",
    search: "जगह खोजें...",
    aiBtn: "यात्रा योजना बनाएं",
    tabs: ["सभी", "प्रकृति", "साहसिक", "संस्कृति", "खाना"],
    secLabel: "एक्सप्लोर करें",
    noResults: "कोई स्थान नहीं मिला",
    noResultsSub: "कोई अलग खोज या श्रेणी आज़माएं",
    dist: "अलमाटी से",
    dur: "अवधि",
    price: "लागत",
    season: "सबसे अच्छा मौसम",
    tip: "स्थानीय सुझाव",
    doLabel: "करें",
    dontLabel: "न करें",
    cultTitle: "कज़ाकस्तान सांस्कृतिक गाइड",
    cultSub: "सम्मानजनक यात्रा के लिए आवश्यक रीति-रिवाज",
    fAll: "सभी",
    fDo: "✅ करें",
    fDont: "❌ न करें",
    close: "बंद करें",
    aiTitle: "दाला — AI यात्रा प्लानर",
    aiSub: "Claude द्वारा संचालित · अलमाटी क्षेत्र के बारे में कुछ भी पूछें",
    aiPh: "जैसे: प्रकृति प्रेमियों के लिए 3 दिन की यात्रा...",
    aiWelcome: "नमस्ते! 👋 मैं दाला हूँ, कज़ाकस्तान में आपका मार्गदर्शक। अपनी रुचियाँ बताएं, मैं सही यात्रा योजना बनाऊँगी!",
    prompts: [
      "3 दिन की प्रकृति यात्रा",
      "साहसिक गतिविधियाँ",
      "अलमाटी के पास ऐतिहासिक स्थल",
      "स्थानीय भोजन की सिफारिशें",
      "अलमाटी में सर्दियों की गतिविधियाँ",
    ],
    thinking: "सोच रही हूँ...",
    send: "भेजें",
    journeyBtn: "मेरी यात्रा",
    markVisited: "देखा हुआ चिह्नित करें",
    unmarkVisited: "चिह्न हटाएं",
    visitedLabel: "✓ देखा गया",
    journeyTitle: "मेरी यात्रा",
    journeySub: "अपनी कज़ाकस्तान यात्रा ट्रैक करें",
    placesVisited: "स्थान देखे गए",
    achievements: "उपलब्धियां",
    shareTrip: "यात्रा शेयर करें",
    progress: "प्रगति",
    notUnlocked: "अभी तक अनलॉक नहीं",
    resetProgress: "प्रगति रीसेट करें",
    resetConfirm: "सभी देखे गए स्थान और उपलब्धियां रीसेट करें?",
    shareCopied: "कॉपी हो गया!",
    catProgress: ["प्रकृति", "साहसिक", "संस्कृति", "खाना"],
    journeyEmpty: "एक्सप्लोर करना शुरू करें! अपनी यात्रा ट्रैक करने के लिए स्थान चिह्नित करें।",
    statsTitle: "यात्रा आँकड़े",
    statKm: "किमी एक्सप्लोर किया",
    statDays: "यात्रा के दिन",
  },
};

/* ═══════════════════════════════════════════════
   LOCATIONS (22)
═══════════════════════════════════════════════ */
const LOCATIONS = [
  {
    id: 1, cat: "nature", tags: ["waterfall", "hiking", "forest"],
    dist: "28 km", dur: "Half day", price: "Free",
    season: { en: "May–Oct", ru: "Май–Окт", kz: "Мамыр–Қаз", zh: "5–10月", hi: "मई–अक्टूबर" },
    bg: "from-emerald-900 to-teal-800", icon: "🌊",
    name: { en: "Butakovsky Waterfall", ru: "Бутаковский водопад", kz: "Бұтақов сарқырамасы", zh: "布塔科夫斯基瀑布", hi: "बुताकोव्स्की झरना" },
    desc: { en: "A beloved 30-minute forest trail leading to a stunning cascade in the Ile-Alatau foothills.", ru: "Любимая 30-минутная лесная тропа к впечатляющему каскаду у подножия Иле-Алатау.", kz: "Іле-Алатаудың бөктерінде орналасқан күмбірлеген сарқырамаға апаратын 30 минуттық орман жолы.", zh: "伊犁阿拉套山麓30分钟森林步道，通往壮观瀑布。", hi: "इले-अलताऊ की तलहटी में एक खूबसूरत 30 मिनट की वन पगडंडी।" },
    tipT: { en: "Wear sturdy shoes — the path gets muddy after rain.", ru: "Надевайте крепкую обувь — дорожка скользкая после дождя.", kz: "Берік аяқ киім киіңіз — жаңбырдан кейін жол сырғанақ болады.", zh: "穿结实的鞋子——雨后小路会变泥泞。", hi: "मजबूत जूते पहनें — बारिश के बाद रास्ता कीचड़दार हो जाता है।" },
  },
  {
    id: 2, cat: "nature", tags: ["canyon", "geology", "scenic"],
    dist: "200 km", dur: "Full day", price: "~2000 ₸",
    season: { en: "Apr–Nov", ru: "Апр–Ноя", kz: "Сәу–Қар", zh: "4–11月", hi: "अप्रैल–नवंबर" },
    bg: "from-orange-900 to-red-800", icon: "🏜️",
    name: { en: "Charyn Canyon", ru: "Чарынский каньон", kz: "Шарын шатқалы", zh: "恰伦峡谷", hi: "चारिन कैन्यन" },
    desc: { en: "Kazakhstan's answer to the Grand Canyon — 80 km of dramatic red rock formations carved by the Charyn River.", ru: "Казахстанский ответ Большому каньону — 80 км драматических красных скал, вырезанных рекой Чарын.", kz: "Шарын өзені қалыптастырған 80 км қызыл жартасты керемет шатқал.", zh: "哈萨克斯坦的大峡谷——沙尔因河雕刻的80公里壮观红色岩石地貌。", hi: "कज़ाकस्तान का ग्रैंड कैन्यन — चारिन नदी द्वारा 80 किमी की नाटकीय लाल चट्टानें।" },
    tipT: { en: "Visit at sunrise or sunset for magical golden light.", ru: "Приходите на рассвете или закате — волшебный золотой свет.", kz: "Алтын сәулеге таң атар немесе күн батар кезде барыңыз.", zh: "日出或日落时分前往，光线最为神奇。", hi: "जादुई सुनहरी रोशनी के लिए सूर्योदय या सूर्यास्त पर जाएं।" },
  },
  {
    id: 3, cat: "nature", tags: ["lake", "alpine", "camping"],
    dist: "280 km", dur: "2 days", price: "~3000 ₸",
    season: { en: "Jun–Sep", ru: "Июн–Сен", kz: "Мау–Қыр", zh: "6–9月", hi: "जून–सितंबर" },
    bg: "from-blue-900 to-cyan-800", icon: "🏔️",
    name: { en: "Kolsai Lakes", ru: "Кольсайские озёра", kz: "Қолсай көлдері", zh: "科尔赛湖", hi: "कोलसाई झीलें" },
    desc: { en: "Three turquoise alpine lakes surrounded by spruce forests and wild mountains — a UNESCO World Heritage candidate.", ru: "Три бирюзовых горных озера в окружении еловых лесов и диких гор — кандидат на включение в список ЮНЕСКО.", kz: "Шырша орманы мен жабайы таулармен қоршалған үш бирюза тау көлі — ЮНЕСКО-ның кандидаты.", zh: "三个被云杉森林和野山环绕的碧绿高山湖泊——联合国教科文组织候选地。", hi: "स्प्रूस जंगलों और जंगली पहाड़ों से घिरी तीन फ़िरोज़ी अल्पाइन झीलें।" },
    tipT: { en: "Book a local yurt stay for a true nomadic experience.", ru: "Забронируйте юрту у местных для настоящего кочевого опыта.", kz: "Шынайы көшпенді тәжірибе үшін жергілікті юрта жалдаңыз.", zh: "预订当地蒙古包住宿，体验真正的游牧生活。", hi: "असली खानाबदोश अनुभव के लिए स्थानीय युर्त बुक करें।" },
  },
  {
    id: 4, cat: "nature", tags: ["lake", "eerie", "forest"],
    dist: "270 km", dur: "Full day", price: "~2500 ₸",
    season: { en: "Jun–Sep", ru: "Июн–Сен", kz: "Мау–Қыр", zh: "6–9月", hi: "जून–सितंबर" },
    bg: "from-teal-900 to-emerald-700", icon: "🌲",
    name: { en: "Kaindy Lake", ru: "Озеро Каинды", kz: "Қайынды көлі", zh: "卡因迪湖", hi: "काइंडी झील" },
    desc: { en: "Surreal flooded forest lake with submerged birch trunks rising from turquoise waters — formed by a 1910 earthquake.", ru: "Сюрреалистическое затопленное лесное озеро с берёзовыми стволами в бирюзовой воде, образовавшееся после землетрясения 1910 года.", kz: "1910 жылғы жер сілкінісінен пайда болған, бирюза суынан шыққан қайың діңдері бар фантастикалық су астына батқан орман көлі.", zh: "超现实的水下森林湖，白桦树干从碧绿水中伸出——1910年地震后形成。", hi: "1910 के भूकंप से बना एक अतिवास्तविक जलमग्न वन झील, फ़िरोज़ी पानी से उठती सन्टी के पेड़।" },
    tipT: { en: "Diving among the ghostly submerged tree trunks is unforgettable.", ru: "Дайвинг среди призрачных затопленных стволов — незабываемо.", kz: "Су астындағы ағаш діңдерінің арасында сүңгу — ұмытылмас тәжірибе.", zh: "在幽灵般的水下树干中潜水是难忘的体验。", hi: "डूबे हुए भूतिया पेड़ों के बीच डाइविंग अविस्मरणीय है।" },
  },
  {
    id: 5, cat: "nature", tags: ["lake", "reservoir", "mountains"],
    dist: "15 km", dur: "Half day", price: "Free",
    season: { en: "May–Oct", ru: "Май–Окт", kz: "Мамыр–Қаз", zh: "5–10月", hi: "मई–अक्टूबर" },
    bg: "from-blue-800 to-indigo-900", icon: "💧",
    name: { en: "Big Almaty Lake", ru: "Большое Алматинское озеро", kz: "Үлкен Алматы көлі", zh: "大阿拉木图湖", hi: "बड़ी अलमाटी झील" },
    desc: { en: "A stunning glacial reservoir at 2,500m, shimmering turquoise-green with the Tian Shan peaks as backdrop.", ru: "Потрясающее ледниковое водохранилище на высоте 2500 м с бирюзово-зелёной водой на фоне пиков Тянь-Шаня.", kz: "2500 м биіктікте орналасқан, Тянь-Шань шыңдарын фон ретінде пайдаланатын таңғажайып мұздықты су қоймасы.", zh: "海拔2500米的壮观冰川水库，以天山山峰为背景，呈现碧绿色。", hi: "2,500 मीटर पर एक शानदार हिमनद जलाशय, तियान शान चोटियों की पृष्ठभूमि में।" },
    tipT: { en: "Entry permit required — get it at the checkpoint before the lake.", ru: "Нужен пропуск — оформите на КПП до озера.", kz: "Рұқсат талап етіледі — көлге дейінгі бекетте алыңыз.", zh: "需要通行证——在湖前的检查站办理。", hi: "प्रवेश परमिट आवश्यक — झील से पहले चेकपोस्ट पर लें।" },
  },
  {
    id: 6, cat: "nature", tags: ["gorge", "hiking", "waterfalls"],
    dist: "80 km", dur: "Full day", price: "~1500 ₸",
    season: { en: "May–Oct", ru: "Май–Окт", kz: "Мамыр–Қаз", zh: "5–10月", hi: "मई–अक्टूबर" },
    bg: "from-green-900 to-lime-800", icon: "🌿",
    name: { en: "Turgen Gorge", ru: "Тургенское ущелье", kz: "Тұрген шатқалы", zh: "图尔根峡谷", hi: "तुरगेन घाटी" },
    desc: { en: "Lush alpine gorge with seven waterfalls, including the majestic Bear Waterfall — a paradise for hikers.", ru: "Роскошное горное ущелье с семью водопадами, включая величественный Медвежий — рай для пешеходников.", kz: "Жеті сарқырамасы бар, соның ішінде Аю сарқырамасы бар, жасыл тау шатқалы.", zh: "郁郁葱葱的山谷有七个瀑布，包括雄伟的熊瀑布——徒步天堂。", hi: "भव्य बियर झरने सहित सात झरनों वाली हरी-भरी पहाड़ी घाटी।" },
    tipT: { en: "The trout farm at the entrance serves freshly caught fish.", ru: "Форелевая ферма у входа — попробуйте свежепойманную рыбу.", kz: "Кіреберістегі форель фермасында жаңа ұсталған балық бар.", zh: "入口处的鳟鱼场提供新鲜捕捞的鱼。", hi: "प्रवेश द्वार पर ट्राउट फार्म में ताज़ी पकड़ी मछली मिलती है।" },
  },
  {
    id: 7, cat: "nature", tags: ["gorge", "lake", "waterfall"],
    dist: "70 km", dur: "Full day", price: "~1000 ₸",
    season: { en: "May–Oct", ru: "Май–Окт", kz: "Мамыр–Қаз", zh: "5–10月", hi: "मई–अक्टूबर" },
    bg: "from-sky-900 to-blue-800", icon: "⛰️",
    name: { en: "Issyk Gorge & Lake", ru: "Иссыкское ущелье и озеро", kz: "Есік шатқалы мен көлі", zh: "伊塞克峡谷与湖泊", hi: "इस्सिक घाटी और झील" },
    desc: { en: "A scenic gorge holding the historic Issyk Lake — site of the famous Golden Man Scythian tomb discovery.", ru: "Живописное ущелье с историческим Иссыкским озером — место знаменитого скифского погребения Золотого человека.", kz: "Тарихи Есік көлін ұстап тұрған тамаша шатқал — атақты Скиф алтын адамы жерленген жер.", zh: "美丽峡谷内是历史悠久的伊塞克湖——著名斯基泰黄金人墓发现地。", hi: "ऐतिहासिक इस्सिक झील वाली एक सुरम्य घाटी — प्रसिद्ध गोल्डन मैन की खोज का स्थान।" },
    tipT: { en: "The Issyk Museum nearby has a replica of the Golden Man armour.", ru: "В музее Иссыка рядом — реплика доспехов Золотого человека.", kz: "Жанындағы Есік мұражайында Алтын адамның сауытының жасанды үлгісі бар.", zh: "附近的伊塞克博物馆有黄金人盔甲的复制品。", hi: "पास में इस्सिक संग्रहालय में गोल्डन मैन के कवच की प्रतिकृति है।" },
  },
  {
    id: 8, cat: "adventure", tags: ["horse", "riding", "nomad"],
    dist: "40 km", dur: "Half day", price: "~8000 ₸",
    season: { en: "Apr–Oct", ru: "Апр–Окт", kz: "Сәу–Қаз", zh: "4–10月", hi: "अप्रैल–अक्टूबर" },
    bg: "from-amber-900 to-yellow-800", icon: "🐎",
    name: { en: "Horseback Riding Tau-Asu", ru: "Конная прогулка Тау-Асу", kz: "Тау-Асу атпен серуен", zh: "陶-阿苏骑马", hi: "ताऊ-आसू घुड़सवारी" },
    desc: { en: "Guided horseback treks through alpine meadows with panoramic Tian Shan views — suitable for all skill levels.", ru: "Конные прогулки по горным лугам с панорамой Тянь-Шаня — для всех уровней подготовки.", kz: "Барлық деңгейге арналған Тянь-Шань панорамасымен тау шалғындарында атпен жорық.", zh: "穿越高山草甸的导游骑马之旅，可欣赏天山全景——适合所有技能水平。", hi: "अल्पाइन घास के मैदानों में तियान शान के पैनोरामिक दृश्यों के साथ घुड़सवारी।" },
    tipT: { en: "Tell your guide your experience level honestly for the right horse.", ru: "Честно скажите о вашем уровне — подберут правильную лошадь.", kz: "Тәжірибеңізді дұрыс айтыңыз — дұрыс жылқы таңдайды.", zh: "如实告知导游您的骑术水平，以匹配合适的马匹。", hi: "सही घोड़े के लिए अपने अनुभव स्तर के बारे में गाइड को ईमानदारी से बताएं।" },
  },
  {
    id: 9, cat: "adventure", tags: ["archery", "horse", "nomad"],
    dist: "35 km", dur: "3 hours", price: "~12000 ₸",
    season: { en: "Apr–Oct", ru: "Апр–Окт", kz: "Сәу–Қаз", zh: "4–10月", hi: "अप्रैल–अक्टूबर" },
    bg: "from-red-900 to-amber-800", icon: "🏹",
    name: { en: "Nomad Horseback & Archery", ru: "Конная прогулка и стрельба из лука кочевников", kz: "Көшпенді атпен жүру және садақ ату", zh: "游牧骑马与射箭", hi: "खानाबदोश घुड़सवारी और तीरंदाजी" },
    desc: { en: "Combine traditional Kazakh archery with horseback riding — live the life of a Steppe warrior for a few hours.", ru: "Сочетайте казахскую стрельбу из лука с верховой ездой — почувствуйте себя воином Степи.", kz: "Дәстүрлі қазақ садақ атуды атпен жүрумен біріктіріңіз — бірнеше сағатқа дала жауынгерінің өміріне еніңіз.", zh: "将传统哈萨克射箭与骑马相结合——体验几小时草原战士的生活。", hi: "पारंपरिक कज़ाख तीरंदाजी को घुड़सवारी के साथ मिलाएं — स्टेप योद्धा का जीवन जिएं।" },
    tipT: { en: "Wear close-fitting clothes for safety during archery.", ru: "Наденьте облегающую одежду ради безопасности при стрельбе.", kz: "Садақ атуда қауіпсіздік үшін тар киім киіңіз.", zh: "射箭时为了安全请穿贴身衣物。", hi: "तीरंदाजी के दौरान सुरक्षा के लिए फिटिंग कपड़े पहनें।" },
  },
  {
    id: 10, cat: "adventure", tags: ["shooting", "guns", "range"],
    dist: "20 km", dur: "2 hours", price: "~5000 ₸",
    season: { en: "Year-round", ru: "Круглый год", kz: "Жыл бойы", zh: "全年", hi: "साल भर" },
    bg: "from-gray-900 to-zinc-700", icon: "🎯",
    name: { en: "Almaty Shooting Range", ru: "Стрелковый клуб Алматы", kz: "Алматы атыс алаңы", zh: "阿拉木图射击场", hi: "अलमाटी शूटिंग रेंज" },
    desc: { en: "Professional indoor and outdoor ranges with licensed instructors — pistols, rifles, and traditional Kazakh weapons.", ru: "Профессиональные закрытые и открытые стрельбища с лицензированными инструкторами.", kz: "Лицензияланған нұсқаушылармен кәсіби жабық және ашық атыс алаңдары.", zh: "配备持证教练的专业室内外靶场——手枪、步枪和传统哈萨克武器。", hi: "लाइसेंस प्राप्त प्रशिक्षकों के साथ पेशेवर इनडोर और आउटडोर रेंज।" },
    tipT: { en: "Always listen to the safety briefing — no exceptions.", ru: "Всегда слушайте инструктаж по безопасности — без исключений.", kz: "Қауіпсіздік нұсқаулықты әрдайым тыңдаңыз.", zh: "务必认真听取安全简报——没有例外。", hi: "सुरक्षा ब्रीफिंग हमेशा सुनें — कोई अपवाद नहीं।" },
  },
  {
    id: 11, cat: "adventure", tags: ["ski", "snowboard", "winter"],
    dist: "25 km", dur: "Full day", price: "~15000 ₸",
    season: { en: "Dec–Apr", ru: "Дек–Апр", kz: "Жел–Сәу", zh: "12–4月", hi: "दिसंबर–अप्रैल" },
    bg: "from-blue-900 to-white/20", icon: "⛷️",
    name: { en: "Shymbulak Ski Resort", ru: "Горнолыжный курорт Шымбулак", kz: "Шымбұлақ тау шаңғысы курорты", zh: "希姆布拉克滑雪场", hi: "शिम्बुलक स्की रिज़ॉर्ट" },
    desc: { en: "Central Asia's premier ski resort at 2,200–3,200m with 20 km of pistes, modern lifts, and stunning Tian Shan views.", ru: "Главный горнолыжный курорт Центральной Азии на высоте 2200–3200 м с 20 км трасс.", kz: "Орталық Азияның алдыңғы қатарлы тау шаңғысы курорты, 2200–3200 м биіктікте, 20 км трассасы бар.", zh: "中亚首屈一指的滑雪场，海拔2200-3200米，20公里雪道，设施现代。", hi: "2,200–3,200 मीटर पर मध्य एशिया का प्रमुख स्की रिज़ॉर्ट, 20 किमी की पिस्टें।" },
    tipT: { en: "Book ski gear rental online in advance — queues get long on weekends.", ru: "Бронируйте прокат снаряжения онлайн заранее — в выходные очереди.", kz: "Демалыс күндері кезек көп болады — онлайн алдын ала брондаңыз.", zh: "提前在线预订滑雪装备租赁——周末排队很长。", hi: "सप्ताहांत में कतारें लंबी होती हैं — पहले से ऑनलाइन बुक करें।" },
  },
  {
    id: 12, cat: "adventure", tags: ["cable car", "city view", "family"],
    dist: "5 km", dur: "2 hours", price: "~3000 ₸",
    season: { en: "Year-round", ru: "Круглый год", kz: "Жыл бойы", zh: "全年", hi: "साल भर" },
    bg: "from-purple-900 to-violet-700", icon: "🚡",
    name: { en: "Kok-Tobe Cable Car", ru: "Канатная дорога Кок-Тобе", kz: "Көктөбе канат жолы", zh: "科克托别缆车", hi: "कोक-टोबे केबल कार" },
    desc: { en: "A scenic gondola ride to Kok-Tobe hill — spectacular panoramic views over Almaty and the mountains beyond.", ru: "Живописная поездка на гондоле на холм Кок-Тобе — захватывающие панорамные виды на Алматы и горы.", kz: "Алматы мен таулардың таңғажайып панорамасы бар Көктөбе төбесіне гондолмен серуен.", zh: "乘坐风景优美的缆车前往科克托别山——可欣赏阿拉木图和远山的壮观全景。", hi: "कोक-टोबे पहाड़ी तक एक सुंदर गोंडोला सवारी — अलमाटी और परे पहाड़ों का शानदार दृश्य।" },
    tipT: { en: "Go at dusk for the city lights coming on over the mountains.", ru: "Приходите в сумерки — городские огни на фоне гор — незабываемо.", kz: "Таулар фонында қала шамдары жанып тұрған кешкісін барыңыз.", zh: "傍晚前往，欣赏山间城市灯光亮起的美景。", hi: "पहाड़ों के ऊपर शहर की रोशनी के लिए शाम को जाएं।" },
  },
  {
    id: 13, cat: "adventure", tags: ["falconry", "eagle", "nomad"],
    dist: "50 km", dur: "3 hours", price: "~6000 ₸",
    season: { en: "Apr–Oct", ru: "Апр–Окт", kz: "Сәу–Қаз", zh: "4–10月", hi: "अप्रैल–अक्टूबर" },
    bg: "from-yellow-900 to-orange-700", icon: "🦅",
    name: { en: "Sunkur Falconry Show", ru: "Шоу соколиной охоты Сункар", kz: "Сұңқар қыранмен аңшылық шоуы", zh: "松库尔猎鹰表演", hi: "सुनकुर फालकनरी शो" },
    desc: { en: "Watch masters demonstrate the ancient Kazakh art of berkutchi — golden eagle hunting — in an open steppe setting.", ru: "Мастера демонстрируют древнее казахское искусство беркутчи — охоту с золотым орлом.", kz: "Шеберлер ашық дала жағдайында беркутшілік — алтын бүркітпен аңшылық өнерін көрсетеді.", zh: "观看大师在开阔草原上展示哈萨克古老的伯克奇艺术——金鹰狩猎。", hi: "उस्ताद खुले मैदान में प्राचीन कज़ाख बर्कुतची कला — सुनहरे बाज से शिकार — प्रदर्शित करते हैं।" },
    tipT: { en: "You can hold the eagle for a photo — a truly unforgettable moment.", ru: "Можно подержать орла для фото — поистине незабываемый момент.", kz: "Фотоға орлды ұстауға болады — шынымен ұмытылмас сәт.", zh: "您可以抱着鹰拍照——真正难忘的时刻。", hi: "आप फोटो के लिए बाज़ को पकड़ सकते हैं — वाकई अविस्मरणीय क्षण।" },
  },
  {
    id: 14, cat: "adventure", tags: ["rafting", "river", "canyon"],
    dist: "200 km", dur: "Full day", price: "~10000 ₸",
    season: { en: "May–Sep", ru: "Май–Сен", kz: "Мамыр–Қыр", zh: "5–9月", hi: "मई–सितंबर" },
    bg: "from-cyan-900 to-teal-700", icon: "🚣",
    name: { en: "Charyn River Rafting", ru: "Рафтинг по реке Чарын", kz: "Шарын өзенінде рафтинг", zh: "沙尔因河漂流", hi: "चारिन नदी राफ्टिंग" },
    desc: { en: "White-water rafting through the dramatic Charyn Canyon — Class III rapids with expert guides and spectacular scenery.", ru: "Рафтинг по Чарынскому каньону — пороги III класса с опытными гидами и потрясающими пейзажами.", kz: "Чарын каньоны арқылы III класты қатал су ағынды рафтинг.", zh: "穿越壮观恰伦峡谷的激流漂流——三级急流，配备专业向导。", hi: "नाटकीय चारिन कैन्यन के माध्यम से व्हाइट-वॉटर राफ्टिंग — क्लास III रैपिड्स।" },
    tipT: { en: "Waterproof your phone and camera — you will get soaked.", ru: "Защитите телефон и камеру от воды — вы точно промокнете.", kz: "Телефоныңызды су өткізбейтін етіп қорғаңыз — сіз суланасыз.", zh: "将手机和相机做好防水处理——您一定会湿透的。", hi: "अपने फोन और कैमरे को वाटरप्रूफ करें — आप पूरी तरह भीग जाएंगे।" },
  },
  {
    id: 15, cat: "culture", tags: ["cathedral", "park", "history"],
    dist: "City center", dur: "2 hours", price: "Free",
    season: { en: "Year-round", ru: "Круглый год", kz: "Жыл бойы", zh: "全年", hi: "साल भर" },
    bg: "from-emerald-800 to-green-700", icon: "⛪",
    name: { en: "Panfilov Park & Zenkov Cathedral", ru: "Парк Панфилова и собор Зенкова", kz: "Панфилов саябағы мен Зенков соборы", zh: "潘菲洛夫公园和泽恩科夫大教堂", hi: "पैनफिलोव पार्क और ज़ेनकोव कैथेड्रल" },
    desc: { en: "Almaty's most beloved park featuring the wooden Zenkov Cathedral — built without nails in 1907 and still standing.", ru: "Самый любимый парк Алматы с деревянным Собором Зенкова 1907 года, построенным без единого гвоздя.", kz: "1907 жылы бірде-бір шегесіз тұрғызылған ағаш Зенков соборы бар Алматының сүйікті саябағы.", zh: "阿拉木图最受喜爱的公园，以1907年无钉建造的木制泽恩科夫大教堂为特色。", hi: "अलमाटी का सबसे प्रिय पार्क जिसमें 1907 में बिना कील के बनी लकड़ी की ज़ेनकोव कैथेड्रल है।" },
    tipT: { en: "The eternal flame memorial to WWII soldiers is deeply moving.", ru: "Вечный огонь в память о солдатах ВОВ — очень трогательное место.", kz: "Соғыс жауынгерлеріне арналған мәңгілік от — өте қозғаушы.", zh: "二战士兵永恒火焰纪念碑令人深受感动。", hi: "WWII सैनिकों का अनंत ज्वाला स्मारक बेहद प्रेरणादायक है।" },
  },
  {
    id: 16, cat: "culture", tags: ["market", "bazaar", "food"],
    dist: "City center", dur: "2 hours", price: "Free",
    season: { en: "Year-round", ru: "Круглый год", kz: "Жыл бойы", zh: "全年", hi: "साल भर" },
    bg: "from-green-800 to-emerald-600", icon: "🛒",
    name: { en: "Green Bazaar", ru: "Зелёный базар", kz: "Жасыл базар", zh: "绿色市场", hi: "ग्रीन बाज़ार" },
    desc: { en: "Almaty's famous covered market overflowing with spices, dried fruits, cheeses, meats, and local handicrafts.", ru: "Знаменитый крытый рынок Алматы с пряностями, сухофруктами, сырами, мясом и ремёслами.", kz: "Дәмдеуіштер, кептірілген жемістер, ірімшіктер, ет және жергілікті қолөнер толы Алматының атақты жабық базары.", zh: "阿拉木图著名的室内市场，充斥着香料、干果、奶酪、肉类和当地手工艺品。", hi: "अलमाटी का प्रसिद्ध कवर्ड बाज़ार मसालों, सूखे मेवों, पनीर, मांस और स्थानीय हस्तशिल्प से भरपूर।" },
    tipT: { en: "Bargaining is expected — start at half the asking price.", ru: "Торг уместен — начинайте с половины запрашиваемой цены.", kz: "Торг жасалуы керек — сұралған бағаның жартысынан бастаңыз.", zh: "讨价还价是预期的——从要价的一半开始。", hi: "मोलभाव अपेक्षित है — मांगी गई कीमत के आधे से शुरू करें।" },
  },
  {
    id: 17, cat: "culture", tags: ["museum", "instruments", "kazakh"],
    dist: "City center", dur: "1.5 hours", price: "~500 ₸",
    season: { en: "Year-round", ru: "Круглый год", kz: "Жыл бойы", zh: "全年", hi: "साल भर" },
    bg: "from-violet-900 to-purple-700", icon: "🎵",
    name: { en: "Museum of Musical Instruments", ru: "Музей музыкальных инструментов", kz: "Музыкалық аспаптар мұражайы", zh: "乐器博物馆", hi: "संगीत वाद्ययंत्र संग्रहालय" },
    desc: { en: "A fascinating collection of traditional Kazakh and Central Asian instruments, including the iconic dombra and kobyz.", ru: "Увлекательная коллекция традиционных казахских и среднеазиатских инструментов — домбра, кобыз и другие.", kz: "Домбыра, қобыз және т.б. дәстүрлі қазақ пен Орталық Азия аспаптарының қызықты жинағы.", zh: "迷人的传统哈萨克和中亚乐器收藏，包括标志性的冬不拉和科比兹。", hi: "पारंपरिक कज़ाख और मध्य एशियाई वाद्ययंत्रों का आकर्षक संग्रह, जिसमें प्रसिद्ध डोम्बरा और कोबिज़ शामिल हैं।" },
    tipT: { en: "Ask staff for a short dombra demonstration — they often oblige.", ru: "Попросите сотрудников сыграть на домбре — они часто соглашаются.", kz: "Қызметкерлерден домбыра ойнауды өтініңіз — олар жиі келіседі.", zh: "请工作人员做一个简短的冬不拉演示——他们通常会答应。", hi: "कर्मचारियों से डोम्बरा प्रदर्शन के लिए कहें — वे अक्सर मान जाते हैं।" },
  },
  {
    id: 18, cat: "culture", tags: ["walking street", "shopping", "people-watching"],
    dist: "City center", dur: "2 hours", price: "Free",
    season: { en: "Year-round", ru: "Круглый год", kz: "Жыл бойы", zh: "全年", hi: "साल भर" },
    bg: "from-pink-900 to-rose-700", icon: "🚶",
    name: { en: "Arbat Street (Zhybek Zholy)", ru: "Арбат (Жибек Жолы)", kz: "Арбат (Жібек Жолы)", zh: "阿尔巴特街（丝绸之路）", hi: "अर्बत स्ट्रीट (झ़ीबेक ज़ोली)" },
    desc: { en: "Almaty's vibrant pedestrian boulevard lined with cafes, street musicians, artists, and Silk Road-inspired architecture.", ru: "Оживлённый пешеходный бульвар Алматы с кафе, уличными музыкантами, художниками и архитектурой.", kz: "Кафелер, көше музыканттары, суретшілер мен Жібек жолы архитектурасымен толы Алматының тіршілік пешехондары.", zh: "阿拉木图充满活力的步行大道，两旁咖啡馆林立，有街头音乐家、艺术家和丝路风格建筑。", hi: "अलमाटी का जीवंत पैदल यात्री बुलेवार्ड कैफे, सड़क संगीतकारों, कलाकारों और सिल्क रोड वास्तुकला से सजा है।" },
    tipT: { en: "Best experienced on summer evenings when locals fill the street.", ru: "Лучше всего летними вечерами, когда улица заполняется местными жителями.", kz: "Жергілікті тұрғындар толатын жазғы кештерде ең жақсы.", zh: "夏日傍晚当地人聚集时游览效果最佳。", hi: "गर्मियों की शाम को सबसे अच्छा अनुभव जब स्थानीय लोग सड़क भर देते हैं।" },
  },
  {
    id: 19, cat: "food", tags: ["teahouse", "chaikhana", "kazakh"],
    dist: "City center", dur: "1.5 hours", price: "~4000 ₸",
    season: { en: "Year-round", ru: "Круглый год", kz: "Жыл бойы", zh: "全年", hi: "साल भर" },
    bg: "from-amber-800 to-orange-700", icon: "🍵",
    name: { en: "NAVAT Chaikhana", ru: "Чайхана НАВАТ", kz: "НӘУАТ шайханасы", zh: "纳瓦特茶馆", hi: "नावात चायखाना" },
    desc: { en: "Almaty's most celebrated traditional teahouse serving authentic Kazakh and Uzbek cuisine in a stunning yurt-inspired interior.", ru: "Самая известная чайхана Алматы с казахской и узбекской кухней в интерьере, вдохновлённом юртами.", kz: "Юрт тақырыбындағы интерьерде аутентикалық қазақ және өзбек тағамдарын ұсынатын Алматының атақты шайханасы.", zh: "阿拉木图最著名的传统茶馆，供应正宗哈萨克和乌兹别克美食，内饰灵感来自蒙古包。", hi: "अलमाटी का सबसे प्रसिद्ध पारंपरिक चायख़ाना, युर्त-प्रेरित इंटीरियर में प्रामाणिक कज़ाख और उज़्बेक व्यंजन परोसता है।" },
    tipT: { en: "Order the beshbarmak — Kazakhstan's beloved national dish.", ru: "Закажите бешбармак — любимое национальное блюдо Казахстана.", kz: "Бесбармақ заказ беріңіз — Қазақстанның сүйікті ұлттық тағамы.", zh: "点比什巴尔马克——哈萨克斯坦最受喜爱的国菜。", hi: "बेशबर्माक ऑर्डर करें — कज़ाकस्तान का प्रिय राष्ट्रीय व्यंजन।" },
  },
  {
    id: 20, cat: "food", tags: ["yurt", "steppe", "nomad"],
    dist: "60 km", dur: "Half day", price: "~6000 ₸",
    season: { en: "Apr–Oct", ru: "Апр–Окт", kz: "Сәу–Қаз", zh: "4–10月", hi: "अप्रैल–अक्टूबर" },
    bg: "from-yellow-800 to-amber-600", icon: "🏕️",
    name: { en: "Yurt Dining on the Steppe", ru: "Обед в юрте в степи", kz: "Далада юртта түскі ас", zh: "草原蒙古包餐饮", hi: "मैदान पर युर्त में भोजन" },
    desc: { en: "A full nomadic dining experience inside a traditional yurt — koumiss (fermented mare's milk), kazy, and fresh baursaki.", ru: "Полный кочевой обед в традиционной юрте — кумыс, казы и свежие баурсаки.", kz: "Дәстүрлі юртта толық көшпенді тамақтану тәжірибесі — қымыз, қазы және жаңа баурсақ.", zh: "传统蒙古包内完整游牧餐饮体验——马奶酒、哈孜和新鲜包尔萨克。", hi: "पारंपरिक युर्त में पूर्ण खानाबदोश भोजन अनुभव — कौमिस, काज़ी और ताज़े बौर्सकी।" },
    tipT: { en: "Kumiss (mare's milk) is mildly alcoholic — try a small cup first.", ru: "Кумыс слегка алкогольный — сначала попробуйте маленький стакан.", kz: "Қымыз жеңіл алкогольді — алдымен кішкене стакан ішіп көріңіз.", zh: "马奶酒含少量酒精——先尝试小杯。", hi: "कौमिस (घोड़ी का दूध) हल्का अल्कोहलिक है — पहले एक छोटा कप आज़माएं।" },
  },
  {
    id: 21, cat: "food", tags: ["trout", "fish", "farm"],
    dist: "80 km", dur: "Half day", price: "~5000 ₸",
    season: { en: "Apr–Oct", ru: "Апр–Окт", kz: "Сәу–Қаз", zh: "4–10月", hi: "अप्रैल–अक्टूबर" },
    bg: "from-teal-800 to-cyan-600", icon: "🐟",
    name: { en: "Trout Farm Turgen", ru: "Форелевая ферма Турген", kz: "Тұрген форель фермасы", zh: "图尔根鳟鱼农场", hi: "तुरगेन ट्राउट फार्म" },
    desc: { en: "Catch your own trout in mountain streams and have it cooked fresh on site — a favourite family day trip.", ru: "Поймайте форель в горном ручье и съешьте свежеприготовленной — любимая семейная поездка.", kz: "Тау ағынынан форель ұстап, жерінде жаңа дайындаңыз — сүйікті отбасылық серуен.", zh: "在山溪中自己钓鳟鱼，当场烹饪新鲜品尝——最受欢迎的家庭日游。", hi: "पहाड़ी धाराओं में अपनी ट्राउट पकड़ें और जगह पर ताज़ी पकाकर खाएं — परिवार की पसंदीदा यात्रा।" },
    tipT: { en: "No fishing experience needed — staff will show you the basics.", ru: "Опыт не нужен — персонал покажет основы.", kz: "Тәжірибе қажет емес — персонал негіздерін үйретеді.", zh: "不需要钓鱼经验——工作人员会教您基础知识。", hi: "मछली पकड़ने का अनुभव ज़रूरी नहीं — कर्मचारी आपको बुनियादी बातें सिखाएंगे।" },
  },
  {
    id: 22, cat: "food", tags: ["yurt", "plateau", "camping"],
    dist: "120 km", dur: "Overnight", price: "~8000 ₸",
    season: { en: "Jun–Sep", ru: "Июн–Сен", kz: "Мау–Қыр", zh: "6–9月", hi: "जून–सितंबर" },
    bg: "from-sky-800 to-blue-600", icon: "🌄",
    name: { en: "Assy Plateau Yurt Camps", ru: "Юртовые лагеря плато Ассы", kz: "Ассы жазығы юрт лагерлері", zh: "阿西高原蒙古包营地", hi: "असी पठार युर्त कैंप" },
    desc: { en: "Sleep under the Milky Way in a traditional yurt on the vast Assy Plateau — 2,700m above sea level, with herds of horses.", ru: "Ночь под Млечным путём в юрте на плато Ассы — 2700 м над уровнем моря с табунами лошадей.", kz: "Ассы жазығындағы юртта Сүт жолының астында ұйықтаңыз — 2700 м биіктікте, жылқы табындарымен.", zh: "在广阔的阿西高原海拔2700米传统蒙古包中仰卧银河下，与马群为伴。", hi: "विशाल असी पठार पर 2,700 मीटर की ऊंचाई पर, घोड़ों के झुंड के साथ पारंपरिक युर्त में आकाशगंगा के नीचे सोएं।" },
    tipT: { en: "Bring warm layers — nights at 2,700m are very cold even in summer.", ru: "Возьмите тёплую одежду — ночи на 2700 м очень холодные даже летом.", kz: "Жылы киім алыңыз — 2700 м биіктікте жазда да түндер өте суық.", zh: "带上保暖衣物——即使夏天，2700米处的夜晚也非常寒冷。", hi: "गर्म कपड़े लाएं — 2,700 मीटर पर रातें गर्मियों में भी बहुत ठंडी होती हैं।" },
  },
];

/* ═══════════════════════════════════════════════
   CULTURAL TIPS (18)
═══════════════════════════════════════════════ */
const CULTURAL_TIPS = [
  {
    type: "do", icon: "🤝",
    cat: { en: "Greeting", ru: "Приветствие", kz: "Амандасу", zh: "问候", hi: "अभिवादन" },
    title: { en: "Greet with your right hand", ru: "Приветствуйте правой рукой", kz: "Оң қолмен амандасыңыз", zh: "用右手问候", hi: "दाहिने हाथ से अभिवादन करें" },
    body: { en: "Always extend your right hand or both hands when greeting. Placing your left hand on your heart while shaking shows extra respect.", ru: "Всегда подавайте правую или обе руки. Левая рука на сердце при рукопожатии — знак особого уважения.", kz: "Амандасқанда әрқашан оң қолыңызды немесе екі қолыңызды беріңіз. Сол қолды жүрекке қою — ерекше құрмет белгісі.", zh: "问候时始终伸出右手或双手。握手时左手放在心口表示额外的尊重。", hi: "अभिवादन करते समय हमेशा दाहिना हाथ या दोनों हाथ बढ़ाएं। हाथ मिलाते समय बायाँ हाथ दिल पर रखना अतिरिक्त सम्मान दर्शाता है।" },
  },
  {
    type: "do", icon: "🍵",
    cat: { en: "Hospitality", ru: "Гостеприимство", kz: "Қонақжайлылық", zh: "热情好客", hi: "आतिथ्य" },
    title: { en: "Accept offered tea", ru: "Принимайте угощение чаем", kz: "Ұсынылған шайды қабылдаңыз", zh: "接受提供的茶", hi: "चाय का प्रस्ताव स्वीकार करें" },
    body: { en: "Refusing tea or food when offered is considered rude. Accept graciously even if you take just a small sip — it honours your host.", ru: "Отказ от чая или угощения считается невежливым. Примите с благодарностью — хотя бы пару глотков.", kz: "Ұсынылған шайдан немесе тамақтан бас тарту сыпайылыққа жатпайды. Бірнеше ұртам ішсеңіз де, мәдениетті қабылдаңыз.", zh: "拒绝提供的茶或食物被认为是无礼的。即使只喝一小口也要优雅地接受——这是对主人的尊重。", hi: "चाय या खाना ठुकराना असभ्य माना जाता है। विनम्रतापूर्वक स्वीकार करें — भले ही एक घूंट ही लें।" },
  },
  {
    type: "do", icon: "👴",
    cat: { en: "Elders", ru: "Старшие", kz: "Үлкендер", zh: "长辈", hi: "बड़े-बुज़ुर्ग" },
    title: { en: "Show respect to elders", ru: "Уважайте старших", kz: "Үлкендерді құрметтеңіз", zh: "尊重长辈", hi: "बड़ों का सम्मान करें" },
    body: { en: "Stand when elders enter a room, let them sit first, and serve them food before others. Age is deeply respected in Kazakh culture.", ru: "Вставайте при входе старших, дайте им первым сесть и накладывайте еду раньше других.", kz: "Үлкен адам бөлмеге кіргенде тұрыңыз, оған бірінші отыруға, тамақты бірінші алуға мүмкіндік беріңіз.", zh: "长辈进入房间时起立，让他们先坐，先给他们盛食物。在哈萨克文化中，年龄受到深深的尊重。", hi: "बड़ों के कमरे में आने पर उठें, उन्हें पहले बैठने दें और उन्हें पहले खाना परोसें।" },
  },
  {
    type: "do", icon: "🎁",
    cat: { en: "Gift-giving", ru: "Подарки", kz: "Сыйлық", zh: "送礼", hi: "उपहार देना" },
    title: { en: "Bring a gift when visiting homes", ru: "Приносите подарок в гости", kz: "Үйге барғанда сыйлық алып баруды", zh: "登门拜访时带礼物", hi: "घर जाते समय उपहार लाएं" },
    body: { en: "Sweets, fruits, or cakes are perfect gifts. Avoid alcohol unless you know the family well. Gifts are often set aside and opened later.", ru: "Сладости, фрукты или торты — отличный выбор. Алкоголь лучше не дарить, если не знаете семью хорошо.", kz: "Тәттілер, жемістер немесе торттар — тамаша сыйлық. Отбасыны жақсы білмесеңіз, алкогольден аулақ болыңыз.", zh: "糖果、水果或蛋糕是完美的礼物。除非您熟悉这家人，否则避免送酒。礼物通常被放在一边稍后打开。", hi: "मिठाई, फल या केक उत्तम उपहार हैं। जब तक परिवार को अच्छी तरह न जानते हों, शराब से बचें।" },
  },
  {
    type: "do", icon: "🕌",
    cat: { en: "Religion", ru: "Религия", kz: "Дін", zh: "宗教", hi: "धर्म" },
    title: { en: "Dress modestly at mosques", ru: "Одевайтесь скромно в мечетях", kz: "Мешіттерде скромно киіңіз", zh: "在清真寺着装端庄", hi: "मस्जिदों में शालीन पोशाक पहनें" },
    body: { en: "Cover shoulders and knees before entering mosques. Women should cover their hair. Remove shoes at the entrance. Kazakhstan is tolerant but respectful dress is appreciated.", ru: "Прикрывайте плечи и колени. Женщинам — покрывать голову. Снимайте обувь у входа.", kz: "Мешітке кіру алдында иықтарыңыз бен тізелеріңізді жабыңыз. Әйелдер шашын жабуы керек. Аяқ киімді есік алдында шешіңіз.", zh: "进入清真寺前遮住肩膀和膝盖。女性应盖住头发。在入口处脱鞋。", hi: "मस्जिद में प्रवेश से पहले कंधे और घुटने ढकें। महिलाएं बाल ढकें। प्रवेश द्वार पर जूते उतारें।" },
  },
  {
    type: "do", icon: "🍽️",
    cat: { en: "Dining", ru: "Трапеза", kz: "Дастархан", zh: "餐桌礼仪", hi: "खान-पान" },
    title: { en: "Wait for the eldest to begin eating", ru: "Ждите, пока старший начнёт есть", kz: "Үлкен жемей тұрып күтіңіз", zh: "等待长辈先开始用餐", hi: "बड़ों के खाना शुरू करने का इंतज़ार करें" },
    body: { en: "At a traditional dastarkhan (feast), the eldest person blesses the food and eats first. Following this custom shows you understand and respect Kazakh tradition.", ru: "На традиционном дастархане старший благословляет еду и ест первым. Следование этому показывает уважение.", kz: "Дәстүрлі дастарханда үлкен адам тамақты алғаш батасын беріп жейді. Бұл дәстүрді сақтау — Қазақ мәдениетін түсінетіндігіңіздің белгісі.", zh: "在传统达斯塔尔汉（盛宴）上，年长者先为食物祈福并率先用餐。遵循这一习俗表明您理解并尊重哈萨克传统。", hi: "पारंपरिक दास्तर्खान (दावत) में, सबसे बड़ा व्यक्ति खाने को आशीर्वाद देता है और पहले खाता है।" },
  },
  {
    type: "dont", icon: "🚫",
    cat: { en: "Bread", ru: "Хлеб", kz: "Нан", zh: "面包", hi: "रोटी" },
    title: { en: "Never waste or disrespect bread", ru: "Никогда не выбрасывайте хлеб", kz: "Ешқашан нанды тастамаңыз", zh: "绝不浪费或亵渎面包", hi: "रोटी की कभी बेअदबी न करें" },
    body: { en: "Bread (non or baursaki) is sacred in Kazakh culture. Never throw it away, put it on the ground, or turn it upside down. If you cannot finish it, wrap it respectfully.", ru: "Хлеб (нан или баурсак) священен. Никогда не выбрасывайте его, не кладите на пол и не переворачивайте.", kz: "Нан (нан немесе баурсақ) — Қазақ мәдениетінде қасиетті. Оны ешқашан тастамаңыз, жерге қоймаңыз немесе аударып қоймаңыз.", zh: "面包（馕或包尔萨克）在哈萨克文化中是神圣的。绝不要扔掉它、放在地上或翻过来放。", hi: "रोटी (नान या बौर्साकी) कज़ाख संस्कृति में पवित्र है। इसे कभी फेंकें नहीं, ज़मीन पर न रखें, या उल्टा न करें।" },
  },
  {
    type: "dont", icon: "👣",
    cat: { en: "Sacred items", ru: "Священные предметы", kz: "Киелі заттар", zh: "神圣物品", hi: "पवित्र वस्तुएं" },
    title: { en: "Don't step over food or people", ru: "Не перешагивайте через еду и людей", kz: "Тамақтан және адамдардан аттауға болмайды", zh: "不要跨过食物或人", hi: "खाने या लोगों के ऊपर से न कूदें" },
    body: { en: "Stepping over food or over a person sitting on the floor is deeply disrespectful. Always walk around. This applies especially in yurts and traditional settings.", ru: "Перешагнуть через еду или человека на полу — крайняя неуважительность. Всегда обходите.", kz: "Тамақтан немесе еденде отырған адамнан аттау — өте дөрекілік. Әрдайым айналып өтіңіз.", zh: "跨过食物或坐在地板上的人是极不尊重的行为。请绕道而行。这在蒙古包和传统场所尤其适用。", hi: "खाने पर या ज़मीन पर बैठे व्यक्ति के ऊपर से गुज़रना बहुत अपमानजनक है। हमेशा रास्ता बदलें।" },
  },
  {
    type: "dont", icon: "🖐️",
    cat: { en: "Pointing", ru: "Жесты", kz: "Ишарат", zh: "指向", hi: "इशारा करना" },
    title: { en: "Don't point with one finger", ru: "Не указывайте одним пальцем", kz: "Бір саусақпен нұсқауға болмайды", zh: "不要用一根手指指点", hi: "एक उंगली से इशारा न करें" },
    body: { en: "Pointing at a person with one finger is rude. Use an open hand with all fingers together when gesturing towards someone or something.", ru: "Указывать на человека одним пальцем невежливо. Используйте открытую ладонь с пальцами вместе.", kz: "Бір саусақпен адамға нұсқау — дөрекілік. Барлық саусақтарыңыз бірге ашық алақанды қолданыңыз.", zh: "用一根手指指着人是粗鲁的。向某人或某物示意时，请用手指并拢的张开手掌。", hi: "एक उंगली से किसी की तरफ इशारा करना असभ्य है। किसी व्यक्ति या वस्तु की ओर इशारा करते समय सभी उंगलियों के साथ खुली हथेली का उपयोग करें।" },
  },
  {
    type: "dont", icon: "📸",
    cat: { en: "Photography", ru: "Фотография", kz: "Фотосурет", zh: "摄影", hi: "फोटोग्राफी" },
    title: { en: "Ask before photographing people", ru: "Спрашивайте разрешение перед съёмкой", kz: "Фотоға алмас бұрын рұқсат сұраңыз", zh: "拍照前先征得同意", hi: "फोटो लेने से पहले पूछें" },
    body: { en: "Always ask permission before photographing locals, especially at traditional events or bazaars. Many will happily agree, but asking is a sign of respect.", ru: "Всегда спрашивайте разрешение, особенно на традиционных мероприятиях или базарах. Многие с удовольствием согласятся.", kz: "Дәстүрлі іс-шараларда немесе базарларда жергілікті тұрғындарды суретке алмас бұрын рұқсат сұраңыз.", zh: "在拍摄当地人之前，尤其是在传统活动或集市上，务必征得同意。许多人会愉快地答应，但询问是尊重的表现。", hi: "स्थानीय लोगों की फोटो लेने से पहले, विशेष रूप से पारंपरिक कार्यक्रमों या बाज़ारों में, हमेशा अनुमति लें।" },
  },
  {
    type: "dont", icon: "🪑",
    cat: { en: "Sitting", ru: "Сидение", kz: "Отыру", zh: "坐姿", hi: "बैठना" },
    title: { en: "Don't sit with soles facing others", ru: "Не сидите, направив подошвы на людей", kz: "Табандарыңызды адамдарға бағыттамаңыз", zh: "坐时不要让脚底朝向他人", hi: "तलवे दूसरों की ओर करके न बैठें" },
    body: { en: "Showing the soles of your feet to others is considered disrespectful. When sitting cross-legged or on the floor, tuck your feet under you or to the side.", ru: "Показывать подошвы ног другим — неуважительно. Сидя по-турецки или на полу, подгибайте ноги под себя.", kz: "Аяқтың табанын басқаларға көрсету — сыпайылыққа жатпайды. Еденде отырғанда аяқтарыңызды астыңызға немесе бүйіріңізге салыңыз.", zh: "将脚底展示给他人被认为是不尊重的。盘腿坐或坐在地板上时，将脚收拢在身体下面或侧面。", hi: "दूसरों को अपने तलवे दिखाना असम्मानजनक माना जाता है। क्रॉस-लेग्ड बैठते समय, पैरों को नीचे या साइड में रखें।" },
  },
  {
    type: "dont", icon: "🗣️",
    cat: { en: "Conversations", ru: "Разговоры", kz: "Сөйлесу", zh: "交谈", hi: "बातचीत" },
    title: { en: "Don't refuse when asked about family", ru: "Не уклоняйтесь от вопросов о семье", kz: "Отбасы туралы сұраққа жауаптан бас тартпаңыз", zh: "被问及家庭时不要拒绝回答", hi: "परिवार के बारे में पूछे जाने पर मना न करें" },
    body: { en: "Kazakhs often ask about your family, parents, and marital status early in conversation — this is warmth, not intrusion. Answering openly builds trust and friendship.", ru: "Казахи часто спрашивают о семье и родителях — это проявление тепла, не вторжение. Открытый ответ строит доверие.", kz: "Қазақтар жиі отбасыңыз туралы сұрайды — бұл жылылық, бозбасалық емес. Ашық жауап беру сенімге апарады.", zh: "哈萨克人通常在交谈初期询问您的家庭、父母和婚姻状况——这是亲切，不是入侵。坦诚回答能建立信任和友谊。", hi: "कज़ाख लोग अक्सर आपके परिवार, माता-पिता के बारे में पूछते हैं — यह गर्मजोशी है, दखलंदाज़ी नहीं।" },
  },
  {
    type: "dont", icon: "🌙",
    cat: { en: "Ramadan", ru: "Рамадан", kz: "Рамазан", zh: "斋月", hi: "रमज़ान" },
    title: { en: "Don't eat publicly during Ramadan fasting hours", ru: "Не ешьте публично во время поста в Рамадан", kz: "Рамазан оразасы кезінде жария жерде тамақтанбаңыз", zh: "斋月封斋时段不要公开进食", hi: "रमज़ान के रोज़े के दौरान सार्वजनिक रूप से न खाएं" },
    body: { en: "During Ramadan, be mindful of eating, drinking, or smoking in public spaces during daylight fasting hours — especially in more traditional areas.", ru: "В Рамадан старайтесь не есть и не пить публично в светлое время, особенно в традиционных районах.", kz: "Рамазан айында күндізгі ораза уақытында қоғамдық жерде тамақтану, ішу немесе темекі шегуге сақ болыңыз.", zh: "斋月期间，在白天封斋时段，注意不要在公共场所进食、饮水或吸烟——尤其是在较传统的地区。", hi: "रमज़ान के दौरान, दिन के रोज़े के घंटों में सार्वजनिक जगहों पर खाने, पीने या धूम्रपान के प्रति सचेत रहें।" },
  },
  {
    type: "do", icon: "🌿",
    cat: { en: "Nature", ru: "Природа", kz: "Табиғат", zh: "自然", hi: "प्रकृति" },
    title: { en: "Leave no trace in nature", ru: "Не оставляйте следов в природе", kz: "Табиғатта із қалдырмаңыз", zh: "在自然中不留痕迹", hi: "प्रकृति में कोई निशान न छोड़ें" },
    body: { en: "Kazakhstan's natural areas are pristine and increasingly protected. Pack out all rubbish, never start fires outside designated areas, and stay on marked trails.", ru: "Природа Казахстана нетронута. Забирайте весь мусор, не разводите костры вне специальных мест, держитесь троп.", kz: "Қазақстанның табиғат аймақтары таза. Барлық қоқысыңызды жиыңыз, белгіленген жерлерден тыс от жақпаңыз.", zh: "哈萨克斯坦的自然区域原始而受到越来越多的保护。带走所有垃圾，不要在指定区域外生火，保持在标记的步道上。", hi: "कज़ाकस्तान के प्राकृतिक क्षेत्र अछूते हैं। सभी कचरा साथ लाएं, निर्धारित क्षेत्रों के बाहर आग न जलाएं।" },
  },
  {
    type: "do", icon: "💱",
    cat: { en: "Money", ru: "Деньги", kz: "Ақша", zh: "金钱", hi: "पैसे" },
    title: { en: "Carry some cash (tenge)", ru: "Имейте при себе наличные (тенге)", kz: "Қолма-қол ақша алып жүріңіз (теңге)", zh: "随身携带现金（坚戈）", hi: "कुछ नकद (तेंगे) साथ रखें" },
    body: { en: "While cities accept cards, rural areas, markets, and small restaurants often require cash. Exchange money at banks or official exchange offices — never street exchangers.", ru: "В городах принимают карты, но на природе, рынках и в небольших ресторанах нужны наличные. Меняйте в банке или обменниках.", kz: "Қалаларда карталар қабылданады, бірақ ауылдық жерлерде, базарларда және кішкентай мейрамханаларда қолма-қол ақша керек.", zh: "虽然城市接受刷卡，但农村地区、市场和小餐馆通常需要现金。在银行或官方兑换处换钱——绝不在街头兑换。", hi: "शहरों में कार्ड स्वीकार होते हैं, लेकिन ग्रामीण क्षेत्रों में नकद ज़रूरी है। बैंक या आधिकारिक एक्सचेंज पर पैसे बदलें।" },
  },
  {
    type: "do", icon: "🏠",
    cat: { en: "Yurt etiquette", ru: "Этикет юрты", kz: "Юрт этикеті", zh: "蒙古包礼仪", hi: "युर्त शिष्टाचार" },
    title: { en: "Enter a yurt correctly", ru: "Правильно входите в юрту", kz: "Юртке дұрыс кіріңіз", zh: "正确进入蒙古包", hi: "युर्त में सही तरीके से प्रवेश करें" },
    body: { en: "Always enter a yurt with your right foot first. Men sit on the left side, women on the right. The host sits at the back (tor). Never lean against the structural poles.", ru: "Входите в юрту с правой ноги. Мужчины сидят слева, женщины — справа. Хозяин — в тор (дальней части). Не облокачивайтесь на опоры.", kz: "Юртке әрдайым оң аяғыңызбен кіріңіз. Ерлер сол жағында, әйелдер оң жағында отырады. Үй иесі торда (артқы жақта) отырады.", zh: "进入蒙古包时始终先迈右脚。男性坐左侧，女性坐右侧。主人坐在后面（托尔）。不要靠在结构柱上。", hi: "युर्त में हमेशा दाहिना पैर पहले रखें। पुरुष बाईं तरफ, महिलाएं दाईं तरफ बैठती हैं। होस्ट पीछे (तोर) बैठता है।" },
  },
  {
    type: "dont", icon: "🚿",
    cat: { en: "Water", ru: "Вода", kz: "Су", zh: "水资源", hi: "पानी" },
    title: { en: "Don't waste water in the mountains", ru: "Не тратьте воду понапрасну в горах", kz: "Тауларда суды бекер жұмсамаңыз", zh: "山区不要浪费水资源", hi: "पहाड़ों में पानी बर्बाद न करें" },
    body: { en: "Mountain communities rely on shared water sources. Use water sparingly, never wash with soap directly in streams or lakes, and avoid polluting water sources at all costs.", ru: "Горные сообщества зависят от общих водоёмов. Экономьте воду, не мойтесь с мылом прямо в ручьях.", kz: "Тау қауымдастықтары ортақ су көздеріне сүйенеді. Суды үнемді пайдаланыңыз, ағындарда немесе көлдерде тікелей сабынмен жуынбаңыз.", zh: "山区社区依赖共享水源。节约用水，不要直接在溪流或湖泊中用肥皂清洗，不惜一切代价避免污染水源。", hi: "पहाड़ी समुदाय साझा जल स्रोतों पर निर्भर हैं। पानी का संयम से उपयोग करें, नालों में साबुन से न नहाएं।" },
  },
  {
    type: "dont", icon: "🗺️",
    cat: { en: "Border zones", ru: "Приграничные зоны", kz: "Шекара аймақтары", zh: "边境区域", hi: "सीमा क्षेत्र" },
    title: { en: "Don't hike to border zones without permits", ru: "Не ходите в приграничные зоны без разрешения", kz: "Рұқсатсыз шекара аймақтарына бармаңыз", zh: "没有许可证不要徒步进入边境区域", hi: "परमिट के बिना सीमा क्षेत्रों में न जाएं" },
    body: { en: "Areas near the Kyrgyzstan and China borders require special permits. Check with your tour operator before planning treks to remote mountain areas — fines are steep.", ru: "Районы у границ с Кыргызстаном и Китаем требуют спецпропуска. Уточните у туроператора — штрафы серьёзные.", kz: "Қырғызстан мен Қытай шекараларына жақын аймақтарда арнайы рұқсаттар қажет. Туроператорыңызбен алдын ала тексеріңіз.", zh: "吉尔吉斯斯坦和中国边境附近地区需要特别许可证。在计划前往偏远山区徒步前，请与旅行社核实——罚款很高。", hi: "किर्गिस्तान और चीन सीमाओं के पास के क्षेत्रों में विशेष परमिट आवश्यक हैं। दूरस्थ पर्वतीय क्षेत्रों की यात्रा से पहले टूर ऑपरेटर से जाँच करें।" },
  },
];

const CATS = ["all", "nature", "adventure", "culture", "food"];

/* ═══════════════════════════════════════════════
   STYLES
═══════════════════════════════════════════════ */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap');
  :root {
    --bg:#0B0905; --bg2:#131009; --card:#1A1610; --card2:#201C14;
    --gold:#D4891A; --gold2:#F0A830; --cream:#F5EDD9;
    --muted:#8B7355; --border:rgba(212,137,26,0.15);
    --green:#2ECC71; --red:#E74C3C; --radius:16px;
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:var(--bg);color:var(--cream);font-family:'Outfit',sans-serif;}
  ::-webkit-scrollbar{width:4px;height:4px;}
  ::-webkit-scrollbar-track{background:var(--bg2);}
  ::-webkit-scrollbar-thumb{background:var(--gold);border-radius:2px;}
  .serif{font-family:'Cormorant Garamond',serif;}
  .app{min-height:100vh;display:flex;flex-direction:column;}

  /* TICKER */
  .ticker{background:linear-gradient(90deg,rgba(212,137,26,0.12),rgba(212,137,26,0.06));border-bottom:1px solid var(--border);padding:8px 0;overflow:hidden;white-space:nowrap;}
  .ticker-inner{display:inline-flex;gap:80px;animation:scroll 40s linear infinite;}
  .ticker-inner:hover{animation-play-state:paused;}
  @keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
  .ticker-item{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--cream);opacity:.85;}
  .ticker-dot{color:var(--gold);font-size:10px;}

  /* HEADER */
  .hdr{display:flex;align-items:center;justify-content:space-between;padding:16px 24px;background:rgba(11,9,5,.95);backdrop-filter:blur(12px);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:100;}
  .hdr-logo{display:flex;align-items:center;gap:10px;}
  .hdr-logo span{font-size:14px;opacity:.6;}
  .hdr-right{display:flex;align-items:center;gap:10px;}
  .lang-switcher{display:flex;gap:4px;background:rgba(255,255,255,.04);border:1px solid var(--border);border-radius:24px;padding:3px;}
  .lang-btn{background:none;border:none;cursor:pointer;font-size:12px;font-family:'Outfit',sans-serif;color:var(--muted);padding:4px 10px;border-radius:20px;transition:.2s;white-space:nowrap;}
  .lang-btn.active{background:var(--gold);color:#000;font-weight:600;}
  .lang-btn:hover:not(.active){color:var(--cream);}
  .cult-btn{background:rgba(212,137,26,.12);border:1px solid rgba(212,137,26,.3);color:var(--gold);padding:8px 16px;border-radius:24px;cursor:pointer;font-size:13px;font-family:'Outfit',sans-serif;transition:.2s;white-space:nowrap;}
  .cult-btn:hover{background:rgba(212,137,26,.2);}

  /* HERO */
  .hero{padding:64px 24px 48px;text-align:center;position:relative;}
  .hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0%,rgba(212,137,26,.08),transparent 70%);pointer-events:none;}
  .hero-eyebrow{font-size:11px;letter-spacing:3px;text-transform:uppercase;color:var(--gold);margin-bottom:12px;opacity:.9;}
  .hero-em{font-size:clamp(18px,3vw,24px);font-style:italic;color:var(--muted);margin-bottom:8px;}
  .hero-h1{font-size:clamp(36px,7vw,72px);line-height:1.05;margin-bottom:16px;}
  .hero-h1 em{color:var(--gold);font-style:normal;}
  .hero-desc{font-size:16px;color:var(--muted);max-width:480px;margin:0 auto 32px;line-height:1.6;}
  .hero-stats{display:flex;gap:32px;justify-content:center;flex-wrap:wrap;}
  .stat{text-align:center;}
  .stat-n{font-size:28px;font-weight:600;color:var(--gold);}
  .stat-l{font-size:12px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;}

  /* SEARCH & TABS */
  .search-wrap{padding:0 24px 24px;max-width:700px;margin:0 auto;width:100%;}
  .search-row{display:flex;gap:12px;margin-bottom:16px;}
  .search-inp{flex:1;background:var(--card);border:1px solid var(--border);color:var(--cream);padding:12px 18px;border-radius:12px;font-size:14px;font-family:'Outfit',sans-serif;outline:none;transition:.2s;}
  .search-inp::placeholder{color:var(--muted);}
  .search-inp:focus{border-color:rgba(212,137,26,.5);}
  .ai-btn{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#000;border:none;padding:12px 20px;border-radius:12px;cursor:pointer;font-size:13px;font-family:'Outfit',sans-serif;font-weight:600;white-space:nowrap;transition:.2s;}
  .ai-btn:hover{opacity:.9;transform:translateY(-1px);}
  .tabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none;}
  .tabs::-webkit-scrollbar{display:none;}
  .tab{background:var(--card);border:1px solid var(--border);color:var(--muted);padding:8px 18px;border-radius:24px;cursor:pointer;font-size:13px;font-family:'Outfit',sans-serif;white-space:nowrap;transition:.2s;}
  .tab.active,.tab:hover{background:rgba(212,137,26,.15);border-color:rgba(212,137,26,.4);color:var(--gold);}
  .tab.active{font-weight:600;}

  /* GRID */
  .sec-label{padding:0 24px 16px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:var(--muted);}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;padding:0 24px 40px;}
  .card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;cursor:pointer;transition:.3s;}
  .card:hover{transform:translateY(-4px);border-color:rgba(212,137,26,.35);box-shadow:0 20px 60px rgba(0,0,0,.5);}
  .card-img{height:180px;display:flex;align-items:flex-end;padding:16px;position:relative;}
  .card-icon{font-size:48px;position:absolute;top:50%;left:50%;transform:translate(-50%,-55%);opacity:.7;}
  .card-cat{font-size:10px;letter-spacing:2px;text-transform:uppercase;background:rgba(0,0,0,.5);padding:4px 10px;border-radius:20px;color:var(--cream);backdrop-filter:blur(4px);}
  .card-body{padding:16px;}
  .card-title{font-size:18px;font-weight:600;margin-bottom:6px;line-height:1.3;}
  .card-desc{font-size:13px;color:var(--muted);line-height:1.6;margin-bottom:12px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
  .card-meta{display:flex;gap:8px;flex-wrap:wrap;}
  .meta-tag{font-size:11px;background:rgba(212,137,26,.08);border:1px solid rgba(212,137,26,.15);color:var(--gold);padding:3px 10px;border-radius:20px;}
  .no-results{text-align:center;padding:80px 24px;color:var(--muted);}
  .no-results h3{font-size:20px;margin-bottom:8px;color:var(--cream);}

  /* MODAL */
  .overlay{position:fixed;inset:0;background:rgba(0,0,0,.8);backdrop-filter:blur(8px);z-index:200;display:flex;align-items:center;justify-content:center;padding:20px;}
  .modal{background:var(--card);border:1px solid var(--border);border-radius:20px;max-width:560px;width:100%;max-height:90vh;overflow-y:auto;}
  .modal-hero{height:200px;display:flex;align-items:center;justify-content:center;font-size:72px;border-radius:20px 20px 0 0;position:relative;}
  .modal-body{padding:28px;}
  .modal-body h2{font-size:26px;font-weight:700;margin-bottom:8px;line-height:1.2;}
  .modal-desc{color:var(--muted);line-height:1.7;margin-bottom:24px;font-size:15px;}
  .modal-meta{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;}
  .modal-meta-item{background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:12px;}
  .modal-meta-item .lbl{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:4px;}
  .modal-meta-item .val{font-size:14px;font-weight:500;}
  .tip-box{background:rgba(212,137,26,.06);border:1px solid rgba(212,137,26,.2);border-radius:12px;padding:14px;font-size:13px;line-height:1.6;}
  .tip-box .tip-hd{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--gold);margin-bottom:6px;}
  .close-btn{position:absolute;top:14px;right:14px;background:rgba(0,0,0,.5);border:none;color:var(--cream);width:32px;height:32px;border-radius:50%;cursor:pointer;font-size:16px;backdrop-filter:blur(4px);}

  /* CULTURE PANEL */
  .cult-panel{background:var(--bg2);border:1px solid var(--border);border-radius:20px;max-width:680px;width:100%;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;}
  .cult-hdr{padding:24px 24px 0;}
  .cult-hdr h2{font-size:26px;font-weight:700;margin-bottom:6px;}
  .cult-hdr p{color:var(--muted);font-size:14px;margin-bottom:20px;}
  .cult-filters{display:flex;gap:8px;margin-bottom:20px;}
  .cf{background:var(--card);border:1px solid var(--border);color:var(--muted);padding:6px 16px;border-radius:20px;cursor:pointer;font-size:13px;font-family:'Outfit',sans-serif;transition:.2s;}
  .cf.active-all{background:rgba(212,137,26,.15);border-color:rgba(212,137,26,.4);color:var(--gold);}
  .cf.active-do{background:rgba(46,204,113,.12);border-color:rgba(46,204,113,.3);color:var(--green);}
  .cf.active-dont{background:rgba(231,76,60,.12);border-color:rgba(231,76,60,.3);color:var(--red);}
  .cult-list{overflow-y:auto;padding:0 24px 24px;flex:1;}
  .cult-item{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:16px;margin-bottom:12px;display:flex;gap:14px;border-left-width:3px;}
  .cult-item.do{border-left-color:var(--green);}
  .cult-item.dont{border-left-color:var(--red);}
  .cult-icon{font-size:28px;flex-shrink:0;margin-top:2px;}
  .cult-cat{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:4px;}
  .cult-item-title{font-size:15px;font-weight:600;margin-bottom:6px;}
  .cult-item-body{font-size:13px;color:var(--muted);line-height:1.6;}
  .badge{display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:600;letter-spacing:1px;padding:2px 10px;border-radius:20px;margin-bottom:8px;}
  .badge.do{background:rgba(46,204,113,.12);color:var(--green);border:1px solid rgba(46,204,113,.25);}
  .badge.dont{background:rgba(231,76,60,.12);color:var(--red);border:1px solid rgba(231,76,60,.25);}

  /* AI CHAT */
  .ai-panel{background:var(--bg2);border:1px solid var(--border);border-radius:20px;max-width:600px;width:100%;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;}
  .ai-hdr{padding:20px 24px;border-bottom:1px solid var(--border);}
  .ai-hdr h2{font-size:20px;font-weight:700;margin-bottom:4px;}
  .ai-hdr p{color:var(--muted);font-size:12px;}
  .ai-msgs{flex:1;overflow-y:auto;padding:20px;display:flex;flex-direction:column;gap:12px;}
  .ai-msg{max-width:85%;padding:12px 16px;border-radius:14px;font-size:14px;line-height:1.6;}
  .ai-msg.user{background:rgba(212,137,26,.15);border:1px solid rgba(212,137,26,.25);align-self:flex-end;color:var(--cream);}
  .ai-msg.bot{background:var(--card);border:1px solid var(--border);align-self:flex-start;color:var(--cream);}
  .ai-prompts{padding:0 20px 12px;display:flex;gap:8px;flex-wrap:wrap;}
  .ai-prompt{background:rgba(212,137,26,.08);border:1px solid rgba(212,137,26,.2);color:var(--gold);padding:6px 14px;border-radius:20px;cursor:pointer;font-size:12px;font-family:'Outfit',sans-serif;transition:.2s;}
  .ai-prompt:hover{background:rgba(212,137,26,.18);}
  .ai-input-row{padding:12px 20px 20px;display:flex;gap:10px;}
  .ai-inp{flex:1;background:var(--card);border:1px solid var(--border);color:var(--cream);padding:11px 16px;border-radius:12px;font-size:14px;font-family:'Outfit',sans-serif;outline:none;}
  .ai-inp::placeholder{color:var(--muted);}
  .ai-inp:focus{border-color:rgba(212,137,26,.4);}
  .ai-send{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#000;border:none;padding:11px 20px;border-radius:12px;cursor:pointer;font-size:13px;font-family:'Outfit',sans-serif;font-weight:600;}

  /* TOAST */
  .toast{position:fixed;bottom:32px;right:24px;background:var(--card2);border:1px solid var(--border);border-radius:16px;padding:14px 18px;max-width:340px;z-index:300;box-shadow:0 20px 60px rgba(0,0,0,.6);}
  .toast-header{display:flex;align-items:center;gap:8px;margin-bottom:8px;}
  .toast-icon{font-size:22px;}
  .toast-cat{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);}
  .toast-title{font-size:14px;font-weight:600;margin-bottom:5px;}
  .toast-body{font-size:12px;color:var(--muted);line-height:1.5;margin-bottom:10px;}
  .toast-progress{height:2px;background:rgba(212,137,26,.15);border-radius:1px;overflow:hidden;}
  .toast-bar{height:100%;background:var(--gold);transition:width linear;}


  /* GRADIENT HELPERS (Tailwind-like classes used by location cards) */
  .bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-from),var(--tw-gradient-to));}
  .from-emerald-900{--tw-gradient-from:#064e3b;}.to-teal-800{--tw-gradient-to:#115e59;}
  .from-orange-900{--tw-gradient-from:#7c2d12;}.to-red-800{--tw-gradient-to:#991b1b;}
  .from-blue-900{--tw-gradient-from:#1e3a8a;}.to-cyan-800{--tw-gradient-to:#155e75;}
  .from-teal-900{--tw-gradient-from:#134e4a;}.to-emerald-700{--tw-gradient-to:#047857;}
  .from-blue-800{--tw-gradient-from:#1e40af;}.to-indigo-900{--tw-gradient-to:#312e81;}
  .from-green-900{--tw-gradient-from:#14532d;}.to-lime-800{--tw-gradient-to:#3f6212;}
  .from-sky-900{--tw-gradient-from:#0c4a6e;}.to-blue-800{--tw-gradient-to:#1e40af;}
  .from-amber-900{--tw-gradient-from:#78350f;}.to-yellow-800{--tw-gradient-to:#854d0e;}
  .from-red-900{--tw-gradient-from:#7f1d1d;}.to-amber-800{--tw-gradient-to:#92400e;}
  .from-gray-900{--tw-gradient-from:#111827;}.to-zinc-700{--tw-gradient-to:#3f3f46;}
  .to-white\/20{--tw-gradient-to:rgba(255,255,255,.2);}
  .from-purple-900{--tw-gradient-from:#581c87;}.to-violet-700{--tw-gradient-to:#6d28d9;}
  .from-yellow-900{--tw-gradient-from:#713f12;}.to-orange-700{--tw-gradient-to:#c2410c;}
  .from-cyan-900{--tw-gradient-from:#164e63;}.to-teal-700{--tw-gradient-to:#0f766e;}
  .from-emerald-800{--tw-gradient-from:#065f46;}.to-green-700{--tw-gradient-to:#15803d;}
  .from-green-800{--tw-gradient-from:#166534;}.to-emerald-600{--tw-gradient-to:#059669;}
  .from-violet-900{--tw-gradient-from:#4c1d95;}.to-purple-700{--tw-gradient-to:#7e22ce;}
  .from-pink-900{--tw-gradient-from:#831843;}.to-rose-700{--tw-gradient-to:#be123c;}
  .from-amber-800{--tw-gradient-from:#92400e;}
  .from-yellow-800{--tw-gradient-from:#854d0e;}.to-amber-600{--tw-gradient-to:#d97706;}
  .from-teal-800{--tw-gradient-from:#115e59;}.to-cyan-600{--tw-gradient-to:#0891b2;}
  .from-sky-800{--tw-gradient-from:#075985;}.to-blue-600{--tw-gradient-to:#2563eb;}

  /* FOOTER */
  .footer{text-align:center;padding:32px 24px;border-top:1px solid var(--border);color:var(--muted);font-size:13px;}
  .footer span{color:var(--gold);}

  @media(max-width:600px){
    .hdr{padding:12px 16px;}
    .lang-switcher{gap:2px;}
    .lang-btn{padding:3px 7px;font-size:11px;}
    .cult-btn{padding:6px 12px;font-size:12px;}
    .hero{padding:40px 16px 32px;}
    .search-wrap,.grid{padding-left:16px;padding-right:16px;}
    .modal-meta{grid-template-columns:1fr;}
    .hero-stats{gap:20px;}
  }
`;

/* ═══════════════════════════════════════════════
   COMPONENTS
═══════════════════════════════════════════════ */
function LangSwitcher({ lang, setLang }) {
  return (
    <div className="lang-switcher">
      {LANGS.map((l) => (
        <button
          key={l.code}
          className={`lang-btn${lang === l.code ? " active" : ""}`}
          onClick={() => setLang(l.code)}
          title={l.name}
        >
          {l.flag} {l.label}
        </button>
      ))}
    </div>
  );
}

function CultureToast({ tip, lang, t, progress, onDismiss }) {
  if (!tip) return null;
  return (
    <div className="toast" onClick={onDismiss} style={{ cursor: "pointer" }}>
      <div className="toast-header">
        <span className="toast-icon">{tip.icon}</span>
        <span className="toast-cat">{tip.cat[lang]}</span>
        <span
          className={`badge ${tip.type}`}
          style={{ marginLeft: "auto", marginBottom: 0 }}
        >
          {tip.type === "do" ? t.doLabel : t.dontLabel}
        </span>
      </div>
      <div className="toast-title">{tip.title[lang]}</div>
      <div className="toast-body">{tip.body[lang]}</div>
      <div className="toast-progress">
        <div className="toast-bar" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

function CulturePanel({ lang, t, onClose }) {
  const [filter, setFilter] = useState("all");
  const filtered =
    filter === "all"
      ? CULTURAL_TIPS
      : CULTURAL_TIPS.filter((ti) => ti.type === filter);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="cult-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cult-hdr">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <h2 className="serif">{t.cultTitle}</h2>
              <p>{t.cultSub}</p>
            </div>
            <button
              onClick={onClose}
              style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 22, lineHeight: 1 }}
            >
              ✕
            </button>
          </div>
          <div className="cult-filters">
            <button className={`cf${filter === "all" ? " active-all" : ""}`} onClick={() => setFilter("all")}>{t.fAll}</button>
            <button className={`cf${filter === "do" ? " active-do" : ""}`} onClick={() => setFilter("do")}>{t.fDo}</button>
            <button className={`cf${filter === "dont" ? " active-dont" : ""}`} onClick={() => setFilter("dont")}>{t.fDont}</button>
          </div>
        </div>
        <div className="cult-list">
          {filtered.map((ti, i) => (
            <div key={i} className={`cult-item ${ti.type}`}>
              <div className="cult-icon">{ti.icon}</div>
              <div style={{ flex: 1 }}>
                <div className="cult-cat">{ti.cat[lang]}</div>
                <div className={`badge ${ti.type}`}>{ti.type === "do" ? t.doLabel : t.dontLabel}</div>
                <div className="cult-item-title">{ti.title[lang]}</div>
                <div className="cult-item-body">{ti.body[lang]}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LocationModal({ loc, lang, t, onClose }) {
  if (!loc) return null;
  const catKey = loc.cat === "food" ? "food" : loc.cat;
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className={`modal-hero bg-gradient-to-br ${loc.bg}`} style={{ position: "relative" }}>
          <span style={{ fontSize: 72 }}>{loc.icon}</span>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "var(--gold)", marginBottom: 6 }}>
            {catKey}
          </div>
          <h2 className="serif">{loc.name[lang]}</h2>
          <p className="modal-desc">{loc.desc[lang]}</p>
          <div className="modal-meta">
            <div className="modal-meta-item"><div className="lbl">{t.dist}</div><div className="val">{loc.dist}</div></div>
            <div className="modal-meta-item"><div className="lbl">{t.dur}</div><div className="val">{loc.dur}</div></div>
            <div className="modal-meta-item"><div className="lbl">{t.price}</div><div className="val">{loc.price}</div></div>
            <div className="modal-meta-item"><div className="lbl">{t.season}</div><div className="val">{loc.season[lang]}</div></div>
          </div>
          <div className="tip-box">
            <div className="tip-hd">💡 {t.tip}</div>
            {loc.tipT[lang]}
          </div>
        </div>
      </div>
    </div>
  );
}

function AIChat({ lang, t, onClose }) {
  const [msgs, setMsgs] = useState([{ role: "bot", text: t.aiWelcome }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const sysPrompt = `You are Dala, a friendly and knowledgeable AI travel guide for the Almaty region of Kazakhstan. 
Respond in the language the user writes in, defaulting to: ${lang === "en" ? "English" : lang === "ru" ? "Russian" : lang === "kz" ? "Kazakh" : lang === "zh" ? "Chinese (Simplified)" : "Hindi"}.
You know about 22 locations including: Butakovsky Waterfall, Charyn Canyon, Kolsai Lakes, Kaindy Lake, Big Almaty Lake, Turgen Gorge, Issyk Gorge, Horseback Riding Tau-Asu, Falconry Show, Shymbulak Ski Resort, Kok-Tobe Cable Car, Green Bazaar, Panfilov Park, Zenkov Cathedral, NAVAT Chaikhana, Assy Plateau Yurt Camps, and more. 
Provide concise, practical, enthusiastic travel advice. Include distances, seasons, tips, and cultural context where relevant. Keep responses under 200 words.`;

  const send = useCallback(async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = { role: "user", text };
    setMsgs((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const history = [...msgs, userMsg].map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.text,
      }));
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system: sysPrompt,
          messages: history,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      const reply = data.reply || "...";
      setMsgs((m) => [...m, { role: "bot", text: reply }]);
    } catch (error) {
      console.error(error);
      const fallback = lang === "ru"
        ? "AI-планировщик временно недоступен. Проверьте подключение и ANTHROPIC_API_KEY на сервере."
        : lang === "kz"
          ? "AI жоспарлаушы уақытша қолжетімсіз. Сервердегі ANTHROPIC_API_KEY параметрін тексеріңіз."
          : "AI planner is temporarily unavailable. Check connection and the ANTHROPIC_API_KEY server setting.";
      setMsgs((m) => [...m, { role: "bot", text: fallback }]);
    }
    setLoading(false);
  }, [msgs, loading, sysPrompt]);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="ai-panel" onClick={(e) => e.stopPropagation()}>
        <div className="ai-hdr">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <h2>🌿 {t.aiTitle}</h2>
              <p>{t.aiSub}</p>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 22 }}>✕</button>
          </div>
        </div>
        <div className="ai-msgs">
          {msgs.map((m, i) => (
            <div key={i} className={`ai-msg ${m.role}`} style={{ whiteSpace: "pre-wrap" }}>{m.text}</div>
          ))}
          {loading && <div className="ai-msg bot" style={{ color: "var(--muted)" }}>{t.thinking}</div>}
          <div ref={bottomRef} />
        </div>
        {msgs.length <= 1 && (
          <div className="ai-prompts">
            {t.prompts.map((p, i) => (
              <button key={i} className="ai-prompt" onClick={() => send(p)}>{p}</button>
            ))}
          </div>
        )}
        <div className="ai-input-row">
          <input
            className="ai-inp"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send(input)}
            placeholder={t.aiPh}
          />
          <button className="ai-send" onClick={() => send(input)} disabled={loading}>{t.send}</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   TICKER DATA
═══════════════════════════════════════════════ */
function getTickerItems(lang, t) {
  return CULTURAL_TIPS.slice(0, 9).map((ti) => ({
    icon: ti.icon,
    text: ti.title[lang],
  }));
}

/* ═══════════════════════════════════════════════
   APP
═══════════════════════════════════════════════ */
export default function App() {
  const [lang, setLang] = useState("en");
  const t = UI[lang];

  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showCulture, setShowCulture] = useState(false);
  const [showAI, setShowAI] = useState(false);

  // Toast
  const [toastTip, setToastTip] = useState(null);
  const [toastProgress, setToastProgress] = useState(100);
  const toastIndexRef = useRef(0);
  const toastIntervalRef = useRef(null);
  const toastProgressRef = useRef(null);
  const TOAST_VISIBLE = 9000;
  const TOAST_INTERVAL = 30000;

  const showNextToast = useCallback(() => {
    const tip = CULTURAL_TIPS[toastIndexRef.current % CULTURAL_TIPS.length];
    toastIndexRef.current++;
    setToastTip(tip);
    setToastProgress(100);
    let start = Date.now();
    clearInterval(toastProgressRef.current);
    toastProgressRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.max(0, 100 - (elapsed / TOAST_VISIBLE) * 100);
      setToastProgress(pct);
      if (pct <= 0) {
        clearInterval(toastProgressRef.current);
        setToastTip(null);
      }
    }, 80);
  }, []);

  useEffect(() => {
    const initTimer = setTimeout(() => {
      showNextToast();
      toastIntervalRef.current = setInterval(showNextToast, TOAST_INTERVAL);
    }, 5000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(toastIntervalRef.current);
      clearInterval(toastProgressRef.current);
    };
  }, [showNextToast]);

  // Filter locations
  const catCode = CATS[activeTab];
  const filtered = LOCATIONS.filter((loc) => {
    const matchCat = catCode === "all" || loc.cat === catCode || (catCode === "food" && loc.cat === "food");
    const q = query.toLowerCase();
    const matchQ =
      !q ||
      loc.name[lang].toLowerCase().includes(q) ||
      loc.desc[lang].toLowerCase().includes(q) ||
      loc.tags.some((tag) => tag.includes(q));
    return matchCat && matchQ;
  });

  const tickerItems = getTickerItems(lang, t);
  const doubled = [...tickerItems, ...tickerItems];

  return (
    <div className="app">
      <style>{css}</style>

      {/* Ticker */}
      <div className="ticker">
        <div className="ticker-inner">
          {doubled.map((item, i) => (
            <span key={i} className="ticker-item">
              <span>{item.icon}</span>
              <span style={{ color: "var(--gold)", fontWeight: 600, fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>
                {t.tickerLabel}
              </span>
              <span>{item.text}</span>
              {i < doubled.length - 1 && <span className="ticker-dot">◆</span>}
            </span>
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="hdr">
        <div className="hdr-logo">
          <span style={{ fontSize: 22 }}>🌿</span>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Cormorant Garamond', serif" }}>{t.appName}</div>
            <span style={{ fontSize: 11, color: "var(--muted)" }}>{t.appTag}</span>
          </div>
        </div>
        <div className="hdr-right">
          <button className="cult-btn" onClick={() => setShowCulture(true)}>🎭 {t.cultureBtn}</button>
          <LangSwitcher lang={lang} setLang={(l) => { setLang(l); }} />
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-eyebrow">{t.eyebrow}</div>
        <p className="serif hero-em">{t.heroEm}</p>
        <h1 className="serif hero-h1">
          <em>{t.heroTitle1}</em>
          <br />
          {t.heroTitle2}
        </h1>
        <p className="hero-desc">{t.heroDesc}</p>
        <div className="hero-stats">
          <div className="stat"><div className="stat-n">22</div><div className="stat-l">{t.statLoc}</div></div>
          <div className="stat"><div className="stat-n">18</div><div className="stat-l">{t.statTips}</div></div>
          <div className="stat"><div className="stat-n">AI</div><div className="stat-l">{t.statAI}</div></div>
        </div>
      </section>

      {/* Search + Tabs */}
      <div className="search-wrap">
        <div className="search-row">
          <input
            className="search-inp"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search}
          />
          <button className="ai-btn" onClick={() => setShowAI(true)}>✨ {t.aiBtn}</button>
        </div>
        <div className="tabs">
          {t.tabs.map((tab, i) => (
            <button
              key={i}
              className={`tab${activeTab === i ? " active" : ""}`}
              onClick={() => setActiveTab(i)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="sec-label">{t.secLabel} — {filtered.length} {t.statLoc.toLowerCase()}</div>
      {filtered.length === 0 ? (
        <div className="no-results">
          <h3>{t.noResults}</h3>
          <p>{t.noResultsSub}</p>
        </div>
      ) : (
        <div className="grid">
          {filtered.map((loc) => (
            <div key={loc.id} className="card" onClick={() => setSelected(loc)}>
              <div className={`card-img bg-gradient-to-br ${loc.bg}`}>
                <span className="card-icon">{loc.icon}</span>
                <span className="card-cat">{loc.cat}</span>
              </div>
              <div className="card-body">
                <div className="card-title serif">{loc.name[lang]}</div>
                <div className="card-desc">{loc.desc[lang]}</div>
                <div className="card-meta">
                  <span className="meta-tag">📍 {loc.dist}</span>
                  <span className="meta-tag">⏱ {loc.dur}</span>
                  <span className="meta-tag">💰 {loc.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <span>{t.appName}</span> · Almaty, Kazakhstan · Crafted with ❤️ for explorers
      </footer>

      {/* Modals */}
      {selected && <LocationModal loc={selected} lang={lang} t={t} onClose={() => setSelected(null)} />}
      {showCulture && <CulturePanel lang={lang} t={t} onClose={() => setShowCulture(false)} />}
      {showAI && <AIChat lang={lang} t={t} onClose={() => setShowAI(false)} />}

      {/* Toast */}
      <CultureToast
        tip={toastTip}
        lang={lang}
        t={t}
        progress={toastProgress}
        onDismiss={() => setToastTip(null)}
      />
    </div>
  );
}