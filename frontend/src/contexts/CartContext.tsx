import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface CartItem {
  id: number;
  name: string;
  pic: string;
  about: string;
  price: number;
  discount: number; // نسبة الخصم %
  count: number;    // الكمية
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, count: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "vecqr_cart"; // مفتاح التخزين المحلي

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // حفظ السلة بعد كل تعديل
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Error saving cart:", error);
    }
  }, [cart]);

  // إضافة عنصر جديد إلى السلة
  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);

      if (existing) {
        // لو المنتج موجود → زوّد الكمية فقط
        return prev.map((p) =>
          p.id === item.id ? { ...p, count: p.count + item.count } : p
        );
      }

      // منتج جديد
      return [...prev, item];
    });
  };

  // حذف عنصر من السلة
  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // تحديث الكمية
  const updateQuantity = (id: number, count: number) => {
    if (count <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, count } : item))
    );
  };

  // إفراغ السلة
  const clearCart = () => setCart([]);

  // حساب المجموع النهائي
  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      const discounted = item.price * (1 - item.discount / 100);
      return total + discounted * item.count;
    }, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// hook لاستخدام السلة في أي مكان
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}