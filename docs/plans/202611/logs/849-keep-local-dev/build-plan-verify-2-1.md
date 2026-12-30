Verdict: PASS
Failures: 0
Fixable: false
Tasks: 3, 4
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

Both tasks are satisfied.

**Checks run by this verification:**

- `vitest run`, each file exit 0:
  - `branches.test.ts`, `worktrees.test.ts` and `cli-doc.test.ts`: 379 passed.
  - `branches-sync.test.ts`: 109 passed.
  - `worktrees.integration.test.ts`: 121 passed, 3 skipped, because they need a case-insensitive filesystem.
  - `close-squash.integration.test.ts`: 19 passed.
- All 13 planned tests were seen passing by name.
- `pnpm typecheck`, `pnpm bkit:text:ceiling check` and the check mode of `instructions.ts`: exit 0.
- `dist/`: compared by reading its diff against the source diff, and they match. `pnpm build` was not run, because this step does not build.
- `pnpm cli:sync` was not run, because it writes. `cli-doc.test.ts` compares `.bkit/core/.bkit/cli.md` with a fresh render and passes, which shows the same thing.

**Task 3:**

- `fastForwardDev` and `devLocal` are gone from `branches.ts` and `dist/`.
- `sync-dev` has no fetch of its own, exits 10 on `fetch-failed` before the disk clean-up, and keeps exit 16.
- `land` syncs after the audit, the cross-check and the worktree removal, outside the `try`. A `Stop` in the audit returns before the sync.
- When the lock removal fails, `land` now syncs and logs the line first, then exits with the same code as before.
- The diff also changes `local-dev.ts` and `docs/observability.md`, which the task does not name. The sync now logs git's stderr when its own fetch fails. This keeps the message that `sync-dev` logged before its own fetch was removed.
- The "one frozen install" test counts the runs of the main checkout only, because the throwaway landing checkout logs its own install in the same file.

**Task 4:**

- Both `DONE WHEN` greps find nothing, and the deferral query shows `CLOSED`.
- The `Close squash` row is changed in `.bkit/core/.bkit/workflows.md`, its installed copy and `.bkit/instructions.md`.
- `.bkit/core/.bkit/workflows.md:153`, `:230` and `:1284` still describe the old behaviour. Tasks 9 and 10 name those rows, so this is no gap here.

**Protected edits:** the changes to the refusals in `branches.ts` and `worktrees.ts` match the approved list in `build-decision-1-1.md` (`PLAN_REVIEW`, owner answer "Q36 A"). When they refuse is unchanged.

**Test-first audit:** `Enforced: true`, 0 unproven, all 13 tests red first and then passed. It has no `Taken over`, `Updated tests` or `Already landed` section. Its one gap was decided as no gap:

- Task 3 `delete-still-referenced` for `fastForwardDev`: all four hits name the deleted function itself, in records of the past.
  - `CHANGELOG.md:304` is an entry of the released version 6.1.1.
  - `docs/audits/202611/deferrals-20261116T065554Z.md:240` and `:258` are lines of a dated audit report.
  - `docs/decisions.jsonl:477` is a decision row that names it in a rejected alternative.
- The prompt's rule names only "a different thing with the same name" as no gap. Earlier reports treated such records as no reference: `719-cloud-variants-add/build-plan-verify-1-1.md:34` and `724-machine-wide-test/build-plan-verify-1-3.md:33`. This report follows them, because the only fix would be to rewrite history.
- The open row `verify-finish-green-skips-task-verify-cleared` in `docs/failures.jsonl` says that the finish command can leave a task unticked after such a decision. Check that Task 3 gets its tick.

**Existing assertions changed by the code step:** the diff between the two step commits matches the `CHANGED ASSERTION` lines of the execute log. Each one that went away states the old values or the old advice. The code step changed no planned test.

**Plan changed after the code step:** commit `5f36678ad` adds Task 12 as a new group 3 and moves the later groups down by one. Tasks 3 and 4 are unchanged.

## Identified Gaps Log

None

