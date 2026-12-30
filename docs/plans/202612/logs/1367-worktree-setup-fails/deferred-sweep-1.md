Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is `docs/plans/202612/1367-worktree-setup-fails-plan.md`. It has no `Acceptance Scenario` section, so the seven `DONE WHEN` lines are the intended deliverables. In the evidence, `worktrees.ts` is `.bkit/core/engine/commands/workflow/worktrees.ts`, and "the test file" is `worktrees.integration.test.ts` in the same folder.

- **Task 1 (plan line 122), repeat the install once on pnpm's no-terminal error:** `Delivered`
  - One check on stdout plus stderr and one second try serve both ways of starting pnpm: `worktrees.ts:1800` and the last line of `install`. Any other failure returns the first status at line 1800.
  - The output names the rebuild and the reason: `worktrees.ts:1811`.
  - Tests: the test file, lines 577 (exactly one install on another error), 605, 620 and 630 (time limit, 124). All four pass in `run-tests-1.md:1827-1830`.
  - `dist/commands/workflow/worktrees.js:1510-1578` equals the source once types, comments, whitespace and punctuation are removed. This sweep compared them in memory and built nothing.
  - Real worktree with `node_modules` from another store, `CI` unset, this branch's `dist/cli.js`: exit 0 (`build-plan-tasks-3-log.md`, "normal single project" and "normal workspace"). The source and `dist/` file are unchanged since the commit that holds that log (`39388ec81`).
- **Task 2 (plan line 141), remove the workaround and close the ledger row:** `Delivered`
  - None of the five `manage` prompts names `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`. The same search finds the error in the source, the test file, `dist/` and `docs/failures.jsonl`, and finds it in all five prompts at the diff base, so the empty result is reliable.
  - The current row `worktree-pnpm-store-flips-between-hosts-purge-no-tty` in `docs/failures.jsonl` reads `CLOSED`.
- **Task 3 (plan line 156), never empty the main checkout's `node_modules`:** `Delivered`
  - The second try gets the same environment as the first, with no `CI` added, so pnpm still stops before it empties another folder (`worktrees.ts`, `run(env, left)`).
  - Real run with the workspace file only in the main checkout: exit 5, main checkout's `node_modules` 17 of 17 entries kept (`build-plan-tasks-3-log.md`).
- **Task 4 (plan line 164), no repeat when `node_modules` is a link:** `Delivered`
  - `worktrees.ts:1803-1807` logs that it is a link and returns the first status. The test at line 670 of the test file passes (`run-tests-1.md:1832`).
  - Real run: exit 5 after one error, folder behind the link 18 of 18 entries kept.
- **Task 5 (plan line 182), remove only the worktree's own real folder and repeat without `CI`:** `Delivered`
  - `worktrees.ts:1813` is the only removal in `install`, and it runs only after the `lstat` at line 1803 finds a real folder.
  - `purgedFolders` and `rebuildLeaves` are gone from the source, the tests and `dist/`. In `docs/` they remain only in superseded lines of the append-only `docs/deferrals.jsonl` (1052 and 1055; line 1058 is current) and in this feature's plan and logs.
  - The four planned tests (test file lines 605, 620, 630 and 659) are recorded red, then passed (`build-tests-green-final.md`).
  - No test covers the return of 124 when no time is left after the removal (`worktrees.ts:1819`). It was checked by reading, and the plan asks for no test of it.
- **Task 6 (plan line 199), keep folders outside the worktree and correct the docs:** `Delivered`
  - The three planned tests (test file lines 670, 688 and 713) are recorded red, then passed (`build-tests-green-final.md`).
  - The `docs/testing.md` row at line 892 describes the new repeat. No current ledger row names `CI=true` as bkit's way: `worktrees-setup/pnpm-modules-purge-no-tty` names it as the past repair by hand, and the owner's decision row names it as the rejected way.
  - The real pnpm runs that the task asks for are recorded in `build-plan-tasks-3-log.md`: normal project exit 0, normal workspace exit 0, linked root folder exit 5.
