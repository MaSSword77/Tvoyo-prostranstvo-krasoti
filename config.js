/* ==========================================================================
   ТВОЁ ПРОСТРАНСТВО КРАСОТЫ (by Tatiana Shevarakova) — г. Челябинск
   пр-т Героя России Е.Н. Родионова, 6 (ЖК «Ньютон»)
   100% проверенные данные бизнеса.
   ========================================================================== */

const STUDIO_CONFIG = {
  id: "tvoe-prostranstvo-chelyabinsk",
  brand: {
    name: "Твоё пространство красоты",
    subBrand: "by Tatiana Shevarakova",
    shortName: "ТВОЁ ПРОСТРАНСТВО",
    city: "Челябинск",
    rating: "5.0",
    badge: "Хорошее место",
    workingHours: "Ежедневно 09:00 – 20:00",
    workingSub: ""
  },
  contacts: {
    phone: "+7 (912) 790-74-70",
    phoneHref: "tel:+79127907470",
    extraPhones: [],
    address: "пр-т Героя России Е.Н. Родионова, 6",
    addressShort: "пр-т Родионова, 6",
    addressNote: "г. Челябинск, Центральный район, ЖК «Ньютон»",
    vkUrl: "https://vk.com/tvoe_prostranstvo_krasoty",
    whatsappUrl: "",
    telegramUrl: "",
    email: ""
  },
  owner: {
    pin: "1234"
  },
  storageKeys: {
    orders: "tvoe_prostranstvo_chelyabinsk_orders_v1",
    menu: "tvoe_prostranstvo_chelyabinsk_menu_v1",
    bot: "tvoe_prostranstvo_chelyabinsk_bot_v1"
  },
  categories: [
    { id: "all", label: "Все услуги" },
    { id: "coloring", label: "Окрашивание" },
    { id: "hair", label: "Стрижки и уход" },
    { id: "brows", label: "Брови и ресницы" },
    { id: "nails", label: "Ногти и депиляция" }
  ],
  directions: [
    {
      num: "01",
      categoryId: "coloring",
      kicker: "ОКРАШИВАНИЕ ВОЛОС",
      title: "AirTouch, тотал-блонд и выход из тёмного",
      desc: "Сложное окрашивание в технике AirTouch, тотал-блонд, выход из чёрного и тёмного, однотонное окрашивание, контуринг и тонирование.",
      tags: ["AirTouch", "Тотал-блонд", "Выход из чёрного", "Тонирование"],
      priceLabel: "По запросу",
      image: "./assets/images/ritual-color.jpg"
    },
    {
      num: "02",
      categoryId: "hair",
      kicker: "СТРИЖКИ И УХОД",
      title: "Стрижки, укладки, уход и биозавивка",
      desc: "Женские и мужские стрижки, экспресс-уход и многослойное восстановление волос, укладка феном, горячими инструментами и биозавивка.",
      tags: ["Восстановление", "Укладки", "Стрижки", "Биозавивка"],
      priceLabel: "от 700 ₽",
      image: "./assets/images/colorist.jpg"
    },
    {
      num: "03",
      categoryId: "brows",
      kicker: "БРОВИ И РЕСНИЦЫ",
      title: "Архитектура бровей и ламинирование ресниц",
      desc: "Профессиональное оформление и архитектура бровей, а также ламинирование и окрашивание ресниц.",
      tags: ["Архитектура бровей", "Ламинирование ресниц", "Окрашивание"],
      priceLabel: "По запросу",
      image: "./assets/images/tools.jpg"
    },
    {
      num: "04",
      categoryId: "nails",
      kicker: "НОГТИ И ДЕПИЛЯЦИЯ",
      title: "Маникюр, педикюр, шугаринг и ваксинг",
      desc: "Ногтевой сервис — маникюр и педикюр, а также бережная депиляция (шугаринг и ваксинг).",
      tags: ["Маникюр", "Педикюр", "Шугаринг", "Ваксинг"],
      priceLabel: "По запросу",
      image: "./assets/images/manicure.jpg"
    }
  ],
  services: [
    {
      id: "airtouch",
      name: "Сложное окрашивание AirTouch",
      category: "coloring",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "total-blonde",
      name: "Тотал-блонд и выход из чёрного/тёмного",
      category: "coloring",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "single-tone-contouring",
      name: "Однотонное окрашивание, контуринг и тонирование",
      category: "coloring",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "express-care",
      name: "Экспресс-уход и многослойное восстановление волос",
      category: "hair",
      price: 700,
      priceFrom: true,
      available: true
    },
    {
      id: "blowdry-curls",
      name: "Укладка феном и лёгкие локоны",
      category: "hair",
      price: 1000,
      priceFrom: true,
      available: true
    },
    {
      id: "men-haircut",
      name: "Мужская стрижка",
      category: "hair",
      price: 1550,
      priceFrom: true,
      available: true
    },
    {
      id: "hot-tools-styling",
      name: "Укладка волос горячими инструментами",
      category: "hair",
      price: 1800,
      priceFrom: true,
      available: true
    },
    {
      id: "women-haircut",
      name: "Женская стрижка",
      category: "hair",
      price: 2000,
      priceFrom: true,
      available: true
    },
    {
      id: "biowave",
      name: "Биозавивка волос",
      category: "hair",
      price: 5000,
      priceFrom: true,
      available: true
    },
    {
      id: "brows-architecture",
      name: "Архитектура и оформление бровей",
      category: "brows",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "lashes-lamination",
      name: "Ламинирование и окрашивание ресниц",
      category: "brows",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "manicure-pedicure",
      name: "Маникюр и педикюр",
      category: "nails",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "sugaring-waxing",
      name: "Шугаринг и ваксинг",
      category: "nails",
      price: null,
      priceFrom: false,
      available: true
    }
  ],
  legal: {
    privacy: `Политика конфиденциальности студии «Твоё пространство красоты» (г. Челябинск, пр-т Героя России Е.Н. Родионова, 6).

Мы обрабатываем имя, номер телефона и выбранные услуги исключительно для связи с вами и подтверждения записи по телефону +7 (912) 790-74-70.

Данные не передаются третьим лицам и используются только администратором студии.`,
    offer: `Условия записи в студию «Твоё пространство красоты» (г. Челябинск, пр-т Героя России Е.Н. Родионова, 6).

Отправка заявки на сайте является предварительным запросом. Окончательное время визита и точная стоимость процедуры подтверждаются администратором по телефону +7 (912) 790-74-70.

Режим работы: ежедневно с 09:00 до 20:00.`
  }
};

window.STUDIO_CONFIG = STUDIO_CONFIG;
