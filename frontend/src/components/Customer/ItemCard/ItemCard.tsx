import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'; 
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface ItemCardProps{
  id: number
  name: string
  pic: string
  discreption: string
  price: number
  categoryId: string
  cnt: number
  discount:number
  onCartClick?: () => void
}

export default function ItemCard({id, pic, name, discreption, price, categoryId, cnt,discount, onCartClick}: ItemCardProps){
  const navigate = useNavigate();
  const [count] = useState(cnt);
  const discountedPrice = price * count * (1 - discount / 100);

  const handleNavigateToMeal = () => {
    if (onCartClick) {
      // إذا في دالة ممررة، استخدمها)
      onCartClick();
    } else {
      // وإلا انتقل للصفحة
      navigate(`/specialMeal/${categoryId}`, {
        state: {
          mealId: id,
          mealName: name,
          mealPic: pic,
          mealDescription: discreption,
          mealPrice: discountedPrice
        }
      });
    }
  };

  return(
    <div className='ItemCard-container'>
      <img src={pic} alt={name}/>
      <div className='disreption-price'>
        <p className='discreption-text'>{discreption}</p>
        <p className='price-text'>{price * count} TL</p>
        <FontAwesomeIcon 
          className='cart-icon' 
          icon={faCartShopping} 
          onClick={handleNavigateToMeal}
          style={{ cursor: 'pointer' }}
        />
      </div>
    </div>
  );
}