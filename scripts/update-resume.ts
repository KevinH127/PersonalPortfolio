/**
 * `npm run resume`: makes public/resume.pdf from your resume's .tex file, without the phone number.
 * The original is only read. If anything goes wrong, the PDF already on the site is kept.
 *
 * Reads the file named by RESUME_TEX in .env (which git ignores), or: npm run resume -- path/to/file.tex
 */
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { extractText, getDocumentProxy } from "unpdf";
import { PHONE } from "./phone.ts";

const ROOT = resolve(import.meta.dirname, "..");
const OUTPUT = join(ROOT, "public/resume.pdf");

async function makePdf(texPath: string, workDir: string): Promise<string> {
  if (!existsSync(texPath)) throw new Error(`Can't find the resume at ${texPath}`);

  // The number and the "|" next to it, wherever it sits in the contact line.
  const tex = readFileSync(texPath, "utf8").replace(new RegExp(String.raw`${PHONE}\s*\|\s*|\s*\|\s*${PHONE}`, "g"), "");
  const texCopy = join(workDir, "resume.tex");
  writeFileSync(texCopy, tex);

  const run = spawnSync("tectonic", ["--outdir", workDir, texCopy], { encoding: "utf8" });
  if (run.error) throw new Error(`Couldn't run tectonic (install it with: brew install tectonic). ${run.error.message}`);
  if (run.status !== 0) throw new Error(`The resume didn't compile:\n${run.stderr}`);

  const pdfPath = join(workDir, "resume.pdf");
  const pdf = await getDocumentProxy(new Uint8Array(readFileSync(pdfPath)));
  const { text } = await extractText(pdf, { mergePages: true });
  if (new RegExp(PHONE).test(text)) throw new Error("The new PDF still contains a phone number.");
  return pdfPath;
}

const workDir = mkdtempSync(join(tmpdir(), "resume-"));
try {
  const source = process.argv[2] ?? process.env.RESUME_TEX;
  if (!source) throw new Error("Set RESUME_TEX in .env to the path of your resume's .tex file.");
  const texPath = resolve(ROOT, source);
  copyFileSync(await makePdf(texPath, workDir), OUTPUT);
  console.log(`Updated public/resume.pdf from ${texPath}\nNow run \`npm test\` to check the resume page still matches it.`);
} catch (error) {
  console.error(`${(error as Error).message}\nThe resume PDF on the site was not changed.`);
  process.exitCode = 1;
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
