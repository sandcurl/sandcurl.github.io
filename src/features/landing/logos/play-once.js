import { prefersReducedMotion } from '../../../shared/environment.js';

const playingLogos = new Set();

export const isLogoPlaying = (id) => playingLogos.has(id);

export async function playOnce(id, animate) {
  if (isLogoPlaying(id) || prefersReducedMotion) return;

  playingLogos.add(id);

  try {
    await animate();
  } finally {
    playingLogos.delete(id);
  }
}