- **Task 7 (plan line 216), a package's linked `node_modules`:** `Delivered`, through the second of its two allowed outcomes
  - The owner accepted the limit (Q25 A, `build-decision-1-3.md`, read as `by: owner`), and the Edge Cases row says so (plan line 40). The decision row is `1367-worktree-setup-fails-accept-main-checkout-links-rewritten`.
  - The planned test for the first outcome was not written. It is under `Exempt Deferrals`.

Limits of this check:

- The full test run passed 75 integration files with 3026 tests, and no file outside `docs/plans` changed after it. This sweep did not repeat it.
- `run-tests-1.md` is cut short, and the lines of two planned tests (test file lines 659 and 713) are not in it. Their pass is recorded in `build-tests-green-final.md`, where the whole test file passes with 124 of 124.
- The real pnpm runs were read from the task log and not repeated, because this step may not install.

## Blocking Deferrals

None

## Test Coverage Review

None. `bkit branches scan-diff --disabled-tests` against `456951358e9da7493e938b6f683aa981829d6991` finished with exit 0, `found: false` and an empty `disabled` list.

The empty result was checked in two ways:

- The same scan from an older base (`197c4da8c^`) reports removed assertions, so the scanner works in this checkout.
- A separate search of the diff finds one removed line in all test files, an import line that gained `install`, and no added skip marker.

The four tests that Task 5 removed were written by this build and never existed at the diff base, so the scan has nothing to report for them. The owner's answer Q10 A covers their removal (`build-decision-1-2.md`).

## Exempt Deferrals

Declared in the plan's `Out of Scope` section (2026-12-29):

- **Codex sandbox store (plan line 65):** letting the Codex sandbox use the store in the home folder. One cause of the store mismatch stays. Why: host settings belong to #1282.
- **Install in the main checkout (plan line 66):** `install` in `.bkit/core/engine/commands/workflow/branches.ts` does not repeat. Why: other builds may be using that `node_modules`, so rebuilding it needs its own decision.
- **Existing worktrees (plan line 67):** worktrees that already use the store inside the repo are not moved. The plan gives no separate reason.

Declared by the owner:

- **Planned test of Task 7 (plan lines 219-220):** `an install does not repeat when a package's node_modules is a link to a folder outside the worktree` is not written. Why: it belongs to the fix that the owner declined with Q25 A. Accepted as Q30 A on 2026-12-30 (`build-decision-1-4.md`, read as `by: owner`).

Open rows in `docs/deferrals.jsonl` (2026-12-30), both `LOW` with `reason` `low-severity`. `bkit ledgers triage` puts both in `Exempt`:

- `1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1813-f7f729f2` (line 1063): after the rebuild, a workspace package keeps its link to another workspace package that its `package.json` no longer names, so a forgotten import passes in the worktree and fails in CI. The owner has not decided whether a package's own real `node_modules` may be removed too.
- `1367-worktree-setup-fails-landing-review-low-shared-workspace-lockfile-false-repeat-stops` (line 1066): with `shared-workspace-lockfile=false`, the second try stops with the same error and setup still ends with exit 5. The plan's Edge Cases table expects this, and nothing outside the worktree changes.

Closed rows in `docs/deferrals.jsonl`, which leave nothing uncovered. `bkit ledgers triage` puts all four in `Exempt`:

- `1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1805-20a616e1` (line 1056): `CLOSED` with a real pnpm run as evidence.
- `1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1855-20a616e1` (line 1057): the same finding at another line, `CLOSED` with the same evidence.
- `1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1773-bc74a759` (line 1058): `CLOSED` with real pnpm runs as evidence. The row says that a linked folder named by `modulesDir` was not staged separately.
- `1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1813-402326bc` (line 1065): `CLOSED`, the same limit as Task 7, accepted by the owner with Q25 A.

## Lazy Deferrals

None

## Handover Notes

None
