/* =========================================================
   بيانات صفحة عروض جيراننا في اليرموك — دره فلاورد
   ========================================================= */

export const PHONE_DISPLAY = "0598477027";
export const TEL_HREF = "tel:0598477027";
export const STORE_ADDRESS = "طريق الدمام، حي اليرموك، الرياض";
export const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.3335082055664!2d46.78711482407866!3d24.818265846943387!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2eff5df22c1cfb%3A0xd16cea7bd9dbee7d!2z2K_YsdmHINmB2YTYp9mI2LHYrw!5e0!3m2!1sar!2ssa!4v1797641650191!5m2!1sar!2ssa";
export const MAP_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=%D8%AF%D8%B1%D9%87+%D9%81%D9%84%D8%A7%D9%88%D8%B1%D8%AF+%D8%B7%D8%B1%D9%8A%D9%82+%D8%A7%D9%84%D8%AF%D9%85%D8%A7%D9%85+%D8%AD%D9%8A+%D8%A7%D9%84%D9%8A%D8%B1%D9%85%D9%88%D9%83+%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6";

/* =========================================================
   رسالة الواتساب الموحّدة — تُستخدم في جميع أزرار الموقع
   ========================================================= */
export const WA_MESSAGE = `السلام عليكم
اهلا وسهلا دره فلاورد ابغي استفيد من خصم اليرموك لطلب ورد او تنسيق هدية`;

/** رابط الواتساب الموحّد بكود الدولة السعودي */
export const WA_LINK = `https://wa.me/966598477027?text=${encodeURIComponent(
  WA_MESSAGE,
)}`;

export type VideoItem = {
  kind: "video";
  mediaId: string;
  aspect?: string;
  label: string;
  waLabel: string;
};

export type QuoteItem = { kind: "quote"; text: string };

export type SectionBlock = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: (VideoItem | QuoteItem)[];
  dark?: boolean;
};

export const HERO_VIDEO = "jpurqt5puw";

/* ---------- القسم 1: صمّم باقتك ---------- */
export const CUSTOM_VIDEO: VideoItem = {
  kind: "video",
  mediaId: "xukiz851rt",
  label: "تنسيق خاص على ذوقك",
  waLabel: "صمّم باقتك وخذ خصمك عبر واتساب ✨",
};

/* ---------- القسم 2: تجهيزات المناسبات ---------- */
export const EVENTS_SECTION: SectionBlock = {
  id: "events",
  dark: true,
  eyebrow: "تخيّلها.. واترك علينا الإدهاش!",
  title: "صمّم اللي في بالك.. وبتجهّز لصدمة جمال أرقى وأجمل مما تتخيل!",
  subtitle:
    "استقبال مولود، عيد ميلاد، تزيين شقة أو حفلة خاصة؟ أي مشهدٍ يجي في خيالك وتتمناه نفسك نصنعه لك أرقى وأجمل مما تتخيل، وبلمسة فنية تدهش ضيوفك — وبسعر ينافس الكل مع إمكانية الدفع عبر تابي وتمارا!",
  items: [
    {
      kind: "video",
      mediaId: "hnbad97dub",
      label: "تجهيز خاص (1)",
      waLabel: "اطلب عرض سعر بخصم اليرموك (واتساب) 🎉",
    },
    {
      kind: "video",
      mediaId: "3yyy56kjjl",
      label: "تجهيز خاص (2)",
      waLabel: "احجز فكرة مناسبتك وخذ خصمك واتساب ✨",
    },
    {
      kind: "video",
      mediaId: "b48fckyvc9",
      label: "تجهيز خاص (3)",
      waLabel: "تواصل الآن واسأل عن باقة الخصم واتساب 🎁",
    },
  ],
};

