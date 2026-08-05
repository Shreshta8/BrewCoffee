import React, { useState, useEffect } from 'react';
import {
  Coffee,
  Sparkles,
  Check,
  RefreshCw,
  Flame,
  Snowflake,
  Star,
  Droplet,
  Clock,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Info
} from 'lucide-react';
import { AnimatedCoffeeCup } from './AnimatedCoffeeCup';

interface BuildYourCoffeeProps {
  initialDrinkName?: string;
  onSaveCustomization: (customizedDrink: string) => void;
}

interface CoffeeBaseOption {
  id: string;
  name: string;
  origin: string;
  roast: string;
  notes: string;
  tastingDesc: string;
  rating: number;
  brewTime: string;
  price: number;
  color: string;
}

interface MilkOption {
  id: string;
  name: string;
  desc: string;
  price: number;
  tag?: string;
}

interface SweetnessOption {
  id: string;
  percentage: string;
  label: string;
  desc: string;
}

interface TemperatureOption {
  id: string;
  name: string;
  tempText: string;
  desc: string;
  iconType: 'hot' | 'warm' | 'iced';
}

interface ExtraOption {
  id: string;
  name: string;
  desc: string;
  price: number;
  category: string;
}

const COFFEE_BASES: CoffeeBaseOption[] = [
  {
    id: 'espresso',
    name: 'Double Shot Espresso',
    origin: 'Colombia & Brazil Blend',
    roast: 'Dark Velvet Roast',
    notes: 'Dark Chocolate, Hazelnut, Caramel',
    tastingDesc: 'Intense golden crema with a sweet, lingering dark cocoa finish.',
    rating: 5.0,
    brewTime: '2 Mins',
    price: 5.0,
    color: '#3C2415'
  },
  {
    id: 'coldbrew',
    name: '18h Japanese Cold Brew',
    origin: 'Kyoto Single Estate',
    roast: 'Light-Medium Roast',
    notes: 'White Peach, Jasmine, Citrus Bloom',
    tastingDesc: 'Exceptionally smooth, wine-like clarity with zero bitterness.',
    rating: 4.9,
    brewTime: '1 Min',
    price: 6.0,
    color: '#4A2E1B'
  },
  {
    id: 'pourover',
    name: 'Single Origin Pour-Over',
    origin: 'Ethiopia Yirgacheffe',
    roast: 'Light Floral Roast',
    notes: 'Bergamot, Wild Blueberry, Honey',
    tastingDesc: 'Bright acidity, delicate tea-like body with ethereal floral aroma.',
    rating: 5.0,
    brewTime: '3.5 Mins',
    price: 6.5,
    color: '#5C3A21'
  },
  {
    id: 'frenchpress',
    name: 'Artisan French Press',
    origin: 'Sumatra Lintong',
    roast: 'Medium-Dark Roast',
    notes: 'Cedar, Brown Spice, Black Cherry',
    tastingDesc: 'Full-bodied texture, rich natural coffee oils and deep earthy warmth.',
    rating: 4.8,
    brewTime: '4 Mins',
    price: 5.5,
    color: '#341D0E'
  },
  {
    id: 'ristretto',
    name: 'Ristretto Velvet Shot',
    origin: 'Guatemala Antigua',
    roast: 'Medium Roast',
    notes: 'Milk Chocolate, Toasted Almond',
    tastingDesc: 'Sweet, dense extraction capturing only the golden heart of the bean.',
    rating: 4.9,
    brewTime: '1.5 Mins',
    price: 5.25,
    color: '#432612'
  }
];

const MILK_OPTIONS: MilkOption[] = [
  { id: 'oat', name: 'Organic Oat', desc: 'Naturally sweet & velvety microfoam', price: 0.8, tag: 'Barista Choice' },
  { id: 'macadamia', name: 'Macadamia Velvet', desc: 'Ultra silky buttery gourmet texture', price: 1.0, tag: 'Gourmet' },
  { id: 'almond', name: 'Artisanal Almond', desc: 'Lightly toasted, delicate nuttiness', price: 0.8 },
  { id: 'whole', name: 'Whole Dairy', desc: 'Classic farm-fresh rich creamy body', price: 0.0, tag: 'Classic' },
  { id: 'pistachio', name: 'Pistachio Cream', desc: 'Aromatic roasted pistachio cream', price: 1.2 },
  { id: 'black', name: 'Pure Black', desc: 'Unfiltered single-origin purity', price: 0.0 }
];

