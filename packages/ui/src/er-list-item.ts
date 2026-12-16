import { NavigationMixin } from '@littoral/literally/navigation/navigation.mixin';
import { LitElement, type PropertyValues, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

import './er-icon';

/**
 * List item element for displaying interactive items with icons and content.
 *
 * @cssclass content - Style the main text/body container inside the list item.
 */
@customElement('er-list-item')
export class ErListItem extends NavigationMixin(LitElement) {
  static styles = [
    css`
      :host {
        align-items: center;
        background-color: var(--er-list-item-background-color, transparent);
        border-radius: var(--er-list-item-border-radius, var(--space-small));
        box-sizing: border-box;
        color: var(--er-list-item-color, var(--md-sys-color-on-surface));
        cursor: pointer;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        gap: var(--space-medium);
        padding: var(--space-small) var(--space-medium);
        position: relative;
        transition:
          background-color 0.2s ease,
          transform 0.1s ease;
      }

      :host(:focus-visible) {
        outline: 2px solid var(--md-sys-color-primary);
        outline-offset: 2px;
      }

      :host([disabled]) {
        cursor: initial;
        opacity: 0.5;
      }

      :host(:hover:not([disabled])) {
        background-color: var(
          --md-sys-color-surface-container-highest,
          rgba(0, 0, 0, 0.05)
        );
        transform: translateX(4px);
      }

      :host([selected]) {
        background-color: var(
          --md-sys-color-primary-container,
          rgba(0, 120, 255, 0.15)
        );
        color: var(--md-sys-color-on-primary-container);
        font-weight: bold;
      }

      :host(:not([selected])) er-icon {
        opacity: 0.25;
      }

      .content {
        flex-grow: 1;
      }

      .nav-link {
        align-items: inherit;
        color: inherit;
        display: flex;
        flex-direction: inherit;
        flex-wrap: inherit;
        gap: inherit;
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
    `,
  ];

  @property({ attribute: 'icon' })
  icon?: string;

  @property({ attribute: 'icon-color' })
  iconColor?: string;

  @property({ type: Boolean, reflect: true })
  selected = false;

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
    this.addEventListener('keydown', this._onKeyDown);
    this.addEventListener('keyup', this._onKeyUp);
    this._syncAccessibility();
  }

  disconnectedCallback(): void {
    this.removeEventListener('keydown', this._onKeyDown);
    this.removeEventListener('keyup', this._onKeyUp);
    super.disconnectedCallback();
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (
      changedProperties.has('isDisabled') ||
      changedProperties.has('path') ||
      changedProperties.has('rootPath') ||
      changedProperties.has('href')
    ) {
      this._syncAccessibility();
    }
  }

  render() {
    const body = html`
      ${this.renderIcon()}
      <div class="content">
        <slot></slot>
      </div>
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
        >${body}</a
      >`;
    }

    return body;
  }

  renderIcon() {
    if (!this.icon) {
      return nothing;
    }

    return html`
      <er-icon
        class="themePrimary rounded padSmall"
        icon=${this.icon}
        color=${this.iconColor || nothing}
      ></er-icon>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'er-list-item': ErListItem;
  }
}
