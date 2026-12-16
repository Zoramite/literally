import { type ReactiveController, type ReactiveControllerHost } from 'lit';

export interface InteractiveA11yOptions {
  /** Return true when the host should act as an interactive button (not a native link). */
  isInteractive: () => boolean;
  /** Return true when the host is disabled. */
  isDisabled: () => boolean;
  /**
   * When true, only activate on Enter/Space when `evt.target === host`
   * so nested interactive controls inside container hosts (e.g. `<er-card>`)
   * are not double-activated.
   */
  requireDirectTarget?: boolean;
  /** Observe host `class` attribute mutations (e.g. toggling `.link`). */
  observeClass?: boolean;
}

/**
 * Reactive controller that wires `role="button"`, `tabindex`, `aria-disabled`,
 * and `Enter`/`Space` keyboard activation onto interactive custom elements.
 */
export class InteractiveA11yController implements ReactiveController {
  private _host: ReactiveControllerHost & HTMLElement;
  private _options: InteractiveA11yOptions;
  private _managedRole = false;
  private _managedTabIndex = false;
  private _managedAriaDisabled = false;
  private _classObserver?: MutationObserver;

  constructor(
    host: ReactiveControllerHost & HTMLElement,
    options: InteractiveA11yOptions,
  ) {
    this._host = host;
    this._options = options;
    host.addController(this);
  }

  private _onKeyDown = (evt: KeyboardEvent): void => {
    if (!this._options.isInteractive() || this._options.isDisabled()) {
      return;
    }
    if (this._options.requireDirectTarget && evt.target !== this._host) {
      return;
    }

    if (evt.key === 'Enter') {
      evt.preventDefault();
      this._host.click();
    } else if (evt.key === ' ') {
      evt.preventDefault();
    }
  };

  private _onKeyUp = (evt: KeyboardEvent): void => {
    if (!this._options.isInteractive() || this._options.isDisabled()) {
      return;
    }
    if (this._options.requireDirectTarget && evt.target !== this._host) {
      return;
    }

    if (evt.key === ' ') {
      evt.preventDefault();
      this._host.click();
    }
  };

  sync(): void {
    const interactive = this._options.isInteractive();
    const disabled = this._options.isDisabled();

    if (!interactive) {
      if (this._managedRole) {
        this._host.removeAttribute('role');
        this._managedRole = false;
      }
      if (this._managedTabIndex) {
        this._host.removeAttribute('tabindex');
        this._managedTabIndex = false;
      }
      if (disabled) {
        this._host.setAttribute('aria-disabled', 'true');
        this._managedAriaDisabled = true;
      } else if (this._managedAriaDisabled) {
        this._host.removeAttribute('aria-disabled');
        this._managedAriaDisabled = false;
      }
      return;
    }

    if (!this._host.hasAttribute('role')) {
      this._host.setAttribute('role', 'button');
      this._managedRole = true;
    }

    if (disabled) {
      this._host.setAttribute('aria-disabled', 'true');
      this._managedAriaDisabled = true;
      if (
        !this._host.hasAttribute('tabindex') ||
        this._managedTabIndex ||
        this._host.getAttribute('tabindex') === '0'
      ) {
        this._host.setAttribute('tabindex', '-1');
        this._managedTabIndex = true;
      }
    } else {
      if (this._managedAriaDisabled) {
        this._host.removeAttribute('aria-disabled');
        this._managedAriaDisabled = false;
      }
      if (!this._host.hasAttribute('tabindex') || this._managedTabIndex) {
        this._host.setAttribute('tabindex', '0');
        this._managedTabIndex = true;
      }
    }
  }

  hostConnected(): void {
    this._host.addEventListener('keydown', this._onKeyDown);
    this._host.addEventListener('keyup', this._onKeyUp);

    if (this._options.observeClass && typeof MutationObserver !== 'undefined') {
      this._classObserver = new MutationObserver(() => {
        this.sync();
      });
      this._classObserver.observe(this._host, {
        attributes: true,
        attributeFilter: ['class'],
      });
    }

    this.sync();
  }

  hostUpdated(): void {
    this.sync();
  }

  hostDisconnected(): void {
    this._host.removeEventListener('keydown', this._onKeyDown);
    this._host.removeEventListener('keyup', this._onKeyUp);
    this._classObserver?.disconnect();
    this._classObserver = undefined;
  }
}
