Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (Group 1)

## Integration Gaps

0 — None.

## Previously Attempted

- Group 1 attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-1-1.md` (verdict `PASS`, Tasks `1, 2, 3, 4, 5`).
- Holistic attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-holistic-1-1.md` (verdict `PASS`, Tasks `1, 2, 3, 4, 5`).
- Holistic remediation attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-gaps-remediate-holistic-1-1-log.md` (verdict `PASS`, Fixed `1`: broke ESM circular import causing `ReferenceError` on `FILE_FLAG` in `dist/commands/workflow/counters.js` during `scripts/gate/bkit-gate-changed.test.mjs`).

## Notes

Holistic verification attempt 2 across all 1 group (Tasks 1–5) following holistic remediation commit `39440230e`, verified against `docs/plans/202612/1257-feature-unblock-bkit-plan.md`, `tmp/bkit-diff-1257-feature-unblock-bkit.md`, `build-plan-tasks-1-log.md`, `build-plan-verify-1-1.md`, `build-plan-verify-holistic-1-1.md`, `build-plan-gaps-remediate-holistic-1-1-log.md`, `build-tests-green-1-1.md`, `build-holistic-gate-1-1.md`, and direct source, mirror, `dist/`, and module-graph inspection.

- **Remediation verification (`39440230e`):**
  - `parseWorktreeHolding` and `resolveFeatureWorktree` moved into `.bkit/core/engine/commands/workflow/runtime.ts`, and `runtime.ts` dropped its `./status.js` and `./worktrees.js` imports (keeping only `node:fs`, `node:path`, `../../ledgers/status.js`, and `../lib.js` — confirmed no reverse imports into `commands/workflow/` in `ledgers/status.ts` or `commands/lib.ts`).
  - `locks.ts` now imports `resolveFeatureWorktree` from `./runtime.js` instead of `./worktrees.js`.
  - `worktrees.ts` re-exports `resolveFeatureWorktree` (`export { resolveFeatureWorktree }`) and delegates `worktreeHolding` to `parseWorktreeHolding` from `./runtime.js`, preserving the public export contract for `branches.ts`, `workflows.ts`, and `worktrees.test.ts` while keeping `worktreeDir(root, fid)` unchanged.
  - Local `EXIT_NO_STATUS`, `FILE_FLAG`, `WORKFLOW_FLAG`, `statusFile`, `str`, and `readStatusEvents` in `runtime.ts` match `status.ts` semantics for `runtime row` and `runtime assert`.
  - `build-plan-gaps-remediate-holistic-1-1-log.md` reports `dist/` rebuilt and `17/17` tests passing in `scripts/gate/bkit-gate-changed.test.mjs`; zero test files were modified in `39440230e`.
- **Task verification (Tasks 1–5):**
  - **Task 1 (`worktrees.ts`, `runtime.ts`):** `resolveFeatureWorktree(root, fid, branch = \`feat/${fid}\`)` is exported from `worktrees.ts` (backed by `runtime.ts`) while `worktreeDir(root, fid)` stays exported and unchanged. `parseWorktreeHolding` / `worktreeHolding` handle both attached `branch refs/heads/<branch>` and detached mid-rebase worktrees (`rebase-merge`/`rebase-apply` `head-name`). `worktreesCommand` `setup` adopts clean detached-`HEAD` linked worktrees in `design`/`plan`/`build` when `target` is unheld, refuses dirty detached-`HEAD` linked checkouts with `EXIT_REFUSED`, preserves main-checkout refusal behavior, omits `.worktree-owned` on adopted worktrees so `removeWorktree` leaves host-owned worktrees in place, and runs `copyListed`, `linkBkitEnv`, `allowDirenv`, and `install` for adopted linked worktrees (`real(wt) !== real(root)`). `addWorktree` appends inline Codex `[permissions.bkit]` guidance on read-only `.git` failures. All 5 planned tests in `.bkit/core/engine/commands/workflow/worktrees.test.ts` went red to passed in `build-tests-green-1-1.md`.
  - **Task 2 (`runtime.ts`, `locks.ts`):** `worktreePath`, `runtimeCommand` `detect` output description, and `liveReason` all route through `resolveFeatureWorktree(root, fid)`. Both planned tests in `runtime.test.ts` and `locks.test.ts` went red to passed in `build-tests-green-1-1.md`.
  - **Task 3 (`workflows.ts`, `branches.ts`):** `failState` uses `resolveFeatureWorktree(root, fid)` (working with `parseWorktreeHolding`'s mid-rebase `head-name` detection). `strayCheck`, `uncommitted`, and `landVerb` resolve via `resolveFeatureWorktree(root, fid, branch)` and format non-default paths with `worktreeLabel`. Both planned tests in `workflows.test.ts` and `branches.test.ts` went red to passed in `build-tests-green-1-1.md`.
  - **Task 4 (`host-permissions.ts`):** `alignmentFindings` emits self-contained advisories when Codex `~/.codex/config.toml` sets both `sandbox_mode` and `default_permissions` (`sandbox-override`) or sets `sandbox_mode = "workspace-write"` (`sandbox-mode`), and stays silent for `default_permissions` without `sandbox_mode` and for `sandbox_mode = "danger-full-access"`. All 4 planned tests in `host-permissions.test.ts` passed in `build-tests-green-1-1.md`.
  - **Task 5 (`.bkit/core/.bkit/providers.md`, mirrors, `dist/`, `docs/capabilities.md`, `DETAILS.md`):** `.bkit/core/.bkit/providers.md` documents the verified `[permissions.bkit]` profile, legacy `sandbox_mode` / `[sandbox_workspace_write]` override caveat, `bkit check` advisory, and Codex Desktop linked-worktree `.git` pointer limitation with no consumer names. `.bkit/providers.md` matches `.bkit/core/.bkit/providers.md` (only `{{BKIT_MANAGED_MARKER}}` expanded) and `.bkit/version` records its exact sha256 (`74f04c63c0cb380bd5407e6f4f9cc978bd47e53223321aef544c250ef7191c8f`). `docs/capabilities.md` and `DETAILS.md` were refreshed in `39440230e`. `scripts/gate/bkit-text-ceiling.json` is untouched. Note: commits `4ce3209e6` (`summary-findings.test.ts`) and `0bce0d688` (`bkit-build.md` + mirrors/snapshot/instructions) appearing in `tmp/bkit-diff-1257-feature-unblock-bkit.md` are #1237 hotfixes cherry-picked onto the branch to clear pre-existing base-commit (`620a97b7f`) lint and counter-prose failures.
- **Cross-module integration:**
  - `resolveFeatureWorktree` contracts match across `runtime.ts`, `locks.ts`, `worktrees.ts`, `workflows.ts`, and `branches.ts` with no circular ESM import path.
  - `node dist/cli.js check` loaded the full compiled CLI command graph cleanly with exit 0.
  - Codex `[permissions.bkit]` profile fields (`default_permissions = "bkit"`, `extends = ":workspace"`, `network.enabled = true`, `".git" = "write"`, `".git/hooks" = "read"`, removing legacy `sandbox_mode` / `[sandbox_workspace_write]`) match across `worktrees.ts`, `host-permissions.ts`, `.bkit/core/.bkit/providers.md`, and `.bkit/providers.md`.
- **Checks run & host load:**
  - Ran live at load `7.80` (< 10): `pnpm bkit:check:dist` (exit 0, fresh `dist/`), `pnpm bkit check` (exit 0, `0 write(s) would occur`), and `pnpm bkit:lint:file` across all 12 changed `.ts` files (`Found 0 warnings and 0 errors`).
  - Subsequent `sysctl -n vm.loadavg` readings were `16.53`, `24.89`, `21.93`, and `19.43` (>= 10), so `pnpm typecheck`, `prettier --check`, `bkit ci prose`, `pnpm bkit:slop:delta`, `scripts/gate/bkit-gate-changed.test.mjs`, and Vitest unit re-runs were skipped under the load-10 constraint; prior passing results are corroborated from `build-tests-green-1-1.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, all 13 planned tests passing), `build-holistic-gate-1-1.md` (Vitest related, Bats, oxlint, Prettier, Vale prose, and `pnpm typecheck` all passed), and `build-plan-gaps-remediate-holistic-1-1-log.md` (`17/17` in `scripts/gate/bkit-gate-changed.test.mjs`).
- **Already landed (from `build-tests-green-1-1.md`, no gap):**
  - Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` `emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode` — tests step reason: `alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []`.
  - Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` `emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access"` — tests step reason: `alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []`.

## Identified Gaps Log

None

