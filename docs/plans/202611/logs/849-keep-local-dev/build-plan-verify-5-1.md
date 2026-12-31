Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Tasks 5 to 8 meet their `DONE WHEN`. The one gap is a side effect of the unplanned change to `local-dev.ts` on Task 13, which was already done.

**The unplanned change (`stagedInTheWay` in `local-dev.ts`):** the plan's rule requires it for one case, and the change covers more than that case.

- The rule is Success Criterion 4: the automatic sync never changes staged changes. The planned Task 7 test "with a kept staged ledger" also expects the failure-handover line, which only `blocked: edited-files` gives.
- Required: a staged change equal to the incoming file. Tried in scratch clones with the same flags: `git merge --ff-only` exits 0 and the file is no longer staged.
- Not required: a staged change that differs from the incoming file. In the same trial git refused by itself, named the file and left it staged. The new check now returns first, and its warning names no file. That is the gap below.
- `local-dev.ts` is a file of Tasks 1, 2, 12 and 13, and `docs/observability.md` of Tasks 2 and 13, so both are allowed files. `local-dev.test.ts` has no test of its own for the new check; the Task 7 handover test covers it.

**Checks run by this verifier:**

- `vitest run`, every run exit 0: `branches.test.ts` with `roadmap.test.ts` 284 passed; `workflows.test.ts` with `local-dev-reachability.test.ts` 224; `workflows-close.test.ts` with `conventions.test.ts` 142; `runs.test.ts` with `local-dev.test.ts` 263; `branches-sync.test.ts` 110; `cli-doc.test.ts` with `conventions.test.ts` 24.
- `pnpm typecheck` exit 0. `pnpm bkit:text:ceiling check` ok.
- `pnpm build` and `pnpm cli:sync` were not run, because this step does not build and `cli:sync` writes. The five changed `dist/` files were compared with their source diffs by reading and match. `cli-doc.test.ts` compares `cli.md` with a fresh render and passes.
- `.bkit/core/.bkit/cli.md` has no change, although Task 8 names it: it lists flags, not output fields.

**Other files outside the tasks' field lists:** `vitest.workflows-fixture.ts` sets `BKIT_RUNTIME=CLOUD_CLAUDE` for the fixture tests. Task 6 asks for that in `repo()` / `closable()`, and `build-plan-current.md` names this file as its place.

**Existing assertions changed by the code step:** six, all listed in the execution log with the old and the new expectation. Each old one stated that local `dev` stays behind, or the output without `localDev`.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven, all 25 planned tests passed.

- `Already landed`: `local dev reachability > the walk reaches the known dev pushes`. Reason of the tests step: the four verbs already reached a push to `dev`, and the walk lives in the test file itself.

**Protected edits:** `branches.ts` and the new `local-dev-reachability.test.ts` are on the list approved in `build-decision-1-1.md` (`PLAN_REVIEW`, owner answer "Q36 A"). The refusals in `branches.ts` are unchanged in this group.

## Identified Gaps Log

TASK 13: `stagedInTheWay` in `.bkit/core/engine/commands/workflow/local-dev.ts` — group 5 made a staged edit to a file the update changes return `blocked: edited-files` before git is asked, so the log no longer names the file. The Derived Test Matrix row "edit in the way → git's error text with the file name in the log" held for a staged edit that differs from the target until this change; the new warning names no file, and `localDev.line` names none either. Fix: name the files in the warning, add a `syncLocalDev` test with a staged edit that expects the file name in the log, and correct `docs/observability.md` and point 4 of the deferral `849-local-dev-sync-low-review-points`, which still says git's own text stands above the line — Fixable: true
