## Session Prompt — this run's, newer than everything below

#1321 publish=false

## Issue description — oldest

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

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Another agent has an unfinished engine file in the same checkout | It is not staged, so it does not block the commit |
| A staged file could match two entries | Each staged file matches exactly one entry, because lint-staged runs the entries at the same time |
| The commit only deletes engine files | Nothing to lint; the commit goes on |
| A test file under `.bkit/core/engine/` is staged | Formatted and linted like any other engine file |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| A lint error in a staged engine file refuses the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` |
| A badly formatted hook source is refused and left unchanged | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` |
| An unstaged lint error does not block the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` |
| `.lintstagedrc.json` equals the template plus the listed bkit-only edits | unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Check staged sources at commit time
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Lint staged engine files and stop rewriting staged hook sources
  - **UPDATE:** `.lintstagedrc.json`: for `.bkit/core/engine/**/*.ts`, run `prettier --write --ignore-unknown`, then `pnpm bkit:lint:file`; for `.bkit/core/hooks/*.js`, run `prettier --check`; exclude both from the catch-all entry
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: record the new entries as `bkit-only` edits of `lintstagedrc.example.json`
  - **CREATE:** `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`: run lint-staged with this repo's config in a scratch git repo
  - **READ:** `package.json`: the `bkit:lint:file` and `bkit:gate:format` scripts
  - **DONE WHEN:** the four tests pass, and each path under `.bkit/core/engine/` and `.bkit/core/hooks/` matches exactly one entry
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error` fails on the run exiting 0
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged` fails on the source being rewritten
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file` fails on the config having no lint entry that names the staged files
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `lintstagedrc.example.json` fails on the listed bkit-only edits missing from `.lintstagedrc.json`
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Document the commit checks and close the ledger rows
  - **UPDATE:** `docs/deployments.md`: the `Pre-commit:` line (`:613`) names the staged lint, and what to do when a hook source is refused: format it, run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, then stage the source and its mirrors
  - **UPDATE:** `docs/testing.md`: add the new integration test
  - **UPDATE:** `docs/failures.jsonl`: close `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift` and `local-dev-commits-skip-full-lint` with `bkit ledgers append`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both ledger rows are `CLOSED`, and the docs describe what the commit hook checks
  - **TEST FIRST:** n/a — docs
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

None open.

- **Decided (owner, 2026-12-27): check staged files only.** Several agents share one checkout, and a full lint would let one agent's unfinished file block everyone's commits.
- **Speed did not decide it.** Measured on 2026-12-27: two files lint in 0.9 s, and the full lint takes 1.5 s.
- **Accepted limit:** an error that a commit causes in a file outside the commit is still found later, at the push.
- **Sensitive-file change the owner approved with that answer:** `.lintstagedrc.json`, as written in TASK 1.

### Breaking Changes & Naming

None. The shipped `lintstagedrc.example.json` and `.husky/pre-commit` templates do not change.

### Out of Scope

- A hook source committed without rendering its mirrors at all. `bkit check` at the start of the pre-push hook finds that.
- Linting at commit time in consumer repos. Each repo owns its copy of the lint-staged config.
- Rendered markdown sources (`.bkit/core/workflows/`, `.bkit/core/prompts/`). The failure was seen on hook sources only.

### How it was found

Seen on real commits; raised by the 202612 failures audit.

### References

**Audit reports:** docs/audits/202612/failures.md (findings failures-29, failures-35)

- Audit parent: [#345 — Failures triage](https://github.com/cbartens/bkit/issues/345)
- Related: [#818 — Decide pre-push lint/typecheck scope: CI push base or whole repo](https://github.com/cbartens/bkit/issues/818) (the push hook, not the commit hook)
- `docs/failures.jsonl` key `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift`
- `docs/failures.jsonl` key `local-dev-commits-skip-full-lint`

## Issue comment — posted 2026-12-27T02:31:14.000Z

Ready to build (27 December 2026): the description now has task blocks, and `next:design` became `next:build`.

**Owner decision, 27 December 2026:** check staged files only. Several agents share one checkout, so a full lint would let one agent's unfinished file block everyone's commits. Speed did not decide it: two files lint in 0.9 s and the full lint takes 1.5 s.

**Changed from the earlier "smallest fix":** the commit hook does not render the mirrors again. It refuses a badly formatted hook source instead of rewriting it, so the source can no longer change after its mirrors were made. A hook source committed without rendering its mirrors is still found by `bkit check` before a push.

## Issue comment — posted 2026-12-30T00:49:51.000Z

Answered: A) Accept, by owner, 30 December 2026, 02:00 UTC

**Corrected on 30 December 2026: the lint step finds faults only in test files. Read this with the question: https://github.com/cbartens/bkit/issues/1321#issuecomment-8205479767**

**Q31 — Do you accept the plan of [#1321 — Run the mirror check and the full lint before a local commit](https://github.com/cbartens/bkit/issues/1321), including its one protected file?**

**Background:** the commit hook checks little more than formatting today. So a lint error (a code fault that the lint tool finds) can reach local `dev` unnoticed. The formatter can also change a hook file after its installed copies were made, and `bkit check` then reports a difference. This build closes both gaps. It is small: two tasks, and no source file shared with a running build. It takes a free cloud place, to use the weekly allowance before its reset.

**What changes with A:**

1. **`.lintstagedrc.json`** (protected, because it controls a check). This file says what happens to each file in a commit:
   - Engine files (`.bkit/core/engine/**/*.ts`) are formatted as today, and then linted. A lint error stops the commit.
   - Hook files (`.bkit/core/hooks/*.js`) are only checked. A badly formatted one stops the commit and is no longer rewritten.
   - Every other file is treated as today.
2. **`.bkit/core/engine/audits/repo/dogfood-templates.test.ts`** (protected): the list of bkit's own differences from the shipped template gets these new entries.
3. A new integration test, two docs and two ledger rows.

**Why only you can decide:** both edits change what a check does. The issue says that you approved the first one on 27 December with your answer "check staged files only". I found no decision record of it, and I don't count an issue text as your answer, so I'm asking here.

**What it does not do:** nothing changes for consumers. The shipped template and `.husky/pre-commit` stay as they are. An error that a commit causes in a file outside the commit is still found only at the push.

- A) Accept the plan and both protected edits. If the plan that the build writes goes beyond this, I ask again.
- B) Do not build this now.

Recommended: A) Accept — step 4, goal `Checks over instructions`: the check runs when the fault is made. Two files lint in 0.9 s, measured on 27 December.
Default if unanswered: the build writes its plan, then waits at the plan review.

**Who can answer:** only you, in the manager's chat.

## Issue comment — posted 2026-12-30T00:58:56.000Z

### Cloud build paused at the plan review: waiting for Q31

The plan is written and pushed. Nothing is built. The run needs the owner's answer on the branch before it goes on.

- **Pushed commit:** `bf489468d5082cfd1f0ef4cfb2c5066e01d67f49` on `feat/1321-commit-lint-staged`
- **Plan:** [1321-commit-lint-staged-plan.md](https://github.com/cbartens/bkit/blob/feat/1321-commit-lint-staged/docs/plans/202612/1321-commit-lint-staged-plan.md) (one group, two tasks, four planned tests; the plan check found 0 problems)
- **Question file:** [build-decision-1-1.md](https://github.com/cbartens/bkit/blob/feat/1321-commit-lint-staged/docs/plans/202612/logs/1321-commit-lint-staged/build-decision-1-1.md)

**Check this first: the lint covers less than the issue suggests.** `.oxlintrc.json` switches rules on only for `*.test.ts` files. An engine file that is not a test is passed to the lint tool, but no rule applies to it, so no lint error in it can stop a commit. `pnpm lint` has the same limit today. The plan adds no lint rules, and its lint tests use `*.test.ts` files. Q31 says "A lint error stops the commit" for all engine files, so the owner should know this before answering.

**Protected files**

The convert step wrote `None` under `Sensitive-file changes`, so I corrected it. It now names both files:

1. `.lintstagedrc.json`
   - New entry `.bkit/core/engine/**/*.ts`: `prettier --write --ignore-unknown`, then `pnpm bkit:lint:file`.
   - New entry `.bkit/core/hooks/*.js`: `prettier --check`.
   - The catch-all becomes `!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)`, with the same command.
   - The `docs/{plans,audits}/**/*.md` entry stays as it is.
2. `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: the empty `edits` list of `lintstagedrc.example.json` gets `bkit-only` edits for exactly those differences. No other entry or assertion changes.

