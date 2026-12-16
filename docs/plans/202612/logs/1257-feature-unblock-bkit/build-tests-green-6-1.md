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
| 20 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in" | passed-accepted | passed |
| 20 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in" | passed-accepted | passed |

## Gaps

None.

## Already landed

- Task 20 `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in" — passed at the group's red, and the tests step accepted it: Task 16 already updated alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts:277,283 to keep network.enabled = true and instruct operators to put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit (or configure .codex/config.toml per repository).; no red is due
- Task 20 `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in" — passed at the group's red, and the tests step accepted it: Task 16 already updated CODEX_WORKTREE_GUIDANCE in .bkit/core/engine/commands/workflow/worktrees.ts:410-422 to keep network.enabled = true and instruct operators to put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit (or configure .codex/config.toml per repository).; no red is due
