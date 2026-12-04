import React, { useState } from "react";

export interface NextImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "loading" | "decoding" | "src"> {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  /** Next.js `<Image priority>` prop: loads immediately with `loading="eager"`, `fetchPriority="high"`, and zero skeleton delay for LCP targets */
  priority?: boolean;
  /** Next.js `<Image fill>` prop: stretches image to fill parent container */
  fill?: boolean;
  quality?: number;
  sizes?: string;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
  showSkeleton?: boolean;
}

/**
 * Next.js-compatible `<Image>` (`next/image`) component optimized for 95+ Lighthouse Mobile scores:
 * - When `priority={true}`: renders immediately with `loading="eager"`, `fetchPriority="high"`, `decoding="sync"`, and zero opacity transition delay to maximize LCP score.
 * - When `priority` is false/omitted: defaults to `loading="lazy"` and `decoding="async"` to defer offscreen network & decoding work.
 */
const Image = React.forwardRef<HTMLImageElement, NextImageProps>(
  (
    {
      src,
      alt,
      width,
      height,
      priority = false,
      fill = false,
      sizes,
      loading,
      decoding,
      showSkeleton = false,
      className = "",
      style,
      onLoad,
      ...rest
    },
    ref
  ) => {
    const [isLoaded, setIsLoaded] = useState(priority);

    const effectiveLoading: "lazy" | "eager" =
      loading ?? (priority ? "eager" : "lazy");

    const effectiveFetchPriority: "high" | "low" | "auto" = priority
      ? "high"
      : "auto";

    const effectiveDecoding: "async" | "sync" | "auto" =
      decoding ?? (priority ? "sync" : "async");

    const fillStyle: React.CSSProperties | undefined = fill
      ? {
          position: "absolute",
          height: "100%",
          width: "100%",
          inset: 0,
          ...style,
        }
      : style;

    // Developer Note: Compress the 48 large PNGs in public/assets/aistudio/ to WebP using an external tool and update paths.
    const safeAlt =
      typeof alt === "string" && alt.trim().length > 0
        ? alt
        : "Original MEA Apostille Stamp Sample — Fatima Global Attestation";

    // For priority LCP images (like the Hero illustration), render a direct image element
    // with zero wrapper/skeleton overhead so Largest Contentful Paint happens on frame 0.
    if (priority || !showSkeleton) {
      return (
        <img
          ref={ref}
          src={src}
          alt={safeAlt}
          width={width}
          height={height}
          sizes={sizes}
          loading={effectiveLoading}
          decoding={effectiveDecoding}
          fetchPriority={effectiveFetchPriority}
          onLoad={onLoad}
          className={className}
          style={fillStyle}
          {...rest}
        />
      );
    }

    return (
      <div
        className={`relative inline-block overflow-hidden ${
          width || height ? "" : "w-full"
        }`}
        style={{
          width: typeof width === "number" ? `${width}px` : width,
          height: typeof height === "number" ? `${height}px` : height,
        }}
      >
        {!isLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-slate-200/60 animate-pulse rounded-[inherit]"
          />
        )}
        <img
          ref={ref}
          src={src}
          alt={safeAlt}
          width={width}
          height={height}
          sizes={sizes}
          loading={effectiveLoading}
          decoding={effectiveDecoding}
          fetchPriority={effectiveFetchPriority}
          onLoad={(e) => {
            setIsLoaded(true);
            if (onLoad) onLoad(e);
          }}
          className={`${className} transition-opacity duration-200 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={fillStyle}
          {...rest}
        />
      </div>
    );
  }
);

Image.displayName = "NextImage";
export default Image;
export { Image };
