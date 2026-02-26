import React, { useState, useCallback } from 'react';
import { useAuth } from './hooks/useAuth';
import { useCart } from './hooks/useCart';
import { useLoyalty } from './hooks/useLoyalty';
import { useOrderHistory, Order } from './hooks/useOrderHistory';
import { Header } from './components/Header';
import { CartSidebar } from './components/CartSidebar';
import { PhoneLoginPage } from './pages/PhoneLoginPage';
import { OTPVerificationPage } from './pages/OTPVerificationPage';
import { MenuPage } from './pages/MenuPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrderHistoryPage } from './pages/OrderHistoryPage';
import { MenuItem } from './data/menuItems';

type Page = 'menu' | 'checkout' | 'confirmation' | 'history';
type AuthStep = 'phone' | 'otp';

export default function App() {
  const { phone, isLoggedIn, login, logout } = useAuth();
  const {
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
  } = useCart();
  const {
    orderCount,
    isDiscountUnlocked,
    incrementOrderCount,
    applyDiscount,
    discountAmount,
  } = useLoyalty();
  const { orders, addOrder, refreshOrders } = useOrderHistory();

  const [authStep, setAuthStep] = useState<AuthStep>('phone');
  const [pendingPhone, setPendingPhone] = useState('');
  const [currentPage, setCurrentPage] = useState<Page>('menu');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  // Computed totals with discount
  const discountAmt = discountAmount(subtotal);
  const discountedSubtotal = applyDiscount(subtotal);
  const total = discountedSubtotal + deliveryFee;

  // Auth handlers
  const handlePhoneSubmit = useCallback((phoneNumber: string) => {
    setPendingPhone(phoneNumber);
    setAuthStep('otp');
  }, []);

  const handleOTPVerify = useCallback(() => {
    login(pendingPhone);
  }, [login, pendingPhone]);

  const handleBack = useCallback(() => {
    setAuthStep('phone');
  }, []);

  const handleLogout = useCallback(() => {
    logout();
    setAuthStep('phone');
    setPendingPhone('');
    setCurrentPage('menu');
    setIsCartOpen(false);
  }, [logout]);

  // Cart handlers
  const handleAddItem = useCallback((item: MenuItem) => {
    addItem(item);
  }, [addItem]);

  const handleIncreaseItem = useCallback((itemId: string) => {
    const ci = cartItems.find(c => c.item.id === itemId);
    if (ci) updateQuantity(itemId, ci.quantity + 1);
  }, [cartItems, updateQuantity]);

  const handleDecreaseItem = useCallback((itemId: string) => {
    const ci = cartItems.find(c => c.item.id === itemId);
    if (ci) updateQuantity(itemId, ci.quantity - 1);
  }, [cartItems, updateQuantity]);

  // Checkout handlers
  const handleCheckout = useCallback(() => {
    setIsCartOpen(false);
    setCurrentPage('checkout');
  }, []);

  const handlePlaceOrder = useCallback((address: string, paymentMethod: string) => {
    const orderId = `QB${Date.now().toString(36).toUpperCase()}`;
    const order: Order = {
      id: orderId,
      timestamp: Date.now(),
      items: [...cartItems],
      subtotal,
      deliveryFee,
      discountAmount: discountAmt,
      total,
      address,
      paymentMethod,
      phone: phone || '',
    };
    addOrder(order);
    incrementOrderCount();
    clearCart();
    setLastOrder(order);
    setCurrentPage('confirmation');
  }, [cartItems, subtotal, deliveryFee, discountAmt, total, phone, addOrder, incrementOrderCount, clearCart]);

  // Not logged in
  if (!isLoggedIn) {
    if (authStep === 'phone') {
      return <PhoneLoginPage onSubmit={handlePhoneSubmit} />;
    }
    return (
      <OTPVerificationPage
        phone={pendingPhone}
        onVerify={handleOTPVerify}
        onBack={handleBack}
      />
    );
  }

  // Logged in
  return (
    <div className="min-h-screen bg-background">
      <Header
        phone={phone}
        totalItems={totalItems}
        onCartClick={() => setIsCartOpen(true)}
        onHistoryClick={() => setCurrentPage('history')}
        onLogoClick={() => setCurrentPage('menu')}
        onLogout={handleLogout}
        currentPage={currentPage}
      />

      {currentPage === 'menu' && (
        <MenuPage
          onAddItem={handleAddItem}
          onIncreaseItem={handleIncreaseItem}
          onDecreaseItem={handleDecreaseItem}
          getItemQuantity={getItemQuantity}
        />
      )}

      {currentPage === 'checkout' && (
        <CheckoutPage
          cartItems={cartItems}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          isDiscountUnlocked={isDiscountUnlocked}
          discountAmount={discountAmt}
          total={total}
          orderCount={orderCount}
          phone={phone || ''}
          onBack={() => setCurrentPage('menu')}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {currentPage === 'confirmation' && lastOrder && (
        <OrderConfirmationPage
          order={lastOrder}
          onGoHome={() => setCurrentPage('menu')}
          onViewHistory={() => setCurrentPage('history')}
        />
      )}

      {currentPage === 'history' && (
        <OrderHistoryPage
          orders={orders}
          onBack={() => setCurrentPage('menu')}
          onRefresh={refreshOrders}
        />
      )}

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        subtotal={subtotal}
        deliveryFee={deliveryFee}
        freeDeliveryThreshold={FREE_DELIVERY_THRESHOLD}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
        orderCount={orderCount}
        isDiscountUnlocked={isDiscountUnlocked}
        discountAmount={discountAmt}
        total={total}
      />

      {/* Floating cart button (mobile) */}
      {totalItems > 0 && currentPage === 'menu' && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 right-6 z-40 btn-primary-gradient text-gray-900 font-bold px-5 py-3.5 rounded-2xl shadow-btn hover:shadow-btn-hover hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 md:hidden"
        >
          <span className="text-lg">🛒</span>
          <span>{totalItems} item{totalItems !== 1 ? 's' : ''}</span>
          <span className="bg-black/10 rounded-lg px-2 py-0.5 text-sm font-black">
            ₹{total}
          </span>
        </button>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-6 mt-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} QuickBite. All rights reserved.
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Built with{' '}
            <span className="text-yellow-500">❤️</span>
            {' '}using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'quickbite')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-dark font-semibold hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
