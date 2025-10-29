import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeMenu from './components/Customer/HomeMenu/HomeMenu';
import CategoriesPage from './pages/CustomerPages/CategoriesPage';
import LanguageSelector from './components/Customer/LanguageSelector/LanguageSelector';
import LoginPage from './pages/DeveloperPages/LoginPage';
import './App.css';
import Splash from './components/Customer/Splash/Splash';
import { CartProvider } from './CartContext';
import CartPage from './components/Common/Header/cartPage';

function App() {
  return (
    <div className='container'>
      <CartProvider> {/* ← لف الكل عشان البيانات تنتقل بين الصفحات */}
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/language" element={<LanguageSelector />} />
            <Route path="/homeMenu" element={<HomeMenu />} />
            <Route path="/category/:categoryId" element={<Category />} />
            <Route path="/languageSelector" element={<LanguageSelector />} />
            <Route path="/cartPage" element={<CartPage />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </div>
  );
}

export default App;
