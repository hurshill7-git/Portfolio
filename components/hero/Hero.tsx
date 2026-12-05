import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

// Each chip links to the case study it comes from.
const proof = [
  { text: "8 healthcare systems in production (ZSegment)", href: "/work/zsegment" },
  { text: "3x faster to find message segments (ZSegment)", href: "/work/zsegment" },
  { text: "15+ in-product help videos (Jeeves)", href: "/work/jeeves" },
  { text: "Consumer mobile app for India (Truman)", href: "/work/truman" },
];

// The resume button only appears once /public/resume.pdf exists, so the
// site never links to a missing file.
const hasResume = fs.existsSync(
  path.join(process.cwd(), "public", "resume.pdf"),
);

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="container-x py-16 md:py-28">
        <h1 className="max-w-4xl font-display text-4xl text-ink">
          {/* Non-breaking hyphen keeps "health-tech" on one line on mobile. */}
          I make dense health&#8209;tech software make sense.
        </h1>

        <p className="mt-6 max-w-[60ch] text-lg leading-[1.6] text-ink-soft md:text-xl">
          Product designer at 314e. I design the screens clinicians and
          operators live in, then build the tools and videos that help people
          use them.
        </p>

        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Proof points">
          {proof.map((p) => (
            <li key={p.text}>
              <Link
                href={p.href}
                // Trailing arrow marks these as links (the card chips are not).
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-raised px-3 py-1.5 text-sm text-ink-soft transition-colors hover:border-ink hover:text-ink"
              >
                {p.text}
                <span aria-hidden="true" className="text-muted">→</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="/#work">See my work</Button>
          {hasResume && (
            <Button href="/resume.pdf" variant="outline" external>
              Download resume
            </Button>
          )}
        </div>

        <p className="mt-6 text-sm text-muted">
          Also into brand, motion and AI video.
        </p>
      </div>
    </section>
  );
}
