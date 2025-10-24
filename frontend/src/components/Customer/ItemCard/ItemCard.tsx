import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'; 
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

interface ItemCardProps{
  id:number
  name:string
  pic:string
  discreption:string
  price:number
  categoryId: string;
  cnt:number
}

export default function ItemCard({id,pic,name,discreption,price,categoryId,cnt}:ItemCardProps){
  const navigate = useNavigate();
  const [count] = useState(cnt);

  const handleNavigateToMeal = () => {
    navigate(`/category/${categoryId}`, { state: { selectedMealId: id } });

  };

  return(
    <div className='ItemCrad-container'>
      <img src={pic} alt={name}/>
      <div className='disreption-price'>
        <p className='discreption-text'>{discreption}</p>
        <p className='price-text'>{price*count}</p>
        <FontAwesomeIcon icon={faCartShopping} onClick={handleNavigateToMeal}/>
      </div>
    </div>
  );
}