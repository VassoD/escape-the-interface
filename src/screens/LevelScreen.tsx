import { useCallback, useEffect, useRef, useState, type JSX } from 'react';
import type { LevelDefinition, LevelResult } from '@/game/types';
import button from '@/ui/Button.module.css';
import { ElapsedTime } from '@/ui/ElapsedTime';
import { HintPanel } from '@/ui/HintPanel';
import { useFocusOnMount } from '@/ui/useFocusOnMount';
import styles from './LevelScreen.module.css';

export const SOLVED_PAUSE_MS = 900;
const FAIL_TOAST_MS = 4000;

interface LevelScreenProps {
  level: LevelDefinition;
  index: number;
  total: number;
  onComplete: (result: LevelResult) => void;
  onExit: () => void;
}

export function LevelScreen({ level, index, total, onComplete, onExit }: LevelScreenProps): JSX.Element {
  const [startedAt] = useState(() => performance.now());
  const [attempt, setAttempt] = useState(0);
  const [hintsShown, setHintsShown] = useState(0);
  const [failMessage, setFailMessage] = useState<string | null>(null);
  const [isSolved, setIsSolved] = useState(false);
  const failsRef = useRef(0);
  const hintsRef = useRef(0);
  const solvedRef = useRef(false);
  const completeTimeoutRef = useRef<number | undefined>(undefined);
  const onCompleteRef = useRef(onComplete);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useFocusOnMount(headingRef);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => () => window.clearTimeout(completeTimeoutRef.current), []);

  // Stable callbacks, so levels that subscribe to window events do not resubscribe on every render.
  const handleSolve = useCallback((): void => {
    if (solvedRef.current) return;
    solvedRef.current = true;
    setIsSolved(true);
    const result: LevelResult = {
      durationMs: Math.round(performance.now() - startedAt),
      hintsUsed: hintsRef.current,
      fails: failsRef.current,
    };
    completeTimeoutRef.current = window.setTimeout(() => onCompleteRef.current(result), SOLVED_PAUSE_MS);
  }, [startedAt]);

  const handleFail = useCallback((message: string): void => {
    if (solvedRef.current) return;
    failsRef.current += 1;
    setFailMessage(message);
    setAttempt((current) => current + 1);
  }, []);

  const revealHint = (): void => {
    hintsRef.current = Math.min(hintsRef.current + 1, level.hints.length);
    setHintsShown(hintsRef.current);
  };

  useEffect(() => {
    if (failMessage === null) return undefined;
    const timeout = window.setTimeout(() => setFailMessage(null), FAIL_TOAST_MS);
    return () => window.clearTimeout(timeout);
  }, [failMessage, attempt]);

  const LevelComponent = level.Component;

  return (
    <main className={styles.screen}>
      <div className={styles.bar}>
        <button type="button" className={button.quiet} onClick={onExit}>
          All levels
        </button>
        <p className={styles.meta}>
          Level {index + 1} of {total}
          <ElapsedTime startedAt={startedAt} className={styles.timer} />
        </p>
      </div>

      <header className={styles.header}>
        <h1 ref={headingRef} tabIndex={-1} className={styles.title}>
          {level.title}
        </h1>
        <p className={styles.goal}>Goal: {level.goal}</p>
      </header>

      <div className={styles.sheet}>
        <LevelComponent key={attempt} onSolve={handleSolve} onFail={handleFail} />
        {isSolved && (
          <div className={styles.solved} role="status">
            <p>Escaped.</p>
          </div>
        )}
      </div>

      <div className={styles.hints}>
        <HintPanel hints={level.hints} shownCount={hintsShown} onReveal={revealHint} />
      </div>

      {failMessage !== null && (
        <p className={styles.toast} role="alert" key={attempt}>
          {failMessage}
        </p>
      )}
    </main>
  );
}
