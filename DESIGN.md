# Visual system

Modern academic, with an editorial rhythm. The homepage balances a large, compact headline with an original abstract biology/data/code network. The work is organized into a pair of research/software cards, a publication band, three knowledge-sharing links, and a quieter notebook panel.

- White paper background; ink #172d47; secondary text #586a7f; blue #245ca8; borders #e1e7ef; soft surfaces #f4f7fb.
- System sans-serif body and headings; Georgia italic accent on the hero. No external font requests.
- Body 16px minimum, comfortable 1.6–1.9 line height. Uppercase eyebrow text is secondary metadata. Content labels and controls use at least 14px.
- Maximum content width 1160px; desktop gutters 48px; mobile gutters 20–24px.
- Heading hierarchy, large white-space intervals, modest 5–8px radii, thin borders, minimal shadows.
- Solid blue primary buttons, outlined secondary buttons, underlined text links. No decorative arrows.
- Desktop primary navigation plus More disclosure; all links shown in the mobile menu. Visible focus and Escape handling required.
- Breakpoints 1000px, 900px, 700px, and 600px where the relevant component requires them. Cards collapse to one column on mobile.
- No animations beyond subtle hover feedback; respect prefers-reduced-motion. No status dots or invented numerical metrics.

CSS variables live in src/app/globals.css. Homepage composition uses page.module.css; header behavior and styling are isolated in Header.tsx and Header.module.css. Generic page components share global styles.

The welcome hero now uses the supplied portrait in a circular crop, with a bottom-biased focal point to reduce sky and keep the face and upper body visible. Existing repository logos identify software where available; otherwise use a generic code symbol. Small inline SVG icons distinguish articles, code and videos, always alongside readable link text. Paper summaries use a quiet blue inset panel and a separate video slot; unavailable videos are text, never dummy links.
