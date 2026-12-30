# Repository Guidelines

This is **monkey-got-thumbs/homepage** — the deployed Monkey Got Thumbs site. It is a
**multi-page static site** (~30 HTML pages) with a JS + web-components layer, a reading-level
accessibility engine, Node build scripts, and an automated S3/CloudFront deploy.

**`CLAUDE.md` is the full, authoritative guide** (architecture, design tokens, the `data-a11y`
reading-level system, build scripts, deploy). Read it before non-trivial work. This file is the
short version, kept in sync.

## The book (2026-10): read before editing any book page

Since October 2026 the site is a web book and interactive novel, *Monkey Got Thumbs*: the cover
(`index.html`), `contents/`, `preface/`, eleven chapters in `chapters/<n>-<slug>/`, then `glossary/`,
`recipes/`, `bibliography/` and `colophon/`. The thesis, story bible, research dossiers and build tools live
outside this repo in `../book-build/` (start with `BOOK-BIBLE.md`), with the research in `../RESEARCH-LOG.md`.

- **CSS and JS:** book pages load only `tokens.css` and `book.css`, not base/layout/accessibility/journey. They load
  `assets/js/book/theme-init.js` synchronously in `<head>`, then `kit.js`, the chapter's `chN.js` and `book.js`
  with `defer`. Pages are dark by default; the toggle sets `[data-theme="light"]`. The cover still uses base/layout.
- **Not used on book pages:** reading levels, `data-a11y` and `<mgt-header>`/`<mgt-footer>`. Book pages carry their own
  static top bar, nav and footer, so crawlers and agents see them.
- **Ids:** section ids are fixed in `../book-build/book-map.json`, and other pages link to them. Never rename one.
- **Static first:** all prose, bet reveals and figure captions are static HTML; JavaScript only adds interaction.
  - Each explorable keeps a static version in `.explorable-static`.
  - Its live version is built into `.explorable-live[hidden]` by `chN.js` through `BookKit.register`.
  - Paint SVG with book.css classes (`f-*`, `s-*`, `t-*`), never literal colours.
- **After editing a page:**
  - Run `python3 ../book-build/check_chapter.py <page>` and keep it at zero errors.
  - Regenerate the Markdown versions with `python3 ../book-build/make_markdown.py`.
  - Regenerate `llms.txt` and `sitemap.xml` with `python3 ../book-build/make_site_files.py`.
  - For screenshots, use `node ../book-build/shoot.mjs <path> <selector> <out.png> [width]`.
- **Deploy:** each page's Markdown version (`index.md`) ships through its own step in `deploy.yml`, because the
  main sync still excludes `*.md`.

## What the site is about
- **Monkey Got Thumbs is the common-knowledge piece of augmented intelligence.** Purpose: collaboration between people and machines. Enemy: the curse of knowledge, which hits humans briefing AI and AI explaining to humans alike. Method: use AI so anyone can give shared knowledge a **structure that makes the meaning stand out** (structural salience), so it lands for whoever wasn't there. See **What this site is about** in `CLAUDE.md` and `../CONTENT-FOUNDATION.md` §1.0, §3.6–3.7.
- Core move: turn rung 2 (common knowledge) into rung 3 (structural salience) on the coordination ladder (`/assets/img/coordination-ladder.webp`). Pick the medium from the idea's shape. Build the thing before naming it (names are pointers). Label the rung honestly. Every unit asks the reader to do something.

## Structure & local dev
- Entry point is the root `index.html`; content lives in `begin/`, `discover/` + `infographics/`, `explore/` + `explorables/`, `community/`, `resources/`, and `learn/influences.html` (credits). Shared chrome is the `<mgt-header>`/`<mgt-footer>` web components in `components/core/`.
- Shared CSS is `assets/css/*.css` (tokens, base, layout, accessibility, journey); JS is `assets/js/*.js`; reading-level copy is `assets/a11y-content/*.json`.
- Serve from the repo root: `python3 -m http.server 8000`. Root-relative paths and the `/api/*` endpoints mean `file://` and offline LLM features won't work.

## Coding style
- Semantic HTML5, four-space indentation, existing attribute-wrapping style, **en-GB** spelling.
- Reuse `assets/css/tokens.css` custom properties (`--color-*`, `--space-*`, `--font-*`, `--radius*`); never hard-code colours (they must adapt across schemes and the 5 reading levels). WCAG AA.
- All behaviour is **external, CSP-safe JS** — no inline `<script>` bodies or `on*=` handlers. Match the file's load style (IIFE `defer` vs `type="module"`).
- New assets: lowercase kebab-case under `/assets/` (`cta-banner.webp`), optimised (≤200 KB).

## Editing copy & content (gotchas)
- Pages with `data-a11y="key"` are reading-level managed: the visible HTML is the level-3 variant and is repainted from `assets/a11y-content/<slug>.json` on load. **Edit both the inline HTML and the JSON** (parity is required and fails silently).
- After touching any managed copy (`data-a11y`) or an `assets/a11y-content/*.json`, run
  `node scripts/check-a11y.mjs` — it enforces the reading-level parity that used to fail silently
  (JSON exists, all keys present, exactly 5 variants, index 2 matches the inline HTML, no level
  silently drops a link). It currently passes with zero errors.

## Testing
- No automated suite. Verify in latest Chrome/Safari/Firefox; check responsiveness to 320 px.
- `npx htmlhint <file>` for markup; `npx lighthouse http://localhost:8000 --view` (target ≥90 Performance & Accessibility) for notable UI changes.

## Deploy, commits & PRs
- Push to `main` → GitHub Actions (`.github/workflows/deploy.yml`) syncs to `s3://mgt-prod-site` + invalidates CloudFront `E2SM2CL28GMTT0` (account `824604027328`, serves the canonical **monkey-got-thumbs.com**) via the `github-deploy` OIDC role. `*.md`, `scripts/`, `content/`, `vendor/` don't ship. Terraform and the `/api/*` backends are **not** in this repo. The sync is additive: deleting a page from the repo leaves it live until it's removed from the bucket by hand.
- Short, imperative commit subjects; keep visual, content, and infra changes in separate commits.
- PRs: describe the change, list manual checks, attach before/after screenshots for UI tweaks.
