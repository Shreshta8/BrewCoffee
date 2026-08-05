import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Check, Flame, Snowflake } from 'lucide-react';

interface CoffeeBaseOption {
  id: string;
  name: string;
  color: string;
}

interface MilkOption {
  id: string;
  name: string;
}

interface SweetnessOption {
  id: string;
  percentage: string;
  label: string;
}

interface TemperatureOption {
  id: string;
  name: string;
  iconType: 'hot' | 'warm' | 'iced';
}

interface ExtraOption {
  id: string;
  name: string;
}

interface AnimatedCoffeeCupProps {
  base: CoffeeBaseOption;
  milk: MilkOption;
  sweetness: SweetnessOption;
  temp: TemperatureOption;
  extras: ExtraOption[];
  isOrdered: boolean;
  signatureName: string;
}

export const AnimatedCoffeeCup: React.FC<AnimatedCoffeeCupProps> = ({
  base,
  milk,
  sweetness,
  temp,
  extras,
  isOrdered,
  signatureName,
}) => {
  // Animation states
  const [bounce, setBounce] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isPouringBase, setIsPouringBase] = useState(false);
  const [isPouringMilk, setIsPouringMilk] = useState(false);
  const [isDrippingSweetness, setIsDrippingSweetness] = useState(false);
  const [activeExtraEffect, setActiveExtraEffect] = useState<string | null>(null);
  const [iceDropping, setIceDropping] = useState(false);

  // Track previous selections to trigger micro-animations on change
  const prevBase = useRef(base.id);
  const prevMilk = useRef(milk.id);
  const prevSweetness = useRef(sweetness.id);
  const prevTemp = useRef(temp.id);
  const prevExtrasLength = useRef(extras.length);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 1200);
  };

  const triggerCupReaction = () => {
    setBounce(true);
    setTimeout(() => setBounce(false), 450);
  };

  // 1. React to Coffee Base changes
  useEffect(() => {
    if (prevBase.current !== base.id) {
      prevBase.current = base.id;
      triggerCupReaction();
      showToast(`☕ Brewing ${base.name.split(' ')[0]}...`);
      setIsPouringBase(true);
      setTimeout(() => setIsPouringBase(false), 850);
    }
  }, [base.id, base.name]);

  // 2. React to Milk changes
  useEffect(() => {
    if (prevMilk.current !== milk.id) {
      prevMilk.current = milk.id;
      triggerCupReaction();
      if (milk.id === 'black') {
        showToast(`☕ Single Origin Pure Black`);
      } else {
        showToast(`🥛 Adding ${milk.name}...`);
        setIsPouringMilk(true);
        setTimeout(() => setIsPouringMilk(false), 850);
      }
    }
  }, [milk.id, milk.name]);

  // 3. React to Sweetness changes
  useEffect(() => {
    if (prevSweetness.current !== sweetness.id) {
      prevSweetness.current = sweetness.id;
      triggerCupReaction();
      if (sweetness.id !== 's0') {
        showToast(`🍯 Drizzling ${sweetness.label}...`);
        setIsDrippingSweetness(true);
        setTimeout(() => setIsDrippingSweetness(false), 850);
      } else {
        showToast(`🌿 Unsweetened Pure Taste`);
      }
    }
  }, [sweetness.id, sweetness.label]);

  // 4. React to Temperature changes
  useEffect(() => {
    if (prevTemp.current !== temp.id) {
      prevTemp.current = temp.id;
      triggerCupReaction();
      if (temp.id === 'iced') {
        showToast(`❄ Cooling with Ice Spheres...`);
        setIceDropping(true);
        setTimeout(() => setIceDropping(false), 900);
      } else if (temp.id === 'hot') {
        showToast(`🔥 Steaming Microfoam...`);
      } else {
        showToast(`🌡 Gentle Warmth...`);
      }
    }
  }, [temp.id]);

  // 5. React to Extras changes
  useEffect(() => {
    if (prevExtrasLength.current !== extras.length) {
      triggerCupReaction();
      if (extras.length > prevExtrasLength.current) {
        const lastAdded = extras[extras.length - 1];
        if (lastAdded) {
          showToast(`✨ ${lastAdded.name}...`);
          setActiveExtraEffect(lastAdded.id);
          setTimeout(() => setActiveExtraEffect(null), 1000);
        }
      } else {
        showToast(`✨ Recipe Adjusted`);
      }
      prevExtrasLength.current = extras.length;
    }
  }, [extras]);

  // Determine foam properties based on milk type
  const getFoamStyle = () => {
    switch (milk.id) {
      case 'oat':
        return { height: 'h-4', bg: 'bg-[#FAF5EF]', border: 'border-[#EAE1D5]', label: 'Soft Oat Microfoam' };
      case 'whole':
        return { height: 'h-5', bg: 'bg-[#FFFDF9]', border: 'border-[#F2EAE0]', label: 'Rich Dairy Cream' };
      case 'almond':
        return { height: 'h-3', bg: 'bg-[#F7F2EA]', border: 'border-[#E6DDD0]', label: 'Light Almond Foam' };
      case 'macadamia':
        return { height: 'h-5', bg: 'bg-[#FAF3E8]', border: 'border-[#EADDC9]', label: 'Silky Macadamia Crema' };
      case 'pistachio':
        return { height: 'h-4', bg: 'bg-[#F0EFE2]', border: 'border-[#DFDEC8]', label: 'Aromatic Pistachio Foam' };
      default:
        return null;
    }
  };

  const foamInfo = milk.id !== 'black' ? getFoamStyle() : null;
  const hasColdFoam = extras.some((e) => e.id === 'coldfoam');

  return (
    <div className="relative flex flex-col items-center justify-center py-2 w-full select-none">
      
      {/* BREWING PROGRESS MINI TOAST */}
      <div
        className={`absolute -top-7 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#1B1B1B] text-[#FFFDF9] text-[10px] font-lapis font-medium whitespace-nowrap shadow-md z-40 transition-all duration-300 pointer-events-none ${
          toastMessage ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-1 scale-95'
        }`}
      >
        {toastMessage}
      </div>

      {/* AMBIENT GLOW / HOT WARMTH OR ICED FROST BACKGROUND */}
      <div
        className={`absolute inset-0 rounded-full blur-2xl transition-all duration-700 pointer-events-none ${
          isOrdered
            ? 'bg-[#B98A46]/30 scale-125'
            : temp.id === 'hot'
            ? 'bg-[#B98A46]/15 scale-105'
            : temp.id === 'warm'
            ? 'bg-[#EFE8DF]/40 scale-100'
            : 'bg-[#A8C8DB]/15 scale-105'
        }`}
      />

      {/* CONTINUOUS STEAM FOR HOT / WARM COFFEE */}
      {temp.id !== 'iced' && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex justify-center gap-2 pointer-events-none z-30">
          <div
            className={`w-1.5 h-8 bg-[#FAF5EF]/60 rounded-full blur-[1.5px] animate-espressoSteamRise1 ${
              temp.id === 'hot' ? 'opacity-90' : 'opacity-50 scale-75'
            }`}
          />
          <div
            className={`w-2 h-10 bg-[#FAF5EF]/70 rounded-full blur-[2px] animate-espressoSteamRise2 ${
              temp.id === 'hot' ? 'opacity-100' : 'opacity-60 scale-75'
            }`}
          />
          <div
            className={`w-1.5 h-7 bg-[#FAF5EF]/50 rounded-full blur-[1.5px] animate-espressoSteamRise3 ${
              temp.id === 'hot' ? 'opacity-80' : 'opacity-40 scale-75'
            }`}
          />
        </div>
      )}

      {/* POURING STREAM ANIMATIONS FROM ABOVE */}
      {isPouringBase && (
        <div
          className="absolute -top-12 left-1/2 -translate-x-1/2 w-1.5 rounded-full z-40 animate-pulse transition-all"
          style={{
            height: '70px',
            backgroundColor: base.color,
            boxShadow: `0 0 8px ${base.color}`,
          }}
        />
      )}

      {isPouringMilk && (
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-1.5 h-[70px] bg-[#FFFDF9] rounded-full z-40 animate-pulse shadow-[0_0_8px_#FFFDF9]" />
      )}

      {isDrippingSweetness && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-1 h-[60px] bg-[#D4A359] rounded-full z-40 animate-pulse shadow-[0_0_6px_#D4A359]" />
      )}

      {/* EXTRA GOURMET POWDER / DRIZZLE ANIMATION OVERLAYS */}
      {activeExtraEffect === 'cinnamon' && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-1 z-40 pointer-events-none">
          <span className="w-1 h-1 rounded-full bg-[#8C5332] animate-ping" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#6B3E23] animate-bounce" />
          <span className="w-1 h-1 rounded-full bg-[#8C5332] animate-ping [animation-delay:0.2s]" />
        </div>
      )}

      {activeExtraEffect === 'chocolate' && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-1 h-12 bg-[#2E180C] rounded-full z-40 animate-pulse" />
      )}

      {/* MAIN COFFEE CUP CONTAINER */}
      <div
        className={`relative w-28 h-36 rounded-b-[38px] border-[3.5px] border-[#1B1B1B] bg-[#FFFDF9]/90 overflow-hidden flex flex-col justify-end shadow-lg transition-all duration-500 ease-out z-20 ${
          bounce ? 'scale-[1.04] -translate-y-1' : 'scale-100 translate-y-0'
        } ${isOrdered ? '-translate-y-2.5 scale-105 ring-4 ring-[#B98A46]/40 shadow-2xl' : ''}`}
      >
        {/* CONDENSATION & FROSTING DROPLETS FOR ICED DRINKS */}
        {temp.id === 'iced' && (
          <div className="absolute inset-0 pointer-events-none z-30 opacity-70">
            <div className="absolute top-4 left-2 w-1 h-2 rounded-full bg-white/60 blur-[0.5px]" />
            <div className="absolute top-10 left-3 w-1.5 h-1.5 rounded-full bg-white/50 blur-[0.5px]" />
            <div className="absolute top-16 right-3 w-1 h-2.5 rounded-full bg-white/60 blur-[0.5px]" />
            <div className="absolute top-22 left-4 w-1 h-1.5 rounded-full bg-white/50 blur-[0.5px]" />
            <div className="absolute top-8 right-2 w-1.5 h-1.5 rounded-full bg-white/70 blur-[0.5px]" />
          </div>
        )}

        {/* ICE CUBES FOR ICED DRINKS WITH DROPPING ANIMATION */}
        {temp.id === 'iced' && (
          <div className="absolute top-5 inset-x-0 flex justify-center gap-1.5 pointer-events-none z-30">
            <div
              className={`w-4 h-4 rounded-md bg-white/70 border border-white/90 shadow-xs rotate-12 transition-transform duration-500 ${
                iceDropping ? '-translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
              }`}
            />
            <div
              className={`w-3.5 h-3.5 rounded-md bg-white/70 border border-white/90 shadow-xs -rotate-12 transition-transform duration-500 delay-100 ${
                iceDropping ? '-translate-y-10 opacity-0' : 'translate-y-0 opacity-100'
              }`}
            />
          </div>
        )}

        {/* TOP LAYER: EXTRA VANILLA COLD FOAM */}
        {hasColdFoam && (
          <div className="w-full h-6 bg-gradient-to-b from-[#FFFDF9] to-[#F5EFE6] border-b border-[#E8DFC0] flex items-center justify-center relative z-20 shadow-xs">
            <span className="text-[8px] font-lapis text-[#6F4E37] font-semibold tracking-wider">
              Vanilla Cold Foam
            </span>
          </div>
        )}

        {/* MILK FOAM LAYER */}
        {foamInfo && !hasColdFoam && (
          <div
            className={`w-full ${foamInfo.height} ${foamInfo.bg} border-b ${foamInfo.border} transition-all duration-500 flex items-center justify-center relative z-20`}
          >
            {/* Tiny foam bubbles */}
            <div className="absolute inset-x-2 bottom-0.5 flex justify-around opacity-40">
              <span className="w-1 h-1 rounded-full bg-[#B98A46]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#B98A46]" />
              <span className="w-1 h-1 rounded-full bg-[#B98A46]" />
            </div>
          </div>
        )}

        {/* MILK BLEND / COFFEE MIXING LAYER */}
        {milk.id !== 'black' && (
          <div
            className="w-full transition-all duration-700 ease-out relative z-10 flex items-center justify-center overflow-hidden"
            style={{
              backgroundColor: '#D9C5B2',
              height: hasColdFoam ? '30%' : foamInfo ? '38%' : '45%',
            }}
          >
            {/* Swirling milk blending wave */}
            <div className="absolute inset-0 bg-white/20 animate-pulse opacity-60" />
          </div>
        )}

        {/* BOTTOM LAYER: MAIN COFFEE LIQUID WITH SURFACE ANIMATIONS */}
        <div
          className="w-full transition-all duration-700 ease-out relative flex flex-col justify-between overflow-hidden"
          style={{
            backgroundColor: base.color,
            height: milk.id === 'black' ? (hasColdFoam ? '80%' : '90%') : '42%',
          }}
        >
          {/* Surface Ripples & Specular Reflection */}
          <div className="w-full h-2 bg-white/10 flex items-center justify-center relative overflow-hidden">
            <div className="w-12 h-1 bg-white/20 rounded-full blur-[1px] animate-pulse" />
          </div>

          {/* Coffee Specific Texture: Espresso Crema Bubbles or Pour Over Bloom */}
          {base.id === 'espresso' && (
            <div className="absolute top-1 inset-x-2 flex justify-between opacity-50">
              <span className="w-1 h-1 rounded-full bg-[#D4A359]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A359]" />
              <span className="w-1 h-1 rounded-full bg-[#D4A359]" />
            </div>
          )}

          {base.id === 'pourover' && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#8C5332]/30 to-transparent animate-pulse" />
          )}

          {/* Sweetness Richness Overlay */}
          {sweetness.id !== 's0' && (
            <div className="absolute inset-0 bg-[#D4A359]/10 pointer-events-none" />
          )}
        </div>

        {/* CUP RIM SHINE */}
        <div className="absolute top-0 inset-x-0 h-1 bg-white/60 pointer-events-none z-30" />
      </div>

      {/* CUP GROUND SHADOW */}
      <div
        className={`w-20 h-2 bg-black/15 rounded-full blur-[2px] mt-2 transition-all duration-500 ${
          isOrdered ? 'w-24 bg-black/25 blur-[3px]' : 'w-20'
        }`}
      />

      {/* FINAL BREW CELEBRATION OVERLAY */}
      {isOrdered && (
        <div className="mt-4 text-center space-y-1 animate-in fade-in zoom-in duration-500">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B98A46] text-[#FFFDF9] text-[11px] font-lapis font-semibold shadow-md animate-bounce">
            <Check className="w-3.5 h-3.5 text-[#FFFDF9]" />
            <span>✓ Brew Complete</span>
          </div>
          <p className="text-[10px] font-lapis text-[#6F4E37] font-medium italic">
            "Your Signature Brew is Ready."
          </p>
        </div>
      )}
    </div>
  );
};
