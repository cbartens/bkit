# Brief: group 2 — Hook-derived host permissions, retired-row migration, live OpenCode check, and mirror sync (tests)

Plan: Make Shell Hooks Own the Deny, Ask and Secret Rules Implementation Plan

## Why and what

### Context & Goals

Consolidate bkit's shell guardrails so all five hosts (`claude`, `codex`, `cursor`, `antigravity`, `opencode`) evaluate `deny`, `ask`, and `secret` shell rules through `classifyShell`, while `bkit install` and `bkit upgrade` generate Claude Code and OpenCode shell permission lists directly from the hook's own rule tables (retiring stale shipped rows via `#985`). Eliminate the duplicate tokenizer in `readguard-engine.js` in favour of `lexShell`, trim unused GateGuard and edit/network code from OpenCode's `bkit-guardrails.js` plugin, make unrendered hook templates fail closed on direct execution, add `/private/tmp` to `isQuietLiteral`, and verify deprecated `permission.bash` behaviour live on the installed OpenCode CLI.

**Related Issues:**

- `#1006` — Make shell hooks own the deny, ask and secret rules (open) — https://github.com/cbartens/bkit/issues/1006
- `#985` — Install: settings merge cannot take back a permission bkit shipped (closed) — https://github.com/cbartens/bkit/issues/985
- `#999` — Shell guard: one private-key rule and one parse per command (closed) — https://github.com/cbartens/bkit/issues/999
- `#964` — Review since v6.1.1: tech debt findings and consolidation work (open) — https://github.com/cbartens/bkit/issues/964

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| ReadGuard engine uses shared `lexShell` and defines no separate `shellWords` tokenizer | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 1 |
| ReadGuard tracks a plain shell read whose file operand contains a backslash-escaped space | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 1 |
| Shell redirects under `/private/tmp/` outside the workspace root stay silent in `isQuietLiteral` | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 1 |
| Direct execution of an unrendered CJS guardrails hook template exits non-zero and emits no allow JSON | Unit | `.bkit/core/engine/render/parts.test.ts` | 2 |
| Direct import of an unrendered OpenCode guardrails plugin template rejects instead of allowing commands | Unit | `.bkit/core/engine/render/parts.test.ts` | 2 |
| Installed Claude Code hook returns `permissionDecision: "ask"` on wrapped ask-tier and secret-read commands (`env -u FOO git reset --hard`, `cat .env`) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Installed OpenCode plugin holds ask-tier and secret-read commands once (`env -u FOO git reset --hard`, `cat .env`), allows the identical retry, and still throws every time on deny-tier commands | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Rendered OpenCode guardrails plugin excludes GateGuard file checklists, `KNOWN_WRITERS`, and network-allowlist code | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Five-host verdict parity holds across `deny`, `ask`, and `secret` command tables including wrapped ask-tier commands | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Upgrading an untouched v6.2.0 `.claude/hooks/bkit-guardrails.cjs` driver replaces it with the ask-capable driver, while an edited driver without `"ask"` handling is kept with a warning | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| Hook-table permission generator produces complete Claude `Bash(...)` `deny`/`ask` lists and OpenCode `permission.bash` rules with zero hand-written shell rows in `.bkit/shared/` | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 4 |
| Drift guard fails whenever a generated Claude or OpenCode permission pattern disagrees with `classifyShell` on representative commands | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 4 |
| Fresh install renders generated `permissions.deny`/`ask` in `.claude/settings.json` and `permission.bash` in `.opencode/opencode.json` satisfying all `SHELL_GATES` rows | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| Rendered `.opencode/opencode.json` preserves `"git push --force-with-lease*": "ask"` ordering ahead of anywhere-force deny globs | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 4 |
| Retiring stale bkit-shipped shell permission entries prunes exact matches in `.claude/settings.json` and preserves consumer-added rules | Unit | `.bkit/core/engine/install/write.test.ts` | 5 |
| Reconciling an old `.opencode/opencode.json` prunes retired bkit-shipped `permission.bash` keys while keeping consumer keys | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 5 |
| `bkit upgrade` removes retired shell permission entries and upgrades stale v6.2.0 Claude guardrails drivers end to end | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 5 |
| `checkPermissions` and `checkHooks` validate `.bkit/instructions.md` against hook-generated permissions and split hook parts | Unit | `.bkit/core/engine/tools/instructions-sources.test.ts` | 6 |

