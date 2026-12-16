Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 (Groups 1, 2, 3, 4, 5, 6)

## Integration Gaps

0 — None.

## Previously Attempted

- Group 1 attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-1-1.md` (verdict `PASS`, Tasks `1, 2, 3, 4, 5`).
- Holistic attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-holistic-1-1.md` (verdict `PASS`, Tasks `1, 2, 3, 4, 5`).
- Holistic remediation attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-gaps-remediate-holistic-1-1-log.md` (verdict `PASS`, Fixed `1`: broke ESM circular import causing `ReferenceError` on `FILE_FLAG` in `dist/commands/workflow/counters.js`).
- Holistic attempt 2: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-holistic-1-2.md` (verdict `PASS`, Tasks `1, 2, 3, 4, 5`).
- Group 2 attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-2-1.md` (verdict `PASS`, Tasks `6, 7, 8, 9, 10`).
- Group 3 attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-3-1.md` (verdict `PASS`, Tasks `11, 12, 13, 14`).
- Holistic attempt 3: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-holistic-1-3.md` (verdict `PASS`, Tasks `1–14`).
- Group 4 attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-4-1.md` (verdict `CONCERNS`, Failures `1`, Fixable `true`, Tasks `15, 16, 17, 19`; Task 18 `status.test.ts` fixture gap).
- Group 4 remediation attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-gaps-remediate-4-1-log.md` (verdict `FAIL`, `BLOCKED` pending takeover task for recorded test fixture).
- Group 5 attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-5-1.md` (verdict `PASS`, Task `21` takeover resolving Task 18's `status.test.ts` fixture).
- Group 6 attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-6-1.md` (verdict `PASS`, Task `20`).

## Notes

Holistic verification attempt 4 across all 6 groups (Tasks 1–21) at `HEAD` (`563ac16f6`), verified against `docs/plans/202612/1257-feature-unblock-bkit-plan.md`, `tmp/bkit-diff-1257-feature-unblock-bkit.md` (full diff, no truncation markers), `build-plan-tasks-{1..6}-log.md`, `build-plan-verify-{1..6}-1.md`, `build-plan-verify-holistic-1-{1..3}.md`, `build-plan-gaps-remediate-{4-1,holistic-1-1}-log.md`, `build-decision-1-{1,2}.md`, `build-tests-green-{1..6}-1.md`, direct source/mirror/hash inspection, and live test and static checks.

- **Task verification (all 21 tasks satisfied):**
  - **Group 1 (Tasks 1–5):**
    - **Task 1 (`lib.ts`, `runtime.ts`, `worktrees.ts`):** `resolveFeatureWorktree(root, fid, branch = \`feat/${fid}\`)` is exported from `lib.ts` and re-exported from `runtime.ts` and `worktrees.ts`, while `worktreeDir(root, fid)` stays exported and unchanged. `worktreesCommand` `setup` adopts clean detached-`HEAD` linked worktrees outside `.worktrees/` for `design`/`plan`/`build`, refuses dirty detached checkouts with `EXIT_REFUSED`, preserves main-checkout refusal and host-worktree ownership (omitting `.worktree-owned` on adopted worktrees), and runs `copyListed`, `linkBkitEnv`, `allowDirenv`, and `install` for adopted linked worktrees (`real(wt) !== real(root)`). `addWorktree` appends `CODEX_WORKTREE_GUIDANCE` on read-only `.git` failures.
    - **Task 2 (`runtime.ts`, `locks.ts`):** `worktreePath`, `runtimeCommand` `detect` output description, and `liveReason` all resolve via `resolveFeatureWorktree(root, fid)`.
    - **Task 3 (`workflows.ts`, `branches.ts`):** `failState`, `strayCheck`, `uncommitted`, and `landVerb` resolve via `resolveFeatureWorktree` and label non-default paths with `worktreeLabel`.
    - **Task 4 (`host-permissions.ts`):** `alignmentFindings` emits `sandbox-override` and `sandbox-mode` advisories for Codex `sandbox_mode`/`default_permissions` conflicts and `sandbox_mode = "workspace-write"`, staying silent for `default_permissions` without `sandbox_mode` and for `sandbox_mode = "danger-full-access"`.
    - **Task 5 (`.bkit/core/.bkit/providers.md`, mirrors, `dist/`, `docs/capabilities.md`, `DETAILS.md`):** `.bkit/core/.bkit/providers.md` § Codex sandbox profile for worktrees documents `[permissions.bkit]`, legacy `sandbox_mode` / `[sandbox_workspace_write]` removal, workstation-wide scope and opt-in paths, `.git/config` writability and guardrail limits, `bkit check` advisory, and Codex Desktop Worktree `.git` pointer limitation with zero consumer names. `.bkit/providers.md` matches `.bkit/core/.bkit/providers.md` (only `{{BKIT_MANAGED_MARKER}}` expanded) and `.bkit/version` records its exact sha256 (`4ac02902cc9df764242f0a29108c72d1f477218e3d2cee3b1c3fe3c1a7ea40f7`). `docs/capabilities.md` and `DETAILS.md` reflect the updated symbol counts and edges (including `lib.ts` holding `parseWorktreeHolding` / `resolveFeatureWorktree`).
  - **Group 2 (Tasks 6–10):**
    - **Task 6 (`worktrees.ts`):** `detachedLinked` is scoped to `worktrees && outsideWorktrees && !rebaseInProgress(checkout)`, checks `worktreeHolding(root, target) === null` before dirty refusal, and creates `path.dirname(sentinelPath)` before writing `.rebase-failed`.
    - **Task 7 (`workflows.ts`):** `failState` resolves `worktreeStatus` via `resolveFeatureWorktree(root, fid)` before falling back to `statusLocation`, writing `workflow-failed` to the external linked worktree without dirtying `dev`.
    - **Task 8 (`worktrees.ts`):** `worktreesCommand` `setup` resolves `wtDir = resolveFeatureWorktree(root, fid, target)` after `git worktree prune`, resuming an external linked worktree holding `target` (`mode: "resumed"`).
    - **Task 9 (`lib.ts`, `runtime.ts`):** `parseWorktreeStanzas` parses complete porcelain stanzas, skips `prunable` stanzas, and validates existence, non-symlink, `.git` pointer under `rootCommon`, `--show-toplevel === realPath(wt)`, `--git-dir !== --git-common-dir`, and shared `--git-common-dir` before returning or spawning `git` in detached worktrees, falling back to `<root>/.worktrees/<fid>`.
    - **Task 10 (`providers.md`, `worktrees.ts`, `host-permissions.ts`):** Executed per owner decision `build-decision-1-1.md` Q1 (`Fix now`, `by: owner`, `assumed: false`). Keeps `.git/config` writable (`.bkit/core/hooks/bkit-guardrails.cjs` untouched), drops `.git/hooks` OS-sandbox overclaims, and documents the `.git/config` writability caveat across all three surfaces, mirrors, and `dist/`.
  - **Group 3 (Tasks 11–14):**
    - **Task 11 (`worktrees.ts`):** `fetchBranch` and `adoptDetached`'s `git switch` error path append `CODEX_WORKTREE_GUIDANCE` when `isReadOnlyGitError` matches.
    - **Task 12 (`worktrees.ts`):** `adoptDetached` checks `inheritedDevCommits` against `candidateRef` (`refs/heads/${target}`, `refs/remotes/origin/${target}`, or `HEAD`) for `DOCS_ONLY_WORKFLOWS` before running `runGit(adoptRoot, swArgs)`.
    - **Task 13 (`lib.ts`, `worktrees.ts`):** `parseWorktreeHolding` skips `prunable` stanzas and `worktreesCommand` `setup` runs `git worktree prune` before checking `worktreeHolding(root, target)` in `detachedLinked`.
    - **Task 14 (`host-permissions.ts`, `worktrees.ts`, `providers.md`):** Executed per owner decision `build-decision-1-1.md` Q2 (`Fix now`, `by: owner`, `assumed: false`). Keeps `network.enabled = true` (`.bkit/core/engine/shared/egress.ts` untouched) while warning about workstation-wide scope and documenting per-repository and per-session opt-in across all three surfaces, mirrors, and `dist/`.
  - **Group 4 (Tasks 15–19) & Group 5 (Task 21 takeover):**
    - **Task 15 (`lib.ts`, `worktrees.ts`):** `parseWorktreeHolding` validates worktree ownership against `rootCommon` via `isOwnedWorktree` / `isMainCheckout` / `isRegisteredLinkedWorktree` before returning a match or spawning `git` in `detached` stanzas; `worktreeHolding` passes `root`'s `--git-common-dir` with `{ includeMain: true }`.
    - **Task 16 (`providers.md`, `worktrees.ts`, `host-permissions.ts`):** All three surfaces document working `codex-cli 0.166.0` per-session opt-in (`~/.codex/bkit.config.toml` + `codex --profile bkit`, or `default_permissions = ":workspace"` + `codex -c default_permissions=bkit`, never omitting `default_permissions` in `~/.codex/config.toml` when defining `[permissions.bkit]`).
    - **Task 17 (`workflows.ts`):** `failState` runs `abortRebase(tree, ctx.log)` before resolving `worktreeStatus` and `status`, so a `status.jsonl` restored by aborting a rebase receives `workflow-failed` and reads `soak`.
    - **Task 18 (`lib.ts`, `runtime.ts`, `worktrees.ts`) & Task 21 (`status.test.ts`):** `parseWorktreeHolding` and `resolveFeatureWorktree` live in `lib.ts` (confirmed `lib.ts` imports zero `commands/workflow/*` modules, preserving `docs/architecture.md` § Package boundaries) and are re-exported from `runtime.ts` and `worktrees.ts`. `statusLocation` resolves the registered linked worktree holding `feat/{fid}` before `<root>/.worktrees/{fid}` and `root`, covering `bkit status route`, `bkit status path`, `bkit workflows input`, `failState`, and `resolveActiveRun`. Task 18's recorded `status.test.ts` fixture gap was resolved by Task 21 per `build-decision-1-2.md` Q1 (`Fix now`, `by: headless`, `assumed: false`, `fixTask: 21`), and both `lib.test.ts` and `status.test.ts` pass.
    - **Task 19 (`providers.md`, `worktrees.ts`, `host-permissions.ts`):** Under owner decision `build-decision-1-1.md` Q1, all three surfaces remove any claim to rely on `bkit-guardrails.cjs` / `bkit guardrails` for `.git/config` and accurately state that `bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repos and does not block direct `.git/config` edits or `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external`, advising `[permissions.bkit]` only on trusted repositories.
  - **Group 6 (Task 20):**
    - **Task 20 (`providers.md`, `worktrees.ts`, `host-permissions.ts`):** Under owner decision `build-decision-1-1.md` Q2, all three surfaces keep `network.enabled = true`, document trusted-repository `.codex/config.toml` and `~/.codex/bkit.config.toml` + `codex --profile bkit` opt-in without omitting `default_permissions` in `~/.codex/config.toml`, and have refreshed mirrors and rebuilt `dist/`.
- **Cross-group integration:**
  - **Module graph & package boundaries:** `lib.ts` owns `parseWorktreeHolding` and `resolveFeatureWorktree` and imports only Node built-ins, `../ledgers/*`, and `../shared/*` (no `commands/workflow/*` imports). `runtime.ts` imports them from `../lib.js` and re-exports them without importing `./status.js` or `./worktrees.js`, preserving the cycle-free ESM graph fixed in holistic remediation 1. `locks.ts` imports from `./runtime.js`; `worktrees.ts` re-exports from `./runtime.js`; `workflows.ts` and `branches.ts` import from `./worktrees.js`.
  - **End-to-end worktree lifecycle:** External linked worktrees (attached, clean detached-HEAD adopted in place, or mid-rebase detached) resolve consistently across `worktrees.ts` (`setup`, `worktreeHolding`), `runtime.ts` (`detect`), `locks.ts` (`liveReason`), `lib.ts` (`statusLocation` -> `status route`, `status path`, `workflows input`, `resolveActiveRun`), `workflows.ts` (`failState` post-`abortRebase`), and `branches.ts` (`strayCheck`, `uncommitted`, `landVerb`), while stale/prunable/symlinked/unrelated-repo paths are rejected before entering or running `git`.
  - **Codex guidance & advisory parity:** All three text surfaces (`.bkit/core/.bkit/providers.md` + mirror `.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `worktrees.ts`, and both `sandbox-override` and `sandbox-mode` advisories in `host-permissions.ts`) match consistently on `[permissions.bkit]`, legacy `sandbox_mode` removal, workstation-wide scope warning, `.codex/config.toml` / `~/.codex/bkit.config.toml` + `codex --profile bkit` / `default_permissions = ":workspace"` + `-c default_permissions=bkit` opt-in, `.git/config` writability, `bkit-guardrails.cjs` limits, and trusted-repository scope.
  - **Guardrail & scope checks:** `.bkit/core/engine/shared/egress.ts`, `.bkit/core/hooks/bkit-guardrails.cjs`, and `scripts/gate/bkit-text-ceiling.json` are untouched vs `merge-base(origin/dev, HEAD)`. (`#1237` hotfixes in `summary-findings.test.ts` and `bkit-build.md` + mirrors/snapshot/instructions remain in the branch diff from earlier holistic remediation of base-commit lint/prose failures.)
- **Decision records checked (`bkit decisions answers`):**
  - `docs/plans/202612/logs/1257-feature-unblock-bkit/build-decision-1-1.md`: Q1 (`Fix now`, `by: owner`, `assumed: false`, `fixTask: 10`), Q2 (`Fix now`, `by: owner`, `assumed: false`, `fixTask: 14`).
  - `docs/plans/202612/logs/1257-feature-unblock-bkit/build-decision-1-2.md`: Q1 (`Fix now`, `by: headless`, `assumed: false`, `fixTask: 21`).
- **Test-first audit (`build-tests-green-{1..6}-1.md`) & Derived Test Matrix coverage:**
  - All 39 `Derived Test Matrix` rows (38 unique tests across Tasks 1–21, with Task 21 taking over Task 18's `status.test.ts` test) are present and passing. Zero `Unproven` and zero `Updated tests` entries.
  - **Taken over (no gap):**
    - Group 5, Task 21 `.bkit/core/engine/commands/workflow/status.test.ts` `"status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout"` (taken over from Task 18): fixture updated to seed 2 closed `debug` runs before the open `debug` run carrying `debugMode: "SOAK"` while preserving `expect(r.json).toMatchObject({ debugAttempt: 3, debugMode: "SOAK" })` intact, matching `debugStart` (`status.ts:381`) and Task 21's `DONE WHEN` and `Derived Test Matrix` row.
  - **Already landed (no gap):**
    - Group 1, Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` `"emits no sandbox advisory when Codex config uses default_permissions with \".git\" = \"write\" and no sandbox_mode"` — tests step reason: `alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []`.
    - Group 1, Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` `"emits no sandbox advisory when Codex config sets sandbox_mode = \"danger-full-access\""` — tests step reason: `alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []`.
    - Group 3, Task 13 `.bkit/core/engine/commands/workflow/worktrees.test.ts` `"resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk"` — tests step reason: `parseWorktreeHolding in .bkit/core/engine/commands/workflow/runtime.ts:254 already skips stanzas marked prunable (landed in Task 9); no red is due`.
    - Group 6, Task 20 `.bkit/core/engine/checks/after/host-permissions.test.ts` `"advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in"` — tests step reason: Task 16 already updated `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts:277,283` to keep `network.enabled = true` and instruct operators to put `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and run `codex --profile bkit` (or configure `.codex/config.toml` per repository).
    - Group 6, Task 20 `.bkit/core/engine/commands/workflow/worktrees.test.ts` `"addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in"` — tests step reason: Task 16 already updated `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts:410-422` to keep `network.enabled = true` and instruct operators to put `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and run `codex --profile bkit` (or configure `.codex/config.toml` per repository).
- **Live checks run (all executed below 1-minute load 10):**
  - **Static checks (load `2.38`):** `pnpm bkit:check:dist` (exit 0, fresh `dist/`), `node dist/cli.js check` (exit 0, `0 write(s) would occur`, `0 blocker`), and `pnpm bkit:lint:file` across all 15 changed `.ts` files (`Found 0 warnings and 0 errors`).
  - **Unit tier (`vitest`, load `3.77`):** Ran all 8 affected Vitest unit test files (`.bkit/core/engine/checks/after/host-permissions.test.ts`, `.bkit/core/engine/commands/lib.test.ts`, `.bkit/core/engine/commands/workflow/runtime.test.ts`, `.bkit/core/engine/commands/workflow/locks.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `.bkit/core/engine/commands/workflow/branches.test.ts`, `.bkit/core/engine/commands/workflow/status.test.ts`, `.bkit/core/engine/commands/workflow/worktrees.test.ts`): **8 files passed, 1048/1048 tests passed**.
  - **Script check (`node --test`, same run):** `scripts/gate/bkit-gate-changed.test.mjs`: **17/17 tests passed**.

## Identified Gaps Log

None
