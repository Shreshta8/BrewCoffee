import React from 'react';
import { Star, Crown } from 'lucide-react';

export const SPECIAL_BREWS = [
  {
    id: 'lavender-honey',
    name: 'Smoked Lavender Honey Latte',
    category: 'Seasonal Reserve',
    price: '$7.50',
    description: 'Infused with organic French lavender buds, wild forest honey, and topped with a torch-singed rosemary sprig over double Ethiopian espresso.',
    badge: 'Limited Season',
  },
  {
    id: 'cardamom-affogato',
    name: 'Cardamom Saffron Affogato',
    category: 'Dessert Craft',
    price: '$8.20',
    description: 'Artisanal vanilla bean gelato drowned in a piping hot shot of dark espresso infused with crushed cardamom pods and Iranian saffron threads.',
    badge: 'Chef Choice',
  },
  {
    id: 'kyoto-drip',
    name: 'Kyoto Glass Slow Drip (12h)',
    category: 'Cold Masterpiece',
    price: '$9.00',
    description: 'Slow-drip extraction dropping once every three seconds through Japanese glass towers. Unrivaled purity with notes of dark plum and cognac.',
    badge: 'Rare Batch',
  },
];

export const SpecialBrews: React.FC = () => {
  return (
    <section id="specialties" className="relative py-28 px-6 sm:px-10 lg:px-16 bg-[#F7F3EA] text-[#1B1B1B] overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE8DF] border border-[#E3DDD3] text-[#1B1B1B] text-xs font-sans-clean font-medium uppercase tracking-[0.22em]">
            <Crown className="w-3.5 h-3.5 text-[#B98A46]" />
            <span>Master Artisan Creations</span>
          </div>
          <h2 className="font-serif-display text-4xl sm:text-6xl font-normal leading-tight text-[#1B1B1B]">
            Special <span className="italic font-cormorant text-[#6F4E37] font-normal">Reserves &</span> Seasonal Brews
          </h2>
          <p className="text-[#666666] font-sans-clean font-light text-base">
            Curated brews that push the boundaries of taste and aroma. Crafted in strictly limited daily quantities by our master baristas.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPECIAL_BREWS.map((brew) => (
            <div
              key={brew.id}
              className="bg-[#FFFDF9] rounded-3xl p-8 border border-[#E3DDD3] hover:border-[#B98A46] transition-all duration-300 flex flex-col justify-between relative group overflow-hidden shadow-xs"
            >
              <div>
                {/* Badge & Price */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-sans-clean uppercase tracking-widest text-[#B98A46] font-medium bg-[#EFE8DF] px-3 py-1 rounded-full border border-[#E3DDD3]">
                    {brew.badge}
                  </span>
                  <span className="font-serif-display text-2xl font-semibold text-[#6F4E37]">
                    {brew.price}
                  </span>
                </div>

                <span className="text-[11px] font-sans-clean uppercase tracking-[0.2em] text-[#666666] block mb-2 font-medium">
                  {brew.category}
                </span>

                <h3 className="font-serif-display text-2xl font-medium text-[#1B1B1B] mb-4 group-hover:text-[#B98A46] transition-colors leading-snug">
                  {brew.name}
                </h3>

                <p className="text-sm font-sans-clean text-[#666666] font-light leading-relaxed mb-8">
                  {brew.description}
                </p>
              </div>

              <div className="pt-6 border-t border-[#E3DDD3] flex items-center justify-between text-xs font-sans-clean text-[#666666]">
                <span className="flex items-center gap-1.5 text-[#B98A46] font-medium">
                  <Star className="w-3.5 h-3.5 fill-[#B98A46]" />
                  <span>Artisan Rated 4.9/5</span>
                </span>
                <span className="uppercase tracking-widest text-[10px]">Limited Daily Supply</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