const SWEETNESS_OPTIONS: SweetnessOption[] = [
  { id: 's0', percentage: '0%', label: 'Unsweetened', desc: 'Pure origin taste' },
  { id: 's25', percentage: '25%', label: 'Raw Honey', desc: 'Delicate floral whisper' },
  { id: 's50', percentage: '50%', label: 'Madagascar Vanilla', desc: 'Warm aromatic bean' },
  { id: 's70', percentage: '70%', label: 'Amber Caramel', desc: 'Rich buttery sweetness' },
  { id: 's100', percentage: '100%', label: 'Brown Sugar', desc: 'Deep molasses depth' }
];

const TEMPERATURE_OPTIONS: TemperatureOption[] = [
  { id: 'iced', name: 'Iced 2°C', tempText: 'Crystal Ice Spheres', desc: 'Hand-shaken over crystal spheres', iconType: 'iced' },
  { id: 'warm', name: 'Warm 65°C', tempText: 'Gentle Warmth', desc: 'Preserves delicate floral notes', iconType: 'warm' },
  { id: 'hot', name: 'Hot 84°C', tempText: 'Steamed Microfoam', desc: 'Steamed silky microfoam', iconType: 'hot' }
];

const EXTRA_OPTIONS: ExtraOption[] = [
  { id: 'cinnamon', name: 'Ceylon Cinnamon', desc: 'Ceylon bark powder', price: 0.5, category: 'Spices' },
  { id: 'cardamom', name: 'Cardamom Dust', desc: 'Crushed green pod', price: 0.5, category: 'Spices' },
  { id: 'chocolate', name: 'Valrhona Cocoa', desc: '72% dark cocoa flakes', price: 0.75, category: 'Toppings' },
  { id: 'coldfoam', name: 'Vanilla Cold Foam', desc: 'Whipped vanilla cream', price: 1.25, category: 'Toppings' },
  { id: 'shot', name: 'Extra Shot', desc: 'Double crema boost', price: 1.5, category: 'Shots' },
  { id: 'coconut', name: 'Toasted Coconut', desc: 'Subtle tropical aroma', price: 0.5, category: 'Toppings' }
];

