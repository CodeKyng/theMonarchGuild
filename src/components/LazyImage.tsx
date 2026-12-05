import { type ImgHTMLAttributes } from "react";
import { cn } from "cn";

export type LazyImageProps = ImgHTMLAttributes<HTMLImageElement> &
  {
    /** When true, skip native lazy loading (e.g. critical LCP image). Default false. */
    eager?: boolean;
  };

/**
 * Image with native lazy loading and async decoding by default.
 * Pass eager for above-the-fold / LCP images if you need them immediately.
 */
export function LazyImage({
  className,
  eager = false,
  loading,
  decoding = "async",
  alt = "",
  ...props
}: LazyImageProps) {
  return (
    <img
      alt={alt}
      loading={loading ?? (eager ? "eager" : "lazy")}
      decoding={decoding}
      className={cn(className)}
      {...props}
    />
  );
}

export default LazyImage;
