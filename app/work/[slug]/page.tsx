import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Container } from "@/components/ui/Container";
import { CaseHero } from "@/components/work/CaseHero";
import { mdxComponents } from "@/components/work/mdx";
import { CaseToc, CaseTocMobile, ReadingProgress } from "@/components/work/CaseToc";
import { extractToc } from "@/lib/toc";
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
  const toc = extractToc(work.content);
  const why = work.whyItMattered?.trim();
  if (why) {
    toc.push({ id: "why-it-mattered", label: "Why it mattered", title: "Why this mattered to me" });
  }

  return (
    <article>
      <ReadingProgress />
      <CaseHero work={work} />

      <Container className="pt-16 md:pt-24 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[14rem_minmax(0,1fr)] xl:gap-24">
        <aside className="hidden lg:block">
          <CaseToc items={toc} />
        </aside>

        <div className="min-w-0 max-w-[48rem] pb-8">
          <CaseTocMobile items={toc} />
          <MDXRemote source={work.content} components={mdxComponents} />

          {/* "Why this mattered to me": Harshil's own words, set in each
              study's frontmatter. Hidden until written. */}
          {why && (
            <section id="why-it-mattered" className="border-t border-line py-16 md:py-20">
              <h2 className="font-display text-3xl text-ink">
                Why this <em>mattered</em> to me
              </h2>
              <p className="mt-6 max-w-[65ch] text-lg leading-[1.7] text-ink-soft">
                {why}
              </p>
            </section>
          )}
        </div>
      </Container>

      {/* Prev / next */}
      <nav aria-label="More case studies" className="pb-8 pt-8 md:pt-16">
        <Container>
          <div className="mb-6 flex items-center gap-4">
            <p className="pill">Keep reading</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { w: prev, dir: "Previous" },
              { w: next, dir: "Next project" },
            ].map(({ w, dir }) =>
              w ? (
                <Link
                  key={dir}
                  href={`/work/${w.slug}`}
                  className="glass group flex items-center gap-5 rounded-2xl p-3 pr-6 transition-[border-color,box-shadow] hover:border-accent/40 hover:shadow-[0_0_60px_-30px_var(--accent)]"
                >
                  <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-xl border border-line bg-paper-raised sm:w-40">
                    {w.cover && (
                      <Image
                        src={w.cover}
                        alt=""
                        fill
                        sizes="160px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <span className="label">
                      {dir === "Previous" ? "← previous" : "next project →"}
                    </span>
                    <span className="mt-1.5 block font-display text-xl leading-snug text-ink transition-colors group-hover:text-accent">
                      {w.title.split(": ")[0]}
                    </span>
                  </div>
                </Link>
              ) : (
                <span key={dir} className="hidden md:block" />
              ),
            )}
          </div>
        </Container>
      </nav>
    </article>
  );
}
