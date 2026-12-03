import { useRef, type JSX } from 'react';
import { firstUnsolvedIndex, formatDuration, isUnlocked } from '@/game/progress';
import type { LevelDefinition, LevelResults } from '@/game/types';
import button from '@/ui/Button.module.css';
import { useFocusOnMount } from '@/ui/useFocusOnMount';
import styles from './TitleScreen.module.css';

interface TitleScreenProps {
  levels: readonly LevelDefinition[];
  results: LevelResults;
  onStart: (index: number) => void;
  onClearProgress: () => void;
}

export function TitleScreen({ levels, results, onStart, onClearProgress }: TitleScreenProps): JSX.Element {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useFocusOnMount(headingRef);

  const nextIndex = firstUnsolvedIndex(results);
  const hasFinished = nextIndex >= levels.length;
  const hasProgress = nextIndex > 0;
  const startIndex = hasFinished ? 0 : nextIndex;
  const startLabel = hasFinished ? 'Play level 1 again' : hasProgress ? `Continue with level ${nextIndex + 1}` : 'Start';

  return (
    <main className={styles.screen}>
      <header className={styles.hero}>
        <h1 ref={headingRef} tabIndex={-1} className={styles.title}>
          Escape the interface
        </h1>
        <p className={styles.intro}>
          Seven interfaces that do not want you to leave. Find the way out of each one.
        </p>
        <div className={styles.actions}>
          <button type="button" className={button.primary} onClick={() => onStart(startIndex)}>
            {startLabel}
          </button>
          <p className={styles.note}>Played with a keyboard and a mouse.</p>
        </div>
      </header>

      <section className={styles.levels} aria-labelledby="levels-heading">
        <h2 id="levels-heading" className={styles.levelsHeading}>
          Levels
        </h2>
        <ol className={styles.list}>
          {levels.map((level, index) => {
            const result = results[level.id];
            const unlocked = isUnlocked(index, results);
            const status = result
              ? `Solved in ${formatDuration(result.durationMs)}`
              : unlocked
                ? 'Open'
                : 'Locked';
            return (
              <li key={level.id}>
                <button
                  type="button"
                  className={styles.row}
                  disabled={!unlocked}
                  onClick={() => onStart(index)}
                >
                  <span className={styles.number}>{index + 1}</span>
                  <span className={styles.levelTitle}>{level.title}</span>
                  <span className={styles.status}>{status}</span>
                </button>
              </li>
            );
          })}
        </ol>
        {hasProgress && (
          <button type="button" className={button.quiet} onClick={onClearProgress}>
            Clear progress
          </button>
        )}
      </section>
    </main>
  );
}
