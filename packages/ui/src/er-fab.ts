import { NavigationMixin } from '@littoral/literally/navigation/navigation.mixin';
import {
  type BreakpointDevice,
  breakpoints,
} from '@littoral/literally/structure/devices';
import { LitElement, type PropertyValues, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

import './er-icon';

/**
 * Fab visual element for collapsable button/links.
 *
 * @cssclass noLink - Disable the pointer cursor.
 * @cssclass primary - Style the fab with the primary theme color.
 * @cssclass secondary - Style the fab with the secondary outline theme.
 * @cssclass tertiary - Style the fab with the tertiary text theme.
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
 * @cssclass link - Make the fab hoverable with an outline.
 * @cssclass full - Make the fab take the full width of its parent container. Supports breakpoint suffixes (e.g. fullOnMobile).
 * @cssclass center - Center the content inside the fab. Supports breakpoint suffixes (e.g. centerOnMobile).
 * @cssclass expanded - Force the fab to be expanded. Supports breakpoint suffixes (e.g. expandedOnMobile).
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
@customElement('er-fab')
export class ErFab extends NavigationMixin(LitElement) {
  static styles = [
    css`
      :host {
        align-items: center;
        background-color: var(
          --er-fab-background-color,
          var(--er-fab-theme-background-color, var(--md-sys-color-surface))
        );
        border: 1px solid var(--er-fab-border-color, transparent);
        border-radius: var(--er-fab-border-radius, var(--space-small));
        box-sizing: border-box;
        color: var(
          --er-fab-color,
          var(--er-fab-theme-color, var(--md-sys-color-on-surface))
        );
        cursor: pointer;
        display: inline-flex;
        flex-direction: row;
        flex-wrap: nowrap;
        font-family: var(--er-fab-font-family, var(--body-font-family));
        font-optical-sizing: var(
          --er-fab-font-optical-sizing,
          var(--body-font-optical-sizing)
        );
        font-size: var(--er-fab-font-size, var(--er-sys-body-font-size-medium));
        font-weight: var(--er-fab-font-weight, var(--body-font-weight));
        --er-icon-font-size: var(
          --er-fab-icon-font-size,
          var(--er-fab-font-size, 1em)
        );
        --er-icon-on-color: var(
          --er-fab-color,
          var(--er-fab-theme-color, var(--md-sys-color-on-surface))
        );
        gap: var(--space-small);
        line-height: 1;
        min-height: var(--er-fab-min-height, var(--er-min-touch-target, auto));
        padding: var(--space-small) var(--space-medium);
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

      :host([highlight]) {
        background:
          radial-gradient(
            ellipse at 70% 5%,
            color-mix(in srgb, var(--er-fab-highlight-color) 32%, transparent),
            transparent 60%
          ),
          radial-gradient(
            ellipse at 12% 185%,
            color-mix(in srgb, var(--er-fab-highlight-color) 35%, transparent),
            transparent 60%
          );
      }

      :host(.noLink) {
        cursor: initial;
      }

      :host(.primary) {
        --er-fab-background-color: var(--er-fab-theme-background-color);
        --er-fab-color: var(--er-fab-theme-color);
        --er-icon-color: var(--er-fab-theme-background-color);
        --er-icon-on-color: var(--er-fab-theme-color);
      }

      :host(.secondary) {
        --er-fab-background-color: transparent;
        --er-fab-border-color: var(
          --er-fab-theme-outline-color,
          var(--er-fab-theme-background-color)
        );
        --er-fab-color: var(
          --er-fab-theme-foreground-color,
          var(--er-fab-theme-background-color)
        );
        --er-icon-on-color: var(
          --er-fab-theme-foreground-color,
          var(--er-fab-theme-background-color)
        );
      }

      :host(.tertiary) {
        --er-fab-background-color: transparent;
        --er-fab-color: var(
          --er-fab-theme-foreground-color,
          var(--er-fab-theme-background-color)
        );
        --er-icon-on-color: var(
          --er-fab-theme-foreground-color,
          var(--er-fab-theme-background-color)
        );
      }

      :host(.themePrimary) {
        --er-fab-theme-background-color: var(--md-sys-color-primary);
        --er-fab-theme-color: var(--md-sys-color-on-primary);
      }

      :host(.themePrimaryContainer) {
        --er-fab-theme-background-color: var(--md-sys-color-primary-container);
        --er-fab-theme-color: var(--md-sys-color-on-primary-container);
      }

      :host(.themeSecondary) {
        --er-fab-theme-background-color: var(--md-sys-color-secondary);
        --er-fab-theme-color: var(--md-sys-color-on-secondary);
      }

      :host(.themeSecondaryContainer) {
        --er-fab-theme-background-color: var(
          --md-sys-color-secondary-container
        );
        --er-fab-theme-color: var(--md-sys-color-on-secondary-container);
      }

      :host(.themeTertiary) {
        --er-fab-theme-background-color: var(--md-sys-color-tertiary);
        --er-fab-theme-color: var(--md-sys-color-on-tertiary);
      }

      :host(.themeTertiaryContainer) {
        --er-fab-theme-background-color: var(--md-sys-color-tertiary-container);
        --er-fab-theme-color: var(--md-sys-color-on-tertiary-container);
      }

      :host(.themeError) {
        --er-fab-theme-background-color: var(--md-sys-color-error);
        --er-fab-theme-color: var(--md-sys-color-on-error);
      }

      :host(.themeErrorContainer) {
        --er-fab-theme-background-color: var(--md-sys-color-error-container);
        --er-fab-theme-color: var(--md-sys-color-on-error-container);
      }

      :host(.themeSurface) {
        --er-fab-theme-background-color: var(--md-sys-color-surface);
        --er-fab-theme-color: var(--md-sys-color-on-surface);
        --er-fab-theme-foreground-color: var(--md-sys-color-on-surface);
        --er-fab-theme-outline-color: var(--md-sys-color-outline-variant);
      }

      :host(.themeSurfaceVariant) {
        --er-fab-theme-background-color: var(--md-sys-color-surface-variant);
        --er-fab-theme-color: var(--md-sys-color-on-surface-variant);
        --er-fab-theme-foreground-color: var(--md-sys-color-on-surface-variant);
        --er-fab-theme-outline-color: var(--md-sys-color-outline-variant);
      }

      :host(.themeSurfaceContainer) {
        --er-fab-theme-background-color: var(--md-sys-color-surface-container);
        --er-fab-theme-color: var(--md-sys-color-on-surface);
        --er-fab-theme-foreground-color: var(--md-sys-color-on-surface);
        --er-fab-theme-outline-color: var(--md-sys-color-outline-variant);
      }

      :host([path]:hover:not([disabled])),
      :host([href]:hover:not([disabled])),
      :host(.link:hover:not([disabled])) {
        outline: 1px solid
          color-mix(
            in srgb,
            var(
                --er-fab-theme-outline-color,
                var(
                  --er-fab-theme-background-color,
                  var(--md-sys-color-outline)
                )
              )
              60%,
            transparent
          );
        outline-offset: -1px;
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
    `,
    // Targeted breakpoint styles.
    ...breakpoints.mixupStyles((breakpoint) => {
      const styling = css`
        :host(.full${breakpoint?.targetClass ?? css``}) {
          width: 100%;
        }

        :host(.center${breakpoint?.targetClass ?? css``}) {
          justify-content: center;
        }

        :host(.fontSizeXxsmall${breakpoint?.targetClass ?? css``}),
        :host(.fontXxsmall${breakpoint?.targetClass ?? css``}) {
          --er-fab-font-size: var(--er-sys-body-font-size-xxsmall);
          font-size: var(--er-sys-body-font-size-xxsmall);
        }

        :host(.fontSizeXsmall${breakpoint?.targetClass ?? css``}),
        :host(.fontXsmall${breakpoint?.targetClass ?? css``}) {
          --er-fab-font-size: var(--er-sys-body-font-size-xsmall);
          font-size: var(--er-sys-body-font-size-xsmall);
        }

        :host(.fontSizeSmall${breakpoint?.targetClass ?? css``}),
        :host(.fontSmall${breakpoint?.targetClass ?? css``}) {
          --er-fab-font-size: var(--er-sys-body-font-size-small);
          font-size: var(--er-sys-body-font-size-small);
        }

        :host(.fontSizeMedium${breakpoint?.targetClass ?? css``}),
        :host(.fontMedium${breakpoint?.targetClass ?? css``}) {
          --er-fab-font-size: var(--er-sys-body-font-size-medium);
          font-size: var(--er-sys-body-font-size-medium);
        }

        :host(.fontSizeLarge${breakpoint?.targetClass ?? css``}),
        :host(.fontLarge${breakpoint?.targetClass ?? css``}) {
          --er-fab-font-size: var(--er-sys-body-font-size-large);
          font-size: var(--er-sys-body-font-size-large);
        }

        :host(.fontSizeXlarge${breakpoint?.targetClass ?? css``}),
        :host(.fontXlarge${breakpoint?.targetClass ?? css``}) {
          --er-fab-font-size: var(--er-sys-body-font-size-xlarge);
          font-size: var(--er-sys-body-font-size-xlarge);
        }

        :host(.fontSizeXxlarge${breakpoint?.targetClass ?? css``}),
        :host(.fontXxlarge${breakpoint?.targetClass ?? css``}) {
          --er-fab-font-size: var(--er-sys-body-font-size-xxlarge);
          font-size: var(--er-sys-body-font-size-xxlarge);
        }

        :host(.fontSizeXxxlarge${breakpoint?.targetClass ?? css``}),
        :host(.fontXxxlarge${breakpoint?.targetClass ?? css``}) {
          --er-fab-font-size: var(--er-sys-body-font-size-xxxlarge);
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

  @property({ attribute: 'icon' })
  icon?: string;

  @property({ attribute: 'expanded', type: Boolean })
  expanded = false;

  @property({})
  highlight?: string;

  @property({})
  label?: string;

  private _managedTabIndex = false;
  private _managedRole = false;

  private _onKeyDown = (evt: KeyboardEvent) => {
    if (this.hasNavigationTarget || this.isDisabled) {
      return;
    }

    if (evt.key === 'Enter') {
      evt.preventDefault();
      this.click();
    } else if (evt.key === ' ') {
      evt.preventDefault();
    }
  };

  private _onKeyUp = (evt: KeyboardEvent) => {
    if (this.hasNavigationTarget || this.isDisabled) {
      return;
    }

    if (evt.key === ' ') {
      evt.preventDefault();
      this.click();
    }
  };

  private _syncAccessibility(): void {
    if (this.hasNavigationTarget) {
      if (this._managedRole) {
        this.removeAttribute('role');
        this._managedRole = false;
      }
      if (this._managedTabIndex) {
        this.removeAttribute('tabindex');
        this._managedTabIndex = false;
      }
      if (this.isDisabled) {
        this.setAttribute('aria-disabled', 'true');
      } else {
        this.removeAttribute('aria-disabled');
      }
      return;
    }

    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'button');
      this._managedRole = true;
    }

    if (this.isDisabled) {
      this.setAttribute('aria-disabled', 'true');
      if (
        !this.hasAttribute('tabindex') ||
        this._managedTabIndex ||
        this.getAttribute('tabindex') === '0'
      ) {
        this.setAttribute('tabindex', '-1');
        this._managedTabIndex = true;
      }
    } else {
      this.removeAttribute('aria-disabled');
      if (!this.hasAttribute('tabindex') || this._managedTabIndex) {
        this.setAttribute('tabindex', '0');
        this._managedTabIndex = true;
      }
    }
  }

  connectedCallback(): void {
    super.connectedCallback();

    this.title = this.label ?? '';

    this.updateHighlight();
    this.addEventListener('keydown', this._onKeyDown);
    this.addEventListener('keyup', this._onKeyUp);
    this._syncAccessibility();
  }

  disconnectedCallback(): void {
    this.removeEventListener('keydown', this._onKeyDown);
    this.removeEventListener('keyup', this._onKeyUp);
    super.disconnectedCallback();
  }

  get isExpanded(): boolean {
    if (this.expanded) {
      return true;
    }

    let matchingBreakpoints: BreakpointDevice[] | undefined;

    for (const className of this.classList) {
      if (className === 'expanded') {
        return true;
      }

      // Allow expanding based on breakpoints using css classes.
      if (className.startsWith('expandedOn')) {
        if (matchingBreakpoints === undefined) {
          matchingBreakpoints = breakpoints.findActiveBreakpoints();
        }

        for (const matchingBreakpoint of matchingBreakpoints) {
          if (
            className === `expanded${matchingBreakpoint.targetClass.toString()}`
          ) {
            return true;
          }
        }
      }
    }

    return false;
  }

  render() {
    const content = html`${this.renderIcon()}${this.renderLabel()}`;

    if (this.hasNavigationTarget) {
      const href = this.isDisabled ? undefined : this.resolvedHref;
      return html`<a
        class="nav-link"
        href=${href ?? nothing}
        target=${this.resolvedTarget ?? nothing}
        rel=${this.resolvedRel ?? nothing}
        aria-disabled=${this.isDisabled ? 'true' : nothing}
        aria-label=${!this.isExpanded && this.label ? this.label : nothing}
        @click=${this.handleAnchorClick}
        >${content}</a
      >`;
    }

    return content;
  }

  renderIcon() {
    if (!this.icon) {
      return nothing;
    }

    return html`<er-icon icon=${this.icon}></er-icon>`;
  }

  renderLabel() {
    const shouldCollapse = this.icon && !this.isExpanded;

    if (!this.label || shouldCollapse) {
      return nothing;
    }

    return html`<div class="label">${this.label}</div>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);

    if (changedProperties.has('highlight')) {
      this.updateHighlight();
    }

    if (
      changedProperties.has('isDisabled') ||
      changedProperties.has('path') ||
      changedProperties.has('rootPath') ||
      changedProperties.has('href')
    ) {
      this._syncAccessibility();
    }
  }

  updateHighlight() {
    if (!this.highlight) {
      this.style.setProperty('--er-fab-highlight-color', 'transparent');
      return;
    }

    this.style.setProperty('--er-fab-highlight-color', this.highlight);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'er-fab': ErFab;
  }
}
