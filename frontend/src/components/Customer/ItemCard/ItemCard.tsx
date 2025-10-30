import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'; 
import { useState } from 'react';
import './ItemCard.css';

interface ItemCardProps{
  id: number
  name: string
  icon: string
  discreption: string
  price: number
  categoryId: string
  cnt: number
  discount:number
  onCartClick?: () => void
}

export default function ItemCard({icon, name, discreption, price, cnt}: ItemCardProps){
  const [count] = useState(cnt);

  return(
    <div className='itemCard-container'>
       <div className='pic-discreption-price'>
         <img src={icon} alt={name}/>
           <div className='disreption-price'>
            <p className='meal-name'>{name}</p>
             <p className='discreption-text'>{discreption}</p>
             <p className='price-text'>{price * count} TL</p>
           </div>
       </div>
        <div className='cartIcon-container'>
          <FontAwesomeIcon 
          className='cart-icon' 
          icon={faCartShopping} 
        />
        </div>
    </div>
  );
}