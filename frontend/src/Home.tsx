import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

/**
 * Home Component - الصفحة الرئيسية
 * تحتوي على: الهيدر، اللوغو، السلايدر، والتصنيفات
 */
const Home = () => {
  const [cartCount, setCartCount] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  // Categories data
  const categories = [
    { id: 'shawarma', name: 'شاورما', icon: '/assets/icons/icon-shawarma.svg' },
    { id: 'burger', name: 'برغر', icon: '/assets/icons/icon-burger.svg' },
    { id: 'pizza', name: 'بيتزا', icon: '/assets/icons/icon-pizza.svg' },
    { id: 'main-dishes', name: 'أطباق رئيسية', icon: '/assets/icons/icon-main-dish.svg' },
  ];

  // Slider images
  const sliderImages = [
    '/assets/images/slider-1.jpg',
    '/assets/images/slider-2.jpg',
    '/assets/images/slider-3.jpg',
  ];

  return (
    <>
      {/* Header with Action Icons */}
      <header className="main-header">
        <nav className="header-nav">
          <ul className="nav-icons">
            <li className="nav-item">
              <Link to="/info" className="nav-link" aria-label="معلومات المطعم">
                <img src="/assets/icons/info.svg" alt="معلومات" />
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/location" className="nav-link" aria-label="موقع المطعم">
                <img src="/assets/icons/location.svg" alt="موقع" />
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/language" className="nav-link" aria-label="اختيار اللغة">
                <img src="/assets/icons/language.svg" alt="اللغة" />
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/cart" className="nav-link cart-link" aria-label="السلة">
                <img src="/assets/icons/cart.svg" alt="السلة" />
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Restaurant Logo Section */}
        <section className="logo-section">
          <div className="logo-background">
            <img 
              src="/assets/images/banner-food.jpg" 
              alt="" 
              className="background-image" 
            />
          </div>
          <div className="logo-container">
            <img 
              src="/assets/images/logo.png" 
              alt="Hiki Crunch" 
              className="restaurant-logo" 
            />
          </div>
        </section>

        {/* Menu Title */}
        <section className="menu-title-section">
          <h1 className="menu-title">القائمة</h1>
        </section>

        {/* Featured Slider */}
        <section className="featured-slider-section">
          <h2 className="section-title visually-hidden">العروض المميزة</h2>
          <div className="slider-container">
            <div className="slider-wrapper">
              <div className="slider-track">
                {sliderImages.map((image, index) => (
                  <div key={index} className="slider-item">
                    <img 
                      src={image} 
                      alt={`عرض مميز ${index + 1}`} 
                      className="slider-image" 
                    />
                  </div>
                ))}
              </div>
            </div>
            {/* Slider Indicators */}
            <div className="slider-indicators">
              {sliderImages.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${activeSlide === index ? 'active' : ''}`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`الشريحة ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="categories-section">
          <h2 className="section-title">التصنيفات</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <article key={category.id} className="category-card">
                <Link 
                  to={`/category/${category.id}`} 
                  className="category-link"
                >
                  <div className="category-icon">
                    <img src={category.icon} alt="" />
                  </div>
                  <h3 className="category-name">{category.name}</h3>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="main-footer">
        <p className="footer-text">أهلاً وسهلاً</p>
      </footer>
    </>
  );
};

export default Home;