import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId, GalleryItem } from '../types';
import { X, ZoomIn } from 'lucide-react';
import { WhatsAppIcon } from '../components/Icons';
import { Reveal } from '../components/motion/Reveal';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceName?: string) => void;
}

// Framer Motion Staggered Variants for Gallery
const galleryContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
};

const galleryItemVariants = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// Brand photography sources: the 14 dedicated gallery shots (src/assets/gallery/)
// plus the 6 work-carousel shots (src/assets/work/) — 20 unique images, none repeated.
const galleryShots = import.meta.glob('/src/assets/gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const workShots = import.meta.glob('/src/assets/work/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function buildGalleryItems(): GalleryItem[] {
  const paths = [...Object.keys(galleryShots), ...Object.keys(workShots)].sort();
  return paths.map((path, index) => ({
    id: `gallery-img-${index + 1}`,
    title: 'Compremier\'s Touch signature hair styling',
    category: 'braids',
    categoryLabel: 'Studio Artistry',
    imageUrl: galleryShots[path] ?? workShots[path] ?? '',
    description: 'Bespoke styling crafted at Compremier\'s Touch, Uyo, Akwa Ibom.',
    aspectRatio: (['tall', 'wide', 'square'] as const)[index % 3],
  }));
}

// Fisher–Yates shuffle — a fresh random order on every page load, so a refresh
// always rearranges the grid.
function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenBooking }) => {
  const [galleryItems] = useState<GalleryItem[]>(() => shuffle(buildGalleryItems()));
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <div className="w-full">
      {/* ============================================================ */}
      {/* 1. GALLERY HERO HEADER: WARM CASHMERE LINEN (#F4EFEA)        */}
      {/* ============================================================ */}
      <section className="w-full bg-[#F4EFEA] pt-32 sm:pt-36 pb-16 sm:pb-20 border-b border-[#E4DCD3] relative">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 text-left">
          <Reveal className="max-w-3xl space-y-4">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#3D1E43] font-bold block">
            THE STUDIO GALLERY · CRAFT ARCHIVE
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] text-[#211B22] font-bold leading-tight">
            Don't Take Our Word For It.
          </h1>
          <p className="text-base sm:text-lg text-[#615963] leading-relaxed font-medium max-w-3xl">
            Real work from real appointments, bridal looks, braids, wigs and locs finished in our Uyo studio and destination bridal suites. Judge the line in the photos, then book yours.
          </p>
        </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. THE GALLERY MOSAIC GRID: SOFT ALABASTER / PORCELAIN       */}
      {/* ============================================================ */}
      <section className="w-full bg-[#FBF9F6] py-14 sm:py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div
            variants={galleryContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8"
          >
            {galleryItems.map((item) => (
              <motion.div
                key={item.id}
                variants={galleryItemVariants}
                id={`gallery-card-${item.id}`}
                onClick={() => setSelectedItem(item)}
                className="relative overflow-hidden rounded-2xl border border-[#E7DFC5]/50 bg-white group cursor-pointer shadow-[0_4px_20px_-4px_rgba(61,30,67,0.06)] hover:shadow-[0_20px_35px_-10px_rgba(61,30,67,0.18)] hover:-translate-y-1.5 hover:border-[#3D1E43]/40 transition-all duration-500 ease-out flex flex-col"
              >
                <div className="overflow-hidden relative bg-[#FAF7F3] aspect-square flex items-center justify-center">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="gallery-photo w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>

                {/* Minimal Hover Affordance — photo stays clean, no labels */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="p-3 rounded-full bg-white/20 backdrop-blur-xs text-white scale-90 group-hover:scale-100 transition-transform duration-300 hidden sm:flex">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. CLIENT TRANSFORMATIONS & BOOKING BANNER: DEEP PLUM (#241228) */}
      {/* ============================================================ */}
      <section className="w-full bg-[#241228] text-white py-20 lg:py-24 border-t border-[#3A1D3F]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D8C5DC] font-semibold block">
              CUSTOM INSPIRATION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
              Have A Specific Style In Mind?
            </h2>
            <p className="text-sm sm:text-base text-[#C4B5C8] font-normal leading-relaxed max-w-xl mx-auto">
              You are welcome to bring personal Pinterest references or Instagram photos. During your private consultation, Comfort tailors the technique to your hair density and face profile.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => onOpenBooking()}
                className="bg-white hover:bg-[#FAF7F3] text-[#241228] text-xs font-semibold uppercase tracking-wider px-8 py-4 rounded-full transition-colors cursor-pointer shadow-sm"
              >
                Book Your Appointment
              </button>
              <a
                href="https://wa.me/2347083039399?text=Hello%20Compremier's%20Touch,%20I%20have%20an%20inspiration%20photo%20I'd%20like%20to%20send%20for%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20b858] text-white text-xs font-semibold tracking-wider uppercase px-6 py-4 rounded-full transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send Reference on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            id="gallery-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-start sm:items-center justify-center p-4 sm:p-8 overflow-y-auto"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative max-w-4xl w-full bg-[#FAF7F3] rounded-2xl overflow-hidden border border-[#E6E0E6] shadow-2xl flex flex-col md:flex-row my-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2.5 rounded-full bg-white/85 hover:bg-white text-[#211B22] transition-colors cursor-pointer hover:scale-105"
                  aria-label="Close image preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="md:w-3/5 bg-[#140a17] flex items-center justify-center max-h-[70vh] md:max-h-[80vh] overflow-hidden p-4">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  className="gallery-photo max-w-full max-h-[65vh] object-contain rounded-lg shadow-md"
                />
              </div>

              <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-center text-left">
                <div className="pt-4 sm:pt-0 space-y-2">
                  <button
                    onClick={() => {
                      setSelectedItem(null);
                      onOpenBooking();
                    }}
                    className="w-full bg-[#3D1E43] text-white py-3.5 rounded-full text-xs uppercase tracking-wider font-semibold text-center hover:bg-[#2d1431] transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5"
                  >
                    Book This Look
                  </button>
                  <p className="text-[11px] text-center text-[#716A72]">
                    Mention this reference during appointment booking
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};