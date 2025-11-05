import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CategoriesPage from './Sections/CustomerPages/CategoryPage/CategoriesPage';
import LanguageSelector from './Sections/CustomerPages/LanguaugePage/LanguageSelector';
import Splash from './Sections/CustomerPages/Components/Splash/Splash';
import { CartProvider } from './CartContext';
import LoginPage from './Sections/DeveloperPages/LoginPage';
import DashboardPage from './Sections/DeveloperPages/DashboardPage';
import AddRestaurantPage from './Sections/DeveloperPages/AddRestaurantPage';
import EditRestaurantPage from './Sections/DeveloperPages/EditRestaurantPage';
import HomePage from './Sections/CustomerPages/HomePage/HomePage';
import CartPage from './Sections/CustomerPages/Components/Common/Header/cartPage';

function AppContent() {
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