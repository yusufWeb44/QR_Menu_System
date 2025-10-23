import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ItemCard from '../ItemCard/ItemCard';
import './Category.css';

/**
 * Category Component - صفحة التصنيف
 * تعرض قائمة الوجبات ويستخدم ItemCard لعرض التفاصيل
 */
const Category = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMealId, setSelectedMealId] = useState<number | null>(null);

  // Categories tabs data
  const categoryTabs = [
    { id: 'shawarma', name: 'شاورما', icon: '/assets/icons/icon-shawarma.svg' },
    { id: 'pizza', name: 'بيتزا', icon: '/assets/icons/icon-pizza.svg' },
    { id: 'burger', name: 'برغر', icon: '/assets/icons/icon-burger.svg' },
    { id: 'drinks', name: 'مشروبات', icon: '/assets/icons/icon-drinks.svg' },
  ];

  // Meals data - 16 وجبة كاملة
  const meals = [
    // شاورما
    {
      id: 1,
      name: 'شاورما دجاج',
      price: 70,
      image: '/assets/images/meals/shawarma-1.jpg',
      category: 'shawarma',
      description: 'ساندويتش شاورما دجاج طازجة مع الخضار والصوص الخاص، يقدم في خبز طازج مع مخلل وثوم',
      discount: 0
    },
    {
      id: 2,
      name: 'شاورما أكسترا',
      price: 120,
      image: '/assets/images/meals/shawarma-2.jpg',
      category: 'shawarma',
      description: 'شاورما دجاج حجم كبير مع كمية إضافية من الدجاج والخضار الطازجة مع البطاطس',
      discount: 10
    },
    {
      id: 3,
      name: 'وجبة شاورما عربي',
      price: 200,
      image: '/assets/images/meals/shawarma-3.jpg',
      category: 'shawarma',
      description: 'وجبة شاورما كاملة مع أرز بسمتي، سلطة طازجة، مخلل، وصلصات متنوعة',
      discount: 15
    },
    {
      id: 4,
      name: 'شاورما لحم',
      price: 90,
      image: '/assets/images/meals/shawarma-4.jpg',
      category: 'shawarma',
      description: 'شاورما لحم بقري طازجة مع البهارات الخاصة والخضار والصوص اللذيذ',
      discount: 0
    },

    // بيتزا
    {
      id: 5,
      name: 'بيتزا مارغريتا',
      price: 150,
      image: '/assets/images/meals/pizza-1.jpg',
      category: 'pizza',
      description: 'بيتزا إيطالية كلاسيكية مع صلصة الطماطم وجبن موزاريلا طازجة والريحان',
      discount: 10
    },
    {
      id: 6,
      name: 'بيتزا بيبروني',
      price: 170,
      image: '/assets/images/meals/pizza-2.jpg',
      category: 'pizza',
      description: 'بيتزا بيبروني الإيطالية الحارة مع جبن موزاريلا وصلصة طماطم غنية',
      discount: 0
    },
    {
      id: 7,
      name: 'بيتزا خضار',
      price: 140,
      image: '/assets/images/meals/pizza-3.jpg',
      category: 'pizza',
      description: 'بيتزا صحية بالفلفل الملون والزيتون والفطر والبصل مع جبن خفيف',
      discount: 0
    },
    {
      id: 8,
      name: 'بيتزا مشكلة',
      price: 190,
      image: '/assets/images/meals/pizza-4.jpg',
      category: 'pizza',
      description: 'بيتزا شاملة باللحم والدجاج والخضار المتنوعة مع جبن ثلاثي',
      discount: 5
    },

    // برغر
    {
      id: 9,
      name: 'هامبرغر كلاسيك',
      price: 90,
      image: '/assets/images/meals/burger-1.jpg',
      category: 'burger',
      description: 'برغر لحم بقري طازج 150 جرام مع الخس والطماطم والبصل وصوص خاص',
      discount: 0
    },
    {
      id: 10,
      name: 'تشيز برغر',
      price: 110,
      image: '/assets/images/meals/burger-2.jpg',
      category: 'burger',
      description: 'برغر لحم مع شريحة جبن شيدر ذائبة، خس، طماطم، ومخلل',
      discount: 0
    },
    {
      id: 11,
      name: 'باربيكيو برغر',
      price: 130,
      image: '/assets/images/meals/burger-3.jpg',
      category: 'burger',
      description: 'برغر لحم مشوي مع صوص الباربيكيو الخاص، بصل مقرمش، وجبن',
      discount: 10
    },
    {
      id: 12,
      name: 'دبل برغر',
      price: 160,
      image: '/assets/images/meals/burger-4.jpg',
      category: 'burger',
      description: 'برغر مزدوج بقطعتين لحم 150 جرام لكل قطعة مع جبن مزدوج وخضار',
      discount: 15
    },

    // مشروبات
    {
      id: 13,
      name: 'عصير برتقال طازج',
      price: 30,
      image: '/assets/images/meals/drink-1.jpg',
      category: 'drinks',
      description: 'عصير برتقال طبيعي 100% معصور طازج بدون سكر أو مواد حافظة',
      discount: 0
    },
    {
      id: 14,
      name: 'كوكاكولا',
      price: 15,
      image: '/assets/images/meals/drink-2.jpg',
      category: 'drinks',
      description: 'مشروب غازي كوكاكولا بارد 330 مل',
      discount: 0
    },
    {
      id: 15,
      name: 'عصير موز بالحليب',
      price: 35,
      image: '/assets/images/meals/drink-3.jpg',
      category: 'drinks',
      description: 'ميلك شيك موز طازج مع الحليب الطبيعي والعسل',
      discount: 0
    },
    {
      id: 16,
      name: 'ماء معدني',
      price: 10,
      image: '/assets/images/meals/drink-4.jpg',
      category: 'drinks',
      description: 'ماء معدني طبيعي بارد 500 مل',
      discount: 0
    },
  ];

  // Filter meals by category
  const filteredMeals = meals.filter(meal => 
    meal.category === categoryId && 
    meal.name.includes(searchQuery)
  );

  // Get selected meal
  const selectedMeal = meals.find(m => m.id === selectedMealId);

  // Handle meal click - open ItemCard
  const handleMealClick = (mealId: number) => {
    setSelectedMealId(mealId);
  };

  // Handle close ItemCard
  const handleCloseItemCard = () => {
    setSelectedMealId(null);
  };

  // Handle add to cart from ItemCard
  const handleAddToCartFromCard = (quantity: number, addons: number[]) => {
    setCartCount(prev => prev + quantity);
    const mealName = selectedMeal?.name || '';
    console.log(`Added ${quantity} of ${mealName} with addons:`, addons);
    alert(`تمت إضافة ${quantity} × ${mealName} إلى السلة`);
    handleCloseItemCard();
  };

  // Handle quick add to cart from list
  const handleQuickAddToCart = (mealId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCartCount(prev => prev + 1);
    const meal = meals.find(m => m.id === mealId);
    console.log(`Quick added meal ${mealId} to cart`);
    if (meal) {
      alert(`تمت إضافة ${meal.name} إلى السلة`);
    }
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search query:', searchQuery);
  };

  // Get category name
  const getCategoryName = () => {
    const category = categoryTabs.find(cat => cat.id === categoryId);
    return category ? category.name : 'القائمة';
  };

  return (
    <>
      {/* Header */}
      <header className="main-header">
        <div className="header-back">
          <Link to="/homeMenu" className="back-button" aria-label="العودة للقائمة">
            <img src="/assets/icons/back-arrow.svg" alt="رجوع" />
          </Link>
        </div>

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
        <section className="logo-section">
          <div className="logo-container">
            <img src="/assets/images/logo.png" alt="Hiki Crunch" className="restaurant-logo" />
          </div>
        </section>

        <section className="category-title-section">
          <h1 className="category-title">{getCategoryName()}</h1>
        </section>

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

        <section className="search-section">
          <div className="search-container">
            <form className="search-form" role="search" onSubmit={handleSearch}>
              <label htmlFor="meal-search" className="visually-hidden">ابحث عن الوجبة</label>
              <input
                type="search"
                id="meal-search"
                className="search-input"
                placeholder="ابحث عن وجبتك المفضلة"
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

        <section className="meals-section">
          <h2 className="visually-hidden">قائمة الوجبات</h2>
          <div className="meals-list">
            {filteredMeals.length > 0 ? (
              filteredMeals.map((meal) => (
                <div 
                  key={meal.id} 
                  onClick={() => handleMealClick(meal.id)}
                  className="meal-card-wrapper"
                >
                  <article className="meal-card">
                    <div className="meal-info">
                      <h3 className="meal-name">{meal.name}</h3>
                      <p className="meal-price">
                        {meal.price}
                        <span className="currency">₺</span>
                      </p>
                    </div>
                    <div className="meal-image-wrapper">
                      <img src={meal.image} alt={meal.name} className="meal-image" />
                    </div>
                    <button
                      className="add-to-cart-btn"
                      onClick={(e) => handleQuickAddToCart(meal.id, e)}
                      aria-label={`أضف ${meal.name} إلى السلة`}
                    >
                      <img src="/assets/icons/cart.svg" alt="" />
                    </button>
                  </article>
                </div>
              ))
            ) : (
              <div className="no-results">
                <p>لا توجد وجبات في هذا التصنيف</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* ItemCard Component */}
      {selectedMeal && (
        <ItemCard
          meal={selectedMeal}
          isOpen={!!selectedMealId}
          onClose={handleCloseItemCard}
          onAddToCart={handleAddToCartFromCard}
        />
      )}
    </>
  );
};

export default Category;