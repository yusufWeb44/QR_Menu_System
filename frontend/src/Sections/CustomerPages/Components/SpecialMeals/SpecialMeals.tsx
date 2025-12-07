import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus, faCartShopping } from '@fortawesome/free-solid-svg-icons'; 
import { useCart } from "../../../../contexts/CartContext";
import './SpecialMeals.css';

interface SpecialMealsProps {
  id: number;
  name: string;
  pic: string;
  about: string;
  cnt: number;
  price: number;
  discount: number;
  isSelected?: boolean;
  onSelect?: () => void; 
}

export default function SpecialMeals({
  id,
  discount,
  name,
  pic,
  about,
  cnt,
  price,
  isSelected,
  onSelect
}: SpecialMealsProps) {
  const [count, setCount] = useState(cnt);
  const [showSuccess, setShowSuccess] = useState(false); // رسالة نجاح
  const { addToCart } = useCart();
  const discountedPrice = price * count * (1 - discount / 100);

  const Increase = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCount(count + 1);
  };

  const Decrease = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (count > 1) setCount(count - 1);
  };

  const AddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addToCart({
      id,
      name,
      pic,
      about,
      price,
      discount,
      count
    });

    // رسالة نجاح
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <article 
      className={`SpecialMeals-card ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
    >
      {showSuccess && (
        <div className="success-message">
          ✓ تمت الإضافة للسلة
        </div>
      )}
      
      {discount > 0 && (
        <div className='discount-value'>
          <p>{discount}%</p>
        </div>
      )}

      <div className="SpecialMeals-icon">
        <img src={pic} alt={name} />
      </div>

      <div className="SpecialMeals-info">
        <div className="meal-details">
          <h3 className="SpecialMeals-title">{name}</h3>
          <p className="SpecialMeals-about">{about}</p>
        </div>
        <p className="price">{discountedPrice.toFixed(2)}</p>
      </div>
      
      <div className="add-to-cart-container">
        <div className="counter">
          <FontAwesomeIcon icon={faMinus} onClick={Decrease}/>
          <span>{count}</span>
          <FontAwesomeIcon icon={faPlus} onClick={Increase}/>
        </div>
        <button className="add-to-cart-btn" onClick={AddToCart}>
        <FontAwesomeIcon icon={faCartShopping} /> أضف للسلة
      </button>
      </div>
    </article>
  );
}