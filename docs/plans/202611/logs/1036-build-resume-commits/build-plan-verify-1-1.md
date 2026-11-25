Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- TASK 1: `carryLeftovers` in `.bkit/core/engine/commands/workflow/worktrees.ts` splits the leftovers into the run's record (log folder, `{FID}-plan.md`, `{FID}-design.md`, `APPEND_LEDGERS` files, via `isRunRecord`) and the rest. The rest goes into one binary patch, built in a scratch index from null-separated path lists, written with mode 0600 to `setAsideDir` (`{outbox}/set-aside/{time}/leftovers.patch`), read back and checked with `git apply --cached --check` on `HEAD` before the tree is touched. Tracked paths are then restored to `HEAD` and untracked ones removed by path, with their empty folders. Only the record is staged; the `addAllButCopied(wt)` call is replaced and `addAllButCopied` stays exported and unchanged (line 518). An unwritable patch returns `sha: null` with the tree untouched; `hasLeftovers` then blocks `--autostash`, so the existing refused-carry path exits 9. The `setup` output spec and emit gain `carriedAside` / `asidePatch`, and a `set aside {paths} in {patch}` log line goes to stderr under `[bkit-worktrees]`, as `docs/observability.md` requires.
- DONE WHEN, re-run here: `pnpm vitest run` of `worktrees.integration.test.ts`, `worktrees.test.ts` and `.bkit/core/engine/tools/cli-doc.test.ts` gives 3 files and 187 tests passed. `git diff --stat` from the merge base shows no file from the constraints list. `dist/commands/workflow/worktrees.js` is committed and matches the source change.
- TASK 2: the `resumed` row in `.bkit/core/.bkit/workflows.md` now describes the record-only carry and the set-aside patch (`carriedAside`, `asidePatch`), and it carries the refused-fix-step sentence. No line still says the whole uncommitted tree is committed first. `.bkit/workflows.md` was re-rendered (the `.bkit/version` hash was updated with it). `pnpm bkit:text:ceiling check` prints `ok — prompts 83837, workflows 57977`. The `docs/testing.md` row names the set-aside cases.
- Derived Test Matrix: all 10 rows are TASK 1 `TEST FIRST` tests in the two files its `DONE WHEN` runs, and all pass. `Documentation Updates`: both rows are done, and the `docs/decisions.jsonl` row needed no change.
- Test-first audit `build-tests-green-1-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`. All 10 planned tests are red then passed. It has no `Taken over`, `Unproven`, `Changed by a code step`, `Updated tests` or `Already landed` section. The code step's log `BLOCKED` lines were resolved by later `DONE` lines: the older resume cases were pointed at `RECORD_PLAN`, and the planned test lines are unchanged.
- Out-of-scope observation (not a gap): `copyExcludes` now turns backslashes into forward slashes in its pathspecs. On POSIX `path.normalize` never adds backslashes, so this changes nothing there, and the `addAllButCopied` body is unchanged.
- Observation (not a gap, no plan row covers it): if `git restore` fails after the patch is written, `setAside` returns an error, and the caller reports `carriedAside: []` / `asidePatch: null` although the patch file exists.
- No brief carries a `Deviations` section. No decision records, earlier verify reports or remediation logs were supplied. `build-brief-1-1.md` and `build-brief-1-2.md` are identical.

## Identified Gaps Log

None
