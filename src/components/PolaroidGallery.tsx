import React, { useState, useEffect } from 'react';
import { Camera, ZoomIn, X, MapPin, Calendar, Heart, Share2 } from 'lucide-react';

export interface PolaroidItem {
  id: string;
  title: string;
  caption: string;
  location: string;
  date: string;
  rotation: string;
  imageUrl: string;
  category: string;
}

export const POLAROIDS: PolaroidItem[] = [
  {
    id: 'p1',
    title: 'Morning Ritual',
    caption: 'First light breaking through the glass facade over fresh single-origin pour-over coffee.',
    location: 'Sanctuary Patio',
    date: '08:15 AM • Oct 12',
    rotation: '-rotate-2 sm:-rotate-3',
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80',
    category: 'Atmosphere',
  },
  {
    id: 'p2',
    title: 'Coffee & Conversations',
    caption: 'Laughter spilling over warm cappuccinos and shared memories at the communal oak table.',
    location: 'Main Hall • Table 04',
    date: '11:30 AM • Oct 18',
    rotation: 'rotate-2 sm:rotate-3',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
    category: 'Community',
  },
  {
    id: 'p3',
    title: 'Golden Hour',
    caption: 'Sunlight striking the espresso crema as the rich amber steam rises in quiet harmony.',
    location: 'Espresso Bar',
    date: '05:10 PM • Nov 01',
    rotation: '-rotate-1 sm:-rotate-2',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=80',
    category: 'Craftsmanship',
  },
  {
    id: 'p4',
    title: 'Cozy Corner',
    caption: 'Plush armchair, warm amber lamp, and a well-loved novel accompanied by a velvet flat white.',
    location: 'Reading Alcove',
    date: '04:20 PM • Nov 08',
    rotation: 'rotate-1 sm:rotate-2',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80',
    category: 'Solitude',
  },
  {
    id: 'p5',
    title: 'Brew Crew',
    caption: 'Late morning brainstorming session over Ethiopian Yirgacheffe and artisanal cold brews.',
    location: 'Glasshouse Nook',
    date: '10:45 AM • Nov 15',
    rotation: '-rotate-3 sm:-rotate-2',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
    category: 'Gatherings',
  },
  {
    id: 'p6',
    title: 'Rainy Afternoon',
    caption: 'Watching raindrops slide down the window pane with a hot cardamom-infused latte in hand.',
    location: 'Window Bar',
    date: '02:15 PM • Nov 22',
    rotation: 'rotate-3 sm:rotate-2',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80',
    category: 'Sanctuary',
  },
  {
    id: 'p7',
    title: 'Sunday Roast',
    caption: 'Freshly baked flaky butter croissants paired with double-shot velvet cappuccinos.',
    location: 'Pastry Kitchen',
    date: '09:00 AM • Nov 27',
    rotation: '-rotate-2 sm:-rotate-3',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80',
    category: 'Pairings',
  },
  {
    id: 'p8',
    title: 'Weekend Escape',
    caption: 'Savoring a slow weekend brunch and hand-poured coffee under the warm patio canopy.',
    location: 'Outdoor Terrace',
    date: '12:00 PM • Dec 03',
    rotation: 'rotate-2 sm:rotate-3',
    imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80',
    category: 'Lifestyle',
  },
];

