import React, { useEffect, useState, useRef } from 'react';

interface CongratulationsAnimationProps {
  show: boolean;
  onDone: () => void;
}

const EMOJIS = ['🎉', '🍕', '🎊', '⭐', '🍔', '✨', '🎈', '🌟', '🍜', '🎁'];

interface Particle {
  id: number;
  x: number;
  y: number;
  emoji: string;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
}

export function CongratulationsAnimation({ show, onDone }: CongratulationsAnimationProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [phase, setPhase] = useState<'enter' | 'hold' | 'exit' | 'done'>('enter');
  const animFrameRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!show) return;

    // Generate particles
    const newParticles: Particle[] = Array.from({ length: 28 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10 - Math.random() * 20,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      size: 1.2 + Math.random() * 1.8,
      speedX: (Math.random() - 0.5) * 0.6,
      speedY: 1.2 + Math.random() * 1.5,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 4,
      opacity: 1,
    }));
    particlesRef.current = newParticles;
    setParticles([...newParticles]);
    setPhase('enter');

    // Phase transitions
    const holdTimer = setTimeout(() => setPhase('hold'), 400);
    const exitTimer = setTimeout(() => setPhase('exit'), 2000);
    const doneTimer = setTimeout(() => {
      setPhase('done');
      onDone();
    }, 2800);

    // Animate particles falling
    const animate = (time: number) => {
      if (lastTimeRef.current === 0) lastTimeRef.current = time;
      const delta = Math.min((time - lastTimeRef.current) / 16, 3);
      lastTimeRef.current = time;

      particlesRef.current = particlesRef.current.map(p => ({
        ...p,
        y: p.y + p.speedY * delta,
        x: p.x + p.speedX * delta,
        rotation: p.rotation + p.rotationSpeed * delta,
      }));
      setParticles([...particlesRef.current]);
      animFrameRef.current = requestAnimationFrame(animate);
    };
    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      lastTimeRef.current = 0;
    };
  }, [show]);

  if (!show || phase === 'done') return null;

  const overlayOpacity = phase === 'exit' ? 'opacity-0' : 'opacity-100';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-700 ${overlayOpacity}`}
      style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(2px)' }}
    >
      {/* Falling emoji particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map(p => (
          <span
            key={p.id}
            className="absolute select-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              fontSize: `${p.size}rem`,
              transform: `rotate(${p.rotation}deg)`,
              opacity: p.y > 110 ? 0 : 1,
              transition: 'opacity 0.3s',
            }}
          >
            {p.emoji}
          </span>
        ))}
      </div>

      {/* Center card */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center bg-white rounded-3xl shadow-2xl px-10 py-10 mx-4 max-w-xs w-full
          ${phase === 'enter' ? 'animate-congrats-pop' : ''}
          ${phase === 'exit' ? 'scale-90 opacity-0 transition-all duration-700' : ''}
        `}
      >
        {/* Animated checkmark ring */}
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full bg-yellow-100 flex items-center justify-center animate-congrats-ring">
            <div className="w-16 h-16 rounded-full bg-yellow-300 flex items-center justify-center animate-congrats-inner">
              <span className="text-4xl animate-congrats-check">✅</span>
            </div>
          </div>
          {/* Burst rays */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
            <div
              key={deg}
              className="absolute top-1/2 left-1/2 w-1 h-6 bg-yellow-400 rounded-full animate-congrats-ray"
              style={{
                transformOrigin: '50% 100%',
                transform: `translate(-50%, -100%) rotate(${deg}deg) translateY(-32px)`,
                opacity: 0.7,
              }}
            />
          ))}
        </div>

        <h2 className="font-heading font-black text-gray-900 text-2xl text-center mb-1">
          Congratulations! 🎉
        </h2>
        <p className="text-gray-500 text-sm text-center font-semibold">
          Your order has been placed!
        </p>
        <p className="text-yellow-600 text-xs text-center mt-2 font-bold">
          Sit back & relax 🍽️
        </p>
      </div>
    </div>
  );
}
