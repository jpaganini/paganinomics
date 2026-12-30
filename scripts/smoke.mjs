import assert from "node:assert/strict";
const origin = process.env.SMOKE_URL || "http://127.0.0.1:3000";
const routes = [
  "/",
  "/research",
  "/publications",
  "/software",
  "/teaching",
  "/science-communication",
  "/recommendations",
  "/blog",
];
for (const route of routes) {
  const response = await fetch(`${origin}${route}`);
  assert.equal(response.status, 200, route);
  const html = await response.text();
  assert.match(html, /<h1[ >]/, route);
  assert.match(html, /Skip to content/, route);
  assert(
    !html.includes('href="/blog/welcome-draft"'),
    `Draft leaked at ${route}`,
  );
  console.log(`OK ${route}`);
}
for (const route of ["/this-page-does-not-exist", "/blog/welcome-draft"]) {
  const response = await fetch(`${origin}${route}`);
  assert.equal(response.status, 404, route);
  console.log(`OK 404 ${route}`);
}
const robots = await (await fetch(`${origin}/robots.txt`)).text();
assert.match(
  robots,
  /Disallow: \//,
  "Unpublished site must discourage indexing",
);
const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
assert(!sitemap.includes("welcome-draft"), "Draft leaked into sitemap");
console.log(
  "Route, draft exclusion, and pre-launch indexing smoke checks passed.",
);
