import React, { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BrewCard } from '../types/brewCards';

interface BrewCardToastProps {
  card: BrewCard | null;
  onClose: () => void;
  onOpenCollector: () => void;
}

export const BrewCardToast: React.FC<BrewCardToastProps> = ({
  card,
  onClose,
  onOpenCollector,
}) => {
  useEffect(() => {
    if (!card) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000); // Auto-hide after 4 seconds

    return () => clearTimeout(timer);
  }, [card, onClose]);

  if (!card) return null;

  return (
    <div className="fixed z-50 bottom-20 right-4 sm:bottom-24 sm:right-6 max-w-sm w-[calc(100vw-32px)] sm:w-[320px] animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div
        onClick={() => {
          onClose();
          onOpenCollector();
        }}
        className="group relative rounded-[20px] bg-[#1B1B1B] text-[#FFFDF9] border border-[#B98A46]/70 p-3.5 shadow-2xl backdrop-blur-xl flex items-center justify-between gap-3 cursor-pointer hover:border-[#B98A46] transition-all duration-300 hover:-translate-y-0.5"
      >
        {/* Soft Golden Ambient Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#B98A46]/15 to-transparent rounded-[20px] pointer-events-none" />

        <div className="flex items-center gap-3 z-10 min-w-0">
          <div className="w-9 h-9 rounded-full bg-[#B98A46]/20 border border-[#B98A46]/50 flex items-center justify-center text-lg shrink-0">
            🃏
          </div>

          <div className="min-w-0">
            <span className="text-[9px] font-lapis font-semibold uppercase tracking-[0.18em] text-[#B98A46] block truncate">
              New Brew Card
            </span>
            <h4 className="font-serif-display text-sm font-medium text-[#FFFDF9] truncate">
              {card.title}
            </h4>
            <span className="text-[10px] font-lapis text-[#666666] block truncate">
              Added to your Brew Card Collector
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 z-10 shrink-0">
          <span className="text-[10px] font-lapis font-semibold text-[#B98A46] group-hover:text-[#FFFDF9] transition-colors inline-flex items-center gap-0.5">
            View <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="w-5 h-5 rounded-full hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors cursor-pointer"
            aria-label="Dismiss toast"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
