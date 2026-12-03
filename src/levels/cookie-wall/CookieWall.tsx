import { useEffect, useState, type JSX } from 'react';
import { pluralize } from '@/game/progress';
import type { LevelProps } from '@/game/types';
import ui from '@/levels/shared/FakeUi.module.css';
import styles from './CookieWall.module.css';

const PURPOSES: readonly string[] = [
  'Personalised ads',
  'Ad measurement',
  'Audience insights',
  'Product development',
];

const PARTNERS: readonly string[] = [
  'Trackwell & Sons',
  'Pixel Harbour',
  'Lookalike Ltd',
  'Hundred Eyes Data',
];

const NOTICE_DURATION_MS = 3000;

type Tab = 'purposes' | 'partners';
type Toggles = Record<string, boolean>;

function allOn(names: readonly string[]): Toggles {
  return Object.fromEntries(names.map((name) => [name, true]));
}

function countOn(toggles: Toggles): number {
  return Object.values(toggles).filter(Boolean).length;
}

export function CookieWall({ onSolve, onFail }: LevelProps): JSX.Element {
  const [activeTab, setActiveTab] = useState<Tab>('purposes');
  const [purposes, setPurposes] = useState<Toggles>(() => allOn(PURPOSES));
  const [partners, setPartners] = useState<Toggles>(() => allOn(PARTNERS));
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (notice === null) return undefined;
    const timeout = window.setTimeout(() => setNotice(null), NOTICE_DURATION_MS);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const selectTab = (tab: Tab): void => {
    if (tab === activeTab) return;
    // The dark pattern: leaving the partners tab quietly restores every partner.
    if (tab === 'purposes' && countOn(partners) < PARTNERS.length) {
      setPartners(allOn(PARTNERS));
      setNotice('Partner preferences restored to recommended settings.');
    }
    setActiveTab(tab);
  };

  const saveChoices = (): void => {
    const stillOn = countOn(purposes) + countOn(partners);
    if (stillOn === 0) {
      onSolve();
      return;
    }
    setNotice(`Saved, with ${pluralize(stillOn, 'setting')} still on.`);
  };

  const isPurposes = activeTab === 'purposes';
  const names = isPurposes ? PURPOSES : PARTNERS;
  const toggles = isPurposes ? purposes : partners;
  const setToggles = isPurposes ? setPurposes : setPartners;

  return (
    <div className={`${ui.surface} ${styles.page}`}>
      <div className={styles.site} aria-hidden="true">
        <p className={styles.masthead}>The Daily Scroll</p>
        <p className={styles.headline}>Local man reads entire cookie policy, reports feeling fine</p>
        <div className={styles.lines} />
      </div>

      <div className={styles.banner} role="dialog" aria-modal="true" aria-labelledby="cookie-title">
        <h2 id="cookie-title">We value your privacy</h2>
        <p className={ui.muted}>
          We and our partners use cookies to improve your experience, measure ads and get to know you
          better than you know yourself.
        </p>

        <div className={styles.tabs} role="tablist" aria-label="Cookie settings">
          {(['purposes', 'partners'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={styles.tab}
              onClick={() => selectTab(tab)}
            >
              {tab === 'purposes' ? 'Purposes' : 'Partners'}
            </button>
          ))}
        </div>

        <ul className={styles.toggles} role="tabpanel">
          {names.map((name) => (
            <li key={name}>
              <label className={styles.toggleRow}>
                <span>{name}</span>
                <input
                  type="checkbox"
                  role="switch"
                  className={styles.switch}
                  checked={toggles[name] ?? false}
                  onChange={(event) => {
                    const isOn = event.target.checked;
                    setToggles((previous) => ({ ...previous, [name]: isOn }));
                  }}
                />
              </label>
            </li>
          ))}
        </ul>

        <p className={styles.notice} role="status">
          {notice}
        </p>

        <div className={styles.actions}>
          <button type="button" className={ui.link} onClick={saveChoices}>
            Save choices
          </button>
          <button
            type="button"
            className={`${ui.button} ${ui.primary} ${styles.acceptAll}`}
            onClick={() => onFail('You accepted everything. All eight settings are now on. Try again.')}
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
