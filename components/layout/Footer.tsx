import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/layout/Logo";
import { Reveal } from "@/components/ui/Reveal";

const socialLinks = [
  { label: "LinkedIn", href: site.socials.linkedin },
  { label: "Email", href: `mailto:${site.email}` },
];

/** The single contact point: an accent card, then a quiet mono footer. */
export function Footer() {
  return (
    <footer id="contact" className="relative pt-8 md:pt-16">
      <div className="container-x">
        <Reveal className="on-accent relative overflow-hidden rounded-3xl bg-accent px-6 py-12 text-on-accent sm:px-10 md:px-14 md:py-16">
          {/* Oversized logo mark as a watermark. */}
          <Logo className="pointer-events-none absolute -right-10 -top-8 h-72 w-72 opacity-[0.12] md:h-96 md:w-96" />

          <div className="relative min-w-0">
            <p className="font-mono text-xs">let&apos;s work together</p>
            {/* TODO(Harshil): confirm before publishing the line "Open to senior product design roles. Say hello at hurshill7@gmail.com." (you currently work at 314e). If yes, add it here as a <p>. */}
            <h2 className="mt-5 max-w-[16ch] font-display text-4xl">
              Got a <em>dense</em> problem? Say hello.
            </h2>
            <a
              href={`mailto:${site.email}`}
              className="mt-8 inline-block break-words font-display text-2xl underline decoration-1 underline-offset-[6px] transition-[text-decoration-color] decoration-on-accent/40 hover:decoration-on-accent sm:text-3xl"
            >
              {site.email}
            </a>
            <ul className="mt-10 flex flex-wrap gap-3">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-on-accent px-5 text-sm font-medium text-paper-on-ink transition-transform hover:-translate-y-0.5"
                  >
                    {s.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="flex flex-col gap-4 py-10 font-mono text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.role}, based in{" "}
            {site.location}.
          </p>
          <nav aria-label="Footer" className="flex gap-6">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-ink">
              Home
            </Link>
            {nav.filter((item) => item.label !== "Contact").map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
