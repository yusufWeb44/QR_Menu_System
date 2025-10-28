import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeMenu from './components/Customer/HomeMenu/HomeMenu';
import CategoriesPage from './pages/CustomerPages/CategoriesPage';
import LanguageSelector from './components/Customer/LanguageSelector/LanguageSelector';
import LoginPage from './pages/DeveloperPages/LoginPage';
import './App.css';
import Splash from './components/Customer/Splash/Splash';

function App() {
  return (
    <div className='container'>
      
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/language" element={<LanguageSelector />} />
        <Route path="/homeMenu" element={<HomeMenu />} />
        <Route path="/category/:categoryId" element={<CategoriesPage />} />
        <Route path="/login" element={<LoginPage />} />

        
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
