import './er-icon';
import { NavigationMixin } from '@littoral/literally/navigation/navigation.mixin';
import { breakpoints } from '@littoral/literally/structure/devices';
import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

import { InteractiveA11yController } from './interactive-a11y.controller';

/**
 * Chip element for displaying info in a stylized way.
 *
 * @cssclass alignSelfCenter - Align the chip to the center of the cross axis.
 * @cssclass justifySelfCenter - Justify the chip to the center of the main axis.
 * @cssclass justifySelfFlexEnd - Justify the chip to the flex-end.
 * @cssclass full - Make the chip take the full width of its parent container.
 * @cssclass center - Center the text inside the chip.
 * @cssclass primary - Style the chip with the primary theme color.
 * @cssclass secondary - Style the chip with the secondary outline theme.
 * @cssclass tertiary - Style the chip with the tertiary text theme.
 * @cssclass capitalize - Capitalize the text in the chip.
 * @cssclass wrap - Enable text wrapping for the chip contents.
 * @cssclass themePrimary - Apply primary theme color.
 * @cssclass themePrimaryContainer - Apply primary-container theme color.
 * @cssclass themeSecondary - Apply secondary theme color.
 * @cssclass themeSecondaryContainer - Apply secondary-container theme color.
 * @cssclass themeTertiary - Apply tertiary theme color.
 * @cssclass themeTertiaryContainer - Apply tertiary-container theme color.
 * @cssclass themeError - Apply error theme color.
 * @cssclass themeErrorContainer - Apply error-container theme color.
 * @cssclass themeSurface - Apply surface theme color.
 * @cssclass themeSurfaceVariant - Apply surface-variant theme color.
 * @cssclass themeSurfaceContainer - Apply surface-container theme color.
 * @cssclass themeSurfaceContainerLow - Apply surface-container-low theme color.
 * @cssclass link - Make the chip hoverable with a pointer cursor.
 * @cssclass fontSizeXxsmall - Apply extra-extra-small body font size. Supports breakpoint suffixes (e.g. fontSizeXxsmallOnMobile).
 * @cssclass fontSizeXsmall - Apply extra-small body font size. Supports breakpoint suffixes (e.g. fontSizeXsmallOnMobile).
 * @cssclass fontSizeSmall - Apply small body font size. Supports breakpoint suffixes (e.g. fontSizeSmallOnMobile).
 * @cssclass fontSizeMedium - Apply medium body font size. Supports breakpoint suffixes (e.g. fontSizeMediumOnMobile).
 * @cssclass fontSizeLarge - Apply large body font size. Supports breakpoint suffixes (e.g. fontSizeLargeOnMobile).
 * @cssclass fontSizeXlarge - Apply extra-large body font size. Supports breakpoint suffixes (e.g. fontSizeXlargeOnMobile).
 * @cssclass fontSizeXxlarge - Apply double-extra-large body font size. Supports breakpoint suffixes (e.g. fontSizeXxlargeOnMobile).
 * @cssclass fontSizeXxxlarge - Apply triple-extra-large body font size. Supports breakpoint suffixes (e.g. fontSizeXxxlargeOnMobile).
 * @cssclass fontXxsmall - Alias for fontSizeXxsmall. Supports breakpoint suffixes.
 * @cssclass fontXsmall - Alias for fontSizeXsmall. Supports breakpoint suffixes.
 * @cssclass fontSmall - Alias for fontSizeSmall. Supports breakpoint suffixes.
 * @cssclass fontMedium - Alias for fontSizeMedium. Supports breakpoint suffixes.
 * @cssclass fontLarge - Alias for fontSizeLarge. Supports breakpoint suffixes.
 * @cssclass fontXlarge - Alias for fontSizeXlarge. Supports breakpoint suffixes.
 * @cssclass fontXxlarge - Alias for fontSizeXxlarge. Supports breakpoint suffixes.
 * @cssclass fontXxxlarge - Alias for fontSizeXxxlarge. Supports breakpoint suffixes.
 */
