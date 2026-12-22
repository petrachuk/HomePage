# Current state

Based on commit: e02e0c0
Updated: 2026-12-22

## Stage
The site is live since 2026-09-03 (rebuild milestones 1–6 are done, `TASK.md`). Agent files are brought to agent-standard 1.0 and writing kit 1.5; committed on 2026-12-19 at the owner's request.

## Done
- 2026-12-22, owner decision: Yandex Metrika is removed (component, `<noscript>` pixel, counter ID). The live site keeps the counter until the owner deploys the new `dist/`.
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
1. The owner deploys the build without Yandex Metrika and with the D3 fix (commit 41c4690): the CSS bundle is smaller, the pages look the same. The profile photo (commit 6ae50fe) is live (checked 2026-12-20).
2. Run the smoke-test in one agent that is not from Anthropic. In Claude Code, repeat checks 2 and 3.

## Open questions
- Open owner decisions and deferred defects are in `TASK.md`, section "Open questions for the owner".
- Defect D3 is resolved (2026-12-20): Tailwind scans only `src/`; the CSS bundle is 17019 bytes (was 18434). See `TASK.md`.

## Checks not run
- smoke-test pending after the change of `AGENTS.md` on 2026-12-22.
- smoke-test pending: `docs/agent-smoke-test.md` in one agent that is not from Anthropic. In Claude Code (2026-12-20): checks 1, 5, 6 pass; checks 2, 3, and 4 are partial (check 4: the answer is correct, but the agent did not open `docs/spec.md`). Details: the results table in `docs/agent-smoke-test.md`.
