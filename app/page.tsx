import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/hero/Hero";
import { Container } from "@/components/ui/Container";
import { ExpandableFrame } from "@/components/ui/ExpandableFrame";
import { StoryCard } from "@/components/work/StoryCard";
import { Testimonials } from "@/components/home/Testimonials";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { getFeaturedWork } from "@/lib/work";
import { site, toolkitGroups } from "@/lib/site";

const homeDescription =
  "Product designer at 314e. I design the screens clinicians and operators live in, then build the tools and videos that help people use them.";

export const metadata: Metadata = {
  description: homeDescription,
  // openGraph replaces the layout's object (shallow merge), so restate it.
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} · ${site.role}`,
    description: homeDescription,
    images: [{ url: "/work/zsegment/cover.png", alt: "ZSegment case study cover" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.role}`,
    description: homeDescription,
    images: ["/work/zsegment/cover.png"],
  },
};

export default function HomePage() {
  const featured = getFeaturedWork();
  const products = featured.filter((w) => w.group === "product");
  const builder = featured.filter((w) => w.group === "builder");

  return (
    <>
      <Hero />

      {/* Selected work */}
      <section id="work" aria-labelledby="work-heading" className="py-16 md:py-28">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 id="work-heading" className="font-display text-3xl text-ink">
              Selected work
            </h2>
            <Link
              href="/work"
              className="link-underline text-sm text-muted hover:text-ink"
            >
              View all work ↗
            </Link>
          </div>

          <ul className="mt-12 flex flex-col gap-20 md:mt-16 md:gap-28">
            {products.map((w, i) => (
              <li key={w.slug}>
                <StoryCard work={w} size="lg" priority={i === 0} />
              </li>
            ))}
          </ul>

          {builder.length > 0 && (
            <div className="mt-24 border-t border-line pt-16 md:mt-32 md:pt-20">
              <h3 className="font-display text-2xl text-ink">
                Builder side projects at 314e
              </h3>
              <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-3">
                {builder.map((w) => (
                  <li key={w.slug}>
                    <StoryCard work={w} size="sm" />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      {/* About */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-t border-line py-16 md:py-28"
      >
        <Container>
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4 lg:col-span-3">
              <h2 id="about-heading" className="font-display text-3xl text-ink">
                About
              </h2>
              {/* TODO(Harshil): add a real photo of you and one personal detail if you want. Until then this keeps the portrait already on the live site. */}
              <div className="mt-8 max-w-xs">
                <ExpandableFrame
                  src="/profile-styled.png"
                  alt={`Portrait of ${site.name}`}
                  aspect="portrait"
                  revealOn="container"
                  sizes="(min-width: 768px) 25vw, 60vw"
                />
              </div>
            </div>
            <div className="space-y-6 md:col-span-8 lg:col-span-7 lg:col-start-5">
              <p className="max-w-[65ch] text-lg leading-[1.6] text-ink-soft md:text-xl">
                I&apos;m {site.shortName}, a product designer at 314e, a
                health-tech company. Most days I make dense software make sense
                to the people who live in it: operators routing patient data,
                nurses and doctors learning their tools.
              </p>
              <p className="max-w-[65ch] text-lg leading-[1.6] text-ink-soft md:text-xl">
                I got into building by accident. I kept watching teammates do
                slow work by hand, so I started making small tools with AI. Now
                I design the product, and I also build the things that help
                people use it: help videos, internal tools and a video pipeline.
              </p>
              <p className="max-w-[65ch] text-lg leading-[1.6] text-ink-soft md:text-xl">
                Outside work I&apos;m deep in brand, motion and 3D. I&apos;m
                happiest when a hard problem gets simple enough that it just
                clicks.
              </p>
              <div className="pt-2">
                <Button href="/about" variant="outline">
                  More about me
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* What people say */}
      <Testimonials />

      {/* Toolkit */}
      <section className="border-t border-line py-16 md:py-28">
        <Container>
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4 lg:col-span-3">
              <h2 className="font-display text-3xl text-ink">What I build with</h2>
            </div>
            <div className="flex flex-col gap-8 md:col-span-8 lg:col-span-9">
              {toolkitGroups.map((g) => (
                <div key={g.label}>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.06em] text-muted">
                    {g.label}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-3">
                    {g.tools.map((t) => (
                      <li key={t}>
                        <Tag className="px-4 py-2 text-xs">{t}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Contact lives in the footer (id="contact"), directly below. The old
          "Available for new work" band was removed: it repeated the footer
          and signalled job-seeking, which Harshil has not confirmed. */}
    </>
  );
}