@customElement('er-chip')
export class ErChip extends NavigationMixin(LitElement) {
  static styles = [
    css`
      :host {
        align-items: center;
        background-color: var(
          --er-chip-background-color,
          var(--er-chip-theme-background-color, var(--md-sys-color-surface))
        );
        border: var(--er-chip-border-width, 1px)
          var(--er-chip-border-style, solid)
          var(--er-chip-border-color, transparent);
        border-radius: var(--er-chip-border-radius, var(--space-small));
        box-sizing: border-box;
        color: var(
          --er-chip-color,
          var(--er-chip-theme-color, var(--md-sys-color-on-surface))
        );
        display: inline-flex;
        flex-direction: row;
        flex-wrap: nowrap;
        font-family: var(--er-chip-font-family, var(--body-font-family));
        font-optical-sizing: var(
          --er-chip-font-optical-sizing,
          var(--body-font-optical-sizing)
        );
        font-size: var(--er-chip-font-size, var(--er-sys-body-font-size-small));
        font-weight: var(--er-chip-font-weight, var(--body-font-weight));
        --er-icon-font-size: var(
          --er-chip-icon-font-size,
          var(--er-chip-font-size, 1em)
        );
        --er-icon-on-color: var(
          --er-chip-color,
          var(--er-chip-theme-color, var(--md-sys-color-on-surface))
        );
        gap: var(--space-small);
        line-height: 1;
        padding: var(--space-xsmall) var(--space-small);
        position: relative;
        white-space: nowrap;
      }

      :host(:focus-visible) {
        outline: 2px solid var(--md-sys-color-primary);
        outline-offset: 2px;
      }

      :host([disabled]) {
        cursor: initial;
        opacity: 0.5;
      }

      :host(.alignSelfCenter) {
        align-self: center;
      }

      :host(.justifySelfCenter) {
        justify-self: center;
      }

      :host(.justifySelfFlexEnd) {
        justify-self: flex-end;
      }

      :host(.full) {
        box-sizing: border-box;
        width: 100%;
      }

      :host(.center) {
        justify-content: center;
        text-align: center;
      }

      :host(.primary) {
        --er-chip-background-color: var(--er-chip-theme-background-color);
        --er-chip-color: var(--er-chip-theme-color);
        --er-icon-color: var(--er-chip-theme-background-color);
        --er-icon-on-color: var(--er-chip-theme-color);
      }

      :host(.secondary) {
        --er-chip-background-color: transparent;
        --er-chip-border-color: var(
          --er-chip-theme-outline-color,
          var(--er-chip-theme-background-color)
        );
        --er-chip-color: var(
          --er-chip-theme-foreground-color,
          var(--er-chip-theme-background-color)
        );
        --er-icon-on-color: var(
          --er-chip-theme-foreground-color,
          var(--er-chip-theme-background-color)
        );
      }

      :host(.tertiary) {
        --er-chip-background-color: transparent;
        --er-chip-color: var(
          --er-chip-theme-foreground-color,
          var(--er-chip-theme-background-color)
        );
        --er-icon-on-color: var(
          --er-chip-theme-foreground-color,
          var(--er-chip-theme-background-color)
        );
      }

      :host([selected]),
      :host([aria-pressed='true']) {
        background-color: var(
          --er-chip-selected-background-color,
          var(--md-sys-color-primary-container)
        );
        border-color: var(
          --er-chip-selected-border-color,
          var(--md-sys-color-primary)
        );
        color: var(
          --er-chip-selected-color,
          var(--md-sys-color-on-primary-container)
        );
        --er-icon-on-color: var(
          --er-chip-selected-color,
          var(--md-sys-color-on-primary-container)
        );
      }

      :host(.themePrimary) {
        --er-chip-theme-background-color: var(--md-sys-color-primary);
        --er-chip-theme-color: var(--md-sys-color-on-primary);
      }

      :host(.themePrimaryContainer) {
        --er-chip-theme-background-color: var(--md-sys-color-primary-container);
        --er-chip-theme-color: var(--md-sys-color-on-primary-container);
      }

      :host(.themeSecondary) {
        --er-chip-theme-background-color: var(--md-sys-color-secondary);
        --er-chip-theme-color: var(--md-sys-color-on-secondary);
      }

      :host(.themeSecondaryContainer) {
        --er-chip-theme-background-color: var(
          --md-sys-color-secondary-container
        );
        --er-chip-theme-color: var(--md-sys-color-on-secondary-container);
      }

      :host(.themeTertiary) {
        --er-chip-theme-background-color: var(--md-sys-color-tertiary);
        --er-chip-theme-color: var(--md-sys-color-on-tertiary);
      }

      :host(.themeTertiaryContainer) {
        --er-chip-theme-background-color: var(
          --md-sys-color-tertiary-container
        );
        --er-chip-theme-color: var(--md-sys-color-on-tertiary-container);
      }

      :host(.themeError) {
        --er-chip-theme-background-color: var(--md-sys-color-error);
        --er-chip-theme-color: var(--md-sys-color-on-error);
      }

      :host(.themeErrorContainer) {
        --er-chip-theme-background-color: var(--md-sys-color-error-container);
        --er-chip-theme-color: var(--md-sys-color-on-error-container);
      }

      :host(.themeSurface) {
        --er-chip-theme-background-color: var(--md-sys-color-surface);
        --er-chip-theme-color: var(--md-sys-color-on-surface);
        --er-chip-theme-foreground-color: var(--md-sys-color-on-surface);
        --er-chip-theme-outline-color: var(--md-sys-color-outline-variant);
      }

      :host(.themeSurfaceVariant) {
        --er-chip-theme-background-color: var(--md-sys-color-surface-variant);
        --er-chip-theme-color: var(--md-sys-color-on-surface-variant);
        --er-chip-theme-foreground-color: var(
          --md-sys-color-on-surface-variant
        );
        --er-chip-theme-outline-color: var(--md-sys-color-outline-variant);
      }

      :host(.themeSurfaceContainer) {
        --er-chip-theme-background-color: var(--md-sys-color-surface-container);
        --er-chip-theme-color: var(--md-sys-color-on-surface);
        --er-chip-theme-foreground-color: var(--md-sys-color-on-surface);
        --er-chip-theme-outline-color: var(--md-sys-color-outline-variant);
      }

      :host(.themeSurfaceContainerLow) {
        --er-chip-theme-background-color: var(
          --md-sys-color-surface-container-low
        );
        --er-chip-theme-color: var(--md-sys-color-on-surface);
        --er-chip-theme-foreground-color: var(--md-sys-color-on-surface);
        --er-chip-theme-outline-color: var(--md-sys-color-outline-variant);
      }

      :host(.link:hover:not([disabled])),
      :host([path]:hover:not([disabled])),
      :host([href]:hover:not([disabled])) {
        cursor: pointer;
      }

      :host(.link.secondary:hover:not([disabled])),
      :host([path].secondary:hover:not([disabled])),
      :host([href].secondary:hover:not([disabled])) {
        --er-chip-background-color: var(--md-sys-color-surface-variant);
      }

      :host(.capitalize) {
        text-transform: capitalize;
      }

      .label {
        align-items: center;
        display: inline-flex;
        flex: 1 1 auto;
        gap: var(--space-xsmall);
        justify-content: inherit;
        min-width: 0;
      }

      .nav-link {
        align-items: inherit;
        color: inherit;
        display: inline-flex;
        flex-direction: inherit;
        flex-wrap: inherit;
        gap: inherit;
        justify-content: inherit;
        text-decoration: none;
        width: 100%;
      }

      .nav-link::after {
        border-radius: inherit;
        content: '';
        inset: 0;
        position: absolute;
      }

      .nav-link:focus-visible {
        outline: 2px solid var(--md-sys-color-primary);
        outline-offset: 2px;
      }

      er-icon {
        background-color: transparent;
        border: none;
        flex-shrink: 0;
      }

      ::slotted(*) {
        text-wrap: nowrap;
        white-space: nowrap;
      }

      :host(.wrap) {
        white-space: wrap;
        text-wrap: pretty;
      }

      :host(.wrap) .label {
        flex-wrap: wrap;
      }

      :host(.wrap)::slotted(*) {
        text-wrap: pretty;
        white-space: wrap;
      }
    `,
    // Targeted breakpoint styles.
    ...breakpoints.mixupStyles((breakpoint) => {
      const styling = css`
        :host(.fontSizeXxsmall${breakpoint?.targetClass ?? css``}),
        :host(.fontXxsmall${breakpoint?.targetClass ?? css``}) {
          --er-chip-font-size: var(--er-sys-body-font-size-xxsmall);
          font-size: var(--er-sys-body-font-size-xxsmall);
        }

        :host(.fontSizeXsmall${breakpoint?.targetClass ?? css``}),
        :host(.fontXsmall${breakpoint?.targetClass ?? css``}) {
          --er-chip-font-size: var(--er-sys-body-font-size-xsmall);
          font-size: var(--er-sys-body-font-size-xsmall);
        }

        :host(.fontSizeSmall${breakpoint?.targetClass ?? css``}),
        :host(.fontSmall${breakpoint?.targetClass ?? css``}) {
          --er-chip-font-size: var(--er-sys-body-font-size-small);
          font-size: var(--er-sys-body-font-size-small);
        }

        :host(.fontSizeMedium${breakpoint?.targetClass ?? css``}),
        :host(.fontMedium${breakpoint?.targetClass ?? css``}) {
          --er-chip-font-size: var(--er-sys-body-font-size-medium);
          font-size: var(--er-sys-body-font-size-medium);
        }

        :host(.fontSizeLarge${breakpoint?.targetClass ?? css``}),
        :host(.fontLarge${breakpoint?.targetClass ?? css``}) {
          --er-chip-font-size: var(--er-sys-body-font-size-large);
          font-size: var(--er-sys-body-font-size-large);
        }

        :host(.fontSizeXlarge${breakpoint?.targetClass ?? css``}),
        :host(.fontXlarge${breakpoint?.targetClass ?? css``}) {
          --er-chip-font-size: var(--er-sys-body-font-size-xlarge);
          font-size: var(--er-sys-body-font-size-xlarge);
        }

        :host(.fontSizeXxlarge${breakpoint?.targetClass ?? css``}),
        :host(.fontXxlarge${breakpoint?.targetClass ?? css``}) {
          --er-chip-font-size: var(--er-sys-body-font-size-xxlarge);
          font-size: var(--er-sys-body-font-size-xxlarge);
        }

        :host(.fontSizeXxxlarge${breakpoint?.targetClass ?? css``}),
        :host(.fontXxxlarge${breakpoint?.targetClass ?? css``}) {
          --er-chip-font-size: var(--er-sys-body-font-size-xxxlarge);
          font-size: var(--er-sys-body-font-size-xxxlarge);
        }
      `;

      if (!breakpoint) {
        return styling;
      }

      return css`
        ${breakpoint.mediaQuery} {
          ${styling}
        }
      `;
    }),
  ];

