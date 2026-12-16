// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import './er-card';
import { type ErCard } from './er-card';

describe('ErCard', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  test('adds keyboard a11y for class="link" without activating on nested button keydown', async () => {
    const card = document.createElement('er-card') as ErCard;
    card.classList.add('link');
    const nestedBtn = document.createElement('button');
    nestedBtn.textContent = 'Action';
    card.appendChild(nestedBtn);
    container.appendChild(card);
    await card.updateComplete;

    expect(card.getAttribute('role')).toBe('button');
    expect(card.getAttribute('tabindex')).toBe('0');

    const cardClickSpy = vi.fn();
    card.addEventListener('click', cardClickSpy);

    // Keydown originating on nested button should not trigger host card click.
    nestedBtn.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }),
    );
    expect(cardClickSpy).not.toHaveBeenCalled();

    // Keydown directly on the card activates it.
    card.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }),
    );
    expect(cardClickSpy).toHaveBeenCalledTimes(1);
  });

  test('does not add role="button" to non-interactive cards', async () => {
    const card = document.createElement('er-card') as ErCard;
    card.textContent = 'Static content';
    container.appendChild(card);
    await card.updateComplete;

    expect(card.hasAttribute('role')).toBe(false);
    expect(card.hasAttribute('tabindex')).toBe(false);
  });
});
