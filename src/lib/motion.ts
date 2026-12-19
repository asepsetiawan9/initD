export const MOTION_DURATIONS = {
  fast: 0.16,
  base: 0.32,
  reveal: 0.7,
  scene: 1.2,
} as const;

export const MOTION_EASINGS = {
  outExpo: [0.22, 1, 0.36, 1] as const,
  stateShift: [0.65, 0, 0.35, 1] as const,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;
