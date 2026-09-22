import type { Transition, Variants } from 'motion/react';

export const LUX = [0.16, 1, 0.3, 1] as const;
export const LUX_SOFT = [0.33, 1, 0.68, 1] as const;

export const DUR = {
  fast: 0.28,
  base: 0.5,
  slow: 0.8,
  draw: 1.1,
  stagger: 0.07,
} as const;

export const easeLux: Transition['ease'] = LUX;
export const easeSoft: Transition['ease'] = LUX_SOFT;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.base, ease: easeLux },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: DUR.base, ease: easeSoft },
  },
};

export const riseIn: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DUR.slow, ease: easeLux },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: DUR.base, ease: easeLux },
  },
};

export const stagger: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: DUR.stagger,
      delayChildren: 0.05,
    },
  },
};

export const maskLine: Variants = {
  hidden: { y: '110%', opacity: 0 },
  show: {
    y: '0%',
    opacity: 1,
    transition: { duration: DUR.slow, ease: easeLux },
  },
};

export const drawPath: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: DUR.draw, ease: easeSoft },
      opacity: { duration: 0.2 },
    },
  },
};

export const groupReveal = {
  initial: 'hidden',
  animate: 'show',
  whileInView: 'show',
  viewport: { once: true, margin: '-60px' },
} as const;