Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All 5 tasks in Group 1 are verified against the group diff (`build-diff-1-1.md`), `build-plan-tests-1-log.md`, `build-plan-tasks-1-log.md`, and `build-tests-green-1-1.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, all 13 planned tests passing).

- **Task 1 (`worktrees.ts`):** `resolveFeatureWorktree(root, fid, branch = \`feat/${fid}\`)` is exported (with `worktreeDir` kept unchanged), `worktreeHolding` also detects detached mid-rebase worktrees via `rebase-merge`/`rebase-apply` `head-name`, `worktreesCommand` `setup` adopts clean detached-`HEAD` linked worktrees in `design`/`plan`/`build` while refusing dirty ones with `EXIT_REFUSED` and running `copyListed`, `linkBkitEnv`, `allowDirenv`, and `install` for adopted linked worktrees (`real(wt) !== real(root)`), and `addWorktree` appends inline Codex `[permissions.bkit]` guidance on read-only `.git` errors. All 5 new tests in `.bkit/core/engine/commands/workflow/worktrees.test.ts` went red to passed.
- **Task 2 (`runtime.ts`, `locks.ts`):** `worktreePath`, `runtimeCommand` `detect` output description, and `liveReason` all use `resolveFeatureWorktree(root, fid)`. Both new tests in `runtime.test.ts` and `locks.test.ts` went red to passed.
- **Task 3 (`workflows.ts`, `branches.ts`):** `failState`, `strayCheck`, `uncommitted`, and `landVerb` resolve the feature worktree via `resolveFeatureWorktree` and format non-default paths with `worktreeLabel`. Both new tests in `workflows.test.ts` and `branches.test.ts` went red to passed.
- **Task 4 (`host-permissions.ts`):** `alignmentFindings` inspects Codex top-level `sandbox_mode` and `default_permissions` and emits self-contained advisories for `sandbox_mode` shadowing `default_permissions` and for `sandbox_mode = "workspace-write"`, staying silent for `default_permissions` alone and `sandbox_mode = "danger-full-access"`. All 4 new tests in `host-permissions.test.ts` passed.
- **Task 5 (`.bkit/core/.bkit/providers.md`, mirrors, `dist/`):** `.bkit/core/.bkit/providers.md` documents the verified `[permissions.bkit]` profile, the legacy `sandbox_mode` / `[sandbox_workspace_write]` override caveat, and the Codex Desktop linked-worktree `.git` pointer limitation with no consumer names. Direct diff and hash checks confirm `.bkit/providers.md` matches `.bkit/core/.bkit/providers.md` (with expanded managed marker), `.bkit/version` records its exact sha256 (`74f04c63c0cb380bd5407e6f4f9cc978bd47e53223321aef544c250ef7191c8f`), and all 6 compiled JS files under `dist/` match the edited TypeScript sources 1:1. `build-plan-tasks-1-log.md` reports `bkit upgrade`, `pnpm build`, `pnpm bkit:check:dist`, `pnpm bkit:generate`, and `pnpm bkit tests changed` (`PASS`) succeeded; full `pnpm lint` failed only on a pre-existing unrelated `vitest/no-conditional-in-test` error at `.bkit/core/engine/commands/workflow/summary-findings.test.ts:603` from base commit `620a97b7f` (outside the group diff and already fixed on `dev` in `bec2db7e6`). Note that `.bkit/friction.jsonl` also logged `steps-finish-generate/build-plan-tasks` (`bkit:generate` exit 1 at step finish), with no drift remaining in the inspected mirrors or `dist/`.
- **Already landed (from `build-tests-green-1-1.md`, no gap):**
  - Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` `emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode` — tests step reason: `alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []`.
  - Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` `emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access"` — tests step reason: `alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []`.
- **Host load note:** 1-minute host load (`sysctl -n vm.loadavg`) remained above 10 (`13.87`–`34.12`) throughout verification, so no local test or static-check commands were re-run; test and build status are taken from `build-tests-green-1-1.md` and `build-plan-tasks-1-log.md`, corroborated by direct source, diff, and hash inspection.

## Identified Gaps Log

None
