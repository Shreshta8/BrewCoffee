import React, { useState } from 'react';
import { X, Sparkles, Coffee, Globe, ArrowRight, Layers, RotateCw, CheckCircle2 } from 'lucide-react';
import { BrewCard } from '../types/brewCards';
import { ALL_BREW_CARDS, RARITY_META } from '../data/brewCardsData';
import { BrewCardVisual } from './BrewCardVisual';

interface BrewDrawDeckModalProps {
  isOpen: boolean;
  onClose: () => void;
  unlockedCardIds: string[];
  onDrawCard: () => BrewCard | null;
  onOpenCollection: () => void;
}

export const BrewDrawDeckModal: React.FC<BrewDrawDeckModalProps> = ({
  isOpen,
  onClose,
  unlockedCardIds,
  onDrawCard,
  onOpenCollection,
}) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnCard, setDrawnCard] = useState<BrewCard | null>(null);
  const [showReveal, setShowReveal] = useState(false);

  if (!isOpen) return null;

  const totalCards = ALL_BREW_CARDS.length;
  const unlockedCount = unlockedCardIds.length;
  const progressPercent = Math.round((unlockedCount / totalCards) * 100);

  const handleDraw = () => {
    if (isDrawing) return;
    setIsDrawing(true);
    setShowReveal(false);

    // Smooth deck drawing & flip timing sequence
    setTimeout(() => {
      const card = onDrawCard();
      setDrawnCard(card);
      setIsDrawing(false);
      setShowReveal(true);
    }, 1200);
  };

  const rarityMeta = drawnCard ? RARITY_META[drawnCard.rarity] : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B1B1B]/80 backdrop-blur-md animate-in fade-in duration-300 overflow-y-auto">
      
      {/* CARD DECK DRAW CONTAINER */}
      <div className="relative w-full max-w-lg bg-[#FFFDF9] border-2 border-[#B98A46] rounded-[32px] p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.5)] flex flex-col items-center text-center text-[#1B1B1B] my-auto overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Soft Golden Ambient Lighting */}
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#B98A46]/15 via-[#B98A46]/5 to-transparent pointer-events-none" />

        {/* TOP BAR WITH INTERACTIVE COLLECTION COUNTER */}
        <div className="w-full flex items-center justify-between pb-4 border-b border-[#E3DDD3] relative z-10">
          
          {/* Interactive Collection Counter - Clicking transitions to full collection */}
          <button
            onClick={() => {
              onClose();
              onOpenCollection();
            }}
            type="button"
            className="group flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F3EA] border border-[#E3DDD3] hover:border-[#B98A46] hover:bg-[#1B1B1B] transition-all cursor-pointer shadow-2xs"
            title="Click to view complete collection"
          >
            <span className="text-sm">🃏</span>
            <span className="text-[11px] font-lapis font-semibold text-[#1B1B1B] group-hover:text-[#FFFDF9]">
              {unlockedCount} / {totalCards} Collected
            </span>
            <ArrowRight className="w-3 h-3 text-[#B98A46] group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={onClose}
            type="button"
            className="w-9 h-9 rounded-full bg-[#F7F3EA] border border-[#E3DDD3] hover:bg-[#1B1B1B] hover:text-[#FFFDF9] transition-all flex items-center justify-center text-[#666666] cursor-pointer"
            aria-label="Close Draw Deck"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {!showReveal ? (
          /* ================= DECK & DRAW BUTTON STATE ================= */
          <div className="py-8 flex flex-col items-center space-y-6 relative z-10 w-full">
            
            <div className="space-y-1 max-w-xs">
              <span className="text-[10px] font-lapis font-semibold uppercase tracking-[0.2em] text-[#B98A46]">
                Sanctuary Sanctuary Deck
              </span>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-normal text-[#1B1B1B]">
                Draw a Brew Card
              </h2>
              <p className="text-[11px] font-lapis text-[#666666]">
                Uncover origin stories and coffee science hidden throughout the sanctuary.
              </p>
            </div>

            {/* STACK OF COLLECTIBLE CARDS GRAPHIC */}
            <div className="relative w-44 h-60 my-4 flex items-center justify-center">
              {/* Card 3 (Bottom) */}
              <div className="absolute w-36 h-52 rounded-[20px] bg-[#EFE8DF] border border-[#B98A46]/40 shadow-sm -rotate-6 translate-x-[-6px] translate-y-[6px]" />
              
              {/* Card 2 (Middle) */}
              <div className="absolute w-36 h-52 rounded-[20px] bg-[#6F4E37] border border-[#B98A46]/70 shadow-md rotate-6 translate-x-[6px] translate-y-[3px]" />

              {/* Top Card (Animated Sliding Upward & Rotating during Draw) */}
              <div
                className={`absolute w-36 h-52 rounded-[20px] bg-[#1B1B1B] border-2 border-[#B98A46] shadow-xl p-4 flex flex-col items-center justify-between text-[#FFFDF9] transition-all duration-700 ${
                  isDrawing
                    ? '-translate-y-16 rotate-[-12deg] scale-105 shadow-[0_20px_40px_rgba(185,138,70,0.5)]'
                    : 'hover:-translate-y-2 hover:rotate-1'
                }`}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-serif-display text-[#B98A46] font-bold">
                  <span>☕ BREW</span>
                  <span>★</span>
                </div>

                <div className="my-auto flex flex-col items-center space-y-1">
                  <div className="w-12 h-12 rounded-full bg-[#B98A46]/20 border border-[#B98A46] flex items-center justify-center text-xl text-[#B98A46]">
                    🃏
                  </div>
                  <span className="text-[9px] font-lapis uppercase tracking-widest text-[#B98A46]">
                    COLLECTOR
                  </span>
                </div>

                <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#B98A46] to-transparent rounded-full" />
              </div>

              {/* Sparkle Particle Overlay during Animation */}
              {isDrawing && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
                  <Sparkles className="w-12 h-12 text-[#B98A46] animate-ping" />
                </div>
              )}
            </div>

            {/* DRAW BUTTON */}
            <button
              onClick={handleDraw}
              disabled={isDrawing || unlockedCount >= totalCards}
              type="button"
              className={`w-full max-w-xs py-3.5 px-6 rounded-full font-lapis text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-lg cursor-pointer flex items-center justify-center gap-2 ${
                unlockedCount >= totalCards
                  ? 'bg-[#E3DDD3] text-[#666666] cursor-not-allowed'
                  : isDrawing
                  ? 'bg-[#B98A46] text-[#FFFDF9] animate-pulse'
                  : 'bg-[#1B1B1B] text-[#FFFDF9] hover:bg-[#B98A46] hover:shadow-[0_10px_25px_rgba(185,138,70,0.4)]'
              }`}
            >
              {unlockedCount >= totalCards ? (
                <span>All Cards Collected!</span>
              ) : isDrawing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Revealing Card...</span>
                </>
              ) : (
                <>
                  <span>Draw Brew Card</span>
                  <Sparkles className="w-4 h-4 text-[#B98A46]" />
                </>
              )}
            </button>

          </div>
        ) : drawnCard ? (
          /* ================= REVEALED CARD STATE ================= */
          <div className="py-6 flex flex-col items-center space-y-5 relative z-10 w-full animate-in zoom-in-90 duration-500">
            
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-lapis font-semibold uppercase tracking-[0.2em] text-[#B98A46]">
                <Sparkles className="w-3.5 h-3.5 text-[#B98A46] animate-bounce" />
                Congratulations!
              </span>
              <h2 className="font-serif-display text-2xl font-normal text-[#1B1B1B]">
                You Discovered a New Card
              </h2>
            </div>

            {/* Revealed 3D Flippable Card */}
            <div className="w-64 sm:w-72 my-2">
              <BrewCardVisual
                card={drawnCard}
                isUnlocked={true}
                isFlipped={false}
                onFlip={() => {}}
              />
            </div>

            {/* Facts Box */}
            <div className="p-3.5 rounded-[18px] bg-[#F7F3EA] border border-[#E3DDD3] text-left text-xs font-lapis text-[#1B1B1B] max-w-sm space-y-1">
              <div className="flex items-center justify-between text-[10px] text-[#B98A46] font-semibold uppercase">
                <span>{drawnCard.origin}</span>
                <span>{drawnCard.rarity}</span>
              </div>
              <p className="text-[11px] text-[#666666] leading-relaxed italic">
                "{drawnCard.fact}"
              </p>
            </div>

            {/* ACTION BUTTONS: Add to Collection OR Close */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-sm pt-2">
              <button
                onClick={() => {
                  setShowReveal(false);
                  onClose();
                  onOpenCollection();
                }}
                type="button"
                className="py-3 px-4 rounded-full bg-[#1B1B1B] text-[#FFFDF9] hover:bg-[#B98A46] transition-all font-lapis text-[11px] font-semibold uppercase tracking-wider cursor-pointer shadow-md flex items-center justify-center gap-1.5"
              >
                <span>Add to Collection</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B98A46]" />
              </button>

              <button
                onClick={() => {
                  setShowReveal(false);
                  onClose();
                }}
                type="button"
                className="py-3 px-4 rounded-full bg-[#F7F3EA] text-[#1B1B1B] border border-[#E3DDD3] hover:border-[#1B1B1B] transition-all font-lapis text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        ) : null}

      </div>
    </div>
  );
};
