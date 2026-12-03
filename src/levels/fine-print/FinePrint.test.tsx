import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderLevel } from '@/test/renderLevel';
import { FinePrint, generateAccessCode } from './FinePrint';

function readHiddenCode(): string {
  const text = screen.getByText(/Your access code is [A-Z]+-\d{4}\./).textContent ?? '';
  const match = /([A-Z]+-\d{4})/.exec(text);
  if (!match?.[1]) throw new Error('Access code not found on the page');
  return match[1];
}

describe('FinePrint', () => {
  it('should build codes from a word and a four digit number', () => {
    expect(generateAccessCode(() => 0)).toBe('OLIVE-1000');
    expect(generateAccessCode(() => 0.99999)).toBe('LANTERN-9999');
  });

  it('should show an error for a wrong code', async () => {
    const user = userEvent.setup();
    const { onSolve } = renderLevel(FinePrint);
    await user.type(screen.getByLabelText('Access code'), 'WRONG-0000');
    await user.click(screen.getByRole('button', { name: 'Unlock' }));
    expect(onSolve).not.toHaveBeenCalled();
    expect(screen.getByText('That code does not match. Check the letter again.')).toBeInTheDocument();
  });

  it('should solve with the hidden code, ignoring case and spaces', async () => {
    const user = userEvent.setup();
    const { onSolve } = renderLevel(FinePrint);
    const code = readHiddenCode();
    await user.type(screen.getByLabelText('Access code'), ` ${code.toLowerCase()} `);
    await user.click(screen.getByRole('button', { name: 'Unlock' }));
    expect(onSolve).toHaveBeenCalledOnce();
  });
});
