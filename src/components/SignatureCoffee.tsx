import React, { useState } from 'react';
import { Coffee, Flame, Plus, Check } from 'lucide-react';

export interface SignatureDrink {
  id: string;
  name: string;
  subtitle: string;
  strengthPercent: number; // 0 to 100
  roastType: string;
  notes: string[];
  description: string;
  price: string;
  tag?: string;
}

export const SIGNATURE_DRINKS: SignatureDrink[] = [
  {
    id: 'espresso',
    name: 'Obsidian Espresso',
    subtitle: 'Pure, concentrated soul of roasted Arabica',
    strengthPercent: 100,
    roastType: 'Dark Artisanal Roast',
    notes: ['Dark Cocoa', 'Toasted Hazelnut', 'Black Cherry'],
    description: 'Double shot extracted under 9 bars of pressure. Intense crema, full body, and a complex lingering finish.',
    price: '$4.50',
    tag: 'Classic Masterpiece',
  },
  {
    id: 'latte',
    name: 'Velvet Cloud Latte',
    subtitle: 'Silky micro-foam paired with rich single-origin espresso',
    strengthPercent: 50,
    roastType: 'Medium Roast',
    notes: ['Madagascar Vanilla', 'Warm Caramel', 'Sweet Cream'],
    description: 'Steamed organic oat milk poured over smooth espresso, creating a cloud-like texture that melts on the palate.',
    price: '$6.20',
    tag: 'House Favorite',
  },
  {
    id: 'cold-brew',
    name: 'Amber Cold Brew',
    subtitle: '18-hour slow-steeped steep over Japanese ice towers',
    strengthPercent: 70,
    roastType: 'Light-Medium Roast',
    notes: ['Dried Fig', 'Citrus Blossom', 'Wild Honey'],
    description: 'Steeped for 18 hours in cold filtered spring water. Remarkably smooth, crisp acidity, and zero bitterness.',
    price: '$5.80',
    tag: 'Refreshing Choice',
  },
  {
    id: 'cortado',
    name: 'Rustic Cortado',
    subtitle: 'Equal parts espresso and warm silky milk',
    strengthPercent: 85,
    roastType: 'Dark Roast',
    notes: ['Smoked Cinnamon', 'Nutmeg', 'Malt'],
    description: 'A harmonious 1:1 balance of strong espresso cut with lightly textured warm whole milk in a Spanish tumbler.',
    price: '$5.00',
    tag: 'Barista Choice',
  },
];

interface SignatureCoffeeProps {
  onSelectDrinkToCustomize: (drinkName: string) => void;
}

export const SignatureCoffee: React.FC<SignatureCoffeeProps> = ({ onSelectDrinkToCustomize }) => {
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const handleQuickAdd = (drink: SignatureDrink) => {
    setAddedIds((prev) => ({ ...prev, [drink.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [drink.id]: false }));
    }, 2000);
    onSelectDrinkToCustomize(drink.name);
  };

  return (
    <section id="signature" className="relative py-28 px-6 sm:px-10 lg:px-16 bg-[#F7F3EA] text-[#1B1B1B]">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE8DF] border border-[#E3DDD3] text-[#1B1B1B] text-xs font-sans-clean font-medium uppercase tracking-[0.22em] mb-4">
              <Coffee className="w-3.5 h-3.5 text-[#6F4E37]" />
              <span>Signature Lineup</span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-6xl font-normal leading-tight text-[#1B1B1B]">
              Handcrafted <span className="italic font-cormorant text-[#6F4E37] font-normal">Signature</span> Roasts
            </h2>
          </div>
          <p className="text-[#666666] font-sans-clean font-light text-sm sm:text-base max-w-md">
            Each coffee is calibrated for optimal aroma, flavor extraction, and body. Observe the strength meters below to find your perfect balance.
          </p>
        </div>

        {/* Coffee Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SIGNATURE_DRINKS.map((drink) => {
            const isAdded = addedIds[drink.id];
            return (
              <div
                key={drink.id}
                className="group editorial-card p-7 flex flex-col justify-between relative overflow-hidden bg-[#FFFDF9] border border-[#E3DDD3] rounded-2xl hover:border-[#B98A46] transition-all duration-300"
              >
                <div>
                  {/* Tag */}
                  {drink.tag && (
                    <span className="inline-block text-[10px] uppercase tracking-widest text-[#B98A46] font-medium font-sans-clean bg-[#EFE8DF] px-3 py-1 rounded-full border border-[#E3DDD3] mb-4">
                      {drink.tag}
                    </span>
                  )}

                  {/* Drink Name & Price */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-serif-display text-2xl font-medium text-[#1B1B1B] group-hover:text-[#B98A46] transition-colors">
                      {drink.name}
                    </h3>
                    <span className="font-serif-display text-lg font-semibold text-[#6F4E37] bg-[#EFE8DF] px-2.5 py-0.5 rounded-md border border-[#E3DDD3]">
                      {drink.price}
                    </span>
                  </div>

                  <p className="text-xs text-[#666666] font-sans-clean mb-6 font-light leading-relaxed">
                    {drink.subtitle}
                  </p>

                  {/* Coffee Strength Meter */}
                  <div className="mb-6 p-3.5 rounded-xl bg-[#F7F3EA] border border-[#E3DDD3]">
                    <div className="flex items-center justify-between text-[11px] font-sans-clean mb-1.5">
                      <span className="text-[#666666] flex items-center gap-1 font-medium">
                        <Flame className="w-3 h-3 text-[#B98A46]" />
                        Strength Meter
                      </span>
                      <span className="font-semibold text-[#1B1B1B]">{drink.strengthPercent}%</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-[#E3DDD3] rounded-full overflow-hidden p-0.5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#A9B08F] via-[#B98A46] to-[#6F4E37] transition-all duration-1000 ease-out"
                        style={{ width: `${drink.strengthPercent}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[9px] text-[#666666] uppercase tracking-widest mt-1.5 font-sans-clean">
                      <span>Mild</span>
                      <span>Balanced</span>
                      <span>Intense</span>
                    </div>
                  </div>

                  {/* Tasting Notes Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {drink.notes.map((note) => (
                      <span
                        key={note}
                        className="text-[10px] font-sans-clean text-[#1B1B1B]/80 bg-[#EFE8DF] px-2.5 py-1 rounded-md border border-[#E3DDD3]"
                      >
                        • {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="pt-4 border-t border-[#E3DDD3] flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-[#666666] font-sans-clean font-medium">
                    {drink.roastType}
                  </span>
                  <button
                    onClick={() => handleQuickAdd(drink)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-sans-clean font-medium flex items-center gap-1.5 transition-all duration-300 cursor-pointer ${
                      isAdded
                        ? 'bg-[#A9B08F] text-[#FFFDF9]'
                        : 'bg-[#1B1B1B] text-[#FFFDF9] hover:bg-[#B98A46]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Customize</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
