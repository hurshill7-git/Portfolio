import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Container } from "@/components/ui/Container";
import { CaseHero } from "@/components/work/CaseHero";
import { mdxComponents } from "@/components/work/mdx";
import {
  getAdjacentWork,
  getWorkBySlug,
  getWorkSlugs,
} from "@/lib/work";

export function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return {};
  // Cover image doubles as the link preview (LinkedIn, Slack, X).
  const images = work.cover
    ? [{ url: work.cover, alt: `${work.title}: cover image` }]
    : undefined;
  return {
    title: work.title.split(": ")[0],
    description: work.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title: work.title,
      description: work.summary,
      type: "article",
      url: `/work/${slug}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: work.title,
      description: work.summary,
      images,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  const { prev, next } = getAdjacentWork(slug);

  return (
    <article>
      <CaseHero work={work} />

      <Container className="py-12">
        <div className="max-w-3xl">
          {work.impact && (
            <p className="max-w-[65ch] border-l-2 border-accent py-2 pl-5 font-display text-2xl leading-snug text-ink">
              {work.impact}
            </p>
          )}
          <MDXRemote source={work.content} components={mdxComponents} />

          {/* "Why this mattered to me": Harshil's own words, set in each
              study's frontmatter. Hidden until written. */}
          {work.whyItMattered?.trim() && (
            <section className="border-t border-line py-16 md:py-24">
              <h2 className="font-display text-3xl text-ink">
                Why this mattered to me
              </h2>
              <p className="mt-6 max-w-[65ch] text-lg leading-[1.6] text-ink-soft">
                {work.whyItMattered}
              </p>
            </section>
          )}
        </div>
      </Container>

      {/* Prev / next */}
      <nav aria-label="More case studies" className="border-t border-line">
        <Container className="grid grid-cols-2">
          {prev ? (
            <Link
              href={`/work/${prev.slug}`}
              className="group py-10 pr-4"
            >
              <span className="label">← Previous</span>
              <span className="mt-2 block font-display text-xl text-ink group-hover:text-accent">
                {prev.title.split(": ")[0]}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="group border-l border-line py-10 pl-8 text-right"
            >
              <span className="label">Next project →</span>
              <span className="mt-2 block font-display text-xl text-ink group-hover:text-accent">
                {next.title.split(": ")[0]}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </Container>
      </nav>
    </article>
  );
}
