// Write the server-rendered home page and 404 page into dist/public, then remove the temporary SSR bundle.
// GitHub Pages shows 404.html for any address that does not exist.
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

const notFound = html
  .replace(placeholder, `<div id="root">${render("/404")}</div>`)
  .replace(/<title>[^<]*<\/title>/, "<title>Page not found | Anil BK</title>")
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />')
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace(/\s*<link rel="preload" as="image"[^>]*>/, "")
  .replace(/\s*<!-- Structured data[\s\S]*?<\/script>/, "");
fs.writeFileSync(path.join(root, "dist/public/404.html"), notFound);
fs.rmSync(serverDir, { recursive: true, force: true });
console.log("prerender: wrote static HTML for / and 404.html");
