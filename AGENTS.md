# Project instructions

## Purpose and audience

Personal academic and professional website for Julian Paganini. Balance research credibility with software, collaboration, and teaching. English, modern academic design, source repository jpaganini/paganinomics (currently public), public website when launched.

## Architecture

Next.js App Router, TypeScript, build-time content, CSS Modules for components and global design tokens. Run on Node 24, use npm and commit package-lock.json. No database or CMS. Keep dependencies small and avoid adding services for static content.

## Content

`content/profile.json` is the source of profile and contact information. Six JSON collections contain research, publications, software, teaching, communication, and recommendations. Blog posts are Markdown in `content/blog/`. Assets belong in `public/`. Follow README examples and the validator in `scripts/content.mjs`.

Never invent publications, affiliations, job titles, achievements, links, or colleague quotes. Preserve supplied author lists and quotation wording. Leave pending sections as intentional empty states. Only recommendations with `approved: true` are displayed. Blog posts require `draft: false` to appear publicly. Do not copy private drafts into public assets.

## Design and accessibility

Follow DESIGN.md. Reuse typography, colors, buttons, containers, and section components. Check 390px mobile and desktop layouts; avoid overflow at enlarged text sizes. Keep semantic heading order, visible focus, accessible menus, alternative text, and reduced-motion behavior. No arrows on buttons or links. Use original code-native visuals or supplied images; never invent a portrait.

## Commands

`npm run dev`: local preview at http://127.0.0.1:3000.
`npm run check`: content validation, focused tests, TypeScript.
`npm run build`: content validation and production build.
`node scripts/smoke.mjs`: route and draft checks against a running unpublished site.

Before a handoff, run check and build, then smoke checks if preview/server access is available. Report browser checks that could not be completed. Add focused behavior tests when changing content parsing or visibility; avoid tests that simply mirror static markup.

## Git and deployment

Remote origin is https://github.com/jpaganini/paganinomics.git and main tracks origin/main. Vercel project personal-website is linked to this repository. Pushes to main trigger production deployments; feature branches trigger preview deployments. Keep the existing deployment protection and SITE_PUBLISHED=false setting until launch is explicitly requested. Use small commits and feature branches for updates. main is the intended production branch. Review a Vercel branch preview before merging. Never change repository visibility or add paid services without instruction. Never commit credentials or local .env files. Use the user's configured commit identity; do not fabricate one.

Keep SITE_PUBLISHED=false until placeholders are resolved or intentionally accepted. Set SITE_URL to the final public HTTPS URL and SITE_PUBLISHED=true in Vercel for launch; VERCEL_ENV=preview always disables indexing. Private repository visibility does not protect deployed pages. No automatic social posts, messages, or outreach.

Update README when content formats, commands, or deployment steps change. Update DESIGN when visual conventions change.
