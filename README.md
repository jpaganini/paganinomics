# Julian Paganini — personal website

First iteration of an eight-section website: Welcome, Research, Publications, Software, Teaching, Science communication, Recommendations, and Blog. Next.js App Router + TypeScript, Markdown, typed JSON content, CSS Modules, npm. Source belongs in `/home/jpaganini/Personal_website`.

## Run locally

Use Node 24 (`nvm use` if nvm is installed), then:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. No credentials or external services are required locally. The initial site is a clearly marked working draft; real publications, projects, portrait, CV, and contact details have intentionally not been invented.

```sh
npm run check
npm run build
npm start
# In a second terminal, against the running unpublished site:
node scripts/smoke.mjs
```

## Update profile, CV, and images

Edit `content/profile.json`. Enter the confirmed role, affiliation, biography, and contact details. `links` accepts objects such as `{ "label": "ORCID", "url": "https://orcid.org/YOUR-ID" }`; replace example IDs with actual links. Blank email, portrait, and CV fields hide those elements. No contact email is inferred from GitHub or Git configuration.

Put a portrait in `public/images/portrait.jpg` and set `portrait` to `/images/portrait.jpg`. Use JPG, PNG, WebP, or AVIF. The abstract network remains when no portrait is supplied. Put the approved CV at `public/cv.pdf` and set `cv` to `/cv.pdf`. The build verifies supplied assets exist.

## Add research, software, teaching, or outreach

Edit the corresponding JSON array in `content/`. Science communication uses `communication.json`. An entry looks like:

```json
{
  "id": "project-slug",
  "title": "Actual project title",
  "description": "The scientific question, contribution, and useful result.",
  "role": "Your actual contribution",
  "year": 2026,
  "featured": true,
  "links": [{ "label": "Code", "url": "https://github.com/OWNER/REPOSITORY" }]
}
```

`id`, `title`, and `description` are required. role/year/featured/links are optional. IDs must be unique lowercase hyphenated slugs. Featured research/software titles are shown on the homepage. Empty collections receive intentional empty states.

## Add publications

Append actual records to `content/publications.json`:

```json
{
  "id": "paper-slug",
  "title": "Exact paper title",
  "authors": "Exact author list",
  "year": 2026,
  "venue": "Journal or preprint server",
  "status": "published",
  "links": [{ "label": "Article", "url": "https://doi.org/ACTUAL-DOI" }]
}
```

Use `preprint` or `published`. Required metadata is validated. The listing sorts newest year first, then title. The homepage shows the two most recent entries. Add Code and Data links when available. External links must be full http(s) URLs.

## Add recommendations

Use `content/recommendations.json`. Required fields: id, quote, name, role, affiliation, relationship, approved. Optional featured selects up to two homepage quotes.

```json
{
  "id": "colleague-slug",
  "quote": "Exact approved wording supplied by your colleague.",
  "name": "Colleague name",
  "role": "Role",
  "affiliation": "Affiliation",
  "relationship": "How you worked together",
  "approved": false,
  "featured": false
}
```

Set approved to true only after permission to publish the quote and attribution. Unapproved recommendations do not render. Do not store sensitive private correspondence in these files.

## Write blog posts

Add `content/blog/a-descriptive-slug.md`:

```markdown
---
title: Your actual title
description: A short description for listings and search previews.
date: "2026-12-30"
tags: [Research, Notes]
draft: true
---

## Your first heading

Write Markdown here. Tables, fenced code blocks, images, and links are supported.
```

Quote dates in YAML. Explicitly set draft to false to publish. Draft posts are excluded from homepage, listing, sitemap, and direct article routes. Raw HTML is not accepted; rendered Markdown is sanitized. Put approved post images in public/images and reference them as `/images/filename.jpg`. The supplied welcome-draft.md is an unpublished writing template.

## Git and GitHub

The website is tracked in https://github.com/jpaganini/paganinomics. This repository is currently public. Local `origin` points to `https://github.com/jpaganini/paganinomics.git`, and `main` tracks `origin/main`. The complete local commit history has been pushed.

