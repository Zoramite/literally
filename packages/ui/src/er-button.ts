import { NavigationMixin } from '@littoral/literally/navigation/navigation.mixin';
import { breakpoints } from '@littoral/literally/structure/devices';
import { LitElement, type PropertyValues, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

import './er-icon';

/**
 * Button visual element for actions and links.
 *
 * Participates in `<form>` submission/reset as a Form-Associated Custom Element,
 * supports keyboard activation (`Enter`/`Space`), blocks clicks when disabled,
 * supports `popovertarget`/`popovertargetaction`, and renders a native `<a href>`
 * when `path` or `href` is provided.
 *
 * @cssclass noLink - Disable the pointer cursor.
 * @cssclass primary - Style the button with the primary theme color.
 * @cssclass secondary - Style the button with the secondary outline theme.
 * @cssclass tertiary - Style the button with the tertiary text theme.
 * @cssclass wrap - Allow multi-line wrapping inside the button label.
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
 * @cssclass link - Make the button hoverable with an outline.
 * @cssclass full - Make the button take the full width of its parent container. Supports breakpoint suffixes (e.g. fullOnMobile).
 * @cssclass center - Center the content inside the button. Supports breakpoint suffixes (e.g. centerOnMobile).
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
@customElement('er-button')
export class ErButton extends NavigationMixin(LitElement) {
  static formAssociated = true;

  static styles = [
    css`
      :host {
        align-items: center;
        background-color: var(
          --er-button-background-color,
          var(--er-button-theme-background-color, var(--md-sys-color-surface))
        );
        border: 1px solid var(--er-button-border-color, transparent);
        border-radius: var(--er-button-border-radius, var(--space-small));
        box-sizing: border-box;
        color: var(
          --er-button-color,
          var(--er-button-theme-color, var(--md-sys-color-on-surface))
        );
        cursor: pointer;
        display: inline-flex;
        flex-direction: row;
        flex-wrap: nowrap;
        font-family: var(--er-button-font-family, var(--body-font-family));
        font-optical-sizing: var(
          --er-button-font-optical-sizing,
          var(--body-font-optical-sizing)
        );
        font-size: var(
          --er-button-font-size,
          var(--er-sys-body-font-size-medium)
        );
        font-weight: var(--er-button-font-weight, var(--body-font-weight));
        --er-icon-font-size: var(
          --er-button-icon-font-size,
          var(--er-button-font-size, 1em)
        );
        --er-icon-on-color: var(
          --er-button-color,
          var(--er-button-theme-color, var(--md-sys-color-on-surface))
        );
        gap: var(--space-small);
        line-height: 1;
        min-height: var(
          --er-button-min-height,
          var(--er-min-touch-target, auto)
        );
        padding: var(--space-small) var(--space-medium);
        position: relative;
        user-select: none;
        vertical-align: middle;
        white-space: nowrap;
      }

      :host(:focus-visible) {
        outline: 2px solid var(--md-sys-color-primary);
        outline-offset: 2px;
      }

      :host([disabled]),
      :host(:disabled) {
        cursor: initial;
        opacity: 0.5;
      }

      :host([highlight]) {
        background:
          radial-gradient(
            ellipse at 70% 5%,
            color-mix(
              in srgb,
              var(--er-button-highlight-color) 32%,
              transparent
            ),
            transparent 60%
          ),
          radial-gradient(
            ellipse at 12% 185%,
            color-mix(
              in srgb,
              var(--er-button-highlight-color) 35%,
              transparent
            ),
            transparent 60%
          );
      }

      :host(.noLink) {
        cursor: initial;
      }

      :host(.primary) {
        --er-button-background-color: var(--er-button-theme-background-color);
        --er-button-color: var(--er-button-theme-color);
        --er-icon-color: var(--er-button-theme-background-color);
        --er-icon-on-color: var(--er-button-theme-color);
      }

      :host(.secondary) {
        --er-button-background-color: transparent;
        --er-button-border-color: var(
          --er-button-theme-outline-color,
          var(--er-button-theme-background-color)
        );
        --er-button-color: var(
          --er-button-theme-foreground-color,
          var(--er-button-theme-background-color)
        );
        --er-icon-on-color: var(
          --er-button-theme-foreground-color,
          var(--er-button-theme-background-color)
        );
      }

      :host(.tertiary) {
        --er-button-background-color: transparent;
        --er-button-color: var(
          --er-button-theme-foreground-color,
          var(--er-button-theme-background-color)
        );
        --er-icon-on-color: var(
          --er-button-theme-foreground-color,
          var(--er-button-theme-background-color)
        );
      }

      :host(.themePrimary) {
        --er-button-theme-background-color: var(--md-sys-color-primary);
        --er-button-theme-color: var(--md-sys-color-on-primary);
      }

      :host(.themePrimaryContainer) {
        --er-button-theme-background-color: var(
          --md-sys-color-primary-container
        );
        --er-button-theme-color: var(--md-sys-color-on-primary-container);
      }

      :host(.themeSecondary) {
        --er-button-theme-background-color: var(--md-sys-color-secondary);
        --er-button-theme-color: var(--md-sys-color-on-secondary);
      }

      :host(.themeSecondaryContainer) {
        --er-button-theme-background-color: var(
          --md-sys-color-secondary-container
        );
        --er-button-theme-color: var(--md-sys-color-on-secondary-container);
      }

      :host(.themeTertiary) {
        --er-button-theme-background-color: var(--md-sys-color-tertiary);
        --er-button-theme-color: var(--md-sys-color-on-tertiary);
      }

      :host(.themeTertiaryContainer) {
        --er-button-theme-background-color: var(
          --md-sys-color-tertiary-container
        );
        --er-button-theme-color: var(--md-sys-color-on-tertiary-container);
      }

      :host(.themeError) {
        --er-button-theme-background-color: var(--md-sys-color-error);
        --er-button-theme-color: var(--md-sys-color-on-error);
      }

      :host(.themeErrorContainer) {
        --er-button-theme-background-color: var(--md-sys-color-error-container);
        --er-button-theme-color: var(--md-sys-color-on-error-container);
      }

      :host(.themeSurface) {
        --er-button-theme-background-color: var(--md-sys-color-surface);
        --er-button-theme-color: var(--md-sys-color-on-surface);
        --er-button-theme-foreground-color: var(--md-sys-color-on-surface);
        --er-button-theme-outline-color: var(--md-sys-color-outline-variant);
      }

      :host(.themeSurfaceVariant) {
        --er-button-theme-background-color: var(--md-sys-color-surface-variant);
        --er-button-theme-color: var(--md-sys-color-on-surface-variant);
        --er-button-theme-foreground-color: var(
          --md-sys-color-on-surface-variant
        );
        --er-button-theme-outline-color: var(--md-sys-color-outline-variant);
      }

      :host(.themeSurfaceContainer) {
        --er-button-theme-background-color: var(
          --md-sys-color-surface-container
        );
        --er-button-theme-color: var(--md-sys-color-on-surface);
        --er-button-theme-foreground-color: var(--md-sys-color-on-surface);
        --er-button-theme-outline-color: var(--md-sys-color-outline-variant);
      }

      :host([path]:hover:not([disabled])),
      :host([href]:hover:not([disabled])),
      :host(.link:hover:not([disabled])) {
        outline: 1px solid
          color-mix(
            in srgb,
            var(
                --er-button-theme-outline-color,
                var(
                  --er-button-theme-background-color,
                  var(--md-sys-color-outline)
                )
              )
              60%,
            transparent
          );
        outline-offset: -1px;
      }

      :host(.wrap) {
        text-align: left;
        white-space: normal;
      }

      :host(.wrap) .label {
        height: auto;
        line-height: 1.3;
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
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        font-size: var(--er-icon-font-size, 1em);
        height: 1em;
        line-height: 1;
        max-height: 1em;
        max-width: 1em;
        width: 1em;
      }

      .label {
        align-items: center;
        box-sizing: border-box;
        display: inline-flex;
        height: 1em;
        line-height: 1;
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
          --er-button-font-size: var(--er-sys-body-font-size-xxsmall);
          font-size: var(--er-sys-body-font-size-xxsmall);
        }

        :host(.fontSizeXsmall${breakpoint?.targetClass ?? css``}),
        :host(.fontXsmall${breakpoint?.targetClass ?? css``}) {
          --er-button-font-size: var(--er-sys-body-font-size-xsmall);
          font-size: var(--er-sys-body-font-size-xsmall);
        }

        :host(.fontSizeSmall${breakpoint?.targetClass ?? css``}),
        :host(.fontSmall${breakpoint?.targetClass ?? css``}) {
          --er-button-font-size: var(--er-sys-body-font-size-small);
          font-size: var(--er-sys-body-font-size-small);
        }

        :host(.fontSizeMedium${breakpoint?.targetClass ?? css``}),
        :host(.fontMedium${breakpoint?.targetClass ?? css``}) {
          --er-button-font-size: var(--er-sys-body-font-size-medium);
          font-size: var(--er-sys-body-font-size-medium);
        }

        :host(.fontSizeLarge${breakpoint?.targetClass ?? css``}),
        :host(.fontLarge${breakpoint?.targetClass ?? css``}) {
          --er-button-font-size: var(--er-sys-body-font-size-large);
          font-size: var(--er-sys-body-font-size-large);
        }

        :host(.fontSizeXlarge${breakpoint?.targetClass ?? css``}),
        :host(.fontXlarge${breakpoint?.targetClass ?? css``}) {
          --er-button-font-size: var(--er-sys-body-font-size-xlarge);
          font-size: var(--er-sys-body-font-size-xlarge);
        }

        :host(.fontSizeXxlarge${breakpoint?.targetClass ?? css``}),
        :host(.fontXxlarge${breakpoint?.targetClass ?? css``}) {
          --er-button-font-size: var(--er-sys-body-font-size-xxlarge);
          font-size: var(--er-sys-body-font-size-xxlarge);
        }

        :host(.fontSizeXxxlarge${breakpoint?.targetClass ?? css``}),
        :host(.fontXxxlarge${breakpoint?.targetClass ?? css``}) {
          --er-button-font-size: var(--er-sys-body-font-size-xxxlarge);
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

  @property({ attribute: 'icon-start' })
  iconStart?: string;

  @property({ attribute: 'icon-end' })
  iconEnd?: string;

  @property({})
  highlight?: string;

  @property({})
  label?: string;

  /** Form action type (`button`, `submit`, or `reset`). */
  @property({ reflect: true })
  type: 'button' | 'submit' | 'reset' = 'button';

  /** ID of an external `<form>` element to submit or reset (mirrors native `<button form>`). */
  @property({ reflect: true })
  form?: string;

  /** ID of a popover element to control on activation (HTML Popover API). */
  @property({ attribute: 'popovertarget', reflect: true })
  popoverTarget?: string;

  /** Popover action to perform (`toggle`, `show`, or `hide`). */
  @property({ attribute: 'popovertargetaction', reflect: true })
  popoverTargetAction: 'toggle' | 'show' | 'hide' = 'toggle';

  @state()
  private hasSlottedContent = false;

  @state()
  private _formDisabled = false;

  private _internals?: ElementInternals;
  private _managedTabIndex = false;
  private _managedRole = false;
  private _boundForm: HTMLFormElement | null = null;

  constructor() {
    super();
    if (typeof this.attachInternals === 'function') {
      try {
        this._internals = this.attachInternals();
      } catch {
        // Environments without full ElementInternals support (e.g. older jsdom).
      }
    }
  }

  private get _effectiveDisabled(): boolean {
    return this.isDisabled || this._formDisabled;
  }

  formDisabledCallback(disabled: boolean): void {
    this._formDisabled = disabled;
    this._syncAccessibility();
  }

  private _onButtonClickCapture = (evt: MouseEvent) => {
    if (this._effectiveDisabled) {
      evt.preventDefault();
      evt.stopImmediatePropagation();
    }
  };

  private _resolveForm(): HTMLFormElement | null {
    if (this.form) {
      const root = this.getRootNode();
      let el: HTMLElement | null = null;
      if (root instanceof ShadowRoot || root instanceof Document) {
        el = root.getElementById(this.form);
      }
      if (!el && typeof document !== 'undefined') {
        el = document.getElementById(this.form);
      }
      return el instanceof HTMLFormElement ? el : null;
    }

    return this._internals?.form ?? this.closest('form');
  }

  private _onFormKeyDown = (evt: KeyboardEvent) => {
    if (
      evt.key !== 'Enter' ||
      evt.defaultPrevented ||
      evt.isComposing ||
      this._effectiveDisabled
    ) {
      return;
    }

    const target = evt.target;
    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    const nonTextTypes = new Set([
      'button',
      'submit',
      'reset',
      'checkbox',
      'radio',
      'file',
      'image',
    ]);
    if (nonTextTypes.has(target.type)) {
      return;
    }

    // If the form already has a native submit button, let the browser handle implicit submission.
    const form = this._boundForm;
    if (!form) {
      return;
    }
    const hasNativeSubmit = form.querySelector(
      'button:not([type]):not([disabled]), button[type="submit"]:not([disabled]), input[type="submit"]:not([disabled])',
    );
    if (hasNativeSubmit) {
      return;
    }

    evt.preventDefault();
    form.requestSubmit();
  };

  private _syncFormEnterListener(): void {
    const nextForm =
      this.isConnected && this.type === 'submit' ? this._resolveForm() : null;

    if (this._boundForm === nextForm) {
      return;
    }

    if (this._boundForm) {
      this._boundForm.removeEventListener('keydown', this._onFormKeyDown);
      this._boundForm = null;
    }

    if (nextForm) {
      nextForm.addEventListener('keydown', this._onFormKeyDown);
      this._boundForm = nextForm;
    }
  }

  private _onButtonClick = (evt: MouseEvent) => {
    if (this._effectiveDisabled || evt.defaultPrevented) {
      return;
    }

    if (this.popoverTarget) {
      this._invokePopoverTarget();
    }

    if (this.type === 'submit') {
      this._resolveForm()?.requestSubmit();
    } else if (this.type === 'reset') {
      this._resolveForm()?.reset();
    }
  };

  private _onKeyDown = (evt: KeyboardEvent) => {
    if (this.hasNavigationTarget || this._effectiveDisabled) {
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
    if (this.hasNavigationTarget || this._effectiveDisabled) {
      return;
    }

    if (evt.key === ' ') {
      evt.preventDefault();
      this.click();
    }
  };

  private _invokePopoverTarget(): void {
    if (!this.popoverTarget) {
      return;
    }

    const root = this.getRootNode();
    let target: HTMLElement | null = null;
    if (root instanceof ShadowRoot || root instanceof Document) {
      target = root.getElementById(this.popoverTarget);
    }
    if (!target && typeof document !== 'undefined') {
      target = document.getElementById(this.popoverTarget);
    }
    if (!target) {
      return;
    }

    if (
      this.popoverTargetAction === 'show' &&
      typeof target.showPopover === 'function'
    ) {
      target.showPopover();
    } else if (
      this.popoverTargetAction === 'hide' &&
      typeof target.hidePopover === 'function'
    ) {
      target.hidePopover();
    } else if (typeof target.togglePopover === 'function') {
      target.togglePopover();
    }
  }

  private _syncAccessibility(): void {
    const disabled = this._effectiveDisabled;

    if (this.hasNavigationTarget) {
      if (this._internals && 'role' in this._internals) {
        this._internals.role = null;
      }
      if (this._managedRole) {
        this.removeAttribute('role');
        this._managedRole = false;
      }
      if (this._managedTabIndex) {
        this.removeAttribute('tabindex');
        this._managedTabIndex = false;
      }
      if (disabled) {
        this.setAttribute('aria-disabled', 'true');
      } else {
        this.removeAttribute('aria-disabled');
      }
      return;
    }

    if (this._internals && 'role' in this._internals) {
      this._internals.role = 'button';
    }
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'button');
      this._managedRole = true;
    }

    if (disabled) {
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

    if (!this.label) {
      this.hasSlottedContent = Array.from(this.childNodes).some(
        (n) => (n.textContent ?? '').trim().length > 0,
      );
    }

    this.addEventListener('click', this._onButtonClickCapture, true);
    this.addEventListener('click', this._onButtonClick);
    this.addEventListener('keydown', this._onKeyDown);
    this.addEventListener('keyup', this._onKeyUp);
    this._syncAccessibility();
    this._syncFormEnterListener();
  }

  disconnectedCallback(): void {
    this.removeEventListener('click', this._onButtonClickCapture, true);
    this.removeEventListener('click', this._onButtonClick);
    this.removeEventListener('keydown', this._onKeyDown);
    this.removeEventListener('keyup', this._onKeyUp);
    if (this._boundForm) {
      this._boundForm.removeEventListener('keydown', this._onFormKeyDown);
      this._boundForm = null;
    }
    super.disconnectedCallback();
  }

  private handleSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    this.hasSlottedContent = slot
      .assignedNodes({ flatten: true })
      .some((node) => (node.textContent ?? '').trim().length > 0);
  }

  render() {
    const content = html`${this.renderStartIcon()}${this.renderLabel()}${this.renderEndIcon()}`;

    if (this.hasNavigationTarget) {
      const href = this._effectiveDisabled ? undefined : this.resolvedHref;
      return html`<a
        class="nav-link"
        href=${href ?? nothing}
        target=${this.resolvedTarget ?? nothing}
        rel=${this.resolvedRel ?? nothing}
        aria-disabled=${this._effectiveDisabled ? 'true' : nothing}
        @click=${this.handleAnchorClick}
        >${content}</a
      >`;
    }

    return content;
  }

  renderStartIcon() {
    const icon = this.iconStart ?? this.icon;
    if (!icon) {
      return nothing;
    }

    return html`<er-icon icon=${icon}></er-icon>`;
  }

  renderEndIcon() {
    if (!this.iconEnd) {
      return nothing;
    }

    return html`<er-icon icon=${this.iconEnd}></er-icon>`;
  }

  renderLabel() {
    if (this.label) {
      return html`<div class="label"><slot>${this.label}</slot></div>`;
    }

    if (this.hasSlottedContent) {
      return html`<div class="label">
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>`;
    }

    return html`<slot
      @slotchange=${this.handleSlotChange}
      style="display: none;"
    ></slot>`;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);

    if (changedProperties.has('highlight')) {
      this.updateHighlight();
    }

    if (changedProperties.has('label') && !this.title) {
      this.title = this.label ?? '';
    }

    if (
      changedProperties.has('isDisabled') ||
      changedProperties.has('path') ||
      changedProperties.has('rootPath') ||
      changedProperties.has('href')
    ) {
      this._syncAccessibility();
    }

    if (changedProperties.has('type') || changedProperties.has('form')) {
      this._syncFormEnterListener();
    }
  }

  updateHighlight() {
    if (!this.highlight) {
      this.style.setProperty('--er-button-highlight-color', 'transparent');
      return;
    }

    this.style.setProperty('--er-button-highlight-color', this.highlight);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'er-button': ErButton;
  }
}
