import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderLevel } from '@/test/renderLevel';
import { NinetyNine, STALL_PERCENT, TICK_MS } from './NinetyNine';

function setVisibility(state: DocumentVisibilityState): void {
  Object.defineProperty(document, 'visibilityState', { value: state, configurable: true });
  document.dispatchEvent(new Event('visibilitychange'));
}

describe('NinetyNine', () => {
  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true });
  });

  it('should stall at 99 percent while the page is visible', () => {
    vi.useFakeTimers();
    renderLevel(NinetyNine);
    // Each tick schedules the next after a render, so advance one tick at a time.
    for (let tick = 0; tick < 200; tick += 1) {
      act(() => {
        vi.advanceTimersByTime(TICK_MS);
      });
    }
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', String(STALL_PERCENT));
    expect(screen.queryByRole('button', { name: 'Restart now' })).not.toBeInTheDocument();
  });

  it('should refuse to cancel', async () => {
    const user = userEvent.setup();
    renderLevel(NinetyNine);
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.getByRole('status')).toHaveTextContent(/You cannot cancel at \d+%\./);
  });

  it('should finish once the page is hidden and solve on restart', async () => {
    const user = userEvent.setup();
    const { onSolve } = renderLevel(NinetyNine);
    act(() => {
      setVisibility('hidden');
      setVisibility('visible');
    });
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
    await user.click(screen.getByRole('button', { name: 'Restart now' }));
    expect(onSolve).toHaveBeenCalledOnce();
  });
});
