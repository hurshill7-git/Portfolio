import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { WorkMeta } from "@/lib/work";
import { cn } from "@/lib/cn";

/**
 * Homepage work card on smoked glass: cover, title, the one-line problem,
 * one real number, and a "Read the story" cue. `lg` is the wide featured
 * row, `sm` the smaller side-project card.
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
        "glass group relative h-full rounded-2xl p-2.5 transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_0_80px_-30px_var(--accent)] md:p-3",
        "outline-offset-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-solid has-[a:focus-visible]:outline-accent",
        lg && "md:grid md:grid-cols-12 md:items-center md:gap-4",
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
          className="border border-line [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-[var(--ease-out-expo)] group-hover:[&_img]:scale-[1.03]"
        />
      </div>

      <div className={cn("px-3 pb-4 pt-6", lg && "md:col-span-5 md:px-6 md:py-6")}>
        {titleSub && <p className="label">{titleSub}</p>}
        <h3
          className={cn(
            "mt-2 font-display text-ink",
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
                className="rounded-full border border-line bg-white/[0.035] px-3 py-1 text-xs text-ink-soft"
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
              "mt-5 flex items-center gap-3 border-t border-line pt-5 font-medium text-ink",
              lg ? "text-lg" : "text-base",
            )}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
            />
            {work.cardNumber}
          </p>
        )}
        {/* Visual cue only; the title link above is what screen readers get. */}
        <span
          aria-hidden="true"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
        >
          Read the story
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </article>
  );
}
