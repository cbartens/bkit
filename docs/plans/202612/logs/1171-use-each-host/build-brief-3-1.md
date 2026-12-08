# Brief: group 3 — Hook tidy-up, docs and live proof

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
- Group 3: Hook tidy-up, docs and live proof — this group
  - TASK 6: Delete the `ask` branches that cannot run — open
  - TASK 7: Remove the over-broad root rows from upgraded installs (migration, owner approved 6 December 2026) — open
  - TASK 8: Say per host what the host's own deny enforces — open
  - TASK 9: Re-render, dogfood, and prove each host refuses with the hook gone — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Delete the `ask` branches that cannot run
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

- [ ] **TASK 7:** Remove the over-broad root rows from upgraded installs (migration, owner approved 6 December 2026)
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

- [ ] **TASK 8:** Say per host what the host's own deny enforces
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

- [ ] **TASK 9:** Re-render, dogfood, and prove each host refuses with the hook gone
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

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Stop the Claude and OpenCode root rows denying more than the hook — `.bkit/core/engine/install/shell-permissions.ts`
- TASK 3 (group 1, done): Write Codex's own rules file — `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/engine/install/manifest.ts`
- TASK 5 (group 1, done): Make the parity check cover every host and name each gap — `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/shell-permissions.test.ts`

Reuse Inventory rows left out: 4; Architecture entries left out: 3 — read them in docs/plans/202612/1171-use-each-host-plan.md § Reuse Inventory and § Architecture & Component Changes.
