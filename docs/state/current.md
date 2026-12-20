# Current state

Based on commit: 6ae50fe
Updated: 2026-12-19

## Stage
The site is live since 2026-09-03 (rebuild milestones 1–6 are done, `TASK.md`). Agent files are brought to agent-standard 1.0 and writing kit 1.5; committed on 2026-12-19 at the owner's request.

## Done
- 2026-12-20, rule changes approved by the owner: agents commit accepted changes after the full check and push only on request; each created or changed page must be SEO-optimized (`../DESIGN-SYSTEM.md` §8). smoke-test check 2 is pending again.
- `AGENTS.md` restructured to agent-standard 1.0 with the Writing rules block 1.5 and the Language and delegation section 1.0 (documentation language: English).
- The site specification moved from `AGENTS.md` to `docs/spec.md` without changes to its meaning.
- 2026-12-20: "Commands" and "Repository map" in `AGENTS.md` made shorter, so that the chain with the workspace `AGENTS.md` stays within 24 KB; the CSS bundle does not change (18434 bytes).
- Added `docs/state/current.md`, `docs/agent-smoke-test.md`, `tools/agent-standard/check-agents.ps1`. `.gemini/settings.json` reads `AGENTS.md` only. `README.md` and `TASK.md` point to `AGENTS.md` and `docs/spec.md` instead of `CLAUDE.md`.

## In progress
- `dist-verify/` (untracked) is a verification build from 2026-09-03. It is not in `.gitignore`.

## Next step
1. The owner deploys the profile-photo change (commit 6ae50fe) if it is not live yet.
2. Run the smoke-test.

## Open questions
- Open owner decisions and deferred defects are in `TASK.md`, section "Open questions for the owner".
- The new files `tools/agent-standard/check-agents.ps1` and `docs/agent-smoke-test.md` add two unused CSS utilities (`.absolute`, `.table`; the CSS bundle grows from 18385 to 18434 bytes) because Tailwind scans the whole repository (`TASK.md`, defect D3). The fix is an `@source not` directive in `src/styles/global.css`; the owner deferred this fix for D3.

## Checks not run
- smoke-test pending: `docs/agent-smoke-test.md` in Claude Code and in one agent that is not from Anthropic.
