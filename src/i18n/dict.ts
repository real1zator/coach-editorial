export const locales = ["ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const hasLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export type Product = {
  id: string;
  title: string;
  kind: string;
  meta: string;
  price: number;
  image: string;
  badge?: string;
};

export type Format = { id: "intro" | "session" | "program" | "purchase"; label: string; note: string };

const ru = {
  meta: {
    title: "Alexandra Orlova — коучинг, терапия, психология",
    description:
      "Приватная практика для женщин, которые ведут за собой. Бесплатная встреча-знакомство, индивидуальные сессии, групповые программы и цифровые материалы.",
  },
  currency: "₽",
  announcement: { text: "Бесплатная встреча-знакомство · 20 минут", cta: "Записаться" },
  nav: { sessions: "Консультации", sessionsShort: "Сессии", program: "Программа", shop: "Магазин", about: "Обо мне", cart: "Корзина", book: "Записаться", home: "Главная" },
  hero: {
    slides: [
      { image: "/images/hero-1.webp", eyebrow: "Коучинг · Терапия · Психология", title: ["Тихая", "власть"], text: "Приватная практика для женщин, которые ведут за собой — спокойно, без выгорания и чужих сценариев." },
      { image: "/images/hero-2.webp", eyebrow: "Индивидуальные сессии", title: ["Решения", "из опоры"], text: "Один на один, онлайн, на русском или английском. Глубина терапии и фокус коучинга в одной работе." },
      { image: "/images/hero-3.webp", eyebrow: "Круг лидерства · поток 07", title: ["Сила", "в кругу"], text: "Шесть недель в закрытой группе из 12 женщин. Старт 2 марта — осталось 4 места." },
    ],
    primary: "Записаться на знакомство",
    secondary: "Магазин",
    online: "Онлайн · RU / EN",
    scroll: "Листайте",
  },
  marquee: ["Ясность", "Опора", "Собственный голос", "Женское лидерство", "Границы", "Спокойная уверенность"],
  statement: {
    eyebrow: "Философия практики",
    text: "Сила не обязана быть громкой. Я помогаю женщинам вернуть опору, слышать себя и принимать решения из спокойствия, а не из страха.",
    sign: "— Александра",
  },
  shop: {
    eyebrow: "Магазин · цифровые материалы",
    title: ["Коллекция", "«Опора»"],
    filters: ["Все", "Гайды", "Аудио", "Курсы"],
    add: "В корзину",
    added: "В корзине",
    instant: "Доступ сразу после оплаты",
    products: [
      { id: "workbook", title: "Границы без вины", kind: "Гайды", meta: "Воркбук · PDF, 48 страниц", price: 1490, image: "/images/p-workbook.webp", badge: "Бестселлер" },
      { id: "audio", title: "Утро без тревоги", kind: "Аудио", meta: "Аудиокурс · 7 практик по 12 минут", price: 2900, image: "/images/p-audio.webp" },
      { id: "course", title: "Голос лидера", kind: "Курсы", meta: "Мини-курс · 4 видеоурока", price: 4900, image: "/images/p-course.webp", badge: "Новинка" },
      { id: "set", title: "Набор «Опора»", kind: "Гайды", meta: "Все три материала · выгода 30%", price: 6900, image: "/images/p-set.webp" },
    ] as Product[],
  },
  program: {
    eyebrow: "Флагманская программа",
    stream: "Поток 07",
    title: ["Круг", "лидерства"],
    text: "Шесть недель в закрытой группе из 12 женщин: еженедельные живые встречи, личная сессия со мной и клуб выпускниц.",
    rows: [
      ["Старт", "2 марта · 6 недель"],
      ["Формат", "Zoom · четверг, 19:00 МСК"],
      ["Мест", "Осталось 4 из 12"],
    ],
    weeks: ["Опора", "Границы", "Голос", "Решения", "Команда", "Новая я"],
    price: 48000,
    cta: "Забронировать место",
  },
  sessions: {
    eyebrow: "Индивидуальная работа",
    title: ["Консультации", "один на один"],
    items: [
      { n: "I", title: "Встреча-знакомство", note: "20 минут · запрос и формат работы", price: 0, intent: "intro" },
      { n: "II", title: "Сессия", note: "60 минут · коучинг или терапия", price: 9000, intent: "session" },
      { n: "III", title: "Сопровождение 3 месяца", note: "10 сессий · связь в Telegram между встречами", price: 78000, intent: "session" },
    ],
    free: "Бесплатно",
    cta: "Выбрать время",
  },
  steps: {
    eyebrow: "Как мы работаем",
    items: [
      { day: "День 0", title: "Знакомство", text: "20 минут, чтобы понять запрос и подобрать формат." },
      { day: "Неделя 1", title: "Карта", text: "Фиксируем точку А, ценности и то, что истощает." },
      { day: "Неделя 4", title: "Опора", text: "Новые решения и границы в реальной жизни." },
      { day: "Месяц 3", title: "Свой голос", text: "Устойчивость, которая остаётся с вами." },
    ],
  },
  about: {
    eyebrow: "Обо мне",
    name: ["Александра", "Орлова"],
    text: "Психолог и коуч с международной сертификацией. Работаю с руководительницами, основательницами и женщинами в переходе — на русском и английском.",
    stats: [
      { value: 12, suffix: "", label: "лет практики" },
      { value: 2400, suffix: "+", label: "часов сессий" },
      { value: 0, text: "PCC", label: "ICF" },
    ],
    cta: "Моя история",
  },
  reviews: [
    { text: "За три месяца я перестала доказывать и начала руководить. Команда заметила это раньше меня.", who: "Мария К. · директор по продукту" },
    { text: "Впервые за годы я принимаю решения без внутренней паники. Это ощущается как тишина внутри.", who: "Елена В. · основательница студии" },
    { text: "Круг лидерства дал мне то, чего не дали два MBA: право быть собой в любой комнате.", who: "Анна Р. · партнёр консалтинговой компании" },
  ],
  footer: {
    eyebrow: "Письма по воскресеньям",
    title: ["Одна мысль и одна практика —", "раз в неделю"],
    email: "Ваш e-mail",
    subscribe: "Подписаться",
    links: ["Instagram", "Telegram", "WhatsApp", "Оферта", "Конфиденциальность"],
  },
  sheet: {
    close: "Закрыть",
    step: "Шаг",
    of: "из",
    titles: ["Что вам ближе?", "Удобное время", "Как с вами связаться"],
    labels: ["Формат", "Время", "Контакты"],
    formats: [
      { id: "intro", label: "Знакомство · 20 мин", note: "Бесплатно" },
      { id: "session", label: "Сессия · 60 мин", note: "9 000 ₽" },
      { id: "program", label: "Круг лидерства", note: "48 000 ₽" },
      { id: "purchase", label: "Покупка материалов", note: "Из корзины" },
    ] as Format[],
    request: "Что сейчас важно? (необязательно)",
    requestPh: "Например: хочу перестать сомневаться в каждом решении",
    days: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
    day: "День",
    evening: "Вечер",
    tz: "Время московское (UTC+3). Подтвержу слот в мессенджере.",
    name: "Имя",
    phone: "Телефон",
    messenger: "Где удобнее ответить",
    consent: "Соглашаюсь на обработку персональных данных",
    next: "Далее",
    back: "Назад",
    submit: "Отправить заявку",
    sending: "Отправляем…",
    quick: "Удобнее написать?",
    doneTitle: ["Заявка", "отправлена"],
    doneText: "Я отвечу в течение дня и пришлю ссылку на встречу. Если срочно — напишите напрямую.",
    demo: "Демо-режим: заявка не ушла — подключите Telegram-бота (см. README).",
    error: "Не удалось отправить. Попробуйте ещё раз или напишите в Telegram.",
    write: "Написать в Telegram",
    cartTitle: "Корзина",
    cartEmpty: "Пока пусто. Загляните в магазин.",
    total: "Итого",
    checkout: "Оформить заказ",
    checkoutNote: "Пришлю ссылку на оплату и доступ к материалам на e-mail.",
    remove: "Убрать",
  },
  offline: { title: "Нет соединения", text: "Проверьте интернет — сайт откроется, как только связь вернётся.", retry: "Обновить" },
};

