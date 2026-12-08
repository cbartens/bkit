Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (plan has 2 groups: Group 1 Tasks 1-3, Group 2 Tasks 4-6)

## Integration Gaps

1 integration gap:

1. **Graphify capability-map drift (`docs/capabilities.md` / `DETAILS.md`):** `pnpm bkit:graph:check` exited 1 (`[graph] DRIFT: docs/capabilities.md is not what this tree produces`). Adding `.bkit/core/engine/install/shell-permissions.ts` (Group 2 Task 4) and wiring it across `claude.ts`, `opencode.ts`, `upgrade.ts`, `uninstall.ts`, and `instructions-sources.ts` (Group 2 Tasks 4 and 6) changed the engine file count (`128` -> `129`), `install` counts (`384 symbols · 21 files` -> `413 symbols · 22 files`), the `tools` node, and cross-module edges without refreshing `docs/capabilities.md` and `DETAILS.md` via `pnpm bkit:graph:refresh`.

## Previously Attempted

None (holistic attempt 1; per-group verifications `build-plan-verify-1-1.md` and `build-plan-verify-2-1.md` both recorded `Verdict: PASS` with `Failures: 0`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-1006-make-shell-hooks.md` has partial diff coverage (75 files, 19,771 diff lines across `6a667ba92..HEAD`, dominated by rendered hook mirrors). Omitted authored files under `.bkit/core/`, `.bkit/shared/`, and `docs/migrations.md` were inspected directly via `git diff 6a667ba92..HEAD -- .bkit/core/ .bkit/shared/ docs/migrations.md` and targeted `read_file` checks.
- **Cross-group integration verified:**
  - Group 1's extracted hook parts (`shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`) integrate cleanly with Group 2's `.bkit/core/engine/install/shell-permissions.ts` (`loadHookRuntime()` executes those four parts in `vm.runInContext` to read `SHELL_DENY_TABLE`, `SHELL_ASK_TABLE`, `classifyShell`, and `hookContext`).
  - Group 1's `guardrails-advice.js` and trimmed `.bkit/core/.opencode/plugin/bkit-guardrails.js` integrate cleanly with Group 2's `.bkit/core/engine/tools/instructions-sources.ts` (`HOOK_SOURCES` and rendered-permission checks in `checkPermissions`).
  - Group 1's retired v6.2.0 Claude guardrails driver hash (`RETIRED_DRIVER_HASHES` in `write.ts`) and Group 2's retired shell permission rows (`RETIRED_SETTINGS_ENTRIES`, `RETIRED_OPENCODE_BASH_ENTRIES`, `pruneRetiredOpencodeBashEntries` in `opencode.ts`) align across `claude.ts`, `opencode.ts`, `upgrade.ts`, `uninstall.ts`, and `docs/migrations.md`.
  - `.bkit/shared/.claude/settings.json` and `.bkit/shared/.opencode/opencode.json` hold zero hand-written destructive/ask shell rows.
  - `.bkit/core/.bkit/providers.md` documents the live OpenCode 2.1.4 verification across § Guardrails, § Hooks, and § Permissions / auto-approve with no internal issue numbers or ledger keys.
- **Holistic checks run:**
  - `pnpm bkit:check:dist` -> exit 0 (`dist/` matches `.bkit/core/engine/`).
  - `BKIT_ENGINE_JOURNAL=off node dist/cli.js check` -> exit 0 (`0 write(s) would occur.`, `0 blocker`, 13 advisories).
  - `pnpm bkit:graph:check` -> exit 1 (`docs/capabilities.md` drift from new `shell-permissions.ts` and updated cross-module edges; logged below as `Fixable: true`).
- **Task satisfaction:** All 6 runbook tasks (`1, 2, 3, 4, 5, 6`) satisfy their `DONE WHEN` criteria across both groups.

## Identified Gaps Log

INTEGRATION: Group 2 Tasks 4 and 6 added `.bkit/core/engine/install/shell-permissions.ts` and wired it into `claude.ts`, `opencode.ts`, `upgrade.ts`, `uninstall.ts`, and `instructions-sources.ts`, leaving `docs/capabilities.md` (and `DETAILS.md`) out of sync with `pnpm bkit:graph:check` (exit 1; refresh via `pnpm bkit:graph:refresh`) — Fixable: true
