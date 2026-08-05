import React, { useState } from 'react';
import { X, Filter, RotateCw, Info, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { BrewCard, RarityLevel } from '../types/brewCards';
import { ALL_BREW_CARDS, RARITY_META } from '../data/brewCardsData';
import { BrewCardVisual } from './BrewCardVisual';

interface BrewCollectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  unlockedCardIds: string[];
}

export const BrewCollectorModal: React.FC<BrewCollectorModalProps> = ({
  isOpen,
  onClose,
  unlockedCardIds,
}) => {
  const [selectedRarity, setSelectedRarity] = useState<string>('All');
  const [flippedCardMap, setFlippedCardMap] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const totalCards = ALL_BREW_CARDS.length;
  const unlockedCount = unlockedCardIds.length;
  const progressPercent = Math.round((unlockedCount / totalCards) * 100);

  // Recent unlocks
  const unlockedCards = ALL_BREW_CARDS.filter((c) => unlockedCardIds.includes(c.id));
  const recentCards = unlockedCards.slice(-3);

  // Filter cards by Rarity strictly: All | Common | Rare | Epic | Legendary | Mythic
  const filteredCards = ALL_BREW_CARDS.filter((card) => {
    if (selectedRarity !== 'All' && card.rarity !== selectedRarity) return false;
    return true;
  });

  const toggleFlip = (cardId: string) => {
    setFlippedCardMap((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  };

  const rarityFilters: Array<string> = ['All', 'Common', 'Rare', 'Epic', 'Legendary', 'Mythic'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-[#1B1B1B]/80 backdrop-blur-md animate-in fade-in duration-300 overflow-y-auto">
      
      {/* LUXURY COLLECTOR CONTAINER WITH ADEQUATE TOP PADDING */}
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-[#FFFDF9] border-2 border-[#B98A46] rounded-[32px] shadow-[0_25px_60px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden text-[#1B1B1B] my-auto animate-in slide-in-from-bottom-8 duration-500">
        
        {/* ================= EDITORIAL COLLECTOR HEADER ================= */}
        <div className="pt-8 pb-6 px-6 sm:px-8 bg-[#F7F3EA] border-b border-[#E3DDD3] relative shrink-0">
          
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
            
            {/* Title & Subtitle */}
            <div className="space-y-2 max-w-lg">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE8DF] border border-[#E3DDD3] text-[9px] font-lapis font-semibold uppercase tracking-[0.2em] text-[#B98A46]">
                <Layers className="w-3 h-3 text-[#B98A46]" />
                <span>Sanctuary Collection</span>
              </div>

              <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-normal text-[#1B1B1B] leading-tight">
                Brew Card <span className="font-cormorant italic text-[#B98A46]">Collector</span>
              </h2>

              <p className="text-xs font-lapis text-[#666666] font-light leading-relaxed">
                Discover coffee trading cards as you explore the sanctuary. Flip cards to reveal brewing secrets, origins, and trivia facts.
              </p>
            </div>

            {/* Collection Progress Box & Close Button */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="p-4 rounded-[22px] bg-[#FFFDF9] border border-[#E3DDD3] shadow-2xs space-y-2 min-w-[200px]">
                <div className="flex items-center justify-between text-[10px] font-lapis">
                  <span className="text-[#666666] uppercase tracking-wider font-medium">
                    Collection Progress
                  </span>
                  <span className="font-serif-display font-semibold text-[#B98A46] text-sm">
                    {unlockedCount} / {totalCards} Collected
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-[#E3DDD3] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#B98A46] to-[#6F4E37] rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <button
                onClick={onClose}
                type="button"
                className="w-11 h-11 rounded-full bg-[#FFFDF9] border border-[#E3DDD3] hover:border-[#B98A46] hover:bg-[#1B1B1B] hover:text-[#FFFDF9] transition-all flex items-center justify-center text-[#1B1B1B] cursor-pointer shrink-0 shadow-2xs"
                aria-label="Close Collection"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

          </div>

          {/* RECENT UNLOCK CHIPS BAR */}
          {recentCards.length > 0 && (
            <div className="mt-5 pt-4 border-t border-[#E3DDD3]/70 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-lapis font-semibold text-[#B98A46] uppercase tracking-wider flex items-center gap-1.5 shrink-0">
                <Sparkles className="w-3.5 h-3.5" /> Recent Unlocks:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {recentCards.map((rc) => (
                  <span
                    key={rc.id}
                    className="px-3 py-1 rounded-full bg-[#FFFDF9] border border-[#E3DDD3] text-[10px] font-lapis font-medium text-[#1B1B1B]"
                  >
                    {rc.cardNumber} • {rc.title} ({rc.rarity})
                  </span>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* ================= CLEAN RARITY FILTER TABS ================= */}
        <div className="px-6 sm:px-8 py-3.5 bg-[#F7F3EA]/80 border-b border-[#E3DDD3] flex items-center justify-between gap-3 flex-wrap shrink-0">
          <div className="flex items-center gap-2 text-[10px] font-lapis uppercase tracking-widest text-[#666666] font-semibold">
            <Filter className="w-3.5 h-3.5 text-[#B98A46]" />
            <span>Filter Rarity:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {rarityFilters.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setSelectedRarity(r)}
                className={`px-3.5 py-1.5 rounded-full text-[10px] font-lapis font-semibold uppercase tracking-wider transition-all cursor-pointer border ${
                  selectedRarity === r
                    ? 'bg-[#1B1B1B] text-[#FFFDF9] border-[#1B1B1B] shadow-2xs'
                    : 'bg-[#FFFDF9] text-[#666666] border-[#E3DDD3] hover:border-[#B98A46] hover:text-[#1B1B1B]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* ================= CARDS GALLERY GRID ================= */}
        <div className="p-6 sm:p-8 overflow-y-auto max-h-[55vh] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-[#F7F3EA]/20 flex-1">
          {filteredCards.length === 0 ? (
            <div className="col-span-full py-16 text-center space-y-2">
              <Info className="w-8 h-8 text-[#B98A46] mx-auto opacity-50" />
              <p className="font-serif-display text-lg text-[#1B1B1B]/70">
                No cards match the selected rarity.
              </p>
            </div>
          ) : (
            filteredCards.map((card) => {
              const isUnlocked = unlockedCardIds.includes(card.id);
              const isFlipped = !!flippedCardMap[card.id];

              return (
                <div key={card.id} className="flex flex-col">
                  <BrewCardVisual
                    card={card}
                    isUnlocked={isUnlocked}
                    isFlipped={isFlipped}
                    onFlip={() => {
                      if (isUnlocked) toggleFlip(card.id);
                    }}
                  />
                </div>
              );
            })
          )}
        </div>

        {/* ================= FOOTER ================= */}
        <div className="p-4 px-6 sm:px-8 bg-[#F7F3EA] border-t border-[#E3DDD3] flex items-center justify-between text-[10px] font-lapis text-[#666666] shrink-0">
          <span className="flex items-center gap-1.5">
            <RotateCw className="w-3.5 h-3.5 text-[#B98A46]" />
            Click any discovered card to perform a 3D flip revealing its origin story and trivia.
          </span>

          <button
            onClick={onClose}
            type="button"
            className="px-5 py-2 rounded-full bg-[#1B1B1B] text-[#FFFDF9] hover:bg-[#B98A46] transition-colors font-medium text-[10px] uppercase tracking-wider cursor-pointer shadow-2xs"
          >
            Done Viewing
          </button>
        </div>

      </div>
    </div>
  );
};
