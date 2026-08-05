import React, { useState, useEffect, useRef } from 'react';
import {
  Coffee,
  Flame,
  Droplets,
  BookOpen,
  Camera,
  MapPin,
  Sparkles,
} from 'lucide-react';

export interface RitualStage {
  num: string;
  id: string;
  title: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const RITUAL_STAGES: RitualStage[] = [
  { num: '①', id: 'hero', title: 'Start Ritual', label: '☕ BREW SLOWLY', icon: Coffee },
  { num: '②', id: 'about', title: 'Philosophy', label: '🌿 PHILOSOPHY', icon: Flame },
  { num: '③', id: 'signature', title: 'Signature Brews', label: '☕ SIGNATURE LINEUP', icon: Coffee },
  { num: '④', id: 'customizer', title: 'Pour Over Customizer', label: '💧 POUR OVER CRAFT', icon: Droplets },
  { num: '⑤', id: 'memories', title: 'Shared Stories', label: '📖 MEMORY WALL', icon: BookOpen },
  { num: '⑥', id: 'gallery', title: 'Visual Moments', label: '📷 POLAROID GALLERY', icon: Camera },
  { num: '⑦', id: 'location', title: 'Visit Sanctuary', label: '📍 VISIT SANCTUARY', icon: MapPin },
  { num: '⑧', id: 'footer', title: 'Complete', label: '✨ RITUAL COMPLETE', icon: Sparkles },
];

export const BrewRitualNav: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [hoveredStageIndex, setHoveredStageIndex] = useState<number | null>(null);
  const [showTitleTemporarily, setShowTitleTemporarily] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Scroll tracking to update active stage
  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.scrollY + window.innerHeight * 0.4;
      let currentIndex = 0;

      RITUAL_STAGES.forEach((stage, idx) => {
        const el = document.getElementById(stage.id);
        if (el) {
          const top = el.offsetTop;
          if (viewportCenter >= top - 120) {
            currentIndex = idx;
          }
        }
      });

      setActiveStageIndex(currentIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trigger floating label for ~1 second when section enters viewport
  useEffect(() => {
    setShowTitleTemporarily(true);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      setShowTitleTemporarily(false);
    }, 1100);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [activeStageIndex]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center select-none pointer-events-auto">
      {/* Minimal Vertical Track Container */}
      <div className="relative flex flex-col items-center py-2">
        {/* Extremely thin background track */}
        <div className="absolute top-2 bottom-2 w-[1px] bg-[#E3DDD3]/80 pointer-events-none" />

        {/* Soft gold active indicator line */}
        <div
          className="absolute top-2 w-[1px] bg-[#B98A46] transition-all duration-500 pointer-events-none shadow-[0_0_8px_rgba(185,138,70,0.4)]"
          style={{
            height: `${Math.min(
              100,
              Math.max(0, (activeStageIndex / (RITUAL_STAGES.length - 1)) * 100)
            )}%`,
          }}
        />

        {/* Minimal Icon Nodes */}
        <div className="relative z-10 flex flex-col gap-4 my-1">
          {RITUAL_STAGES.map((stage, idx) => {
            const isActive = idx === activeStageIndex;
            const isHovered = hoveredStageIndex === idx;
            const isTitleVisible = isHovered || (isActive && showTitleTemporarily);
            const IconComp = stage.icon;

            return (
              <div
                key={stage.id}
                className="relative flex items-center justify-center group"
                onMouseEnter={() => setHoveredStageIndex(idx)}
                onMouseLeave={() => setHoveredStageIndex(null)}
              >
                {/* Temporary floating label (appears when active or hovered, fades away in 1s) */}
                {isTitleVisible && (
                  <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-[#1B1B1B]/90 text-[#FFFDF9] backdrop-blur-md border border-[#B98A46]/30 shadow-md text-[10px] font-sans-clean font-medium uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-300 pointer-events-none animate-in fade-in zoom-in-95">
                    <span>{stage.label}</span>
                  </div>
                )}

                {/* Minimal Node Button - Icon Only */}
                <button
                  onClick={() => scrollToSection(stage.id)}
                  aria-label={`Go to ${stage.title}`}
                  className={`p-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#1B1B1B] text-[#FFFDF9] border border-[#B98A46] shadow-[0_0_12px_rgba(185,138,70,0.4)] scale-110'
                      : 'bg-[#FFFDF9]/90 text-[#666666] border border-[#E3DDD3] hover:text-[#1B1B1B] hover:border-[#B98A46] hover:bg-[#FFFDF9]'
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-[#B98A46]' : ''}`} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
