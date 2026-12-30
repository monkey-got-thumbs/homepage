# CLAUDE.md

Guidance for Claude Code (and humans) working in this repo. This is the deployed
**monkey-got-thumbs/homepage** repository — the public Monkey Got Thumbs site.

> Earlier versions of this file described a "single `index.html`, no build system."
> That is wrong. This is a **multi-page static site** (~30 HTML pages) with a real
> JS + web-components layer, a reading-level accessibility engine, Node build scripts,
> and an automated S3/CloudFront deploy. Read the relevant section before editing.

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

## What this site is about — read before writing any content

**Monkey Got Thumbs is the common-knowledge piece of augmented intelligence.** The purpose is
**collaboration**: people and machines thinking together (person↔person, person↔AI, agent↔agent).
Collaboration runs on *common ground* (what the parties share and know they share), and the thing
that wrecks it is the **curse of knowledge**: once you know something you can't easily imagine not
knowing it. Humans suffer it when they brief an AI as if it had been in the room; AI suffers it when
it explains from everything it has read to someone who hasn't. (Newton's tapping study: tappers
expected listeners to name the song 50% of the time; they managed 2.5%.)

This site's job is to help anyone **build common ground on purpose**: use AI to give what a group
ought to know a **structure that makes the intended meaning stand out** (structural salience), so it
lands for whoever wasn't there, human or machine. Structure beats the curse because it doesn't depend
on the reader sharing your history. Other sites in the family cover other parts of augmenting
intelligence; this one stays on the shared layer. Surface tagline: *Hum the tune, not just the taps.*
Hand people the method; don't do their thinking for them.

The full reasoning is in **`../CONTENT-FOUNDATION.md`** (outside this repo; build context, never
published). Especially §1.0 (purpose: collaboration and the curse of knowledge), §1 (thesis), §3.6 (the coordination ladder / structural salience) and §3.7
(names as pointers and composable objects). When building an explorable, use
**`../EXPLORABLES-RESEARCH.md`** (components, mechanisms and patterns of the genre). The short version every content change must respect:

- **The coordination ladder** (`/assets/img/coordination-ladder.webp`, shown on the homepage). Five
  different engines for people doing the same thing: 1 shared belief · 2 common knowledge ·
  3 structural salience · 4 precedent · 5 imposition. The site's core move is **turning rung 2 into
  rung 3**: take something a group is meant to share and give it a shape where the right reading is
  the obvious one (unique, extreme, symmetric), so it works even for people who weren't there.
- **Pick the medium from the idea's shape**, not habit: position → infographics (ladders, 2×2s,
  maps); sequence → slides, walkthroughs, flowcharts; manipulation → explorables; play → games;
  contrast → before/after, worked examples; names → glossaries, named patterns; slots → templates,
  canvases, checklists; compression → cheat sheets, posters.
