import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS, BUSINESS_INFO } from '../data/brandData';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './Icons';

interface FAQAccordionProps {
  onOpenBooking?: (serviceName?: string) => void;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ onOpenBooking }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'booking' | 'preparation' | 'policies'>('all');
  const [openId, setOpenId] = useState<string | null>('faq-booking-1');

  const categories = [
    { id: 'all', label: 'All Queries' },
    { id: 'booking', label: 'Booking & Dates' },
    { id: 'preparation', label: 'Preparation & Hair Prep' },
    { id: 'policies', label: 'Studio Policies' },
  ] as const;

  const filteredFaqs = activeCategory === 'all'
    ? FAQ_ITEMS
    : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq-section" className="py-20 lg:py-28 bg-white border-b border-[#E6E0E6] relative overflow-hidden">
      {/* Editorial Decorative Background Accent */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-[#FAF7F3] rounded-full blur-3xl pointer-events-none opacity-70" />

      <div className="max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-semibold mb-4">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#E5B54F]" />
            <span>Client Inquiries & Guidance</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#211B22] font-normal tracking-tight mb-4">
            Frequently Asked <span className="italic text-[#3D1E43]">Questions</span>
          </h2>
          <p className="text-base text-[#716A72] leading-relaxed font-normal">
            Everything you need to know about reserving your appointment, getting your hair ready, and our studio standards.
          </p>

          {/* Minimalist Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-8">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`faq-tab-${cat.id}`}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    // Ensure the first item of the new category is visible or open
                    const firstInCat = cat.id === 'all' ? FAQ_ITEMS[0].id : FAQ_ITEMS.find((f) => f.category === cat.id)?.id;
                    if (firstInCat) setOpenId(firstInCat);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#3D1E43] text-white shadow-xs'
                      : 'bg-[#FAF7F3] text-[#716A72] hover:text-[#211B22] hover:bg-[#F3EDE6]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Editorial Accordion List */}
        <div className="divide-y divide-[#E6E0E6] border-t border-b border-[#E6E0E6]">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            const itemNumber = (index + 1).toString().padStart(2, '0');

            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className={`transition-colors duration-200 ${isOpen ? 'bg-[#FAF7F3]/40' : 'hover:bg-[#FAF7F3]/20'}`}
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full py-6 sm:py-7 px-2 sm:px-4 text-left flex items-start justify-between gap-6 cursor-pointer group"
                >
                  <div className="flex items-start gap-4 sm:gap-6 pr-2">
                    {/* Index Number */}
                    <span className="font-serif text-sm sm:text-base text-[#AFA2B3] group-hover:text-[#3D1E43] transition-colors pt-0.5 shrink-0 select-none">
                      {itemNumber}
                    </span>

                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#3D1E43]/80 font-bold block">
                        {faq.categoryLabel}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl text-[#211B22] font-normal leading-snug group-hover:text-[#3D1E43] transition-colors">
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  {/* Refined Accordion Toggle Button */}
                  <div
                    className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#3D1E43] border-[#3D1E43] text-white rotate-90'
                        : 'border-[#E6E0E6] text-[#716A72] group-hover:border-[#3D1E43] group-hover:text-[#3D1E43] bg-white'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Animated Answer Drawer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 pl-10 sm:pl-16 pr-4 sm:pr-12 text-[#716A72] text-sm sm:text-base leading-relaxed font-normal">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Minimalist Micro-CTA Footer Strip */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#FAF7F3] border border-[#E6E0E6] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="font-serif text-lg font-bold text-[#211B22] flex items-center justify-center sm:justify-start gap-2">
              <span>Have a bridal or styling question-</span>
            </h4>
            <p className="text-xs sm:text-sm text-[#716A72]">
              Chat directly with our lead artist on WhatsApp for immediate date availability and custom consultations.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20b858] text-white text-xs font-semibold tracking-wider uppercase px-5 py-3 rounded-full transition-all duration-200 shadow-xs cursor-pointer"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>

            {onOpenBooking && (
              <button
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 bg-[#3D1E43] hover:bg-[#2d1431] text-white text-xs font-semibold tracking-wider uppercase px-5 py-3 rounded-full transition-all duration-200 shadow-xs cursor-pointer"
              >
                <span>Book Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
