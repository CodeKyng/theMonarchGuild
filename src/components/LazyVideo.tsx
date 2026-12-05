import {
  useEffect,
  useRef,
  type SourceHTMLAttributes,
  type VideoHTMLAttributes,
} from "react";
import { cn } from "cn";
import { useInView } from "@/hooks/useInView";

export type LazyVideoProps = Omit<
  VideoHTMLAttributes<HTMLVideoElement>,
  "src"
> & {
  /** Primary media URL. Attached only after the element is near the viewport. */
  src: string;
  type?: SourceHTMLAttributes<HTMLSourceElement>["type"];
  /** How early to start loading relative to the viewport. */
  rootMargin?: string;
  /** Optional poster shown before the video loads. */
  poster?: string;
};

/**
 * Video that defers network load until near the viewport.
 * Uses IntersectionObserver + preload="none" until in view, then attaches the source.
 */
export function LazyVideo({
  src,
  type = "video/mp4",
  rootMargin = "200px",
  poster,
  className,
  autoPlay,
  muted = true,
  playsInline = true,
  loop,
  ...props
}: LazyVideoProps) {
  const { ref, inView } = useInView<HTMLVideoElement>({ rootMargin, once: true });
  const sourceAttached = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || !inView || sourceAttached.current) return;

    // Attach source only once we are near the viewport
    const source = document.createElement("source");
    source.src = src;
    source.type = type;
    video.appendChild(source);
    video.load();
    sourceAttached.current = true;

    if (autoPlay) {
      void video.play().catch(() => {
        // Autoplay may be blocked; muted + playsInline usually allows it
      });
    }
  }, [inView, src, type, autoPlay, ref]);

  return (
    <video
      ref={ref}
      className={cn(className)}
      poster={poster}
      muted={muted}
      playsInline={playsInline}
      loop={loop}
      preload="none"
      autoPlay={autoPlay && inView}
      {...props}
    />
  );
}

export default LazyVideo;
