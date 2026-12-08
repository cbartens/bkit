Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1: the plan has one group (TASK GROUP 1, TASKS 1 and 2), and it was verified.

## Integration Gaps

0. TASK 2's docs match TASK 1's code: the `resumed` row in `.bkit/core/.bkit/workflows.md` and the `docs/testing.md` row name the same record paths (log folder, plan and design files, ledger files), the same outbox path `set-aside/{time}/leftovers.patch` and the same output keys `carriedAside` / `asidePatch` that the `setup` output spec and `ctx.emit` in `worktrees.ts` carry. No workflow or prompt reads the new keys, as the plan says. `steps.ts` still imports `addAllButCopied` from `worktrees.js` (lines 96, 777, 1006, 1657), and `steps.test.ts` passes (175 tests). The resume branch calls `carryLeftovers` only when `mode === "resumed" && workflow !== "ship"` and not for `debug`, so ship and debug resumes are unchanged.

## Previously Attempted

`build-plan-verify-1-1.md` (Group 1, attempt 1): `PASS`, 0 gaps, Tasks 1, 2.

## Notes

- TASK 1: `carryLeftovers` splits the leftovers with `isRunRecord` (log folder, `{FID}-plan.md`, `{FID}-design.md`, `APPEND_LEDGERS` files), and `setAside` writes the rest as one binary patch from null-separated path lists to `setAsideDir` (`{outbox}/set-aside/{time}/leftovers.patch`, mode 0600). It reads the patch back and checks it with `git apply --cached --check` on `HEAD`, then restores tracked paths and removes untracked ones by path, with their empty folders. Only the record is staged. An unwritable patch returns `sha: null` with the tree untouched, and `hasLeftovers` then drops `--autostash`, so the refused-carry path exits 9. The `set aside {paths} in {patch}` line goes to stderr under `[bkit-worktrees]`.
- DONE WHEN, re-run here: `pnpm vitest run` of `worktrees.integration.test.ts`, `worktrees.test.ts` and `.bkit/core/engine/tools/cli-doc.test.ts` gives 3 files and 187 tests passed. `git diff --stat ce7e5b5c8..HEAD` (outside `docs/plans`) lists no file from the constraints list. `addAllButCopied` is still exported (line 518), and the diff only replaces its call inside `carryLeftovers`. `dist/commands/workflow/worktrees.js` was committed in the same commit as the source (`c7183bc57`) and holds the new symbols. Nothing was built here.
- TASK 2: no line in `.bkit/core/.bkit/workflows.md` says a resume commits the whole uncommitted tree. `.bkit/workflows.md` was re-rendered identically, with its `.bkit/version` hash. `pnpm bkit:text:ceiling check` prints `ok — prompts 83837, workflows 57977`. The `docs/testing.md` row names the set-aside cases the tests hold.
- Derived Test Matrix: all 10 rows are TASK 1 `TEST FIRST` tests in the two files its `DONE WHEN` runs, and all pass. `Documentation Updates`: both rows are done, and the `docs/decisions.jsonl` row needed no change. Observability: the failure and set-aside lines go to stderr like the existing carry lines, as `docs/observability.md` describes.
- Test-first audit `build-tests-green-1-1.md` (in the log folder, not in the supplied globs): `Enforced: true`, `Gaps: 0`, `Unproven: 0`. It has no `Taken over`, `Unproven`, `Changed by a code step`, `Updated tests` or `Already landed` section. The code step's `BLOCKED` lines in `build-plan-tasks-1-log.md` were resolved by later `DONE` lines.
- No decision records or remediation logs were supplied. The full suite was not run here; it runs in the pre-push hook.
- Observations, not gaps (no plan row covers them): `copyExcludes` now writes forward slashes in its pathspecs, which changes nothing on POSIX. The record `git add` return in `carryLeftovers` is not checked, but a failed add makes the commit fail, and that path is logged. The `set-aside/{time}` folders are created with the default mode; the plan asks for 0600 only on the patch file. The plan's assumption that a resume re-runs the refused step is described in the `resumed` row's new sentence; no `DONE WHEN` gates it.

## Identified Gaps Log
None
