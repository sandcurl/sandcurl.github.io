import './features/landing/landing.js';
import './features/tie/tie.js';
import './features/polypary/polypary.js';
import './features/bo/bo.js';
import { sessionsChanged } from './features/bo/sessions/sessions.js';
import { playLogosOnFirstVisit } from './features/landing/logos/logos.js';
import { startNavigation } from './shared/navigation.js';
import { refreshEverything } from './shared/page/page-file.js';
import { pageChanged } from './shared/page/page.js';

sessionsChanged.emit();
pageChanged.emit();
refreshEverything();
startNavigation();
playLogosOnFirstVisit();
