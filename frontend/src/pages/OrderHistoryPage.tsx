import React, { useEffect } from 'react';
import { ArrowLeft, Package, Clock, MapPin, ShoppingBag } from 'lucide-react';
import { Order } from '../hooks/useOrderHistory';

interface OrderHistoryPageProps {
  orders: Order[];
  onBack: () => void;
  onRefresh: () => void;
}

function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function OrderHistoryPage({ orders, onBack, onRefresh }: OrderHistoryPageProps) {
  useEffect(() => {
    onRefresh();
  }, []);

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
          <h1 className="font-heading font-bold text-gray-900 text-xl">Order History</h1>
          {orders.length > 0 && (
            <span className="bg-black/10 text-gray-900 text-xs font-bold px-2 py-1 rounded-full ml-auto">
              {orders.length} order{orders.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {orders.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="font-heading font-bold text-gray-700 text-2xl mb-2">No orders yet</h3>
            <p className="text-gray-500 text-sm mb-6">
              Your order history will appear here after you place your first order
            </p>
            <button
              onClick={onBack}
              className="btn-primary-gradient text-gray-900 font-bold px-8 py-3 rounded-xl shadow-btn hover:shadow-btn-hover transition-all"
            >
              Start Ordering 🍔
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-white rounded-2xl shadow-card overflow-hidden">
                {/* Order header */}
                <div className="bg-yellow-50 border-b border-yellow-100 px-5 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-brand-dark" />
                    <span className="font-heading font-bold text-brand-dark text-sm">
                      #{order.id}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{formatDate(order.timestamp)}</span>
                  </div>
                </div>

                <div className="p-5">
                  {/* Items */}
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
                          <p className="text-gray-500 text-xs">x{ci.quantity} • ₹{ci.item.price} each</p>
                        </div>
                        <span className="font-bold text-gray-700 text-sm">
                          ₹{ci.item.price * ci.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-2 mb-3 bg-gray-50 rounded-xl p-3">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-600 text-xs">{order.address}</p>
                  </div>

                  {/* Totals */}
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

                  {/* Payment badge */}
                  <div className="mt-3 flex items-center justify-between">
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                      ✓ Delivered
                    </span>
                    <span className="text-gray-500 text-xs font-semibold">{order.paymentMethod}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
