Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4

## Integration Gaps

0. The joins checked between group 1 (Tasks 1 to 4), group 2 (Tasks 5 and 6), group 3 (Task 7) and group 4 (Tasks 8 and 9):

- **Pointer and list (Tasks 1, 5 and 8):** The posted comment points to `bkit plans unreviewed`. A second review that waits in a worktree is now on that list, although the main checkout accepted the first one, and its printed line runs from any folder.
- **One rule for other checkouts (Tasks 5, 7, 8 and 9):** `takesOff` in `.bkit/core/engine/commands/workflow/plans.ts` follows the rule in Task 8's `UPDATE`: same file name and question text first, then the age of the newest accepted pause. It calls the same `planReviewed` check as `plans summary`. The tests of Tasks 5 and 7 pass with it.
- **Program word (Tasks 1, 3 and 6):** `plans unreviewed` and the `Owner command:` line print the same escaped bkit path. Both use `resolveBkitBinary(mainCheckoutRoot(…))` and `escapeDoubleQuoted`.
- **Prompts and engine (Tasks 2 and 3):** The five `manage` prompts take `{BKIT}` from the `Owner command:` line, and the engine prints one such line on every host. No prompt writes the run's `host` file, no engine code reads it, and `.bkit/core/.bkit/workflows.md` does not describe it.
- **Other reader (Tasks 5, 7, 8 and 9):** `bkit tips` counts waiting plans through `pendingPlanReviews`. In the scratch run it agreed with `plans unreviewed` in both states checked (one plan waiting, none waiting).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`, `build-plan-verify-holistic-1-2.md` and `build-plan-verify-holistic-1-3.md`: `PASS` with one, two and three groups, before challenge round 3 added group 4.
- `build-plan-verify-1-1.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-1.md` and `build-plan-verify-4-1.md`: `PASS` for each group.
- There is no gaps-remediate log.

## Notes

- **Tests:** `pnpm bkit:test:file` on `plans.test.ts`, `decisions.test.ts`, `repo.test.ts`, `workflows.integration.test.ts` and `workflow-shape.test.ts` passed: 5 files, 946 tests. `checks/tips/index.test.ts`, `plans.integration.test.ts` and `telemetry.test.ts` passed: 3 files, 400 tests. `tsc --noEmit` reported nothing.
- **Test matrix:** Each of the 16 `Derived Test Matrix` rows has its test in a task and in the named file. The four test-first audits record every planned test as red first, then passed, with no gap.
- **Existing tests:** Groups 2, 3 and 4 removed no line that the four changed test files held at the end of group 1. The unplanned test changes in group 1 follow from the planned behaviour.
- **Run from start to finish:** The built CLI (`dist/cli.js`) ran behind a pinned `node_modules/.bin/bkit`, with no `bkit` on `PATH`. The scratch repo's folder name held `$(…)`, double quotes, a backtick and a space, and it had a linked worktree.
  - Task 8: the main checkout accepted `build-decision-1-1.md`, and the worktree held an unanswered `build-decision-2-1.md`. Both checkouts listed the newer one, `plans summary` said `reviewed: false` with the pointer line and no path, and the printed line, run by `/bin/sh -c` from `/`, exited 0. The plan then left the list.
  - Task 9: the main checkout accepted `build-decision-2-1.md` with a reworded list, and the worktree held only the older `build-decision-1-1.md`. Both checkouts listed 0 plans.
  - Task 3: `decisions counts` printed the same single `Owner command:` for `codex`, `claude`, an unknown host and no `host` file, with no `npx bkit` and no command in `handoverShow`. That line, run from `/`, exited 0.
  - `decisions apply --answer=Q1=A` without `--by` exited 2 and said that `--by=owner` goes first.
- **Guards:** The Claude and Codex `bkit-guardrails.cjs` hooks both exited 0 with no output for a normal and an escaped owner line. No hook, guard or `bkit-text-ceiling.json` file is in the diff.
- **Drift:** `node dist/cli.js check` exited 0 with advisories and setup tips only. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 and reported nothing. The hashes of the three re-rendered copies match `.bkit/version`.
- **`dist/`:** Read against the source diff, the four built files carry the same changes. They were not rebuilt, because this step may not build.
- **Not run here:** lint, the build, the capability register check and the holistic gate.
- **Leftover old form:** The remaining files with `bkit decisions apply --by=owner` are tests, the permission probe in `shell-permissions.ts` with its built copy, and `docs/testing.md`. The plan does not list them for change.
- **Sensitive files:** `build-decision-1-1.md` has a manager `Accept` for the files of group 1 (assumed, not the owner's acceptance). `build-decision-1-2.md`, `build-decision-1-3.md` and `build-decision-1-4.md` hold `Fix now` by `manager`, not assumed, for the protected files of Tasks 5 to 9. The changes match the approved questions. `.bkit/core/engine/ledgers/telemetry.ts` is not on the list, but the accepted question names it, and only a comment changed.
- **Wording that the rule decides:** Read alone, Task 9's `DONE WHEN` keeps every pause newer than all accepted ones on the list. Under Task 8's rule such a pause leaves it when the accepting checkout holds the same question and counts its own plan as reviewed (case A in the table test). The code follows the rule.
- **Accepted difference between the two verbs:** `plans summary` looks at one checkout only, so it can say `reviewed: false` while `plans unreviewed` leaves the plan out because of another checkout. Tasks 7 to 9 ask for this.
- **Deferred on purpose:** The open rows of this feature in `docs/deferrals.jsonl` are no gaps. The two older rows in `docs/decisions.jsonl` that the manager supersedes at landing are no gaps either.
- **Side effect of this check:** CLI calls in this worktree can append `engine-call` rows to this run's `status.jsonl`. That file was already changed before this check began, and nothing in it was edited by hand.

## Identified Gaps Log

None

