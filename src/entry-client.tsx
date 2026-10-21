import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Page, routeFor } from "./site";
import "../index.css";

const route = routeFor(window.location.pathname);
const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <Page route={route} />
  </React.StrictMode>
);

// Built pages are prerendered (see scripts/prerender.mjs) and only need hydrating;
// the dev server serves the bare template, so render from scratch there.
if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  document.title = route.title;
  createRoot(root).render(app);
}
