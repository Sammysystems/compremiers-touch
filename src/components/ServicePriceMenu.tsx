import React from 'react';
import { OFFICIAL_PRICE_LIST } from '../data/brandData';
import { PriceListItem } from '../types';
import { ArrowUpRight } from 'lucide-react';
import {
  WhatsAppIcon,
  BraidWeaveIcon,
  CornrowIcon,
  WigIcon,
  LocSpiralIcon,
  TiaraIcon,
  HairCareDropIcon,
  ShimmerStarIcon,
} from './Icons';

interface ServicePriceMenuProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const ServicePriceMenu: React.FC<ServicePriceMenuProps> = ({ onOpenBooking }) => {
  // Format currency
  const formatNaira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;

  // WhatsApp query builder
  const getWhatsAppLink = (item: PriceListItem) => {
    const text = `Hello Compremier's Touch, I would like to request an appointment for "${item.name}" (Salon: ${formatNaira(
      item.salonPrice
    )}${item.homePrice ? ` | Home: ${formatNaira(item.homePrice)}` : ''}). What is your next available slot?`;
    return `https://wa.me/2347083039399?text=${encodeURIComponent(text)}`;
  };

  // Structured salon menu sections
  const sections: { number: string; title: string; category: PriceListItem['category']; icon: React.ComponentType<{ className?: string }> }[] = [
    { number: '01', title: 'Braids & Twist Artistry', category: 'braids', icon: BraidWeaveIcon },
    { number: '02', title: 'Ghana Weaving & Scalp Cornrows', category: 'weaving', icon: CornrowIcon },
    { number: '03', title: 'Wig Revamp & Construction', category: 'wigs', icon: WigIcon },
    { number: '04', title: 'Natural Hair, Locs & Crochet', category: 'natural', icon: LocSpiralIcon },
    { number: '05', title: 'Bespoke Bridal Styling', category: 'bridal', icon: TiaraIcon },
    { number: '06', title: 'Hair Care, Wash & Heat Treatments', category: 'treatments', icon: HairCareDropIcon },
    { number: '07', title: "Children's Styling & Beauty Add-ons", category: 'beauty', icon: ShimmerStarIcon },
  ];

  return (
    <section
      id="salon-price-menu"
      className="w-full bg-[#241228] text-white py-20 sm:py-28 border-y border-[#3A1D3F] relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Editorial Section Header */}
        <div className="max-w-2xl text-left mb-16 sm:mb-20 space-y-4">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D8C5DC] font-semibold block">
            Salon Tariff & Price Directory
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
            The Service Menu & <span className="italic text-[#E5D7E8]">Official Rates</span>
          </h2>
          <p className="text-sm sm:text-base text-[#C4B5C8] font-normal leading-relaxed">
            All prices are in Nigerian Naira (₦). Clear rates for in-studio appointments at our Uyo salon and VIP on-location visits across Akwa Ibom State.
          </p>
        </div>

        {/* Legend / Column Explanation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-12 border-b border-[#3E2145] text-xs text-[#C4B5C8]">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-white/90"></span>
              <strong>Salon Rate:</strong> In-studio at our private Uyo studio
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D8C5DC]"></span>
              <strong>Home Service:</strong> On-location VIP service
            </span>
          </div>
          <div className="text-[11px] text-[#AFA2B3]">
            Booking deposit: 30% to secure calendar slot
          </div>
        </div>

        {/* Categories Two-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-16">
          {sections.map((sec) => {
            const items = OFFICIAL_PRICE_LIST.filter((i) => i.category === sec.category);
            if (items.length === 0) return null;
            const ChapterIcon = sec.icon;

            return (
              <div key={sec.category} className="space-y-6">
                {/* Chapter Heading */}
                <div className="flex items-center justify-between border-b border-[#3E2145] pb-3">
                  <div className="flex items-center gap-3">
                    <ChapterIcon className="w-4 h-4 text-[#D8C5DC]" />
                    <span className="text-xs font-serif text-[#AFA2B3] tracking-widest">
                      {sec.number}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-white font-normal">
                      {sec.title}
                    </h3>
                  </div>
                </div>

