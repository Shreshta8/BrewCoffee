import React, { useEffect, useState } from 'react';

interface EspressoCupItem {
  id: string;
  x: number;
  y: number;
}

export const ClickEspressoSurprise: React.FC = () => {
  const [cups, setCups] = useState<EspressoCupItem[]>([]);

  useEffect(() => {
    // Disable effect on mobile/touch devices
    const isTouchDevice =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;

    if (isTouchDevice) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;

      // Do NOT trigger on interactive elements
      if (
        target &&
        target.closest(
          'button, a, input, select, textarea, [role="button"], [role="link"], label, video, audio, iframe, .cursor-pointer, [data-interactive="true"]'
        )
      ) {
        return;
      }

      // ~30% probability check
      if (Math.random() > 0.3) {
        return;
      }

      const id = `cup_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
      const newCup: EspressoCupItem = {
        id,
        x: e.clientX,
        y: e.clientY,
      };

      setCups((prev) => {
        // Enforce maximum 3 active cups simultaneously
        const updated = [...prev, newCup];
        if (updated.length > 3) {
          return updated.slice(updated.length - 3);
        }
        return updated;
      });

      // Cleanup cup after animation completes (1.8s)
      setTimeout(() => {
        setCups((prev) => prev.filter((c) => c.id !== id));
      }, 1800);
    };

    window.addEventListener('click', handleClick, { passive: true });
    return () => window.removeEventListener('click', handleClick);
  }, []);

  if (cups.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {cups.map((cup) => (
        <div
          key={cup.id}
          style={{
            left: `${cup.x}px`,
            top: `${cup.y}px`,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 animate-espressoCupPopFloat"
        >
          {/* Subtle Ground Shadow */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-1.5 rounded-full bg-[#1B1B1B]/20 blur-[2px]" />

          {/* Steam Wisps rising above the cup */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center justify-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F7F3EE]/70 blur-[1px] animate-espressoSteamRise1" />
            <span className="w-2 h-2 rounded-full bg-[#F7F3EE]/80 blur-[1.5px] animate-espressoSteamRise2" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#F7F3EE]/60 blur-[1px] animate-espressoSteamRise3" />
          </div>

          {/* Premium Espresso Cup SVG matching cafe aesthetic */}
          <div className="relative w-8 h-8 flex items-center justify-center filter drop-shadow-[0_4px_10px_rgba(27,27,27,0.15)]">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8"
            >
              {/* Saucer */}
              <ellipse
                cx="16"
                cy="26"
                rx="11"
                ry="2.5"
                fill="#EFE8DF"
                stroke="#B98A46"
                strokeWidth="1"
              />
              {/* Cup Body */}
              <path
                d="M8 12C8 12 8 22 16 22C24 22 24 12 24 12H8Z"
                fill="#FFFDF9"
                stroke="#B98A46"
                strokeWidth="1.2"
              />
              {/* Cup Rim */}
              <ellipse
                cx="16"
                cy="12"
                rx="8"
                ry="2"
                fill="#EFE8DF"
                stroke="#B98A46"
                strokeWidth="1.2"
              />
              {/* Fresh Rich Crema inside Cup */}
              <ellipse cx="16" cy="12" rx="6.5" ry="1.4" fill="#6F4E37" />
              <ellipse cx="15" cy="12" rx="4" ry="0.8" fill="#B98A46" opacity="0.8" />
              {/* Cup Handle */}
              <path
                d="M23.5 14C26.5 14 27.5 18 23.5 19.5"
                stroke="#B98A46"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
};
