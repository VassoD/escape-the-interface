import { describe, expect, it } from 'vitest';
import { firstUnsolvedIndex, formatDuration, isUnlocked, keepBestResult, pluralize, totalsOf } from './progress';
import type { LevelResult } from './types';

const result = (durationMs: number, hintsUsed = 0, fails = 0): LevelResult => ({ durationMs, hintsUsed, fails });

describe('progress', () => {
  it('should point at the first level when nothing is solved', () => {
    expect(firstUnsolvedIndex({})).toBe(0);
  });

  it('should point past the last level when everything is solved', () => {
    const all = {
      'locked-door': result(1),
      'hidden-stepper': result(1),
      'cookie-wall': result(1),
      'fine-print': result(1),
      'are-you-sure': result(1),
      'endless-feed': result(1),
      'ninety-nine': result(1),
    };
    expect(firstUnsolvedIndex(all)).toBe(7);
  });

  it('should unlock solved levels and the next one, but nothing beyond', () => {
    const results = { 'locked-door': result(1000) };
    expect(isUnlocked(0, results)).toBe(true);
    expect(isUnlocked(1, results)).toBe(true);
    expect(isUnlocked(2, results)).toBe(false);
  });

  it('should keep the faster of two runs', () => {
    expect(keepBestResult(result(5000), result(3000))).toEqual(result(3000));
    expect(keepBestResult(result(3000), result(5000))).toEqual(result(3000));
    expect(keepBestResult(undefined, result(5000))).toEqual(result(5000));
  });

  it('should add up only solved levels', () => {
    const totals = totalsOf({ 'locked-door': result(1000, 1, 2), 'cookie-wall': result(2000, 2, 0) });
    expect(totals).toEqual({ solvedCount: 2, durationMs: 3000, hintsUsed: 3, fails: 2 });
  });

  it('should format durations as minutes and padded seconds', () => {
    expect(formatDuration(0)).toBe('0:00');
    expect(formatDuration(9_999)).toBe('0:09');
    expect(formatDuration(125_000)).toBe('2:05');
  });

  it('should pluralize counts', () => {
    expect(pluralize(1, 'hint')).toBe('1 hint');
    expect(pluralize(0, 'hint')).toBe('0 hints');
  });
});
