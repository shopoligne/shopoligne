import { useApp, CartItem } from "../context/AppContext";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
  X,
} from "lucide-react";

export default function Cart() {
  const {
    cart, products, language, formatPrice, t, isRTL,
    navigateToPage, navigateToProduct, settings,
    removeFromCart, updateCartQty, clearCart, currency, cartCount, getPrice,
  } = useApp();

  const getProduct = (id: string) => products.find((p) => p.id === id);

  const getItemTotal = (item: CartItem) => {
    const p = getProduct(item.productId);
    if (!p) return 0;
    return getPrice(p.price) * item.quantity;
  };

  const cartTotal = cart.reduce((sum, item) => sum + getItemTotal(item), 0);

  const sendCartWhatsApp = () => {
    let msg = t("whatsapp_cart_message") + "\n\n";
    cart.forEach((item, idx) => {
      const p = getProduct(item.productId);
      if (!p) return;
      const name = language === "ar" ? p.name.ar : p.name.fr;
      const colorName = item.colorIndex >= 0 && item.colorIndex < p.colors.length
        ? (language === "ar" ? p.colors[item.colorIndex].name.ar : p.colors[item.colorIndex].name.fr) : "-";
      const sizeLabel = item.sizeIndex >= 0 && item.sizeIndex < p.sizes.length
        ? p.sizes[item.sizeIndex].label : "-";
      msg += `${idx + 1}. 📦 ${name}\n   🎨 ${t("color_label")}: ${colorName} | 📏 ${t("size_label")}: ${sizeLabel} | 🔢 ${t("qty_label")}: ${item.quantity}\n   💰 ${formatPrice(p.price)} × ${item.quantity}\n\n`;
    });
    const currLabel = currency === "MAD" ? "درهم" : "ريال";
    msg += `${"─".repeat(20)}\n💰 ${t("total")}: ${cartTotal} ${currLabel}`;
    const url = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center">
          <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="h-12 w-12 text-orange-300" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-700 mb-2">{t("cart_empty")}</h2>
          <p className="text-sm text-gray-400 mb-6 max-w-xs mx-auto">{t("cart_empty_desc")}</p>
          <button
            onClick={() => navigateToPage("home")}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-medium flex items-center gap-2 mx-auto shadow-lg shadow-orange-500/25 transition-all"
          >
            <ShoppingBag className="h-5 w-5" /> {t("continue_shopping")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-14 sm:top-16 z-40">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 py-3 flex items-center justify-between">
          <button onClick={() => navigateToPage("home")} className="flex items-center gap-1.5 text-gray-500 hover:text-orange-500 transition-colors text-xs sm:text-sm">
            <BackArrow className="h-3.5 w-3.5" /> {t("back_to_shop")}
          </button>
          <h1 className="text-base sm:text-lg font-bold text-gray-800 flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-orange-500" /> {t("my_cart")}
            <span className="text-xs font-normal text-gray-400">({cartCount} {t("cart_items_count")})</span>
          </h1>
          <button onClick={clearCart} className="text-xs text-red-500 hover:text-red-700 font-medium flex items-center gap-1">
            <Trash2 className="h-3.5 w-3.5" /> {t("clear_cart")}
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-3 sm:px-6 mt-4">
        <div className="space-y-2.5 sm:space-y-3">
          {cart.map((item) => {
            const product = getProduct(item.productId);
            if (!product) return null;
            const name = language === "ar" ? product.name.ar : product.name.fr;
            const colorName = item.colorIndex >= 0 && item.colorIndex < product.colors.length
              ? (language === "ar" ? product.colors[item.colorIndex].name.ar : product.colors[item.colorIndex].name.fr) : "";
            const sizeLabel = item.sizeIndex >= 0 && item.sizeIndex < product.sizes.length
              ? product.sizes[item.sizeIndex].label : "";
            const colorHex = item.colorIndex >= 0 && item.colorIndex < product.colors.length
              ? product.colors[item.colorIndex].hex : "";
            const mainImage = product.mainImage || product.images?.[0] || "";

            return (
              <div key={`${item.productId}-${item.colorIndex}-${item.sizeIndex}`}
                className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm border border-gray-100 flex gap-3">
                {/* Image */}
                <div
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 cursor-pointer"
                  onClick={() => navigateToProduct(item.productId)}
                >
                  {mainImage ? (
                    <img src={mainImage} alt={name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-orange-50">
                      <ShoppingBag className="h-8 w-8 text-orange-300" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3
                        className="font-semibold text-gray-800 text-sm truncate cursor-pointer hover:text-orange-500 transition-colors"
                        onClick={() => navigateToProduct(item.productId)}
                      >
                        {name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        {colorName && (
                          <span className="flex items-center gap-1 text-[11px] text-gray-500">
                            <span className="w-3.5 h-3.5 rounded-full border border-gray-200 inline-block" style={{ backgroundColor: colorHex }} />
                            {colorName}
                          </span>
                        )}
                        {sizeLabel && (
                          <span className="text-[11px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                            {sizeLabel}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.productId, item.colorIndex, item.sizeIndex)}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Price & Quantity */}
                  <div className="flex items-center justify-between mt-2 sm:mt-3">
                    <span className="text-sm sm:text-base font-bold text-orange-500">
                      {formatPrice(product.price)}
                    </span>
                    <div className="flex items-center gap-0.5 bg-gray-100 rounded-lg">
                      <button
                        onClick={() => updateCartQty(item.productId, item.colorIndex, item.sizeIndex, item.quantity - 1)}
                        className="p-1.5 sm:p-2 hover:bg-gray-200 rounded-s-lg transition-colors"
                      >
                        <Minus className="h-3.5 w-3.5 text-gray-600" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-gray-800">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQty(item.productId, item.colorIndex, item.sizeIndex, item.quantity + 1)}
                        className="p-1.5 sm:p-2 hover:bg-gray-200 rounded-e-lg transition-colors"
                      >
                        <Plus className="h-3.5 w-3.5 text-gray-600" />
                      </button>
                    </div>
                  </div>

                  {/* Item Total */}
                  <div className="text-[11px] text-gray-400 mt-1 text-end">
                    {t("total")}: <span className="font-semibold text-gray-600">{getItemTotal(item)} {currency === "MAD" ? "درهم" : "ريال"}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Cart Summary */}
        <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 mt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-600">{t("subtotal")}</span>
            <span className="text-sm font-semibold text-gray-800">{cart.length} {t("cart_items_count")}</span>
          </div>
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
            <span className="text-base sm:text-lg font-bold text-gray-800">{t("total")}</span>
            <span className="text-xl sm:text-2xl font-extrabold text-orange-500">{cartTotal} {currency === "MAD" ? "درهم" : "ريال"}</span>
          </div>

          {/* Checkout */}
          <button
            onClick={sendCartWhatsApp}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-green-500/25 transition-all active:scale-[0.98]"
          >
            <MessageCircle className="h-5 w-5" /> {t("checkout_whatsapp")}
          </button>

          <button
            onClick={() => navigateToPage("home")}
            className="w-full mt-2 text-gray-500 hover:text-orange-500 text-sm py-2 flex items-center justify-center gap-1.5 transition-colors"
          >
            <ShoppingBag className="h-4 w-4" /> {t("continue_shopping")}
          </button>
        </div>
      </div>
    </div>
  );
}
