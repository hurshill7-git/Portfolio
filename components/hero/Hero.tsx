import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { getFeaturedWork } from "@/lib/work";

// Each row links to the case study it comes from.
const proof = [
  { project: "ask-jeeves", text: "AI assistant live on 314e.com in 4 weeks", href: "/work/ask-jeeves" },
  { project: "zsegment", text: "3 years designing a healthcare data engine", href: "/work/zsegment" },
  { project: "jeeves", text: "15+ in-product help videos", href: "/work/jeeves" },
  { project: "truman", text: "Consumer mobile app for India", href: "/work/truman" },
];

// The resume button only appears once /public/resume.pdf exists, so the
// site never links to a missing file.
const hasResume = fs.existsSync(
  path.join(process.cwd(), "public", "resume.pdf"),
);

/** Stagger helper for the CSS entrance (see .rise in globals.css). */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

// Secondary CTA as frosted glass: stronger blur and fill than the default
// outline button, with a top highlight. `!` so it beats the variant's
// own bg/blur (cn doesn't merge conflicting classes).
const frosted =
  "bg-white/[0.08]! backdrop-blur-xl! backdrop-saturate-150 shadow-[inset_0_1px_0_rgb(255_255_255/0.16),0_10px_30px_-12px_rgb(0_0_0/0.7)] hover:bg-white/[0.13]!";

export function Hero() {
  const count = getFeaturedWork().length;

  return (
    <section className="relative overflow-hidden">
      {/* Faint dot grid, fading out toward the edges. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]"
        style={{
          backgroundImage:
            "radial-gradient(rgb(255 255 255 / 0.10) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="container-x relative grid items-center gap-14 py-20 md:py-28 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-6">
          <p className="pill rise">Product designer at 314e</p>

          <h1
            className="rise-text mt-7 max-w-[14ch] font-display text-5xl text-ink"
            style={d(80)}
          >
            {/* Non-breaking hyphen keeps "health-tech" on one line on mobile. */}
            I make dense health&#8209;tech software <em>make sense.</em>
          </h1>

          <p
            className="rise-text mt-6 max-w-[48ch] text-lg leading-[1.6] text-ink-soft"
            style={d(160)}
          >
            I design the screens clinicians and operators live in, then build
            the tools and videos that help people use them.
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={d(240)}>
            <Button href="/#work">See my work</Button>
            {hasResume ? (
              <Button href="/resume.pdf" variant="outline" external className={frosted}>
                Download resume
              </Button>
            ) : (
              <Button href="/about" variant="outline" className={frosted}>
                More about me
              </Button>
            )}
          </div>

          <p className="rise mt-6 font-mono text-xs text-muted" style={d(320)}>
            also into brand / motion / ai video
          </p>
        </div>

        {/* Proof panel: a glass card listing real numbers, each a link. */}
        <div className="lg:col-span-6 lg:[perspective:1600px]">
          <div
            className="glass rise overflow-hidden rounded-2xl lg:[transform:rotateY(-9deg)_rotateX(3deg)]"
            style={d(200)}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <p className="text-sm text-ink">Proof, not adjectives</p>
              <p className="font-mono text-xs text-muted">
                {count} featured stories
              </p>
            </div>

            <ul aria-label="Proof points">
              {proof.map((p, i) => (
                <li key={p.text} className="rise" style={d(380 + i * 90)}>
                  <Link
                    href={p.href}
                    className="group grid grid-cols-[auto_5.5rem_1fr_auto] items-center gap-3 border-b border-line px-5 py-4 transition-colors hover:bg-white/[0.03]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
                    />
                    <span className="font-mono text-xs text-muted">{p.project}</span>
                    <span className="text-sm text-ink">{p.text}</span>
                    <span
                      aria-hidden="true"
                      className="text-muted transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-accent"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between px-5 py-4 font-mono text-xs text-muted">
              <span>health-tech / consumer / ai tooling</span>
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent"
                />
                bangalore
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
