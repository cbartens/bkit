# Brief: group 4 — Challenge round 1 findings (tests)

Plan: Use each host's own deny list Implementation Plan

## Why and what

### Context & Goals

Finding B2 of [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012), scoped by the owner's [decision of 2026-12-06](https://github.com/cbartens/bkit/issues/1171#issuecomment-7448080705): on every host with a project-level shell deny feature, bkit renders the hard-deny commands that the host's rule syntax can state into that host's own deny list. The host then refuses them even when bkit's guard hook is missing or has crashed. The hook still holds the whole table and covers what each host cannot state, and a parity check names each gap per host. Today only Claude Code and OpenCode carry host deny rows; Codex has no rules file, Cursor's `.cursor/cli.json` is written with `deny: []`, and Antigravity has no repo-level permission file.

The re-check also found that some Claude and OpenCode rows deny more than the hook does (`Bash(rm -rf /*)` treats `*` as any text, so a temp-folder `rm -rf` was refused). This plan fixes that, adds a migration that removes the old rows from existing installs, and removes the hook branches for an `ask` tier that three hosts never receive.

**Related Issues:**

- #1171 — Use each host's own deny list for the hard-deny table (this issue) — https://github.com/cbartens/bkit/issues/1171
- #1012 — Project goals audit (finding B2) — https://github.com/cbartens/bkit/issues/1012
- #1169 — Cut hardening that only stops deliberate bypass (v6.0 to v6.3) — https://github.com/cbartens/bkit/issues/1169
- #1077 — Manage: v6.3 milestone (review R1 is out of scope here) — https://github.com/cbartens/bkit/issues/1077

---

### Narrative

On every host with a project-level shell deny feature, the host itself refuses bkit's hard-deny commands that its rule syntax can state, even when bkit's guard hook is missing or has crashed. The hook still holds the whole table and covers what each host cannot state, and `verifyShellPermissionParity` names each of those gaps per host, so no gap is silent.

How each host matches, checked on 2026-12-06:

