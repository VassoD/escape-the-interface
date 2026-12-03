import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderLevel } from '@/test/renderLevel';
import { AreYouSure } from './AreYouSure';

describe('AreYouSure', () => {
  it('should open two dialogs for every one that is closed', async () => {
    const user = userEvent.setup();
    renderLevel(AreYouSure);
    await user.click(screen.getByRole('button', { name: 'Unsubscribe' }));
    expect(screen.getAllByRole('dialog')).toHaveLength(1);
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.getAllByRole('dialog')).toHaveLength(2);
  });

  it('should cap the number of open dialogs', async () => {
    const user = userEvent.setup();
    renderLevel(AreYouSure);
    await user.click(screen.getByRole('button', { name: 'Unsubscribe' }));
    for (let round = 0; round < 20; round += 1) {
      const closeButtons = screen.getAllByRole('button', { name: 'Close' });
      const topClose = closeButtons.at(-1);
      if (topClose) await user.click(topClose);
    }
    expect(screen.getAllByRole('dialog')).toHaveLength(14);
  });

  it('should fail when the player chooses to stay', async () => {
    const user = userEvent.setup();
    const { onFail } = renderLevel(AreYouSure);
    await user.click(screen.getByRole('button', { name: 'Unsubscribe' }));
    await user.click(screen.getByRole('button', { name: 'Stay subscribed' }));
    expect(onFail).toHaveBeenCalledWith('You stayed subscribed. Try again.');
  });

  it('should solve when Escape is pressed with dialogs open', async () => {
    const user = userEvent.setup();
    const { onSolve } = renderLevel(AreYouSure);
    await user.click(screen.getByRole('button', { name: 'Unsubscribe' }));
    await user.click(screen.getByRole('button', { name: 'Close' }));
    await user.keyboard('{Escape}');
    expect(onSolve).toHaveBeenCalledOnce();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('should ignore Escape before any dialog is open', async () => {
    const user = userEvent.setup();
    const { onSolve } = renderLevel(AreYouSure);
    await user.keyboard('{Escape}');
    expect(onSolve).not.toHaveBeenCalled();
  });
});