- **Names are pointers; descriptions are composable objects** (Mill, Frege/Russell, Kripke, as
  taught in Jeffrey Kaplan's YouTube lectures on proper names and connotation). A name only works if
  the reader already holds what it points at. So **build the thing before you name it**, introduce
  each name once in a place later pages can link back to, avoid jargon (dangling pointers), and choose
  names whose connotations help rather than smuggle in meaning.
- **Make it public and check it landed.** Common knowledge needs everyone to know everyone saw it:
  prefer stable, linkable, shareable artefacts. Every unit asks the reader to *do* something, e.g.
  place a new case on the shape.
- **Label the rung honestly.** Don't dress precedent ("it's just what's done") or authority up as
  "what everyone knows".
- **Ship the recipe** where possible: the prompt or steps that produced a shape, so readers can make
  their own.
- **Surface register:** plain language, 5 reading levels, "guide, don't preach". Never put
  *salience*, *rigid designator*, *denotation* or *pointer* in copy at levels 1–3; the reader gets
  the mechanism made plain ("make the answer obvious from the shape"; "a name is a shortcut to
  something we both already know").

## Run it locally

```bash
# from this repo root (homepage/)
python3 -m http.server 8000      # then open http://localhost:8000
```

All asset paths are **root-relative** (`/assets/…`, `/components/…`, `/hero.webp`), so
the site **must be served from the repo root**. Opening a file via `file://` breaks CSS,
web components, and the reading-level swap. The same-origin `/api/*` endpoints (below)
do **not** exist locally, so LLM-backed features won't respond when served this way.

No framework, no bundler. There *are* Node build scripts (see **Build steps**) but they
are not needed for ordinary page/CSS/JS edits.

## Architecture — where things live

Entry point is the root **`index.html`**. `lang="en-GB"`, dark theme by default. Shared
chrome (header, footer, newsletter) is **not** a server include — it's delivered by web
components at runtime. Each page hand-rolls its own `<head>` (same CSS triad + meta) and
drops `<mgt-header>` / `<mgt-footer>` into the body.

| Path | What it is |
|------|------------|
| `index.html` | Homepage (hero · "What this is about": noon try-it, the coordination-ladder infographic, 3 steps) |
| `begin/` | "Begin your journey" — the homepage's one way in |
| `discover/` → `infographics/` | "Infographics you can poke" — at-a-glance visual + a live explorable bit (`good-at.html` + `assets/js/ig-fit.js`) |
| `explore/` → `explorables/` | Bret-Victor-style interactive explanations and dashboards (each `*.html` + same-named `*.js`) |
| `learn/influences.html` | Influences & credits — the only page left under `learn/` (URL kept stable) |
| `community/`, `contact/`, `resources/`, `accessibility/`, `privacy/`, `terms/` | Standard content pages |
| `assets/css/` | 5 stylesheets (see **Design system**) |
| `assets/img/` | Content images (e.g. `coordination-ladder.webp`, the homepage infographic) |
| `assets/js/` | Page behaviour — IIFEs + ES modules (see **JavaScript**) |
| `assets/a11y-content/` | Per-page reading-level JSON (see **Reading-level system**) |
| `assets/fonts/` | Self-hosted woff2 (Montserrat, Bangers) |
| `components/core/` | Web components: `mgt-header`, `mgt-footer`, `mgt-newsletter`, `mgt-credit`, `mgt-reading-slider` |
| `scripts/` | Node build tooling (does not ship, not run by CI) |

All pages carry `<mgt-header>`/`<mgt-footer>`.

## Design system (CSS)

CSS is **5 external stylesheets** in `assets/css/`, not an inline block:

- `tokens.css` — the source of truth: all custom properties on `:root` + `@font-face` (self-hosted fonts).
- `base.css` — reset, element typography, utilities.
- `layout.css` — page structure, sections, cards, hero, TOC, footer.
- `accessibility.css` — runtime overrides keyed off `html[data-*]` (schemes, colour-vision, reading level).
- `journey.css` — the "Next step" handoff card.

**Include order matters** and is consistent on every page:
`tokens.css` → `base.css` → `layout.css` → page-local inline `<style>` → `accessibility.css` → `journey.css`.
Keep `accessibility.css` **after** the inline `<style>` so its `[data-scheme]`/`[data-level]` overrides win.

**Tokens are namespaced** — reuse them, never hard-code colours (hard-coded colours won't adapt to the
schemes/reading-levels the accessibility engine applies):

- Colour: `--color-bg` `#0E0B1A`, `--color-bg-secondary`, `--color-fg`, `--color-fg-secondary`, `--color-accent` `#A6FF4D` (lime), `--color-brand` `#503E94`, `--color-brand-light`, `--color-muted`, `--color-border`, `--color-success/-warning/-error/-info`.
- Space: `--space-xs … --space-4xl` (0.25rem → 6rem).
- Type: `--font-sans` (Montserrat), `--font-display` (Bangers), `--font-mono`; `--font-size-xs … -5xl`; weights/line-heights.
- Radius/layout: `--radius`, `--radius-lg`, `--radius-full`; `--content-col` (68rem), `--measure` (42rem), `--container-wide`, `--header-h`.

Dark is the default (token values live on `:root` + `<meta name="color-scheme" content="dark">`).
Light/contrast/sepia are opt-in via `html[data-scheme=…]` in `accessibility.css`. Don't re-add
Google Fonts (fonts are self-hosted in `assets/fonts/`). Don't add a global `header {}` rule — the
nav is the `<mgt-header>` shadow-DOM component and content pages reuse `<header>` for title blocks.

## JavaScript & web components

**CSP is a hard rule.** All behaviour is **external, same-origin JS** wired via `addEventListener`.
There are **zero inline `<script>` bodies and zero inline `on*=` handlers** in the repo (only
`type="application/ld+json"` blocks). The CSP itself is enforced at the CloudFront header layer
(not in the repo), so keep everything in `/assets/js/` or `/components/`. Don't introduce inline JS.

Two loading conventions, and they don't mix:

- **Classic IIFE** (`<script src defer>`, no import/export): `accessibility.js`, `journey.js`, `tracking.js`, `ig-fit.js`, `toc.js`, `copy.js`, the `explorable-*.js`.
- **ES modules** (`<script type="module">`): `app.js` and all `components/core/*.js`.

Don't add `import`/`export` to an IIFE file or expect a module to set globals before the defer scripts run.

- `a11y-init.js` — tiny IIFE loaded **synchronously in `<head>` (no defer)** so it sets `<html>` data-* before first paint. Don't add defer/async or a flash returns.
- `app.js` — bootstrap (focus-visible, skip link, reduced-motion); exposes `window.MGT`.
- `components/core/*.js` — custom elements in open shadow DOM, self-registering on module load. `mgt-credit` keeps light-DOM fallback content so the page degrades with JS off — keep it.

Any LLM-backed UI must render model output as **text, never HTML**. Explorables
use pre-written representative answers, not live model calls.

## Reading-level system (`data-a11y` ⇄ a11y-content JSON) — read before editing copy

This is the subsystem most likely to bite you. The accessibility panel lets readers pick a **reading
level 1–5** (default 3). `accessibility.js` swaps managed prose to match:

- Elements that carry copy are marked `data-a11y="<key>"`.
- On load it fetches `/assets/a11y-content/<slug>.json`, where `<slug>` = the path with `index.html`/`.html`/trailing-`/` stripped and remaining `/` → `-` (root = `home`). E.g. `/learn/influences.html` → `learn-influences.json`, `/infographics/good-at.html` → `infographics-good-at.json`.
- Each JSON value is an **array of 5 HTML strings** (index 0 = level 1 … index 4 = level 5). The **inline HTML shipped in the page is the level-3 (index 2) variant**, and on every load the JSON's value is painted over the inline HTML.

**Therefore: to change copy on a managed element you must edit BOTH the inline HTML and the JSON's
index-2 string** (ideally all 5 variants). Editing only the visible HTML appears to work, then the stale
JSON repaints over it on next load.

> **Run `node scripts/check-a11y.mjs` after any copy edit.** It is the parity gate this section used to
> say did not exist: it derives the slug the way `accessibility.js` does, then asserts the JSON exists,
> every key is present, every array is exactly 5 non-empty strings, index 2 matches the inline HTML
> (whitespace-normalised), and no reading level silently drops an `<a href>` the others have. Emphasis
> differences (`<em>`/`<strong>`) are warnings, since those are a deliberate per-level style choice.
> It is not run by CI. It currently passes with zero errors; keep it that way.

**Parity fails silently without that gate:** a missing key,
a short (<5) variant array, or a misnamed/404 JSON just leaves elements stuck on their inline text with no
error — which is why the gate above exists. Variants are injected via `innerHTML`, so they're trusted
first-party HTML — keep them well-formed.

**Known pre-existing failures:** none. The 23 that used to be listed here were all on pages removed in
the 2026-09 reframe (Basics, the learn curriculum).

## Build steps (run from repo root; not run by CI)

```bash
node scripts/check-a11y.mjs      # quality-gate the reading-level system (see above) — the parity check
```

## Deploy

> **Removing a page does not unpublish it.** The sync is additive, so pages deleted from the repo
> (e.g. the 2026-09 removal of `basics/`, `build/`, `learn/*` except influences, `notes/`, `products/`,
> `chatty/`, `writers-digest/`, `lp/`, `tools/`, `metron/`) stay live on S3 until deleted from the
> bucket by hand (`aws s3 rm s3://mgt-prod-site/<path> --recursive`) and CloudFront is invalidated.

`.github/workflows/deploy.yml` deploys on **push to `main`** (or manual dispatch). It is **not** GitHub
Pages — it's **S3 + CloudFront via GitHub OIDC** (no long-lived keys):

1. Assume `arn:aws:iam::824604027328:role/github-deploy` (region `us-east-1`).
2. `aws s3 sync` the site to `s3://mgt-prod-site/` — **additive (no `--delete`)**. Excludes `.git`, `.github`, `.claude`, `.playwright-mcp`, `scripts/`, `content/`, `vendor/`, `notes/` (private working notes), `*.md`, `CNAME`, `.DS_Store`.
3. Invalidate CloudFront `E2SM2CL28GMTT0`.

Served at **monkey-got-thumbs.com** (+ www) via CloudFront `E2SM2CL28GMTT0` in account `824604027328` —
the terraform-managed, canonical site (bucket `mgt-prod-site`, OAC + bucket policy granting `s3:GetObject`
on `/*`). The deploy role lives in `../terraform/environments/mgt/github-deploy.tf`. `*.md` files (including
this one) are excluded from the sync, so docs never ship.

> An older, now-secondary stack — bucket `codeology-mgt-site-704225641352` / CloudFront `E1HGY9I3DL1PFX` /
> `mgt.codeology.co.nz`, account `704225641352` — is **no longer the deploy target** (its bucket policy
> didn't grant reads on newly-created keys, which 403'd new pages). It still serves stale content until
> retired.

**Not in this repo, not deployed by this CI:** the `/api/*` Lambda backends, the S3/CloudFront/IAM infra,
and all Terraform. There are zero `*.tf` files here. Sibling directories like `../terraform/` and
`../projects/` live outside this git repo entirely — committing/pushing here does nothing to them.

## Same-origin APIs (absent in local dev)

The frontend POSTs same-origin; CloudFront routes to pre-existing Lambdas:

- `/api/signup` — newsletter (`tracking.js` → `submitSignup`).
- `/api/advisor` — still configured in `tracking.js`, but no page uses it since `build/` was removed.

Render any model output as **text, never HTML**.

## Coding standards

- Semantic HTML5 (`header`, `main`, `section`, `article`, `nav`, `footer`); four-space indentation; keep the existing attribute-wrapping style.
- **en-GB** spelling throughout (the site is `lang="en-GB"`).
- Reuse `assets/css/tokens.css` variables before adding new ones; **never hard-code colours** — they must adapt across schemes and reading levels. Meet WCAG AA contrast.
- New behaviour = external CSP-safe JS in `/assets/js` (pick IIFE vs module to match how the page loads it); no inline scripts/handlers.
- New assets: lowercase kebab-case under `/assets/` (`cta-banner.webp`); optimise images (≤200 KB), prefer `.webp`.
- Adding a page: copy the shared `<head>` triad + meta, include `<mgt-header>`/`<mgt-footer>`, add `data-a11y` keys **with** a matching `assets/a11y-content/<slug>.json`, and add the URL to `sitemap.xml`.
- Accessibility and the "guide, don't preach" stance are non-negotiable — every component must work across all schemes and all 5 reading levels.

## Commit & PR

- Short, imperative subjects (`Adjust hero spacing`); body only when context helps.
- Keep visual, content, and infrastructure changes in **separate commits** for clean review/rollback.
- PRs: describe the change, list manual checks, attach before/after screenshots for UI tweaks.
- Only `homepage/` is a git repo here; pushing `main` triggers the live deploy above.

> See also `AGENTS.md` (kept in sync with this file).
