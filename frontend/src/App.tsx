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
import EditRestaurantPage from './pages/DeveloperPages/EditRestaurantPage';

function AppContent() {
  const { modalMeal, closeMealModal } = useCart();

  return (
    <>
      <Routes>
        {/* الصفحات العامة */}
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/add-restaurant" element={<AddRestaurantPage />} />
        <Route path="/edit-restaurant/:restaurantId" element={<EditRestaurantPage />} />

        {/* صفحات المطاعم - Slug للمطعم + ID للفرع */}
        <Route path="/r/:restaurantSlug/:branchId" element={<LanguageSelector />} />
        <Route path="/r/:restaurantSlug/:branchId/home" element={<HomePage />} />
        <Route path="/r/:restaurantSlug/:branchId/categories" element={<CategoriesPage/>} />
        <Route path="/r/:restaurantSlug/:branchId/cart" element={<CartPage />} />
      </Routes>

      {/* المودال */}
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