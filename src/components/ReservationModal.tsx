import React, { useState } from 'react';
import { X, Calendar, Clock, Users, Check, Sparkles, MapPin } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00 AM');
  const [guests, setGuests] = useState('2 Guests');
  const [seatingPreference, setSeatingPreference] = useState('Window Alcove');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1B1B1B]/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#FFFDF9] border border-[#E3DDD3] rounded-3xl p-6 sm:p-10 text-[#1B1B1B] shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full text-[#666666] hover:text-[#1B1B1B] hover:bg-[#F7F3EA] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#B98A46] font-semibold font-sans-clean mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Sanctuary Table Request</span>
            </div>

            <h3 className="font-serif-display text-2xl sm:text-3xl font-medium mb-2 text-[#1B1B1B]">
              Reserve Your Table at <span className="text-[#6F4E37] italic font-cormorant font-normal">Brew</span>
            </h3>

            <p className="text-xs text-[#666666] font-sans-clean font-light mb-6">
              Select your preferred seating area, guest count, and arrival time. We hold sanctuary tables for 20 minutes past reservation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 font-sans-clean text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#1B1B1B] uppercase tracking-wider mb-1.5 font-medium">
                    Your Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sophia Vance"
                    className="w-full bg-[#F7F3EA] border border-[#E3DDD3] rounded-xl p-3 text-[#1B1B1B] placeholder-[#666666]/50 focus:border-[#B98A46] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#1B1B1B] uppercase tracking-wider mb-1.5 font-medium">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. sophia@example.com"
                    className="w-full bg-[#F7F3EA] border border-[#E3DDD3] rounded-xl p-3 text-[#1B1B1B] placeholder-[#666666]/50 focus:border-[#B98A46] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[#1B1B1B] uppercase tracking-wider mb-1.5 font-medium flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#B98A46]" />
                    Date
                  </label>
                  <input
                    required
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#F7F3EA] border border-[#E3DDD3] rounded-xl p-3 text-[#1B1B1B] focus:border-[#B98A46] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[#1B1B1B] uppercase tracking-wider mb-1.5 font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#B98A46]" />
                    Time
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-[#F7F3EA] border border-[#E3DDD3] rounded-xl p-3 text-[#1B1B1B] focus:border-[#B98A46] focus:outline-none"
                  >
                    <option value="08:00 AM">08:00 AM (Quiet Morning)</option>
                    <option value="10:00 AM">10:00 AM (Peak Aroma)</option>
                    <option value="01:30 PM">01:30 PM (Midday Focus)</option>
                    <option value="04:30 PM">04:30 PM (Golden Hour)</option>
                    <option value="07:00 PM">07:00 PM (Evening Jazz)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#1B1B1B] uppercase tracking-wider mb-1.5 font-medium flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#B98A46]" />
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-[#F7F3EA] border border-[#E3DDD3] rounded-xl p-3 text-[#1B1B1B] focus:border-[#B98A46] focus:outline-none"
                  >
                    <option value="1 Guest">1 Solo Pause</option>
                    <option value="2 Guests">2 Friends / Couple</option>
                    <option value="3-4 Guests">3-4 Small Group</option>
                    <option value="5+ Guests">5+ Private Corner</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#1B1B1B] uppercase tracking-wider mb-1.5 font-medium flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#B98A46]" />
                  Seating Area Preference
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {['Window Alcove', 'Reading Nook', 'Main Bar', 'Courtyard Garden', 'Quiet Corner'].map((pref) => (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => setSeatingPreference(pref)}
                      className={`p-2.5 rounded-xl text-center border transition-colors cursor-pointer ${
                        seatingPreference === pref
                          ? 'bg-[#1B1B1B] text-[#FFFDF9] font-medium border-[#1B1B1B]'
                          : 'bg-[#F7F3EA] text-[#666666] border-[#E3DDD3] hover:border-[#B98A46]'
                      }`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#1B1B1B] text-[#FFFDF9] font-medium text-xs uppercase tracking-[0.2em] hover:bg-[#B98A46] transition-colors shadow-xs mt-4 cursor-pointer"
              >
                Confirm Sanctuary Seat Reservation
              </button>
            </form>
          </div>
        ) : (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#A9B08F]/30 text-[#1B1B1B] border border-[#A9B08F] flex items-center justify-center mx-auto animate-bounce">
              <Check className="w-8 h-8 text-[#6F4E37]" />
            </div>
            <h3 className="font-serif-display text-2xl font-medium text-[#1B1B1B]">
              Reservation Confirmed!
            </h3>
            <p className="text-sm font-sans-clean text-[#666666] max-w-md mx-auto">
              Thank you, {name || 'valued guest'}. We look forward to welcoming you for your moment of pause in the {seatingPreference}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
