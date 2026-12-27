# Personal website

A portfolio that looks like a resume PDF, built with [Astro](https://astro.build).

- **`/`** is the one-page resume, set like the PDF. Clicking an entry opens a side panel with more detail.
- **`/work`** lists everything: the resume entries plus projects, roles and skills that didn't fit on one page.
- **`/about`** introduces me and points to the work behind it.
- Each panel has its own link: `yoursite.com/#rag-support-bot` opens that entry directly.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run check    # type-check content and components
npm test         # build, then check the finished pages and PDF
npm run resume   # remake the site's PDF from the resume's .tex file
```

## Editing content

All content is in **`src/data/content.ts`**. The resume, the All work page, the About page (`about`) and every panel
are built from it.

| Field | What it does |
| --- | --- |
| `bullets` | Printed on the resume. An entry that isn't on the resume shows them in its panel instead. |
| `summary` | First paragraph of the panel, and its text on All work. |
| `sections` | Extra panel blocks: `bullets`, `text`, or a `todo` note to yourself. |
| `image` | `{ src: "/images/file.png", alt: "..." }`. Put the file in `public/images/`. |
| `skills` | Skill names to cross-link. They must match names in the `skills` list. |
| `resumeLink` | The link printed under a project's date on the resume. |
| `onResume: false` | On an entry: only shows on All work. |
| `listed: false` | On a skill: left out of the resume's Technical Skills list. |
| `draft: true` | Only shows in `npm run dev`. Use it for half-written entries. |

Things only visible in `npm run dev`, never on the live site: draft entries, `todo` notes, `imageTodo`
placeholders, and links without a `url`.

## When your resume changes

1. Run `npm run resume`. It reads the `.tex` file named by `RESUME_TEX` in `.env`, removes the phone number, and
   replaces `public/resume.pdf`. Your original isn't changed. It needs `tectonic`. To use another file:
   `npm run resume -- path/to/file.tex`.
2. Run `npm test`. If the resume page no longer matches the PDF, it shows where they differ.
3. Update `src/data/content.ts` to match, including the resume bullets quoted on About (`proudOf`).
4. Run `npm run dev` and compare the main page with the PDF side by side, including the space at the bottom. The tests
   compare the words, not the spacing. The gaps are set under "the sheet" in `src/styles/site.css`.

## Phone number check

Every commit is checked for phone numbers, including inside PDFs, and stopped if one is found. `npm install` turns the
check on.

## Deploying

`npm run build` produces a static `dist/` folder that any static host can serve. Vercel and Netlify detect Astro
automatically when you import the GitHub repo. For a custom domain, also set `site` in `astro.config.mjs`.

## Layout

```
src/data/content.ts      your content
src/lib/types.ts         what each field means
src/lib/content.ts       defaults, drafts, skill cross-links
src/pages/index.astro    resume (main page)
src/pages/about.astro    About
src/pages/work.astro     All work
src/components/          entry (on the resume, in a box), detail view, panel
src/scripts/             panel and the All work filters
src/styles/site.css      all styling
src/fonts/               Latin Modern, the resume PDF's typeface
scripts/update-resume.ts npm run resume
scripts/check-staged-phone.ts  phone number check before each commit
tests/site.test.ts       checks on the finished site
```