I found no other file in the tasks that controls a check, a guard or the word limits.

**In the plan, but not in the issue**

- The exact catch-all pattern above. I ran the four patterns over all 15,531 tracked files with the matcher library that lint-staged uses: each path matches exactly one entry, including those under `docs/plans/` and `docs/audits/`.
- The lint limit above, as an assumption to check first.
- Task 1, more files to read: `.oxlintrc.json`, `template-copies.integration.test.ts` and `no-node-modules-symlink.test.ts`.
- Task 1, a stricter "done when":
  - The refusal names the file.
  - Paths under `docs/plans/` and `docs/audits/` also match exactly one entry.
  - The new test runs only in a scratch repository, with the `GIT_*` variables cleared and no `node_modules` symlink.
  - `.husky/pre-commit`, its template and `lintstagedrc.example.json` stay unchanged.
- Task 2: `docs/testing.md` gets one new row in § Key test files, and no other line changes.
- Q31 is listed as an open question. The issue's statement that the owner approved `.lintstagedrc.json` on 27 December is not carried over as an approval.
- A note that the plan does not touch the four trial lines in `.husky/pre-push` ([Q18 A](https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870)).
- The plan template's standard sections: alternatives, documents consulted and reuse inventory.

**Next:** record the answer on the branch and send me the commit:

```bash
bkit decisions apply --by=owner --file="docs/plans/202612/logs/1321-commit-lint-staged/build-decision-1-1.md" --answer=Q1=A
```

`Q1=A` accepts the plan and both protected edits. `Q1=B` stops the run.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T00:59:18.000Z

**Q31, one correction: the new lint step finds faults only in test files.** The options and my recommendation stay the same: https://github.com/cbartens/bkit/issues/1321#issuecomment-8205269396

**What I got wrong:** I wrote that a lint error in an engine file stops the commit. But the lint rules in `.oxlintrc.json` cover only `**/*.test.ts`. The build found this while it wrote the plan. I checked it: an engine file with a leftover `debugger` line and an unhandled promise passes the lint tool, and a test without an assertion is refused.

**What A therefore gives you:**

- A commit with a faulty test file is refused, for example a test that checks nothing. That is the case that was seen for real: `settings.test.ts:337` in commit `2a9bc66c7`.
- A commit with a badly formatted hook file is refused, as described in Q31.
- Other engine files are linted as well, but without any rule they always pass. `pnpm lint` and the push checks behave the same way today.

**What it does not give you:** lint rules for the engine code itself. That would be a separate change, because existing code may then fail. I am not proposing it here.

**The plan is written and matches Q31**, with nothing beyond it: https://github.com/cbartens/bkit/blob/bf489468d5082cfd1f0ef4cfb2c5066e01d67f49/docs/plans/202612/1321-commit-lint-staged-plan.md

My recommendation stays A, by the same step 4, goal `Checks over instructions`.

## Issue comment — posted 2026-12-30T02:38:06.000Z

**Landing review: PASS** (`726feefb7..e9479b840`). A fresh reviewer tested the commit check with real commits in throwaway repositories on macOS, independently of the build.

- **Every file is still formatted once:** all 15,544 files of this repository match exactly one entry, before and after the change. Only the engine and hook files changed their entry.
- **Commits keep working:** partly staged, deleted, renamed and oddly named files, and a commit from a linked worktree. A refused hook file stays exactly as it was, and so does everything else in that commit.
- **Cost:** a commit with two engine files takes about 1 to 3 seconds longer, measured on a busy machine.

**One `MEDIUM` and two `LOW` findings, all fixed in this build** (manager, `Decision order` step 6):

1. `MEDIUM`: the new test does not name the pnpm version for its scratch project. On a machine where Corepack has no default pnpm, 2 of its 3 tests fail. The commit check itself is not affected.
2. `LOW`: the third test fails when it is started with `pnpm -s`.
3. `LOW`: one new row in `docs/failures.jsonl` names the wrong variable.

**Not checked:** the full test suite, Linux and a merge commit. The full suite runs on the owner's computer before the landing.

## Issue comment — posted 2026-12-30T02:38:36.000Z

### Question for the manager: may I change the timeout option on the three `it(...)` lines?

Your landing review came in while I was repairing a red holistic gate. The gate ran after `e9479b840`, so your review did not see it. The two instructions conflict.

**What failed:** the holistic gate is red on one unit test, `no test file sets a bare numeric test or hook limit` in `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts` (1 failed, 11,217 passed, 6 skipped). It names only our new `lint-staged.integration.test.ts`. The two direnv tests are not involved, so the repair you already allowed does not apply.

