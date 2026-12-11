"use client";

import { useEffect, useRef } from "react";

/**
 * Looping muted video that costs nothing until it is near the viewport:
 * the file is only requested when it scrolls close, plays while visible,
 * and pauses when it leaves. Reduced-motion users get a still first frame.
 */
export default function LazyVideo({ src, poster, className, style, label, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !src) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute("src")) {
            video.setAttribute("src", src);
            video.load();
          }
          if (!reduceMotion) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      style={style}
      poster={poster}
      preload="none"
      muted
      loop
      playsInline
      aria-label={label}
      {...rest}
    />
  );
}
