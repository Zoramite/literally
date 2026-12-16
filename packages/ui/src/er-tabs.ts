import { LitElement, type PropertyValues, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

import './er-icon';

let nextTabId = 0;

/**
 * Individual tab item used inside `<er-tabs>`.
 *
 * @slot - Tab label content.
 */
@customElement('er-tab')
export class ErTab extends LitElement {
  static styles = [
    css`
      :host {
        align-items: center;
        border-bottom: 2px solid transparent;
        box-sizing: border-box;
        color: var(--er-tab-color, var(--md-sys-color-on-surface-variant));
        cursor: pointer;
        display: inline-flex;
        flex-shrink: 0;
        font-family: var(--er-tab-font-family, var(--body-font-family));
        font-size: var(--er-tab-font-size, var(--er-sys-body-font-size-small));
        font-weight: var(--er-tab-font-weight, 500);
        --er-icon-font-size: var(
          --er-tab-icon-font-size,
          var(--er-tab-font-size, 1.125em)
        );
        --er-icon-on-color: currentColor;
        gap: var(--space-small);
        justify-content: center;
        line-height: 1.2;
        min-height: var(--er-tab-min-height, var(--er-min-touch-target, 40px));
        padding: var(--space-small) var(--space-medium);
        position: relative;
        transition:
          color var(--animation-timing-xxxshort, 120ms) ease,
          background-color var(--animation-timing-xxxshort, 120ms) ease,
          border-color var(--animation-timing-xxxshort, 120ms) ease;
        user-select: none;
        white-space: nowrap;
      }

      :host(:hover:not([disabled])) {
        background-color: color-mix(
          in srgb,
          var(--md-sys-color-on-surface) 6%,
          transparent
        );
        color: var(--md-sys-color-on-surface);
      }

      :host(:focus-visible) {
        outline: 2px solid var(--md-sys-color-primary);
        outline-offset: -2px;
        border-radius: var(--space-xsmall);
      }

      :host([selected]) {
        border-bottom-color: var(
          --er-tab-indicator-color,
          var(--md-sys-color-primary)
        );
        color: var(--er-tab-selected-color, var(--md-sys-color-primary));
        font-weight: var(--er-tab-selected-font-weight, 600);
      }

      :host([disabled]) {
        cursor: initial;
        opacity: 0.45;
        pointer-events: none;
      }

      er-icon {
        background-color: transparent;
        border: none;
        flex-shrink: 0;
      }
    `,
  ];

  @property({ reflect: true })
  value = '';

  @property({ reflect: true })
  icon?: string;

  @property({ type: Boolean, reflect: true })
  selected = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.id) {
      this.id = `er-tab-${++nextTabId}`;
    }
    this.setAttribute('role', 'tab');
    this._syncAria();
  }

  protected updated(): void {
    this._syncAria();
  }

  private _syncAria(): void {
    this.setAttribute('aria-selected', this.selected ? 'true' : 'false');
    this.setAttribute('tabindex', this.selected && !this.disabled ? '0' : '-1');
    if (this.disabled) {
      this.setAttribute('aria-disabled', 'true');
    } else {
      this.removeAttribute('aria-disabled');
    }
  }

  render() {
    return html`
      ${this.icon ? html`<er-icon icon=${this.icon}></er-icon>` : nothing}
      <slot></slot>
    `;
  }
}

/**
 * Optional tab panel paired with an `<er-tab>` of the same `value` inside `<er-tabs>`.
 *
 * @slot - Panel body content.
 */
@customElement('er-tab-panel')
export class ErTabPanel extends LitElement {
  static styles = [
    css`
      :host {
        box-sizing: border-box;
        display: block;
        padding-top: var(--er-tab-panel-padding-top, var(--space-medium));
      }

      :host(:not([active])) {
        display: none;
      }

      :host(:focus-visible) {
        outline: 2px solid var(--md-sys-color-primary);
        outline-offset: 2px;
        border-radius: var(--space-xsmall);
      }
    `,
  ];

  @property({ reflect: true })
  value = '';

  @property({ type: Boolean, reflect: true })
  active = false;

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.id) {
      this.id = `er-tab-panel-${++nextTabId}`;
    }
    if (!this.hasAttribute('slot')) {
      this.setAttribute('slot', 'panel');
    }
    this.setAttribute('role', 'tabpanel');
    if (!this.hasAttribute('tabindex')) {
      this.setAttribute('tabindex', '0');
    }
  }

  render() {
    return html`<slot></slot>`;
  }
}

