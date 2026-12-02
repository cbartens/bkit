# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Ship Conflict Failure Handover Implementation Plan

## Why and what

### Context & Goals

Ensure `/bkit-ship` writes `ship-handover.md` whenever conflict resolution stops on a `FAIL` verdict or a refused feature reconciliation by having `bkit branches sync` (`--merge` and `--reconcile-feature`) clear `--sentinel` on entry and create it on both `pending` and `refused` outcomes, while passing `--sentinel` from `@bkit-ship-conflict-resolve` and `/bkit-ship` Steps 2 and 3.

**Related Issues:**

- #1104 — Ship conflict failure leaves no handover (open) — https://github.com/cbartens/bkit/issues/1104

## Where it fits

- Group 1: Ship conflict sentinel and Failure Path handover — done
  - TASK 1: Write `--sentinel` on `pending` and `refused` outcomes in `bkit branches sync` (`--merge` and `--reconcile-feature`) and prove `workflows fail` triggers handover — done
  - TASK 2: Pass `--sentinel` in `bkit-ship-conflict-resolve.md` and `bkit-ship.md` Steps 2 and 3, sync docs, snapshots, instructions and mirrors within word ceilings — done
- Group 2: Challenge round 1 findings — this group
  - TASK 3: Verify-gate failure in `@bkit-ship-conflict-resolve` leaves `.rebase-failed` deleted after Step 8 commits the merge, causing `/bkit-ship` Failure Path to skip `ship-handover.md` — open
  - TASK 4: `bkit branches sync` (`--merge` and `--reconcile-feature`) deletes `--sentinel` on entry and leaves it absent when `bkit:generate` fails (`EXIT_GENERATE_FAILED` 25), skipping `ship-handover.md` — open
  - TASK 5: `bkit branches sync --reconcile-feature` bypasses `writeSentinel` when `assertShipEligible` throws a pre-merge refusal for unpublished local `dev` ancestry, leaving `.rebase-failed` absent and skipping `ship-handover.md` — open
  - TASK 6: `syncVerb` deletes an existing `--sentinel` before `--target` validation, branch checks, and `fetchDev`, erasing a live `.rebase-failed` sentinel if fetch or validation fails while a conflict merge is in progress — open
  - TASK 7: A merge target committing a symlink at the `--sentinel` path (or a symlinked ancestor directory / out-of-repo `--sentinel` path) lets `bkit branches sync` (`--merge` or `--reconcile-feature`) truncate or delete arbitrary writable files outside the repository — open

## The work

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Verify-gate failure in `@bkit-ship-conflict-resolve` leaves `.rebase-failed` deleted after Step 8 commits the merge, causing `/bkit-ship` Failure Path to skip `ship-handover.md`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md:70` · **Round:** 1
  - **DONE WHEN:** Step 11 (`If Verdict = FAIL`) of `.bkit/core/prompts/bkit-ship-conflict-resolve.md` ensures `"$(dirname "{STATUS}")/.rebase-failed"` is written on disk (restoring it when Step 8's `branches sync --merge --sentinel=...` deleted it upon commit before Step 9's verify gate failed, or when Step 5 failed without a sentinel), `.bkit/core/prompts` stays within its word ceiling, `.bkit/instructions.md` and host mirrors are synced, and `ship-invariants.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure` fails on Step 11 of `.bkit/core/prompts/bkit-ship-conflict-resolve.md` only telling the agent to leave `.rebase-failed` in place rather than creating `"$(dirname "{STATUS}")/.rebase-failed"` after Step 8's `branches sync --merge --sentinel=...` deleted it
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** `bkit branches sync` (`--merge` and `--reconcile-feature`) deletes `--sentinel` on entry and leaves it absent when `bkit:generate` fails (`EXIT_GENERATE_FAILED` 25), skipping `ship-handover.md`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2814` · **Round:** 1
  - **DONE WHEN:** Both `reconcileFeature` (`branches.ts:2580-2581`) and `syncVerb --merge` (`branches.ts:2814-2815`) write `--sentinel` and emit `sentinel: <path>` on any non-zero merge outcome (`m.code !== EXIT.OK`, covering `pending`, `refused`, and `EXIT_GENERATE_FAILED`), flag/output help text and `dist/commands/workflow/branches.js` match, and `branches.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25)` fails on `branches sync --merge --sentinel=...` exiting 25 with `outcome: "merged"`, emitting `sentinel: null`, and leaving the sentinel file absent on disk
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25)` fails on `branches sync --reconcile-feature --sentinel=...` exiting 25 with `outcome: "merged"`, emitting `sentinel: null`, and leaving the sentinel file absent on disk
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** `bkit branches sync --reconcile-feature` bypasses `writeSentinel` when `assertShipEligible` throws a pre-merge refusal for unpublished local `dev` ancestry, leaving `.rebase-failed` absent and skipping `ship-handover.md`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2729` · **Round:** 1
  - **DONE WHEN:** `syncVerb` / `reconcileFeature` writes `--sentinel` whenever `assertShipEligible` refuses local `HEAD` or fetched `origin/feat/{FID}` (throwing `CommandError` with `worktrees.EXIT_REFUSED` = 7) before rethrowing, `dist/commands/workflow/branches.js` is rebuilt, and `branches.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry` fails on `reconcileFeature` throwing `CommandError` from `assertShipEligible` without creating `--sentinel` on disk
