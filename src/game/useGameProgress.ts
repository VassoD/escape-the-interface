import { useCallback, useEffect, useState } from 'react';
import { keepBestResult } from './progress';
import { loadResults, saveResults } from './storage';
import type { LevelId, LevelResult, LevelResults } from './types';

export interface GameProgress {
  results: LevelResults;
  recordResult: (id: LevelId, result: LevelResult) => void;
  resetProgress: () => void;
}

export function useGameProgress(): GameProgress {
  const [results, setResults] = useState<LevelResults>(() => loadResults());

  useEffect(() => {
    saveResults(results);
  }, [results]);

  const recordResult = useCallback((id: LevelId, result: LevelResult): void => {
    setResults((previous) => ({ ...previous, [id]: keepBestResult(previous[id], result) }));
  }, []);

  const resetProgress = useCallback((): void => {
    setResults({});
  }, []);

  return { results, recordResult, resetProgress };
}
