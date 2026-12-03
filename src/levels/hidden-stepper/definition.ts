import type { LevelDefinition } from '@/game/types';
import { HiddenStepper } from './HiddenStepper';

export const hiddenStepperLevel: LevelDefinition = {
  id: 'hidden-stepper',
  title: 'The stepper that doesn’t know where it is',
  goal: 'Finish the account setup.',
  hints: [
    'Step 3 says there is one more step. Believe it.',
    'The row of numbered dots is wider than it looks.',
    'Scroll the dots sideways, or press Tab until you reach a fourth one.',
  ],
  lesson: {
    headline: 'overflow: hidden hides content, not problems.',
    body: 'The fourth step was there all along, clipped by its own container. If the layout cannot fit the steps, the layout is the bug.',
  },
  Component: HiddenStepper,
};
