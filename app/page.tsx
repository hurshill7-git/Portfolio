import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/hero/Hero";
import { Container } from "@/components/ui/Container";
import { ExpandableFrame } from "@/components/ui/ExpandableFrame";
import { StoryCard } from "@/components/work/StoryCard";
import { Stats } from "@/components/home/Stats";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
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

      {/* By the numbers */}
      <section aria-labelledby="numbers-heading" className="py-20 md:py-28">
        <Container>
          <SectionHeading
            id="numbers-heading"
            eyebrow="By the numbers"
            title={
              <>
                Numbers from the <em>work</em>
              </>
            }
            aside="Each one comes from a case study. Click a card for the story behind it."
          />
          <div className="mt-12 md:mt-16">
            <Stats />
          </div>
        </Container>
      </section>

      {/* Selected work */}
      <section id="work" aria-labelledby="work-heading" className="py-20 md:py-28">
        <Container>
          <SectionHeading
            id="work-heading"
            eyebrow="Selected work"
            title={
              <>
                Stories from the <em>screens</em>
              </>
            }
            aside={
              <>
                Healthcare software, a consumer app, and the tools I built
                around them.{" "}
                <Link
                  href="/work"
                  className="whitespace-nowrap text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
                >
                  View all work →
                </Link>
              </>
            }
          />

          <ul className="mt-12 flex flex-col gap-6 md:mt-16 md:gap-8">
            {products.map((w, i) => (
              <Reveal as="li" key={w.slug}>
                <StoryCard work={w} size="lg" priority={i === 0} />
              </Reveal>
            ))}
          </ul>

          {builder.length > 0 && (
            <div className="mt-24 md:mt-32">
              <Reveal className="flex items-center gap-4">
                <h3 className="font-display text-2xl text-ink">
                  Builder side projects at 314e
                </h3>
                <span aria-hidden="true" className="h-px flex-1 bg-line" />
              </Reveal>
              <RevealGroup as="ul" className="mt-10 grid gap-4 md:grid-cols-3">
                {builder.map((w) => (
                  <RevealItem as="li" key={w.slug}>
                    <StoryCard work={w} size="sm" />
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          )}
        </Container>
      </section>

      {/* About */}
      <section id="about" aria-labelledby="about-heading" className="py-20 md:py-28">
        <Container>
          <SectionHeading
            id="about-heading"
            eyebrow="About"
            title={
              <>
                Designer, and <em>accidental</em> builder
              </>
            }
          />
          <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
            <Reveal className="md:col-span-4 lg:col-span-3">
              {/* TODO(Harshil): add a real photo of you and one personal detail if you want. Until then this keeps the portrait already on the live site. */}
              <div className="glass max-w-xs rounded-2xl p-2.5">
                <ExpandableFrame
                  src="/profile-styled.png"
                  alt={`Portrait of ${site.name}`}
                  aspect="portrait"
                  revealOn="container"
                  sizes="(min-width: 768px) 25vw, 60vw"
                />
              </div>
            </Reveal>
            <Reveal
              delay={0.1}
              className="space-y-6 md:col-span-8 lg:col-span-7 lg:col-start-5"
            >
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
            </Reveal>
          </div>
        </Container>
      </section>

      {/* What people say */}
      <Testimonials />

      {/* Toolkit */}
      <section aria-labelledby="toolkit-heading" className="py-20 md:py-28">
        <Container>
          <SectionHeading
            id="toolkit-heading"
            eyebrow="Toolkit"
            title={
              <>
                What I <em>build</em> with
              </>
            }
          />
          <RevealGroup className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
            {toolkitGroups.map((g) => (
              <RevealItem key={g.label} className="glass rounded-2xl p-6">
                <h3 className="label">{g.label}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.tools.map((t) => (
                    <li key={t}>
                      <Tag className="px-3.5 py-1.5 text-sm">{t}</Tag>
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* Contact lives in the footer (id="contact"), directly below. */}
    </>
  );
}
