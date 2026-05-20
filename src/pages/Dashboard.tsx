import { useState, useRef } from "react";
import { useApp, fileToBase64, videoFileToBase64 } from "../context/AppContext";
import { Product } from "../data/products";
import {
  Package,
  ShoppingCart,
  DollarSign,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Eye,
  BarChart3,
  Upload,
  ImageIcon,
  Video,
  Play,
} from "lucide-react";

export default function Dashboard() {
  const { products, setProducts, t, language, formatPrice } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Form state
  const [formNameAr, setFormNameAr] = useState("");
  const [formNameFr, setFormNameFr] = useState("");
  const [formDescAr, setFormDescAr] = useState("");
  const [formDescFr, setFormDescFr] = useState("");
  const [formPriceMAD, setFormPriceMAD] = useState("");
  const [formPriceSAR, setFormPriceSAR] = useState("");
  const [formPriceAED, setFormPriceAED] = useState("");
  const [formPriceKWD, setFormPriceKWD] = useState("");
  const [formColors, setFormColors] = useState<{ name: { ar: string; fr: string }; hex: string }[]>([]);
  const [formSizes, setFormSizes] = useState<{ label: string; available: boolean }[]>([]);
  const [formCategoryAr, setFormCategoryAr] = useState("");
  const [formCategoryFr, setFormCategoryFr] = useState("");
  const [formFeatured, setFormFeatured] = useState(false);
  const [formBestSeller, setFormBestSeller] = useState(false);
  const [formNewArrival, setFormNewArrival] = useState(false);
  const [formMainImage, setFormMainImage] = useState("");
  const [formImages, setFormImages] = useState<string[]>([]);
  const [formVideos, setFormVideos] = useState<string[]>([]);

  const [newColorNameAr, setNewColorNameAr] = useState("");
  const [newColorNameFr, setNewColorNameFr] = useState("");
  const [newColorHex, setNewColorHex] = useState("#000000");
  const [newSizeLabel, setNewSizeLabel] = useState("");

  const mainImageRef = useRef<HTMLInputElement>(null);
  const extraImagesRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);

  const resetForm = () => {
    setFormNameAr(""); setFormNameFr(""); setFormDescAr(""); setFormDescFr("");
    setFormPriceMAD(""); setFormPriceSAR(""); setFormPriceAED(""); setFormPriceKWD(""); setFormColors([]); setFormSizes([]);
    setFormCategoryAr(""); setFormCategoryFr("");
    setFormFeatured(false); setFormBestSeller(false); setFormNewArrival(false);
    setFormMainImage(""); setFormImages([]); setFormVideos([]);
    setEditingProduct(null);
  };

  const openAddModal = () => { resetForm(); setShowModal(true); };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormNameAr(product.name.ar); setFormNameFr(product.name.fr);
    setFormDescAr(product.description.ar); setFormDescFr(product.description.fr);
    setFormPriceMAD(product.price.MAD.toString()); setFormPriceSAR(product.price.SAR.toString());
    setFormPriceAED((product.price.AED || 0).toString()); setFormPriceKWD((product.price.KWD || 0).toString());
    setFormColors([...product.colors]); setFormSizes([...product.sizes]);
    setFormCategoryAr(product.category.ar); setFormCategoryFr(product.category.fr);
    setFormFeatured(product.featured); setFormBestSeller(product.bestSeller); setFormNewArrival(product.newArrival);
    setFormMainImage(product.mainImage || (product.images[0] || ""));
    setFormImages(product.images.slice(product.mainImage ? 0 : 1));
    setFormVideos(product.videos || []);
    setShowModal(true);
  };

  const handleMainImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) { setFormMainImage(await fileToBase64(file)); }
  };

  const handleExtraImages = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImgs: string[] = [];
      for (let i = 0; i < files.length; i++) { newImgs.push(await fileToBase64(files[i])); }
      setFormImages([...formImages, ...newImgs]);
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newVids: string[] = [];
      for (let i = 0; i < Math.min(files.length, 3); i++) {
        const video = files[i];
        if (video.size <= 50 * 1024 * 1024) { // 50MB limit
          newVids.push(await videoFileToBase64(video));
        }
      }
      setFormVideos([...formVideos, ...newVids]);
    }
  };

  const removeExtraImage = (idx: number) => setFormImages(formImages.filter((_, i) => i !== idx));
  const removeVideo = (idx: number) => setFormVideos(formVideos.filter((_, i) => i !== idx));

  const addColor = () => {
    if (newColorNameAr && newColorNameFr && newColorHex) {
      setFormColors([...formColors, { name: { ar: newColorNameAr, fr: newColorNameFr }, hex: newColorHex }]);
      setNewColorNameAr(""); setNewColorNameFr(""); setNewColorHex("#000000");
    }
  };
  const removeColor = (idx: number) => setFormColors(formColors.filter((_, i) => i !== idx));

  const addSize = () => {
    if (newSizeLabel) { setFormSizes([...formSizes, { label: newSizeLabel, available: true }]); setNewSizeLabel(""); }
  };
  const removeSize = (idx: number) => setFormSizes(formSizes.filter((_, i) => i !== idx));

  const saveProduct = () => {
    if (!formNameAr || !formNameFr || !formPriceMAD || !formPriceSAR || !formCategoryAr || !formCategoryFr) return;
    const allImages = formMainImage ? [formMainImage, ...formImages] : [...formImages];
    const newProduct: Product = {
      id: editingProduct?.id || Date.now().toString(),
      name: { ar: formNameAr, fr: formNameFr },
      description: { ar: formDescAr, fr: formDescFr },
      price: { MAD: parseFloat(formPriceMAD) || 0, SAR: parseFloat(formPriceSAR) || 0, AED: parseFloat(formPriceAED) || 0, KWD: parseFloat(formPriceKWD) || 0 },
      colors: formColors, sizes: formSizes,
      mainImage: formMainImage, images: allImages, videos: formVideos,
      category: { ar: formCategoryAr, fr: formCategoryFr },
      featured: formFeatured, bestSeller: formBestSeller, newArrival: formNewArrival,
    };
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === editingProduct.id ? newProduct : p)));
    } else {
      setProducts([...products, newProduct]);
    }
    setShowModal(false); resetForm();
  };

  const deleteProduct = (id: string) => { setProducts(products.filter((p) => p.id !== id)); setDeleteConfirm(null); };

  const totalProducts = products.length;
  const totalValue = products.reduce((acc, p) => acc + p.price.MAD * 10, 0);
  const totalOrders = Math.floor(Math.random() * 100) + 50;

  const stats = [
    { label: t("total_products"), value: totalProducts.toString(), icon: Package, bgLight: "bg-orange-50", textColor: "text-orange-600" },
    { label: t("total_orders"), value: totalOrders.toString(), icon: ShoppingCart, bgLight: "bg-blue-50", textColor: "text-blue-600" },
    { label: t("total_revenue"), value: `${totalValue.toLocaleString()} درهم`, icon: DollarSign, bgLight: "bg-green-50", textColor: "text-green-600" },
    { label: language === "ar" ? "الزوار اليوم" : "Visiteurs", value: (Math.floor(Math.random() * 500) + 100).toString(), icon: Eye, bgLight: "bg-purple-50", textColor: "text-purple-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
          <div>
            <h1 className="text-xl sm:text-3xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3">
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-orange-500" /> {t("dashboard")}
            </h1>
          </div>
          <button onClick={openAddModal} className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl font-medium flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 transition-all text-sm">
            <Plus className="h-5 w-5" /> {t("add_product")}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 mb-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-6 shadow-sm border border-gray-100">
                <div className={`${stat.bgLight} p-2 sm:p-3 rounded-lg sm:rounded-xl w-fit mb-2 sm:mb-4`}><Icon className={`h-4 w-4 sm:h-6 sm:w-6 ${stat.textColor}`} /></div>
                <div className="text-lg sm:text-2xl font-bold text-gray-800">{stat.value}</div>
                <div className="text-[11px] sm:text-sm text-gray-500 mt-0.5">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-gray-100">
            <h2 className="text-base sm:text-lg font-bold text-gray-800 flex items-center gap-2">
              <Package className="h-5 w-5 text-orange-500" /> {t("products_management")}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-start px-3 sm:px-6 py-3 sm:py-4 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase">{t("product_name")}</th>
                  <th className="text-start px-3 sm:px-6 py-3 sm:py-4 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase">{t("product_price")}</th>
                  <th className="text-center px-3 sm:px-6 py-3 sm:py-4 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase">{t("actions")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-orange-50/30 transition-colors">
                    <td className="px-3 sm:px-6 py-3">
                      <div className="flex items-center gap-2 sm:gap-3">
                        {product.mainImage || product.images?.[0] ? (
                          <img src={product.mainImage || product.images[0]} alt="" className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-cover flex-shrink-0" />
                        ) : (
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0"><ImageIcon className="h-4 w-4 text-orange-400" /></div>
                        )}
                        <div>
                          <div className="font-medium text-gray-800 text-xs sm:text-sm truncate max-w-[120px] sm:max-w-none">
                            {language === "ar" ? product.name.ar : product.name.fr}
                          </div>
                          <div className="text-[10px] sm:text-xs text-gray-400 flex items-center gap-1">
                            {language === "ar" ? product.category.ar : product.category.fr}
                            {product.videos?.length ? <span className="text-blue-500">🎬 {product.videos.length}</span> : null}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3">
                      <span className="font-semibold text-orange-500 text-xs sm:text-sm">{formatPrice(product.price)}</span>
                    </td>
                    <td className="px-3 sm:px-6 py-3">
                      <div className="flex items-center justify-center gap-1 sm:gap-2">
                        <button onClick={() => openEditModal(product)} className="p-1.5 sm:p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"><Pencil className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                        {deleteConfirm === product.id ? (
                          <div className="flex items-center gap-1">
                            <button onClick={() => deleteProduct(product.id)} className="p-1.5 bg-red-500 text-white rounded-lg text-[10px] sm:text-xs">{t("yes")}</button>
                            <button onClick={() => setDeleteConfirm(null)} className="p-1.5 bg-gray-200 text-gray-600 rounded-lg text-[10px] sm:text-xs">{t("no")}</button>
                          </div>
                        ) : (
                          <button onClick={() => setDeleteConfirm(product.id)} className="p-1.5 sm:p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"><Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl w-full sm:max-w-2xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-100 sticky top-0 bg-white z-10">
              <h3 className="text-base sm:text-lg font-bold text-gray-800">{editingProduct ? t("edit_product") : t("add_product")}</h3>
              <button onClick={() => { setShowModal(false); resetForm(); }} className="p-1.5 hover:bg-gray-100 rounded-lg"><X className="h-5 w-5 text-gray-500" /></button>
            </div>

            <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
              {/* Main Image */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  {language === "ar" ? "📷 الصورة الرئيسية" : "📷 Image principale"}
                </label>
                <div className="relative border-2 border-dashed border-gray-300 rounded-xl overflow-hidden cursor-pointer hover:border-orange-400 transition-colors" onClick={() => mainImageRef.current?.click()}>
                  {formMainImage ? (
                    <div className="relative group">
                      <img src={formMainImage} alt="Main" className="w-full h-32 sm:h-48 object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Upload className="h-6 sm:h-8 w-6 sm:w-8 text-white" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-6 sm:py-10 text-gray-400">
                      <Upload className="h-8 w-8 mb-1" />
                      <span className="text-xs sm:text-sm">{language === "ar" ? "اضغط لرفع الصورة الرئيسية" : "Cliquez pour ajouter"}</span>
                    </div>
                  )}
                </div>
                <input ref={mainImageRef} type="file" accept="image/*" onChange={handleMainImage} className="hidden" />
              </div>

              {/* Extra Images */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  {language === "ar" ? "🖼️ صور إضافية" : "🖼️ Images supplémentaires"}
                </label>
                <div className="grid grid-cols-5 sm:grid-cols-6 gap-1.5 sm:gap-2 mb-2">
                  {formImages.map((img, idx) => (
                    <div key={idx} className="relative group">
                      <img src={img} alt="" className="w-full h-14 sm:h-20 object-cover rounded-lg border border-gray-200" />
                      <button onClick={() => removeExtraImage(idx)} className="absolute -top-1 -end-1 bg-red-500 text-white rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                        <X className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      </button>
                    </div>
                  ))}
                  <div className="w-full h-14 sm:h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-orange-400 transition-colors" onClick={() => extraImagesRef.current?.click()}>
                    <Plus className="h-4 w-4 sm:h-6 sm:w-6 text-gray-400" />
                  </div>
                </div>
                <input ref={extraImagesRef} type="file" accept="image/*" multiple onChange={handleExtraImages} className="hidden" />
              </div>

              {/* Video Upload */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  {language === "ar" ? "🎬 فيديوهات المنتج" : "🎬 Vidéos du produit"}
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 sm:gap-2 mb-2">
                  {formVideos.map((vid, idx) => (
                    <div key={idx} className="relative group">
                      <div className="w-full h-14 sm:h-20 bg-gray-900 rounded-lg flex items-center justify-center overflow-hidden">
                        <video src={vid} className="w-full h-full object-cover" />
                        <Play className="absolute h-5 w-5 text-white" />
                      </div>
                      <button onClick={() => removeVideo(idx)} className="absolute -top-1 -end-1 bg-red-500 text-white rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                        <X className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      </button>
                    </div>
                  ))}
                  <div className="w-full h-14 sm:h-20 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-orange-400 transition-colors" onClick={() => videoRef.current?.click()}>
                    <Video className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 mb-0.5" />
                    <span className="text-[9px] sm:text-[10px] text-gray-400">{language === "ar" ? "فيديو" : "Vidéo"}</span>
                  </div>
                </div>
                <input ref={videoRef} type="file" accept="video/*" multiple onChange={handleVideoUpload} className="hidden" />
                <p className="text-[10px] sm:text-xs text-gray-400">
                  {language === "ar" ? "يمكنك رفع حتى 3 فيديوهات (حد 50 ميغا لكل فيديو)" : "Jusqu'à 3 vidéos (50 Mo max par vidéo)"}
                </p>
              </div>

              {/* Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">{t("product_name")} (عربي)</label>
                  <input type="text" value={formNameAr} onChange={(e) => setFormNameAr(e.target.value)} className="w-full px-3 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-xs sm:text-sm" dir="rtl" />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">{t("product_name")} (Français)</label>
                  <input type="text" value={formNameFr} onChange={(e) => setFormNameFr(e.target.value)} className="w-full px-3 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-xs sm:text-sm" dir="ltr" />
                </div>
              </div>

              {/* Description */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">{t("product_description")} (عربي)</label>
                  <textarea value={formDescAr} onChange={(e) => setFormDescAr(e.target.value)} rows={2} className="w-full px-3 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-xs sm:text-sm resize-none" dir="rtl" />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">{t("product_description")} (Français)</label>
                  <textarea value={formDescFr} onChange={(e) => setFormDescFr(e.target.value)} rows={2} className="w-full px-3 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-xs sm:text-sm resize-none" dir="ltr" />
                </div>
              </div>

              {/* Price */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">🇲🇦 {t("price")} (MAD)</label>
                  <input type="number" value={formPriceMAD} onChange={(e) => setFormPriceMAD(e.target.value)} className="w-full px-3 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">🇸🇦 {t("price")} (SAR)</label>
                  <input type="number" value={formPriceSAR} onChange={(e) => setFormPriceSAR(e.target.value)} className="w-full px-3 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">🇦🇪 {t("price")} (AED)</label>
                  <input type="number" value={formPriceAED} onChange={(e) => setFormPriceAED(e.target.value)} className="w-full px-3 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">🇰🇼 {t("price")} (KWD)</label>
                  <input type="number" value={formPriceKWD} onChange={(e) => setFormPriceKWD(e.target.value)} className="w-full px-3 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-xs sm:text-sm" />
                </div>
              </div>

              {/* Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">{language === "ar" ? "الفئة" : "Catégorie"} (عربي)</label>
                  <input type="text" value={formCategoryAr} onChange={(e) => setFormCategoryAr(e.target.value)} className="w-full px-3 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-xs sm:text-sm" dir="rtl" />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">{language === "ar" ? "الفئة" : "Catégorie"} (Français)</label>
                  <input type="text" value={formCategoryFr} onChange={(e) => setFormCategoryFr(e.target.value)} className="w-full px-3 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-xs sm:text-sm" dir="ltr" />
                </div>
              </div>

              {/* Colors */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">{t("product_colors")}</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {formColors.map((c, idx) => (
                    <div key={idx} className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg border border-gray-200">
                      <div className="w-3.5 h-3.5 rounded-full border border-gray-300" style={{ backgroundColor: c.hex }} />
                      <span className="text-[10px] sm:text-xs">{language === "ar" ? c.name.ar : c.name.fr}</span>
                      <button onClick={() => removeColor(idx)} className="text-red-400 ms-0.5"><X className="h-2.5 w-2.5" /></button>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-end gap-1.5">
                  <input type="text" placeholder="اللون (عربي)" value={newColorNameAr} onChange={(e) => setNewColorNameAr(e.target.value)} className="flex-1 min-w-[70px] px-2 py-1.5 rounded-lg border border-gray-200 text-[10px] sm:text-xs outline-none focus:ring-1 focus:ring-orange-500" dir="rtl" />
                  <input type="text" placeholder="Couleur (fr)" value={newColorNameFr} onChange={(e) => setNewColorNameFr(e.target.value)} className="flex-1 min-w-[70px] px-2 py-1.5 rounded-lg border border-gray-200 text-[10px] sm:text-xs outline-none focus:ring-1 focus:ring-orange-500" dir="ltr" />
                  <input type="color" value={newColorHex} onChange={(e) => setNewColorHex(e.target.value)} className="w-8 h-8 rounded-lg border border-gray-200 cursor-pointer" />
                  <button onClick={addColor} className="p-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600"><Plus className="h-3.5 w-3.5" /></button>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">{t("product_sizes")}</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {formSizes.map((s, idx) => (
                    <div key={idx} className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg border border-gray-200">
                      <span className="text-[10px] sm:text-xs font-medium">{s.label}</span>
                      <button onClick={() => removeSize(idx)} className="text-red-400"><X className="h-2.5 w-2.5" /></button>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <input type="text" placeholder={language === "ar" ? "المقاس" : "Taille"} value={newSizeLabel} onChange={(e) => setNewSizeLabel(e.target.value)} className="flex-1 px-2 py-1.5 rounded-lg border border-gray-200 text-xs outline-none focus:ring-1 focus:ring-orange-500" />
                  <button onClick={addSize} className="p-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600"><Plus className="h-3.5 w-3.5" /></button>
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-3">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={formFeatured} onChange={(e) => setFormFeatured(e.target.checked)} className="w-3.5 h-3.5 text-orange-500 rounded" />
                  <span className="text-xs text-gray-700">⭐ {language === "ar" ? "مميز" : "Vedette"}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={formBestSeller} onChange={(e) => setFormBestSeller(e.target.checked)} className="w-3.5 h-3.5 text-orange-500 rounded" />
                  <span className="text-xs text-gray-700">🔥 {language === "ar" ? "الأكثر مبيعاً" : "Best seller"}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={formNewArrival} onChange={(e) => setFormNewArrival(e.target.checked)} className="w-3.5 h-3.5 text-orange-500 rounded" />
                  <span className="text-xs text-gray-700">🆕 {language === "ar" ? "وصل حديثاً" : "Nouveauté"}</span>
                </label>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 p-4 sm:p-6 border-t border-gray-100 sticky bottom-0 bg-white">
              <button onClick={() => { setShowModal(false); resetForm(); }} className="px-4 sm:px-6 py-2 sm:py-2.5 bg-gray-100 text-gray-700 rounded-lg sm:rounded-xl font-medium hover:bg-gray-200 text-xs sm:text-sm">{t("cancel")}</button>
              <button onClick={saveProduct} className="px-4 sm:px-6 py-2 sm:py-2.5 bg-orange-500 text-white rounded-lg sm:rounded-xl font-medium hover:bg-orange-600 flex items-center gap-1.5 sm:gap-2 shadow-lg shadow-orange-500/25 text-xs sm:text-sm">
                <Save className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> {t("save")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
