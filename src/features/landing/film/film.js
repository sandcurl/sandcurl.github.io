import { createElement, query } from '../../../shared/dom.js';
import { filmLayout, prefersReducedMotion } from '../../../shared/environment.js';
import { toolChanged } from '../../../shared/navigation.js';
import { toolLinks, toolRows } from '../elements.js';
import boFilm from '../../../../media/bo.mp4';
import boPoster from '../../../../media/bo.jpg';
import goblinFilm from '../../../../media/goblin.mp4';
import goblinPoster from '../../../../media/goblin.jpg';
import polyparyFilm from '../../../../media/polypary.mp4';
import polyparyPoster from '../../../../media/polypary.jpg';
import tieFilm from '../../../../media/tie.mp4';
import tiePoster from '../../../../media/tie.jpg';

const FILMS = {
  tie: { src: tieFilm, poster: tiePoster },
  polypary: { src: polyparyFilm, poster: polyparyPoster },
  bo: { src: boFilm, poster: boPoster },
  goblin: { src: goblinFilm, poster: goblinPoster },
};

const PLAYER_OPTIONS = {
  muted: true,
  loop: true,
  playsInline: true,
  controls: true,
  autoplay: !prefersReducedMotion,
};

function showFilm(tool) {
  const video = createElement('video', 'film');
  const description = query('span', toolLinks[tool]).textContent;

  Object.assign(video, FILMS[tool], PLAYER_OPTIONS);
  video.setAttribute('aria-label', `Film of ${description}`);

  toolLinks[tool].after(video);
  toolRows[tool].scrollIntoView({
    block: 'nearest',
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}

toolChanged.subscribe((tool) => {
  query('.film')?.remove();

  if (tool && filmLayout.matches) showFilm(tool);
});
