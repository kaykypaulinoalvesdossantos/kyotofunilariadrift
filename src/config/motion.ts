export const motionTokens = {
  duration: {
    instant: 0.12,
    fast: 0.2,
    base: 0.52,
    slow: 0.82,
    cinematic: 1.2,
  },
  ease: {
    standard: [0.22, 1, 0.36, 1],
    enter: [0.16, 1, 0.3, 1],
    exit: [0.7, 0, 0.84, 0],
  },
  distance: { small: 8, base: 20, large: 40 },
} as const
