import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import './Category.css';

/**
 * Category Component - صفحة التصنيف
 * تعرض قائمة الوجبات حسب التصنيف المختار
 */
const Category = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  // Categories tabs data
  const categoryTabs = [
    { id: 'pizza', name: 'بيتزا', icon: '/assets/icons/icon-pizza.svg' },
    { id: 'drinks', name: 'مشروبات', icon: '/assets/icons/icon-drinks.svg' },
    { id: 'shawarma', name: 'شاورما', icon: '/assets/icons/icon-shawarma.svg' },
    { id: 'pizza-2', name: 'بيتزا', icon: '/assets/icons/icon-pizza.svg' },
    { id: 'burger', name: 'برغر', icon: '/assets/icons/icon-burger.svg' },
    { id: 'shawarma-2', name: 'شاورما', icon: '/assets/icons/icon-shawarma.svg' },
  ];

  // Meals data (يمكن جلبها من API)
  const meals = [
    {
      id: 1,
      name: 'هامبرغر',
      price: 90,
      image: '/assets/images/burger-1.jpg',
    },
    {
      id: 2,
      name: 'تشيز برغر',
      price: 140,
      image: '/assets/images/burger-2.jpg',
    },
    {
      id: 3,
      name: 'باربيكيو برغر',
      price: 180,
      image: '/assets/images/burger-3.jpg',
    },
  ];

  // Handle add to cart
  const handleAddToCart = (mealId: number) => {
    setCartCount(prev => prev + 1);
    console.log(`Added meal ${mealId} to cart`);
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search query:', searchQuery);
  };

  // Get category name
  const getCategoryName = () => {
    const category = categoryTabs.find(cat => cat.id === categoryId);
    return category ? category.name : 'البرغر';
  };

  return (
    <>
      {/* Header with Action Icons */}
      <header className="main-header">
        {/* Back Button */}
        <div className="header-back">
          <Link to="/home" className="back-button" aria-label="العودة للقائمة">
            <img src="/assets/icons/back-arrow.svg" alt="رجوع" />
          </Link>
        </div>

        {/* Action Icons */}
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
        {/* Restaurant Logo */}
        <section className="logo-section">
          <div className="logo-container">
            <img 
              src="/assets/images/logo.png" 
              alt="Hiki Crunch" 
              className="restaurant-logo" 
            />
          </div>
        </section>

        {/* Category Title */}
        <section className="category-title-section">
          <h1 className="category-title">{getCategoryName()}</h1>
        </section>

        {/* Categories Horizontal Scroll */}
        <section className="categories-scroll-section">
          <h2 className="visually-hidden">تصفح التصنيفات</h2>
          <div className="categories-scroll">
            <div className="scroll-wrapper">
              {categoryTabs.map((category) => (
                <Link
                  key={category.id}
                  to={`/category/${category.id}`}
                  className={`category-tab ${categoryId === category.id ? 'active' : ''}`}
                >
                  <img src={category.icon} alt="" className="tab-icon" />
                  <span className="tab-name">{category.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="search-section">
          <div className="search-container">
            <form className="search-form" role="search" onSubmit={handleSearch}>
              <label htmlFor="meal-search" className="visually-hidden">
                ابحث عن الوجبة
              </label>
              <input
                type="search"
                id="meal-search"
                className="search-input"
                placeholder="ابحث"
                name="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-button" aria-label="بحث">
                <img src="/assets/icons/search.svg" alt="" />
              </button>
            </form>
          </div>
        </section>

        {/* Meals List Section */}
        <section className="meals-section">
          <h2 className="visually-hidden">قائمة الوجبات</h2>
          <div className="meals-list">
            {meals.map((meal) => (
              <article key={meal.id} className="meal-card">
                <div className="meal-info">
                  <h3 className="meal-name">{meal.name}</h3>
                  <p className="meal-price">
                    {meal.price}
                    <span className="currency">₺</span>
                  </p>
                </div>
                <div className="meal-image-wrapper">
                  <img 
                    src={meal.image} 
                    alt={meal.name} 
                    className="meal-image" 
                  />
                </div>
                <button
                  className="add-to-cart-btn"
                  onClick={() => handleAddToCart(meal.id)}
                  aria-label={`أضف ${meal.name} إلى السلة`}
                >
                  <img src="/assets/icons/cart.svg" alt="" />
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Category;