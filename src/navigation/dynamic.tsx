import React, { Suspense, useEffect, useRef, useState } from 'react';

export interface DynamicOptions<P = Record<string, unknown>> {
  loading?: () => React.ReactNode;
  ssr?: boolean;
  deferUntilInView?: boolean;
  rootMargin?: string;
  sectionId?: string;
}

type LoaderComponent<P> = React.ComponentType<P> | { default: React.ComponentType<P> };

export const FORCE_LOAD_DYNAMIC_EVENT = 'fga-force-load-dynamic';

/**
 * High-performance `next/dynamic` implementation for 95+ Lighthouse Mobile scores:
 * - Defers secondary hydration of below-the-fold sections until scroll (`IntersectionObserver`),
 *   user interaction (`pointerdown`, `touchstart`, `wheel`, `keydown`), anchor navigation, or browser idle time.
 * - Caches resolved components in memory once loaded so Back/Forward navigation renders synchronously on frame 0.
 */
export default function dynamic<P extends Record<string, any> = Record<string, any>>(
  loader: () => Promise<LoaderComponent<P>>,
  options?: DynamicOptions<P>
): React.ComponentType<P> {
  let resolvedComponent: React.ComponentType<P> | null = null;
  let loadPromise: Promise<{ default: React.ComponentType<P> }> | null = null;

  const MAX_RETRIES = 2;
  const RETRY_DELAYS_MS = [300, 800];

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
        const delay = RETRY_DELAYS_MS[attempt] ?? 800;
        await new Promise((resolve) => setTimeout(resolve, delay));
        return attemptImportWithRetry(attempt + 1);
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
          { rootMargin: options?.rootMargin ?? '480px 0px' }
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

      // Defer background hydration to idle time after critical LCP paint finishes
      const idleTimer = window.setTimeout(() => {
        if ('requestIdleCallback' in window) {
          (window as any).requestIdleCallback(() => triggerHydration(), {
            timeout: 1200,
          });
        } else {
          triggerHydration();
        }
      }, 1100);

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

  return React.memo(DynamicWrapper) as unknown as React.ComponentType<P>;
}
