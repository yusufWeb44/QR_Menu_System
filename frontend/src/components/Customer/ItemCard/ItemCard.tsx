import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../../../CartContext';
import './ItemCard.css';

interface ItemCardProps {
  item_id: number;
  item_name: string;
  item_description: string;
  item_price: number;
  item_image: string;
}

export default function ItemCard({
  item_id,
  item_name,
  item_description,
  item_price,
  item_image
}: ItemCardProps) {
  const { openMealModal } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    openMealModal({
      id: item_id,
      name: item_name,
      image: item_image,
      description: item_description,
      price: item_price,
      discount: 0
    });
  };

  return (
    <div className="itemCard-container">
      <div className="pic-discreption-price">
        <img src={item_image} alt={item_name} />
        <div className="disreption-price">
          <p className='meal-name'>{item_name}</p>
          <p className="discreption-text">{item_description}</p>
          <p className="price-text">{item_price} TL</p>
        </div>
      </div>

      <div className="cartIcon-container" onClick={handleAddToCart}>
        <FontAwesomeIcon className="cart-icon" icon={faCartShopping} />
      </div>
    </div>
  );
}