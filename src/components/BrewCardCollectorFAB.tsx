import React, { useState, useEffect } from 'react';

interface BrewCardCollectorFABProps {
  unlockedCount: number;
  totalCards: number;
  onClick: () => void;
}

export const BrewCardCollectorFAB: React.FC<BrewCardCollectorFABProps> = ({
  unlockedCount,
  totalCards,
  onClick,
}) => {
  const [isLifting, setIsLifting] = useState(false);

  // Idle animation: Every 18 seconds, top card gently lifts, tilts 3-5 degrees, then returns
  useEffect(() => {
    const interval = setInterval(() => {
      setIsLifting(true);
      setTimeout(() => {
        setIsLifting(false);
      }, 1500);
    }, 18000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed z-40 bottom-5 right-5 sm:bottom-6 sm:right-6">
      <button
        onClick={onClick}
        type="button"
        className="group relative inline-flex items-center p-2.5 sm:p-3 rounded-full bg-[#1B1B1B] text-[#FFFDF9] border border-[#B98A46] shadow-[0_12px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_16px_40px_rgba(185,138,70,0.35)] transition-all duration-300 cursor-pointer overflow-hidden hover:scale-105 active:scale-95"
        title="Brew Card Collector"
      >
        {/* Soft Gold Ring Glow */}
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B98A46]/20 via-transparent to-[#B98A46]/20 pointer-events-none" />

        {/* Outer Flex Container */}
        <div className="relative z-10 flex items-center gap-3 px-1">
          {/* THREE STACKED OVERLAPPING CARDS GRAPHIC */}
          <div className="relative w-9 h-11 shrink-0 flex items-center justify-center">
            {/* Bottom Card */}
            <div className="absolute w-7 h-9 rounded-[7px] bg-[#EFE8DF] border border-[#B98A46]/50 shadow-2xs transition-transform duration-300 group-hover:-translate-x-2.5 group-hover:rotate-[-14deg] group-hover:scale-95 -rotate-[8deg] translate-x-[-3px] translate-y-[2px]" />

            {/* Middle Card */}
            <div className="absolute w-7 h-9 rounded-[7px] bg-[#6F4E37] border border-[#B98A46] shadow-2xs transition-transform duration-300 group-hover:translate-x-2.5 group-hover:rotate-[14deg] group-hover:scale-95 rotate-[6deg] translate-x-[3px] translate-y-[1px]" />

            {/* Top Card (Animated on Idle Lift / Hover) */}
            <div
              className={`absolute w-7 h-9 rounded-[7px] bg-[#FFFDF9] border-2 border-[#B98A46] shadow-md flex flex-col items-center justify-between p-1 transition-all duration-500 z-10 ${
                isLifting
                  ? '-translate-y-2 rotate-[4deg] shadow-[0_8px_20px_rgba(185,138,70,0.4)]'
                  : 'group-hover:-translate-y-1 group-hover:rotate-0'
              }`}
            >
              <div className="w-full flex justify-between items-center text-[5px] font-serif-display font-bold text-[#B98A46]">
                <span>☕</span>
                <span>★</span>
              </div>
              <div className="text-[7px] font-serif-display font-bold text-[#1B1B1B] my-auto">
                BREW
              </div>
              <div className="w-full h-0.5 bg-[#B98A46] rounded-full" />
            </div>

            {/* Collection Counter Badge */}
            <span className="absolute -top-1 -right-2 px-1.5 py-0.5 rounded-full bg-[#B98A46] text-[#FFFDF9] text-[8px] font-lapis font-bold leading-none shadow-sm z-20 border border-[#FFFDF9]">
              {unlockedCount}
            </span>
          </div>

          {/* Hover Expanded Text */}
          <div className="hidden sm:flex flex-col items-start overflow-hidden transition-all duration-300 max-w-0 group-hover:max-w-[200px] whitespace-nowrap opacity-0 group-hover:opacity-100 pr-1">
            <span className="font-serif-display text-xs font-medium text-[#FFFDF9]">
              Brew Card Collector
            </span>
            <span className="text-[10px] font-lapis font-medium text-[#B98A46]">
              {unlockedCount} / {totalCards} Collected
            </span>
          </div>
        </div>
      </button>
    </div>
  );
};
