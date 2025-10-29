// CartContext.tsx
import { createContext, useContext, useState, type ReactNode } from 'react';

interface CartItem {
  id: number;
  name: string;
  pic: string;
  about?: string; // إضافة الوصف
  price: number;
  discount: number;
  count: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, count: number) => void;
  getTotalPrice: () => number;
  getItemsCount: () => number; // عدد الأصناف بالسلة
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(i => i.id === item.id);
      
      if (existingItem) {
        return prevCart.map(i =>
          i.id === item.id
            ? { ...i, count: i.count + item.count }
            : i
        );
      }
      
      return [...prevCart, item];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, count: number) => {
    if (count < 1) return; // منع الكمية تصير صفر
    
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, count } : item
      )
    );
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      const itemPrice = item.price * item.count * (1 - item.discount / 100);
      return total + itemPrice;
    }, 0);
  };

  const getItemsCount = () => {
    return cart.reduce((total, item) => total + item.count, 0);
  };

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        getTotalPrice,
        getItemsCount 
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}