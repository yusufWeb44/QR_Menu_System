// frontend/src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Splash from './Sections/CustomerPages/Components/Splash/Splash';
import HomePage from './Sections/CustomerPages/HomePage/HomePage';
import CategoriesPage from './Sections/CustomerPages/CategoryPage/CategoriesPage';
import LanguageSelector from './Sections/CustomerPages/LanguaugePage/LanguageSelector';

import LoginPage from './Sections/DeveloperPages/LoginPage';
import DashboardPage from './Sections/DeveloperPages/DashboardPage';
import AddRestaurantPage from './Sections/DeveloperPages/AddRestaurantPage';
import EditRestaurantPage from './Sections/DeveloperPages/EditRestaurantPage';

import { RestaurantProvider } from './contexts/RestaurantContext';

import { CartProvider } from './contexts/CartContext';
import { CartDrawerProvider } from './contexts/CartDrawerContext';
import CartDrawer from './Sections/CustomerPages/Components/CartDrawer/CartDrawer';
import FloatingCartBar from './Sections/CustomerPages/Components/FloatingCartBar/FloatingCartBar';

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <CartDrawerProvider>
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/add-restaurant" element={<AddRestaurantPage />} />
            <Route path="/edit-restaurant/:restaurantId" element={<EditRestaurantPage />} />

            <Route
              path="/r/:restaurantSlug/:branchId/*"
              element={
                <RestaurantProvider>
                  <FloatingCartBar />
                  <CartDrawer />
                  <Routes>
                    <Route path="" element={<LanguageSelector />} />
                    <Route path="home" element={<HomePage />} />
                    <Route path="categories" element={<CategoriesPage />} />
                  </Routes>
                </RestaurantProvider>
              }
            />
          </Routes>
        </CartDrawerProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;