import type { JSX } from 'react';
import button from './Button.module.css';
import styles from './HintPanel.module.css';

interface HintPanelProps {
  hints: readonly string[];
  shownCount: number;
  onReveal: () => void;
}

export function HintPanel({ hints, shownCount, onReveal }: HintPanelProps): JSX.Element {
  const remaining = hints.length - shownCount;

  return (
    <section className={styles.panel} aria-label="Hints">
      <ol className={styles.hints} aria-live="polite">
        {hints.slice(0, shownCount).map((hint) => (
          <li key={hint}>{hint}</li>
        ))}
      </ol>
      {remaining > 0 && (
        <button type="button" className={button.quiet} onClick={onReveal}>
          {shownCount === 0 ? 'Show a hint' : 'Show another hint'} ({remaining} left)
        </button>
      )}
    </section>
  );
}
