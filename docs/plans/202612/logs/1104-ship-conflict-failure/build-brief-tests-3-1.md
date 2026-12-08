# Brief: group 3 — Challenge round 2 findings (tests)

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
- Group 2: Challenge round 1 findings — done
  - TASK 3: Verify-gate failure in `@bkit-ship-conflict-resolve` leaves `.rebase-failed` deleted after Step 8 commits the merge, causing `/bkit-ship` Failure Path to skip `ship-handover.md` — done
  - TASK 4: `bkit branches sync` (`--merge` and `--reconcile-feature`) deletes `--sentinel` on entry and leaves it absent when `bkit:generate` fails (`EXIT_GENERATE_FAILED` 25), skipping `ship-handover.md` — done
  - TASK 5: `bkit branches sync --reconcile-feature` bypasses `writeSentinel` when `assertShipEligible` throws a pre-merge refusal for unpublished local `dev` ancestry, leaving `.rebase-failed` absent and skipping `ship-handover.md` — done
  - TASK 6: `syncVerb` deletes an existing `--sentinel` before `--target` validation, branch checks, and `fetchDev`, erasing a live `.rebase-failed` sentinel if fetch or validation fails while a conflict merge is in progress — done
  - TASK 7: A merge target committing a symlink at the `--sentinel` path (or a symlinked ancestor directory / out-of-repo `--sentinel` path) lets `bkit branches sync` (`--merge` or `--reconcile-feature`) truncate or delete arbitrary writable files outside the repository — done
- Group 3: Challenge round 2 findings — this group
  - TASK 8: `resolveSentinelPath` crashes with an unhandled `ENOTDIR` / `ELOOP` exception instead of `EXIT.USAGE` when `--sentinel` traverses a regular-file ancestor or symlink loop — open
  - TASK 9: `resolveSentinelPath` rejects valid relative `--sentinel` paths with `EXIT.USAGE` when `bkit branches sync` runs from a symlinked checkout root or its subdirectory — open
  - TASK 10: Step 11 of `bkit-ship-conflict-resolve.md` runs raw `mkdir -p` and `touch` on `"$(dirname "{STATUS}")/.rebase-failed"`, letting a merge-target symlink create or touch arbitrary writable files outside the repository — open

## The work

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** `resolveSentinelPath` crashes with an unhandled `ENOTDIR` / `ELOOP` exception instead of `EXIT.USAGE` when `--sentinel` traverses a regular-file ancestor or symlink loop
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2493` · **Round:** 2
  - **DONE WHEN:** `resolveSentinelPath` in `.bkit/core/engine/commands/workflow/branches.ts` resolves containment without calling `fs.lstatSync` bottom-up across unvalidated descendants (handling `ENOTDIR`/`ELOOP` or walking segments top-down from `realTop`), throwing `CommandError(EXIT.USAGE, ...)` (exit 2) when `--sentinel` traverses a regular-file ancestor, a symlink-to-file ancestor, or a symlink loop (making line 2513's `!st.isDirectory()` check reachable and upholding `docs/security.md` § Input validation and `branches sync`'s exit-code contract), `dist/commands/workflow/branches.js` is rebuilt, and the new unit test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2` fails on `resolveSentinelPath` throwing an uncaught `ENOTDIR` (for a regular-file or symlink-to-file ancestor) or `ELOOP` (for a symlink loop) from `fs.lstatSync(cur, { throwIfNoEntry: false })` at `branches.ts:2493` through `runCommand` instead of returning exit 2 with `CommandError(EXIT.USAGE)`