                {/* Service Rows */}
                <div className="divide-y divide-[#331737]">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="py-4.5 group transition-colors flex flex-col sm:flex-row sm:items-baseline justify-between gap-3"
                    >
                      {/* Left: Service name, notes, description */}
                      <div className="space-y-1 sm:max-w-[65%]">
                        <div className="flex items-baseline gap-2">
                          <h4 className="font-serif text-base sm:text-lg text-white font-normal group-hover:text-[#E8DCED] transition-colors">
                            {item.name}
                          </h4>
                        </div>
                        <p className="text-xs text-[#AFA2B3] leading-relaxed">
                          {item.description}
                        </p>
                        {item.duration && (
                          <span className="text-[11px] text-[#C4B5C8]/80 block pt-0.5">
                            Estimated time: ~{item.duration}
                          </span>
                        )}
                      </div>

                      {/* Right: Prices & Direct Actions */}
                      <div className="sm:text-right space-y-1.5 shrink-0">
                        {/* Salon vs Home Service price presentation */}
                        <div className="space-y-0.5">
                          <div className="text-base sm:text-lg font-serif font-medium text-white">
                            {formatNaira(item.salonPrice)}
                            <span className="text-[11px] font-sans text-[#C4B5C8] ml-1.5 font-normal">
                              salon
                            </span>
                          </div>

                          {/* Home service rate if available */}
                          {item.homePrice ? (
                            <div className="text-xs text-[#D8C5DC]">
                              {formatNaira(item.homePrice)}{' '}
                              <span className="text-[10px] text-[#AFA2B3]">home service</span>
                            </div>
                          ) : null}

                          {/* Generator / Electricity rates if applicable */}
                          {item.genPrice && (
                            <div className="text-[11px] text-[#AFA2B3]">
                              <span>Gen: {formatNaira(item.genPrice)}</span>
                              <span className="mx-1">·</span>
                              <span>Elec: {formatNaira(item.electricityPrice || item.salonPrice)}</span>
                            </div>
                          )}
                        </div>

                        {/* Text Actions */}
                        <div className="flex items-center sm:justify-end gap-3 pt-1">
                          <button
                            onClick={() => onOpenBooking(item.name)}
                            className="text-[11px] uppercase tracking-wider text-white hover:text-[#D8C5DC] underline underline-offset-4 cursor-pointer"
                          >
                            Book
                          </button>
                          <span className="text-[#3E2145]">/</span>
                          <a
                            href={getWhatsAppLink(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] uppercase tracking-wider text-[#AFA2B3] hover:text-[#25D366] inline-flex items-center gap-1 cursor-pointer transition-colors"
                            title="Chat on WhatsApp"
                          >
                            <span>WhatsApp</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Editorial Salon Policies Footnote */}
        <div className="mt-16 pt-10 border-t border-[#3E2145] grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-[#C4B5C8]">
          <div className="space-y-2">
            <h5 className="font-serif text-sm text-white font-medium">Power Continuity</h5>
            <p className="leading-relaxed text-[#AFA2B3]">
              Thermal heat treatments (hair drying, wig curling & press) feature dual rates. Our studio generator runs whenever public power is interrupted.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-serif text-sm text-white font-medium">Home Service Appointments</h5>
            <p className="leading-relaxed text-[#AFA2B3]">
              Home service is available across Uyo and surrounding Akwa Ibom areas. Travel rates cover transport and dedicated one-on-one time.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-serif text-sm text-white font-medium">Bridal & Special Events</h5>
            <p className="leading-relaxed text-[#AFA2B3]">
              For entire bridal parties, interstate travel to Calabar, Port Harcourt, or Lagos, contact Comfort directly via WhatsApp for a tailored invoice.
            </p>
          </div>
        </div>

        {/* Direct Action Strip */}
        <div className="mt-12 p-6 sm:p-8 rounded-xl bg-[#1C0D20] border border-[#3E2145] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h4 className="font-serif text-xl text-white">
              Ready to schedule your hair appointment?
            </h4>
            <p className="text-xs sm:text-sm text-[#AFA2B3] mt-1">
              Select any style above or send your custom inspiration photo directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onOpenBooking()}
              className="bg-white hover:bg-[#FAF7F3] text-[#241228] text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-full transition-colors cursor-pointer"
            >
              Book An Appointment
            </button>
            <a
              href="https://wa.me/2347083039399?text=Hello%20Compremier's%20Touch,%20I%20would%20like%20to%20enquire%20about%20booking%20a%20hair%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20b858] text-white text-xs font-semibold tracking-wider uppercase px-5 py-3 rounded-full transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>Chat With Comfort</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
