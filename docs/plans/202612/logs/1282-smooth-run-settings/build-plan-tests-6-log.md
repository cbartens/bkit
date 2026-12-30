Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 14: Codex module detection (`.codex/agents` exists) from .bkit/core/engine/install/hosts.ts:27
SOURCE — TASK 15: project finding (detect/action/severity) from .bkit/core/engine/checks/after/host-permissions.ts:248
SOURCE — TASK 15: home sandbox findings and ids from .bkit/core/engine/checks/after/host-permissions.ts:319
SOURCE — TASK 16: managed entries and isCovered from .bkit/core/engine/install/codex-config.ts:48
WROTE — TASK 14: `.bkit/core/engine/commands/install/uninstall.test.ts` `a bare uninstall preserves a Codex config beside the project's own Codex agents`
WROTE — TASK 14: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade leaves a Codex config alone when .codex/agents holds only the project's own agents`
WROTE — TASK 15: `.bkit/core/engine/checks/after/host-permissions.test.ts` `says that Codex ignores sandbox_mode beside default_permissions and how to keep either`
WROTE — TASK 15: `.bkit/core/engine/checks/after/host-permissions.test.ts` `says that bkit left a project's older Codex sandbox settings alone`
WROTE — TASK 15: `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags a legacy sandbox_mode in the project Codex config`
WROTE — TASK 16: `.bkit/core/engine/install/codex-config.test.ts` `adds no bkit profile while a project uses Codex's older sandbox settings`
SOURCE — TASK 15: takeover, removed assertion: project file `sandbox_mode = "workspace-write"` returns no finding (dropped from the quiet list); reason: Task 15 DONE WHEN (2) gives that file the new note
SOURCE — TASK 15: takeover, added assertions: that file returns one advisory naming .codex/config.toml, sandbox_mode and `bkit upgrade`; reason: Task 15 DONE WHEN (2). All other assertions are unchanged, and the closing merge lines still hold under Task 16 (approval_policy is added after the sandbox_mode line, no selector, one note from Task 15)
