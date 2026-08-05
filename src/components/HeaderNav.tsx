import React, { useState, useEffect } from 'react';
import { Calendar, Menu as MenuIcon, X, Coffee, BookOpen } from 'lucide-react';

interface HeaderNavProps {
  onOpenReservation: () => void;
  onOpenJournal?: () => void;
  unlockedCount?: number;
  totalCards?: number;
  activeStage?: string;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  onOpenReservation,
  onOpenJournal,
  unlockedCount = 1,
  totalCards = 12,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#signature' },
    { name: 'Story', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Visit', href: '#location' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-500 ease-out ${
        isScrolled
          ? 'bg-[#F7F3EA]/80 backdrop-blur-[12px]'
          : 'bg-transparent backdrop-blur-none'
      }`}
    >
      <div className="max-w-[1440px] w-full mx-auto px-8 sm:px-12 lg:px-20">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-9 h-9 rounded-full bg-[#EFE8DF] border border-[#E3DDD3]/60 flex items-center justify-center text-[#1B1B1B] group-hover:border-[#B98A46] transition-colors">
              <Coffee className="w-4 h-4 text-[#6F4E37] transition-transform duration-300 group-hover:rotate-12" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif-display text-xl tracking-[0.25em] font-medium text-[#1B1B1B] group-hover:text-[#B98A46] transition-colors">
                BREW
              </span>
              <span className="text-[8px] uppercase tracking-[0.3em] text-[#666666] font-lapis -mt-0.5">
                Coffee &amp; Sanctuary
              </span>
            </div>
          </a>

          {/* Minimalist Navigation Items with Generous Spacing */}
          <nav className="hidden md:flex items-center gap-12 lg:gap-16 text-[11px] font-lapis uppercase tracking-[0.24em] font-medium text-[#1B1B1B]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#B98A46] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B98A46] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {onOpenJournal && (
              <button
                onClick={onOpenJournal}
                className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#EFE8DF]/90 hover:bg-[#1B1B1B] border border-[#E3DDD3] hover:border-[#B98A46] text-[#1B1B1B] hover:text-[#FFFDF9] transition-all duration-300 text-[11px] font-lapis font-medium cursor-pointer shadow-2xs hover:-translate-y-0.5"
                title="View Brew Card Collector"
              >
                <span className="text-[#B98A46]">🃏</span>
                <span className="tracking-widest font-semibold">{unlockedCount} / {totalCards}</span>
              </button>
            )}

            <button
              onClick={onOpenReservation}
              className="group relative inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full text-[11px] font-lapis font-medium uppercase tracking-[0.2em] text-[#FFFDF9] bg-[#1B1B1B] hover:bg-[#B98A46] transition-all duration-300 cursor-pointer hover:-translate-y-0.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#FFFDF9]" />
              <span>Reserve Table</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#1B1B1B] hover:text-[#B98A46] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[72px] bg-[#F7F3EA]/95 backdrop-blur-xl px-8 py-8 shadow-sm flex flex-col gap-6 animate-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col gap-5 text-sm font-lapis font-medium uppercase tracking-[0.2em] text-[#1B1B1B]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#B98A46] transition-colors py-2 border-b border-[#E3DDD3]/40"
              >
                {link.name}
              </a>
            ))}
          </nav>
          {onOpenJournal && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenJournal();
              }}
              className="w-full py-3 rounded-full text-xs font-lapis font-semibold uppercase tracking-[0.2em] bg-[#EFE8DF] text-[#1B1B1B] border border-[#E3DDD3] hover:border-[#B98A46] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#B98A46]" />
              <span>Brew Card Collector (🃏 {unlockedCount} / {totalCards})</span>
            </button>
          )}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenReservation();
            }}
            className="w-full py-3.5 rounded-full text-xs font-lapis font-semibold uppercase tracking-[0.2em] bg-[#1B1B1B] text-[#FFFDF9] hover:bg-[#B98A46] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Reserve Table
          </button>
        </div>
      )}
    </header>
  );
};
