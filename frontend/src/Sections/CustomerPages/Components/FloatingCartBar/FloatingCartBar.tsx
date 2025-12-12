import { useEffect, useState } from "react";
import { useCartDrawer } from "../../../../contexts/CartDrawerContext";
import { useCart } from "../../../../contexts/CartContext";
import "./FloatingCartBar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBagShopping } from "@fortawesome/free-solid-svg-icons";

export default function FloatingCartBar() {
  const { cart, getTotalPrice } = useCart();
  const { openCart } = useCartDrawer();
  const [bottomOffset, setBottomOffset] = useState(16);
  const [glow, setGlow] = useState(false);

  const totalCount = cart.reduce((sum, item) => sum + item.count, 0);
  const totalPrice = getTotalPrice();

  // ⭐ تشغيل التوهج عند تغيير السلة
  useEffect(() => {
    if (cart.length === 0) return;

    setGlow(true);
    const timer = setTimeout(() => setGlow(false), 600);

    return () => clearTimeout(timer);
  }, [totalCount, totalPrice]);

  useEffect(() => {
    function handleScroll() {
      const footer = document.querySelector(".Fotter-container");
      if (!footer) return;

      const footerRect = footer.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (footerRect.top < windowHeight) {
        const overlap = windowHeight - footerRect.top;
        setBottomOffset(overlap + 16);
      } else {
        setBottomOffset(16);
      }
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`floating-cart-bar ${glow ? "glow" : ""}`}
      onClick={openCart}
      style={{ bottom: bottomOffset }}
    >
      <FontAwesomeIcon icon={faBagShopping} className="cart-icon" />
      <span className="cart-items-text">{totalCount} عنصر</span>
      <span className="divider">|</span>
      <span className="cart-total">{totalPrice} ₺</span>
    </div>
  );
}
