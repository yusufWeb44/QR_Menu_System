import { useCartDrawer } from "../../../../contexts/CartDrawerContext";
import { useCart } from "../../../../contexts/CartContext";
import "./FloatingCartBar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBagShopping } from "@fortawesome/free-solid-svg-icons";

export default function FloatingCartBar() {
  const { cart, getTotalPrice } = useCart();
  const { openCart } = useCartDrawer();

  const totalCount = cart.reduce((sum, item) => sum + item.count, 0);
  const totalPrice = getTotalPrice();

  return (
    <div className="floating-cart-bar" onClick={openCart}>
      <FontAwesomeIcon icon={faBagShopping} className="cart-icon" />

      <span className="cart-items-text">
        {totalCount} عنصر
      </span>

      <span className="divider">|</span>

      <span className="cart-total">{totalPrice} ₺</span>
    </div>
  );
}