"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/layout/Logo";

/**
 * Sticky smoked-glass header: logo, text links in the middle, a location
 * pill and the accent "Get in touch" button on the right.
 */
export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = nav.filter((item) => item.label !== "Contact");
  const contact = nav.find((item) => item.label === "Contact");

  const isActive = (href: string) =>
    href === "/#work"
      ? pathname.startsWith("/work")
      : href.startsWith("/") && !href.includes("#") && pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/70 backdrop-blur-xl">
      <nav
        aria-label="Main"
        className="container-x grid h-16 grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]"
      >
        <Link
          href="/"
          className="flex w-fit items-center text-ink transition-colors hover:text-accent"
          aria-label={`${site.name}, home`}
        >
          <Logo className="h-11 w-11" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-label={item.aria}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center text-sm transition-colors",
                  isActive(item.href) ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center justify-end gap-3 md:flex">
          <span className="hidden items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-ink-soft lg:inline-flex">
            <span
              aria-hidden="true"
              className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
            />
            {site.location.toLowerCase()}
          </span>
          {contact && (
            <a
              href={contact.href}
              aria-label={contact.aria}
              className="inline-flex min-h-9 items-center rounded-full bg-accent px-4 text-sm font-medium text-on-accent transition-[filter,box-shadow] hover:shadow-[0_0_24px_-4px_var(--accent)] hover:brightness-110"
            >
              Get in touch
            </a>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center justify-self-end md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6">
            <span
              className={cn(
                "absolute left-0 top-0 h-px w-6 bg-ink transition-transform",
                open && "translate-y-[6px] rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute bottom-0 left-0 h-px w-6 bg-ink transition-transform",
                open && "-translate-y-[6px] -rotate-45",
              )}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="border-t border-line md:hidden">
          <ul className="flex flex-col gap-1 px-6 py-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-label={item.aria}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-2xl text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
