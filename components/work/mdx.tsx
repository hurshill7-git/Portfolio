import { Children, isValidElement } from "react";
import type { MDXComponents } from "mdx/types";
import { ExpandableFrame } from "@/components/ui/ExpandableFrame";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Bank, JourneyFlow, Phone, Phones, VisualSystem } from "@/components/work/mdx-mobile";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Carousel } from "@/components/work/Carousel";
import { cn } from "@/lib/cn";
import { testimonials } from "@/lib/testimonials";

/* ---- Case-study building blocks (usable inside MDX) ---------------- */

/** A titled narrative section. Eyebrow numbers the chapters. */
export function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-16 md:py-24">
      {(eyebrow || title) && (
        <div className="mb-8 md:mb-10">
          {eyebrow && <p className="label mb-3">{eyebrow}</p>}
          {title && (
            <h2 className="font-display text-2xl text-ink md:text-3xl">
              {title}
            </h2>
          )}
        </div>
      )}
      <div className="prose-case">{children}</div>
    </section>
  );
}

/** Full-width annotated figure. */
export function Figure({
  src,
  alt,
  caption,
  aspect = "video",
  bleed,
}: {
  src?: string;
  alt: string;
  caption?: string;
  aspect?: "video" | "square" | "portrait" | "wide";
  bleed?: boolean;
}) {
  return (
    <figure className={cn("my-10", bleed && "md:-mx-[6vw]")}>
      <ExpandableFrame
        src={src}
        alt={alt}
        aspect={aspect}
        parallax
        revealOn="container"
        sizes="(min-width: 768px) 90vw, 100vw"
      />
      {caption && (
        <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}

/** Responsive grid of figures. */
export function Gallery({
  cols = 2,
  children,
}: {
  cols?: 2 | 3;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "my-10 grid gap-4",
        cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2",
      )}
    >
      {children}
    </div>
  );
}

/** Numbered list of shipped artifacts, each with an optional scaled screenshot
 * directly beneath its text (rather than a separate gallery row). Items with
 * no `image` render as text only, e.g. work still in progress. */
export function Artifacts({ children }: { children: React.ReactNode }) {
  return <div className="my-8 flex flex-col gap-8">{children}</div>;
}

/**
 * `image` covers the single-screenshot case. For more than one, nest
 * <StepImage> children instead (same reasoning as <Step>: MDX won't reliably
 * pass an array-literal prop) — two or more render as an auto-advancing
 * <Carousel> with arrows rather than stacking. `video` renders a silent,
 * looping local clip (e.g. a converted screen-recording GIF) instead.
 */
export function Artifact({
  n,
  image,
  imageAlt,
  video,
  children,
}: {
  n: string;
  image?: string;
  imageAlt?: string;
  video?: string;
  children: React.ReactNode;
}) {
  const textChildren: React.ReactNode[] = [];
  const childImages: { src: string; alt: string }[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === StepImage) {
      const p = child.props as { src: string; alt: string };
      childImages.push({ src: p.src, alt: p.alt ?? "Artifact screenshot" });
    } else {
      textChildren.push(child);
    }
  });

  const images = [
    image && { src: image, alt: imageAlt ?? "Artifact screenshot" },
    ...childImages,
  ].filter((v): v is { src: string; alt: string } => Boolean(v));

  return (
    <div className="flex gap-4 md:gap-5">
      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-paper font-mono text-xs text-accent">
        {n}
      </span>
      <div className="artifact-body min-w-0 flex-1">
        {textChildren}
        {images.length > 1 && <Carousel images={images} />}
        {images.length === 1 && (
          <div className="mt-4 w-full overflow-hidden rounded-lg border border-line">
            <ExpandableFrame src={images[0].src} alt={images[0].alt} aspect="video" revealOn="container" />
          </div>
        )}
        {video && (
          <div className="mt-4 w-full overflow-hidden rounded-lg border border-line">
            <LoopVideo src={video} className="block h-auto w-full" />
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Contact sheet of small, silent autoplay/loop video clips shown together —
 * e.g. one ad system rendered across several aspect ratios. Authored with
 * child <GridVideo> elements (same "children over array props" convention as
 * <StepImage>). Each clip shares a common height and lets width follow its
 * own aspect ratio, so the row reads like a real-world contact sheet.
 */
export function VideoGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 flex w-full flex-wrap items-start justify-center gap-3 overflow-hidden rounded-lg border border-line bg-ink-bg p-4">
      {children}
    </div>
  );
}

/**
 * One clip in a <VideoGrid>. `aspect` is a CSS aspect-ratio value (e.g.
 * "4/5", "9/16", "16/9") — set via inline style rather than a Tailwind
 * class, since arbitrary per-item values can't be statically extracted by
 * Tailwind's build-time class scanner.
 */
export function GridVideo({ src, aspect }: { src: string; aspect: string }) {
  return (
    <LoopVideo
      src={src}
      style={{ aspectRatio: aspect }}
      className="h-40 rounded-md object-cover sm:h-48"
    />
  );
}

/** Before / after comparison pair. */
export function BeforeAfter({
  before,
  after,
  beforeAlt = "Before",
  afterAlt = "After",
}: {
  before?: string;
  after?: string;
  beforeAlt?: string;
  afterAlt?: string;
}) {
  return (
    <div className="my-10 grid gap-4 sm:grid-cols-2">
      {[
        { label: "Before", src: before, alt: beforeAlt },
        { label: "After", src: after, alt: afterAlt },
      ].map((c) => (
        <figure key={c.label}>
          <ExpandableFrame src={c.src} alt={c.alt} aspect="video" revealOn="container" />
          <figcaption className="label mt-3">{c.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/**
 * Plain-English decoder. Sits near the top of a study (and at jargon moments)
 * to explain, in normal-human language, what the product actually is or does.
 */
export function InPlainTerms({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-8 rounded-xl border border-line bg-paper-raised p-6">
      <p className="label mb-2 flex items-center gap-2 text-accent">
        <span aria-hidden="true">✲</span> In plain terms
      </p>
      <div className="plain-body text-lg leading-relaxed text-ink-soft">
        {children}
      </div>
    </aside>
  );
}

/**
 * A peer testimonial pulled from lib/testimonials by name, so the quote,
 * name and role stay verbatim and in one place.
 */
export function PullQuote({ name }: { name: string }) {
  const t = testimonials.find((x) => x.name === name);
  if (!t) return null;
  return (
    <figure className="my-12 border-l-2 border-accent pl-6">
      <blockquote className="max-w-[60ch] font-display text-2xl leading-snug text-ink">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-4 text-sm text-muted">
        <span className="font-medium text-ink">{t.name}</span>
        {t.role && <>, {t.role}</>}
      </figcaption>
    </figure>
  );
}

/** Highlighted aside / key insight. */
export function Callout({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-10 border-l-2 border-accent bg-paper-raised px-6 py-5 font-display text-xl leading-snug text-ink">
      {children}
    </aside>
  );
}

/**
 * A "key decision" card. Author the body with bold leads inside MDX, e.g.
 * **What** … **Why** … **Tradeoff** … **Result** …
 */
export function Decision({
  n,
  title,
  children,
}: {
  n?: string;
  title: string;
  children: React.ReactNode;
}) {
  // One large number, a bold title, then labeled What / Why / Tradeoff /
  // Result rows. The number is shown once (it used to be repeated as a faint
  // watermark, which read as "03 03").
  return (
    <div className="my-10 rounded-xl border border-line bg-paper-raised p-6 md:p-10">
      <div className="flex flex-col gap-4 md:flex-row md:gap-10">
        {n && (
          <span
            aria-hidden="true"
            className="shrink-0 font-display text-5xl leading-none text-accent md:w-20"
          >
            {n}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-2xl text-ink">
            {n && <span className="sr-only">Decision {n}: </span>}
            {title}
          </h3>
          <div className="decision-body mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * A numbered process / workflow timeline. Authored with child <Step>
 * elements in MDX — a single connecting rail runs behind every badge.
 */
export function ProcessSteps({ children }: { children: React.ReactNode }) {
  return (
    <RevealGroup
      as="div"
      stagger={0.08}
      className="relative my-10 flex flex-col before:absolute before:bottom-5 before:left-5 before:top-5 before:w-px before:bg-line before:content-['']"
    >
      {children}
    </RevealGroup>
  );
}

/**
 * One screenshot in a <Step>, authored as a child element rather than a
 * prop — MDX's JSX-attribute parser doesn't reliably pass array literals,
 * and a two-image step already needed a second `image2` prop, so any step
 * needing three or more screenshots uses <StepImage> children instead.
 * Renders nothing itself; <Step> reads its props directly off the element.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function StepImage(_props: { src: string; alt: string }) {
  return null;
}

/**
 * One step of a <ProcessSteps> timeline. `n` is a two-digit label, e.g. "01".
 * Takes an optional second screenshot (`image2`) for steps backed by two;
 * for three or more, nest <StepImage> elements among the step's children.
 */
export function Step({
  n,
  title,
  image,
  imageAlt,
  image2,
  image2Alt,
  children,
}: {
  n: string;
  title: string;
  image?: string;
  imageAlt?: string;
  image2?: string;
  image2Alt?: string;
  children: React.ReactNode;
}) {
  const textChildren: React.ReactNode[] = [];
  const childImages: { src: string; alt: string }[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === StepImage) {
      const p = child.props as { src: string; alt: string };
      childImages.push({ src: p.src, alt: p.alt ?? title });
    } else {
      textChildren.push(child);
    }
  });

  const images = [
    image && { src: image, alt: imageAlt ?? title },
    image2 && { src: image2, alt: image2Alt ?? title },
    ...childImages,
  ].filter((v): v is { src: string; alt: string } => Boolean(v));

  return (
    <RevealItem as="div" className="group relative flex gap-5 pb-8 last:pb-0">
      <span
        className={cn(
          "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
          "border border-line-strong bg-paper font-mono text-sm text-accent",
        )}
      >
        {n}
      </span>
      <div className="min-w-0 flex-1 pt-1.5">
        <h3 className="font-display text-lg text-ink md:text-xl">{title}</h3>
        <div className="step-body mt-1.5 text-base leading-relaxed text-ink-soft md:text-lg">
          {textChildren}
        </div>
        {images.length > 0 && (
          <div className="mt-4 flex max-w-xl flex-col gap-4 md:max-w-2xl">
            {images.map((img) => (
              <div
                key={img.src}
                className="overflow-hidden rounded-lg border border-line"
              >
                <ExpandableFrame src={img.src} alt={img.alt} aspect="video" revealOn="container" />
              </div>
            ))}
          </div>
        )}
      </div>
    </RevealItem>
  );
}

/**
 * Row of headline metrics. Authored with child <Metric> elements in MDX —
 * children compose reliably, unlike array-expression props.
 */
export function Metrics({ children }: { children: React.ReactNode }) {
  return (
    <dl className="my-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
      {children}
    </dl>
  );
}

export function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-paper-raised p-6">
      <dt className="font-display text-4xl text-ink">{value}</dt>
      <dd className="mt-2 text-sm text-muted">{label}</dd>
    </div>
  );
}

/* ---- Base element styling for raw markdown ------------------------- */

const components: MDXComponents = {
  Section,
  Figure,
  Gallery,
  VideoEmbed,
  Artifacts,
  Artifact,
  VideoGrid,
  GridVideo,
  BeforeAfter,
  Callout,
  PullQuote,
  Bank,
  Phones,
  Phone,
  JourneyFlow,
  VisualSystem,
  InPlainTerms,
  Decision,
  ProcessSteps,
  Step,
  StepImage,
  Metrics,
  Metric,
  h2: (props) => (
    <h2 className="mt-12 font-display text-2xl text-ink md:text-3xl" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-8 text-lg font-medium text-ink" {...props} />
  ),
  p: (props) => (
    <p className="my-5 max-w-[65ch] text-lg leading-[1.6] text-ink-soft" {...props} />
  ),
  ul: (props) => (
    <ul className="my-5 max-w-[65ch] list-disc space-y-2 pl-5 text-lg text-ink-soft" {...props} />
  ),
  ol: (props) => (
    <ol
      className="my-5 max-w-[65ch] list-decimal space-y-2 pl-5 text-lg text-ink-soft"
      {...props}
    />
  ),
  li: (props) => <li className="leading-relaxed" {...props} />,
  a: (props) => (
    <a
      className="link-underline text-ink underline-offset-2"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="my-8 border-l-2 border-accent pl-5 font-display text-xl text-ink"
      {...props}
    />
  ),
  hr: () => <hr className="my-12 border-line" />,
};

export const mdxComponents = components;
