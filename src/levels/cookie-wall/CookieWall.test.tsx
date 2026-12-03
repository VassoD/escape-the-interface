import { screen, within } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderLevel } from '@/test/renderLevel';
import { CookieWall } from './CookieWall';

async function switchOffAll(user: UserEvent): Promise<void> {
  const panel = screen.getByRole('tabpanel');
  for (const toggle of within(panel).getAllByRole('switch')) {
    if ((toggle as HTMLInputElement).checked) await user.click(toggle);
  }
}

describe('CookieWall', () => {
  it('should fail when Accept all is pressed', async () => {
    const user = userEvent.setup();
    const { onFail, onSolve } = renderLevel(CookieWall);
    await user.click(screen.getByRole('button', { name: 'Accept all' }));
    expect(onFail).toHaveBeenCalledOnce();
    expect(onSolve).not.toHaveBeenCalled();
  });

  it('should restore every partner when the player returns to Purposes', async () => {
    const user = userEvent.setup();
    renderLevel(CookieWall);
    await user.click(screen.getByRole('tab', { name: 'Partners' }));
    await switchOffAll(user);
    await user.click(screen.getByRole('tab', { name: 'Purposes' }));
    await user.click(screen.getByRole('tab', { name: 'Partners' }));
    for (const toggle of screen.getAllByRole('switch')) {
      expect(toggle).toBeChecked();
    }
  });

  it('should report settings still on instead of solving', async () => {
    const user = userEvent.setup();
    const { onSolve } = renderLevel(CookieWall);
    await switchOffAll(user);
    await user.click(screen.getByRole('button', { name: 'Save choices' }));
    expect(onSolve).not.toHaveBeenCalled();
    expect(screen.getByRole('status')).toHaveTextContent('Saved, with 4 settings still on.');
  });

  it('should solve when purposes then partners are switched off and saved', async () => {
    const user = userEvent.setup();
    const { onSolve } = renderLevel(CookieWall);
    await switchOffAll(user);
    await user.click(screen.getByRole('tab', { name: 'Partners' }));
    await switchOffAll(user);
    await user.click(screen.getByRole('button', { name: 'Save choices' }));
    expect(onSolve).toHaveBeenCalledOnce();
  });
});
