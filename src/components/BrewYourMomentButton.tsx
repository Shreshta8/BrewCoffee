import React, { useState, useRef } from 'react';
import { Coffee } from 'lucide-react';

interface BrewYourMomentButtonProps {
  onClick: () => void;
  className?: string;
}

// Realistic SVG Roasted Coffee Bean
const CoffeeBean = ({ className = "w-4 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 32"
    className={`${className} filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.4)]`}
  >
    <defs>
      <linearGradient id="beanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4A2E1B" />
        <stop offset="50%" stopColor="#2E1B0F" />
        <stop offset="100%" stopColor="#1A0C06" />
      </linearGradient>
      <linearGradient id="beanHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#7A5236" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#4A2E1B" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* Bean Outer Shadow/Outline */}
    <ellipse cx="12" cy="16" rx="9.8" ry="13.8" fill="#120804" opacity="0.3" />
    {/* Main Roasted Bean Body */}
    <ellipse cx="12" cy="16" rx="9.2" ry="13.2" fill="url(#beanGradient)" />
    {/* Subtle Surface Highlight */}
    <ellipse cx="9" cy="11" rx="4.5" ry="6.5" fill="url(#beanHighlight)" />
    {/* Center S-Curved Roast Groove */}
    <path
      d="M 12 5 C 10 10, 14 20, 12 27"
      stroke="#120804"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M 12.8 6 C 11 11, 14.8 19, 12.8 26"
      stroke="#6E4B31"
      strokeWidth="0.8"
      strokeLinecap="round"
      fill="none"
      opacity="0.8"
    />
  </svg>
);

export const BrewYourMomentButton: React.FC<BrewYourMomentButtonProps> = ({
  onClick,
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [steamActive, setSteamActive] = useState(false);
  const steamTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 4 Coffee beans positioned naturally behind the top edge of the button
  const beans = [
    { left: '18%', rotate: '-18deg', translateY: '-14px', delay: '0ms', size: 'w-3.5 h-4.5' },
    { left: '38%', rotate: '-6deg', translateY: '-16px', delay: '60ms', size: 'w-4 h-5' },
    { left: '58%', rotate: '10deg', translateY: '-15px', delay: '120ms', size: 'w-3.5 h-4.5' },
    { left: '78%', rotate: '20deg', translateY: '-13px', delay: '180ms', size: 'w-4 h-5' },
  ];

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();

    // Compression feedback
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 200);

    // Trigger steam puff for ~1 sec
    setSteamActive(true);
    if (steamTimerRef.current) clearTimeout(steamTimerRef.current);
    steamTimerRef.current = setTimeout(() => {
      setSteamActive(false);
    }, 1000);

    // Execute onClick callback
    onClick();
  };

  return (
    <div
      className={`relative inline-block w-full sm:w-auto ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 4 REALISTIC COFFEE BEANS EMERGING FROM BEHIND THE BUTTON */}
      <div className="absolute top-0 left-0 right-0 h-0 pointer-events-none z-0">
        {beans.map((b, idx) => (
          <div
            key={idx}
            className="absolute transition-all duration-600 ease-[cubic-bezier(0.34,1.56,0.64,1)] transform -translate-x-1/2"
            style={{
              left: b.left,
              transitionDelay: isHovered ? b.delay : `${(3 - idx) * 40}ms`,
              transform: isHovered
                ? `translateX(-50%) translateY(${b.translateY}) rotate(${b.rotate}) scale(1)`
                : `translateX(-50%) translateY(4px) rotate(0deg) scale(0.6)`,
              opacity: isHovered ? 1 : 0,
            }}
          >
            <CoffeeBean className={b.size} />
          </div>
        ))}
      </div>

      {/* PUFF OF COFFEE STEAM ON CLICK */}
      {steamActive && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 pointer-events-none z-20 flex justify-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#F7F3EE]/60 blur-[2px] animate-steamPuff1" />
          <span className="w-3 h-3 rounded-full bg-[#F7F3EE]/70 blur-[2.5px] animate-steamPuff2" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#F7F3EE]/50 blur-[2px] animate-steamPuff3" />
        </div>
      )}

      {/* MAIN BUTTON */}
      <button
        onClick={handleClick}
        type="button"
        style={{
          transform: isPressed
            ? 'scale(0.97)'
            : isHovered
            ? 'scale(1.02) translateY(-2.5px)'
            : 'scale(1) translateY(0px)',
          boxShadow: isHovered
            ? '0 12px 28px -4px rgba(185, 138, 70, 0.45), 0 0 20px 2px rgba(185, 138, 70, 0.25)'
            : '0 2px 6px rgba(0, 0, 0, 0.08)',
        }}
        className="relative z-10 w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#B98A46] hover:bg-[#1B1B1B] text-[#FFFDF9] font-lapis font-medium text-[11px] uppercase tracking-[0.22em] transition-all duration-500 ease-out flex items-center justify-center gap-2.5 cursor-pointer group overflow-hidden border border-[#B98A46]/30 hover:border-[#B98A46]"
      >
        <Coffee className="w-4 h-4 text-[#FFFDF9] transition-transform duration-500 group-hover:rotate-12" />
        <span>BREW YOUR MOMENT</span>
      </button>
    </div>
  );
};
