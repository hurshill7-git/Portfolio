"use client";

import { useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import type { Testimonial } from "@/lib/testimonials";

/**
 * Coverflow carousel for testimonials: the active card faces the viewer,
 * the others curve away on both sides (angled inward, smaller, further
 * back, the far ones blurred), on the site's frosted glass. Drag/swipe, arrow buttons, arrow keys, or
 * click a side card. Wraps around. Cards motion-blur while moving.
 *
 * `pos` is a float index; every card derives its transform from its
 * offset to `pos`, so dragging moves the whole arc continuously.
 */

const mod = (a: number, n: number) => ((a % n) + n) % n;
/** Signed offset of card i from pos, wrapped into [-n/2, n/2). */
const offsetOf = (i: number, p: number, n: number) => mod(i - p + n / 2, n) - n / 2;

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const n = items.length;
  const pos = useMotionValue(0);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const dragStart = useRef(0);
  const dragged = useRef(false);

  useMotionValueEvent(pos, "change", (v) => {
    const i = mod(Math.round(v), n);
    setActive((prev) => (prev === i ? prev : i));
  });

  // Motion blur, proportional to speed (index units per second).
  const velocity = useVelocity(pos);
  const stageFilter = useTransform(velocity, (v) => {
    const b = Math.min(Math.abs(v) * 0.9, 5);
    return b < 0.15 ? "none" : `blur(${b.toFixed(2)}px)`;
  });

  const goTo = (target: number) => {
    if (reduce) {
      pos.set(target);
      return;
    }
    animate(pos, target, { type: "spring", stiffness: 170, damping: 24, mass: 0.9 });
  };
  const step = (dir: 1 | -1) => goTo(Math.round(pos.get()) + dir);

  const t = items[active];

  return (
    <div>
      <motion.div
        role="region"
        aria-roledescription="carousel"
        aria-label="Testimonials"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
        }}
        onPanStart={() => {
          dragStart.current = pos.get();
          dragged.current = true;
          pos.stop();
        }}
        onPan={(_, info) => {
          // One card per ~260px of drag.
          pos.set(dragStart.current - info.offset.x / 260);
        }}
        onPanEnd={(_, info) => {
          const flick = -info.velocity.x / 260 / 4;
          goTo(Math.round(pos.get() + flick));
          // Let the click that ends a drag through without selecting a card.
          setTimeout(() => (dragged.current = false), 0);
        }}
        style={{ touchAction: "pan-y", filter: reduce ? undefined : stageFilter }}
        className="relative -mx-[var(--gutter)] h-[calc(var(--card-w)*1.25+5rem)] cursor-grab select-none overflow-x-clip outline-offset-[-4px] [--card-w:min(20rem,74vw)] [perspective:1400px] active:cursor-grabbing"
      >
        {items.map((item, i) => (
          <Card
            key={`${item.name}-${i}`}
            item={item}
            index={i}
            n={n}
            pos={pos}
            isActive={i === active}
            onSelect={() => {
              if (dragged.current) return;
              goTo(Math.round(pos.get() + offsetOf(i, pos.get(), n)));
            }}
          />
        ))}
      </motion.div>

      {/* Counter, attribution, arrows. */}
      <div className="mt-8 flex items-center justify-between gap-6">
        <p aria-live="polite" className="flex min-w-0 items-baseline gap-4 text-sm leading-snug">
          <span className="shrink-0 font-mono text-xs text-muted">
            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          <span className="text-ink">
            {t.name}
            {t.role && <span className="text-ink-soft">, {t.role}</span>}
          </span>
        </p>
        <div className="flex shrink-0 gap-2">
          <ArrowButton label="Previous testimonial" onClick={() => step(-1)} dir="left" />
          <ArrowButton label="Next testimonial" onClick={() => step(1)} dir="right" />
        </div>
      </div>
    </div>
  );
}

function Card({
  item,
  index,
  n,
  pos,
  isActive,
  onSelect,
}: {
  item: Testimonial;
  index: number;
  n: number;
  pos: MotionValue<number>;
  isActive: boolean;
  onSelect: () => void;
}) {
  const o = useTransform(pos, (p) => offsetOf(index, p, n));

  // x in % of the card's own width; neighbours just clear the active card.
  const x = useTransform(o, (v) => {
    const a = Math.abs(v);
    const d = a <= 1 ? a * 98 : 98 + (a - 1) * 40;
    return `${Math.sign(v) * d}%`;
  });
  // Angled toward the centre, like the inside of a curve.
  const rotateY = useTransform(o, (v) => -Math.sign(v) * Math.min(Math.abs(v), 2) * 24);
  const scale = useTransform(o, (v) => 1 - Math.min(Math.abs(v), 2) * 0.11);
  const z = useTransform(o, (v) => -Math.min(Math.abs(v), 2.5) * 90);
  const opacity = useTransform(o, (v) => {
    const a = Math.abs(v);
    if (a <= 1) return 1;
    if (a <= 2) return 1 - (a - 1) * 0.4;
    return Math.max(0, 0.6 - (a - 2) * 1.2);
  });
  const filter = useTransform(o, (v) => {
    const b = Math.max(0, Math.abs(v) - 1) * 3;
    return b < 0.1 ? "none" : `blur(${b.toFixed(2)}px)`;
  });
  const zIndex = useTransform(o, (v) => 100 - Math.round(Math.abs(v) * 10));

  return (
    <motion.figure
      aria-hidden={!isActive}
      onClick={onSelect}
      style={{ x, rotateY, scale, z, opacity, filter, zIndex }}
      className={`glass bg-[rgb(17_17_19/0.9)] backdrop-blur-xl absolute left-[calc(50%-var(--card-w)/2)] top-[2.5rem] flex h-[calc(var(--card-w)*1.25)] w-[var(--card-w)] flex-col rounded-[1.25rem] p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.07),0_30px_60px_-30px_rgb(0_0_0/0.85)] md:p-7 ${isActive ? "border-line-strong" : ""}`}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="max-w-[14ch] text-sm leading-snug text-ink-soft">{item.topic ?? "Kind words"}</p>
        <QuoteMark />
      </div>
      <blockquote className="my-auto py-4 text-lg leading-[1.4] tracking-[-0.01em] text-ink md:text-[1.3rem]">
        &ldquo;{item.quote}&rdquo;
      </blockquote>
      <figcaption className="border-t border-line pt-4">
        <p className="font-medium text-ink">{item.name}</p>
        {item.role && <p className="mt-1 font-mono text-xs text-muted">{item.role}</p>}
      </figcaption>
    </motion.figure>
  );
}

function QuoteMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-accent" fill="currentColor">
      <path d="M9.6 5C6.2 6.4 4 9.3 4 13v6h6v-6H7c0-2.4 1.3-4.3 3.4-5.3L9.6 5Zm10 0C16.2 6.4 14 9.3 14 13v6h6v-6h-3c0-2.4 1.3-4.3 3.4-5.3L19.6 5Z" />
    </svg>
  );
}

function ArrowButton({ label, onClick, dir }: { label: string; onClick: () => void; dir: "left" | "right" }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="glass grid h-11 w-11 place-items-center rounded-xl text-ink transition-colors hover:bg-white/10"
    >
      <span aria-hidden="true">{dir === "left" ? "←" : "→"}</span>
    </button>
  );
}
