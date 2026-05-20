import { useState } from "react";
import { useApp, currencyLabels, CurrencyType } from "../context/AppContext";
import {
  Menu, X, Settings, LayoutDashboard, Home, Globe,
  ChevronDown, LogOut, ShoppingCart,
} from "lucide-react";

export default function Navbar() {
  const {
    language, setLanguage, currency, setCurrency,
    t, isRTL, navigateToPage, currentPage,
    settings, isLoggedIn, setIsLoggedIn,
    logoClickCount, setLogoClickCount, cartCount,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currDropdown, setCurrDropdown] = useState(false);

  const storeName = language === "ar" ? settings.storeName.ar : settings.storeName.fr;

  const handleLogoClick = () => {
    if (isLoggedIn) { navigateToPage("home"); return; }
    const n = logoClickCount + 1;
    setLogoClickCount(n);
    if (n >= 15) { navigateToPage("login"); setLogoClickCount(0); }
    else { navigateToPage("home"); }
  };

  const navItems = [
    { id: "home", label: t("home"), icon: Home },
    ...(isLoggedIn ? [
      { id: "dashboard", label: t("dashboard"), icon: LayoutDashboard },
      { id: "settings", label: t("settings"), icon: Settings },
    ] : []),
  ];

  const currencies: CurrencyType[] = ["MAD", "SAR", "AED", "KWD"];

  return (
    <nav className="bg-gradient-to-r from-orange-500 to-orange-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer select-none" onClick={handleLogoClick}>
            {settings.logo ? (
              <img src={settings.logo} alt="Logo" className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg object-cover bg-white p-0.5" />
            ) : (
              <div className="bg-white rounded-lg p-1.5 sm:p-2">
                <svg className="h-5 w-5 sm:h-6 sm:w-6 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" />
                </svg>
              </div>
            )}
            <span className="text-white font-bold text-sm sm:text-lg hidden sm:block">{storeName}</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.id} onClick={() => navigateToPage(item.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${currentPage === item.id ? "bg-white/20 text-white" : "text-white/80 hover:bg-white/10"}`}>
                  <Icon className="h-4 w-4" /> {item.label}
                </button>
              );
            })}
            {/* Cart */}
            <button onClick={() => navigateToPage("cart")}
              className={`relative flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${currentPage === "cart" ? "bg-white/20 text-white" : "text-white/80 hover:bg-white/10"}`}>
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">{t("cart")}</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -end-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center animate-bounce">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>
            {isLoggedIn && (
              <button onClick={() => { setIsLoggedIn(false); navigateToPage("home"); }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-white/80 hover:bg-red-500/30 transition-all">
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5">
            {/* Language */}
            <button onClick={() => setLanguage(language === "ar" ? "fr" : "ar")}
              className="flex items-center gap-1 bg-white/15 hover:bg-white/25 text-white px-2 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm transition-all">
              <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{language === "ar" ? "العربية" : "Français"}</span>
            </button>

            {/* Currency */}
            <div className="relative">
              <button onClick={() => setCurrDropdown(!currDropdown)}
                className="flex items-center gap-1 bg-white/15 hover:bg-white/25 text-white px-2 sm:px-2.5 py-1.5 rounded-lg text-xs sm:text-sm transition-all">
                <span className="font-bold">{currencyLabels[currency].symbol}</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              {currDropdown && (
                <div className={`absolute top-full mt-1 ${isRTL ? "left-0" : "right-0"} bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50 min-w-[160px]`}>
                  {currencies.map((c) => (
                    <button key={c} onClick={() => { setCurrency(c); setCurrDropdown(false); }}
                      className={`w-full text-right px-3 py-2 text-sm hover:bg-orange-50 flex items-center gap-2 ${currency === c ? "bg-orange-50 text-orange-600 font-medium" : "text-gray-700"}`}>
                      <span>{currencyLabels[c].flag}</span> {currencyLabels[c].symbol} - {language === "ar" ? currencyLabels[c].ar : currencyLabels[c].fr}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Cart */}
            <button onClick={() => navigateToPage("cart")} className="sm:hidden relative bg-white/15 text-white p-1.5 rounded-lg">
              <ShoppingCart className="h-4.5 w-4.5" />
              {cartCount > 0 && <span className="absolute -top-1 -end-1 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{cartCount > 9 ? "9+" : cartCount}</span>}
            </button>

            {/* Mobile Menu */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden bg-white/15 text-white p-1.5 rounded-lg">
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-3 border-t border-white/20 mt-2 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.id} onClick={() => { navigateToPage(item.id); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${currentPage === item.id ? "bg-white/20 text-white" : "text-white/80 hover:bg-white/10"}`}>
                  <Icon className="h-5 w-5" /> {item.label}
                </button>
              );
            })}
            <div className="flex flex-wrap gap-1.5 px-4 mt-2">
              {currencies.map((c) => (
                <button key={c} onClick={() => { setCurrency(c); setMobileMenuOpen(false); }}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium ${currency === c ? "bg-white/25 text-white" : "bg-white/10 text-white/70"}`}>
                  {currencyLabels[c].flag} {currencyLabels[c].symbol}
                </button>
              ))}
            </div>
            {isLoggedIn && (
              <button onClick={() => { setIsLoggedIn(false); navigateToPage("home"); setMobileMenuOpen(false); }}
                className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium text-white/80 hover:bg-red-500/30 mt-2">
                <LogOut className="h-5 w-5" /> {language === "ar" ? "خروج" : "Déconnexion"}
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
