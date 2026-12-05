// Inject the server-rendered page into dist/public/index.html, then remove the temporary SSR bundle.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const serverDir = path.join(root, "dist/server");
const htmlFile = path.join(root, "dist/public/index.html");
const placeholder = '<div id="root"></div>';

const { render } = await import(pathToFileURL(path.join(serverDir, "entry-server.js")).href);
const html = fs.readFileSync(htmlFile, "utf8");
if (!html.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in ${htmlFile}`);
}
fs.writeFileSync(htmlFile, html.replace(placeholder, `<div id="root">${render("/")}</div>`));
fs.rmSync(serverDir, { recursive: true, force: true });
console.log("prerender: wrote static HTML for /");
