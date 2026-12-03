import type { LevelDefinition } from '@/game/types';
import { NinetyNine } from './NinetyNine';

export const ninetyNineLevel: LevelDefinition = {
  id: 'ninety-nine',
  title: '99%',
  goal: 'Wait for the update to finish.',
  hints: [
    'Cancel will not help. Neither will waiting.',
    'It only moves when nobody is watching.',
    'Switch to another browser tab for a moment, then come back.',
  ],
  lesson: {
    headline: 'A progress bar is a promise, not a measurement.',
    body: 'It sat at 99% while you watched and finished the moment you looked away. Many real ones are timers dressed up as progress.',
  },
  Component: NinetyNine,
};
