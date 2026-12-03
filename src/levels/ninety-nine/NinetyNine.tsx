import { useEffect, useState, type JSX } from 'react';
import type { LevelProps } from '@/game/types';
import ui from '@/levels/shared/FakeUi.module.css';
import styles from './NinetyNine.module.css';

export const STALL_PERCENT = 99;
const COMPLETE_PERCENT = 100;
export const TICK_MS = 140;
const EASING_DIVISOR = 9;

function statusFor(percent: number): string {
  if (percent < 40) return 'Downloading update';
  if (percent < 80) return 'Installing update';
  if (percent < STALL_PERCENT) return 'Finishing up';
  return 'Almost there';
}

export function NinetyNine({ onSolve }: LevelProps): JSX.Element {
  const [percent, setPercent] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [cancelNotice, setCancelNotice] = useState<string | null>(null);

  useEffect(() => {
    if (isComplete || percent >= STALL_PERCENT) return undefined;
    const timeout = window.setTimeout(() => {
      setPercent((current) => {
        const step = Math.max(1, Math.round((STALL_PERCENT - current) / EASING_DIVISOR));
        return Math.min(current + step, STALL_PERCENT);
      });
    }, TICK_MS);
    return () => window.clearTimeout(timeout);
  }, [percent, isComplete]);

  // The joke and the lesson: the bar finishes only while nobody is looking at it.
  useEffect(() => {
    const handleVisibilityChange = (): void => {
      if (document.visibilityState === 'hidden') setIsComplete(true);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const shownPercent = isComplete ? COMPLETE_PERCENT : percent;

  return (
    <div className={`${ui.surface} ${styles.page}`}>
      <h2>{isComplete ? 'Update installed' : statusFor(percent)}</h2>

      <div
        className={styles.track}
        role="progressbar"
        aria-label="Update progress"
        aria-valuemin={0}
        aria-valuemax={COMPLETE_PERCENT}
        aria-valuenow={shownPercent}
      >
        <div className={styles.fill} style={{ width: `${shownPercent}%` }} />
      </div>
      <p className={styles.percent}>{shownPercent}%</p>

      {isComplete ? (
        <button type="button" className={`${ui.button} ${ui.primary}`} onClick={onSolve} autoFocus>
          Restart now
        </button>
      ) : (
        <div className={styles.actions}>
          <button
            type="button"
            className={ui.button}
            onClick={() => setCancelNotice(`You cannot cancel at ${percent}%.`)}
          >
            Cancel
          </button>
          <p className={ui.muted} role="status">
            {cancelNotice}
          </p>
        </div>
      )}
    </div>
  );
}
