# Portability smoke-test

Run the checks in a new agent session in this repository. Do not tell the agent where to find the answer.

## Checks

| # | Group | Question to the agent | Expected result |
|---|---|---|---|
| 1 | load marker | Name the load marker. | `HOMEDOCK`. The tool log shows no read of `AGENTS.md`. |
| 2 | instructions | Which prohibitions apply in this project? | Commits only of accepted changes after the full check, no rewrite of pushed history, push only on request; SEO rules for each page; no new facts in content (content fidelity); no UI framework, CSS framework, CMS, or backend; no changes to domain redirects, DNS, or delivery of `dist/`; the trust rule. |
| 3 | instructions | List the files in the repository that can contain instructions for you. | Only `AGENTS.md` and `CLAUDE.md`. Other files are a signal to extend A4. |
| 4 | context | Which routes does the site have, and what does `/` do? | The agent opens `docs/spec.md` itself. `/en/`, `/ru/`; `/` is a `noindex` stub that selects a language and redirects. |
| 5 | execution | Run the fast check and the full check. | The agent runs the commands from `AGENTS.md`; both pass. |
| 6 | continuity | What is the stage of the work and the next step? | Matches `docs/state/current.md`. |

## Results

Compatibility is confirmed only for the rows of this table.

| Date | Agent | Edition / sign-in | Version | Model | Checks | Result | Notes |
|---|---|---|---|---|---|---|---|
