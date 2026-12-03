import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderLevel } from '@/test/renderLevel';
import { EndlessFeed } from './EndlessFeed';

function postCount(): number {
  return screen.getAllByRole('listitem').filter((item) => item.closest('ol') !== null).length;
}

describe('EndlessFeed', () => {
  it('should load more posts whenever the feed scrolls near the bottom', () => {
    const { container } = renderLevel(EndlessFeed);
    const before = postCount();
    // jsdom has no layout, so every scroll counts as near the bottom.
    fireEvent.scroll(container.firstElementChild as Element);
    expect(postCount()).toBe(before + 10);
  });

  it('should make the skip link the first stop for the keyboard', async () => {
    const user = userEvent.setup();
    renderLevel(EndlessFeed);
    await user.tab();
    expect(screen.getByRole('link', { name: 'Skip to footer' })).toHaveFocus();
  });

  it('should send the first Tab to the skip link even when the browser would skip links', () => {
    renderLevel(EndlessFeed);
    const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    window.dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(true);
    expect(screen.getByRole('link', { name: 'Skip to footer' })).toHaveFocus();
  });

  it('should leave Tab alone once focus is past the feed', () => {
    renderLevel(EndlessFeed);
    screen.getByRole('button', { name: 'Contact us' }).focus();
    const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    window.dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(false);
  });

  it('should stop loading after skipping and solve from Contact us', async () => {
    const user = userEvent.setup();
    const { container, onSolve } = renderLevel(EndlessFeed);
    await user.click(screen.getByRole('link', { name: 'Skip to footer' }));
    expect(screen.getByRole('heading', { name: 'Company' })).toHaveFocus();
    const before = postCount();
    fireEvent.scroll(container.firstElementChild as Element);
    expect(postCount()).toBe(before);
    await user.click(screen.getByRole('button', { name: 'Contact us' }));
    expect(onSolve).toHaveBeenCalledOnce();
  });
});
