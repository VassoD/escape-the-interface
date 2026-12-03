import { useEffect, useState, type JSX } from 'react';
import { formatDuration } from '@/game/progress';

const TICK_MS = 1000;

interface ElapsedTimeProps {
  startedAt: number;
  className?: string;
}

export function ElapsedTime({ startedAt, className }: ElapsedTimeProps): JSX.Element {
  const [now, setNow] = useState(() => performance.now());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(performance.now()), TICK_MS);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className={className} aria-label="Time on this level">
      {formatDuration(now - startedAt)}
    </span>
  );
}
