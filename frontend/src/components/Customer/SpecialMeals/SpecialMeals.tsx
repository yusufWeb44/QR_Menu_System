import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus } from '@fortawesome/free-solid-svg-icons'; 

interface SpecialMealsProps {
  name: string;
  pic: string;
  about: string;
  cnt: number;
  price: string;
}

export default function SpecialMeals({ name, pic, about, cnt, price }: SpecialMealsProps) {
  const [count, setCount] = useState(cnt);

  const Increase = () => {
    setCount(count + 1);
  };

  const Decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const AddToCart = () => {
    if (count > 0) {
      console.log(`تم إضافة ${count} من ${name} إلى السلة`);
    }
  };

  return (
    <article className="SpecialMeals-card">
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
        <p className="price">{price}</p>
      </div>
      <button onClick={AddToCart}>اضافة الى السلة</button>
    </article>
  );
}