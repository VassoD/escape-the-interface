import type { LevelDefinition } from '@/game/types';
import { AreYouSure } from './AreYouSure';

export const areYouSureLevel: LevelDefinition = {
  id: 'are-you-sure',
  title: 'Are you sure?',
  goal: 'Unsubscribe from the newsletter.',
  hints: [
    'Closing a dialog never helps here.',
    'Not every way out is a button on the screen.',
    'Press Escape.',
  ],
  lesson: {
    headline: 'Escape should always close.',
    body: 'Every close button spawned two more questions. Escape cut through all of them. A dialog that ignores Escape traps everyone who uses a keyboard.',
  },
  Component: AreYouSure,
};
