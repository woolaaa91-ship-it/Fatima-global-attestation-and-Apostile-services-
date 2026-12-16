import React, { Suspense, useEffect, useRef, useState } from 'react';

export interface DynamicOptions<P = Record<string, unknown>> {
  loading?: () => React.ReactNode;
  ssr?: boolean;
  deferUntilInView?: boolean;
  rootMargin?: string;
  sectionId?: string;
}

export type DynamicComponent<P = Record<string, any>> = React.ComponentType<P> & {
  preload?: () => Promise<unknown>;
};

type LoaderComponent<P> = React.ComponentType<P> | { default: React.ComponentType<P> };

export const FORCE_LOAD_DYNAMIC_EVENT = 'fga-force-load-dynamic';

const DYNAMIC_RELOAD_GUARD_KEY = 'fga_dynamic_reload_at';
let vitePreloadListenerInstalled = false;

function isDynamicImportFailure(error: unknown): boolean {
  if (!error) return false;
  const msg = String(
    typeof error === 'object' && error !== null && 'message' in error
      ? (error as { message?: unknown }).message
      : error
  ).toLowerCase();
  return (
    msg.includes('failed to fetch dynamically imported module') ||
    msg.includes('importing a module script failed') ||
    msg.includes('error loading dynamically imported module') ||
    msg.includes('loading chunk') ||
    msg.includes('loading css chunk') ||
    msg.includes('dynamically imported module')
  );
}

function trySafeSingleReload(): boolean {
  if (typeof window === 'undefined') return false;
  const now = Date.now();
  let lastReload = 0;

  try {
    lastReload = Number(window.sessionStorage.getItem(DYNAMIC_RELOAD_GUARD_KEY) || '0');
  } catch {
    // Fallback when sessionStorage is restricted in sandboxed iframes
    const match = (window.name || '').match(/fga_reload_at=(\d+)/);
    lastReload = match ? Number(match[1]) : 0;
  }

  if (lastReload && now - lastReload < 15_000) {
    return false;
  }

  try {
    window.sessionStorage.setItem(DYNAMIC_RELOAD_GUARD_KEY, String(now));
  } catch {
    try {
      const cleaned = (window.name || '').replace(/fga_reload_at=\d+/g, '').trim();
      window.name = `${cleaned} fga_reload_at=${now}`.trim();
    } catch {
      // Ignore restricted window.name environments
    }
  }

  window.location.reload();
  return true;
}

function ensureVitePreloadRecovery(): void {
  if (vitePreloadListenerInstalled || typeof window === 'undefined') return;
  vitePreloadListenerInstalled = true;
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    trySafeSingleReload();
  });
}

/**
 * High-performance `next/dynamic` implementation with instant `.preload()` support:
 * - Exposes `.preload()` on every dynamic component so hover/touchstart/idle prefetching
 *   loads route chunks BEFORE navigation, eliminating skeleton wait screens.
 * - Uses generous `rootMargin` (`1200px`) and rapid idle warm-up (`350ms`) for below-the-fold
 *   sections so fast mobile scrolling never hits gray placeholders.
 * - Caches resolved components in memory so repeat & Back/Forward renders happen synchronously on frame 0.
 * - Automatically retries transient module fetch failures and triggers a safe single reload on stale chunks.
 */
