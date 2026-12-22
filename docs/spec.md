# petrachuk.com — site specification

This document is the product and page specification of petrachuk.com / petrachuk.ru. It was moved here from `AGENTS.md` without changes to its meaning on 2026-12-19. Core principles, the stack, the deployment boundary, and the decision rules are in `AGENTS.md`, section "Conventions". Paths in this document are relative to the repository root.

## Project

petrachuk.com / petrachuk.ru

Personal homepage and portfolio of Alex Petrachuk, an AI Engineer with a
background as a Senior .NET Developer and Team Lead. This is a from-scratch visual and technical redesign of the
existing site (Bootstrap-based) — content and information architecture largely
carry over, execution does not.

**Where the legacy site went.** Its files (`en/index.html`, `ru/index.html`,
`css/site.css`, `js/script.js`, and the old root
`index.html`/`robots.txt`/`sitemap.xml`) were deleted from the working tree
once the rebuild replaced them. They are history, last present in commit
`944df32`, and not a source of content. The source is the current content in
`src/` and facts that the owner confirms.

**Read `../DESIGN-SYSTEM.md` first.** (outside the repo, in the workspace repository; if unavailable, ask the owner, do not guess.) It defines the shared visual language,
type, color, motion, and component conventions across the whole Petrachuk web
ecosystem. This file only covers what's specific to this site.

## Positioning and public information

Owner decisions of 2026-12-22. They replace the earlier role "Backend Developer".

- The site is the main public source of information about the owner. The main
  role on the site is "AI Engineer" in both locales.
- The experience as a Senior .NET Developer and Team Lead supports this role.
  Do not present it as a closed chapter.
- The evidence for the role is the owner's own projects and his practical work
  with AI agents, LLMs, and machine learning. Do not call him an AI
  researcher, an ML scientist, or a specialist in training foundation models.
- "AI Engineer" is a specialization, not the title of the current job. Do not
  write it as `jobTitle` in JSON-LD.
- Private projects appear under a neutral title, without a link.
- What must not be published: `../DESIGN-SYSTEM.md` §5.2 (outside the repo, in the
  workspace repository; if unavailable, ask the owner, do not guess).
- Authorship: the site and the projects are developed with AI agents. The owner
  sets the task, the architecture, and the acceptance criteria, and is
  responsible for the result. Do not write "coded by hand".

## Design inspiration

