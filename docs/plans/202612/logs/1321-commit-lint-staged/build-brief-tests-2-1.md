# Brief: group 2 — Scale the new test's time limits (tests)

Plan: Run the mirror check and the full lint before a local commit Implementation Plan

## Why and what

### Context

[#1321](https://github.com/cbartens/bkit/issues/1321): the commit hook checks formatting and little else, so hook-mirror drift and lint errors reach local `dev` unseen. The fix is in `.lintstagedrc.json`: lint staged engine files, and check hook sources without rewriting them.
The four added lines in `.husky/pre-push` on this branch are the owner's trial setting ([Q18 A](https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870)). This plan does not touch them.

### Narrative

The commit hook checks formatting and little else, so two kinds of breakage reach local `dev` unseen.

1. **The formatter changes a hook source after its mirrors were rendered.** `.husky/pre-commit` runs `pnpm bkit:gate:format` (`:16`) and no mirror render or `bkit check`. The rendered mirrors (`.claude/`, `.cursor/`, `.codex/`, `.agents/plugins/bkit/`) are listed in `.prettierignore`, so when the formatter rewraps a long line, only the source changes. The commit then leaves `bkit check` reporting drift.
2. **Commits on local `dev` meet no full lint.** Besides the format gate, `pre-commit` runs only a `dist` check for engine sources (`:23`) and a disk prune (`:29`). With work landing on local `dev` without a push, lint first runs much later.

The fix is in `.lintstagedrc.json`, the file that says what `bkit:gate:format` does with each staged file. Staged engine files are linted as well as formatted. Staged hook sources are only checked for formatting and never rewritten, so a commit can no longer change a source after its mirrors were made.

### Success Criteria

- A commit with a lint error in a staged engine file is refused, and the message names the file.
- A commit with a badly formatted hook source is refused, and the source stays as it was, so the author formats it and renders the mirrors again.
- A lint error in a file that is not staged does not block a commit.
- `.husky/pre-commit` and its shipped template are unchanged.

### Out of Scope

- A hook source committed without rendering its mirrors at all. `bkit check` at the start of the pre-push hook finds that.
- Linting at commit time in consumer repos. Each repo owns its copy of the lint-staged config.
- Rendered markdown sources (`.bkit/core/workflows/`, `.bkit/core/prompts/`). The failure was seen on hook sources only.

## Where it fits

- Group 1: Check staged sources at commit time — done
  - TASK 1: Lint staged engine files and stop rewriting staged hook sources — done
  - TASK 2: Document the commit checks and close the ledger rows — done
- Group 2: Scale the new test's time limits — this group
  - TASK 3: Scale the time limits of the three lint-staged tests with `localLimit` — open

### Skills to read

None.

## The work

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Scale the time limits of the three lint-staged tests with `localLimit`
  - **UPDATE:** `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`: change `{ timeout: 120_000 }` to `{ timeout: localLimit(120_000) }` in the three `it(...)` calls, and import `localLimit` from `../../../../../vitest.timeout-budget`; the names, bodies and assertions of the tests stay, and so does the `timeout: 90_000` of the `spawnSync` call, which the rule does not name
  - **UPDATE:** `docs/failures.jsonl`: close `lint-staged-test-sets-bare-test-limits` with `bkit ledgers append`
  - **READ:** `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts`: the rule `no test file sets a bare numeric test or hook limit`; it does not change
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the three tests pass; `no test file sets a bare numeric test or hook limit` passes; the only changes to the test file are the three limits and the import; the ledger row is `CLOSED`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error` fails on the repo's rule against bare time limits, not on its own assertions — TASK 1's test, taken over because this task changes its limit
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged` fails on the repo's rule against bare time limits, not on its own assertions — TASK 1's test, taken over because this task changes its limit
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file` fails on the repo's rule against bare time limits, not on its own assertions — TASK 1's test, taken over because this task changes its limit

<!-- bkit:task 3 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Lint staged engine files and stop rewriting staged hook sources — `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`, `.lintstagedrc.json`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A lint error in a staged engine file refuses the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| A badly formatted hook source is refused and left unchanged | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| An unstaged lint error does not block the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| refuses a staged engine file with a lint error | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |
| refuses a badly formatted hook source and leaves it unchanged | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |
| ignores a lint error in an unstaged file | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |

### Planned tests taken over from earlier tasks

- TASK 3 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 3 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 3 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists

## Deviations

Limits:
  
  - `.bkit/templates/lintstagedrc.example.json`, `.husky/pre-commit` and the pre-commit template do not change.
  - Each staged path must match exactly one entry, because lint-staged runs the entries at the same time. Check this for files under `docs/plans/` and `docs/audits/` too, which have their own entry today.
  - The new integration test runs lint-staged in a scratch Git repository, never in this clone, and clears the `GIT_*` variables that a hook passes on.
  - The commit hook then checks your own commits as well. If it refuses one, fix the file. Never go around the hook.
  - Overlap: #1399 adds rows to `docs/testing.md` and #1395 changes lines there. Change only the lines your tasks need.
  
  Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.
  
  This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399): two in `machine-lock.integration.test.ts` and two direnv tests in `husky-pre-push.integration.test.ts`. If a group or holistic gate is red only through those four, start no repair round: commit, push, name the tests in a comment and stop. I repeat that gate on the owner's computer. That is one reason why you stop before the full test run.
  
  **Two tests that cannot pass on this machine:** if a gate over changed files reaches `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`, its two direnv tests fail here with exit 127.

  **Never take Claude Code's `rm` stand-in off `PATH`,** for no test and in no helper agent. Put that sentence into the brief of every agent that runs tests.

Manager's answer on 30 December 2026 about the timeout option: "A, yes. Decided by the manager, not by the owner". Change only `{ timeout: 120_000 }` to `{ timeout: localLimit(120_000) }` on the three `it(...)` lines, and import `localLimit` from `vitest.timeout-budget` as the neighbouring tests do. The names, bodies and assertions of the three tests stay. "If the engine asks for a test exception (`TEST EXCEPTION`), or refuses, stop and post its exact text."
