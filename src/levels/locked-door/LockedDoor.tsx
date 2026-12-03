import { useId, useState, type JSX } from 'react';
import type { LevelProps } from '@/game/types';
import ui from '@/levels/shared/FakeUi.module.css';
import styles from './LockedDoor.module.css';

const TERMS: readonly string[] = [
  'These terms apply to you, to this page, and to any page you visit while thinking about this page.',
  'By scrolling, you agree to keep scrolling.',
  'We may update these terms at any time. You agree to have already read the new ones.',
  'Your data is safe with us and with the partners listed in Appendix F, which is still being written.',
  'You grant us a worldwide, royalty-free licence to every cursor movement you make on this page.',
  'If any part of these terms is unenforceable, the rest becomes slightly more enforceable to make up for it.',
  'Nothing in these terms limits your right to close this tab. We would simply prefer you did not.',
  'This clause is intentionally left blank so that the next one feels closer.',
  'You have reached the end. Most people never do.',
];

export function LockedDoor({ onSolve }: LevelProps): JSX.Element {
  const [hasAccepted, setHasAccepted] = useState(false);
  const checkboxId = useId();

  return (
    <div className={`${ui.surface} ${styles.page}`}>
      <h2>Before you continue</h2>
      <p className={ui.muted}>We have updated our terms of service.</p>

      <section className={styles.terms} tabIndex={0} aria-label="Terms of service">
        <h3 className={styles.termsHeading}>Terms of service</h3>
        <ol className={styles.clauses}>
          {TERMS.map((clause) => (
            <li key={clause}>{clause}</li>
          ))}
        </ol>
        <div className={styles.consent}>
          <input
            id={checkboxId}
            type="checkbox"
            checked={hasAccepted}
            onChange={(event) => setHasAccepted(event.target.checked)}
          />
          <label htmlFor={checkboxId}>I have read and accept the terms</label>
        </div>
      </section>

      <div className={styles.actions}>
        <button type="button" className={ui.link}>
          Decline
        </button>
        <button
          type="button"
          className={`${ui.button} ${ui.primary}`}
          disabled={!hasAccepted}
          onClick={onSolve}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
