import { useState, useRef } from "react";
import { useApp, fileToBase64 } from "../context/AppContext";
import {
  Settings,
  Store,
  Phone,
  Palette,
  Bell,
  Save,
  CheckCircle,
  Languages,
  Coins,
  Upload,
  ImageIcon,
  Trash2,
} from "lucide-react";

export default function SettingsPage() {
  const { settings, setSettings, t, language, setLanguage, currency, setCurrency } = useApp();
  const [localSettings, setLocalSettings] = useState({ ...settings });
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState("general");

  const logoRef = useRef<HTMLInputElement>(null);
  const heroRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    setSettings(localSettings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await fileToBase64(file);
      setLocalSettings({ ...localSettings, logo: base64 });
    }
  };

  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await fileToBase64(file);
      setLocalSettings({ ...localSettings, heroImage: base64 });
    }
  };

  const removeLogo = () => setLocalSettings({ ...localSettings, logo: "" });
  const removeHero = () => setLocalSettings({ ...localSettings, heroImage: "" });

  const tabs = [
    { id: "general", label: t("general_settings"), icon: Store },
    { id: "appearance", label: t("appearance"), icon: Palette },
    { id: "notifications", label: t("notifications"), icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center gap-3">
            <div className="bg-orange-100 p-2.5 rounded-xl">
              <Settings className="h-7 w-7 text-orange-500" />
            </div>
            {t("settings")}
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            {language === "ar" ? "إدارة إعدادات متجرك الإلكتروني" : "Gérez les paramètres de votre boutique en ligne"}
          </p>
        </div>

        {/* Success Banner */}
        {saved && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span className="text-green-700 font-medium text-sm">{t("saved_successfully")}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25" : "bg-white text-gray-600 hover:bg-orange-50 border border-gray-200"}`}>
                <Icon className="h-4 w-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* General Settings */}
        {activeTab === "general" && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">
            {/* Logo Upload */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-orange-500" />
                {language === "ar" ? "شعار المتجر (Logo)" : "Logo de la boutique"}
              </h3>
              <div className="flex items-start gap-4">
                <div
                  className="relative w-24 h-24 border-2 border-dashed border-gray-300 rounded-2xl overflow-hidden cursor-pointer hover:border-orange-400 transition-colors flex-shrink-0"
                  onClick={() => logoRef.current?.click()}
                >
                  {localSettings.logo ? (
                    <>
                      <img src={localSettings.logo} alt="Logo" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Upload className="h-6 w-6 text-white" />
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                      <Upload className="h-6 w-6 mb-1" />
                      <span className="text-[10px]">{language === "ar" ? "رفع" : "Upload"}</span>
                    </div>
                  )}
                </div>
                <div>
                  <button onClick={() => logoRef.current?.click()} className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors mb-2">
                    {language === "ar" ? "اختر شعار" : "Choisir un logo"}
                  </button>
                  {localSettings.logo && (
                    <button onClick={removeLogo} className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors ms-2">
                      <Trash2 className="h-4 w-4 inline me-1" />
                      {language === "ar" ? "حذف" : "Supprimer"}
                    </button>
                  )}
                  <p className="text-xs text-gray-400 mt-2">
                    {language === "ar" ? "يفضل صورة مربعة بحجم 200×200 بكسل" : "Image carrée recommandée, 200×200 px"}
                  </p>
                </div>
                <input ref={logoRef} type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              </div>
            </div>

            {/* Hero Image Upload */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-orange-500" />
                {language === "ar" ? "صورة البانر الرئيسية" : "Image bannière principale"}
              </h3>
              <div
                className="relative border-2 border-dashed border-gray-300 rounded-2xl overflow-hidden cursor-pointer hover:border-orange-400 transition-colors"
                onClick={() => heroRef.current?.click()}
              >
                {localSettings.heroImage ? (
                  <div className="relative group">
                    <img src={localSettings.heroImage} alt="Hero" className="w-full h-48 object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <Upload className="h-8 w-8 text-white" />
                      <button onClick={(e) => { e.stopPropagation(); removeHero(); }} className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-sm">
                        <Trash2 className="h-4 w-4 inline me-1" />
                        {language === "ar" ? "حذف" : "Supprimer"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                    <Upload className="h-12 w-12 mb-2" />
                    <span className="text-sm">{language === "ar" ? "اضغط لرفع صورة البانر" : "Cliquez pour ajouter l'image bannière"}</span>
                    <span className="text-xs mt-1">{language === "ar" ? "يفضل صورة عريضة 1200×400 بكسل" : "Image large recommandée, 1200×400 px"}</span>
                  </div>
                )}
              </div>
              <input ref={heroRef} type="file" accept="image/*" onChange={handleHeroUpload} className="hidden" />
            </div>

            {/* Store Name */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Store className="h-5 w-5 text-orange-500" /> {t("store_name")}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">العربية</label>
                  <input type="text" value={localSettings.storeName.ar} onChange={(e) => setLocalSettings({ ...localSettings, storeName: { ...localSettings.storeName, ar: e.target.value } })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm" dir="rtl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Français</label>
                  <input type="text" value={localSettings.storeName.fr} onChange={(e) => setLocalSettings({ ...localSettings, storeName: { ...localSettings.storeName, fr: e.target.value } })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm" dir="ltr" />
                </div>
              </div>
            </div>

            {/* Store Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">{t("store_description")}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">العربية</label>
                  <textarea value={localSettings.storeDescription.ar} onChange={(e) => setLocalSettings({ ...localSettings, storeDescription: { ...localSettings.storeDescription, ar: e.target.value } })} rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm resize-none" dir="rtl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Français</label>
                  <textarea value={localSettings.storeDescription.fr} onChange={(e) => setLocalSettings({ ...localSettings, storeDescription: { ...localSettings.storeDescription, fr: e.target.value } })} rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm resize-none" dir="ltr" />
                </div>
              </div>
            </div>

            {/* WhatsApp Number */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Phone className="h-5 w-5 text-green-500" /> {t("whatsapp_number")}
              </h3>
              <input type="text" value={localSettings.whatsappNumber} onChange={(e) => setLocalSettings({ ...localSettings, whatsappNumber: e.target.value })} placeholder={t("whatsapp_placeholder")} className="w-full max-w-md px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm" dir="ltr" />
              <p className="text-xs text-gray-400 mt-2">
                {language === "ar" ? "أدخل رقم الواتساب مع رمز الدولة (بدون +). مثال: 212600000000" : "Entrez le numéro WhatsApp avec l'indicatif pays (sans +). Ex: 212600000000"}
              </p>
            </div>

            {/* Language */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Languages className="h-5 w-5 text-blue-500" /> {t("language")}
              </h3>
              <div className="flex gap-3">
                <button onClick={() => setLanguage("ar")} className={`flex items-center gap-3 px-6 py-3 rounded-xl border-2 transition-all ${language === "ar" ? "border-orange-500 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-600 hover:border-orange-300"}`}>
                  <span className="text-2xl">🇲🇦</span>
                  <div className="text-start"><div className="font-medium text-sm">العربية</div><div className="text-xs opacity-60">Arabic</div></div>
                </button>
                <button onClick={() => setLanguage("fr")} className={`flex items-center gap-3 px-6 py-3 rounded-xl border-2 transition-all ${language === "fr" ? "border-orange-500 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-600 hover:border-orange-300"}`}>
                  <span className="text-2xl">🇫🇷</span>
                  <div className="text-start"><div className="font-medium text-sm">Français</div><div className="text-xs opacity-60">French</div></div>
                </button>
              </div>
            </div>

            {/* Currency */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Coins className="h-5 w-5 text-amber-500" /> {t("currency")}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                <button onClick={() => setCurrency("MAD")} className={`flex items-center gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl border-2 transition-all ${currency === "MAD" ? "border-orange-500 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-600 hover:border-orange-300"}`}>
                  <span className="text-xl sm:text-2xl">🇲🇦</span>
                  <div className="text-start"><div className="font-medium text-xs sm:text-sm">درهم</div><div className="text-[10px] opacity-60">MAD</div></div>
                </button>
                <button onClick={() => setCurrency("SAR")} className={`flex items-center gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl border-2 transition-all ${currency === "SAR" ? "border-orange-500 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-600 hover:border-orange-300"}`}>
                  <span className="text-xl sm:text-2xl">🇸🇦</span>
                  <div className="text-start"><div className="font-medium text-xs sm:text-sm">ريال</div><div className="text-[10px] opacity-60">SAR</div></div>
                </button>
                <button onClick={() => setCurrency("AED")} className={`flex items-center gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl border-2 transition-all ${currency === "AED" ? "border-orange-500 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-600 hover:border-orange-300"}`}>
                  <span className="text-xl sm:text-2xl">🇦🇪</span>
                  <div className="text-start"><div className="font-medium text-xs sm:text-sm">درهم إماراتي</div><div className="text-[10px] opacity-60">AED</div></div>
                </button>
                <button onClick={() => setCurrency("KWD")} className={`flex items-center gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl border-2 transition-all ${currency === "KWD" ? "border-orange-500 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-600 hover:border-orange-300"}`}>
                  <span className="text-xl sm:text-2xl">🇰🇼</span>
                  <div className="text-start"><div className="font-medium text-xs sm:text-sm">دينار كويتي</div><div className="text-[10px] opacity-60">KWD</div></div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Appearance */}
        {activeTab === "appearance" && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Palette className="h-5 w-5 text-orange-500" /> {t("primary_color")}
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: "Orange", hex: "#F97316" },
                  { name: "Red", hex: "#EF4444" },
                  { name: "Blue", hex: "#3B82F6" },
                  { name: "Green", hex: "#22C55E" },
                  { name: "Purple", hex: "#A855F7" },
                  { name: "Pink", hex: "#EC4899" },
                ].map((color) => (
                  <button key={color.hex} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-gray-200 hover:border-gray-400 transition-all" style={{ borderLeftColor: color.hex, borderLeftWidth: "4px" }}>
                    <div className="w-6 h-6 rounded-full shadow-sm" style={{ backgroundColor: color.hex }} />
                    <span className="text-sm text-gray-700">{color.name}</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3">
                {language === "ar" ? "اللون البرتقالي هو اللون الافتراضي للمتجر" : "L'orange est la couleur par défaut de la boutique"}
              </p>
            </div>
          </div>
        )}

        {/* Notifications */}
        {activeTab === "notifications" && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Bell className="h-5 w-5 text-orange-500" /> {t("notifications")}
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <div className="font-medium text-gray-800 text-sm">{t("enable_notifications")}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{language === "ar" ? "استقبال إشعارات عند وجود طلبات جديدة" : "Recevoir des notifications pour les nouvelles commandes"}</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={localSettings.enableNotifications} onChange={(e) => setLocalSettings({ ...localSettings, enableNotifications: e.target.checked })} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500" />
                  </label>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <div className="font-medium text-gray-800 text-sm">{t("order_notification")}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{language === "ar" ? "إرسال إشعار عبر واتساب عند وصول طلب جديد" : "Envoyer une notification WhatsApp pour chaque nouvelle commande"}</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500" />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="mt-6 flex justify-end">
          <button onClick={handleSave} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-medium flex items-center gap-2 shadow-lg shadow-orange-500/25 transition-all hover:shadow-xl text-sm">
            <Save className="h-5 w-5" /> {t("save_changes")}
          </button>
        </div>
      </div>
    </div>
  );
}
