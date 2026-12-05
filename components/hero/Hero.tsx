import Link from "next/link";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="container-x flex min-h-[70vh] flex-col justify-end py-16 md:py-24">
        <p className="label mb-6">
          {site.role} · {site.location}
        </p>

        <h1 className="font-display text-4xl text-ink md:text-5xl">
          I design the experience, then I build it.
        </h1>

        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-lg text-ink-soft">{site.tagline}</p>
          <div className="flex items-center gap-4">
            <Link
              href="/work"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              View selected work
            </Link>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-sm text-ink"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
