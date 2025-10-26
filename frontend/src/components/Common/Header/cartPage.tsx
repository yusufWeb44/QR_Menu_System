import React, { useState } from 'react';
import { ShoppingCart, Info, Map, Globe } from 'lucide-react';
import './cartPage.css'

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface PaymentMethod {
  id: string;
  label: string;
}

interface DeliveryMethod {
  id: string;
  label: string;
}

const CartPage: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 1, name: 'ساندويش شاورما دجاج عادي', price: 70, quantity: 2 },
    { id: 2, name: 'ساندويش شاورما دجاج حار', price: 75, quantity: 1 }
  ]);

  const [deliveryMethod, setDeliveryMethod] = useState<string>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<string>('cash');
  const [notes, setNotes] = useState<string>('');

  const deliveryMethods: DeliveryMethod[] = [
    { id: 'delivery', label: 'توصيل' },
    { id: 'pickup', label: 'استلام من المطعم' }
  ];

  const paymentMethods: PaymentMethod[] = [
    { id: 'cash', label: 'الدفع عند الباب' }
  ];

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const calculateTotal = (): number => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const handleWhatsAppOrder = () => {
    const orderText = cartItems
      .map(item => `${item.name} x${item.quantity} = ${item.price * item.quantity}₺`)
      .join('\n');
    const total = calculateTotal();
    const delivery = deliveryMethods.find(m => m.id === deliveryMethod)?.label;
    const payment = paymentMethods.find(m => m.id === paymentMethod)?.label;
    
    const message = encodeURIComponent(
      `طلب جديد:\n\n${orderText}\n\nالمجموع: ${total}₺\nطريقة الاستلام: ${delivery}\nطريقة الدفع: ${payment}${notes ? `\n\nملاحظات: ${notes}` : ''}`
    );
    
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Info className="w-6 h-6 text-[#27a297]" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Map className="w-6 h-6 text-[#27a297]" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Globe className="w-6 h-6 text-[#27a297]" />
              </button>
              <button className="p-2 rounded-lg bg-[#b8d4cf] transition-colors">
                <ShoppingCart className="w-6 h-6 text-white" />
              </button>
            </div>
            <div className="text-2xl font-bold text-[#27a297]">
              Chiki Crunch
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">السلة</h2>

        {/* Cart Items */}
        <div className="space-y-4 mb-6">
          {cartItems.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-sm p-4 flex items-center gap-4"
            >
              <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0"></div>
              
              <div className="flex-grow">
                <h3 className="font-semibold text-gray-800 mb-1">{item.name}</h3>
                <div className="text-[#27a297] font-medium">{item.price}₺</div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="w-8 h-8 rounded-full bg-[#27a297] text-white font-bold hover:bg-[#1f8179] transition-colors"
                >
                  +
                </button>
                <div className="w-8 text-center font-semibold text-gray-800">
                  {item.quantity}
                </div>
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="w-8 h-8 rounded-full bg-gray-300 text-gray-700 font-bold hover:bg-gray-400 transition-colors"
                >
                  −
                </button>
              </div>

              <div className="text-lg font-bold text-gray-800 min-w-[80px] text-left">
                {item.price * item.quantity}₺
              </div>
            </div>
          ))}
        </div>

        {/* Delivery Method */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <h3 className="font-bold text-gray-800 mb-4">طريقة الاستلام</h3>
          <div className="flex gap-3 mb-3">
            {deliveryMethods.map(method => (
              <label
                key={method.id}
                className={`flex-1 px-4 py-3 rounded-lg border-2 cursor-pointer transition-all ${
                  deliveryMethod === method.id
                    ? 'border-[#27a297] bg-[#27a297]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  value={method.id}
                  checked={deliveryMethod === method.id}
                  onChange={(e) => setDeliveryMethod(e.target.value)}
                  className="sr-only"
                />
                <span className="font-medium text-gray-700">{method.label}</span>
              </label>
            ))}
          </div>
          <p className="text-sm text-gray-500">
            يتم الاتفاق على اجور التوصيل حسب المسافه بينك و بين المطعم
          </p>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <h3 className="font-bold text-gray-800 mb-4">طريقة الدفع</h3>
          <div className="flex gap-3">
            {paymentMethods.map(method => (
              <label
                key={method.id}
                className={`flex-1 px-4 py-3 rounded-lg border-2 cursor-pointer transition-all ${
                  paymentMethod === method.id
                    ? 'border-[#27a297] bg-[#27a297]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={method.id}
                  checked={paymentMethod === method.id}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="sr-only"
                />
                <span className="font-medium text-gray-700">{method.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <h3 className="font-bold text-gray-800 mb-4">إضافة ملاحظات</h3>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="اكتب ملاحظاتك هنا..."
            className="w-full p-3 border-2 border-gray-200 rounded-lg resize-none focus:border-[#27a297] focus:outline-none transition-colors"
            rows={4}
          />
        </div>

        {/* Total */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h3 className="font-bold text-gray-800 mb-4 text-lg">الفاتورة</h3>
          <div className="flex items-center justify-between text-lg mb-3">
            <span className="text-gray-600">المبلغ الإجمالي:</span>
            <span className="font-bold text-[#27a297] text-xl">
              {calculateTotal()}₺
            </span>
          </div>
          <hr className="border-gray-200" />
        </div>

        {/* WhatsApp Button */}
        <button
          onClick={handleWhatsAppOrder}
          className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-3 transition-colors shadow-lg"
        >
          إرسال الطلب عبر واتساب
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="white"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </button>
      </main>
    </div>
  );
};

export default CartPage;