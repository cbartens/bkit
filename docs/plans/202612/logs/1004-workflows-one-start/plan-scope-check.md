Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **(plan edit) Missing `Reuse Inventory` rows for `status.ts` and `worktrees.ts` (plus helper name mismatch):** Row 3 of `Reuse Inventory` (`plan-v1-draft.md:282`) bundles three distinct capabilities across three separate files (`branches.ts`, `status.ts`, `worktrees.ts`) into a single row whose `File` column names only `.bkit/core/engine/commands/workflow/branches.ts`. That leaves `.bkit/core/engine/commands/workflow/status.ts` (`[MODIFY]` at `:315`, TASK 2 `:408`) and `.bkit/core/engine/commands/workflow/worktrees.ts` (`[MODIFY]` at `:320`, TASK 2 `:409`) without their own `Reuse Inventory` rows naming each file in `File` (required for `EXTEND` traceability in Gate 2). Row 3's `Justification` also names the `worktrees.ts` helper `runWorktreeSetup`, contradicting `setupWorktreeForWorkflow` in `Architecture & Component Changes` (`:323`) and TASK 2 (`:409`). Split Row 3 into three `EXTEND` rows — one each for `branches.ts`, `status.ts`, and `worktrees.ts` — and align the helper name to `setupWorktreeForWorkflow`.

## OPTIONAL

- **`ship` Step 1 comment dedup ordering vs `workflows start`:** `Architecture & Component Changes` (`:308`) specifies `ship status-key dedup` inside `postStartWorkflowComment` during `workflows begin --workflow=ship --post`, while `Q1` Option A (`:166-170`) and TASK 3 (`:433`) keep `cd "{WORKTREE_PATH}"`, `status path`, and `workflows start` (which opens `{STATUS}` and writes `workflow-started`) in sub-step 4 *after* `workflows begin` returns `route: "go"`. Clarify whether `workflows begin --workflow=ship --post` uses `--session-dir="{SESSION_DIR}"` dedup (matching the other four workflows and TASK 3's `catalog-parity.test.ts` assertion at `:437`) instead of `{STATUS}` status-key dedup, or specify how `postStartWorkflowComment` behaves when `{STATUS}` is not yet opened, and assert that behavior in TASK 2's `ship` unit test.
- **Post-lock non-zero exit cleanup (`lockToken`):** `workflows begin` acquires `.lock` before running `plan` `fids design`, `debug` `prs probe` / `status route`, and `ship` `worktrees setup` / `repo preflight`. The plan specifies releasing `lockToken` on `ship` exit `7` (`dev`/`main` refusal) and persisting `lockToken` in `begin-state.json` on `debug` exit `80` (`prs-probe`), but does not state what happens to the acquired lock if any other post-lock step exits non-zero (e.g., `repo preflight` failure, `worktrees setup` non-`7` failure, or `status route` failure). Specify whether `workflows begin` releases `lockToken` before exiting non-zero (or emits `fid`, `month`, and `lockToken` on stdout so **Failure Path** can release it) to prevent a dangling 30-minute `.lock`.
- **`ship` outbox creation and `repo preflight` failure coverage:** TASK 2 (`:410`) folds `ship` outbox creation (`{OUTBOX_ROOT}/{FID}`) and `repo preflight` into `workflows begin --workflow=ship`, and `bkit-ship.md` Gate 1 checks `Outbox created`, but `Breaking Changes & Naming Review`, `Edge Cases`, and `Derived Test Matrix` do not cover `{OUTBOX_ROOT}/{FID}` creation or a `repo preflight` failure path. Add an assertion for outbox creation and `repo preflight` failure handling to TASK 2's `ship` test scope.
- **Sequential two-question Step 1 test coverage:** `Edge Cases` row 2 (`:79`) and `Alternative Approaches` item 2 (`:184`) highlight two sequential `ask` turns in one session (e.g., ambiguous issue followed by `debug` `branch-select`, preserving `{SESSION_DIR}/prompt.md` modifiers across both `--answer-file` rounds) as the key reason for `{SESSION_DIR}/begin-state.json`, but `Derived Test Matrix` and TASKS 1–2 do not explicitly assert a two-turn `ask` → `ask` → `go` sequence. Adding a multi-turn case inside TASK 2's `debug` unit test closes that gap without adding a new test file.

## OUT OF SCOPE

None.
