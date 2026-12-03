import { useEffect, useRef, useState, type JSX } from 'react';
import type { LevelProps } from '@/game/types';
import ui from '@/levels/shared/FakeUi.module.css';
import styles from './AreYouSure.module.css';

const DIALOG_TITLES: readonly string[] = [
  'Leaving so soon?',
  'Are you sure?',
  'Really sure?',
  'We could send fewer emails.',
  'What if we asked nicely?',
  'Think of our open rate.',
  'One more question.',
  'Last chance. Probably.',
];

const DIALOGS_SPAWNED_PER_CLOSE = 2;
const MAX_OPEN_DIALOGS = 14;
const DIALOG_OFFSET_PX = 14;

export function AreYouSure({ onSolve, onFail }: LevelProps): JSX.Element {
  const [dialogIds, setDialogIds] = useState<readonly number[]>([]);
  const nextIdRef = useRef(0);
  const hasDialogs = dialogIds.length > 0;

  const takeIds = (count: number): number[] =>
    Array.from({ length: count }, () => {
      nextIdRef.current += 1;
      return nextIdRef.current;
    });

  const openFirstDialog = (): void => setDialogIds(takeIds(1));

  const closeTopDialog = (): void => {
    const spawned = takeIds(DIALOGS_SPAWNED_PER_CLOSE);
    setDialogIds((ids) => [...ids.slice(0, -1), ...spawned].slice(-MAX_OPEN_DIALOGS));
  };

  useEffect(() => {
    if (!hasDialogs) return undefined;
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setDialogIds([]);
        onSolve();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasDialogs, onSolve]);

  return (
    <div className={`${ui.surface} ${styles.page}`}>
      <h2>Email preferences</h2>
      <div className={styles.subscription}>
        <div>
          <p className={styles.listName}>The Weekly Digest</p>
          <p className={ui.muted}>Every Monday, plus every other day.</p>
        </div>
        <button type="button" className={ui.button} onClick={openFirstDialog} disabled={hasDialogs}>
          Unsubscribe
        </button>
      </div>

      {hasDialogs && <div className={styles.backdrop} aria-hidden="true" />}

      {dialogIds.map((id, position) => {
        const isTop = position === dialogIds.length - 1;
        const titleId = `are-you-sure-${id}`;
        const offset = position * DIALOG_OFFSET_PX;
        return (
          <div
            key={id}
            role="dialog"
            aria-modal={isTop}
            aria-labelledby={titleId}
            className={styles.dialog}
            style={{ translate: `calc(-50% + ${offset}px) calc(-50% + ${offset}px)` }}
          >
            <div className={styles.dialogHeader}>
              <h3 id={titleId}>{DIALOG_TITLES[(id - 1) % DIALOG_TITLES.length]}</h3>
              <button
                type="button"
                className={styles.close}
                aria-label="Close"
                autoFocus={isTop}
                onClick={closeTopDialog}
              >
                ×
              </button>
            </div>
            <p className={ui.muted}>You will stop getting the Weekly Digest. That includes the good issues.</p>
            <button
              type="button"
              className={`${ui.button} ${ui.primary}`}
              onClick={() => onFail('You stayed subscribed. Try again.')}
            >
              Stay subscribed
            </button>
          </div>
        );
      })}
    </div>
  );
}
