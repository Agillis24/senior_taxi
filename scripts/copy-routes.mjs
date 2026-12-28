// Po buildu vytvoří pro každou stránku vlastní HTML s obsahem a správnou hlavičkou.
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

process.env.NODE_ENV = "production";

const distDir = path.resolve("dist");
const ssrDir = path.resolve("dist-ssr");
const ssrEntry = path.join(ssrDir, "entry-server.mjs");
const srcIndex = path.join(distDir, "index.html");

for (const file of [srcIndex, ssrEntry]) {
  if (!fs.existsSync(file)) {
    console.error(`Missing ${path.relative(".", file)}. Run "npm run build" first.`);
    process.exit(1);
  }
}

const { PAGES, render, renderHead } = await import(pathToFileURL(ssrEntry).href);

const HEAD = "<!--page-head-->";
const BODY = "<!--page-body-->";
const template = fs.readFileSync(srcIndex, "utf8");

for (const marker of [HEAD, BODY]) {
  if (!template.includes(marker)) {
    console.error(`index.html is missing the ${marker} placeholder.`);
    process.exit(1);
  }
}

for (const route of Object.keys(PAGES)) {
  const html = template
    .replace(HEAD, () => renderHead(route))
    .replace(BODY, () => render(route));

  if (route === "/") {
    fs.writeFileSync(srcIndex, html);
  } else {
    // /sluzby obslouží sluzby.html (bez přesměrování), /sluzby/ obslouží sluzby/index.html
    const name = route.slice(1);
    fs.mkdirSync(path.join(distDir, name), { recursive: true });
    fs.writeFileSync(path.join(distDir, `${name}.html`), html);
    fs.writeFileSync(path.join(distDir, name, "index.html"), html);
  }
  console.log(`✓ ${route}`);
}

fs.rmSync(ssrDir, { recursive: true });
