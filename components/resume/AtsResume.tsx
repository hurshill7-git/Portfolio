import { site } from "@/lib/site";
import {
  education,
  experience,
  languages,
  linkedinDisplay,
  resumeSummary,
  skillGroups,
} from "@/lib/resume";

const portfolio = site.url.replace(/^https?:\/\//, "");

/**
 * The printed / PDF resume, built for applicant tracking systems:
 * one column in reading order, standard section names, plain Arial,
 * real list bullets, contact details as plain text on one line, no
 * photo, icons, tables or columns. Hidden on screen (see `.ats` in
 * globals.css); the screen version of /resume is hidden in print.
 *
 * Uses <div>, not <header>/<footer>, because print CSS hides those.
 */
export function AtsResume() {
  return (
    <div className="ats hidden print:block">
      <div className="ats-head">
        <h1>{site.name}</h1>
        <p className="ats-title">{site.role}</p>
        <p className="ats-contact">
          {site.location} | <a href={`mailto:${site.email}`}>{site.email}</a> |{" "}
          {site.phone} | <a href={site.socials.linkedin}>{linkedinDisplay}</a> |{" "}
          <a href={site.url}>{portfolio}</a>
        </p>
      </div>

      <section>
        <h2>Summary</h2>
        <p>{resumeSummary}</p>
      </section>

      <section>
        <h2>Experience</h2>
        {experience.map((e) => (
          <div key={e.org + e.period} className="ats-item">
            <h3>{e.role}</h3>
            <p className="ats-meta">
              {[e.org, e.location, e.period].filter(Boolean).join(" | ")}
            </p>
            <ul>
              {e.bullets.map((b) => (
                // A literal bullet character, so ATS text extraction sees
                // where each bullet starts (CSS list markers are drawn as
                // shapes in a PDF, not text).
                <li key={b}>
                  {"•\u00a0\u00a0"}
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Skills</h2>
        {skillGroups.map((g) => (
          <p key={g.group} className="ats-skill">
            <strong>{g.group}:</strong> {g.items.join(", ")}
          </p>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        {education.map((ed) => (
          <div key={ed.qualification} className="ats-item">
            <h3>{ed.qualification}</h3>
            <p className="ats-meta">
              {ed.org} | {ed.period}
            </p>
          </div>
        ))}
      </section>

      <section>
        <h2>Languages</h2>
        <p>{languages.map((l) => `${l.name} (${l.level})`).join(", ")}</p>
      </section>
    </div>
  );
}
