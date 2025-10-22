import { useState } from 'react';
import { Link } from 'react-router-dom';
import burgerImage from '../../../assets/images/burger.jpeg';

const Home = () => {
  const [cartCount, setCartCount] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const categories = [
    { id: 'shawarma', name: 'شاورما', icon: burgerImage },
    { id: 'burger', name: 'برغر', icon:  burgerImage},
    { id: 'pizza', name: 'بيتزا', icon: burgerImage },
    { id: 'main-dishes', name: 'أطباق رئيسية', icon: burgerImage },
  ];

  const sliderImages = [
    burgerImage,burgerImage,burgerImage
  ];

  return (
    <>
        <div className="menu-title-section">
          <h1 className="menu-title">القائمة</h1>
        </div>

        <div className="featured-slider-section">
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
        </div>

        <div className="categories-section">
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
        </div>

      <footer className="main-footer">
        <p className="footer-text">أهلاً وسهلاً</p>
      </footer>
    </>
  );
};

export default Home;