  @property({ attribute: 'icon-start' })
  iconStart?: string;

  @property({ attribute: 'icon-end' })
  iconEnd?: string;

  /** Selected/pressed visual state for toggleable chips. */
  @property({ type: Boolean, reflect: true })
  selected = false;

  constructor() {
    super();
    new InteractiveA11yController(this, {
      isInteractive: () =>
        !this.hasNavigationTarget &&
        (this.classList.contains('link') || Boolean(this.navigationCallback)),
      isDisabled: () => this.isDisabled,
      observeClass: true,
    });
  }

  render() {
    const content = html`
      ${this.renderStartIcon()}
      <span class="label"><slot></slot></span>
      ${this.renderEndIcon()}
    `;

    if (this.hasNavigationTarget) {
      const href = this.isDisabled ? undefined : this.resolvedHref;
      return html`<a
        class="nav-link"
        href=${href ?? nothing}
        target=${this.resolvedTarget ?? nothing}
        rel=${this.resolvedRel ?? nothing}
        aria-disabled=${this.isDisabled ? 'true' : nothing}
        @click=${this.handleAnchorClick}
        >${content}</a
      >`;
    }

    return content;
  }

  renderEndIcon() {
    if (!this.iconEnd) {
      return nothing;
    }

    return html`<er-icon icon=${this.iconEnd}></er-icon>`;
  }

  renderStartIcon() {
    if (!this.iconStart) {
      return nothing;
    }

    return html`<er-icon icon=${this.iconStart}></er-icon>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'er-chip': ErChip;
  }
}
