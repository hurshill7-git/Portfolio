import { Children, isValidElement } from "react";
import type { MDXComponents } from "mdx/types";
import { ExpandableFrame } from "@/components/ui/ExpandableFrame";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { CountUp } from "@/components/ui/CountUp";
import { Bank, JourneyFlow, Phone, Phones, VisualSystem } from "@/components/work/mdx-mobile";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Carousel } from "@/components/work/Carousel";
import { BeforeAfterSlider } from "@/components/work/BeforeAfterSlider";
import { cn } from "@/lib/cn";
import { testimonials } from "@/lib/testimonials";
import { sectionId } from "@/lib/toc";

/* ---- Helpers --------------------------------------------------------- */

/** Pulls <StepImage> children out of an MDX block, leaving the text. */
function splitImages(children: React.ReactNode, fallbackAlt: string) {
  const text: React.ReactNode[] = [];
  const images: { src: string; alt: string }[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === StepImage) {
      const p = child.props as { src: string; alt: string };
      images.push({ src: p.src, alt: p.alt ?? fallbackAlt });
    } else {
      text.push(child);
    }
  });
  return { text, images };
}

/** Plain text of a React node (for reading a bold lead like "Result."). */
function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) {
    return textOf((node.props as { children?: React.ReactNode }).children);
  }
  return "";
}

/** One, two, or many screenshots: single frame, side by side, or carousel. */
function Shots({ images }: { images: { src: string; alt: string }[] }) {
  if (images.length === 0) return null;
  if (images.length > 2) return <Carousel images={images} />;
  return (
    <div className={cn("mt-5 grid gap-3", images.length === 2 && "sm:grid-cols-2")}>
      {images.map((img) => (
        <div key={img.src} className="overflow-hidden rounded-xl border border-line">
          <ExpandableFrame src={img.src} alt={img.alt} aspect="video" revealOn="container" />
        </div>
      ))}
    </div>
  );
}

/* ---- Case-study building blocks (usable inside MDX) ------------------ */

/**
 * A chapter. The eyebrow ("01 · Context & problem") becomes a numbered
 * label; the id matches the "On this page" sidebar.
 */
export function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
}) {
  const [num, label] = eyebrow?.includes(" · ")
    ? eyebrow.split(" · ")
    : [undefined, eyebrow];
  return (
    <section
      id={title ? sectionId(title) : undefined}
      className="border-t border-line py-16 first-of-type:border-t-0 first-of-type:pt-4 md:py-20"
    >
      {(eyebrow || title) && (
        <Reveal className="mb-8 md:mb-10">
          {eyebrow && (
            <p className="flex items-center gap-3 font-mono text-xs">
              {num && <span className="text-accent">{num}</span>}
              {num && <span aria-hidden="true" className="h-px w-8 bg-line-strong" />}
              <span className="lowercase text-muted">{label}</span>
            </p>
          )}
          {title && (
            <h2 className="mt-4 font-display text-3xl text-ink">{title}</h2>
          )}
        </Reveal>
      )}
      <div className="prose-case">{children}</div>
    </section>
  );
}

/** Annotated figure on a glass mat. */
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
    <figure className={cn("my-10", bleed && "lg:-mr-24")}>
      <div className="glass rounded-2xl p-2">
        <ExpandableFrame
          src={src}
          alt={alt}
          aspect={aspect}
          parallax
          revealOn="container"
          sizes="(min-width: 1024px) 760px, 100vw"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 flex gap-3 text-sm leading-[1.55] text-muted">
          <span aria-hidden="true" className="mt-[0.6em] h-px w-4 shrink-0 bg-accent" />
          <span className="max-w-[65ch]">{caption}</span>
        </figcaption>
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

/** Shipped artifacts: a stack of numbered glass cards. */
export function Artifacts({ children }: { children: React.ReactNode }) {
  return (
    <RevealGroup className="my-10 flex flex-col gap-4">{children}</RevealGroup>
  );
}