/**
 * Accessible tablist container with roving tabindex, arrow-key navigation,
 * and optional `<er-tab-panel>` pairing.
 *
 * @slot - `<er-tab>` items.
 * @slot panel - Optional `<er-tab-panel>` items (auto-slotted by `<er-tab-panel>`).
 *
 * @cssclass full - Stretch tabs evenly across the full container width.
 */
@customElement('er-tabs')
export class ErTabs extends LitElement {
  static styles = [
    css`
      :host {
        display: block;
      }

      .tablist {
        align-items: stretch;
        border-bottom: 1px solid
          var(--er-tabs-border-color, var(--md-sys-color-outline-variant));
        display: flex;
        flex-direction: row;
        gap: var(--er-tabs-gap, 0px);
        overflow-x: auto;
        scrollbar-width: thin;
      }

      :host(.full) ::slotted(er-tab) {
        flex: 1 1 0;
      }

      .panels[hidden] {
        display: none;
      }
    `,
  ];

  @property({ reflect: true })
  value = '';

  /** Accessible label for the tablist (`aria-label`). */
  @property({ reflect: true })
  label?: string;

  @state()
  private _hasPanels = false;

  private _getTabs(): ErTab[] {
    return Array.from(this.children).filter(
      (el): el is ErTab => el.tagName.toLowerCase() === 'er-tab',
    );
  }

  private _getPanels(): ErTabPanel[] {
    return Array.from(this.children).filter(
      (el): el is ErTabPanel => el.tagName.toLowerCase() === 'er-tab-panel',
    );
  }

  private _syncTabs(): void {
    const tabs = this._getTabs();
    const panels = this._getPanels();
    this._hasPanels = panels.length > 0;

    if (tabs.length === 0) {
      return;
    }

    let activeValue = this.value;
    const hasMatch = tabs.some((t) => !t.disabled && t.value === activeValue);
    if (!hasMatch) {
      const firstEnabled = tabs.find((t) => !t.disabled);
      if (firstEnabled) {
        activeValue = firstEnabled.value;
        if (this.value !== activeValue) {
          this.value = activeValue;
        }
      }
    }

    for (const tab of tabs) {
      tab.selected = !tab.disabled && tab.value === activeValue;
      const matchingPanel = panels.find((p) => p.value === tab.value);
      if (matchingPanel) {
        tab.setAttribute('aria-controls', matchingPanel.id);
        matchingPanel.setAttribute('aria-labelledby', tab.id);
      } else {
        tab.removeAttribute('aria-controls');
      }
    }

    for (const panel of panels) {
      panel.active = panel.value === activeValue;
    }
  }

  private _selectTab(tab: ErTab, focus = false): void {
    if (tab.disabled) {
      return;
    }
    const changed = this.value !== tab.value;
    this.value = tab.value;
    this._syncTabs();
    if (focus) {
      tab.focus();
    }
    if (changed) {
      this.dispatchEvent(
        new CustomEvent('change', {
          bubbles: true,
          composed: true,
          detail: { value: this.value },
        }),
      );
    }
  }

  private _onTablistClick = (evt: MouseEvent): void => {
    const tab = (evt.target as HTMLElement | null)?.closest(
      'er-tab',
    ) as ErTab | null;
    if (tab && tab.parentElement === this) {
      this._selectTab(tab);
    }
  };

  private _onTablistKeyDown = (evt: KeyboardEvent): void => {
    const enabledTabs = this._getTabs().filter((t) => !t.disabled);
    if (enabledTabs.length === 0) {
      return;
    }

    const currentTab = (evt.target as HTMLElement | null)?.closest(
      'er-tab',
    ) as ErTab | null;
    const currentIndex = currentTab ? enabledTabs.indexOf(currentTab) : -1;
    if (currentIndex === -1) {
      return;
    }

    let nextIndex = -1;
    if (evt.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % enabledTabs.length;
    } else if (evt.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + enabledTabs.length) % enabledTabs.length;
    } else if (evt.key === 'Home') {
      nextIndex = 0;
    } else if (evt.key === 'End') {
      nextIndex = enabledTabs.length - 1;
    }

    if (nextIndex !== -1) {
      evt.preventDefault();
      this._selectTab(enabledTabs[nextIndex], true);
    }
  };

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('value')) {
      this._syncTabs();
    }
  }

  render() {
    return html`
      <div
        class="tablist"
        role="tablist"
        aria-label=${this.label ?? nothing}
        @click=${this._onTablistClick}
        @keydown=${this._onTablistKeyDown}
      >
        <slot @slotchange=${this._syncTabs}></slot>
      </div>
      <div class="panels" ?hidden=${!this._hasPanels}>
        <slot name="panel" @slotchange=${this._syncTabs}></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'er-tabs': ErTabs;
    'er-tab': ErTab;
    'er-tab-panel': ErTabPanel;
  }
}
