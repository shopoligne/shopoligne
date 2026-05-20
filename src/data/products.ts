export interface Product {
  id: string;
  name: { ar: string; fr: string };
  description: { ar: string; fr: string };
  price: { MAD: number; SAR: number; AED: number; KWD: number };
  colors: { name: { ar: string; fr: string }; hex: string }[];
  sizes: { label: string; available: boolean }[];
  mainImage?: string;
  images: string[];
  videos?: string[];
  category: { ar: string; fr: string };
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
}

export const defaultProducts: Product[] = [
  {
    id: "1",
    name: { ar: "قميص رجالي كلاسيكي", fr: "Chemise Homme Classique" },
    description: {
      ar: "قميص رجالي أنيق مصنوع من أجود أنواع القطن المصري. يتميز بتصميم كلاسيكي عصري يناسب جميع المناسبات. قماش ناعم ومريح يمنحك إحساساً بالأناقة طوال اليوم.",
      fr: "Chemise homme élégante en coton égyptien de la plus haute qualité. Design classique et moderne adapté à toutes les occasions."
    },
    price: { MAD: 299, SAR: 119, AED: 117, KWD: 9.6 },
    colors: [
      { name: { ar: "أبيض", fr: "Blanc" }, hex: "#FFFFFF" },
      { name: { ar: "أزرق فاتح", fr: "Bleu clair" }, hex: "#87CEEB" },
      { name: { ar: "أسود", fr: "Noir" }, hex: "#1a1a1a" },
      { name: { ar: "وردي", fr: "Rose" }, hex: "#FFB6C1" }
    ],
    sizes: [
      { label: "S", available: true }, { label: "M", available: true },
      { label: "L", available: true }, { label: "XL", available: true },
      { label: "XXL", available: false }
    ],
    images: [],
    category: { ar: "ملابس رجالية", fr: "Vêtements homme" },
    featured: true, bestSeller: true, newArrival: false
  },
  {
    id: "2",
    name: { ar: "فستان أنيق للسهرات", fr: "Robe Élégante de Soirée" },
    description: {
      ar: "فستان أنيق مصمم خصيصاً للسهرات والمناسبات الخاصة. قماش فاخر بألوان مذهلة يمنحك إطلالة ساحرة ولا تُنسى.",
      fr: "Robe élégante conçue spécialement pour les soirées et les occasions spéciales. Tissu luxueux aux couleurs éblouissantes."
    },
    price: { MAD: 899, SAR: 359, AED: 353, KWD: 29 },
    colors: [
      { name: { ar: "أحمر", fr: "Rouge" }, hex: "#DC143C" },
      { name: { ar: "أسود", fr: "Noir" }, hex: "#1a1a1a" },
      { name: { ar: "ذهبي", fr: "Doré" }, hex: "#FFD700" },
      { name: { ar: "أزرق ملكي", fr: "Bleu royal" }, hex: "#4169E1" }
    ],
    sizes: [
      { label: "XS", available: true }, { label: "S", available: true },
      { label: "M", available: true }, { label: "L", available: true },
      { label: "XL", available: true }
    ],
    images: [],
    category: { ar: "ملابس نسائية", fr: "Vêtements femme" },
    featured: true, bestSeller: true, newArrival: true
  },
  {
    id: "3",
    name: { ar: "حذاء رياضي مريح", fr: "Chaussures de Sport Confortables" },
    description: {
      ar: "حذاء رياضي عصري بتصميم مريح يدعم القدم أثناء المشي والجري. نعل مطاطي مقاوم للانزلاق وقماش مسامي.",
      fr: "Chaussures de sport modernes avec un design confortable. Semelle antidérapante et tissu respirant."
    },
    price: { MAD: 549, SAR: 219, AED: 216, KWD: 17.7 },
    colors: [
      { name: { ar: "أبيض", fr: "Blanc" }, hex: "#FFFFFF" },
      { name: { ar: "أسود", fr: "Noir" }, hex: "#1a1a1a" },
      { name: { ar: "رمادي", fr: "Gris" }, hex: "#808080" },
      { name: { ar: "برتقالي", fr: "Orange" }, hex: "#FF8C00" }
    ],
    sizes: [
      { label: "38", available: true }, { label: "39", available: true },
      { label: "40", available: true }, { label: "41", available: true },
      { label: "42", available: true }, { label: "43", available: true },
      { label: "44", available: false }
    ],
    images: [],
    category: { ar: "أحذية", fr: "Chaussures" },
    featured: true, bestSeller: false, newArrival: true
  },
  {
    id: "4",
    name: { ar: "ساعة يد فاخرة", fr: "Montre de Luxe" },
    description: {
      ar: "ساعة يد فاخرة بتصميم كلاسيكي أنيق. إطار من الفولاذ المقاوم للصدأ مع سوار جلدي أصلي. مقاومة للماء حتى 50 متر.",
      fr: "Montre de luxe au design classique élégant. Cadre en acier inoxydable avec bracelet en cuir véritable."
    },
    price: { MAD: 1299, SAR: 519, AED: 511, KWD: 41.9 },
    colors: [
      { name: { ar: "فضي", fr: "Argenté" }, hex: "#C0C0C0" },
      { name: { ar: "ذهبي", fr: "Doré" }, hex: "#FFD700" },
      { name: { ar: "أسود", fr: "Noir" }, hex: "#1a1a1a" }
    ],
    sizes: [
      { label: "S", available: true }, { label: "M", available: true },
      { label: "L", available: true }
    ],
    images: [],
    category: { ar: "إكسسوارات", fr: "Accessoires" },
    featured: true, bestSeller: true, newArrival: false
  },
  {
    id: "5",
    name: { ar: "حقيبة يد نسائية", fr: "Sac à Main Femme" },
    description: {
      ar: "حقيبة يد نسائية أنيقة مصنوعة من الجلد الطبيعي الفاخر. تصميم عملي وأنيق يتسع لجميع مستلزماتك اليومية.",
      fr: "Sac à main femme élégant en cuir naturel de haute qualité. Design pratique et chic."
    },
    price: { MAD: 699, SAR: 279, AED: 275, KWD: 22.5 },
    colors: [
      { name: { ar: "بني", fr: "Marron" }, hex: "#8B4513" },
      { name: { ar: "أسود", fr: "Noir" }, hex: "#1a1a1a" },
      { name: { ar: "أحمر", fr: "Rouge" }, hex: "#DC143C" },
      { name: { ar: "بيج", fr: "Beige" }, hex: "#F5F5DC" }
    ],
    sizes: [
      { label: "S", available: true }, { label: "M", available: true },
      { label: "L", available: false }
    ],
    images: [],
    category: { ar: "حقائب", fr: "Sacs" },
    featured: false, bestSeller: true, newArrival: false
  },
  {
    id: "6",
    name: { ar: "نظارات شمسية عصرية", fr: "Lunettes de Soleil Modernes" },
    description: {
      ar: "نظارات شمسية عصرية بحماية كاملة من أشعة UV. إطار خفيف الوزن ومريح للاستخدام طوال اليوم.",
      fr: "Lunettes de soleil modernes avec protection UV complète. Monture légère et confortable."
    },
    price: { MAD: 349, SAR: 139, AED: 137, KWD: 11.2 },
    colors: [
      { name: { ar: "أسود", fr: "Noir" }, hex: "#1a1a1a" },
      { name: { ar: "بنفسجي", fr: "Violet" }, hex: "#8B008B" },
      { name: { ar: "بني", fr: "Marron" }, hex: "#8B4513" }
    ],
    sizes: [
      { label: "S", available: true }, { label: "M", available: true },
      { label: "L", available: true }
    ],
    images: [],
    category: { ar: "إكسسوارات", fr: "Accessoires" },
    featured: false, bestSeller: false, newArrival: true
  },
  {
    id: "7",
    name: { ar: "جاكيت جلد رجالي", fr: "Veste en Cuir Homme" },
    description: {
      ar: "جاكيت جلد رجالي أصلي بتصميم كلاسيكي أنيق. مصنوع من أجود أنواع الجلد الطبيعي مع بطانة داخلية دافئة.",
      fr: "Veste en cuir véritable pour homme au design classique élégant. Fabriquée à partir du meilleur cuir naturel."
    },
    price: { MAD: 1599, SAR: 639, AED: 629, KWD: 51.5 },
    colors: [
      { name: { ar: "أسود", fr: "Noir" }, hex: "#1a1a1a" },
      { name: { ar: "بني غامق", fr: "Marron foncé" }, hex: "#5C4033" },
      { name: { ar: "كستنائي", fr: "Châtaigne" }, hex: "#954535" }
    ],
    sizes: [
      { label: "S", available: true }, { label: "M", available: true },
      { label: "L", available: true }, { label: "XL", available: true },
      { label: "XXL", available: true }
    ],
    images: [],
    category: { ar: "ملابس رجالية", fr: "Vêtements homme" },
    featured: true, bestSeller: false, newArrival: true
  },
  {
    id: "8",
    name: { ar: "عطر فاخر للجنسين", fr: "Parfum de Luxe Unisexe" },
    description: {
      ar: "عطر فاخر بتركيبة فرنسية استثنائية تجمع بين الأناقة والجاذبية. رائحة تدوم طويلاً مع نقاط عطرية مميزة.",
      fr: "Parfum de luxe avec une composition française exceptionnelle alliant élégance et séduction."
    },
    price: { MAD: 449, SAR: 179, AED: 176, KWD: 14.4 },
    colors: [
      { name: { ar: "ذهبي", fr: "Doré" }, hex: "#FFD700" },
      { name: { ar: "فضي", fr: "Argenté" }, hex: "#C0C0C0" }
    ],
    sizes: [
      { label: "50ml", available: true }, { label: "100ml", available: true },
      { label: "150ml", available: false }
    ],
    images: [],
    category: { ar: "عطور", fr: "Parfums" },
    featured: false, bestSeller: true, newArrival: true
  }
];
