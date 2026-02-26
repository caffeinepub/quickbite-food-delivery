import React, { useState } from 'react';
import { ArrowLeft, MapPin, CreditCard, Banknote, CheckCircle, Loader2, Smartphone, Wallet } from 'lucide-react';
import { CartItem } from '../hooks/useCart';
import { LoyaltyBanner } from '../components/LoyaltyBanner';

type PaymentMethod = 'cod' | 'card' | 'phonepe' | 'googlepay';

interface CheckoutPageProps {
  cartItems: CartItem[];
  subtotal: number;
  deliveryFee: number;
  isDiscountUnlocked: boolean;
  discountAmount: number;
  total: number;
  orderCount: number;
  phone: string;
  onBack: () => void;
  onPlaceOrder: (address: string, paymentMethod: string) => void;
}

const PAYMENT_METHODS: { id: PaymentMethod; label: string; subtitle: string; icon: React.ReactNode; color: string }[] = [
  {
    id: 'cod',
    label: 'Cash on Delivery',
    subtitle: 'Pay when your order arrives',
    icon: <Banknote className="w-5 h-5 text-green-600" />,
    color: 'text-green-600',
  },
  {
    id: 'card',
    label: 'Card Payment',
    subtitle: 'Visa, Mastercard, RuPay accepted',
    icon: <CreditCard className="w-5 h-5 text-blue-600" />,
    color: 'text-blue-600',
  },
  {
    id: 'phonepe',
    label: 'PhonePe',
    subtitle: 'Pay via PhonePe UPI',
    icon: (
      <div className="w-5 h-5 rounded-full flex items-center justify-center bg-purple-600">
        <span className="text-white font-black text-xs leading-none">P</span>
      </div>
    ),
    color: 'text-purple-600',
  },
  {
    id: 'googlepay',
    label: 'Google Pay',
    subtitle: 'Pay via Google Pay UPI',
    icon: (
      <div className="w-5 h-5 rounded-full flex items-center justify-center bg-white border border-gray-200 shadow-sm">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none">
          <path d="M12 11.5v1.5h3.5c-.15.9-.6 1.65-1.25 2.15l2 1.55c1.15-1.05 1.8-2.6 1.8-4.45 0-.45-.04-.88-.11-1.3H12z" fill="#4285F4"/>
          <path d="M6.3 14.69l-.45.35-1.6 1.25C5.4 17.9 7.55 19 10 19c2.7 0 4.96-.9 6.6-2.45l-2-1.55c-.9.6-2.05.95-3.35.95-2.55 0-4.7-1.7-5.5-4z" fill="#34A853"/>
          <path d="M4.25 7.71C3.8 8.65 3.5 9.8 3.5 11s.3 2.35.75 3.29l2.05-1.6C6.1 12.2 6 11.6 6 11s.1-1.2.3-1.69L4.25 7.71z" fill="#FBBC05"/>
          <path d="M10 6.5c1.4 0 2.65.5 3.65 1.45l2.1-2.1C14.2 4.35 12.3 3.5 10 3.5 7.55 3.5 5.4 4.6 4.25 6.4l2.05 1.6C7.3 6.2 8.5 6.5 10 6.5z" fill="#EA4335"/>
        </svg>
      </div>
    ),
    color: 'text-gray-700',
  },
];

function getPaymentLabel(method: PaymentMethod): string {
  const found = PAYMENT_METHODS.find(m => m.id === method);
  return found ? found.label : 'Cash on Delivery';
}

export function CheckoutPage({
  cartItems,
  subtotal,
  deliveryFee,
  isDiscountUnlocked,
  discountAmount,
  total,
  orderCount,
  phone,
  onBack,
  onPlaceOrder,
}: CheckoutPageProps) {
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [isPlacing, setIsPlacing] = useState(false);
  const [errors, setErrors] = useState<{ address?: string }>({});

  const handlePlaceOrder = () => {
    const newErrors: { address?: string } = {};
    if (!address.trim() || address.trim().length < 10) {
      newErrors.address = 'Please enter a complete delivery address (min 10 characters)';
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setIsPlacing(true);
    setTimeout(() => {
      onPlaceOrder(address, getPaymentLabel(paymentMethod));
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="header-gradient px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <button
            onClick={onBack}
            className="bg-black/10 hover:bg-black/20 text-gray-900 rounded-xl p-2 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-heading font-bold text-gray-900 text-xl">Checkout</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {/* Loyalty Banner */}
        <LoyaltyBanner orderCount={orderCount} isDiscountUnlocked={isDiscountUnlocked} threshold={3} />

        {/* Delivery Address */}
        <div className="bg-white rounded-2xl shadow-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-yellow-100 rounded-xl p-2">
              <MapPin className="w-5 h-5 text-brand-dark" />
            </div>
            <h2 className="font-heading font-bold text-gray-900 text-lg">Delivery Address</h2>
          </div>
          <textarea
            value={address}
            onChange={e => {
              setAddress(e.target.value);
              setErrors({});
            }}
            placeholder="Enter your full delivery address (house no., street, city, pincode)"
            rows={3}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-900 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-yellow-100 transition-all resize-none"
          />
          {errors.address && (
            <p className="text-red-500 text-xs font-semibold mt-1.5">{errors.address}</p>
          )}
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl shadow-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-yellow-100 rounded-xl p-2">
              <Wallet className="w-5 h-5 text-brand-dark" />
            </div>
            <h2 className="font-heading font-bold text-gray-900 text-lg">Payment Method</h2>
          </div>
          <div className="space-y-3">
            {PAYMENT_METHODS.map(method => (
              <label
                key={method.id}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentMethod === method.id
                    ? 'border-brand-primary bg-yellow-50'
                    : 'border-gray-200 hover:border-yellow-200'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={method.id}
                  checked={paymentMethod === method.id}
                  onChange={() => setPaymentMethod(method.id)}
                  className="accent-yellow-500"
                />
                {method.icon}
                <div>
                  <p className="font-bold text-gray-900 text-sm">{method.label}</p>
                  <p className="text-gray-500 text-xs">{method.subtitle}</p>
                </div>
                {paymentMethod === method.id && (
                  <span className="ml-auto text-xs font-bold bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
                    Selected
                  </span>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl shadow-card p-5">
          <h2 className="font-heading font-bold text-gray-900 text-lg mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            {cartItems.map(ci => (
              <div key={ci.item.id} className="flex items-center gap-3">
                <img
                  src={ci.item.image}
                  alt={ci.item.name}
                  className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">{ci.item.name}</p>
                  <p className="text-gray-500 text-xs">x{ci.quantity}</p>
                </div>
                <span className="font-bold text-gray-900 text-sm">
                  ₹{ci.item.price * ci.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-3 space-y-2">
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

            <div className="border-t border-gray-100 pt-2 flex justify-between font-heading font-extrabold text-gray-900 text-lg">
              <span>Total</span>
              <span className="text-brand-dark">₹{total}</span>
            </div>
          </div>
        </div>

        {/* Place Order Button */}
        <button
          onClick={handlePlaceOrder}
          disabled={isPlacing}
          className="w-full btn-primary-gradient text-gray-900 font-bold py-4 rounded-2xl shadow-btn hover:shadow-btn-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 text-lg"
        >
          {isPlacing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Placing Order...
            </>
          ) : (
            <>
              <CheckCircle className="w-5 h-5" />
              Place Order • ₹{total}
            </>
          )}
        </button>

        <p className="text-center text-gray-400 text-xs pb-4">
          By placing this order, you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
}
