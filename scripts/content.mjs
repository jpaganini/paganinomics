import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const collections = [
  "research",
  "publications",
  "software",
  "teaching",
  "communication",
  "recommendations",
];
export function assert(condition, message) {
  if (!condition) throw new Error(message);
}
function text(value, field) {
  assert(
    typeof value === "string" && value.trim().length > 0,
    `${field} must be a non-empty string`,
  );
}
function optionalText(value, field) {
  if (value !== undefined)
    assert(typeof value === "string", `${field} must be a string`);
}
export function validateUrl(value, field = "URL") {
  text(value, field);
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${field} must be an absolute http(s) URL`);
  }
  assert(
    ["https:", "http:"].includes(url.protocol),
    `${field} must use http or https`,
  );
  assert(
    !url.username && !url.password,
    `${field} must not contain credentials`,
  );
}
function links(items, field) {
  if (items === undefined) return;
  assert(Array.isArray(items), `${field} must be an array`);
  for (const [i, item] of items.entries()) {
    text(item.label, `${field}[${i}].label`);
    validateUrl(item.url, `${field}[${i}].url`);
    if (item.icon !== undefined)
      assert(
        ["paper", "code", "video"].includes(item.icon),
        `${field}[${i}].icon is unsupported`,
      );
  }
}
export function validateCollection(name, items) {
  assert(collections.includes(name), "Unknown content collection");
  assert(Array.isArray(items), `${name} must be an array`);
  const ids = new Set();
  for (const [index, item] of items.entries()) {
    const field = `${name}[${index}]`;
    assert(item && typeof item === "object", `${field} must be an object`);
    text(item.id, `${field}.id`);
    assert(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id),
      `${field}.id must be a lowercase hyphenated slug`,
    );
    assert(!ids.has(item.id), `${field}.id duplicates ${item.id}`);
    ids.add(item.id);
    if (item.featured !== undefined)
      assert(
        typeof item.featured === "boolean",
        `${field}.featured must be a boolean`,
      );
    if (name === "recommendations") {
      for (const key of [
        "quote",
        "name",
        "role",
        "affiliation",
        "relationship",
      ])
        text(item[key], `${field}.${key}`);
      assert(
        typeof item.approved === "boolean",
        `${field}.approved must be a boolean`,
      );
    } else {
      text(item.title, `${field}.title`);
      links(item.links, `${field}.links`);
      if (name === "publications") {
        optionalText(item.summary, `${field}.summary`);
        optionalText(item.authorNote, `${field}.authorNote`);
        optionalText(item.note, `${field}.note`);
        optionalText(item.videoUrl, `${field}.videoUrl`);
        if (item.videoUrl) {
          validateUrl(item.videoUrl, `${field}.videoUrl`);
          const video = new URL(item.videoUrl);
          assert(
            video.protocol === "https:" &&
              ["youtube.com", "www.youtube.com", "youtu.be"].includes(
                video.hostname,
              ),
            `${field}.videoUrl must be an HTTPS YouTube URL`,
          );
          assert(
            video.hostname === "youtu.be"
              ? /^\/[A-Za-z0-9_-]{11}$/.test(video.pathname)
              : video.pathname === "/watch" &&
                  /^[A-Za-z0-9_-]{11}$/.test(video.searchParams.get("v") ?? ""),
            `${field}.videoUrl must identify a YouTube video`,
          );
        }
        text(item.authors, `${field}.authors`);
        text(item.venue, `${field}.venue`);
        assert(
          ["preprint", "published"].includes(item.status),
          `${field}.status must be published or preprint`,
        );
        assert(
          Number.isInteger(item.year) && item.year >= 1800 && item.year <= 2200,
          `${field}.year must be a valid year`,
        );
      } else {
        text(item.description, `${field}.description`);
        optionalText(item.role, `${field}.role`);
        optionalText(item.logo, `${field}.logo`);
        if (item.logo)
          assert(
            /^\/images\/[a-z0-9-]+\.(png|jpe?g|webp|svg)$/.test(item.logo),
            `${field}.logo must be a local image path`,
          );
        if (item.year !== undefined)
          assert(
            Number.isInteger(item.year) &&
              item.year >= 1800 &&
              item.year <= 2200,
            `${field}.year must be a valid year`,
          );
      }
    }
  }
}
export function validatePost(data, filename) {
  const field = `blog/${filename}`;
  assert(
    /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(filename),
    `${field} must use a lowercase hyphenated filename`,
  );
  text(data.title, `${field}.title`);
  text(data.description, `${field}.description`);
  assert(
    typeof data.date === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(data.date) &&
      !Number.isNaN(Date.parse(data.date)) &&
      new Date(data.date).toISOString().slice(0, 10) === data.date,
    `${field}.date must be a quoted valid YYYY-MM-DD date`,
  );
  assert(
    typeof data.draft === "boolean",
    `${field}.draft must be true or false`,
  );
  if (data.tags !== undefined)
    assert(
      Array.isArray(data.tags) &&
        data.tags.every((t) => typeof t === "string" && t.trim()),
      `${field}.tags must be an array of non-empty strings`,
    );
}
export async function validateContent(root) {
  const profile = JSON.parse(
    await fs.readFile(path.join(root, "content/profile.json"), "utf8"),
  );
  for (const key of ["name", "initials", "discipline", "introduction", "bio"])
    text(profile[key], `profile.${key}`);
  for (const key of ["role", "affiliation", "portrait", "cv", "email"])
    optionalText(profile[key], `profile.${key}`);
  if (profile.email)
    assert(
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email),
      "profile.email must be a valid email address",
    );
  links(profile.links, "profile.links");
  for (const key of ["background", "skills", "awards"])
    if (profile[key] !== undefined) {
      assert(Array.isArray(profile[key]), `profile.${key} must be an array`);
      for (const item of profile[key]) {
        text(item.title, `profile.${key}.title`);
        text(item.detail, `profile.${key}.detail`);
      }
    }
  for (const key of ["portrait", "cv"])
    if (profile[key]) {
      const value = profile[key];
      assert(
        value.startsWith("/") &&
          !value.startsWith("//") &&
          !value.includes("..") &&
          !/[?#\\]/.test(value),
        `profile.${key} must be an absolute path inside public/`,
      );
      assert(
        key === "cv"
          ? /\.pdf$/i.test(value)
          : /\.(png|jpe?g|webp|avif)$/i.test(value),
        `profile.${key} has an unsupported file extension`,
      );
      await fs.access(path.join(root, "public", value.slice(1)));
    }
  for (const name of collections) {
    const items = JSON.parse(
      await fs.readFile(path.join(root, "content", `${name}.json`), "utf8"),
    );
    for (const item of items)
      if (item.logo)
        await fs.access(path.join(root, "public", item.logo.slice(1)));
    validateCollection(
      name,
      JSON.parse(
        await fs.readFile(path.join(root, "content", `${name}.json`), "utf8"),
      ),
    );
  }
  const directory = path.join(root, "content/blog");
  let published = 0;
  for (const name of await fs.readdir(directory))
    if (name.endsWith(".md")) {
      const { data } = matter(
        await fs.readFile(path.join(directory, name), "utf8"),
      );
      validatePost(data, name);
      if (data.draft === false) published++;
    }
  return { published };
}
