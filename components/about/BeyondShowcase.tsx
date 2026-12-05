"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { beyond, beyondBackdrops, type BackdropFrame } from "@/lib/about";

type Category = (typeof beyond)[number];

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * "Beyond product" showcase: a strip of the category covers over a
 * full-width panel. Hovering, focusing or tapping a cover grows it to its
 * full portrait and fills the panel behind with what's inside that
 * category (cycling a few pieces). Clicking a cover opens its gallery.
 */
export function BeyondShowcase({ from }: { from: "home" | "about" }) {
  const [active, setActive] = useState(0);
  const [frame, setFrame] = useState(0);
  const reduce = useReducedMotion();
  // Last pointer press, so a tap can preview first (see onClick).
  const press = useRef({ type: "mouse", at: 0 });

  const cat = beyond[active];
  const frames = beyondBackdrops[cat.slug] ?? [];
  const n = beyond.length;

  const select = (i: number) => {
    if (i === active) return;
    setActive(i);
    setFrame(0);
  };

  // Cycle through what's inside the active category.
  useEffect(() => {
    if (reduce || frames.length < 2) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % frames.length), 3200);
    return () => clearInterval(id);
  }, [active, frames.length, reduce]);

  const current = frames[frame % Math.max(frames.length, 1)];
  const href = (c: Category) => `/beyond/${c.slug}?from=${from}`;

  return (
    <div
      role="region"
      aria-label="Visual craft by category"
      className="relative h-[clamp(36rem,78vh,48rem)] overflow-hidden [--thumb:clamp(4.25rem,4.6vw,5.25rem)]"
    >
      {/* Background: what's inside the active category. */}
      <div aria-hidden="true" className="absolute inset-0">
        <AnimatePresence initial={false}>
          {current && (
            <motion.div
              key={`${cat.slug}-${frame}`}
              initial={{ opacity: 0, scale: reduce ? 1 : 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.9, ease }}
              className="absolute inset-0"
            >
              <Backdrop frame={current} />
            </motion.div>
          )}
        </AnimatePresence>
        {/* Legibility: darker at the left (title) and fading into the page
            at the top and bottom so the panel has no hard edges. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_10_11/0.88)_0%,rgb(10_10_11/0.45)_42%,rgb(10_10_11/0.35)_70%,rgb(10_10_11/0.6)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0b_0%,transparent_16%,transparent_78%,#0a0a0b_100%)]" />
      </div>

      <div className="container-x relative flex h-full flex-col justify-between py-14 lg:block lg:py-0">
        {/* Title and meta. */}
        <div className="lg:absolute lg:left-[var(--gutter)] lg:top-1/2 lg:max-w-[min(20rem,calc(100vw-var(--thumb)*10-var(--gutter)*2-6rem))] lg:-translate-y-1/2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: reduce ? 0 : 10, filter: reduce ? "none" : "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: reduce ? 0 : -8, filter: reduce ? "none" : "blur(6px)" }}
              transition={{ duration: reduce ? 0 : 0.35, ease }}
            >
              <h3 className="font-display text-[clamp(2.25rem,3.4vw,3rem)] text-ink">{cat.title}</h3>
              <p className="mt-4 font-mono text-xs lowercase text-ink-soft">
                {cat.images.length > 1 ? `${cat.images.length} pieces / ${cat.kind}` : cat.kind}
              </p>
            </motion.div>
          </AnimatePresence>
          <Link
            href={href(cat)}
            className="frost mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-ink transition-colors hover:border-white/40"
          >
            Open gallery <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Covers. */}
        <ul
          className="-mx-[var(--gutter)] flex items-start gap-[3px] overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] lg:absolute lg:right-[var(--gutter)] lg:top-1/2 lg:mx-0 lg:-translate-y-[45%] lg:overflow-visible lg:p-0"
        >
          {beyond.map((c, i) => {
            const isActive = i === active;
            return (
              <li key={c.slug} className="shrink-0">
                <Link
                  href={href(c)}
                  aria-label={`${c.title} gallery`}
                  aria-current={isActive ? "true" : undefined}
                  onPointerDown={(e) => (press.current = { type: e.pointerType, at: Date.now() })}
                  onMouseEnter={() => select(i)}
                  onFocus={() => {
                    // Focus from a tap is handled by onClick; keyboard focus previews.
                    const tapped = press.current.type !== "mouse" && Date.now() - press.current.at < 800;
                    if (!tapped) select(i);
                  }}
                  onClick={(e) => {
                    // On touch, the first tap previews; the next tap opens.
                    if (press.current.type !== "mouse" && !isActive) {
                      e.preventDefault();
                      select(i);
                    }
                  }}
                  className="relative block w-[var(--thumb)] overflow-hidden rounded-[3px] transition-[height,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-offset-2"
                  style={{
                    height: isActive
                      ? "calc(var(--thumb) * 1.25)"
                      : "calc(var(--thumb) * 0.66)",
                    filter: isActive ? "none" : "brightness(0.82)",
                  }}
                >
                  <Image
                    src={c.cover ?? c.images[0].src}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover object-[50%_22%]"
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Progress. */}
        <div
          aria-hidden="true"
          className="hidden items-center gap-4 font-mono text-xs text-muted lg:absolute lg:bottom-14 lg:left-[var(--gutter)] lg:flex"
        >
          <span className="text-ink">{String(active + 1).padStart(2, "0")}</span>
          <span className="relative h-px w-40 bg-line-strong">
            <span
              className="absolute top-0 h-px w-8 bg-ink transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: `calc(${active / (n - 1)} * (100% - 2rem))` }}
            />
          </span>
          <span>{String(n).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  );
}

function Backdrop({ frame }: { frame: BackdropFrame }) {
  const cols = frame.cols ?? frame.panes.length;
  return (
    <div className="grid h-full w-full" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {frame.panes.map((p, i) => (
        <div key={i} className="relative min-h-0 overflow-hidden">
          <Image
            src={p.src}
            alt=""
            fill
            sizes={`${Math.round(100 / cols)}vw`}
            className="object-cover"
            style={{ objectPosition: p.position ?? "50% 50%" }}
          />
        </div>
      ))}
    </div>
  );
}
