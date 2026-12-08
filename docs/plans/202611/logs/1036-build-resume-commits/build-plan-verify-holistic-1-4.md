Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 3, 4, 5, 6, 7, 8, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3: the plan has three groups (TASK GROUP 1, TASKS 1-2; TASK GROUP 2, TASKS 3-7; TASK GROUP 3, TASKS 8-11), and all three were verified.

## Integration Gaps

1. TASK 2's docs (group 1) were last brought up to date for group 2 (`0c6fc291e`), and no group 3 task updates them:
   - The `docs/testing.md` row for `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` names the group 1 and group 2 cases and none of group 3's four tests: TASK 8 (a staged-then-deleted leftover puts only itself in the patch, never the record or a copied `.env`), TASK 9 (a failed index listing exits 9 with the unstaged edit kept), TASK 10 (a nested git repository left in place still rebases past hook-appended `engine-call` rows), TASK 11 (a `.worktrees/{FID}` symlink to the main checkout is refused with exit 10 before any set-aside). TASK 2's `DONE WHEN` requires "the `docs/testing.md` row matches the tests".
   - The `resumed` row in `.bkit/core/.bkit/workflows.md` is still true but incomplete: it names "a plain directory at the path → exit 10" and "that commit refused, or the patch unwritable → exit 9", and not the symlink / non-linked-worktree refusal (TASK 11) or the failed-listing exit 9 (TASK 9). This part is optional; TASK 2's `DONE WHEN` does not gate it.
   - `Fixable: true`: the plan already decided the behaviour; only the wording is missing. `scripts/gate/bkit-text-ceiling.mjs` counts only `.bkit/core/workflows/*.md` and `.bkit/core/prompts/*.md`, so neither doc moves the ceiling.

Checked and consistent across the three groups:
- Code: group 3's changes keep the group 1 and 2 contracts. `carryLeftovers` now returns `error` for a failed listing (`listFailure` over the three `rawList` calls) or a failed `setAside`, and the resume branch turns `carried.error` into `failure` before the rebase, so the sentinel is written and setup exits 9 (`EXIT_REBASE_NOT_STARTED`). This also closes the untracked-only fail-open edge that attempts 2 and 3 noted against TASKS 5 and 6. `setAside` checks `ok` on `read-tree`, `ls-files -z` (`held`), `diff-index --cached` (`wtChanged`), `ls-tree` and `rm --cached`, and skips the scratch-index `add -A` on an empty list (TASK 8).
- Post-carry checks: `hasLeftovers(wt, true)` (both calls) and `journalRowsAppended` ignore `?? {folder}/` lines, matching TASK 5's folder skip in `carryLeftovers`. The first `hasLeftovers(wt)` inside `carryLeftovers` keeps folders counted, which is harmless: the folder is filtered out before the split.
- Resume guard (TASK 11) runs before `fetchBranch` and `carryLeftovers`, so no set-aside, fetch or rebase reaches a symlinked or non-linked path.
- Output: `carriedAside` / `asidePatch` match in the `output` spec, `ctx.emit` and `worktrees.test.ts`. No workflow or prompt reads them.
- Shared code: `addAllButCopied` is still exported with an unchanged body for `steps.ts`. `ship` and `debug` resumes still skip `carryLeftovers`.
- Build output: `dist/commands/workflow/worktrees.js` holds the group 3 code (`carried?.error`, the `isSymbolicLink() ||` guard, the empty-list skip) and was committed with the source in `e460f5d4f` and `38b97adca`.

## Previously Attempted

- `build-plan-verify-1-1.md` (Group 1, attempt 1): `PASS`, 0 gaps, Tasks 1, 2.
- `build-plan-verify-holistic-1-1.md` (Holistic, attempt 1, run when the plan had one group): `PASS`, 0 gaps, Tasks 1, 2.
- `build-plan-verify-2-1.md` (Group 2, attempt 1): `PASS`, 0 gaps, Tasks 3-7.
- `build-plan-verify-holistic-1-2.md` (Holistic, attempt 2): `CONCERNS`, 1 fixable integration gap (TASK 2 docs stale after group 2), fixed by `build-plan-gaps-remediate-holistic-1-2-log.md` in `0c6fc291e`.
- `build-plan-verify-holistic-1-3.md` (Holistic, attempt 3, run when the plan had two groups): `PASS`, 0 gaps, Tasks 1-7.
- `build-plan-verify-3-1.md` (Group 3, attempt 1): `CONCERNS`, 1 gap (TASK 9 exit 9 with untracked-only leftovers), fixed by `build-plan-gaps-remediate-3-1-log.md` in `38b97adca`.
- `build-plan-verify-3-2.md` (Group 3, attempt 2): `PASS`, 0 gaps, Tasks 8-11.

## Notes

