import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'; 
import './ItemCard.css';

interface ItemCardProps {
  item_id: number;
  item_name: string;
  item_description: string;
  item_price: number;
  item_image: string;
  onAddToCart?: (itemId: number) => void;
}

export default function ItemCard({
  item_id,
  item_name,
  item_description,
  item_price,
  item_image,
  onAddToCart
}: ItemCardProps) {

  return (
    <div className="itemCard-container">
      <div className="pic-discreption-price">
        <img src={item_image} alt={item_name} />

        <div className="disreption-price">
          <p className="discreption-text">{item_description}</p>
          <p className="price-text">{item_price} TL</p>
        </div>
      </div>

      <div
        className="cartIcon-container"
        onClick={() => onAddToCart?.(item_id)}
      >
        <FontAwesomeIcon className="cart-icon" icon={faCartShopping} />
      </div>
    </div>
  );
}