import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";
import { Tilt } from "@/components/interactions/Tilt";
import type { WorkMeta } from "@/lib/work";
import { cn } from "@/lib/cn";

/** Work-listing card. `size="lg"` is used for featured items on home. */
export function ProjectCard({
  work,
  size = "md",
  priority,
}: {
  work: WorkMeta;
  size?: "md" | "lg";
  priority?: boolean;
}) {
  const [, titleSub] = work.title.split(": ");

  return (
    <Link
      href={`/work/${work.slug}`}
      className="group block"
      aria-label={`View case study: ${work.title}`}
    >
      <Tilt className="relative rounded-xl">
        <MediaFrame
          src={work.cover || undefined}
          alt={work.title}
          aspect={size === "lg" ? "wide" : "video"}
          priority={priority}
          parallax={size === "lg"}
          label={`${work.client ?? work.slug} cover`}
          className="border border-line transition-transform group-hover:-translate-y-1"
        />
        {titleSub && (
          <span className="absolute right-3 top-3 z-10 rounded-full border border-white/15 bg-ink-bg/70 px-3 py-1 font-mono text-2xs uppercase tracking-wider text-paper-on-ink backdrop-blur-sm">
            {titleSub}
          </span>
        )}
      </Tilt>
      <div className="mt-5 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          {work.client && <p className="label">{work.client}</p>}
          {work.client && work.timeline && <span className="text-line-strong">·</span>}
          {work.timeline && <p className="label">{work.timeline}</p>}
        </div>
        <h3
          className={cn(
            "font-display text-ink transition-colors group-hover:text-accent",
            size === "lg" ? "text-3xl" : "text-2xl",
          )}
        >
          {work.title.split(": ")[0]}
        </h3>
        <p
          className={cn(
            "max-w-2xl text-ink-soft",
            size === "lg" ? "text-lg" : "text-base",
          )}
        >
          {work.summary}
        </p>
        <div className="mt-1 flex flex-wrap gap-2">
          {work.tags.slice(0, 4).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
