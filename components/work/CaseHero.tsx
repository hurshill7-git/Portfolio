import { Container } from "@/components/ui/Container";
import { ExpandableFrame } from "@/components/ui/ExpandableFrame";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { Tag } from "@/components/ui/Tag";
import type { Work } from "@/lib/work";

function MetaItem({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="label mb-1">{label}</dt>
      <dd className="text-sm text-ink">{value}</dd>
    </div>
  );
}

/** "The story in 30 seconds": problem, role, the key call, outcome. */
function StoryBlock({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <section
      aria-labelledby="story-heading"
      className="mt-12 rounded-xl border border-line bg-paper-raised p-6 md:p-10"
    >
      <h2 id="story-heading" className="font-display text-xl text-ink">
        The story in 30 seconds
      </h2>
      <dl className="mt-6 grid gap-6 md:grid-cols-2 md:gap-x-12 md:gap-y-8">
        {rows.map((r) => (
          <div key={r.label}>
            <dt className="text-sm font-semibold uppercase tracking-[0.06em] text-muted">
              {r.label}
            </dt>
            <dd className="mt-2 max-w-[65ch] text-lg leading-[1.6] text-ink">
              {r.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/**
 * Top of a case study, in reading order: title and one-line summary, the
 * story in 30 seconds, key stats, project facts, then the hero image.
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

  return (
    <header>
      <Container className="pb-12 pt-16 md:pt-24">
        <div className="flex flex-wrap gap-2">
          {work.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <h1 className="mt-6 max-w-4xl font-display text-4xl text-ink">
          {titleMain}
          {titleSub && (
            <span className="mt-3 block text-2xl text-muted">{titleSub}</span>
          )}
        </h1>

        <p className="mt-6 max-w-[65ch] text-lg leading-[1.6] text-ink-soft">
          {work.summary}
        </p>

        {storyRows && <StoryBlock rows={storyRows} />}

        {work.metrics && work.metrics.length > 0 && (
          <dl className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-3">
            {work.metrics.map((m) => (
              <div key={m.label}>
                <dt className="font-display text-4xl text-ink">{m.value}</dt>
                <dd className="mt-2 text-sm text-muted">{m.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-line pt-8 md:grid-cols-4">
          <MetaItem label="Role" value={work.role} />
          <MetaItem label="Team" value={work.team} />
          <MetaItem label="Timeline" value={work.timeline} />
          <MetaItem label="Platform" value={work.platform} />
        </dl>
      </Container>

      <Container>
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
      </Container>
    </header>
  );
}
