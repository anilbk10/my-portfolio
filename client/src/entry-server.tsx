// Build-time entry that prerenders the page to static HTML (see scripts/prerender.mjs)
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
