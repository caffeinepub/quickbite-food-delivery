import { useState, useCallback, useEffect } from 'react';
import { MenuItem } from '../data/menuItems';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

const CART_KEY = 'quickbite_cart';
export const DELIVERY_FEE = 49;
export const FREE_DELIVERY_THRESHOLD = 499;

export function useCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(CART_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addItem = useCallback((item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(ci => ci.item.id === item.id);
      if (existing) {
        return prev.map(ci =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setCartItems(prev => prev.filter(ci => ci.item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(prev => prev.filter(ci => ci.item.id !== itemId));
    } else {
      setCartItems(prev =>
        prev.map(ci => ci.item.id === itemId ? { ...ci, quantity } : ci)
      );
    }
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const getItemQuantity = useCallback((itemId: string) => {
    return cartItems.find(ci => ci.item.id === itemId)?.quantity ?? 0;
  }, [cartItems]);

  const subtotal = cartItems.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const totalItems = cartItems.reduce((sum, ci) => sum + ci.quantity, 0);
  const deliveryFee = subtotal > 0 && subtotal <= FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0;

  return {
    cartItems,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getItemQuantity,
    subtotal,
    totalItems,
    deliveryFee,
    DELIVERY_FEE,
    FREE_DELIVERY_THRESHOLD,
  };
}
