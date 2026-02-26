import { useState, useEffect, useCallback } from 'react';

const PHONE_KEY = 'quickbite_phone';

export function useAuth() {
  const [phone, setPhone] = useState<string | null>(() => {
    return localStorage.getItem(PHONE_KEY);
  });

  const isLoggedIn = !!phone;

  const login = useCallback((phoneNumber: string) => {
    localStorage.setItem(PHONE_KEY, phoneNumber);
    setPhone(phoneNumber);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(PHONE_KEY);
    setPhone(null);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem(PHONE_KEY);
    if (stored) setPhone(stored);
  }, []);

  return { phone, isLoggedIn, login, logout };
}
