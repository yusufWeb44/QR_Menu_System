import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/CustomerPages/HomePage";
import CategoriesPage from "./pages/CustomerPages/CategoriesPage";
import LanguageSelector from "./components/Customer/LanguageSelector/LanguageSelector";
import "./App.css";
import Splash from "./components/Customer/Splash/Splash";
import { CartProvider } from "./CartContext";
import LoginPage from "./pages/DeveloperPages/LoginPage";
import DashboardPage from "./pages/DeveloperPages/DashboardPage";
import AddRestaurantPage from "./pages/DeveloperPages/AddRestaurantPage";
import CartPage from "./components/Common/Header/cartPage";
import { Home } from "lucide-react";

function App() {
  return (
    <div className="container">
      <CartProvider>
        {" "}
        {/* ← لف الكل عشان البيانات تنتقل بين الصفحات */}
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/language" element={<LanguageSelector />} />
            <Route path="/home" element={<HomePage />} />
            <Route
              path="/category/:categoryId"
              element={<CategoriesPage branchId={1} restaurantId={1} />}
            />
            <Route path="/languageSelector" element={<LanguageSelector />} />
            <Route path="/cartPage" element={<CartPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/add-restaurant" element={<AddRestaurantPage />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </div>
  );
}

export default App;
