import { useId, useState, type FormEvent, type JSX } from 'react';
import type { LevelProps } from '@/game/types';
import ui from '@/levels/shared/FakeUi.module.css';
import styles from './FinePrint.module.css';

const CODE_WORDS: readonly string[] = ['OLIVE', 'TIDE', 'MARBLE', 'CEDAR', 'HARBOUR', 'SALT', 'LANTERN'];
const CODE_NUMBER_MIN = 1000;
const CODE_NUMBER_RANGE = 9000;

export function generateAccessCode(random: () => number = Math.random): string {
  const word = CODE_WORDS[Math.floor(random() * CODE_WORDS.length)] ?? 'OLIVE';
  const number = CODE_NUMBER_MIN + Math.floor(random() * CODE_NUMBER_RANGE);
  return `${word}-${number}`;
}

function normalize(code: string): string {
  return code.trim().toUpperCase().replace(/\s+/g, '');
}

export function FinePrint({ onSolve }: LevelProps): JSX.Element {
  const [accessCode] = useState(() => generateAccessCode());
  const [attempt, setAttempt] = useState('');
  const [hasError, setHasError] = useState(false);
  const inputId = useId();
  const errorId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (normalize(attempt) === accessCode) {
      onSolve();
      return;
    }
    setHasError(true);
  };

  return (
    <div className={`${ui.surface} ${styles.page}`}>
      <article className={styles.letter}>
        <h2>Welcome aboard</h2>
        <p>Your account is ready. Your access code is printed below.</p>
        <p className={styles.invisible}>Your access code is {accessCode}.</p>
        <p className={ui.muted}>Keep it somewhere safe. We will never show it again.</p>
      </article>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label className={ui.field} htmlFor={inputId}>
          Access code
        </label>
        <div className={styles.row}>
          <input
            id={inputId}
            className={ui.input}
            value={attempt}
            autoComplete="off"
            spellCheck={false}
            aria-invalid={hasError}
            aria-describedby={hasError ? errorId : undefined}
            onChange={(event) => {
              setAttempt(event.target.value);
              setHasError(false);
            }}
          />
          <button type="submit" className={`${ui.button} ${ui.primary}`}>
            Unlock
          </button>
        </div>
        {hasError && (
          <p id={errorId} className={ui.error}>
            That code does not match. Check the letter again.
          </p>
        )}
      </form>
    </div>
  );
}
