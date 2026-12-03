import type { JSX } from 'react';
import { formatDuration, pluralize } from '@/game/progress';
import type { LevelDefinition, LevelResult } from '@/game/types';
import button from '@/ui/Button.module.css';
import styles from './LessonScreen.module.css';

interface LessonScreenProps {
  level: LevelDefinition;
  index: number;
  total: number;
  result: LevelResult;
  onNext: () => void;
  onExit: () => void;
}

function describeResult(result: LevelResult): string {
  const hints = result.hintsUsed === 0 ? 'no hints' : pluralize(result.hintsUsed, 'hint');
  const fails = result.fails === 0 ? 'no fails' : pluralize(result.fails, 'fail');
  return `Solved in ${formatDuration(result.durationMs)}, with ${hints} and ${fails}.`;
}

export function LessonScreen({ level, index, total, result, onNext, onExit }: LessonScreenProps): JSX.Element {
  const isLast = index === total - 1;

  return (
    <main className={styles.screen}>
      <p className={styles.context}>
        Level {index + 1} of {total}: {level.title}
      </p>
      <h1 className={styles.headline}>{level.lesson.headline}</h1>
      <p className={styles.body}>{level.lesson.body}</p>
      <p className={styles.result}>{describeResult(result)}</p>
      <div className={styles.actions}>
        <button type="button" className={button.primary} onClick={onNext} autoFocus>
          {isLast ? 'See your results' : 'Next level'}
        </button>
        <button type="button" className={button.quiet} onClick={onExit}>
          All levels
        </button>
      </div>
    </main>
  );
}
