import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { useCart } from "../../../../contexts/CartContext";
import './ItemCard.css';

interface ItemCardProps {
  item_id: number;
  item_name: string;
  item_description: string;
  item_price: number;
  item_image: string;
  onAddToCart?: (itemId: number) => void;
  openMealModal: (meal: any) => void;
}

export default function ItemCard({
  item_id,
  item_name,
  item_description,
  item_price,
  item_image,
  onAddToCart,
  openMealModal
}: ItemCardProps) {

  const { addToCart } = useCart();
  const [loaded, setLoaded] = useState(false);

  const handleOpenModal = () => {
    openMealModal({
      id: item_id,
      name: item_name,
      image: item_image,
      description: item_description,
      price: item_price,
      discount: 0
    });
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();

    addToCart({
      id: item_id,
      name: item_name,
      price: item_price,
      discount: 0,
      pic: item_image,
      about: item_description,
      count: 1
    });

    if (onAddToCart) onAddToCart(item_id);
  };

  return (
    <div className="itemCard-container">
      <div className="pic-discreption-price" onClick={handleOpenModal}>

        {/* صورة الوجبة */}
        <div className="item-image-wrapper">
          <img
            src={item_image}
            alt={item_name}
            className={`item-img ${loaded ? "loaded" : ""}`}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/fallback-meal.png";
              setLoaded(true);
            }}
          />

          {/* Placeholder Shimmer */}
          {!loaded && <div className="shimmer-placeholder"></div>}
        </div>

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