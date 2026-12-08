Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **Missing verification for scoped `workflows close` and `workflows promote` idempotent replay (plan edit):** `Edge Cases` (row 5), `Architecture & Component Changes` (`workflows.ts`), and Task 1 (`UPDATE` and `DONE WHEN`) scope making `closeWorkflow` and `promoteVerb` idempotent replays on an already-closed unlanded `design` or `plan` run (no duplicate `step-done`, `completeness`, `workflow-done`, or `.bkit/stats.jsonl` rows and no extra commit). However, `Derived Test Matrix` omits `workflows promote` and bundles `workflows close` into row 6 targeting `.bkit/core/engine/commands/workflow/fids.test.ts`, while Task 1's matching `TEST FIRST` bullet (`fids.test.ts` `reuses the minted FID for an issue-less design or plan run that closed without landing`) only tests `freeFid` suffixing `-b` and never exercises `workflows close` or `workflows promote`. Add a dedicated `Derived Test Matrix` row targeting `.bkit/core/engine/commands/workflow/workflows.test.ts` (Task 1) and a matching `TEST FIRST` bullet in Task 1 covering idempotent `workflows close` and `workflows promote` replay (7 tests across 3 files, within the 10-test / 3-file cap).
- **`Derived Test Matrix` row 13 mismatches Task 3's second `TEST FIRST` test and names a regenerated-baseline check (plan edit):** `Derived Test Matrix` row 13 (`Installed host mirrors and none-tracker snapshots stay drift-free after updating bkit-design.md and bkit-plan.md` in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, Task 3) does not match Task 3's second `TEST FIRST` bullet (`design and plan Locks and Resume contract bullets match unlanded-close resume and exit 19 warning routing`), and drift/snapshot regeneration is not a valid `TEST FIRST` behaviour test (regenerated baselines are verified by `node dist/cli.js check` and existing snapshot tests). Replace row 13 in `Derived Test Matrix` with the `Locks` and `Resume` contract-bullet parity check so every `TEST FIRST` behaviour test maps 1-to-1 to a `Derived Test Matrix` row.
- **Task 3 edits anchored shared clauses (`workflow-resume` and `workflow-locks`) without scoping `.bkit/instructions.md` and `pnpm instructions:sync` (plan edit):** Task 3 updates `**Resume:**` and `**Locks:**` in `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md`, and Task 3's second `TEST FIRST` test asserts that `Resume` mentions `pendingLand`. In `.bkit/instructions.md`, `### workflow-resume` (line 3105) is an anchored shared clause across all workflows except `bkit-auto` with no free tail slot, and `### workflow-locks` (line 3140) is also an anchored shared clause. Editing `**Resume:**` directly in the workflow files without updating `.bkit/instructions.md` and running `pnpm instructions:sync` (per `.agents/rules.md` § Repo Authoring `Shared instructions` and `Shared wording sync`) will fail `.bkit/core/engine/tools/instructions.test.ts`. Either scope `.bkit/instructions.md`, `pnpm instructions:sync`, and `instructions.test.ts` in `Architecture & Component Changes`, `Documentation Updates`, and Task 3, or place the `pendingLand` note outside the anchored `workflow-resume` line (keeping `Locks` edits inside `workflow-locks`'s `{{release}}` slot) and align Task 3 accordingly.

## OPTIONAL

- **Split `workflows start` from `runtime row` in Step 2 sub-step 3:** In `bkit-design.md` (lines 226–229) and `bkit-plan.md` (lines 240–243), `workflows start` and `runtime row` currently share one bash block. Running `runtime row` before checking `PENDING_LAND = true` appends a `runtime-resolved` row to `status.jsonl` and leaves the worktree dirty, which would trigger `branches land`'s `uncommitted()` check and keep `.worktrees/{FID}` behind. Clarify in Task 3 that Step 2 sub-step 3 splits `workflows start` ahead of `runtime row` and runs only `runtime assert` when `PENDING_LAND = true`.
- **Post-merge `fetchDev` failure in `landPr` (`.bkit/core/engine/commands/workflow/branches.ts:3234-3235`):** `landPr` currently throws `Stop(EXIT_LAND_STOPPED)` (`17`) if `fetchDev(root)` fails *after* the PR has already merged. Consider mapping that post-merge fetch failure to `EXIT_LANDED_UNVERIFIED` (`18`) with `canonicalRef` and `warning` so an already-merged PR does not enter **Failure Path** and gain `bkit:failed`.
- **Assert clean worktree teardown on `pendingLand` resume in Task 4:** In `close-squash.integration.test.ts`, assert that resuming a seeded unlanded closed run leaves the worktree clean after `workflows start` and removes `.worktrees/{FID}` cleanly upon `branches land` exit `0`.

## OUT OF SCOPE

None.
