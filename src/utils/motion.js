export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export const fadeUpVariant = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.18,
};
