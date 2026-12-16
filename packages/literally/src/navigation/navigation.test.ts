// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import './er-a';
import { type ErA } from './er-a';
import {
  ROUTE_NAVIGATION_EVENT_NAME,
  isExternalNavigationUrl,
  resolveNavigationHref,
} from './navigation';

describe('resolveNavigationHref', () => {
  test('returns explicit href directly', () => {
    expect(resolveNavigationHref({ href: 'https://example.com' })).toBe(
      'https://example.com',
    );
  });

  test('returns undefined when neither href, path, nor rootPath is provided', () => {
    expect(resolveNavigationHref({})).toBeUndefined();
  });

  test('resolves path mode with and without rootPath', () => {
    expect(resolveNavigationHref({ path: '/about', routerMode: 'path' })).toBe(
      '/about',
    );
    expect(
      resolveNavigationHref({
        path: 'settings',
        rootPath: '/app',
        routerMode: 'path',
      }),
    ).toBe('/app/settings');
    expect(
      resolveNavigationHref({
        path: '/',
        rootPath: '/app/',
        routerMode: 'path',
      }),
    ).toBe('/app');
  });

  test('resolves hash mode with and without explicit rootPath', () => {
    expect(resolveNavigationHref({ path: '/about', routerMode: 'hash' })).toBe(
      '#/about',
    );
    expect(
      resolveNavigationHref({
        path: '/about',
        rootPath: '/admin',
        routerMode: 'hash',
      }),
    ).toBe('/admin/#/about');
  });

  test('detects external URLs', () => {
    expect(isExternalNavigationUrl('https://example.com')).toBe(true);
    expect(isExternalNavigationUrl('mailto:test@example.com')).toBe(true);
    expect(isExternalNavigationUrl('/internal/path')).toBe(false);
    expect(
      resolveNavigationHref({
        path: 'https://example.com/docs',
        routerMode: 'hash',
      }),
    ).toBe('https://example.com/docs');
  });
});

describe('ErA and NavigationMixin', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  test('renders native <a href> with resolved path and dispatches SPA navigation on left click', async () => {
    const link = document.createElement('er-a') as ErA;
    link.setAttribute('path', '/docs/getting-started');
    link.textContent = 'Getting Started';
    container.appendChild(link);
    await link.updateComplete;

    const anchor = link.shadowRoot?.querySelector('a');
    expect(anchor).not.toBeNull();
    expect(anchor?.getAttribute('href')).toBe('/docs/getting-started');

    const navSpy = vi.fn();
    container.addEventListener(ROUTE_NAVIGATION_EVENT_NAME, navSpy);

    const clickEvt = new MouseEvent('click', {
      bubbles: true,
      composed: true,
      cancelable: true,
      button: 0,
    });
    anchor?.dispatchEvent(clickEvt);

    expect(clickEvt.defaultPrevented).toBe(true);
    expect(navSpy).toHaveBeenCalledTimes(1);
    expect(navSpy.mock.calls[0][0].detail.path).toBe('/docs/getting-started');
  });

  test('lets browser handle Cmd/Ctrl+click natively without dispatching SPA routeNavigation', async () => {
    const link = document.createElement('er-a') as ErA;
    link.setAttribute('path', '/docs');
    container.appendChild(link);
    await link.updateComplete;

    const anchor = link.shadowRoot?.querySelector('a');
    const navSpy = vi.fn();
    container.addEventListener(ROUTE_NAVIGATION_EVENT_NAME, navSpy);

    const clickEvt = new MouseEvent('click', {
      bubbles: true,
      composed: true,
      cancelable: true,
      button: 0,
      metaKey: true,
    });
    anchor?.dispatchEvent(clickEvt);

    expect(clickEvt.defaultPrevented).toBe(false);
    expect(navSpy).not.toHaveBeenCalled();
  });

  test('sets target="_blank" and rel="noopener noreferrer" when open-new is set', async () => {
    const link = document.createElement('er-a') as ErA;
    link.setAttribute('href', 'https://example.com');
    link.setAttribute('open-new', '');
    container.appendChild(link);
    await link.updateComplete;

    const anchor = link.shadowRoot?.querySelector('a');
    expect(anchor?.getAttribute('href')).toBe('https://example.com');
    expect(anchor?.getAttribute('target')).toBe('_blank');
    expect(anchor?.getAttribute('rel')).toBe('noopener noreferrer');
  });

  test('blocks clicks in capture phase and removes href when disabled', async () => {
    const link = document.createElement('er-a') as ErA;
    link.setAttribute('path', '/blocked');
    link.setAttribute('disabled', '');
    container.appendChild(link);
    await link.updateComplete;

    const anchor = link.shadowRoot?.querySelector('a');
    expect(anchor?.hasAttribute('href')).toBe(false);
    expect(anchor?.getAttribute('aria-disabled')).toBe('true');

    const clickSpy = vi.fn();
    const navSpy = vi.fn();
    link.addEventListener('click', clickSpy);
    container.addEventListener(ROUTE_NAVIGATION_EVENT_NAME, navSpy);

    link.click();

    expect(clickSpy).not.toHaveBeenCalled();
    expect(navSpy).not.toHaveBeenCalled();
  });
});