[brittanychiang.com](https://brittanychiang.com/) /
[v4.brittanychiang.com](https://v4.brittanychiang.com/) — used **only as a
reference** for the split fixed-sidebar-plus-scrolling-content layout,
scroll-spy nav, restrained single accent color, and monospace section
numbering. Do not reproduce their visual design, CSS, components, copy,
assets, or distinctive branding — see `../DESIGN-SYSTEM.md` §2 for the exact
boundary between "borrow the pattern" and "don't clone the site."

## Who this site is for

- Recruiters and hiring managers evaluating Alex as a candidate.
- Peers/collaborators looking him up (GitHub, conference contact, etc.).
- Russian-speaking network who may land on `petrachuk.ru`.

Primary jobs the site must do:

1. Establish credibility fast (AI Engineer; 20+ years in software development,
   mostly for banks and financial companies; team leadership).
2. Make the career history scannable (Experience timeline).
3. Show own projects with enough detail to prove hands-on AI and engineering
   skill.
4. Make it trivially easy to reach out or move to a profile (GitHub,
   LinkedIn, Telegram, Stack Overflow, résumé/CV, email).
5. Route deeper technical browsing to `petrachuk.dev`.

## Stack

- Astro, static output (`output: 'static'`)
- TypeScript, strict mode
- Tailwind CSS v4, configured CSS-first via `@theme` in CSS — do not create
  a legacy `tailwind.config.js/ts` unless something genuinely requires it
- Astro Content Collections for Experience and Projects, per locale (see
  Content architecture below — About is intentionally *not* a collection)
- Astro built-in i18n (`astro:i18n`): `locales: ['en', 'ru']`,
  `defaultLocale: 'en'`, `prefixDefaultLocale: true` → `/en/` serves English,
  `/ru/` serves Russian, and `/` is a `noindex` language-selection stub (see
  Pages / routes below). `redirectToDefaultLocale` is deliberately unset — it
  runs only in the SSR request pipeline and is inert in a static build.
- Prettier + `prettier-plugin-astro`
- `astro-icon` for all icons (GitHub, Stack Overflow, LinkedIn, Telegram,
  external-link glyph) — replace the current inline `<symbol>` sprite
- `@astrojs/sitemap`
- GitHub Actions for build (the deployment boundary is in `AGENTS.md`,
  section "Conventions")

Prohibited additions: see `AGENTS.md`, section "Conventions".

## Performance


- Lighthouse (mobile) ≥ 90 across Performance/Accessibility/Best
  Practices/SEO.
- Self-hosted, subsetted fonts (EN+RU charset), `font-display: swap`.
- No layout shift from images — always set explicit dimensions via
  `astro:assets`.

## Pages / routes

### `/` (language selection)

Not a content page and not a second copy of the English one. A minimal
standalone `noindex` stub (`src/pages/index.astro`) — no `BaseLayout`, no
`global.css`, no SEO component — that reads `navigator.language`, sends `ru*`
to `/ru/` and everything else to `/en/` via `location.replace()`, and renders
plain links to both locales so it still works without JavaScript. It carries no
canonical, hreflang, Open Graph, or JSON-LD.

A static build cannot negotiate `Accept-Language`, so selection is client-side
here; a server-side 302 can supersede this file later with no change to this
repo.

### `/en/` (EN) and `/ru/` (RU)

The two indexable content routes. Single long-scroll page per locale (matches
the current site — no need to split into multi-page routes). Sections, in nav
order:

#### Intro / sidebar (fixed on desktop, top block on mobile)

- Name, role line ("AI Engineer" in both locales), a short pitch.
- In-page nav: About, Approach, Projects, Experience — scroll-spy active state.
- Social icon row: GitHub, Stack Overflow, LinkedIn, Telegram, email (URLs and
  the address are in `src/data/links.ts`). The HTML contains the email address
  only as character references, as on petrachuk.dev.
- Language switcher: pill toggle, not the current floating box that overlaps
  content on mobile. Preserve current section on switch where feasible.

---

#### About

- Plain localized Markdown/MDX per locale (`en.md`/`ru.md` or equivalent) —
  **not** a content collection. About is one-off page copy, not a repeating
  entity; collections are reserved for Experience and Projects (see Content
  architecture).
- 3–4 short paragraphs: who the owner is and his background, the current focus
  on AI, how the experience in banks helps in it, one personal-touch closing
  line.
- Keep the personal-touch detail (the current "battle royale games" aside
  with its custom cursor easter egg) as an optional small personality
  moment — nice-to-have, not required if it doesn't fit the new visual
  system cleanly.

---

#### Approach

- Section `approach`, heading "How I work with AI" / "Как я работаю с AI". Plain
  localized Markdown per locale, not a collection.
- Four short items: what the owner decides, what the agents do, which checks are
  mandatory, who is responsible. Its purpose is to state the authorship and the
  engineering practice. Do not turn it into an advertisement of one product.

---

#### Projects

Curated highlights only — **2–3 entries max**, not a full catalog (the catalog
of public projects lives on `petrachuk.dev`, see `../DESIGN-SYSTEM.md` §6).
Entries, in the order of the page: the financial data research platform,
Sipora, NetBridge. End the section with a
"See all projects → petrachuk.dev" link.

Each entry: title, description, tag pills, and a link to the repository or to
the product site. An entry of a private project has no link and no link icon.

---

#### Experience

Experience stands after Projects, because the projects are the evidence for the
main role.

Data-driven timeline (content collection entry per role), each with:

- Date range
- Title · Organization (linked, external)
- Description (1–3 sentences is the typical case, not a hard cap), without
  names of internal systems
- Tech/tool tag pills

The six roles from 2011 are in `src/content/experience/`. The titles in the two
locales have the same meaning. Keep the
"View full résumé" outbound link (currently hh.ru) at the end of the section.

---

#### Footer

- Colophon line: the stack, the help of Claude Code, and the responsibility of
  the owner.
- Keep social links reachable here too (or rely on the sidebar row — avoid
  duplicating the exact same block twice on one page).

## SEO requirements

- `hreflang` (`en`, `ru`, `x-default`) between `/en/` and `/ru/`, with
  `x-default` → `/en/`. `/` is never an hreflang target — it is a redirect
  stub, not a representation of the content.
- Per-locale meta title/description — written for that language's search
  intent, not translated 1:1 from the other locale's English SEO copy.
- Open Graph + Twitter Card tags per locale, using **one static image**
  (`public/images/alex1x1.jpg`/`alex4x3.jpg`/`alex16x9.jpg` or a refreshed
  equivalent) — no dynamic/per-page OG image generation for v1.
- JSON-LD: one `@graph` with `WebSite`, `ProfilePage`, `Person`, and the
  projects that have a public link (`src/components/Seo.astro`). `jobTitle` and
  `worksFor` are the current job from the Experience section. The job and the
  projects come from the content collections. The email address is not in the
  markup, because the page encodes it against collectors. After a change,
  validate the markup with a structured-data testing tool.
- Sitemap via `@astrojs/sitemap` (emits `sitemap-index.xml` +
  `sitemap-0.xml`, not `sitemap.xml`), listing exactly `/en/` and `/ru/` with
  reciprocal locale alternates. `robots.txt` updated to match the new route
  structure: the old `Disallow` entries are dropped — they only made sense for
  the legacy JS-redirect root, and the new `/` stub carries its own `noindex`.
- Analytics: none (owner, 2026-12-22). Yandex Metrika was removed; see
  `../DESIGN-SYSTEM.md` §8.1.

## Accessibility requirements

See `../DESIGN-SYSTEM.md` §9. In addition for this site specifically: the
Experience and Projects sections currently render as `<a>`-wrapped `<div>`
rows (whole-card-is-a-link via `btn btn-dark` wrapping a `row`) — in the
redesign, keep the "whole card is clickable" affordance but implement it with
a proper accessible pattern (e.g. a stretched-link technique on a semantic
`<article>`/`<li>`, not a giant anchor wrapping heading + paragraph + badges,
which currently produces redundant/confusing link text for screen readers).

## Content architecture

**Collections are for repeating entities only** — Experience and Projects.
About and the hero pitch are one-off page copy: plain localized Markdown/MDX
per locale, no schema, no collection.

- **Experience entries** — one collection, one stable ID per role, both
  locales linked to it. Recommended shape:

  ```text
  src/content/experience/
      head-of-it-risk-management/
          en.md
          ru.md
      team-lead-sbertech/
          en.md
          ru.md
      ...
  ```

  The folder name (or an explicit `id`/`slug` frontmatter field, if flat
  files are used instead) is the stable identifier that ties the EN and RU
  versions of the *same* role together. The language switcher, hreflang
  generation, and any cross-linking must resolve through that ID — never by
  assuming a filename convention like `role-en.md` / `role-ru.md` without an
  explicit link between them.

- **Project entries** — same pattern, one collection:

  ```text
  src/content/projects/
      sipora/
          en.md
          ru.md
      netbridge/
          en.md
          ru.md
  ```

- **Social links** — single source of truth (e.g. one config/data file), not
  duplicated between sidebar and footer markup.

## Output expectations

Production-ready static site, deployable as-is, maintainable without
architectural changes, bilingual parity enforced end-to-end (no
locale-specific placeholder content, no partially-translated sections).
