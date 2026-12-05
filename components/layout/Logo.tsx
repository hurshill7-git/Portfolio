import { useId } from "react";

const H_PATH =
  "M49.7384 18.5244C49.0789 18.5244 48.4949 18.9505 48.2936 19.5785L43.9363 33.1712C43.9304 33.1896 43.9441 33.2084 43.9635 33.2084H32.4106C32.4086 33.2084 32.4071 33.2064 32.4078 33.2045L36.4771 20.5046C36.7908 19.5255 36.0604 18.5244 35.0322 18.5244H30.7825C30.123 18.5244 29.539 18.9505 29.3377 19.5785L25.3065 32.1543C25.1051 32.7824 24.5211 33.2084 23.8616 33.2084H13.8489C13.2487 33.2084 12.7187 33.6001 12.5426 34.1739C12.2729 35.0524 12.9299 35.9414 13.8489 35.9414H22.019C23.0473 35.9414 23.7777 36.9426 23.4638 37.9218L20.3946 47.4957C20.0807 48.4749 20.8111 49.4761 21.8394 49.4761H26.0887C26.7482 49.4761 27.3322 49.0501 27.5335 48.4221L31.1967 36.9954C31.398 36.3674 31.982 35.9414 32.6415 35.9414H40.9719C41.9999 35.9414 42.7303 36.942 42.417 37.921L39.3531 47.4965C39.0398 48.4755 39.7702 49.4761 40.7982 49.4761H45.0482C45.7079 49.4761 46.2921 49.0498 46.4932 48.4214L55.4295 20.5042C55.7429 19.5252 55.0125 18.5244 53.9845 18.5244H49.7384Z";

/**
 * The H mark. `metallic` renders it as polished chrome with a slowly
 * drifting reflection and a periodic glint (see .logo-* in globals.css);
 * with reduced motion it stays still. Without it, a flat currentColor
 * mark (used for the faint footer watermark).
 */
export function Logo({
  className,
  metallic = false,
}: {
  className?: string;
  metallic?: boolean;
}) {
  // Unique per instance, safe inside url(#...).
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  if (!metallic) {
    return (
      <svg viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <path d={H_PATH} fill="currentColor" />
      </svg>
    );
  }

  const id = (name: string) => `${name}-${uid}`;

  return (
    <svg
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`logo-metal ${className ?? ""}`}
      aria-hidden="true"
    >
      <defs>
        {/* Chrome: bright sky on top, dark horizon band, warm floor light. */}
        <linearGradient id={id("chrome")} x1="0" y1="18" x2="0" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fbfbfc" />
          <stop offset="0.2" stopColor="#c3c6cc" />
          <stop offset="0.38" stopColor="#62656d" />
          <stop offset="0.45" stopColor="#26282d" />
          <stop offset="0.6" stopColor="#8f939b" />
          <stop offset="0.8" stopColor="#dcdfe4" />
          <stop offset="1" stopColor="#ffb49c" />
        </linearGradient>

        {/* Bevel: light top edge fading to a dark lower edge. */}
        <linearGradient id={id("bevel")} x1="0" y1="18" x2="0" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.15" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.45" />
        </linearGradient>

        {/* Broad, soft reflection that drifts. */}
        <radialGradient id={id("drift")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>

        {/* Sharp glint. */}
        <linearGradient id={id("glint")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        <clipPath id={id("clip")}>
          <path d={H_PATH} />
        </clipPath>
      </defs>

      <path d={H_PATH} fill={`url(#${id("chrome")})`} />

      <g clipPath={`url(#${id("clip")})`}>
        <ellipse className="logo-drift" cx="22" cy="26" rx="16" ry="9" fill={`url(#${id("drift")})`} />
        <g transform="skewX(-22)">
          <rect className="logo-glint" x="0" y="0" width="10" height="68" fill={`url(#${id("glint")})`} />
        </g>
      </g>

      <path d={H_PATH} stroke={`url(#${id("bevel")})`} strokeWidth="0.7" />
    </svg>
  );
}
