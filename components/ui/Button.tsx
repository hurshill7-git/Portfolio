import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors duration-200 disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-on-accent px-6 py-3 transition-[filter,box-shadow] hover:brightness-110 hover:shadow-[0_0_32px_-6px_var(--accent)]",
  outline:
    "border border-line-strong bg-white/[0.04] text-ink backdrop-blur-md px-6 py-3 hover:border-white/30 hover:bg-white/[0.08]",
  ghost: "text-ink hover:text-accent px-2 py-1",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

/** Link-or-button. Pass `href` for a link, otherwise a real <button>. */
export function Button({
  href,
  external,
  variant = "primary",
  className,
  children,
  ...rest
}: CommonProps & {
  href?: string;
  external?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
