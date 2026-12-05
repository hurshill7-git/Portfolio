/**
 * Plain structural wrappers — content renders immediately, no scroll-triggered
 * motion. Kept as drop-in replacements for the call sites that used to animate
 * so pages don't need per-file edits.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "span";
  className?: string;
  once?: boolean;
}) {
  return <Tag className={className}>{children}</Tag>;
}

export function RevealGroup({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul";
}) {
  return <Tag className={className}>{children}</Tag>;
}

export function RevealItem({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  as?: "div" | "li";
}) {
  return <Tag className={className}>{children}</Tag>;
}
