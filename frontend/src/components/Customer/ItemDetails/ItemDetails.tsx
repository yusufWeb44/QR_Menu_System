import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import './ItemDetails.css';

/**
 * ItemDetails Component - صفحة تفاصيل الوجبة
 * تعرض معلومات تفصيلية عن الوجبة مع إمكانية تغيير الكمية والإضافات والإضافة للسلة
 */
const ItemDetails = () => {
  const { mealId } = useParams<{ mealId: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState<number[]>([]);

  // جميع الوجبات - 16 وجبة مع تفاصيل كاملة
  const mealsData = [
    // شاورما
    {
      id: 1,
      name: 'شاورما دجاج',
      price: 70,
      image: '/assets/images/meals/shawarma-1.jpg',
      description: 'ساندويتش شاورما دجاج طازجة مع الخضار والصوص الخاص، يقدم في خبز طازج مع مخلل وثوم',
      discount: 0,
      category: 'shawarma'
    },
    {
      id: 2,
      name: 'شاورما أكسترا',
      price: 120,
      image: '/assets/images/meals/shawarma-2.jpg',
      description: 'شاورما دجاج حجم كبير مع كمية إضافية من الدجاج والخضار الطازجة مع البطاطس',
      discount: 10,
      category: 'shawarma'
    },
    {
      id: 3,
      name: 'وجبة شاورما عربي',
      price: 200,
      image: '/assets/images/meals/shawarma-3.jpg',
      description: 'وجبة شاورما كاملة مع أرز بسمتي، سلطة طازجة، مخلل، وصلصات متنوعة',
      discount: 15,
      category: 'shawarma'
    },
    {
      id: 4,
      name: 'شاورما لحم',
      price: 90,
      image: '/assets/images/meals/shawarma-4.jpg',
      description: 'شاورما لحم بقري طازجة مع البهارات الخاصة والخضار والصوص اللذيذ',
      discount: 0,
      category: 'shawarma'
    },

    // بيتزا
    {
      id: 5,
      name: 'بيتزا مارغريتا',
      price: 150,
      image: '/assets/images/meals/pizza-1.jpg',
      description: 'بيتزا إيطالية كلاسيكية مع صلصة الطماطم وجبن موزاريلا طازجة والريحان',
      discount: 10,
      category: 'pizza'
    },
    {
      id: 6,
      name: 'بيتزا بيبروني',
      price: 170,
      image: '/assets/images/meals/pizza-2.jpg',
      description: 'بيتزا بيبروني الإيطالية الحارة مع جبن موزاريلا وصلصة طماطم غنية',
      discount: 0,
      category: 'pizza'
    },
    {
      id: 7,
      name: 'بيتزا خضار',
      price: 140,
      image: '/assets/images/meals/pizza-3.jpg',
      description: 'بيتزا صحية بالفلفل الملون والزيتون والفطر والبصل مع جبن خفيف',
      discount: 0,
      category: 'pizza'
    },
    {
      id: 8,
      name: 'بيتزا مشكلة',
      price: 190,
      image: '/assets/images/meals/pizza-4.jpg',
      description: 'بيتزا شاملة باللحم والدجاج والخضار المتنوعة مع جبن ثلاثي',
      discount: 5,
      category: 'pizza'
    },

    // برغر
    {
      id: 9,
      name: 'هامبرغر كلاسيك',
      price: 90,
      image: '/assets/images/meals/burger-1.jpg',
      description: 'برغر لحم بقري طازج 150 جرام مع الخس والطماطم والبصل وصوص خاص',
      discount: 0,
      category: 'burger'
    },
    {
      id: 10,
      name: 'تشيز برغر',
      price: 110,
      image: '/assets/images/meals/burger-2.jpg',
      description: 'برغر لحم مع شريحة جبن شيدر ذائبة، خس، طماطم، ومخلل',
      discount: 0,
      category: 'burger'
    },
    {
      id: 11,
      name: 'باربيكيو برغر',
      price: 130,
      image: '/assets/images/meals/burger-3.jpg',
      description: 'برغر لحم مشوي مع صوص الباربيكيو الخاص، بصل مقرمش، وجبن',
      discount: 10,
      category: 'burger'
    },
    {
      id: 12,
      name: 'دبل برغر',
      price: 160,
      image: '/assets/images/meals/burger-4.jpg',
      description: 'برغر مزدوج بقطعتين لحم 150 جرام لكل قطعة مع جبن مزدوج وخضار',
      discount: 15,
      category: 'burger'
    },

    // مشروبات
    {
      id: 13,
      name: 'عصير برتقال طازج',
      price: 30,
      image: '/assets/images/meals/drink-1.jpg',
      description: 'عصير برتقال طبيعي 100% معصور طازج بدون سكر أو مواد حافظة',
      discount: 0,
      category: 'drinks'
    },
    {
      id: 14,
      name: 'كوكاكولا',
      price: 15,
      image: '/assets/images/meals/drink-2.jpg',
      description: 'مشروب غازي كوكاكولا بارد 330 مل',
      discount: 0,
      category: 'drinks'
    },
    {
      id: 15,
      name: 'عصير موز بالحليب',
      price: 35,
      image: '/assets/images/meals/drink-3.jpg',
      description: 'ميلك شيك موز طازج مع الحليب الطبيعي والعسل',
      discount: 0,
      category: 'drinks'
    },
    {
      id: 16,
      name: 'ماء معدني',
      price: 10,
      image: '/assets/images/meals/drink-4.jpg',
      description: 'ماء معدني طبيعي بارد 500 مل',
      discount: 0,
      category: 'drinks'
    },
  ];

  // الإضافات المتاحة
  const addonsData = [
    { id: 1, name: 'جبن إضافي', price: 15 },
    { id: 2, name: 'بصل مقرمش', price: 10 },
    { id: 3, name: 'مخلل إضافي', price: 5 },
    { id: 4, name: 'صوص إضافي', price: 5 },
    { id: 5, name: 'بطاطس مقلية', price: 20 },
  ];

  // Find the meal by ID
  const meal = mealsData.find(m => m.id === Number(mealId)) || mealsData[0];

  // Calculate addon total price
  const addonsTotal = selectedAddons.reduce((total, addonId) => {
    const addon = addonsData.find(a => a.id === addonId);
    return total + (addon ? addon.price : 0);
  }, 0);

  // Calculate final price
  const mealTotal = meal.price * quantity;
  const discountAmount = meal.discount ? (mealTotal * meal.discount) / 100 : 0;
  const subtotal = mealTotal - discountAmount + addonsTotal;
  const finalPrice = subtotal;

  // Handle quantity change
  const handleIncrement = () => {
    setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  // Handle addon toggle
  const handleAddonToggle = (addonId: number) => {
    setSelectedAddons(prev => {
      if (prev.includes(addonId)) {
        return prev.filter(id => id !== addonId);
      } else {
        return [...prev, addonId];
      }
    });
  };

  // Handle add to cart
  const handleAddToCart = () => {
    setCartCount(prev => prev + quantity);
    console.log(`Added ${quantity} of meal ${mealId} with addons:`, selectedAddons);
    // يمكن إضافة notification
    alert(`تمت إضافة ${quantity} × ${meal.name} إلى السلة`);
  };

  // Handle close/back
  const handleClose = () => {
    navigate(-1); // العودة للصفحة السابقة
  };

  return (
    <>
      {/* Header with Action Icons */}
      <header className="main-header">
        {/* Close Button */}
        <div className="header-close">
          <button onClick={handleClose} className="close-button" aria-label="إغلاق">
            <img src="/assets/icons/close.svg" alt="×" />
          </button>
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
      <main className="item-details-content">
        {/* Meal Image Section */}
        <section className="meal-image-section">
          <div className="meal-image-container">
            {meal.discount > 0 && (
              <div className="discount-badge">-{meal.discount}%</div>
            )}
            <img 
              src={meal.image} 
              alt={meal.name} 
              className="meal-detail-image" 
            />
          </div>
        </section>

        {/* Meal Details Section */}
        <section className="meal-details-section">
          {/* Meal Title */}
          <div className="meal-title-wrapper">
            <h1 className="meal-detail-title">{meal.name}</h1>
          </div>

          {/* Meal Description */}
          <div className="meal-description-wrapper">
            <p className="meal-description">{meal.description}</p>
          </div>

          {/* Addons Section */}
          <div className="addons-section">
            <h2 className="addons-title">الإضافات</h2>
            <div className="addons-list">
              {addonsData.map((addon) => (
                <label key={addon.id} className="addon-item">
                  <input
                    type="checkbox"
                    checked={selectedAddons.includes(addon.id)}
                    onChange={() => handleAddonToggle(addon.id)}
                    className="addon-checkbox"
                  />
                  <span className="addon-name">{addon.name}</span>
                  <span className="addon-price">{addon.price}₺</span>
                </label>
              ))}
            </div>
          </div>

          {/* Quantity and Price Section */}
          <div className="quantity-price-section">
            {/* Quantity Controls */}
            <div className="quantity-controls">
              <button 
                className="quantity-btn quantity-increment"
                onClick={handleIncrement}
                aria-label="زيادة الكمية"
              >
                +
              </button>

              <span className="quantity-value">{quantity}</span>

              <button 
                className="quantity-btn quantity-decrement"
                onClick={handleDecrement}
                disabled={quantity <= 1}
                aria-label="تقليل الكمية"
              >
                −
              </button>
            </div>

            {/* Price Display */}
            <div className="price-display">
              <span className="final-price">
                {finalPrice}
                <span className="currency">₺</span>
              </span>
              {meal.discount > 0 && (
                <span className="original-price">{mealTotal}₺</span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className="add-to-cart-section">
            <button 
              className="add-to-cart-button"
              onClick={handleAddToCart}
            >
              إضافة إلى السلة
            </button>
          </div>
        </section>
      </main>
    </>
  );
};

export default ItemDetails;