export default function dynamic<P extends Record<string, any> = Record<string, any>>(
  loader: () => Promise<LoaderComponent<P>>,
  options?: DynamicOptions<P>
): DynamicComponent<P> {
  ensureVitePreloadRecovery();

  let resolvedComponent: React.ComponentType<P> | null = null;
  let loadPromise: Promise<{ default: React.ComponentType<P> }> | null = null;

  const MAX_RETRIES = 3;
  const RETRY_DELAYS_MS = [300, 800, 1500];

  const attemptImportWithRetry = async (
    attempt = 0
  ): Promise<{ default: React.ComponentType<P> }> => {
    try {
      const mod = await loader();
      const comp =
        mod && typeof mod === 'object' && 'default' in mod && mod.default
          ? mod.default
          : (mod as React.ComponentType<P>);
      resolvedComponent = comp;
      return { default: comp };
    } catch (err) {
      if (attempt < MAX_RETRIES) {
        const delay = RETRY_DELAYS_MS[attempt] ?? 1500;
        await new Promise((resolve) => setTimeout(resolve, delay));
        return attemptImportWithRetry(attempt + 1);
      }
      if (isDynamicImportFailure(err) && trySafeSingleReload()) {
        // Keep Suspense on the loading skeleton while the browser performs a clean reload
        return new Promise<{ default: React.ComponentType<P> }>(() => {});
      }
      throw err;
    }
  };

  let LazyComponent: React.LazyExoticComponent<React.ComponentType<P>>;

  const loadModule = () => {
    if (resolvedComponent) {
      return Promise.resolve({ default: resolvedComponent });
    }
    if (!loadPromise) {
      loadPromise = attemptImportWithRetry().catch((err) => {
        // Clear cached rejected promise and recreate React.lazy wrapper so
        // subsequent retries / ErrorBoundary resets trigger a fresh import.
        loadPromise = null;
        LazyComponent = React.lazy(loadModule);
        throw err;
      });
    }
    return loadPromise;
  };

  LazyComponent = React.lazy(loadModule);

  const DynamicWrapper: React.FC<P> = (props) => {
    const shouldDefer = options?.deferUntilInView ?? false;
    const [shouldLoad, setShouldLoad] = useState(
      () => !shouldDefer || resolvedComponent !== null
    );
    const sentinelRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
      if (resolvedComponent || shouldLoad) {
        return;
      }
      if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
        setShouldLoad(true);
        return;
      }

      const triggerHydration = () => {
        setShouldLoad(true);
      };

      const node = sentinelRef.current;
      let observer: IntersectionObserver | null = null;

      if (node) {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              triggerHydration();
              observer?.disconnect();
            }
          },
          { rootMargin: options?.rootMargin ?? '1200px 0px' }
        );
        observer.observe(node);
      }

      // Immediately hydrate on first user interaction or anchor jump
      const interactionEvents = ['pointerdown', 'touchstart', 'wheel', 'keydown'];
      interactionEvents.forEach((evt) =>
        window.addEventListener(evt, triggerHydration, { passive: true, once: true })
      );
      window.addEventListener(FORCE_LOAD_DYNAMIC_EVENT, triggerHydration, {
        once: true,
      });

      // Rapid idle warm-up right after initial critical LCP paint finishes
      const idleTimer = window.setTimeout(() => {
        if ('requestIdleCallback' in window) {
          (window as any).requestIdleCallback(() => triggerHydration(), {
            timeout: 600,
          });
        } else {
          triggerHydration();
        }
      }, 350);

      return () => {
        observer?.disconnect();
        window.clearTimeout(idleTimer);
        interactionEvents.forEach((evt) =>
          window.removeEventListener(evt, triggerHydration)
        );
        window.removeEventListener(FORCE_LOAD_DYNAMIC_EVENT, triggerHydration);
      };
    }, [shouldLoad]);

    if (resolvedComponent) {
      const Resolved = resolvedComponent;
      return <Resolved {...props} />;
    }

    const fallbackNode = options?.loading ? options.loading() : null;

    if (!shouldLoad) {
      return (
        <div
          id={options?.sectionId}
          ref={sentinelRef}
          className="w-full box-border"
          aria-hidden="true"
        >
          {fallbackNode}
        </div>
      );
    }

    const suspenseFallback = options?.sectionId ? (
      <div
        id={options.sectionId}
        className="w-full box-border"
        aria-hidden="true"
      >
        {fallbackNode}
      </div>
    ) : (
      fallbackNode
    );

    return (
      <Suspense fallback={suspenseFallback}>
        <LazyComponent {...props} />
      </Suspense>
    );
  };

  const Memoized = React.memo(DynamicWrapper) as unknown as DynamicComponent<P>;
  Memoized.preload = () =>
    loadModule().catch(() => {
      // Swallow background preload rejections so idle/hover prefetch never causes unhandled rejections
    });

  return Memoized;
}
