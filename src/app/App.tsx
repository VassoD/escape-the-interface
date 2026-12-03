import { useCallback, useEffect, useState, type JSX } from 'react';
import type { LevelResult } from '@/game/types';
import { useGameProgress } from '@/game/useGameProgress';
import { LEVELS } from '@/levels/registry';
import { EndScreen } from '@/screens/EndScreen';
import { LessonScreen } from '@/screens/LessonScreen';
import { LevelScreen } from '@/screens/LevelScreen';
import { TitleScreen } from '@/screens/TitleScreen';
import styles from './App.module.css';

const GAME_TITLE = 'Escape the interface';

type Screen =
  | { kind: 'title' }
  | { kind: 'level'; index: number }
  | { kind: 'lesson'; index: number; result: LevelResult }
  | { kind: 'end' };

function documentTitleFor(screen: Screen): string {
  if (screen.kind === 'level' || screen.kind === 'lesson') {
    const level = LEVELS[screen.index];
    return level ? `${level.title} | ${GAME_TITLE}` : GAME_TITLE;
  }
  return GAME_TITLE;
}

export function App(): JSX.Element {
  const { results, recordResult, resetProgress } = useGameProgress();
  const [screen, setScreen] = useState<Screen>({ kind: 'title' });

  useEffect(() => {
    document.title = documentTitleFor(screen);
  }, [screen]);

  const showTitle = useCallback((): void => setScreen({ kind: 'title' }), []);
  const startLevel = useCallback((index: number): void => setScreen({ kind: 'level', index }), []);

  const completeLevel = useCallback(
    (index: number, result: LevelResult): void => {
      const level = LEVELS[index];
      if (level) recordResult(level.id, result);
      setScreen({ kind: 'lesson', index, result });
    },
    [recordResult],
  );

  const playAgain = (): void => {
    resetProgress();
    startLevel(0);
  };

  return <div className={styles.shell}>{renderScreen()}</div>;

  function renderScreen(): JSX.Element {
    switch (screen.kind) {
      case 'title':
        return (
          <TitleScreen levels={LEVELS} results={results} onStart={startLevel} onClearProgress={resetProgress} />
        );
      case 'level': {
        const level = LEVELS[screen.index];
        if (!level) return <EndScreen levels={LEVELS} results={results} onPlayAgain={playAgain} onExit={showTitle} />;
        const { index } = screen;
        return (
          <LevelScreen
            key={level.id}
            level={level}
            index={index}
            total={LEVELS.length}
            onComplete={(result) => completeLevel(index, result)}
            onExit={showTitle}
          />
        );
      }
      case 'lesson': {
        const level = LEVELS[screen.index];
        if (!level) return <EndScreen levels={LEVELS} results={results} onPlayAgain={playAgain} onExit={showTitle} />;
        const nextIndex = screen.index + 1;
        return (
          <LessonScreen
            level={level}
            index={screen.index}
            total={LEVELS.length}
            result={screen.result}
            onNext={() => (nextIndex < LEVELS.length ? startLevel(nextIndex) : setScreen({ kind: 'end' }))}
            onExit={showTitle}
          />
        );
      }
      case 'end':
        return <EndScreen levels={LEVELS} results={results} onPlayAgain={playAgain} onExit={showTitle} />;
    }
  }
}
