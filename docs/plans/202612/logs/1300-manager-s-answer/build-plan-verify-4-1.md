Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Checks run, each with its result:
  - `vitest run decisions.test.ts workflow-shape.test.ts`: 663 passed. All seven `TEST FIRST` tests and `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now` pass.
  - `vitest run` on `render/trackers.test.ts` (render snapshots), `render/hosts.test.ts`, `tools/cli-doc.test.ts`, `tools/instructions.test.ts`, `ask-point-authority.test.ts` and `owner-wait-rows.test.ts`: 465 passed.
  - `node dist/cli.js check`: exit 0, with no drift or stale-mirror finding (16 advisories only).
  - `pnpm bkit:text:ceiling check`: ok (rules 5751, prompts 86042, workflows 58512). This group's diff leaves `scripts/gate/bkit-text-ceiling.json` unchanged. Its branch-side `rules` entry comes from dev commits 1f5b1d61d and 53e495d82, not from this build.
  - `tsc --outDir` into a scratch folder, compared with `dist/`: no difference, so `dist/` matches the source.
  - `cli-doc.ts` dry run: exit 0. `cli.md` renders only flags and summaries, so the changed `answers` output text needs no regeneration.
  - `instructions.ts` dry run: exit 0, nothing to change.
  - `tsc -p tsconfig.test.json --noEmit`: exit 0. `oxlint` on the changed TS files: exit 0. `prettier --check` on the changed source and doc files: clean.
  - Task 10's DONE WHEN `git grep`: exit 1, no output. The control search for `by=worker` hits 5 files.
- Task 10's DONE WHEN as written passes. The task is still left off `Tasks`, because two of its UPDATE fields are not done (gap log).
- The `docs/testing.md:985` `decisions.test.ts` row still says "rerun" in two clauses. The four `--by=rerun` calls at the branch base are now four `route --rerun` calls, so those clauses may still describe real tests. Not logged as a gap.
- The test-first audit (`build-tests-green-4-1.md`) has `Enforced: true`, `Gaps: 0`, `Unproven: 0`, and no `Taken over`, `Updated tests` or `Already landed` section.
- Decision records `build-decision-1-1.md` to `build-decision-1-4.md` concern Groups 1-3 and accept no Group 4 gap.
- The generated output (`dist/`, host mirrors, `.bkit/*.md` mirrors, the render snapshot, `.bkit/instructions.md`) matches the sources even though the step's `pnpm bkit:generate` gave up on a lock wait.

## Identified Gaps Log

Gaps: 4
TASK 8: `.bkit/core/engine/commands/workflow/decisions.test.ts` `answers prints a manager answer inside a bound managed run` — the DONE WHEN test (and its Derived Test Matrix row) does not exist; `git grep` and `rg` over `.bkit/core/engine` find no test of that name (the inside-run check only appears as the second half of `answers nulls a manager answer outside an active managed run and flags it`) — Fixable: true
TASK 9: `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts show is unchanged outside a managed run` — the DONE WHEN test (and its Derived Test Matrix row) does not exist; no test of that name anywhere under `.bkit/core/engine` — Fixable: true
TASK 10: `docs/testing.md:803` — the `commands/workflow/summary.test.ts` row still says the gate re-run closes a pause with "a `decision-answer` row with `by` `rerun`", while `summary.ts:269` now reads `why` `rerun`; the UPDATE field requires the rows this change makes wrong to be fixed (the DONE WHEN grep pattern does not cover `` `by` `rerun` ``) — Fixable: true
TASK 10: `.bkit/core/.bkit/workflows.md:1089` (mirror `.bkit/workflows.md:1089`) — the stale-marker sentence was not changed: it still says "stale `active` files never activate Group `2` or Group `3` exceptions", which contradicts the new line 1094 ("The engine treats any marker that lists the FID as live, so removing a finished run's marker is the manager's job"); the UPDATE field says that existing sentence is the one to reword (owner's answer to Q8) — Fixable: true
