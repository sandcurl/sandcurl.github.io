export const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isTouchDevice = !matchMedia('(hover:hover)').matches;

export const filmLayout = matchMedia('(max-width: 1279px)');
