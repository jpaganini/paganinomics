import test from "node:test";
import assert from "node:assert/strict";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import {
  validateCollection,
  validatePost,
  validateUrl,
  validateContent,
} from "../scripts/content.mjs";
const publication = {
  id: "a-paper",
  title: "A paper",
  authors: "A. Researcher",
  year: 2026,
  venue: "A journal",
  status: "published",
  links: [{ label: "Article", url: "https://example.org/paper" }],
};
const post = {
  title: "A note",
  description: "A test description",
  date: "2026-12-30",
  draft: true,
  tags: ["Notes"],
};
test("real content validates", async () => {
  const result = await validateContent(process.cwd());
  assert.equal(typeof result.published, "number");
});
test("valid publications and links are accepted", () =>
  validateCollection("publications", [publication]));
test("duplicate IDs fail with context", () =>
  assert.throws(
    () => validateCollection("publications", [publication, publication]),
    /duplicates/,
  ));
test("publication metadata is required", () =>
  assert.throws(
    () => validateCollection("publications", [{ ...publication, authors: "" }]),
    /authors/,
  ));
test("preprints remain distinct from published work", () => {
  validateCollection("publications", [{ ...publication, status: "preprint" }]);
  assert.throws(
    () =>
      validateCollection("publications", [
        { ...publication, status: "pending" },
      ]),
    /status/,
  );
});
test("unsafe links are rejected", () => {
  for (const value of [
    "javascript:alert(1)",
    "data:text/html,test",
    "/relative",
    "https://user:password@example.org",
  ])
    assert.throws(() => validateUrl(value));
});
test("recommendations require explicit approval state and attribution", () => {
  const r = {
    id: "a-quote",
    quote: "A supplied quote",
    name: "A colleague",
    role: "Researcher",
    affiliation: "University",
    relationship: "Collaborator",
    approved: false,
  };
  validateCollection("recommendations", [r]);
  assert.throws(
    () =>
      validateCollection("recommendations", [{ ...r, approved: undefined }]),
    /approved/,
  );
  assert.throws(
    () => validateCollection("recommendations", [{ ...r, name: "" }]),
    /name/,
  );
});
test("blog requires explicit draft state", () => {
  validatePost(post, "a-note.md");
  assert.throws(
    () => validatePost({ ...post, draft: undefined }, "a-note.md"),
    /draft/,
  );
});
test("invalid calendar dates and unsafe slugs fail", () => {
  assert.throws(
    () => validatePost({ ...post, date: "2026-02-31" }, "a-note.md"),
    /date/,
  );
  assert.throws(() => validatePost(post, "../a-note.md"), /filename/);
});
test("Markdown supports tables and code but drops unsafe HTML and link protocols", async () => {
  const output = String(
    await remark()
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeSanitize)
      .use(rehypeStringify)
      .process(
        "## Heading\n\n<script>alert(1)</script>\n\n[bad](javascript:alert(1))\n\n| A | B |\n| - | - |\n| 1 | 2 |\n\n```python\nprint(1)\n```",
      ),
  );
  assert.match(output, /<h2>Heading/);
  assert.match(output, /<table>/);
  assert.match(output, /<pre><code/);
  assert(!output.includes("<script>"));
  assert(!output.includes('href="javascript:'));
});

test("publication video slots accept empty and real YouTube videos, reject unsafe or unrelated targets", () => {
  for (const videoUrl of [
    "",
    "https://youtu.be/-ZfMuRfHl_k",
    "https://www.youtube.com/watch?v=SXwsH4n4v4I",
  ])
    validateCollection("publications", [{ ...publication, videoUrl }]);
  for (const videoUrl of [
    "javascript:alert(1)",
    "https://youtube.com.evil.example/watch?v=SXwsH4n4v4I",
    "https://example.com",
    "https://www.youtube.com/",
    "https://youtu.be/missing",
    "http://youtu.be/-ZfMuRfHl_k",
  ])
    assert.throws(
      () => validateCollection("publications", [{ ...publication, videoUrl }]),
      /videoUrl/,
    );
});
test("software logos must stay within the local asset directory", () => {
  const item = { id: "tool", title: "Tool", description: "A tool" };
  validateCollection("software", [{ ...item, logo: "/images/tool.png" }]);
  for (const logo of [
    "https://example.com/logo.png",
    "/images/../secret.png",
    "/images/a.svg?x=1",
  ])
    assert.throws(
      () => validateCollection("software", [{ ...item, logo }]),
      /logo/,
    );
});
