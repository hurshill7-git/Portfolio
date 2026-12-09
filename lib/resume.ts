/**
 * Career data: the single source for the /resume page (screen and the
 * ATS-friendly print/PDF version) and the experience + skills on /about.
 * Dates use one format everywhere ("Mon YYYY - Mon YYYY" or "YYYY - Present")
 * because applicant tracking systems parse them most reliably.
 *
 * After editing, regenerate /public/resume.pdf: open /resume in Chrome,
 * Print > Save as PDF, paper A4, margins Default, "Background graphics" off.
 */

export const resumeSummary =
  "Product designer with 4 years of experience turning complex, high-stakes software (mostly healthcare) into something people can actually use without a manual. I live in user flows, interaction patterns, and design systems, and I do my best work shoulder to shoulder with PMs and engineers. Lately I also build the AI-assisted tools and video pipelines that make the work ship faster. Outside of work, photography and film are still a hobby of mine, keeping me just as comfortable behind a camera as I am in a Figma file or in code.";

export type Experience = {
  role: string;
  org: string;
  period: string;
  location?: string;
  /** One-line version used on the About page timeline. */
  summary: string;
  /** Detailed bullets used on the Resume page. */
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "UX Designer",
    org: "314e Corp",
    period: "2023 - Present",
    location: "Bangalore, India",
    summary:
      "Product UX, design systems, and brand for enterprise healthcare software, including three years designing ZSegment, plus the Ask Jeeves chat assistant on 314e.com, internal AI tools, automated video pipelines, and event experiences.",
    bullets: [
      "Designed user flows, wireframes, and high-fidelity interfaces for high-stakes healthcare tools, balancing usability, accessibility, and real business constraints.",
      "Led end-to-end redesigns of dense data tools, turning expert-only screens into one consistent, learnable system. Was the product designer of ZSegment, a healthcare integration engine, for three years (March 2023 to 2026): moved filters into one place, designed five empty states, put every custom icon on one 16px grid, built reusable components (tables, modals, forms, error pages) other products could use, then rethought the structure, including the Interfaces flow and the messages screen.",
      "Designed and built Ask Jeeves, an AI chat assistant on 314e.com (about 1,100 pages, six products), taking a data-science prototype live in four weeks (18 November 2026). Wrote its guardrails so it answers only from the site, never guesses on compliance or price, and steps aside on busy pages. Tested it with 58 questions from 14 visitors.",
      "Built and manage 314e's product design system on top of Ant Design, applying color theory and core visual design principles (hierarchy, contrast, rhythm, accessibility) to define component behavior, interaction states, and a consistent visual language across products.",
      "Created the full Jeeves brand guidelines from scratch, including logo, color palette, typography, and a 40+ icon set, then translated them into a consistent UI pattern library and design system used across every Jeeves touchpoint.",
      "Led product-explainer and onboarding experiences, including 15+ in-product tutorials, to improve feature discoverability and cut support confusion.",
      "Designed and built internal AI-assisted tools with simple, self-serve UX that turned hours of manual deck and chart work into minutes, adopted across the sales team with no mandate.",
      "Designed the end-to-end workflow and UX for video-production pipelines that cut product explainer-video turnaround from three weeks to one (3x faster): a script-and-Figma-to-render motion system with word-synced ElevenLabs voiceover, plus a generative pipeline (Freepik, Veo 3, Grok, Premiere) that produces cinematic product videos in about three days.",
      "Designed the user experience for AR and exhibition installations at global healthcare events, including the 314e booth at HIMSS 2026.",
    ],
  },
  {
    role: "Visual Designer Intern",
    org: "Youngun.in",
    period: "Jun 2021 - Dec 2021",
    summary:
      "Meme-marketing and brand content for major consumer brands.",
    bullets: [
      "Designed art memes, promo ads, and brand video bites for major clients including Flipkart, Truecaller, and OkCupid.",
      "Created scroll-stopping visual content built for social and meme-marketing campaigns.",
      "Worked with content and strategy teams to keep every visual on brand and on goal.",
    ],
  },
];

export type Education = {
  qualification: string;
  org: string;
  period: string;
};

export const education: Education[] = [
  {
    qualification: "Bachelor of Design (B.Des)",
    org: "National Institute of Fashion Technology (NIFT)",
    period: "2019 - 2023",
  },
];

export const skillGroups: { group: string; items: string[] }[] = [
  {
    group: "Product & UX",
    items: [
      "UI/UX design",
      "Product design",
      "Design systems",
      "Wireframing & prototyping",
      "A/B testing",
    ],
  },
  {
    group: "Visual & brand",
    items: [
      "Visual design",
      "Visual design principles",
      "Color theory",
      "Branding & identity",
      "Creative direction",
    ],
  },
  {
    group: "Emerging",
    items: [
      "AI tools",
      "AI video pipelines",
      "Generative video workflows",
      "AR tools",
    ],
  },
  {
    group: "Tools",
    items: [
      "Figma",
      "Adobe Creative Suite",
      "ElevenLabs",
      "Spline",
      "Framer",
      "VS Code",
      "Claude Code",
      "Claude Design",
      "Hyperframes",
      "Remotion",
    ],
  },
];

/** Shown on the resume as text, so an ATS reads the full URL. */
export const linkedinDisplay = "linkedin.com/in/harshill7";

export const languages: { name: string; level: string }[] = [
  { name: "English", level: "Proficient" },
  { name: "Hindi", level: "Native" },
];
