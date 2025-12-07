import { useCartDrawer } from "../../../../contexts/CartDrawerContext";
import { useCart } from "../../../../contexts/CartContext";
import { useRestaurant } from "../../../../contexts/RestaurantContext";
import { useState } from "react";
import "./CartDrawer.css";

export default function CartDrawer() {
  const { isOpen, closeCart } = useCartDrawer();
  const { cart, updateQuantity, removeFromCart, getTotalPrice } = useCart();
  const { branchData } = useRestaurant();

  const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "delivery">("pickup");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const phone = branchData?.branch_phone || "";

  // send order details via WhatsApp
  const sendWhatsApp = () => {
    let msg = "*طلب جديد*\n\n";

    cart.forEach((item) => {
      const itemTotal = item.price * item.count;
      msg += ` *${item.name}*\n`;
      msg += `الكمية: ${item.count}\n`;
      msg += `سعر الوحدة: ${item.price} TL\n`;
      msg += `إجمالي العنصر: ${itemTotal} TL\n\n`;
    });

    msg += `💰 *المجموع النهائي:* ${getTotalPrice()} TL\n`;
    msg += `📍 *طريقة الاستلام:* ${
      deliveryMethod === "pickup" ? "استلام من الفرع" : "توصيل"
    }\n`;

    if (deliveryMethod === "delivery") {
      msg += `🚚 *الموقع:* ${location || "-"}\n`;
    }

    if (notes.trim()) {
      msg += `📝 *ملاحظات:*\n${notes}\n`;
    }

    msg += `🏪 *الفرع:* ${branchData?.branch_name || ""}`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);
  };

  return (
    <div className="drawer-overlay" onClick={closeCart}>
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="drawer-header">
          <h3>السلة</h3>
          <button onClick={closeCart} className="close-btn">✕</button>
        </div>

        {/* empty cartDrawer*/}
        {cart.length === 0 && (
          <div className="empty-cart-message">
            <p>🛒 لا توجد منتجات مضافة إلى السلة</p>
            <button className="close-empty-btn" onClick={closeCart}>إغلاق</button>
          </div>
        )}

        {/* non-empty cartDrawer*/}
        {cart.length > 0 && (
          <>
            {/* Items */}
            <div className="drawer-items">
              {cart.map((item) => {
                const itemTotal = item.price * item.count;

                return (
                  <div className="drawer-item" key={item.id}>
                    <img src={item.pic} alt={item.name} />

                    <div className="drawer-item-info">
                      <h4>{item.name}</h4>
                      <p>سعر الوحدة: {item.price} TL</p>
                      <p className="item-total">المجموع: {itemTotal} TL</p>
                    </div>

                    <div className="qty">
                      <button onClick={() => updateQuantity(item.id, item.count - 1)}>-</button>
                      <span>{item.count}</span>
                      <button onClick={() => updateQuantity(item.id, item.count + 1)}>+</button>
                    </div>

                    <button className="remove" onClick={() => removeFromCart(item.id)}>
                      حذف
                    </button>
                  </div>
                );
              })}
            </div>

            {/* deliver type*/}
            <div className="delivery-section">
              <h4>طريقة الاستلام</h4>
              <div className="delivery-options">
                <label className={deliveryMethod === "pickup" ? "selected" : ""}>
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === "pickup"}
                    onChange={() => setDeliveryMethod("pickup")}
                  />
                  استلام من المطعم
                </label>

                <label className={deliveryMethod === "delivery" ? "selected" : ""}>
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === "delivery"}
                    onChange={() => setDeliveryMethod("delivery")}
                  />
                  توصيل للموقع
                </label>
              </div>

              {deliveryMethod === "delivery" && (
                <input
                  className="location-input"
                  type="text"
                  placeholder="اكتب موقعك هنا..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              )}
            </div>

            {/* Notes */}
            <div className="notes-section">
              <h4>ملاحظات</h4>
              <textarea
                placeholder="اكتب أي ملاحظات إضافية..."
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              ></textarea>
            </div>

            {/* Footer */}
            <div className="drawer-footer">
              <h2>الإجمالي: {getTotalPrice()} TL</h2>
              <button className="whatsapp-btn" onClick={sendWhatsApp}>
                إرسال الطلب عبر واتساب
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}