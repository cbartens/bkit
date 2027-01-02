Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 (23 tasks; 71 `TEST FIRST` entries that name 67 tests).

## Integration Gaps

2 integration gaps. Both are sentences that group 1 left in the docs and that group 6 made wrong. The code does what the plan asks.

- **What ship writes to `prompt.md`:** `.bkit/core/.bkit/workflows.md:168` says that all five workflows write the session prompt verbatim. Since task 22, ship writes only `/bkit-ship` with its arguments. An agent that follows line 168 would write a manager's brief too, and ship would then ask about its words.
- **When an issue id counts:** `.bkit/core/.bkit/trackers.md:134` and `.bkit/core/.bkit/workflows.md:1830` say that the issue id of a named feature or branch counts only with a feature row in `.bkit/issues.jsonl`. Since task 21, a bare word such as `102-import` also gives issue 102 when only the branch `feat/102-import` exists. In the trials all five workflows did this without a feature row. `feat/102-import` and `branch=feat/102-import` still need the row, as before group 6.

The installed copies `.bkit/workflows.md` and `.bkit/trackers.md` carry the same sentences.

## Previously Attempted

- Holistic attempts 1 and 4 left gaps, which were closed. Attempts 2, 3, 5, 6 and 7 passed. Attempt 7 judged `c8c819a52`, before group 6.
- Group 6 passed its own verification at attempt 3 (`build-plan-verify-6-3.md`).

## Notes

- **Judged:** commit `91d7ef733`. I read the group 6 changes of `workflows.ts`, `fids.ts`, `worktrees.ts`, the docs and `bkit-ship.md` in full. For groups 1 to 5 I relied on the tests, the plan's searches, the trials and attempt 7, not on a new full read.
- **Task 5 is off the `Tasks` line:** its `DONE WHEN` asks that `.bkit/core/.bkit/workflows.md` matches `workflows start`, and line 1830 no longer does. Its other parts hold.
- **Five workflows, built CLI, throwaway repos:** `start`, `steps done`, `steps gate`, `workflows input`, a repeated `start`, `workflows fail` and a new `start` worked for each. A second session got `route` = `stop` while the first held the lock.
- **Gates, questions and approvals:** compared with the merge base of `origin/dev`, no gate, checkbox, question or approval of the five workflow files is lost. The issue, branch, bare-number and `dev` / `main` cases moved from the files into the `route` of `workflows start`. Gate 2 has its new title, and `Worktree ready` is now `Worktree ready and run opened`.
- **Group 6 with the earlier groups:** 30 ship prompts gave the result the plan asks for, apart from the two links named under **Fixture limit**. So did answers by letter, a mistyped branch and then the right one, `dev` and then a letter, two questions in a row, headless runs, Linear and no tracker. No question left a lock or a comment.
- **Callers of ship:** the forms `/bkit-auto` sends (`{FID} {REF}`) start without a question on GitHub and, with hand-written issue files, on Linear. In a GitHub Actions run the GitHub form starts too.
- **Fixture limit:** my throwaway repos have a folder as `origin`, so `https://github.com/o/r/issues/101` and `o/r#101` counted as another repo and got the question. The planned test covers a link into the run's own repo.
- **Takeovers:** tasks 11, 16 and 17 are judged by their text as replaced by Q146 A. The plan names four taken-over tests, and `tests plan-check` lists the same number.
- **Tests, all exit 0:** `workflows.test.ts`, `workflows.integration.test.ts` and `workflow-lock-snippet.integration.test.ts` in full: 577 passed, 5 skipped. 13 more audit, render and command test files: 1700 passed.
- **Planned tests:** every name exists once in its file; the test of task 22 is a parameterised name. Each matrix row fits its task; task 4 has one more row, for an existing test that it updates.
- **Checks, all exit 0:** `bkit:check:dist`, `typecheck`, `tools/instructions.ts` (report only), `bkit:text:ceiling check`, `bkit check` (0 writes, so the installed copies match their sources) and `bkit:graph:check`. `tests plan-check`, run in a throwaway clone with `--no-packing` and `--existence=report`, found 0 problems.
- **Condition lines in Step 1:** design 8, plan 8, build 10, debug 9, ship 10. The limit is 10.
- **Size of the three engine files:** 10184 lines together, 10186 before group 6.
- **Word ceiling:** the `workflows` ceiling goes down from 59205 to 55352, with no change of `reason`.
- **Test-first audits:** the last report of each group is enforced with 0 gaps. Group 1 still has five unproven tests, settled later on the owner's computer.
- **Known and decided, no gaps:** the four added lines in `.husky/pre-push` and the two test names that say the opposite of what they expect. I took both decisions from the caller's brief.
- **Seen, no gap:** with `tracker = none`, `/bkit-ship #101` from `dev` starts a run on a new branch `feat/dev-ship`. It did the same before group 6.
- **Diff:** partial diff coverage. I read the supplied diff's header and took the changes from git.
- **Not run:** the full suite, the whole-build gate, lint, and the packed package check.
- **Side effects:** the throwaway repos and the clone are removed. `bkit:graph:check` rebuilt the local graph files, and `bkit check` rewrote `.bkit/advisories.md`; git shows neither as changed. `status.jsonl` was already changed when I started.

## Identified Gaps Log

INTEGRATION: groups 1 and 6 (tasks 5 and 22) — `.bkit/core/.bkit/workflows.md:168` still says that design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md`, but since task 22 ship writes only its `/bkit-ship` command with its arguments (`.bkit/core/workflows/bkit-ship.md:160`) — Fixable: true
INTEGRATION: groups 1 and 6 (tasks 5 and 21) — `.bkit/core/.bkit/trackers.md:134` and `.bkit/core/.bkit/workflows.md:1830` still say that the issue id of a named feature or branch counts only with a feature row in `.bkit/issues.jsonl`, but since task 21 `workflows start` takes issue 102 from the bare word `102-import` when only the branch `feat/102-import` exists — Fixable: true
