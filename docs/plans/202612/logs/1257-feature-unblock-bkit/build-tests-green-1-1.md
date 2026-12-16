Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1257-feature-unblock-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup refuses to adopt a dirty detached-HEAD linked worktree" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/runtime.test.ts` "runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/locks.test.ts` "liveReason reads status.jsonl from a registered linked worktree outside .worktrees" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "failState aborts an in-progress rebase in a registered linked worktree outside .worktrees" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/branches.test.ts` "land detects uncommitted work in a registered linked worktree outside .worktrees" | red | passed |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile" | red | passed |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advises when Codex config sets both sandbox_mode and default_permissions" | red | passed |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode" | passed-accepted | passed |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access"" | passed-accepted | passed |

## Gaps

None.

## Already landed

- Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` "emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode" — passed at the group's red, and the tests step accepted it: alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []; no red is due
- Task 4 `.bkit/core/engine/checks/after/host-permissions.test.ts` "emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access"" — passed at the group's red, and the tests step accepted it: alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns []; no red is due