export const BuildYourCoffee: React.FC<BuildYourCoffeeProps> = ({
  initialDrinkName,
  onSaveCustomization,
}) => {
  const [selectedBase, setSelectedBase] = useState<CoffeeBaseOption>(COFFEE_BASES[0]);
  const [selectedMilk, setSelectedMilk] = useState<MilkOption>(MILK_OPTIONS[0]);
  const [selectedSweetness, setSelectedSweetness] = useState<SweetnessOption>(SWEETNESS_OPTIONS[1]);
  const [selectedTemp, setSelectedTemp] = useState<TemperatureOption>(TEMPERATURE_OPTIONS[0]);
  const [selectedExtras, setSelectedExtras] = useState<ExtraOption[]>([EXTRA_OPTIONS[0]]);
  const [showRecipeDetails, setShowRecipeDetails] = useState(false);
  const [isOrdered, setIsOrdered] = useState(false);

  // Sync initialDrinkName if passed from parent
  useEffect(() => {
    if (initialDrinkName) {
      const matchedBase = COFFEE_BASES.find((b) =>
        initialDrinkName.toLowerCase().includes(b.name.toLowerCase()) ||
        b.name.toLowerCase().includes(initialDrinkName.toLowerCase())
      );
      if (matchedBase) {
        setSelectedBase(matchedBase);
      }
    }
  }, [initialDrinkName]);

  const toggleExtra = (extra: ExtraOption) => {
    setSelectedExtras((prev) =>
      prev.some((e) => e.id === extra.id)
        ? prev.filter((e) => e.id !== extra.id)
        : [...prev, extra]
    );
  };

  const handleReset = () => {
    setSelectedBase(COFFEE_BASES[0]);
    setSelectedMilk(MILK_OPTIONS[0]);
    setSelectedSweetness(SWEETNESS_OPTIONS[1]);
    setSelectedTemp(TEMPERATURE_OPTIONS[0]);
    setSelectedExtras([EXTRA_OPTIONS[0]]);
    setIsOrdered(false);
  };

  const totalPriceNumber =
    selectedBase.price +
    selectedMilk.price +
    selectedExtras.reduce((sum, item) => sum + item.price, 0);

  const totalPrice = totalPriceNumber.toFixed(2);

  // Dynamic Signature Drink Name Generator
  const generateSignatureName = (): string => {
    const isIced = selectedTemp.id === 'iced';
    const isBlack = selectedMilk.id === 'black';
    const sweetnessId = selectedSweetness.id;
    const baseId = selectedBase.id;
    const hasColdFoam = selectedExtras.some((e) => e.id === 'coldfoam');
    const hasCinnamon = selectedExtras.some((e) => e.id === 'cinnamon');

    if (isIced && baseId === 'coldbrew' && sweetnessId === 's25') return 'Golden Morning';
    if (isIced && hasColdFoam) return 'Morning Bloom';
    if (isBlack && (baseId === 'espresso' || baseId === 'ristretto')) return 'Midnight Ember';
    if (baseId === 'frenchpress' && (isBlack || selectedMilk.id === 'oat')) return 'Forest Brew';
    if (hasCinnamon || sweetnessId === 's100') return 'Autumn Ritual';
    if (sweetnessId === 's50' && selectedMilk.id === 'oat') return 'Velvet Roast';
    if (isIced && (sweetnessId === 's50' || sweetnessId === 's70')) return 'Amber Horizon';
    if (selectedMilk.id === 'pistachio' || selectedMilk.id === 'macadamia') return 'Silk Crema';
    if (isIced && isBlack) return 'Kyoto Mist';
    if (sweetnessId === 's70') return 'Caramel Solace';

    const prefixes = ['Aura', 'Celestial', 'Artisan', 'Serene', 'Golden', 'Velvet', 'Saffron'];
    const suffixes = ['Ritual', 'Nectar', 'Harmony', 'Dusk', 'Solace', 'Pause', 'Aroma'];
    const charSum = selectedBase.name.length + selectedMilk.name.length;
    return `${prefixes[charSum % prefixes.length]} ${suffixes[(charSum + 2) % suffixes.length]}`;
  };

  const signatureDrinkName = generateSignatureName();

  const handleBrewCup = () => {
    setIsOrdered(true);
    const summary = `"${signatureDrinkName}" (${selectedBase.name}, ${selectedMilk.name}, ${selectedSweetness.percentage} ${selectedSweetness.label}, ${selectedTemp.name}, Extras: ${selectedExtras.map((e) => e.name).join(', ') || 'None'}) - $${totalPrice}`;
    onSaveCustomization(summary);
    setTimeout(() => {
      setIsOrdered(false);
    }, 4000);
  };

  return (
    <section id="customizer" className="relative py-20 lg:py-24 px-6 sm:px-10 lg:px-14 bg-[#FFFDF9] text-[#1B1B1B] overflow-hidden">
      {/* Soft Ambient Background Glows */}
      <div className="absolute top-1/4 left-10 w-[420px] h-[420px] bg-[#EFE8DF]/40 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[380px] h-[380px] bg-[#B98A46]/08 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        
        {/* Compact Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE8DF] border border-[#E3DDD3] text-[#1B1B1B] text-[10px] font-lapis font-medium uppercase tracking-[0.22em]">
            <Sparkles className="w-3 h-3 text-[#B98A46]" />
            <span>Interactive Atelier</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-normal text-[#1B1B1B]">
            Craft Your <span className="font-cormorant italic font-normal text-[#B98A46]">Signature Brew</span>
          </h2>

          <p className="font-lapis text-[#666666] font-light text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Every remarkable cup begins with thoughtful choices. Select your ingredients and watch your signature coffee come to life.
          </p>
        </div>

        {/* Workspace Grid: 75% Left Panel (Col 9), 25% Right Panel (Col 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* ================= LEFT PANEL: SINGLE WORKSPACE CUSTOMIZER (75%) ================= */}
          <div className="lg:col-span-9 bg-[#F7F3EA] border border-[#E3DDD3] rounded-[24px] p-6 sm:p-8 space-y-8 shadow-2xs">
            
            {/* WORKSPACE HEADER TOOLBAR */}
            <div className="flex items-center justify-between pb-4 border-b border-[#E3DDD3]/70">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-4 h-4 text-[#B98A46]" />
                <span className="font-serif-display font-medium text-lg text-[#1B1B1B]">
                  Coffee Atelier Workspace
                </span>
              </div>

              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDF9] border border-[#E3DDD3] text-[10px] font-lapis font-medium text-[#666666] hover:text-[#1B1B1B] hover:border-[#B98A46] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3 h-3 text-[#B98A46]" />
                <span>Reset All</span>
              </button>
            </div>

            {/* CATEGORY 1: COFFEE BASE (Compact Card Row) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#1B1B1B] text-[#FFFDF9] text-[10px] font-lapis font-semibold flex items-center justify-center">
                    1
                  </span>
                  <h3 className="font-serif-display text-base font-medium text-[#1B1B1B]">
                    Coffee Base
                  </h3>
                </div>
                <span className="text-[11px] font-lapis text-[#B98A46] font-medium">
                  {selectedBase.name} (${selectedBase.price.toFixed(2)})
                </span>
              </div>

              {/* Responsive Compact Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {COFFEE_BASES.map((base) => {
                  const isSelected = selectedBase.id === base.id;
                  return (
                    <button
                      key={base.id}
                      onClick={() => setSelectedBase(base)}
                      className={`p-3.5 rounded-[16px] text-left border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#FFFDF9] border-[#B98A46] shadow-sm -translate-y-0.5'
                          : 'bg-[#FFFDF9]/60 border-[#E3DDD3] hover:border-[#B98A46]/60 hover:bg-[#FFFDF9]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <Coffee className={`w-3.5 h-3.5 ${isSelected ? 'text-[#B98A46]' : 'text-[#6F4E37]'}`} />
                          <span className="text-[11px] font-serif-display font-semibold text-[#1B1B1B]">
                            ${base.price.toFixed(2)}
                          </span>
                        </div>
                        <h4 className="font-serif-display text-sm font-medium text-[#1B1B1B] leading-snug line-clamp-1">
                          {base.name}
                        </h4>
                        <p className="text-[10px] font-lapis text-[#B98A46] font-medium line-clamp-1">
                          {base.origin}
                        </p>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-[#E3DDD3]/50 flex items-center justify-between text-[9px] font-lapis text-[#666666]">
                        <span>{base.roast.split(' ')[0]}</span>
                        <div className="flex items-center gap-0.5 text-[#B98A46]">
                          <Star className="w-2.5 h-2.5 fill-[#B98A46]" />
                          <span>{base.rating}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CATEGORY 2: MILK SELECTOR (Horizontal Pill Chips) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#1B1B1B] text-[#FFFDF9] text-[10px] font-lapis font-semibold flex items-center justify-center">
                    2
                  </span>
                  <h3 className="font-serif-display text-base font-medium text-[#1B1B1B]">
                    Milk &amp; Texture
                  </h3>
                </div>
                <span className="text-[11px] font-lapis text-[#666666]">
                  {selectedMilk.name}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {MILK_OPTIONS.map((milk) => {
                  const isSelected = selectedMilk.id === milk.id;
                  return (
                    <button
                      key={milk.id}
                      onClick={() => setSelectedMilk(milk)}
                      className={`px-4 py-2 rounded-full text-xs font-lapis font-medium transition-all duration-200 cursor-pointer border flex items-center gap-2 ${
                        isSelected
                          ? 'bg-[#1B1B1B] text-[#FFFDF9] border-[#1B1B1B] shadow-2xs'
                          : 'bg-[#FFFDF9] text-[#1B1B1B] border-[#E3DDD3] hover:border-[#B98A46]'
                      }`}
                    >
                      <span>{milk.name}</span>
                      {milk.price > 0 ? (
                        <span className={`text-[10px] ${isSelected ? 'text-[#B98A46]' : 'text-[#6F4E37]'}`}>
                          +${milk.price.toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-[9px] opacity-60">Free</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CATEGORY 3 & 4 IN TWO FLEX COLUMNS: SWEETNESS & TEMPERATURE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* CATEGORY 3: SWEETNESS (Step Pills) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#1B1B1B] text-[#FFFDF9] text-[10px] font-lapis font-semibold flex items-center justify-center">
                      3
                    </span>
                    <h3 className="font-serif-display text-base font-medium text-[#1B1B1B]">
                      Sweetness
                    </h3>
                  </div>
                  <span className="text-[11px] font-lapis text-[#B98A46] font-medium">
                    {selectedSweetness.percentage} — {selectedSweetness.label}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-1.5 bg-[#FFFDF9] p-1.5 rounded-full border border-[#E3DDD3]">
                  {SWEETNESS_OPTIONS.map((sw) => {
                    const isSelected = selectedSweetness.id === sw.id;
                    return (
                      <button
                        key={sw.id}
                        onClick={() => setSelectedSweetness(sw)}
                        className={`py-1.5 rounded-full text-center text-[11px] font-lapis font-medium transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-[#1B1B1B] text-[#FFFDF9] shadow-2xs'
                            : 'text-[#666666] hover:text-[#1B1B1B]'
                        }`}
                      >
                        {sw.percentage}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* CATEGORY 4: TEMPERATURE (Cold to Hot Slider/Pills) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#1B1B1B] text-[#FFFDF9] text-[10px] font-lapis font-semibold flex items-center justify-center">
                      4
                    </span>
                    <h3 className="font-serif-display text-base font-medium text-[#1B1B1B]">
                      Temperature
                    </h3>
                  </div>
                  <span className="text-[11px] font-lapis text-[#B98A46] font-medium">
                    {selectedTemp.name}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {TEMPERATURE_OPTIONS.map((temp) => {
                    const isSelected = selectedTemp.id === temp.id;
                    return (
                      <button
                        key={temp.id}
                        onClick={() => setSelectedTemp(temp)}
                        className={`py-2 px-3 rounded-full text-xs font-lapis font-medium border flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-[#1B1B1B] text-[#FFFDF9] border-[#1B1B1B] shadow-2xs'
                            : 'bg-[#FFFDF9] text-[#1B1B1B] border-[#E3DDD3] hover:border-[#B98A46]'
                        }`}
                      >
                        {temp.iconType === 'iced' ? (
                          <Snowflake className="w-3.5 h-3.5 text-[#B98A46]" />
                        ) : (
                          <Flame className="w-3.5 h-3.5 text-[#B98A46]" />
                        )}
                        <span>{temp.name.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* CATEGORY 5: EXTRAS & SPICE ACCENTS (Tag Chips) */}
            <div className="space-y-3 pt-2 border-t border-[#E3DDD3]/70">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#1B1B1B] text-[#FFFDF9] text-[10px] font-lapis font-semibold flex items-center justify-center">
                    5
                  </span>
                  <h3 className="font-serif-display text-base font-medium text-[#1B1B1B]">
                    Gourmet Extras &amp; Spices
                  </h3>
                </div>
                <span className="text-[11px] font-lapis text-[#666666]">
                  {selectedExtras.length} selected
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {EXTRA_OPTIONS.map((extra) => {
                  const isSelected = selectedExtras.some((e) => e.id === extra.id);
                  return (
                    <button
                      key={extra.id}
                      onClick={() => toggleExtra(extra)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-lapis font-medium border transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#1B1B1B] text-[#FFFDF9] border-[#1B1B1B]'
                          : 'bg-[#FFFDF9] text-[#1B1B1B] border-[#E3DDD3] hover:border-[#B98A46]'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-[#B98A46]" />}
                      <span>{extra.name}</span>
                      <span className={`text-[10px] ${isSelected ? 'text-[#B98A46]' : 'text-[#6F4E37]'}`}>
                        +${extra.price.toFixed(2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* ================= RIGHT PANEL: COMPACT STICKY SIDEBAR (25%) ================= */}
          <div className="lg:col-span-3 sticky top-24">
            <div className="p-5 sm:p-6 rounded-[24px] bg-[#EFE8DF] border border-[#E3DDD3] shadow-md relative overflow-hidden flex flex-col justify-between space-y-5">
              
              {/* TOP HEADER */}
              <div className="flex items-center justify-between pb-3 border-b border-[#E3DDD3]">
                <div className="flex items-center gap-1.5">
                  <Coffee className="w-4 h-4 text-[#B98A46]" />
                  <span className="font-serif-display font-medium text-sm text-[#1B1B1B]">
                    Live Preview
                  </span>
                </div>
                <span className="text-[9px] font-lapis font-semibold text-[#B98A46] uppercase tracking-wider">
                  {selectedTemp.tempText.split(' ')[0]}
                </span>
              </div>

              {/* COMPACT ANIMATED CUP ILLUSTRATION */}
              <div className="p-4 rounded-[18px] bg-[#FFFDF9] border border-[#E3DDD3] flex flex-col items-center justify-center relative overflow-hidden shadow-2xs">
                <AnimatedCoffeeCup
                  base={selectedBase}
                  milk={selectedMilk}
                  sweetness={selectedSweetness}
                  temp={selectedTemp}
                  extras={selectedExtras}
                  isOrdered={isOrdered}
                  signatureName={signatureDrinkName}
                />
              </div>

              {/* GENERATED DRINK TITLE & QUICK SUMMARY */}
              <div className="text-center space-y-1">
                <span className="text-[9px] uppercase tracking-[0.2em] font-lapis text-[#B98A46] font-semibold block">
                  Signature Title
                </span>
                <h3 className="font-serif-display text-xl font-normal text-[#1B1B1B] leading-tight">
                  "{signatureDrinkName}"
                </h3>
                <p className="text-[10px] font-lapis text-[#666666] font-light line-clamp-1">
                  {selectedBase.name} • {selectedMilk.name}
                </p>
              </div>

              {/* COLLAPSIBLE RECIPE BREAKDOWN TOGGLE */}
              <div className="border-t border-b border-[#E3DDD3] py-2">
                <button
                  onClick={() => setShowRecipeDetails(!showRecipeDetails)}
                  className="w-full flex items-center justify-between text-[10px] font-lapis font-medium text-[#666666] hover:text-[#1B1B1B] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-1">
                    <Info className="w-3 h-3 text-[#B98A46]" /> Recipe Breakdown
                  </span>
                  {showRecipeDetails ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>

                {showRecipeDetails && (
                  <div className="mt-2 space-y-1 text-[10px] font-lapis text-[#666666] pt-1 border-t border-[#E3DDD3]/50 animate-in fade-in duration-200">
                    <div className="flex justify-between">
                      <span>Sweetness:</span>
                      <span className="font-medium text-[#1B1B1B]">{selectedSweetness.percentage}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Serving Temp:</span>
                      <span className="font-medium text-[#1B1B1B]">{selectedTemp.name.split(' ')[0]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Extras ({selectedExtras.length}):</span>
                      <span className="font-medium text-[#B98A46] line-clamp-1 max-w-[110px] text-right">
                        {selectedExtras.map((e) => e.name).join(', ') || 'None'}
                      </span>
                    </div>
                    <div className="flex justify-between pt-1 font-medium text-[#6F4E37]">
                      <span>Brew Time:</span>
                      <span className="flex items-center gap-0.5">
                        <Clock className="w-3 h-3" /> {selectedBase.brewTime}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* PRICE & BREW CTA */}
              <div className="space-y-3">
                <div className="flex items-center justify-between font-serif-display px-0.5">
                  <span className="text-[10px] font-lapis text-[#666666] uppercase tracking-wider">
                    Total
                  </span>
                  <span className="text-xl font-semibold text-[#1B1B1B]">
                    ${totalPrice}
                  </span>
                </div>

                <button
                  onClick={handleBrewCup}
                  className={`w-full py-3 rounded-full font-lapis font-medium text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all duration-300 shadow-2xs cursor-pointer ${
                    isOrdered
                      ? 'bg-[#A9B08F] text-[#FFFDF9]'
                      : 'bg-[#1B1B1B] text-[#FFFDF9] hover:bg-[#B98A46]'
                  }`}
                >
                  {isOrdered ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FFFDF9]" />
                      <span>Brewing!</span>
                    </>
                  ) : (
                    <>
                      <Coffee className="w-3.5 h-3.5 text-[#FFFDF9]" />
                      <span>Brew My Cup</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
