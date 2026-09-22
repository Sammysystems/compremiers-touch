import React from 'react';
import { motion } from 'motion/react';
import { PageId } from '../types';
import { SERVICES_LIST, BUSINESS_INFO, IMAGES } from '../data/brandData';
import { ServicePriceMenu } from '../components/ServicePriceMenu';
import { Clock } from 'lucide-react';
import { ReplaceableImage } from '../components/ReplaceableImage';
import { BrandCheckIcon, WhatsAppIcon } from '../components/Icons';
import { Reveal } from '../components/motion/Reveal';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceName?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <div className="w-full">
      {/* Page Hero Header: Warm Sand / Cashmere (#F4EFEA) */}
      <section className="w-full bg-[#F4EFEA] pt-32 sm:pt-36 pb-16 sm:pb-20 border-b border-[#E4DCD3] text-left">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-3xl space-y-5">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#3D1E43] font-bold block">
              SERVICES & CRAFT DISCIPLINES
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] text-[#211B22] font-bold leading-tight">
              Know The Look. Know The Price. Know Your Date.
            </h1>
            <p className="text-base sm:text-lg text-[#615963] leading-relaxed font-medium">
              Set rates for every service, trial sessions before your big day, and a deposit that locks your date. You'll know exactly what you're booking before you book.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-medium text-[#211B22]">
              <span className="bg-white/80 border border-[#DDD3C9] px-4 py-2 rounded-full shadow-2xs">
                Private Studio Suite in Uyo
              </span>
              <span className="bg-white/80 border border-[#DDD3C9] px-4 py-2 rounded-full shadow-2xs">
                Interstate Wig Delivery Available
              </span>
              <span className="bg-white/80 border border-[#DDD3C9] px-4 py-2 rounded-full shadow-2xs">
                VIP Home Service & Bridal Travel
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 1. EDITORIAL CRAFT HIGHLIGHTS & SERVICE BREAKDOWN            */}
      {/* ============================================================ */}
      <section className="w-full bg-[#FBF9F6] py-16 lg:py-24 border-b border-[#E8E1D9]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 space-y-24">
          <div className="text-left space-y-3 max-w-2xl border-l-2 border-[#3D1E43] pl-4 sm:pl-6">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#716A72] font-bold block">
              TECHNIQUE DEEP DIVE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#211B22] font-normal">
              What Each Service Includes
            </h2>
            <p className="text-xs sm:text-sm text-[#716A72] leading-relaxed">
              What to expect during our most-requested studio appointments.
            </p>
          </div>

        {SERVICES_LIST.map((service, index) => {
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={service.id}
              id={`service-block-${service.id}`}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-center scroll-mt-28"
            >
              {/* Image Side */}
              <div
                className={`md:col-span-6 lg:col-span-6 ${
                  isEven ? 'order-1 md:order-1' : 'order-1 md:order-2'
                }`}
              >
                <div className="relative">
                  <div className="overflow-hidden rounded-2xl aspect-4/3 sm:aspect-16/11 shadow-sm border border-[#E6E0E6] group">
                    <ReplaceableImage
                      imageKey={`service_discipline_${service.id}`}
                      defaultSrc={service.imageUrl}
                      badgeLabel={service.name}
                      alt={service.name}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  {service.featured && (
                    <div className="absolute top-4 left-4 z-10 bg-[#3D1E43] text-white text-[10px] uppercase tracking-widest font-semibold px-3.5 py-1 rounded-full shadow-md pointer-events-none">
                      Signature Discipline
                    </div>
                  )}
                </div>
              </div>

              {/* Text / Experience Detail Side */}
              <div
                className={`md:col-span-6 lg:col-span-6 space-y-6 text-left ${
                  isEven ? 'order-2 md:order-2' : 'order-2 md:order-1'
                }`}
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#AFA2B3] font-bold block mb-1">
                    {service.category.toUpperCase()}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#211B22] font-semibold leading-tight">
                    {service.name}
                  </h2>
                  <p className="font-serif italic text-sm sm:text-base text-[#3D1E43] mt-1">
                    "{service.tagline}"
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#716A72] leading-relaxed">
                  {service.description}
                </p>

                {/* What the experience includes */}
                <div className="space-y-2.5 pt-2">
                  <span className="text-xs uppercase tracking-wider text-[#211B22] font-semibold block">
                    What The Experience Includes:
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#211B22]">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <BrandCheckIcon className="w-4 h-4 text-[#3D1E43] shrink-0 mt-0.5" />
                        <span className="text-[#716A72]">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metadata & Actions */}
                <div className="pt-4 border-t border-[#E6E0E6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    {service.duration && (
                      <div className="flex items-center gap-1.5 text-xs text-[#716A72]">
                        <Clock className="w-3.5 h-3.5 text-[#3D1E43]" />
                        <span>Estimated duration: {service.duration}</span>
                      </div>
                    )}
                    <p className="text-xs font-semibold text-[#3D1E43]">
                      {service.pricingNote}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onOpenBooking(service.name)}
                      className="bg-[#3D1E43] hover:bg-[#2d1431] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-full transition-colors cursor-pointer shadow-xs"
                    >
                      Book This Craft
                    </button>
                    <a
                      href={`https://wa.me/2347083039399?text=${encodeURIComponent(
                        `Hi Compremier's Touch, I'd like to enquire about ${service.name}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-[#FAF7F3] border border-[#E6E0E6] hover:border-[#3D1E43] rounded-full text-[#211B22] hover:text-[#3D1E43] transition-colors"
                      title="Enquire on WhatsApp"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. COMPLETE OFFICIAL SALON PRICE MENU & DIRECTORY            */}
      {/* ============================================================ */}
      <ServicePriceMenu onOpenBooking={onOpenBooking} />

      {/* Booking Assurance Banner */}
      <section className="bg-[#FAF7F3] border-y border-[#E6E0E6] py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center space-y-5">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block">
            SPECIAL ARRANGEMENTS
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl text-[#211B22] font-normal">
            Need Something Out of The Ordinary?
          </h3>
          <p className="text-sm sm:text-base text-[#716A72] leading-relaxed">
            Emergency wig revamp shipped to another state, or on-location bridal styling for your wedding party — let us know and we will arrange it.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenBooking()}
              className="bg-[#3D1E43] hover:bg-[#2d1431] text-white text-xs font-semibold uppercase tracking-wider px-8 py-3.5 rounded-full transition-colors cursor-pointer"
            >
              Book An Appointment
            </button>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#211B22] hover:text-[#3D1E43] px-4 py-3"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>Direct WhatsApp Discussion</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
