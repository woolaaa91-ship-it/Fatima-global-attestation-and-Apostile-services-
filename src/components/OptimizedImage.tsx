import React from "react";
import Image, { type NextImageProps } from "next/image";

export type OptimizedImageProps = NextImageProps;

/**
 * Production-grade responsive image component backed by `next/image`:
 * - When `priority={true}`: renders eagerly with `fetchPriority="high"` and zero skeleton delay
 * - When `priority` is false/omitted: uses `loading="lazy"` and `decoding="async"`
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = (props) => {
  return <Image {...props} />;
};

