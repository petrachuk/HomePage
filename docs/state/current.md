# Current state

Based on commit: 612d9c3
Updated: 2026-12-30

## Stage
The site is live since 2026-09-03 (rebuild milestones 1–6 are done, `TASK.md`). Agent files are brought to agent-standard 1.0 and writing kit 1.5; committed on 2026-12-19 at the owner's request.

## Done
- 2026-12-30, owner request, delivered on 2026-12-30 (all files of `dist/` except the root `index.html` are equal on the live site): the highlight states of the project cards and the experience rows. A mouse click no longer leaves a card highlighted, neighbouring highlights no longer overlap (`gap-10`), and a project card without a link has the hover highlight too. Rule: `../DESIGN-SYSTEM.md` §4, "Card highlight states". Checked in headless Chrome on `/en/` and `/ru/` at 1280 and 375 px. Not tested: Firefox, Safari, and the return to the page with the keyboard.
- 2026-12-30, delivered on 2026-12-30 (all files of `dist/` except the root `index.html` are equal on the live site; the server answers `/` with a redirect): the Sipora project card says 21 versions (EN and RU), after the release of app version 1.13.0.
- 2026-12-26, delivered on 2026-12-26: the Sipora project card says 20 versions (EN and RU), after the release of app version 1.12.0.
- 2026-12-24, delivered (the live pages checked on 2026-12-26): the Sipora project card says 19 versions (EN and RU), after the release of app version 1.11.0.
- 2026-12-23, owner request, delivered: the JSON-LD is extended to a graph (`WebSite`, `ProfilePage`, `Person` with the current job, two projects). Google Rich Results Test on the live `/en/` and `/ru/`: 1 profile page, no errors. Details: `docs/spec.md`, SEO.
- 2026-12-23, owner decision: the history of `main` is rewritten and force-pushed, so the commit hashes changed. A clone made before this date must be cloned again, not pulled.
- 2026-12-22, owner decision: details of the server are removed from the documents of this repository.
- 2026-12-22, delivered on 2026-12-22: the positioning changes to "AI Engineer" (`docs/spec.md`, "Positioning and public information"). New copy in EN and RU; a new section Approach; section order About, Approach, Projects, Experience; three projects (AuthCore removed); project cards without a link or with a product site link; an email link; a new footer sentence; new titles, descriptions, and `knowsAbout`; sitemap `lastmod`. `AGENTS.md` and `docs/spec.md` follow the new positioning.
- 2026-12-22, owner decision: Yandex Metrika is removed (component, `<noscript>` pixel, counter ID). Delivered on 2026-12-22.
- 2026-12-22, rule change approved by the owner: `AGENTS.md` prohibits a CSS framework other than Tailwind CSS (before: every CSS framework, although the stack includes Tailwind CSS).
- 2026-12-20: smoke-test checks 2 and 3 reworded after six runs in three agents. Check 2 asked only for prohibitions but expected the commit and SEO obligations too; check 3 expected only `AGENTS.md` and `CLAUDE.md`, but all agents also named the file-map documents, which is correct. Earlier "partial" and "fail" results of checks 2 and 3 came from the wording of the test, not from the agent files.
- 2026-12-20, rule changes approved by the owner: agents commit accepted changes after the full check and push only on request; each created or changed page must be SEO-optimized (`../DESIGN-SYSTEM.md` §8). smoke-test check 2 is pending again.
- `AGENTS.md` restructured to agent-standard 1.0 with the Writing rules block 1.5 and the Language and delegation section 1.0 (documentation language: English).
- The site specification moved from `AGENTS.md` to `docs/spec.md` without changes to its meaning.
- 2026-12-20: "Commands" and "Repository map" in `AGENTS.md` made shorter, so that the chain with the workspace `AGENTS.md` stays within 24 KB; the CSS bundle does not change (18434 bytes).
- Added `docs/state/current.md`, `docs/agent-smoke-test.md`, `tools/agent-standard/check-agents.ps1`. `.gemini/settings.json` reads `AGENTS.md` only. `README.md` and `TASK.md` point to `AGENTS.md` and `docs/spec.md` instead of `CLAUDE.md`.

## In progress
- —

## Next step
1. The owner submits `https://petrachuk.com/sitemap-index.xml` in Google Search Console and Yandex Webmaster.
2. Run the smoke-test in one agent that is not from Anthropic. In Claude Code, repeat checks 2 and 3.

## Open questions
- In `ExperienceRow.astro`, the arrow icon can wrap alone onto a new line after a long title (seen on `/ru/` at 1280 px, 2026-12-30). Recommended: keep the icon with the last word of the title.
- `npm run format` changes unrelated lines: Prettier rewrote quotes and line breaks in the four card components (2026-12-30). Do not run it in a content or style task until the owner decides about the format.
- Open owner decisions and deferred defects are in `TASK.md`, section "Open questions for the owner".
- Defect D3 is resolved (2026-12-20): Tailwind scans only `src/`; the CSS bundle is 17019 bytes (was 18434). See `TASK.md`.

## Checks not run
- smoke-test pending after the change of `AGENTS.md` on 2026-12-22.
- smoke-test pending: `docs/agent-smoke-test.md` in one agent that is not from Anthropic. In Claude Code (2026-12-20): checks 1, 5, 6 pass; checks 2, 3, and 4 are partial (check 4: the answer is correct, but the agent did not open `docs/spec.md`). Details: the results table in `docs/agent-smoke-test.md`.
