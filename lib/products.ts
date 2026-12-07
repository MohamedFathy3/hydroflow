import type { BrandSlug } from "@/lib/brands";

export type ProductCategory = "هواء مضغوط" | "هيدروليك" | "مكوّنات وتحكم" | "خراطيم ووصلات";

export type Product = {
  slug: string;
  name: string;
  brand?: BrandSlug;
  image?: string;
  gallery?: string[];
  price?: number;
  category: ProductCategory;
  summary: string;
  description: string;
  applications: string[];
  icon: "pressure" | "air" | "hydraulic" | "fitting";
  color: "blue" | "orange" | "teal";
};

export const categories = [
  { name: "هواء مضغوط", english: "Pneumatics", icon: "air" as const, description: "تحضير الهواء، الصمامات والأسطوانات" },
  { name: "هيدروليك", english: "Hydraulics", icon: "hydraulic" as const, description: "قدرة موثوقة للحركة والأحمال" },
  { name: "مكوّنات وتحكم", english: "Control", icon: "pressure" as const, description: "قياس وتنظيم وتحكم في التدفق" },
  { name: "خراطيم ووصلات", english: "Hoses & fittings", icon: "fitting" as const, description: "توصيلات مناسبة لاحتياجك الصناعي" },
];

const productData: Product[] = [
  // Brand links below are a random demo assignment requested by the user, not verified manufacturer data.
  { slug: "air-preparation-unit", name: "وحدة خدمة هواء", brand: "fito", image: "/product/481194786_969509322030888_2710457754460565121_n.jpg", category: "هواء مضغوط", summary: "ترشيح وتنظيم وتزييت الهواء لخطوط التشغيل.", description: "وحدة تحضير هواء تجمع وظائف الترشيح وتنظيم الضغط والتزييت في منظومة واحدة. اختَر المقاس ومعدل التدفق المناسبين بعد مراجعة متطلبات الخط.", applications: ["تجهيز خطوط الهواء", "حماية الصمامات والأسطوانات", "معدات التعبئة والتغليف"], icon: "air", color: "blue" },
  { slug: "pneumatic-cylinder", name: "أسطوانة نيوماتيك", brand: "acl", category: "هواء مضغوط", summary: "حركة خطية لمهام المناولة والتشغيل.", description: "أسطوانة هوائية للاستخدام في تطبيقات الحركة الخطية داخل خطوط الإنتاج. تتحدد الأبعاد ونوع التثبيت والشوط وفقًا لتصميم الماكينة.", applications: ["المناولة والرفع الخفيف", "خطوط التجميع", "ماكينات الإنتاج"], icon: "pressure", color: "teal" },
  { slug: "directional-valve", name: "صمام تحكم اتجاهي", brand: "xcpc", category: "هواء مضغوط", summary: "توجيه تدفق الهواء أو الزيت بحسب التطبيق.", description: "صمامات تحكم اتجاهية لتوجيه وسيط التشغيل والتحكم في حركة العناصر التنفيذية. راجع نوع الوسط والجهد ومقاس المنافذ قبل اختيار التكوين.", applications: ["التحكم في الأسطوانات", "دوائر الهواء المضغوط", "دوائر القدرة الهيدروليكية"], icon: "hydraulic", color: "orange" },
  { slug: "hydraulic-pump", name: "مضخة هيدروليك", brand: "smc", category: "هيدروليك", summary: "مكوّن أساسي لتوليد التدفق في الدائرة.", description: "مضخات هيدروليكية لتغذية الدوائر الصناعية. يعتمد الاختيار على الضغط والتدفق ونوع التركيب والوسط، لذلك يُراجع التطبيق قبل إصدار عرض السعر.", applications: ["وحدات القدرة", "المكابس والمعدات", "ماكينات التشغيل"], icon: "hydraulic", color: "blue" },
  { slug: "pressure-gauge", name: "عدادات قياس الضغط والحرارة", brand: "xcpc", image: "/product/741948267_1365966182385198_737224714926684159_n.jpg", category: "مكوّنات وتحكم", summary: "متابعة ضغط الدائرة بقراءة مباشرة.", description: "عدادات ضغط لمراقبة دوائر الهواء والزيت. يتم تحديد مدى القياس والتوصيلة ونوع الوسط المطلوب حسب مواصفات المنظومة.", applications: ["لوحات التحكم", "وحدات الهيدروليك", "شبكات الهواء"], icon: "pressure", color: "orange" },
  { slug: "hydraulic-hose", name: "خرطوم هيدروليك صناعي", brand: "festo", category: "خراطيم ووصلات", summary: "حلول توصيل مرنة حسب الضغط وطبيعة الخدمة.", description: "خراطيم وتوصيلات للدوائر الصناعية، ويُحدد الاختيار وفق الضغط التشغيلي ودرجة الحرارة ونوع السائل ومقاس الوصلات.", applications: ["توصيل وحدات القدرة", "المعدات المتحركة", "دوائر الزيت الصناعية"], icon: "fitting", color: "teal" },
  { slug: "solenoid-valve", name: "صمام سولينويد للهواء", brand: "camozzi", image: "/product/Serie NA_new.jpg", category: "هواء مضغوط", summary: "تشغيل كهربائي للتحكم في تدفق الهواء.", description: "صمام تشغيل كهربائي لتطبيقات التحكم الهوائي. تختلف تكوينات التشغيل والجهد ومقاسات المنافذ؛ تواصل لتحديد النسخة الملائمة.", applications: ["الأتمتة الصناعية", "التحكم المتتابع", "ماكينات التعبئة"], icon: "air", color: "orange" },
  { slug: "hydraulic-cylinder", name: "أسطوانة هيدروليك", brand: "asco", category: "هيدروليك", summary: "قوة خطية للتطبيقات الصناعية والأحمال.", description: "أسطوانات هيدروليكية تُختار وفق الحمل والشوط وسرعة الحركة وطريقة التثبيت. أرسل مواصفات الماكينة للحصول على توصية مناسبة.", applications: ["المكابس", "معدات المناولة", "ماكينات التشكيل"], icon: "pressure", color: "blue" },
  { slug: "pneumatic-fitting", name: "وصلات نيوماتيك سريعة", brand: "shako", image: "/product/765769647_1390610596587423_314229974262543379_n.jpg", category: "خراطيم ووصلات", summary: "توصيل عملي للأنابيب وخطوط الهواء.", description: "وصلات هوائية للتوصيل بين الأنابيب والمكونات. يرجى تحديد القطر الخارجي للأنبوب ونوع السن والمادة المطلوبة عند الاستفسار.", applications: ["شبكات الهواء", "توصيل الأسطوانات", "لوحات النيوماتيك"], icon: "fitting", color: "teal" },
  { slug: "hydraulic-valve", name: "صمام تحكم هيدروليكي", brand: "tork", category: "هيدروليك", summary: "تنظيم مسار الزيت والتحكم في الدائرة.", description: "صمامات هيدروليكية لتوجيه التدفق أو تنظيمه داخل دوائر القدرة. اختيار الصمام يعتمد على مخطط الدائرة ومعدل التدفق والضغط.", applications: ["دوائر القدرة", "وحدات الهيدروليك", "التحكم في المشغلات"], icon: "hydraulic", color: "orange" },
  { slug: "air-hose", name: "خرطوم هواء صناعي", brand: "mac", category: "خراطيم ووصلات", summary: "توصيل مرن لشبكات الهواء المضغوط.", description: "خراطيم هواء للاستخدام الصناعي، مع خيارات متعددة بحسب الضغط ودرجة الحرارة وطريقة التوصيل.", applications: ["ورش ومصانع", "شبكات الهواء", "معدات التشغيل"], icon: "fitting", color: "blue" },
  { slug: "pneumatic-flow-control", name: "صمام تحكم في تدفق الهواء", brand: "festo", category: "هواء مضغوط", summary: "صمام نيوماتيك بإبرة ضبط ومخرج سريع لتقييد تدفق الهواء.", description: "صمام تحكم في تدفق الهواء، يُستخدم لضبط مرور الهواء في خط نيوماتيك. يُحدد السن والمقاس المناسبان وفق الوصلة والتطبيق.", applications: ["ضبط تدفق الهواء", "خطوط النيوماتيك", "توصيل مكونات الهواء المضغوط"], icon: "air", color: "teal" },
  { slug: "pressure-regulator", name: "فلتر هواء بالمنظم والعداد", brand: "xcpc", image: "/product/772664433_1393513269630489_5373024169623497523_n.jpg", category: "مكوّنات وتحكم", summary: "ضبط ضغط التشغيل بما يناسب التطبيق.", description: "منظمات ضغط لمساعدة الدائرة على العمل ضمن ظروف التشغيل المطلوبة. يتم تحديد المقاس والمدى ونوع الوسط عند مراجعة الطلب.", applications: ["خطوط الهواء", "وحدات الخدمة", "لوحات التحكم"], icon: "pressure", color: "teal" },
  { slug: "pneumatic-fitting-assortment", name: "مجموعة وصلات نيوماتيك متنوعة", image: "/product/481122003_970331068615380_8866095200933423387_n.jpg", category: "خراطيم ووصلات", summary: "تشكيلة وصلات لخطوط الهواء المضغوط.", description: "مجموعة من وصلات الهواء بأشكال متعددة. أرسل المقاس ونوع السن لتحديد القطعة المناسبة.", applications: ["شبكات الهواء", "توصيل المكونات", "الصيانة الصناعية"], icon: "fitting", color: "teal" },
  { slug: "metal-pneumatic-connectors", name: "وصلات نيوماتيك معدنية", image: "/product/481912601_972895508358936_75628187827424801_n.jpg", category: "خراطيم ووصلات", summary: "وصلات معدنية لمكونات الهواء المضغوط.", description: "وصلات بأشكال ومقاسات مختلفة لربط الأنابيب والمكونات الهوائية. يُرجى تأكيد المقاس ونوع التوصيل عند الطلب.", applications: ["خطوط الهواء", "لوحات النيوماتيك", "توصيلات المصانع"], icon: "fitting", color: "blue" },
  { slug: "industrial-pressure-fittings", name: "وصلات ضغط معدنية متنوعة", image: "/product/481970351_972895571692263_84936377735228355_n.jpg", category: "خراطيم ووصلات", summary: "توصيلات معدنية بأشكال متعددة.", description: "مجموعة توصيلات معدنية للاستخدامات الصناعية. يعتمد الاختيار على المقاس ونوع السن والتطبيق.", applications: ["توصيل الأنابيب", "دوائر الهواء", "أعمال الصيانة"], icon: "fitting", color: "orange" },
  { slug: "quick-push-in-connectors", name: "وصلات سريعة وخراطيم نيوماتيك", image: "/product/482020829_972895565025597_7202016799767357104_n.jpg", category: "خراطيم ووصلات", summary: "وصلات سريعة لربط أنابيب الهواء.", description: "وصلات دفع سريعة بأشكال مختلفة لتوصيل أنابيب الهواء. أرسل قطر الأنبوب ومقاس السن لتأكيد الاختيار.", applications: ["شبكات الهواء", "توصيل الأسطوانات", "معدات التشغيل"], icon: "fitting", color: "teal" },
  { slug: "tork-automation-valves", name: "منظم هواء بالعداد", brand: "tork", image: "/product/482250153_976355044679649_1307431460585082732_n.jpg", category: "مكوّنات وتحكم", summary: "مجموعة صمامات ومشغلات للتطبيقات الصناعية.", description: "تشكيلة صمامات ومشغلات من TORK. تُراجع المواصفات والمقاسات المطلوبة قبل تأكيد الطلب.", applications: ["التحكم في الصمامات", "أنظمة الأتمتة", "التطبيقات الصناعية"], icon: "hydraulic", color: "blue" },
  { slug: "industrial-air-filters", name: "مشغل هواء ( اكتويتر)", image: "/product/581189792_1172361221745696_2751766007137560655_n.jpg", category: "هواء مضغوط", summary: "فلاتر لمعالجة الهواء في التطبيقات الصناعية.", description: "فلاتر هواء صناعية بأحجام مختلفة. يُحدد النوع المناسب حسب معدل التدفق ومتطلبات جودة الهواء.", applications: ["معالجة الهواء المضغوط", "حماية المعدات", "خطوط الإنتاج"], icon: "air", color: "blue" },
  { slug: "air-pressure-regulator-gauge", name: "فلتر خط اتوماتيك درين", image: "/product/482250153_976355044679649_1307431460585082732_n.jpg", category: "مكوّنات وتحكم", summary: "تنظيم ضغط الهواء ومتابعته بالعداد.", description: "فلتر خط اتوماتيك درين للمتابعة أثناء التشغيل. يُحدد مدى الضغط ومقاس التوصيل وفق احتياج التطبيق.", applications: ["خطوط الهواء", "وحدات الخدمة", "لوحات التحكم"], icon: "pressure", color: "teal" },
  { slug: "tork-pneumatic-actuators", name: "مشغلات وصمامات TORK", brand: "tork", image: "/product/762916530_1390622193252930_8403839122561997852_n.jpg", category: "مكوّنات وتحكم", summary: "مشغلات هوائية وصمامات للتطبيقات الصناعية.", description: "مجموعة مشغلات وصمامات من TORK. يُرجى تحديد نوع الصمام والمقاس ومتطلبات التشغيل عند الطلب.", applications: ["أتمتة الصمامات", "التحكم الصناعي", "خطوط الإنتاج"], icon: "hydraulic", color: "blue" },
  { slug: "pneumatic-regulator-gauge", name: "منظم هواء بقاعدة تثبيت", image: "/product/765769863_1393266386321844_5344658107665525490_n.jpg", category: "مكوّنات وتحكم", summary: "منظم ضغط نيوماتيك مزود بعداد.", description: "منظم ضغط هواء بقاعدة تثبيت وعداد لمراقبة الضغط. يُراجع مدى القياس ومقاس المنافذ حسب التطبيق.", applications: ["خطوط النيوماتيك", "معدات الهواء", "لوحات التشغيل"], icon: "pressure", color: "teal" },
  { slug: "air-filter-regulator-combination", name: "وحدة فلتر ومنظم ضغط", image: "/product/768247461_1393261086322374_5406175518701220493_n.jpg", category: "هواء مضغوط", summary: "وحدة ترشيح وتنظيم للهواء المضغوط.", description: "وحدة تجمع ترشيح الهواء وتنظيم ضغطه. يُحدد المقاس ومعدل التدفق المطلوبان قبل الطلب.", applications: ["تجهيز الهواء", "خطوط الإنتاج", "حماية المكونات الهوائية"], icon: "air", color: "blue" },
  { slug: "air-regulator-with-gauge", name: "منظم ضغط هواء بعداد", image: "/product/768361277_1393289576319525_3041957876830454150_n.jpg", category: "مكوّنات وتحكم", summary: "منظم ضغط لمراقبة وضبط الهواء.", description: "فلتر خط اتوماتيك درين. يُحدد مدى الضغط ومقاس التوصيل المطلوبان حسب التطبيق.", applications: ["خطوط الهواء", "وحدات الخدمة", "لوحات التحكم"], icon: "pressure", color: "teal" },
  { slug: "dual-air-service-unit", name: "وحدة خدمة هواء مزدوجة", image: "/product/768372601_1393280512987098_7922844615599933075_n.jpg", category: "هواء مضغوط", summary: "وحدة مزدوجة لمعالجة وتنظيم الهواء.", description: "وحدة خدمة هواء مزدوجة للترشيح وتنظيم الضغط. يُرجى تحديد مقاس التوصيل ومعدل التدفق المطلوب.", applications: ["خطوط الهواء", "معدات المصانع", "وحدات النيوماتيك"], icon: "air", color: "blue" },
  { slug: "compact-air-regulator", name: "بلف هواء يدوي", image: "/product/768398691_1392640323051117_3894969435124404197_n.jpg", category: "هواء مضغوط", summary: "تحكم يدوي مباشر في تدفق الهواء المضغوط.", description: "بلف هواء يدوي للتحكم في مرور الهواء داخل دوائر النيوماتيك. يُحدد عدد المنافذ ومقاس التوصيل حسب التطبيق.", applications: ["دوائر الهواء", "معدات التشغيل", "لوحات التحكم"], icon: "air", color: "teal" },
  { slug: "pneumatic-fitting-collection", name: "تشكيلة وصلات نيوماتيك", image: "/product/images (1).jpg", category: "خراطيم ووصلات", summary: "وصلات نيوماتيك متعددة للاستخدام الصناعي.", description: "تشكيلة وصلات بأشكال مختلفة لخطوط الهواء. حدّد شكل الوصلة وقطر الأنبوب ونوع السن عند الطلب.", applications: ["توصيل الأنابيب", "شبكات الهواء", "الصيانة الصناعية"], icon: "fitting", color: "teal" },
];

export const products: Product[] = productData
  .map((product) => ({ ...product, price: 2000 }))
  .filter((product) => Boolean(product.image));

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
