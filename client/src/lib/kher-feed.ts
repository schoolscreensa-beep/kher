export type FeedLang = "ar" | "en";

export const feedCategories = {
  ar: ["حلول الأعلاف", "تغذية الدواجن", "المكونات الخام"],
  en: ["Feed Solutions", "Poultry Nutrition", "Raw Ingredients"],
};

export const feedProducts = [
  {
    slug: "feed-solution-01",
    type: "feed" as const,
    category: { ar: "حلول الأعلاف", en: "Feed Solutions" },
    name: { ar: "حل الأعلاف 01", en: "Feed Solution 01" },
    image: "/manus-storage/kher-feed-pellets-stilllife_ed23349d.jpg",
    short: { ar: "عنوان مؤقت لحل أعلاف قابل للتحديث بالمعلومات الرسمية.", en: "A temporary label for a feed solution ready for approved information." },
    detail: { ar: "محتوى تجريبي عام يوضح طريقة عرض حل غذائي للدواجن دون نسب أو تركيبات أو مراحل عمرية غير معتمدة.", en: "Temporary general content showing how a poultry nutrition solution can be presented without unapproved ratios, formulations, or age stages." },
    application: { ar: "استخدام/تطبيق عام — يحدد رسميًا لاحقًا", en: "General application — to be confirmed officially" },
    features: { ar: ["عرض واضح للمعلومة", "قابل للاستبدال بالمواصفات الرسمية", "لغة بصرية طبيعية وصناعية"], en: ["Clear information presentation", "Ready for approved specifications", "Natural and industrial visual language"] },
  },
  {
    slug: "feed-solution-02",
    type: "feed" as const,
    category: { ar: "تغذية الدواجن", en: "Poultry Nutrition" },
    name: { ar: "حل التغذية 02", en: "Nutrition Solution 02" },
    image: "/manus-storage/kher-feed-poultry-nutrition_44dfed7b.jpg",
    short: { ar: "مساحة سردية لتغذية الدواجن ضمن منظومة KHER.", en: "A narrative space for poultry nutrition within the KHER system." },
    detail: { ar: "اتجاه تحريري عام يربط المكون والعناية والتغذية، دون تحويل الصورة إلى دليل على منشأة أو منتج رسمي.", en: "A general editorial direction connecting ingredient, care, and nutrition without presenting the image as evidence of an official facility or product." },
    application: { ar: "تغذية الدواجن — يحدد رسميًا لاحقًا", en: "Poultry nutrition — to be confirmed officially" },
    features: { ar: ["محتوى آمن قابل للتحديث", "لا توجد claims غذائية", "تكوين متسق مع KHER"], en: ["Safe content ready to update", "No nutritional claims", "Consistent with KHER"] },
  },
  {
    slug: "feed-solution-03",
    type: "feed" as const,
    category: { ar: "المكونات الخام", en: "Raw Ingredients" },
    name: { ar: "مكونات الأعلاف 03", en: "Feed Ingredients 03" },
    image: "/manus-storage/kher-feed-production-editorial_54da0019.jpg",
    short: { ar: "مشهد تحريري يفتح مساحة للمكونات وطرق العناية بها.", en: "An editorial frame for ingredients and the care around them." },
    detail: { ar: "صفحة عرض مؤقتة للمكونات الخام وسياق الإنتاج، بلا نسب أو مصادر أو ادعاءات توريد مؤكدة.", en: "A temporary presentation page for raw ingredients and production context, without unverified ratios, sources, or supply claims." },
    application: { ar: "سياق مكونات وإنتاج — يحدد رسميًا لاحقًا", en: "Ingredient and production context — to be confirmed officially" },
    features: { ar: ["تصوير صناعي تحريري", "دون أسماء موردين", "دون ادعاءات منشأة"], en: ["Industrial editorial imagery", "No supplier names", "No facility claims"] },
  },
];

export const feedContent = {
  ar: {
    eyebrow: "قطاع أعلاف الدواجن",
    title: "من العناية تبدأ التغذية.",
    intro: "مساحة متخصصة لتغذية الدواجن داخل منظومة KHER، بلغة واضحة وصورة تحترم المعلومة قبل أن تضيف إليها.",
    cta: "استكشف قطاع الأعلاف",
    categoriesTitle: "ثلاثة مداخل لقصة واحدة.",
    categoriesText: "حلول الأعلاف، تغذية الدواجن، والمكونات الخام — مسارات مؤقتة منظمة لتستقبل المعلومات الرسمية عند اعتمادها.",
    qualityTitle: "جودة تُفهم قبل أن تُقاس.",
    qualityText: "نستخدم لغة عامة حول العناية، الاتساق، الاختيار، والتحكم، دون شهادات أو أرقام غير موثقة.",
    productionTitle: "الإنتاج كمساحة للعناية.",
    productionText: "تكوين بصري يربط المادة بالإيقاع الصناعي، دون ادعاء أن الصورة تمثل منشأة KHER بعينها.",
    whyTitle: "لماذا تهم التغذية؟",
    whyText: "لأن الغذاء الجيد يبدأ من قرارات تسبق المائدة. هذه فكرة سردية عامة، وليست ادعاءً عن تكامل رأسي أو نموذج تشغيل محدد.",
    relatedTitle: "من عالم KHER نفسه.",
    note: "جميع أسماء حلول الأعلاف الحالية مؤقتة وقابلة للاستبدال بالأسماء والمواصفات الرسمية.",
  },
  en: {
    eyebrow: "Poultry feed sector",
    title: "Care begins with nutrition.",
    intro: "A dedicated poultry nutrition space within the KHER system, using clear language and imagery that respects information before adding to it.",
    cta: "Explore poultry feed",
    categoriesTitle: "Three entrances to one story.",
    categoriesText: "Feed solutions, poultry nutrition, and raw ingredients — temporary pathways ready for approved information.",
    qualityTitle: "Quality understood before it is measured.",
    qualityText: "We use general language around care, consistency, selection, and control, without unverified numbers or certifications.",
    productionTitle: "Production as a space for care.",
    productionText: "A visual composition connecting material and industrial rhythm without claiming the image depicts a KHER facility.",
    whyTitle: "Why does nutrition matter?",
    whyText: "Because good food begins with decisions before the table. This is a general narrative idea, not a claim of vertical integration or a specific operating model.",
    relatedTitle: "From the same KHER world.",
    note: "All current feed solution names are temporary and ready to be replaced with official names and specifications.",
  },
} as const;