**Why it conflicts:** the bare limits are the `{ timeout: 120_000 }` options on the three `it(...)` lines. You asked me to change only `beforeEach` and `env()` and to leave the three test cases as the red run recorded them. The rule reads the text of those lines, so no change to the setup code can satisfy it.

**Q1 — Timeout option:** May I change only that option on the three lines?

- A) Yes: replace `{ timeout: 120_000 }` with `{ timeout: localLimit(120_000) }` on the three `it(...)` lines and add the import. `localLimit` is the helper that the repo's other tests use. Names, bodies and assertions stay.
- B) No: the lines stay, and I hand over with the holistic gate red on this one test.

Recommended: A) Yes — step 1: B leaves a repo rule broken, and your full test run would fail on the same test.
Default if unanswered: I wait. I do not change those lines.

**Meanwhile:** your three findings are being fixed in the setup code and the ledger row. I push nothing new until this is answered. The pushed code is still `e9479b84097819bd25e0dc046e0bfb5eda658df8`.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T02:42:37.000Z

**Landing-review findings fixed locally; still waiting for the answer to Q1**

This adds to [my question Q1 about the timeout option](https://github.com/cbartens/bkit/issues/1321#issuecomment-8207603869). Nothing new is committed or pushed for these fixes: the remote branch is still at `e9479b84097819bd25e0dc046e0bfb5eda658df8`.

**The three findings are fixed** in `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` (only `beforeEach` and `env()`) and `docs/failures.jsonl`:

<!-- prettier-ignore -->
| Finding | Fix | Proof |
| --- | --- | --- |
| `packageManager` missing in the scratch repo | `beforeEach` copies it from the repo's `package.json` | With `pnpm` started through Corepack and a cache holding only 10.34.9: 2 of 3 tests failed before, 3 of 3 pass after |
| `pnpm -s` breaks one case | `env()` drops `npm_config_reporter` | `pnpm -s bkit:test:file` on the file: 3 of 3 pass, exit 0 |
| Ledger row | Cause corrected to `npm_config_reporter` and row closed | Row reads `CLOSED` |

The holistic gate has not been rerun since the `packageManager` edit.

**New fact for Q1.** Option A changes lines inside the three planned tests. The engine refuses that after the recorded red run: "the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION" (`.bkit/core/engine/commands/workflow/tests.ts:4152`). So A also needs your approval to take over these three tests: they are named in a fix task and get a new red run. An ordinary code fix is not enough.

**Q1 — Timeout option:** may I change `{ timeout: 120_000 }` to `{ timeout: localLimit(120_000) }` on the three `it(...)` lines, add the import, and take over the three planned tests for it?
A) Yes — I make only that edit through the takeover route, then finish up to Step 11. If the engine refuses, I stop and report its exact text.
B) No — I commit the setup fixes and hand over with the holistic gate red on this one rule.
Recommended: A) Yes — step 1: the repo's own rule forbids bare limits, and the test names and assertions stay the same.
Default if unanswered: the run waits for you.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:03:29.000Z

