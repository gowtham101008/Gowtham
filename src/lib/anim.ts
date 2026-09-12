import { Variants } from 'framer-motion';

export const EASE = [0.16, 1, 0.3, 1] as const;

// Line-by-line headline reveal — blur + rise from clip mask
export const lineReveal: Variants = {
  hidden: { opacity: 0, y: 80, filter: 'blur(10px)' },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1, delay: i * 0.15, ease: EASE },
  }),
};

// Staggered child — for lists of items that should cascade
export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

// Clip-path directional reveals for images — 4 directions
export type ClipDir = 'up' | 'down' | 'left' | 'right';

const clipInsets: Record<ClipDir, string> = {
  up: 'inset(100% 0 0 0)',
  down: 'inset(0 0 100% 0)',
  left: 'inset(0 100% 0 0)',
  right: 'inset(0 0 0 100%)',
};

export function clipReveal(dir: ClipDir = 'up'): Variants {
  const initial = clipInsets[dir];
  return {
    hidden: { clipPath: initial, opacity: 0 },
    visible: {
      clipPath: 'inset(0% 0 0 0)',
      opacity: 1,
      transition: { duration: 1.1, ease: EASE },
    },
  };
}

// Inner image scale — pairs with clipReveal for a "reveal + settle" effect
export const innerImageScale: Variants = {
  hidden: { scale: 1.25 },
  visible: {
    scale: 1,
    transition: { duration: 1.4, ease: EASE },
  },
};