<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** `syncVerb` deletes an existing `--sentinel` before `--target` validation, branch checks, and `fetchDev`, erasing a live `.rebase-failed` sentinel if fetch or validation fails while a conflict merge is in progress
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2713` · **Round:** 1
  - **DONE WHEN:** `syncVerb` validates `topLevel`, `--target`, branch/shared-branch state, and `fetchDev` before removing `--sentinel` (and preserves an existing sentinel when `mergeInProgress(top)` is true and preflight or fetch fails, deleting it only once the merge/reconciliation proceeds past preflight or completes cleanly), `dist/commands/workflow/branches.js` is rebuilt, and `branches.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge` fails on `syncVerb` deleting `.rebase-failed` before `fetchDev` returns `EXIT_FETCH_FAILED` or `--target` throws `EXIT.USAGE`
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** A merge target committing a symlink at the `--sentinel` path (or a symlinked ancestor directory / out-of-repo `--sentinel` path) lets `bkit branches sync` (`--merge` or `--reconcile-feature`) truncate or delete arbitrary writable files outside the repository
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2470` · **Round:** 1
  - **DONE WHEN:** `syncVerb` resolves `top = topLevel(ctx.cwd)` before touching `--sentinel`, rejects an empty `--sentinel`, a path resolving outside `fs.realpathSync(top)` (or equal to it), or any symlink along the path segments from `top` to `sentinelPath` with `EXIT.USAGE` before `fs.rmSync`, and `writeSentinel` re-verifies parent-directory containment against `fs.realpathSync(top)` with no symlinked ancestors and writes without following leaf symlinks (`fs.lstatSync` check plus `O_NOFOLLOW`, refusing a symlink or non-regular file checked out by `git merge` during a `pending` conflict without touching its target, aligning with `docs/security.md` § Trust boundaries / § Input validation and the `inside`/`O_NOFOLLOW` pattern in `branches.ts` and `workflows.ts`), `dist/commands/workflow/branches.js` is rebuilt, and all three new tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict` fails on `writeSentinel` calling `fs.writeFileSync` through a git-checked-out symlink at `--sentinel` during a pending merge (exit 24) and truncating an external target file to 0 bytes
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict` fails on `writeSentinel` calling `fs.writeFileSync` through a git-checked-out symlink at `--sentinel` during a pending feature reconciliation (exit 24) and truncating an external target file to 0 bytes
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync rejects --sentinel resolving outside the repository root before deleting or writing` fails on `syncVerb` calling `fs.rmSync` on an out-of-repo `--sentinel` path before validating repository containment and deleting the external file
<!-- bkit:task 7 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `--merge` writes `--sentinel` and emits `sentinel` when leaving a conflict `pending` (exit 24), then deletes it and emits `sentinel: null` once staged and `merged` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 1 |
| `--reconcile-feature` writes `--sentinel` and emits `sentinel` when a feature merge leaves conflicts `pending` (exit 24) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 1 |
| `--reconcile-feature` writes `--sentinel` when a feature merge or pre-merge check is `refused` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 1 |
| `--reconcile-feature` deletes a stale `--sentinel` on entry and emits `sentinel: null` when reconciliation completes cleanly | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 1 |
| `bkit-ship-conflict-resolve.md` passes `--sentinel="$(dirname "{STATUS}")/.rebase-failed"` on its `branches sync --merge --target="{MERGE_TARGET}"` call | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 2 |
| `bkit-ship.md` passes `--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"` on every `branches sync --reconcile-feature` call in Steps 2 and 3 | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 2 |
| bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 3 |
| --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 6 |
| --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 7 |
| --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 7 |
| sync rejects --sentinel resolving outside the repository root before deleting or writing | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 7 |

## Deviations

Owner-confirmed design and scope for #1104:
1. In `.bkit/core/engine/commands/workflow/branches.ts`: `bkit branches sync` (`--merge` and `--reconcile-feature`) deletes `--sentinel` on entry and writes the `--sentinel` file whenever the merge outcome is `refused` OR `pending` (and leaves it absent / removed when `outcome` is `merged` or `current`, or when `--reconcile-feature` succeeds cleanly). Return `sentinel: <sentinel> | null` matching whether the sentinel file was written. Update `--sentinel` help text in `branches.ts` and update `.bkit/core/engine/commands/workflow/branches.test.ts:3726,3729` (`Tests move with code`) to expect `sentinel: SENTINEL` and `existsSync === true` on `pending`, and `existsSync === false` + `sentinel: null` once `done` (`merged`) completes.
2. In `.bkit/core/prompts/bkit-ship-conflict-resolve.md`: pass `--sentinel="$(dirname "{STATUS}")/.rebase-failed"` at the end of line 70 (`"$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}" --sentinel="$(dirname "{STATUS}")/.rebase-failed"`, preserving the exact substring `branches sync --merge --target="{MERGE_TARGET}"` required by `ship-invariants.test.ts:257`), while trimming >= 1 non-shared word in non-rule prose of `bkit-ship-conflict-resolve.md` so `.bkit/core/prompts` word count stays <= `79619` (`pnpm bkit:text:ceiling check`, never `raise`).
3. In `.bkit/core/workflows/bkit-ship.md`: pass `--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"` on the Steps 2 & 3 `branches sync --reconcile-feature` calls (`bkit-ship.md:275,432`), while trimming >= 2 non-shared words in non-shared, non-invariant prose of `bkit-ship.md` so `.bkit/core/workflows` word count stays <= `56706` (`pnpm bkit:text:ceiling check`, never `raise`).
4. Update `.bkit/core/.bkit/workflows.md` (`Tier 3` table row ~line 852 and any Step 2/3/4 note if needed) and `.bkit/core/.bkit/cli.md` (`sync` `--sentinel` description if needed), rebuild `dist/` (`pnpm build`), re-render mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`), refresh capability graph if needed (`pnpm bkit:graph:refresh`), and lower word ceiling if net words decreased (`pnpm bkit:text:ceiling lower`).
