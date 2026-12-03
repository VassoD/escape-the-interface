import { useState, type JSX, type ReactNode } from 'react';
import type { LevelProps } from '@/game/types';
import ui from '@/levels/shared/FakeUi.module.css';
import styles from './HiddenStepper.module.css';

const VISIBLE_STEP_COUNT = 3;
const REVIEW_STEP_INDEX = 3;

interface Step {
  label: string;
  content: ReactNode;
}

const STEPS: readonly Step[] = [
  {
    label: 'Account',
    content: (
      <>
        <label className={ui.field}>
          Email
          <input className={ui.input} defaultValue="you@example.com" autoComplete="off" />
        </label>
        <label className={ui.field}>
          Username
          <input className={ui.input} defaultValue="guest_4021" autoComplete="off" />
        </label>
      </>
    ),
  },
  {
    label: 'Profile',
    content: (
      <>
        <label className={ui.field}>
          Display name
          <input className={ui.input} defaultValue="Guest" />
        </label>
        <label className={ui.field}>
          Time zone
          <input className={ui.input} defaultValue="Europe/Athens" />
        </label>
      </>
    ),
  },
  {
    label: 'Preferences',
    content: (
      <>
        <label className={styles.checkRow}>
          <input type="checkbox" defaultChecked /> Send me product updates
        </label>
        <p className={ui.muted}>Almost done. One more step.</p>
      </>
    ),
  },
  {
    label: 'Review',
    content: <p>Everything looks right. You can finish the setup now.</p>,
  },
];

export function HiddenStepper({ onSolve }: LevelProps): JSX.Element {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentStep = STEPS[currentIndex] ?? STEPS[0];
  const isReview = currentIndex === REVIEW_STEP_INDEX;
  const displayedStepNumber = Math.min(currentIndex + 1, VISIBLE_STEP_COUNT);

  // The bug on display: "Next" only cycles through the steps the rail has room to show.
  const goToNext = (): void => setCurrentIndex((index) => (index + 1) % VISIBLE_STEP_COUNT);

  return (
    <div className={`${ui.surface} ${styles.page}`}>
      <div className={styles.header}>
        <h2>Set up your account</h2>
        <p className={ui.muted}>
          Step {displayedStepNumber} of {VISIBLE_STEP_COUNT}
        </p>
      </div>

      <nav aria-label="Setup progress">
        <ol className={styles.rail}>
          {STEPS.map((step, index) => (
            <li key={step.label} className={styles.railItem}>
              <button
                type="button"
                className={styles.dot}
                aria-current={index === currentIndex ? 'step' : undefined}
                onClick={() => setCurrentIndex(index)}
              >
                {index + 1}
              </button>
              <span className={styles.dotLabel}>{step.label}</span>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.panel} key={currentStep?.label}>
        <h3>{currentStep?.label}</h3>
        {currentStep?.content}
      </div>

      <div className={styles.actions}>
        {isReview ? (
          <button type="button" className={`${ui.button} ${ui.primary}`} onClick={onSolve}>
            Finish setup
          </button>
        ) : (
          <button type="button" className={`${ui.button} ${ui.primary}`} onClick={goToNext}>
            Next
          </button>
        )}
      </div>
    </div>
  );
}
