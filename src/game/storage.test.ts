import { describe, expect, it } from 'vitest';
import { loadResults, parseResults, saveResults, STORAGE_KEY } from './storage';

describe('storage', () => {
  it('should keep valid results and drop unknown levels and malformed entries', () => {
    const parsed = parseResults({
      'locked-door': { durationMs: 1200, hintsUsed: 1, fails: 0 },
      'cookie-wall': { durationMs: -5, hintsUsed: 0, fails: 0 },
      'fine-print': { durationMs: '10', hintsUsed: 0, fails: 0 },
      'not-a-level': { durationMs: 10, hintsUsed: 0, fails: 0 },
    });
    expect(parsed).toEqual({ 'locked-door': { durationMs: 1200, hintsUsed: 1, fails: 0 } });
  });

  it('should return no results for values that are not objects', () => {
    expect(parseResults(null)).toEqual({});
    expect(parseResults([1, 2])).toEqual({});
    expect(parseResults('locked-door')).toEqual({});
  });

  it('should survive corrupted JSON in storage', () => {
    window.localStorage.setItem(STORAGE_KEY, '{not json');
    expect(loadResults()).toEqual({});
  });

  it('should round-trip saved results', () => {
    const results = { 'ninety-nine': { durationMs: 42_000, hintsUsed: 3, fails: 0 } };
    saveResults(results);
    expect(loadResults()).toEqual(results);
  });
});
