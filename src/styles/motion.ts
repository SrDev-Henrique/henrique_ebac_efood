import type { Variants } from "motion/react";

const premiumEase = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: premiumEase },
    y: 0,
  },
};

export const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    transition: { duration: 0.55, ease: premiumEase },
    x: 0,
  },
};

export const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    transition: { duration: 0.55, ease: premiumEase },
    x: 0,
  },
};

export const slideFromTop: Variants = {
  hidden: { opacity: 0, y: -14 },
  visible: {
    opacity: 1,
    transition: { duration: 0.45, ease: premiumEase },
    y: 0,
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.1,
    },
  },
};

export const springInteraction = {
  damping: 22,
  stiffness: 320,
  type: "spring",
} as const;

export const viewportOnce = {
  amount: 0.2,
  once: true,
} as const;
