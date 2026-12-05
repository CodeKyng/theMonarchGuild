import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  /** Root margin passed to IntersectionObserver (e.g. "200px" to load early). */
  rootMargin?: string;
  /** Intersection ratio required before considered in view. */
  threshold?: number | number[];
  /** Once true, stay true (default). */
  once?: boolean;
}

/**
 * Observe when an element enters the viewport.
 * Useful for deferring media loads until needed.
 */
export function useInView<T extends Element = HTMLElement>({
  rootMargin = "0px",
  threshold = 0,
  once = true,
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || (once && inView)) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, threshold, once, inView]);

  return { ref, inView } as const;
}
