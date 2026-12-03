import type { LevelDefinition } from '@/game/types';
import { LockedDoor } from './LockedDoor';

export const lockedDoorLevel: LevelDefinition = {
  id: 'locked-door',
  title: 'The locked door',
  goal: 'Continue to the next page.',
  hints: [
    'The button is waiting for something.',
    'Read the terms. All of them.',
    'Scroll the terms box to the very bottom.',
  ],
  lesson: {
    headline: 'A disabled button should say why.',
    body: 'The button knew what it was waiting for. It never told you. Put the reason next to the button, or leave it enabled and explain on click.',
  },
  Component: LockedDoor,
};
