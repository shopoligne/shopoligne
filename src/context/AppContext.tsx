import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translations, Language, TranslationKey } from "../data/translations";
import { Product, defaultProducts } from "../data/products";

export type CurrencyType = "MAD" | "SAR" | "AED" | "KWD";

export interface CartItem {
  productId: string;
  colorIndex: number;
  sizeIndex: number;
  quantity: number;
}

export const currencyLabels: Record<CurrencyType, { ar: string; fr: string; symbol: string; flag: string }> = {
  MAD: { ar: "الدرهم المغربي", fr: "Dirham Marocain", symbol: "درهم", flag: "🇲🇦" },
  SAR: { ar: "الريال السعودي", fr: "Riyal Saoudien", symbol: "ر.س", flag: "🇸🇦" },
  AED: { ar: "الدرهم الإماراتي", fr: "Dirham EAU", symbol: "د.إ", flag: "🇦🇪" },
  KWD: { ar: "الدينار الكويتي", fr: "Dinar Koweïtien", symbol: "د.ك", flag: "🇰🇼" },
};

interface AppSettings {
  storeName: { ar: string; fr: string };
  whatsappNumber: string;
  storeDescription: { ar: string; fr: string };
  enableNotifications: boolean;
  logo: string;
  heroImage: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  currency: CurrencyType;
  setCurrency: (curr: CurrencyType) => void;
  products: Product[];
  setProducts: (products: Product[]) => void;
  settings: AppSettings;
  setSettings: (settings: AppSettings) => void;
  t: (key: TranslationKey) => string;
  isRTL: boolean;
  formatPrice: (price: { MAD: number; SAR: number; AED: number; KWD: number }) => string;
  currentPage: string;
  setCurrentPage: (page: string) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  navigateToProduct: (id: string) => void;
  navigateToPage: (page: string) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
  logoClickCount: number;
  setLogoClickCount: (v: number) => void;
  cart: CartItem[];
  setCart: (items: CartItem[]) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, colorIndex: number, sizeIndex: number) => void;
  updateCartQty: (productId: string, colorIndex: number, sizeIndex: number, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  getPrice: (price: { MAD: number; SAR: number; AED: number; KWD: number }) => number;
}

const defaultSettings: AppSettings = {
  storeName: { ar: "متجر الأناقة", fr: "Boutique Élégance" },
  whatsappNumber: "212600000000",
  storeDescription: {
    ar: "متجر إلكتروني لبيع أفضل المنتجات بأفضل الأسعار",
    fr: "Boutique en ligne pour les meilleurs produits aux meilleurs prix",
  },
  enableNotifications: true, logo: "", heroImage: "",
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const s = localStorage.getItem("language"); return (s as Language) || "ar";
  });
  const [currency, setCurrency] = useState<CurrencyType>(() => {
    const s = localStorage.getItem("currency"); return (s as CurrencyType) || "MAD";
  });
  const [products, setProducts] = useState<Product[]>(() => {
    const s = localStorage.getItem("products"); return s ? JSON.parse(s) : defaultProducts;
  });
  const [settings, setSettings] = useState<AppSettings>(() => {
    const s = localStorage.getItem("appSettings"); return s ? JSON.parse(s) : defaultSettings;
  });
  const [cart, setCart] = useState<CartItem[]>(() => {
    const s = localStorage.getItem("cart"); return s ? JSON.parse(s) : [];
  });
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [logoClickCount, setLogoClickCount] = useState(0);

  const isRTL = language === "ar";
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language, isRTL]);

  useEffect(() => { localStorage.setItem("currency", currency); }, [currency]);
  useEffect(() => { try { localStorage.setItem("products", JSON.stringify(products)); } catch {} }, [products]);
  useEffect(() => { try { localStorage.setItem("appSettings", JSON.stringify(settings)); } catch {} }, [settings]);
  useEffect(() => { try { localStorage.setItem("cart", JSON.stringify(cart)); } catch {} }, [cart]);

  const t = (key: TranslationKey): string => translations[language][key] || key;

  const getPrice = (price: { MAD: number; SAR: number; AED: number; KWD: number }): number => {
    return price[currency] || price.MAD;
  };

  const formatPrice = (price: { MAD: number; SAR: number; AED: number; KWD: number }): string => {
    const val = getPrice(price);
    const sym = currencyLabels[currency].symbol;
    return `${val} ${sym}`;
  };

  const navigateToProduct = (id: string) => { setSelectedProductId(id); setCurrentPage("product"); window.scrollTo(0, 0); };
  const navigateToPage = (page: string) => { setCurrentPage(page); setSelectedProductId(null); window.scrollTo(0, 0); };

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const ex = prev.find((c) => c.productId === item.productId && c.colorIndex === item.colorIndex && c.sizeIndex === item.sizeIndex);
      if (ex) return prev.map((c) => c.productId === item.productId && c.colorIndex === item.colorIndex && c.sizeIndex === item.sizeIndex ? { ...c, quantity: c.quantity + item.quantity } : c);
      return [...prev, item];
    });
  };
  const removeFromCart = (pid: string, ci: number, si: number) => setCart((p) => p.filter((c) => !(c.productId === pid && c.colorIndex === ci && c.sizeIndex === si)));
  const updateCartQty = (pid: string, ci: number, si: number, q: number) => {
    if (q <= 0) { removeFromCart(pid, ci, si); return; }
    setCart((p) => p.map((c) => c.productId === pid && c.colorIndex === ci && c.sizeIndex === si ? { ...c, quantity: q } : c));
  };
  const clearCartAll = () => setCart([]);

  return (
    <AppContext.Provider value={{
      language, setLanguage, currency, setCurrency, products, setProducts,
      settings, setSettings, t, isRTL, formatPrice, getPrice,
      currentPage, setCurrentPage, selectedProductId, setSelectedProductId,
      navigateToProduct, navigateToPage,
      isLoggedIn, setIsLoggedIn, logoClickCount, setLogoClickCount,
      cart, setCart, addToCart, removeFromCart, updateCartQty,
      clearCart: clearCartAll, cartCount,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const c = useContext(AppContext);
  if (!c) throw new Error("useApp must be used within an AppProvider");
  return c;
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const MAX = 800;
        let w = img.width, h = img.height;
        if (w > MAX || h > MAX) { if (w > h) { h = (h * MAX) / w; w = MAX; } else { w = (w * MAX) / h; h = MAX; } }
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d")!.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function videoFileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
