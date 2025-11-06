import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../Common/Header/CartContext';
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
  const [isPressed, setIsPressed] = useState(false);

  // ✅ عند الضغط على الصورة أو النصوص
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

  // ✅ عند الضغط على أيقونة السلة فقط
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); 

    setIsPressed(true);

    // إضافة الوجبة مباشرة إلى السلة
    addToCart({
      id: item_id,
      name: item_name,
      price: item_price,
      discount: 0,
      pic: item_image,
      about: item_description,
      count: 1
    });

    if (onAddToCart) {
      onAddToCart(item_id);
    }

    // إزالة حالة الضغط بعد 200ms
    setTimeout(() => {
      setIsPressed(false);
    }, 200);
  };

  return (
    <div className="itemCard-container">
      {/* ✅ الضغط هنا يفتح تفاصيل الوجبة */}
      <div className="pic-discreption-price" onClick={handleOpenModal}>
        <img src={item_image} alt={item_name} />
        <div className="disreption-price">
          <p className='meal-name'>{item_name}</p>
          <p className="discreption-text">{item_description}</p>
          <p className="price-text">{item_price} TL</p>
        </div>
      </div>

      {/* ✅ الضغط هنا يضيف مباشرة للسلة */}
      <div className={`cartIcon-container ${isPressed ? 'pressed' : ''}`} onClick={handleAddToCart}>
        <FontAwesomeIcon className="cart-icon" icon={faCartShopping} />
      </div>
    </div>
  );
}
