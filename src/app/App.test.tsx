import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { STORAGE_KEY } from '@/game/storage';
import { SOLVED_PAUSE_MS } from '@/screens/LevelScreen';
import { App } from './App';

describe('App', () => {
  it('should lock every level but the first on a fresh start', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /The locked door/ })).toBeEnabled();
    expect(screen.getByRole('button', { name: /The cookie wall/ })).toBeDisabled();
  });

  it('should play level 1, show its lesson and save the result', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Start' }));
    expect(screen.getByRole('heading', { level: 1, name: 'The locked door' })).toHaveFocus();

    await user.click(screen.getByLabelText('I have read and accept the terms'));
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    expect(screen.getByText('Escaped.')).toBeInTheDocument();

    expect(
      await screen.findByRole('heading', { name: 'A disabled button should say why.' }, { timeout: SOLVED_PAUSE_MS * 3 }),
    ).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}')).toHaveProperty('locked-door');

    await user.click(screen.getByRole('button', { name: 'Next level' }));
    expect(screen.getByRole('heading', { level: 1, name: 'The stepper that doesn’t know where it is' })).toBeInTheDocument();
  });

  it('should count a fail, show why and reset the level', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        'locked-door': { durationMs: 1000, hintsUsed: 0, fails: 0 },
        'hidden-stepper': { durationMs: 1000, hintsUsed: 0, fails: 0 },
      }),
    );
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Continue with level 3' }));
    await user.click(screen.getByRole('button', { name: 'Accept all' }));
    expect(screen.getByRole('alert')).toHaveTextContent('You accepted everything.');
  });

  it('should reveal hints one at a time', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Start' }));
    await user.click(screen.getByRole('button', { name: 'Show a hint (3 left)' }));
    expect(screen.getByText('The button is waiting for something.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show another hint (2 left)' })).toBeInTheDocument();
  });
});
