import React, { useState } from 'react';
import { Coffee, Heart, Feather, ShieldCheck, Clock, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      id: 'sanctuary',
      title: 'A Sanctuary to Pause',
      icon: Clock,
      subtitle: 'Where time slows down',
      description:
        'In a world that demands non-stop acceleration, Brew was founded as a quiet refuge. Every corner is crafted with natural ash wood, gentle ambient light, soft acoustic warmth, and unhurried seating so you can sit undisturbed.',
      highlight: 'Zero rush. Zero pressure to leave.',
    },
    {
      id: 'craft',
      title: 'Artisanal Roasting',
      icon: Coffee,
      subtitle: '100% Arabica, micro-batch precision',
      description:
        'Our coffee beans are ethically sourced directly from smallholder farms in Yirgacheffe, Ethiopia, and Huila, Colombia. Micro-roasted weekly, every cup delivers delicate notes of stone fruit, raw honey, and smooth cacao.',
      highlight: 'Sourced with transparency and reverence.',
    },
    {
      id: 'comfort',
      title: 'Coffee Meets Comfort',
      icon: Heart,
      subtitle: 'Nourishment for body and mind',
      description:
        'Whether you are writing your first book, preparing for an exam, meeting a lifelong friend, or simply sitting near the window with your thoughts, our baristas craft each cup with quiet warmth.',
      highlight: 'Every guest is welcomed with warmth.',
    },
    {
      id: 'mindful',
      title: 'The Art of Slow Living',
      icon: Feather,
      subtitle: 'Savoring the present moment',
      description:
        'We believe the ritual of coffee is sacred. From the sound of fresh bean grinding to the gentle swirl of velvet micro-foam, every step is a reminder to breathe deep and savor the present.',
      highlight: 'Mindful brewing in every single cup.',
    },
  ];

  return (
    <section id="about" className="relative py-28 px-6 sm:px-10 lg:px-16 bg-[#FFFDF9] text-[#1B1B1B] overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE8DF] border border-[#E3DDD3] text-[#1B1B1B] text-xs uppercase tracking-[0.22em] font-sans-clean font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#B98A46]" />
            <span>The Brew Philosophy</span>
          </div>
          <h2 className="font-serif-display text-4xl sm:text-6xl font-normal leading-tight text-[#1B1B1B]">
            Where Coffee Meets <span className="italic font-cormorant text-[#6F4E37] font-normal">Comfort.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#666666] font-sans-clean font-light leading-relaxed">
            Brew was born from a simple belief: coffee is more than a beverage. It is an invitation to pause, recharge, create, and connect.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Interactive Pillar Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {pillars.map((pillar, index) => {
              const isActive = activeTab === index;
              const IconComp = pillar.icon;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setActiveTab(index)}
                  className={`p-6 rounded-2xl text-left transition-all duration-300 border flex items-start gap-4 group cursor-pointer ${
                    isActive
                      ? 'bg-[#F7F3EA] border-[#B98A46] shadow-xs'
                      : 'bg-[#FFFDF9] border-[#E3DDD3] hover:bg-[#F7F3EA]/60 hover:border-[#E3DDD3]'
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl transition-colors ${
                      isActive ? 'bg-[#1B1B1B] text-[#FFFDF9]' : 'bg-[#EFE8DF] text-[#6F4E37] group-hover:bg-[#1B1B1B] group-hover:text-[#FFFDF9]'
                    }`}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-serif-display text-lg font-medium ${isActive ? 'text-[#1B1B1B]' : 'text-[#1B1B1B]'}`}>
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#666666] font-sans-clean mt-1 font-light">{pillar.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Pillar Card */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-12 rounded-3xl bg-[#F7F3EA] border border-[#E3DDD3] shadow-xs relative overflow-hidden flex flex-col justify-between min-h-[380px]">
              {/* Soft Olive Glow Accent */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#A9B08F]/20 rounded-full blur-3xl pointer-events-none" />

              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#B98A46] font-semibold mb-6 font-sans-clean">
                  <ShieldCheck className="w-4 h-4 text-[#B98A46]" />
                  <span>Core Pillar 0{activeTab + 1}</span>
                </div>

                <h3 className="font-serif-display text-3xl sm:text-4xl text-[#1B1B1B] mb-4 font-normal">
                  {pillars[activeTab].title}
                </h3>

                <p className="text-[#666666] font-sans-clean text-base leading-relaxed font-light mb-8">
                  {pillars[activeTab].description}
                </p>
              </div>

              <div className="pt-6 border-t border-[#E3DDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-sm font-serif-display italic text-[#6F4E37]">
                  <span>✨</span>
                  <span>"{pillars[activeTab].highlight}"</span>
                </div>

                <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#666666] font-sans-clean">
                  <span>Brew Promise</span>
                  <span>•</span>
                  <span>Always Fresh</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ambient Founder Quote Banner */}
        <div className="mt-20 p-10 rounded-2xl bg-[#EFE8DF] border border-[#E3DDD3] text-center relative overflow-hidden">
          <p className="font-serif-display italic text-2xl sm:text-3xl text-[#1B1B1B] max-w-3xl mx-auto leading-relaxed">
            "We do not count the minutes you stay. We measure the peace you find."
          </p>
          <span className="block text-xs uppercase tracking-[0.3em] text-[#666666] mt-4 font-sans-clean">
            — Founder's Note, Brew Sanctuary
          </span>
        </div>
      </div>
    </section>
  );
};