## Where it fits

- Group 1: Shared shell lexer, fail-closed templates, and five-host `classifyShell` — done
  - TASK 1: Extract `shell-lex.js` for ReadGuard and guardrails, delete `shellWords`, and add `/private/tmp` to `isQuietLiteral` — done
  - TASK 2: Fail closed when unrendered guardrails hook templates are executed or imported directly — done
  - TASK 3: Trim OpenCode guardrails parts and route Claude Code and OpenCode through `classifyShell` — done
- Group 2: Hook-derived host permissions, retired-row migration, live OpenCode check, and mirror sync — this group
  - TASK 4: Express shell `deny` and `ask` rules as declarative hook tables and generate Claude and OpenCode permission rows at install and upgrade — open
  - TASK 5: Retire stale bkit-shipped shell permission rows from old installs and update `docs/migrations.md` — open
  - TASK 6: Verify OpenCode `permission.bash` live, sync `.bkit/instructions.md` and `.bkit/core/.bkit/providers.md`, and regenerate mirrors — open

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Express shell `deny` and `ask` rules as declarative hook tables and generate Claude and OpenCode permission rows at install and upgrade
  - **UPDATE:** `denyRule` in `.bkit/core/hooks/guardrails-deny.js`: define declarative deny rule descriptors (`SHELL_DENY_TABLE`) driving `gitDenyRule` and `denyRule` directly so the hook engine and the settings generator share one rule source
  - **UPDATE:** `askRule` in `.bkit/core/hooks/guardrails-tiers.js`: define declarative ask rule descriptors (`SHELL_ASK_TABLE`) driving `gitAskRule` and `shellAskRule` directly
  - **CREATE:** `.bkit/core/engine/install/shell-permissions.ts`: `buildClaudeShellPermissions`, `buildOpencodeShellPermissions`, and `renderClaudeSettingsJson` loading the hook rule tables from `.bkit/core/hooks/` to generate complete Claude `Bash(...)` `permissions.deny`/`ask` arrays and OpenCode `permission.bash` entries (preserving crash-backstop completeness, git global-option variants, short-flag clusters, and `"git push --force-with-lease*": "ask"` ordering ahead of anywhere-force deny globs)
  - **UPDATE:** `.bkit/shared/.claude/settings.json`: remove the hand-written `Bash(...)` entries from `permissions.deny` and `permissions.ask`, keeping `Read(...)`, `allow`, `env`, `defaultMode`, and `hooks`
  - **UPDATE:** `.bkit/shared/.opencode/opencode.json`: remove the hand-written destructive and ask entries from `permission.bash`, keeping `"*": "allow"`, `"curl *": "ask"`, and `"wget *": "ask"`
  - **UPDATE:** `runClaudeModule` in `.bkit/core/engine/install/modules/claude.ts`: render `.claude/settings.json` with `renderClaudeSettingsJson` before `writeTier2JsonContained`
  - **UPDATE:** `renderOpencodeJson` in `.bkit/core/engine/install/modules/opencode.ts`: populate `permission.bash` from `shell-permissions.ts` in deterministic last-match-wins order
  - **UPDATE:** `runUpgrade` in `.bkit/core/engine/commands/install/upgrade.ts`: pass the rendered Claude `settings.json` content (`renderClaudeSettingsJson`) as `contentOverride` so `bkit upgrade` and `bkit check` emit byte-identical generated permission lists
  - **CREATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: test that `.bkit/shared/` templates carry zero hand-written destructive/ask shell globs and that mutating a hook table rule or introducing a mismatch between generated patterns and `classifyShell` fails
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: evaluate `permissions-parity` against the rendered Claude settings and rendered OpenCode config
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.integration.test.ts`: evaluate reverse-direction parity against rendered Claude settings and verify `permission.bash` ordering
  - **READ:** `docs/architecture.md`: install/render boundary rules
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `.bkit/shared/.claude/settings.json` and `.bkit/shared/.opencode/opencode.json` hold zero hand-written destructive/ask shell rows, `bkit install` and `bkit upgrade` generate the full `deny` and `ask` lists from the hook tables, a test fails whenever pattern lists disagree with `classifyShell`, and `shell-permissions.test.ts`, `index.integration.test.ts`, and `opencode.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shared settings templates contain no hand-written destructive or ask shell globs` fails on `.bkit/shared/.claude/settings.json` and `.bkit/shared/.opencode/opencode.json` still holding hand-written `Bash(...)` and `permission.bash` rows
    - `.bkit/core/engine/install/shell-permissions.test.ts` `generated Claude and OpenCode shell patterns match classifyShell and fail on table drift` fails on `shell-permissions.ts` not existing or disagreeing with `classifyShell`
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `permissions-parity` fails on rendered `.claude/settings.json` missing generated `Bash(...)` rows once removed from `.bkit/shared/.claude/settings.json`
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `claude settings gate every bash class opencode gates (reverse-direction parity)` fails on rendered Claude settings not being used once hand-written `Bash(...)` rows leave `.bkit/shared/.claude/settings.json`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Retire stale bkit-shipped shell permission rows from old installs and update `docs/migrations.md`
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: register every stale `Bash(...)` row that earlier bkit releases shipped in `.claude/settings.json` (`permissions.deny` / `permissions.ask` / `permissions.allow`) and that `shell-permissions.ts` no longer emits (narrowing `assertRetirableEntry` so exact bkit-shipped entries registered in `RETIRED_SETTINGS_ENTRIES` can be retired while unshipped/injected arbitrary paths still Guard or follow the explicit contract), and expose retired OpenCode `permission.bash` keys (`RETIRED_OPENCODE_BASH_KEYS` or `RETIRED_SETTINGS_ENTRIES`)
  - **UPDATE:** `reconcileOpencodeJson` in `.bkit/core/engine/install/modules/opencode.ts`: prune exact retired bkit-shipped `permission.bash` keys (matching only exact key+effect pairs bkit shipped and no longer generates) before `deepMergeJson` so stale rows do not trail at the end of `permission.bash`, preserving consumer-added keys
  - **UPDATE:** `docs/migrations.md`: update `Retired Claude Code guardrails driver` for the v6.2.0 driver hash and `Retired settings entries removed` (plus any OpenCode `permission.bash` retired-row entry) with exact release ranges and test paths
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: cover pruning retired bkit-shipped Claude `Bash(...)` rows while preserving consumer rules and keeping the `RETIRED_SETTINGS_ENTRIES` vs `docs/migrations.md` parity test green
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.integration.test.ts`: cover pruning retired bkit-shipped `permission.bash` keys during `reconcileOpencodeJson` while keeping consumer keys
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: verify `bkit upgrade` prunes retired shell settings rows and upgrades an untouched v6.2.0 Claude guardrails driver end to end
  - **READ:** `.bkit/core/engine/install/modules/claude.integration.test.ts`: confirm consumer settings preservation on `runClaudeModule`
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** Old consumer installs carrying redundant or superseded bkit-shipped `Bash(...)` or `permission.bash` rows have those exact rows pruned on `bkit install` and `bkit upgrade` while consumer-owned rules stay intact, every retired entry is documented in `docs/migrations.md`, and `write.test.ts`, `opencode.integration.test.ts`, and `upgrade.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules` fails on retired `Bash(...)` rows remaining in `.claude/settings.json` after `pruneRetiredSettingsEntries`
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `prunes retired bkit-shipped permission.bash keys during reconcileOpencodeJson and keeps consumer keys` fails on retired `permission.bash` keys remaining appended after template keys
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrades a v6.2.0 install by pruning retired shell settings rows and refreshing the Claude guardrails driver` fails on `bkit upgrade` leaving retired shell rows or the old v6.2.0 driver on disk

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Verify OpenCode `permission.bash` live, sync `.bkit/instructions.md` and `.bkit/core/.bkit/providers.md`, and regenerate mirrors
  - **UPDATE:** `HOOK_SOURCES` in `.bkit/core/engine/tools/instructions-sources.ts`: include `.bkit/core/hooks/guardrails-advice.js` in `HOOK_SOURCES` and feed rendered Claude and OpenCode permissions (`renderClaudeSettingsJson`, `renderOpencodeJson`) into `checkPermissions` callers
  - **UPDATE:** `.bkit/core/engine/tools/instructions-sources.test.ts`: test `checkHooks` and `checkPermissions` against the split hook parts and hook-generated host permissions
  - **UPDATE:** `.bkit/instructions.md`: update `## Hook Text` source paths (`guardrails-advice.js`) and `## Permissions` groups/JSON to match the hook-generated Claude and OpenCode permission rows
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: run the installed `opencode` CLI (v2.1.4) in an isolated repo-local `tmp/` directory to verify live how `permission.bash` and `bkit-guardrails.js` behave at runtime, and update § Guardrails, § Hooks, and § Permissions / auto-approve with the live result, five-host `classifyShell` coverage, trimmed OpenCode plugin parts, shared `shell-lex.js` in ReadGuard, and install-generated permission rows (without internal issue numbers or ledger keys per `.bkit/core/.bkit/providers.md` rules)
  - **READ:** `.agents/rules.md`: repo authoring, `pnpm build`, and `pnpm bkit:generate` mirror rules
  - **READ:** `docs/technology.md`: `dist/` freshness and canonical mirror conventions
  - **DEPENDS ON:** 4, 5
  - **DONE WHEN:** Live OpenCode 2.1.4 `permission.bash` behaviour is verified and recorded in `.bkit/core/.bkit/providers.md`, `instructions-sources.test.ts` passes, `pnpm bkit:generate` refreshes `dist/` and all installed mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`, `.bkit/`), and `pnpm bkit check` and `pnpm bkit:gate:static-unit-integration` exit 0
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-sources.test.ts` `every hook message has an entry and every entry is still emitted` fails on `HOOK_SOURCES` and `.bkit/instructions.md` not yet listing `guardrails-advice.js`
    - `.bkit/core/engine/tools/instructions-sources.test.ts` `shipped permission patterns and store groups match exactly` fails on `instructions-sources.test.ts` reading raw `.bkit/shared/` templates instead of rendered hook-generated permissions

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 3 (group 1, done): Trim OpenCode guardrails parts and route Claude Code and OpenCode through `classifyShell` — `.bkit/core/hooks/guardrails-cmd.js`, `.bkit/core/hooks/guardrails-advice.js`, `.bkit/core/hooks/guardrails-shell.js`, `.bkit/core/hooks/gateguard-engine.js`, `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/install/write.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Upgrading an untouched v6.2.0 `.claude/hooks/bkit-guardrails.cjs` driver replaces it with the ask-capable driver, while an edited driver without `"ask"` handling is kept with a warning | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| Hook-table permission generator produces complete Claude `Bash(...)` `deny`/`ask` lists and OpenCode `permission.bash` rules with zero hand-written shell rows in `.bkit/shared/` | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 4 |
| Drift guard fails whenever a generated Claude or OpenCode permission pattern disagrees with `classifyShell` on representative commands | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 4 |
| Fresh install renders generated `permissions.deny`/`ask` in `.claude/settings.json` and `permission.bash` in `.opencode/opencode.json` satisfying all `SHELL_GATES` rows | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| Rendered `.opencode/opencode.json` preserves `"git push --force-with-lease*": "ask"` ordering ahead of anywhere-force deny globs | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 4 |
| Retiring stale bkit-shipped shell permission entries prunes exact matches in `.claude/settings.json` and preserves consumer-added rules | Unit | `.bkit/core/engine/install/write.test.ts` | 5 |
| Reconciling an old `.opencode/opencode.json` prunes retired bkit-shipped `permission.bash` keys while keeping consumer keys | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 5 |
| `bkit upgrade` removes retired shell permission entries and upgrades stale v6.2.0 Claude guardrails drivers end to end | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 5 |
| `checkPermissions` and `checkHooks` validate `.bkit/instructions.md` against hook-generated permissions and split hook parts | Unit | `.bkit/core/engine/tools/instructions-sources.test.ts` | 6 |

### Planned tests that already exist

- TASK 4 `.bkit/core/engine/install/modules/index.integration.test.ts` `permissions-parity` — exists at `.bkit/core/engine/install/modules/index.integration.test.ts:576`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/install/modules/opencode.integration.test.ts` `claude settings gate every bash class opencode gates (reverse-direction parity)` — exists at `.bkit/core/engine/install/modules/opencode.integration.test.ts:673`; update that test in place: add expectations, never remove or loosen one
- TASK 6 `.bkit/core/engine/tools/instructions-sources.test.ts` `every hook message has an entry and every entry is still emitted` — exists at `.bkit/core/engine/tools/instructions-sources.test.ts:241`; update that test in place: add expectations, never remove or loosen one
- TASK 6 `.bkit/core/engine/tools/instructions-sources.test.ts` `shipped permission patterns and store groups match exactly` — exists at `.bkit/core/engine/tools/instructions-sources.test.ts:298`; update that test in place: add expectations, never remove or loosen one
