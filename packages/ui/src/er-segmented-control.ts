import { LitElement, type PropertyValues, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

import './er-icon';

/**
 * Individual segment option inside `<er-segmented-control>`.
 *
 * @slot - Segment label content.
 */
@customElement('er-segment')
export class ErSegment extends LitElement {
  static styles = [
    css`
      :host {
        align-items: center;
        background-color: var(--er-segment-background-color, transparent);
        box-sizing: border-box;
        color: var(--er-segment-color, var(--md-sys-color-on-surface));
        cursor: pointer;
        display: inline-flex;
        flex-shrink: 0;
        font-family: var(--er-segment-font-family, var(--body-font-family));
        font-size: var(
          --er-segment-font-size,
          var(--er-sys-body-font-size-small)
        );
        font-weight: var(--er-segment-font-weight, 500);
        --er-icon-font-size: var(
          --er-segment-icon-font-size,
          var(--er-segment-font-size, 1.125em)
        );
        --er-icon-on-color: currentColor;
        gap: var(--space-xsmall);
        justify-content: center;
        line-height: 1.2;
        min-height: var(
          --er-segment-min-height,
          var(--er-min-touch-target, 36px)
        );
        padding: var(--space-xsmall) var(--space-medium);
        position: relative;
        transition:
          background-color var(--animation-timing-xxxshort, 120ms) ease,
          color var(--animation-timing-xxxshort, 120ms) ease;
        user-select: none;
        white-space: nowrap;
      }

      :host(:hover:not([disabled]):not([selected])) {
        background-color: color-mix(
          in srgb,
          var(--md-sys-color-on-surface) 8%,
          transparent
        );
      }

      :host(:focus-visible) {
        outline: 2px solid var(--md-sys-color-primary);
        outline-offset: -2px;
        z-index: 1;
      }

      :host([selected]) {
        background-color: var(
          --er-segment-selected-background-color,
          var(--md-sys-color-secondary-container)
        );
        color: var(
          --er-segment-selected-color,
          var(--md-sys-color-on-secondary-container)
        );
        font-weight: var(--er-segment-selected-font-weight, 600);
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

  /** Managed by parent `<er-segmented-control>` to switch ARIA role between `radio` and `button`. */
  @property({ type: Boolean, attribute: false })
  multiSelect = false;

  /** Managed by parent `<er-segmented-control>` for roving tabindex in single-select mode. */
  @property({ type: Boolean, attribute: false })
  focusable = false;

  connectedCallback(): void {
    super.connectedCallback();
    this._syncAria();
  }

  protected updated(): void {
    this._syncAria();
  }

  private _syncAria(): void {
    if (this.multiSelect) {
      this.setAttribute('role', 'button');
      this.setAttribute('aria-pressed', this.selected ? 'true' : 'false');
      this.removeAttribute('aria-checked');
      this.setAttribute('tabindex', this.disabled ? '-1' : '0');
    } else {
      this.setAttribute('role', 'radio');
      this.setAttribute('aria-checked', this.selected ? 'true' : 'false');
      this.removeAttribute('aria-pressed');
      this.setAttribute(
        'tabindex',
        !this.disabled && (this.selected || this.focusable) ? '0' : '-1',
      );
    }

    if (this.disabled) {
      this.setAttribute('aria-disabled', 'true');
    } else {
      this.removeAttribute('aria-disabled');
    }
  }

  render() {
    const displayIcon = this.icon ?? (this.selected ? 'check' : undefined);
    return html`
      ${displayIcon ? html`<er-icon icon=${displayIcon}></er-icon>` : nothing}
      <slot></slot>
    `;
  }
}

/**
 * Segmented toggle control supporting single-select (`role="radiogroup"`)
 * and optional multi-select (`multiple`, `role="group"`).
 *
 * @slot - `<er-segment>` items.
 *
 * @cssclass full - Stretch segments evenly across the full container width.
 */
@customElement('er-segmented-control')
export class ErSegmentedControl extends LitElement {
  static styles = [
    css`
      :host {
        display: inline-block;
      }

      :host(.full) {
        display: block;
        width: 100%;
      }

      .group {
        align-items: stretch;
        border: 1px solid
          var(--er-segmented-control-border-color, var(--md-sys-color-outline));
        border-radius: var(--er-segmented-control-border-radius, 999px);
        box-sizing: border-box;
        display: inline-flex;
        flex-direction: row;
        overflow: hidden;
      }

      :host(.full) .group {
        display: flex;
        width: 100%;
      }

      :host(.full) ::slotted(er-segment) {
        flex: 1 1 0;
      }

      ::slotted(er-segment:not(:first-child)) {
        border-left: 1px solid
          var(--er-segmented-control-border-color, var(--md-sys-color-outline));
      }
    `,
  ];

  /** Selected value in single-select mode. */
  @property({ reflect: true })
  value = '';

  /** Selected values in multi-select (`multiple`) mode. */
  @property({ attribute: false })
  values: string[] = [];

  /** Enable multi-select toggle mode (`aria-pressed`). */
  @property({ type: Boolean, reflect: true })
  multiple = false;

  /** Accessible label for the group (`aria-label`). */
  @property({ reflect: true })
  label?: string;

  private _getSegments(): ErSegment[] {
    return Array.from(this.children).filter(
      (el): el is ErSegment => el.tagName.toLowerCase() === 'er-segment',
    );
  }

  private _syncSegments(): void {
    const segments = this._getSegments();
    if (segments.length === 0) {
      return;
    }

    const enabled = segments.filter((s) => !s.disabled);
    const hasSelected = this.multiple
      ? false
      : enabled.some((s) => s.value === this.value);

    for (const seg of segments) {
      seg.multiSelect = this.multiple;
      if (this.multiple) {
        seg.selected = !seg.disabled && this.values.includes(seg.value);
        seg.focusable = !seg.disabled;
      } else {
        seg.selected = !seg.disabled && seg.value === this.value;
        seg.focusable = !hasSelected && seg === enabled[0];
      }
    }
  }

  private _activateSegment(segment: ErSegment, focus = false): void {
    if (segment.disabled) {
      return;
    }

    if (this.multiple) {
      const next = this.values.includes(segment.value)
        ? this.values.filter((v) => v !== segment.value)
        : [...this.values, segment.value];
      this.values = next;
      this.value = next[0] ?? '';
      this._syncSegments();
      if (focus) {
        segment.focus();
      }
      this.dispatchEvent(
        new CustomEvent('change', {
          bubbles: true,
          composed: true,
          detail: { value: this.value, values: [...next] },
        }),
      );
      return;
    }

    const changed = this.value !== segment.value;
    this.value = segment.value;
    this.values = [segment.value];
    this._syncSegments();
    if (focus) {
      segment.focus();
    }
    if (changed) {
      this.dispatchEvent(
        new CustomEvent('change', {
          bubbles: true,
          composed: true,
          detail: { value: this.value, values: [this.value] },
        }),
      );
    }
  }

  private _onGroupClick = (evt: MouseEvent): void => {
    const seg = (evt.target as HTMLElement | null)?.closest(
      'er-segment',
    ) as ErSegment | null;
    if (seg && seg.parentElement === this) {
      this._activateSegment(seg);
    }
  };

  private _onGroupKeyDown = (evt: KeyboardEvent): void => {
    const enabled = this._getSegments().filter((s) => !s.disabled);
    if (enabled.length === 0) {
      return;
    }

    const current = (evt.target as HTMLElement | null)?.closest(
      'er-segment',
    ) as ErSegment | null;
    const currentIndex = current ? enabled.indexOf(current) : -1;
    if (currentIndex === -1 || !current) {
      return;
    }

    if (evt.key === 'Enter' || evt.key === ' ') {
      evt.preventDefault();
      this._activateSegment(current);
      return;
    }

    if (this.multiple) {
      return;
    }

    let nextIndex = -1;
    if (evt.key === 'ArrowRight' || evt.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % enabled.length;
    } else if (evt.key === 'ArrowLeft' || evt.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + enabled.length) % enabled.length;
    } else if (evt.key === 'Home') {
      nextIndex = 0;
    } else if (evt.key === 'End') {
      nextIndex = enabled.length - 1;
    }

    if (nextIndex !== -1) {
      evt.preventDefault();
      this._activateSegment(enabled[nextIndex], true);
    }
  };

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (
      changedProperties.has('value') ||
      changedProperties.has('values') ||
      changedProperties.has('multiple')
    ) {
      this._syncSegments();
    }
  }

  render() {
    return html`
      <div
        class="group"
        role=${this.multiple ? 'group' : 'radiogroup'}
        aria-label=${this.label ?? nothing}
        @click=${this._onGroupClick}
        @keydown=${this._onGroupKeyDown}
      >
        <slot @slotchange=${this._syncSegments}></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'er-segmented-control': ErSegmentedControl;
    'er-segment': ErSegment;
  }
}
