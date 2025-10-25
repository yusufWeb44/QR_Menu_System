import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus } from '@fortawesome/free-solid-svg-icons'; 
import './SpecialMeals.css'

interface SpecialMealsProps {
  id:number
  name: string;
  pic: string;
  about: string;
  cnt: number;
  price: number;
  discount:number
  isSelected?: boolean;
  onSelect?: () => void; 
}

export default function SpecialMeals({discount, name, pic, about, cnt, price , isSelected, onSelect}: SpecialMealsProps) {
  const [count, setCount] = useState(cnt);
  const discountedPrice = price * count * (1 - discount / 100);

  const Increase = () => {
    setCount(count + 1);
  };

  const Decrease = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  const AddToCart = () => {
    if (count > 0) {
      console.log(`تم إضافة ${count} من ${name} إلى السلة`);
    }
  };

  return (
    <article className={`SpecialMeals-card ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}>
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
        <p className="price">{discountedPrice} TL</p>
      </div>
      <button onClick={AddToCart}>اضافة الى السلة</button>
    </article>
  );
}