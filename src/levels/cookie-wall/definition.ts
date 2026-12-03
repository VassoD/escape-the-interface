import type { LevelDefinition } from '@/game/types';
import { CookieWall } from './CookieWall';

export const cookieWallLevel: LevelDefinition = {
  id: 'cookie-wall',
  title: 'The cookie wall',
  goal: 'Get past the banner without sharing anything.',
  hints: [
    'Accept all is not a way out.',
    'Watch the Partners tab after you leave it.',
    'Turn off every purpose first. Then every partner. Then save, without switching tabs again.',
  ],
  lesson: {
    headline: 'Consent that resets itself is not consent.',
    body: 'Every time you left the Partners tab, the partners switched back on. A choice the interface quietly undoes was never really offered.',
  },
  Component: CookieWall,
};