/**
 * One artifact. `image` for a single screenshot, nested <StepImage> for
 * several (shown as a carousel), or `video` for a silent looping clip.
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
  const { text, images: childImages } = splitImages(children, "Artifact screenshot");
  const images = [
    image && { src: image, alt: imageAlt ?? "Artifact screenshot" },
    ...childImages,
  ].filter((v): v is { src: string; alt: string } => Boolean(v));

  return (
    <RevealItem className="glass rounded-2xl p-4 md:p-6">
      <div className="flex gap-4">
        <span className="flex h-7 shrink-0 items-center rounded-full border border-accent/40 bg-accent-soft px-2.5 font-mono text-xs text-accent">
          {n}
        </span>
        <div className="artifact-body min-w-0 flex-1 pt-0.5 text-base leading-[1.65] text-ink-soft md:text-lg">
          {text}
        </div>
      </div>
      <Shots images={images} />
      {video && (
        <div className="mt-5 w-full overflow-hidden rounded-xl border border-line">
          <LoopVideo src={video} className="block h-auto w-full" />
        </div>
      )}
    </RevealItem>
  );
}

/**
 * Contact sheet of small silent looping clips (e.g. one ad across several
 * aspect ratios), authored with child <GridVideo> elements.
 */
export function VideoGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 flex w-full flex-wrap items-start justify-center gap-3 overflow-hidden rounded-xl border border-line bg-ink-bg p-4">
      {children}
    </div>
  );
}

