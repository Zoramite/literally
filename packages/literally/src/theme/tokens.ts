import { css } from 'lit';

/**
 * Core non-color design tokens (typography, spacing, grid, animation timing,
 * and `--er-color-*` aliases mapped to `--md-sys-color-*`).
 *
 * Reused by `ThemeMixin` on `:host` and exported for standalone `:root` usage
 * (e.g. Storybook, static SSG pages, or top-layer elements outside a ThemeMixin host).
 */
export const designTokensCss = css`
  --er-sys-body-font-size-xxsmall: clamp(10px, 1.4323vw, 12px);
  --er-sys-body-font-size-xsmall: clamp(12px, 1.6927vw, 14px);
  --er-sys-body-font-size-small: clamp(14px, 1.9531vw, 16px);
  --er-sys-body-font-size-medium: clamp(16px, 2.2135vw, 18px);
  --er-sys-body-font-size-large: clamp(18px, 2.6042vw, 22px);
  --er-sys-body-font-size-xlarge: clamp(20px, 2.8646vw, 24px);
  --er-sys-body-font-size-xxlarge: clamp(26px, 3.6458vw, 32px);
  --er-sys-body-font-size-xxxlarge: clamp(32px, 4.4271vw, 38px);

  --er-sys-title-font-size-h1: clamp(32px, 4.6875vw, 40px);
  --er-sys-title-font-size-h2: clamp(28px, 3.9063vw, 34px);
  --er-sys-title-font-size-h3: clamp(22px, 3.125vw, 28px);
  --er-sys-title-font-size-h4: clamp(18px, 2.6042vw, 22px);
  --er-sys-title-font-size-h5: clamp(16px, 2.3438vw, 20px);
  --er-sys-title-font-size-h6: clamp(14px, 2.0833vw, 18px);

  --space-none: clamp(0px, 0vw, 0px);
  --space-xxsmall: clamp(1px, 0.2604vw, 2px);
  --space-xsmall: clamp(2px, 0.3906vw, 4px);
  --space-small: clamp(5px, 0.7813vw, 8px);
  --space-medium: clamp(12px, 1.8229vw, 16px);
  --space-large: clamp(18px, 2.6042vw, 24px);
  --space-xlarge: clamp(24px, 3.3854vw, 30px);
  --space-xxlarge: clamp(30px, 4.2969vw, 36px);
  --space-xxxlarge: clamp(36px, 5.0781vw, 42px);
  --space-xxxxlarge: clamp(42px, 6.5104vw, 58px);

  --animation-timing-xxxshort: 120ms;
  --animation-timing-xxshort: 250ms;
  --animation-timing-xshort: 500ms;
  --animation-timing-short: 1s;
  --animation-timing-medium: 2s;
  --animation-timing-long: 3s;
  --animation-timing-xlong: 5s;

  --grid-margin: clamp(18px, 2.6042vw, 24px);
  --grid-gap: clamp(14px, 2.0833vw, 18px);

  --body-font-optical-sizing: auto;
  --body-font-weight: 400;

  --title-font-optical-sizing: auto;
  --title-font-weight: 700;

  /* Design token aliases: --er-color-* mapped to --md-sys-color-* */
  --er-color-primary: var(--md-sys-color-primary);
  --er-color-on-primary: var(--md-sys-color-on-primary);
  --er-color-surface: var(--md-sys-color-surface);
  --er-color-on-surface: var(--md-sys-color-on-surface);
  --er-color-surface-variant: var(--md-sys-color-surface-variant);
  --er-color-on-surface-variant: var(--md-sys-color-on-surface-variant);
  --er-color-outline: var(--md-sys-color-outline);
  --er-color-outline-variant: var(--md-sys-color-outline-variant);
  --er-color-background: var(--md-sys-color-background);
  --er-color-on-background: var(--md-sys-color-on-background);
  --er-color-surface-container-lowest: var(
    --md-sys-color-surface-container-lowest
  );
  --er-color-surface-container-low: var(--md-sys-color-surface-container-low);
  --er-color-surface-container: var(--md-sys-color-surface-container);
  --er-color-surface-container-high: var(--md-sys-color-surface-container-high);
  --er-color-surface-container-highest: var(
    --md-sys-color-surface-container-highest
  );
`;

/**
 * Design tokens scoped to `:root` for adoption into `document.adoptedStyleSheets`
 * or injection into `<head>`.
 */
export const rootDesignTokensCss = css`
  :root {
    ${designTokensCss}
  }
`;

const DESIGN_TOKENS_STYLE_ID = 'littoral-design-tokens';

/**
 * Idempotently injects the `@littoral/literally` design tokens onto `:root`
 * for pages or components rendered outside a `ThemeMixin` host.
 */
export function injectDesignTokens(doc: Document = document): void {
  if (typeof doc === 'undefined') {
    return;
  }

  if (doc.getElementById(DESIGN_TOKENS_STYLE_ID)) {
    return;
  }

  const style = doc.createElement('style');
  style.id = DESIGN_TOKENS_STYLE_ID;
  style.textContent = rootDesignTokensCss.cssText;
  (doc.head ?? doc.documentElement)?.appendChild(style);
}
