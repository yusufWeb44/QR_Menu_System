import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus, faTrash } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from './CartContext';
import './CartPage.css';
import { BranchesAPI } from '../../../../../api/branchesAPI';



export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [deliveryMethod, setDeliveryMethod] = useState('delivery');
  const { restaurantSlug, branchId } = useParams();
  
  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>السلة فارغة</h2>
        <p>لم تقم بإضافة أي وجبات بعد</p>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    let message = '*طلب جديد*\n\n';
    
    cart.forEach(item => {
      const itemTotal = item.price * item.count * (1 - item.discount / 100);
      message += ` ${item.name}\n`;
      message += `   الكمية: ${item.count}\n`;
      message += `   السعر: ${itemTotal.toFixed(0)} TL\n\n`;
    });
    
    message += ` *المبلغ الإجمالي:* ${getTotalPrice().toFixed(0)} TL\n\n`;
    message += ` *طريقة الدفع:* ${paymentMethod === 'cash' ? 'الدفع عند الباب' : ''}\n`;
    message += ` *طريقة الاستلام:* ${deliveryMethod === 'delivery' ? 'توصيل' : 'استلام من المطعم'}\n`;
    
    if (notes.trim()) {
      message += `\n📝 *ملاحظات:*\n${notes}`;
    }
    
    const phoneNumber = '905345845383';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
  };


  const [validBranch, setValidBranch] = useState<boolean | null>(null);
  
    useEffect(() => {
      async function fetchData() {
        try {
          const branchData = await BranchesAPI.getBySlugAndId(
            String(restaurantSlug),
            Number(branchId)
          );
        } catch (err) {
          console.error(err);
          setValidBranch(false);
        } 
      }
  
      if (restaurantSlug && branchId) fetchData();
    }, [restaurantSlug, branchId]);

    if (validBranch === false)
    return <p>⚠️ هذا الفرع - المطعم غير تابع لهذا الرابط أو غير موجود.</p>;


  return (
    <div className="cart-page">
      <h1 className="cart-title">السلة</h1>
      
      <div className="cart-items">
        {cart.map(item => {
          const itemTotal = item.price * item.count * (1 - item.discount / 100);
          return (
            <div key={item.id} className="cart-item-card">
              {item.discount > 0 && <div className="discount-badge">{item.discount}%-</div>}

              <div className="cart-items-container">
                <div className="cart-item-image">
                  <img src={item.pic} alt={item.name} />
                </div>

                <div className="cart-item-details">
                  <div className="name-about-price">
                    <h3>{item.name}</h3>
                    {item.about && <p className="item-description">{item.about}</p>}
                    <p className="item-price">{itemTotal.toFixed(0)} TL</p>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      <p>حذف العنصر</p>
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </div>

                  <div className="cart-item-controls">
                    <div className="quantity-control">
                      <button 
                        onClick={() => updateQuantity(item.id, item.count - 1)}
                        disabled={item.count <= 1}
                      >
                        <FontAwesomeIcon icon={faMinus} />
                      </button>
                      <span>{item.count}</span>
                      <button onClick={() => updateQuantity(item.id, item.count + 1)}>
                        <FontAwesomeIcon icon={faPlus} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="cart-summary">
        <div className="option-section">
          <h3>طريقة الاستلام</h3>
          <div className="radio-group">
            <label className={`radio-option ${deliveryMethod === 'delivery' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="delivery"
                value="delivery"
                checked={deliveryMethod === 'delivery'}
                onChange={(e) => setDeliveryMethod(e.target.value)}
              />
              <span>توصيل</span>
            </label>
            <label className={`radio-option ${deliveryMethod === 'pickup' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="delivery"
                value="pickup"
                checked={deliveryMethod === 'pickup'}
                onChange={(e) => setDeliveryMethod(e.target.value)}
              />
              <span>استلام من المطعم</span>
            </label>
          </div>
        </div>

        <div className="option-section">
          <h3>طريقة الدفع</h3>
          <div className="radio-group">
            <label className={`radio-option ${paymentMethod === 'cash' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="payment"
                value="cash"
                checked={paymentMethod === 'cash'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span>الدفع عند الباب</span>
            </label>
          </div>
        </div>

        <div className="notes-section">
          <label htmlFor="notes">اضافة ملاحظات</label>
          <textarea
            id="notes"
            placeholder="اكتب ملاحظاتك هنا..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
        </div>

        <div className="summary-details">
          <h2 className="summary-title">الفاتورة</h2>
          <div className="summary-row">
            <span>المبلغ الاجمالي:</span>
            <span className="total-price">{getTotalPrice().toFixed(0)} TL</span>
          </div>
        </div>

        <button className="checkout-btn" onClick={handleWhatsAppOrder}>
          ارسال الطلب عبر الواتساب  <FontAwesomeIcon icon={faWhatsapp} className='icon-btn'/>
        </button>
      </div>
    </div>
  );
}