/** One clip in a <VideoGrid>; `aspect` is a CSS aspect-ratio like "9/16". */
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
  caption,
}: {
  before?: string;
  after?: string;
  beforeAlt?: string;
  afterAlt?: string;
  caption?: string;
}) {
  // Both images in: a draggable comparison. Otherwise, placeholders side by side.
  if (before && after) {
    return (
      <BeforeAfterSlider before={before} after={after} beforeAlt={beforeAlt} afterAlt={afterAlt} caption={caption} />
    );
  }
  return (
    <div className="my-10 grid gap-4 sm:grid-cols-2">
      {[
        { label: "Before", src: before, alt: beforeAlt },
        { label: "After", src: after, alt: afterAlt },
      ].map((c) => (
        <figure key={c.label} className="glass rounded-2xl p-2">
          <ExpandableFrame src={c.src} alt={c.alt} aspect="video" revealOn="container" />
          <figcaption className="px-2 pb-1 pt-3">
            <span className={cn("pill", c.label === "Before" && "before:bg-muted before:shadow-none")}>
              {c.label}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Plain-English decoder for jargon moments. */
export function InPlainTerms({ children }: { children: React.ReactNode }) {
  return (
    <aside className="glass my-8 rounded-2xl p-5 md:p-6">
      <p className="mb-3 flex items-center gap-2 font-mono text-xs text-accent">
        <span aria-hidden="true">✲</span> in plain terms
      </p>
      <div className="plain-body text-base leading-[1.65] text-ink-soft md:text-lg">
        {children}
      </div>
    </aside>
  );
}

/** A peer testimonial pulled from lib/testimonials by name, verbatim. */
export function PullQuote({ name }: { name: string }) {
  const t = testimonials.find((x) => x.name === name);
  if (!t) return null;
  return (
    <Reveal>
      <figure className="glass relative my-12 overflow-hidden rounded-2xl p-6 md:p-10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 left-4 font-serif text-[9rem] italic leading-none text-accent/25"
        >
          &ldquo;
        </span>
        <blockquote className="relative max-w-[56ch] font-display text-2xl leading-snug text-ink">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
        <figcaption className="relative mt-6 border-t border-line pt-4 text-sm">
          <span className="font-medium text-ink">{t.name}</span>
          {t.role && <span className="ml-2 font-mono text-xs text-muted">{t.role}</span>}
        </figcaption>
      </figure>
    </Reveal>
  );
}

/** The key insight of a chapter, set large on an accent-tinted card. */
export function Callout({ children }: { children: React.ReactNode }) {
  return (
    <Reveal>
      <aside className="relative my-12 overflow-hidden rounded-2xl border border-accent/30 bg-accent-soft p-6 md:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
        />
        <p className="relative mb-3 flex items-center gap-2 font-mono text-xs text-accent">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          key insight
        </p>
        <div className="callout-body relative font-display text-2xl leading-snug text-ink">
          {children}
        </div>
      </aside>
    </Reveal>
  );
}

/**
 * A key decision. Author the body with bold leads: **What.** **Why.**
 * **Tradeoff.** **Result.** Each becomes a labelled row; the Result row
 * is highlighted so the outcome is easy to find when skimming.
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
  const rows = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    const kids = (child.props as { children?: React.ReactNode }).children;
    const first = Array.isArray(kids) ? kids[0] : kids;
    const lead = textOf(first).trim().toLowerCase();
    if (lead.startsWith("result") || lead.startsWith("outcome")) {
      return <div className="decision-result">{child}</div>;
    }
    return child;
  });

  return (
    <Reveal>
      <div className="glass my-8 overflow-hidden rounded-2xl">
        <div className="border-b border-line px-5 py-5 md:px-8 md:py-6">
          {n && (
            <p aria-hidden="true" className="flex items-center gap-2 font-mono text-xs text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
              decision {n}
            </p>
          )}
          <h3 className="mt-3 font-display text-2xl text-ink">
            {n && <span className="sr-only">Decision {n}: </span>}
            {title}
          </h3>
        </div>
        <div className="decision-body px-5 md:px-8">{rows}</div>
      </div>
    </Reveal>
  );
}

/** A numbered process timeline of <Step> children on a single rail. */
export function ProcessSteps({ children }: { children: React.ReactNode }) {
  return (
    <RevealGroup
      as="div"
      stagger={0.08}
      className="relative my-10 flex flex-col before:absolute before:bottom-5 before:left-[1.1875rem] before:top-5 before:w-px before:bg-gradient-to-b before:from-accent/60 before:via-line-strong before:to-transparent before:content-['']"
    >
      {children}
    </RevealGroup>
  );
}

/**
 * One screenshot in a <Step> or <Artifact>, authored as a child element.
 * Renders nothing itself; the parent reads its props.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function StepImage(_props: { src: string; alt: string }) {
  return null;
}

/** One step of a <ProcessSteps> timeline. */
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
  const { text, images: childImages } = splitImages(children, title);
  const images = [
    image && { src: image, alt: imageAlt ?? title },
    image2 && { src: image2, alt: image2Alt ?? title },
    ...childImages,
  ].filter((v): v is { src: string; alt: string } => Boolean(v));

  return (
    <RevealItem as="div" className="relative flex gap-5 pb-10 last:pb-0">
      <span className="glass relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs text-accent">
        {n}
      </span>
      <div className="min-w-0 flex-1 pt-1.5">
        <h3 className="font-display text-xl text-ink">{title}</h3>
        <div className="step-body mt-2 text-base leading-[1.65] text-ink-soft md:text-lg">
          {text}
        </div>
        <Shots images={images} />
      </div>
    </RevealItem>
  );
}

/** Row of headline metrics, authored with child <Metric> elements. */
export function Metrics({ children }: { children: React.ReactNode }) {
  return (
    <RevealGroup as="div" className="my-10">
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-3">{children}</dl>
    </RevealGroup>
  );
}

/** "85%" -> count up to 85 with a % suffix; anything else stays static. */
export function StatValue({ value }: { value: string }) {
  const m = value.match(/^(\D*?)(\d{1,4})(\D*)$/);
  if (!m) return <>{value}</>;
  return <CountUp prefix={m[1]} to={Number(m[2])} suffix={m[3]} />;
}

export function Metric({ value, label }: { value: string; label: string }) {
  return (
    <RevealItem className="glass flex flex-col justify-between gap-6 rounded-2xl p-5 md:p-6">
      <dt className="order-2 text-sm leading-[1.5] text-ink-soft">{label}</dt>
      <dd className="order-1 font-display text-4xl text-ink">
        <StatValue value={value} />
      </dd>
    </RevealItem>
  );
}

/* ---- Base element styling for raw markdown --------------------------- */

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
    <h3 className="mt-10 font-display text-xl text-ink" {...props} />
  ),
  p: (props) => (
    <p className="my-5 max-w-[65ch] text-lg leading-[1.7] text-ink-soft" {...props} />
  ),
  ul: (props) => (
    <ul className="case-list my-6 max-w-[65ch] space-y-3 text-lg text-ink-soft" {...props} />
  ),
  ol: (props) => (
    <ol className="case-list case-list-num my-6 max-w-[65ch] space-y-3 text-lg text-ink-soft" {...props} />
  ),
  li: (props) => <li className="leading-[1.6]" {...props} />,
  a: (props) => (
    <a
      className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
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
