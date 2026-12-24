// Print resume/resume.html to client/public/anil-bk-resume.pdf with a local Chrome.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "client/public/anil-bk-resume.pdf");
const chrome = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find(p => p && fs.existsSync(p));
if (!chrome) throw new Error("Chrome not found: set CHROME_PATH to its executable");

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "resume-pdf-"));
const tmp = path.join(dir, "resume.pdf");
spawnSync(
  chrome,
  ["--headless=new", "--no-first-run", `--user-data-dir=${dir}`, "--no-pdf-header-footer", `--print-to-pdf=${tmp}`, pathToFileURL(path.join(root, "resume/resume.html")).href],
  { stdio: "ignore", timeout: 30000 }
);
const ok = fs.existsSync(tmp) && fs.statSync(tmp).size > 0;
if (ok) fs.copyFileSync(tmp, out);
fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
if (!ok) throw new Error("Chrome did not produce a PDF");
console.log(`resume: wrote ${path.relative(root, out)}`);
