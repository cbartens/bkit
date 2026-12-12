Verdict: FAIL
Failures: 1
Fixable: false
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Task 6 meets every DONE WHEN clause except one. Checks run in this verify at HEAD `586ae7636`:
  - The **Limits** line (`bkit-build.md:113`) names `` `bkit decisions route` ``, and `counters grant` appears 0 times in `bkit-build.md`.
  - `.bkit/core/.bkit/workflows.md:303` and `:1045` name Build's `bkit decisions route` and Debug's and Ship's `bkit counters grant`.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0. `pnpm bkit:text:ceiling check` exit 0 (workflows 56117).
  - `node dist/cli.js check` exit 0, "0 write(s) would occur". `node dist/cli.js upgrade` was not run, because it writes files and this step changes none; check's zero-write result stands in for it.
  - `pnpm bkit:graph:check` exit 0 ("docs/capabilities.md matches a rebuild at 586ae7636").
  - `pnpm bkit:test:file` on the three named files: 3 files, 506 tests passed.
  - `pnpm bkit:gate:static` exit 0 at a 1-minute load of 7.97 (slop delta net 0, prose lint 0 errors).
  - `build-plan-tasks-2-log.md` records the scratch-consumer install with `--claude --codex --antigravity --cursor --opencode=openrouter`, the rendered Build and Debug inspection, `decisions route --help` / `decisions counts --help`, and consumer `check` exit 0 with zero drift.
- The unmet clause is "`bkit-build.md` has no blank line at the former `:350`". The blank line is back at `:350`. The mirrors, `bkit-build.none.txt` and `.bkit/instructions.md` (`bkit-build:485`) now carry it too, so the original drift is gone. Prettier requires the line: a copy without it fails `prettier --stdin-filepath`. This clause therefore cannot be met together with the task's own `pnpm bkit:gate:static` clause. The owner choice that keeps the line ("Yes, option A") appears only as a quote in `build-plan-tasks-2-log.md`. No decision record holds it, and `build-decision-1-1.md` covers only group 1's task 5 routing. The gap is `Fixable: false` so the owner can accept it at the pause.
- Takeover tasks 7 and 8 (group 3, commit `586ae7636`) carry the `status.test.ts:2322` type edit and the removal of the no-blank-line assertion from `instructions-coverage.test.ts` `has no coverage findings`. Group 3 is not judged here.
- Test-first audit (`build-tests-green-2-1.md`): Enforced true, 0 gaps, 0 unproven, and all three planned tests went red then passed. It has no Taken over, Unproven, Updated tests or Already landed sections.
- The tests step changed the existing `workflow-shape.test.ts` test "debug and ship questions offer no answer that re-runs a check without a change" for lint. Ship's `> 0` became `>= 1`, and debug's case changed from no check to `>= 0`. No expectation was loosened, so this is not a gap.
- The `step-table.test.ts:646, :664` edits change only types in test setup and assert nothing new or less. The log quotes the owner approving them.
- Every Derived Test Matrix row for task 6 is named in its DONE WHEN. Documentation Updates rows that touch this group are done: `docs/capabilities.md` / `DETAILS.md` were refreshed and graph:check passes, and the `docs/testing.md` row only had its table ignore marker fixed. This change logs no errors, so `docs/observability.md` does not apply.

## Identified Gaps Log

TASK 6: `.bkit/core/workflows/bkit-build.md` still has the blank line at `:350` (between Decision Pause step 6's last route bullet and step 7), so the DONE WHEN clause "has no blank line at the former `:350`" is unmet; prettier requires that line (`prettier --stdin-filepath` on a copy without it prints `349a350 >` blank), so this DONE WHEN contradicts its own `pnpm bkit:gate:static` clause, and the reported owner choice "Yes, option A" (keep the blank line, re-render the copies) is quoted only in `build-plan-tasks-2-log.md`, not in a decision record — the owner must accept the kept blank line — Fixable: false
