import { useState } from 'react';
import './ItemCard.css';

/**
 * ItemCard Component - كارت تفاصيل الوجبة
 * يعرض معلومات تفصيلية عن الوجبة داخل Modal/Card قابل للإغلاق
 */

interface Meal {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  discount: number;
  category: string;
}

interface Addon {
  id: number;
  name: string;
  price: number;
}

interface ItemCardProps {
  meal: Meal;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (quantity: number, addons: number[]) => void;
}

const ItemCard = ({ meal, isOpen, onClose, onAddToCart }: ItemCardProps) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<number[]>([]);

  // الإضافات المتاحة
  const addonsData: Addon[] = [
    { id: 1, name: 'جبن إضافي', price: 15 },
    { id: 2, name: 'بصل مقرمش', price: 10 },
    { id: 3, name: 'مخلل إضافي', price: 5 },
    { id: 4, name: 'صوص إضافي', price: 5 },
    { id: 5, name: 'بطاطس مقلية', price: 20 },
  ];

  // حساب السعر النهائي
  const addonsTotal = selectedAddons.reduce((total, addonId) => {
    const addon = addonsData.find(a => a.id === addonId);
    return total + (addon ? addon.price : 0);
  }, 0);

  const mealTotal = meal.price * quantity;
  const discountAmount = meal.discount ? (mealTotal * meal.discount) / 100 : 0;
  const finalPrice = mealTotal - discountAmount + addonsTotal;

  // Handle quantity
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
    onAddToCart(quantity, selectedAddons);
    // Reset after adding
    setQuantity(1);
    setSelectedAddons([]);
  };

  // Handle close
  const handleClose = () => {
    // Reset values
    setQuantity(1);
    setSelectedAddons([]);
    onClose();
  };

  // إذا مش مفتوح، ما نعرض شي
  if (!isOpen) return null;

  return (
    <div className="item-card-overlay" onClick={handleClose}>
      <div className="item-card-container" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button 
          className="item-card-close-btn" 
          onClick={handleClose}
          aria-label="إغلاق"
        >
          <span className="close-icon">×</span>
        </button>

        {/* Meal Image Section */}
        <div className="item-card-image-section">
          {meal.discount > 0 && (
            <div className="item-card-discount-badge">
              -{meal.discount}%
            </div>
          )}
          <img 
            src={meal.image} 
            alt={meal.name} 
            className="item-card-meal-image" 
          />
        </div>

        {/* Meal Details Section */}
        <div className="item-card-details">
          {/* Meal Title */}
          <h2 className="item-card-meal-title">{meal.name}</h2>

          {/* Meal Description */}
          <p className="item-card-meal-description">{meal.description}</p>

          {/* Addons Section */}
          <div className="item-card-addons-section">
            <h3 className="item-card-addons-title">الإضافات</h3>
            <div className="item-card-addons-list">
              {addonsData.map((addon) => (
                <label key={addon.id} className="item-card-addon-item">
                  <input
                    type="checkbox"
                    checked={selectedAddons.includes(addon.id)}
                    onChange={() => handleAddonToggle(addon.id)}
                    className="item-card-addon-checkbox"
                  />
                  <span className="item-card-addon-name">{addon.name}</span>
                  <span className="item-card-addon-price">{addon.price}₺</span>
                </label>
              ))}
            </div>
          </div>

          {/* Quantity and Price Section */}
          <div className="item-card-quantity-price">
            {/* Quantity Controls */}
            <div className="item-card-quantity-controls">
              <button 
                className="item-card-quantity-btn increment"
                onClick={handleIncrement}
                aria-label="زيادة الكمية"
              >
                +
              </button>

              <span className="item-card-quantity-value">{quantity}</span>

              <button 
                className="item-card-quantity-btn decrement"
                onClick={handleDecrement}
                disabled={quantity <= 1}
                aria-label="تقليل الكمية"
              >
                −
              </button>
            </div>

            {/* Price Display */}
            <div className="item-card-price-display">
              <span className="item-card-final-price">
                {finalPrice}
                <span className="item-card-currency">₺</span>
              </span>
              {meal.discount > 0 && (
                <span className="item-card-original-price">{mealTotal}₺</span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button 
            className="item-card-add-to-cart-btn"
            onClick={handleAddToCart}
          >
            إضافة إلى السلة
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;