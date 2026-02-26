import React from 'react';
import { Gift, Star, CheckCircle } from 'lucide-react';

interface LoyaltyBannerProps {
  orderCount: number;
  isDiscountUnlocked: boolean;
  threshold: number;
}

export function LoyaltyBanner({ orderCount, isDiscountUnlocked, threshold }: LoyaltyBannerProps) {
  if (isDiscountUnlocked) {
    return (
      <div className="loyalty-gradient text-white rounded-xl p-3 flex items-center gap-3 animate-fade-in">
        <div className="bg-white/20 rounded-full p-1.5 flex-shrink-0">
          <CheckCircle className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-bold text-sm">🎉 LOYALTY DISCOUNT APPLIED!</p>
          <p className="text-xs text-green-100 font-semibold">20% OFF on your order</p>
        </div>
        <div className="ml-auto bg-white/20 rounded-lg px-2 py-1">
          <span className="font-black text-white text-sm">-20%</span>
        </div>
      </div>
    );
  }

  const remaining = threshold - orderCount;
  const progress = (orderCount / threshold) * 100;

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
      <div className="flex items-center gap-2 mb-2">
        <Gift className="w-4 h-4 text-yellow-600 flex-shrink-0" />
        <p className="text-yellow-800 text-xs font-bold">
          {orderCount}/{threshold} orders to unlock 20% discount
        </p>
        <Star className="w-3.5 h-3.5 text-yellow-500 ml-auto flex-shrink-0" />
      </div>
      <div className="w-full bg-yellow-200 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-yellow-400 to-amber-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-yellow-700 text-xs mt-1.5 font-medium">
        {remaining} more order{remaining !== 1 ? 's' : ''} to go! 🎁
      </p>
    </div>
  );
}
