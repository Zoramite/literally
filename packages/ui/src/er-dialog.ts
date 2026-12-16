import { LitElement, type PropertyValues, css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';

/**
 * Centered modal dialog wrapping the native `<dialog>` element (`showModal()`).
 *
 * Provides top-layer stacking, native `::backdrop`, Escape-key handling,
 * light-dismiss (unless `no-auto-close` is set), and optional `header`,
 * default body, and `actions` slots.
 *
 * @slot - Main dialog body content.
 * @slot header - Optional header/title content.
 * @slot actions - Optional footer action buttons.
 *
 * @cssclass small - Narrow dialog max-width (`400px`).
 * @cssclass large - Wide dialog max-width (`800px`).
 * @cssclass full - Full-width dialog (`95dvw`).
 */
@customElement('er-dialog')
export class ErDialog extends LitElement {
  static styles = [
    css`
      :host {
        display: contents;
      }

      dialog {
        background-color: var(
          --er-dialog-background-color,
          var(
            --md-sys-color-surface-container-high,
            var(--md-sys-color-surface)
          )
        );
        border: 1px solid
          var(--er-dialog-border-color, var(--md-sys-color-outline-variant));
        border-radius: var(--er-dialog-border-radius, var(--space-large));
        box-shadow: 0 12px 36px
          color-mix(in srgb, var(--md-sys-color-shadow, #000) 28%, transparent);
        box-sizing: border-box;
        color: var(--er-dialog-color, var(--md-sys-color-on-surface));
        font-family: var(--body-font-family);
        margin: auto;
        max-height: 90dvh;
        max-width: min(var(--er-dialog-max-width, 560px), calc(100dvw - 32px));
        overflow: hidden;
        padding: 0;
        width: 100%;
      }

      dialog[open] {
        display: flex;
        flex-direction: column;
      }

      dialog:modal {
        overscroll-behavior: contain;
      }

      dialog::backdrop {
        background-color: color-mix(
          in srgb,
          var(--er-dialog-scrim-background-color, var(--md-sys-color-scrim)) 65%,
          transparent
        );
        overflow: hidden;
        overscroll-behavior: contain;
      }

      :host(.small) dialog {
        max-width: min(var(--er-dialog-max-width, 400px), calc(100dvw - 32px));
      }

      :host(.large) dialog {
        max-width: min(var(--er-dialog-max-width, 800px), calc(100dvw - 32px));
      }

      :host(.full) dialog {
        max-width: 95dvw;
      }

      .header {
        border-bottom: 1px solid var(--md-sys-color-outline-variant);
        box-sizing: border-box;
        flex-shrink: 0;
        padding: var(--er-dialog-padding, var(--space-large));
        padding-bottom: var(--space-medium);
      }

      .header[hidden] {
        display: none;
      }

      .body {
        box-sizing: border-box;
        flex: 1 1 auto;
        overflow: auto;
        padding: var(--er-dialog-padding, var(--space-large));
      }

      .actions {
        align-items: center;
        border-top: 1px solid var(--md-sys-color-outline-variant);
        box-sizing: border-box;
        display: flex;
        flex-shrink: 0;
        flex-wrap: wrap;
        gap: var(--space-small);
        justify-content: flex-end;
        padding: var(--space-medium)
          var(--er-dialog-padding, var(--space-large));
      }

      .actions[hidden] {
        display: none;
      }
    `,
  ];

  @property({ type: Boolean, attribute: 'open', reflect: true })
  isOpen = false;

  @property({ type: Boolean, attribute: 'no-auto-close', reflect: true })
  noAutoClose = false;

  /** Accessible label for the dialog when no visible heading is linked. */
  @property({ reflect: true })
  label?: string;

  @query('dialog')
  private _dialog?: HTMLDialogElement;

  @state()
  private _hasHeader = false;

  @state()
  private _hasActions = false;

  private _pressedOutside = false;

  show(): void {
    this.isOpen = true;
  }

  close(returnValue = ''): void {
    if (this._dialog && this._dialog.open) {
      if (typeof this._dialog.close === 'function') {
        this._dialog.close(returnValue);
      } else {
        this._dialog.removeAttribute('open');
        this._handleNativeClose(returnValue);
      }
    } else if (this.isOpen) {
      this.isOpen = false;
      this.dispatchEvent(
        new CustomEvent('closed', {
          composed: true,
          detail: { returnValue },
        }),
      );
    }
  }

  private _isOutsideDialog(evt: PointerEvent): boolean {
    if (!this._dialog) {
      return false;
    }
    const r = this._dialog.getBoundingClientRect();
    return (
      evt.clientX < r.left ||
      evt.clientX > r.right ||
      evt.clientY < r.top ||
      evt.clientY > r.bottom
    );
  }

  private _onPointerDown = (evt: PointerEvent): void => {
    if (this.noAutoClose) {
      this._pressedOutside = false;
      return;
    }
    if (
      typeof HTMLDialogElement !== 'undefined' &&
      'closedBy' in HTMLDialogElement.prototype
    ) {
      return;
    }
    this._pressedOutside = this._isOutsideDialog(evt);
  };

  private _onPointerUp = (evt: PointerEvent): void => {
    if (this.noAutoClose || !this._pressedOutside) {
      return;
    }
    this._pressedOutside = false;
    if (
      typeof HTMLDialogElement !== 'undefined' &&
      'closedBy' in HTMLDialogElement.prototype
    ) {
      return;
    }
    if (this._isOutsideDialog(evt)) {
      this.close();
    }
  };

  private _onCancel = (evt: Event): void => {
    if (this.noAutoClose) {
      evt.preventDefault();
    }
  };

  private _onClose = (): void => {
    const returnValue = this._dialog?.returnValue ?? '';
    if (this._dialog) {
      this._dialog.returnValue = '';
    }
    this._handleNativeClose(returnValue);
  };

  private _handleNativeClose(returnValue: string): void {
    if (this.isOpen) {
      this.isOpen = false;
    }
    this.dispatchEvent(
      new CustomEvent('closed', {
        composed: true,
        detail: { returnValue },
      }),
    );
  }

  private _onHeaderSlotChange(evt: Event): void {
    const slot = evt.target as HTMLSlotElement;
    this._hasHeader = slot.assignedNodes({ flatten: true }).length > 0;
  }

  private _onActionsSlotChange(evt: Event): void {
    const slot = evt.target as HTMLSlotElement;
    this._hasActions = slot.assignedNodes({ flatten: true }).length > 0;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);

    if (changedProperties.has('isOpen') && this._dialog) {
      if (this.isOpen) {
        if (!this._dialog.open) {
          if (typeof this._dialog.showModal === 'function') {
            this._dialog.showModal();
          } else {
            this._dialog.setAttribute('open', '');
          }
          this.dispatchEvent(new CustomEvent('opened', { composed: true }));
        }
      } else if (this._dialog.open) {
        if (typeof this._dialog.close === 'function') {
          this._dialog.close();
        } else {
          this._dialog.removeAttribute('open');
        }
      }
    }
  }

  render() {
    return html`
      <dialog
        aria-label=${this.label ?? nothing}
        closedby=${this.noAutoClose ? 'none' : 'any'}
        @cancel=${this._onCancel}
        @close=${this._onClose}
        @pointerdown=${this._onPointerDown}
        @pointerup=${this._onPointerUp}
      >
        <div class="header" ?hidden=${!this._hasHeader}>
          <slot name="header" @slotchange=${this._onHeaderSlotChange}></slot>
        </div>
        <div class="body">
          <slot></slot>
        </div>
        <div class="actions" ?hidden=${!this._hasActions}>
          <slot name="actions" @slotchange=${this._onActionsSlotChange}></slot>
        </div>
      </dialog>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'er-dialog': ErDialog;
  }
}
