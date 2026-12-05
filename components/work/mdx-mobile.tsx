import Image from "next/image";
import localFont from "next/font/local";
import { BANK_NAME, SHOW_BANK_NAME } from "@/lib/site";
import { cn } from "@/lib/cn";

/* Blocks for mobile-app case studies (first used by Truman). */

// Only used for the type specimen. Not preloaded, so it costs nothing on
// pages that don't render the specimen.
// Self-hosted (see app/layout.tsx) so it never needs a network fetch.
const inter = localFont({
  src: "../../app/fonts/Inter-Variable.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
});

/** The partner bank's name, or a generic stand-in while SHOW_BANK_NAME is off. */
export function Bank() {
  return <>{SHOW_BANK_NAME ? BANK_NAME : "a leading Indian bank"}</>;
}

/** A row of phone screens. One child centers; more lay out in a grid. */
export function Phones({
  cols,
  children,
}: {
  /** "2" for a side-by-side pair; default grid is 2 up on phones, 3 on desktop. */
  cols?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "my-10 grid grid-cols-2 items-start gap-4 sm:gap-6 [&:has(>:only-child)]:max-w-[280px] [&:has(>:only-child)]:grid-cols-1",
        cols === "2" ? "max-w-[560px]" : "md:grid-cols-3",
      )}
    >
      {children}
    </div>
  );
}

/**
 * One exported app screen with a short caption. `bank` marks screens that
 * show bank branding: while SHOW_BANK_NAME is off, the "-generic" export is
 * used instead (card art blurred, bank names replaced).
 */
export function Phone({
  src,
  alt,
  caption,
  bank,
  width = 488,
  height = 992,
}: {
  src: string;
  alt: string;
  caption?: string;
  bank?: boolean;
  // Strings in MDX (next-mdx-remote strips {expression} props).
  width?: number | string;
  height?: number | string;
}) {
  width = Number(width);
  height = Number(height);
  const file = bank && !SHOW_BANK_NAME ? src.replace(/\.png$/, "-generic.png") : src;
  const isScreen = height > width;
  return (
    <figure className="min-w-0">
      <Image
        src={file}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 260px, 45vw"
        className={cn(
          "h-auto w-full border border-line bg-ink-bg",
          isScreen ? "rounded-[1.5rem]" : "rounded-xl",
        )}
      />
      {caption && (
        <figcaption className="mt-3 text-sm leading-[1.5] text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

const journey = [
  "Download",
  "Splash (3 sec)",
  "Choose language",
  "Banners",
  "OTP login",
  "Create business card",
  "Home",
];
const fromHome = [
  "Share with qualified leads",
  "Share with anyone",
  "Browse",
  "Browse training",
  "Communication",
];

/** The designed user journey as a plain left-to-right flow. */
export function JourneyFlow() {
  return (
    <figure className="glass my-10 rounded-2xl p-6 md:p-8">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-3" aria-label="First-run journey">
        {journey.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm",
                step === "Create business card"
                  ? "border-accent bg-accent-soft text-ink"
                  : "border-line-strong bg-paper text-ink",
              )}
            >
              {step}
            </span>
            {i < journey.length - 1 && (
              <span aria-hidden="true" className="text-muted">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.06em] text-muted">
        From home
      </p>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Paths from home">
        {fromHome.map((s) => (
          <li
            key={s}
            className="rounded-full border border-line-strong bg-paper px-3 py-1.5 text-sm text-ink"
          >
            {s}
          </li>
        ))}
      </ul>
      <figcaption className="mt-6 text-sm text-muted">
        The flow as designed. The business card step comes right after login,
        so sharing is ready before the user reaches home.
      </figcaption>
    </figure>
  );
}

const swatches = [
  { hex: "#101011", name: "Primary", text: "#FFFFFF" },
  { hex: "#1ED760", name: "Secondary", text: "#101011" },
  { hex: "#FFFFFF", name: "White", text: "#101011" },
];

/** Colour swatches and an Inter type sample. */
export function VisualSystem() {
  return (
    <div className="my-10 grid gap-4 md:grid-cols-2">
      <ul className="grid grid-cols-3 gap-3" aria-label="Colours">
        {swatches.map((s) => (
          <li key={s.hex}>
            <div
              className="flex aspect-square items-end rounded-xl border border-line p-3"
              style={{ background: s.hex, color: s.text }}
            >
              <span className="font-mono text-xs">{s.hex}</span>
            </div>
            <p className="mt-2 text-sm text-ink">{s.name}</p>
          </li>
        ))}
      </ul>
      <div
        className={cn(
          inter.className,
          "flex flex-col justify-between rounded-xl border border-line bg-[#101011] p-6 text-white",
        )}
      >
        <p className="text-6xl font-semibold leading-none tracking-tight">Inter</p>
        <p className="mt-6 flex gap-5 text-base">
          <span className="font-normal">Regular</span>
          <span className="font-medium">Medium</span>
          <span className="font-semibold text-[#1ED760]">Semi-Bold</span>
        </p>
      </div>
    </div>
  );
}
