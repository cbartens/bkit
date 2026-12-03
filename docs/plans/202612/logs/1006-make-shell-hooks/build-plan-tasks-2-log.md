Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 4: Express shell `deny` and `ask` rules as declarative hook tables and generate Claude and OpenCode permission rows at install and upgrade — defined `SHELL_DENY_TABLE` in `guardrails-deny.js` and `SHELL_ASK_TABLE` in `guardrails-tiers.js`, created `shell-permissions.ts` (`buildClaudeShellPermissions`, `buildOpencodeShellPermissions`, `renderClaudeSettingsJson`, `verifyShellPermissionParity`), cleared hand-written shell globs from `.bkit/shared/` templates, and wired `claude.ts`, `opencode.ts`, `upgrade.ts`, and `uninstall.ts` (`.bkit/core/engine/install/shell-permissions.ts`)
DONE — TASK 5: Retire stale bkit-shipped shell permission rows from old installs and update `docs/migrations.md` — registered superseded Claude `Bash(rm -rf ...)`/`Bash(rm -fr ...)` rows in `RETIRED_SETTINGS_ENTRIES` (`REGISTERED_RETIRED_ENTRIES` guard in `assertRetirableEntry`), pruned `RETIRED_OPENCODE_BASH_ENTRIES` in `reconcileOpencodeJson`, and updated `docs/migrations.md` (`.bkit/core/engine/install/write.ts`, `docs/migrations.md`)
DONE — TASK 6: Verify OpenCode `permission.bash` live, sync `.bkit/instructions.md` and `.bkit/core/.bkit/providers.md`, and regenerate mirrors — verified OpenCode 2.1.4 `permission.bash` and `bkit-guardrails.js` live in an isolated scratch directory (cleaned up), added `.bkit/core/.opencode/plugin/bkit-guardrails.js` and rendered permissions to `instructions-sources.ts` and `.bkit/instructions.md`, updated `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/prompts.md`, and refreshed `dist/` and all host mirrors (`.bkit/core/.bkit/providers.md`, `.bkit/instructions.md`)
