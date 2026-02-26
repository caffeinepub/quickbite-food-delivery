import React, { useEffect, useState } from 'react';
import { CheckCircle, Home, Clock, MapPin, Package, CreditCard, Navigation } from 'lucide-react';
import { Order } from '../hooks/useOrderHistory';
import { CongratulationsAnimation } from '../components/CongratulationsAnimation';
import { OrderTracker } from '../components/OrderTracker';

interface OrderConfirmationPageProps {
  order: Order;
  onGoHome: () => void;
  onViewHistory: () => void;
}

export function OrderConfirmationPage({ order, onGoHome, onViewHistory }: OrderConfirmationPageProps) {
  const [showContent, setShowContent] = useState(false);
  const [showCongrats, setShowCongrats] = useState(true);
  const [showTracker, setShowTracker] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const estimatedTime = Math.floor(Math.random() * 15) + 25; // 25-40 mins

  return (
    <>
      {/* Congratulations overlay animation */}
      <CongratulationsAnimation
        show={showCongrats}
        onDone={() => setShowCongrats(false)}
      />

      {/* Order Tracker modal */}
      {showTracker && (
        <OrderTracker
          orderId={order.id}
          onClose={() => setShowTracker(false)}
          onGoHome={onGoHome}
        />
      )}

      <div className="min-h-screen bg-background flex flex-col items-center justify-start py-8 px-4">
        <div className={`w-full max-w-md transition-all duration-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Success icon */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-4 animate-bounce-in">
              <CheckCircle className="w-14 h-14 text-green-500" />
            </div>
            <h1 className="font-heading font-black text-gray-900 text-3xl mb-2">
              Order Placed! 🎉
            </h1>
            <p className="text-gray-500 text-base">
              Your delicious food is being prepared
            </p>
          </div>

          {/* Order ID card */}
          <div className="bg-white rounded-2xl shadow-card p-5 mb-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-brand-dark" />
                <span className="font-heading font-bold text-gray-900">Order ID</span>
              </div>
              <span className="font-heading font-black text-brand-dark text-lg">#{order.id}</span>
            </div>

            <div className="flex items-center gap-2 bg-yellow-50 rounded-xl p-3 mb-3">
              <Clock className="w-4 h-4 text-yellow-600 flex-shrink-0" />
              <span className="text-yellow-800 text-sm font-bold">
                Estimated delivery: {estimatedTime}–{estimatedTime + 5} mins
              </span>
            </div>

            <div className="flex items-start gap-2 bg-gray-50 rounded-xl p-3 mb-3">
              <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
              <p className="text-gray-600 text-sm">{order.address}</p>
            </div>

            <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
              <CreditCard className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <p className="text-gray-600 text-sm font-semibold">{order.paymentMethod}</p>
            </div>
          </div>

          {/* Items summary */}
          <div className="bg-white rounded-2xl shadow-card p-5 mb-4">
            <h3 className="font-heading font-bold text-gray-900 mb-3">Items Ordered</h3>
            <div className="space-y-2 mb-4">
              {order.items.map(ci => (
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
                  <span className="font-bold text-gray-700 text-sm">₹{ci.item.price * ci.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-3 space-y-1">
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-xs text-green-600 font-semibold">
                  <span>Loyalty Discount</span>
                  <span>-₹{order.discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-xs text-gray-500">
                <span>Delivery</span>
                <span>{order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}</span>
              </div>
              <div className="flex justify-between font-heading font-extrabold text-gray-900">
                <span>Total Paid</span>
                <span className="text-brand-dark">₹{order.total}</span>
              </div>
            </div>
          </div>

          {/* Track My Order button - prominent */}
          <button
            onClick={() => setShowTracker(true)}
            className="w-full mb-3 relative overflow-hidden bg-gray-900 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-gray-800 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Navigation className="w-5 h-5 text-yellow-400" />
            <span>Track My Order</span>
            <span className="ml-1 inline-flex items-center gap-1 bg-yellow-400 text-gray-900 text-xs font-black px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-900 animate-pulse inline-block" />
              Live
            </span>
          </button>

          {/* Action buttons */}
          <div className="space-y-3">
            <button
              onClick={onGoHome}
              className="w-full btn-primary-gradient text-gray-900 font-bold py-3.5 rounded-2xl shadow-btn hover:shadow-btn-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              Back to Menu
            </button>
            <button
              onClick={onViewHistory}
              className="w-full bg-white border-2 border-yellow-300 text-gray-900 font-bold py-3.5 rounded-2xl hover:bg-yellow-50 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Package className="w-5 h-5 text-brand-dark" />
              View Order History
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
