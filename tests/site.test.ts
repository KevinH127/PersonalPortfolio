/**
 * Checks the finished site in dist/: the pages and PDF a visitor gets.
 * `npm test` builds first, then runs these.
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { parse } from "node-html-parser";
import { extractText, getDocumentProxy } from "unpdf";
import { PHONE as PHONE_PATTERN } from "../scripts/phone.ts";

const DIST = join(import.meta.dirname, "..", "dist");
const PDF = join(DIST, "resume.pdf");
const PHONE = new RegExp(PHONE_PATTERN);

const htmlFiles = readdirSync(DIST, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html"));
const read = (file: string) => readFileSync(join(DIST, file), "utf8");

/** Words only: drops bullets, "|" and commas, which the page draws with CSS or separate buttons. */
const words = (text: string) => text.replace(/[•|,]/g, " ").replace(/’/g, "'").split(/\s+/).filter(Boolean);

async function pdfText() {
  assert.ok(existsSync(PDF), "resume.pdf is missing: run `npm run resume`");
  const pdf = await getDocumentProxy(new Uint8Array(readFileSync(PDF)));
  return (await extractText(pdf, { mergePages: true })).text;
}

test("the PDF is Kevin's resume and has no phone number", async () => {
  const text = await pdfText();
  assert.match(text, /QiYing Huang/);
  assert.doesNotMatch(text, PHONE);
});

test("no page shows a phone number", () => {
  for (const file of htmlFiles) assert.doesNotMatch(read(file), PHONE, file);
});

test("the resume is the main page, with All work and About beside it", () => {
  const home = parse(read("index.html"));
  assert.ok(home.querySelector("article.sheet"), "/ should show the resume");
  assert.deepEqual(
    home.querySelectorAll("header nav a").map((a) => [a.text, a.getAttribute("href")]),
    [["Resume", "/"], ["All work", "/work"], ["About", "/about"]],
  );
  assert.equal(home.querySelector("header .brand")?.text, "QiYing Kevin Huang");
});

test("the old /resume address sends visitors to the main page", () => {
  assert.match(read("resume/index.html"), /http-equiv="refresh" content="0;\s*url=\/"/);
});

test("every internal link leads somewhere", () => {
  for (const file of htmlFiles)
    for (const a of parse(read(file)).querySelectorAll('a[href^="/"]')) {
      const href = a.getAttribute("href")!;
      const [path, id] = href.split("#");
      const target = [path, join(path, "index.html")].find((p) => statSync(join(DIST, p), { throwIfNoEntry: false })?.isFile());
      assert.ok(target, `${file} links to ${href}, which doesn't exist`);
      assert.doesNotMatch(path, /^\/resume\/?$/, `${file} still links to the old address`);
      if (id) assert.ok(parse(read(target)).querySelector(`[id="${id}"], [id="detail-${id}"]`), `${file}: ${href} opens nothing`);
    }
});

test("the resume page says exactly what the PDF says, in the same order", async () => {
  const sheet = parse(read("index.html")).querySelector("article.sheet")!;
  sheet.querySelectorAll('[aria-hidden="true"]').forEach((el) => el.remove());
  // A space before every tag keeps side-by-side items from running together.
  const page = words(parse(sheet.innerHTML.replace(/</g, " <")).text);
  const pdf = words(await pdfText());

  const at = pdf.findIndex((w, i) => w !== page[i]);
  const differs = at === -1 ? pdf.length : at;
  const near = (list: string[]) => list.slice(Math.max(0, differs - 5), differs + 10).join(" ");
  assert.ok(
    at === -1 && page.length === pdf.length,
    `The resume page and PDF differ.\n  PDF:  ... ${near(pdf)} ...\n  Page: ... ${near(page)} ...\n` +
      "Edit src/data/content.ts, or run `npm run resume` if the PDF is the old one.",
  );
});

test("no unfinished notes or placeholders are published", () => {
  for (const file of htmlFiles)
    assert.doesNotMatch(read(file), /todo-box|media-todo|link-todo|is-todo|\bTODO\b|Draft · dev only|Coming soon|Add a photo/, file);
});

test("everything clickable has a panel to open", () => {
  for (const file of htmlFiles) {
    const page = parse(read(file));
    for (const el of page.querySelectorAll("[data-open]")) {
      const id = el.getAttribute("data-open");
      assert.ok(page.querySelector(`template[id="detail-${id}"]`), `${file}: nothing opens for "${id}"`);
    }
  }
});

test("work that left the resume is on All work only, and labels tell the truth", async () => {
  const work = parse(read("work/index.html"));
  const extras = work.querySelectorAll('[data-onresume="false"]').map((el) => el.querySelector(".wc-title, b")!.text);
  assert.ok(extras.includes("Database Developer Assistant"));
  assert.ok(extras.includes("MongoDB"));

  const plain = (s: string) => ` ${s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
  const resume = plain(await pdfText());
  for (const el of work.querySelectorAll("[data-onresume]")) {
    const name = el.querySelector(".wc-title, b")!.text;
    const label = el.getAttribute("data-onresume") === "true";
    assert.equal(label, resume.includes(plain(name)), `"${name}" is labelled ${label ? "on" : "not on"} the resume, which is wrong`);
  }
});
