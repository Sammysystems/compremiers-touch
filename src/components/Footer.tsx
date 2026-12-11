import React from 'react';
import { PageId } from '../types';
import { BUSINESS_INFO } from '../data/brandData';
import { Phone, MapPin } from 'lucide-react';
import { WhatsAppIcon } from './Icons';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  const currentYear = new Date().getFullYear();

  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-site-footer" className="bg-[#241228] text-[#FAF7F3] pt-16 pb-12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-14 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4 text-left">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-[#E5B54F]/40 shadow-lg shrink-0">
                <img src={`${import.meta.env.BASE_URL}logo.jpg`} alt="Compremier's Touch logo" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div>
                <span className="font-serif text-2xl lg:text-3xl font-normal tracking-tight block text-white">
                  COMPREMIER'S TOUCH
                </span>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#AFA2B3] font-semibold">
                  HAIR ARTISTRY · UYO
                </p>
              </div>
            </div>
            <p className="text-sm text-white/80 max-w-sm leading-relaxed pt-1">
              Hair styling in Uyo for bridal hair, neat braids, wig revamping, and locs, with care and a calm appointment experience.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 hover:-translate-y-0.5"
                aria-label="WhatsApp Studio Chat"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              </a>
              <a
                href={BUSINESS_INFO.phoneTel}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 hover:-translate-y-0.5"
                aria-label="Call Studio Phone"
              >
                <Phone className="w-4 h-4 text-white" />
              </a>
              <span className="text-xs text-white/70">
                0708 303 9399
              </span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-2 space-y-4 text-left">
            <p className="text-xs uppercase tracking-[0.18em] text-[#AFA2B3] font-bold">
              Quick Links
            </p>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <button
                  id="footer-nav-home"
                  onClick={() => handleNav('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-services"
                  onClick={() => handleNav('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-about"
                  onClick={() => handleNav('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-gallery"
                  onClick={() => handleNav('gallery')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-contact"
                  onClick={() => handleNav('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-faqs"
                  onClick={() => {
                    onNavigate('home');
                    setTimeout(() => {
                      const el = document.getElementById('faq-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  FAQs & Policies
                </button>
              </li>
            </ul>
          </div>

          {/* Information & Hours Column */}
          <div className="md:col-span-3 space-y-4 text-left">
            <p className="text-xs uppercase tracking-[0.18em] text-[#AFA2B3] font-bold">
              Studio & Hours
            </p>
            <div className="space-y-2 text-sm text-white/80 leading-relaxed">
              <p className="text-white font-medium">Walk-ins welcome. Appointments recommended.</p>
              <p className="text-xs text-white/70">
                {BUSINESS_INFO.hours}
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-amber-300">
                  <span>★ 4.8 / 5</span>
                  <span className="text-white/70">· 50+ Google Reviews</span>
                </span>
              </div>
            </div>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3 space-y-4 text-left">
            <p className="text-xs uppercase tracking-[0.18em] text-[#AFA2B3] font-bold">
              Contact
            </p>
            
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 border border-white/10 shrink-0">
                  <Phone className="w-3.5 h-3.5 text-[#AFA2B3]" />
                </span>
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="hover:text-white font-medium text-white transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 border border-white/10 shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#AFA2B3]" />
                </span>
                <span>{BUSINESS_INFO.address}</span>
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenBooking}
                  className="bg-white text-[#3D1E43] hover:bg-[#FAF7F3] text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all cursor-pointer shadow-sm"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & note */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4">
          <p>© {currentYear} Compremier's Touch. All rights reserved.</p>
          <p className="italic">Your Hair. Your Signature. · Uyo, Nigeria</p>
        </div>
      </div>
    </footer>
  );
};
