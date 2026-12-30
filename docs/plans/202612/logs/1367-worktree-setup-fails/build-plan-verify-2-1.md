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

**Task 3: satisfied**

- `rebuildLeaves` in `.bkit/core/engine/commands/workflow/worktrees.ts` walks up from the worktree to the nearest `pnpm-workspace.yaml`. When that file lies outside the worktree, `install` logs its path and returns the first status without a second install. pnpm's error is already in the log by then, and setup turns the status into exit 5. pnpm 10.34.9 searches upwards for the same file (`findWorkspaceDir`).
- A worktree with its own `pnpm-workspace.yaml` still gets the repeat, because the walk stops there.

**Task 4: satisfied**

- `purgedFolders(wt)` is exported and lists the root `node_modules` first, then one folder per `importers` key. With no lockfile it returns the root folder alone. Run from `dist/` against this repo's own lockfile, it returned the root folder only, which matches the lockfile's one importer.
- `install` repeats only when each folder resolves inside the worktree. A folder that does not exist yet resolves through its nearest existing parent, and a dangling link counts as outside. The log names the folder. No option or setting was added.
- **Hand check with real pnpm, not repeated here:** the evidence is the `DONE — TASK 4` line in `build-plan-tasks-2-log.md`, because this step may not run an install. It records the result before the fix (exit 0, main folder emptied) beside the one after it (`resume exit 5`, one install, `main file list: unchanged`, `marker: keep`). pnpm's own code agrees with the cause: it resolves links before it empties each modules folder.

**Test-first audit**

- `Enforced: true`, with no gaps and no unproven, loosened, taken-over or already landed tests. All three planned tests went from red to passed. The test file has not changed since the tests commit `58527e4ad`. I did not rerun the tests.

**Other changes in the diff**

- `dist/commands/workflow/worktrees.js` matches the source, compared by reading the diff. I did not rebuild it.
- The `worktrees.integration.test.ts` row in `docs/testing.md` names both refusals.
- `DETAILS.md` and `docs/capabilities.md` change only in generated symbol counts.
- The new `docs/deferrals.jsonl` row about `enableGlobalVirtualStore` comes from the build challenge and stays `OPEN`, as the brief asks. It satisfies no task.
- `no-node-modules-symlink.test.ts` and `bkit-text-ceiling.json` are unchanged.

## Identified Gaps Log

None
