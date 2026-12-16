// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import './er-segmented-control';
import {
  type ErSegment,
  type ErSegmentedControl,
} from './er-segmented-control';

describe('ErSegmentedControl', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  test('supports single-select radiogroup with arrow keys and change event', async () => {
    container.innerHTML = `
      <er-segmented-control value="week" label="View range">
        <er-segment value="day">Day</er-segment>
        <er-segment value="week">Week</er-segment>
        <er-segment value="month">Month</er-segment>
      </er-segmented-control>
    `;

    const control = container.querySelector(
      'er-segmented-control',
    ) as ErSegmentedControl;
    const [day, week, month] = Array.from(
      container.querySelectorAll('er-segment'),
    ) as ErSegment[];

    await Promise.all([
      control.updateComplete,
      day.updateComplete,
      week.updateComplete,
      month.updateComplete,
    ]);

    expect(week.selected).toBe(true);
    expect(week.getAttribute('role')).toBe('radio');
    expect(week.getAttribute('aria-checked')).toBe('true');
    expect(week.getAttribute('tabindex')).toBe('0');
    expect(day.getAttribute('tabindex')).toBe('-1');

    const changeSpy = vi.fn();
    control.addEventListener('change', changeSpy);

    week.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }),
    );
    await Promise.all([control.updateComplete, month.updateComplete]);

    expect(control.value).toBe('month');
    expect(month.selected).toBe(true);
    expect(changeSpy).toHaveBeenCalledTimes(1);
    expect(changeSpy.mock.calls[0][0].detail).toEqual({
      value: 'month',
      values: ['month'],
    });
  });

  test('supports multi-select mode with aria-pressed', async () => {
    container.innerHTML = `
      <er-segmented-control multiple label="Filters">
        <er-segment value="math">Math</er-segment>
        <er-segment value="science">Science</er-segment>
      </er-segmented-control>
    `;

    const control = container.querySelector(
      'er-segmented-control',
    ) as ErSegmentedControl;
    control.values = ['math'];
    const [math, science] = Array.from(
      container.querySelectorAll('er-segment'),
    ) as ErSegment[];

    await Promise.all([
      control.updateComplete,
      math.updateComplete,
      science.updateComplete,
    ]);

    expect(math.getAttribute('role')).toBe('button');
    expect(math.getAttribute('aria-pressed')).toBe('true');
    expect(science.getAttribute('aria-pressed')).toBe('false');

    const changeSpy = vi.fn();
    control.addEventListener('change', changeSpy);

    science.click();
    await Promise.all([control.updateComplete, science.updateComplete]);

    expect(control.values).toEqual(['math', 'science']);
    expect(science.getAttribute('aria-pressed')).toBe('true');
    expect(changeSpy).toHaveBeenCalledTimes(1);
    expect(changeSpy.mock.calls[0][0].detail.values).toEqual([
      'math',
      'science',
    ]);
  });
});
