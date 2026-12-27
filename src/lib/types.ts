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

export interface Stat {
  value: string;
  label: string;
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
  /** Bullets printed on the resume. Also shown in the panel under "What I did". */
  bullets?: string[];
  /** One or two sentences at the top of the panel and on All work cards. */
  summary: string;
  stats?: Stat[];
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
  /** What people call you; used on the About page. */
  preferredName: string;
  email: string;
  /** `name` is the short label in the site header; `label` is printed on the resume. */
  links: { name: string; label: string; url: string }[];
  /** File in /public served by the "Download PDF" button. */
  resumePdf: string;
  /** Shown in the browser tab and search results. */
  description: string;
}

/** A block of About page text. `todo` is a note to yourself, shown only in `npm run dev`. */
export interface TextBlock {
  title: string;
  text?: string;
  todo?: string;
}

export interface About {
  greeting: string;
  /** One or two short paragraphs under the greeting. */
  intro: string[];
  photo?: Image;
  /** Short "right now" facts. `open` is an entry or skill id; clicking opens its panel. */
  now: { label: string; text: string; open?: string }[];
  /** What you're working toward. */
  aspirations: TextBlock[];
  /** Things about you outside the resume. */
  facts: TextBlock[];
  /** Entry ids to feature as "things I'm proud of". Each shows its first stat. */
  featured: string[];
}
