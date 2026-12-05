// Server entry used only at build time to prerender the page into static HTML
// (see scripts/prerender.mjs), so search engines get the full content without running JS.
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";

export function render(url = "/") {
  return renderToString(
    <Router ssrPath={url}>
      <App />
    </Router>
  );
}
