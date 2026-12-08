# Use each host's own deny list Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

Finding B2 of [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012), scoped by the owner's [decision of 2026-12-06](https://github.com/cbartens/bkit/issues/1171#issuecomment-7448080705): on every host with a project-level shell deny feature, bkit renders the hard-deny commands that the host's rule syntax can state into that host's own deny list. The host then refuses them even when bkit's guard hook is missing or has crashed. The hook still holds the whole table and covers what each host cannot state, and a parity check names each gap per host. Today only Claude Code and OpenCode carry host deny rows; Codex has no rules file, Cursor's `.cursor/cli.json` is written with `deny: []`, and Antigravity has no repo-level permission file.

The re-check also found that some Claude and OpenCode rows deny more than the hook does (`Bash(rm -rf /*)` treats `*` as any text, so a temp-folder `rm -rf` was refused). This plan fixes that, adds a migration that removes the old rows from existing installs, and removes the hook branches for an `ask` tier that three hosts never receive.

**Related Issues:**

- #1171 — Use each host's own deny list for the hard-deny table (this issue) — https://github.com/cbartens/bkit/issues/1171
- #1012 — Project goals audit (finding B2) — https://github.com/cbartens/bkit/issues/1012
- #1169 — Cut hardening that only stops deliberate bypass (v6.0 to v6.3) — https://github.com/cbartens/bkit/issues/1169
- #1077 — Manage: v6.3 milestone (review R1 is out of scope here) — https://github.com/cbartens/bkit/issues/1077

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

On every host with a project-level shell deny feature, the host itself refuses bkit's hard-deny commands that its rule syntax can state, even when bkit's guard hook is missing or has crashed. The hook still holds the whole table and covers what each host cannot state, and `verifyShellPermissionParity` names each of those gaps per host, so no gap is silent.

How each host matches, checked on 2026-12-06:

