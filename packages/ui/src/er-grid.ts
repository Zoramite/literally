import {
  tablet,
  desktop,
  mobile,
  print,
  breakpoints,
} from '@littoral/literally/structure/devices';
import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';

/**
 * Grid for controlling the layout of the page.
 *
 * @slot - Grid contents.
 *
 * @cssclass sub - Subgrid for nesting inside another grid or grid item. Inherits parent column tracks and removes page margins.
 * @cssclass noMargin - Remove outer horizontal margins for embedding inside padded containers.
 * @cssclass gapRowSmall - Set small row gap. Supports breakpoint suffixes (e.g. gapRowSmallOnMobile).
 * @cssclass gapRowMedium - Set medium row gap. Supports breakpoint suffixes (e.g. gapRowMediumOnMobile).
 * @cssclass gapRowLarge - Set large row gap. Supports breakpoint suffixes (e.g. gapRowLargeOnMobile).
 * @cssclass gapRowXlarge - Set extra large row gap. Supports breakpoint suffixes (e.g. gapRowXlargeOnMobile).
 * @cssclass gapRowXxlarge - Set double extra large row gap. Supports breakpoint suffixes (e.g. gapRowXxlargeOnMobile).
 * @cssclass gapRowXxxlarge - Set triple extra large row gap. Supports breakpoint suffixes (e.g. gapRowXxxlargeOnMobile).
 * @cssclass gapColSmall - Set small column gap. Supports breakpoint suffixes (e.g. gapColSmallOnMobile).
 * @cssclass gapColMedium - Set medium column gap. Supports breakpoint suffixes (e.g. gapColMediumOnMobile).
 * @cssclass gapColLarge - Set large column gap. Supports breakpoint suffixes (e.g. gapColLargeOnMobile).
 * @cssclass gapColXlarge - Set extra large column gap. Supports breakpoint suffixes (e.g. gapColXlargeOnMobile).
 * @cssclass gapColXxlarge - Set double extra large column gap. Supports breakpoint suffixes (e.g. gapColXxlargeOnMobile).
 * @cssclass gapColXxxlarge - Set triple extra large column gap. Supports breakpoint suffixes (e.g. gapColXxxlargeOnMobile).
 * @cssclass alignBaseline - Align items to baseline. Supports breakpoint suffixes (e.g. alignBaselineOnMobile).
 * @cssclass alignEnd - Align items to end. Supports breakpoint suffixes (e.g. alignEndOnMobile).
 * @cssclass alignCenter - Align items to center. Supports breakpoint suffixes (e.g. alignCenterOnMobile).
 * @cssclass alignStart - Align items to start. Supports breakpoint suffixes (e.g. alignStartOnMobile).
 * @cssclass alignSelfStretch - Set align-self to stretch on grid items.
 */
