import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { tools } from "./src/data/tools.ts";

// Run after npm run build with Node 22.18+ to check the HTML before hydration.
test("the exported homepage includes the heading and every directory link", () => {
  const html = readFileSync(new URL("./dist/index.html", import.meta.url), "utf8")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.match(html, /<h1\b[^>]*>LUKSO Ecosystem Tools<\/h1>/);
  const links = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)]
    .map(([, href]) => href.replaceAll("&amp;", "&"));
  for (const tool of tools) {
    assert.ok(links.includes(tool.url), tool.name);
  }
});