export const PolaroidGallery: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<PolaroidItem | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchMove, setTouchMove] = useState<number | null>(null);

  // Close on Escape Key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scroll when lightbox is active
  useEffect(() => {
    if (selectedPhoto) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedPhoto]);

  // Touch handlers for vertical swipe down on mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchMove(e.targetTouches[0].clientY);
  };

  const handleTouchEnd = () => {
    if (touchStart !== null && touchMove !== null) {
      const deltaY = touchMove - touchStart;
      if (deltaY > 70) {
        // Swiped down!
        setSelectedPhoto(null);
      }
    }
    setTouchStart(null);
    setTouchMove(null);
  };

  return (
    <section id="gallery" className="relative py-28 px-6 sm:px-10 lg:px-16 bg-[#F7F3EA] text-[#1B1B1B]">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE8DF] border border-[#E3DDD3] text-[#1B1B1B] text-xs font-lapis font-medium uppercase tracking-[0.22em]">
            <Camera className="w-3.5 h-3.5 text-[#B98A46]" />
            <span>Nostalgic Moments</span>
          </div>
          <h2 className="font-serif-display text-4xl sm:text-6xl font-normal leading-tight text-[#1B1B1B]">
            Polaroid <span className="italic font-cormorant text-[#B98A46] font-normal">Gallery</span>
          </h2>
          <p className="text-[#666666] font-lapis font-light text-base max-w-xl mx-auto">
            Authentic candid snapshots captured by our guests and barista team across years of quiet coffee rituals.
          </p>
        </div>

        {/* Polaroids Hanging Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-4">
          {POLAROIDS.map((p) => (
            <div
              key={p.id}
              onClick={() => setSelectedPhoto(p)}
              className={`bg-[#FFFDF9] text-[#1B1B1B] p-4 pt-5 pb-7 rounded-[14px] shadow-[0_14px_35px_rgba(27,27,27,0.08)] transform ${p.rotation} hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer group relative border border-[#E3DDD3]/80 hover:border-[#B98A46] hover:shadow-[0_20px_45px_rgba(185,138,70,0.22)]`}
            >
              {/* Hanging Tape/Pin Effect */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-[#EFE8DF]/90 border border-[#E3DDD3] shadow-xs rotate-[-2deg] z-20 opacity-80" />

              {/* Photo Frame Container */}
              <div className="relative w-full aspect-square rounded-[8px] bg-[#1B1B1B] overflow-hidden shadow-inner group-hover:brightness-105 transition-all">
                <img
                  src={p.imageUrl}
                  alt={p.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Category Badge overlay */}
                <div className="absolute top-2.5 left-2.5 z-10">
                  <span className="text-[9px] uppercase tracking-widest text-[#1B1B1B] font-lapis font-semibold bg-[#FFFDF9]/90 px-2.5 py-1 rounded-full backdrop-blur-md shadow-xs">
                    {p.category}
                  </span>
                </div>

                {/* Hover Zoom Overlay */}
                <div className="absolute inset-0 bg-[#1B1B1B]/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-[#FFFDF9] text-[#1B1B1B] border border-[#B98A46] flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                    <ZoomIn className="w-5 h-5 text-[#B98A46]" />
                  </div>
                </div>
              </div>

              {/* Handwritten Style Caption */}
              <div className="mt-4 px-1 text-center">
                <h3 className="font-cormorant italic text-xl sm:text-2xl font-semibold text-[#1B1B1B] leading-tight">
                  "{p.title}"
                </h3>

                <div className="mt-2 flex items-center justify-center gap-1.5 text-[10px] font-lapis text-[#B98A46] font-medium tracking-wider uppercase">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{p.location}</span>
                  <span>•</span>
                  <span>{p.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= LIGHTBOX MODAL ================= */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-[#1B1B1B]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300 overflow-y-auto"
        >
          {/* Modal Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-[#FFFDF9] text-[#1B1B1B] p-5 sm:p-7 pt-7 pb-8 rounded-[28px] shadow-[0_30px_70px_rgba(0,0,0,0.5)] border-2 border-[#B98A46] animate-in zoom-in-95 duration-300 my-auto"
          >
            {/* Top-Right Circular Close Button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              type="button"
              className="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 w-11 h-11 rounded-full bg-[#1B1B1B] text-[#FFFDF9] border-2 border-[#B98A46] flex items-center justify-center shadow-xl hover:bg-[#B98A46] transition-all duration-300 cursor-pointer z-30 group"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>

            {/* Mobile Drag/Swipe Indicator */}
            <div className="sm:hidden w-12 h-1 bg-[#E3DDD3] rounded-full mx-auto mb-4" />

            {/* Polaroid Large Frame */}
            <div className="relative w-full aspect-square rounded-[18px] bg-[#1B1B1B] overflow-hidden shadow-md mb-5 border border-[#E3DDD3]">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />

              {/* Category Badge */}
              <div className="absolute top-3 left-3">
                <span className="px-3 py-1 rounded-full bg-[#FFFDF9]/95 text-[#1B1B1B] font-lapis font-semibold text-[10px] uppercase tracking-widest backdrop-blur-md shadow-xs">
                  {selectedPhoto.category}
                </span>
              </div>
            </div>

            {/* Handwritten Title & Details */}
            <div className="text-center space-y-2">
              <h3 className="font-cormorant italic text-3xl sm:text-4xl font-semibold text-[#1B1B1B]">
                "{selectedPhoto.title}"
              </h3>

              <div className="flex items-center justify-center gap-2 text-xs font-lapis text-[#B98A46] font-medium tracking-wide">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {selectedPhoto.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {selectedPhoto.date}
                </span>
              </div>

              <p className="text-sm font-lapis text-[#666666] font-light max-w-md mx-auto pt-2 leading-relaxed">
                {selectedPhoto.caption}
              </p>
            </div>

            {/* Modal Bottom Actions / Tips */}
            <div className="mt-6 pt-4 border-t border-[#E3DDD3] flex items-center justify-between text-[10px] font-lapis text-[#666666]">
              <span className="hidden sm:inline-block">Press ESC or click outside to dismiss</span>
              <span className="sm:hidden">Swipe down or tap outside to close</span>

              <button
                onClick={() => setSelectedPhoto(null)}
                type="button"
                className="px-4 py-1.5 rounded-full bg-[#1B1B1B] text-[#FFFDF9] hover:bg-[#B98A46] transition-colors font-semibold uppercase tracking-wider cursor-pointer"
              >
                Close Photo
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

