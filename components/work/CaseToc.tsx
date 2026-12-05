"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import type { TocItem } from "@/lib/toc";
import { cn } from "@/lib/cn";

/** Tracks which chapter is in the reading zone (upper third of the screen). */
function useActive(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join("|");
  useEffect(() => {
    const els = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
  return active;
}

/** Sticky "On this page" sidebar (desktop). */
export function CaseToc({ items }: { items: TocItem[] }) {
  const active = useActive(items.map((i) => i.id));
  if (items.length === 0) return null;

  return (
    <nav aria-label="On this page" className="sticky top-28">
      <p className="label mb-4">on this page</p>
      <ol className="relative border-l border-line">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                className={cn(
                  "-ml-px flex gap-3 border-l py-2 pl-4 text-sm leading-snug transition-colors",
                  on
                    ? "border-accent text-ink"
                    : "border-transparent text-muted hover:text-ink",
                )}
              >
                {item.num && (
                  <span className={cn("font-mono text-xs leading-5", on ? "text-accent" : "text-muted")}>
                    {item.num}
                  </span>
                )}
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Collapsible "On this page" list for small screens. */
export function CaseTocMobile({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null;
  return (
    <details className="glass group mb-8 rounded-2xl lg:hidden">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 text-sm text-ink [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          On this page
          <span className="font-mono text-xs text-muted">{items.length} chapters</span>
        </span>
        <span aria-hidden="true" className="text-muted transition-transform group-open:rotate-180">
          ⌄
        </span>
      </summary>
      <ol className="border-t border-line px-2 py-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm text-ink-soft hover:bg-white/[0.04] hover:text-ink"
            >
              {item.num && <span className="font-mono text-xs text-accent">{item.num}</span>}
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}

/** Thin accent bar under the header that fills as you read. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-16 z-50 h-0.5 origin-left bg-accent shadow-[0_0_10px_var(--accent)]"
      style={{ scaleX }}
    />
  );
}