**Landing review of the small fix: PASS** (`e9479b840..f90e44ceb`, read and run by the manager on the owner's computer)

Only `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` and ledger rows changed. All three tests keep their names and every assertion. The three points from the last review are done.

<!-- prettier-ignore -->
| Run of that test file | Result |
| --- | --- |
| Normal | 3 of 3 pass |
| With `npm_config_reporter=silent`, as `pnpm -s` sets it | 3 of 3 pass |
| With a home folder that has only the pinned pnpm 10.34.9 cached | 3 of 3 pass |
| `vitest-timeout-budget.test.ts` (no bare time limits) | 19 of 19 pass |

With nothing cached at all, two of the three still fail, because Corepack then wants to download pnpm and the tests refuse network access. That is expected: a machine that installed this repository's packages has that version.

Next: the last checks in the cloud, then the full test run on the owner's computer.

## Issue comment — posted 2026-12-30T03:17:44.000Z

**Build paused at Step 11: four questions from Build Challenge round 1**

Pushed: `9f8feb911dc7c9f6d8bb5b7f28c101c2e61f3c0a`. The full findings are tasks 4 to 7 of the plan, and the questions are in `docs/plans/202612/logs/1321-commit-lint-staged/build-decision-1-2.md`.

**Done since your answer A on the timeout option**

- The three tests use `localLimit(120_000)`. The engine recorded them as `taken-over` through a new plan task (TASK 3), with no refusal and no test exception. Prettier also re-wrapped the second `it(...)` call; no name or assertion changed. The `spawnSync` limit stays, because the rule does not name it.
- Your three review findings are committed (`4aabf8802`) and recorded as a manager-directed fix.
- The holistic gate passes: 11,218 tests passed, 6 skipped. Stage `graph` was skipped, because `graphify` is not installed here.

**Q1 — Task 4 C1-1 [.lintstagedrc.json:6]:** Should a refused commit stop wiping an edit that another agent saved in the same checkout while the check ran? Today it wipes it: when a check fails, lint-staged resets the checkout to a copy it took before the check. I reproduced the loss in a scratch repo. Before this build almost no commit was refused, so this loss is new in practice. The check takes under a second. Severity: HIGH.

The fix I would build runs the checks in a pass of their own that writes nothing and takes no copy, and then runs the formatter as today. In scratch repos that checks pass kept the other agent's edit and the author's own unstaged edits. It still left the other agent's edit staged. I have not tested the two passes together yet. Adding only a flag to today's single pass is not safe: it left conflict markers in the author's file. "Fix now" approves these protected changes:

- `package.json`: `bkit:gate:format` runs lint-staged twice, first with `--config .lintstagedrc.checks.json --no-stash`, then as today
- `.lintstagedrc.checks.json` (new): the lint of staged engine files, and `prettier --check` for the hook sources
- `.lintstagedrc.json`: the engine entry goes away and the catch-all formats those files again; hook sources stay left out of it
- `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: the recorded differences follow

A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on, with the changes listed above
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a protected-file change or accept this risk; on the evidence I would pick B
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 5 C1-2 [.lintstagedrc.json:7]:** Should the commit check also cover the eight hook sources that it misses today? They are the four files in `.bkit/core/.opencode/plugin/*.js` and the four in `.bkit/core/.agents/plugins/bkit/hooks/*.cjs`. The formatter still rewrites them at commit, so their rendered copies can go out of date, which is the fault this issue closes for `.bkit/core/hooks/*.js`. Severity: MEDIUM. Your approval "Q31 A" names only the first folder. "Fix now" approves checking these two paths without rewriting them, in `.lintstagedrc.json` (or in the new checks file, if Q1 is B) and in the recorded differences in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on, and covers both paths
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a protected-file change; on the evidence I would pick B
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — Task 6 C1-3 [.lintstagedrc.json:6]:** Is it acceptable that, in a rare case, an unstaged file can still block a commit? The lint reads the types of imported files from the checkout. If another agent makes a function async in an unstaged file, a clean staged test that calls it is refused. The plan says that an unstaged file does not block a commit. Severity: MEDIUM. "Fix now" keeps the check as it is and only corrects the text: the first `Edge Cases` row of the plan and the `Pre-commit:` line of `docs/deployments.md` name this limit.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on, and corrects the two texts only
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can narrow a promise that the plan makes; on the evidence I would pick B
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q4 — Task 7 C1-4 [.lintstagedrc.json:7]:** This is the same lost edit as Q1, found by the second reviewer. Should it be closed by the fix of Q1? "Fix now" adds no other change: the fix and test of Task 4 cover it. Pick the same letter as in Q1. Severity: MEDIUM.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on, and the fix of Q1 closes this item
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — it follows your answer to Q1
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Q1 and Q2 change protected files, so they need the owner's words. A fifth finding is older than this build and is recorded as a deferral: an edit that another agent saves while a passing check runs goes into that commit unchecked.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-30T03:21:12.000Z

Answered: Q49 A Build the private copy, with the eight extra files, by owner, 30 December 2026, 03:30Z

## Q49 — May #1321 check a private copy of the staged files, so that a refused commit wipes nobody's work?

[#1321 — Run the mirror check and the full lint before a local commit](https://github.com/cbartens/bkit/issues/1321)

**In short:** the last review found a serious fault (`HIGH`). When the new commit check refuses a commit, it can wipe an edit that another agent saved in the same checkout at that moment. I reproduced it. I found a small fix that solves all four of the build's questions at once, and I recommend it. This replaces the [build's four questions](https://github.com/cbartens/bkit/issues/1321#issuecomment-8208421890).

**Why it happens:** the check runs inside `lint-staged` (the tool that formats staged files at a commit). When a step fails, `lint-staged` puts the whole checkout back to a copy it took before the step. Anything saved in between is gone. Until now a commit was almost never refused, so this almost never happened. This build adds checks that do refuse commits.

**The fix:** a small script first copies exactly what is staged into a temporary folder under `tmp/`, checks it there and deletes the folder. `lint-staged` then only formats, as it does today. In my test it took 0.35 seconds.

I tried three ways in scratch repositories:

<!-- prettier-ignore -->
| Case | The build as it is | The build's own proposal | Private copy |
| --- | --- | --- | --- |
| Refused commit: another agent's edit | **lost** | kept, but **left staged**, so it goes into the next commit | kept, not staged |
| Accepted commit: another agent's edit | goes into the commit | goes into the commit | kept, not in the commit |
| Another agent's unstaged change to an imported file | blocks the commit | not tested | does not block it |
| A real lint fault or a badly formatted hook source | refused | refused | refused |

**Protected edits you would approve:**

- `scripts/gate/bkit-check-staged.mjs` (new, about 30 lines): the check on the private copy. It lints staged engine files and checks the format of staged hook sources.
- `package.json`: `bkit:gate:format` runs that script first, then `lint-staged`.
- `.lintstagedrc.json`: only formats again. It leaves out the hook sources, which the script checks.
- `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: the recorded differences to the shipped template follow.

**It also covers eight hook sources that the check misses today:** four in `.bkit/core/.opencode/plugin/` and four in `.bkit/core/.agents/plugins/bkit/hooks/`. Your "Q31 A" named only `.bkit/core/hooks/`.

- **A) Build the private copy, with the eight extra files (recommended).** One more fix round, then one more review of only this change.
- **B) Accept the risk.** The build lands as it is, and a refused commit can wipe another agent's edit.
- **C) Stop the build.** The checks stay where they are today, at the push.

**Why A:** `Decision order` step 4, goal `Quality code out`. Several agents work in this checkout every day, so B would lose real work.

**What stays open either way:** `lint-staged` can still wipe an edit when the formatter itself fails, for example on a file with a syntax error. That is older than this build, and projects that use bkit's template have it too. The build records it.

**Until you answer:** only #1321 waits.

Reply in the manager chat: `Q49 A`

## Issue comment — posted 2026-12-30T04:20:23.000Z

**Landing review of the private copy (`bb5cc1c1d..28376f1d0`): PASS**

The reviewer ran real commits in a separate clone while a second process saved files: normal, `-a`, with a path, `--amend`, a merge and partly staged files. Bad files were refused, clean ones went through, and no edit was lost. The script takes 1.4 to 2.3 seconds at a load of about 13.

Three `LOW` points (manager, `Decision order` step 6):

- The reason written for the `--no-ignore` option is wrong, and the option is not needed. It goes, together with the ledger row that repeats the reason.
- No test covers the case that the check itself cannot run. One gets added.
- An interrupted check leaves its copy of about 23 MB in `tmp/`. This one is recorded as a deferral.

## Issue comment — posted 2026-12-30T05:06:15.000Z

## Cloud build handed to the owner's computer

The build is finished to the end of Step 11 and pushed. I stopped before Step 12, as instructed.

- **Pushed commit:** `267cb2d9c8baa4c09e30c7a044655f4fc3f84808` on `feat/1321-commit-lint-staged`. The remote branch is at the same commit, and the working tree is clean.
- **Next:** run the full tests on the owner's computer, then continue at Step 12.
- There is no pull request, no roadmap row and no push to any other branch. I did not release the run lock in this clone.

### What was built

`bkit:gate:format` now first runs `scripts/gate/bkit-check-staged.mjs`. That script makes a private copy of the staged files, lints the staged engine `.ts` files and checks the formatting of the hook sources. `lint-staged` runs after it, for formatting only. This is the owner's answer "Q49 A".

### Results

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| Holistic verify, attempt 4 | PASS |
| Holistic gate, attempt 4 (3 changed files) | PASS: 9 and 2,671 tests passed, 3 skipped |
| Holistic gate, attempt 3 (before the last fix) | PASS: 211 files, 11,218 tests passed, 6 skipped |
| Challenge round 2 | 1 MEDIUM, fixed as TASK 9; 2 LOW, deferred |
| Challenge round 3 | Reviewer 1: CONCERNS, 0 failures, 1 new LOW, deferred. Reviewer 2: PASS. Route: `none` |
| Last push | Exit 0. It printed `trial branch — bkit:gate:min instead of the full gate`; 359 tests passed |

**Not checked here:**

- The full test suite.
- The gate's `graph` part, because graphify is not installed.
- The workflow lint, because `actionlint` is missing.
- `docs/capabilities.md`, because `gh` is not signed in.
- A merge commit with conflicts, and the check while a file is unmerged. No reviewer tried these.

### Your landing review: the three LOW points

1. `--no-ignore` and its comment are gone. **The wrong knowledge row is still there, at line 186 of `docs/knowledge.jsonl`.** I added a `SUPERSEDED` row with the same key instead, because the guard refused the removal:
   > PreToolUse:Edit hook error: [bkit GateGuard] `docs/knowledge.jsonl` is a live hook, permission or ledger file, so an edit tool call never changes it. - Change a hook or permission file through its source in bkit and `bkit upgrade`. - Add ledger rows with `bkit ledgers append`. Repeating the call does not run it.

   Please remove the old line, or accept the superseding row.
2. The test for "the check could not run" is added. It fails when the exit code in the `catch` is removed.
3. The LOW deferral row for the leftover copy is added.

### Open points

**For the owner**

- One MEDIUM finding is deferred as out of goal. An edit that another agent saves while the formatter runs is swept into a commit that passes. The test proposed in that row would already pass; TASK 1 in the `challenge-1` report names one that fails.

**For the manager**

- The approval of the protected edits names tasks 4 and 5. The engine moved the same edit to `dogfood-templates.test.ts` into a new TASK 8, which the approval does not name.
- The four added lines in `.husky/pre-push` are still there, for you to remove before landing (Q18 A).
- The plan's narrative, one `describe` title and a comment in `.husky/pre-commit` still describe the first design.
- A symbolic link staged as an engine `.ts` file and pointing outside the copy passes the lint. None exists, and I logged no row for it.

**Four LOW deferrals, in `docs/deferrals.jsonl`**

- A lint refusal also gives advice about `node_modules`.
- A file hidden with the skip-worktree flag makes commits fail.
- An interrupted check leaves its copy, about 23 MB, in `tmp/`.
- A refused hook source gets only prettier's `--write` advice, with no reminder to render the mirrors again.

### List for #1293 (https://github.com/cbartens/bkit/issues/1293)

<details>
<summary>Times (UTC, 30 December)</summary>

<!-- prettier-ignore -->
| Time | Event |
| --- | --- |
| 00:49:39 | Start |
| 00:51:59 / 00:52:49 / 00:53:07 | Step 1 / Step 2 / Steps 3 and 4 |
| 00:56:25 | Converted plan back |
| about 00:58:40 | Pause pushed; resumed 02:05:14 |
| 02:05:38 / 02:06:39 | Step 5 / Step 7 brief |
| 02:09:14 / 02:17:42 / 02:20:14 | Group 1: tests red / code committed / verified |
| 02:24:07 / 02:29:35 | Holistic verdict / gate red |
| 02:41:21 | Repair back, then a pause; resumed 02:50:42 |
| 02:54:20 | Group 2 tests red |
| about 03:02 | Push done |
| 03:02:08–03:07:39 | Holistic gate 2 |
| about 03:14 | Challenge round 1 back |
| 03:15:52 | Pause; push about 03:17; resumed 03:35:17 |
| 03:39:14 / 03:39:19 | Group 3: tests back / red |
| about 03:48 / 03:51:17 | Group 3: code back / committed after the takeover |
| 03:52:42 | TASK 8 recorded |
| 03:57:41–04:02:14 | Group 3 gate, after its verify |
| about 04:03 | Push |
| 04:04:54–04:06:57 | Group 4 |
| about 04:09 to 04:13:59 | Holistic verify 3 back, then holistic gate 3 |
| 04:24:41 | Challenge round 2 back |
| 04:26:23 / 04:42:23 / 04:45:27 | Group 5: tests red / code committed / verified |
| about 04:48 to 04:52:26 | Holistic verify 4 back, then holistic gate 4 |
| about 04:53 | Push |
| 05:03:14 | Challenge round 3 back |
| about 05:05 | Last push |

</details>

**Push durations:** the first took about 1.5 minutes. The others took roughly 1 to 1.5 minutes; I did not time them exactly.

<details>
<summary>Agents, and whether the report came back in the same turn</summary>

- **Same turn:** install-skills; holistic verify 1 and 2; plan-tests for groups 2, 4 and 5; plan-tasks for groups 2 and 4; plan-verify for groups 2, 4 and 5.
- **Later turn** (started in the background although foreground was requested): plan-convert; plan-tests, plan-tasks and plan-verify for group 1; gaps-remediate; plan-tests, plan-tasks (and its two resumes) and plan-verify for group 3; holistic verify 3 and 4; plan-tasks for group 5 (and its resume); both reviewers in all three challenge rounds.

</details>

<details>
<summary>Refusals</summary>

- `git switch -c` and each `git push` were held once; the repeat worked.
- Group 1 to 2 helpers: a scratch command with `git clean` (tests agent), and removing a path built with `$(...)` (repair agent).
- Round 1 reviewer: "Blocked by bkit Claude Code guardrails: git reset --hard. The guard cannot tell which checkout this acts on… Rule git-reset-hard: repeating the call does not run it."
- Group 3 code agent, in a scratch clone: "bkit guardrails: this command is refused once (git reset)…". It did not repeat the command. It unstaged its probe files with `git rm --cached` instead, which is the refused thing done another way, and it reported this itself.
- Group 3 verifier and both round 2 reviewers, in scratch clones: "Blocked by bkit Claude Code guardrails: skipping git hooks. NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports. Rule no-verify: repeating the call does not run it." This also hit a command that only read the setting.
- Round 2 reviewer 1: "Blocked by bkit Claude Code guardrails: git checkout --force…"
- Round 2 reviewer 2: two `git reset -q` in scratch clones. One of those commands also held a forbidden `git clean -n`, which never ran.
- Group 5 code agent: the knowledge row edit quoted above, and one write outside the repository that was held once (the repeat worked).
- Round 3 reviewer 1: `git config --global`, refused once; "Permission for this command was denied by a built-in Claude Code safety check, not by the user." (`Dangerous rm operation detected`); a `--no-verify` that was its own mistake; and "this command is refused once (a branch switch in the main checkout)" in a scratch worktree.

</details>

<details>
<summary>Steps that did not fit a branch cut from local <code>dev</code>, and other misfits</summary>

- `context diff`, the challenge sizing and the holistic gate measure from `origin/dev`, so they include 10 inherited commits. The challenge was sized "large": 44 files, about 2,500 lines.
- Step 5 was skipped, because it had no anchor.
- `fids parse` found the prompt ambiguous.
- The plan conversion wrote `None` for sensitive files, and the summary comment leaves out the sensitive-file list.
- "progress source unavailable" caused one separate comment per step, plus friction rows.
- The gate counted 3 failures instead of 1, because of nested self-test reports.
- The takeover route needs a refused step first. TASK 3 was added to the plan directly; TASK 8 came from the engine after a refused code step.
- Group 4's start commit is recorded after its test commit, so its group diff is empty.
- The edit guard blocks removing a wrong ledger row, even one that exists only on this branch.

</details>

---
_Generated by [Claude Code](https://claude.ai/code)_

## Plan — docs/plans/202612/1321-commit-lint-staged-plan.md — last committed 2026-12-30T13:28:34.000Z

# Run the mirror check and the full lint before a local commit Implementation Plan

## Context

[#1321](https://github.com/cbartens/bkit/issues/1321): the commit hook checks formatting and little else, so hook-mirror drift and lint errors reach local `dev` unseen. The fix is a check that runs before `lint-staged`: `scripts/gate/bkit-check-staged.mjs` lints the staged engine files and checks the staged hook sources in a private copy, without rewriting them ([Q49 A](https://github.com/cbartens/bkit/issues/1321#issuecomment-8208494294)).
This plan does not change `.husky/pre-push`.

## Narrative

The commit hook checks formatting and little else, so two kinds of breakage reach local `dev` unseen.

1. **The formatter changes a hook source after its mirrors were rendered.** `.husky/pre-commit` runs `pnpm bkit:gate:format` (`:16`) and no mirror render or `bkit check`. The rendered mirrors (`.claude/`, `.cursor/`, `.codex/`, `.agents/plugins/bkit/`) are listed in `.prettierignore`, so when the formatter rewraps a long line, only the source changes. The commit then leaves `bkit check` reporting drift.
2. **Commits on local `dev` meet no full lint.** Besides the format gate, `pre-commit` runs only a `dist` check for engine sources (`:23`) and a disk prune (`:29`). With work landing on local `dev` without a push, lint first runs much later.

The fix is in `bkit:gate:format`, which now runs two steps. First, `scripts/gate/bkit-check-staged.mjs` makes a private copy of the staged files under `tmp/`. There it lints the staged engine files and checks the formatting of the staged hook sources, so a refused commit changes nothing in the checkout, and another agent's unstaged file does not decide the result. Then `lint-staged` formats the staged files, as before. `.lintstagedrc.json` leaves the hook sources out, so a commit can no longer change a source after its mirrors were made.

## Success Criteria

- A commit with a lint error in a staged engine file is refused, and the message names the file.
- A commit with a badly formatted hook source is refused, and the source stays as it was, so the author formats it and renders the mirrors again.
- A lint error in a file that is not staged does not block a commit.
- `.husky/pre-commit` and its shipped template are unchanged.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Another agent has an unfinished engine file in the same checkout | It is not staged, so it does not block the commit |
| A staged file could match two entries | Each staged file matches exactly one entry, because lint-staged runs the entries at the same time |
| Another agent saves a file while the check refuses the commit | The edit stays on disk and unstaged |
| The commit only deletes engine files | Nothing to lint; the commit goes on |
| A test file under `.bkit/core/engine/` is staged | Formatted and linted like any other engine file |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A lint error in a staged engine file refuses the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| A badly formatted hook source is refused and left unchanged | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| An unstaged lint error does not block the commit | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 1 |
| `.lintstagedrc.json` equals the template plus the listed bkit-only edits | unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 1 |
| refuses a staged engine file with a lint error | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |
| refuses a badly formatted hook source and leaves it unchanged | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |
| ignores a lint error in an unstaged file | integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 3 |
| keeps an edit made to another tracked file while it refuses a commit | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 4 |
| refuses a badly formatted host hook driver and leaves it unchanged | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 5 |
| passes a clean staged test while an unstaged engine file makes its import async | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 6 |
| checks only the content of a commit that names its files | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 4 |
| Take over lintstagedrc.example.json from TASK 1 | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 8 |
| refuses a bad engine file and a bad hook source in a commit made with literal pathspecs | Integration | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | 9 |

## Breaking Changes & Naming Review

None. The shipped `lintstagedrc.example.json` and `.husky/pre-commit` templates do not change.

**Sensitive-file changes:**

- `.lintstagedrc.json`: add the entry `.bkit/core/engine/**/*.ts`, which runs `prettier --write --ignore-unknown` and then `pnpm bkit:lint:file`; add the entry `.bkit/core/hooks/*.js`, which runs `prettier --check`; change the catch-all entry to `!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)`, with its command unchanged; keep the `docs/{plans,audits}/**/*.md` entry as it is
- `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: replace the empty `edits` list of `lintstagedrc.example.json` with `bkit-only` edits that record exactly those differences from the shipped template; no other entry or assertion changes

### Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

- **Q31 — Accept the plan and its protected files ([asked on #1321](https://github.com/cbartens/bkit/issues/1321), 30 December 2026):** the plan edits `.lintstagedrc.json` and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, and both change what a check does. Not confirmed yet: the issue records an approval of the first on 27 December, but no decision record of it exists. → The owner answers in the manager's chat.
  - A) Accept the plan and both protected edits. If the plan goes beyond the question, the manager asks again.
  - B) Do not build this now.
  - Recommended: A) Accept — step 4, goal `Checks over instructions`: the check runs when the fault is made.
  - Default if unanswered: the plan waits at the plan review, and nothing is built before the answer is on the branch.
