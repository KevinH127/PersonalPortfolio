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

const visibleText = (html: string) => parse(html.replace(/</g, " <")).text.replace(/\s+/g, " ").trim();

test("every page has the top bar: Kevin's full name and the three pages, with the current one marked", () => {
  const pages = { "index.html": "Resume", "work/index.html": "All work", "about/index.html": "About" };
  for (const [file, current] of Object.entries(pages)) {
    const bar = parse(read(file)).querySelector("header")!;
    assert.deepEqual(
      bar.querySelectorAll("a").map((a) => [a.text, a.getAttribute("href")]),
      [["QiYing Kevin Huang", "/"], ["Resume", "/"], ["All work", "/work"], ["About", "/about"]],
    );
    assert.deepEqual(bar.querySelectorAll('[aria-current="page"]').map((a) => a.text), [current]);
  }
});

test("the main page is only the top bar, the resume and a PDF link", () => {
  const body = parse(read("index.html")).querySelector("body")!;
  assert.equal(body.querySelector('a[href="/resume.pdf"]')?.text, "Download PDF");
  body.querySelectorAll("header, article.sheet, template, dialog, script").forEach((el) => el.remove());
  assert.equal(visibleText(body.innerHTML), "Download PDF");
  assert.equal(body.querySelectorAll("img, svg, button").length, 0);
});

test("All work's filters count what they show", () => {
  const work = parse(read("work/index.html"));
  const count = (within: string) => work.querySelectorAll(`${within} [data-item]`).length;
  const filters = work.querySelectorAll("button[data-filter]");
  assert.deepEqual(
    filters.map((f) => f.text.trim()),
    [
      `All (${count("main")})`,
      ...work.querySelectorAll("section").map((s) => `${s.querySelector("h2")!.text} (${s.querySelectorAll("[data-item]").length})`),
    ],
  );
  assert.ok(filters.slice(1).every((f) => !f.text.includes("(0)")));
});

test("About introduces Kevin, and its entries open", () => {
  const main = parse(read("about/index.html")).querySelector("main")!;
  assert.equal(main.querySelector("h1")?.text, "Hi, I'm Kevin.");
  const opens = new Set(main.querySelectorAll("[data-open]").map((el) => el.getAttribute("data-open")));
  assert.deepEqual([...opens].sort(), ["claude-tutor", "rag-support-bot", "ubineer-anomaly", "ubineer-extraction", "york"]);
  for (const el of main.querySelectorAll("[data-open]")) assert.ok(el.querySelector("button"));
});

test("the lines about work I'm proud of are still on the resume", () => {
  const section = parse(read("about/index.html")).querySelectorAll("section").find((s) => s.querySelector("h2")!.text === "Work I'm proud of")!;
  const bullets = parse(read("index.html")).querySelectorAll("article.sheet li").map((li) => li.text.trim());
  const lines = section.querySelectorAll("[data-open]").map((el) => el.querySelectorAll("p").at(-1)!.text.trim());
  assert.ok(lines.length > 0);
  for (const line of lines) assert.ok(bullets.includes(line), `About says "${line}", which isn't a resume bullet any more`);
});

test("every resume entry opens from the keyboard, and skills are plain text", () => {
  const sheet = parse(read("index.html")).querySelector("article.sheet")!;
  const opens = sheet.querySelectorAll("[data-open]");
  assert.deepEqual(
    opens.map((el) => el.getAttribute("data-open")),
    ["york", "ubineer-anomaly", "ubineer-extraction", "claude-tutor", "rag-support-bot", "stocks-predictor"],
  );
  for (const el of opens) assert.ok(el.querySelector("button"), `${el.getAttribute("data-open")} has no button`);
});

test("details don't repeat the resume's bullets", () => {
  const page = parse(read("index.html"));
  const bullets = page.querySelectorAll("article.sheet li").map((li) => li.text.trim());
  assert.ok(bullets.length > 0);
  for (const t of page.querySelectorAll("template"))
    for (const bullet of bullets) assert.ok(!t.text.includes(bullet), `${t.id} repeats "${bullet}"`);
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
    assert.doesNotMatch(read(file), /To do:|Image to add|photo goes here|\bTODO\b|\(draft\)/, file);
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
  const extras = work.querySelectorAll('[data-onresume="false"]').map((el) => el.querySelector("button")!.text);
  assert.ok(extras.includes("Database Developer Assistant"));
  assert.ok(extras.includes("MongoDB"));

  const plain = (s: string) => ` ${s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
  const resume = plain(await pdfText());
  for (const el of work.querySelectorAll("[data-onresume]")) {
    const name = el.querySelector("button")!.text;
    const label = el.getAttribute("data-onresume") === "true";
    assert.equal(label, resume.includes(plain(name)), `"${name}" is labelled ${label ? "on" : "not on"} the resume, which is wrong`);
  }
});
