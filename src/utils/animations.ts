// animations.ts
export const sectionVariant = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2, // children appear one by one
    },
  },
};

export const fadeInUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};
