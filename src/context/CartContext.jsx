import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('cart', []);

  const addToCart = (item) => {
    setCart(prev => {
      const idx = prev.findIndex(i => i.name === item.name && i.size === item.size);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + 1 };
        return copy;
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQty = (index, delta) =>
    setCart(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], quantity: copy[index].quantity + delta };
      if (copy[index].quantity <= 0) copy.splice(index, 1);
      return copy;
    });

  const removeItem = (index) =>
    setCart(prev => prev.filter((_, i) => i !== index));

  const clearCart = () => setCart([]);

  const count = cart.reduce((s, i) => s + (i.quantity || 1), 0);
  const total = cart.reduce((s, i) => s + Number(i.price) * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeItem, clearCart, count, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);