- Tests re-run here: `pnpm exec vitest run` of `worktrees.integration.test.ts`, `worktrees.test.ts` and `.bkit/core/engine/tools/cli-doc.test.ts` gives 3 files and 198 tests passed (96.7 s, load average about 10), so every group's planned tests and the re-pointed older resume cases pass together. The full suite was not run here; no holistic gate has run on the group 3 code yet (`build-holistic-gate-1-3.md` ran before group 3).
- Constraints: `git diff --stat ce7e5b5c8 HEAD` (outside `docs/plans`) lists `.bkit/core/.bkit/workflows.md`, the three `worktrees` files, `dist/commands/workflow/worktrees.js`, `.bkit/workflows.md`, `.bkit/version`, `.bkit/friction.jsonl`, `DETAILS.md`, `docs/capabilities.md`, `docs/deferrals.jsonl` and `docs/testing.md`. None is on the constraints list. `addAllButCopied` keeps its body; only its call inside `carryLeftovers` is gone.
- TASK 1: satisfied. Every `DONE WHEN` part holds, as earlier reports found, and its tests pass with group 3's code.
- TASK 2: left off the `Tasks` line. "The `docs/testing.md` row matches the tests" no longer holds after group 3 (Integration Gap 1, which is TASK 2's log entry). Its other parts hold: no line in `.bkit/core/.bkit/workflows.md` says a resume commits the whole uncommitted tree, `.bkit/workflows.md` matches its source apart from the managed marker line (a re-render, `.bkit/version` changed with it), and `pnpm bkit:text:ceiling check` prints `ok — prompts 83837, workflows 57977` with no `raise`.
- TASKS 3-7: satisfied, as `build-plan-verify-2-1.md` and holistic attempts 2 and 3 found; their seven tests pass with group 3's code.
- TASKS 8-11: satisfied, as `build-plan-verify-3-2.md` found, with the code checked again here (see Integration Gaps). The TASK 9 gap from `build-plan-verify-3-1.md` is closed by `38b97adca`.
- Derived Test Matrix: all 21 rows map to one task's `TEST FIRST` test in the file that task's `DONE WHEN` runs; each title exists once in the test files (the ship case is the `%s:` parameterised title at `worktrees.integration.test.ts:823`).
- Test-first audits (not in the supplied globs, read only to support the `DONE WHEN` check): `build-tests-green-1-1.md`, `build-tests-green-2-1.md` and `build-tests-green-3-2.md` are `Enforced: true`, `Gaps: 0`, `Unproven: 0`, with no `Taken over`, `Unproven`, `Changed by a code step`, `Updated tests` or `Already landed` sections.
- Observability: every new failure line (`could not list the edits ...`, `could not set aside ...`, the exit 10 refusal) goes to stderr through `ctx.log` under `[bkit-worktrees]`, or as a `CommandError`, per `docs/observability.md`.
- Documentation Updates: the `.bkit/core/.bkit/workflows.md` row is current enough (not wrong); the `docs/testing.md` row is stale since group 3 (Integration Gap 1); the `docs/decisions.jsonl` row needed no change.
- Open LOW deferrals from both challenge rounds (`...-worktrees-ts-800`, `-721`, `-652`, `-815`, `-799`, `-819`, `-888`, `-883`, `-868`) were not used to satisfy any task.
- Inputs: no decision records (`build-decision-*.md`) exist. No brief has a `Deviations` section. The `BLOCKED` lines in `build-plan-tasks-1-log.md` were resolved by later `DONE` lines and satisfy nothing on their own. The uncommitted plan tick of TASK 9 and the `status.jsonl` change in the working tree belong to the workflow; this report does not edit the plan.

## Identified Gaps Log

INTEGRATION: TASK 2 (group 1) docs no longer match TASKS 8-11 (group 3) tests: the `docs/testing.md` row for `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` names the group 1 and group 2 set-aside cases but none of group 3's four tests (a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a failed index listing exits 9 with unstaged edits kept; a nested git repository left in place still rebases past hook-appended `engine-call` rows; a `.worktrees/{FID}` symlink to the main checkout is refused with exit 10 before any set-aside), against TASK 2's DONE WHEN "the `docs/testing.md` row matches the tests"; fix: add those four cases to that row; optionally have the `.bkit/core/.bkit/workflows.md` `resumed` row, which today names only "a plain directory at the path → exit 10" and "that commit refused, or the patch unwritable → exit 9", also name the symlink refusal and the failed-listing exit 9, keeping TASK 2's no-net-growth wording rule, then re-render with `pnpm tsx .bkit/core/engine/cli.ts upgrade`; `scripts/gate/bkit-text-ceiling.mjs` counts only `.bkit/core/workflows/*.md` and `.bkit/core/prompts/*.md`, so neither file moves the ceiling — Fixable: true
