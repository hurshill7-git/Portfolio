"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { beyond, type MosaicTile } from "@/lib/about";

// These galleries print a caption in each image's bottom-left corner;
// zoom in from the top so it's cropped out (the hover label names it).
const CAPTIONED = new Set(["ux-ui", "mobile-design", "logo-design"]);

const COLS = 6;
const ROWS = 4;

/**
 * "Beyond product" as an edge-to-edge mosaic of real work. Hovering (or
 * focusing) a tile grows its whole column and row while the others give
 * way, and shows a small label. Each tile opens its category's gallery.
 * Mobile: a plain 3-column grid of the first 12 tiles.
 */
export function BeyondMosaic({ tiles, from }: { tiles: MosaicTile[]; from: "home" | "about" }) {
  const [active, setActive] = useState<number | null>(null);

  const ac = active === null ? -1 : active % COLS;
  const ar = active === null ? -1 : Math.floor(active / COLS);
  const cols = Array.from({ length: COLS }, (_, i) => (i === ac ? "2.6fr" : "1fr")).join(" ");
  const rows = Array.from({ length: ROWS }, (_, i) => (i === ar ? "2.2fr" : "1fr")).join(" ");

  return (
    <ul
      onMouseLeave={() => setActive(null)}
      style={{ "--cols": cols, "--rows": rows } as React.CSSProperties}
      className="grid auto-rows-[34vw] grid-cols-3 md:h-[clamp(34rem,60vw,54rem)] md:auto-rows-auto md:[grid-template-columns:var(--cols)] md:[grid-template-rows:var(--rows)] md:transition-[grid-template-columns,grid-template-rows] md:duration-700 md:ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      {tiles.slice(0, COLS * ROWS).map((t, i) => {
        const cat = beyond.find((b) => b.slug === t.slug);
        if (!cat) return null;
        const title = t.caption ?? cat.title;
        const sub = t.caption ? cat.title : "Open gallery";
        const isActive = active === i;
        return (
          <li key={i} className={`relative min-h-0 min-w-0 overflow-hidden bg-paper-raised ${i >= 12 ? "max-md:hidden" : ""}`}>
            <Link
              href={`/beyond/${t.slug}?from=${from}`}
              aria-label={`${title}, ${cat.title} gallery`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="absolute inset-0 block focus-visible:outline-offset-[-3px]"
            >
              <Image
                src={t.src}
                alt=""
                fill
                sizes="(min-width: 768px) 40vw, 34vw"
                className={`object-cover ${CAPTIONED.has(t.slug) ? "origin-top scale-[1.16]" : ""}`}
                style={{ objectPosition: t.position ?? "50% 50%" }}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-3 left-3 hidden max-w-[calc(100%-1.5rem)] rounded-lg bg-white px-3 py-2 text-[#0a0a0b] shadow-[0_8px_24px_-8px_rgb(0_0_0/0.6)] transition-[opacity,transform] duration-300 md:block ${
                  isActive ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                }`}
              >
                <span className="block truncate text-xs font-medium">{title}</span>
                <span className="block truncate text-2xs text-black/60">{sub}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
