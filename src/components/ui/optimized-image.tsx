import * as React from "react";

type OptimizedImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
  priority?: boolean;
};

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  loading = "lazy",
  decoding = "async",
  priority = false,
  className,
  ...props
}: OptimizedImageProps) {
  const isLocalPng = typeof src === "string" && src.endsWith(".png");
  const webpSrc = isLocalPng ? src.replace(/\.png$/, ".webp") : undefined;

  return (
    <picture>
      {webpSrc && (
        <source srcSet={webpSrc} type="image/webp" />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : loading}
        decoding={decoding}
        fetchPriority={priority ? ("high" as const) : undefined}
        className={className}
        {...props}
      />
    </picture>
  );
}
