import React, { useEffect, useState } from 'react';
import { X, CheckCircle, Circle, Package, ChefHat, Bike, Home } from 'lucide-react';

interface OrderTrackerProps {
  orderId: string;
  onClose: () => void;
  onGoHome: () => void;
}

const STAGES = [
  {
    label: 'Order Placed',
    description: 'We received your order!',
    icon: Package,
    color: 'text-blue-500',
    bg: 'bg-blue-100',
    activeBg: 'bg-blue-500',
  },
  {
    label: 'Preparing',
    description: 'Our chefs are cooking your food',
    icon: ChefHat,
    color: 'text-orange-500',
    bg: 'bg-orange-100',
    activeBg: 'bg-orange-500',
  },
  {
    label: 'Out for Delivery',
    description: 'Your order is on the way!',
    icon: Bike,
    color: 'text-purple-500',
    bg: 'bg-purple-100',
    activeBg: 'bg-purple-500',
  },
  {
    label: 'Delivered',
    description: 'Enjoy your meal! 😋',
    icon: Home,
    color: 'text-green-500',
    bg: 'bg-green-100',
    activeBg: 'bg-green-500',
  },
];

const STAGE_DURATIONS = [0, 8000, 16000, 26000]; // ms after mount to reach each stage

export function OrderTracker({ orderId, onClose, onGoHome }: OrderTrackerProps) {
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    const timers = STAGE_DURATIONS.slice(1).map((delay, i) =>
      setTimeout(() => setCurrentStage(i + 1), delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 pb-8 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-heading font-black text-gray-900 text-xl">Track My Order</h2>
            <p className="text-gray-400 text-xs font-semibold mt-0.5">Order #{orderId}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Stepper */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-gray-100" />
          {/* Progress line */}
          <div
            className="absolute left-5 top-5 w-0.5 bg-gradient-to-b from-yellow-400 to-yellow-600 transition-all duration-1000"
            style={{
              height: currentStage === 0
                ? '0%'
                : `${(currentStage / (STAGES.length - 1)) * 100}%`,
            }}
          />

          <div className="space-y-6">
            {STAGES.map((stage, idx) => {
              const isCompleted = idx < currentStage;
              const isActive = idx === currentStage;
              const isPending = idx > currentStage;
              const Icon = stage.icon;

              return (
                <div key={stage.label} className="flex items-start gap-4 relative">
                  {/* Icon circle */}
                  <div
                    className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500
                      ${isCompleted ? 'bg-yellow-400 shadow-md' : ''}
                      ${isActive ? `${stage.bg} ring-2 ring-offset-2 ring-yellow-400 shadow-lg scale-110` : ''}
                      ${isPending ? 'bg-gray-100' : ''}
                    `}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5 text-gray-900" />
                    ) : (
                      <Icon
                        className={`w-5 h-5 ${isActive ? stage.color : 'text-gray-300'} transition-colors duration-500`}
                      />
                    )}
                    {isActive && (
                      <span className="absolute inset-0 rounded-full animate-ping-slow bg-yellow-300 opacity-40" />
                    )}
                  </div>

                  {/* Text */}
                  <div className="pt-1.5">
                    <p
                      className={`font-heading font-bold text-sm transition-colors duration-500
                        ${isCompleted ? 'text-gray-400 line-through' : ''}
                        ${isActive ? 'text-gray-900' : ''}
                        ${isPending ? 'text-gray-300' : ''}
                      `}
                    >
                      {stage.label}
                    </p>
                    {isActive && (
                      <p className="text-gray-500 text-xs mt-0.5 animate-fade-in">
                        {stage.description}
                      </p>
                    )}
                    {isCompleted && (
                      <p className="text-green-500 text-xs mt-0.5 font-semibold">✓ Done</p>
                    )}
                  </div>

                  {/* Active badge */}
                  {isActive && (
                    <div className="ml-auto flex-shrink-0 pt-1.5">
                      <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse inline-block" />
                        Live
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ETA bar */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex items-center gap-3">
          <span className="text-2xl">🛵</span>
          <div>
            <p className="font-bold text-gray-900 text-sm">
              {currentStage < 3 ? 'Estimated arrival in 25–35 mins' : 'Your order has arrived! 🎉'}
            </p>
            <p className="text-gray-400 text-xs mt-0.5">
              {currentStage < 3 ? 'We\'ll keep you updated' : 'Enjoy your meal!'}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex gap-3">
          <button
            onClick={onGoHome}
            className="flex-1 btn-primary-gradient text-gray-900 font-bold py-3 rounded-2xl shadow-btn hover:shadow-btn-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-sm"
          >
            Back to Menu
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-2xl hover:bg-gray-200 transition-all duration-200 text-sm"
          >
            Close Tracker
          </button>
        </div>
      </div>
    </div>
  );
}
