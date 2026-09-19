import React from 'react';
import { PageId } from '../types';
import { BUSINESS_INFO, IMAGES } from '../data/brandData';
import { CheckCircle2, ArrowRight, Sparkles, MapPin, Zap, Coffee, Phone, MessageSquare } from 'lucide-react';
import { ReplaceableImage } from '../components/ReplaceableImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <div className="w-full">
      {/* ============================================================ */}
      {/* ACT 1: FOUNDER STORY & PHILOSOPHY — WARM ROSEWATER (#F6EFF4) */}
      {/* ============================================================ */}
      <section className="w-full bg-[#F6EFF4] pt-32 sm:pt-36 pb-16 lg:pb-24 border-b border-[#E8DCE5]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-center">
            {/* Left Text */}
            <div className="md:col-span-6 lg:col-span-6 space-y-6 text-left">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#3D1E43] font-bold block">
                ABOUT COMPREMIER'S TOUCH · UYO
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] text-[#211B22] font-normal leading-tight">
                The Hands Behind The Touch.
              </h1>

              <p className="font-serif text-xl sm:text-2xl text-[#3D1E43] italic font-normal leading-relaxed">
                "We built Compremier's Touch around a quiet standard: great hair should never be rushed, and it should always feel deeply personal. Hair, treated as craft."
              </p>

              <p className="text-base sm:text-lg text-[#635A65] leading-relaxed">
                In an era where many salons prioritize fast seat turnover over hair longevity, Compremier's Touch was founded on 6 Effiong Ukpong Street on a single standard: hair gets the time it needs, and the work is finished properly.
              </p>

              <div className="p-6 rounded-2xl bg-white/80 backdrop-blur-xs border border-[#E3D3E0] text-xs sm:text-sm text-[#635A65] space-y-2.5">
                <p className="font-semibold text-[#211B22] uppercase tracking-wider text-[11px]">
                  Artisan Profile & Background
                </p>
                <p className="leading-relaxed">
                  Led by Comfort, master braider and wig stylist, the studio holds a 4.8★ rating across verified Google reviews in Uyo, Akwa Ibom State. From calm morning bridal suites to hand-ventilated wigs shipped nationwide, every session is finished with even symmetry and scalp health in mind.
                </p>
              </div>
            </div>

            {/* Right Portrait */}
            <div className="md:col-span-6 lg:col-span-6">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="overflow-hidden rounded-2xl aspect-4/5 shadow-[0_20px_50px_-10px_rgba(61,30,67,0.12)] border border-[#E3D3E0] bg-white">
                  <ReplaceableImage
                    imageKey="about_founder_portrait"
                    defaultSrc={IMAGES.founderPortrait}
                    badgeLabel="Founder Portrait"
                    alt="Comfort, Founder & Lead Stylist of Compremier's Touch"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-[#716A72] px-1 font-medium">
                  <span className="text-[#211B22]">Comfort · Lead Hair Stylist</span>
                  <span>Uyo, Akwa Ibom</span>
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
              Every appointment adheres to four non-negotiable principles that protect your edges, your scalp, and your peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* Pillar 1: Our Philosophy */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E8E1D9] text-left space-y-4 shadow-[0_4px_20px_-4px_rgba(61,30,67,0.04)]">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block">
                PILLAR 01
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#211B22] font-normal">
                Heritage & Dignity
              </h3>
              <p className="text-sm sm:text-base text-[#716A72] leading-relaxed">
                Your hair is both cultural heritage and high art. It shouldn't be pulled under painful scalp tension or rushed against the clock — it should be handled with the respect living hair and personal expression carry.
              </p>
            </div>

            {/* Pillar 2: Our Craft */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E8E1D9] text-left space-y-4 shadow-[0_4px_20px_-4px_rgba(61,30,67,0.04)]">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block">
                PILLAR 02
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#211B22] font-normal">
                Clean Scalp Geometry
              </h3>
              <p className="text-sm sm:text-base text-[#716A72] leading-relaxed">
                Specializing in feed-in knotless braids, bridal updos, wig reconstructions, and organic loc maintenance, our techniques emphasize razor-sharp partings, balanced weight distribution, and styles that hold their shape.
              </p>
            </div>

            {/* Pillar 3: Our Approach */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E8E1D9] text-left space-y-4 shadow-[0_4px_20px_-4px_rgba(61,30,67,0.04)]">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block">
                PILLAR 03
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#211B22] font-normal">
                Personalized Consultation
              </h3>
              <p className="text-sm sm:text-base text-[#716A72] leading-relaxed">
                We listen first. Before parting a single braid or revamping a single lace, we ask about your routine, your upcoming event, and your scalp sensitivity. Every appointment is custom-matched to your face and lifestyle.
              </p>
            </div>

            {/* Pillar 4: What Clients Can Expect */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E8E1D9] text-left space-y-4 shadow-[0_4px_20px_-4px_rgba(61,30,67,0.04)]">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block">
                PILLAR 04
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#211B22] font-normal">
                What You Can Expect
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#716A72]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3D1E43] shrink-0 mt-0.5" />
                  <span>A peaceful, uncrowded, private appointment environment.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3D1E43] shrink-0 mt-0.5" />
                  <span>Gentle, zero-headache tension that protects your hairline.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3D1E43] shrink-0 mt-0.5" />
                  <span>Honest styling advice and tailored at-home care instructions.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* ACT 3: THE UYO STUDIO SANCTUARY — DEEP ROYAL CASSIS (#241228) */}
      {/* ============================================================ */}
      <section className="w-full bg-[#241228] text-white py-20 lg:py-28 border-b border-[#3A1D3F] relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-center">
            {/* Left Narrative */}
            <div className="md:col-span-6 lg:col-span-6 space-y-6 text-left">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#D8C5DC] font-semibold block">
                THE PHYSICAL EXPERIENCE
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
                The Studio on Effiong Ukpong St.
              </h2>

              <p className="text-sm sm:text-base text-[#C4B5C8] leading-relaxed">
                Step into our private studio in Uyo and the noise of the day stops. There are no competing loudspeakers or overcrowded waiting benches. You receive one-on-one focus from start to finish.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs text-[#D8C5DC]">
                <div className="p-4 rounded-xl bg-[#1C0D20] border border-[#3E2145] space-y-1.5">
                  <span className="font-serif text-sm font-semibold text-white block">Power Guarantee</span>
                  <p className="text-[#AFA2B3]">Dedicated standby generator guarantees unbroken appointments.</p>
                </div>

                <div className="p-4 rounded-xl bg-[#1C0D20] border border-[#3E2145] space-y-1.5">
                  <span className="font-serif text-sm font-semibold text-white block">Private Suite</span>
                  <p className="text-[#AFA2B3]">One-on-one chair booking for maximum discretion and calm.</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenBooking}
                  className="bg-white hover:bg-[#FAF7F3] text-[#241228] text-xs font-semibold uppercase tracking-wider px-8 py-4 rounded-full transition-colors cursor-pointer shadow-sm"
                >
                  Reserve Your Chair
                </button>
              </div>
            </div>

            {/* Right Still-Life Atmosphere */}
            <div className="md:col-span-6 lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden aspect-4/3 border border-[#3E2145] shadow-2xl">
                <ReplaceableImage
                  imageKey="about_studio_atmosphere"
                  defaultSrc={IMAGES.studioAtmosphere}
                  badgeLabel="Studio Atmosphere"
                  alt="Compremier's Touch Studio Ambience"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6 text-white text-left pointer-events-none">
                  <div className="space-y-1">
                    <p className="font-serif text-lg font-medium text-white">Effiong Ukpong St, Uyo</p>
                    <p className="text-xs text-white/80">Akwa Ibom State, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* ACT 4: BRIDAL HONORS & FINAL PROMPT — WARM CASHMERE (#F4EFEA) */}
      {/* ============================================================ */}
      <section className="w-full bg-[#F4EFEA] py-20 lg:py-24 text-center">
        <div className="max-w-2xl mx-auto px-5 sm:px-8 space-y-5">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#3D1E43] font-bold block">
            READY TO BOOK YOUR LOOK?
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#211B22] font-normal leading-tight">
            Experience The Touch Firsthand.
          </h3>
          <p className="text-sm sm:text-base text-[#615963] leading-relaxed max-w-lg mx-auto">
            Book an appointment and see why clients in Uyo, Lagos, and beyond keep coming back to Compremier's Touch.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenBooking}
              className="bg-[#3D1E43] hover:bg-[#2d1431] text-white text-xs font-semibold uppercase tracking-wider px-8 py-4 rounded-full transition-colors cursor-pointer shadow-sm"
            >
              Book An Appointment
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="bg-transparent hover:bg-white text-[#211B22] border border-[#DDD3C9] text-xs font-semibold uppercase tracking-wider px-6 py-4 rounded-full transition-colors cursor-pointer"
            >
              View Full Price Menu
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
