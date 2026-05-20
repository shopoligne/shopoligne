import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Lock, User, Eye, EyeOff, Store } from "lucide-react";

export default function Login() {
  const { navigateToPage, language, setIsLoggedIn } = useApp();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (username === "ahmed" && password === "ahmed123") {
        setIsLoggedIn(true);
        navigateToPage("dashboard");
      } else {
        setError(
          language === "ar"
            ? "اسم المستخدم أو كلمة المرور غير صحيحة"
            : "Nom d'utilisateur ou mot de passe incorrect"
        );
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-amber-50 px-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-8 text-center">
            <div className="bg-white/20 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Store className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">
              {language === "ar" ? "لوحة التحكم" : "Tableau de bord"}
            </h1>
            <p className="text-white/70 text-sm mt-1">
              {language === "ar"
                ? "أدخل بيانات الدخول للمتابعة"
                : "Entrez vos identifiants pour continuer"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="p-8 space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-600 text-sm text-center">
                {error}
              </div>
            )}

            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === "ar" ? "اسم المستخدم" : "Nom d'utilisateur"}
              </label>
              <div className="relative">
                <User className="absolute start-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={language === "ar" ? "أدخل اسم المستخدم" : "Entrez le nom d'utilisateur"}
                  className="w-full ps-11 pe-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm transition-all"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === "ar" ? "كلمة المرور" : "Mot de passe"}
              </label>
              <div className="relative">
                <Lock className="absolute start-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={language === "ar" ? "أدخل كلمة المرور" : "Entrez le mot de passe"}
                  className="w-full ps-11 pe-11 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3.5 rounded-xl font-bold text-base shadow-lg shadow-orange-500/25 transition-all hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Lock className="h-5 w-5" />
                  {language === "ar" ? "تسجيل الدخول" : "Se connecter"}
                </>
              )}
            </button>

            {/* Back */}
            <button
              type="button"
              onClick={() => navigateToPage("home")}
              className="w-full text-gray-500 hover:text-orange-500 text-sm py-2 transition-colors"
            >
              {language === "ar" ? "← العودة للمتجر" : "← Retour à la boutique"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
