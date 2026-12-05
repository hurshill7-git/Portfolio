"use client";

import { motion, type Variants } from "motion/react";

/**
 * Scroll reveals: content fades and rises into place once, as it enters the
 * viewport. With "reduce motion" on, MotionProvider drops the movement and
 * keeps only the fade.
 */
const ease = [0.16, 1, 0.3, 1] as const;
const viewport = { once: true, margin: "0px 0px -10% 0px" } as const;

const tags = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  span: motion.span,
  ul: motion.ul,
} as const;

export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  y = 24,
  once = true,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "span";
  className?: string;
  once?: boolean;
}) {
  const M = tags[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ ...viewport, once }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </M>
  );
}

const group: Variants = {
  hidden: {},
  show: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
};

const item: Variants = {
  hidden: (y: number) => ({ opacity: 0, y }),
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export function RevealGroup({
  children,
  className,
  as = "div",
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul";
}) {
  const M = tags[as];
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      custom={stagger}
      variants={group}
    >
      {children}
    </M>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  as?: "div" | "li";
}) {
  const M = tags[as];
  return (
    <M className={className} variants={item} custom={y}>
      {children}
    </M>
  );
}
