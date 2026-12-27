/** Runs before each commit: stops it if a staged file, PDFs included, contains a phone number. */
import { execFileSync } from "node:child_process";
import { extractText, getDocumentProxy } from "unpdf";
import { PHONE } from "./phone.ts";

const git = (...args: string[]) => execFileSync("git", args, { maxBuffer: 100 * 1024 * 1024 });

const files = git("diff", "--cached", "--name-only", "--diff-filter=d", "-z").toString().split("\0").filter(Boolean);
const found: string[] = [];
for (const file of files) {
  if (file === "package-lock.json") continue; // generated, and full of long numbers
  const staged = git("show", `:${file}`);
  const text = file.toLowerCase().endsWith(".pdf")
    ? (await extractText(await getDocumentProxy(new Uint8Array(staged)), { mergePages: true })).text
    : staged.toString();
  if (new RegExp(PHONE).test(text)) found.push(file);
}

if (found.length > 0) {
  console.error(`Commit stopped: there's a phone number in ${found.join(", ")}.\nRemove it, then commit again.`);
  process.exitCode = 1;
}
