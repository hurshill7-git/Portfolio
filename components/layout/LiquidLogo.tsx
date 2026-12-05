"use client";

import { useEffect, useId, useRef } from "react";
import { H_PATH } from "@/components/layout/logo-path";

/**
 * The H mark as liquid chrome. Inside the letter, a band of chrome
 * reflections is warped by animated turbulence (an SVG displacement
 * filter), so the reflections keep flowing and rippling like mercury,
 * while the letter's outline stays crisp. The band also drifts slowly
 * (.logo-flow in globals.css).
 *
 * Reduced motion: the SVG's animations are paused (and the CSS drift
 * stops), leaving a still chrome mark.
 */
export function LiquidLogo({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (name: string) => `${name}-${uid}`;

  // SMIL animations ignore prefers-reduced-motion, so pause them here.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (mq.matches) {
        svg.pauseAnimations();
        svg.setCurrentTime(0);
      } else {
        svg.unpauseAnimations();
      }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`logo-metal ${className ?? ""}`}
      aria-hidden="true"
    >
      <defs>
        {/* Chrome reflections: bright sky, dark horizon, warm floor light,
            repeated (reflect) so the band can drift without running out. */}
        <linearGradient
          id={id("bands")}
          x1="0"
          y1="0"
          x2="5"
          y2="20"
          gradientUnits="userSpaceOnUse"
          spreadMethod="reflect"
        >
          <stop offset="0" stopColor="#fdfdfe" />
          <stop offset="0.3" stopColor="#c0c3ca" />
          <stop offset="0.52" stopColor="#5b5e66" />
          <stop offset="0.62" stopColor="#24262b" />
          <stop offset="0.78" stopColor="#9a9ea6" />
          <stop offset="0.93" stopColor="#e6e8ec" />
          <stop offset="1" stopColor="#ffc1ab" />
        </linearGradient>

        {/* The liquid: slowly morphing noise pushes the bands around. */}
        <filter
          id={id("liquid")}
          x="-30"
          y="-30"
          width="128"
          height="128"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence type="fractalNoise" baseFrequency="0.03 0.05" numOctaves="1" seed="7" result="noise">
            <animate
              attributeName="baseFrequency"
              dur="14s"
              values="0.03 0.05; 0.045 0.032; 0.026 0.06; 0.03 0.05"
              keyTimes="0; 0.33; 0.66; 1"
              calcMode="spline"
              keySplines="0.45 0 0.55 1; 0.45 0 0.55 1; 0.45 0 0.55 1"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="16" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Soft highlight that floats over the surface. */}
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={id("bevel")} x1="0" y1="18" x2="0" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.15" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.45" />
        </linearGradient>

        <clipPath id={id("clip")}>
          <path d={H_PATH} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${id("clip")})`}>
        <g filter={`url(#${id("liquid")})`}>
          <rect className="logo-flow" x="-20" y="-20" width="108" height="108" fill={`url(#${id("bands")})`} />
        </g>
        <ellipse className="logo-drift" cx="22" cy="26" rx="15" ry="8" fill={`url(#${id("glow")})`} />
      </g>

      {/* Bevel: light top edge, darker lower edge. */}
      <path d={H_PATH} stroke={`url(#${id("bevel")})`} strokeWidth="0.7" />
    </svg>
  );
}
