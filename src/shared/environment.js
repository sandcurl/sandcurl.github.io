export const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isTouchDevice = !matchMedia('(hover:hover)').matches;

export const phoneLayout = matchMedia('(max-width: 1000px)');
