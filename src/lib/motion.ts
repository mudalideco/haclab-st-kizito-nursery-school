// Site-wide motion configuration — generated from design-system.json
// All sections import from this file. No inline animation configs.
export const MOTION = {
  entry: 'stagger',
  scrollPersonality: 'gentle',
  allowedTypes: ['scale-reveal', 'spring'] as const,
  bannedType: 'fade',
  defaultTransition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  staggerChildren: 0.12,
};

// Reusable animation variants
export const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: MOTION.staggerChildren },
  },
};

export const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export const springHover = {
  whileHover: { scale: 1.03, transition: { type: 'spring', stiffness: 400, damping: 10 } },
  whileTap: { scale: 0.98 },
};