/* ---------- القسم 3: باقات الورود الفاخرة ---------- */
export const BOUQUETS_SECTION: SectionBlock = {
  id: "bouquets",
  eyebrow: "تصوير حقيقي من داخل المحل — بدون فلاتر",
  title: "باقاتٌ تفتح النفس.. بفينش فاخر وسعرٍ يسعدك!",
  subtitle:
    "كل فيديو أمامك تصوير حقيقي من داخل دره فلاورد بدون فلاتر — اختر اللي تخطف قلبك واضغط لخصمك الفوري:",
  items: [
    {
      kind: "video",
      mediaId: "vd7nrvoac8",
      label: "باقة (1)",
      waLabel: "اطلبها بخصم اليرموك الآن (واتساب) 🌹",
    },
    {
      kind: "video",
      mediaId: "w1rd978h40",
      label: "باقة (2)",
      waLabel: "اسأل عن سعر الخصم الآن (واتساب) 🎁",
    },
    {
      kind: "quote",
      text: "جمال الهدية يبدأ من اللحظة اللي تمسكها فيها.. وفي دره فلاورد نهتم بأدق تفاصيل التغليف والشريطة عشان ترفع راسك وتفرح قلب اللي تهديها!",
    },
    {
      kind: "video",
      mediaId: "5ikvti86b9",
      label: "باقة (3)",
      waLabel: "احجزها بعرض اليوم عبر واتساب 💐",
    },
    {
      kind: "video",
      mediaId: "t7ehin0i89",
      label: "باقة (4)",
      waLabel: "خذها بخصم المحل الخاص (واتساب) ✨",
    },
    {
      kind: "quote",
      text: "مستعجل؟ نجهزها لك فوراً لتستلمها من المحل بخصم خاص، أو نوصّلها لك خلال 30 دقيقة إلى ساعة ونصف كحد أقصى — ومع تابي وتمارا الدفع صار أسهل!",
    },
    {
      kind: "video",
      mediaId: "h8yjes5v5s",
      label: "باقة (5)",
      waLabel: "استفسر عن خصم هذه الباقة (واتساب) 🎁",
    },
    {
      kind: "video",
      mediaId: "r208n2do3a",
      label: "باقة (6)",
      waLabel: "جهّزها لي بخصم اليوم (واتساب) 🌹",
    },
    {
      kind: "video",
      mediaId: "f8v8vgwvo0",
      label: "باقة (7)",
      waLabel: "اطلبها الآن بسعر الخصم (واتساب) ✨",
    },
  ],
};

/* ---------- القسم 4: فازات المناسبات والزيارات ---------- */
export const VASES_SECTION: SectionBlock = {
  id: "vases",
  eyebrow: "جاهزة خلال دقائق — للزيارات والمستشفيات والتهاني",
  title: "فازات المناسبات والزيارات.. فخامة تبيّض الوجه وبأفضل سعر!",
  subtitle:
    "عندك زيارة مريض، مباركة مولود، أو عزيمة قريبة؟ فازاتنا الجاهزة تجمّلك في ثوانٍ بورد طازج وتنسيق متقن:",
  items: [
    {
      kind: "video",
      mediaId: "uuxr02fc73",
      label: "باقة مناسبات (1)",
      waLabel: "اطلبها بخصم اليرموك (واتساب) 🎁",
    },
    {
      kind: "video",
      mediaId: "ez6ovek0sp",
      label: "باقة مناسبات (2)",
      waLabel: "احجزها لزيارتك بسعر الخصم (واتساب) ✨",
    },
    {
      kind: "quote",
      text: "تقدر تمرّنا المحل وتشوف الورد بعينك وتاخذ خصمك الفوري، أو نرسل لك فيديو للفازة قبل ما تتحرك وتوصلك بأسرع وقت!",
    },
    {
      kind: "video",
      mediaId: "q4qfo6r71z",
      label: "باقة مناسبات (3)",
      waLabel: "اسأل عن عرض هذه الفازة (واتساب) 💐",
    },
    {
      kind: "video",
      mediaId: "ivxdk1eq4e",
      aspect: "0.5590062111801242",
      label: "باقة مناسبات (4)",
      waLabel: "جهّزوها لي بخصم اليوم (واتساب) 🎁",
    },
    {
      kind: "video",
      mediaId: "7f2mstezxa",
      label: "باقة مناسبات (5)",
      waLabel: "احصل على سعر الخصم الآن (واتساب) 🌹",
    },
    {
      kind: "video",
      mediaId: "witk0dzvga",
      label: "باقة مناسبات (6)",
      waLabel: "اطلبها الآن بخصم المحل (واتساب) ✨",
    },
  ],
};

/* ---------- شريط المزايا في الهيرو ---------- */
export const FEATURES = [
  {
    icon: "rocket",
    title: "توصيل فائق السرعة",
    text: "خلال 30 دقيقة إلى ساعة ونصف كحد أقصى 🚀",
  },
  {
    icon: "card",
    title: "قسّطها براحتك",
    text: "متوفر تابي وتمارا على 4 دفعات بدون فوائد 💳",
  },
  {
    icon: "gift",
    title: "خصومات المحل",
    text: "عروض وخصومات خاصة وفورية لزوار المحل في اليرموك 🎁",
  },
] as const;
