import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/CustomerPages/HomePage';
import CategoriesPage from './pages/CustomerPages/CategoriesPage';
import LanguageSelector from './components/Customer/LanguageSelector/LanguageSelector';
import MealModal from './components/Customer/MealModal/MealModal';
import './App.css';
import Splash from './components/Customer/Splash/Splash';
import { CartProvider, useCart } from './CartContext';
import LoginPage from './pages/DeveloperPages/LoginPage';
import CartPage from './components/Common/Header/cartPage';
import DashboardPage from './pages/DeveloperPages/DashboardPage';
import AddRestaurantPage from './pages/DeveloperPages/AddRestaurantPage';

function AppContent() {
  const { modalMeal, closeMealModal } = useCart();

  return (
    <>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/language" element={<LanguageSelector />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/categories" element={<CategoriesPage branchId={1} restaurantId={1} />} />
        <Route path="/languageSelector" element={<LanguageSelector />} />
        <Route path="/cartPage" element={<CartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/add-restaurant" element={<AddRestaurantPage />} />
      </Routes>

      {/* المودال هنا */}
      <MealModal
        isOpen={!!modalMeal}
        onClose={closeMealModal}
        meal={modalMeal}
      />
    </>
  );
}

function App() {
  return (
    <div className='container'>
      <CartProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </CartProvider>
    </div>
  );
}

export default App;