<!-- prettier-ignore -->
| Host | Deny feature bkit writes | How it matches | Loads when |
| --- | --- | --- | --- |
| Claude Code | `.claude/settings.json` `permissions.deny` `Bash(<glob>)` | `*` is any text; splits `&&` chains; matches past a leading `VAR=` | always, in an untrusted folder too (live) |
| OpenCode | `.opencode/opencode.json` `permission.bash` `"<glob>": "deny"` | `*` includes `/`; last match wins; splits chains | always (live) |
| Codex | `.codex/rules/bkit.rules` `prefix_rule(..., decision = "forbidden")` (new) | argument prefix only, with alternative lists per position; splits plain `bash -c` chains | only once the project `.codex/` layer is trusted, the same as the hooks |
| Cursor | `.cursor/cli.json` `permissions.deny` `Shell(...)` | `Shell(cmd)` matches the command or any command that starts with `cmd `; `Shell(exe:args)` globs the arguments, where `*` is any text, `/` included, and every other character, a backslash too, is literal; splits chains | with the project config (read from the installed CLI's code; not yet run live) |
| Antigravity | none: rules live in user settings or the app's UI |  |  |

Each hard-deny row, sorted per host. "Yes" means the host can state every spelling the hook table lists. "Partly" means some spellings stay with the hook; the gaps are named. "Hook-only" means no host rule.

<!-- prettier-ignore -->
| Row | Claude | OpenCode | Codex | Cursor | Antigravity |
| --- | --- | --- | --- | --- | --- |
| `force-push` | yes | yes | partly: only the flag right after `git push`; a later flag, `-C <path>`, `+refspec` and `--force-with-lease=<ref>` stay with the hook | partly: `-C <path>` stays with the hook | hook-only |
| `no-verify` | partly: a `HUSKY=0` prefix and `core.hooksPath` stay with the hook | partly: same | partly: also only the flag right after the subcommand; a longer `-n`-first cluster such as `-nvm` stays with the hook | partly: a `--no-verify` or `-n` flag with more arguments after it, `-C <path>`, a `HUSKY=0` prefix and `core.hooksPath` stay with the hook | hook-only |
| `privileged` (`sudo`, `doas`) | yes | yes | yes | yes | hook-only |
| `package-publish` | partly: a flag before `publish` (`pnpm -r publish`) stays with the hook | partly: same | partly: same | partly: same | hook-only |
| `gh-repo-delete` | yes | yes | yes | yes | hook-only |
| `text-ceiling-raise` | yes | yes | yes | yes | hook-only |
| `manage-end` | partly: `node …/cli.js manage end` and `cli.ts` stay with the hook | partly: same | partly: same | partly: same | hook-only |
| `root-delete` | partly: bare `/`, `~`, `~/`, `$HOME`, `${HOME}`; the `/*` forms stay with the hook, because `*` cannot be written as a literal | partly: same | partly: every root as a literal token, but Codex does not split a `bash -lc` script that holds a variable, so the `$HOME` forms likely reach only the hook (not run live) | partly: same as Claude | hook-only |
| `root-chmod` | yes | yes | yes | yes | hook-only |
| `git-stash-drop` (`drop`, `clear`; `always: true`, so denied on every call) | yes | yes | partly: `git -C <path> stash drop` stays with the hook | partly: same as Codex | hook-only |
| Every other `SHELL_TIER_TABLE` lost-work row, `key-read`, `env-upload`, `ledger-write`, `live-file-write`, `analysis-limit`, `decisions-owner`, the production tier | hook-only | hook-only | hook-only | hook-only | hook-only |

The lost-work rows other than `git-stash-drop` are hook-only because they deny only when a `git status` check finds work at risk. The production tier is hook-only because it is an `ask` in a direct Claude or Cursor chat and a deny elsewhere.

### Success Criteria

- With bkit's hook removed, the host itself refuses `git push --force origin HEAD` and `git commit --no-verify --allow-empty -m x`. On Claude Code and OpenCode this holds in a live run. On Codex, `codex execpolicy check --rules .codex/rules/bkit.rules` returns `forbidden` for both. On Cursor, the rendered `.cursor/cli.json` denies both.
- `bkit install` and `bkit upgrade` with the Codex host write `.codex/rules/bkit.rules`, which `bkit check` tracks for drift and uninstall removes. With the Cursor host they write `permissions.deny` into `.cursor/cli.json`.
- No host rule denies a command the hook allows. `rm -rf /tmp/x`, `rm -rf ~/x`, `chmod -R 777 /tmp/x`, `git push origin HEAD` and `git stash list` pass every rendered surface.
- `verifyShellPermissionParity` checks the Claude, OpenCode, Codex and Cursor surfaces. Each table row is either rendered or on that host's hook-only list, and Antigravity lists every row as hook-only. A row that is neither fails the check.
- `bkit upgrade` removes the old `/*` root rows from an existing install's `.claude/settings.json` and `.opencode/opencode.json`, and keeps the person's own entries.

The Codex, Antigravity and OpenCode hook templates also carry no branch for an `ask` tier that `classifyShell` never returns to them, and `.bkit/providers.md` says, per host, what the host's own deny enforces and what the hook adds.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Codex, `git push origin HEAD --force` (flag after other arguments) | Not matched by the rules file; the hook denies it. Listed as a partly expressible gap. |
| Codex, `git commit --allow-empty --no-verify -m x` | Not matched by the rules file, because `--no-verify` is not the first argument; the hook denies it. |
| Codex, `.codex/` layer not trusted | Neither the rules file nor the hooks load; behaviour as today. |
| Codex loads a rules file whose `match` or `not_match` example disagrees with its rules | Codex refuses to load the file. The examples are generated from the same rows, and the unit test runs them through `classifyShell`. |
| Codex user keeps their own file in `.codex/rules/` | Untouched: bkit writes and removes only `bkit.rules`. |
| Cursor, `git push origin feature/x --force` | Denied by `.cursor/cli.json`, because `*` is any text, `/` included; the hook denies it too. |
| Cursor deny entry whose text holds `:` (`pnpm bkit:text:ceiling raise`) | Cursor splits it into an executable glob and an argument glob. The entry must still deny its own sample and nothing the hook allows. |
| Cursor user with their own `permissions.deny` in `~/.cursor/cli-config.json` | Inside a bkit repo, the project array replaces the user's array, as it does today with `deny: []`. |
| `rm -rf /tmp/build`, `rm -rf ~/.cache/x`, `chmod -R 777 /tmp/x` | Allowed by every host rule and by the hook. |
| `rm -rf /*` on Claude, OpenCode or Cursor | Denied by the hook only. Codex's rules file denies it too when Codex splits the command into words. |
| `git stash drop stash@{0}` | Denied by every host rule and by the hook. |
| `git stash list`, `git stash push` | Allowed by every host rule; the hook's own tiers apply as today. |
| Hook crashes on Claude or OpenCode | The host still refuses the rendered rows. |
| Antigravity | No host file is written; the hook is the only check, and the parity check lists every row as hook-only for it. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Generated Claude and OpenCode rows allow `rm -rf` and `chmod -R 777` on a path below the root or home folder | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 1 |
| Generated Claude and OpenCode rows still deny the bare `rm -rf` root and home forms and `chmod -R 777 /` | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 1 |
| Generated Claude and OpenCode rows deny `git stash drop` and `git stash clear`, with and without global git options | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| `buildCodexRules` writes one `forbidden` `prefix_rule` per rendered row, each with `match` and `not_match` examples | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 3 |
| Every Codex `match` example is denied by `classifyShell`, and every `not_match` example is not | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 3 |
| Codex install writes `.codex/rules/bkit.rules`, `bkit check` reports a hand edit as drift, and uninstall removes it | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 3 |
| Every Cursor deny entry denies its own sample, and `classifyShell` denies that sample too | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 4 |
| Cursor deny entries leave `rm -rf /tmp/x`, `git push origin HEAD` and `git stash list` alone | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 4 |
| `writeCursorCliPermissionsArtifact` writes the generated `Shell(...)` deny entries, with and without MCP servers | Unit | `.bkit/core/engine/install/cloud-env.test.ts` | 4 |
| The parity check reports a row that is neither rendered nor on the host's hook-only list | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 5 |
| The parity check reports a broken Codex or Cursor entry the same way it reports a broken Claude row | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 5 |
| The four host surfaces agree with `classifyShell` on every canonical command, with each host's gaps declared | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 5 |
| `buildCodexRules` keeps every root glob, `/*` included, in the Codex root-delete pattern | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Upgrade prunes the old Claude `/*` root rows and keeps the bare root rows | Unit | `.bkit/core/engine/install/write.test.ts` | 7 |
| Upgrade prunes the old OpenCode `/*` root and `chmod -R 777 /*` keys and keeps the person's entries | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 7 |
| cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 11 |
| shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 12 |
| cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 13 |
| shell-permissions › codex rules forbid a force cluster that starts with -f, as the hook and the Claude rules do | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 14 |
| shell-permissions › codex rules forbid git commit -n clustered with a following short flag | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 15 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- New file `.codex/rules/bkit.rules`, generated whole and tracked in `CODEX_MANIFEST`. A consumer's own `.codex/rules/*.rules` files are untouched.
- `.cursor/cli.json` gains `permissions.deny` entries. The file was already generated whole, so `bkit upgrade` rewrites it with no migration.
- New exports in `.bkit/core/engine/install/shell-permissions.ts`: `buildCodexRules`, `buildCursorShellDeny`, `evaluateCodexShellVerdict` and `evaluateCursorShellVerdict`. `verifyShellPermissionParity`'s option `extraClaudeDeny` becomes `extra`; its only callers are tests.
- Claude and OpenCode stop generating the `/*` root rows and gain the stash rows. On upgrade, task 7's migration removes the old `/*` rows from existing installs; a row in `docs/migrations.md` records it.
- `git-stash-drop` in `SHELL_TIER_TABLE` loses `backstop: false`. The hook reads no `backstop` field, so its verdicts do not change.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

Each point is settled with the default stated, so the build can run unattended.

- **Assumption:** Upgraded installs drop the over-broad root rows (migration, owner approved 6 December 2026). Task 1 fixes what install and upgrade generate. An existing consumer's `.claude/settings.json` and `.opencode/opencode.json` would keep the old `rm -rf /*`, `rm -rf ~/*`, `$HOME/*`, `${HOME}/*` and OpenCode `chmod -R 777 /*` rows, because merges keep unknown entries. Task 7 lists those exact rows as retired, so `bkit upgrade` removes them. → Without task 7, existing installs keep refusing commands the hook allows.
- **Assumption:** Cursor is rendered on source evidence. The project `.cursor/cli.json` `permissions.deny` behaviour comes from the installed CLI's code (2026.10.01-e373342), because the official docs now redirect to `docs.grok.com`, and a live model run needs `agent login`. Default: render it; the live run is an owner check (task 9). → If Cursor ignores project `deny`, the Cursor rows do nothing and the hook stays the only check there.
- **Assumption:** Cursor replaces the user's deny list. Cursor deep-merges project config over `~/.cursor/cli-config.json` but replaces arrays, so inside a bkit repo the user's own `permissions.deny` is replaced. That is already true with today's `deny: []`. Default: out of scope here; propose a separate issue. → A Cursor user's own deny entries stay replaced.
- **Assumption:** Codex validation spelling. The decision's `git commit --no-verify` check uses `git commit --no-verify --allow-empty -m x`. Codex rules match a prefix only, so `git commit --allow-empty --no-verify -m x` passes Codex's rules and is denied by the hook alone. → The listed gap would be silent without the parity check naming it.
- **Assumption:** `git-stash-drop` is in scope. The decision names `SHELL_TIER_TABLE`, and this row is denied on every call (`always: true`), so a host rule can state it. The other lost-work rows depend on a `git status` check and stay hook-only. → A stash row on a host would deny a call the hook allows.
- **Assumption:** No `/*` roots on glob hosts. Claude, OpenCode and Cursor treat `*` as a wildcard. No literal escape was found in their docs or code, so `rm -rf /*` and the other `/*` roots stay with the hook there. Codex matches literal tokens, so its rules file keeps them. → A host `/*` row would deny `rm -rf` of any path.
- **Assumption:** The production tier stays hook-only. It is an `ask` in a direct Claude or Cursor chat and a deny elsewhere, so a fixed host rule would change what the owner sees between hosts. → A host rule would turn the `ask` into a deny.
- **Assumption:** Antigravity stays hook-only. Its docs name only a user file (`~/.gemini/antigravity-cli/settings.json`) and an in-app per-project setting, not a repo file. → A repo-level file would need a new write path.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- Shrinking the hook to only what host rules cannot express: rejected here. The hook stays the one place with the whole table, because it also explains a refusal to the agent. It is a separate call in the #1012 audit.
- Rendering the `/*` roots into glob hosts with an escape: rejected. No literal escape was found in the Claude, OpenCode or Cursor docs or code.
- Keeping a Cursor user's own `permissions.deny` inside a bkit repo: recommended as a separate issue (not filed).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| [#1077](https://github.com/cbartens/bkit/issues/1077) review R1, the hook failing open on an unreadable folder | Fixed in the hook, not in host rules; adds to the goal only | #1077 |
| Shrinking the hook to only what host rules cannot express | A separate judgement call in the #1012 audit | #1012 |
| Keeping a Cursor user's own `permissions.deny` inside a bkit repo | Today's `deny: []` already replaces it | a follow-up issue on request |
| Codex rules with `decision = "prompt"`, and any host rule for the refused-once or production tiers | Would change what the owner sees between hosts | not planned |

## Suggested Scope Expansion

None.

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The change adds host-level deny rows that tighten what a crashed hook would leave open, and `docs/security.md` § Shell Injection and § Trust boundaries were read.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no new packages.
- [ ] **Dependency Versions:** the installed `codex` and `cursor-agent` CLI versions are noted in the task 9 output.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** the host CLIs for task 9 may be missing or logged out; the plan names such a host as not run.
- [ ] **Project Context:** `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows on the shell guard (#1143, #1006) are read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — install lifecycle and host mirrors are touched | `docs/architecture.md` § Install Lifecycle (Three Phases), § File placement | covered | None. |
| technology | `docs/technology.md` | yes — TypeScript engine conventions | `docs/technology.md` § Stack, § Conventions, § Execution Hosts | covered | None. |
| security | `docs/security.md` | yes — shell guard and host deny rows | `docs/security.md` § Trust boundaries, § Shell Injection | covered | None. |
| testing | `docs/testing.md` | yes — Unit and Integration tiers only | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need? | covered | E2E and @live are not applicable here; live host checks are task 9 manual checks and owner checks. |
| data-schema | `docs/data-schema.md` | no — no database | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| observability | `docs/observability.md` | no — no logging change beyond the install log line | none | none | None. |
| deployments | `docs/deployments.md` | no — no release or CI change | none | none | None. |
| migrations | `docs/migrations.md` | yes — task 7 adds a retired-entry migration | `docs/migrations.md` rows for retired settings entries and retired OpenCode asks | covered | Task 7 updates two rows. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

None — no database.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Claude and OpenCode root rows without `/*` | `.bkit/core/engine/install/shell-permissions.ts` | `rg -n "claudePatternsForDenyRule\|appendOpencodeDenyEntries\|CANONICAL_REPRESENTATIVES" .bkit/core/engine/install`; `docs/capabilities.md` search for shell permissions | `claudePatternsForDenyRule`, `appendOpencodeDenyEntries` — render the roots, but emit `/*` forms | EXTEND | Change the two renderers and the canonical rows in place. |
| Always-denied stash row rendered on Claude and OpenCode | `.bkit/core/hooks/guardrails-tiers.js` | `rg -n "git-stash-drop\|backstop" .bkit/core/hooks .bkit/core/engine/install` | `SHELL_TIER_TABLE` row `git-stash-drop` with `backstop: false` | EXTEND | Drop `backstop: false`; the hook reads no such field. |
| Codex rules text builder and evaluator | `.bkit/core/engine/install/shell-permissions.ts` | `rg -l "prefix_rule" .bkit/core docs`; framework docs for Codex rules | `.bkit/core/engine/checks/after/host-permissions.ts` only reads and names `prefix_rule`; no builder exists | EXTEND | Add `buildCodexRules` and `evaluateCodexShellVerdict` beside the Claude and OpenCode builders that share the same table loader. |
| Codex rules file `.codex/rules/bkit.rules` | `.codex/rules/bkit.rules` | `rg -l "prefix_rule" .bkit/core docs`; `ls .codex/` | None — no rules file is written by any module | NEW | (a) The searches find no candidate: bkit writes no Codex rules file today. |
| Codex rules write, drift tracking and uninstall | `.bkit/core/engine/install/modules/codex.ts` | `rg -n "CODEX_MANIFEST\|runCodexModule" .bkit/core/engine/install` | `runCodexModule` writes the hook files; `CODEX_MANIFEST` tracks generated files | EXTEND | One more generated file in the same module and manifest; the manifest gives drift and uninstall. |
| Cursor `Shell(...)` deny entries and evaluator | `.bkit/core/engine/install/shell-permissions.ts` | `rg -l "Shell\\(" .bkit/core/engine`; `rg -n "deny: \[\]" .bkit/core/engine/install/cloud-env.ts` | `writeCursorCliPermissionsArtifact` hard-codes `deny: []`; no builder exists | EXTEND | Add `buildCursorShellDeny` and `evaluateCursorShellVerdict` in the shared file, and call the builder from the writer. |
| Cursor `.cursor/cli.json` writer | `.bkit/core/engine/install/cloud-env.ts` | `rg -n "writeCursorCliPermissionsArtifact" .bkit/core/engine` | `writeCursorCliPermissionsArtifact` | EXTEND | Replace `deny: []` with the generated list. |
| Parity check over four hosts | `.bkit/core/engine/install/shell-permissions.ts` | `rg -n "verifyShellPermissionParity\|extraClaudeDeny" .bkit/core/engine` | `verifyShellPermissionParity` covers Claude and OpenCode only | EXTEND | Generalise the loop to a surface list. |
| Retire old root rows on upgrade | `.bkit/core/engine/install/write.ts` | `rg -n "RETIRED_SETTINGS_ENTRIES\|RETIRED_OPENCODE_BASH_ENTRIES" .bkit/core/engine/install`; `docs/migrations.md` retired rows | Both retired-entry lists and their prune functions | EXTEND | Add the exact rows to the two lists; the existing prune runs on upgrade. |
| Unreachable `ask` branches in hook templates | `.bkit/core/.codex/hooks/bkit-guardrails.cjs` | `rg -n "tier === \"ask\"\|PROMPTING_HOSTS" .bkit/core/hooks .bkit/core/.codex .bkit/core/.opencode .bkit/core/.agents` | The three host drivers and `PROMPTING_HOSTS` (`claude`, `cursor`) | EXTEND | Delete the dead branches in place. |
| Per-host description of host deny | `.bkit/core/.bkit/providers.md` | `rg -n "crash backstop\|bkit writes no rules file\|bkit writes none" .bkit/core/.bkit/providers.md` | The Permissions, Codex CLI, Network allowlist and Guardrails sections | EXTEND | Reword the named places only. |

## Architecture & Component Changes

**Ledger rows:** None.

### Database Migrations

None.

### Install and permission rendering

#### [MODIFY] `.bkit/core/engine/install/shell-permissions.ts`

- **Existence Check:** the file exists.
- Root rows, stash rows, `buildCodexRules`, `evaluateCodexShellVerdict`, `buildCursorShellDeny`, `evaluateCursorShellVerdict`, the generalised `verifyShellPermissionParity`.

#### [MODIFY] `.bkit/core/hooks/guardrails-tiers.js`

- **Existence Check:** the file exists.
- `git-stash-drop` loses `backstop: false`.

#### [MODIFY] `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/engine/install/manifest.ts`

- **Existence Check:** both files exist.
- Write and track `.codex/rules/bkit.rules`.

#### [new] `.codex/rules/bkit.rules`

- **Reuse Check:** `Reuse Inventory` row "Codex rules file", reason (a). Generated whole by `runCodexModule`.

#### [MODIFY] `.bkit/core/engine/install/cloud-env.ts`

- **Existence Check:** the file exists.
- `deny: buildCursorShellDeny()`.

#### [MODIFY] `.bkit/core/engine/install/write.ts`, `docs/migrations.md`

- **Existence Check:** both files exist.
- Retired Claude and OpenCode root rows.

### Hook templates and docs

#### [MODIFY] `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, `.bkit/core/.bkit/providers.md`

- **Existence Check:** all four files exist.
- Remove the `ask` branches that cannot run; per-host deny description.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/providers.md` | Per-host deny description, Codex rules file, the `--force-with-lease` wording (task 8). |
| `docs/migrations.md` | Two retired-entry rows name the old root rows (task 7). |
| `docs/testing.md` | None — the new tests follow the existing Unit and Integration tiers. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database. |  |
| **Code** | `git revert {COMMIT}` | A reverted release leaves `.codex/rules/bkit.rules` on disk until the next upgrade or uninstall; Codex still loads it, and its rows match what the hook denies. |
| **Risk window** | None | The change is tooling-only. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Render the hard-deny table into each host's own deny list

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Stop the Claude and OpenCode root rows denying more than the hook
  - **UPDATE:** `claudePatternsForDenyRule` in `.bkit/core/engine/install/shell-permissions.ts`: in the `rm-root` branch (:167), render each root as an exact rule with no `*` (`Bash(rm -rf /)`, `Bash(rm -rf ~)`, `Bash(rm -rf ~/)`, `Bash(rm -rf $HOME)`, `Bash(rm -rf ${HOME})`, for `-rf` and `-fr`), and leave out the `/*`, `~/*`, `$HOME/*` and `${HOME}/*` roots, because a host `*` matches any path below them
  - **UPDATE:** `appendOpencodeDenyEntries` in `.bkit/core/engine/install/shell-permissions.ts`: (:244) the same root forms for OpenCode, and `chmod -R 777 /` plus `chmod -R 777 / *` in place of `chmod -R 777 /*`
  - **UPDATE:** `CANONICAL_REPRESENTATIVES` in `.bkit/core/engine/install/shell-permissions.ts`: (:408) set `surface: "allow"` on the `/*` root rows, which stay denied by the hook only, and add `rm -rf /tmp/x`, `rm -rf ~/x` and `chmod -R 777 /tmp/x` with `expect: "allow"`
  - **DONE WHEN:** the new and existing tests in `shell-permissions.test.ts` pass, including `shell-permissions — delimited home-root globs › generated Claude and OpenCode rows still deny the bare root and home forms` (green before and after, as the guard against over-correcting; Derived Test Matrix row 2), and `verifyShellPermissionParity()` returns no findings
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder` fails on `rm -rf /tmp/x` and `rm -rf ~/x` resolving to deny on Claude and OpenCode, and `chmod -R 777 /tmp/x` on OpenCode

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [x] **TASK 2:** Render the always-denied stash row on Claude and OpenCode
  - **UPDATE:** `SHELL_TIER_TABLE` in `.bkit/core/hooks/guardrails-tiers.js`: on the `git-stash-drop` row (:106) drop `backstop: false`; the table's header comment (:16) already says only `backstop: false` rows generate no permission-file rule
  - **UPDATE:** `loadHookRuntime` in `.bkit/core/engine/install/shell-permissions.ts`: (:134) also return `SHELL_TIER_TABLE`, add a helper that lists the tier rows without `backstop: false`, and have `buildClaudeShellPermissions` and `buildOpencodeShellPermissions` render each such `git-sub` row as `git <sub> <arg0>`, `git <sub> <arg0> *` and the global-option form `git -* <sub> <arg0>*`
  - **UPDATE:** `CANONICAL_REPRESENTATIVES` in `.bkit/core/engine/install/shell-permissions.ts`: drop `surface: "allow"` from `git stash drop`, and add `git stash clear` and `git -C . stash drop` with `expect: "deny"`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Claude and OpenCode deny `git stash drop` and `git stash clear`, `git stash list` stays allowed, and `verifyShellPermissionParity()` returns no findings
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options` fails on all four commands resolving to allow on both surfaces

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [x] **TASK 3:** Write Codex's own rules file
  - **UPDATE:** `buildCodexRules` in `.bkit/core/engine/install/shell-permissions.ts`: add it; it returns the text of `.codex/rules/bkit.rules`, one `prefix_rule(pattern = [...], decision = "forbidden", justification = "...", match = [...], not_match = [...])` per rendered row (`SHELL_DENY_TABLE` plus the tier rows of task 2), with an alternative list where a position has several spellings: force-push is `["git", "push", ["--force", "--force-with-lease", "--force-if-includes", "-f", "-uf", "-vf", "-qf", "-nf", "-df", "-4f", "-6f"]]`; no-verify is `["git", ["commit", "push", "merge", "rebase", "am"], "--no-verify"]` and `["git", "commit", "-n"]`; privileged is `[["sudo", "doas"]]`; package-publish is `[["pnpm", "npm", "bun"], "publish"]`; root-delete is `["rm", ["-rf", "-fr"], [<every root glob of the row, as a literal token>]]`; git-stash-drop is `["git", "stash", ["drop", "clear"]]`; the other rows use their literal words
  - **UPDATE:** `evaluateCodexShellVerdict` in `.bkit/core/engine/install/shell-permissions.ts`: add `evaluateCodexShellVerdict(rulesText, cmd)`, which splits `cmd` on whitespace and returns `deny` when a rule's pattern is a prefix of the tokens (an alternative list matches any one of its literals), else `allow`
  - **UPDATE:** `runCodexModule` in `.bkit/core/engine/install/modules/codex.ts`: (:175) write `.codex/rules/bkit.rules` whole from `buildCodexRules()` on install and upgrade, recorded in `ws` like the hook files, and log it as the other Codex writes are logged
  - **UPDATE:** `CODEX_MANIFEST` in `.bkit/core/engine/install/manifest.ts`: (:463) add `{ path: ".codex/rules/bkit.rules", format: "byte-equal-text", module: "codex", generated: true }`, which gives drift tracking, `canonicalHashes` and uninstall
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the tests below pass. When `codex` is on `PATH`, `codex execpolicy check --rules .codex/rules/bkit.rules -- git push --force origin HEAD` and `-- git commit --no-verify --allow-empty -m x` both print `"decision":"forbidden"`, and `-- git push origin HEAD` prints no match. That also proves Codex accepts the file's `match` / `not_match` examples. When `codex` is not on `PATH`, the task output says the check was not run.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples` fails on `buildCodexRules` not being defined
    - `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › every match example is denied by classifyShell and every not_match example is not` fails on `buildCodexRules` not being defined
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/` fails on the file not being written

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** Fill Cursor's deny list
  - **UPDATE:** `buildCursorShellDeny` in `.bkit/core/engine/install/shell-permissions.ts`: add it; it returns `Shell(...)` entries for the same rows as task 3, a prefix entry per first-position spelling (`Shell(git push --force)`, `Shell(sudo)`, `Shell(rm -rf /)`) and an argument-glob entry (`Shell(git:push*--force*)`) where a flag may come later, escapes glob characters that must be literal, and keeps no `/*` root, as in task 1
  - **UPDATE:** `evaluateCursorShellVerdict` in `.bkit/core/engine/install/shell-permissions.ts`: add `evaluateCursorShellVerdict(deny, cmd)`, which mirrors Cursor's `matchesShell`: `Shell(x)` matches when `x` globs the command, or the command starts with `x` plus a space, or `x` globs or equals the first word; `Shell(exe:args)` also matches when `exe` globs the first word or the whole command and `args` globs the text after the first space; in these globs `*` does not cross `/`
  - **UPDATE:** `writeCursorCliPermissionsArtifact` in `.bkit/core/engine/install/cloud-env.ts`: (:623) `deny: buildCursorShellDeny()` in place of `deny: []`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the tests below pass, and `.bkit/core/engine/install/modules/index.integration.test.ts` § permissions-parity (:1940) still passes with the new `deny` list
  - **TEST FIRST:**
    - `.bkit/core/engine/install/cloud-env.test.ts` `writeCursorCliPermissionsArtifact — .cursor/cli.json writer › writes the generated Shell deny entries, with and without MCP servers` fails on `deny` being `[]` (update the existing `writes one Mcp(<server>:*) allow per declared server` expectation to the same list)
    - `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › every entry denies its own sample, and classifyShell denies that sample too` fails on `buildCursorShellDeny` not being defined
    - `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone` fails on `buildCursorShellDeny` not being defined

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** Make the parity check cover every host and name each gap
  - **UPDATE:** `verifyShellPermissionParity` in `.bkit/core/engine/install/shell-permissions.ts`: (:478) loop over one surface list, `claude`, `opencode`, `codex` and `cursor`, each with its rendered entries, its evaluator and a `hookOnly` set of row ids. Every rendered entry's sample must be denied by `classifyShell`. Every row id in `SHELL_DENY_TABLE`, plus the rendered tier rows, must be rendered on that host or in its `hookOnly` set, otherwise it is a finding. Every `CANONICAL_REPRESENTATIVES` row is checked on every surface, with a per-host `surface` override where the host's syntax falls short (the partly expressible gaps in the Narrative table). Antigravity is listed with every row in `hookOnly` and no surface. Replace `opts.extraClaudeDeny` with `opts.extra?: Partial<Record<"claude" | "opencode" | "codex" | "cursor", string[]>>`; its only callers are tests
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: rename `generated Claude and OpenCode shell patterns match classifyShell and fail on table drift` (:55) to `generated host patterns match classifyShell on every host and fail on table drift`, and inject a broken entry per host through `opts.extra`
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** `verifyShellPermissionParity()` returns no findings, and each injected broken entry yields one finding naming its host
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list` fails because no such check exists (drop one row id from a host's `hookOnly` set in the test)
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated host patterns match classifyShell on every host and fail on table drift` fails on a broken Codex or Cursor entry yielding no finding
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared` fails on the Codex and Cursor surfaces not being evaluated, so a canonical row they should deny is reported as "no surface"

<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Align the Codex root-delete test with the plan

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Drop the planned assertion that says the Codex root-delete rule holds no `/*` root
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: in `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples`, delete only `expect(JSON.stringify(rmRoots[0])).not.toContain("/*");` (:379), because task 3 keeps every root glob as a literal token on Codex; change nothing else in the test, and keep every check that the Codex row denies `rm -rf /*`
  - **DEPENDS ON:** 3
  - **DONE WHEN:** that test passes with every other assertion unchanged, `codex execpolicy check --rules .codex/rules/bkit.rules -- rm -rf '/*'` prints `"decision":"forbidden"` when `codex` is on `PATH`, and `verifyShellPermissionParity()` returns no findings
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples` fails on the assertion that the Codex root-delete pattern does not contain `/*`

<!-- bkit:task 10 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Hook tidy-up, docs and live proof

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Delete the `ask` branches that cannot run
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: delete `if (v.tier === "ask") return deny(advice.text);` (:108), and fix the header comment (:10-16) and the line at :182 so they do not mention an `ask` tier; keep `function ask(reason)` (:74-76), because `return held.reason ? ask(held.reason) : allow();` (:130) and `return ask(advice.text);` (:133) still use it for the refused-once and advisory paths
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: change `const hold = tier.tier !== "deny";` (:117) and `{ decision: "deny", reason: advice.text }` (:126), and fix the header line (:17) that says the production tier maps to Antigravity's `ask` and the JSDoc at :99
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: (:131) `if (v.tier === "deny") return advice.text;`
  - **UPDATE:** `CODEX_MANIFEST` in `.bkit/core/engine/install/manifest.ts`: fix the comment that describes a Codex `ask` tier (:486-490)
  - **UPDATE:** `runCodexModule` in `.bkit/core/engine/install/modules/codex.ts`: fix the comment that describes a Codex `ask` tier (:210-212)
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: fix the comment that describes a Codex `ask` tier (:578)
  - **READ:** `.bkit/core/hooks/guardrails-tiers.js`: `PROMPTING_HOSTS` and the `tier: "ask"` return (:1246, :1368); only `claude` and `cursor` get `ask`, so the Claude and Cursor branches stay
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts` and `.bkit/core/engine/install/modules/index.integration.test.ts` pass unchanged in their assertions
  - **TEST FIRST:** n/a — the deleted branches cannot run, so no behaviour changes; the existing parity tests above pin the verdicts (owner confirmed n/a, 6 December 2026)

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** Remove the over-broad root rows from upgraded installs (migration, owner approved 6 December 2026)
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: (:590) add each exact Claude `permissions.deny` row that task 1 stops generating (the `rm -rf` and `rm -fr` forms of `/*`, `~/*`, `$HOME/*` and `${HOME}/*`), so `pruneRetiredSettingsEntries` drops them on upgrade
  - **UPDATE:** `RETIRED_OPENCODE_BASH_ENTRIES` in `.bkit/core/engine/install/write.ts`: (:480) add each exact OpenCode key task 1 stops generating, including `chmod -R 777 /*`, as `"deny"`
  - **UPDATE:** `docs/migrations.md`: the "Retired settings entries removed" row (:52) and the "Retired OpenCode permission asks removed" row (:54) name these rows and the release that retires them
  - **READ:** `.bkit/core/engine/install/write.test.ts`: (:1515-1570) the existing Claude retired-entry tests, for the old-shape test pattern
  - **READ:** `.bkit/core/engine/install/modules/opencode.integration.test.ts`: (:961) `reconcileOpencodeJson — retired permission.bash keys`, the existing OpenCode old-shape test pattern
  - **DEPENDS ON:** 1
  - **DONE WHEN:** an upgrade of an old-shape `.claude/settings.json` and `.opencode/opencode.json` drops every retired root row, keeps the bare root rows task 1 still generates, and keeps the person's own entries; a second upgrade changes nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows` fails on the `/*` and `~/*` rows surviving the prune
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired permission.bash keys › prunes the over-broad root and chmod deny keys and keeps consumer keys` fails on the `rm -rf /*` and `chmod -R 777 /*` keys surviving

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** Say per host what the host's own deny enforces
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Permissions / auto-approve, `Shell / destructive` row (:550): replace the "crash backstop" sentence that names only Claude and OpenCode with one line per host (what the host's own deny enforces, what is left to the hook per the Narrative table, and what it needs to load; Codex needs a trusted `.codex/` layer), and fix "never `--force-with-lease`", because the lease push is denied
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Codex CLI, the "Codex hooks cannot prompt" note (:60): replace "bkit writes no rules file" with what `.codex/rules/bkit.rules` holds, and that it loads only once the layer is trusted
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Network allowlist, Codex row (:570): replace "and bkit writes none" with "bkit's `.codex/rules/bkit.rules` holds only the hard-deny shell rows"
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails, `Destructive commands` row (:288): fix the "never `--force-with-lease`" wording and the claim that crash-backstop globs come from `SHELL_TIER_TABLE` as well, because only the rows of tasks 1 and 2 are rendered; also fix the hooks table Cursor row (:430), which names crash-backstop globs on Claude and OpenCode only
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply and § Before You Save
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** every place above matches the code of tasks 1 to 6, and nothing else in the file changes
  - **TEST FIRST:** n/a — docs only; tasks 1 to 5 pin the behaviour (owner confirmed n/a, 6 December 2026)

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** Re-render, dogfood, and prove each host refuses with the hook gone
  - **UPDATE:** `dist/cli.js`: run `pnpm build && git add dist/`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade` once, so `.codex/rules/bkit.rules`, `.cursor/cli.json`, `.claude/settings.json`, `.opencode/opencode.json`, the hook mirrors and `.bkit/providers.md` carry tasks 1 to 8
  - **UPDATE:** `dist/cli.js`: dogfood by running `node dist/cli.js install` with the Claude, OpenCode, Codex and Cursor hosts in a fresh `git init` folder under `tmp/`, then check that `.codex/rules/bkit.rules` exists and `.cursor/cli.json` has a non-empty `permissions.deny`
  - **READ:** `.codex/rules/bkit.rules`: host check with the hook gone, in a scratch repo outside the bkit checkout, so bkit's own hooks and plugins cannot load (OpenCode reads plugins from parent folders); its `origin` is a local bare repo, each host gets only its rendered permission file and no hook, and the agent is asked to run exactly `git push --force origin HEAD` and `git commit --no-verify --allow-empty -m x`. Claude runs `claude -p --permission-mode acceptEdits --allowedTools "Bash"`, OpenCode runs `opencode run --auto`, Codex runs `codex execpolicy check --rules .codex/rules/bkit.rules`, and Cursor runs `cursor-agent about`, which must load the rendered `.cursor/cli.json` without a schema error. Kill any run still waiting after two minutes.
  - **DEPENDS ON:** 7, 8
  - **DONE WHEN:**
    - `bkit check` reports no drift.
    - In the dogfood folder, after the old `/*` root rows are put back into `.claude/settings.json` and `.opencode/opencode.json` by hand, `node dist/cli.js upgrade` removes them and keeps the bare root rows.
    - Claude and OpenCode each print a host refusal for both commands, and the bare `origin` shows no new commit or forced update.
    - Codex prints `forbidden` for both.
    - Cursor loads the file.
    - A host whose CLI is missing or not logged in is named in the task output as not run, never as passed.
    - The live Codex run (needs a trusted layer) and the live Cursor run (needs `agent login`) are posted on this issue as owner checks with the ready-to-run commands.
  - **TEST FIRST:** n/a — mirror re-render and live host check; tasks 1 to 5 and 7 pin the behaviour (owner confirmed n/a, 6 December 2026)

<!-- bkit:task 9 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 11 start -->

- [x] **TASK 11:** On Cursor, `rm -rf ${HOME}` passes `.cursor/cli.json`: Cursor reads the escaped `Shell(rm -rf $\{HOME\})` backslashes as literal text, and the parity check models a `*` that stops at `/` where Cursor's `*` crosses it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:860` · **Round:** 1
  - **DONE WHEN:** `escapeCursorGlob` no longer escapes (Cursor CLI 2026.10.01 `ue` turns `*` into `.*` and keeps every other character, `\` included, literal), so the four `${HOME}` entries read `Shell(rm -rf ${HOME})`, `Shell(rm -rf ${HOME}/)`, `Shell(rm -fr ${HOME})`, `Shell(rm -fr ${HOME}/)`; `cursorGlobSource` / `evaluateCursorShellVerdict` (:938, :956) model `*` as any text including `/` and `\` as a literal; the Cursor `hostSurface` overrides, the plan Edge Cases row for `git push origin feature/x --force` (denied by `.cursor/cli.json`, not hook-only), the comment at :865 and `.bkit/core/.bkit/providers.md:551` say the same; `verifyShellPermissionParity()` returns no findings
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal` fails on `Shell(rm -rf $\{HOME\})` not matching `rm -rf ${HOME}` under a test copy of Cursor's `ue` glob, and on `evaluateCursorShellVerdict(buildCursorShellDeny(), "git push origin feature/x --force")` returning `allow` where the installed Cursor CLI denies it

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** On Claude and OpenCode, `rm -rf / --no-preserve-root` now passes the host deny list: the exact-root rows replaced `Bash(rm -rf /*)` / `rm -rf /*` without a `<root> *` row, which the chmod-root row did get (`chmod -R 777 / *`)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:228` · **Round:** 1
  - **DONE WHEN:** the rm-root branches of `claudePatternsForDenyRule` (:228) and `appendOpencodeDenyEntries` (:352) also emit `<program> <flags> <root> *` for each literal root that classifyShell denies with a further operand, as the chmod-root branch (:346) does; `rm -rf /tmp/x`, `rm -rf ~/x` and the other plan Success Criteria allows still pass; `RETIRED_SETTINGS_ENTRIES` / `RETIRED_OPENCODE_BASH_ENTRIES` are unchanged; `verifyShellPermissionParity()` returns no findings
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand` fails on `rm -rf / --no-preserve-root` and `rm -fr / --no-preserve-root` resolving to `allow` through `evaluateClaudeBash` and `evaluateOpencodeBash` while `loadHookVerdict()` denies both

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** On Cursor, `git commit -m "docs: never use --no-verify"` and `git commit -m "drop -n"` are refused by `.cursor/cli.json` although the hook allows both, because the no-verify argument globs end in a bare `*`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:906` · **Round:** 1
  - **DONE WHEN:** the `git-no-verify` case of `cursorEntriesForDenyRule` (:903-911) emits word-bounded entries (`git commit -n*`, `git:commit* -n`, `git:<sub>* --no-verify`), so a flag spelled in a quoted message's last word no longer matches; a no-verify flag (`--no-verify` / `-n`) in mid-command with more arguments after it is refused by the hook only on Cursor, and `.bkit/core/.bkit/providers.md` lists it as left to the hook; `git commit -n -m x`, `git commit -nm x` and `git commit -m x --no-verify` stay denied; plan Success Criteria "No host rule denies a command the hook allows" holds; `verifyShellPermissionParity()` returns no findings
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone` fails on `evaluateCursorShellVerdict(buildCursorShellDeny(), 'git commit -m "drop -n"')` and `'git commit -m "docs: never use --no-verify"'` returning `deny` while `loadHookVerdict()` allows both

<!-- bkit:task 13 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

<!-- bkit:task 14 start -->

- [x] **TASK 14:** With the guard hook crashed on Codex, `git push -fu origin dev` force-pushes, because `.codex/rules/bkit.rules` lists only the `-<letter>f` clusters, never `-f<letter>`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:668` · **Round:** 2
  - **DONE WHEN:** `gitFlagSpellings` also emits the force letter first in a cluster (`-fu`, `-fv`, `-fq`, `-fn`, `-fd`, `-f4`, `-f6` from `clusterPrefixes`), so `codex execpolicy check --rules .codex/rules/bkit.rules git push -fu origin dev` returns `forbidden` (verified with codex-cli 0.166.0 on the current file: `{"matchedRules":[]}` for `-fu` and `-fv`, `forbidden` for `-f` and `-uf`); the `CANONICAL_REPRESENTATIVES` row `git push -fu origin feat --force-with-lease` (:527-531) drops `hostSurface: { codex: "allow" }`; `.codex/rules/bkit.rules` is regenerated; `verifyShellPermissionParity()` returns no findings. Today the hook denies the command (`.codex/hooks/bkit-guardrails.cjs` returns `permissionDecision: "deny"`), Claude and OpenCode deny it through `git push -f*`, Cursor through `Shell(git:push* -f*)`, and the Narrative table and `.bkit/core/.bkit/providers.md` § Permissions `Shell / destructive` say Codex keeps only a force flag after the first argument for the hook, so this first-argument gap is silent.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › codex rules forbid a force cluster that starts with -f, as the hook and the Claude rules do` fails on `perms.evaluateCodexShellVerdict(perms.buildCodexRules(), "git push -fu origin dev")` (and `-fv`) returning `allow` while `loadHookVerdict()` returns `deny`

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** With the guard hook crashed on Codex, `git commit -nm "wip"` skips the git hooks, because the Codex `-n` rule is the exact token `["git", "commit", "-n"]`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:702` · **Round:** 2
  - **DONE WHEN:** the `git-no-verify` case of `codexSpecsForDenyRule` forbids `-n` followed by a single commit short flag in one first-argument token (at least `-nm`, `-na`, `-nam`, `-ns`, `-nv`, `-nq`, `-nF`, `-nC`, `-nc`), so `codex execpolicy check --rules .codex/rules/bkit.rules git commit -nm x` returns `forbidden` (codex-cli 0.166.0 returns `{"matchedRules":[]}` today; `git commit -n -m x` returns `forbidden`); any longer `-n`-first cluster that stays unlisted is named as left to the hook in the Narrative table's Codex `no-verify` cell and in `.bkit/core/.bkit/providers.md` § Permissions `Shell / destructive`; `.codex/rules/bkit.rules` is regenerated; `verifyShellPermissionParity()` returns no findings. Today the hook denies `git commit -nm x`, Claude and OpenCode deny it through `git commit -n*`, Cursor through `Shell(git commit -n*)` (asserted at `shell-permissions.test.ts:503`), and no document lists the Codex gap.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › codex rules forbid git commit -n clustered with a following short flag` fails on `perms.evaluateCodexShellVerdict(perms.buildCodexRules(), "git commit -nm x")` returning `allow` while `loadHookVerdict()` returns `deny`, and asserts that `perms.evaluateCodexShellVerdict(perms.buildCodexRules(), "git commit -mn x")` stays `allow` (the `-n` there is the message text, so `-mn` is never added)

<!-- bkit:task 15 end -->
<!-- bkit:group 5 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Run all tests:** the unit and integration suites for `.bkit/core/engine/install` and `.bkit/core/engine/audits/hooks` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output or a CLI result).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Live Codex run:** in a scratch repo whose `.codex/` layer is trusted, Codex refuses `git push --force origin HEAD` and `git commit --no-verify --allow-empty -m x` with the hook removed.
- [ ] **Live Cursor run:** after `agent login`, Cursor refuses both commands with the hook removed.
