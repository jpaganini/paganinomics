# First-iteration handoff

Implemented on 30 December 2026 in `/home/jpaganini/Personal_website`.

## Available now

- Eight sections, a custom responsive homepage, desktop More disclosure, and mobile navigation.
- Original code-native network illustration, favicon, generated PNG social image, canonical metadata, sitemap, robots, and a 404 page.
- JSON content collections, Markdown articles, shared profile settings, and intentional empty states.
- Draft blog exclusion from listings and direct routes; approved-only recommendations.
- Local Git repository on main, README, AGENTS.md, DESIGN.md, exact dependency lockfile, Node 24 configuration, and GitHub Actions checks.

## Verified

- npm run check: content validation, all 10 focused tests, route type generation, and TypeScript passed.
- npm run build: production build passed; all eight content sections prerender successfully.
- npm run smoke: all eight routes return 200; unknown routes and the unpublished blog template return 404; pre-launch robots and sitemap behavior passed.
- Browser review: desktop homepage and navigation; 390px mobile homepage and Recommendations page; 320px homepage. No horizontal overflow observed at those widths. Mobile selection closes the menu, desktop More expands, and Escape closes the disclosure. No browser warnings or errors were reported during review.
- npm installation audit reported zero known vulnerabilities at installation time.

## Hosting and GitHub status

The private GitHub repository has not been created or pushed. The GitHub connector can inspect the account but does not expose repository creation; the available browser opens GitHub at its sign-in page. No repository was accessible to the connector at jpaganini/personal-website. Sign in to GitHub or create an empty private personal-website repository, then follow README to connect and push.

Vercel is connected. The local source was deployed directly through its authenticated API, so this deployment does not depend on a GitHub repository yet.

- Hosted URL: https://personal-website-paganinomics.vercel.app
- Immutable URL: https://personal-website-8rbqtzo2c-paganinomics.vercel.app
- Team: Paganinomics (Hobby), team_AmmvETSxNtxxQz6Ny2gOWOtc
- Project: personal-website, prj_r6J2i0rF336mNA7miJ4kuHIjWP2Y
- Deployment: dpl_5GXdQqhWPSsW6zbiiv8VXWySjs6Z
- Source commit: fe0a7af36ffd2bb909bbeba662da1c06ae4a4ef1
- State: READY. Vercel build completed in 22 seconds with Node.js 24 and Next.js.
- Target: production. Vercel assigns the first deployment of a new project to production even when target is omitted. This is still a working draft with SITE_PUBLISHED=false and Vercel Authentication protection enabled.
- Authenticated requests to all eight hosted sections returned 200; the draft blog template and an unknown route returned 404. Working-draft banner, noindex metadata, hosted canonical URL, robots.txt crawl restriction, and draft exclusion from sitemap.xml were verified.
- Error/fatal runtime log query for the preceding 15 minutes returned no matching records. No log drains or external monitoring are configured.

The ignored .vercel/project.json links this local folder to the correct team and project. A GitHub remote and Git-based automatic deployments are still pending. Do not describe the protected deployment as publicly accessible; sign in with the owning Vercel account to review it.

## Content for the next iteration

The biography is neutral draft copy. Confirm the introduction, role, affiliation, research themes, projects, papers, teaching, and outreach. Add an approved portrait, CV PDF, email, and actual professional profile links. Gather recommendation wording and permission. The unpublished Markdown template is intentionally excluded from the site.

The website remains a clearly labeled working draft and noindex until SITE_URL and SITE_PUBLISHED are configured for launch. Review missing sections before changing that setting. Preview deployments remain noindex regardless of the launch switch.

## Local preview

http://127.0.0.1:3000 is a local server, available only while its process is running. For further iterations use npm run dev from the project directory; if the production preview is using port 3000, stop that process first or run npm run dev -- --port 3001. See README for the full check/build/deploy workflow.
