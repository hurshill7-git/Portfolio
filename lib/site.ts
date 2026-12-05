/**
 * Central site configuration — single source of truth for identity,
 * navigation, and contact links. Update once, reflected everywhere.
 */
export const site = {
  name: "Harshil Malakar",
  shortName: "Harshil",
  role: "Product Designer",
  // One-liner used in hero + meta description.
  tagline:
    "A designer who builds across product, brand, motion, and 3D, taking the whole experience from first idea to shipped.",
  location: "Bangalore, India",
  email: "hurshill7@gmail.com",
  phone: "+91 62616 33569",
  url: "https://harshil-malakar.vercel.app",
  socials: {
    linkedin: "https://www.linkedin.com/in/harshill7/",
    framer: "https://harshill.framer.website",
  },
} as const;

/** Header links. `aria` is the accessible name (starts with the visible
 *  label). Work jumps to the homepage work section; Contact to the footer. */
export const nav = [
  { href: "/#work", label: "Work", aria: "Work: selected case studies" },
  { href: "/about", label: "About", aria: "About me" },
  { href: "/resume", label: "Resume", aria: "Resume" },
  { href: "#contact", label: "Contact", aria: "Contact: email and LinkedIn" },
] as const;

/**
 * Truman case study: whether the partner bank is named and its card art
 * shown. Off until Harshil confirms it can stay public; while off, copy
 * says "a leading Indian bank" and screens use the "-generic" exports
 * (card art blurred, bank names replaced).
 * TODO(Harshil): confirm naming Kotak Mahindra and showing the cards is OK, then set to true.
 */
export const SHOW_BANK_NAME = false;
export const BANK_NAME = "Kotak Mahindra";

/** Toolkit, grouped by what each tool is used for. (Notion was in the old
 *  flat list; it isn't part of any group in the portfolio brief.) */
export const toolkitGroups = [
  {
    label: "Design",
    tools: ["Figma", "Spline", "Framer", "Adobe Creative Suite", "After Effects", "Premiere Pro"],
  },
  { label: "Build", tools: ["React", "Claude", "Remotion"] },
  { label: "AI and video", tools: ["ElevenLabs", "HeyGen", "Veo 3", "Freepik"] },
] as const;
