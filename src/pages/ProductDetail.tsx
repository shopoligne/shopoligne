import { useState, useRef } from "react";
import { useApp, currencyLabels } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import {
  ArrowRight, ArrowLeft, Check, MessageCircle, Shield,
  Truck, Minus, Plus, ImageIcon, ChevronLeft,
  ChevronRight, Play, Volume2, VolumeX, Video,
  ShoppingCart, Share2, CheckCircle, X, Copy,
} from "lucide-react";
import React from "react";

export default function ProductDetail() {
  const {
    products, selectedProductId, language, formatPrice, t,
    isRTL, navigateToPage, settings, addToCart, currency, getPrice,
  } = useApp();

  const product = products.find((p) => p.id === selectedProductId);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(-1);
  const [quantity, setQuantity] = useState(1);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [videoMuted, setVideoMuted] = useState(true);
  const [, setVideoPlaying] = useState(true);
  const [addedMsg, setAddedMsg] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-500 mb-4">{t("no_products")}</h2>
          <button onClick={() => navigateToPage("home")} className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600">{t("back_to_shop")}</button>
        </div>
      </div>
    );
  }

  const name = language === "ar" ? product.name.ar : product.name.fr;
  const description = language === "ar" ? product.description.ar : product.description.fr;
  const category = language === "ar" ? product.category.ar : product.category.fr;
  const colorName = selectedColor >= 0 && selectedColor < product.colors.length
    ? (language === "ar" ? product.colors[selectedColor].name.ar : product.colors[selectedColor].name.fr) : "";
  const primaryColor = product.colors[0]?.hex || "#F97316";
  const secondaryColor = product.colors[1]?.hex || "#EA580C";

  type MI = { type: "image" | "video"; src: string };
  const mediaList: MI[] = [];
  if (product.mainImage) mediaList.push({ type: "image", src: product.mainImage });
  if (product.images?.length) product.images.forEach((img) => { if (!mediaList.some((m) => m.src === img)) mediaList.push({ type: "image", src: img }); });
  if (product.videos?.length) product.videos.forEach((v) => mediaList.push({ type: "video", src: v }));
  const hasMedia = mediaList.length > 0;
  const currentMedia = hasMedia ? mediaList[activeMediaIndex] : null;
  const nextMedia = () => setActiveMediaIndex((p) => (p + 1) % mediaList.length);
  const prevMedia = () => setActiveMediaIndex((p) => (p - 1 + mediaList.length) % mediaList.length);
  const toggleVideoPlay = () => { if (videoRef.current) { videoRef.current.paused ? (videoRef.current.play(), setVideoPlaying(true)) : (videoRef.current.pause(), setVideoPlaying(false)); } };
  const toggleMute = () => { if (videoRef.current) { videoRef.current.muted = !videoRef.current.muted; setVideoMuted(!videoMuted); } };
  React.useEffect(() => { setVideoPlaying(true); }, [activeMediaIndex]);

  const handleAddToCart = () => {
    addToCart({ productId: product.id, colorIndex: selectedColor, sizeIndex: selectedSize, quantity });
    setAddedMsg(true); setTimeout(() => setAddedMsg(false), 2000);
  };
  const sendWhatsApp = () => {
    const sl = selectedSize >= 0 ? product.sizes[selectedSize]?.label : "";
    const msg = `${t("whatsapp_message")}\n📦 ${name}\n🎨 ${t("color_label")}: ${colorName}\n📏 ${t("size_label")}: ${sl}\n🔢 ${t("qty_label")}: ${quantity}\n💰 ${formatPrice(product.price)}`;
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
  };
  const shareUrl = window.location.href;
  const shareText = `${name} - ${formatPrice(product.price)}`;
  const copyLink = () => { navigator.clipboard.writeText(shareUrl); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  const related = products.filter((p) => p.id !== product.id && (language === "ar" ? p.category.ar === category : p.category.fr === category)).slice(0, 4);
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5">
          <button onClick={() => navigateToPage("home")} className="flex items-center gap-1.5 text-gray-500 hover:text-orange-500 text-xs font-medium">
            <BackArrow className="h-3.5 w-3.5" /> {t("back_to_shop")}
          </button>
        </div>
      </div>

      {/* Toast */}
      {addedMsg && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-green-500 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-sm font-medium">
          <CheckCircle className="h-4.5 w-4.5" /> {t("added_to_cart")}
        </div>
      )}

      {/* Share Modal */}
      {showShare && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50" onClick={() => setShowShare(false)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-sm p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">{t("share_via")}</h3>
              <button onClick={() => setShowShare(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X className="h-5 w-5 text-gray-500" /></button>
            </div>
            <div className="grid grid-cols-4 gap-2 mb-4">
              <button onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(shareText + "\n" + shareUrl)}`, "_blank")} className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-gray-50">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center"><MessageCircle className="h-5 w-5 text-white" /></div>
                <span className="text-[9px] font-medium text-gray-700">{t("share_whatsapp")}</span>
              </button>
              <button onClick={() => window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`, "_blank")} className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-gray-50">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center"><span className="text-white text-sm">✈</span></div>
                <span className="text-[9px] font-medium text-gray-700">{t("share_telegram")}</span>
              </button>
              <button onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, "_blank")} className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-gray-50">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center"><span className="text-white font-bold text-sm">f</span></div>
                <span className="text-[9px] font-medium text-gray-700">{t("share_facebook")}</span>
              </button>
              <button onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, "_blank")} className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-gray-50">
                <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center"><span className="text-white font-bold text-sm">𝕏</span></div>
                <span className="text-[9px] font-medium text-gray-700">{t("share_twitter")}</span>
              </button>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-2">
              <input readOnly value={shareUrl} className="flex-1 bg-transparent text-xs text-gray-600 outline-none truncate px-2" />
              <button onClick={copyLink} className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 ${copied ? "bg-green-500 text-white" : "bg-orange-500 text-white"}`}>
                {copied ? <><CheckCircle className="h-3 w-3" /> {t("link_copied")}</> : <><Copy className="h-3 w-3" /> {t("copy_link")}</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== PRODUCT: Small image on side, description next to it ===== */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-6">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-3 sm:p-5">

          {/* Row: Image LEFT + Info RIGHT - always side by side */}
          <div className="flex gap-3 sm:gap-5">

            {/* === LEFT: Small Image === */}
            <div className="flex-shrink-0 w-[150px] sm:w-[200px] lg:w-[260px]">
              {/* Main image */}
              <div className="relative h-[150px] sm:h-[200px] lg:h-[260px] rounded-lg sm:rounded-xl overflow-hidden bg-gray-900">
                {currentMedia ? (
                  currentMedia.type === "image" ? (
                    <img src={currentMedia.src} alt={name} className="w-full h-full object-contain" />
                  ) : (
                    <div className="relative w-full h-full">
                      <video ref={videoRef} src={currentMedia.src} className="w-full h-full object-contain" autoPlay loop muted={videoMuted} playsInline />
                      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-black/60 rounded-full px-2 py-0.5">
                        <button onClick={toggleVideoPlay} className="text-white"><Play className="h-3 w-3" /></button>
                        <button onClick={toggleMute} className="text-white">{videoMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}</button>
                      </div>
                    </div>
                  )
                ) : (
                  <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${primaryColor}33, ${secondaryColor}55)` }}>
                    <ImageIcon className="h-8 w-8 text-white/30" />
                  </div>
                )}
                {/* Nav arrows */}
                {mediaList.length > 1 && (
                  <>
                    <button onClick={prevMedia} className="absolute start-0.5 top-1/2 -translate-y-1/2 bg-white/80 p-0.5 rounded-full shadow"><ChevronLeft className="h-3 w-3 text-gray-700" /></button>
                    <button onClick={nextMedia} className="absolute end-0.5 top-1/2 -translate-y-1/2 bg-white/80 p-0.5 rounded-full shadow"><ChevronRight className="h-3 w-3 text-gray-700" /></button>
                  </>
                )}
                {/* Badges */}
                <div className="absolute top-1 start-1 flex gap-0.5">
                  {product.featured && <span className="bg-orange-500 text-white text-[8px] px-1 py-px rounded-full">⭐</span>}
                  {product.newArrival && <span className="bg-green-500 text-white text-[8px] px-1 py-px rounded-full">🆕</span>}
                </div>
              </div>

              {/* Thumbnails - small row */}
              {mediaList.length > 1 && (
                <div className="flex gap-1 mt-1.5 overflow-x-auto">
                  {mediaList.map((media, idx) => (
                    <button key={idx} onClick={() => setActiveMediaIndex(idx)}
                      className={`flex-shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded overflow-hidden border transition-all ${idx === activeMediaIndex ? "border-orange-500 shadow" : "border-gray-200 opacity-50"}`}>
                      {media.type === "image" ? <img src={media.src} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gray-800 flex items-center justify-center"><Video className="h-3 w-3 text-white" /></div>}
                    </button>
                  ))}
                </div>
              )}

              {/* Colors - under image */}
              <div className="mt-2.5">
                <p className="text-[11px] font-semibold text-gray-500 mb-1">
                  {t("colors")}{colorName ? `: ${colorName}` : ""}
                </p>
                <div className="flex flex-wrap gap-1">
                  {product.colors.map((color, idx) => (
                    <button key={idx} onClick={() => setSelectedColor(idx)}
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md border-2 transition-all ${selectedColor === idx ? "border-orange-500 shadow-sm scale-110" : "border-gray-200"}`}
                      style={{ backgroundColor: color.hex }}>
                      {selectedColor === idx && <Check className={`h-3 w-3 mx-auto ${color.hex === "#FFFFFF" || color.hex === "#F5F5DC" ? "text-gray-800" : "text-white"}`} />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes - under image */}
              <div className="mt-2">
                <p className="text-[11px] font-semibold text-gray-500 mb-1">{t("sizes")}</p>
                <div className="flex flex-wrap gap-1">
                  {product.sizes.map((size, idx) => (
                    <button key={idx} onClick={() => size.available && setSelectedSize(idx)}
                      className={`px-2 py-1 rounded text-[11px] font-medium transition-all ${!size.available ? "bg-gray-100 text-gray-300 line-through" : selectedSize === idx ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-orange-50"}`}>
                      {size.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* === RIGHT: Description & Actions === */}
            <div className="flex-1 min-w-0 flex flex-col">
              {/* Title + Share */}
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-xs text-orange-500 font-semibold uppercase">{category}</p>
                  <h1 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 leading-tight">{name}</h1>
                </div>
                <button onClick={() => setShowShare(true)} className="bg-gray-100 hover:bg-gray-200 p-1.5 rounded-lg flex-shrink-0 transition-all">
                  <Share2 className="h-3.5 w-3.5 text-gray-600" />
                </button>
              </div>

              {/* Price */}
              <p className="text-xl sm:text-2xl font-extrabold text-orange-500 mb-2">{formatPrice(product.price)}</p>

              {/* Description */}
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-3 line-clamp-4 sm:line-clamp-none">{description}</p>

              {/* Quantity */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[11px] sm:text-sm font-semibold text-gray-600">{t("quantity")}:</span>
                <div className="flex items-center bg-gray-100 rounded-lg">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-gray-200 rounded-s-lg"><Minus className="h-3.5 w-3.5 text-gray-600" /></button>
                  <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:bg-gray-200 rounded-e-lg"><Plus className="h-3.5 w-3.5 text-gray-600" /></button>
                </div>
                <span className="text-xs sm:text-sm font-bold text-orange-500">
                  {getPrice(product.price) * quantity} {currencyLabels[currency].symbol}
                </span>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-1.5 sm:gap-2 mb-3">
                <button onClick={handleAddToCart}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2.5 sm:py-3 rounded-lg font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md shadow-orange-500/20 transition-all active:scale-[0.98]">
                  <ShoppingCart className="h-4 w-4" /> {t("add_to_cart")}
                </button>
                <button onClick={sendWhatsApp}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2.5 sm:py-3 rounded-lg font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md shadow-green-500/20 transition-all active:scale-[0.98]">
                  <MessageCircle className="h-4 w-4" /> {t("order_now")}
                </button>
              </div>

              {/* Features */}
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-1 text-[11px] sm:text-xs text-gray-500">
                  <Truck className="h-4 w-4 text-orange-500" />
                  <span>{language === "ar" ? "توصيل سريع" : "Livraison rapide"}</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] sm:text-xs text-gray-500">
                  <Shield className="h-4 w-4 text-orange-500" />
                  <span>{language === "ar" ? "ضمان الجودة" : "Qualité garantie"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-4 sm:mt-8">
            <h2 className="text-sm sm:text-lg font-bold text-gray-800 mb-2 sm:mb-4">{t("related_products")}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
