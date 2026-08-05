import React, { useRef, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BrewYourMomentButton } from './BrewYourMomentButton';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onCustomizer: () => void;
  onOpenReservation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreMenu,
  onCustomizer,
}) => {
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const playVideos = () => {
      if (video1Ref.current) {
        video1Ref.current.play().catch(() => {});
      }
      if (video2Ref.current) {
        video2Ref.current.play().catch(() => {});
      }
    };
    playVideos();
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full bg-[#F7F3EA] text-[#1B1B1B] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-32 lg:pb-24 min-h-[105vh] lg:min-h-[112vh] lg:h-[112vh] lg:max-h-[1080px] flex flex-col justify-center overflow-hidden"
    >
      {/* Warm Ambient Background Glows */}
      <div className="absolute top-1/4 right-1/4 w-[520px] h-[520px] bg-[#A9B08F]/10 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-16 left-10 w-[420px] h-[420px] bg-[#EFE8DF]/60 blur-2xl pointer-events-none rounded-full" />

      {/* Slow Floating Dust Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#B98A46] animate-particle"
            style={{
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              top: `${Math.random() * 90 + 5}%`,
              left: `${Math.random() * 90 + 5}%`,
              animationDelay: `${i * 1.1}s`,
              animationDuration: `${10 + i * 1.5}s`,
              opacity: 0.2 + (i % 3) * 0.15,
            }}
          />
        ))}
      </div>

      <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center z-10 my-auto pb-6">
        
        {/* LEFT COLUMN (~35% on desktop): High-contrast Luxury Editorial Typography */}
        <div className="lg:col-span-4 flex flex-col items-start text-left space-y-5 lg:space-y-6 pr-0 lg:pr-2">
          
          {/* Subtle Category Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE8DF] border border-[#E3DDD3] text-[#1B1B1B] text-[10px] sm:text-[11px] font-lapis font-medium uppercase tracking-[0.22em] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#B98A46]" />
            <span>Coffee &amp; Sanctuary</span>
          </div>

          {/* Main Headline - Jasper font used strictly for emotional words "slowly." and "live fully." */}
          <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-normal leading-[1.06] tracking-tight text-[#1B1B1B]">
            <span className="block font-medium text-[#1B1B1B]">
              BREW <span className="font-jasper italic font-normal text-[#B98A46]">slowly.</span>
            </span>
            <span className="block font-medium text-[#1B1B1B] mt-1 sm:mt-1.5">
              LIVE <span className="font-jasper italic font-normal text-[#B98A46]">fully.</span>
            </span>
          </h1>

          {/* Subheading - Using Lapis font for clean, highly readable modern body copy */}
          <p className="font-lapis text-xs sm:text-sm text-[#666666] font-light leading-relaxed max-w-sm">
            Every great day begins with a carefully crafted cup. Discover handcrafted coffee, peaceful spaces and meaningful conversations.
          </p>

          {/* Editorial Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1.5 w-full sm:w-auto">
            {/* Primary Action Button - BREW YOUR MOMENT */}
            <BrewYourMomentButton onClick={onCustomizer} />

            {/* Secondary Action Button - EXPLORE MENU */}
            <button
              onClick={onExploreMenu}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-transparent hover:bg-[#FFFDF9]/80 text-[#1B1B1B] border border-[#1B1B1B]/30 hover:border-[#1B1B1B] font-lapis font-medium text-[11px] uppercase tracking-[0.22em] flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
            >
              <span>EXPLORE MENU</span>
              <ArrowRight className="w-4 h-4 text-[#B98A46] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN (~65% on desktop): Primary Visual Focus with Interlocked Dual Videos */}
        <div className="lg:col-span-8 relative w-full flex justify-center lg:justify-end items-center min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] pt-2 lg:pt-0">
          
          {/* THE EDITORIAL ARCH (Behind Videos) - Soft Sage Accent subtle background frame */}
          <div className="absolute top-1/2 -translate-y-1/2 right-0 sm:right-4 w-[96%] sm:w-[92%] lg:w-[94%] h-[98%] sm:h-[100%] bg-gradient-to-b from-[#A9B08F]/12 via-[#A9B08F]/05 to-transparent rounded-t-[220px] sm:rounded-t-[300px] lg:rounded-t-[340px] border border-[#A9B08F]/15 pointer-events-none z-0 shadow-2xs opacity-80" />

          {/* Interlocked Video Frame Composition - Occupying 65% of the Hero */}
          <div className="relative w-full max-w-[700px] lg:max-w-[760px] h-full flex flex-col items-end z-10 my-auto pb-4 sm:pb-6">
            
            {/* VIDEO ONE: French Press (Dominant Primary Landscape 16:9) */}
            <div className="relative w-full lg:w-[95%] aspect-[16/9] rounded-[28px] overflow-hidden border border-[#B98A46]/35 bg-[#FFFDF9] shadow-[0_25px_60px_rgba(27,27,27,0.08)] group transition-all duration-500 hover:scale-[1.01]">
              <video
                ref={video1Ref}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src="/frenchpress.mp4" type="video/mp4" />
              </video>
              
              {/* Subtle Video Badge overlay */}
              <div className="absolute bottom-4 right-4 px-3.5 py-1 rounded-full bg-[#1B1B1B]/75 backdrop-blur-md text-[#FFFDF9] text-[9px] font-lapis uppercase tracking-[0.2em] font-medium border border-[#FFFDF9]/20">
                French Press Ritual
              </div>
            </div>

            {/* VIDEO TWO: Pour Over (Interlocking into lower-left corner by ~18%, fully contained in Hero) */}
            <div className="absolute -bottom-2 sm:-bottom-4 -left-2 sm:-left-6 lg:-left-10 w-[58%] sm:w-[52%] lg:w-[48%] aspect-[16/9] rounded-[24px] overflow-hidden border border-[#B98A46]/45 bg-[#FFFDF9] shadow-[0_30px_70px_rgba(27,27,27,0.18)] group transition-all duration-500 hover:scale-[1.02] z-20">
              <video
                ref={video2Ref}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src="/pourover (1) (2) (1).mp4" type="video/mp4" />
              </video>

              {/* Subtle Video Badge overlay */}
              <div className="absolute bottom-3.5 right-3.5 px-3.5 py-1 rounded-full bg-[#1B1B1B]/75 backdrop-blur-md text-[#FFFDF9] text-[9px] font-lapis uppercase tracking-[0.2em] font-medium border border-[#FFFDF9]/20">
                Pour Over Craft
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* SEAMLESS TRANSITION GRADIENT - Smoothly blending Hero (#F7F3EA) into About section (#FFFDF9) */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-b from-transparent via-[#F7F3EA]/50 to-[#FFFDF9] pointer-events-none z-20" />
    </section>
  );
};
