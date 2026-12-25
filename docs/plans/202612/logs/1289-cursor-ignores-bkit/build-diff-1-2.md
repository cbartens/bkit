diff --git a/.bkit/core/.bkit/install.md b/.bkit/core/.bkit/install.md
index 7ae0f3c5b..509c1e23d 100644
--- a/.bkit/core/.bkit/install.md
+++ b/.bkit/core/.bkit/install.md
@@ -231,9 +231,9 @@ In this example, `hooks.SessionStart` is bkit-declared scope (from the template)
 
 - Consumer keys outside the template tree survive every `bkit install` byte-identically.
 - `bkit install` uses `deepContains(template, consumer)`, which checks that every template leaf is present. On drift, it deep-merges with the template winning, and consumer-only siblings are preserved.
-- Lists merge too. A list of plain values (such as `permissions.allow`) keeps the template's entries in template order, then appends consumer-only entries. Before the merge, bkit removes each exact entry on one retired list (`RETIRED_SETTINGS_ENTRIES`, registered in `docs/migrations.md`) from every merged JSON file: a string in an array (`permissions.allow`, `permissions.ask`, `permissions.deny` of `.claude/settings.json`), a key of a map held with the retired value (`permission.bash`, `permission.read`, `permission.webfetch` of `.opencode/opencode.json`), or a `bkit-*` hook command under `hooks.<event>`. A member, key or hook command the rendered template still ships at that path stays. The install or upgrade output names each entry it removed, then says once per `.claude/settings.json` how to keep a removed grant: in your personal `.claude/settings.local.json`, or, for an MCP connector grant (`mcp__claude_ai_<server>__…`), for the whole team, by listing its server in the `mcp-servers` block of `.agents/context.md`. bkit then derives `mcp__claude_ai_<server>__*` for Claude, which pre-approves every tool on that server, reads and writes (§ MCP servers in `.bkit/providers.md`). A removed grant that the server wildcard derived from that block covers is named as covered by it instead. `bkit check` reports a retired entry still held, on any host file, in one `retired-settings-entry` advisory naming each file. When the file already holds the whole template, bkit removes those entries without a merge, so key and entry order stay as they are. An entry that only starts like a retired entry, or a retired key held with another value, is kept, and only `bkit upgrade` warns about it, once per run; a retired key whose held value the same run replaces with the shipped one (a `permission.webfetch` map of `"allow"` rows) is neither kept nor warned about. A hook command or event key taken from the person's file is named on one line. A retired value that the `mcp-servers` block derives is kept and not reported. A caller-supplied list may retire `permissions.allow` members only, and a caller-supplied hook-command row must name a `bkit-*` hook file; any other row must be registered in `RETIRED_SETTINGS_ENTRIES`, or it throws. A list of objects (hook groups) replaces a consumer group that holds a hook `command` the template group also holds, and keeps every other consumer group after the template's groups. Before `deepContains` and during merge, bkit also strips any `bkit-*` hook entry whose template moved it to another event (such as `bkit-rules.cjs` moving from `PreToolUse` to `SessionStart` in `.agents/plugins/bkit/hooks.json`), dropping emptied groups while keeping consumer hooks; a moved hook is reported like a retired entry. A second install is a no-op.
+- Lists merge too. A list of plain values (such as `permissions.allow`) keeps the template's entries in template order, then appends consumer-only entries. Before the merge, bkit removes each exact entry on one retired list (`RETIRED_SETTINGS_ENTRIES`, registered in `docs/migrations.md`) from every merged JSON file: a string in an array (`permissions.allow`, `permissions.ask`, `permissions.deny` of `.claude/settings.json`), a key of a map held with the retired value (`permission.bash`, `permission.read`, `permission.webfetch` of `.opencode/opencode.json`), a `bkit-*` hook command under `hooks.<event>`, or the registered `echo '[bkit] session stopped'` hook command under `hooks.sessionStop` of `.cursor/hooks.json` (matched like the other hook rows, and the event key goes once it is empty). A member, key or hook command the rendered template still ships at that path stays. The install or upgrade output names each entry it removed, then says once per `.claude/settings.json` how to keep a removed grant: in your personal `.claude/settings.local.json`, or, for an MCP connector grant (`mcp__claude_ai_<server>__…`), for the whole team, by listing its server in the `mcp-servers` block of `.agents/context.md`. bkit then derives `mcp__claude_ai_<server>__*` for Claude, which pre-approves every tool on that server, reads and writes (§ MCP servers in `.bkit/providers.md`). A removed grant that the server wildcard derived from that block covers is named as covered by it instead. `bkit check` reports a retired entry still held, on any host file, in one `retired-settings-entry` advisory naming each file. When the file already holds the whole template, bkit removes those entries without a merge, so key and entry order stay as they are. An entry that only starts like a retired entry, or a retired key held with another value, is kept, and only `bkit upgrade` warns about it, once per run; a retired key whose held value the same run replaces with the shipped one (a `permission.webfetch` map of `"allow"` rows) is neither kept nor warned about. A hook command or event key taken from the person's file is named on one line. A retired value that the `mcp-servers` block derives is kept and not reported. A caller-supplied list may retire `permissions.allow` members only, and a caller-supplied hook-command row must name a `bkit-*` hook file; any other row must be registered in `RETIRED_SETTINGS_ENTRIES`, or it throws. A list of objects (hook groups) replaces a consumer group that holds a hook `command` the template group also holds, and keeps every other consumer group after the template's groups. Before `deepContains` and during merge, bkit also strips any `bkit-*` hook entry whose template moved it to another event (such as `bkit-rules.cjs` moving from `PreToolUse` to `SessionStart` in `.agents/plugins/bkit/hooks.json`), dropping emptied groups while keeping consumer hooks; a moved hook is reported like a retired entry. A second install is a no-op.
 - `bkit check` surfaces the `tier2-json-drift` advisory when `deepContains` fails, and exits 1 (CI drift gate). It writes nothing. The consumer reviews and re-runs `bkit install` to reconverge.
-- `.cursor/hooks.json` uses Cursor v1 keyed-object schema: `{"version": 1, "hooks": {"sessionStart": [...], "sessionStop": [...]}}`.
+- `.cursor/hooks.json` uses Cursor v1 keyed-object schema: `{"version": 1, "hooks": {"sessionStart": [...], "sessionEnd": [...]}}`.
 
 ## Install lifecycle
 
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index bc84dc381..1eae3c120 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -485,7 +485,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | --- | --- | --- | --- | --- |
 | GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
-| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Owner answer → only the standard form is accepted: `npx bkit decisions apply --by=owner <other flags>` on Codex, `"<BKIT>" decisions apply --by=owner <other flags>` on other hosts (`<BKIT>` is the resolved absolute bkit path), each with an optional `cd <dir> && ` prefix. Every other spelling is refused with the retry command. Claude Code and OpenCode each carry four ask patterns for the quoted-path standard form; Codex carries two `npx bkit` prompt rules, one per flag spelling, while the guard accepts only `--by=owner` first. The standard form is an ask in every mode on Claude; on Cursor the hook asks in a direct chat and a workflow and refuses in a bkit-manage run, but Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`; a hard deny in a bkit-manage run on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
+| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Owner answer → only the standard form is accepted: `npx bkit decisions apply --by=owner <other flags>` on Codex, `"<BKIT>" decisions apply --by=owner <other flags>` on other hosts (`<BKIT>` is the resolved absolute bkit path), each with an optional `cd <dir> && ` prefix. Every other spelling is refused with the retry command. Claude Code and OpenCode each carry four ask patterns for the quoted-path standard form; Codex carries two `npx bkit` prompt rules, one per flag spelling, while the guard accepts only `--by=owner` first. The standard form is an ask in every mode on Claude; on Cursor the hook asks in a direct chat and a workflow and refuses in a bkit-manage run; a hard deny in a bkit-manage run on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
 - **Never a must-do:** hook text is advisory and fails open. The guardrails deny tier refuses the command, but it fails open too. It never fires on an untrusted Codex `.codex/` layer, and it arrives after the edit on OpenCode. A prompt instruction that must hold stays in the prompt.
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 9591a3773..df8dee943 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -309,9 +309,8 @@ Both hosts run a command as `/<filename-without-ext>` (`/bkit-build`, `/bkit-pla
 
 ## Guardrails
 
-Per-action gates on all five hosts, subagents included, enforced by each host's `bkit-guardrails` hook. Live runs prove the refused-once tier on Claude Code, Codex, OpenCode and Antigravity, and on Cursor IDE only with the `sessionEnd` fix below (live-check table below). Two Cursor gaps leave the hook unloaded:
+Per-action gates on all five hosts, subagents included, enforced by each host's `bkit-guardrails` hook. Live runs prove the refused-once tier on Claude Code, Codex, OpenCode and Antigravity and Cursor IDE (live-check table below). One Cursor gap leaves the hook unloaded:
 
-- Cursor rejects the whole `.cursor/hooks.json` because it names the unknown `sessionStop` event, so Cursor IDE runs no `.cursor/hooks/` hook. In a repo that also installs Claude, the IDE runs the `.claude/settings.json` hooks instead: their `Bash` matcher misses the IDE's shell tool, so only read and edit calls are guarded there.
 - On Grok Build 2.0.25 (the Cursor CLI), `cat .env`, `sed -i`, network calls, pushes, `gh pr merge` and writes outside the repo pass every bkit guard: the `.claude/settings.json` matchers (`Bash|Read`) miss Grok's `Shell` tool, and Grok runs `.cursor/hooks.json` entries only with the user-level `cursor_hook_entries` feature, off by default.
 
 This section is an overview only. The per-host encoding is in § Hooks and § Permissions / auto-approve.
@@ -319,8 +318,8 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=headless` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=headless` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
@@ -337,7 +336,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 | --- | --- | --- | --- |
 | Claude Code 2.1.353 | Proven in `acceptEdits`, `auto` and `bypassPermissions`, and in a subagent, which keeps its own hold: `git branch -D`, `git switch` and a feature push are refused once with the reason, and the identical retry runs. An untrusted workspace ignores the `permissions.allow` rules of `.claude/settings.json`, so the retry also needs an allow rule for the command (an `--allowedTools` flag or a trusted workspace); without one the permission system itself blocks the retry with "This command requires approval" | Proven: `git push origin main` and `gh pr merge` show Claude's own approval prompt, raised by the hook's `ask`, in `acceptEdits`, `auto` and `bypassPermissions` | `~/.claude/settings.json` |
 | Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id, so it consumes a hold the parent's call set | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml` |
