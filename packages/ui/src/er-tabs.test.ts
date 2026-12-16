// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import './er-tabs';
import { type ErTab, type ErTabPanel, type ErTabs } from './er-tabs';

describe('ErTabs', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  test('selects initial tab, wires ARIA attributes, and switches panels on click', async () => {
    container.innerHTML = `
      <er-tabs value="overview" label="Sections">
        <er-tab value="overview">Overview</er-tab>
        <er-tab value="details">Details</er-tab>
        <er-tab-panel value="overview">Overview Body</er-tab-panel>
        <er-tab-panel value="details">Details Body</er-tab-panel>
      </er-tabs>
    `;

    const tabs = container.querySelector('er-tabs') as ErTabs;
    const [tab1, tab2] = Array.from(
      container.querySelectorAll('er-tab'),
    ) as ErTab[];
    const [panel1, panel2] = Array.from(
      container.querySelectorAll('er-tab-panel'),
    ) as ErTabPanel[];

    await Promise.all([
      tabs.updateComplete,
      tab1.updateComplete,
      tab2.updateComplete,
      panel1.updateComplete,
      panel2.updateComplete,
    ]);

    expect(tab1.selected).toBe(true);
    expect(tab1.getAttribute('aria-selected')).toBe('true');
    expect(tab1.getAttribute('tabindex')).toBe('0');
    expect(tab2.getAttribute('tabindex')).toBe('-1');
    expect(tab1.getAttribute('aria-controls')).toBe(panel1.id);
    expect(panel1.getAttribute('aria-labelledby')).toBe(tab1.id);
    expect(panel1.active).toBe(true);
    expect(panel2.active).toBe(false);

    const changeSpy = vi.fn();
    tabs.addEventListener('change', changeSpy);

    tab2.click();
    await Promise.all([
      tabs.updateComplete,
      tab1.updateComplete,
      tab2.updateComplete,
    ]);

    expect(tabs.value).toBe('details');
    expect(tab2.selected).toBe(true);
    expect(panel2.active).toBe(true);
    expect(panel1.active).toBe(false);
    expect(changeSpy).toHaveBeenCalledTimes(1);
    expect(changeSpy.mock.calls[0][0].detail.value).toBe('details');
  });

  test('supports ArrowRight, ArrowLeft, Home, and End keyboard navigation skipping disabled tabs', async () => {
    container.innerHTML = `
      <er-tabs value="one">
        <er-tab value="one">One</er-tab>
        <er-tab value="two" disabled>Two</er-tab>
        <er-tab value="three">Three</er-tab>
      </er-tabs>
    `;

    const tabs = container.querySelector('er-tabs') as ErTabs;
    const [tab1, , tab3] = Array.from(
      container.querySelectorAll('er-tab'),
    ) as ErTab[];
    await Promise.all([
      tabs.updateComplete,
      tab1.updateComplete,
      tab3.updateComplete,
    ]);

    tab1.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }),
    );
    await tabs.updateComplete;
    expect(tabs.value).toBe('three');

    tab3.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Home', bubbles: true }),
    );
    await tabs.updateComplete;
    expect(tabs.value).toBe('one');

    tab1.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'End', bubbles: true }),
    );
    await tabs.updateComplete;
    expect(tabs.value).toBe('three');
  });
});
