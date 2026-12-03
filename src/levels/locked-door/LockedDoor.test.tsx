import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderLevel } from '@/test/renderLevel';
import { LockedDoor } from './LockedDoor';

describe('LockedDoor', () => {
  it('should keep Continue disabled until the terms are accepted', () => {
    renderLevel(LockedDoor);
    expect(screen.getByRole('button', { name: 'Continue' })).toBeDisabled();
  });

  it('should solve once the checkbox at the end of the terms is ticked', async () => {
    const user = userEvent.setup();
    const { onSolve } = renderLevel(LockedDoor);
    await user.click(screen.getByLabelText('I have read and accept the terms'));
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    expect(onSolve).toHaveBeenCalledOnce();
  });

  it('should place the checkbox inside the scrolling terms box', () => {
    renderLevel(LockedDoor);
    const terms = screen.getByRole('region', { name: 'Terms of service' });
    expect(terms).toContainElement(screen.getByLabelText('I have read and accept the terms'));
  });
});