For subsequent updates, create a feature branch, commit the changes, and push it for review:

```sh
git switch -c update-content
git add <changed-files>
git commit -m "Update website content"
git push -u origin update-content
```

Use the existing authenticated Git setup for pushes. Do not put access tokens in remote URLs, source files, command history, or documentation. Keep repository visibility unchanged unless explicitly requested.

## Vercel preview and launch

Current hosted working draft: https://personal-website-paganinomics.vercel.app (Vercel Authentication may require sign-in). Project personal-website belongs to Paganinomics. The first deployment was uploaded directly from local Git commit fe0a7af; GitHub-based automatic deployment is configured for jpaganini/paganinomics. Vercel assigned the first deployment to production by default, while the working-draft and noindex settings remain enabled.

The local folder is linked through ignored .vercel/project.json. SITE_URL falls back to the generated VERCEL_URL on hosted builds, so draft canonical and social URLs use the correct host. Set SITE_URL explicitly for the final public domain at launch.

The existing personal-website Vercel project is connected to jpaganini/paganinomics through the Vercel GitHub app, with access restricted to this repository. Pushes to main trigger production deployments at the existing website URLs; pushes to feature branches trigger preview deployments. Node 24, npm ci, and npm run build are configured. Keep the Git commit author linked to the Vercel account authorized to deploy. GitHub Actions runs the separate website checks; it is not configured as a required gate for Vercel deployment.

Environment variables:

| Variable       | Value                                                                                   |
| -------------- | --------------------------------------------------------------------------------------- |
| SITE_URL       | Final public HTTPS origin with no trailing slash, e.g. your assigned Vercel project URL |
| SITE_PUBLISHED | false for the first working draft; true after reviewing content for launch              |

The draft banner disappears and indexing becomes enabled only with SITE_PUBLISHED=true and SITE_URL set, except previews always stay noindex. Until launch, robots.txt discourages all crawling and the sitemap is empty. This is not access control; check Vercel preview protection separately. Source repository privacy does not restrict deployed site access.

Review the preview on mobile and desktop, resolve or intentionally accept pending sections, configure environment variables, and merge the reviewed branch. Verify production, profile links, and CV after deployment. Connect a custom domain later if desired. No tracking scripts are included. The social sharing image is generated as a PNG by src/app/opengraph-image.tsx; public/social-card.svg is the editable vector source for future variants.

## Maintenance and rollback

Edit content → npm run check → npm run build → push feature branch → review preview → merge. GitHub Actions performs content validation, tests, type checking, and production build. To undo a published change, use git revert on its commit, review the resulting change, and push it. Vercel then redeploys main automatically. Review dependencies periodically and commit the updated lockfile after checks pass.

AGENTS.md defines coding-agent instructions. DESIGN.md records the visual system. See IMPLEMENTATION.md for the current handoff status and remaining account connections.

## CV-backed content and paper videos

The 2026 CV supplies profile, education, skills, teaching, talks and awards. Publication summaries were written after reading the linked journal articles, including results/discussion and their limitations. `content/publications.json` stores `summary`, optional `authorNote`/`note`, and `videoUrl`. Leave `videoUrl` as an empty string until Julian supplies a real video. The page shows a non-clickable Coming soon label; a valid HTTPS YouTube watch or youtu.be URL renders Watch my explanation on YouTube. The two CV poster videos are separate science-communication entries.

Resource links accept `icon: "paper" | "code" | "video"`. Software entries may provide a local `logo` path. Existing gplasCC and maGeneLearn logos were retrieved from their repositories; plasmidCC uses a generic code symbol. Profile `background`, `skills` and `awards` arrays contain `{title, detail}` records. The supplied portrait is displayed through a circular CSS crop at `object-position: 70% 91%`, with a 1.55× visual zoom, preserving the original image. The full CV, phone number and referees' contact information are not published as assets. See `CONTENT_SOURCES.md` for sources and bibliographic corrections.