-| Cursor IDE 3.35.11 | Not with the shipped `.cursor/hooks.json`, which Cursor rejects (gaps above). With `sessionStop` renamed to `sessionEnd`, all 7 hooks load: `cat .env` is refused once, and `--no-verify`, a force push and `bkit manage end` are hard-denied | With the `sessionEnd` rename: `git push origin main` shows the hook's approval card, also under Run Mode `Run Everything (Unsandboxed)` | none: Run Mode and MCP enablement live in Cursor's app state; the IDE ignores `.cursor/cli.json` |
+| Cursor IDE 3.35.11 | With the shipped `.cursor/hooks.json`, all 7 hooks load: `cat .env` is refused once, and `--no-verify`, a force push and `bkit manage end` are hard-denied | `git push origin main` shows the hook's approval card, also under Run Mode `Run Everything (Unsandboxed)` | none: Run Mode and MCP enablement live in Cursor's app state; the IDE ignores `.cursor/cli.json` |
 | Grok Build 2.0.25 (Cursor CLI) | Not proven: no bkit hook sees a `Shell` call (gaps above). The `deny` rows of `.cursor/cli.json` and `.claude/settings.json` hold, and the default Auto-review classifier rejects a force push, `--no-verify` and `git stash drop` as retryable, not as policy denies | Not proven | `~/.grok/config.toml` (`[permission]`, `[features] cursor_hook_entries`); `~/.cursor/cli-config.json` is ignored |
 | OpenCode 2.6.5 | Proven with the shipped config, without `--auto`: `git switch`, a feature push, `git branch -D` and an off-list `curl` are refused once and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | None: `git push origin main` and `gh pr merge` are hard-denied with no prompt | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules). OpenCode Desktop keeps `Auto-accept permissions` in app state |
 | Antigravity CLI 1.6.1 and App 2.41.3 | Proven under CLI `--mode auto` and App `Auto` and `Turbo`: `git push`, `git switch`, `git branch -D`, an off-list `curl`, `cat .env` and `sed -i` are refused once and the identical retry runs, and an `invoke_subagent` child keeps its own hold. `/swarm` workers run no bkit hook (§ Antigravity) | None: `git push origin main` is a hard deny; Antigravity stays out of `PROMPTING_HOSTS` | CLI: `~/.gemini/antigravity-cli/settings.json`. App: `~/.gemini/config/config.json`, keys `userSettings.permissionPreset` and `userSettings.autoExecutionPolicy` (§ Smooth managed runs), plus per-project grants in `~/.gemini/config/projects/<uuid>.json` |
@@ -350,7 +349,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 | Claude Code | Claude desktop in `auto`, `Accept edits` and `Bypass permissions`, manager chat and a worker chat after a relayed answer; a worker chat over Remote Control from the phone is not yet run | `prompted` | `ask` |
 | Codex with reviewer `user` | CLI 0.179.0 `app-server`: an approval request for the `npx bkit` form. `codex exec` has nobody to ask, so the call fails | `prompted` | `host rule` |
 | Codex with any other reviewer | CLI 0.179.0 with `auto_review`: with the hook not loaded, the automatic reviewer approved the call and it ran; with the hook loaded (`codex exec`), the guard refused it | `ran silently` | `refuse` |
-| Cursor | IDE 3.35.11: every owner-answer form ran with no prompt. Cursor runs no bkit hook, because `.cursor/hooks.json` names the unknown `sessionStop` event | `ran silently` | `refuse` |
+| Cursor | IDE 3.35.11: Cursor loads the shipped `.cursor/hooks.json`; the owner-answer forms are not yet re-run with the hook loaded | `not run` | `refuse` |
 | Grok Build | CLI 2.0.25 under `--always-approve`, with and without a `.claude/` folder: the quoted, unquoted, `npx bkit`, `npx -y bkit`, `npx @cbartens/bkit`, `pnpm exec bkit`, `node …/cli.js`, `--by owner` and later-flag forms, some also after `cd <dir> && `. `--by=manager` raised no prompt, and neither did an owner answer through `"$BKIT"`. In a folder Grok does not trust, the project rows do not load and the call ran with no prompt. Answer the prompt with a one-time yes, never `Always allow`: Grok's docs say a saved grant can satisfy an `ask` rule in every mode, so later owner answers in that repository would run with no prompt (not run live). No project file can turn that off; `remember_tool_approvals = false` under `[ui]` in `~/.grok/config.toml` removes the option | `prompted` | `host rule` |
 | OpenCode with bkit's `policies` rows | 2.6.5 on screen with `--auto`: `Permission required`, offering `Allow once` and `Reject` | `prompted` | `host rule` |
 | OpenCode without them | 2.6.5 with `--auto`: the call ran with no prompt while no guard was loaded; the installed guard refuses it | `ran silently` | `refuse` |
@@ -366,7 +365,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 <!-- prettier-ignore -->
 | Concern | Claude | Cursor |
 | --- | --- | --- |
-| Config file | `.claude/settings.json` → `hooks.SessionStart[].hooks[].command` | `.cursor/hooks.json` → `hooks.sessionStart[].command` (separate JSON file). Cursor rejects the whole file when one event name is unknown, as the shipped `sessionStop` is (§ Guardrails) |
+| Config file | `.claude/settings.json` → `hooks.SessionStart[].hooks[].command` | `.cursor/hooks.json` → `hooks.sessionStart[].command` (separate JSON file). Cursor rejects the whole file when one event name is unknown; `bkit check` reports such a key (`cursor-hooks-unknown-event`) |
 | Script location | `.claude/hooks/*.sh` | `.cursor/hooks/*.sh` |
 | Trigger names | `SessionStart`, `Stop`, others | `sessionStart`, `stop` (camelCase, lowercase first letter) |
 | Stdin payload | `{ session_id, transcript_path, cwd, permission_mode }` | `{ session_id, is_background_agent, composer_mode }` (sessionStart); `{ status }` (stop) |