- **Assumption [check this first]:** "a lint error" means an error under the repo's lint rules as they are. `.oxlintrc.json` turns `correctness` off and enables rules only for `**/*.test.ts`, so a floating promise or `debugger` in a non-test engine file passes `pnpm bkit:lint:file`, as it passes `pnpm lint`. → If the owner expects rules on non-test engine files, this plan does not add them, and the lint fixtures of TASK 1 must be `*.test.ts` files.
- **Decided (owner, 2026-12-27): check staged files only.** Several agents share one checkout, and a full lint would let one agent's unfinished file block everyone's commits.
- **Speed did not decide it.** Measured on 2026-12-27: two files lint in 0.9 s, and the full lint takes 1.5 s.
- **Accepted limit:** an error that a commit causes in a file outside the commit is still found later, at the push.

### Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** one script, run before `lint-staged`, that lints staged engine files and checks, but never rewrites, staged hook sources in a private copy of the staged files. It leaves out a mirror render and a full lint at commit time. It gives up catching an error in a file outside the commit, or a hook source committed without rendering its mirrors, before the push. Decided at step 4, goal `Checks over instructions`, and by the owner's answer below (step 7).
  - **Owner decision, 27 December 2026:** check staged files only. Several agents share one checkout, so a full lint would let one agent's unfinished file block everyone's commits. Speed did not decide it: two files lint in 0.9 s and the full lint takes 1.5 s.
  - **Changed from the earlier "smallest fix":** the commit hook does not render the mirrors again. It refuses a badly formatted hook source instead of rewriting it, so the source can no longer change after its mirrors were made. A hook source committed without rendering its mirrors is still found by `bkit check` before a push.
  - **How it was found:** Seen on real commits; raised by the 202612 failures audit.
