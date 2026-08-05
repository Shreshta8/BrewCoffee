import React from 'react';
import { Coffee, ArrowUp, Calendar, Instagram, Facebook, Twitter } from 'lucide-react';

interface FooterSectionProps {
  onOpenReservation: () => void;
  onCustomizer: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenReservation, onCustomizer }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="relative bg-[#F7F3EA] text-[#1B1B1B] border-t border-[#E3DDD3] pt-24 pb-32 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Grand Finale Banner */}
        <div className="mb-20 p-8 sm:p-14 rounded-3xl bg-[#FFFDF9] border border-[#E3DDD3] text-center relative overflow-hidden shadow-xs">
          
          {/* Ceramic Cup Icon */}
          <div className="w-16 h-16 rounded-full bg-[#EFE8DF] border border-[#E3DDD3] flex items-center justify-center mx-auto mb-6 text-[#6F4E37]">
            <Coffee className="w-8 h-8" />
          </div>

          <div className="inline-block text-[11px] uppercase tracking-[0.25em] text-[#B98A46] font-medium font-sans-clean bg-[#EFE8DF] px-4 py-1.5 rounded-full border border-[#E3DDD3] mb-4">
            Brew Ritual Complete
          </div>

          <h2 className="font-serif-display text-4xl sm:text-6xl font-normal leading-tight max-w-2xl mx-auto mb-4 text-[#1B1B1B]">
            Your perfect brew is <span className="italic font-cormorant text-[#6F4E37] font-normal">waiting.</span>
          </h2>

          <p className="text-sm sm:text-base font-sans-clean text-[#666666] font-light max-w-xl mx-auto mb-8 leading-relaxed">
            Step through our doors whenever you need a moment of quiet, a warm cup, or a peaceful space to dream.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenReservation}
              className="px-8 py-4 rounded-full bg-[#1B1B1B] text-[#FFFDF9] font-sans-clean font-medium text-xs uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-[#B98A46] transition-all duration-300 shadow-xs cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#FFFDF9]" />
              <span>Reserve Sanctuary Seat</span>
            </button>

            <button
              onClick={onCustomizer}
              className="px-8 py-4 rounded-full bg-transparent border border-[#1B1B1B]/30 text-[#1B1B1B] font-sans-clean font-medium text-xs uppercase tracking-[0.2em] hover:border-[#1B1B1B] transition-colors cursor-pointer"
            >
              <span>Build Custom Drink</span>
            </button>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#E3DDD3] text-xs font-sans-clean">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#EFE8DF] border border-[#E3DDD3] flex items-center justify-center text-[#6F4E37]">
                <Coffee className="w-4 h-4" />
              </div>
              <span className="font-serif-display text-2xl font-medium tracking-[0.2em] text-[#1B1B1B]">
                BREW
              </span>
            </div>
            <p className="text-[#666666] font-light max-w-sm leading-relaxed">
              Brew is not just a coffee shop. It is a sanctuary where people pause, relax, recharge, work, study, think, connect, and create memories.
            </p>
            <p className="text-[#6F4E37] italic font-serif-display text-sm">
              "More than coffee. A place to pause."
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-semibold text-[#1B1B1B] uppercase tracking-[0.2em] text-[11px]">
              Explore
            </h4>
            <ul className="space-y-2 text-[#666666] font-light">
              <li><a href="#about" className="hover:text-[#1B1B1B] transition-colors">About Philosophy</a></li>
              <li><a href="#signature" className="hover:text-[#1B1B1B] transition-colors">Signature Coffee</a></li>
              <li><a href="#customizer" className="hover:text-[#1B1B1B] transition-colors">Build Your Coffee</a></li>
              <li><a href="#specialties" className="hover:text-[#1B1B1B] transition-colors">Special Reserves</a></li>
              <li><a href="#memories" className="hover:text-[#1B1B1B] transition-colors">Coffee Memory Wall</a></li>
              <li><a href="#gallery" className="hover:text-[#1B1B1B] transition-colors">Polaroid Gallery</a></li>
            </ul>
          </div>

          {/* Socials & Newsletter */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-semibold text-[#1B1B1B] uppercase tracking-[0.2em] text-[11px]">
              Stay Connected
            </h4>
            <p className="text-[#666666] font-light">
              Join our quiet morning letter for seasonal blend announcements and invitation-only tasting sessions.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email address"
                className="bg-[#FFFDF9] border border-[#E3DDD3] rounded-xl px-3.5 py-2.5 text-xs text-[#1B1B1B] placeholder-[#666666]/50 focus:border-[#B98A46] focus:outline-none flex-1"
              />
              <button
                onClick={() => alert('Thank you for subscribing to Brew Sanctuary letters!')}
                className="px-4 py-2.5 rounded-xl bg-[#1B1B1B] text-[#FFFDF9] font-medium uppercase tracking-wider text-[10px] hover:bg-[#B98A46] transition-colors cursor-pointer"
              >
                Join
              </button>
            </div>

            <div className="flex items-center gap-4 text-[#666666] pt-2">
              <a href="#" className="p-2 rounded-full border border-[#E3DDD3] hover:text-[#1B1B1B] hover:border-[#1B1B1B] transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full border border-[#E3DDD3] hover:text-[#1B1B1B] hover:border-[#1B1B1B] transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full border border-[#E3DDD3] hover:text-[#1B1B1B] hover:border-[#1B1B1B] transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Scroll Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#666666] font-sans-clean gap-4">
          <p>© 2026 BREW Coffee & Sanctuary. Crafted with reverent design and love for quiet moments.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-[#1B1B1B] transition-colors cursor-pointer"
          >
            <span className="uppercase tracking-widest">Back To Top</span>
            <div className="p-2 rounded-full border border-[#E3DDD3]">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};
