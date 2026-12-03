import { LEVEL_IDS, type LevelResult, type LevelResults } from './types';

export const STORAGE_KEY = 'escape-the-interface:progress:v1';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function isLevelResult(value: unknown): value is LevelResult {
  return (
    isRecord(value) &&
    isCount(value.durationMs) &&
    isCount(value.hintsUsed) &&
    isCount(value.fails)
  );
}

export function parseResults(value: unknown): LevelResults {
  if (!isRecord(value)) return {};
  const results: LevelResults = {};
  for (const id of LEVEL_IDS) {
    const candidate = value[id];
    if (isLevelResult(candidate)) {
      results[id] = {
        durationMs: candidate.durationMs,
        hintsUsed: candidate.hintsUsed,
        fails: candidate.fails,
      };
    }
  }
  return results;
}

export function loadResults(storage: Storage = window.localStorage): LevelResults {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    return raw ? parseResults(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

export function saveResults(results: LevelResults, storage: Storage = window.localStorage): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(results));
  } catch {
    // Private mode or a full quota: the game still works, progress just won't survive a reload.
  }
}
