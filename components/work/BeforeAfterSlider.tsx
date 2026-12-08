"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/cn";

/**
 * Before/after comparison: the "before" image sits on top of the "after"
 * and is clipped at a draggable divider. Drag anywhere on the image, or
 * focus the handle and use the arrow keys. Nudges itself once on first view
 * so it reads as interactive. The corner button opens the same comparison
 * full-screen.
 */
export function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
  caption,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  caption?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <figure className="my-12 lg:mr-[calc(-1*clamp(0px,50vw-36rem,12rem))]">
      <div className="glass group/compare relative rounded-2xl p-2">
        <Stage
          before={before}
          after={after}
          beforeAlt={beforeAlt}
          afterAlt={afterAlt}
          sizes="(min-width: 1536px) 960px, (min-width: 1440px) 900px, (min-width: 1024px) 760px, 100vw"
          hint
        />
        <button
          type="button"
          aria-label="Open comparison full screen"
          onClick={() => setOpen(true)}
          className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink-bg/70 text-paper-on-ink backdrop-blur-sm transition-opacity duration-200 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:focus-visible:opacity-100 [@media(hover:hover)]:group-hover/compare:opacity-100"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
          </svg>
        </button>
      </div>
      {caption && (
        <figcaption className="mt-3 flex gap-3 text-sm leading-[1.55] text-muted">
          <span aria-hidden="true" className="mt-[0.6em] h-px w-4 shrink-0 bg-accent" />
          <span className="max-w-[65ch]">{caption}</span>
        </figcaption>
      )}
      <FullScreen open={open} onClose={() => setOpen(false)} label={`${beforeAlt} compared with ${afterAlt}`}>
        <Stage before={before} after={after} beforeAlt={beforeAlt} afterAlt={afterAlt} sizes="92vw" />
      </FullScreen>
    </figure>
  );
}

const clamp = (v: number) => Math.min(100, Math.max(0, v));

function Stage({
  before,
  after,
  beforeAlt,
  afterAlt,
  sizes,
  hint,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  sizes: string;
  hint?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useMotionValue(50);
  const [value, setValue] = useState(50);
  const dragging = useRef(false);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useMotionValueEvent(pos, "change", (v) => setValue(Math.round(v)));

  // One gentle sweep the first time it's properly on screen.
  useEffect(() => {
    if (!hint || !inView || reduce) return;
    const controls = animate(pos, [50, 36, 62, 50], { duration: 1.6, ease: "easeInOut", delay: 0.3 });
    return () => controls.stop();
  }, [hint, inView, reduce, pos]);

  const setFromX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    pos.stop();
    pos.set(clamp(((clientX - r.left) / r.width) * 100));
  };

  const clip = useTransform(pos, (v) => `inset(0 ${100 - v}% 0 0)`);
  const left = useTransform(pos, (v) => `${v}%`);

  return (
    <div
      ref={ref}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        // On touch, wait for a horizontal move so a scroll doesn't jump it.
        if (e.pointerType !== "touch") setFromX(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && setFromX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      className="relative aspect-video w-full cursor-ew-resize select-none overflow-hidden rounded-xl bg-paper-raised [touch-action:pan-y]"
    >
      <Image src={after} alt={afterAlt} fill sizes={sizes} draggable={false} className="object-cover" />
      <Label side="right">After</Label>

      <motion.div style={{ clipPath: clip }} className="absolute inset-0">
        <Image src={before} alt={beforeAlt} fill sizes={sizes} draggable={false} className="object-cover" />
        <Label side="left" muted>
          Before
        </Label>
      </motion.div>

      <Handle left={left} value={value} pos={pos} />
    </div>
  );
}

function Label({ side, muted, children }: { side: "left" | "right"; muted?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute bottom-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink-bg/75 px-3 py-1 text-xs text-paper-on-ink backdrop-blur-sm md:bottom-4",
        side === "left" ? "left-3 md:left-4" : "right-3 md:right-4",
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-1.5 w-1.5 rounded-full", muted ? "bg-muted" : "bg-accent shadow-[0_0_8px_var(--accent)]")}
      />
      {children}
    </span>
  );
}

function Handle({ left, value, pos }: { left: MotionValue<string>; value: number; pos: MotionValue<number> }) {
  const nudge = (d: number) => {
    pos.stop();
    pos.set(clamp(pos.get() + d));
  };
  return (
    <motion.div style={{ left }} className="pointer-events-none absolute inset-y-0 z-10 -translate-x-1/2">
      <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgb(0_0_0/0.45)]" />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={`${value}% showing before`}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 10 : 5;
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); nudge(-step); }
          if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); nudge(step); }
          if (e.key === "Home") { e.preventDefault(); pos.set(0); }
          if (e.key === "End") { e.preventDefault(); pos.set(100); }
        }}
        className="pointer-events-auto absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-ink-bg/80 text-paper-on-ink shadow-[0_8px_24px_-8px_rgb(0_0_0/0.6)] backdrop-blur-md outline-none transition-transform focus-visible:ring-2 focus-visible:ring-accent hover:scale-105"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
        </svg>
      </div>
    </motion.div>
  );
}

/** Portaled full-screen view, sized to the largest 16:9 box that fits. */
function FullScreen({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        // Keep focus on the two controls inside: close and the slider handle.
        const els = dialogRef.current?.querySelectorAll<HTMLElement>("button, [tabindex='0']");
        if (!els?.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink-bg/95 p-6 backdrop-blur-sm md:p-12"
        >
          <button
            ref={closeRef}
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-ink-bg/70 text-paper-on-ink backdrop-blur-sm transition-colors hover:bg-ink-bg"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          <motion.div
            initial={{ scale: reduce ? 1 : 0.96 }}
            animate={{ scale: 1 }}
            exit={{ scale: reduce ? 1 : 0.96 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-[min(100%,calc((100vh-6rem)*16/9))] shadow-2xl"
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
