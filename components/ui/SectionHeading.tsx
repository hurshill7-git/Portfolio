import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * Section opener: a pill tag and the title on the left, a short grey
 * paragraph on the right, a hairline underneath. Wrap one word of the
 * title in <em> for the italic serif accent.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  aside,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "grid gap-6 border-b border-line pb-10 md:grid-cols-12 md:items-end md:gap-10",
        className,
      )}
    >
      <div className="md:col-span-7">
        {eyebrow && <p className="pill mb-5">{eyebrow}</p>}
        <h2 id={id} className="font-display text-4xl text-ink">
          {title}
        </h2>
      </div>
      {aside && (
        <div className="max-w-[44ch] text-base leading-[1.6] text-muted md:col-span-5 md:col-start-8 md:justify-self-end">
          {aside}
        </div>
      )}
    </Reveal>
  );
}