@customElement('er-grid')
export class ErGrid extends LitElement {
  static styles = [
    css`
      :host {
        box-sizing: border-box;
        column-gap: var(--grid-gap-column, var(--grid-gap));
        display: grid;
        /* 4 Columns on mobile */
        grid-template-columns: repeat(4, 1fr);
        margin: 0 var(--er-grid-margin, var(--grid-margin));
        row-gap: var(--grid-gap-row, var(--grid-gap));
      }

      ${tablet.mediaQuery} {
        :host(:not(.sub)) {
          /* 8 Columns on tablet */
          grid-template-columns: repeat(8, 1fr);
        }
      }

      ${desktop.mediaQuery} {
        :host(:not(.sub)) {
          /* 12 Columns on desktop */
          grid-template-columns: repeat(12, 1fr);
        }
      }

      ${print.mediaQuery} {
        :host(:not(.sub)) {
          /* 8 Columns on print */
          grid-template-columns: repeat(8, 1fr);
        }
      }

      :host(.sub) {
        grid-column: 1 / -1;
        grid-template-columns: subgrid;
        margin: 0;
      }

      :host(.noMargin) {
        margin: 0;
      }
    `,
    // Targeted breakpoint styles.
    ...breakpoints.mixupStyles((breakpoint) => {
      const styling = css`
        :host(.gapRowSmall${breakpoint?.targetClass ?? css``}) {
          --grid-gap-row: var(--space-small);
        }

        :host(.gapRowMedium${breakpoint?.targetClass ?? css``}) {
          --grid-gap-row: var(--space-medium);
        }

        :host(.gapRowLarge${breakpoint?.targetClass ?? css``}) {
          --grid-gap-row: var(--space-large);
        }

        :host(.gapRowXlarge${breakpoint?.targetClass ?? css``}) {
          --grid-gap-row: var(--space-xlarge);
        }

        :host(.gapRowXxlarge${breakpoint?.targetClass ?? css``}) {
          --grid-gap-row: var(--space-xxlarge);
        }

        :host(.gapRowXxxlarge${breakpoint?.targetClass ?? css``}) {
          --grid-gap-row: var(--space-xxxlarge);
        }

        :host(.gapColSmall${breakpoint?.targetClass ?? css``}) {
          --grid-gap-column: var(--space-small);
        }

        :host(.gapColMedium${breakpoint?.targetClass ?? css``}) {
          --grid-gap-column: var(--space-medium);
        }

        :host(.gapColLarge${breakpoint?.targetClass ?? css``}) {
          --grid-gap-column: var(--space-large);
        }

        :host(.gapColXlarge${breakpoint?.targetClass ?? css``}) {
          --grid-gap-column: var(--space-xlarge);
        }

        :host(.gapColXxlarge${breakpoint?.targetClass ?? css``}) {
          --grid-gap-column: var(--space-xxlarge);
        }

        :host(.gapColXxxlarge${breakpoint?.targetClass ?? css``}) {
          --grid-gap-column: var(--space-xxxlarge);
        }

        :host(.alignBaseline${breakpoint?.targetClass ?? css``}) {
          align-items: baseline;
        }

        :host(.alignEnd${breakpoint?.targetClass ?? css``}) {
          align-items: end;
        }

        :host(.alignCenter${breakpoint?.targetClass ?? css``}) {
          align-items: center;
        }

        :host(.alignStart${breakpoint?.targetClass ?? css``}) {
          align-items: start;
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

  render() {
    return html` <slot></slot> `;
  }
}

/**
 * Grid item for displaying content inside the grid.
 *
 * @slot - Grid item contents.
 *
 * @cssclass subgrid - Enables subgrid display for nesting child grids.
 * @cssclass full - Span all available columns.
 */
@customElement('er-grid-item')
export class ErGridItem extends LitElement {
  static styles = [
    css`
      :host {
        display: block;
      }

      :host(:has(> er-grid.sub)),
      :host(:has(er-grid.sub)),
      :host(.subgrid) {
        display: grid;
        grid-template-columns: subgrid;
      }

      :host(.full) {
        grid-column: 1 / -1;
      }

      /**
       * Default spans for all breakpoints to full width.
       */
      ${mobile.mediaQuery} {
        :host {
          grid-column-end: span 4;
        }
      }

      ${tablet.mediaQuery} {
        :host {
          grid-column-end: span 8;
        }
      }

      ${desktop.mediaQuery} {
        :host {
          grid-column-end: span 12;
        }
      }

      ${print.mediaQuery} {
        :host {
          grid-column-end: span 8;
        }
      }

      /**
       * Grid settings per attributes.
       */

      ${mobile.mediaQuery} {
        /* Mobile span attribute. */
        :host([span*='mobile:1']) {
          grid-column-end: span 1;
        }

        :host([span*='mobile:2']) {
          grid-column-end: span 2;
        }

        :host([span*='mobile:3']) {
          grid-column-end: span 3;
        }

        :host([span*='mobile:4']) {
          grid-column-end: span 4;
        }

        /* Mobile start attribute. */
        :host([start*='mobile:1']) {
          grid-column-start: 1;
        }

        :host([start*='mobile:2']) {
          grid-column-start: 2;
        }

        :host([start*='mobile:3']) {
          grid-column-start: 3;
        }

        :host([start*='mobile:4']) {
          grid-column-start: 4;
        }

        /* Mobile end attribute. */
        :host([end*='mobile:2']) {
          grid-column-end: 2;
        }

        :host([end*='mobile:3']) {
          grid-column-end: 3;
        }

        :host([end*='mobile:4']) {
          grid-column-end: 4;
        }

        :host([end*='mobile:5']) {
          grid-column-end: 5;
        }
      }

      ${tablet.mediaQuery} {
        /* Tablet span attribute. */
        :host([span*='tablet:1']) {
          grid-column-end: span 1;
        }

        :host([span*='tablet:2']) {
          grid-column-end: span 2;
        }

        :host([span*='tablet:3']) {
          grid-column-end: span 3;
        }

        :host([span*='tablet:4']) {
          grid-column-end: span 4;
        }

        :host([span*='tablet:5']) {
          grid-column-end: span 5;
        }

        :host([span*='tablet:6']) {
          grid-column-end: span 6;
        }

        :host([span*='tablet:7']) {
          grid-column-end: span 7;
        }

        :host([span*='tablet:8']) {
          grid-column-end: span 8;
        }

        /* Tablet start attribute. */
        :host([start*='tablet:1']) {
          grid-column-start: 1;
        }

        :host([start*='tablet:2']) {
          grid-column-start: 2;
        }

        :host([start*='tablet:3']) {
          grid-column-start: 3;
        }

        :host([start*='tablet:4']) {
          grid-column-start: 4;
        }

        :host([start*='tablet:5']) {
          grid-column-start: 5;
        }

        :host([start*='tablet:6']) {
          grid-column-start: 6;
        }

        :host([start*='tablet:7']) {
          grid-column-start: 7;
        }

        :host([start*='tablet:8']) {
          grid-column-start: 8;
        }

        /* Tablet end attribute. */
        :host([end*='tablet:2']) {
          grid-column-end: 2;
        }

        :host([end*='tablet:3']) {
          grid-column-end: 3;
        }

        :host([end*='tablet:4']) {
          grid-column-end: 4;
        }

        :host([end*='tablet:5']) {
          grid-column-end: 5;
        }

        :host([end*='tablet:6']) {
          grid-column-end: 6;
        }

        :host([end*='tablet:7']) {
          grid-column-end: 7;
        }

        :host([end*='tablet:8']) {
          grid-column-end: 8;
        }

        :host([end*='tablet:9']) {
          grid-column-end: 9;
        }
      }

      ${desktop.mediaQuery} {
        /* Desktop span attribute. */
        :host([span*='desktop:1']) {
          grid-column-end: span 1;
        }

        :host([span*='desktop:2']) {
          grid-column-end: span 2;
        }

        :host([span*='desktop:3']) {
          grid-column-end: span 3;
        }

        :host([span*='desktop:4']) {
          grid-column-end: span 4;
        }

        :host([span*='desktop:5']) {
          grid-column-end: span 5;
        }

        :host([span*='desktop:6']) {
          grid-column-end: span 6;
        }

        :host([span*='desktop:7']) {
          grid-column-end: span 7;
        }

        :host([span*='desktop:8']) {
          grid-column-end: span 8;
        }

        :host([span*='desktop:9']) {
          grid-column-end: span 9;
        }

        :host([span*='desktop:10']) {
          grid-column-end: span 10;
        }

        :host([span*='desktop:11']) {
          grid-column-end: span 11;
        }

        :host([span*='desktop:12']) {
          grid-column-end: span 12;
        }

        /* Desktop start attribute. */
        :host([start*='desktop:1']) {
          grid-column-start: 1;
        }

        :host([start*='desktop:2']) {
          grid-column-start: 2;
        }

        :host([start*='desktop:3']) {
          grid-column-start: 3;
        }

        :host([start*='desktop:4']) {
          grid-column-start: 4;
        }

        :host([start*='desktop:5']) {
          grid-column-start: 5;
        }

        :host([start*='desktop:6']) {
          grid-column-start: 6;
        }

        :host([start*='desktop:7']) {
          grid-column-start: 7;
        }

        :host([start*='desktop:8']) {
          grid-column-start: 8;
        }

        :host([start*='desktop:9']) {
          grid-column-start: 9;
        }

        :host([start*='desktop:10']) {
          grid-column-start: 10;
        }

        :host([start*='desktop:11']) {
          grid-column-start: 11;
        }

        :host([start*='desktop:12']) {
          grid-column-start: 12;
        }

        /* Desktop end attribute. */
        :host([end*='desktop:2']) {
          grid-column-end: 2;
        }

        :host([end*='desktop:3']) {
          grid-column-end: 3;
        }

        :host([end*='desktop:4']) {
          grid-column-end: 4;
        }

        :host([end*='desktop:5']) {
          grid-column-end: 5;
        }

        :host([end*='desktop:6']) {
          grid-column-end: 6;
        }

        :host([end*='desktop:7']) {
          grid-column-end: 7;
        }

        :host([end*='desktop:8']) {
          grid-column-end: 8;
        }

        :host([end*='desktop:9']) {
          grid-column-end: 9;
        }

        :host([end*='desktop:10']) {
          grid-column-end: 10;
        }

        :host([end*='desktop:11']) {
          grid-column-end: 11;
        }

        :host([end*='desktop:12']) {
          grid-column-end: 12;
        }

        :host([end*='desktop:13']) {
          grid-column-end: 13;
        }
      }

      ${print.mediaQuery} {
        /* Tablet span attribute. */
        :host([span*='print:1']) {
          grid-column-end: span 1;
        }

        :host([span*='print:2']) {
          grid-column-end: span 2;
        }

        :host([span*='print:3']) {
          grid-column-end: span 3;
        }

        :host([span*='print:4']) {
          grid-column-end: span 4;
        }

        :host([span*='print:5']) {
          grid-column-end: span 5;
        }

        :host([span*='print:6']) {
          grid-column-end: span 6;
        }

        :host([span*='print:7']) {
          grid-column-end: span 7;
        }

        :host([span*='print:8']) {
          grid-column-end: span 8;
        }

        /* Print start attribute. */
        :host([start*='print:1']) {
          grid-column-start: 1;
        }

        :host([start*='print:2']) {
          grid-column-start: 2;
        }

        :host([start*='print:3']) {
          grid-column-start: 3;
        }

        :host([start*='print:4']) {
          grid-column-start: 4;
        }

        :host([start*='print:5']) {
          grid-column-start: 5;
        }

        :host([start*='print:6']) {
          grid-column-start: 6;
        }

        :host([start*='print:7']) {
          grid-column-start: 7;
        }

        :host([start*='print:8']) {
          grid-column-start: 8;
        }

        /* Print end attribute. */
        :host([end*='print:2']) {
          grid-column-end: 2;
        }

        :host([end*='print:3']) {
          grid-column-end: 3;
        }

        :host([end*='print:4']) {
          grid-column-end: 4;
        }

        :host([end*='print:5']) {
          grid-column-end: 5;
        }

        :host([end*='print:6']) {
          grid-column-end: 6;
        }

        :host([end*='print:7']) {
          grid-column-end: 7;
        }

        :host([end*='print:8']) {
          grid-column-end: 8;
        }

        :host([end*='print:9']) {
          grid-column-end: 9;
        }
      }

      :host(.alignSelfStretch) {
        align-self: stretch;
      }
    `,
  ];

  override connectedCallback() {
    super.connectedCallback();
    this.checkSubgrid();
  }

  private checkSubgrid() {
    const hasSubgrid = Array.from(this.children).some(
      (el) =>
        el.tagName.toLowerCase() === 'er-grid' && el.classList.contains('sub'),
    );
    this.classList.toggle('subgrid', hasSubgrid);
  }

  private handleSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    const hasSubgrid = slot
      .assignedElements({ flatten: true })
      .some(
        (el) =>
          el.tagName.toLowerCase() === 'er-grid' &&
          el.classList.contains('sub'),
      );
    this.classList.toggle('subgrid', hasSubgrid);
  }

  render() {
    return html` <slot @slotchange=${this.handleSlotChange}></slot> `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'er-grid': ErGrid;
    'er-grid-item': ErGridItem;
  }
}
