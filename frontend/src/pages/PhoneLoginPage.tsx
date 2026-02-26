import React, { useState } from 'react';
import { UtensilsCrossed, Phone, ArrowRight, ChevronDown } from 'lucide-react';

const COUNTRY_CODES = [
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+1', flag: '🇺🇸', name: 'USA' },
  { code: '+44', flag: '🇬🇧', name: 'UK' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore' },
];

interface PhoneLoginPageProps {
  onSubmit: (phone: string) => void;
}

export function PhoneLoginPage({ onSubmit }: PhoneLoginPageProps) {
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [error, setError] = useState('');

  const selectedCountry = COUNTRY_CODES.find(c => c.code === countryCode) || COUNTRY_CODES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phoneNumber.replace(/\D/g, '');
    if (cleaned.length < 7 || cleaned.length > 15) {
      setError('Please enter a valid phone number');
      return;
    }
    setError('');
    onSubmit(`${countryCode} ${cleaned}`);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top gradient section */}
      <div className="header-gradient flex-shrink-0 pt-16 pb-20 px-6 text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-white/20 rounded-3xl p-4">
            <UtensilsCrossed className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="font-heading font-black text-white text-4xl mb-2">
          Quick<span className="text-yellow-300">Bite</span>
        </h1>
        <p className="text-white/80 text-base font-medium">
          Delicious food, delivered fast 🚀
        </p>
      </div>

      {/* Card */}
      <div className="flex-1 flex flex-col items-center px-4 -mt-8">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-orange-100 rounded-2xl p-2.5">
              <Phone className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-gray-900 text-xl">Login / Sign Up</h2>
              <p className="text-gray-500 text-sm">Enter your phone number to continue</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Phone Number
              </label>
              <div className="flex gap-2">
                {/* Country code selector */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-xl px-3 py-3 text-sm font-bold text-gray-700 transition-colors whitespace-nowrap"
                  >
                    <span>{selectedCountry.flag}</span>
                    <span>{countryCode}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                  </button>

                  {showDropdown && (
                    <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-10 min-w-[180px] overflow-hidden">
                      {COUNTRY_CODES.map(c => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => {
                            setCountryCode(c.code);
                            setShowDropdown(false);
                          }}
                          className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-orange-50 transition-colors text-left ${
                            c.code === countryCode ? 'bg-orange-50 font-bold text-brand-primary' : 'text-gray-700'
                          }`}
                        >
                          <span>{c.flag}</span>
                          <span className="font-semibold">{c.code}</span>
                          <span className="text-gray-500">{c.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Phone input */}
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={e => {
                    setPhoneNumber(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter phone number"
                  className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-900 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-orange-100 transition-all"
                  autoFocus
                />
              </div>
              {error && (
                <p className="text-red-500 text-xs font-semibold mt-1.5">{error}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full btn-primary-gradient text-white font-bold py-3.5 rounded-xl shadow-btn hover:shadow-btn-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 text-base"
            >
              Get OTP
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="text-center text-gray-400 text-xs mt-6">
            By continuing, you agree to our Terms of Service & Privacy Policy
          </p>
        </div>

        {/* Features */}
        <div className="w-full max-w-md mt-6 grid grid-cols-3 gap-3 pb-8">
          {[
            { icon: '⚡', label: 'Fast Delivery' },
            { icon: '🍔', label: '30+ Items' },
            { icon: '🎁', label: 'Loyalty Rewards' },
          ].map(f => (
            <div key={f.label} className="bg-white rounded-2xl p-4 text-center shadow-card">
              <div className="text-2xl mb-1">{f.icon}</div>
              <p className="text-xs font-bold text-gray-600">{f.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
