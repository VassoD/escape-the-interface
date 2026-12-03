import type { LevelDefinition } from '@/game/types';
import { FinePrint } from './FinePrint';

export const finePrintLevel: LevelDefinition = {
  id: 'fine-print',
  title: 'The fine print',
  goal: 'Enter the access code.',
  hints: [
    'The code is printed. You just cannot see it.',
    'What happens to text when you highlight it?',
    'Drag across the empty space in the letter, or select everything on the page.',
  ],
  lesson: {
    headline: 'Contrast is not a style choice.',
    body: 'The code was on the page the whole time, ink on paper of the same colour. A screen reader would have read it aloud. Your eyes had to go looking for it.',
  },
  Component: FinePrint,
};
