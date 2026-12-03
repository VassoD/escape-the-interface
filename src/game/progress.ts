import { LEVEL_IDS, type LevelResult, type LevelResults } from './types';

const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;

export interface ProgressTotals {
  solvedCount: number;
  durationMs: number;
  hintsUsed: number;
  fails: number;
}

export function firstUnsolvedIndex(results: LevelResults): number {
  const index = LEVEL_IDS.findIndex((id) => results[id] === undefined);
  return index === -1 ? LEVEL_IDS.length : index;
}

export function isUnlocked(index: number, results: LevelResults): boolean {
  return index <= firstUnsolvedIndex(results);
}

export function keepBestResult(previous: LevelResult | undefined, next: LevelResult): LevelResult {
  if (previous === undefined) return next;
  return next.durationMs < previous.durationMs ? next : previous;
}

export function totalsOf(results: LevelResults): ProgressTotals {
  return LEVEL_IDS.reduce<ProgressTotals>(
    (totals, id) => {
      const result = results[id];
      if (result === undefined) return totals;
      return {
        solvedCount: totals.solvedCount + 1,
        durationMs: totals.durationMs + result.durationMs,
        hintsUsed: totals.hintsUsed + result.hintsUsed,
        fails: totals.fails + result.fails,
      };
    },
    { solvedCount: 0, durationMs: 0, hintsUsed: 0, fails: 0 },
  );
}

export function formatDuration(durationMs: number): string {
  const totalSeconds = Math.floor(durationMs / MS_PER_SECOND);
  const minutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE);
  const seconds = totalSeconds % SECONDS_PER_MINUTE;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
