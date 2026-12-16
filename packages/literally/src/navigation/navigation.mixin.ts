import { consume } from '@lit/context';
import { LitElement } from 'lit';
import { property, state } from 'lit/decorators.js';

import { type Constructor } from '../mixins/mixin';
import { routerContext } from '../routing/context';
import { type RouterInterface } from '../routing/router.mixin';
import {
  isExternalNavigationUrl,
  navigateToPathEvent,
  resolveNavigationHref,
} from './navigation';

type NavigationCallback =
  | ((evt: MouseEvent) => void)
  | ((evt: MouseEvent) => Promise<void>);

export interface NavigationInterface {
  isDisabled: boolean;
  href: string | undefined;
  target: string | undefined;
  rel: string | undefined;
  path: string | undefined;
  rootPath: string | undefined;
  openInNewWindow: boolean;
  navigationCallback?: NavigationCallback;
  readonly resolvedHref: string | undefined;
  readonly resolvedTarget: string | undefined;
  readonly resolvedRel: string | undefined;
  readonly hasNavigationTarget: boolean;
  handleAnchorClick(evt: MouseEvent): void;
}

/**
 * Mixin for adding navigation handling to a component.
 */
export const NavigationMixin = <T extends Constructor<LitElement>>(
  superClass: T,
) => {
  class NavigationElement extends superClass {
    static styles = [(superClass as unknown as typeof LitElement).styles ?? []];

    @consume({ context: routerContext, subscribe: true })
    @state()
    private _routerContext?: RouterInterface;

    @property({ type: Boolean, attribute: 'disabled', reflect: true })
    isDisabled = false;

    @property({ reflect: true })
    href?: string = undefined;

    @property({ reflect: true })
    target?: string = undefined;

    @property({ reflect: true })
    rel?: string = undefined;

    @property({ reflect: true })
    path?: string = undefined;

    @property({ attribute: 'root-path', reflect: true })
    rootPath?: string = undefined;

    @property({ type: Boolean, attribute: 'open-new', reflect: true })
    openInNewWindow = false;

    // Allow for a callback if not using the path.
    @property({ attribute: false })
    navigationCallback?: NavigationCallback;

    private _handledAnchorClicks = new WeakSet<Event>();

    private _onHostClickCapture = (evt: MouseEvent) => {
      if (this.isDisabled) {
        evt.preventDefault();
        evt.stopImmediatePropagation();
      }
    };

    private _onHostClick = (evt: MouseEvent) => {
      if (this.isDisabled || this._handledAnchorClicks.has(evt)) {
        return;
      }

      if (this.navigationCallback) {
        this.navigationCallback(evt);
        return;
      }

      // If an explicit href was provided without a native inner <a>, navigate directly.
      if (this.href) {
        if (
          this.openInNewWindow ||
          this.target === '_blank' ||
          evt.metaKey ||
          evt.ctrlKey
        ) {
          window.open(this.href, '_blank', 'noopener,noreferrer');
        } else {
          window.location.href = this.href;
        }
        return;
      }

      // This doesn't have any navigation, ignore it.
      if (this.path === undefined && this.rootPath === undefined) {
        return;
      }

      this.dispatchEvent(
        navigateToPathEvent(
          this.path ?? '',
          this.rootPath,
          this.openInNewWindow || evt.metaKey || evt.ctrlKey,
        ),
      );
    };

    get resolvedHref(): string | undefined {
      return resolveNavigationHref({
        href: this.href,
        path: this.path,
        rootPath: this.rootPath,
        routerMode: this._routerContext?.routerMode ?? 'path',
        currentRootPath: this._routerContext?.rootPath ?? '',
      });
    }

    get resolvedTarget(): string | undefined {
      if (this.target) {
        return this.target;
      }
      return this.openInNewWindow ? '_blank' : undefined;
    }

    get resolvedRel(): string | undefined {
      if (this.rel) {
        return this.rel;
      }
      return this.resolvedTarget === '_blank'
        ? 'noopener noreferrer'
        : undefined;
    }

    get hasNavigationTarget(): boolean {
      return this.resolvedHref !== undefined;
    }

    /**
     * Click handler for components that render a native `<a href>` inside their
     * shadow DOM. Preserves native browser behavior for modified clicks,
     * `target="_blank"`, and external URLs while using SPA routing for normal
     * in-app clicks.
     */
    handleAnchorClick = (evt: MouseEvent): void => {
      this._handledAnchorClicks.add(evt);

      if (this.isDisabled) {
        evt.preventDefault();
        evt.stopImmediatePropagation();
        return;
      }

      if (this.navigationCallback) {
        evt.preventDefault();
        this.navigationCallback(evt);
        return;
      }

      // Let the browser handle modified clicks, non-primary button clicks,
      // new-tab links, explicit hrefs, or external URLs natively.
      const isModifiedClick =
        evt.metaKey ||
        evt.ctrlKey ||
        evt.shiftKey ||
        evt.altKey ||
        evt.button !== 0;
      const isNewWindow =
        this.openInNewWindow || this.resolvedTarget === '_blank';
      const isExternal =
        this.href !== undefined ||
        (this.path !== undefined && isExternalNavigationUrl(this.path));

      if (isModifiedClick || isNewWindow || isExternal) {
        return;
      }

      if (this.path === undefined && this.rootPath === undefined) {
        return;
      }

      evt.preventDefault();
      this.dispatchEvent(
        navigateToPathEvent(this.path ?? '', this.rootPath, false),
      );
    };

    connectedCallback(): void {
      super.connectedCallback();

      this.addEventListener('click', this._onHostClickCapture, true);
      this.addEventListener('click', this._onHostClick);
    }

    disconnectedCallback(): void {
      this.removeEventListener('click', this._onHostClickCapture, true);
      this.removeEventListener('click', this._onHostClick);
      super.disconnectedCallback();
    }
  }
  return NavigationElement as Constructor<NavigationInterface> & T;
};