export type Dict = typeof ru;

const en: Dict = {
  meta: {
    title: "Alexandra Orlova — coaching, therapy, psychology",
    description:
      "A private practice for women who lead. Free intro call, one-to-one sessions, group programmes and digital resources.",
  },
  currency: "₽",
  announcement: { text: "Free 20-minute intro call", cta: "Book now" },
  nav: { sessions: "Sessions", sessionsShort: "Sessions", program: "Programme", shop: "Shop", about: "About", cart: "Bag", book: "Book", home: "Home" },
  hero: {
    slides: [
      { image: "/images/hero-1.webp", eyebrow: "Coaching · Therapy · Psychology", title: ["Quiet", "authority"], text: "A private practice for women who lead — calmly, without burnout or other people's scripts." },
      { image: "/images/hero-2.webp", eyebrow: "One-to-one sessions", title: ["Decisions", "from within"], text: "Online, in English or Russian. The depth of therapy and the focus of coaching in one practice." },
      { image: "/images/hero-3.webp", eyebrow: "Leadership Circle · cohort 07", title: ["Strength", "in circle"], text: "Six weeks in a closed group of 12 women. Starts 2 March — 4 places left." },
    ],
    primary: "Book an intro call",
    secondary: "Shop",
    online: "Online · EN / RU",
    scroll: "Scroll",
  },
  marquee: ["Clarity", "Grounding", "Your own voice", "Women's leadership", "Boundaries", "Calm confidence"],
  statement: {
    eyebrow: "The philosophy",
    text: "Strength does not have to be loud. I help women find their footing, hear themselves and make decisions from calm rather than fear.",
    sign: "— Alexandra",
  },
  shop: {
    eyebrow: "Shop · digital resources",
    title: ["The", "Grounding edit"],
    filters: ["All", "Guides", "Audio", "Courses"],
    add: "Add to bag",
    added: "In your bag",
    instant: "Instant access after payment",
    products: [
      { id: "workbook", title: "Boundaries without guilt", kind: "Guides", meta: "Workbook · PDF, 48 pages", price: 1490, image: "/images/p-workbook.webp", badge: "Bestseller" },
      { id: "audio", title: "Mornings without anxiety", kind: "Audio", meta: "Audio course · 7 × 12-minute practices", price: 2900, image: "/images/p-audio.webp" },
      { id: "course", title: "The leader's voice", kind: "Courses", meta: "Mini-course · 4 video lessons", price: 4900, image: "/images/p-course.webp", badge: "New" },
      { id: "set", title: "The Grounding set", kind: "Guides", meta: "All three resources · save 30%", price: 6900, image: "/images/p-set.webp" },
    ],
  },
  program: {
    eyebrow: "Signature programme",
    stream: "Cohort 07",
    title: ["Leadership", "circle"],
    text: "Six weeks in a closed group of 12 women: weekly live sessions, a private session with me and an alumnae club.",
    rows: [
      ["Starts", "2 March · 6 weeks"],
      ["Format", "Zoom · Thursdays, 7 pm Moscow"],
      ["Places", "4 of 12 left"],
    ],
    weeks: ["Grounding", "Boundaries", "Voice", "Decisions", "Team", "New self"],
    price: 48000,
    cta: "Reserve a place",
  },
  sessions: {
    eyebrow: "One-to-one work",
    title: ["Private", "sessions"],
    items: [
      { n: "I", title: "Intro call", note: "20 minutes · your request and the right format", price: 0, intent: "intro" },
      { n: "II", title: "Session", note: "60 minutes · coaching or therapy", price: 9000, intent: "session" },
      { n: "III", title: "Three-month journey", note: "10 sessions · Telegram support in between", price: 78000, intent: "session" },
    ],
    free: "Free",
    cta: "Choose a time",
  },
  steps: {
    eyebrow: "How we work",
    items: [
      { day: "Day 0", title: "Intro", text: "20 minutes to understand your request and pick a format." },
      { day: "Week 1", title: "The map", text: "Where you are, what you value and what drains you." },
      { day: "Week 4", title: "Grounding", text: "New decisions and boundaries in real life." },
      { day: "Month 3", title: "Your voice", text: "Steadiness that stays with you." },
    ],
  },
  about: {
    eyebrow: "About",
    name: ["Alexandra", "Orlova"],
    text: "Psychologist and internationally certified coach. I work with executives, founders and women in transition — in English and Russian.",
    stats: [
      { value: 12, suffix: "", label: "years of practice" },
      { value: 2400, suffix: "+", label: "session hours" },
      { value: 0, text: "PCC", label: "ICF" },
    ],
    cta: "My story",
  },
  reviews: [
    { text: "In three months I stopped proving and started leading. My team noticed before I did.", who: "Maria K. · Head of Product" },
    { text: "For the first time in years I make decisions without inner panic. It feels like quiet inside.", who: "Elena V. · studio founder" },
    { text: "The Leadership Circle gave me what two MBAs didn't: permission to be myself in any room.", who: "Anna R. · consulting partner" },
  ],
  footer: {
    eyebrow: "Sunday letters",
    title: ["One thought and one practice —", "once a week"],
    email: "Your e-mail",
    subscribe: "Subscribe",
    links: ["Instagram", "Telegram", "WhatsApp", "Terms", "Privacy"],
  },
  sheet: {
    close: "Close",
    step: "Step",
    of: "of",
    titles: ["What feels right?", "A good time", "How to reach you"],
    labels: ["Format", "Time", "Contact"],
    formats: [
      { id: "intro", label: "Intro · 20 min", note: "Free" },
      { id: "session", label: "Session · 60 min", note: "9 000 ₽" },
      { id: "program", label: "Leadership circle", note: "48 000 ₽" },
      { id: "purchase", label: "Buy resources", note: "From your bag" },
    ],
    request: "What matters right now? (optional)",
    requestPh: "For example: I want to stop second-guessing every decision",
    days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    day: "Daytime",
    evening: "Evening",
    tz: "Moscow time (UTC+3). I'll confirm the slot by message.",
    name: "Name",
    phone: "Phone",
    messenger: "Where should I reply",
    consent: "I agree to the processing of my personal data",
    next: "Next",
    back: "Back",
    submit: "Send request",
    sending: "Sending…",
    quick: "Prefer to message?",
    doneTitle: ["Request", "sent"],
    doneText: "I'll reply within a day with a meeting link. If it's urgent, message me directly.",
    demo: "Demo mode: the request was not delivered — connect the Telegram bot (see README).",
    error: "Couldn't send. Try again or message me on Telegram.",
    write: "Message on Telegram",
    cartTitle: "Your bag",
    cartEmpty: "Nothing here yet. Visit the shop.",
    total: "Total",
    checkout: "Checkout",
    checkoutNote: "I'll send a payment link and access to your e-mail.",
    remove: "Remove",
  },
  offline: { title: "You're offline", text: "Check your connection — the site will open once you're back online.", retry: "Reload" },
};

export const dictionaries: Record<Locale, Dict> = { ru, en };

export const contacts = {
  telegram: "https://t.me/",
  whatsapp: "https://wa.me/",
  email: "hello@orlova.coach",
};
