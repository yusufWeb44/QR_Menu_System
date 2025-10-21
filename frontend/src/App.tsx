import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeMenu from './components/Customer/HomeMenu/HomeMenu';
import Category from './Category';
import LanguageSelector from './components/Customer/LanguageSelector/LanguageSelector';
import './App.css';
import Splash from './components/Customer/Splash/Splash';

function App() {
  return (
    <div className='container'>
      
    <BrowserRouter>
      <Routes>

        {/* أول صفحة تظهر */}
        <Route path="/" element={<Splash />} />

        {/* صفحة اختيار اللغة */}
        <Route path="/language" element={<LanguageSelector />} />

        {/* الصفحة الرئيسية */}
        <Route path="/homeMenu" element={<HomeMenu />} />

        {/* صفحة التصنيفات */}
        <Route path="/category/:categoryId" element={<Category />} />
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
