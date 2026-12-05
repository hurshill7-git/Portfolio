import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { WorkMeta } from "@/lib/work";
import { cn } from "@/lib/cn";

/**
 * Homepage work card: cover, title, the one-line problem, one real number,
 * and a "Read the story" cue. `lg` is the wide featured row, `sm` the
 * smaller side-project card.
 */
export function StoryCard({
  work,
  size = "sm",
  priority,
}: {
  work: WorkMeta;
  size?: "lg" | "sm";
  priority?: boolean;
}) {
  const [titleMain, titleSub] = work.title.split(": ");
  const lg = size === "lg";

  // The whole card is clickable, but only the title is the link, so screen
  // readers hear a short name. Its ::after stretches over the card; the
  // focus ring is drawn on the card.
  return (
    <article
      className={cn(
        "group relative rounded-xl outline-offset-8 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-solid has-[a:focus-visible]:outline-accent",
        lg && "md:grid md:grid-cols-12 md:items-center md:gap-12",
      )}
    >
      <div className={cn(lg && "md:col-span-7")}>
        <MediaFrame
          src={work.cover || undefined}
          alt={`${titleSub ?? titleMain} case study cover`}
          aspect="video"
          priority={priority}
          sizes={
            lg
              ? "(min-width: 1200px) 680px, (min-width: 768px) 58vw, 100vw"
              : "(min-width: 1200px) 370px, (min-width: 768px) 33vw, 100vw"
          }
          className="border border-line transition-transform group-hover:-translate-y-1"
        />
      </div>

      <div className={cn("mt-6", lg && "md:col-span-5 md:mt-0")}>
        {titleSub && <p className="label">{titleSub}</p>}
        <h3
          className={cn(
            "mt-2 font-display text-ink transition-colors group-hover:text-accent",
            lg ? "text-3xl" : "text-2xl",
          )}
        >
          <Link
            href={`/work/${work.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {titleMain}
          </Link>
        </h3>
        {work.cardChips && work.cardChips.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Project type">
            {work.cardChips.map((c) => (
              <li
                key={c}
                className="rounded-full border border-line bg-paper-raised px-3 py-1 text-sm text-ink-soft"
              >
                {c}
              </li>
            ))}
          </ul>
        )}
        {work.cardProblem && (
          <p
            className={cn(
              "mt-4 max-w-[52ch] leading-[1.6] text-ink-soft",
              lg ? "text-lg" : "text-base",
            )}
          >
            {work.cardProblem}
          </p>
        )}
        {work.cardNumber && (
          <p
            className={cn(
              "mt-4 font-semibold text-ink",
              lg ? "text-xl" : "text-base",
            )}
          >
            {work.cardNumber}
          </p>
        )}
        {/* Visual cue only; the title link above is what screen readers get. */}
        <span
          aria-hidden="true"
          className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent"
        >
          Read the story <span>→</span>
        </span>
      </div>
    </article>
  );
}
