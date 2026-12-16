import { LitElement, css, html, nothing } from 'lit';
import { customElement } from 'lit/decorators.js';

import { NavigationMixin } from './navigation.mixin';

/**
 * In-app replacement for `<a>` links that renders a native `<a href>` anchor
 * for right-click, Cmd/Ctrl+click, accessibility, and SEO while using SPA
 * routing on normal in-app clicks.
 *
 * @slot - Label for the link
 *
 * @cssclass block - Set display to block.
 * @cssclass inlineBlock - Set display to inline-block.
 * @cssclass ellipsis - Apply text overflow ellipsis and block display.
 */
@customElement('er-a')
export class ErA extends NavigationMixin(LitElement) {
  static styles = [
    css`
      :host {
        cursor: pointer;
        text-decoration: underline var(--md-sys-color-outline);
      }

      :host([disabled]) {
        cursor: initial;
        opacity: 0.5;
      }

      :host(.block) {
        display: block;
      }

      :host(.inlineBlock) {
        display: inline-block;
      }

      :host(.ellipsis) {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      :host(:hover:not([disabled])) {
        text-decoration: underline var(--md-sys-color-outline-variant);
      }

      a {
        color: inherit;
        font: inherit;
        text-decoration: inherit;
        display: inherit;
        overflow: inherit;
        text-overflow: inherit;
        white-space: inherit;
      }

      a:focus-visible {
        outline: 2px solid var(--md-sys-color-primary);
        outline-offset: 2px;
        border-radius: 2px;
      }
    `,
  ];

  render() {
    const href = this.isDisabled ? undefined : this.resolvedHref;
    return html`<a
      href=${href ?? nothing}
      target=${this.resolvedTarget ?? nothing}
      rel=${this.resolvedRel ?? nothing}
      aria-disabled=${this.isDisabled ? 'true' : nothing}
      @click=${this.handleAnchorClick}
      ><slot></slot
    ></a>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'er-a': ErA;
  }
}
