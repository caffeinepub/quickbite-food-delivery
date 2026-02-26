import React from 'react';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { CartItem } from '../hooks/useCart';
import { LoyaltyBanner } from './LoyaltyBanner';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  subtotal: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
  orderCount: number;
  isDiscountUnlocked: boolean;
  discountAmount: number;
  total: number;
}

export function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  deliveryFee,
  freeDeliveryThreshold,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  orderCount,
  isDiscountUnlocked,
  discountAmount,
  total,
}: CartSidebarProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="header-gradient px-5 py-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-gray-900" />
            <h2 className="font-heading font-bold text-gray-900 text-lg">Your Cart</h2>
            {cartItems.length > 0 && (
              <span className="bg-black/10 text-gray-900 text-xs font-bold px-2 py-0.5 rounded-full">
                {cartItems.reduce((s, ci) => s + ci.quantity, 0)} items
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="bg-black/10 hover:bg-black/20 text-gray-900 rounded-xl p-2 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
            <div className="text-6xl">🛒</div>
            <h3 className="font-heading font-bold text-gray-700 text-xl">Your cart is empty</h3>
            <p className="text-gray-500 text-sm text-center">
              Add some delicious items from our menu!
            </p>
            <button
              onClick={onClose}
              className="btn-primary-gradient text-gray-900 font-bold px-6 py-3 rounded-xl shadow-btn hover:shadow-btn-hover transition-all"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {/* Loyalty Banner */}
              <LoyaltyBanner
                orderCount={orderCount}
                isDiscountUnlocked={isDiscountUnlocked}
                threshold={3}
              />

              {/* Free delivery progress */}
              {subtotal < freeDeliveryThreshold && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-xs text-yellow-800 font-semibold">
                  🚚 Add ₹{(freeDeliveryThreshold - subtotal)} more for FREE delivery!
                </div>
              )}

              {/* Cart items */}
              {cartItems.map(ci => (
                <div key={ci.item.id} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                  <img
                    src={ci.item.image}
                    alt={ci.item.name}
                    className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 text-sm truncate">{ci.item.name}</p>
                    <p className="text-brand-dark font-bold text-sm">
                      ₹{ci.item.price * ci.quantity}
                    </p>
                    <p className="text-gray-400 text-xs">₹{ci.item.price} each</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => onRemoveItem(ci.item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center gap-1.5 bg-white rounded-lg border border-gray-200 p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(ci.item.id, ci.quantity - 1)}
                        className="w-6 h-6 rounded-md bg-gray-100 hover:bg-brand-primary hover:text-gray-900 text-gray-600 flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-bold text-gray-900 text-sm w-5 text-center">
                        {ci.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(ci.item.id, ci.quantity + 1)}
                        className="w-6 h-6 rounded-md bg-gray-100 hover:bg-brand-primary hover:text-gray-900 text-gray-600 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer / Summary */}
            <div className="border-t border-gray-100 px-4 py-4 space-y-2 flex-shrink-0 bg-white">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                {isDiscountUnlocked ? (
                  <div className="text-right">
                    <span className="line-through text-gray-400 mr-2">₹{subtotal}</span>
                    <span className="font-bold text-green-600">₹{subtotal - discountAmount}</span>
                  </div>
                ) : (
                  <span className="font-semibold">₹{subtotal}</span>
                )}
              </div>

              {isDiscountUnlocked && (
                <div className="flex justify-between text-sm text-green-600 font-semibold">
                  <span>Loyalty Discount (20%)</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between text-sm text-gray-600">
                <span>Delivery Fee</span>
                {deliveryFee === 0 ? (
                  <span className="font-semibold text-green-600">FREE 🎉</span>
                ) : (
                  <span className="font-semibold">₹{deliveryFee}</span>
                )}
              </div>

              <div className="border-t border-gray-100 pt-2 flex justify-between font-heading font-extrabold text-gray-900">
                <span>Total</span>
                <span className="text-brand-dark text-lg">₹{total}</span>
              </div>

              <button
                onClick={onCheckout}
                className="w-full btn-primary-gradient text-gray-900 font-bold py-3.5 rounded-xl shadow-btn hover:shadow-btn-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-base mt-2"
              >
                Proceed to Checkout →
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
