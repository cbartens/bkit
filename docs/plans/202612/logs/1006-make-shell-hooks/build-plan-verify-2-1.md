Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Verified Group 2 (Tasks 4, 5, and 6) against `build-brief-2-1.md`, `build-diff-2-1.md` (`partial: false`), `build-tests-red-2-1.md`, `build-tests-green-2-1.md`, and the codebase:

- **TASK 4 (satisfied):** `SHELL_DENY_TABLE` in `.bkit/core/hooks/guardrails-deny.js` drives `gitDenyRule` and `denyRule`; `SHELL_ASK_TABLE` in `.bkit/core/hooks/guardrails-tiers.js` drives `gitAskRule`, `shellAskRule`, and `isTestsJump`. `.bkit/core/engine/install/shell-permissions.ts` loads the hook parts via `vm.runInContext` and exports `buildClaudeShellPermissions`, `buildOpencodeShellPermissions`, `renderClaudeSettingsJson`, and `verifyShellPermissionParity` (preserving `--force-with-lease*` ask ordering after `git push *--force*` and ahead of exact force-push deny globs). `.bkit/shared/.claude/settings.json` has zero `Bash(...)` entries in `permissions.deny`/`ask` (retaining `Read(...)`, `allow`, `env`, `defaultMode`, `hooks`), and `.bkit/shared/.opencode/opencode.json` keeps only `"*"`, `"curl *"`, `"wget *"` in `permission.bash`. Wired into `claude.ts`, `opencode.ts`, `upgrade.ts`, and `uninstall.ts`. `.bkit/core/engine/install/shell-permissions.test.ts` verifies zero hand-written shell globs and fails on drift against `classifyShell`.
- **TASK 5 (satisfied):** `.bkit/core/engine/install/write.ts` registers the 12 superseded `Bash(rm -rf ...)` / `Bash(rm -fr ...)` home-root deny entries in `RETIRED_SETTINGS_ENTRIES` alongside `Bash(git push --force-with-lease:*)`, narrows `assertRetirableEntry` via `REGISTERED_RETIRED_ENTRIES` (still rejecting arbitrary caller-supplied non-`permissions.allow` paths), and exports `RETIRED_OPENCODE_BASH_ENTRIES`. `.bkit/core/engine/install/modules/opencode.ts` (`reconcileOpencodeJson` → `pruneRetiredOpencodeBashEntries`) prunes exact key+effect retired `permission.bash` entries before `deepMergeJson` while keeping consumer keys. `docs/migrations.md` documents the v6.2.0 Claude guardrails driver hash (`e53df0b2…`), the 12 retired Claude `Bash(...)` deny rows, and the new `Retired OpenCode shell permission keys removed` migration row with release ranges and test paths.
- **TASK 6 (satisfied):** `.bkit/core/engine/tools/instructions-sources.ts` includes both `.bkit/core/hooks/guardrails-advice.js` and `.bkit/core/.opencode/plugin/bkit-guardrails.js` in `HOOK_SOURCES` and feeds rendered Claude/OpenCode permissions into `checkPermissions`; `.bkit/core/engine/tools/instructions-sources.test.ts` and `.bkit/instructions.md` are synced. `.bkit/core/.bkit/providers.md` records the live OpenCode 2.1.4 `permission.bash` and `bkit-guardrails.js` verification and updates § Guardrails, § Hooks, and § Permissions / auto-approve with no internal issue numbers or ledger keys. `dist/` and all mirrors (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/`, `.bkit/`) are refreshed; `BKIT_ENGINE_JOURNAL=off node dist/cli.js check` exited 0 (`0 write(s) would occur.`, `0 blocker`, 13 advisories). Note: `pnpm bkit:gate:static-unit-integration` was not executed by this verifier step (verifier does not hold `tests.lock` or run `bkit:gate:*` scripts; the workflow gate step covers it).
- **Test-first audit (`build-tests-green-2-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 9` (note: `build-tests-red-2-1.md` on disk separately recorded `Red: 9`, `Gaps: 0` pre-implementation). Unproven entries listed per protocol:
  - Task 4 `.bkit/core/engine/install/shell-permissions.test.ts` "shared settings templates contain no hand-written destructive or ask shell globs"
  - Task 4 `.bkit/core/engine/install/shell-permissions.test.ts` "generated Claude and OpenCode shell patterns match classifyShell and fail on table drift"
  - Task 4 `.bkit/core/engine/install/modules/index.integration.test.ts` "permissions-parity"
  - Task 4 `.bkit/core/engine/install/modules/opencode.integration.test.ts` "claude settings gate every bash class opencode gates (reverse-direction parity)"
  - Task 5 `.bkit/core/engine/install/write.test.ts` "prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules"
  - Task 5 `.bkit/core/engine/install/modules/opencode.integration.test.ts` "prunes retired bkit-shipped permission.bash keys during reconcileOpencodeJson and keeps consumer keys"
  - Task 5 `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "upgrades a v6.2.0 install by pruning retired shell settings rows and refreshing the Claude guardrails driver"
  - Task 6 `.bkit/core/engine/tools/instructions-sources.test.ts` "every hook message has an entry and every entry is still emitted"
  - Task 6 `.bkit/core/engine/tools/instructions-sources.test.ts` "shipped permission patterns and store groups match exactly"

## Identified Gaps Log

None
