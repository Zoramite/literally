import { type TemplateResult } from 'lit';

export const ROUTE_NAVIGATION_EVENT_NAME = 'routeNavigation';

export interface StickySize {
  position: 'top' | 'bottom';
  size: number;
}

/**
 * Allows for adding an app level element arbitrarily.
 * This allows for an element to not be constrained by the container for such
 * things as modals or other full screen elements.
 */
export interface AppElementEvent {
  element: TemplateResult;
}

/**
 * Navigation event for updating path.
 */
export interface NavigationEvent {
  // Path in the app to navigate to. Used as the hash value.
  path: string;
  // Root path to use in the domain. Allows for linking between sub apps.
  rootPath?: string;
  // Should it open in a new tab or window?
  openInNewWindow?: boolean;
  // Should it replace the current history entry instead of pushing a new one?
  replace?: boolean;
}

/**
 * Returns true if the provided URL string targets an external protocol/origin.
 */
export function isExternalNavigationUrl(url: string): boolean {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url);
}

export interface ResolveNavigationHrefOptions {
  href?: string;
  path?: string;
  rootPath?: string;
  routerMode?: 'hash' | 'path';
  currentRootPath?: string;
}

/**
 * Resolves a concrete `href` string from navigation attributes and router mode.
 */
export function resolveNavigationHref({
  href,
  path,
  rootPath,
  routerMode = 'path',
  currentRootPath = '',
}: ResolveNavigationHrefOptions): string | undefined {
  if (href !== undefined && href !== '') {
    return href;
  }

  if (path === undefined && rootPath === undefined) {
    return undefined;
  }

  if (path && isExternalNavigationUrl(path)) {
    return path;
  }

  const rawRoot = rootPath !== undefined ? rootPath : currentRootPath;
  const normalizedRoot =
    !rawRoot || rawRoot === '/'
      ? ''
      : `${rawRoot.startsWith('/') ? rawRoot : `/${rawRoot}`}`.replace(
          /\/+$/,
          '',
        );

  const rawPath = path ?? '';

  if (routerMode === 'hash') {
    const normalizedHashPath =
      !rawPath || rawPath === '/'
        ? '/'
        : rawPath.startsWith('/')
          ? rawPath
          : `/${rawPath}`;
    if (rootPath !== undefined && normalizedRoot) {
      return `${normalizedRoot}/#${normalizedHashPath}`;
    }
    return `#${normalizedHashPath}`;
  }

  if (!rawPath || rawPath === '/') {
    return normalizedRoot || '/';
  }

  const normalizedPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  return normalizedRoot ? `${normalizedRoot}${normalizedPath}` : normalizedPath;
}

/**
 * Navigation custom event creation.
 */
export function navigateToPathEvent(
  path: string,
  rootPath?: string,
  openInNewWindow = false,
  replace = false,
): CustomEvent<NavigationEvent> {
  return new CustomEvent<NavigationEvent>(ROUTE_NAVIGATION_EVENT_NAME, {
    bubbles: true,
    composed: true,
    cancelable: true,
    detail: {
      path,
      rootPath: rootPath && rootPath !== '' ? rootPath : undefined,
      openInNewWindow,
      replace,
    },
  });
}

export const ROUTE_BLOCK_NAVIGATION_EVENT_NAME = 'routeBlockNavigation';
export const ROUTE_UNBLOCK_NAVIGATION_EVENT_NAME = 'routeUnblockNavigation';

export interface RouteBlockNavigationEvent {
  key?: string;
}

/**
 * Event creation for blocking route navigation.
 */
export function blockNavigationEvent(
  key?: string,
): CustomEvent<RouteBlockNavigationEvent> {
  return new CustomEvent<RouteBlockNavigationEvent>(
    ROUTE_BLOCK_NAVIGATION_EVENT_NAME,
    {
      bubbles: true,
      composed: true,
      detail: { key },
    },
  );
}

/**
 * Event creation for unblocking route navigation.
 */
export function unblockNavigationEvent(
  key?: string,
): CustomEvent<RouteBlockNavigationEvent> {
  return new CustomEvent<RouteBlockNavigationEvent>(
    ROUTE_UNBLOCK_NAVIGATION_EVENT_NAME,
    {
      bubbles: true,
      composed: true,
      detail: { key },
    },
  );
}

declare global {
  interface GlobalEventHandlersEventMap {
    routeNavigation: CustomEvent<NavigationEvent>;
    routeBlockNavigation: CustomEvent<RouteBlockNavigationEvent>;
    routeUnblockNavigation: CustomEvent<RouteBlockNavigationEvent>;
    stickySizeUpdate: CustomEvent<StickySize>;
    appElement: CustomEvent<AppElementEvent>;
  }
}
