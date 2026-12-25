import { refreshWindows } from '../../../shared/refresh.js';
import { layout, setLayout } from '../layout/layout.js';

export const review = { isOpen: false };

export function openReview() {
  review.isOpen = true;

  if (layout.name === 'talk') setLayout('code', false);
  refreshWindows();
}

export function closeReview() {
  review.isOpen = false;
  refreshWindows();
}
