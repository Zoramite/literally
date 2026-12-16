// @vitest-environment jsdom
import { afterEach, describe, expect, test } from 'vitest';

import {
  designTokensCss,
  injectDesignTokens,
  rootDesignTokensCss,
} from './tokens';

describe('design tokens', () => {
  afterEach(() => {
    document.getElementById('littoral-design-tokens')?.remove();
  });

  test('exports spacing, grid, typography, and color alias tokens', () => {
    const text = designTokensCss.cssText;
    expect(text).toContain('--space-small:');
    expect(text).toContain('--grid-margin:');
    expect(text).toContain('--grid-gap:');
    expect(text).toContain('--er-sys-body-font-size-medium:');
    expect(text).toContain('--er-color-primary:');
  });

  test('scopes rootDesignTokensCss to :root', () => {
    expect(rootDesignTokensCss.cssText).toContain(':root');
    expect(rootDesignTokensCss.cssText).toContain('--space-medium:');
  });

  test('injectDesignTokens injects once idempotently', () => {
    injectDesignTokens();
    injectDesignTokens();

    const styles = document.querySelectorAll('#littoral-design-tokens');
    expect(styles.length).toBe(1);
    expect(styles[0].textContent).toContain('--space-small:');
  });
});
