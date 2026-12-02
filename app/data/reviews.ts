import { Lang } from "../types";

type Localized = Record<Lang, string>;

export const reviewsCopy = {
  eyebrow: { ru: "Истории путешественников", en: "Honest Chronicles" },
  travelerCount: { ru: "340+ путешественников", en: "340+ Travelers" },
  title: {
    ru: "Воспоминания о Старом городе и истории, созданные вручную",
    en: "Old City Memories & Handcrafted Stories",
  },
  intro: {
    ru: "Легенды средневековых улочек, ароматный чай в армуду и искренний смех — глазами тех, кто гулял с нами.",
    en: "Legends from medieval alleys, steaming armudu tea, and genuine laughter — told by the travelers who walked with us.",
  },
  rating: "4.98",
  outOf: { ru: "/ 5.0", en: "/ 5.0" },
  verified: { ru: "Проверенные гости", en: "Verified Guests" },
  guarantee: { ru: "Без туристических ловушек", en: "Zero Tourist Traps" },
  filters: [
    { id: "all", label: { ru: "Все истории", en: "All Stories" }, count: 340 },
    { id: "photos-tea", label: { ru: "Фото и чай", en: "Photos & Tea" }, count: 128 },
    { id: "diamond-arm", label: { ru: "«Бриллиантовая рука»", en: "Diamond Arm Fans" }, count: 94 },
    { id: "solo-couples", label: { ru: "Соло и пары", en: "Solo & Couples" }, count: 118 },
  ],
  scrapbookTitle: { ru: "Альбом старых улочек", en: "Scrapbook from the Alleyways" },
  guestSnaps: { ru: "Кадры гостей", en: "Guest Snaps" },
  detailedTitle: { ru: "Подробные истории гостей", en: "Detailed Travel Chronicles" },
  sortLabel: { ru: "Сначала полезные", en: "Sort: Most Helpful" },
  guideReply: { ru: "Ответ гида Raccoon", en: "Raccoon Guide Note" },
  verifiedBooking: { ru: "Бронирование подтверждено", en: "Verified booking" },
  helpful: { ru: "Полезно", en: "Helpful" },
  nationsTitle: { ru: "Международная компания", en: "Global Walking Clan" },
  nationsCount: { ru: "32 страны", en: "32 Nations" },
  nationsIntro: {
    ru: "Самостоятельные путешественники, любители кино и ценители неспешных прогулок со всего мира:",
    en: "Independent wanderers, cinema buffs, and slow explorers from around the world:",
  },
  shareTitle: { ru: "Поделитесь моментом на брусчатке", en: "Share Your Cobblestone Moment" },
  shareText: {
    ru: "Отметьте фото чая или любимого переулка тегом",
    en: "Tag a photo of your tea or favorite alley with",
  },
  instagram: { ru: "Смотреть в Instagram", en: "Browse on Instagram" },
  smallGroups: { ru: "Небольшие группы · до 8 гостей", en: "Small groups · Max 8 guests" },
  bookingTitle: { ru: "Готовы прогуляться с нами?", en: "Ready to walk with us?" },
  checkDates: { ru: "Узнать даты", en: "Check Dates" },
  photos: [
    {
      id: "diamond-arm-street",
      tags: ["photos-tea", "diamond-arm"],
      title: { ru: "Улица Кичик Гала", en: "Kichik Gala Street" },
      alt: {
        ru: "Каменная улица Старого города Баку",
        en: "A stone street in Baku's Old City",
      },
      image: "/images/ali-shamsi.jpg",
      quote: {
        ru: "«Мы остановились прямо здесь, на Кичик Гала! Гид пересказал историю съёмок знаменитой сцены — с такими подробностями, что вся группа смеялась».",
        en: "“We stopped right here on Kichik Gala! Our guide recreated the story behind the famous movie scene with so much backstage detail that the whole group was laughing.”",
      },
      guest: "Elena & Mark",
      location: { ru: "Берлин", en: "Berlin" },
      date: { ru: "14 мая 2024", en: "May 14, 2024" },
    },
    {
      id: "tea-and-samovar",
      tags: ["photos-tea"],
      title: { ru: "Чай в караван-сарае", en: "Tea at the Caravanserai" },
      alt: {
        ru: "Интерьер и традиции старого караван-сарая",
        en: "The interior and traditions of an old caravanserai",
      },
      image: "/images/tours/icheri-sheher/hero.png",
      quote: {
        ru: "«Чай с чабрецом и кардамоном в караван-сарае XV века — настоящее волшебство. И никуда не нужно было спешить».",
        en: "“Thyme tea and cardamom in a 15th-century caravanserai felt like pure magic. There was no rush at all.”",
      },
      guest: "Sarah K.",
      location: { ru: "Лондон", en: "London" },
      date: { ru: "2 июня 2024", en: "June 2, 2024" },
    },
    {
      id: "maiden-tower",
      tags: ["solo-couples"],
      title: { ru: "Переулки у Девичьей башни", en: "Alleys by Maiden Tower" },
      alt: {
        ru: "Каменные арки и балконы Старого города",
        en: "Stone arches and balconies in the Old City",
      },
      image: "/images/tours/icheri-sheher/hero.png",
      quote: {
        ru: "«Гуляли по старинным аркам без спешки и без остановок в сувенирных магазинах. Очень человечный рассказ об истории города».",
        en: "“We wandered through old stone archways without being rushed or led into souvenir shops. The storytelling was thoughtful and human.”",
      },
      guest: "Dmitry V.",
      location: { ru: "Алматы", en: "Almaty" },
      date: { ru: "18 июня 2024", en: "June 18, 2024" },
    },
  ],
  reviews: [
    {
      id: "anna-mikhail",
      tags: ["photos-tea", "solo-couples"],
      initials: "AM",
      name: { ru: "Анна и Михаил 🇷🇺", en: "Anna & Mikhail 🇷🇺" },
      tour: { ru: "Июнь 2024 · Классический Ичери Шехер", en: "June 2024 · Icheri Sheher Classic" },
      title: {
        ru: "«Это была прогулка сквозь время, а не обычная экскурсия».",
        en: "“It felt like an intimate walk through time, not another tourist tour.”",
      },
      text: {
        ru: "Мы бывали на экскурсиях в Стамбуле, Тбилиси и Самарканде, но здесь история звучала по-особенному. Гид знал всех местных котов по именам, рассказывал о ветрах Каспия и показал тихую крышу с видом на Девичью башню.",
        en: "We have taken tours in Istanbul, Tbilisi, and Samarkand, but the storytelling here felt different. Our guide knew the neighborhood cats by name, explained the Caspian winds, and showed us a quiet rooftop overlooking Maiden Tower.",
      },
      reply: {
        ru: "Рады, что вам понравился вид с крыши! Каспийские коты передают привет Москве.",
        en: "So glad you enjoyed the rooftop view! The Caspian cats send their greetings back to Moscow.",
      },
      helpfulCount: 38,
    },
    {
      id: "julien-clara",
      tags: ["photos-tea", "solo-couples"],
      initials: "JC",
      name: { ru: "Жюльен и Клара 🇫🇷", en: "Julien & Clara 🇫🇷" },
      tour: { ru: "Май 2024 · Закат у Девичьей башни", en: "May 2024 · Maiden Tower at Sunset" },
      title: {
        ru: "«Лучшая чайная пауза на всём Южном Кавказе».",
        en: "“The best tea break in the South Caucasus.”",
      },
      text: {
        ru: "Редко встретишь прогулку, где тебя не пытаются завести в сувенирную лавку. Истории о династии Ширваншахов и городские легенды сделали два часа незаметными, а чай с пахлавой после брусчатки был восхитителен.",
        en: "It is rare to find a walk where nobody steers you into souvenir shops. Stories of the Shirvanshah dynasty and local legends made two hours fly by, and tea with baklava was wonderful after the cobblestones.",
      },
      reply: {
        ru: "Спасибо большое, Жюльен! Наш чайный сбор приезжает с горных склонов Шеки.",
        en: "Merci beaucoup, Julien! Our tea blend comes from the mountain slopes of Sheki.",
      },
      helpfulCount: 24,
    },
  ],
  countries: [
    { flag: "🇩🇪", name: { ru: "Германия", en: "Germany" }, count: 78 },
    { flag: "🇬🇧", name: { ru: "Великобритания", en: "United Kingdom" }, count: 64 },
    { flag: "🇰🇿", name: { ru: "Казахстан", en: "Kazakhstan" }, count: 52 },
    { flag: "🇦🇪", name: { ru: "ОАЭ", en: "UAE" }, count: 36 },
    { flag: "🇫🇷", name: { ru: "Франция", en: "France" }, count: 29 },
    { flag: "🇵🇱", name: { ru: "Польша", en: "Poland" }, count: 24 },
    { flag: "🇺🇸", name: { ru: "США", en: "United States" }, count: 21 },
    { flag: "🇮🇹", name: { ru: "Италия", en: "Italy" }, count: 18 },
  ],
} satisfies {
  [key: string]: unknown;
  title: Localized;
};
