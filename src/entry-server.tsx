import React from "react";
import { renderToString } from "react-dom/server";
import { Page, routeFor } from "./site";

export { routes, notFound, renderHead, SITE } from "./site";

export function render(path: string): string {
  return renderToString(
    <React.StrictMode>
      <Page route={routeFor(path)} />
    </React.StrictMode>,
  );
}
