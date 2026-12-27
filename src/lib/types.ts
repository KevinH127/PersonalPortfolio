/** A link shown on a detail panel. Leave `url` out until you have one; it only shows in dev as a reminder. */
export interface Link {
  label: string;
  url?: string;
}

/**
 * One block of text on a detail panel.
 * Use `bullets` or `text` for real content. `todo` is a note to yourself: it shows as a dashed box
 * in `npm run dev` and is hidden on the live site.
 */
export interface DetailSection {
  heading: string;
  bullets?: string[];
  text?: string;
  todo?: string;
}

export interface Image {
  /** Path under /public, e.g. "/images/rag-bot.png" */
  src: string;
  alt: string;
}

/**
 * One entry: an education, a job, a project, a certification...
 * Text in `bullets` may use **double asterisks** for bold, like the PDF.
 */
export interface Entry {
  /** Used in the URL hash (yoursite.com/#rag-support-bot), so keep it short and unique. */
  id: string;
  title: string;
  /** Company, degree, or (for projects) the tech stack line. */
  subtitle: string;
  dates: string;
  location?: string;
  /** false = only on the All work page. Defaults to true. */
  onResume?: boolean;
  /** true = only visible in `npm run dev`. Use for half-written entries. */
  draft?: boolean;
  /** Overrides the label shown above the title in the panel, e.g. "Award". */
  kind?: string;
  /** Link printed on the right under the dates, as in the PDF. Projects only. */
  resumeLink?: { label: string; url: string };
  /** Bullets printed on the resume. An entry that isn't on the resume shows them in its panel instead. */
  bullets?: string[];
  /** One or two sentences at the top of the panel and under the entry on All work. */
  summary: string;
  image?: Image;
  /** Describes the image you plan to add. Shown as a placeholder in dev only. */
  imageTodo?: string;
  sections?: DetailSection[];
  links?: Link[];
  /** Skill names (must match names in `skills`) to cross-link. */
  skills?: string[];
}

export interface Skill {
  name: string;
  /** Text on the resume if different from `name`, e.g. "Google Cloud Platform (GCP)". */
  label?: string;
  /** false = left out of the resume's Technical Skills list. Defaults to true. */
  listed?: boolean;
  /** A few lines for the skill's panel. */
  note?: string;
}

export interface SkillGroup {
  name: string;
  skills: (string | Skill)[];
}

export interface Profile {
  /** Name printed on the resume page, matching the PDF. */
  name: string;
  /** Name in the site header, page titles and About page. */
  displayName: string;
  email: string;
  /** `name` is the short label in the site header; `label` is printed on the resume. */
  links: { name: string; label: string; url: string }[];
  /** File in /public served by the "Download PDF" button. */
  resumePdf: string;
  /** Shown in the browser tab and search results. */
  description: string;
}

export interface About {
  paragraphs: string[];
  photo?: Image;
}
