import type { ComponentType } from 'react';

export const LEVEL_IDS = [
  'locked-door',
  'hidden-stepper',
  'cookie-wall',
  'fine-print',
  'are-you-sure',
  'endless-feed',
  'ninety-nine',
] as const;

export type LevelId = (typeof LEVEL_IDS)[number];

export interface LevelProps {
  onSolve: () => void;
  onFail: (message: string) => void;
}

export interface Lesson {
  headline: string;
  body: string;
}

export interface LevelDefinition {
  id: LevelId;
  title: string;
  goal: string;
  hints: readonly string[];
  lesson: Lesson;
  Component: ComponentType<LevelProps>;
}

export interface LevelResult {
  durationMs: number;
  hintsUsed: number;
  fails: number;
}

export type LevelResults = Partial<Record<LevelId, LevelResult>>;
