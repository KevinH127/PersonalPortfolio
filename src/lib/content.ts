/**
 * Turns the raw data in src/data/content.ts into what the pages render:
 * fills defaults, drops drafts on the live site, and cross-links skills with the entries that use them.
 */
import * as data from "../data/content";
import type { Entry, Skill, TextBlock } from "./types";

/** True in `npm run dev`: drafts, todo notes and image placeholders are shown. */
export const DEV = import.meta.env.DEV;

export type SectionKey = "education" | "experience" | "projects" | "other";
export type Layout = "edu" | "exp" | "prj";

export interface Item extends Entry {
  kind: string;
  section: SectionKey;
  onResume: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  label: string;
  group: string;
  /** Printed in the resume's Technical Skills list. */
  listed: boolean;
  /** Printed anywhere on the resume, including inside an entry. Decides the "Not on resume" label. */
  onResume: boolean;
  note?: string;
  usedIn: Item[];
}

export interface Section {
  key: SectionKey;
  label: string;
  layout: Layout;
  items: Item[];
}

const visible = (e: Entry) => DEV || !e.draft;

function build(list: Entry[], section: SectionKey, kind: string): Item[] {
  return list.filter(visible).map((e) => ({ ...e, kind: e.kind ?? kind, section, onResume: e.onResume ?? true }));
}

export const profile = data.profile;
/** Name the resume PDF gets when a visitor downloads it. */
export const pdfName = profile.name.replace(/\s+/g, "") + "-Resume.pdf";

export const sections: Section[] = [
  { key: "education", label: "Education", layout: "edu", items: build(data.education, "education", "Education") },
  { key: "experience", label: "Experience", layout: "exp", items: build(data.experience, "experience", "Experience") },
  { key: "projects", label: "Projects", layout: "prj", items: build(data.projects, "projects", "Project") },
  { key: "other", label: "Certifications & Awards", layout: "exp", items: build(data.other, "other", "Other") },
];

export const getSection = (key: SectionKey) => sections.find((s) => s.key === key)!;
export const allItems: Item[] = sections.flatMap((s) => s.items);

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const skillId = (name: string) => `skill-${slugify(name)}`;

/** Lowercase words with a space on both sides, so "RAG" doesn't match inside "average". */
const plain = (s: string) => ` ${s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
const resumeText = plain(
  allItems
    .filter((i) => i.onResume)
    .flatMap((i) => [i.title, i.subtitle, ...(i.bullets ?? [])])
    .join(" "),
);

const normalize = (s: string | Skill, group: string): SkillItem => {
  const skill: Skill = typeof s === "string" ? { name: s } : s;
  const listed = skill.listed ?? true;
  return {
    id: skillId(skill.name),
    name: skill.name,
    label: skill.label ?? skill.name,
    group,
    listed,
    onResume: listed || resumeText.includes(plain(skill.name)),
    note: skill.note,
    usedIn: allItems.filter((i) => i.skills?.includes(skill.name)),
  };
};

export const skillGroups = data.skills.map((g) => ({
  name: g.name,
  skills: g.skills.map((s) => normalize(s, g.name)),
}));
export const allSkills: SkillItem[] = skillGroups.flatMap((g) => g.skills);
const skillNames = new Set(allSkills.map((s) => s.name));
export const isSkill = (name: string) => skillNames.has(name);

/* Catch typos early: duplicate ids break the panel links, unknown skill names don't cross-link. */
{
  const seen = new Set<string>();
  for (const id of [...allItems.map((i) => i.id), ...allSkills.map((s) => s.id)]) {
    if (seen.has(id)) throw new Error(`content.ts: duplicate id "${id}"`);
    seen.add(id);
  }
  for (const i of allItems)
    for (const n of i.skills ?? [])
      if (!skillNames.has(n)) console.warn(`content.ts: "${i.id}" lists skill "${n}", which isn't in the skills list.`);
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Escapes text and turns **bold** into <b>bold</b>. */
export const richText = (s: string) => escapeHtml(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

/* ---------- about page ---------- */
const keepBlock = (b: TextBlock) => Boolean(b.text || (DEV && b.todo));
const knownIds = new Set([...allItems.map((i) => i.id), ...allSkills.map((s) => s.id)]);
for (const id of [...data.about.featured, ...data.about.now.flatMap((n) => (n.open ? [n.open] : []))])
  if (!knownIds.has(id)) console.warn(`content.ts: about links to "${id}", which isn't an entry or skill id.`);

export const about = {
  ...data.about,
  aspirations: data.about.aspirations.filter(keepBlock),
  facts: data.about.facts.filter(keepBlock),
  featured: data.about.featured.flatMap((id) => allItems.filter((i) => i.id === id)),
};
