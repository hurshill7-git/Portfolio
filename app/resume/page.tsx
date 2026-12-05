import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PrintButton } from "@/components/ui/PrintButton";
import { Tag } from "@/components/ui/Tag";
import { AtsResume } from "@/components/resume/AtsResume";
import { site } from "@/lib/site";
import {
  resumeSummary,
  experience,
  education,
  skillGroups,
  languages,
  linkedinDisplay,
} from "@/lib/resume";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${site.name}, ${site.role} based in ${site.location}.`,
};

// The ready-made ATS PDF, if one has been exported to /public.
const hasPdf = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));

const contactLinks = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { label: "LinkedIn", value: linkedinDisplay, href: site.socials.linkedin },
  { label: "Portfolio", value: site.url.replace(/^https?:\/\//, ""), href: site.url },
];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Small section opener: pill, hairline. */
function Heading({ children }: { children: React.ReactNode }) {
  return (
    <Reveal className="mb-6 flex items-center gap-4">
      <h2 className="pill">{children}</h2>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </Reveal>
  );
}

export default function ResumePage() {
  return (
    <>
      {/* Print / PDF: the ATS-friendly version. */}
      <AtsResume />

      {/* Screen version. */}
      <Container className="py-14 print:hidden md:py-20">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="flex items-center gap-5 lg:col-span-7">
            <div className="glass rise shrink-0 rounded-2xl p-1.5">
              <Image
                src="/profile-styled.png"
                alt={`Portrait of ${site.name}`}
                width={112}
                height={112}
                className="h-24 w-24 rounded-xl object-cover md:h-28 md:w-28"
              />
            </div>
            <div>
              <p className="pill rise" style={d(40)}>Resume</p>
              <h1 className="rise-text mt-4 font-display text-5xl text-ink" style={d(80)}>
                Harshil <em>Malakar</em>
              </h1>
              <p className="rise mt-2 text-lg text-ink-soft" style={d(140)}>
                {site.role} · {site.location}
              </p>
            </div>
          </div>
          <div className="rise flex flex-col gap-3 lg:col-span-5 lg:items-end" style={d(200)}>
            <div className="flex flex-wrap gap-3">
              {hasPdf ? (
                <a
                  href="/resume.pdf"
                  download="Harshil-Malakar-Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-[filter,box-shadow] hover:shadow-[0_0_32px_-6px_var(--accent)] hover:brightness-110"
                >
                  Download PDF <span aria-hidden="true">↓</span>
                </a>
              ) : (
                <PrintButton>Download PDF</PrintButton>
              )}
              <Button href="/work" variant="outline">
                View work
              </Button>
            </div>
            <p className="font-mono text-xs text-muted">
              ats-friendly pdf / one column / a4
            </p>
          </div>
        </div>

        {/* Contact */}
        <RevealGroup as="div" className="mt-10">
          <dl className="glass grid divide-line rounded-2xl sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
            {contactLinks.map((c) => (
              <RevealItem key={c.label} className="min-w-0 border-line px-5 py-4 max-sm:border-t max-sm:first:border-t-0">
                <dt className="label">{c.label}</dt>
                <dd className="mt-1">
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="break-all text-sm text-ink transition-colors hover:text-accent"
                  >
                    {c.value}
                  </a>
                </dd>
              </RevealItem>
            ))}
          </dl>
        </RevealGroup>

        {/* Summary */}
        <section className="mt-16">
          <Heading>Summary</Heading>
          <Reveal>
            <p className="max-w-[68ch] text-lg leading-[1.7] text-ink-soft md:text-xl">
              {resumeSummary}
            </p>
          </Reveal>
        </section>

        {/* Experience */}
        <section className="mt-16">
          <Heading>Experience</Heading>
          <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[0.4375rem] before:top-6 before:w-px before:bg-gradient-to-b before:from-accent/60 before:via-line-strong before:to-transparent before:content-[''] md:pl-8 md:before:left-[0.6875rem]">
            {experience.map((e, i) => (
              <Reveal as="li" key={e.org + e.period} delay={i * 0.05} className="relative pl-7 md:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-2 border-paper bg-accent shadow-[0_0_10px_var(--accent)] md:-left-8 md:h-[23px] md:w-[23px] md:border-4"
                />
                <article className="glass rounded-2xl p-5 md:p-7">
                  <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-6">
                    <div>
                      <h3 className="font-display text-2xl text-ink">{e.role}</h3>
                      <p className="mt-1 text-ink-soft">
                        {e.org}
                        {e.location && <span className="text-muted"> · {e.location}</span>}
                      </p>
                    </div>
                    <p className="frost shrink-0 rounded-full border border-line px-3 py-1 font-mono text-xs text-ink-soft">
                      {e.period}
                    </p>
                  </div>
                  <ul className="case-list mt-6 space-y-3 border-t border-line pt-6 text-base text-ink-soft">
                    {e.bullets.map((b) => (
                      <li key={b} className="leading-[1.65]">
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Skills */}
        <section className="mt-16">
          <Heading>Skills</Heading>
          <RevealGroup className="grid gap-4 md:grid-cols-2">
            {skillGroups.map((s) => (
              <RevealItem key={s.group} className="glass rounded-2xl p-5 md:p-6">
                <h3 className="label">{s.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li key={item}>
                      <Tag className="px-3.5 py-1.5 text-sm">{item}</Tag>
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        {/* Education + Languages */}
        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <section className="md:col-span-8">
            <Heading>Education</Heading>
            {education.map((ed) => (
              <Reveal key={ed.qualification}>
                <div className="glass flex flex-col gap-2 rounded-2xl p-5 md:flex-row md:items-start md:justify-between md:p-6">
                  <div>
                    <h3 className="font-display text-xl text-ink">{ed.qualification}</h3>
                    <p className="mt-1 text-ink-soft">{ed.org}</p>
                  </div>
                  <p className="frost shrink-0 rounded-full border border-line px-3 py-1 font-mono text-xs text-ink-soft">
                    {ed.period}
                  </p>
                </div>
              </Reveal>
            ))}
          </section>
          <section className="md:col-span-4">
            <Heading>Languages</Heading>
            <Reveal>
              <ul className="glass divide-y divide-line rounded-2xl">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between px-5 py-4">
                    <span className="text-ink">{l.name}</span>
                    <span className="font-mono text-xs text-muted">{l.level}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        </div>
      </Container>
    </>
  );
}
