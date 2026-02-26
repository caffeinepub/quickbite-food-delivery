import { useState, useCallback, useEffect } from 'react';

const ORDER_COUNT_KEY = 'quickbite_order_count';
const DISCOUNT_THRESHOLD = 3;
const DISCOUNT_RATE = 0.20;

export function useLoyalty() {
  const [orderCount, setOrderCount] = useState<number>(() => {
    const stored = localStorage.getItem(ORDER_COUNT_KEY);
    return stored ? parseInt(stored, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem(ORDER_COUNT_KEY, String(orderCount));
  }, [orderCount]);

  const isDiscountUnlocked = orderCount >= DISCOUNT_THRESHOLD;

  const incrementOrderCount = useCallback(() => {
    setOrderCount(prev => {
      const next = prev + 1;
      localStorage.setItem(ORDER_COUNT_KEY, String(next));
      return next;
    });
  }, []);

  const applyDiscount = useCallback((amount: number) => {
    if (isDiscountUnlocked) {
      return amount * (1 - DISCOUNT_RATE);
    }
    return amount;
  }, [isDiscountUnlocked]);

  const discountAmount = useCallback((amount: number) => {
    if (isDiscountUnlocked) {
      return amount * DISCOUNT_RATE;
    }
    return 0;
  }, [isDiscountUnlocked]);

  return {
    orderCount,
    isDiscountUnlocked,
    incrementOrderCount,
    applyDiscount,
    discountAmount,
    DISCOUNT_THRESHOLD,
    DISCOUNT_RATE,
  };
}