- **Full lint at commit (rejected):** the owner chose staged files only, because of the shared checkout.
- **Render the mirrors in the commit hook (rejected):** refusing the badly formatted source removes the cause, and `.husky/pre-commit` stays unchanged.

## Out of Scope

- A hook source committed without rendering its mirrors at all. `bkit check` at the start of the pre-push hook finds that.
- Linting at commit time in consumer repos. Each repo owns its copy of the lint-staged config.
- Rendered markdown sources (`.bkit/core/workflows/`, `.bkit/core/prompts/`). The failure was seen on hook sources only.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § File placement | covered | None. Root configs and git hooks keep the tool's native name, and no file moves. |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Stack | covered | None. Husky, lint-staged, Prettier and Oxlint are already in the stack. |
| Security | `docs/security.md` | no — no new input, secret, permission or Actions change; protected files follow `.agents/rules.md` § Sensitive files | `docs/security.md` § Trust boundaries | none | None. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Where tests live, § Key test files | covered | The new test has no row in § Key test files; TASK 2 adds it. |
| Deployments | `docs/deployments.md` | yes | `docs/deployments.md` § Pre-push checklist (the `Pre-commit:` line), § `dist/` commit policy | partial | The line names formatting only; TASK 2 updates it. |
| Setup | `docs/setup.md` | no — no prerequisite or local setup step changes | `docs/setup.md` § First-time setup | none | None. |
| Data schema | `docs/data-schema.md` | no — no database | none | none | None. |
| Design | `docs/design.md` | no — no UI | none | none | None. |
| Observability | `docs/observability.md` | no — no logging change | none | none | None. |
| Noise | `docs/noise.md` | no — no signal is downgraded | none | none | None. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Lint staged engine files at commit | `.lintstagedrc.json` | Read `.lintstagedrc.json` and `.husky/pre-commit`; `grep` of `package.json` for `bkit:lint:file`; built-in: a lint-staged entry takes a list of commands run in order | `bkit:lint:file` in `package.json`, and the catch-all lint-staged entry, which formats but does not lint | EXTEND | A new entry formats, then runs the existing script. |
| Refuse a badly formatted hook source without rewriting it | `.lintstagedrc.json` | Read `.lintstagedrc.json` and `.prettierignore`; built-in: `prettier --check` | The catch-all entry, which rewrites hook sources | EXTEND | A new entry runs `prettier --check`, and the catch-all excludes the path. |
| Pin the bkit-only difference from the shipped template | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | `grep -n lintstaged` in the test; read its edit operations | The `lintstagedrc.example.json` entry, with no edits today | EXTEND | A `bkit-only` `fill` edit records the new entries. |
| Check staged files without touching the checkout | `scripts/gate/bkit-check-staged.mjs` | Read `scripts/gate/bkit-check-dist.mjs`; tried lint-staged's `--no-stash` and `--no-revert`; built-in: `git checkout-index --prefix` | `bkit-check-dist.mjs` exports staged engine files and compiles them, but does not lint | NEW | Reason (a): its job is the `dist/` comparison, and lint-staged always works in the checkout. Its way of exporting staged files is reused. |
| Prove the commit checks with this repo's config | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` | `grep -rn "lint-staged"` over `.bkit/core/engine` test files; `ls` of `audits/repo/` | None runs this repo's `.lintstagedrc.json`. `template-copies.integration.test.ts` runs lint-staged with its own one-entry config, to check installed template copies | NEW | Reason (a): no test exercises this repo's config. Its way of running lint-staged from the repo's `.bin` is reused. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Check staged sources at commit time

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Lint staged engine files and stop rewriting staged hook sources
  - **UPDATE:** `.lintstagedrc.json`: for `.bkit/core/engine/**/*.ts`, run `prettier --write --ignore-unknown`, then `pnpm bkit:lint:file`; for `.bkit/core/hooks/*.js`, run `prettier --check`; exclude both from the catch-all entry, which becomes `!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)`; the `docs/{plans,audits}` entry stays
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: record the new entries as `bkit-only` edits of `lintstagedrc.example.json`
  - **CREATE:** `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`: run lint-staged with this repo's config in a scratch git repo
  - **READ:** `package.json`: the `bkit:lint:file` and `bkit:gate:format` scripts
  - **READ:** `.oxlintrc.json`: lint rules are enabled for `**/*.test.ts` only, so the lint-error fixtures are `*.test.ts` files
  - **READ:** `repoBinOnPath` in `.bkit/core/engine/install/template-copies.integration.test.ts`: how a test runs the repo's lint-staged in a scratch git repo
  - **READ:** `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts`: a test must not symlink `node_modules` into a scratch folder
  - **DONE WHEN:** the four tests pass; the refusal of a lint error names the file; each path under `.bkit/core/engine/`, `.bkit/core/hooks/`, `docs/plans/` and `docs/audits/` matches exactly one entry; the new test runs lint-staged only in a scratch git repo, never in this clone, with every `GIT_*` variable cleared and no `node_modules` symlink; `.husky/pre-commit`, its template and `.bkit/templates/lintstagedrc.example.json` are unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error` fails on the run exiting 0
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged` fails on the source being rewritten
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file` fails on the config having no lint entry that names the staged files
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `lintstagedrc.example.json` fails on the listed bkit-only edits missing from `.lintstagedrc.json`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Document the commit checks and close the ledger rows
  - **UPDATE:** `docs/deployments.md`: the `Pre-commit:` line names the staged lint, and what to do when a hook source is refused: format it, run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, then stage the source and its mirrors
  - **UPDATE:** `docs/testing.md`: add one row for the new integration test to § Key test files, and change no other line
  - **UPDATE:** `docs/failures.jsonl`: close `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift` and `local-dev-commits-skip-full-lint` with `bkit ledgers append`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both ledger rows are `CLOSED`, and the docs describe what the commit hook checks
  - **TEST FIRST:** n/a — docs

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Scale the new test's time limits

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Scale the time limits of the three lint-staged tests with `localLimit`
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

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** One agent's commit is refused for a lint error, and lint-staged's revert wipes an edit that another agent wrote to a tracked file in the same checkout during the run
      **Severity:** HIGH · **Class:** architectural · **Fixable:** true · **Location:** `.lintstagedrc.json:6` · **Round:** 1
  - **CREATE:** `scripts/gate/bkit-check-staged.mjs`: the check on a private copy of the staged files
  - **UPDATE:** `package.json`: `bkit:gate:format` runs `node scripts/gate/bkit-check-staged.mjs` first, then `lint-staged` as today
  - **UPDATE:** `.lintstagedrc.json`: the engine entry and the hook source entry go away; the catch-all formats engine files again and leaves the hook sources out
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: the `bkit-only` edits record the new differences
  - **UPDATE:** `docs/deployments.md`: the `Pre-commit:` line describes the check on the private copy; also the row of the script wherever `scripts/gate/bkit-check-dist.mjs` is listed
  - **READ:** `scripts/gate/bkit-check-dist.mjs`: how it exports staged files with `git checkout-index` and links `node_modules`; reuse that way, and leave the file unchanged
  - **DONE WHEN:** the owner's "Q49 A" is built, with only the protected edits approved in `docs/plans/202612/logs/1321-commit-lint-staged/build-decision-1-3.md` Q1: a refused commit leaves an edit that another agent saves during the check on disk and unstaged; the author's own unstaged edits stay, in a partly staged file too; the staged content is unchanged after a refusal; `git commit -- {path}` checks the content of that commit, not another agent's staged files; a commit that only deletes files goes on; the temporary folder is gone after a pass and after a refusal
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `keeps an edit made to another tracked file while it refuses a commit` fails on the edit missing after the refusal, where the scratch lint changes a tracked, unstaged file and then exits 1
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `checks only the content of a commit that names its files` fails on a commit of one clean file being refused, or a bad one passing, because the check reads the shared index
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error` fails on running `lint-staged` alone, once the lint has moved to the script; it now runs what `bkit:gate:format` runs, with every assertion kept
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged` fails on running `lint-staged` alone, once the format check has moved to the script, with every assertion kept
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file` fails on the script not being run, with every assertion kept

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** An agent commits a long line in an OpenCode or Antigravity hook driver after rendering, the commit hook rewraps the source, and the committed mirror no longer matches it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.lintstagedrc.json:7` · **Round:** 1
  - **DONE WHEN:** staged `.bkit/core/.opencode/plugin/*.js` and `.bkit/core/.agents/plugins/bkit/hooks/*.cjs` files are checked with `prettier --check` by the script of TASK 4 and never rewritten; the catch-all leaves both paths out; the `bkit-only` edits in `dogfood-templates.test.ts` record the change; the `Pre-commit:` line of `docs/deployments.md` names both paths. The owner's "Q49 A" covers both paths (`docs/plans/202612/logs/1321-commit-lint-staged/build-decision-1-3.md` Q2)
  - **DEPENDS ON:** 4
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted host hook driver and leaves it unchanged` fails on the catch-all entry rewriting the staged `.bkit/core/.opencode/plugin/` and `.bkit/core/.agents/plugins/bkit/hooks/` files and the run exiting 0

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** Another agent makes an engine function async in an unstaged file, and a commit of a clean test that calls it is refused
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** true · **Location:** `.lintstagedrc.json:6` · **Round:** 1
  - **DONE WHEN:** an unstaged change to an imported engine file no longer decides whether a staged file passes, because the script of TASK 4 lints the private copy (owner, "Q49 A"). The first `Edge Cases` row of this plan stays as it is
  - **DEPENDS ON:** 4
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `passes a clean staged test while an unstaged engine file makes its import async` fails on the run exiting 1 with `no-floating-promises`

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** A refused commit silently deletes an edit that another agent saved in the same checkout while the check ran
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** true · **Location:** `.lintstagedrc.json:7` · **Round:** 1
  - **DONE WHEN:** closed by TASK 4 (owner, "Q49 A"): a refused commit leaves every edit saved during the check in the checkout
  - **DEPENDS ON:** 4
  - **TEST FIRST:** n/a — the same lost edit as TASK 4, whose first test covers it; no change of its own

<!-- bkit:task 7 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Planned tests the build took over

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Take over `lintstagedrc.example.json` from TASK 1
  - **DEPENDS ON:** 7
  - **DONE WHEN:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `lintstagedrc.example.json` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `lintstagedrc.example.json` fails until TASK 7's code exists: build-plan-tasks in group 3 changed the recorded planned test from TASK 1 at blob a8614a827237a6b489150dd561741842c48762ed

<!-- bkit:task 8 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** A commit made with `git --literal-pathspecs`, as `bkit ledgers commit --path` makes it, skips the whole staged check without a message, so a lint error or a badly formatted hook source is committed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-check-staged.mjs:22` · **Round:** 2
  - **DONE WHEN:** the script checks the same staged files whether or not `GIT_LITERAL_PATHSPECS` is set, for example by leaving that variable out of the environment of its `git` calls, and it still inherits `GIT_INDEX_FILE`, so `git commit -- {path}` keeps checking that commit's content
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a bad engine file and a bad hook source in a commit made with literal pathspecs` fails on the commit exiting 0: with the gate as the scratch repo's `pre-commit` hook, run `git --literal-pathspecs commit` once with a staged lint error and once with a staged badly formatted hook source

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Drop the needless `--no-ignore` flag of the staged check, and test that a check which cannot run refuses the commit (landing review of `bb5cc1c1d..28376f1d0`, two LOW points)
  - **UPDATE:** `scripts/gate/bkit-check-staged.mjs`: remove `--no-ignore` and its comment; `oxlint` skips git-ignored files only when it walks a folder, and the script passes file names
  - **UPDATE:** `docs/knowledge.jsonl`: supersede the wrong row `oxlint-on-a-private-copy-under-a-gitignored-folder-lints-nothing` with a `SUPERSEDED` row of the same key through `bkit ledgers append`; the manager asked for its removal, the edit guard refused that, so removing the line stays with the manager
  - **UPDATE:** `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`: add one test, `refuses the commit when the staged files cannot be exported`, and change no other test
  - **DEPENDS ON:** 9
  - **DONE WHEN:** the script passes no `--no-ignore`, and the tests that refuse a bad engine file still pass; the row reads `SUPERSEDED`, and no other text of this branch outside `docs/plans/` repeats it; the new test passes, and fails when the `catch` of the script no longer sets exit code 1
  - **TEST FIRST:** n/a — the script already refuses in this case, so the new test cannot fail first; the code step shows that it fails without the `catch`

<!-- bkit:task 10 end -->
<!-- bkit:group 5 end -->
