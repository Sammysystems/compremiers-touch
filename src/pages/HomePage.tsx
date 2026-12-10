import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PageId } from '../types';
import { BUSINESS_INFO, IMAGES, localShot, REVIEWS, PROCESS_STEPS } from '../data/brandData';
import { FAQAccordion } from '../components/FAQAccordion';
import { ReplaceableImage } from '../components/ReplaceableImage';
import { Hero10 } from '../components/ui/hero-10';
import { WorkCarousel, type WorkSlide } from '../components/ui/work-carousel';
import { CraftCarousel, type CraftSlide } from '../components/ui/craft-carousel';
import { Star, ArrowRight, MapPin, Phone } from 'lucide-react';
import { Reveal } from '../components/motion/Reveal';
import {
  CombIcon,
  TiaraIcon,
  WigIcon,
  MirrorIcon,
  WhatsAppIcon,
  GoogleGIcon,
} from '../components/Icons';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceName?: string) => void;
}

// Brand craft shots in src/assets/craft/ (craft-bridal.jpg, craft-braids.jpg,
// craft-wigs.jpg, craft-locs.jpg) win over the stock Unsplash fallback.
const localCraftShots = import.meta.glob('/src/assets/craft/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function pickLocalCraft(id: string): string | undefined {
  const wanted = `craft-${id}.jpg`.toLowerCase();
  const hit = Object.keys(localCraftShots).find(
    (path) => path.split('/').pop()?.toLowerCase() === wanted
  );
  return hit ? (localCraftShots[hit] as string) : undefined;
}

// Brand work shots in src/assets/work/ (work-3.jpg … work-6.jpg; work-1/work-2
// slot in later) win over the stock Unsplash fallback in the Work carousel.
const localWorkShots = import.meta.glob('/src/assets/work/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function pickLocalWork(n: number): string | undefined {
  const wanted = `work-${n}.jpg`.toLowerCase();
  const hit = Object.keys(localWorkShots).find(
    (path) => path.split('/').pop()?.toLowerCase() === wanted
  );
  return hit ? (localWorkShots[hit] as string) : undefined;
}

// Revert to the previous full-bleed editorial hero by flipping this flag.
const USE_NEW_HERO = true;

// Framer Motion Stagger Variants
const staggerContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const cardFadeInVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// Curated 4 Craft Arched Cards
const CRAFT_SERVICES = [
  {
    id: 'bridal',
    title: 'Bridal Artistry',
    price: '₦50,000',
    description: 'Bridal styling, trials, and finishing that holds up through the day.',
    image: pickLocalCraft('bridal') ?? IMAGES.bridalPrimary,
    imageKey: 'craft-bridal',
    bookingService: 'Bespoke Bridal Hair Styling',
    btnLabel: 'Book Bridal',
  },
  {
    id: 'braids',
    title: 'Knotless Braids',
    price: 'from ₦8,000',
    description: 'Neat knotless braids, twists, and cornrows made to sit well and last.',
    image: pickLocalCraft('braids') ?? IMAGES.braidsPrimary,
    imageKey: 'craft-braids',
    bookingService: 'Knotless Braids',
    btnLabel: 'Book Braids',
  },
  {
    id: 'wigs',
    title: 'Wig Revamp',
    price: '₦8,000',
    description: 'Wash, treat, restyle, and get your wig looking good again.',
    image: pickLocalCraft('wigs') ?? IMAGES.wigSilkMelt,
    imageKey: 'craft-wigs',
    bookingService: 'Wig Revamp & Restoration',
    btnLabel: 'Book Revamp',
  },
  {
    id: 'locs',
    title: 'Locs',
    price: '₦20,000',
    description: 'Starter locs, retwists, and neat loc styling with scalp care in mind.',
    image: pickLocalCraft('locs') ?? IMAGES.locsPrimary,
    imageKey: 'craft-locs',
    bookingService: 'Beginners Locs (Starter Locs)',
    btnLabel: 'Start Locs',
  },
];

