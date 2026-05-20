import { useState } from "react";
import { useApp, CartItem } from "../context/AppContext";
import { Product } from "../data/products";
import { MessageCircle, ImageIcon, Play, ShoppingCart, CheckCircle } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { language, formatPrice, navigateToProduct, t, addToCart } = useApp();
  const [added, setAdded] = useState(false);

  const name = language === "ar" ? product.name.ar : product.name.fr;
  const primaryColor = product.colors[0]?.hex || "#F97316";
  const secondaryColor = product.colors[1]?.hex || "#EA580C";
  const mainImage = product.mainImage || product.images?.[0] || "";
  const hasVideo = product.videos && product.videos.length > 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const item: CartItem = {
      productId: product.id,
      colorIndex: 0,
      sizeIndex: product.sizes.findIndex((s) => s.available),
      quantity: 1,
    };
    if (item.sizeIndex < 0) item.sizeIndex = 0;
    addToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100 cursor-pointer group relative"
      onClick={() => navigateToProduct(product.id)}
    >
      {/* Added overlay */}
      {added && (
        <div className="absolute inset-0 bg-green-500/80 backdrop-blur-sm z-20 flex items-center justify-center animate-pulse rounded-lg">
          <div className="text-center text-white">
            <CheckCircle className="h-6 w-6 mx-auto mb-0.5" />
            <span className="text-[10px] font-bold">{t("added_to_cart")}</span>
          </div>
        </div>
      )}

      {/* Product Image */}
      <div className="relative h-28 sm:h-36 overflow-hidden">
        {mainImage ? (
          <img src={mainImage} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${primaryColor}33, ${secondaryColor}55)` }}>
            <ImageIcon className="h-8 w-8 text-white/30" />
          </div>
        )}
        {hasVideo && (
          <div className="absolute top-1.5 end-1.5 bg-black/60 text-white rounded-full w-5 h-5 flex items-center justify-center">
            <Play className="h-2.5 w-2.5 fill-white" />
          </div>
        )}
        <div className="absolute top-1 start-1 flex gap-0.5">
          {product.featured && <span className="bg-orange-500 text-white text-[8px] px-1.5 py-px rounded-full">⭐</span>}
          {product.newArrival && <span className="bg-green-500 text-white text-[8px] px-1.5 py-px rounded-full">🆕</span>}
          {product.bestSeller && <span className="bg-blue-500 text-white text-[8px] px-1.5 py-px rounded-full">🔥</span>}
        </div>
        {/* Quick Add */}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-1 end-1 bg-orange-500 hover:bg-orange-600 text-white p-1 rounded-md shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 active:scale-90"
          title={t("add_to_cart")}
        >
          <ShoppingCart className="h-3.5 w-3.5" />
        </button>
        {(product.images?.length || 0) > 1 && (
          <div className="absolute bottom-1 start-1 bg-black/50 text-white text-[8px] px-1 py-px rounded-full">📷 {product.images.length}</div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-2 sm:p-2.5">
        <h3 className="font-semibold text-gray-800 text-[11px] sm:text-xs mb-0.5 truncate leading-tight">{name}</h3>
        <p className="text-[9px] sm:text-[10px] text-gray-400 mb-1 sm:mb-1.5">
          {language === "ar" ? product.category.ar : product.category.fr}
        </p>
        <div className="flex items-center gap-0.5 mb-1 sm:mb-1.5">
          {product.colors.slice(0, 4).map((color, idx) => (
            <div key={idx} className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border border-gray-200" style={{ backgroundColor: color.hex }} />
          ))}
          {product.colors.length > 4 && <span className="text-[8px] text-gray-400">+{product.colors.length - 4}</span>}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm font-bold text-orange-500">{formatPrice(product.price)}</span>
          <button onClick={(e) => { e.stopPropagation(); navigateToProduct(product.id); }}
            className="bg-orange-500 hover:bg-orange-600 text-white p-1.5 rounded-md transition-colors" title={t("order_now")}>
            <MessageCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
