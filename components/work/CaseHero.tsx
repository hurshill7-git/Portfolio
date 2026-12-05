import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ExpandableFrame } from "@/components/ui/ExpandableFrame";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { StatValue } from "@/components/work/mdx";
import type { Work } from "@/lib/work";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Last word of a multi-word title in the italic serif; text unchanged. */
function AccentTitle({ text }: { text: string }) {
  const i = text.lastIndexOf(" ");
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i + 1)}
      <em>{text.slice(i + 1)}</em>
    </>
  );
}

/**
 * Top of a case study, in reading order: title, summary and a facts card,
 * the cover, then "At a glance" (impact line, the story in 30 seconds,
 * headline numbers) so a skimmer gets the whole story before chapter one.
 */
export function CaseHero({ work }: { work: Work }) {
  const [titleMain, titleSub] = work.title.split(": ");
  const storyRows =
    work.storyRows ??
    (work.story && [
      { label: "The problem", value: work.story.problem },
      { label: "My role", value: work.story.role },
      { label: "The call that mattered", value: work.story.call },
      { label: "The outcome", value: work.story.outcome },
    ]);

  const facts = [
    { label: "Role", value: work.role },
    { label: "Team", value: work.team },
    { label: "Timeline", value: work.timeline },
    { label: "Platform", value: work.platform },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  return (
    <header>
      <Container className="pb-12 pt-10 md:pb-16 md:pt-14">
        <Link
          href="/#work"
          className="rise inline-flex min-h-11 items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden="true">←</span> all work
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <div className="rise flex flex-wrap items-center gap-2" style={d(60)}>
              {titleSub && <span className="pill">{titleSub}</span>}
              {work.tags.map((t) => (
                <span key={t} className="frost rounded-full border border-line px-3 py-1 text-xs text-ink-soft">
                  {t}
                </span>
              ))}
            </div>

            <h1 className="rise-text mt-6 font-display text-5xl text-ink" style={d(100)}>
              <AccentTitle text={titleMain} />
            </h1>

            <p className="rise-text mt-6 max-w-[56ch] text-lg leading-[1.65] text-ink-soft md:text-xl" style={d(160)}>
              {work.summary}
            </p>
          </div>

          {facts.length > 0 && (
            <dl className="glass rise divide-y divide-line rounded-2xl lg:col-span-5" style={d(220)}>
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[5.5rem_1fr] gap-4 px-5 py-4">
                  <dt className="label pt-0.5">{f.label}</dt>
                  <dd className="text-sm leading-[1.55] text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </Container>

      <Container>
        <div className="glass rise rounded-3xl p-2 md:p-3" style={d(280)}>
          {work.video ? (
            <VideoEmbed videoId={work.video} title={`${work.title} video`} />
          ) : (
            <ExpandableFrame
              src={work.cover || undefined}
              alt={`${work.title}: cover image`}
              aspect="wide"
              priority
              revealOn="container"
              label={`${work.client ?? work.slug} hero cover`}
              sizes="(min-width: 1200px) 1200px, 100vw"
            />
          )}
        </div>
      </Container>

      {(work.impact || storyRows || work.metrics?.length) && (
        <section className="container-x pt-16 md:pt-24" aria-labelledby="story-heading">
          <Reveal className="flex items-center gap-4">
            <h2 id="story-heading" className="pill">
              At a glance
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <span className="hidden font-mono text-xs text-muted sm:inline">
              the story in 30 seconds
            </span>
          </Reveal>

          {work.impact && (
            <Reveal className="mt-8">
              <p className="max-w-[30ch] font-display text-3xl text-ink">
                {work.impact}
              </p>
            </Reveal>
          )}

          {storyRows && (
            <RevealGroup as="div" className="mt-10">
              <dl className="grid gap-3 md:grid-cols-2">
                {storyRows.map((r, i) => (
                  <RevealItem key={r.label} className="glass rounded-2xl p-5 md:p-6">
                    <dt className="flex items-center gap-3 font-mono text-xs">
                      <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <span className="lowercase text-muted">{r.label}</span>
                    </dt>
                    <dd className="mt-3 text-base leading-[1.65] text-ink md:text-lg">
                      {r.value}
                    </dd>
                  </RevealItem>
                ))}
              </dl>
            </RevealGroup>
          )}

          {work.metrics && work.metrics.length > 0 && (
            <RevealGroup as="div" className="mt-3">
              <dl className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {work.metrics.map((m) => (
                  <RevealItem
                    key={m.label}
                    className="flex flex-col justify-between gap-6 rounded-2xl border border-accent/25 bg-accent-soft p-5 md:p-6"
                  >
                    <dt className="order-2 text-sm leading-[1.5] text-ink-soft">{m.label}</dt>
                    <dd className="order-1 font-display text-5xl text-ink">
                      <StatValue value={m.value} />
                    </dd>
                  </RevealItem>
                ))}
              </dl>
            </RevealGroup>
          )}
        </section>
      )}
    </header>
  );
}