// The Work section (portfolio): main slide + thumbnail strip carousel
const WORK_SLIDES: WorkSlide[] = [
  {
    id: 'work-bridal',
    title: 'Regal Ceremony Hair',
    tag: 'Signature Bridal',
    image: pickLocalWork(3) ?? IMAGES.bridalSecondary,
    imageKey: 'home_portfolio_dominant',
  },
  {
    id: 'work-braids',
    title: 'Fine-Grid Knotless Braids',
    tag: 'Knotless Parting',
    image: pickLocalWork(4) ?? IMAGES.braidsKnotless,
    imageKey: 'home_portfolio_braids',
  },
  {
    id: 'work-wig',
    title: 'Restored Lace Frontal Wig',
    tag: 'Wig Restored',
    image: pickLocalWork(5) ?? IMAGES.wigAfter,
    imageKey: 'home_portfolio_wig',
  },
  {
    id: 'work-locs',
    title: 'Organic Loc Maintenance',
    tag: 'Loc Care',
    image: pickLocalWork(6) ?? IMAGES.locsDetailed,
    imageKey: 'home_portfolio_locs',
  },
  {
    id: 'work-showcase-1',
    title: 'Compremier Work Showcase',
    tag: 'Studio Craft',
    image: pickLocalWork(7) ?? IMAGES.salonCraft,
    imageKey: 'home_portfolio_extra_1',
  },
  {
    id: 'work-showcase-2',
    title: 'Compremier Work Showcase',
    tag: 'Studio Craft',
    image: pickLocalWork(8) ?? IMAGES.studioAtmosphere,
    imageKey: 'home_portfolio_extra_2',
  },
];

// The Our Craft section (four core services): one arched card slide at a time
const CRAFT_SLIDES: CraftSlide[] = CRAFT_SERVICES.map((craft) => ({
  id: craft.id,
  title: craft.title,
  description: craft.description,
  image: craft.image,
  imageKey: craft.imageKey,
  bookingService: craft.bookingService,
  ctaLabel: craft.btnLabel,
}));

