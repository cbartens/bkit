Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Add resolveFeatureWorktree, detached-HEAD linked-worktree adoption with linked-worktree bootstrapping, and read-only .git error guidance in worktrees.ts — 118/118 worktrees.test.ts tests pass (.bkit/core/engine/commands/workflow/worktrees.ts)
DONE — TASK 2: Wire resolveFeatureWorktree into runtime.ts and locks.ts — 51/51 runtime.test.ts and 28/28 locks.test.ts tests pass (.bkit/core/engine/commands/workflow/runtime.ts, .bkit/core/engine/commands/workflow/locks.ts)
DONE — TASK 3: Wire resolveFeatureWorktree into workflows.ts and branches.ts — 333/333 branches.test.ts and failState linked-worktree test in workflows.test.ts pass (.bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/engine/commands/workflow/branches.ts, .bkit/core/engine/commands/workflow/worktrees.ts)
DONE — TASK 4: Add Codex user-config .git sandbox advisories in host-permissions.ts — 11/11 host-permissions.test.ts tests pass (.bkit/core/engine/checks/after/host-permissions.ts)
DONE — TASK 5: Document the verified Codex permission profile in .bkit/core/.bkit/providers.md, refresh mirrors, and rebuild dist/ — verified providers.md prose against authoring.md, ran bkit upgrade, pnpm build, pnpm bkit:check:dist, pnpm bkit:generate, and pnpm bkit tests changed (verdict PASS; note pre-existing unrelated oxlint error in summary-findings.test.ts:603 from 620a97b7f during full pnpm lint) (.bkit/core/.bkit/providers.md, .bkit/providers.md, .bkit/version, dist/)
