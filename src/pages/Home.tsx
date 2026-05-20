import { useState } from "react";
import { useApp } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import { Search, Sparkles, TrendingUp, Zap, ImageIcon } from "lucide-react";

export default function Home() {
  const { products, t, language, settings } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProducts = products.filter((p) => {
    const name = language === "ar" ? p.name.ar : p.name.fr;
    const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeFilter === "all") return matchesSearch;
    if (activeFilter === "featured") return matchesSearch && p.featured;
    if (activeFilter === "bestseller") return matchesSearch && p.bestSeller;
    if (activeFilter === "new") return matchesSearch && p.newArrival;
    return matchesSearch;
  });

  const filters = [
    { id: "all", label: t("all_products"), icon: Sparkles },
    { id: "featured", label: t("featured_products"), icon: Zap },
    { id: "bestseller", label: t("best_sellers"), icon: TrendingUp },
    { id: "new", label: t("new_arrivals"), icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {settings.heroImage ? (
          <div className="relative">
            <img
              src={settings.heroImage}
              alt="Hero"
              className="w-full h-[55vw] sm:h-[400px] md:h-[480px] object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50" />
            <div className="absolute inset-0 flex items-center justify-center px-4">
              <div className="text-center max-w-3xl w-full">
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-2 sm:mb-3 leading-tight drop-shadow-lg">
                  {t("hero_title")}
                </h1>
                <p className="text-sm sm:text-lg text-white/90 max-w-xl mx-auto mb-4 sm:mb-6 hidden sm:block">
                  {t("hero_subtitle")}
                </p>
                <div className="max-w-lg mx-auto relative">
                  <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder={t("search")}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full ps-9 pe-3 py-2.5 sm:py-3.5 rounded-xl bg-white/95 backdrop-blur-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/30 shadow-xl text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <section className="relative bg-gradient-to-br from-orange-500 via-orange-400 to-amber-400">
            <div className="absolute inset-0">
              <div className="absolute top-10 start-10 w-48 sm:w-72 h-48 sm:h-72 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-10 end-10 w-64 sm:w-96 h-64 sm:h-96 bg-orange-300/20 rounded-full blur-3xl" />
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs sm:text-sm mb-4">
                  <Sparkles className="h-3.5 w-3.5" />
                  {language === "ar" ? "عروض حصرية تصل إلى 50%" : "Offres exclusives jusqu'à 50%"}
                </div>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-2 sm:mb-4 leading-tight">
                  {t("hero_title")}
                </h1>
                <p className="text-sm sm:text-lg text-white/80 max-w-xl mx-auto mb-5 sm:mb-8">
                  {t("hero_subtitle")}
                </p>
                <div className="max-w-md mx-auto relative">
                  <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder={t("search")}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full ps-9 pe-3 py-2.5 sm:py-4 rounded-xl bg-white/95 backdrop-blur-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/30 shadow-xl text-sm"
                  />
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 start-0 end-0">
              <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 30L60 25C120 20 240 10 360 15C480 20 600 35 720 40C840 45 960 35 1080 25C1200 15 1320 10 1380 7L1440 5V60H0V30Z" fill="#F9FAFB" />
              </svg>
            </div>
          </section>
        )}
      </section>

      {/* Filters - compact */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-4 sm:mt-6">
        <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-2 justify-start sm:justify-center scrollbar-hide">
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <button key={filter.id} onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center gap-1.5 px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${activeFilter === filter.id ? "bg-orange-500 text-white shadow-md shadow-orange-500/25" : "bg-white text-gray-600 hover:bg-orange-50 border border-gray-200"}`}>
                <Icon className="h-3.5 w-3.5" /> {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Products Grid - 2 cols on mobile, more on larger */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-10 sm:pb-16">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-1.5 sm:gap-3 lg:gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <ImageIcon className="h-8 w-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-semibold text-gray-500 mb-1">{t("no_products")}</h3>
            <p className="text-sm text-gray-400">{language === "ar" ? "جرب البحث بكلمات أخرى" : "Essayez avec d'autres mots-clés"}</p>
          </div>
        )}
      </section>

      {/* Stats - compact */}
      <section className="bg-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { num: "500+", label: language === "ar" ? "منتج متوفر" : "Produits" },
              { num: "10K+", label: language === "ar" ? "عميل سعيد" : "Clients" },
              { num: "24/7", label: language === "ar" ? "دعم متواصل" : "Support" },
              { num: "50+", label: language === "ar" ? "علامة تجارية" : "Marques" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-xl sm:text-3xl font-extrabold text-orange-500 mb-0.5">{stat.num}</div>
                <div className="text-xs sm:text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
