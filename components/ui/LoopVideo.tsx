"use client";

import { useEffect, useRef } from "react";

/**
 * Short, silent, looping clip. Plays only while on screen, and never plays
 * when the visitor has asked for reduced motion (it shows the first frame
 * with native controls instead).
 */
export function LoopVideo({
  src,
  className,
  style,
  label,
}: {
  src: string;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      el.pause();
      el.controls = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      loop
      muted
      playsInline
      preload="metadata"
      aria-label={label}
      style={style}
      className={className}
    />
  );
}
