import React from 'react';
import { MapPin, Clock, Car, Navigation, Calendar, Compass } from 'lucide-react';

interface LocationSectionProps {
  onOpenReservation: () => void;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ onOpenReservation }) => {
  return (
    <section id="location" className="relative py-28 px-6 sm:px-10 lg:px-16 bg-[#FFFDF9] text-[#1B1B1B]">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE8DF] border border-[#E3DDD3] text-[#1B1B1B] text-xs font-sans-clean font-medium uppercase tracking-[0.22em]">
            <Compass className="w-3.5 h-3.5 text-[#6F4E37]" />
            <span>Find Our Sanctuary</span>
          </div>
          <h2 className="font-serif-display text-4xl sm:text-6xl font-normal leading-tight text-[#1B1B1B]">
            Escape the Noise. <span className="italic font-cormorant text-[#6F4E37] font-normal">Visit Brew.</span>
          </h2>
          <p className="text-[#666666] font-sans-clean font-light text-base">
            Located in the heart of the historic district, tucked away behind leafy birch trees and warm lantern lighting.
          </p>
        </div>

        {/* Location Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Info Cards */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            {/* Address Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F7F3EA] border border-[#E3DDD3] space-y-3">
              <div className="flex items-center gap-3 text-[#B98A46]">
                <div className="p-2.5 rounded-xl bg-[#EFE8DF] border border-[#E3DDD3]">
                  <MapPin className="w-5 h-5 text-[#6F4E37]" />
                </div>
                <div>
                  <h3 className="font-serif-display font-medium text-lg text-[#1B1B1B]">Address</h3>
                  <p className="text-xs text-[#666666] font-sans-clean">Artisan Sanctuary Corner</p>
                </div>
              </div>
              <p className="text-sm font-sans-clean text-[#1B1B1B] pl-12 font-light">
                420 Artisan Lane, Brooklyn, NY 11201<br />
                <span className="text-xs text-[#666666] italic">(Between Oak Street and Walnut Avenue)</span>
              </p>
            </div>

            {/* Opening Hours */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F7F3EA] border border-[#E3DDD3] space-y-4">
              <div className="flex items-center gap-3 text-[#B98A46]">
                <div className="p-2.5 rounded-xl bg-[#EFE8DF] border border-[#E3DDD3]">
                  <Clock className="w-5 h-5 text-[#6F4E37]" />
                </div>
                <div>
                  <h3 className="font-serif-display font-medium text-lg text-[#1B1B1B]">Opening Hours</h3>
                  <p className="text-xs text-[#666666] font-sans-clean">Open 7 days a week</p>
                </div>
              </div>
              <div className="space-y-2 text-xs font-sans-clean pl-12">
                <div className="flex justify-between py-1 border-b border-[#E3DDD3]">
                  <span className="text-[#666666]">Monday — Friday</span>
                  <span className="font-medium text-[#1B1B1B]">07:00 AM — 08:00 PM</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E3DDD3]">
                  <span className="text-[#666666]">Saturday — Sunday</span>
                  <span className="font-medium text-[#1B1B1B]">08:30 AM — 09:00 PM</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#666666]">Quiet Hours (No Laptops)</span>
                  <span className="font-medium text-[#6F4E37]">Sat & Sun 02:00 PM — 05:00 PM</span>
                </div>
              </div>
            </div>

            {/* Parking & Contact */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F7F3EA] border border-[#E3DDD3] space-y-3">
              <div className="flex items-center gap-3 text-[#B98A46]">
                <div className="p-2.5 rounded-xl bg-[#EFE8DF] border border-[#E3DDD3]">
                  <Car className="w-5 h-5 text-[#6F4E37]" />
                </div>
                <div>
                  <h3 className="font-serif-display font-medium text-lg text-[#1B1B1B]">Parking & Transit</h3>
                  <p className="text-xs text-[#666666] font-sans-clean">Complimentary guest parking behind building</p>
                </div>
              </div>
              <div className="text-xs font-sans-clean text-[#666666] pl-12 space-y-1 font-light">
                <p>• Bicycle rack available in private courtyard.</p>
                <p>• 2 minutes walk from Oak Street Subway Station (Line 2/3).</p>
              </div>
            </div>

            {/* Reserve Button Callout */}
            <button
              onClick={onOpenReservation}
              className="w-full py-4 rounded-full bg-[#1B1B1B] text-[#FFFDF9] font-sans-clean font-medium text-xs uppercase tracking-[0.22em] flex items-center justify-center gap-2 hover:bg-[#B98A46] transition-all duration-300 shadow-xs cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#FFFDF9]" />
              <span>Reserve Sanctuary Seat</span>
            </button>
          </div>

          {/* Right Column: Stylized Map Canvas */}
          <div className="lg:col-span-7 rounded-3xl p-6 bg-[#F7F3EA] border border-[#E3DDD3] relative overflow-hidden flex flex-col justify-between min-h-[420px]">
            {/* Map Visual Simulation */}
            <div className="absolute inset-0 bg-[#EFE8DF] overflow-hidden opacity-90 flex items-center justify-center">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b1b1b0a_1px,transparent_1px),linear-gradient(to_bottom,#1b1b1b0a_1px,transparent_1px)] bg-[size:40px_40px]" />
              
              {/* Map roads simulation */}
              <div className="absolute w-full h-12 bg-[#E3DDD3]/80 top-1/2 -translate-y-1/2 rotate-12" />
              <div className="absolute h-full w-12 bg-[#E3DDD3]/80 left-1/3 -translate-x-1/2 -rotate-12" />

              {/* Pulsing Pin for Brew */}
              <div className="relative z-20 flex flex-col items-center animate-bounce">
                <div className="px-3 py-1 rounded-full bg-[#1B1B1B] text-[#FFFDF9] font-medium text-[10px] uppercase tracking-widest shadow-xs mb-1 font-sans-clean">
                  Brew Sanctuary
                </div>
                <div className="w-8 h-8 rounded-full bg-[#FFFDF9] border-2 border-[#B98A46] flex items-center justify-center shadow-md text-[#6F4E37]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="w-4 h-2 bg-black/20 rounded-full blur-xs mt-1" />
              </div>
            </div>

            {/* Floating Overlay Controls */}
            <div className="relative z-30 flex items-center justify-between p-4 bg-[#FFFDF9]/90 backdrop-blur-md rounded-2xl border border-[#E3DDD3] self-end w-full mt-auto">
              <div className="text-xs font-sans-clean">
                <p className="font-semibold text-[#1B1B1B]">420 Artisan Lane, Brooklyn, NY</p>
                <p className="text-[#666666] text-[10px]">Lat: 40.6892° N, Long: 73.9857° W</p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-[#1B1B1B] hover:bg-[#B98A46] text-xs font-medium font-sans-clean uppercase tracking-wider text-[#FFFDF9] transition-colors flex items-center gap-1.5"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
