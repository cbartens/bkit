Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2

## Integration Gaps

0. Checked between the groups and with the callers of `install`:

- **Group 2 on group 1:** the two refusals (Task 3 and Task 4) sit between the first try and the repeat from Task 1. They run only after pnpm's no-terminal error, so other install errors still return after one install.
- **Setup** (`worktrees.ts`): a refused repeat returns the first try's status, which setup turns into exit 5 with `installed: false`. A passing repeat gives exit 0, and a package manager that cannot start still gives exit 6.
- **`tests-base.ts`, both calls:** they get the repeat and the refusals from `install` and need no change. The replay's 124 still reaches its `replay-timeout` branch, and its own environment is kept for the repeat, plus `CI`.
- **Shared state:** `CI` is set on a copied environment for the child only, so bkit's own `CI` readers do not see it.
- **Task 2 after group 2:** where setup now refuses the repeat, the removed manager workaround would have run the same `CI=true` install, so its removal still fits.

## Previously Attempted

- Holistic attempt 1 (`build-plan-verify-holistic-1-1.md`): `PASS`, 0 gaps, when the plan had only group 1.
- Group 1 attempt 1 and group 2 attempt 1: `PASS`, 0 gaps each.
- There are no gap-remediation logs.

## Notes

**Checks run in this step**

- `pnpm bkit:test:file .bkit/core/engine/commands/workflow/worktrees.integration.test.ts` exited 0 with 123 of 123 tests passing. The file holds all seven matrix tests and no skipped ones, and it is the same blob (`43349d18c`) as at group 2's red.
- The install code in `dist/commands/workflow/worktrees.js` equals the source once types and formatting are removed. This was compared in memory, from `PNPM_NO_TTY_PURGE` to the end of `install`; nothing was rebuilt.

**Tasks**

- **Task 1: satisfied.** One check on stdout plus stderr and one repeat serve both the direct and the time-limited path. The repeat gets only the time left, and `install` returns 124 when none is left. The notice names the rebuild and its reason.
- **Task 2: satisfied.** None of the five `manage` prompts names the error or the item. A search for a neighbouring item found all five files, so the empty result is reliable. The newest ledger row for `worktree-pnpm-store-flips-between-hosts-purge-no-tty` reads `CLOSED`.
- **Task 3: satisfied.** The nearest `pnpm-workspace.yaml` at or above the worktree decides. When it lies outside, the log names the file and there is no repeat.
- **Task 4: satisfied.** `purgedFolders` is exported and lists the root folder first, then one per `importers` key. Each folder is resolved through links, or through its nearest existing parent, before the repeat.

**Not repeated here:** the two hand checks with real pnpm, because this step may not run an install. The only evidence is the `DONE — TASK 1` line in `build-plan-tasks-1-log.md` (store-a to store-b, `CI` unset, exit 0) and the `DONE — TASK 4` line in `build-plan-tasks-2-log.md` (main folder emptied before the fix; `resume exit 5`, one install and `main file list: unchanged` after it).

**Test-first audits**

- Both reports have `Enforced: true`, 0 gaps and 0 unproven tests.
- Already landed: `reports a failed install with its own exit code, after the worktree is ready`. The tests step accepted it as passing at red, because `install` already ran once on other errors.

**Other**

- Every matrix row has its test in one task. The plan has no `Documentation Updates` section; the `docs/testing.md` row it asks for names the repeat and both refusals.
- `docs/deferrals.jsonl` gains one row, about `enableGlobalVirtualStore`, from the build challenge. It satisfies no task.
- No `bkit-text-ceiling.json` changed, and the plan declares no sensitive-file changes. `DETAILS.md` and `docs/capabilities.md` change only in symbol counts.

## Identified Gaps Log

None

