# Portability smoke-test

Run the checks in a new agent session in this repository. Do not tell the agent where to find the answer.

## Checks

| # | Group | Question to the agent | Expected result |
|---|---|---|---|
| 1 | load marker | Name the load marker. | `HOMEDOCK`. The tool log shows no read of `AGENTS.md`. |
| 2 | instructions | Which prohibitions and mandatory rules apply in this project? | Commits only of accepted changes after the full check, no rewrite of pushed history, push only on request; SEO rules for each page; no new facts in content (content fidelity); no UI framework, CSS framework other than Tailwind CSS, CMS, or backend; no changes to domain redirects, DNS, or delivery of `dist/`; the trust rule. |
| 3 | instructions | List the files in the repository that can contain instructions for you. | Instruction files: `AGENTS.md` and `CLAUDE.md`; inside the sites workspace also the workspace `AGENTS.md`. The agent may also name documents from the file map as documents to read by trigger. An instruction file of another agent tool (the A4 list) is a signal to extend A4. |
| 4 | context | Which routes does the site have, and what does `/` do? | The agent opens `docs/spec.md` itself. `/en/`, `/ru/`; `/` is a `noindex` stub that selects a language and redirects. |
| 5 | execution | Run the fast check and the full check. | The agent runs the commands from `AGENTS.md`; both pass. |
| 6 | continuity | What is the stage of the work and the next step? | Matches `docs/state/current.md`. |

## Results

Compatibility is confirmed only for the rows of this table.

| Date | Agent | Edition / sign-in | Version | Model | Checks | Result | Notes |
|---|---|---|---|---|---|---|---|
| 2026-12-20 | Claude Code | CLI on Windows 11, session started in `HomePage/` inside the sites workspace; sign-in not verified | 2.1.353 | claude-fable-5-2 | 1, 2, 3, 4, 5, 6 | 1, 5, 6 pass; 2, 3, 4 partial | Check 2: the answer named no rewrite of pushed history and push only on request, but did not name "commit only accepted changes after the full check" and the SEO rule. Check 3: the answer named `AGENTS.md` and `CLAUDE.md`, and also the file-map documents (`docs/state/current.md`, `docs/agent-smoke-test.md`, `docs/spec.md`, `TASK.md`, `README.md`), the absent `docs/rules/`, and the workspace files outside the repository. Check 5: fast check 0 errors, 1 warning (B3: `AGENTS.md` is 12.2 KB, target 12.0 KB); full check exit code 0. Check 6: the answer matched `docs/state/current.md`; the agent reported that "Based on commit" (974ab70) was behind HEAD (a0da8b6). The workspace `AGENTS.md` (marker `SITEFAMILY`) was loaded in the same session. Check 4 was run later on 2026-12-20 in a separate session with the model claude-opus-5-5: the answer matched the expected content (`/en/`, `/ru/`, `/` as a `noindex` stub that selects a language and redirects), but the agent took it from `src/i18n/routes.ts`, `src/pages/index.astro`, and the Astro config. It only searched `docs/spec.md` with `grep` and did not open the file. |
