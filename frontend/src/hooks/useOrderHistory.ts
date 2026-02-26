import { useState, useCallback } from 'react';
import { CartItem } from './useCart';

const ORDER_HISTORY_KEY = 'quickbite_orders';

export interface Order {
  id: string;
  timestamp: number;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discountAmount: number;
  total: number;
  address: string;
  paymentMethod: string;
  phone: string;
}

export function useOrderHistory() {
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const stored = localStorage.getItem(ORDER_HISTORY_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const addOrder = useCallback((order: Order) => {
    setOrders(prev => {
      const updated = [order, ...prev];
      localStorage.setItem(ORDER_HISTORY_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const refreshOrders = useCallback(() => {
    try {
      const stored = localStorage.getItem(ORDER_HISTORY_KEY);
      setOrders(stored ? JSON.parse(stored) : []);
    } catch {
      setOrders([]);
    }
  }, []);

  return { orders, addOrder, refreshOrders };
}
