import type { LevelDefinition } from '@/game/types';
import { EndlessFeed } from './EndlessFeed';

export const endlessFeedLevel: LevelDefinition = {
  id: 'endless-feed',
  title: 'The endless feed',
  goal: 'Reach Contact us, in the footer.',
  hints: [
    'You will never scroll to the bottom.',
    'Put the mouse down. Try the keyboard.',
    'Press Tab once, then Enter on the link that appears at the top of the feed.',
  ],
  lesson: {
    headline: 'Keyboard users found the exit first.',
    body: 'Infinite scroll pushed the footer away forever. The skip link went straight there. Any page with a footer worth reaching needs one.',
  },
  Component: EndlessFeed,
};
