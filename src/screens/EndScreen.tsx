import { useRef, type JSX } from 'react';
import { formatDuration, pluralize, totalsOf } from '@/game/progress';
import type { LevelDefinition, LevelResults } from '@/game/types';
import button from '@/ui/Button.module.css';
import { useFocusOnMount } from '@/ui/useFocusOnMount';
import styles from './EndScreen.module.css';

interface EndScreenProps {
  levels: readonly LevelDefinition[];
  results: LevelResults;
  onPlayAgain: () => void;
  onExit: () => void;
}

export function EndScreen({ levels, results, onPlayAgain, onExit }: EndScreenProps): JSX.Element {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useFocusOnMount(headingRef);
  const totals = totalsOf(results);

  return (
    <main className={styles.screen}>
      <h1 ref={headingRef} tabIndex={-1} className={styles.headline}>
        You escaped.
      </h1>
      <p className={styles.summary}>
        {pluralize(totals.solvedCount, 'interface')} in {formatDuration(totals.durationMs)}, with{' '}
        {pluralize(totals.hintsUsed, 'hint')} and {pluralize(totals.fails, 'fail')}.
      </p>

      <table className={styles.table}>
        <caption className={styles.caption}>Your best run of each level</caption>
        <thead>
          <tr>
            <th scope="col">Level</th>
            <th scope="col">Time</th>
            <th scope="col">Hints</th>
            <th scope="col">Fails</th>
          </tr>
        </thead>
        <tbody>
          {levels.map((level) => {
            const result = results[level.id];
            return (
              <tr key={level.id}>
                <th scope="row">{level.title}</th>
                <td>{result ? formatDuration(result.durationMs) : 'Not solved'}</td>
                <td>{result?.hintsUsed ?? 0}</td>
                <td>{result?.fails ?? 0}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className={styles.actions}>
        <button type="button" className={button.primary} onClick={onPlayAgain}>
          Play again from scratch
        </button>
        <button type="button" className={button.quiet} onClick={onExit}>
          All levels
        </button>
      </div>
    </main>
  );
}
