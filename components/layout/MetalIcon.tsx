import { H_PATH } from "@/components/layout/logo-path";

/**
 * A still frame of the liquid chrome logo on a dark round badge, for the
 * favicon (app/icon.tsx) and Apple touch icon (app/apple-icon.tsx).
 * Rendered by next/og, so plain inline styles and SVG only. The dark
 * horizon band sits above the crossbar so the H still reads at 16px.
 */
export function MetalIcon({ size, round = true }: { size: number; round?: boolean }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: round ? "50%" : 0,
        background: "radial-gradient(circle at 50% 30%, #1d1d21 0%, #0a0a0b 70%)",
      }}
    >
      <svg width={size * 0.82} height={size * 0.82} viewBox="8 8 52 52" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="chrome" x1="0" y1="18" x2="6" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.22" stopColor="#d3d6db" />
            <stop offset="0.36" stopColor="#6f737b" />
            <stop offset="0.42" stopColor="#3a3c42" />
            <stop offset="0.55" stopColor="#c2c5cb" />
            <stop offset="0.78" stopColor="#f1f2f4" />
            <stop offset="1" stopColor="#ffbfa8" />
          </linearGradient>
          <linearGradient id="bevel" x1="0" y1="18" x2="0" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="1" stopColor="#000000" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <path d={H_PATH} fill="url(#chrome)" />
        <path d={H_PATH} stroke="url(#bevel)" strokeWidth="0.7" fill="none" />
      </svg>
    </div>
  );
}
