// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { ErButton } from './er-button';
import './er-button';

describe('ErButton', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    if (container) {
      container.remove();
    }
  });

  test('instantiates and renders ErButton with icon and label without needing expanded attribute', async () => {
    const button = document.createElement('er-button') as ErButton;
    button.setAttribute('icon', 'add');
    button.setAttribute('label', 'Add item');
    container.appendChild(button);
    await button.updateComplete;

    const icon = button.shadowRoot?.querySelector('er-icon');
    expect(icon).not.toBeNull();
    expect(icon?.getAttribute('icon')).toBe('add');
    expect(button.shadowRoot?.querySelector('.label')?.textContent).toBe(
      'Add item',
    );
  });

  test('renders with label only and does not render er-icon', async () => {
    const button = document.createElement('er-button') as ErButton;
    button.setAttribute('label', 'Save');
    container.appendChild(button);
    await button.updateComplete;

    const icon = button.shadowRoot?.querySelector('er-icon');
    expect(icon).toBeNull();
    expect(button.shadowRoot?.querySelector('.label')?.textContent).toBe(
      'Save',
    );
  });

  test('renders with icon only and does not render a visible label container', async () => {
    const button = document.createElement('er-button') as ErButton;
    button.setAttribute('icon', 'delete');
    container.appendChild(button);
    await button.updateComplete;

    const icon = button.shadowRoot?.querySelector('er-icon');
    expect(icon).not.toBeNull();
    expect(icon?.getAttribute('icon')).toBe('delete');
    expect(button.shadowRoot?.querySelector('.label')).toBeNull();
  });

  test('renders slotted content when label property is not specified', async () => {
    const button = document.createElement('er-button') as ErButton;
    button.textContent = 'Custom Text';
    container.appendChild(button);
    await button.updateComplete;

    const labelContainer = button.shadowRoot?.querySelector('.label');
    expect(labelContainer).not.toBeNull();
    const slot = labelContainer?.querySelector('slot');
    expect(slot).not.toBeNull();
  });

  test('supports icon-start and icon-end simultaneously', async () => {
    const button = document.createElement('er-button') as ErButton;
    button.setAttribute('icon-start', 'arrow_back');
    button.setAttribute('icon-end', 'arrow_forward');
    button.setAttribute('label', 'Navigate');
    container.appendChild(button);
    await button.updateComplete;

    const icons = button.shadowRoot?.querySelectorAll('er-icon');
    expect(icons?.length).toBe(2);
    expect(icons?.[0].getAttribute('icon')).toBe('arrow_back');
    expect(icons?.[1].getAttribute('icon')).toBe('arrow_forward');
  });

  test('defines icon fixed size and label height matching 1em so icon does not affect button height', () => {
    const styles = ErButton.styles;
    const styleStrings = (Array.isArray(styles) ? styles : [styles]).map((s) =>
      s.toString(),
    );
    const combinedStyles = styleStrings.join('\n');

    expect(combinedStyles).toContain('--er-icon-font-size');
    expect(combinedStyles).toContain('--er-button-font-size');

    // er-icon styles inside shadow DOM
    expect(combinedStyles).toMatch(/er-icon\s*{[^}]*height:\s*1em/);
    expect(combinedStyles).toMatch(/er-icon\s*{[^}]*width:\s*1em/);
    expect(combinedStyles).toMatch(/er-icon\s*{[^}]*border:\s*none/);

    // .label styles
    expect(combinedStyles).toMatch(/\.label\s*{[^}]*height:\s*1em/);
    expect(combinedStyles).toMatch(/\.label\s*{[^}]*line-height:\s*1/);
  });

  test('defines standard theme font size classes and responsive breakpoints in styles', () => {
    const styles = ErButton.styles;
    const styleStrings = (Array.isArray(styles) ? styles : [styles]).map((s) =>
      s.toString(),
    );
    const combinedStyles = styleStrings.join('\n');

    expect(combinedStyles).toContain('.fontSizeXxsmall');
    expect(combinedStyles).toContain('.fontSizeXsmall');
    expect(combinedStyles).toContain('.fontSizeSmall');
    expect(combinedStyles).toContain('.fontSizeMedium');
    expect(combinedStyles).toContain('.fontSizeLarge');
    expect(combinedStyles).toContain('.fontSizeXlarge');
    expect(combinedStyles).toContain('.fontSizeXxlarge');
    expect(combinedStyles).toContain('.fontSizeXxxlarge');

    expect(combinedStyles).toContain('.fontSmall');
    expect(combinedStyles).toContain('.fontMedium');
    expect(combinedStyles).toContain('.fontLarge');

    expect(combinedStyles).toContain('.fontSizeSmallOnMobile');
    expect(combinedStyles).toContain('--er-sys-body-font-size-small');
    expect(combinedStyles).toContain('--er-sys-body-font-size-large');
  });

  test('defines variants and theme classes in styles', () => {
    const styles = ErButton.styles;
    const styleStrings = (Array.isArray(styles) ? styles : [styles]).map((s) =>
      s.toString(),
    );
    const combinedStyles = styleStrings.join('\n');

    expect(combinedStyles).toContain('.primary');
    expect(combinedStyles).toContain('.secondary');
    expect(combinedStyles).toContain('.tertiary');
    expect(combinedStyles).toContain('.themePrimary');
    expect(combinedStyles).toContain('.themeSecondary');
    expect(combinedStyles).toContain('.themeTertiary');
    expect(combinedStyles).toContain('.themeError');
    expect(combinedStyles).toContain('--er-button-theme-foreground-color');
    expect(combinedStyles).toContain('--er-button-theme-outline-color');
    expect(combinedStyles).toContain('--er-button-min-height');
    expect(combinedStyles).toContain('--er-min-touch-target');
    expect(combinedStyles).toContain(':host(.wrap)');
  });

  test('sets role="button", tabindex="0", and activates on Enter and Space', async () => {
    const button = document.createElement('er-button') as ErButton;
    button.setAttribute('label', 'Submit');
    container.appendChild(button);
    await button.updateComplete;

    expect(button.getAttribute('role')).toBe('button');
    expect(button.getAttribute('tabindex')).toBe('0');

    const clickSpy = vi.fn();
    button.addEventListener('click', clickSpy);

    button.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }),
    );
    expect(clickSpy).toHaveBeenCalledTimes(1);

    button.dispatchEvent(
      new KeyboardEvent('keydown', { key: ' ', bubbles: true }),
    );
    button.dispatchEvent(
      new KeyboardEvent('keyup', { key: ' ', bubbles: true }),
    );
    expect(clickSpy).toHaveBeenCalledTimes(2);
  });

  test('blocks external click handlers and sets aria-disabled when disabled', async () => {
    const button = document.createElement('er-button') as ErButton;
    button.setAttribute('label', 'Disabled');
    button.setAttribute('disabled', '');
    container.appendChild(button);
    await button.updateComplete;

    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(button.getAttribute('tabindex')).toBe('-1');

    const clickSpy = vi.fn();
    button.addEventListener('click', clickSpy);
    button.click();

    expect(clickSpy).not.toHaveBeenCalled();
  });

  test('invokes popovertarget element on click', async () => {
    const popover = document.createElement('div');
    popover.id = 'test-menu';
    const toggleSpy = vi.fn();
    popover.togglePopover = toggleSpy;
    container.appendChild(popover);

    const button = document.createElement('er-button') as ErButton;
    button.setAttribute('label', 'Menu');
    button.setAttribute('popovertarget', 'test-menu');
    container.appendChild(button);
    await button.updateComplete;

    button.click();
    expect(toggleSpy).toHaveBeenCalledTimes(1);
  });

  test('renders native <a class="nav-link"> when path is set', async () => {
    const button = document.createElement('er-button') as ErButton;
    button.setAttribute('path', '/settings');
    button.setAttribute('label', 'Settings');
    container.appendChild(button);
    await button.updateComplete;

    const anchor = button.shadowRoot?.querySelector('a.nav-link');
    expect(anchor).not.toBeNull();
    expect(anchor?.getAttribute('href')).toBe('/settings');
    expect(button.hasAttribute('role')).toBe(false);
    expect(button.hasAttribute('tabindex')).toBe(false);
  });

  test('submits and resets external <form> referenced by form="id"', async () => {
    const form = document.createElement('form');
    form.id = 'external-dialog-form';
    const submitSpy = vi.fn((e: Event) => e.preventDefault());
    const resetSpy = vi.fn();
    form.addEventListener('submit', submitSpy);
    form.addEventListener('reset', resetSpy);
    container.appendChild(form);

    const submitBtn = document.createElement('er-button') as ErButton;
    submitBtn.setAttribute('type', 'submit');
    submitBtn.setAttribute('form', 'external-dialog-form');
    submitBtn.setAttribute('label', 'Save');
    container.appendChild(submitBtn);

    const resetBtn = document.createElement('er-button') as ErButton;
    resetBtn.setAttribute('type', 'reset');
    resetBtn.setAttribute('form', 'external-dialog-form');
    resetBtn.setAttribute('label', 'Reset');
    container.appendChild(resetBtn);

    await Promise.all([submitBtn.updateComplete, resetBtn.updateComplete]);

    submitBtn.click();
    expect(submitSpy).toHaveBeenCalledTimes(1);

    resetBtn.click();
    expect(resetSpy).toHaveBeenCalledTimes(1);
  });

  test('triggers implicit Enter-key submission on multi-input form for er-button[type="submit"]', async () => {
    const form = document.createElement('form');
    form.id = 'multi-input-form';
    const input1 = document.createElement('input');
    input1.type = 'text';
    const input2 = document.createElement('input');
    input2.type = 'password';
    form.append(input1, input2);

    const submitSpy = vi.fn((e: Event) => e.preventDefault());
    form.addEventListener('submit', submitSpy);
    container.appendChild(form);

    const submitBtn = document.createElement('er-button') as ErButton;
    submitBtn.setAttribute('type', 'submit');
    submitBtn.setAttribute('form', 'multi-input-form');
    submitBtn.setAttribute('label', 'Continue');
    container.appendChild(submitBtn);
    await submitBtn.updateComplete;

    input2.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Enter',
        bubbles: true,
        cancelable: true,
      }),
    );

    expect(submitSpy).toHaveBeenCalledTimes(1);
  });
});
