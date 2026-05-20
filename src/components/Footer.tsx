import { useApp } from "../context/AppContext";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const { language, settings } = useApp();

  const storeName = language === "ar" ? settings.storeName.ar : settings.storeName.fr;
  const storeDesc = language === "ar" ? settings.storeDescription.ar : settings.storeDescription.fr;

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Store Info */}
          <div>
            <h3 className="text-white font-bold text-base mb-2">{storeName}</h3>
            <p className="text-xs leading-relaxed text-gray-400">{storeDesc}</p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-2">{language === "ar" ? "الفئات" : "Catégories"}</h4>
            <ul className="space-y-1 text-xs">
              <li className="hover:text-orange-400 cursor-pointer">{language === "ar" ? "ملابس رجالية" : "Vêtements homme"}</li>
              <li className="hover:text-orange-400 cursor-pointer">{language === "ar" ? "ملابس نسائية" : "Vêtements femme"}</li>
              <li className="hover:text-orange-400 cursor-pointer">{language === "ar" ? "أحذية" : "Chaussures"}</li>
              <li className="hover:text-orange-400 cursor-pointer">{language === "ar" ? "إكسسوارات" : "Accessoires"}</li>
            </ul>
          </div>

          {/* Service */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-2">{language === "ar" ? "خدمة العملاء" : "Service client"}</h4>
            <ul className="space-y-1 text-xs">
              <li className="hover:text-orange-400 cursor-pointer">{language === "ar" ? "تواصل معنا" : "Contactez-nous"}</li>
              <li className="hover:text-orange-400 cursor-pointer">{language === "ar" ? "الشروط والأحكام" : "Conditions générales"}</li>
              <li className="hover:text-orange-400 cursor-pointer">{language === "ar" ? "سياسة الخصوصية" : "Politique de confidentialité"}</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-2">{language === "ar" ? "تواصل معنا" : "Contact"}</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-orange-400" /><span dir="ltr">{settings.whatsappNumber}</span></li>
              <li className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-orange-400" /><span>contact@store.com</span></li>
              <li className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-orange-400" /><span>{language === "ar" ? "المغرب، الدار البيضاء" : "Maroc, Casablanca"}</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 pt-6 text-center text-[11px] sm:text-xs text-gray-500">
          © {new Date().getFullYear()} {storeName}. {language === "ar" ? "جميع الحقوق محفوظة" : "Tous droits réservés"}.
        </div>
      </div>
    </footer>
  );
}
