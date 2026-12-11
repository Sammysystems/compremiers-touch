import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { BUSINESS_INFO } from '../data/brandData';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WhatsAppIcon } from './Icons';
import { Magnetic } from './motion/Magnetic';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenBooking
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: PageId; label: string; highlight?: boolean }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services & Rates' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        id="main-navigation-bar"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#FAF7F3]/96 backdrop-blur-md shadow-[0_4px_30px_-6px_rgba(36,18,40,0.08)] border-b border-[#E3D8CE] py-3 sm:py-3.5'
            : 'bg-[#F4EFEA]/90 backdrop-blur-sm border-b border-[#E6DED5]/60 py-4 lg:py-5'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between">
          {/* Brand Wordmark & Artisan Monogram Mark with micro-hover effect */}
          <button
            id="nav-brand-logo-btn"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#3D1E43]"
            aria-label="Compremier's Touch Homepage"
          >
            {/* Brand Logo Medallion */}
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#3E2145] shadow-xs transition-all duration-300 group-hover:scale-108 group-hover:border-[#E5B54F] shrink-0">
              <img src={`${import.meta.env.BASE_URL}logo.jpg`} alt="Compremier's Touch logo" className="w-full h-full object-cover" loading="eager" />
            </div>

            <div>
              <span className="block font-serif text-[17px] sm:text-lg lg:text-[22px] tracking-tight text-[#211B22] font-semibold group-hover:text-[#3D1E43] transition-colors leading-tight">
                COMPREMIER'S TOUCH
              </span>
              <span className="hidden min-[420px]:block text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#716A72] font-medium mt-0.5 group-hover:text-[#E5B54F] transition-colors">
                HAIR ARTISTRY STUDIO · UYO
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links with Animated Pill Underline - Active at lg (1024px+) */}
          <nav id="desktop-nav-menu" className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-[13px] xl:text-[14px] font-medium transition-all tracking-wide cursor-pointer relative py-1.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#3D1E43] group ${
                    isActive
                      ? 'text-[#241228] font-semibold'
                      : 'text-[#564E57] hover:text-[#211B22]'
                  }`}
                >
                  <span className="relative z-10 transition-transform duration-200 group-hover:-translate-y-0.5 inline-block">
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#3D1E43] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Action Suite (1024px+) */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Direct WhatsApp Quick Chat */}
            <a
              id="nav-quick-whatsapp-btn"
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#25D366] hover:bg-white/90 hover:border-[#25D366]/40 hover:shadow-xs transition-all duration-200 flex items-center gap-1.5 py-2 px-3.5 rounded-full border border-[#DDD3C9]/80 group"
              title="Chat with Comfort on WhatsApp"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] group-hover:scale-110 transition-transform" />
              <span className="text-[#211B22] font-medium">WhatsApp</span>
            </a>

            {/* Primary Luxury CTA: Deep Cassis (#241228) */}
            <Magnetic strength={0.2}>
              <button
                id="nav-book-appointment-btn"
                onClick={onOpenBooking}
                className="bg-[#241228] hover:bg-[#1A0B1E] text-white text-xs lg:text-[12px] font-semibold tracking-wider uppercase px-5 lg:px-6 py-2.5 rounded-full transition-all duration-300 cursor-pointer shadow-sm hover:shadow-lg hover:border-[#E5B54F]/70 hover:-translate-y-0.5 active:translate-y-0 border border-[#3E2145]"
              >
                Book Appointment
              </button>
            </Magnetic>
          </div>

          {/* Tablet & Mobile Action Suite (< 1024px) */}
          <div className="flex items-center gap-2 sm:gap-3 lg:hidden">
            {/* Direct WhatsApp Chat on Tablet */}
            <a
              id="tablet-quick-whatsapp-btn"
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#25D366] bg-white/90 hover:bg-white py-2 px-3 rounded-full border border-[#DDD3C9] shadow-2xs transition-all"
              title="Chat on WhatsApp"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span className="text-[#211B22] font-medium hidden md:inline">WhatsApp</span>
            </a>

            {/* Tablet Book Appointment Button */}
            <button
              id="tablet-book-appointment-btn"
              onClick={onOpenBooking}
              className="hidden sm:inline-flex bg-[#241228] hover:bg-[#1A0B1E] text-white text-xs font-semibold tracking-wider uppercase px-4 md:px-5 py-2.5 rounded-full cursor-pointer shadow-xs transition-transform active:scale-95"
            >
              Book Appointment
            </button>

            {/* Mobile-only compact book button */}
            <button
              id="mobile-quick-book-btn"
              onClick={onOpenBooking}
              className="sm:hidden bg-[#241228] active:scale-95 text-white text-[11px] font-semibold tracking-wider uppercase px-3.5 py-2 rounded-full cursor-pointer transition-transform"
            >
              Book
            </button>

            {/* Hamburger Toggle Button (Active for all screens < lg) */}
            <button
              id="mobile-nav-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-[#211B22] rounded-xl hover:bg-white/80 active:scale-95 transition-all cursor-pointer border border-[#E6E0E6] bg-white/60 shadow-2xs"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Tablet & Mobile Drawer Navigation with Motion Fade & Slide */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              id="mobile-nav-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 w-[84%] sm:w-[380px] md:w-[420px] max-w-[440px] h-full bg-[#FAF7F3] shadow-2xl p-6 sm:p-8 flex flex-col justify-between border-l border-[#E3D8CE]"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                {/* Drawer Header with Monogram */}
                <div className="flex items-center justify-between pb-6 border-b border-[#E3D8CE]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-[#3E2145] shrink-0">
                      <img src={`${import.meta.env.BASE_URL}logo.jpg`} alt="Compremier's Touch logo" className="w-full h-full object-cover" loading="eager" />
                    </div>
                    <div>
                      <span className="font-serif text-base font-bold text-[#211B22] block leading-tight">
                        COMPREMIER'S
                      </span>
                      <span className="text-[10px] tracking-widest text-[#716A72] uppercase">
                        Signature Hair · Uyo
                      </span>
                    </div>
                  </div>
                  <button
                    id="mobile-nav-close-btn"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-[#716A72] hover:text-[#211B22] rounded-full hover:bg-white/80 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Drawer Links */}
                <motion.div
                  className="py-6 space-y-2"
                  initial="offscreen"
                  animate="onscreen"
                  variants={{ offscreen: {}, onscreen: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } }}
                >
                  {navLinks.map((link) => {
                    const isActive = currentPage === link.id;
                    return (
                      <motion.button
                        key={link.id}
                        id={`mobile-link-${link.id}`}
                        onClick={() => handleLinkClick(link.id)}
                        variants={{
                          offscreen: { opacity: 0, x: 24 },
                          onscreen: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
                        }}
                        className={`w-full text-left py-3 px-4 rounded-xl text-sm font-medium flex items-center justify-between transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#241228] text-white shadow-xs'
                            : 'text-[#211B22] hover:bg-white/80 active:scale-[0.99]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#716A72]'}`} />
                      </motion.button>
                    );
                  })}
                </motion.div>
              </div>

              {/* Mobile Footer in Drawer */}
              <div className="pt-6 border-t border-[#E3D8CE] space-y-3.5">
                <button
                  id="mobile-drawer-book-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full bg-[#241228] hover:bg-[#1A0B1E] active:scale-98 text-white py-3.5 rounded-full text-xs uppercase tracking-wider font-semibold text-center shadow-sm cursor-pointer transition-transform"
                >
                  Book Appointment
                </button>

                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] active:scale-98 text-white py-3 rounded-full text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 shadow-xs cursor-pointer transition-transform"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat On WhatsApp</span>
                </a>

                <div className="text-center text-xs text-[#716A72] pt-2 space-y-1">
                  <p>6 Effiong Ukpong St, Uyo</p>
                  <a href={BUSINESS_INFO.phoneTel} className="font-semibold text-[#211B22] hover:underline block">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
