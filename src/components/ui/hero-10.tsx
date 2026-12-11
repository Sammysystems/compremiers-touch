import * as React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import Balancer from 'react-wrap-balancer';
import { Star, ArrowRight } from 'lucide-react';
import { Cta } from './hero-10-utils/cta';
import { Magnetic } from '../motion/Magnetic';
import { LUX, DUR } from '../../lib/motion';

// Brand hero shots live in src/assets/hero/ (e.g. hero-1.jpg, hero-2.jpg, hero-3.jpg).
// When those files exist they win; otherwise the verified Unsplash fallback shows.
const localHeroShots = import.meta.glob('/src/assets/hero/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function pickLocal(file: string | undefined): string | undefined {
  if (!file) return undefined;
  const hit = Object.keys(localHeroShots).find(
    (path) => path.split('/').pop()?.toLowerCase() === file.toLowerCase()
  );
  return hit ? (localHeroShots[hit] as string) : undefined;
}

export interface Hero10Props {
  id?: string;
  eyebrow?: string;
  title?: string;
  highlight?: string;
  description?: string;
  servicesLine?: string;
  socialProof?: { rating: string; count: string; note?: string };
  primaryCta?: { label: string; onClick?: () => void };
  secondaryCta?: { label: string; onClick?: () => void };
  images?: string[];
  localNames?: string[];
}

export const Hero10: React.FC<Hero10Props> = ({
  id = 'hero-section',
  eyebrow = "COMPREMIER'S TOUCH Â· UYO, AKWA IBOM",
  title = 'Your Hair.',
  highlight = 'Your Signature.',
  description = "At Compremier's Touch, we give you a look that's yours alone, a signature no one else can copy, and the confidence to let it speak first.",
  servicesLine,
  socialProof,
  primaryCta,
  secondaryCta,
  images = [],
  localNames = ['hero-1.jpg', 'hero-2.jpg', 'hero-3.jpg'],
}) => {
  const resolved = localNames.map((name, idx) => ({
    src: pickLocal(name) ?? images[idx],
    alt:
      [
        "Bridal bun with silver hairpiece by Compremier's Touch",
        'French braids with beads by Compremier\'s Touch',
        "Signature hair styling by Compremier's Touch",
      ][idx] ?? "Hair artistry by Compremier's Touch",
    hasImage: Boolean(pickLocal(name) ?? images[idx]),
  }));

  const proof =
    socialProof ?? {
      rating: '4.8 / 5 on Google',
      count: '50+ Reviews',
      note: 'Verified reviews from Uyo & Lagos',
    };

  const reduce = useReducedMotion();

  const mask = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: '112%', opacity: 0 } as const,
          animate: { y: '0%', opacity: 1 } as const,
          transition: { duration: DUR.base, ease: LUX, delay } as const,
        };

  return (
    <section
      id={id}
      className="relative w-full min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden bg-[#241228] text-white"
    >
      {/* Ambient depth: soft gold halo top-right + plum underglow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(229,181,79,0.12),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(61,30,67,0.55),transparent_60%)]" />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 text-left max-w-xl"
          >
            <span className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#E5B54F] font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E5B54F]" />
              {eyebrow}
            </span>

            <h1 className="font-serif text-[38px] leading-[1.04] sm:text-6xl lg:text-[70px] tracking-tight text-white font-bold">
              <span className="block overflow-hidden pb-2">
                <motion.span className="block" {...mask(0.12)}>
                  {title}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-3">
                <motion.span className="block italic text-[#E5B54F]" {...mask(0.2)}>
                  {highlight}
                </motion.span>
              </span>
            </h1>

            <div className="w-12 h-[2px] bg-[#E5B54F]" />

            <p className="text-base sm:text-lg text-white/85 leading-relaxed font-medium">
              <Balancer>{description}</Balancer>
            </p>

            {servicesLine && (
              <p className="text-sm sm:text-base text-[#E5B54F] font-bold tracking-wide">
                {servicesLine}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              {primaryCta && (
                <Magnetic>
                  <Cta variant="primary" onClick={primaryCta.onClick} ariaLabel={primaryCta.label}>
                    {primaryCta.label}
                    <ArrowRight />
                  </Cta>
                </Magnetic>
              )}
              {secondaryCta && (
                <Cta
                  variant="outline"
                  onClick={secondaryCta.onClick}
                  ariaLabel={secondaryCta.label}
                >
                  {secondaryCta.label}
                </Cta>
              )}
            </div>

            {proof && (
              <div className="pt-5 border-t border-white/15 flex items-center gap-3 text-xs text-white/80 flex-wrap">
                <div className="flex items-center gap-0.5 text-[#E5B54F]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-white font-semibold">{proof.rating}</span>
                <span className="text-white/70">Â·</span>
                <span className="text-white/90 font-medium">{proof.count}</span>
                {proof.note && <span className="text-[11px] text-white/60 w-full sm:w-auto">{proof.note}</span>}
              </div>
            )}
          </motion.div>

                    {/* Right: stacked fan of three (same layout on mobile + desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="relative w-full h-[560px] sm:h-[620px] lg:h-[700px]"
          >
            {resolved[0]?.hasImage && (
              <motion.div
                initial={{ opacity: 0, x: -14, y: 18, rotate: -10 }}
                animate={{ opacity: 1, x: 0, y: 0, rotate: -4 }}
                transition={{ duration: 0.7, ease: LUX, delay: 0.15 }}
                whileHover={{ rotate: -5.5, y: -8, scale: 1.01 }}
                className="absolute left-0 top-[6%] w-[52%] h-[62%] sm:h-[60%] overflow-hidden rounded-2xl border border-[#E5B54F]/25 shadow-2xl bg-[#3D1E43]/20"
              >
                <img
                  src={resolved[0].src}
                  alt={resolved[0].alt}
                  className="w-full h-full object-contain object-center p-1.5"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </motion.div>
            )}
            {resolved[1]?.hasImage && (
              <motion.div
                initial={{ opacity: 0, x: 14, y: 18, rotate: 10 }}
                animate={{ opacity: 1, x: 0, y: 0, rotate: 4 }}
                transition={{ duration: 0.7, ease: LUX, delay: 0.25 }}
                whileHover={{ rotate: 5.5, y: -8, scale: 1.01 }}
                className="absolute right-0 top-[2%] w-[50%] h-[58%] sm:h-[56%] overflow-hidden rounded-2xl border border-[#E5B54F]/25 shadow-2xl bg-[#3D1E43]/20"
              >
                <img
                  src={resolved[1].src}
                  alt={resolved[1].alt}
                  className="w-full h-full object-contain object-center p-1.5"
                  loading="eager"
                  decoding="async"
                />
              </motion.div>
            )}
            {resolved[2]?.hasImage && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: LUX, delay: 0.35 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="absolute left-[14%] bottom-0 w-[68%] h-[50%] sm:h-[48%] overflow-hidden rounded-2xl border border-[#E5B54F]/35 shadow-2xl bg-[#3D1E43]/20"
              >
                <img
                  src={resolved[2].src}
                  alt={resolved[2].alt}
                  className="w-full h-full object-contain object-center p-1.5"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
            )}

            <div className="absolute bottom-[2%] left-[20%] bg-white/95 text-[#3D1E43] px-5 py-2.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] shadow-xl z-30">
              <span>Bridal ? Braids ? Wigs ? Locs</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
