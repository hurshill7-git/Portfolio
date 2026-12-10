"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CountUp } from "@/components/ui/CountUp";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

type Viz = "compare" | "blocks" | "bars" | "tiles";

// Every number here is already stated in its case study. The little charts
// draw the number itself (4 blocks for 4 weeks), never invented data.
const stats: {
  value: number;
  suffix?: string;
  label: string;
  project: string;
  href: string;
  viz: Viz;
}[] = [
  {
    value: 4,
    label: "weeks from kickoff to a live AI assistant",
    project: "Ask Jeeves",
    href: "/work/ask-jeeves",
    viz: "blocks",
  },
  {
    value: 5,
    label: "empty states, one for every \"nothing here yet\" moment",
    project: "ZSegment",
    href: "/work/zsegment",
    viz: "blocks",
  },
  {
    value: 15,
    suffix: "+",
    label: "in-product help videos",
    project: "Jeeves",
    href: "/work/jeeves",
    viz: "bars",
  },
  {
    value: 13,
    suffix: "+",
    label: "page types designed and migrated",
    project: "Veritable",
    href: "/work/veritable",
    viz: "tiles",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;
const inView = { once: true, margin: "0px 0px -15% 0px" } as const;

function Chart({ viz, count }: { viz: Viz; count: number }) {
  if (viz === "compare") {
    // 3x faster: the "after" bar is a third of the "before" bar.
    return (
      <div className="space-y-2 font-mono text-2xs text-muted">
        {[
          { name: "before", w: 1, cls: "bg-white/15" },
          { name: "after", w: 1 / 3, cls: "bg-accent" },
        ].map((b, i) => (
          <div key={b.name} className="grid grid-cols-[3.5rem_1fr] items-center gap-3">
            <span>{b.name}</span>
            <motion.span
              className={`block h-2 origin-left rounded-full ${b.cls}`}
              style={{ width: `${b.w * 100}%` }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={inView}
              transition={{ duration: 1.2, ease, delay: 0.2 + i * 0.25 }}
            />
          </div>
        ))}
      </div>
    );
  }

  const cells = Array.from({ length: count });
  const shape =
    viz === "bars"
      ? "h-8 w-1.5 rounded-full"
      : viz === "blocks"
        ? "h-5 w-5 rounded-md"
        : "h-3.5 w-3.5 rounded-[4px]";

  return (
    <div className={viz === "bars" ? "flex items-end gap-1" : "flex flex-wrap gap-1.5"}>
      {cells.map((_, i) => (
        <motion.span
          key={i}
          className={`block bg-accent ${shape}`}
          initial={{ opacity: 0.12, scale: viz === "bars" ? 1 : 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={inView}
          transition={{ duration: 0.5, ease, delay: 0.2 + i * 0.06 }}
        />
      ))}
    </div>
  );
}

export function Stats() {
  return (
    <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => (
        <RevealItem as="li" key={s.label}>
          <div className="glass group relative flex h-full flex-col justify-between gap-10 rounded-2xl p-6 transition-colors hover:border-accent/40 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent">
            <div className="flex items-center justify-between">
              <span className="label">{s.project}</span>
              <span
                aria-hidden="true"
                className="text-muted transition-colors group-hover:text-accent"
              >
                ↗
              </span>
            </div>
            <div>
              <p className="font-display text-5xl text-ink">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm leading-[1.5] text-ink-soft">
                <Link
                  href={s.href}
                  className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                >
                  {s.label}
                </Link>
              </p>
            </div>
            <Chart viz={s.viz} count={s.value} />
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
