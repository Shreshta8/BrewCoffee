import React from 'react';
import {
  Coffee,
  Droplet,
  Sun,
  Sparkles,
  Award,
  Flame,
  Heart,
  Mountain,
  Shield,
  RotateCw,
  Globe,
  Lock
} from 'lucide-react';
import { BrewCard } from '../types/brewCards';
import { RARITY_META } from '../data/brewCardsData';

interface BrewCardVisualProps {
  card: BrewCard;
  isUnlocked: boolean;
  isFlipped?: boolean;
  onFlip?: () => void;
  size?: 'compact' | 'standard' | 'large';
  className?: string;
}

export const BrewCardVisual: React.FC<BrewCardVisualProps> = ({
  card,
  isUnlocked,
  isFlipped = false,
  onFlip,
  size = 'standard',
  className = '',
}) => {
  const meta = RARITY_META[card.rarity];

  // Helper to get Lucide icon
  const renderIcon = () => {
    const props = { className: 'w-6 h-6 text-[#B98A46]' };
    switch (card.iconName) {
      case 'droplet':
        return <Droplet {...props} />;
      case 'sun':
        return <Sun {...props} />;
      case 'sparkles':
        return <Sparkles {...props} />;
      case 'award':
        return <Award {...props} />;
      case 'flame':
        return <Flame {...props} />;
      case 'heart':
        return <Heart {...props} />;
      case 'mountain':
        return <Mountain {...props} />;
      case 'shield':
        return <Shield {...props} />;
      default:
        return <Coffee {...props} />;
    }
  };

  if (!isUnlocked) {
    // Locked Card Representation
    return (
      <div
        className={`relative rounded-[24px] bg-[#EFE8DF] border border-[#E3DDD3] p-5 flex flex-col justify-between items-center text-center overflow-hidden transition-all duration-300 ${meta.glowColor} ${className} min-h-[320px] select-none`}
      >
        {/* Paper texture overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#1B1B1B_0.5px,transparent_0.5px)] [background-size:12px_12px] opacity-5 pointer-events-none" />

        {/* Top Header */}
        <div className="w-full flex items-center justify-between text-[10px] font-lapis text-[#666666]/70 uppercase tracking-widest z-10">
          <span>{card.cardNumber}</span>
          <span className="px-2 py-0.5 rounded-full bg-[#E3DDD3]/60 text-[#666666] font-medium text-[9px]">
            Locked
          </span>
        </div>

        {/* Lock Center Graphic */}
        <div className="my-auto flex flex-col items-center space-y-3 z-10">
          <div className="w-12 h-12 rounded-full bg-[#FFFDF9] border border-[#E3DDD3] flex items-center justify-center shadow-2xs">
            <Lock className="w-5 h-5 text-[#666666]" />
          </div>
          <div className="space-y-1 px-3">
            <h4 className="font-serif-display text-base font-medium text-[#1B1B1B]/40 blur-[2px] transition-all">
              {card.title}
            </h4>
            <p className="text-[10px] font-lapis text-[#666666] italic leading-tight">
              {card.triggerHint}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="w-full pt-3 border-t border-[#E3DDD3]/60 flex items-center justify-between text-[9px] font-lapis text-[#666666] z-10">
          <span>Collected by Brew</span>
          <span>???</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative perspective-1000 group cursor-pointer ${className}`}
      onClick={onFlip}
    >
      <div
        className={`w-full transition-transform duration-700 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* ================= FRONT SIDE OF BREW CARD ================= */}
        <div
          className={`w-full rounded-[24px] ${meta.cardBg} border-2 ${meta.borderColor} p-5 sm:p-6 flex flex-col justify-between overflow-hidden shadow-md ${meta.glowColor} relative min-h-[340px] select-none backface-hidden`}
        >
          {/* Subtle Foil Shine / Paper Grain Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#1B1B1B_0.5px,transparent_0.5px)] [background-size:12px_12px] opacity-5 pointer-events-none" />
          
          {meta.foilGradient && (
            <div className={`absolute -inset-[100%] bg-gradient-to-r ${meta.foilGradient} rotate-45 opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none`} />
          )}

          {/* TOP BAR: Number, Rarity, Flip Icon */}
          <div className="flex items-center justify-between z-10">
            <span className="font-serif-display text-xs font-semibold tracking-wider text-[#1B1B1B]">
              {card.cardNumber}
            </span>

            <div className="flex items-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[9px] font-lapis font-semibold uppercase tracking-widest ${meta.badgeBg} ${meta.badgeText}`}
              >
                {card.rarity}
              </span>
              <button
                type="button"
                className="w-6 h-6 rounded-full bg-[#EFE8DF]/80 hover:bg-[#B98A46] hover:text-[#FFFDF9] transition-colors flex items-center justify-center text-[#666666] cursor-pointer"
                title="Flip to view coffee fact"
              >
                <RotateCw className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* CENTER GRAPHIC & COFFEE NAME */}
          <div className="my-4 flex flex-col items-center text-center space-y-3 z-10">
            {/* Minimalist Coffee Illustration Frame */}
            <div className="relative w-16 h-16 rounded-full bg-[#FFFDF9] border border-[#E3DDD3] flex items-center justify-center shadow-2xs group-hover:border-[#B98A46] transition-colors duration-300">
              <div className="absolute inset-1 rounded-full border border-dashed border-[#B98A46]/30 animate-spin [animation-duration:20s]" />
              {renderIcon()}
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2 flex-wrap text-[9px] font-lapis uppercase tracking-[0.15em] text-[#B98A46] font-medium">
                <span className="inline-flex items-center gap-1">
                  <Globe className="w-2.5 h-2.5" />
                  {card.origin}
                </span>
                {card.brewingMethod && (
                  <>
                    <span>•</span>
                    <span className="text-[#6F4E37] font-semibold">
                      {card.brewingMethod}
                    </span>
                  </>
                )}
              </div>
              <h3 className="font-serif-display text-xl sm:text-2xl font-normal text-[#1B1B1B] leading-tight">
                {card.title}
              </h3>
              <p className="text-[11px] font-lapis text-[#666666] font-light italic">
                {card.subtitle}
              </p>
            </div>

            {/* FLAVOR NOTES TAGS */}
            <div className="flex flex-wrap justify-center gap-1.5 pt-1">
              {card.flavorNotes.map((note, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-full bg-[#FFFDF9] border border-[#E3DDD3] text-[9px] font-lapis text-[#6F4E37] font-medium"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* BOTTOM FOOTER */}
          <div className="pt-3 border-t border-[#E3DDD3]/70 flex items-center justify-between text-[9px] font-lapis text-[#666666] z-10">
            <span className="font-serif-display text-[#1B1B1B] font-medium tracking-widest uppercase">
              Collected by Brew
            </span>
            <span className="text-[#B98A46] font-medium">Tap to Flip ↻</span>
          </div>
        </div>

        {/* ================= BACK SIDE OF BREW CARD ================= */}
        <div
          className={`absolute inset-0 w-full rounded-[24px] bg-[#1B1B1B] text-[#FFFDF9] border-2 border-[#B98A46] p-5 sm:p-6 flex flex-col justify-between overflow-hidden shadow-2xl rotate-y-180 backface-hidden select-none`}
        >
          {/* Golden Ambient Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#B98A46]/20 blur-2xl rounded-full pointer-events-none" />

          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-serif-display text-xs font-semibold text-[#B98A46]">
              {card.cardNumber} • COFFEE KNOWLEDGE
            </span>
            <button
              type="button"
              className="px-2 py-0.5 rounded-full bg-white/10 hover:bg-[#B98A46] text-[9px] font-lapis text-white transition-colors cursor-pointer"
            >
              Flip Back ↺
            </button>
          </div>

          {/* Center Did You Know Fact */}
          <div className="my-auto space-y-3 text-center px-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B98A46]/20 border border-[#B98A46]/40 text-[#B98A46] text-[9px] font-lapis uppercase tracking-[0.2em] font-semibold">
              <Sparkles className="w-3 h-3 text-[#B98A46]" />
              <span>Did You Know?</span>
            </div>

            <p className="font-serif-display text-sm sm:text-base text-[#F7F3EA] leading-relaxed font-normal italic">
              "{card.fact}"
            </p>

            <div className="text-[10px] font-lapis text-[#B98A46] font-medium pt-1">
              Origin: {card.origin}
            </div>
          </div>

          {/* Back Footer */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[9px] font-lapis text-white/50">
            <span>Collected by Brew</span>
            <span className="text-[#B98A46]">Sanctuary Archives</span>
          </div>
        </div>
      </div>
    </div>
  );
};
