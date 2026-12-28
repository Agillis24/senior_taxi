import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { PAGES, renderHead } from "./seo";

// Spouští se jen při buildu, viz scripts/copy-routes.mjs.
export function render(path: string) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
}
