import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderLevel } from '@/test/renderLevel';
import { HiddenStepper } from './HiddenStepper';

describe('HiddenStepper', () => {
  it('should loop back to the first step when Next is pressed on step 3', async () => {
    const user = userEvent.setup();
    renderLevel(HiddenStepper);
    const next = screen.getByRole('button', { name: 'Next' });
    await user.click(next);
    await user.click(next);
    expect(screen.getByRole('heading', { name: 'Preferences' })).toBeInTheDocument();
    await user.click(next);
    expect(screen.getByRole('heading', { name: 'Account' })).toBeInTheDocument();
  });

  it('should claim there are only three steps', () => {
    renderLevel(HiddenStepper);
    expect(screen.getByText('Step 1 of 3')).toBeInTheDocument();
  });

  it('should solve from the hidden fourth step', async () => {
    const user = userEvent.setup();
    const { onSolve } = renderLevel(HiddenStepper);
    await user.click(screen.getByRole('button', { name: '4' }));
    await user.click(screen.getByRole('button', { name: 'Finish setup' }));
    expect(onSolve).toHaveBeenCalledOnce();
  });

  it('should let keyboard users reach the fourth dot', async () => {
    const user = userEvent.setup();
    renderLevel(HiddenStepper);
    const fourthDot = screen.getByRole('button', { name: '4' });
    while (document.activeElement !== fourthDot) {
      await user.tab();
    }
    await user.keyboard('{Enter}');
    expect(screen.getByRole('heading', { name: 'Review' })).toBeInTheDocument();
  });
});
