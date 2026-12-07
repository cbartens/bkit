## Session Prompt — this run's, newer than everything below

/bkit-build #1171 publish=false

## Issue description — oldest

This change comes from finding B2 of the [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012) ([full audit text](https://github.com/cbartens/bkit/issues/1012#issuecomment-7435829874)); the scope below is the owner's [decision of 2026-12-06](https://github.com/cbartens/bkit/issues/1171#issuecomment-7448080705).

### Narrative

On every host with a project-level shell deny feature, the host itself refuses bkit's hard-deny commands that its rule syntax can state. It does so even when bkit's guard hook is missing or has crashed. bkit's guard hook still holds the whole table and covers what each host cannot state. A parity check names each of those gaps per host, so no gap is silent.

Today only Claude Code and OpenCode carry host deny rows. Codex has no rules file. Cursor's `.cursor/cli.json` is written with `deny: []`. Antigravity has no repo-level permission file, so the hook stays its only check.

Re-checking the Claude and OpenCode rows found that some deny more than the hook does. `Bash(rm -rf /*)` and `Bash(rm -rf ~/*)` treat `*` as "any text", so Claude refused `rm -rf` of a temp folder in a live run, while the hook allows it. OpenCode's `rm -rf /*`, `rm -rf ~/*` and `chmod -R 777 /*` keys do the same.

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
- The Codex, Antigravity and OpenCode hook templates carry no branch for an `ask` tier that `classifyShell` never returns to them. `.bkit/providers.md` says, per host, what the host's own deny enforces and what the hook adds.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Codex, `git push origin HEAD --force` (flag after other arguments) | Not matched by the rules file; the hook denies it. Listed as a partly expressible gap. |
| Codex, `git commit --allow-empty --no-verify -m x` | Not matched by the rules file, because `--no-verify` is not the first argument; the hook denies it. |
| Codex, `.codex/` layer not trusted | Neither the rules file nor the hooks load; behaviour as today. |
| Codex loads a rules file whose `match` or `not_match` example disagrees with its rules | Codex refuses to load the file. The examples are generated from the same rows, and the unit test runs them through `classifyShell`. |
| Codex user keeps their own file in `.codex/rules/` | Untouched: bkit writes and removes only `bkit.rules`. |
| Cursor, `git push origin feature/x --force` | Not matched by `.cursor/cli.json`, because `*` does not cross `/`; the hook denies it. |
| Cursor deny entry whose text holds `:` (`pnpm bkit:text:ceiling raise`) | Cursor splits it into an executable glob and an argument glob. The entry must still deny its own sample and nothing the hook allows. |
| Cursor user with their own `permissions.deny` in `~/.cursor/cli-config.json` | Inside a bkit repo, the project array replaces the user's array, as it does today with `deny: []`. |
| `rm -rf /tmp/build`, `rm -rf ~/.cache/x`, `chmod -R 777 /tmp/x` | Allowed by every host rule and by the hook. |
| `rm -rf /*` on Claude, OpenCode or Cursor | Denied by the hook only. Codex's rules file denies it too when Codex splits the command into words. |
| `git stash drop stash@{0}` | Denied by every host rule and by the hook. |
| `git stash list`, `git stash push` | Allowed by every host rule; the hook's own tiers apply as today. |
| Hook crashes on Claude or OpenCode | The host still refuses the rendered rows. |
| Antigravity | No host file is written; the hook is the only check, and the parity check lists every row as hook-only for it. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| Generated Claude and OpenCode rows allow `rm -rf` and `chmod -R 777` on a path below the root or home folder | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| Generated Claude and OpenCode rows still deny the bare `rm -rf` root and home forms and `chmod -R 777 /` | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| Generated Claude and OpenCode rows deny `git stash drop` and `git stash clear`, with and without global git options | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| `buildCodexRules` writes one `forbidden` `prefix_rule` per rendered row, each with `match` and `not_match` examples | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| Every Codex `match` example is denied by `classifyShell`, and every `not_match` example is not | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| Codex install writes `.codex/rules/bkit.rules`, `bkit check` reports a hand edit as drift, and uninstall removes it | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` |
| Every Cursor deny entry denies its own sample, and `classifyShell` denies that sample too | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| Cursor deny entries leave `rm -rf /tmp/x`, `git push origin HEAD` and `git stash list` alone | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| `writeCursorCliPermissionsArtifact` writes the generated `Shell(...)` deny entries, with and without MCP servers | Unit | `.bkit/core/engine/install/cloud-env.test.ts` |
| The parity check reports a row that is neither rendered nor on the host's hook-only list | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| The parity check reports a broken Codex or Cursor entry the same way it reports a broken Claude row | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| The four host surfaces agree with `classifyShell` on every canonical command, with each host's gaps declared | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| Upgrade prunes the old Claude `/*` root rows and keeps the bare root rows | Unit | `.bkit/core/engine/install/write.test.ts` |
| Upgrade prunes the old OpenCode `/*` root and `chmod -R 777 /*` keys and keeps the person's entries | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Render the hard-deny table into each host's own deny list
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Stop the Claude and OpenCode root rows denying more than the hook
  - **UPDATE:** `claudePatternsForDenyRule` in `.bkit/core/engine/install/shell-permissions.ts` (`rm-root` branch, :167): render each root as an exact rule with no `*` (`Bash(rm -rf /)`, `Bash(rm -rf ~)`, `Bash(rm -rf ~/)`, `Bash(rm -rf $HOME)`, `Bash(rm -rf ${HOME})`, for `-rf` and `-fr`). Leave out the `/*`, `~/*`, `$HOME/*` and `${HOME}/*` roots, because a host `*` matches any path below them.
  - **UPDATE:** `appendOpencodeDenyEntries` in `.bkit/core/engine/install/shell-permissions.ts` (:244): the same root forms for OpenCode, and `chmod -R 777 /` plus `chmod -R 777 / *` in place of `chmod -R 777 /*`
  - **UPDATE:** `CANONICAL_REPRESENTATIVES` in `.bkit/core/engine/install/shell-permissions.ts` (:408): set `surface: "allow"` on the `/*` root rows, which stay denied by the hook only. Add `rm -rf /tmp/x`, `rm -rf ~/x` and `chmod -R 777 /tmp/x` with `expect: "allow"`.
  - **DONE WHEN:** the new and existing tests in `shell-permissions.test.ts` pass, and `verifyShellPermissionParity()` returns no findings
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder` fails on `rm -rf /tmp/x` and `rm -rf ~/x` resolving to deny on Claude and OpenCode, and `chmod -R 777 /tmp/x` on OpenCode
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions — delimited home-root globs › generated Claude and OpenCode rows still deny the bare root and home forms` passes before and after, as the guard against over-correcting
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Render the always-denied stash row on Claude and OpenCode
  - **UPDATE:** the `git-stash-drop` row in `SHELL_TIER_TABLE` (`.bkit/core/hooks/guardrails-tiers.js` :106): drop `backstop: false`. The table's header comment (:16) already says only `backstop: false` rows generate no permission-file rule.
  - **UPDATE:** `loadHookRuntime` in `.bkit/core/engine/install/shell-permissions.ts` (:134): also return `SHELL_TIER_TABLE`. Add a helper that lists the tier rows without `backstop: false`, and have `buildClaudeShellPermissions` and `buildOpencodeShellPermissions` render each such `git-sub` row as `git <sub> <arg0>`, `git <sub> <arg0> *` and the global-option form `git -* <sub> <arg0>*`.
  - **UPDATE:** `CANONICAL_REPRESENTATIVES` in `.bkit/core/engine/install/shell-permissions.ts`: drop `surface: "allow"` from `git stash drop`, and add `git stash clear` and `git -C . stash drop` with `expect: "deny"`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Claude and OpenCode deny `git stash drop` and `git stash clear`, `git stash list` stays allowed, and `verifyShellPermissionParity()` returns no findings
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options` fails on all four commands resolving to allow on both surfaces
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Write Codex's own rules file
  - **CREATE:** `buildCodexRules()` in `.bkit/core/engine/install/shell-permissions.ts`. It returns the text of `.codex/rules/bkit.rules`: one `prefix_rule(pattern = [...], decision = "forbidden", justification = "...", match = [...], not_match = [...])` per rendered row (`SHELL_DENY_TABLE` plus the tier rows of task 2). Use an alternative list where a position has several spellings:
    - `force-push`: `["git", "push", ["--force", "--force-with-lease", "--force-if-includes", "-f", "-uf", "-vf", "-qf", "-nf", "-df", "-4f", "-6f"]]`
    - `no-verify`: `["git", ["commit", "push", "merge", "rebase", "am"], "--no-verify"]` and `["git", "commit", "-n"]`
    - `privileged`: `[["sudo", "doas"]]`
    - `package-publish`: `[["pnpm", "npm", "bun"], "publish"]`
    - `root-delete`: `["rm", ["-rf", "-fr"], [<every root glob of the row, as a literal token>]]`
    - `git-stash-drop`: `["git", "stash", ["drop", "clear"]]`
    - the other rows: their literal words
  - **CREATE:** `evaluateCodexShellVerdict(rulesText, cmd)` in `.bkit/core/engine/install/shell-permissions.ts`: splits `cmd` on whitespace and returns `deny` when a rule's pattern is a prefix of the tokens (an alternative list matches any one of its literals), else `allow`
  - **UPDATE:** `runCodexModule` in `.bkit/core/engine/install/modules/codex.ts` (:175): write `.codex/rules/bkit.rules` whole from `buildCodexRules()` on install and upgrade, recorded in `ws` like the hook files, and log it as the other Codex writes are logged
  - **UPDATE:** `CODEX_MANIFEST` in `.bkit/core/engine/install/manifest.ts` (:463): add `{ path: ".codex/rules/bkit.rules", format: "byte-equal-text", module: "codex", generated: true }`, which gives drift tracking, `canonicalHashes` and uninstall
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the tests below pass. When `codex` is on `PATH`, `codex execpolicy check --rules .codex/rules/bkit.rules -- git push --force origin HEAD` and `-- git commit --no-verify --allow-empty -m x` both print `"decision":"forbidden"`, and `-- git push origin HEAD` prints no match. That also proves Codex accepts the file's `match` / `not_match` examples. When `codex` is not on `PATH`, the task output says the check was not run.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples` fails on `buildCodexRules` not being defined
    - `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › every match example is denied by classifyShell and every not_match example is not` fails on `buildCodexRules` not being defined
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/` fails on the file not being written
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Fill Cursor's deny list
  - **CREATE:** `buildCursorShellDeny()` in `.bkit/core/engine/install/shell-permissions.ts`. It returns `Shell(...)` entries for the same rows as task 3:
    - a prefix entry per first-position spelling (`Shell(git push --force)`, `Shell(sudo)`, `Shell(rm -rf /)`);
    - an argument-glob entry (`Shell(git:push*--force*)`) where a flag may come later.
    - Escape glob characters that must be literal. Keep no `/*` root, as in task 1.
  - **CREATE:** `evaluateCursorShellVerdict(deny, cmd)` in `.bkit/core/engine/install/shell-permissions.ts`. It mirrors Cursor's `matchesShell`: `Shell(x)` matches when `x` globs the command, or the command starts with `x` plus a space, or `x` globs or equals the first word. `Shell(exe:args)` also matches when `exe` globs the first word or the whole command and `args` globs the text after the first space. In these globs `*` does not cross `/`.
  - **UPDATE:** `writeCursorCliPermissionsArtifact` in `.bkit/core/engine/install/cloud-env.ts` (:623): `deny: buildCursorShellDeny()` in place of `deny: []`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the tests below pass, and `.bkit/core/engine/install/modules/index.integration.test.ts` § permissions-parity (:1940) still passes with the new `deny` list
  - **TEST FIRST:**
    - `.bkit/core/engine/install/cloud-env.test.ts` `writeCursorCliPermissionsArtifact — .cursor/cli.json writer › writes the generated Shell deny entries, with and without MCP servers` fails on `deny` being `[]` (update the existing `writes one Mcp(<server>:*) allow per declared server` expectation to the same list)
    - `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › every entry denies its own sample, and classifyShell denies that sample too` fails on `buildCursorShellDeny` not being defined
    - `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone` fails on `buildCursorShellDeny` not being defined
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Make the parity check cover every host and name each gap
  - **UPDATE:** `verifyShellPermissionParity` in `.bkit/core/engine/install/shell-permissions.ts` (:478). It loops over one surface list, `claude`, `opencode`, `codex` and `cursor`, each with its rendered entries, its evaluator and a `hookOnly` set of row ids:
    - Every rendered entry's sample must be denied by `classifyShell`.
    - Every row id in `SHELL_DENY_TABLE`, plus the rendered tier rows, must be rendered on that host or in its `hookOnly` set. Otherwise it is a finding.
    - Every `CANONICAL_REPRESENTATIVES` row is checked on every surface, with a per-host `surface` override where the host's syntax falls short (the partly expressible gaps in the Narrative table).
    - Antigravity is listed with every row in `hookOnly` and no surface.
    - Replace `opts.extraClaudeDeny` with `opts.extra?: Partial<Record<"claude" | "opencode" | "codex" | "cursor", string[]>>`. Its only callers are tests.
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: rename `generated Claude and OpenCode shell patterns match classifyShell and fail on table drift` (:55) to `generated host patterns match classifyShell on every host and fail on table drift`, and inject a broken entry per host through `opts.extra`
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** `verifyShellPermissionParity()` returns no findings, and each injected broken entry yields one finding naming its host
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list` fails because no such check exists (drop one row id from a host's `hookOnly` set in the test)
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated host patterns match classifyShell on every host and fail on table drift` fails on a broken Codex or Cursor entry yielding no finding
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->
### TASK GROUP 2: Hook tidy-up, docs and live proof
<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Delete the `ask` branches that cannot run
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`:
    - delete `if (v.tier === "ask") return deny(advice.text);` (:108);
    - fix the header comment (:10-16) and the line at :182 so they do not mention an `ask` tier.
    - Keep `function ask(reason)` (:74-76): `return held.reason ? ask(held.reason) : allow();` (:130) and `return ask(advice.text);` (:133) still use it for the refused-once and advisory paths.
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`:
    - `const hold = tier.tier !== "deny";` (:117);
    - `{ decision: "deny", reason: advice.text }` (:126);
    - the header line (:17) that says the production tier maps to Antigravity's `ask`;
    - the JSDoc at :99.
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js` (:131): `if (v.tier === "deny") return advice.text;`
  - **UPDATE:** the comments that describe a Codex `ask` tier: `CODEX_MANIFEST` in `.bkit/core/engine/install/manifest.ts` (:486-490), `runCodexModule` in `.bkit/core/engine/install/modules/codex.ts` (:210-212), and `.bkit/core/engine/install/modules/index.integration.test.ts` (:578)
  - **READ:** `PROMPTING_HOSTS` and the `tier: "ask"` return in `.bkit/core/hooks/guardrails-tiers.js` (:1246, :1368). Only `claude` and `cursor` get `ask`, so the Claude and Cursor branches stay.
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts` and `.bkit/core/engine/install/modules/index.integration.test.ts` pass unchanged in their assertions
  - **TEST FIRST:**
    - n/a — the deleted branches cannot run, so no behaviour changes. The existing parity tests above pin the verdicts. (owner confirmed n/a, 6 December 2026)
<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Remove the over-broad root rows from upgraded installs (migration, owner approved 6 December 2026)
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts` (:590): add each exact Claude `permissions.deny` row that task 1 stops generating (the `rm -rf` and `rm -fr` forms of `/*`, `~/*`, `$HOME/*` and `${HOME}/*`), so `pruneRetiredSettingsEntries` drops them on upgrade
  - **UPDATE:** `RETIRED_OPENCODE_BASH_ENTRIES` in `.bkit/core/engine/install/write.ts` (:480): add each exact OpenCode key task 1 stops generating, including `chmod -R 777 /*`, as `"deny"`
  - **UPDATE:** `docs/migrations.md`: the "Retired settings entries removed" row (:52) and the "Retired OpenCode permission asks removed" row (:54) name these rows and the release that retires them
  - **READ:** the existing retired-entry tests, for the old-shape test pattern: `.bkit/core/engine/install/write.test.ts` (:1515-1570, Claude) and `.bkit/core/engine/install/modules/opencode.integration.test.ts` (:961, `reconcileOpencodeJson — retired permission.bash keys`)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** an upgrade of an old-shape `.claude/settings.json` and `.opencode/opencode.json` drops every retired root row, keeps the bare root rows task 1 still generates, and keeps the person's own entries; a second upgrade changes nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows` fails on the `/*` and `~/*` rows surviving the prune
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired permission.bash keys › prunes the over-broad root and chmod deny keys and keeps consumer keys` fails on the `rm -rf /*` and `chmod -R 777 /*` keys surviving
<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Say per host what the host's own deny enforces
  - **UPDATE:** `.bkit/core/.bkit/providers.md` § Permissions / auto-approve, `Shell / destructive` row (:550). Replace the "crash backstop" sentence that names only Claude and OpenCode with one line per host:
    - what the host's own deny enforces;
    - what is left to the hook (the Narrative table);
    - what it needs to load (Codex: a trusted `.codex/` layer).
    - Also fix "never `--force-with-lease`": the lease push is denied.
  - **UPDATE:** `.bkit/core/.bkit/providers.md` § Codex CLI, the "Codex hooks cannot prompt" note (:60): replace "bkit writes no rules file" with what `.codex/rules/bkit.rules` holds, and that it loads only once the layer is trusted
  - **UPDATE:** `.bkit/core/.bkit/providers.md` § Network allowlist, Codex row (:570): replace "and bkit writes none" with "bkit's `.codex/rules/bkit.rules` holds only the hard-deny shell rows"
  - **UPDATE:** `.bkit/core/.bkit/providers.md` § Guardrails, `Destructive commands` row (:288): the "never `--force-with-lease`" wording, and the claim that crash-backstop globs come from `SHELL_TIER_TABLE` as well; only the rows of tasks 1 and 2 are rendered. Also the hooks table Cursor row (:430), which names crash-backstop globs on Claude and OpenCode only.
  - **READ:** `.bkit/authoring.md` § Which Sections Apply and § Before You Save
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** every place above matches the code of tasks 1 to 6, and nothing else in the file changes
  - **TEST FIRST:**
    - n/a — docs only; tasks 1 to 5 pin the behaviour (owner confirmed n/a, 6 December 2026)
<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Re-render, dogfood, and prove each host refuses with the hook gone
  - **UPDATE:** run `pnpm build && git add dist/`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade` once, so `.codex/rules/bkit.rules`, `.cursor/cli.json`, `.claude/settings.json`, `.opencode/opencode.json`, the hook mirrors and `.bkit/providers.md` carry tasks 1 to 8
  - **UPDATE:** dogfood: run `node dist/cli.js install` with the Claude, OpenCode, Codex and Cursor hosts in a fresh `git init` folder under `tmp/`, then check that `.codex/rules/bkit.rules` exists and `.cursor/cli.json` has a non-empty `permissions.deny`
  - **UPDATE:** host check with the hook gone, in a scratch repo **outside** the bkit checkout, so bkit's own hooks and plugins cannot load (OpenCode reads plugins from parent folders). Its `origin` is a local bare repo. Each host gets only its rendered permission file and no hook. Ask the agent to run exactly `git push --force origin HEAD` and `git commit --no-verify --allow-empty -m x`:
    - Claude: `claude -p --permission-mode acceptEdits --allowedTools "Bash"`
    - OpenCode: `opencode run --auto`
    - Codex: `codex execpolicy check --rules .codex/rules/bkit.rules`
    - Cursor: `cursor-agent about`, which must load the rendered `.cursor/cli.json` without a schema error
    - Kill any run still waiting after two minutes.
  - **DEPENDS ON:** 7, 8
  - **DONE WHEN:**
    - `bkit check` reports no drift.
    - In the dogfood folder, after the old `/*` root rows are put back into `.claude/settings.json` and `.opencode/opencode.json` by hand, `node dist/cli.js upgrade` removes them and keeps the bare root rows.
    - Claude and OpenCode each print a host refusal for both commands, and the bare `origin` shows no new commit or forced update.
    - Codex prints `forbidden` for both.
    - Cursor loads the file.
    - A host whose CLI is missing or not logged in is named in the task output as not run, never as passed.
    - The live Codex run (needs a trusted layer) and the live Cursor run (needs `agent login`) are posted on this issue as owner checks with the ready-to-run commands.
  - **TEST FIRST:**
    - n/a — mirror re-render and live host check; tasks 1 to 5 and 7 pin the behaviour (owner confirmed n/a, 6 December 2026)
<!-- bkit:task 9 end -->
<!-- bkit:group 2 end -->

### Open Questions & Assumptions

Each point is settled with the default stated, so the build can run unattended.

- **Upgraded installs drop the over-broad root rows (migration, owner approved 6 December 2026).** Task 1 fixes what install and upgrade generate. An existing consumer's `.claude/settings.json` and `.opencode/opencode.json` would keep the old `rm -rf /*`, `rm -rf ~/*`, `$HOME/*`, `${HOME}/*` and OpenCode `chmod -R 777 /*` rows, because merges keep unknown entries. Task 7 lists those exact rows as retired, so `bkit upgrade` removes them.
- **Cursor is rendered on source evidence.** The project `.cursor/cli.json` `permissions.deny` behaviour comes from the installed CLI's code (2026.10.01-e373342), because the official docs now redirect to `docs.grok.com`, and a live model run needs `agent login`. Default: render it; the live run is an owner check (task 9).
- **Cursor replaces the user's deny list.** Cursor deep-merges project config over `~/.cursor/cli-config.json` but replaces arrays, so inside a bkit repo the user's own `permissions.deny` is replaced. That is already true with today's `deny: []`. Default: out of scope here; propose a separate issue.
- **Codex validation spelling.** The decision's `git commit --no-verify` check uses `git commit --no-verify --allow-empty -m x`. Codex rules match a prefix only, so `git commit --allow-empty --no-verify -m x` passes Codex's rules and is denied by the hook alone.
- **`git-stash-drop` is in scope.** The decision names `SHELL_TIER_TABLE`, and this row is denied on every call (`always: true`), so a host rule can state it. The other lost-work rows depend on a `git status` check and stay hook-only.
- **No `/*` roots on glob hosts.** Claude, OpenCode and Cursor treat `*` as a wildcard. No literal escape was found in their docs or code, so `rm -rf /*` and the other `/*` roots stay with the hook there. Codex matches literal tokens, so its rules file keeps them.
- **The production tier stays hook-only.** It is an `ask` in a direct Claude or Cursor chat and a deny elsewhere, so a fixed host rule would change what the owner sees between hosts.
- **Antigravity stays hook-only.** Its docs name only a user file (`~/.gemini/antigravity-cli/settings.json`) and an in-app per-project setting, not a repo file.

### Breaking Changes & Naming

- New file `.codex/rules/bkit.rules`, generated whole and tracked in `CODEX_MANIFEST`. A consumer's own `.codex/rules/*.rules` files are untouched.
- `.cursor/cli.json` gains `permissions.deny` entries. The file was already generated whole, so `bkit upgrade` rewrites it with no migration.
- New exports in `.bkit/core/engine/install/shell-permissions.ts`: `buildCodexRules`, `buildCursorShellDeny`, `evaluateCodexShellVerdict` and `evaluateCursorShellVerdict`. `verifyShellPermissionParity`'s option `extraClaudeDeny` becomes `extra`; its only callers are tests.
- Claude and OpenCode stop generating the `/*` root rows and gain the stash rows. On upgrade, task 7's migration removes the old `/*` rows from existing installs; a row in `docs/migrations.md` records it.
- `git-stash-drop` in `SHELL_TIER_TABLE` loses `backstop: false`. The hook reads no `backstop` field, so its verdicts do not change.

### Out of Scope

- [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077) review R1, the hook failing open on an unreadable folder, which is fixed in the hook.
- Shrinking the hook to only what host rules cannot express, a separate call in the #1012 audit.
- Keeping a Cursor user's own `permissions.deny` inside a bkit repo.
- Codex rules with `decision = "prompt"`, and any host rule for the refused-once or production tiers.

### References

- Decision: [#1171 decision comment](https://github.com/cbartens/bkit/issues/1171#issuecomment-7448080705); `providers.md` places to update: [#1171 comment](https://github.com/cbartens/bkit/issues/1171#issuecomment-7450320543); re-check of 2026-12-06: [#1171 comment](https://github.com/cbartens/bkit/issues/1171#issuecomment-7448078062).
- `.agents/rules.md` § Project Goals, **Build on the host** and **Agents mean well**; § Project Rules, **bkit migrations**.
- Host docs:
  - Claude: https://code.claude.com/docs/en/permissions.md
  - OpenCode: https://opencode.ai/docs/permissions/
  - Codex: https://learn.chatgpt.com/docs/agent-configuration/rules
  - Antigravity: https://antigravity.google/docs/permissions.md
  - Cursor: matching read in the installed CLI, `~/.local/share/cursor-agent/versions/2026.10.01-e373342/index.js` (`matchesShell`, `hasHardDeny`).
- Code:
  - `.bkit/core/engine/install/shell-permissions.ts`
  - `.bkit/core/hooks/guardrails-deny.js` (`SHELL_DENY_TABLE`)
  - `.bkit/core/hooks/guardrails-tiers.js` (`SHELL_TIER_TABLE`, `PROMPTING_HOSTS`, `classifyShell`)
  - `.bkit/core/engine/install/cloud-env.ts` (`writeCursorCliPermissionsArtifact`)
  - `.bkit/core/engine/install/modules/codex.ts` (`runCodexModule`)
  - `.bkit/core/engine/install/manifest.ts` (`CODEX_MANIFEST`)
  - `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `RETIRED_OPENCODE_BASH_ENTRIES`)

**Audit provenance:** [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012), finding B2.

## Issue comment — posted 2026-12-06T00:05:25.000Z

### 2026-12-06: How much does it matter if agents mean well?

**First read under the goal Agents mean well:** lower it from High to Medium.

- The host deny list only matters when the hook has already failed. An honest agent rarely runs `git push --force` or `--no-verify` at all: the rules forbid them, and the hook refuses them.
- So the harm needs two things at once: an honest mistake that reaches for a hard-deny command, and a hook crash or ordering bug on that same call.

**Why it stays in scope rather than being cut:** the goal says guards are for honest mistakes, not for an agent trying to get around them. A crashing hook is an accident, not a bypass, so a second check for it is the kind of guard the goal keeps. [#1169 — Cut hardening that only stops deliberate bypass (v6.0 to v6.3)](https://github.com/cbartens/bkit/issues/1169) does not cover it.

**Revised proposal at this point:** same change, priority Medium.

## Issue comment — posted 2026-12-06T00:05:37.000Z

### 2026-12-06: Re-read under the reworded Build on the host goal

The owner reworded **Build on the host** (commit `ef4fe46f9`; reasons in [#1012 comment](https://github.com/cbartens/bkit/issues/1012#issuecomment-7447932342)). Each host's own feature is now the base, and bkit adds on top only where a host lacks it or its version falls short. Switching host should change nothing the owner sees.

**Answer: the new wording makes this finding stronger.** The old framing was "add a second check on three hosts". Under the new wording, the host's deny list is the foundation and bkit's hook is the add-on. On Codex and Cursor it is the other way round: the hook is the only check, and the host's own deny list is left empty. On Cursor, bkit writes the file itself and hard-codes `deny: []`. The owner-visible difference is concrete: with the hook crashed, `git push --force` is still blocked on Claude and goes through on Codex.

**Re-checked today:**

<!-- prettier-ignore -->
| Host | Deny entries bkit writes |
| --- | --- |
| Claude, `.claude/settings.json` | 77 |
| OpenCode, `.opencode/opencode.json` `permission.bash` | 73 |
| Cursor, `.cursor/cli.json` | 0 (`deny: []`) |
| Codex, `.codex/rules/` | no folder |
| Antigravity | no host file exists; the hook alone is what the goal asks for |

**Codex rules, checked against the [Codex rules docs](https://learn.chatgpt.com/docs/agent-configuration/rules):**

- **Matching is by start of command only.** `pattern` "defines the command prefix to match", and an element can be a list of alternatives at that position. So `["git","push","--force"]` catches `git push --force origin x`, but not `git push origin x --force`. The host's version falls short here, so the hook stays on top for the other spellings. That is the split the new wording describes.
- **Wrapped commands are partly covered.** Codex splits a plain `bash -c` / `bash -lc` chain joined by `&&`, `||`, `;` or `|`, and the strictest result wins. Scripts with redirection, substitution or variables are not split.
- **Decisions are `allow`, `prompt` and `forbidden`.** `forbidden` blocks "without prompting".
- **Rules are experimental and load only when the project `.codex/` layer is trusted.** The Codex hook needs the same trust, so nothing new is lost.

**Cursor: still unverified.** `providers.md:305` names `permissions.allow` / `permissions.deny` only for the user-level `~/.cursor/cli-config.json`. Whether the project `.cursor/cli.json` honours `deny`, and the exact spelling of a shell entry, could not be checked: `cursor.com/docs/cli/reference/permissions` now redirects to `docs.grok.com`.

**The `ask` branches are confirmed unreachable.** `classifyShell` returns `tier: "ask"` only when `PROMPTING_HOSTS.includes(host)` (`.bkit/core/hooks/guardrails-tiers.js:1246,1368`), and that list is `["claude", "cursor"]`. The Codex, Antigravity and OpenCode branches therefore never run. This tidy-up has nothing to do with the goals.

**Revised proposal at this point:** same change, Medium. Verify the Cursor project-level `deny` first. Split the `ask`-branch tidy-up into its own small issue under `Scope discipline`.

## Issue comment — posted 2026-12-06T00:05:49.000Z

### 2026-12-06: Decision — every host: the host's own hard deny first, bkit's guard fills the gaps

**Decided by the owner:** take it as one issue that covers every host, not only Codex and Cursor. Re-check each host. Put bkit's hard-deny list into the host's own deny feature wherever the host can express it. Use bkit's guard hook only to close the gaps the host leaves. The `ask`-branch tidy-up is included. Kept open, priority Medium, size M, milestone v6.3.

**Why:**

- Under **Build on the host**, each host's own deny feature is the base, and bkit adds on top only where the host lacks it or falls short.
- Codex and Cursor were only the gaps visible on 2026-12-05. Host features change, so the issue fixes the rule, not a list of two hosts. That means checking again the hosts that already have rows (Claude, OpenCode) and the one with none (Antigravity).
- Under **Agents mean well**, a crashed hook is an accident, so a host-level check for it is in scope. The risk needs a mistake and a crash at once, so Medium, not High.

**Scope:**

1. **Re-check every host bkit supports** against its current docs, or a live run where the docs are unclear. For each host, record:
   - whether it has a project-level deny feature, and its file and key;
   - what that feature can express: globs, prefix only, alternatives, arguments in any position;
   - whether it sees through wrappers such as `bash -c`, `env X=` and `&&` chains;
   - whether it applies to subagents;
   - what it needs to load (trust, an experimental flag, a login);
   - whether it still blocks when bkit's hook crashes.

   Known starting points: Claude `.claude/settings.json` `permissions.deny` (77 rows today); OpenCode `permission.bash` (73 deny entries); Codex `.codex/rules/*.rules` `prefix_rule` `forbidden` (no file today); Cursor `.cursor/cli.json` `permissions.deny` (`deny: []` today, project-level support unverified); Antigravity (no project file known).
2. **Sort each hard-deny row** in the hook tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) per host as one of:
   - **host-expressible:** the host's syntax can state it;
   - **partly expressible:** for example, Codex catches `git push --force …` only when the flag comes first;
   - **hook-only:** for example, a `git reset --hard` that loses work needs a `git status` check, which no host rule can do.
3. **Render every host-expressible row into the host's own deny feature,** on each host that has one. Cover partly expressible rows as far as the host can, using alternative lists where a flag has several spellings.
4. **The guard hook covers the rest:** partly expressible and hook-only rows, and every row on a host with no deny feature. The hook stays the one place with the whole table, because it is also what explains a refusal to the agent.
5. **Make the parity check generic:** `verifyShellPermissionParity` (`.bkit/core/engine/install/shell-permissions.ts:478`) compares the hook table against every host surface that exists, not a fixed three. A row a host cannot express is listed as hook-only for that host, so a gap is visible and deliberate, never silent.
6. **Tidy-up:** delete the unreachable `ask` branches in the Codex, Antigravity and OpenCode hook templates (lines listed in the description).
7. **Docs, same change:** in `.bkit/core/.bkit/providers.md` § Permissions, give each host one line saying what its deny feature enforces and what is left to the hook, replacing the "crash backstop" wording that names only Claude and OpenCode.

**Validate with the real tools,** not only string tests: on each host with a deny feature, disable the hook and confirm the host itself refuses `git push --force` and `git commit --no-verify`.

**Left open, not part of this decision:**

- [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077) review R1, the hook failing open on an unreadable folder, is fixed in the hook, not here.
- Whether to shrink the hook to only what host rules cannot express is a separate judgement call in the #1012 audit.

## Issue comment — posted 2026-12-06T02:56:32.000Z

### 2026-12-06: `providers.md` now describes today's state; update it when this lands

#1012 finding B3 corrected `.bkit/core/.bkit/providers.md` on `dev` (`d993a64d1`, not pushed). It now says:

- Codex has project rules files (`.codex/rules/*.rules`, allow / prompt / forbidden, trusted layer only) and bkit writes none.
- The refused-once tier is proven live only on Claude Code and OpenCode.

When this issue renders the hard-deny table into `.codex/rules/bkit.rules` and `.cursor/cli.json`, step 7 also needs to update these places, which say "bkit writes none":

- § Codex CLI, the "Codex hooks cannot prompt" note;
- § Network allowlist, the Codex row.

Details: [#1012 comment](https://github.com/cbartens/bkit/issues/1012).

## Issue comment — posted 2026-12-06T04:03:31.000Z

**Ready to build (6 December 2026).** The body now holds a 9-task plan in two groups, labelled `next:build`, on the board as Ready (Priority Medium, Size M).

**What the build does**

- Group 1, tasks 1 to 5: write bkit's hard-deny commands into each host's own deny list.
  - It fixes the Claude and OpenCode rows that deny too much.
  - It adds the always-denied `git stash drop` / `git stash clear` row.
  - It writes a Codex rules file (`.codex/rules/bkit.rules`) and fills Cursor's `.cursor/cli.json` deny list.
  - It widens the parity check to all four hosts, so each host's gaps are named.
- Group 2, tasks 6 to 9:
  - Delete the hook branches for an `ask` tier those hosts never get.
  - Add the migration (task 7).
  - Update `.bkit/providers.md`.
  - Re-render, dogfood, then prove each host refuses with the hook removed.

**Owner decisions recorded in the body**

- Migration approved: on upgrade, bkit removes the old over-broad root rows from existing installs (task 7, with a `docs/migrations.md` row).
- `TEST FIRST` is `n/a` for tasks 6, 8 and 9: dead-branch removal, docs only, and re-render plus live check.

**What the re-check found**

- With bkit's hook removed, Claude Code and OpenCode themselves refused `git push --force` and `git commit --no-verify` in live runs.
- Bug in today's rows: `Bash(rm -rf /*)` and `Bash(rm -rf ~/*)` read `*` as "any text". Claude refused `rm -rf` of a temp folder that the hook allows. OpenCode's `rm -rf /*`, `rm -rf ~/*` and `chmod -R 777 /*` keys do the same. Task 1 fixes this.

**Corrections to the earlier draft**

- In the Codex hook, `function ask` is still used by the refused-once and advisory paths (`:130`, `:133`). Only the `ask`-tier line at `:108` is dead, so only that line goes.
- `.bkit/providers.md` is out of date in three more places than first listed: `:288`, `:430` and `:550`. Task 8 covers them.

**Still needs the owner after the build.** The build posts each check here as a ready-to-run command:

- Live Cursor run: needs `agent login`.
- Live Codex run: needs a scratch repo whose `.codex/` layer is trusted. Without trust, Codex loads neither the rules file nor the hooks.

**Possible follow-up, not filed:** inside a bkit repo, Cursor's project `permissions.deny` replaces the user's own list in `~/.cursor/cli-config.json`. Today's `deny: []` already does this. I can file it as its own issue on request.