// Trust Pillars
const TRUST_VALUES = [
  {
    id: 'care',
    icon: CombIcon,
    title: 'Personalized Care',
    description: 'Consultation, honest advice, and aftercare instructions are built into every appointment.',
    border: 'sm:border-r border-[#E6E0E6] sm:pr-6',
  },
  {
    id: 'bridal',
    icon: TiaraIcon,
    title: 'Bridal & Event Styling',
    description: 'Bridal trials before the date, secure veil & tiara placement, all-day touch-ups.',
    border: 'lg:border-r border-[#E6E0E6] lg:pr-6',
  },
  {
    id: 'wigs',
    icon: WigIcon,
    title: 'Wig Revamp & Restoration',
    description: 'Careful restoration, styling and custom installation.',
    border: 'sm:border-r border-[#E6E0E6] sm:pr-6',
  },
  {
    id: 'studio',
    icon: MirrorIcon,
    title: 'Calm, One-on-One Care',
    description: 'One client at a time, steady power, and a calm space where your appointment gets full attention.',
    border: '',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ 
  onNavigate, 
  onOpenBooking
}) => {
  const [wigViewMode, setWigViewMode] = useState<'after' | 'before'>('after');

  return (
    <div className="w-full">
      {USE_NEW_HERO ? (
        <Hero10
          title="Your Hair."
          highlight="Your Signature."
          description="At Compremier's Touch, we give you a look that's yours alone, a signature no one else can copy, and the confidence to let it speak first."
          servicesLine="Bridal Hair | Knotless Braids | Wig Restoration | Locs"
          socialProof={{
            rating: '4.8 / 5 on Google',
            count: '50+ Reviews',
            note: 'Verified reviews from Uyo & Lagos',
          }}
          primaryCta={{ label: 'Book Your Signature', onClick: () => onOpenBooking() }}
          secondaryCta={{ label: 'View Services & Rates', onClick: () => onNavigate('services') }}
          images={[IMAGES.bridalPrimary, IMAGES.braidsPrimary, IMAGES.locsPrimary]}
        />
      ) : (
      // LEGACY FULL-BLEED EDITORIAL HERO - KEPT INTACT FOR ONE-FLAG REVERT
      <section id="hero-section" className="relative w-full min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden bg-[#180A1C] text-white">
        {/* Background Layer: Single Full-Bleed Editorial Portrait */}
        <div className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden">
          <ReplaceableImage
            imageKey="home_hero_image"
            defaultSrc={localShot('hero-1.jpg') ?? "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=95"}
            badgeLabel="Hero Portrait"
            containerClassName="w-full h-full"
            className="w-full h-full object-cover object-[58%_center] lg:object-[62%_center] animate-hero-scale"
            alt="Editorial bridal hair styled by Compremier's Touch"
          />

          {/* Plum legibility gradient: heavy left -> clean right on desktop; full dim backdrop on mobile */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#180A1C] via-[#180A1C]/72 to-[#180A1C]/45 md:via-[#180A1C]/80 lg:via-[#180A1C]/82 lg:to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#180A1C] via-transparent to-[#180A1C]/55 pointer-events-none" />
          <div className="absolute inset-0 hidden lg:block bg-gradient-to-b from-[#180A1C]/55 via-transparent to-[#180A1C]/70 pointer-events-none" />
        </div>

        {/* Foreground: Headline, Subheadline, Buttons & Social Proof */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 w-full py-24 sm:py-28 lg:py-32">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="hero-content md:col-span-11 lg:col-span-7 space-y-6 text-left">
              {/* Eyebrow */}
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0 }}
                className="text-[11px] uppercase tracking-[0.22em] text-[#E5B54F] font-bold block"
              >
                COMPREMIER'S TOUCH | UYO, AKWA IBOM
              </motion.span>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="font-serif text-4xl sm:text-5xl md:text-[54px] lg:text-[64px] leading-[1.05] text-white font-bold tracking-tight"
              >
                Your Hair.<br />
                Your Signature.
              </motion.h1>

              {/* Editorial Divider Line */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="w-12 h-[2px] bg-[#E5B54F] my-4 origin-left"
              />

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="text-base sm:text-lg md:text-[18px] text-white font-medium leading-relaxed max-w-xl"
              >
                At Compremier's Touch, we give you a look that's yours alone, a signature no one else can copy, and the confidence to let it speak first.
              </motion.p>

              {/* Services Line */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.34 }}
                className="text-sm sm:text-base text-[#E5B54F] font-bold tracking-wide"
              >
                Bridal Hair | Knotless Braids | Wig Restoration | Locs
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
              >
                <button
                  id="hero-book-appointment-btn"
                  onClick={() => onOpenBooking()}
                  className="bg-[#E5B54F] hover:bg-[#d6a540] text-[#180A1C] text-xs sm:text-sm font-semibold tracking-wider uppercase px-8 py-4 rounded-full transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl text-center flex items-center justify-center gap-2"
                >
                  <span>Book Your Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="hero-explore-work-btn"
                  onClick={() => onNavigate('services')}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/30 text-xs sm:text-sm font-semibold tracking-wider uppercase px-7 py-4 rounded-full transition-all duration-200 cursor-pointer text-center backdrop-blur-md"
                >
                  View Services &amp; Rates
                </button>
              </motion.div>

              {/* Social Proof Strip */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                className="pt-6 border-t border-white/15 flex items-center gap-3.5 text-xs text-white/80"
              >
                <div className="flex items-center gap-1 text-[#E5B54F] font-medium">
                  <span>★★★★★</span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-[#E5B54F] font-medium">
                    <span className="text-white font-semibold">4.8 / 5 on Google</span>
                    <span className="text-white/70 font-normal">| 50+ Reviews</span>
                  </div>
                  <p className="text-[11px] text-white/70">Trusted by clients in Uyo and beyond</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* ============================================================ */}
      {/* 2. VALUE / TRUST STRIP (4 CLEAN COLUMNS WITH LINE ICONS)     */}
      {/* ============================================================ */}
      <section id="trust-strip-section" className="bg-white border-y border-[#E6E0E6] py-10 sm:py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10"
          >
            {TRUST_VALUES.map((val) => {
              const IconComp = val.icon;
              return (
                <motion.div
                  key={val.id}
                  variants={cardFadeInVariants}
                  className={`space-y-2 text-left group cursor-default p-3 -m-1 sm:p-2 sm:-m-2 rounded-xl transition-all duration-300 hover:bg-[#FAF7F3]/70 ${val.border}`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F3] border border-[#E6E0E6] text-[#3D1E43] transition-all duration-300 group-hover:bg-[#3D1E43] group-hover:text-white group-hover:border-[#3D1E43] group-hover:scale-110">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#211B22] group-hover:text-[#3D1E43] transition-colors">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#716A72] leading-relaxed">
                    {val.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. SERVICES SHOWCASE: 4 ARCHED CARDS (AS IN VISUAL REF)      */}
      {/* ============================================================ */}
      <section id="services-preview-section" className="py-16 sm:py-20 lg:py-28 bg-[#FAF7F3]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-14 items-start">
            {/* Left Header Column */}
            <Reveal className="md:col-span-12 lg:col-span-3 space-y-4 text-left">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block">
                OUR CRAFT
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#211B22] font-normal leading-tight">
                Bridal Hair, Braids, Wigs &amp; Locs.
              </h2>
              <p className="text-sm sm:text-base text-[#716A72] leading-relaxed pt-1">
                From bridal styling to neat braids, wig revamps, and locs. See the full price list and book the one that fits what you need.
              </p>
              <div className="pt-3 sm:pt-4">
                <button
                  id="services-see-all-btn"
                  onClick={() => onNavigate('services')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3D1E43] hover:text-[#211B22] group cursor-pointer bg-white hover:bg-[#FAF7F3] px-5 py-3 rounded-full border border-[#E6E0E6] shadow-2xs hover:shadow-xs transition-all duration-300 min-h-[44px]"
                >
                  <span>View Services &amp; Prices</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
              </div>
            </Reveal>

            {/* Right: Arched Craft Carousel (single slide + dots) */}
            <Reveal delay={0.1} className="md:col-span-12 lg:col-span-9">
              <CraftCarousel
                slides={CRAFT_SLIDES}
                onBook={(serviceName) => onOpenBooking(serviceName)}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. BRAND STORY SPLIT: "MORE THAN A SALON" (FROM VISUAL REF)  */}
      {/* ============================================================ */}
      <section id="brand-story-banner" className="bg-[#241228] text-white">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* Left Solid Colored Block */}
            <div className="md:col-span-6 lg:col-span-6 p-8 sm:p-12 md:p-14 lg:p-20 flex flex-col justify-center text-left space-y-6">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#AFA2B3] font-bold block">
                MORE THAN A SALON
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
                More Than Just a Salon Visit.
              </h2>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-lg">
                Compremier's Touch is a beauty studio in Uyo built around one simple idea: your hair should look beautiful, feel comfortable, and reflect you. Every appointment is personal, from the first hello to the final look in the mirror.
              </p>

              <div className="pt-2">
                <button
                  id="brand-story-approach-btn"
                  onClick={() => onNavigate('about')}
                  className="bg-white text-[#3D1E43] hover:bg-[#FAF7F3] text-xs font-semibold uppercase tracking-wider px-7 py-3.5 rounded-full transition-all cursor-pointer shadow-sm inline-flex items-center gap-2"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Still-Life Studio Atmosphere */}
            <div className="md:col-span-6 lg:col-span-6 relative min-h-[320px] md:min-h-full">
              <ReplaceableImage
                imageKey="home_brand_story"
                defaultSrc={localShot('work-6.jpg') ?? IMAGES.lifestyleStillLife}
                badgeLabel="Brand Story Photo"
                alt="Studio atmosphere still life"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover min-h-[320px] md:min-h-[440px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/10 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. PORTFOLIO MOMENT: "THE WORK"                              */}
      {/* ============================================================ */}
      <section id="portfolio-moment-section" className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 lg:mb-16 text-left">
            <Reveal className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#3D1E43] font-bold block">
                THE WORK
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#211B22] font-normal leading-tight">
                Styles Made to Be Noticed.
              </h2>
            </Reveal>

            <button
              id="portfolio-view-gallery-btn"
              onClick={() => onNavigate('gallery')}
              className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3D1E43] hover:text-[#211B22] cursor-pointer"
            >
              <span>View The Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Work Carousel: main slide + thumbnail strip */}
          <WorkCarousel slides={WORK_SLIDES} />
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. GOOGLE REVIEWS STRIP (INFINITE SEAMLESS LOOP)             */}
      {/* ============================================================ */}
      <section id="reviews-section" className="py-20 lg:py-24 bg-[#FAF7F3] border-y border-[#E6E0E6] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-left">
            <Reveal>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#211B22]">
                  4.8 / 5 Rating
                </span>
                <span className="text-xs text-[#716A72]">
                  | 50+ Google Reviews
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#211B22] font-normal">
                What Clients Say
              </h2>
            </Reveal>

            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="text-xs uppercase tracking-wider text-[#716A72] hidden md:flex items-center gap-1.5 font-medium bg-white px-3 py-1.5 rounded-full border border-[#E6E0E6]">
                <GoogleGIcon className="w-4 h-4" />
                <span>Verified Google Reviews</span>
              </div>
            </div>
          </div>
        </div>

        {/* Seamless Infinite Looping Marquee Ribbon */}
        <div className="relative w-full overflow-hidden">
          {/* Subtle Left Fog Mask */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#FAF7F3] via-[#FAF7F3]/80 to-transparent z-10 pointer-events-none" />
          
          {/* Subtle Right Fog Mask */}
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#FAF7F3] via-[#FAF7F3]/80 to-transparent z-10 pointer-events-none" />

          {/* Scrolling Ribbon with Hover-to-Pause */}
          <div
            id="reviews-marquee-track"
            className="flex items-stretch gap-6 py-4 px-4 will-change-transform animate-marquee-ltr pause-marquee-hover"
          >
            {[...REVIEWS, ...REVIEWS].map((review, index) => (
              <div
                key={`${review.id}-${index}`}
                className="w-[310px] sm:w-[370px] shrink-0 bg-white rounded-2xl p-6 sm:p-7 border border-[#E6E0E6] shadow-xs text-left flex flex-col justify-between hover:border-[#3D1E43]/60 hover:-translate-y-2 hover:shadow-[0_20px_40px_-12px_rgba(61,30,67,0.14)] transition-all duration-300 group/card cursor-default select-none"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-400 group-hover/card:scale-105 transition-transform duration-300 origin-left">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-[#716A72] bg-[#FAF7F3] px-2.5 py-0.5 rounded-full border border-[#E6E0E6] group-hover/card:border-[#3D1E43]/30 transition-colors">
                      Google Review
                    </span>
                  </div>

                  <p className="font-serif text-base text-[#211B22] italic leading-relaxed mb-6 group-hover/card:text-[#3D1E43] transition-colors">
                    "{review.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6E0E6] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-[#211B22] truncate">
                      - {review.reviewerName}
                    </p>
                    <p className="text-xs text-[#716A72] truncate">{review.location}</p>
                  </div>
                  <span className="text-[11px] text-[#3D1E43] font-medium bg-[#FAF7F3] px-2.5 py-1 rounded-full shrink-0 group-hover/card:bg-[#3D1E43] group-hover/card:text-white transition-colors duration-300">
                    {review.serviceMentioned}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. FREQUENTLY ASKED QUESTIONS (EDITORIAL ACCORDION)          */}
      {/* ============================================================ */}
      <FAQAccordion onOpenBooking={onOpenBooking} />

      {/* ============================================================ */}
      {/* 8. STUDIO / BOOKING MOMENT (MODELED FROM VISUAL REFERENCE)   */}
      {/* ============================================================ */}
      <section id="studio-booking-moment" className="py-20 lg:py-28 bg-white relative overflow-hidden">
        {/* Ornament Divider Accent */}
        <div className="absolute right-6 top-10 hidden lg:flex items-center gap-3 opacity-70 pointer-events-none">
          <span className="w-10 h-px bg-[#E5B54F]" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#E5B54F]" />
          <span className="w-10 h-px bg-[#E5B54F]" />
        </div>

        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-center">
            {/* Left Arched Studio Image */}
            <div className="md:col-span-6 lg:col-span-6">
              <div className="overflow-hidden rounded-[36px] aspect-4/3 shadow-sm border border-[#E6E0E6] group">
                <ReplaceableImage
                  imageKey="home_studio_interior"
                  defaultSrc={localShot('flyer.jpg') ?? IMAGES.salonInteriorArch}
                  badgeLabel="Studio Interior Photo"
                  alt="Compremier's Touch Studio Interior"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Booking Call-To-Action */}
            <div className="md:col-span-6 lg:col-span-6 space-y-6 text-left">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#211B22] font-normal leading-tight">
                Ready for Your Next Look?
              </h2>

              <p className="text-base sm:text-lg text-[#716A72] leading-relaxed max-w-lg">
                Book an appointment, ask a question, or send your style idea on WhatsApp.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  id="studio-book-appointment-btn"
                  onClick={() => onOpenBooking()}
                  className="bg-[#3D1E43] hover:bg-[#2d1431] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase px-8 py-4 rounded-full transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-0.5 hover:border-[#E5B54F]/70 border border-transparent text-center flex items-center justify-center gap-2 group"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-transparent hover:bg-[#FAF7F3] text-[#211B22] hover:text-[#25D366] border border-[#E6E0E6] hover:border-[#25D366]/60 text-xs sm:text-sm font-semibold tracking-wider uppercase px-7 py-4 rounded-full transition-all duration-300 cursor-pointer text-center inline-flex items-center justify-center gap-2 hover:-translate-y-0.5 shadow-2xs group"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:scale-115 transition-transform" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs text-[#716A72]">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#3D1E43]" />
                  <a href={BUSINESS_INFO.phoneTel} className="font-medium text-[#211B22] hover:underline">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
                <span className="hidden sm:inline text-[#E6E0E6]">|</span>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#3D1E43]" />
                  <span>{BUSINESS_INFO.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
