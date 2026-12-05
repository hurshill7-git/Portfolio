"use client";

import { cn } from "@/lib/cn";

/**
 * Triggers the browser's print dialog ("Save as PDF"), which exports the
 * current page using the print stylesheet in globals.css. Styled to match the
 * primary Button. Hidden from the printed output via the `no-print` class.
 */
export function PrintButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-[filter,box-shadow] hover:shadow-[0_0_32px_-6px_var(--accent)] hover:brightness-110",
        className,
      )}
    >
      {children}
    </button>
  );
}
