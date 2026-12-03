import type { LevelDefinition } from '@/game/types';
import { areYouSureLevel } from './are-you-sure/definition';
import { cookieWallLevel } from './cookie-wall/definition';
import { endlessFeedLevel } from './endless-feed/definition';
import { finePrintLevel } from './fine-print/definition';
import { hiddenStepperLevel } from './hidden-stepper/definition';
import { lockedDoorLevel } from './locked-door/definition';
import { ninetyNineLevel } from './ninety-nine/definition';

export const LEVELS: readonly LevelDefinition[] = [
  lockedDoorLevel,
  hiddenStepperLevel,
  cookieWallLevel,
  finePrintLevel,
  areYouSureLevel,
  endlessFeedLevel,
  ninetyNineLevel,
];
