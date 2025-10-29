import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus } from '@fortawesome/free-solid-svg-icons'; 
import './SpecialMeals.css'
import { useCart } from '../../../CartContext'; 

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
    if (count > 1) {
      setCount(count - 1);
    }
  };

  const AddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (count > 0) {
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
      
      // اختياري: إعادة تعيين العداد
      // setCount(1);
    }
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
      
      <div className='discount-value'>
        <p>{discount}%</p>
      </div>
      <div className="SpecialMeals-icon">
        <img src={pic} alt={name} />
      </div>
      <h3 className="SpecialMeals-title">{name}</h3>
      <p className="SpecialMeals-about">{about}</p>
      <div className="content-price">
        <div className="counter">
          <FontAwesomeIcon icon={faMinus} onClick={Decrease}/>
          <span>{count}</span>
          <FontAwesomeIcon icon={faPlus} onClick={Increase}/>
        </div>
        <p className="price">{discountedPrice.toFixed(2)} TL</p>
      </div>
      <button onClick={AddToCart}>اضافة الى السلة</button>
    </article>
  );
}