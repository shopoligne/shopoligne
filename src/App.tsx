import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Dashboard from "./pages/Dashboard";
import SettingsPage from "./pages/Settings";
import Login from "./pages/Login";
import Cart from "./pages/Cart";

function AppContent() {
  const { currentPage, isLoggedIn } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case "home": return <Home />;
      case "product": return <ProductDetail />;
      case "login": return <Login />;
      case "cart": return <Cart />;
      case "dashboard": return isLoggedIn ? <Dashboard /> : <Login />;
      case "settings": return isLoggedIn ? <SettingsPage /> : <Login />;
      default: return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
