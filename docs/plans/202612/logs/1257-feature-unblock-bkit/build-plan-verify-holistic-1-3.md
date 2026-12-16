Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (Groups 1, 2, 3)

## Integration Gaps

0 — None.

## Previously Attempted

- Group 1 attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-1-1.md` (verdict `PASS`, Tasks `1, 2, 3, 4, 5`).
- Holistic attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-holistic-1-1.md` (verdict `PASS`, Tasks `1, 2, 3, 4, 5`).
- Holistic remediation attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-gaps-remediate-holistic-1-1-log.md` (verdict `PASS`, Fixed `1`: broke ESM circular import causing `ReferenceError` on `FILE_FLAG` in `dist/commands/workflow/counters.js`).
- Holistic attempt 2: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-holistic-1-2.md` (verdict `PASS`, Tasks `1, 2, 3, 4, 5`).
- Group 2 attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-2-1.md` (verdict `PASS`, Tasks `6, 7, 8, 9, 10`).
- Group 3 attempt 1: `docs/plans/202612/logs/1257-feature-unblock-bkit/build-plan-verify-3-1.md` (verdict `PASS`, Tasks `11, 12, 13, 14`).

## Notes

Holistic verification attempt 3 across all 3 groups (Tasks 1–14) at `HEAD` (`0c59b5183`), verified against `docs/plans/202612/1257-feature-unblock-bkit-plan.md`, `tmp/bkit-diff-1257-feature-unblock-bkit.md`, `build-plan-tasks-{1,2,3}-log.md`, `build-plan-verify-{1,2,3}-1.md`, `build-plan-verify-holistic-1-{1,2}.md`, `build-plan-gaps-remediate-holistic-1-1-log.md`, `build-decision-1-1.md`, `build-tests-green-{1,2,3}-1.md`, `build-group-gate-2-1.md`, `build-holistic-gate-1-2.md`, and direct source, mirror, sha256, and `dist/` inspection.

- **Task verification (all 14 tasks satisfied):**
  - **Group 1 (Tasks 1–5):**
    - **Task 1 (`worktrees.ts`, `runtime.ts`):** `resolveFeatureWorktree(root, fid, branch = \`feat/${fid}\`)` is exported from `worktrees.ts` (backed by `runtime.ts`) while `worktreeDir(root, fid)` stays exported and unchanged. `worktreesCommand` `setup` adopts clean detached-`HEAD` linked worktrees outside `.worktrees/` for `design`/`plan`/`build`, refuses dirty ones with `EXIT_REFUSED`, preserves main-checkout refusal and host worktree ownership (no `.worktree-owned` written on adopted worktrees), and runs `copyListed`, `linkBkitEnv`, `allowDirenv`, and `install` for adopted linked worktrees (`real(wt) !== real(root)`). `addWorktree` appends `CODEX_WORKTREE_GUIDANCE` on read-only `.git` errors.
    - **Task 2 (`runtime.ts`, `locks.ts`):** `worktreePath`, `runtimeCommand` `detect` output description, and `liveReason` all route through `resolveFeatureWorktree(root, fid)`.
    - **Task 3 (`workflows.ts`, `branches.ts`):** `failState`, `strayCheck`, `uncommitted`, and `landVerb` all resolve the feature worktree via `resolveFeatureWorktree` and label non-default paths with `worktreeLabel`.
    - **Task 4 (`host-permissions.ts`):** `alignmentFindings` emits `sandbox-override` and `sandbox-mode` advisories for Codex `sandbox_mode` / `default_permissions` conflicts and `sandbox_mode = "workspace-write"`, staying silent for `default_permissions` without `sandbox_mode` and for `sandbox_mode = "danger-full-access"`.
    - **Task 5 (`.bkit/core/.bkit/providers.md`, mirrors, `dist/`):** `.bkit/core/.bkit/providers.md` § Codex sandbox profile for worktrees documents `[permissions.bkit]`, removing legacy `sandbox_mode` / `[sandbox_workspace_write]`, workstation-wide scope & per-project/profile opt-in, `.git/config` writability & guardrail caveat, `bkit check` advisory, and Codex Desktop Worktree `.git` pointer limitation with zero consumer names. `.bkit/providers.md` matches `.bkit/core/.bkit/providers.md` (only `{{BKIT_MANAGED_MARKER}}` expanded), `.bkit/version` matches its exact sha256 (`110be0d748192de09ca602ed1cb512cc87b705e2578284c48772cfd9cb21e3c8`), `docs/capabilities.md` and `DETAILS.md` reflect the updated module symbols/edges (Group 3 added no new top-level symbols or imports), and all 6 modified `.ts` files match their compiled `dist/**/*.js` outputs 1:1.
  - **Group 2 (Tasks 6–10):**
    - **Task 6 (`worktrees.ts`):** `detachedLinked` is scoped to `worktrees && outsideWorktrees && !rebaseInProgress(checkout)`, checks `worktreeHolding(root, target) === null` before dirty refusal, and creates `path.dirname(sentinelPath)` before writing `.rebase-failed`.
    - **Task 7 (`workflows.ts`):** `failState` resolves `worktreeStatus = path.join(resolveFeatureWorktree(root, fid), statusRelPath(month, fid))` when `workflow !== "ship"` and it exists before falling back to `statusLocation`, keeping `.bkit/core/engine/commands/lib.ts` untouched and free of `commands/workflow/*` imports.
    - **Task 8 (`worktrees.ts`):** `worktreesCommand` `setup` sets `wtDir = resolveFeatureWorktree(root, fid, target)` after `git worktree prune` in the `mint` branch, resuming an existing external linked worktree holding `target` (`mode: "resumed"`).
    - **Task 9 (`runtime.ts`):** `parseWorktreeStanzas` parses complete porcelain stanzas, `parseWorktreeHolding` skips `prunable` stanzas, and `resolveFeatureWorktree` passes `rootCommon` so `isRegisteredLinkedWorktree` verifies existence, non-symlink, `.git` pointer file under `rootCommon`, `--show-toplevel === realPath(wt)`, `--git-dir !== --git-common-dir`, and `--git-common-dir === realPath(rootCommon)` before returning or spawning `git` in detached directories, falling back to `<root>/.worktrees/<fid>`.
    - **Task 10 (`providers.md`, `worktrees.ts`, `host-permissions.ts`):** Executed per owner decision `build-decision-1-1.md` Q1 (`Fix now`, `by: owner`, `assumed: false`). Keeps `.git/config` writable (`.bkit/core/hooks/bkit-guardrails.cjs` untouched), drops any `.git/hooks` OS-sandbox overclaim, and documents the `.git/config` writability and guardrail caveat across all three surfaces, mirrors, and `dist/`.
  - **Group 3 (Tasks 11–14):**
    - **Task 11 (`worktrees.ts`):** `fetchBranch` and `adoptDetached`'s `git switch` error path append `CODEX_WORKTREE_GUIDANCE` when `isReadOnlyGitError` matches.
    - **Task 12 (`worktrees.ts`):** `adoptDetached` computes `candidateRef` (`refs/heads/${target}`, `refs/remotes/origin/${target}`, or `HEAD`) and checks `inheritedDevCommits` for `DOCS_ONLY_WORKFLOWS` before executing `runGit(adoptRoot, swArgs)`, refusing without mutating the worktree or creating `feat/{fid}`.
    - **Task 13 (`runtime.ts`, `worktrees.ts`):** `parseWorktreeHolding` skips `prunable` stanzas and `worktreesCommand` `setup` runs `git worktree prune` before checking `worktreeHolding(root, target)` in the `detachedLinked` path.
    - **Task 14 (`host-permissions.ts`, `worktrees.ts`, `providers.md`):** Executed per owner decision `build-decision-1-1.md` Q2 (`Fix now`, `by: owner`, `assumed: false`). Keeps `network.enabled = true` (`.bkit/core/engine/shared/egress.ts` untouched), adds the workstation-wide scope warning and per-project `.codex/config.toml` / `codex --profile bkit` opt-in note across both advisories in `host-permissions.ts`, `CODEX_WORKTREE_GUIDANCE` in `worktrees.ts`, and `.bkit/core/.bkit/providers.md`, with mirrors refreshed and `dist/` rebuilt.
- **Cross-group integration:**
  - **Module graph:** `runtime.ts` remains a leaf workflow module (importing only `node:fs`, `node:path`, `../../ledgers/status.js`, and `../lib.js`), `locks.ts` imports `resolveFeatureWorktree` from `./runtime.js`, and `worktrees.ts` re-exports `resolveFeatureWorktree` and delegates `worktreeHolding` to `parseWorktreeHolding` without reintroducing the Group 1 ESM cycle.
  - **Worktree resolution & setup lifecycle:** Group 2 (`detachedLinked` scoping, `resolveFeatureWorktree` in `mint`, stanza/trust-boundary validation) and Group 3 (`git worktree prune` before `worktreeHolding`, `DOCS_ONLY_WORKFLOWS` pre-switch guard, read-only `.git` guidance on `fetchBranch` and `adoptDetached` switch) compose cleanly with Group 1's detached-HEAD adoption, bootstrapping, and host-ownership preservation across `worktrees.ts`, `runtime.ts`, `locks.ts`, `workflows.ts`, and `branches.ts`.
  - **Codex profile & caveats parity:** The `[permissions.bkit]` TOML settings, legacy `sandbox_mode` override warning, workstation-wide scope warning + `.codex/config.toml` / `codex --profile bkit` opt-in (Task 14), and `.git/config` writability + guardrail caveat (Task 10) match consistently across `.bkit/core/.bkit/providers.md`, `.bkit/providers.md`, `worktrees.ts`, and both `sandbox-override` and `sandbox-mode` advisories in `host-permissions.ts`.
  - **Scope & constraints:** `scripts/gate/bkit-text-ceiling.json`, `.bkit/core/engine/shared/egress.ts`, `.bkit/core/hooks/bkit-guardrails.cjs`, and `.bkit/core/engine/commands/lib.ts` are unchanged. Note: `#1237` hotfixes (`4ce3209e6` in `summary-findings.test.ts` and `0bce0d688` in `bkit-build.md` + mirrors/snapshot/instructions) remain in the branch diff from earlier holistic remediation of base-commit `620a97b7f` lint/prose failures.
- **Test-first audit & Derived Test Matrix coverage:**
  - All 27 `Derived Test Matrix` rows map 1:1 to `TEST FIRST` tests across Groups 1–3 (`build-tests-green-1-1.md`: 13 tests, `build-tests-green-2-1.md`: 8 tests, `build-tests-green-3-1.md`: 6 tests), all reporting `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, with zero `Taken over` or `Updated tests` entries.
  - **Already landed (no gap):**
    - Group 1, Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` `"emits no sandbox advisory when Codex config uses default_permissions with \".git\" = \"write\" and no sandbox_mode"` — tests step reason: `alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []`.
    - Group 1, Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` `"emits no sandbox advisory when Codex config sets sandbox_mode = \"danger-full-access\""` — tests step reason: `alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []`.
    - Group 3, Task 13 `.bkit/core/engine/commands/workflow/worktrees.test.ts` `"resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk"` — tests step reason: `parseWorktreeHolding in .bkit/core/engine/commands/workflow/runtime.ts:254 already skips stanzas marked prunable (landed in Task 9); no red is due`.
- **Host load & verification evidence:**
  - 1-minute host load (`sysctl -n vm.loadavg`) stayed above 10 throughout verification (`30.21`, `25.02`, `22.58`), so no live test or static-check commands were run under the load-10 constraint. Test, static, and build results are corroborated by `build-tests-green-{1,2,3}-1.md`, `build-plan-verify-2-1.md` (`node dist/cli.js check`: 0 blockers; 4 Vitest unit files / 457 tests passed), `build-plan-verify-3-1.md` (2 Vitest unit files / 140 tests passed at HEAD), `build-group-gate-2-1.md` (`bkit:gate:changed` every stage passed), `build-holistic-gate-1-2.md` (`bkit:gate:changed` every stage passed), and direct source, mirror, sha256, and `dist/` inspection.

## Identified Gaps Log

None