<!-- prettier-ignore -->
| Host | Deny feature bkit writes | How it matches | Loads when |
| --- | --- | --- | --- |
| Claude Code | `.claude/settings.json` `permissions.deny` `Bash(<glob>)` | `*` is any text; splits `&&` chains; matches past a leading `VAR=` | always, in an untrusted folder too (live) |
| OpenCode | `.opencode/opencode.json` `permission.bash` `"<glob>": "deny"` | `*` includes `/`; last match wins; splits chains | always (live) |
| Codex | `.codex/rules/bkit.rules` `prefix_rule(..., decision = "forbidden")` (new) | argument prefix only, with alternative lists per position; splits plain `bash -c` chains | only once the project `.codex/` layer is trusted, the same as the hooks |
| Cursor | `.cursor/cli.json` `permissions.deny` `Shell(...)` | `Shell(cmd)` matches the command or any command that starts with `cmd `; `Shell(exe:args)` globs the arguments, where `*` does not cross `/`; splits chains | with the project config (read from the installed CLI's code; not yet run live) |
| Antigravity | none: rules live in user settings or the app's UI |  |  |

Each hard-deny row, sorted per host. "Yes" means the host can state every spelling the hook table lists. "Partly" means some spellings stay with the hook; the gaps are named. "Hook-only" means no host rule.

<!-- prettier-ignore -->
| Row | Claude | OpenCode | Codex | Cursor | Antigravity |
| --- | --- | --- | --- | --- | --- |
| `force-push` | yes | yes | partly: only the flag right after `git push`; a later flag, `-C <path>`, `+refspec` and `--force-with-lease=<ref>` stay with the hook | partly: a later flag only when no argument before it holds `/`; `-C <path>` stays with the hook | hook-only |
| `no-verify` | partly: a `HUSKY=0` prefix and `core.hooksPath` stay with the hook | partly: same | partly: also only the flag right after the subcommand | partly: same as `force-push` | hook-only |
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

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| [#1077](https://github.com/cbartens/bkit/issues/1077) review R1, the hook failing open on an unreadable folder | Fixed in the hook, not in host rules; adds to the goal only | #1077 |
| Shrinking the hook to only what host rules cannot express | A separate judgement call in the #1012 audit | #1012 |
| Keeping a Cursor user's own `permissions.deny` inside a bkit repo | Today's `deny: []` already replaces it | a follow-up issue on request |
| Codex rules with `decision = "prompt"`, and any host rule for the refused-once or production tiers | Would change what the owner sees between hosts | not planned |

## Where it fits

- Group 1: Render the hard-deny table into each host's own deny list — done
  - TASK 1: Stop the Claude and OpenCode root rows denying more than the hook — done
  - TASK 2: Render the always-denied stash row on Claude and OpenCode — done
  - TASK 3: Write Codex's own rules file — done
  - TASK 4: Fill Cursor's deny list — done
  - TASK 5: Make the parity check cover every host and name each gap — done
- Group 2: Align the Codex root-delete test with the plan — done
  - TASK 10: Drop the planned assertion that says the Codex root-delete rule holds no `/*` root — done
- Group 3: Hook tidy-up, docs and live proof — done
  - TASK 6: Delete the `ask` branches that cannot run — done
  - TASK 7: Remove the over-broad root rows from upgraded installs (migration, owner approved 6 December 2026) — done
  - TASK 8: Say per host what the host's own deny enforces — done
  - TASK 9: Re-render, dogfood, and prove each host refuses with the hook gone — done
- Group 4: Challenge round 1 findings — this group
  - TASK 11: On Cursor, `rm -rf ${HOME}` passes `.cursor/cli.json`: Cursor reads the escaped `Shell(rm -rf $\{HOME\})` backslashes as literal text, and the parity check models a `*` that stops at `/` where Cursor's `*` crosses it — open
  - TASK 12: On Claude and OpenCode, `rm -rf / --no-preserve-root` now passes the host deny list: the exact-root rows replaced `Bash(rm -rf /*)` / `rm -rf /*` without a `<root> *` row, which the chmod-root row did get (`chmod -R 777 / *`) — open
  - TASK 13: On Cursor, `git commit -m "docs: never use --no-verify"` and `git commit -m "drop -n"` are refused by `.cursor/cli.json` although the hook allows both, because the no-verify argument globs end in a bare `*` — open

## The work

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** On Cursor, `rm -rf ${HOME}` passes `.cursor/cli.json`: Cursor reads the escaped `Shell(rm -rf $\{HOME\})` backslashes as literal text, and the parity check models a `*` that stops at `/` where Cursor's `*` crosses it
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:860` · **Round:** 1
  - **DONE WHEN:** `escapeCursorGlob` no longer escapes (Cursor CLI 2026.10.01 `ue` turns `*` into `.*` and keeps every other character, `\` included, literal), so the four `${HOME}` entries read `Shell(rm -rf ${HOME})`, `Shell(rm -rf ${HOME}/)`, `Shell(rm -fr ${HOME})`, `Shell(rm -fr ${HOME}/)`; `cursorGlobSource` / `evaluateCursorShellVerdict` (:938, :956) model `*` as any text including `/` and `\` as a literal; the Cursor `hostSurface` overrides, the plan Edge Cases row for `git push origin feature/x --force` (denied by `.cursor/cli.json`, not hook-only), the comment at :865 and `.bkit/core/.bkit/providers.md:551` say the same; `verifyShellPermissionParity()` returns no findings
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal` fails on `Shell(rm -rf $\{HOME\})` not matching `rm -rf ${HOME}` under a test copy of Cursor's `ue` glob, and on `evaluateCursorShellVerdict(buildCursorShellDeny(), "git push origin feature/x --force")` returning `allow` where the installed Cursor CLI denies it
<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->
- [ ] **TASK 12:** On Claude and OpenCode, `rm -rf / --no-preserve-root` now passes the host deny list: the exact-root rows replaced `Bash(rm -rf /*)` / `rm -rf /*` without a `<root> *` row, which the chmod-root row did get (`chmod -R 777 / *`)
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:228` · **Round:** 1
  - **DONE WHEN:** the rm-root branches of `claudePatternsForDenyRule` (:228) and `appendOpencodeDenyEntries` (:352) also emit `<program> <flags> <root> *` for each literal root that classifyShell denies with a further operand, as the chmod-root branch (:346) does; `rm -rf /tmp/x`, `rm -rf ~/x` and the other plan Success Criteria allows still pass; `RETIRED_SETTINGS_ENTRIES` / `RETIRED_OPENCODE_BASH_ENTRIES` are unchanged; `verifyShellPermissionParity()` returns no findings
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand` fails on `rm -rf / --no-preserve-root` and `rm -fr / --no-preserve-root` resolving to `allow` through `evaluateClaudeBash` and `evaluateOpencodeBash` while `loadHookVerdict()` denies both
<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** On Cursor, `git commit -m "docs: never use --no-verify"` and `git commit -m "drop -n"` are refused by `.cursor/cli.json` although the hook allows both, because the no-verify argument globs end in a bare `*`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:906` · **Round:** 1
  - **DONE WHEN:** the `git-no-verify` case of `cursorEntriesForDenyRule` (:903-911) emits word-bounded entries that mirror the Claude rows of the same rule (`git commit -n*`, `git commit * -n`, `git commit * -n *`, `git * --no-verify`, `git * --no-verify *`), so a flag spelled in a quoted message's last word no longer matches; `git commit -n -m x`, `git commit -nm x` and `git commit -m x --no-verify` stay denied; plan Success Criteria "No host rule denies a command the hook allows" holds; `verifyShellPermissionParity()` returns no findings
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone` fails on `evaluateCursorShellVerdict(buildCursorShellDeny(), 'git commit -m "drop -n"')` and `'git commit -m "docs: never use --no-verify"'` returning `deny` while `loadHookVerdict()` allows both
<!-- bkit:task 13 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Generated Claude and OpenCode rows allow `rm -rf` and `chmod -R 777` on a path below the root or home folder | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 1 |
| Generated Claude and OpenCode rows still deny the bare `rm -rf` root and home forms and `chmod -R 777 /` | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 1 |
| Generated Claude and OpenCode rows deny `git stash drop` and `git stash clear`, with and without global git options | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| `buildCodexRules` writes one `forbidden` `prefix_rule` per rendered row, each with `match` and `not_match` examples | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 3 |
| Every Codex `match` example is denied by `classifyShell`, and every `not_match` example is not | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 3 |
| Every Cursor deny entry denies its own sample, and `classifyShell` denies that sample too | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 4 |
| Cursor deny entries leave `rm -rf /tmp/x`, `git push origin HEAD` and `git stash list` alone | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 4 |
| The parity check reports a row that is neither rendered nor on the host's hook-only list | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 5 |
| The parity check reports a broken Codex or Cursor entry the same way it reports a broken Claude row | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 5 |
| The four host surfaces agree with `classifyShell` on every canonical command, with each host's gaps declared | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 5 |
| `buildCodexRules` keeps every root glob, `/*` included, in the Codex root-delete pattern | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 11 |
| shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 12 |
| cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 13 |