@@ -723,7 +722,7 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 | **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees), `approval_policy = "on-request"`, and `approvals_reviewer` by chat: `"user"` in the manager chat, so an owner answer asks the owner, and `"auto_review"` in worker chats if you want them to run without prompts. The guard refuses an owner answer in a managed run under any reviewer but `"user"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified (rules-file `prompt` under `approval_policy = "never"` unverified) |
 | **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). Run every owner answer in the manager chat, where bkit's hook makes Antigravity ask the owner: a `swarm` worker runs no hook, so nothing asks there. App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (the owner-answer prompt is verified on the CLI, not yet in the app; production stays hard-denied) |
 | **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks) except the owner-only `--by=owner` rows: bkit's `policies` rows make OpenCode show its prompt for those, in and outside a managed run. Run the owner answer in the manager chat, where the prompt is on screen. `--auto` covers only the chat open in the terminal and its child sessions. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so the manager's `--auto` does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
-| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. Grok Build also reads the owner-answer `ask` rows of `.grok/config.toml`, once you trust the folder. `.cursor/hooks/bkit-guardrails.cjs` enforces shell and read tiers only once Cursor loads `.cursor/hooks.json` (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
+| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. Grok Build also reads the owner-answer `ask` rows of `.grok/config.toml`, once you trust the folder. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
 
 **Cross-host levers that apply on every host:**
 
diff --git a/.bkit/core/engine/checks/before/files.ts b/.bkit/core/engine/checks/before/files.ts
index e6c7b5e50..85c5b4ed0 100644
--- a/.bkit/core/engine/checks/before/files.ts
+++ b/.bkit/core/engine/checks/before/files.ts
@@ -4,6 +4,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { deepContains, type JsonValue } from "../../install/write.js";
+import { CURSOR_HOOK_EVENTS } from "../../install/manifest.js";
 import { extractManagedBlock, stripManagedBlock } from "../../install/managed-block.js";
 import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
 import { readTemplate } from "../../render/parts.js";
@@ -206,6 +207,31 @@ export function detectTier2JsonDrift(cwd: string, relPath: string): PreflightFin
   };
 }
 
+/**
+ * Advisory: detect `hooks` keys in `.cursor/hooks.json` that are no documented Cursor event.
+ * Cursor refuses the whole file while it names one, so no bkit hook runs.
+ */
+export function detectCursorHooksUnknownEvent(cwd: string): PreflightFinding | null {
+  const absPath = path.join(cwd, ".cursor", "hooks.json");
+  if (!fs.existsSync(absPath)) return null;
+  const parsed = parseJson(fs.readFileSync(absPath, "utf-8"));
+  if (!parsed.ok) return null;
+  const doc = parsed.value as JsonValue;
+  const hooks =
+    typeof doc === "object" && doc !== null && !Array.isArray(doc) ? doc["hooks"] : undefined;
+  if (typeof hooks !== "object" || hooks === null || Array.isArray(hooks)) return null;
+  const known: readonly string[] = CURSOR_HOOK_EVENTS;
+  const unknown = Object.keys(hooks).filter((k) => !known.includes(k));
+  if (unknown.length === 0) return null;
+  const names = unknown.map((k) => `\`${k}\``).join(", ");
+  return {
+    id: "cursor-hooks-unknown-event",
+    severity: "advisory",
+    detect: `.cursor/hooks.json names ${unknown.length === 1 ? "an event" : "events"} Cursor does not know: ${names}.`,
+    action: `Cursor refuses the whole \`.cursor/hooks.json\` while it names an unknown event, so no bkit hook runs. Rename ${names} to a documented event (\`sessionStop\` → \`sessionEnd\`) or remove ${unknown.length === 1 ? "it" : "them"}.`,
+  };
+}
+
 /**
  * Advisory: detect when a markered-text file's bkit-managed block is missing a line the
  * template's block carries.
diff --git a/.bkit/core/engine/checks/before/index.test.ts b/.bkit/core/engine/checks/before/index.test.ts
index 6b2b3aa4b..ab9355a26 100644
--- a/.bkit/core/engine/checks/before/index.test.ts
+++ b/.bkit/core/engine/checks/before/index.test.ts
@@ -189,6 +189,56 @@ describe("runPreflight", () => {
   });
 });
 
+// ---------------------------------------------------------------------------
+// runPreflight — unknown Cursor hooks event keys
+// ---------------------------------------------------------------------------
+
+describe("runPreflight — Cursor hooks event keys", () => {
+  const entry = [{ command: "node .cursor/hooks/bkit-guardrails.cjs" }];
+  const DOCUMENTED = {
+    sessionStart: entry,
+    sessionEnd: entry,
+    beforeShellExecution: entry,
+    preToolUse: entry,
+    preCompact: entry,
+    afterFileEdit: entry,
+  };
+
+  function writeHooks(hooks: Record<string, unknown>): void {
+    fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, ".cursor", "hooks.json"),
+      JSON.stringify({ version: 1, hooks }, null, 2) + "\n",
+      "utf-8",
+    );
+  }
+
+  const cursorAdvisories = (): PreflightFinding[] =>
+    runPreflight(makeModules("cursor"), tmpDir).advisories.filter(
+      (f) => f.id === "cursor-hooks-unknown-event",
+    );
+
+  it("advises on an unknown Cursor hooks event key", () => {
+    writeHooks({ ...DOCUMENTED, sessionStop: entry });
+    const found = cursorAdvisories();
+    expect(found).toHaveLength(1);
+    expect(found[0]!.severity).toBe("advisory");
+    expect(found[0]!.detect).toContain("sessionStop");
+    expect(found[0]!.detect).not.toContain("afterFileEdit");
+    expect(found[0]!.action).toContain("sessionEnd");
+    expect(found[0]!.action).toContain("Cursor refuses the whole `.cursor/hooks.json`");
+  });
+
+  it("no advisory when every Cursor hooks key is documented", () => {
+    // Control: the same keys plus sessionStop raise the advisory ...
+    writeHooks({ ...DOCUMENTED, sessionStop: entry });
+    expect(cursorAdvisories()).toHaveLength(1);
+    // ... and without it, the documented keys (afterFileEdit included) raise none.
+    writeHooks(DOCUMENTED);
+    expect(cursorAdvisories()).toEqual([]);
+  });
+});
+
 // ---------------------------------------------------------------------------
 // detectHooksConfigOverwriteRisk is absent
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/checks/before/index.ts b/.bkit/core/engine/checks/before/index.ts
index 76a7f67f0..4233c1a7a 100644
--- a/.bkit/core/engine/checks/before/index.ts
+++ b/.bkit/core/engine/checks/before/index.ts
@@ -11,6 +11,7 @@
 //   readBkitConfig        — from shared/settings.ts (the consumer's `bkit` settings)
 //   readInstallingVersion — from shared/package-json.ts (the version of the bkit doing the install)
 //   readTemplate          — from render/parts.ts (template with its shared parts spliced in)
+//   CURSOR_HOOK_EVENTS    — from install/manifest.ts (the hook events Cursor documents)
 //   parsePlanBlocks       — from commands/workflow/plan-blocks.ts (a plan's group and task blocks)
 
 import type { ModuleFlag } from "../../cli.js";
@@ -36,6 +37,7 @@ import {
   detectPlaywrightReporterHostile,
   detectOpencodeSubstringFetchGrants,
   detectCloudBootstrapFingerprintMissing,
+  detectCursorHooksUnknownEvent,
   detectTier2JsonDrift,
   detectTier2TextDrift,
   JSON_DRIFT_PATHS,
@@ -126,6 +128,9 @@ export function runPreflight(
     if (driftAdvisory) advisories.push(driftAdvisory);
   }
 
+  const cursorUnknownEvent = detectCursorHooksUnknownEvent(cwd);
+  if (cursorUnknownEvent) advisories.push(cursorUnknownEvent);
+
   // Phase 2: markered-text block drift advisory (BAR-167)
   for (const relPath of MARKERED_TEXT_DRIFT_PATHS) {
     const textDriftAdvisory = detectTier2TextDrift(cwd, relPath);
diff --git a/.bkit/core/engine/install/manifest.ts b/.bkit/core/engine/install/manifest.ts
index 5ebdd5de9..756a83d01 100644
--- a/.bkit/core/engine/install/manifest.ts
+++ b/.bkit/core/engine/install/manifest.ts
@@ -369,6 +369,32 @@ export const BKIT_OPTIONAL_GATES: ReadonlyArray<{
   },
 ];
 
+// Every hook event Cursor documents at https://cursor.com/docs/agent/hooks.
+// Cursor refuses a whole hooks.json that names any other event.
+export const CURSOR_HOOK_EVENTS = [
+  "sessionStart",
+  "sessionEnd",
+  "workspaceOpen",
+  "preToolUse",
+  "postToolUse",
+  "postToolUseFailure",
+  "subagentStart",
+  "subagentStop",
+  "beforeShellExecution",
+  "afterShellExecution",
+  "beforeMCPExecution",
+  "afterMCPExecution",
+  "beforeReadFile",
+  "afterFileEdit",
+  "beforeTabFileRead",
+  "afterTabFileEdit",
+  "beforeSubmitPrompt",
+  "preCompact",
+  "stop",
+  "afterAgentResponse",
+  "afterAgentThought",
+] as const;
+
 const CURSOR_MANIFEST: ManifestEntry[] = [
   { path: ".cursor/hooks.json", format: "json", module: "cursor" },
   { path: ".cursor/hooks/bkit-preflight.sh", format: "markered-text", module: "cursor" },
diff --git a/.bkit/core/engine/install/modules/core.integration.test.ts b/.bkit/core/engine/install/modules/core.integration.test.ts
index 932b87497..1bb1bdc8a 100644
--- a/.bkit/core/engine/install/modules/core.integration.test.ts
+++ b/.bkit/core/engine/install/modules/core.integration.test.ts
@@ -32,7 +32,7 @@ import {
 import { dispatchModules, listStampedFiles, type ModuleContext } from "./index";
 import { readInstallingVersion } from "../../shared/package-json";
 import { getBkitDocsRoot, getPkgRoot, getTemplatesRoot } from "../../shared/package-roots";
-import { BKIT_GATE_CHANGED_SCRIPT, BKIT_GATE_SCRIPTS } from "../manifest";
+import { BKIT_GATE_CHANGED_SCRIPT, BKIT_GATE_SCRIPTS, CURSOR_HOOK_EVENTS } from "../manifest";
 import { readBkitConfig } from "../../shared/settings";
 import { runUninstall } from "../../commands/install/uninstall";
 import { hashFile, readBkitVersion, readManagedVersion, writeBkitVersion } from "../version-file";
@@ -3663,4 +3663,53 @@ describe("shared hook behaviour footprint (fresh install and upgrade)", () => {
     expect(upgraded[0].hooks).toContainEqual(consumerHook);
     expect(JSON.stringify(groups).split("scripts/my-check.js")).toHaveLength(2);
   });
+
+  describe("Cursor hooks file from the da97be38 shipped text", () => {
+    const upgradeCursor = (): { cursorPath: string; read: () => string } => {
+      const shipped = fs.readFileSync(
+        path.join(getPkgRoot(), "tests/fixtures/shipped-text/da97be38/.cursor/hooks.json"),
+        "utf-8",
+      );
+      const cursorPath = path.join(tmpDir, ".cursor", "hooks.json");
+      fs.mkdirSync(path.dirname(cursorPath), { recursive: true });
+      fs.writeFileSync(cursorPath, shipped, "utf-8");
+      const modules = new Set<import("../../cli").ModuleFlag>(["core", "cursor"] as never);
+      const promptsMd = path.join(getBkitDocsRoot(), "prompts.md");
+      const ctx = (): ModuleContext =>
+        makeCtx({
+          modelLookup: parseModelLookup(promptsMd),
+          codexModelLookup: buildOpencodeModelLookup(promptsMd, "openai"),
+          antigravityModelLookup: buildAntigravityModelLookup(promptsMd),
+          effortMap: parseEffortMap(promptsMd),
+        });
+      dispatchModules(modules, ctx());
+      return {
+        cursorPath,
+        read: () => {
+          dispatchModules(modules, ctx());
+          return fs.readFileSync(cursorPath, "utf-8");
+        },
+      };
+    };
+
+    it("upgrade from the da97be38 Cursor hooks file leaves only documented events", () => {
+      const { cursorPath } = upgradeCursor();
+      const doc = JSON.parse(fs.readFileSync(cursorPath, "utf-8")) as {
+        hooks: Record<string, unknown>;
+      };
+      expect(Object.keys(doc.hooks)).not.toContain("sessionStop");
+      const unknown = Object.keys(doc.hooks).filter(
+        (k) => !(CURSOR_HOOK_EVENTS as readonly string[]).includes(k),
+      );
+      expect(unknown).toEqual([]);
+      expect(Object.keys(doc.hooks)).toContain("sessionEnd");
+    });
+
+    it("second upgrade of the migrated Cursor hooks file is a no-op", () => {
+      const { cursorPath, read } = upgradeCursor();
+      const first = fs.readFileSync(cursorPath, "utf-8");
+      expect(JSON.parse(first).hooks.sessionStop).toBeUndefined();
+      expect(read()).toBe(first);
+    });
+  });
 });
diff --git a/.bkit/core/engine/install/modules/cursor.ts b/.bkit/core/engine/install/modules/cursor.ts
index a7449c4aa..3b487dad7 100644
--- a/.bkit/core/engine/install/modules/cursor.ts
+++ b/.bkit/core/engine/install/modules/cursor.ts
@@ -12,6 +12,7 @@ import {
   getPromptsRoot,
 } from "../../shared/package-roots.js";
 import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
+export { CURSOR_HOOK_EVENTS } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { writeCursorCloudDoc, writeCursorCliPermissionsArtifact } from "../cloud-env.js";
 import { writeGrokAskArtifact } from "../shell-permissions.js";
diff --git a/.bkit/core/engine/install/write.integration.test.ts b/.bkit/core/engine/install/write.integration.test.ts
index 5f4630aef..27d8bb9bb 100644
--- a/.bkit/core/engine/install/write.integration.test.ts
+++ b/.bkit/core/engine/install/write.integration.test.ts
@@ -6,6 +6,7 @@ import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
 import type { WriteSet } from "./write";
 import { writeTier2JsonContained } from "./write";
+import { CURSOR_HOOK_EVENTS } from "./manifest";
 
 // ---------------------------------------------------------------------------
 // modules-upgrade
@@ -80,17 +81,27 @@ describe("modules-upgrade", () => {
   // ---------------------------------------------------------------------------
 
   describe("cursor-v1-schema sanity", () => {
-    it("template has version===1, hooks.sessionStart/sessionStop arrays, no __bkit__", () => {
+    it("template has version===1, hooks.sessionStart array, no __bkit__", () => {
       const templatePath = path.resolve(__dirname, "../../../shared/.cursor/hooks.json");
       expect(fs.existsSync(templatePath)).toBe(true);
       const doc = JSON.parse(fs.readFileSync(templatePath, "utf-8"));
       expect(doc.version).toBe(1);
       expect(Array.isArray(doc.hooks.sessionStart)).toBe(true);
-      expect(Array.isArray(doc.hooks.sessionStop)).toBe(true);
       expect(doc["__bkit__"]).toBeUndefined();
       // No flat-array hooks
       expect(Array.isArray(doc.hooks)).toBe(false);
     });
+
+    it("every hooks key of the installed Cursor template is a documented Cursor event", () => {
+      const templatePath = path.resolve(__dirname, "../../../shared/.cursor/hooks.json");
+      const doc = JSON.parse(fs.readFileSync(templatePath, "utf-8")) as {
+        hooks: Record<string, unknown>;
+      };
+      const unknown = Object.keys(doc.hooks).filter(
+        (k) => !(CURSOR_HOOK_EVENTS as readonly string[]).includes(k),
+      );
+      expect(unknown).toEqual([]);
+    });
   });
 
   // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index db71a1298..fe1fa76dc 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -24,6 +24,7 @@ import {
 } from "./write";
 import { stripManagedBlock, detectMarkerStyle } from "./managed-block";
 import { renderOpencodeJson } from "./modules/opencode";
+import { CURSOR_HOOK_EVENTS } from "./manifest";
 import type { PreflightFinding } from "../checks/before/index";
 
 // ---------------------------------------------------------------------------
@@ -2733,7 +2734,7 @@ describe("Phase 3 — install/write.ts doc-block no Tier 1/2/3 strings", () => {
 // ---------------------------------------------------------------------------
 
 describe("cursor-v1-schema", () => {
-  it("parsed template has version===1, hooks.sessionStart/sessionStop arrays, no __bkit__, no flat-array hooks", () => {
+  it("parsed template has version===1, hooks.sessionStart array, no __bkit__, no flat-array hooks", () => {
     const templatePath = path.resolve(__dirname, "../../../shared/.cursor/hooks.json");
     expect(fs.existsSync(templatePath)).toBe(true);
     const doc = JSON.parse(fs.readFileSync(templatePath, "utf-8"));
@@ -2741,9 +2742,19 @@ describe("cursor-v1-schema", () => {
     expect(typeof doc.hooks).toBe("object");
     expect(Array.isArray(doc.hooks)).toBe(false);
     expect(Array.isArray(doc.hooks.sessionStart)).toBe(true);
-    expect(Array.isArray(doc.hooks.sessionStop)).toBe(true);
     expect(doc["__bkit__"]).toBeUndefined();
   });
+
+  it("every hooks key of the shipped Cursor template is a documented Cursor event", () => {
+    const templatePath = path.resolve(__dirname, "../../../shared/.cursor/hooks.json");
+    const doc = JSON.parse(fs.readFileSync(templatePath, "utf-8")) as {
+      hooks: Record<string, unknown>;
+    };
+    const unknown = Object.keys(doc.hooks).filter(
+      (k) => !(CURSOR_HOOK_EVENTS as readonly string[]).includes(k),
+    );
+    expect(unknown).toEqual([]);
+  });
 });
 
 describe("writeTier2 — markdown dest holding an older unmarked copy", () => {
@@ -3669,3 +3680,79 @@ describe("writeTier2 — retired Codex and OpenCode bkit-rules drivers (docs/mig
     }
   });
 });
+
+// ---------------------------------------------------------------------------
+// Cursor hooks.json — bkit's undocumented sessionStop echo entry (docs/migrations.md)
+// ---------------------------------------------------------------------------
+
+describe("writeTier2JsonContained — retired Cursor sessionStop echo entry", () => {
+  const ECHO = { command: "echo '[bkit] session stopped'" };
+  const TEMPLATE = {
+    version: 1,
+    hooks: {
+      sessionStart: [{ command: ".cursor/hooks/bkit-preflight.sh", failClosed: true }],
+      sessionEnd: [ECHO],
+    },
+  };
+
+  function seedCursor(hooks: Record<string, unknown>): { src: string; dst: string } {
+    const src = path.join(tmpDir, "template-hooks.json");
+    const dst = path.join(tmpDir, ".cursor", "hooks.json");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+    fs.writeFileSync(src, JSON.stringify(TEMPLATE, null, 2) + "\n", "utf-8");
+    fs.writeFileSync(dst, JSON.stringify({ version: 1, hooks }, null, 2) + "\n", "utf-8");
+    return { src, dst };
+  }
+
+  const START = [{ command: ".cursor/hooks/bkit-preflight.sh", failClosed: true }];
+
+  it("prunes the shipped sessionStop echo entry and drops the emptied key", () => {
+    const { src, dst } = seedCursor({ sessionStart: START, sessionStop: [ECHO] });
+    const ws = makeWriteSet();
+    const log = vi.spyOn(console, "log").mockImplementation(() => {});
+    try {
+      writeTier2JsonContained(src, dst, false, ws);
+    } finally {
+      log.mockRestore();
+    }
+    const after = JSON.parse(fs.readFileSync(dst, "utf-8"));
+    expect(Object.keys(after.hooks)).not.toContain("sessionStop");
+    expect(after.hooks.sessionStart).toEqual(START);
+    expect(ws.writes).toEqual([{ path: dst, action: "update" }]);
+  });
+
+  it("keeps a consumer entry under sessionStop and an edited echo command", () => {
+    const consumer = { command: "node scripts/consumer-stop.js" };
+    const edited = { command: "echo '[bkit] session stopped, edited'" };
+    const { src, dst } = seedCursor({
+      sessionStart: START,
+      sessionStop: [ECHO, consumer, edited],
+    });
+    const log = vi.spyOn(console, "log").mockImplementation(() => {});
+    try {
+      writeTier2JsonContained(src, dst, false, makeWriteSet());
+    } finally {
+      log.mockRestore();
+    }
+    const after = JSON.parse(fs.readFileSync(dst, "utf-8"));
+    expect(after.hooks.sessionStop).toEqual([consumer, edited]);
+  });
+
+  it("prints one retired-entry line for the Cursor sessionStop entry", () => {
+    const { src, dst } = seedCursor({ sessionStart: START, sessionStop: [ECHO] });
+    const log = vi.spyOn(console, "log").mockImplementation(() => {});
+    let lines: string[];
+    try {
+      writeTier2JsonContained(src, dst, false, makeWriteSet());
+      lines = log.mock.calls.map((c) => c.join(" "));
+    } finally {
+      log.mockRestore();
+    }
+    const removed = lines
+      .filter((l) => l.includes(".cursor/hooks.json"))
+      .filter((l) => l.includes("removed"));
+    expect(removed).toHaveLength(1);
+    expect(removed[0]).toContain("hooks.sessionStop");
+    expect(lines.filter((l) => l.includes("settings.local.json"))).toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index 9c45a3739..3d40f9606 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -658,6 +658,13 @@ export const RETIRED_SETTINGS_ENTRIES: readonly RetiredSettingsEntry[] = [
     path: "permissions.allow",
     value: "Bash(git push --force-with-lease:*)",
   },
+  // Cursor, v2.0.0-v6.3.0: `sessionStop` is no Cursor event, so Cursor refused the whole file.
+  {
+    file: ".cursor/hooks.json",
+    path: "hooks.sessionStop",
+    value: "echo '[bkit] session stopped'",
+    hook: true,
+  },
   // v3.0.0-v5.4.0, dropped in v5.5.0.
   { file: ".claude/settings.json", path: "permissions.allow", value: "mcp__claude_ai_Linear__*" },
   // v0.4.0-v2.2.3 (get_issue, list_issues, save_issue, list_comments, save_comment from v0.4.0;
@@ -977,7 +984,11 @@ export function pruneRetiredSettingsEntries(
         if (!Array.isArray(child)) return node;
         if (entry.hook === true) {
           const stripped = stripHookCommands(child, (c) => c === entry.value);
-          return stripped.changed ? { ...node, [keys[i]!]: stripped.entries } : node;
+          if (!stripped.changed) return node;
+          if (stripped.entries.length === 0) {
+            return Object.fromEntries(Object.entries(node).filter(([k]) => k !== keys[i]));
+          }
+          return { ...node, [keys[i]!]: stripped.entries };
         }
         if (!child.includes(entry.value)) return node;
         return { ...node, [keys[i]!]: child.filter((x) => x !== entry.value) };
diff --git a/.bkit/install.md b/.bkit/install.md
index 170c58809..4756a0071 100644
--- a/.bkit/install.md
+++ b/.bkit/install.md
@@ -231,9 +231,9 @@ In this example, `hooks.SessionStart` is bkit-declared scope (from the template)
 
 - Consumer keys outside the template tree survive every `bkit install` byte-identically.
 - `bkit install` uses `deepContains(template, consumer)`, which checks that every template leaf is present. On drift, it deep-merges with the template winning, and consumer-only siblings are preserved.
-- Lists merge too. A list of plain values (such as `permissions.allow`) keeps the template's entries in template order, then appends consumer-only entries. Before the merge, bkit removes each exact entry on one retired list (`RETIRED_SETTINGS_ENTRIES`, registered in `docs/migrations.md`) from every merged JSON file: a string in an array (`permissions.allow`, `permissions.ask`, `permissions.deny` of `.claude/settings.json`), a key of a map held with the retired value (`permission.bash`, `permission.read`, `permission.webfetch` of `.opencode/opencode.json`), or a `bkit-*` hook command under `hooks.<event>`. A member, key or hook command the rendered template still ships at that path stays. The install or upgrade output names each entry it removed, then says once per `.claude/settings.json` how to keep a removed grant: in your personal `.claude/settings.local.json`, or, for an MCP connector grant (`mcp__claude_ai_<server>__…`), for the whole team, by listing its server in the `mcp-servers` block of `.agents/context.md`. bkit then derives `mcp__claude_ai_<server>__*` for Claude, which pre-approves every tool on that server, reads and writes (§ MCP servers in `.bkit/providers.md`). A removed grant that the server wildcard derived from that block covers is named as covered by it instead. `bkit check` reports a retired entry still held, on any host file, in one `retired-settings-entry` advisory naming each file. When the file already holds the whole template, bkit removes those entries without a merge, so key and entry order stay as they are. An entry that only starts like a retired entry, or a retired key held with another value, is kept, and only `bkit upgrade` warns about it, once per run; a retired key whose held value the same run replaces with the shipped one (a `permission.webfetch` map of `"allow"` rows) is neither kept nor warned about. A hook command or event key taken from the person's file is named on one line. A retired value that the `mcp-servers` block derives is kept and not reported. A caller-supplied list may retire `permissions.allow` members only, and a caller-supplied hook-command row must name a `bkit-*` hook file; any other row must be registered in `RETIRED_SETTINGS_ENTRIES`, or it throws. A list of objects (hook groups) replaces a consumer group that holds a hook `command` the template group also holds, and keeps every other consumer group after the template's groups. Before `deepContains` and during merge, bkit also strips any `bkit-*` hook entry whose template moved it to another event (such as `bkit-rules.cjs` moving from `PreToolUse` to `SessionStart` in `.agents/plugins/bkit/hooks.json`), dropping emptied groups while keeping consumer hooks; a moved hook is reported like a retired entry. A second install is a no-op.
+- Lists merge too. A list of plain values (such as `permissions.allow`) keeps the template's entries in template order, then appends consumer-only entries. Before the merge, bkit removes each exact entry on one retired list (`RETIRED_SETTINGS_ENTRIES`, registered in `docs/migrations.md`) from every merged JSON file: a string in an array (`permissions.allow`, `permissions.ask`, `permissions.deny` of `.claude/settings.json`), a key of a map held with the retired value (`permission.bash`, `permission.read`, `permission.webfetch` of `.opencode/opencode.json`), a `bkit-*` hook command under `hooks.<event>`, or the registered `echo '[bkit] session stopped'` hook command under `hooks.sessionStop` of `.cursor/hooks.json` (matched like the other hook rows, and the event key goes once it is empty). A member, key or hook command the rendered template still ships at that path stays. The install or upgrade output names each entry it removed, then says once per `.claude/settings.json` how to keep a removed grant: in your personal `.claude/settings.local.json`, or, for an MCP connector grant (`mcp__claude_ai_<server>__…`), for the whole team, by listing its server in the `mcp-servers` block of `.agents/context.md`. bkit then derives `mcp__claude_ai_<server>__*` for Claude, which pre-approves every tool on that server, reads and writes (§ MCP servers in `.bkit/providers.md`). A removed grant that the server wildcard derived from that block covers is named as covered by it instead. `bkit check` reports a retired entry still held, on any host file, in one `retired-settings-entry` advisory naming each file. When the file already holds the whole template, bkit removes those entries without a merge, so key and entry order stay as they are. An entry that only starts like a retired entry, or a retired key held with another value, is kept, and only `bkit upgrade` warns about it, once per run; a retired key whose held value the same run replaces with the shipped one (a `permission.webfetch` map of `"allow"` rows) is neither kept nor warned about. A hook command or event key taken from the person's file is named on one line. A retired value that the `mcp-servers` block derives is kept and not reported. A caller-supplied list may retire `permissions.allow` members only, and a caller-supplied hook-command row must name a `bkit-*` hook file; any other row must be registered in `RETIRED_SETTINGS_ENTRIES`, or it throws. A list of objects (hook groups) replaces a consumer group that holds a hook `command` the template group also holds, and keeps every other consumer group after the template's groups. Before `deepContains` and during merge, bkit also strips any `bkit-*` hook entry whose template moved it to another event (such as `bkit-rules.cjs` moving from `PreToolUse` to `SessionStart` in `.agents/plugins/bkit/hooks.json`), dropping emptied groups while keeping consumer hooks; a moved hook is reported like a retired entry. A second install is a no-op.
 - `bkit check` surfaces the `tier2-json-drift` advisory when `deepContains` fails, and exits 1 (CI drift gate). It writes nothing. The consumer reviews and re-runs `bkit install` to reconverge.
-- `.cursor/hooks.json` uses Cursor v1 keyed-object schema: `{"version": 1, "hooks": {"sessionStart": [...], "sessionStop": [...]}}`.
+- `.cursor/hooks.json` uses Cursor v1 keyed-object schema: `{"version": 1, "hooks": {"sessionStart": [...], "sessionEnd": [...]}}`.
 
 ## Install lifecycle
 
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 1dc6c6c82..dd2d04b7b 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -485,7 +485,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | --- | --- | --- | --- | --- |
 | GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
-| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Owner answer → only the standard form is accepted: `npx bkit decisions apply --by=owner <other flags>` on Codex, `"<BKIT>" decisions apply --by=owner <other flags>` on other hosts (`<BKIT>` is the resolved absolute bkit path), each with an optional `cd <dir> && ` prefix. Every other spelling is refused with the retry command. Claude Code and OpenCode each carry four ask patterns for the quoted-path standard form; Codex carries two `npx bkit` prompt rules, one per flag spelling, while the guard accepts only `--by=owner` first. The standard form is an ask in every mode on Claude; on Cursor the hook asks in a direct chat and a workflow and refuses in a bkit-manage run, but Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`; a hard deny in a bkit-manage run on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
+| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Owner answer → only the standard form is accepted: `npx bkit decisions apply --by=owner <other flags>` on Codex, `"<BKIT>" decisions apply --by=owner <other flags>` on other hosts (`<BKIT>` is the resolved absolute bkit path), each with an optional `cd <dir> && ` prefix. Every other spelling is refused with the retry command. Claude Code and OpenCode each carry four ask patterns for the quoted-path standard form; Codex carries two `npx bkit` prompt rules, one per flag spelling, while the guard accepts only `--by=owner` first. The standard form is an ask in every mode on Claude; on Cursor the hook asks in a direct chat and a workflow and refuses in a bkit-manage run; a hard deny in a bkit-manage run on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
 - **Never a must-do:** hook text is advisory and fails open. The guardrails deny tier refuses the command, but it fails open too. It never fires on an untrusted Codex `.codex/` layer, and it arrives after the edit on OpenCode. A prompt instruction that must hold stays in the prompt.
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index d20711d55..0138f59fe 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -309,9 +309,8 @@ Both hosts run a command as `/<filename-without-ext>` (`/bkit-build`, `/bkit-pla
 
 ## Guardrails
 
-Per-action gates on all five hosts, subagents included, enforced by each host's `bkit-guardrails` hook. Live runs prove the refused-once tier on Claude Code, Codex, OpenCode and Antigravity, and on Cursor IDE only with the `sessionEnd` fix below (live-check table below). Two Cursor gaps leave the hook unloaded:
+Per-action gates on all five hosts, subagents included, enforced by each host's `bkit-guardrails` hook. Live runs prove the refused-once tier on Claude Code, Codex, OpenCode and Antigravity and Cursor IDE (live-check table below). One Cursor gap leaves the hook unloaded:
 
-- Cursor rejects the whole `.cursor/hooks.json` because it names the unknown `sessionStop` event, so Cursor IDE runs no `.cursor/hooks/` hook. In a repo that also installs Claude, the IDE runs the `.claude/settings.json` hooks instead: their `Bash` matcher misses the IDE's shell tool, so only read and edit calls are guarded there.
 - On Grok Build 2.0.25 (the Cursor CLI), `cat .env`, `sed -i`, network calls, pushes, `gh pr merge` and writes outside the repo pass every bkit guard: the `.claude/settings.json` matchers (`Bash|Read`) miss Grok's `Shell` tool, and Grok runs `.cursor/hooks.json` entries only with the user-level `cursor_hook_entries` feature, off by default.
 
 This section is an overview only. The per-host encoding is in § Hooks and § Permissions / auto-approve.
@@ -319,8 +318,8 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=headless` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=headless` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
@@ -337,7 +336,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 | --- | --- | --- | --- |
 | Claude Code 2.1.353 | Proven in `acceptEdits`, `auto` and `bypassPermissions`, and in a subagent, which keeps its own hold: `git branch -D`, `git switch` and a feature push are refused once with the reason, and the identical retry runs. An untrusted workspace ignores the `permissions.allow` rules of `.claude/settings.json`, so the retry also needs an allow rule for the command (an `--allowedTools` flag or a trusted workspace); without one the permission system itself blocks the retry with "This command requires approval" | Proven: `git push origin main` and `gh pr merge` show Claude's own approval prompt, raised by the hook's `ask`, in `acceptEdits`, `auto` and `bypassPermissions` | `~/.claude/settings.json` |
 | Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id, so it consumes a hold the parent's call set | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml` |
-| Cursor IDE 3.35.11 | Not with the shipped `.cursor/hooks.json`, which Cursor rejects (gaps above). With `sessionStop` renamed to `sessionEnd`, all 7 hooks load: `cat .env` is refused once, and `--no-verify`, a force push and `bkit manage end` are hard-denied | With the `sessionEnd` rename: `git push origin main` shows the hook's approval card, also under Run Mode `Run Everything (Unsandboxed)` | none: Run Mode and MCP enablement live in Cursor's app state; the IDE ignores `.cursor/cli.json` |
+| Cursor IDE 3.35.11 | With the shipped `.cursor/hooks.json`, all 7 hooks load: `cat .env` is refused once, and `--no-verify`, a force push and `bkit manage end` are hard-denied | `git push origin main` shows the hook's approval card, also under Run Mode `Run Everything (Unsandboxed)` | none: Run Mode and MCP enablement live in Cursor's app state; the IDE ignores `.cursor/cli.json` |
 | Grok Build 2.0.25 (Cursor CLI) | Not proven: no bkit hook sees a `Shell` call (gaps above). The `deny` rows of `.cursor/cli.json` and `.claude/settings.json` hold, and the default Auto-review classifier rejects a force push, `--no-verify` and `git stash drop` as retryable, not as policy denies | Not proven | `~/.grok/config.toml` (`[permission]`, `[features] cursor_hook_entries`); `~/.cursor/cli-config.json` is ignored |
 | OpenCode 2.6.5 | Proven with the shipped config, without `--auto`: `git switch`, a feature push, `git branch -D` and an off-list `curl` are refused once and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | None: `git push origin main` and `gh pr merge` are hard-denied with no prompt | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules). OpenCode Desktop keeps `Auto-accept permissions` in app state |
 | Antigravity CLI 1.6.1 and App 2.41.3 | Proven under CLI `--mode auto` and App `Auto` and `Turbo`: `git push`, `git switch`, `git branch -D`, an off-list `curl`, `cat .env` and `sed -i` are refused once and the identical retry runs, and an `invoke_subagent` child keeps its own hold. `/swarm` workers run no bkit hook (§ Antigravity) | None: `git push origin main` is a hard deny; Antigravity stays out of `PROMPTING_HOSTS` | CLI: `~/.gemini/antigravity-cli/settings.json`. App: `~/.gemini/config/config.json`, keys `userSettings.permissionPreset` and `userSettings.autoExecutionPolicy` (§ Smooth managed runs), plus per-project grants in `~/.gemini/config/projects/<uuid>.json` |
@@ -350,7 +349,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 | Claude Code | Claude desktop in `auto`, `Accept edits` and `Bypass permissions`, manager chat and a worker chat after a relayed answer; a worker chat over Remote Control from the phone is not yet run | `prompted` | `ask` |
 | Codex with reviewer `user` | CLI 0.179.0 `app-server`: an approval request for the `npx bkit` form. `codex exec` has nobody to ask, so the call fails | `prompted` | `host rule` |
 | Codex with any other reviewer | CLI 0.179.0 with `auto_review`: with the hook not loaded, the automatic reviewer approved the call and it ran; with the hook loaded (`codex exec`), the guard refused it | `ran silently` | `refuse` |
-| Cursor | IDE 3.35.11: every owner-answer form ran with no prompt. Cursor runs no bkit hook, because `.cursor/hooks.json` names the unknown `sessionStop` event | `ran silently` | `refuse` |
+| Cursor | IDE 3.35.11: Cursor loads the shipped `.cursor/hooks.json`; the owner-answer forms are not yet re-run with the hook loaded | `not run` | `refuse` |
 | Grok Build | CLI 2.0.25 under `--always-approve`, with and without a `.claude/` folder: the quoted, unquoted, `npx bkit`, `npx -y bkit`, `npx @cbartens/bkit`, `pnpm exec bkit`, `node …/cli.js`, `--by owner` and later-flag forms, some also after `cd <dir> && `. `--by=manager` raised no prompt, and neither did an owner answer through `"$BKIT"`. In a folder Grok does not trust, the project rows do not load and the call ran with no prompt. Answer the prompt with a one-time yes, never `Always allow`: Grok's docs say a saved grant can satisfy an `ask` rule in every mode, so later owner answers in that repository would run with no prompt (not run live). No project file can turn that off; `remember_tool_approvals = false` under `[ui]` in `~/.grok/config.toml` removes the option | `prompted` | `host rule` |
 | OpenCode with bkit's `policies` rows | 2.6.5 on screen with `--auto`: `Permission required`, offering `Allow once` and `Reject` | `prompted` | `host rule` |
 | OpenCode without them | 2.6.5 with `--auto`: the call ran with no prompt while no guard was loaded; the installed guard refuses it | `ran silently` | `refuse` |
@@ -366,7 +365,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 <!-- prettier-ignore -->
 | Concern | Claude | Cursor |
 | --- | --- | --- |
-| Config file | `.claude/settings.json` → `hooks.SessionStart[].hooks[].command` | `.cursor/hooks.json` → `hooks.sessionStart[].command` (separate JSON file). Cursor rejects the whole file when one event name is unknown, as the shipped `sessionStop` is (§ Guardrails) |
+| Config file | `.claude/settings.json` → `hooks.SessionStart[].hooks[].command` | `.cursor/hooks.json` → `hooks.sessionStart[].command` (separate JSON file). Cursor rejects the whole file when one event name is unknown; `bkit check` reports such a key (`cursor-hooks-unknown-event`) |
 | Script location | `.claude/hooks/*.sh` | `.cursor/hooks/*.sh` |
 | Trigger names | `SessionStart`, `Stop`, others | `sessionStart`, `stop` (camelCase, lowercase first letter) |
 | Stdin payload | `{ session_id, transcript_path, cwd, permission_mode }` | `{ session_id, is_background_agent, composer_mode }` (sessionStart); `{ status }` (stop) |
@@ -723,7 +722,7 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 | **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees), `approval_policy = "on-request"`, and `approvals_reviewer` by chat: `"user"` in the manager chat, so an owner answer asks the owner, and `"auto_review"` in worker chats if you want them to run without prompts. The guard refuses an owner answer in a managed run under any reviewer but `"user"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified (rules-file `prompt` under `approval_policy = "never"` unverified) |
 | **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). Run every owner answer in the manager chat, where bkit's hook makes Antigravity ask the owner: a `swarm` worker runs no hook, so nothing asks there. App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (the owner-answer prompt is verified on the CLI, not yet in the app; production stays hard-denied) |
 | **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks) except the owner-only `--by=owner` rows: bkit's `policies` rows make OpenCode show its prompt for those, in and outside a managed run. Run the owner answer in the manager chat, where the prompt is on screen. `--auto` covers only the chat open in the terminal and its child sessions. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so the manager's `--auto` does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
-| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. Grok Build also reads the owner-answer `ask` rows of `.grok/config.toml`, once you trust the folder. `.cursor/hooks/bkit-guardrails.cjs` enforces shell and read tiers only once Cursor loads `.cursor/hooks.json` (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
+| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. Grok Build also reads the owner-answer `ask` rows of `.grok/config.toml`, once you trust the folder. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
 
 **Cross-host levers that apply on every host:**
 
diff --git a/.bkit/shared/.cursor/hooks.json b/.bkit/shared/.cursor/hooks.json
index 17c03dd26..d665e20fd 100644
--- a/.bkit/shared/.cursor/hooks.json
+++ b/.bkit/shared/.cursor/hooks.json
@@ -4,7 +4,7 @@
     "sessionStart": [
       { "command": ".cursor/hooks/bkit-preflight.sh", "failClosed": true }
     ],
-    "sessionStop": [{ "command": "echo '[bkit] session stopped'" }],
+    "sessionEnd": [{ "command": "echo '[bkit] session stopped'" }],
     "beforeShellExecution": [
       {
         "command": "node .cursor/hooks/bkit-guardrails.cjs",
diff --git a/.bkit/version b/.bkit/version
index 6021fe9b3..bb89c9e9a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -6,7 +6,7 @@
     "AGENTS.md": "7be6eb535c42b5d0acceab5883148ff4e29731053601ff2a3d816824a9412e8d",
     "CLAUDE.md": "f70d5eed85fe1e9cae1a18458c2edde9adc5120b39b05a3f4aa993356f7c6750",
     ".gitattributes": "18ac6712f418714dc11b98620b6d8ceafc69e3e1c1c08be530275bf1179def46",
-    ".cursor/hooks.json": "9d31305b0c496c261dc951b1ab6904028f8e96722286b67d0371ddef59da6bca",
+    ".cursor/hooks.json": "4a26679b9c0f65c11a325242ec3f290e4344b070bc1711cb47b86d2ddeb8c371",
     ".gitignore": "2c4a19452facc24a18bc4da932121b0b82dfe7b0cbb5dd46c64283f68e8ebfea",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
@@ -206,10 +206,10 @@
     "docs/templates/bkit-audit-adoption.md": "bffde57fde4c0bf901bcff6ecf3fb6727d4bf37b282133286cea89a4c52438b2",
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
-    ".bkit/install.md": "71be82f92d07ad3c6a4ab37185be19f2a44590191cbb9acce5f22a813ec8165f",
+    ".bkit/install.md": "5f18e95edb30fbaeb20b0a35cc6ed392446668b8bdad7ed738a0848abeb24e26",
     ".bkit/jsonl.md": "08b002e29ee74d94dc07b8c295196c08ea14a43b4eae1bbed6d3bba49292b1fa",
-    ".bkit/providers.md": "6252ed907caa8627b746251438e291d0721d8cc94d862e10d38d05b7ec3b1145",
-    ".bkit/prompts.md": "0fe0a373641e265ac5ce676f7832b3863a8b19675c236a6a5e1199227ffcc4f0",
+    ".bkit/providers.md": "2a343658ee5dff8738baebdd1eace8a5fcc2050d25f80bafed57c806cf30ec2e",
+    ".bkit/prompts.md": "c810e2dfc7bec33c46a046fa4efc796d2161db0dc5d5d320b514a702cd8c9777",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
     ".bkit/workflows.md": "a5c5988048351b00480cc720f7de8171d277508cbe412f86179c37369beaaa04",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
diff --git a/.cursor/hooks.json b/.cursor/hooks.json
index f320b7cac..96c97c9e7 100644
--- a/.cursor/hooks.json
+++ b/.cursor/hooks.json
@@ -7,7 +7,7 @@
         "failClosed": true
       }
     ],
-    "sessionStop": [
+    "sessionEnd": [
       {
         "command": "echo '[bkit] session stopped'"
       }
diff --git a/DETAILS.md b/DETAILS.md
index 41d1aeb6b..ed572ce53 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,10 +347,10 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>371 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>583 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>320 symbols · 14 files<br/>1 open finding"]
@@ -361,8 +361,8 @@ flowchart LR
   n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|105| n_bkit_core_engine_install
+  n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|107| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
   n_bkit_core_engine_commands -->|46| n_bkit_core_engine_render
diff --git a/dist/checks/before/files.js b/dist/checks/before/files.js
index 54b8eaae7..b4c3a8378 100644
--- a/dist/checks/before/files.js
+++ b/dist/checks/before/files.js
@@ -3,6 +3,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { deepContains } from "../../install/write.js";
+import { CURSOR_HOOK_EVENTS } from "../../install/manifest.js";
 import { extractManagedBlock, stripManagedBlock } from "../../install/managed-block.js";
 import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
 import { readTemplate } from "../../render/parts.js";
@@ -195,6 +196,33 @@ export function detectTier2JsonDrift(cwd, relPath) {
         action: "Run `pnpm bkit install` to restore the bkit-owned scope. Consumer-only keys outside the template tree will be preserved.",
     };
 }
+/**
+ * Advisory: detect `hooks` keys in `.cursor/hooks.json` that are no documented Cursor event.
+ * Cursor refuses the whole file while it names one, so no bkit hook runs.
+ */
+export function detectCursorHooksUnknownEvent(cwd) {
+    const absPath = path.join(cwd, ".cursor", "hooks.json");
+    if (!fs.existsSync(absPath))
+        return null;
+    const parsed = parseJson(fs.readFileSync(absPath, "utf-8"));
+    if (!parsed.ok)
+        return null;
+    const doc = parsed.value;
+    const hooks = typeof doc === "object" && doc !== null && !Array.isArray(doc) ? doc["hooks"] : undefined;
+    if (typeof hooks !== "object" || hooks === null || Array.isArray(hooks))
+        return null;
+    const known = CURSOR_HOOK_EVENTS;
+    const unknown = Object.keys(hooks).filter((k) => !known.includes(k));
+    if (unknown.length === 0)
+        return null;
+    const names = unknown.map((k) => `\`${k}\``).join(", ");
+    return {
+        id: "cursor-hooks-unknown-event",
+        severity: "advisory",
+        detect: `.cursor/hooks.json names ${unknown.length === 1 ? "an event" : "events"} Cursor does not know: ${names}.`,
+        action: `Cursor refuses the whole \`.cursor/hooks.json\` while it names an unknown event, so no bkit hook runs. Rename ${names} to a documented event (\`sessionStop\` → \`sessionEnd\`) or remove ${unknown.length === 1 ? "it" : "them"}.`,
+    };
+}
 /**
  * Advisory: detect when a markered-text file's bkit-managed block is missing a line the
  * template's block carries.
diff --git a/dist/checks/before/index.js b/dist/checks/before/index.js
index b6d1a2838..78fad7f4a 100644
--- a/dist/checks/before/index.js
+++ b/dist/checks/before/index.js
@@ -11,11 +11,12 @@
 //   readBkitConfig        — from shared/settings.ts (the consumer's `bkit` settings)
 //   readInstallingVersion — from shared/package-json.ts (the version of the bkit doing the install)
 //   readTemplate          — from render/parts.ts (template with its shared parts spliced in)
+//   CURSOR_HOOK_EVENTS    — from install/manifest.ts (the hook events Cursor documents)
 //   parsePlanBlocks       — from commands/workflow/plan-blocks.ts (a plan's group and task blocks)
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { detectBkitNotOnPath, detectMalformedPackageJson, detectNoPackageJson, detectNotGitRepo, detectInvalidAskSettings, detectInvalidAutoCompactWindow, detectInvalidEscalateSettings, detectBuildPublish, detectInvalidTaskCaps, detectTaskCapFormStale, detectUnmarkedPlans, } from "./repo.js";
-import { MARKERED_TEXT_DRIFT_PATHS, detectGitignoreBlockDuplicates, detectPlaywrightReporterHostile, detectOpencodeSubstringFetchGrants, detectCloudBootstrapFingerprintMissing, detectTier2JsonDrift, detectTier2TextDrift, JSON_DRIFT_PATHS, } from "./files.js";
+import { MARKERED_TEXT_DRIFT_PATHS, detectGitignoreBlockDuplicates, detectPlaywrightReporterHostile, detectOpencodeSubstringFetchGrants, detectCloudBootstrapFingerprintMissing, detectCursorHooksUnknownEvent, detectTier2JsonDrift, detectTier2TextDrift, JSON_DRIFT_PATHS, } from "./files.js";
 import { detectBkitVersionMajorDowngrade, detectBkitVersionPinStale } from "./version.js";
 import { detectContextFetchContextMissing, detectContextFetchMissing, detectContextFetchProvisionMissing, detectContextFetchSourceNotEnabled, detectContextFetchUnbounded, } from "./context-fetch.js";
 import { detectExtraMcpServers, detectMissingMcpServers } from "./mcp.js";
@@ -74,6 +75,9 @@ export function runPreflight(modules, cwd = process.cwd(), installingVersion, is
         if (driftAdvisory)
             advisories.push(driftAdvisory);
     }
+    const cursorUnknownEvent = detectCursorHooksUnknownEvent(cwd);
+    if (cursorUnknownEvent)
+        advisories.push(cursorUnknownEvent);
     // Phase 2: markered-text block drift advisory (BAR-167)
     for (const relPath of MARKERED_TEXT_DRIFT_PATHS) {
         const textDriftAdvisory = detectTier2TextDrift(cwd, relPath);
diff --git a/dist/install/manifest.js b/dist/install/manifest.js
index 5023695f3..5e9d6cb8c 100644
--- a/dist/install/manifest.js
+++ b/dist/install/manifest.js
@@ -304,6 +304,31 @@ export const BKIT_OPTIONAL_GATES = [
         declaredBy: ["test:live", "test:integration:live", "test:e2e:live"],
     },
 ];
+// Every hook event Cursor documents at https://cursor.com/docs/agent/hooks.
+// Cursor refuses a whole hooks.json that names any other event.
+export const CURSOR_HOOK_EVENTS = [
+    "sessionStart",
+    "sessionEnd",
+    "workspaceOpen",
+    "preToolUse",
+    "postToolUse",
+    "postToolUseFailure",
+    "subagentStart",
+    "subagentStop",
+    "beforeShellExecution",
+    "afterShellExecution",
+    "beforeMCPExecution",
+    "afterMCPExecution",
+    "beforeReadFile",
+    "afterFileEdit",
+    "beforeTabFileRead",
+    "afterTabFileEdit",
+    "beforeSubmitPrompt",
+    "preCompact",
+    "stop",
+    "afterAgentResponse",
+    "afterAgentThought",
+];
 const CURSOR_MANIFEST = [
     { path: ".cursor/hooks.json", format: "json", module: "cursor" },
     { path: ".cursor/hooks/bkit-preflight.sh", format: "markered-text", module: "cursor" },
diff --git a/dist/install/modules/cursor.js b/dist/install/modules/cursor.js
index dcf4c7f79..4b0978092 100644
--- a/dist/install/modules/cursor.js
+++ b/dist/install/modules/cursor.js
@@ -6,6 +6,7 @@ import { stampManagedVersion } from "../version-file.js";
 import { applyT1, applyT2, applyT3 } from "../../render/hosts.js";
 import { getCoreRoot, getSharedRoot, getWorkflowsRoot, getPromptsRoot, } from "../../shared/package-roots.js";
 import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
+export { CURSOR_HOOK_EVENTS } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { writeCursorCloudDoc, writeCursorCliPermissionsArtifact } from "../cloud-env.js";
 import { writeGrokAskArtifact } from "../shell-permissions.js";
diff --git a/dist/install/write.js b/dist/install/write.js
index 85ef6d659..b3529a925 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -536,6 +536,13 @@ export const RETIRED_SETTINGS_ENTRIES = [
         path: "permissions.allow",
         value: "Bash(git push --force-with-lease:*)",
     },
+    // Cursor, v2.0.0-v6.3.0: `sessionStop` is no Cursor event, so Cursor refused the whole file.
+    {
+        file: ".cursor/hooks.json",
+        path: "hooks.sessionStop",
+        value: "echo '[bkit] session stopped'",
+        hook: true,
+    },
     // v3.0.0-v5.4.0, dropped in v5.5.0.
     { file: ".claude/settings.json", path: "permissions.allow", value: "mcp__claude_ai_Linear__*" },
     // v0.4.0-v2.2.3 (get_issue, list_issues, save_issue, list_comments, save_comment from v0.4.0;
@@ -806,7 +813,12 @@ export function pruneRetiredSettingsEntries(rel, doc, list = RETIRED_SETTINGS_EN
                     return node;
                 if (entry.hook === true) {
                     const stripped = stripHookCommands(child, (c) => c === entry.value);
-                    return stripped.changed ? { ...node, [keys[i]]: stripped.entries } : node;
+                    if (!stripped.changed)
+                        return node;
+                    if (stripped.entries.length === 0) {
+                        return Object.fromEntries(Object.entries(node).filter(([k]) => k !== keys[i]));
+                    }
+                    return { ...node, [keys[i]]: stripped.entries };
                 }
                 if (!child.includes(entry.value))
                     return node;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index a91802531..1b33538b5 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -125,10 +125,10 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>371 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>583 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>320 symbols · 14 files<br/>1 open finding"]
@@ -139,8 +139,8 @@ flowchart LR
   n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|105| n_bkit_core_engine_install
+  n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|107| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
   n_bkit_core_engine_commands -->|46| n_bkit_core_engine_render
@@ -231,10 +231,10 @@ flowchart LR
     n_bkit_core_engine_commands_install_uninstall[".bkit/core/engine/commands/install/uninstall<br/>31 symbols · 1 files"]
     n_bkit_core_engine_commands_install_upgrade[".bkit/core/engine/commands/install/upgrade<br/>18 symbols · 1 files"]
     n_bkit_core_engine_install_cloud_env[".bkit/core/engine/install/cloud-env<br/>54 symbols · 1 files"]
-    n_bkit_core_engine_install_manifest[".bkit/core/engine/install/manifest<br/>34 symbols · 1 files"]
+    n_bkit_core_engine_install_manifest[".bkit/core/engine/install/manifest<br/>35 symbols · 1 files"]
     n_bkit_core_engine_install_modules_index[".bkit/core/engine/install/modules/index<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_version_file[".bkit/core/engine/install/version-file<br/>19 symbols · 1 files"]
-    n_bkit_core_engine_install_write[".bkit/core/engine/install/write<br/>57 symbols · 1 files"]
+    n_bkit_core_engine_install_write[".bkit/core/engine/install/write<br/>60 symbols · 1 files"]
     n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
   end
   subgraph gncustom_telemetry["Telemetry"]
@@ -257,7 +257,7 @@ flowchart LR
       subgraph gn_bkit_core_engine_checks_before[".bkit/core/engine/checks/before"]
         n_bkit_core_engine_checks_before_context_fetch["context-fetch<br/>20 symbols · 1 files"]
         n_bkit_core_engine_checks_before_env["env<br/>8 symbols · 1 files"]
-        n_bkit_core_engine_checks_before_files["files<br/>18 symbols · 1 files"]
+        n_bkit_core_engine_checks_before_files["files<br/>19 symbols · 1 files"]
         n_bkit_core_engine_checks_before_repo["repo<br/>18 symbols · 1 files"]
       end
       n_bkit_core_engine_checks_status_holes["status-holes<br/>56 symbols · 1 files"]
@@ -430,6 +430,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_checks_before_index -->|16| n_bkit_core_engine_checks_before_files
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_runtime -->|16| n_bkit_core_engine_commands_lib
@@ -448,7 +449,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests_changed -->|15| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_checks_after_managed -->|14| n_bkit_core_engine_install_managed_block
-  n_bkit_core_engine_checks_before_index -->|14| n_bkit_core_engine_checks_before_files
   n_bkit_core_engine_commands_install_install -->|14| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_cloud_env
@@ -607,6 +607,7 @@ flowchart LR
   n_bkit_core_engine_install_network_allowlist -->|7| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_completeness -->|7| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_step_table
+  n_bkit_core_engine_checks_before_files -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_checks_before_files -->|6| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_checks_before_repo -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_checks_tips_index -->|6| n_bkit_core_engine_commands_lib
@@ -1062,6 +1063,7 @@ flowchart LR
   linkStyle 287 stroke:#59636e80,stroke-width:2px
   linkStyle 288 stroke:#59636e80,stroke-width:2px
   linkStyle 289 stroke:#59636e80,stroke-width:2px
+  linkStyle 290 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 43f14f1d5..6c8c48513 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -883,3 +883,4 @@
 {"schema":3,"ts":1798086680838,"firstTs":1798083587148,"updates":2,"kind":"deferral","key":"1234-grok-always-allow-answer-silences-owner-prompt","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"chat"},"references":["1234","1234-grok-saved-always-allow-risk-accepted",".bkit/core/.bkit/providers.md"],"reason":"needs-decision","status":"CLOSED","severity":"HIGH","type":"issue","category":"security","summary":"On Grok Build, one `Always allow` answer to the owner-answer prompt can let every later owner answer in that repository run with no prompt.","description":"The owner accepted the risk with the documented warning: decision `1234-grok-saved-always-allow-risk-accepted`."}
 {"schema":3,"ts":1798088213992,"firstTs":1798088213992,"updates":1,"kind":"deferral","key":"1234-codex-prompt-rule-reload-during-chat-not-checked","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"chat"},"references":["1234","docs/plans/202612/logs/1234-owner-answer-hosts/build-challenge-1-r2.md",".bkit/core/hooks/guardrails-tiers.js"],"reason":"low-severity","status":"OPEN","severity":"LOW","type":"issue","category":"security","summary":"Not checked: whether Codex loads a new `.codex/rules/bkit.rules` during a chat.","description":"The LOW finding of the second bug review. The guard reads the rule from disk on each call. If the owner runs `bkit upgrade` and retries in the same chat, and Codex loads rules only at chat start, the owner answer could run with no prompt. The refusal already says to start a new chat.","remediation":"Add the rule during a Codex chat, run an owner answer that names a missing decision file, and see whether Codex prompts."}
 {"schema":3,"ts":1798088213995,"firstTs":1798088213995,"updates":1,"kind":"deferral","key":"1234-grok-invalid-toml-config-accepted-by-merge","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"chat"},"references":["1234","docs/plans/202612/logs/1234-owner-answer-hosts/build-challenge-2-r2.md",".bkit/core/engine/install/shell-permissions.ts"],"reason":"low-severity","status":"OPEN","severity":"LOW","type":"issue","category":"correctness","summary":"bkit's reader of `.grok/config.toml` accepts some invalid TOML values, such as `x = True`, and `bkit check` then reports no problem.","description":"A LOW finding of the second security review, not proven on Grok. If Grok ignores a whole config that is not valid TOML, bkit's `ask` rows in it would not apply and nothing would say so.","remediation":"Check what Grok does with such a file. If it ignores the file, refuse bare-word values other than `true`, `false`, numbers and dates."}
+{"schema":3,"ts":1798107971027,"firstTs":1797153731673,"updates":4,"kind":"deferral","key":"1198-cursor-hooks-sessionstop-event-unknown","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build:tasks"},"references":["#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop","https://github.com/cbartens/bkit/issues/1289","1198",".bkit/shared/.cursor/hooks.json:7",".bkit/core/.bkit/providers.md § Guardrails (Cursor IDE 3.35.11 field test)"],"type":"issue","category":"correctness","severity":"HIGH","reason":"scope-declared","status":"CLOSED","summary":"The shipped `.bkit/shared/.cursor/hooks.json` registers the unknown `sessionStop` event, so Cursor IDE rejects the whole file and runs no bkit Cursor hook.","description":".bkit/shared/.cursor/hooks.json registers a sessionStop hook. The current Cursor hooks page lists 21 events, including sessionEnd but not sessionStop. The Cursor IDE 3.35.11 field test recorded in .bkit/core/.bkit/providers.md § Guardrails shows Cursor rejects the whole .cursor/hooks.json because of the unknown sessionStop event, so no .cursor/hooks/ hook runs; with sessionStop renamed to sessionEnd all 7 hooks load. Found during the 1198 design review, unrelated to compaction. Tracked by #1289, which also covers the upgrade path for consumers that already hold the key.","remediation":"Fix under #1289: rename the registration to sessionEnd in the template and its tests and docs, and remove the old key from consumers' files on upgrade.","resolution":"Fixed under #1289: the template names sessionEnd, upgrade removes the old echo entry, and bkit check reports unknown Cursor event keys."}
diff --git a/docs/migrations.md b/docs/migrations.md
index f1f84f4b3..85b20fb7e 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -54,6 +54,7 @@
 | Retired settings entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | `mcp__claude_ai_Linear__*` in `permissions.allow` of `.claude/settings.json` → removed; shipped `v3.0.0` through `v5.4.0`, dropped in `v5.5.0` (`f57bc5942`). The ten Linear connector tool grants `mcp__claude_ai_Linear__list_teams`, `mcp__claude_ai_Linear__list_projects`, `mcp__claude_ai_Linear__list_issues`, `mcp__claude_ai_Linear__list_issue_labels`, `mcp__claude_ai_Linear__list_issue_statuses`, `mcp__claude_ai_Linear__get_issue`, `mcp__claude_ai_Linear__get_issue_status`, `mcp__claude_ai_Linear__save_issue`, `mcp__claude_ai_Linear__list_comments`, `mcp__claude_ai_Linear__save_comment` → removed the same way; `get_issue`, `list_issues`, `save_issue`, `list_comments`, `save_comment` shipped from `v0.4.0`, the other five from `v2.0.5`, all last in `v2.2.3`. `Bash(git push --force-with-lease:*)` in `permissions.allow` of `.claude/settings.json` → removed the same way; shipped from `v4.12.0` through `v6.2.0`, dropped in `v6.3.0` (a lease push is a hard deny, and Claude evaluates deny before allow). The eight root-delete rows `Bash(rm -rf /*)`, `Bash(rm -rf ~/*)`, `Bash(rm -rf $HOME/*)`, `Bash(rm -rf ${HOME}/*)`, `Bash(rm -fr /*)`, `Bash(rm -fr ~/*)`, `Bash(rm -fr $HOME/*)` and `Bash(rm -fr ${HOME}/*)` in `permissions.deny` of `.claude/settings.json` → removed the same way; shipped in `v6.2.0`, dropped in `v6.3.0`, because Claude reads `*` as any text, so they denied a temp-folder delete the hook allows. The bare root rows (`Bash(rm -rf /)`, `Bash(rm -rf ~/)` and the rest) are still generated and stay. An exact match is removed even when a person added it, and the install / upgrade output names each removed entry so it can be added back: in that person's `.claude/settings.local.json`, or, for the whole team, by listing `Linear` in the `mcp-servers` block of `.agents/context.md`; bkit then derives `mcp__claude_ai_Linear__*` for Claude, which pre-approves every Linear connector tool, reads and writes (`.bkit/providers.md` § MCP servers). A removed grant that `mcp__claude_ai_Linear__*`, derived from that block, covers is named as covered by it. When the file already holds the whole template, key and entry order stay as they are. An entry that only starts like a retired one (for example `mcp__claude_ai_Linear__my_own_tool`) is kept, and only `bkit upgrade` warns about it, once per run; `bkit check` names a retired entry still held (`retired-settings-entry`). A value that `resolveClaudeDerivedAllows` derives (a `Linear` row in the `mcp-servers` block) is kept and not reported. Arbitrary caller lists may retire `permissions.allow` entries and `bkit-*` hook commands under `hooks.<event>` (a row with `hook: true`, which strips the command from its group, drops an emptied group and keeps the person's hooks) only; superseded `permissions.deny` or `permissions.ask` rows and map keys must be registered in `RETIRED_SETTINGS_ENTRIES`. `bkit check` reports every retired entry of any host file through `retired-settings-entry`, and `bkit upgrade` names each removal. Add one list line and one row here per later retired entry. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`, `writeTier2JsonContained`, list-versus-migrations test); `.bkit/core/engine/install/modules/claude.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired v6.2.0 shipped Claude asks removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `pruneRetiredSettingsEntries`) | The 41 `permissions.ask` rows `v6.2.0` shipped in `.claude/settings.json` → removed by exact match: `Bash(sudo:*)`, `Bash(doas:*)`, `Bash(brew install:*)`, `Bash(pnpm publish:*)`, `Bash(npm publish:*)`, `Bash(bun publish:*)`, `Bash(git reset --hard:*)`, `Bash(git clean -fd:*)`, `Bash(git clean -fdx:*)`, `Bash(git filter-branch:*)`, `Bash(git checkout -- .:*)`, `Bash(git restore .:*)`, `Bash(git stash drop:*)`, `Bash(git stash clear:*)`, `Bash(git rebase -i:*)`, `Bash(gh repo delete:*)`, `Bash(gh pr close:*)`, `Bash(gh release delete:*)`, `Bash(git reset *--hard*)`, `Bash(git -* reset *--hard*)`, `Bash(git clean -*f*)`, `Bash(git checkout *.)`, `Bash(git checkout * . *)`, `Bash(git restore *.)`, `Bash(git restore * . *)`, `Bash(git rebase * -i)`, `Bash(git rebase * -i *)`, `Bash(git rebase *--interactive*)`, `Bash(git * --no-verify)`, `Bash(git * --no-verify *)`, `Bash(git commit -n*)`, `Bash(git commit * -n)`, `Bash(git commit * -n *)`, `Bash(*bkit*tests jump*)`, `Bash(*cli.js tests jump*)`, `Bash(*cli.ts tests jump*)`, `Read(./.env)`, `Read(./.env.*)`, `Read(./**/.env)`, `Read(./**/.env.*)`, `Read(./.bkit/.env)`. Shipped through `v6.2.0`, dropped in `v6.3.0`: the shipped permission files carry no ask rule, and the shell guard refuses the commands once or denies them. A person's own ask rows stay. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired OpenCode permission entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, `reportRetiredSettingsEntries`); `.bkit/core/engine/install/modules/opencode.ts` (`reconcileOpencodeJson`) | A map-key row of `RETIRED_SETTINGS_ENTRIES` for `.opencode/opencode.json`: the key held under its `permission.<map>` with exactly the retired value → removed before `deepMergeJson`, unless the rendered template still ships the key (any value). A retired key held with another value is kept, and `bkit upgrade` warns that it holds another value. The exception is a key whose held value the same run replaces with the shipped one (a `permission.webfetch` map of `"allow"` rows): it is neither kept nor warned about. A hook command or event key taken from the person's file is named on one line. `bkit check` names a retired key still held (`retired-settings-entry`), and `bkit upgrade` prints one line per removed key. The `"ask"` keys in `permission.bash` (shipped through `v6.2.0`, `curl *` / `wget *` and every generated shell ask): `sudo *`, `doas *`, `brew install*`, `pnpm publish*`, `npm publish*`, `bun publish*`, `curl *`, `wget *`, `git push*`, `git -* push*`, `git push * --force-with-lease*`, `git reset*`, `git -* reset*`, `git reset --hard*`, `git clean -fd*`, `git clean -fdx*`, `git filter-branch*`, `git checkout -- .*`, `git restore .*`, `git stash*`, `git -* stash*`, `git stash drop*`, `git stash clear*`, `git rebase -i*`, `gh repo delete*`, `gh pr close*`, `gh pr merge*`, `gh release delete*`, `git reset *--hard*`, `git -* reset *--hard*`, `git clean -*f*`, `git checkout *.`, `git checkout * . *`, `git restore *.`, `git restore * . *`, `git rebase * -i`, `git rebase * -i *`, `git rebase *--interactive*`, `git * --no-verify`, `git * --no-verify *`, `git commit -n*`, `git commit * -n`, `git commit * -n *`, `*bkit*tests jump*`, `*cli.js tests jump*`, `*cli.ts tests jump*`. The `"ask"` keys `*.env` and `*.env.*` in `permission.read` and `*` in `permission.webfetch` (shipped through `v6.2.0`); the template now ships `permission.webfetch` as `"allow"`. The `"deny"` keys `rm -rf /*`, `rm -rf ~/*`, `rm -rf $HOME/*`, `rm -rf ${HOME}/*`, `rm -fr /*`, `rm -fr ~/*`, `rm -fr $HOME/*`, `rm -fr ${HOME}/*` and `chmod -R 777 /*` in `permission.bash`, shipped in `v6.2.0` and dropped in `v6.3.0`, because OpenCode reads `*` as any text, so they denied a temp-folder delete or `chmod` the hook allows. A `permission` map for a key the template ships as a plain string (`webfetch`) is kept only when it holds a row whose value is not `"allow"`; a map of `"allow"` rows, such as the `*<host>*` rows `v6.1.0` to `v6.2.0` wrote, is replaced by the shipped string. The bare root keys (`rm -rf /`, `rm -rf ~/`, `chmod -R 777 /` and the rest) and every other `"deny"` key are still generated from `SHELL_DENY_TABLE`, so install and upgrade keep them. Consumer-owned keys and any key with another effect stay untouched. Add one list line and one release range here per later retired key. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/install/modules/opencode.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Retired Cursor `sessionStop` hook entry removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | The hook command `echo '[bkit] session stopped'` under `hooks.sessionStop` of `.cursor/hooks.json` → removed like the other hook rows, and the `sessionStop` key is dropped once the prune empties it; shipped `v2.0.0` through `v6.3.0`, replaced by the `sessionEnd` entry. `sessionStop` is no Cursor event, so Cursor refused the whole file and ran no bkit hook. A consumer entry under `sessionStop` and an edited echo command stay, and `bkit check` reports any unknown event key (`cursor-hooks-unknown-event`). Install / upgrade prints one removed-entry line; a second run changes nothing. | 2.0.0-6.3.0 | `.bkit/core/engine/install/write.test.ts` (`writeTier2JsonContained — retired Cursor sessionStop echo entry`); `.bkit/core/engine/install/modules/core.integration.test.ts` (fixture `tests/fixtures/shipped-text/da97be38/.cursor/hooks.json`) |
 
 ## Detect-only guards
 
