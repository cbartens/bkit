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
| 11 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid}" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk" | passed-accepted | passed |
| 13 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable" | red | passed |
| 14 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in" | red | passed |

## Gaps

None.

## Already landed

- Task 13 `.bkit/core/engine/commands/workflow/worktrees.test.ts` "resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk" — passed at the group's red, and the tests step accepted it: parseWorktreeHolding in .bkit/core/engine/commands/workflow/runtime.ts:254 already skips stanzas marked prunable (landed in Task 9); no red is due
