// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import './er-dialog';
import { type ErDialog } from './er-dialog';

describe('ErDialog', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  test('renders native <dialog> with header, default, and actions slots', async () => {
    const el = document.createElement('er-dialog') as ErDialog;
    el.setAttribute('label', 'Confirm action');
    container.appendChild(el);
    await el.updateComplete;

    const dialog = el.shadowRoot?.querySelector('dialog');
    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute('aria-label')).toBe('Confirm action');
    expect(dialog?.getAttribute('closedby')).toBe('any');
    expect(el.shadowRoot?.querySelector('slot[name="header"]')).not.toBeNull();
    expect(el.shadowRoot?.querySelector('slot[name="actions"]')).not.toBeNull();
  });

  test('sets closedby="none" and prevents cancel when no-auto-close is set', async () => {
    const el = document.createElement('er-dialog') as ErDialog;
    el.noAutoClose = true;
    container.appendChild(el);
    await el.updateComplete;

    const dialog = el.shadowRoot?.querySelector('dialog');
    expect(dialog?.getAttribute('closedby')).toBe('none');

    const cancelEvt = new Event('cancel', { cancelable: true });
    dialog?.dispatchEvent(cancelEvt);
    expect(cancelEvt.defaultPrevented).toBe(true);
  });

  test('opens via showModal (or open fallback) and dispatches opened and closed events', async () => {
    const el = document.createElement('er-dialog') as ErDialog;
    container.appendChild(el);
    await el.updateComplete;

    const openedSpy = vi.fn();
    const closedSpy = vi.fn();
    el.addEventListener('opened', openedSpy);
    el.addEventListener('closed', closedSpy);

    el.show();
    await el.updateComplete;
    expect(openedSpy).toHaveBeenCalledTimes(1);
    expect(el.isOpen).toBe(true);

    el.close('confirm');
    await el.updateComplete;
    expect(closedSpy).toHaveBeenCalledTimes(1);
    expect(el.isOpen).toBe(false);
  });

  test('defines overscroll-behavior containment and sizing classes in styles', () => {
    const styles = (customElements.get('er-dialog') as typeof ErDialog).styles;
    const combined = (Array.isArray(styles) ? styles : [styles])
      .map((s) => s.toString())
      .join('\n');

    expect(combined).toContain('overscroll-behavior: contain');
    expect(combined).toContain(':host(.small)');
    expect(combined).toContain(':host(.large)');
    expect(combined).toContain(':host(.full)');
  });
});
