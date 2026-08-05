import React, { useState } from 'react';
import { Heart, Plus, MessageSquareQuote } from 'lucide-react';

export interface MemoryCard {
  id: string;
  quote: string;
  author: string;
  role: string;
  locationTag: string;
  date: string;
  likes: number;
}

export const INITIAL_MEMORIES: MemoryCard[] = [
  {
    id: '1',
    quote: 'Finished my first novel right here, sitting at the corner walnut table by the rainfall glass window. The smell of cedar and espresso became my muse.',
    author: 'Elena Rostova',
    role: 'Author & Guest',
    locationTag: 'Table 04 • Window Alcove',
    date: 'October 2024',
    likes: 142,
  },
  {
    id: '2',
    quote: 'Got the phone call offering me my dream job as a Design Lead while sipping a Velvet Cloud Latte here. Brew will always be my good luck sanctuary.',
    author: 'Marcus Vance',
    role: 'Product Designer',
    locationTag: 'Sanctuary Lounge',
    date: 'January 2025',
    likes: 98,
  },
  {
    id: '3',
    quote: 'Our first date started over two cappuccinos on a rainy Sunday morning. Three years later, we brought our wedding announcement cards back to show the baristas.',
    author: 'Clara & Julian',
    role: 'Lifelong Guests',
    locationTag: 'Courtyard Bench',
    date: 'February 2025',
    likes: 215,
  },
  {
    id: '4',
    quote: 'When the world got too loud during exam week, this was the only space where my mind could find absolute stillness and deep focus.',
    author: 'Siddharth M.',
    role: 'Architecture Student',
    locationTag: 'Reading Nook',
    date: 'March 2025',
    likes: 87,
  },
];

export const MemoryWall: React.FC = () => {
  const [memories, setMemories] = useState<MemoryCard[]>(INITIAL_MEMORIES);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newQuote, setNewQuote] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newLocation, setNewLocation] = useState('Sanctuary Corner');

  const toggleLike = (id: string) => {
    const isLiked = likedMap[id];
    setLikedMap((prev) => ({ ...prev, [id]: !isLiked }));
    setMemories((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          return { ...m, likes: isLiked ? m.likes - 1 : m.likes + 1 };
        }
        return m;
      })
    );
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuote.trim() || !newAuthor.trim()) return;

    const newEntry: MemoryCard = {
      id: Date.now().toString(),
      quote: newQuote.trim(),
      author: newAuthor.trim(),
      role: 'Valued Guest',
      locationTag: newLocation,
      date: 'Just now',
      likes: 1,
    };

    setMemories([newEntry, ...memories]);
    setLikedMap((prev) => ({ ...prev, [newEntry.id]: true }));
    setNewQuote('');
    setNewAuthor('');
    setShowAddForm(false);
  };

  return (
    <section id="memories" className="relative py-28 px-6 sm:px-10 lg:px-16 bg-[#FFFDF9] text-[#1B1B1B]">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE8DF] border border-[#E3DDD3] text-[#1B1B1B] text-xs font-sans-clean font-medium uppercase tracking-[0.22em] mb-4">
              <MessageSquareQuote className="w-3.5 h-3.5 text-[#6F4E37]" />
              <span>Living Tapestry</span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-6xl font-normal leading-tight text-[#1B1B1B]">
              Coffee <span className="italic font-cormorant text-[#6F4E37] font-normal">Memory Wall</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p className="text-[#666666] font-sans-clean font-light text-sm max-w-md">
              We do not collect standard reviews. We preserve moments, milestones, quiet breakthroughs, and lifelong memories created at Brew.
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="px-6 py-3 rounded-full bg-[#1B1B1B] text-[#FFFDF9] font-sans-clean font-medium text-xs uppercase tracking-[0.22em] flex items-center gap-2 hover:bg-[#B98A46] transition-all duration-300 shadow-xs cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Leave A Memory</span>
            </button>
          </div>
        </div>

        {/* Memory Form Modal */}
        {showAddForm && (
          <div className="mb-12 p-8 sm:p-10 rounded-3xl bg-[#F7F3EA] border border-[#E3DDD3] max-w-2xl mx-auto shadow-xs">
            <h3 className="font-serif-display text-2xl text-[#1B1B1B] font-medium mb-4">
              Share Your Brew Memory
            </h3>
            <form onSubmit={handleAddMemory} className="space-y-4 font-sans-clean">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#666666] mb-2 font-medium">
                  Your Story or Moment
                </label>
                <textarea
                  required
                  rows={3}
                  value={newQuote}
                  onChange={(e) => setNewQuote(e.target.value)}
                  placeholder="e.g. Wrote my thesis outline here over a cold brew..."
                  className="w-full bg-[#FFFDF9] border border-[#E3DDD3] rounded-xl p-3 text-sm text-[#1B1B1B] placeholder-[#666666]/50 focus:border-[#B98A46] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#666666] mb-2 font-medium">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="e.g. Maya Lin"
                    className="w-full bg-[#FFFDF9] border border-[#E3DDD3] rounded-xl p-3 text-sm text-[#1B1B1B] placeholder-[#666666]/50 focus:border-[#B98A46] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#666666] mb-2 font-medium">
                    Favorite Corner
                  </label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="e.g. Window Alcove"
                    className="w-full bg-[#FFFDF9] border border-[#E3DDD3] rounded-xl p-3 text-sm text-[#1B1B1B] placeholder-[#666666]/50 focus:border-[#B98A46] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 text-xs uppercase tracking-wider text-[#666666] hover:text-[#1B1B1B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#1B1B1B] text-[#FFFDF9] text-xs font-medium uppercase tracking-wider hover:bg-[#B98A46] transition-colors"
                >
                  Post To Memory Wall
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Memory Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {memories.map((mem) => {
            const isLiked = likedMap[mem.id];
            return (
              <div
                key={mem.id}
                className="bg-[#F7F3EA] rounded-3xl p-8 sm:p-10 border border-[#E3DDD3] hover:border-[#B98A46] transition-all duration-300 flex flex-col justify-between relative group shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#B98A46] font-sans-clean font-semibold uppercase tracking-widest mb-4">
                    <span>{mem.locationTag}</span>
                    <span className="text-[#666666] text-[10px]">{mem.date}</span>
                  </div>

                  <p className="font-serif-display italic text-xl text-[#1B1B1B] leading-relaxed mb-6 font-normal">
                    "{mem.quote}"
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E3DDD3] flex items-center justify-between">
                  <div>
                    <h4 className="font-sans-clean font-semibold text-sm text-[#1B1B1B]">{mem.author}</h4>
                    <p className="text-xs text-[#666666] font-sans-clean">{mem.role}</p>
                  </div>

                  <button
                    onClick={() => toggleLike(mem.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-sans-clean transition-all cursor-pointer ${
                      isLiked
                        ? 'bg-[#B98A46] text-[#FFFDF9]'
                        : 'bg-[#FFFDF9] text-[#666666] hover:text-[#1B1B1B] border border-[#E3DDD3]'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#FFFDF9]' : ''}`} />
                    <span>{mem.likes}</span>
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
