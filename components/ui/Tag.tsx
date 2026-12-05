import { cn } from "@/lib/cn";

/** Small pill used for disciplines / tech tags. */
export function Tag({
  children,
  active,
  onInk,
  className,
}: {
  children: React.ReactNode;
  active?: boolean;
  onInk?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs transition-colors",
        active
          ? "border-accent bg-accent text-on-accent"
          : onInk
            ? "frost border-line-on-ink text-muted-on-ink"
            : "frost border-line text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}