<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** `resolveSentinelPath` rejects valid relative `--sentinel` paths with `EXIT.USAGE` when `bkit branches sync` runs from a symlinked checkout root or its subdirectory
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2489` · **Round:** 2
  - **DONE WHEN:** `resolveSentinelPath` in `.bkit/core/engine/commands/workflow/branches.ts` resolves relative `--sentinel` paths against `fs.realpathSync(cwd)` while validating every segment beneath `realTop` top-down against symlinks and non-directory ancestors, so `bkit branches sync --merge` and `--reconcile-feature` accept valid in-repo relative `--sentinel` paths when invoked from a symlinked checkout root or subdirectory (while still rejecting out-of-repo paths and in-repo symlinks per `docs/security.md` § Input validation), `dist/commands/workflow/branches.js` is rebuilt, and the new unit test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root` fails on `resolveSentinelPath` walking `path.resolve(cwd, raw)` up to the symlinked checkout root, skipping it because `st.isSymbolicLink()` is true at `branches.ts:2494`, and throwing `CommandError(EXIT.USAGE, "--sentinel must resolve inside ...")` (exit 2) for a valid relative `--sentinel`
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** Step 11 of `bkit-ship-conflict-resolve.md` runs raw `mkdir -p` and `touch` on `"$(dirname "{STATUS}")/.rebase-failed"`, letting a merge-target symlink create or touch arbitrary writable files outside the repository
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md:122` · **Round:** 2
  - **DONE WHEN:** Step 11 of `.bkit/core/prompts/bkit-ship-conflict-resolve.md` writes `.rebase-failed` without following leaf or ancestor symlinks outside the repository (either via a repo-contained, `O_NOFOLLOW` `bkit` command/flag reusing `resolveSentinelPath` and `writeSentinel` in `.bkit/core/engine/commands/workflow/branches.ts`, or a guard rejecting any symlinked leaf/ancestor and out-of-repo resolution before creating the sentinel without unguarded `touch` or `>`, aligning with `docs/security.md` § Trust boundaries / § Input validation), `.bkit/core/prompts` stays within its word ceiling, `.bkit/instructions.md` and all host mirrors are synced (`pnpm instructions:sync` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`), and `ship-invariants.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository` fails on executing Step 11's bash block with `{STATUS}` inside a temp repo where `.rebase-failed` is a dangling symlink pointing outside the repo, because raw `touch "$(dirname "{STATUS}")/.rebase-failed"` follows the symlink and creates the external target file
<!-- bkit:task 10 end -->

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
| sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2 | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 8 |
| sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 9 |
| bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 10 |

## Deviations

Owner-confirmed design and scope for #1104:
1. In `.bkit/core/engine/commands/workflow/branches.ts`: `bkit branches sync` (`--merge` and `--reconcile-feature`) deletes `--sentinel` on entry and writes the `--sentinel` file whenever the merge outcome is `refused` OR `pending` (and leaves it absent / removed when `outcome` is `merged` or `current`, or when `--reconcile-feature` succeeds cleanly). Return `sentinel: <sentinel> | null` matching whether the sentinel file was written. Update `--sentinel` help text in `branches.ts` and update `.bkit/core/engine/commands/workflow/branches.test.ts:3726,3729` (`Tests move with code`) to expect `sentinel: SENTINEL` and `existsSync === true` on `pending`, and `existsSync === false` + `sentinel: null` once `done` (`merged`) completes.
2. In `.bkit/core/prompts/bkit-ship-conflict-resolve.md`: pass `--sentinel="$(dirname "{STATUS}")/.rebase-failed"` at the end of line 70 (`"$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}" --sentinel="$(dirname "{STATUS}")/.rebase-failed"`, preserving the exact substring `branches sync --merge --target="{MERGE_TARGET}"` required by `ship-invariants.test.ts:257`), while trimming >= 1 non-shared word in non-rule prose of `bkit-ship-conflict-resolve.md` so `.bkit/core/prompts` word count stays <= `79619` (`pnpm bkit:text:ceiling check`, never `raise`).
3. In `.bkit/core/workflows/bkit-ship.md`: pass `--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"` on the Steps 2 & 3 `branches sync --reconcile-feature` calls (`bkit-ship.md:275,432`), while trimming >= 2 non-shared words in non-shared, non-invariant prose of `bkit-ship.md` so `.bkit/core/workflows` word count stays <= `56706` (`pnpm bkit:text:ceiling check`, never `raise`).
4. Update `.bkit/core/.bkit/workflows.md` (`Tier 3` table row ~line 852 and any Step 2/3/4 note if needed) and `.bkit/core/.bkit/cli.md` (`sync` `--sentinel` description if needed), rebuild `dist/` (`pnpm build`), re-render mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`), refresh capability graph if needed (`pnpm bkit:graph:refresh`), and lower word ceiling if net words decreased (`pnpm bkit:text:ceiling lower`).
