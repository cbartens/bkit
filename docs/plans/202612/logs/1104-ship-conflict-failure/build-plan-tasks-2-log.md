Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 3: Verify-gate failure in `@bkit-ship-conflict-resolve` leaves `.rebase-failed` deleted after Step 8 commits the merge, causing `/bkit-ship` Failure Path to skip `ship-handover.md` — updated Step 11 of `.bkit/core/prompts/bkit-ship-conflict-resolve.md` to create `"$(dirname "{STATUS}")/.rebase-failed"` on `FAIL`, balanced prompt word count at 79619, and synced `.bkit/instructions.md` and host mirrors (`.bkit/core/prompts/bkit-ship-conflict-resolve.md`)
DONE — TASK 4: `bkit branches sync` (`--merge` and `--reconcile-feature`) deletes `--sentinel` on entry and leaves it absent when `bkit:generate` fails (`EXIT_GENERATE_FAILED` 25), skipping `ship-handover.md` — updated `reconcileFeature` and `syncVerb --merge` to write `--sentinel` and emit `sentinel` on any `m.code !== EXIT.OK` outcome, synced CLI/workflow docs, and rebuilt `dist/` (`.bkit/core/engine/commands/workflow/branches.ts`)
DONE — TASK 5: `bkit branches sync --reconcile-feature` bypasses `writeSentinel` when `assertShipEligible` throws a pre-merge refusal for unpublished local `dev` ancestry, leaving `.rebase-failed` absent and skipping `ship-handover.md` — wrote `--sentinel` when `assertShipEligible` throws `CommandError` with `worktrees.EXIT_REFUSED` (7) before rethrowing (`.bkit/core/engine/commands/workflow/branches.ts`)
DONE — TASK 6: `syncVerb` deletes an existing `--sentinel` before `--target` validation, branch checks, and `fetchDev`, erasing a live `.rebase-failed` sentinel if fetch or validation fails while a conflict merge is in progress — deferred `clearSentinel` until after `topLevel`, `--sentinel`, `--target`, branch/shared-branch, `--head`, and fetch checks succeed (`.bkit/core/engine/commands/workflow/branches.ts`)
DONE — TASK 7: A merge target committing a symlink at the `--sentinel` path (or a symlinked ancestor directory / out-of-repo `--sentinel` path) lets `bkit branches sync` (`--merge` or `--reconcile-feature`) truncate or delete arbitrary writable files outside the repository — added `resolveSentinelPath`, `sentinelSafeParent`, `clearSentinel`, and `O_NOFOLLOW` `writeSentinel` containment and symlink guards (`.bkit/core/engine/commands/workflow/branches.ts`)
