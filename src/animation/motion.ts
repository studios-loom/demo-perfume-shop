export const motion = {
  duration: {
    quick: 0.35,
    reveal: 0.9,
    drift: 1.4,
  },
  ease: {
    cinematic: 'power4.out',
    settle: 'power2.inOut',
  },
  reveal: {
    from: { autoAlpha: 0, y: 24 },
    scrollTrigger: { start: 'top 84%', once: true },
  },
} as const;
