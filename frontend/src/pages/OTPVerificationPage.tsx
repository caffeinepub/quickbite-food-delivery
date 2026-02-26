import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Shield, RefreshCw } from 'lucide-react';

const VALID_OTP = '123456';

interface OTPVerificationPageProps {
  phone: string;
  onVerify: () => void;
  onBack: () => void;
}

export function OTPVerificationPage({ phone, onVerify, onBack }: OTPVerificationPageProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(t => t - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-verify when all 6 digits entered
    if (value && index === 5) {
      const fullOtp = [...newOtp.slice(0, 5), value.slice(-1)].join('');
      if (fullOtp.length === 6) {
        setTimeout(() => handleVerify(fullOtp), 100);
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 6) {
      const newOtp = pasted.split('');
      setOtp(newOtp);
      inputRefs.current[5]?.focus();
      setTimeout(() => handleVerify(pasted), 100);
    }
  };

  const handleVerify = (otpValue?: string) => {
    const code = otpValue || otp.join('');
    if (code.length < 6) {
      setError('Please enter the complete 6-digit OTP');
      return;
    }
    setIsVerifying(true);
    setTimeout(() => {
      if (code === VALID_OTP) {
        onVerify();
      } else {
        setError('Invalid OTP. Use 123456 for demo.');
        setIsVerifying(false);
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    }, 800);
  };

  const handleResend = () => {
    setResendTimer(30);
    setOtp(['', '', '', '', '', '']);
    setError('');
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top gradient */}
      <div className="header-gradient flex-shrink-0 pt-16 pb-20 px-6 text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-white/20 rounded-3xl p-4">
            <Shield className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="font-heading font-black text-white text-3xl mb-2">
          Verify OTP
        </h1>
        <p className="text-white/80 text-sm font-medium">
          Sent to {phone}
        </p>
      </div>

      {/* Card */}
      <div className="flex-1 flex flex-col items-center px-4 -mt-8">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 animate-fade-in">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-500 hover:text-brand-primary text-sm font-semibold mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Change number
          </button>

          <h2 className="font-heading font-bold text-gray-900 text-xl mb-1">
            Enter OTP
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Enter the 6-digit code sent to your phone
          </p>

          {/* OTP inputs */}
          <div className="flex gap-2 justify-center mb-4" onPaste={handlePaste}>
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={el => { inputRefs.current[index] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(index, e.target.value)}
                onKeyDown={e => handleKeyDown(index, e)}
                className={`otp-input ${digit ? 'filled' : ''} ${error ? 'border-red-400' : ''}`}
              />
            ))}
          </div>

          {error && (
            <p className="text-red-500 text-sm font-semibold text-center mb-4">{error}</p>
          )}

          {/* Demo hint */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-center">
            <p className="text-amber-700 text-xs font-bold">
              🔑 Demo OTP: <span className="text-brand-primary font-black text-sm">123456</span>
            </p>
          </div>

          <button
            onClick={() => handleVerify()}
            disabled={isVerifying || otp.join('').length < 6}
            className="w-full btn-primary-gradient text-white font-bold py-3.5 rounded-xl shadow-btn hover:shadow-btn-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
          >
            {isVerifying ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Verifying...
              </>
            ) : (
              'Verify & Continue'
            )}
          </button>

          {/* Resend */}
          <div className="text-center mt-4">
            {resendTimer > 0 ? (
              <p className="text-gray-500 text-sm">
                Resend OTP in <span className="font-bold text-brand-primary">{resendTimer}s</span>
              </p>
            ) : (
              <button
                onClick={handleResend}
                className="flex items-center gap-1.5 text-brand-primary font-bold text-sm mx-auto hover:underline"
              >
                <RefreshCw className="w-4 h-4" />
                Resend OTP
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
