import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO, OFFICIAL_PRICE_LIST } from '../data/brandData';
import { X, Calendar, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { BrandCheckIcon, WhatsAppIcon } from './Icons';

interface BookingModalProps {
  onClose: () => void;
  preselectedService?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  onClose,
  preselectedService = 'Bespoke Bridal Hair Styling'
}) => {
  const [fullName, setFullName] = useState('');
  const [service, setService] = useState(preselectedService);
  const [locationPreference, setLocationPreference] = useState<'salon' | 'home'>('salon');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('10:00 AM');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(directWhatsAppBookingUrl, '_blank', 'noopener,noreferrer');
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFullName('');
    setNotes('');
    onClose();
  };

  const directWhatsAppBookingUrl = `https://wa.me/2347083039399?text=${encodeURIComponent(
    `Hello Compremier's Touch, my name is ${fullName || 'Client'}. I would like to request an appointment for ${service} (${locationPreference === 'home' ? 'VIP Home Service' : 'In-Studio Salon'}) on ${preferredDate || 'an upcoming date'} around ${preferredTime}.`
  )}`;

  return (
    <motion.div
      id="booking-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        id="booking-modal-card"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white rounded-2xl w-full max-w-xl p-6 sm:p-8 shadow-2xl border border-[#E6E0E6] relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="booking-modal-close-btn"
          onClick={onClose}
          className="absolute top-5 right-5 text-[#716A72] hover:text-[#211B22] p-1.5 rounded-full hover:bg-[#FAF7F3] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="mb-6">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#3D1E43] font-semibold block mb-1">
                COMPREMIER'S TOUCH · UYO
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#211B22] font-semibold">
                Request An Appointment
              </h3>
              <p className="text-sm text-[#716A72] mt-1.5 leading-relaxed">
                Tell us about your desired style and schedule. We will confirm your session with care.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#211B22] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Idara Bassey"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0E6] text-sm text-[#211B22] focus:outline-hidden focus:border-[#3D1E43] focus:ring-1 focus:ring-[#3D1E43] bg-[#FAF7F3]/40"
                />
              </div>

              <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#211B22] mb-1.5">
                    Service of Interest *
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0E6] text-sm text-[#211B22] focus:outline-hidden focus:border-[#3D1E43] focus:ring-1 focus:ring-[#3D1E43] bg-[#FAF7F3]/40 cursor-pointer"
                  >
                    {/* If custom preselected service isn't an exact match */}
                    {!OFFICIAL_PRICE_LIST.some((s) => s.name === service) && (
                      <option value={service}>{service}</option>
                    )}

                    <optgroup label="Braids & Twists">
                      {OFFICIAL_PRICE_LIST.filter((s) => s.category === 'braids').map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} (from ₦{s.salonPrice.toLocaleString()})
                        </option>
                      ))}
                    </optgroup>

                    <optgroup label="Ghana Weaving & Cornrows">
                      {OFFICIAL_PRICE_LIST.filter((s) => s.category === 'weaving').map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} (from ₦{s.salonPrice.toLocaleString()})
                        </option>
                      ))}
                    </optgroup>

                    <optgroup label="Wigs & Revamping">
                      {OFFICIAL_PRICE_LIST.filter((s) => s.category === 'wigs').map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} (from ₦{s.salonPrice.toLocaleString()})
                        </option>
                      ))}
                    </optgroup>

                    <optgroup label="Natural Hair & Locs">
                      {OFFICIAL_PRICE_LIST.filter((s) => s.category === 'natural').map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} (from ₦{s.salonPrice.toLocaleString()})
                        </option>
                      ))}
                    </optgroup>

                    <optgroup label="Bridal & Occasion">
                      {OFFICIAL_PRICE_LIST.filter((s) => s.category === 'bridal').map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} (from ₦{s.salonPrice.toLocaleString()})
                        </option>
                      ))}
                    </optgroup>

                    <optgroup label="Hair Care, Wash & Heat Styling">
                      {OFFICIAL_PRICE_LIST.filter((s) => s.category === 'treatments').map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} (from ₦{s.salonPrice.toLocaleString()})
                        </option>
                      ))}
                    </optgroup>

                    <optgroup label="Kids & Beauty Add-ons">
                      {OFFICIAL_PRICE_LIST.filter((s) => s.category === 'beauty').map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} (from ₦{s.salonPrice.toLocaleString()})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

              {/* Location Preference */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#211B22] mb-1.5">
                  Location Preference
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setLocationPreference('salon')}
                    className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer text-center ${
                      locationPreference === 'salon'
                        ? 'bg-[#3D1E43] text-white border-[#3D1E43]'
                        : 'bg-[#FAF7F3] text-[#716A72] border-[#E6E0E6] hover:text-[#211B22]'
                    }`}
                  >
                    In-Studio (Salon Uyo)
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocationPreference('home')}
                    className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer text-center ${
                      locationPreference === 'home'
                        ? 'bg-[#3D1E43] text-white border-[#3D1E43]'
                        : 'bg-[#FAF7F3] text-[#716A72] border-[#E6E0E6] hover:text-[#211B22]'
                    }`}
                  >
                    VIP Home Service
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#211B22] mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#3D1E43]" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0E6] text-sm text-[#211B22] focus:outline-hidden focus:border-[#3D1E43] focus:ring-1 focus:ring-[#3D1E43] bg-[#FAF7F3]/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#211B22] mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#3D1E43]" />
                    <span>Preferred Time Slot</span>
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0E6] text-sm text-[#211B22] focus:outline-hidden focus:border-[#3D1E43] focus:ring-1 focus:ring-[#3D1E43] bg-[#FAF7F3]/40 cursor-pointer"
                  >
                    <option value="09:00 AM">Morning — 09:00 AM</option>
                    <option value="11:00 AM">Morning — 11:00 AM</option>
                    <option value="01:00 PM">Afternoon — 01:00 PM</option>
                    <option value="03:00 PM">Late Afternoon — 03:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#211B22] mb-1.5">
                  Style Details or Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Share details like desired length, wedding date, or wig condition..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0E6] text-sm text-[#211B22] focus:outline-hidden focus:border-[#3D1E43] focus:ring-1 focus:ring-[#3D1E43] bg-[#FAF7F3]/40 resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  id="submit-booking-request-btn"
                  className="w-full bg-[#3D1E43] text-white hover:bg-[#2d1431] font-semibold text-xs uppercase tracking-widest py-3.5 rounded-full transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg"
                >
                  Send Request via WhatsApp
                </button>
                <p className="text-[11px] text-[#716A72] text-center mt-2.5 leading-relaxed">
                  Comfort replies within 24 hours. A 50% deposit confirms in-studio bookings (70% for bridal).
                </p>
              </div>

              <div className="text-center pt-2">
                <p className="text-xs text-[#716A72]">
                  Need immediate confirmation?{' '}
                  <a
                    href={directWhatsAppBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3D1E43] font-semibold underline hover:text-[#211B22]"
                  >
                    Chat directly on WhatsApp
                  </a>
                </p>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#FAF7F3] border border-[#E6E0E6] flex items-center justify-center mx-auto text-[#3D1E43]">
              <BrandCheckIcon className="w-8 h-8 text-[#3D1E43]" />
            </div>

            <h4 className="font-serif text-2xl text-[#211B22] font-semibold">
              Almost There, {fullName || 'Beloved Client'}
            </h4>

            <p className="text-sm text-[#716A72] max-w-md mx-auto leading-relaxed">
              Your {service} request is now open in WhatsApp. Press <strong className="text-[#211B22]">Send</strong> to
              confirm — or use the button below to reopen the chat.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={directWhatsAppBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] text-white text-xs font-semibold px-6 py-3 rounded-full hover:bg-[#20bd5a] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Confirm on WhatsApp Now</span>
              </a>

              <button
                onClick={handleReset}
                className="w-full sm:w-auto inline-flex items-center justify-center text-xs font-semibold text-[#716A72] hover:text-[#211B22] px-4 py-3 rounded-full hover:bg-[#FAF7F3] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};
