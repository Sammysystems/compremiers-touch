import React, { useState } from 'react';
import { PageId } from '../types';
import { BUSINESS_INFO } from '../data/brandData';
import { MapPin, Phone, Clock, ArrowRight, Calendar } from 'lucide-react';
import { BrandCheckIcon, WhatsAppIcon } from '../components/Icons';
import { Reveal } from '../components/motion/Reveal';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = () => {
  const [fullName, setFullName] = useState('');
  const [service, setService] = useState('Bridal Artistry');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappInquiryUrl, '_blank', 'noopener,noreferrer');
    setIsSubmitted(true);
  };

  const whatsappInquiryUrl = `https://wa.me/2347083039399?text=${encodeURIComponent(
    `Hello Compremier's Touch, my name is ${fullName || 'Client'}. I would like to request an appointment for ${service} on ${
      preferredDate || 'an upcoming date'
    }. ${message ? `Note: ${message}` : ''}`
  )}`;

  const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS_INFO.address)}&output=embed`;

  return (
    <div className="w-full">
      {/* ============================================================ */}
      {/* 1. CONCIERGE GREETING & CONTACT STRIP: WARM CASHMERE (#F4EFEA) */}
      {/* ============================================================ */}
      <section className="w-full bg-[#F4EFEA] pt-32 sm:pt-36 pb-16 sm:pb-20 border-b border-[#E4DCD3]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 text-left">
          <Reveal className="max-w-3xl space-y-4">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#3D1E43] font-bold block">
              STUDIO CONCIERGE · APPOINTMENTS & INQUIRIES
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] text-[#211B22] font-bold leading-tight">
              Tell Us Your Date. We'll Handle The Rest.
            </h1>
            <p className="text-base sm:text-lg text-[#615963] leading-relaxed font-medium">
              Send your look, your date and your budget. Comfort confirms availability, price and a deposit within hours, so you book with zero guesswork.
            </p>
          </Reveal>

          {/* 3 Concierge Quick Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 pt-10">
            {/* Option 1: WhatsApp Priority */}
            <div className="bg-white p-6 rounded-2xl border border-[#DDD3C9] text-left space-y-2 shadow-[0_4px_20px_-4px_rgba(61,30,67,0.04)] group transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-10px_rgba(61,30,67,0.12)] hover:border-[#3D1E43]/30">
              <span className="text-[10px] uppercase tracking-wider text-[#25D366] font-bold block">
                FASTEST RESPONSE
              </span>
              <h3 className="font-serif text-xl font-normal text-[#211B22] flex items-center justify-between">
                <span>WhatsApp Direct</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366]/10 border border-[#25D366]/25 transition-transform duration-300 group-hover:scale-110">
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-[#716A72]">
                Send your hair reference photos or ask quick questions about availability.
              </p>
              <div className="pt-2">
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#3D1E43] hover:underline inline-flex items-center gap-1"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Option 2: Direct Phone Call */}
            <div className="bg-white p-6 rounded-2xl border border-[#DDD3C9] text-left space-y-2 shadow-[0_4px_20px_-4px_rgba(61,30,67,0.04)] group transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-10px_rgba(61,30,67,0.12)] hover:border-[#3D1E43]/30">
              <span className="text-[10px] uppercase tracking-wider text-[#3D1E43] font-bold block">
                DIRECT VOICE
              </span>
              <h3 className="font-serif text-xl font-normal text-[#211B22] flex items-center justify-between">
                <span>Call Studio Line</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3D1E43]/10 border border-[#3D1E43]/20 transition-transform duration-300 group-hover:scale-110">
                  <Phone className="w-4 h-4 text-[#3D1E43]" />
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-[#716A72]">
                Speak with Comfort directly between 8:00 AM and 7:00 PM.
              </p>
              <div className="pt-2">
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="text-xs font-semibold text-[#3D1E43] hover:underline inline-flex items-center gap-1"
                >
                  <span>{BUSINESS_INFO.phone}</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Option 3: Physical Studio */}
            <div className="bg-white p-6 rounded-2xl border border-[#DDD3C9] text-left space-y-2 shadow-[0_4px_20px_-4px_rgba(61,30,67,0.04)] group transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-10px_rgba(61,30,67,0.12)] hover:border-[#3D1E43]/30">
              <span className="text-[10px] uppercase tracking-wider text-[#716A72] font-bold block">
                VISIT THE STUDIO
              </span>
              <h3 className="font-serif text-xl font-normal text-[#211B22] flex items-center justify-between">
                <span>Uyo Location</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#716A72]/10 border border-[#716A72]/20 transition-transform duration-300 group-hover:scale-110">
                  <MapPin className="w-4 h-4 text-[#3D1E43]" />
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-[#716A72]">
                {BUSINESS_INFO.address}, Uyo. Dedicated client parking available.
              </p>
              <div className="pt-2">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#3D1E43] hover:underline inline-flex items-center gap-1"
                >
                  <span>Google Maps Directions</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. THE INQUIRY SUITE & FORM: SOFT ROSEWATER TINT (#F6EFF4)   */}
      {/* ============================================================ */}
      <section className="w-full bg-[#F6EFF4] py-16 lg:py-24 border-b border-[#E8DCE5]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-14 items-start">
            {/* Left: Elevated Form in Alabaster Container */}
            <div className="md:col-span-7 lg:col-span-7">
              <div className="bg-white rounded-3xl p-7 sm:p-10 border border-[#E3D3E0] shadow-[0_10px_35px_-8px_rgba(61,30,67,0.08)] text-left">
                {!isSubmitted ? (
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block mb-2">
                      RESERVATION REQUEST FORM
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#211B22] mb-2">
                      Schedule An Appointment
                    </h2>
                    <p className="text-xs sm:text-sm text-[#716A72] mb-8 leading-relaxed">
                      Please enter your details below, then press submit — your request opens pre-filled in WhatsApp for instant confirmation.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#211B22] mb-2">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Bridget David"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl border border-[#E3D3E0] text-sm text-[#211B22] focus:outline-hidden focus:border-[#3D1E43] focus:ring-1 focus:ring-[#3D1E43] bg-[#FAF7F3]/50"
                        />
                      </div>

                      <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#211B22] mb-2">
                            Service Desired *
                          </label>
                          <select
                            value={service}
                            onChange={(e) => setService(e.target.value)}
                            className="w-full px-4 py-3.5 rounded-xl border border-[#E3D3E0] text-sm text-[#211B22] focus:outline-hidden focus:border-[#3D1E43] focus:ring-1 focus:ring-[#3D1E43] bg-[#FAF7F3]/50 cursor-pointer"
                          >
                            <option value="Bridal Artistry">Bridal Hair (₦50k)</option>
                            <option value="Knotless Braids">Knotless Braids (₦10k / ₦20k home)</option>
                            <option value="Coco Micro Twists">Coco / Micro Twists (₦12k)</option>
                            <option value="Ghana Weaving">Ghana Weaving Shuku / All-Back</option>
                            <option value="Wig Revamp">Wig Revamp & Restoration (₦8k)</option>
                            <option value="Custom Wigging">Custom Wig Construction (₦6k)</option>
                            <option value="Beginners Locs">Beginners Locs (₦20k)</option>
                            <option value="Children Hair">Children's Braids / Weaving</option>
                            <option value="Other Consultation">Other Custom Consultation</option>
                          </select>
                        </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#211B22] mb-2 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#3D1E43]" />
                          <span>Preferred Date</span>
                        </label>
                        <input
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl border border-[#E3D3E0] text-sm text-[#211B22] focus:outline-hidden focus:border-[#3D1E43] focus:ring-1 focus:ring-[#3D1E43] bg-[#FAF7F3]/50"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#211B22] mb-2">
                          Hair Notes / Inspiration (Optional)
                        </label>
                        <textarea
                          rows={4}
                          placeholder="Tell us about your hair length, density, wedding date, or whether you need VIP home service..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl border border-[#E3D3E0] text-sm text-[#211B22] focus:outline-hidden focus:border-[#3D1E43] focus:ring-1 focus:ring-[#3D1E43] bg-[#FAF7F3]/50 resize-none"
                        />
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          id="contact-form-submit-btn"
                          className="w-full bg-[#3D1E43] hover:bg-[#2d1431] text-white font-semibold text-xs uppercase tracking-widest py-4 rounded-full transition-all cursor-pointer shadow-sm"
                        >
                          Open WhatsApp With My Request
                        </button>
                        <p className="text-[11px] text-[#716A72] text-center mt-2.5 leading-relaxed">
                          Comfort replies within 24 hours. No payment now — the 30% deposit only locks your date.
                        </p>
                      </div>

                      <div className="text-center pt-2">
                        <a
                          href={whatsappInquiryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#716A72] hover:text-[#3D1E43] inline-flex items-center gap-1"
                        >
                          <span>Prefer WhatsApp? Message Comfort directly</span>
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                    </form>
                  </div>
                ) : (
                  /* Success State */
                  <div className="py-10 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-[#F6EFF4] border border-[#E3D3E0] flex items-center justify-center mx-auto text-[#3D1E43]">
                      <BrandCheckIcon className="w-8 h-8 text-[#3D1E43]" />
                    </div>

                    <h3 className="font-serif text-3xl font-normal text-[#211B22]">
                      Almost There — Press Send in WhatsApp.
                    </h3>

                    <p className="text-sm text-[#716A72] max-w-md mx-auto leading-relaxed">
                      Your request for {service} is now open in WhatsApp. Tap send to deliver it to
                      the studio, or use the button below to reopen the chat.
                    </p>

                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={whatsappInquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#25D366] text-white text-xs font-semibold px-6 py-3.5 rounded-full hover:bg-[#20bd5a] transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Confirm Instant on WhatsApp</span>
                      </a>

                      <button
                        onClick={() => {
                          setIsSubmitted(false);
                          setFullName('');
                          setMessage('');
                        }}
                        className="text-xs font-semibold text-[#716A72] hover:text-[#211B22] px-5 py-3 rounded-full hover:bg-[#FAF7F3] cursor-pointer"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Atmospheric Royal Cassis Concierge Card (#241228) */}
            <div className="md:col-span-5 lg:col-span-5 space-y-6 text-left">
              <div className="bg-[#241228] text-white rounded-3xl p-7 sm:p-9 border border-[#3E2145] space-y-6 shadow-xl">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#D8C5DC] font-semibold block">
                  SALON CONCIERGE
                </span>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 shrink-0">
                      <MapPin className="w-5 h-5 text-[#D8C5DC]" />
                    </span>
                    <div>
                      <p className="font-serif text-base font-normal text-white">{BUSINESS_INFO.address}</p>
                      <p className="text-xs text-[#C4B5C8] mt-0.5">Uyo 520103, Akwa Ibom State, Nigeria</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 shrink-0">
                      <Phone className="w-5 h-5 text-[#D8C5DC]" />
                    </span>
                    <div>
                      <a href={BUSINESS_INFO.phoneTel} className="font-serif text-base font-normal text-white hover:text-[#D8C5DC]">
                        {BUSINESS_INFO.phone}
                      </a>
                      <p className="text-xs text-[#C4B5C8]">Direct Stylist Line</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 shrink-0">
                      <Clock className="w-5 h-5 text-[#D8C5DC]" />
                    </span>
                    <div>
                      <p className="font-serif text-base font-normal text-white">{BUSINESS_INFO.todayStatus}</p>
                      <p className="text-xs text-[#C4B5C8]">{BUSINESS_INFO.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#3E2145] text-xs text-[#C4B5C8] space-y-2">
                  <p className="leading-relaxed">
                    <strong>Appointments Only:</strong> Prior booking guarantees private chair allocation and zero waiting times.
                  </p>
                </div>
              </div>

              {/* Map & Location Card */}
              <div className="bg-white rounded-3xl p-6 border border-[#E3D3E0] shadow-sm space-y-3">
                <h4 className="font-serif text-base text-[#211B22] font-semibold">
                  Directions & Parking
                </h4>
                <p className="text-xs text-[#716A72] leading-relaxed">
                  Located off Aka Road on 6 Effiong Ukpong Street, Uyo. Secure street-level parking is provided directly in front of the studio suite.
                </p>
                <div className="overflow-hidden rounded-xl border border-[#E8E1D9]">
                  <iframe
                    title="Compremier's Touch on Google Maps"
                    src={mapsEmbedUrl}
                    className="w-full h-52 sm:h-60 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="pt-1">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#3D1E43] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. STUDIO ETIQUETTE & APPOINTMENT POLICIES: WARM ALABASTER   */}
      {/* ============================================================ */}
      <section className="w-full bg-[#FAF7F3] py-16 lg:py-20 border-b border-[#E8E1D9]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left text-xs text-[#716A72]">
            <div className="space-y-2">
              <h5 className="font-serif text-sm font-semibold text-[#211B22]">Booking Commitment</h5>
              <p className="leading-relaxed">
                A 30% advance deposit secures your calendar slot. Balance is settled upon completion via bank transfer or cash.
              </p>
            </div>

            <div className="space-y-2">
              <h5 className="font-serif text-sm font-semibold text-[#211B22]">Rescheduling & Grace</h5>
              <p className="leading-relaxed">
                We understand schedules change. Please notify us at least 24 hours in advance to transfer your deposit to an alternate date.
              </p>
            </div>

            <div className="space-y-2">
              <h5 className="font-serif text-sm font-semibold text-[#211B22]">VIP Destination Travel</h5>
              <p className="leading-relaxed">
                For interstate bridal assignments in Calabar, Port Harcourt, or Lagos, transport and lodging are arranged during consultation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
