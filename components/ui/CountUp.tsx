"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/**
 * A number that counts up from 0 the first time it scrolls into view.
 * The server renders the real value, and screen readers always get the
 * real value, never the in-between numbers. The animation writes the
 * visible text directly (no React state), so it never re-renders.
 */
export function CountUp({
  to,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const armed = useRef(false);

  const show = (n: number) => {
    if (numRef.current) numRef.current.textContent = `${prefix}${n}${suffix}`;
  };

  // Below the fold on load: show 0 so the count-up has somewhere to go.
  useEffect(() => {
    const el = ref.current;
    if (reduce || !el) return;
    if (el.getBoundingClientRect().top > window.innerHeight * 0.85) {
      armed.current = true;
      show(0);
    }
    // Only on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!inView || !armed.current) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => show(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {/* One text node, since the animation replaces it directly. */}
      <span ref={numRef} aria-hidden="true" className="tabular-nums">
        {`${prefix}${to}${suffix}`}
      </span>
      <span className="sr-only">
        {prefix}
        {to}
        {suffix}
      </span>
    </span>
  );
}
