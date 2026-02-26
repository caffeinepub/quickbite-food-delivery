import React from 'react';
import { ShoppingCart, UtensilsCrossed, History, LogOut, Phone } from 'lucide-react';

interface HeaderProps {
  phone: string | null;
  totalItems: number;
  onCartClick: () => void;
  onHistoryClick: () => void;
  onLogoClick: () => void;
  onLogout: () => void;
  currentPage: string;
}

export function Header({
  phone,
  totalItems,
  onCartClick,
  onHistoryClick,
  onLogoClick,
  onLogout,
  currentPage,
}: HeaderProps) {
  return (
    <header className="header-gradient sticky top-0 z-40 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={onLogoClick}
          className="flex items-center gap-2 group"
        >
          <div className="flex items-center gap-2">
            <div className="bg-black/10 rounded-xl p-1.5">
              <UtensilsCrossed className="w-6 h-6 text-gray-900" />
            </div>
            <span className="font-heading font-extrabold text-gray-900 text-xl md:text-2xl tracking-tight">
              Quick<span className="text-white font-black drop-shadow-sm">Bite</span>
            </span>
          </div>
        </button>

        {/* Right side */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Phone display */}
          {phone && (
            <div className="hidden sm:flex items-center gap-1.5 bg-black/10 rounded-full px-3 py-1.5">
              <Phone className="w-3.5 h-3.5 text-gray-800" />
              <span className="text-gray-900 text-sm font-semibold">{phone}</span>
            </div>
          )}

          {/* Order History */}
          <button
            onClick={onHistoryClick}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all duration-200 ${
              currentPage === 'history'
                ? 'bg-gray-900 text-yellow-400 font-bold'
                : 'bg-black/10 text-gray-900 hover:bg-black/20'
            }`}
          >
            <History className="w-4 h-4" />
            <span className="hidden md:inline text-sm font-semibold">Orders</span>
          </button>

          {/* Cart Button */}
          <button
            onClick={onCartClick}
            className="relative flex items-center gap-1.5 bg-black/10 hover:bg-black/20 text-gray-900 px-3 py-2 rounded-xl transition-all duration-200"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="hidden md:inline text-sm font-semibold">Cart</span>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-gray-900 text-yellow-400 text-xs font-black rounded-full w-5 h-5 flex items-center justify-center pulse-badge">
                {totalItems > 99 ? '99+' : totalItems}
              </span>
            )}
          </button>

          {/* Logout */}
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 bg-black/10 hover:bg-black/20 text-gray-900 px-3 py-2 rounded-xl transition-all duration-200"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden md:inline text-sm font-semibold">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
