import React from 'react';
import { PageId } from '../types';
import { BUSINESS_INFO, IMAGES, localShot } from '../data/brandData';
import { BrandCheckIcon } from '../components/Icons';
import { motion } from 'motion/react';
import { Reveal } from '../components/motion/Reveal';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenBooking }) => {
  const mapsEmbedUrl = `https://www.google.com/maps-q=${encodeURIComponent(BUSINESS_INFO.address)}&output=embed`;
  return (
    <div className="w-full">
      {/* ============================================================ */}
      {/* ACT 1: FOUNDER STORY & PHILOSOPHY — WARM ROSEWATER (#F6EFF4) */}
      {/* ============================================================ */}
      <section className="w-full bg-[#F6EFF4] pt-32 sm:pt-36 pb-16 lg:pb-24 border-b border-[#E8DCE5]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-center">
            {/* Left Text */}
            <Reveal className="md:col-span-6 lg:col-span-6 space-y-6 text-left">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#3D1E43] font-bold block">
                ABOUT COMPREMIER'S TOUCH · UYO
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] text-[#211B22] font-normal leading-tight">
                The Hands Behind The Touch.
              </h1>

              <p className="font-serif text-xl sm:text-2xl text-[#3D1E43] italic font-normal leading-relaxed">
                "At Compremier's Touch, we believe your hair should be more than styled. It should feel like you."
              </p>

              <p className="text-base sm:text-lg text-[#635A65] leading-relaxed">
                Compremier's Touch is a beauty studio in Uyo founded by Comfort Obot, a hair artist known for neat work, careful finishing, and a warm client experience. We serve women who want hair that looks beautiful, feels comfortable, and fits their everyday life or special occasion.
              </p>
            </Reveal>

            {/* Right Portrait */}
            <div className="md:col-span-6 lg:col-span-6">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }} className="overflow-hidden rounded-2xl aspect-4/5 shadow-[0_20px_50px_-10px_rgba(61,30,67,0.12)] border border-[#E3D3E0] bg-white">
                  <img
                    src={localShot('ceo.jpg') ?? IMAGES.founderPortrait}
                    alt="Comfort Obot, Founder & CEO of Compremier's Touch"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
                    loading="eager"
                  />
                </motion.div>
                <div className="mt-4 flex items-center justify-between px-1">
                  <div>
                    <p className="font-serif text-lg font-bold text-[#211B22] leading-tight">Comfort Obot</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#3D1E43] font-semibold">Founder &amp; CEO · Compremier's Touch</p>
                  </div>
                  <span className="text-xs text-[#716A72] font-medium">Uyo, Akwa Ibom</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* ACT 2: STUDIO CORE VALUES & STANDARDS — WARM ALABASTER (#FAF7F3) */}
      {/* ============================================================ */}
      <section className="w-full bg-[#FAF7F3] py-20 lg:py-28 border-b border-[#E8E1D9]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-left max-w-2xl mb-16 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#3D1E43] font-bold block">
              FOUR GUIDING PILLARS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#211B22] font-normal leading-tight">
              Our Craft Values
            </h2>
            <p className="text-sm sm:text-base text-[#716A72] leading-relaxed">
              Every appointment is guided by care, patience, and attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                        <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E8E1D9] text-left space-y-4 shadow-[0_4px_20px_-4px_rgba(61,30,67,0.04)]">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block">PILLAR 01</span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#211B22] font-normal">Care for Your Hair</h3>
              <p className="text-sm sm:text-base text-[#716A72] leading-relaxed">We style with your hair's health and comfort in mind, not just the final look.</p>
            </div>
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E8E1D9] text-left space-y-4 shadow-[0_4px_20px_-4px_rgba(61,30,67,0.04)]">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block">PILLAR 02</span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#211B22] font-normal">Neat, Beautiful Finishing</h3>
              <p className="text-sm sm:text-base text-[#716A72] leading-relaxed">Clean parts, smooth finishing, and styles made to look polished.</p>
            </div>
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E8E1D9] text-left space-y-4 shadow-[0_4px_20px_-4px_rgba(61,30,67,0.04)]">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block">PILLAR 03</span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#211B22] font-normal">A Personal Experience</h3>
              <p className="text-sm sm:text-base text-[#716A72] leading-relaxed">We listen, we guide you, and we help you choose what works for you.</p>
            </div>
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E8E1D9] text-left space-y-4 shadow-[0_4px_20px_-4px_rgba(61,30,67,0.04)]">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block">PILLAR 04</span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#211B22] font-normal">Beauty That Fits You</h3>
              <p className="text-sm sm:text-base text-[#716A72] leading-relaxed">Whether it is a bridal look, braids, or a simple refresh, we want you to leave feeling confident.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CLOSING CTA                                                 */}
      {/* ============================================================ */}
      <section className="w-full bg-[#F4EFEA] py-20 lg:py-24 text-center">
        <div className="max-w-2xl mx-auto px-5 sm:px-8 space-y-5">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#3D1E43] font-bold block">
            READY WHEN YOU ARE
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#211B22] font-normal leading-tight">
            Let's Create a Look You Love.
          </h3>
          <p className="text-sm sm:text-base text-[#615963] leading-relaxed max-w-lg mx-auto">
            Book your appointment or send a message on WhatsApp to get started.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenBooking}
              className="bg-[#3D1E43] hover:bg-[#2d1431] text-white text-xs font-semibold uppercase tracking-wider px-8 py-4 rounded-full transition-colors cursor-pointer shadow-sm"
            >
              Book Appointment
            </button>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent hover:bg-white text-[#211B22] border border-[#DDD3C9] text-xs font-semibold uppercase tracking-wider px-6 py-4 rounded-full transition-colors cursor-pointer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
