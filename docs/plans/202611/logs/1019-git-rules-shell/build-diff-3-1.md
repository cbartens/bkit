diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 0faa3dac6..f99dad1f8 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -57,7 +57,7 @@ A host with a subscription has a pinned provider and a flag that takes no value
 
 > **GateGuard needs the `.codex/` layer trusted.** Codex loads project-local hooks only once that layer is trusted. Until then the hook is installed but never fires, so its presence proves nothing. The same holds for `bkit-guardrails.cjs`.
 >
-> **Codex cannot prompt.** It parses `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the `deny` tier for real and emits the `ask` tier as advisory `additionalContext`. The gate fires and informs, but it cannot stop the command. Every ask-tier command is already prohibited in all five workflow headers, so no bkit workflow reaches one. The exception is `bkit tests jump`, which needs the human's approval: Codex denies it, and the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this.
+> **Codex cannot prompt.** It parses `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the `deny` tier for real and holds the `ask` tier once: the first call of an ask-tier command (every `git reset`, every `git stash`, every `git push` the deny tier does not refuse) is denied with the advice as the reason, and the identical retry runs. Workflow pushes go through `bkit branches push`, so no bkit workflow reaches the ask tier. `bkit tests jump` is the one command that is denied every time, which needs the human's approval: Codex denies it, and the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this.
 
 ### Antigravity — installs as a workspace plugin
 
@@ -267,7 +267,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); ask: `git reset --hard`, forced `git clean`, whole-tree `git checkout` / `git restore`, `git rebase -i`, `git stash drop` / `git stash clear`, `git filter-branch`, `--no-verify`, publish, destructive `gh` | deny: the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused; Claude / OpenCode permission globs deny too. ask: Claude / OpenCode permission globs; Codex / Antigravity / Cursor hook. Codex ask → advisory |
+| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); ask: every `git reset`, every `git stash` (`list` and `show` included), every `git push` the deny tier does not refuse (`--force-with-lease` included), forced `git clean`, whole-tree `git checkout` / `git restore`, `git rebase -i`, `git filter-branch`, `--no-verify`, publish, destructive `gh` | deny: the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused; Claude / OpenCode permission globs deny too. ask: Claude / OpenCode permission globs; Codex / Antigravity / Cursor hook. Codex ask → held once, the identical retry runs |
 | Secret files | Read tool; shell reads on Codex, Antigravity, Cursor | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), ask `.env` / `.env.*`. A shell command naming any of them: ask on Antigravity and Cursor; on Codex a command that prints or sends a private key's content is denied (configured to deny, not verified on a real Codex host) and an `.env` read is advisory; not gated on Claude and OpenCode (§ Permissions / auto-approve) | Codex shell → printing or sending a private key denied (not verified on a real host), `.env` advisory |
 | Network | `curl` / `wget`, fetch tool | ask unless host in allowlist (§ Network allowlist) | Advisory on Claude shell, Codex; Antigravity denies once, retry passes |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
@@ -314,7 +314,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 Per host, outside the parts:
 
 - Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails refuses the deny tier with `permissionDecision: "deny"` and exits 0, because the `.claude/settings.json` registration ends in `|| true`, which swallows a non-zero exit. Its URL-host and edit checks are `additionalContext` advice, and it adds no ask or secret tier.
-- Codex: the `apply_patch` envelope parser, with the ask tier emitted as advisory.
+- Codex: the `apply_patch` envelope parser, with the ask tier held once.
 - Antigravity: the `antigravity-hook.js` envelope conversion and deny-once delivery, the `{ decision, reason }` driver, the `write_to_file` / `replace_file_content` edit tools (path `TargetFile`), and `view_file` and `run_command` (`CommandLine`).
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
@@ -498,7 +498,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; `.env` / `.env.*` ask — `.env.example` too: its `allow` row never fires, `ask` is evaluated before `allow` | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file`, path `AbsolutePath`) — key deny; `.env` / `.env.*` ask (Antigravity's own `ask`); `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` ask; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny; `.env` / `.env.*` ask; `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | not gated — no `Bash(...)` rows: a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and an ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project still hits the `Read(...)` deny, which Claude applies to those commands | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny for a command that exposes a private key's content (configured to deny, not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`, `ls`) gets the advisory. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is advisory `additionalContext` and the command runs | same detection as Cursor via `PreToolUse` (`run_command`) — Antigravity's own `ask` | `beforeShellExecution` ask on any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass | not gated — no `permission.bash` rows, same reason as Claude |
-| Shell / destructive | `permissions.deny` globs on force-push in any argument position — `--force`, `-f` / `-f…` cluster, `+refspec`, never `--force-with-lease` — plus `rm -rf` / `rm -fr` on `/*`, `~`, `~/*`, `$HOME`, `$HOME/*`, `${HOME}`, `${HOME}/*`, `chmod -R 777 /`; `permissions.ask` globs on publish, destructive gh, and destructive git in common flag orders (`git reset … --hard`, forced `git clean` (`-…f…`), whole-tree `git checkout` / `git restore`, `git rebase … -i`, `git stash drop` / `git stash clear`, `git filter-branch`), `--no-verify` on any git subcommand, `git commit -n`. Force-push and `reset --hard` globs also cover git global options before the subcommand (`git -C dir push --force`, `git -c k=v push origin +ref`, `git -C dir reset --hard`) and `f` second in a cluster (`-uf`, `-vf`). Globs match the command text, so `f` later in a cluster (`-uvf`) or a program behind `env -u FOO` is not matched; `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) refuses the deny tier on the parsed command (`permissionDecision: "deny"`), so it catches both. Shell `curl` / `wget` are not gated here — `permissions` cannot match a URL host, so only the `WebFetch` tool is allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; deny blocks; ask emitted as advisory `additionalContext`, command runs (Codex cannot prompt) | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; deny blocks every time; ask = Antigravity's own `ask` | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-shell.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass | `permission.bash` deny / ask globs, last match wins — same globs and gap as Claude. OpenCode 2.1.4 applies them: it turns each `permission.bash` row into a `shell` rule of its `permissions` list (seen in `opencode debug config` output on 2.1.4). `.opencode/plugin/bkit-guardrails.js` refuses the deny tier on the parsed command by throwing in `execute.before` (`tool.execute.before` on 1.x); on 2.1.4 that throw fails the tool call before the command runs (read in the 2.1.4 binary's bundled source; the vendor plugin page does not say). The throw itself is checked in process by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`; no test runs a live OpenCode session |
+| Shell / destructive | `permissions.deny` globs on force-push in any argument position — `--force`, `-f` / `-f…` cluster, `+refspec`, never `--force-with-lease` — plus `rm -rf` / `rm -fr` on `/*`, `~`, `~/*`, `$HOME`, `$HOME/*`, `${HOME}`, `${HOME}/*`, `chmod -R 777 /`; `permissions.ask` globs on publish, destructive gh, and destructive git in common flag orders (every `git reset`, every `git stash`, every `git push` the deny tier does not refuse (`--force-with-lease` included), forced `git clean` (`-…f…`), whole-tree `git checkout` / `git restore`, `git rebase … -i`, `git filter-branch`), `--no-verify` on any git subcommand, `git commit -n`. Force-push and `reset --hard` globs also cover git global options before the subcommand (`git -C dir push --force`, `git -c k=v push origin +ref`, `git -C dir reset --hard`) and `f` second in a cluster (`-uf`, `-vf`). Globs match the command text, so `f` later in a cluster (`-uvf`) or a program behind `env -u FOO` is not matched; `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) refuses the deny tier on the parsed command (`permissionDecision: "deny"`), so it catches both. Shell `curl` / `wget` are not gated here — `permissions` cannot match a URL host, so only the `WebFetch` tool is allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; deny blocks; ask held once (the first call is denied with the advice, the identical retry runs; Codex cannot prompt) | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; deny blocks every time; ask = Antigravity's own `ask` | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-shell.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass | `permission.bash` deny / ask globs, last match wins — same globs and gap as Claude. OpenCode 2.1.4 applies them: it turns each `permission.bash` row into a `shell` rule of its `permissions` list (seen in `opencode debug config` output on 2.1.4). `.opencode/plugin/bkit-guardrails.js` refuses the deny tier on the parsed command by throwing in `execute.before` (`tool.execute.before` on 1.x); on 2.1.4 that throw fails the tool call before the command runs (read in the 2.1.4 binary's bundled source; the vendor plugin page does not say). The throw itself is checked in process by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`; no test runs a live OpenCode session |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → advisory `additionalContext`, command runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` ask unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` allow; `webfetch` URL map (`"*": ask` → `*{domain}*: allow`) for the fetch tool, from the same allowlist (baked into `opencode.json`); shell `curl *`/`wget *` ask with no derived allow |
 | Granularity | Per-tool glob, plus a fail-open hook script for the shell deny tier | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission`, plus a fail-open plugin for the shell deny tier |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index a63a3dbe3..a632e1bae 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1621,8 +1621,8 @@ Without `acceptEdits` / a wildcard allow surface, every `Bash`, `Edit`, `Write`,
 <!-- prettier-ignore -->
 | Bucket | Patterns | Purpose |
 | --- | --- | --- |
-| `allow` | `Bash(*)`, `Skill(*)`, `WebSearch`, `mcp__github__*`, `mcp__linear__*` (the `linear` server in `.mcp.json`), `mcp__jira__*` (the `jira` server), `Bash(git push --force-with-lease:*)`, `Read(./.env.example)`, `Read(./\*\*/.env.example)`, `WebFetch(domain:…)` per host in the network allowlist (apex + `*.` wildcard) | Blanket-allow shell, skills, tracker MCP, scoped web fetch. Claude evaluates `deny`, then `ask`, then `allow`: an `allow` row never overrides a matching `ask` or `deny`. `--force-with-lease` passes because no `deny` row matches it, not because of its `allow` row; the `.env.example` rows never fire, since `Read(./.env.*)` asks first. Session-conditional: bucket needs workspace trust; `Bash(*)` dropped in auto mode (§ Cloud sessions). |
-| `ask` | `sudo:*`, `brew install:*`, `(pnpm / npm / bun) publish:*`, `gh repo delete:*`, `gh pr close:*`, `gh release delete:*`; git: `git reset --hard:*`, `git reset \*--hard\*`, `git -\* reset \*--hard\*`, `git clean -fd(x):*`, `git clean -\*f\*`, `git filter-branch:*`, `git checkout -- .:*`, `git checkout \*.`, `git checkout \* . \*`, `git restore .:*`, `git restore \*.`, `git restore \* . \*`, `git stash drop:*`, `git stash clear:*`, `git rebase -i:*`, `git rebase \* -i( \*)`, `git rebase \*--interactive\*`, `git \* --no-verify( \*)`, `git commit -n\*`, `git commit \* -n( \*)`, `\*bkit\*tests jump\*`, `\*cli.js tests jump\*`, `\*cli.ts tests jump\*`; `Read(./.env)`, `Read(./.env.\*)`, `Read(./\*\*/.env)`, `Read(./\*\*/.env.\*)`, `Read(./.bkit/.env)` | Per-call human confirmation for destructive ops, hook-skipping commits / pushes and secret reads. The `\*` globs catch the same git commands with flags in another order (`git reset -q --hard`, `git clean -df`); a git global option before the subcommand (`git -C dir reset --hard`) is not matched. The `.env` rows are globs, not an enumeration of known filenames, because an enumeration silently drops `.env.ci` / `.env.preview` / anything a consumer invents into `defaultMode`. The recursive `./**/` forms cover monorepo `apps/*` and `packages/*`. Shell reads of secret files (`cat .env`) carry no `Bash(...)` row: a command-text glob cannot tell a read from a mention. |
+| `allow` | `Bash(*)`, `Skill(*)`, `WebSearch`, `mcp__github__*`, `mcp__linear__*` (the `linear` server in `.mcp.json`), `mcp__jira__*` (the `jira` server), `Read(./.env.example)`, `Read(./\*\*/.env.example)`, `WebFetch(domain:…)` per host in the network allowlist (apex + `*.` wildcard) | Blanket-allow shell, skills, tracker MCP, scoped web fetch. Claude evaluates `deny`, then `ask`, then `allow`: an `allow` row never overrides a matching `ask` or `deny`. a `--force-with-lease` push has no `allow` row and asks; the `.env.example` rows never fire, since `Read(./.env.*)` asks first. Session-conditional: bucket needs workspace trust; `Bash(*)` dropped in auto mode (§ Cloud sessions). |
+| `ask` | `sudo:*`, `brew install:*`, `(pnpm / npm / bun) publish:*`, `gh repo delete:*`, `gh pr close:*`, `gh release delete:*`; git: `git reset:*`, `git reset \*`, `git -\* reset \*`, `git stash:*`, `git stash \*`, `git -\* stash \*`, `git push:*`, `git push \*`, `git -\* push \*`, `git clean -fd(x):*`, `git clean -\*f\*`, `git filter-branch:*`, `git checkout -- .:*`, `git checkout \*.`, `git checkout \* . \*`, `git restore .:*`, `git restore \*.`, `git restore \* . \*`, `git rebase -i:*`, `git rebase \* -i( \*)`, `git rebase \*--interactive\*`, `git \* --no-verify( \*)`, `git commit -n\*`, `git commit \* -n( \*)`, `\*bkit\*tests jump\*`, `\*cli.js tests jump\*`, `\*cli.ts tests jump\*`; `Read(./.env)`, `Read(./.env.\*)`, `Read(./\*\*/.env)`, `Read(./\*\*/.env.\*)`, `Read(./.bkit/.env)` | Per-call human confirmation for destructive ops, hook-skipping commits / pushes and secret reads. The `\*` globs catch the same git commands with flags in another order (`git reset -q --hard`, `git clean -df`); a git global option before the subcommand (`git -C dir reset --hard`) is not matched. The `.env` rows are globs, not an enumeration of known filenames, because an enumeration silently drops `.env.ci` / `.env.preview` / anything a consumer invents into `defaultMode`. The recursive `./**/` forms cover monorepo `apps/*` and `packages/*`. Shell reads of secret files (`cat .env`) carry no `Bash(...)` row: a command-text glob cannot tell a read from a mention. |
 | `deny` | `Bash(rm -rf /\*)`, `Bash(rm -rf ~/\*)`, `Bash(rm -rf $HOME/\*)`, `Bash(chmod -R 777 /:*)`, `Bash(git push --force)`, `Bash(git push --force \*)`, `Bash(git push -f)`, `Bash(git push -f \*)`, `Bash(git push -f\*)`, `Bash(git push \* --force)`, `Bash(git push \* --force \*)`, `Bash(git push \* -f\*)`, `Bash(git push \* +\*)`, `Read(./\*\*/\*.pem)`, `Read(./\*\*/\*.p12)`, `Read(./\*\*/id_rsa)` | Hard-block catastrophic deletes, force-push and private-key reads. Force-push is denied as `--force`, `-f` / an `-f…` cluster, or a `+refspec`, in any argument position. No row is a `--force` prefix: `--force:*` and `--force*` also match `--force-with-lease` and would deny the allowed form. |
 
 Shell `curl` / `wget` are not on the Claude `ask` list. They run under `Bash(*)`, with `deny`, the auto-mode classifier, and `.claude/hooks/bkit-guardrails.cjs` (PreToolUse, matcher `Bash`) as the backstops. That hook refuses only the shell deny tier (force push, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`) and only advises on a `curl` / `wget` host. Claude rules match a command prefix, not a URL host, so per-domain allows are inexpressible and the only options are blanket-ask or blanket-allow; blanket-ask forces a prompt on every shell fetch in every mode (a content-scoped `ask` is evaluated before the classifier and beats a matching `allow`), which a cloud session has nobody to answer. `WebFetch(domain:…)` governs the `WebFetch` tool only, never `curl` in `Bash`. Cursor gates by parsed URL host (`bkit-guardrails.cjs`), OpenCode keeps `curl *` / `wget *` at ask with no derived allow (a command-string glob cannot match a host safely; its `bkit-guardrails.js` plugin refuses the deny tier only). Cursor runs an allowlisted-host fetch unprompted; Cursor asks on an undeclared host and OpenCode asks on every shell fetch; Claude and Codex emit an advisory instead (Claude to avoid re-adding the prompt, Codex because it cannot prompt).
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index 22e1696f7..c217d5a6e 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -346,6 +346,73 @@ describe("writeTier2 — retired Claude Code guardrails driver (docs/migrations.
   });
 });
 
+describe("writeTier2 — retired Codex guardrails driver (docs/migrations.md)", () => {
+  const FIXTURE = path.resolve(
+    __dirname,
+    "../../../../tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt",
+  );
+  const SRC = path.resolve(__dirname, "../../.codex/hooks/bkit-guardrails.cjs");
+  const OLD_TEST = 'result.verdict === "deny"';
+  const HOLD_TEST = 'result.verdict === "deny" || result.verdict === "hold"';
+
+  function seed(edit?: (old: string) => string): string {
+    const dst = path.join(tmpDir, ".codex", "hooks", "bkit-guardrails.cjs");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+    const old = fs.readFileSync(FIXTURE, "utf-8");
+    fs.writeFileSync(dst, edit ? edit(old) : old, "utf-8");
+    return dst;
+  }
+
+  function outsideBlock(content: string): string {
+    return driverText(content, "slash-comment") ?? "";
+  }
+
+  function runWithWarnings(dst: string): { warned: string; ws: WriteSet } {
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    const ws = makeWriteSet();
+    writeTier2(SRC, dst, TOKENS, "slash-comment", false, ws);
+    const warned = warn.mock.calls.flat().join("\n");
+    warn.mockRestore();
+    return { warned, ws };
+  }
+
+  it("an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command", () => {
+    const dst = seed();
+    expect(fs.readFileSync(dst, "utf-8")).not.toContain("hold");
+    const { warned, ws } = runWithWarnings(dst);
+    const result = fs.readFileSync(dst, "utf-8");
+    expect(result).toContain(HOLD_TEST);
+    expect(ws.writes).toEqual([{ path: dst, action: "write" }]);
+    expect(warned).toBe("");
+
+    const again = makeWriteSet();
+    writeTier2(SRC, dst, TOKENS, "slash-comment", false, again);
+    expect(again.writes).toEqual([]);
+  });
+
+  it("an edited Codex driver is kept and gets a printed fix", () => {
+    const dst = seed((old) => `${old}// consumer's own line\n`);
+    const before = outsideBlock(fs.readFileSync(dst, "utf-8"));
+    const { warned } = runWithWarnings(dst);
+    const result = fs.readFileSync(dst, "utf-8");
+    expect(outsideBlock(result)).toBe(before);
+    expect(result).toContain("// consumer's own line");
+    expect(warned).toContain(".codex/hooks/bkit-guardrails.cjs");
+    expect(warned).toContain("hold");
+    expect(warned).toContain('permissionDecision: "deny"');
+    expect(warned).toContain("bkit install");
+  });
+
+  it("an edited Codex driver that already handles hold is kept with no warning", () => {
+    const dst = seed((old) => `${old.replace(OLD_TEST, HOLD_TEST)}// consumer's own line\n`);
+    expect(fs.readFileSync(dst, "utf-8")).toContain(HOLD_TEST);
+    const before = outsideBlock(fs.readFileSync(dst, "utf-8"));
+    const { warned } = runWithWarnings(dst);
+    expect(outsideBlock(fs.readFileSync(dst, "utf-8"))).toBe(before);
+    expect(warned).toBe("");
+  });
+});
+
 describe("ensurePackageJsonScripts", () => {
   function writePkg(content: object | string): void {
     const body = typeof content === "string" ? content : JSON.stringify(content, null, 2) + "\n";
@@ -925,7 +992,27 @@ describe("retired settings entries — find and prune", () => {
     expect(text).toContain(".claude/settings.json");
     expect(text).toContain("permissions.allow");
     expect(text).toContain(RETIRED_LINEAR);
-    expect(RETIRED_SETTINGS_ENTRIES).toHaveLength(11);
+    expect(RETIRED_SETTINGS_ENTRIES).toHaveLength(12);
+    expect(text).toContain("Bash(git push --force-with-lease:*)");
+  });
+
+  it("removes the retired force-with-lease allow row and keeps the person's entries", () => {
+    const lease = "Bash(git push --force-with-lease:*)";
+    const doc = {
+      permissions: {
+        allow: ["Bash(*)", lease, "Bash(git push --force-with-leaseX:*)", "mcp__mine__*"],
+        deny: ["Bash(git push --force:*)"],
+      },
+    };
+    const out = pruneRetiredSettingsEntries(".claude/settings.json", doc as JsonValue);
+    expect(allowOf(out)).toEqual([
+      "Bash(*)",
+      "Bash(git push --force-with-leaseX:*)",
+      "mcp__mine__*",
+    ]);
+    expect((out as typeof doc).permissions.deny).toEqual(["Bash(git push --force:*)"]);
+    const again = pruneRetiredSettingsEntries(".claude/settings.json", out);
+    expect(again).toEqual(out);
   });
 
   it("removes a retired entry and keeps the person's entries beside it", () => {
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index 6a23f5070..9a61d56db 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -362,6 +362,12 @@ export interface RetiredSettingsEntry {
 }
 
 export const RETIRED_SETTINGS_ENTRIES: readonly RetiredSettingsEntry[] = [
+  // v4.12.0-v6.2.0, dropped in v6.3.0: a lease push asks, and Claude evaluates ask before allow.
+  {
+    file: ".claude/settings.json",
+    path: "permissions.allow",
+    value: "Bash(git push --force-with-lease:*)",
+  },
   // v3.0.0-v5.4.0, dropped in v5.5.0.
   { file: ".claude/settings.json", path: "permissions.allow", value: "mcp__claude_ai_Linear__*" },
   // v0.4.0-v2.2.3 (get_issue, list_issues, save_issue, list_comments, save_comment from v0.4.0;
@@ -744,6 +750,10 @@ export const RETIRED_DRIVER_HASHES: Readonly<Record<string, readonly string[]>>
   ".claude/hooks/bkit-guardrails.cjs": [
     "dae41b58e61b055c816ef50f35a763949ec99d1c532dccab980c88d21f4c84f3",
   ],
+  // 6.2.0: turns every non-deny verdict into advisory context, so a `hold` verdict would run.
+  ".codex/hooks/bkit-guardrails.cjs": [
+    "ec25ae7605b88dcf63910914b42c1149cb36c9ba7deaaf0e0bec272fb331af19",
+  ],
 };
 
 const ANTIGRAVITY_DRIVER_FIX = {
@@ -762,6 +772,10 @@ const EDITED_DRIVER_FIXES: Readonly<
     isStale: (driver) => !/permissionDecision["']?\s*:/.test(driver),
     fix: 'never emits a `permissionDecision`, so Claude Code runs every command the managed block refuses. When `bkitGuardrails()` returns `{ verdict: "deny", reason }`, emit `{ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: result.reason } }`, or delete the file and re-run `bkit install` to get bkit\'s driver.',
   },
+  ".codex/hooks/bkit-guardrails.cjs": {
+    isStale: (driver) => !driver.includes('"hold"'),
+    fix: 'does not handle the `hold` verdict, so Codex runs the first call of every ask-tier command (`git reset`, `git stash`, `git push`) instead of blocking it once. When `bkitGuardrails()` returns `{ verdict: "hold", reason }`, emit `{ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: result.reason } }` as for `deny`, or delete the file and re-run `bkit install` to get bkit\'s driver.',
+  },
 };
 
 /** The text outside a file's single managed block, or null without exactly one block. */
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 12b325b5d..8010741d8 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -57,7 +57,7 @@ A host with a subscription has a pinned provider and a flag that takes no value
 
 > **GateGuard needs the `.codex/` layer trusted.** Codex loads project-local hooks only once that layer is trusted. Until then the hook is installed but never fires, so its presence proves nothing. The same holds for `bkit-guardrails.cjs`.
 >
-> **Codex cannot prompt.** It parses `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the `deny` tier for real and emits the `ask` tier as advisory `additionalContext`. The gate fires and informs, but it cannot stop the command. Every ask-tier command is already prohibited in all five workflow headers, so no bkit workflow reaches one. The exception is `bkit tests jump`, which needs the human's approval: Codex denies it, and the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this.
+> **Codex cannot prompt.** It parses `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the `deny` tier for real and holds the `ask` tier once: the first call of an ask-tier command (every `git reset`, every `git stash`, every `git push` the deny tier does not refuse) is denied with the advice as the reason, and the identical retry runs. Workflow pushes go through `bkit branches push`, so no bkit workflow reaches the ask tier. `bkit tests jump` is the one command that is denied every time, which needs the human's approval: Codex denies it, and the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this.
 
 ### Antigravity — installs as a workspace plugin
 
@@ -267,7 +267,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); ask: `git reset --hard`, forced `git clean`, whole-tree `git checkout` / `git restore`, `git rebase -i`, `git stash drop` / `git stash clear`, `git filter-branch`, `--no-verify`, publish, destructive `gh` | deny: the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused; Claude / OpenCode permission globs deny too. ask: Claude / OpenCode permission globs; Codex / Antigravity / Cursor hook. Codex ask → advisory |
+| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); ask: every `git reset`, every `git stash` (`list` and `show` included), every `git push` the deny tier does not refuse (`--force-with-lease` included), forced `git clean`, whole-tree `git checkout` / `git restore`, `git rebase -i`, `git filter-branch`, `--no-verify`, publish, destructive `gh` | deny: the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused; Claude / OpenCode permission globs deny too. ask: Claude / OpenCode permission globs; Codex / Antigravity / Cursor hook. Codex ask → held once, the identical retry runs |
 | Secret files | Read tool; shell reads on Codex, Antigravity, Cursor | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), ask `.env` / `.env.*`. A shell command naming any of them: ask on Antigravity and Cursor; on Codex a command that prints or sends a private key's content is denied (configured to deny, not verified on a real Codex host) and an `.env` read is advisory; not gated on Claude and OpenCode (§ Permissions / auto-approve) | Codex shell → printing or sending a private key denied (not verified on a real host), `.env` advisory |
 | Network | `curl` / `wget`, fetch tool | ask unless host in allowlist (§ Network allowlist) | Advisory on Claude shell, Codex; Antigravity denies once, retry passes |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
@@ -314,7 +314,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 Per host, outside the parts:
 
 - Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails refuses the deny tier with `permissionDecision: "deny"` and exits 0, because the `.claude/settings.json` registration ends in `|| true`, which swallows a non-zero exit. Its URL-host and edit checks are `additionalContext` advice, and it adds no ask or secret tier.
-- Codex: the `apply_patch` envelope parser, with the ask tier emitted as advisory.
+- Codex: the `apply_patch` envelope parser, with the ask tier held once.
 - Antigravity: the `antigravity-hook.js` envelope conversion and deny-once delivery, the `{ decision, reason }` driver, the `write_to_file` / `replace_file_content` edit tools (path `TargetFile`), and `view_file` and `run_command` (`CommandLine`).
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
@@ -498,7 +498,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; `.env` / `.env.*` ask — `.env.example` too: its `allow` row never fires, `ask` is evaluated before `allow` | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file`, path `AbsolutePath`) — key deny; `.env` / `.env.*` ask (Antigravity's own `ask`); `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` ask; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny; `.env` / `.env.*` ask; `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | not gated — no `Bash(...)` rows: a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and an ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project still hits the `Read(...)` deny, which Claude applies to those commands | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny for a command that exposes a private key's content (configured to deny, not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`, `ls`) gets the advisory. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is advisory `additionalContext` and the command runs | same detection as Cursor via `PreToolUse` (`run_command`) — Antigravity's own `ask` | `beforeShellExecution` ask on any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass | not gated — no `permission.bash` rows, same reason as Claude |
-| Shell / destructive | `permissions.deny` globs on force-push in any argument position — `--force`, `-f` / `-f…` cluster, `+refspec`, never `--force-with-lease` — plus `rm -rf` / `rm -fr` on `/*`, `~`, `~/*`, `$HOME`, `$HOME/*`, `${HOME}`, `${HOME}/*`, `chmod -R 777 /`; `permissions.ask` globs on publish, destructive gh, and destructive git in common flag orders (`git reset … --hard`, forced `git clean` (`-…f…`), whole-tree `git checkout` / `git restore`, `git rebase … -i`, `git stash drop` / `git stash clear`, `git filter-branch`), `--no-verify` on any git subcommand, `git commit -n`. Force-push and `reset --hard` globs also cover git global options before the subcommand (`git -C dir push --force`, `git -c k=v push origin +ref`, `git -C dir reset --hard`) and `f` second in a cluster (`-uf`, `-vf`). Globs match the command text, so `f` later in a cluster (`-uvf`) or a program behind `env -u FOO` is not matched; `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) refuses the deny tier on the parsed command (`permissionDecision: "deny"`), so it catches both. Shell `curl` / `wget` are not gated here — `permissions` cannot match a URL host, so only the `WebFetch` tool is allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; deny blocks; ask emitted as advisory `additionalContext`, command runs (Codex cannot prompt) | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; deny blocks every time; ask = Antigravity's own `ask` | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-shell.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass | `permission.bash` deny / ask globs, last match wins — same globs and gap as Claude. OpenCode 2.1.4 applies them: it turns each `permission.bash` row into a `shell` rule of its `permissions` list (seen in `opencode debug config` output on 2.1.4). `.opencode/plugin/bkit-guardrails.js` refuses the deny tier on the parsed command by throwing in `execute.before` (`tool.execute.before` on 1.x); on 2.1.4 that throw fails the tool call before the command runs (read in the 2.1.4 binary's bundled source; the vendor plugin page does not say). The throw itself is checked in process by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`; no test runs a live OpenCode session |
+| Shell / destructive | `permissions.deny` globs on force-push in any argument position — `--force`, `-f` / `-f…` cluster, `+refspec`, never `--force-with-lease` — plus `rm -rf` / `rm -fr` on `/*`, `~`, `~/*`, `$HOME`, `$HOME/*`, `${HOME}`, `${HOME}/*`, `chmod -R 777 /`; `permissions.ask` globs on publish, destructive gh, and destructive git in common flag orders (every `git reset`, every `git stash`, every `git push` the deny tier does not refuse (`--force-with-lease` included), forced `git clean` (`-…f…`), whole-tree `git checkout` / `git restore`, `git rebase … -i`, `git filter-branch`), `--no-verify` on any git subcommand, `git commit -n`. Force-push and `reset --hard` globs also cover git global options before the subcommand (`git -C dir push --force`, `git -c k=v push origin +ref`, `git -C dir reset --hard`) and `f` second in a cluster (`-uf`, `-vf`). Globs match the command text, so `f` later in a cluster (`-uvf`) or a program behind `env -u FOO` is not matched; `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) refuses the deny tier on the parsed command (`permissionDecision: "deny"`), so it catches both. Shell `curl` / `wget` are not gated here — `permissions` cannot match a URL host, so only the `WebFetch` tool is allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; deny blocks; ask held once (the first call is denied with the advice, the identical retry runs; Codex cannot prompt) | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; deny blocks every time; ask = Antigravity's own `ask` | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-shell.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass | `permission.bash` deny / ask globs, last match wins — same globs and gap as Claude. OpenCode 2.1.4 applies them: it turns each `permission.bash` row into a `shell` rule of its `permissions` list (seen in `opencode debug config` output on 2.1.4). `.opencode/plugin/bkit-guardrails.js` refuses the deny tier on the parsed command by throwing in `execute.before` (`tool.execute.before` on 1.x); on 2.1.4 that throw fails the tool call before the command runs (read in the 2.1.4 binary's bundled source; the vendor plugin page does not say). The throw itself is checked in process by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`; no test runs a live OpenCode session |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → advisory `additionalContext`, command runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` ask unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` allow; `webfetch` URL map (`"*": ask` → `*{domain}*: allow`) for the fetch tool, from the same allowlist (baked into `opencode.json`); shell `curl *`/`wget *` ask with no derived allow |
 | Granularity | Per-tool glob, plus a fail-open hook script for the shell deny tier | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission`, plus a fail-open plugin for the shell deny tier |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
diff --git a/.bkit/version b/.bkit/version
index 175eee2b2..2c75c95f7 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.2.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "128ddece3c68ab6edac211ce231155decafc18ba8536a6f8988863e127f5f591",
+    ".claude/settings.json": "e8a119a7d412a9e3f80a59f764d993ba6e487e05a0b3a8a9a27b5916f32daf40",
     "AGENTS.md": "83bf04d6f604e3ffad44a677961b4bc62c11213c9ab3413330131a413ea01a74",
     "CLAUDE.md": "f10a4f2eef97c6db12ea336a14a062a4089f97d042d5a007259c7738e0883e8e",
     ".gitattributes": "3fdc7d0fc2655afc90d395cf52cda7f99f211b991184dfafaecd84d93c5da336",
@@ -208,10 +208,10 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "b8a4a06485f84b9a2e9809af7b2dac46c540282a9f467fd9fc1b73fad4d6864d",
     ".bkit/jsonl.md": "b10a5f19e423de03c302cf03af6af3f4c02e072b4fdc912e1c0910e9823e6ef7",
-    ".bkit/providers.md": "cd84350a719e69837d96a698fe5597f98c79785d3e4079cb1867fbcf4901430e",
+    ".bkit/providers.md": "63d1a1aa483f91700fa09a5be5e168f5f7a478b07651234e957c7de80455cbf9",
     ".bkit/prompts.md": "194175488cbeed73d3d8a92bc6d2b50efa6ad2c8cda691213056fdbbdcecf4ab",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "de4c8bd6c6fded6dbc7ffde6799e2d6e5f0ddce30dc7ab67315cdd44b79de5e9",
+    ".bkit/workflows.md": "6fa4d4fc346afc984f3d176a0624ca150608f959ad259f8bffb00f83dbec8204",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "6ecf14b308f8c439cf9ade5f4ba08effe0c50c5eea344049030fbbf3eb64a03c",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 677dbba17..93750d89c 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1621,8 +1621,8 @@ Without `acceptEdits` / a wildcard allow surface, every `Bash`, `Edit`, `Write`,
 <!-- prettier-ignore -->
 | Bucket | Patterns | Purpose |
 | --- | --- | --- |
-| `allow` | `Bash(*)`, `Skill(*)`, `WebSearch`, `mcp__github__*`, `mcp__linear__*` (the `linear` server in `.mcp.json`), `mcp__jira__*` (the `jira` server), `Bash(git push --force-with-lease:*)`, `Read(./.env.example)`, `Read(./\*\*/.env.example)`, `WebFetch(domain:…)` per host in the network allowlist (apex + `*.` wildcard) | Blanket-allow shell, skills, tracker MCP, scoped web fetch. Claude evaluates `deny`, then `ask`, then `allow`: an `allow` row never overrides a matching `ask` or `deny`. `--force-with-lease` passes because no `deny` row matches it, not because of its `allow` row; the `.env.example` rows never fire, since `Read(./.env.*)` asks first. Session-conditional: bucket needs workspace trust; `Bash(*)` dropped in auto mode (§ Cloud sessions). |
-| `ask` | `sudo:*`, `brew install:*`, `(pnpm / npm / bun) publish:*`, `gh repo delete:*`, `gh pr close:*`, `gh release delete:*`; git: `git reset --hard:*`, `git reset \*--hard\*`, `git -\* reset \*--hard\*`, `git clean -fd(x):*`, `git clean -\*f\*`, `git filter-branch:*`, `git checkout -- .:*`, `git checkout \*.`, `git checkout \* . \*`, `git restore .:*`, `git restore \*.`, `git restore \* . \*`, `git stash drop:*`, `git stash clear:*`, `git rebase -i:*`, `git rebase \* -i( \*)`, `git rebase \*--interactive\*`, `git \* --no-verify( \*)`, `git commit -n\*`, `git commit \* -n( \*)`, `\*bkit\*tests jump\*`, `\*cli.js tests jump\*`, `\*cli.ts tests jump\*`; `Read(./.env)`, `Read(./.env.\*)`, `Read(./\*\*/.env)`, `Read(./\*\*/.env.\*)`, `Read(./.bkit/.env)` | Per-call human confirmation for destructive ops, hook-skipping commits / pushes and secret reads. The `\*` globs catch the same git commands with flags in another order (`git reset -q --hard`, `git clean -df`); a git global option before the subcommand (`git -C dir reset --hard`) is not matched. The `.env` rows are globs, not an enumeration of known filenames, because an enumeration silently drops `.env.ci` / `.env.preview` / anything a consumer invents into `defaultMode`. The recursive `./**/` forms cover monorepo `apps/*` and `packages/*`. Shell reads of secret files (`cat .env`) carry no `Bash(...)` row: a command-text glob cannot tell a read from a mention. |
+| `allow` | `Bash(*)`, `Skill(*)`, `WebSearch`, `mcp__github__*`, `mcp__linear__*` (the `linear` server in `.mcp.json`), `mcp__jira__*` (the `jira` server), `Read(./.env.example)`, `Read(./\*\*/.env.example)`, `WebFetch(domain:…)` per host in the network allowlist (apex + `*.` wildcard) | Blanket-allow shell, skills, tracker MCP, scoped web fetch. Claude evaluates `deny`, then `ask`, then `allow`: an `allow` row never overrides a matching `ask` or `deny`. a `--force-with-lease` push has no `allow` row and asks; the `.env.example` rows never fire, since `Read(./.env.*)` asks first. Session-conditional: bucket needs workspace trust; `Bash(*)` dropped in auto mode (§ Cloud sessions). |
+| `ask` | `sudo:*`, `brew install:*`, `(pnpm / npm / bun) publish:*`, `gh repo delete:*`, `gh pr close:*`, `gh release delete:*`; git: `git reset:*`, `git reset \*`, `git -\* reset \*`, `git stash:*`, `git stash \*`, `git -\* stash \*`, `git push:*`, `git push \*`, `git -\* push \*`, `git clean -fd(x):*`, `git clean -\*f\*`, `git filter-branch:*`, `git checkout -- .:*`, `git checkout \*.`, `git checkout \* . \*`, `git restore .:*`, `git restore \*.`, `git restore \* . \*`, `git rebase -i:*`, `git rebase \* -i( \*)`, `git rebase \*--interactive\*`, `git \* --no-verify( \*)`, `git commit -n\*`, `git commit \* -n( \*)`, `\*bkit\*tests jump\*`, `\*cli.js tests jump\*`, `\*cli.ts tests jump\*`; `Read(./.env)`, `Read(./.env.\*)`, `Read(./\*\*/.env)`, `Read(./\*\*/.env.\*)`, `Read(./.bkit/.env)` | Per-call human confirmation for destructive ops, hook-skipping commits / pushes and secret reads. The `\*` globs catch the same git commands with flags in another order (`git reset -q --hard`, `git clean -df`); a git global option before the subcommand (`git -C dir reset --hard`) is not matched. The `.env` rows are globs, not an enumeration of known filenames, because an enumeration silently drops `.env.ci` / `.env.preview` / anything a consumer invents into `defaultMode`. The recursive `./**/` forms cover monorepo `apps/*` and `packages/*`. Shell reads of secret files (`cat .env`) carry no `Bash(...)` row: a command-text glob cannot tell a read from a mention. |
 | `deny` | `Bash(rm -rf /\*)`, `Bash(rm -rf ~/\*)`, `Bash(rm -rf $HOME/\*)`, `Bash(chmod -R 777 /:*)`, `Bash(git push --force)`, `Bash(git push --force \*)`, `Bash(git push -f)`, `Bash(git push -f \*)`, `Bash(git push -f\*)`, `Bash(git push \* --force)`, `Bash(git push \* --force \*)`, `Bash(git push \* -f\*)`, `Bash(git push \* +\*)`, `Read(./\*\*/\*.pem)`, `Read(./\*\*/\*.p12)`, `Read(./\*\*/id_rsa)` | Hard-block catastrophic deletes, force-push and private-key reads. Force-push is denied as `--force`, `-f` / an `-f…` cluster, or a `+refspec`, in any argument position. No row is a `--force` prefix: `--force:*` and `--force*` also match `--force-with-lease` and would deny the allowed form. |
 
 Shell `curl` / `wget` are not on the Claude `ask` list. They run under `Bash(*)`, with `deny`, the auto-mode classifier, and `.claude/hooks/bkit-guardrails.cjs` (PreToolUse, matcher `Bash`) as the backstops. That hook refuses only the shell deny tier (force push, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`) and only advises on a `curl` / `wget` host. Claude rules match a command prefix, not a URL host, so per-domain allows are inexpressible and the only options are blanket-ask or blanket-allow; blanket-ask forces a prompt on every shell fetch in every mode (a content-scoped `ask` is evaluated before the classifier and beats a matching `allow`), which a cloud session has nobody to answer. `WebFetch(domain:…)` governs the `WebFetch` tool only, never `curl` in `Bash`. Cursor gates by parsed URL host (`bkit-guardrails.cjs`), OpenCode keeps `curl *` / `wget *` at ask with no derived allow (a command-string glob cannot match a host safely; its `bkit-guardrails.js` plugin refuses the deny tier only). Cursor runs an allowlisted-host fetch unprompted; Cursor asks on an undeclared host and OpenCode asks on every shell fetch; Claude and Codex emit an advisory instead (Claude to avoid re-adding the prompt, Codex because it cannot prompt).
diff --git a/.claude/settings.json b/.claude/settings.json
index 235822969..a6e0b983e 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -13,7 +13,6 @@
       "WebSearch",
       "Read(./.env.example)",
       "Read(./**/.env.example)",
-      "Bash(git push --force-with-lease:*)",
       "WebFetch(domain:12factor.net)",
       "WebFetch(domain:*.12factor.net)",
       "WebFetch(domain:agents.md)",
diff --git a/dist/install/write.js b/dist/install/write.js
index f8f103b25..f7e163dec 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -274,6 +274,12 @@ export function trackerEntryInSync(existing, owned) {
     return deepContains(mergeTrackerEntry(existing, owned), existing).ok;
 }
 export const RETIRED_SETTINGS_ENTRIES = [
+    // v4.12.0-v6.2.0, dropped in v6.3.0: a lease push asks, and Claude evaluates ask before allow.
+    {
+        file: ".claude/settings.json",
+        path: "permissions.allow",
+        value: "Bash(git push --force-with-lease:*)",
+    },
     // v3.0.0-v5.4.0, dropped in v5.5.0.
     { file: ".claude/settings.json", path: "permissions.allow", value: "mcp__claude_ai_Linear__*" },
     // v0.4.0-v2.2.3 (get_issue, list_issues, save_issue, list_comments, save_comment from v0.4.0;
@@ -588,6 +594,10 @@ export const RETIRED_DRIVER_HASHES = {
     ".claude/hooks/bkit-guardrails.cjs": [
         "dae41b58e61b055c816ef50f35a763949ec99d1c532dccab980c88d21f4c84f3",
     ],
+    // 6.2.0: turns every non-deny verdict into advisory context, so a `hold` verdict would run.
+    ".codex/hooks/bkit-guardrails.cjs": [
+        "ec25ae7605b88dcf63910914b42c1149cb36c9ba7deaaf0e0bec272fb331af19",
+    ],
 };
 const ANTIGRAVITY_DRIVER_FIX = {
     isStale: (driver) => driver.includes("hookSpecificOutput"),
@@ -602,6 +612,10 @@ const EDITED_DRIVER_FIXES = {
         isStale: (driver) => !/permissionDecision["']?\s*:/.test(driver),
         fix: 'never emits a `permissionDecision`, so Claude Code runs every command the managed block refuses. When `bkitGuardrails()` returns `{ verdict: "deny", reason }`, emit `{ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: result.reason } }`, or delete the file and re-run `bkit install` to get bkit\'s driver.',
     },
+    ".codex/hooks/bkit-guardrails.cjs": {
+        isStale: (driver) => !driver.includes('"hold"'),
+        fix: 'does not handle the `hold` verdict, so Codex runs the first call of every ask-tier command (`git reset`, `git stash`, `git push`) instead of blocking it once. When `bkitGuardrails()` returns `{ verdict: "hold", reason }`, emit `{ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: result.reason } }` as for `deny`, or delete the file and re-run `bkit install` to get bkit\'s driver.',
+    },
 };
 /** The text outside a file's single managed block, or null without exactly one block. */
 export function driverText(content, markerStyle) {
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 6600685d3..aa6104f07 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -989,3 +989,5 @@
 {"schema":3,"ts":1795090392250,"firstTs":1794947673228,"updates":2,"kind":"decision","key":"1028-challenge-lower-counts-working-tree","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1043","https://github.com/cbartens/bkit/issues/1043","scripts/gate/bkit-text-ceiling.mjs"],"status":"SUPERSEDED","summary":"Superseded: inside a git work tree `lower` and `raise` count the staged text, not the files on disk","description":"The row `1028-word-ceiling-counted-text-for-lower-and-raise` holds the answer on which text `lower` and `raise` count. `scripts/gate/bkit-text-ceiling.mjs` counts the staged text for both commands inside a git work tree, so another agent's unstaged edit in the same checkout is left out. `check` counts the files on disk.","rationale":"The owner chose the staged count on 2026-11-19; the answer is recorded under the key `1028-word-ceiling-counted-text-for-lower-and-raise`."}
 {"schema":3,"ts":1795090392360,"firstTs":1795084421822,"updates":2,"kind":"decision","key":"1028-word-ceiling-counted-text-for-lower-and-raise","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1043","https://github.com/cbartens/bkit/issues/1043","scripts/gate/bkit-text-ceiling.mjs","docs/testing.md"],"summary":"The word-ceiling commands `lower` and `raise` count the staged text; `check` counts the files on disk","description":"`scripts/gate/bkit-text-ceiling.mjs` has three commands. `lower` and `raise` rewrite the record `scripts/gate/bkit-text-ceiling.json`; `check` compares the word totals with it. Inside a git work tree `lower` and `raise` count each folder's `*.md` files as staged in the index, whatever another agent has left unstaged in the same checkout. An agent stages its own text edits before `lower`. The record passes `check` on a commit that carries every staged text change the command counted; a checkout has one index, so another agent's staged edit is counted too, and the command names the counted files with staged changes that `HEAD` does not hold. `check` counts the files on disk, so the changed-file gate sees a build's growth before it commits. Outside a git work tree all three count the files on disk.","rationale":"answered by the owner on 2026-11-19: \"Yes, count staged\" to the question \"Should the word-ceiling commands lower and raise count the staged text (issue 1043)?\". It fixes the stated failure (a record that fails `check` on the committed tree because another agent's unsaved edit was counted), keeps the record and the text in one commit, and leaves `check` and every gate as they are.","alternatives":["(a) keep counting the files on disk","(c) count `HEAD`, which needs a second commit for the record","(d) count disk but refuse while a counted file has unstaged changes"]}
 {"schema":3,"ts":1795091097953,"firstTs":1795091097953,"updates":1,"kind":"decision","key":"1037-tasks-open-counts-a-ticked-task-as-done","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1037","https://github.com/cbartens/bkit/issues/1037","https://github.com/cbartens/bkit/issues/1012",".bkit/core/engine/commands/workflow/tasks.ts",".bkit/core/engine/commands/workflow/context.ts"],"summary":"`bkit tasks open` counts a ticked task as done, as `bkit context brief --next` does","description":"`bkit tasks open` lists a task only when its box is unticked and its group's plan-execute log holds neither a `DONE` nor a `BLOCKED` line for it. A ticked task is never listed, with or without a log line, so a challenge task the Decision Pause accepted and ticked no longer sets `handover: true`. The two commands still differ on a `BLOCKED` line on purpose: `tasks open` counts it as an answer, the brief counts only `DONE`. This replaces the log-only rule of commit `0aeaac161` (deferral key `701-engine-work-build-challenge-low-bkit-core-engine-commands-workflow-tasks-ts-266`).","rationale":"answered by the owner on 2026-11-19: \"As per recommendation\" and \"Yes ticked is done\" to the question \"Should bkit tasks open count a ticked task as done (issue 1037)?\". The log-only rule came from a LOW finding about the verb's summary text, not from a run that went wrong; build 1028 then hit the mismatch in group 2, where two accepted challenge tasks read as a handover and Plan Verify would have been skipped. One rule serves `One home per fact` and `Runs finish unattended`.","alternatives":["Keep the log-only rule in `tasks open` and have the Decision Pause write a `DONE` line for each accepted task"]}
+{"schema":3,"ts":1795124748722,"firstTs":1789016284883,"updates":3,"kind":"decision","key":"claude-sessions-stay-in-accept-edits-with-no-shell-network-ask-row","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"manual"},"references":["458","441",".claude/settings.json",".bkit/workflows.md",".bkit/core/engine/install/modules/claude.ts","1019","1019-shell-guard-asks-on-every-reset-stash-and-plain-push"],"summary":"Claude sessions stay in acceptEdits with workspace trust granted host-side and no ask row on shell curl/wget — the only combination that reaches zero permission prompts without putting a classifier in the loop","description":"Three levers decide how often a Claude session stops to ask, and only one combination reaches zero. (1) defaultMode stays acceptEdits: it is the one value of the three that actually takes effect from .claude/settings.json, and it leaves the blanket Bash(*) allow in force. (2) Workspace trust is granted host-side by the generated cloud setup script, without which every allow row is ignored and each Bash call prompts. (3) Shell curl and wget carry no ask row, because a content-scoped ask is evaluated before the auto-mode classifier and always forces a prompt that a cloud session cannot answer. Destructive-git and .env-read ask rows are deliberately kept, and the git rows now cover every `git reset`, every `git stash` and every `git push` the deny tier does not refuse (#1019): `.agents/rules.md` § Git, CI & Merges says to ask before them, and workflow pushes go through `bkit branches push`, so the rows fire only on a raw command outside a workflow and cost no friction in normal operation.","rationale":"The goal is the fewest interruptions per workflow run, with mistakes absorbed by git rather than by prompts. acceptEdits plus trust plus no network ask row produces no prompts and no classifier round-trip on any command. The kept rows guard the one class git cannot undo: untracked files and uncommitted work have no reflog, so git clean -fd and git checkout -- . are unrecoverable in a way a bad commit never is. Claude cannot express a per-domain curl allow at all — its rules match a command prefix, not a URL host — so blanket-allow was the only alternative to a prompt on every fetch.","alternatives":"Switch defaultMode to auto — REJECTED, and it does not work where it would be set: auto has no effect from .claude/settings.json or .claude/settings.local.json (it also suppresses a user-scope defaultMode), and even applied from user settings it is higher friction, not lower, because auto mode drops blanket Bash(*) and routes every shell command through the classifier, adding a round-trip per command, classifier blocks as a new failure mode, and a fallback to prompting after three consecutive blocks. Keep the curl/wget ask rows and ratify them into the parity suite — REJECTED: one guaranteed prompt per context=web context-fetch block, unanswerable in cloud. Port Cursor's URL-host-parsing guardrail to Claude and opencode — the correct fix for the remaining edge (an undeclared host is ungated on Claude) but a materially larger build; left open on 441.","status":"ACTIVE"}
+{"schema":3,"ts":1795124749406,"firstTs":1792215300115,"updates":3,"kind":"decision","key":"guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"manual"},"references":[".bkit/core/hooks/guardrails-deny.js",".bkit/core/hooks/guardrails-tiers.js",".bkit/core/hooks/guardrails-read.js",".bkit/shared/.claude/settings.json",".bkit/shared/.opencode/opencode.json",".bkit/core/.bkit/providers.md",".bkit/core/engine/install/modules/index.integration.test.ts",".bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts","guardrails-shell-advisory-scope-and-detection","claude-sessions-stay-in-accept-edits-with-no-shell-network-ask-row","967","https://github.com/cbartens/bkit/issues/967","1019","1019-shell-guard-asks-on-every-reset-stash-and-plain-push"],"summary":"Every host's guardrails refuse the deny tier on the parsed command; the ask and secret tiers are parsed on the script hosts (Cursor, Codex, Antigravity) only; Claude and opencode also carry glob rows for the common git reorderings in the same tiers; --no-verify is ask-tier everywhere; shell reads of secret files are gated on the script hosts only","description":"`hooks/guardrails-deny.js` (`parseGit`, `gitDenyRule`, `denyRule`) reads each command the shared parser yields: git global options skipped, flags in any order, short clusters expanded, option values never read as flags. DENY, on all five hosts (the Claude hook, the OpenCode plugin and the Codex, Cursor and Antigravity hooks): `git push` with `--force`, an `f` in a short cluster, or a `+refspec` (`--force-with-lease` never); `rm` with `-r` and `-f` on `/`, `~` or `$HOME`; `chmod -R 777 /`. `hooks/guardrails-tiers.js`, on Codex, Cursor and Antigravity only — ASK: every `git reset`, every `git stash` (`list` and `show` included), every `git push` the deny tier does not refuse (`--force-with-lease` included), any `git clean` that is not `-n` / `--dry-run`, whole-tree `git checkout` / `git restore` (not `--staged` alone), `git rebase -i` / `--interactive`, `git filter-branch`, `--no-verify` on any git subcommand, `git commit -n`; plus a `secret` tier for a shell read of `.env` / `.env.*` (not `.env.example`), `*.pem`, `*.p12`, `id_rsa` — redirect targets, copy destinations, grep / rg patterns, comments and `ls` / `mv` / `test`-style commands are not reads. Cursor and Antigravity ask on the ask and secret tiers; Codex cannot prompt, so it holds an ask-tier command once (verdict `hold`, emitted as a deny, through `adviseOnceDelivery`) and runs the identical retry, while its secret tier stays advisory. Claude `permissions` and opencode `permission.bash` add glob rows for the same tiers (`git push * --force`, `git push * -f*`, `git push * +*`, `git reset*`, `git stash*`, `git push*`, `git clean -*f*`, `git checkout *.`, `git restore *.`, `git * --no-verify`, …); they carry no rows for shell secret reads. The Claude hook and the OpenCode plugin add no ask or secret tier.","rationale":"Prefix rows and literal regexes let `git reset -q --hard`, `git clean -df`, `git push origin +dev` and `git push origin dev --force` through on every host. Claude and opencode globs still match a command prefix, so they miss a deny-tier command behind a wrapper (`env -u FOO git push -f`) or a later `f` in a cluster (`-uvf`); the parsed deny tier in the Claude hook and the OpenCode plugin catches those, and the globs stay as a second layer. Only the deny tier is refused there: an ask from a Claude hook is evaluated before the auto-mode classifier and stalls unattended runs, so ask stays with the permission globs. Only force-push and the catastrophic deletes are deny: the permissions deny list is global to every agent Bash call, and `.agents/rules.md` permits `--force-with-lease` on personal branches. opencode is last-match-wins, so its ask rows for `--no-verify` sit after the `git push --force-with-lease*` allow and its anywhere-force deny rows after those, keeping the existing keys so no consumer migration is needed. Claude and opencode get no shell secret-read rows because a command-text glob such as `Bash(* .env *)` also matches `cp .env.example .env`, `git add .env.example`, grep patterns and commit messages, and an ask stalls autonomous and cloud runs on those harmless commands, which costs more than the read it would catch. #1019: `.agents/rules.md` says ALWAYS ask before a push and never reset or stash unprompted, so the ask tier widens to every reset, stash and non-denied push. The shipped Claude `git push --force-with-lease` allow row was inert (Claude evaluates deny, ask, then allow) and is retired; opencode's lease key stays last with the value `ask`, so a plain `git push --force` still ends on deny. Codex had no way to ask, so the first call of an ask-tier command is held once.","alternatives":"Leave the Claude hook advisory-only and rely on the deny globs — rejected: prefix globs miss wrapped and clustered forms. Add ask and secret tiers to the Claude hook — rejected: a hook ask stalls unattended runs. Shell secret-read glob rows on Claude and opencode (`Bash(* .env *)`, `Bash(*.pem *)`, `Bash(* id_rsa *)`) — rejected: they cannot tell a read from a mention and stall unattended runs. Mass-promote the PROHIBITED git list to deny — rejected by the tier split above.","status":"ACTIVE"}
diff --git a/docs/deployments.md b/docs/deployments.md
index 801cdb789..db6ae28fa 100644
--- a/docs/deployments.md
+++ b/docs/deployments.md
@@ -590,7 +590,7 @@ The full pre-push gate checks the same static, unit and integration tiers as CI.
 **CI-suppressor HEAD guard (pre-push, before gates):** it applies on a branch other than `dev` / `main` whose HEAD carries a skip-CI token (`[skip ci]`, `[ci skip]`, `[no ci]`, `[skip actions]`, `[actions skip]`), which `bkit ci skip-token` reports with exit 0. The hook then probes `gh pr list --head <branch> --state open`. First match wins:
 
 - **If** a PR is open **and** `bkit ci bookkeeping-push --from=<remote head>` exits 0 → allowed. `<remote head>` is the SHA git hands the hook on stdin. Exit 0 means every file changed since that head is on ship's `--scope=pr` allow-list (§ No CI run for ship's own docs commit), so the PR's checks at the remote head still cover the code.
-- **If** a PR is open → blocked, because the PR's checks would stay green without testing the pushed code. This covers any other file, a rewritten head and no remote head. Add a clean trigger commit and push again.
+- **If** a PR is open → blocked, because the PR's checks would stay green without testing the pushed code. This covers any other file, a rewritten head and no remote head. Add a clean trigger commit and push it with `bkit branches push`.
 - **If** no PR is open → allowed. Workflows push `[skip ci]` heads for mid-loop status and the abort handover.
 - **If** `gh` is unavailable → warn and allow. This is the manual-push backstop, and the workflows' CI-Dispatch Gate covers the close push.
 - **If** the lookup returned a full page (1000 open PRs share the head branch name, none from this repo) → blocked, because an open PR cannot be ruled out.
diff --git a/docs/migrations.md b/docs/migrations.md
index 560bbf87f..32db901e0 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -20,6 +20,7 @@
 | --- | --- | --- | --- | --- |
 | Retired Antigravity hook drivers | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `writeTier2`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs` / `bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to 5.1.0's Claude-shaped `hookSpecificOutput` driver → whole file replaced with the current template (`{ decision, reason }` driver). An edited driver is kept; install / upgrade prints the fix. | 5.1.0 | `.bkit/core/engine/install/write.test.ts` (fixtures `tests/fixtures/antigravity-5.1.0/`) |
 | Retired Claude Code guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.claude/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 5.0.0-6.1.x driver, which emits only `additionalContext` and so drops the managed block's `{ verdict: "deny", reason }` → whole file replaced with the current template (`permissionDecision: "deny"` driver). An edited driver is kept; when it has no `permissionDecision:` key, install / upgrade prints the deny emit to add. | 5.0.0-6.1.x | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/claude-6.1.1/`) |
+| Retired Codex guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.codex/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 6.2.0 driver, which turns every non-deny verdict into advisory context and so would run a `hold` verdict (the first call of an ask-tier command) → whole file replaced with the current template (`deny` and `hold` both emit `permissionDecision: "deny"`). An edited driver is kept; when it has no `"hold"` handling, install / upgrade prints the emit to add. | 6.2.0 | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/codex-6.2.0/`) |
 | Lite workflows retired | `.bkit/core/engine/install/modules/core.ts` (`migrateRetiredLite`, called by `runBkitDocs`); `.bkit/core/engine/commands/install/uninstall.ts` (`CORE_TEMPLATE_DOCTRINE`) | Managed block stripped from `.bkit/lite.md` and `.agents/shortcuts.md`; consumer lines below `<!-- bkit:end -->` (minus the seeded `## Project Lite Workflows` / `## Project Shortcuts` headings) merge into `.bkit/lite.md` under the first line `<!-- bkit:retired-lite-stub -->`; the file is deleted when no lines remain; `.agents/shortcuts.md` deleted. A file with the sentinel and no managed block is the retired stub: silent, no write. No single managed block and no sentinel → left in place; install / upgrade prints the fix. Uninstall strips `.agents/shortcuts.md` like any managed doc and never touches the stub. | 5.1.0-6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Network allowlist moved to `.bkit/allowlist.json` | `.bkit/core/engine/install/network-allowlist.ts` (`writeNetworkAllowlist`, called by `runCoreModule` and `renderManagedOutputs`) | `.cursor/allowlist.json` whose path `.bkit/version` `canonicalHashes` records → deleted, because bkit owned the whole file and `.bkit/allowlist.json` replaces it. The hash prunes on the same run. An unrecorded file is left alone. | up to 5.2.4 | `.bkit/core/engine/install/network-allowlist.test.ts`; `.bkit/core/engine/install/modules/index.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired dev lock deleted | `.bkit/core/engine/install/modules/core.ts` (`migrateRetiredDevLock`, called by `runBkitDocs`) | `.bkit/.dev.lock` (a file; the repo-wide dev lock nothing reads any more) → deleted. A directory at that path is left alone. | up to 5.3.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
@@ -44,7 +45,7 @@
 | Vale style `House` → `Bkit` | `.bkit/core/engine/install/modules/core.ts` (`migrateValeHouseStyle`, `SHIPPED_HOUSE_RULE_HASHES`, called by `runBkitDocs`) | `.vale/styles/House/{Filler,Hedging,LLMSlop,Verbose}.yml` matching a shipped release move to `.vale/styles/Bkit/` when absent; an edited rule, a taken target or a symlinked rule stays with a warning naming the manual move; a symlinked `.vale`, `.vale/styles`, `House` or `Bkit` directory leaves the rules unmoved with a warning. `.vale.ini` `House.<moved>` → `Bkit.<moved>`; `BasedOnStyles` swaps `House` for `Bkit` once `House/` is empty (directory removed), else appends `Bkit`. Own rules stay, including an own entry named like a moved rule without `.yml` (a `Filler/` folder). Unhashed writes. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Slop plugin ignores inert skip text | `.bkit/core/engine/install/modules/core.ts` (`migrateSlopTypeSuppression`, `RETIRED_SLOP_PLUGIN_HASH`, called by `runBkitDocs`) | `scripts/slop/bkit-slop-type-suppression.mjs` byte-identical to the shipped v6.0.0 template → replaced with the current template. An edited copy, a non-file or a symlinked path stays with a warning to merge `.bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs` by hand. An absent or current copy stays untouched. Dry run records the same update without writing; `unhashed` keeps the copy consumer-owned. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` (fixture `tests/fixtures/slop-6.0.0/`) |
 | Project docs moved out of managed ownership | `.bkit/core/engine/install/project-docs.ts` (`syncProjectDocs`, `LEGACY_STARTER_DIGEST_HISTORY`), `.bkit/core/engine/install/managed-block.ts` (`stripManagedWrapper`); called by `runInstall` and `runUpgradeCommand` | `docs/{architecture,technology,security,data-schema,testing,deployments,observability,design,noise,setup}.md` carrying the `<!-- bkit:start -->` / `<!-- bkit:end -->` lines and the `bkit:managed` notice → those lines (and one padding blank line each) removed, every other byte kept, CRLF included. Ambiguous wrappers (missing partner, inverted, repeated, inside a code fence) and symlinked or non-file paths are kept and reported. Then `.agents/docs.md` `## Project Documents` gains a row per present default doc whose indexed equivalent row is absent, out of tree or unsafe (an equivalent is the same basename or a Scope naming "Equivalent to docs/x.md"; skipped equivalents are printed); an unreadable index is left byte-for-byte with a warning. Dry run reports the same writeset. | 5.0.0-6.1.x (every released starter, branch-agnostic normalization) | `.bkit/core/engine/install/project-docs.test.ts`; `.bkit/core/engine/install/managed-block.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
-| Retired settings entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | `mcp__claude_ai_Linear__*` in `permissions.allow` of `.claude/settings.json` → removed; shipped `v3.0.0` through `v5.4.0`, dropped in `v5.5.0` (`f57bc5942`). The ten Linear connector tool grants `mcp__claude_ai_Linear__list_teams`, `mcp__claude_ai_Linear__list_projects`, `mcp__claude_ai_Linear__list_issues`, `mcp__claude_ai_Linear__list_issue_labels`, `mcp__claude_ai_Linear__list_issue_statuses`, `mcp__claude_ai_Linear__get_issue`, `mcp__claude_ai_Linear__get_issue_status`, `mcp__claude_ai_Linear__save_issue`, `mcp__claude_ai_Linear__list_comments`, `mcp__claude_ai_Linear__save_comment` → removed the same way; `get_issue`, `list_issues`, `save_issue`, `list_comments`, `save_comment` shipped from `v0.4.0`, the other five from `v2.0.5`, all last in `v2.2.3`. An exact match is removed even when a person added it, and the install / upgrade output names each removed entry so it can be added back: in that person's `.claude/settings.local.json`, or, for the whole team, by listing `Linear` in the `mcp-servers` block of `.agents/context.md`; bkit then derives `mcp__claude_ai_Linear__*` for Claude, which pre-approves every Linear connector tool, reads and writes (`.bkit/providers.md` § MCP servers). A removed grant that `mcp__claude_ai_Linear__*`, derived from that block, covers is named as covered by it. When the file already holds the whole template, key and entry order stay as they are. An entry that only starts like a retired one (for example `mcp__claude_ai_Linear__my_own_tool`) is kept, and only `bkit upgrade` warns about it, once per run; `bkit check` names a retired entry still held (`retired-settings-entry`). A value that `resolveClaudeDerivedAllows` derives (a `Linear` row in the `mcp-servers` block) is kept and not reported. Only `permissions.allow` entries may be listed; any other path throws, naming the value and its path. Add one list line and one row here per later retired entry. | up to 5.4.x | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`, `writeTier2JsonContained`, list-versus-migrations test); `.bkit/core/engine/install/modules/claude.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Retired settings entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | `mcp__claude_ai_Linear__*` in `permissions.allow` of `.claude/settings.json` → removed; shipped `v3.0.0` through `v5.4.0`, dropped in `v5.5.0` (`f57bc5942`). The ten Linear connector tool grants `mcp__claude_ai_Linear__list_teams`, `mcp__claude_ai_Linear__list_projects`, `mcp__claude_ai_Linear__list_issues`, `mcp__claude_ai_Linear__list_issue_labels`, `mcp__claude_ai_Linear__list_issue_statuses`, `mcp__claude_ai_Linear__get_issue`, `mcp__claude_ai_Linear__get_issue_status`, `mcp__claude_ai_Linear__save_issue`, `mcp__claude_ai_Linear__list_comments`, `mcp__claude_ai_Linear__save_comment` → removed the same way; `get_issue`, `list_issues`, `save_issue`, `list_comments`, `save_comment` shipped from `v0.4.0`, the other five from `v2.0.5`, all last in `v2.2.3`. `Bash(git push --force-with-lease:*)` in `permissions.allow` of `.claude/settings.json` → removed the same way; shipped from `v4.12.0` through `v6.2.0`, dropped in `v6.3.0` (a lease push now asks, and Claude evaluates ask before allow). An exact match is removed even when a person added it, and the install / upgrade output names each removed entry so it can be added back: in that person's `.claude/settings.local.json`, or, for the whole team, by listing `Linear` in the `mcp-servers` block of `.agents/context.md`; bkit then derives `mcp__claude_ai_Linear__*` for Claude, which pre-approves every Linear connector tool, reads and writes (`.bkit/providers.md` § MCP servers). A removed grant that `mcp__claude_ai_Linear__*`, derived from that block, covers is named as covered by it. When the file already holds the whole template, key and entry order stay as they are. An entry that only starts like a retired one (for example `mcp__claude_ai_Linear__my_own_tool`) is kept, and only `bkit upgrade` warns about it, once per run; `bkit check` names a retired entry still held (`retired-settings-entry`). A value that `resolveClaudeDerivedAllows` derives (a `Linear` row in the `mcp-servers` block) is kept and not reported. Only `permissions.allow` entries may be listed; any other path throws, naming the value and its path. Add one list line and one row here per later retired entry. | up to 5.4.x | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`, `writeTier2JsonContained`, list-versus-migrations test); `.bkit/core/engine/install/modules/claude.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 
 ## Detect-only guards
 
diff --git a/docs/testing.md b/docs/testing.md
index 2dd357fd4..b91885884 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -924,8 +924,8 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/test-file-script.integration.test.ts` | Integration | bkit's own `bkit:test:file` (`scripts/ci/bkit-test-file.mjs`) on a `.bats`, a `node:test` `.mjs` and a Vitest file: the JUnit report at `$BKIT_TEST_REPORT` holds the named test passed (read with the audit's `parseJunit` / `judgeGreen`); unset report path leaves the test file untouched; files of two runners → exit 2; a `node:test` file whose test awaits a never-exiting child exits 1 within the limit, reported as a failure. `bkit:lint:file` exits 0 on each kind. |
 | `.bkit/core/engine/audits/repo/check-dist.integration.test.ts` | Integration | `scripts/gate/bkit-check-dist.mjs` in a scratch git repo: a staged edit with a matching staged `dist/` passes beside an unstaged engine edit; a stale staged `dist/` exits 1 with `[bkit] dist/ is stale`; the working tree's `dist/` bytes and `tmp/` stay untouched; a staged `dist/` file shadowed by a tab-named twin exits 1 as stale; a staged `dist/` that matches the build only through a `.gitattributes` filter exits 1 as stale; a staged `tsconfig.json` with `noEmit` and no staged `dist/` exits 1 with `[bkit] the staged tree compiles to no file under dist/`; `--ref=<commit>` judges that commit: a stale commit fails while the fix is staged, a correct commit passes beside an unrelated staged engine edit, a `--ref` value that is empty, starts with `-` or is not a commit exits 1 with `[bkit] --ref value is not a commit` and leaves no scratch folder; without `--ref` the index is read. |
 | `.bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts` | Integration | `tests/shell/setup_suite.bash` under a linked worktree's `GIT_DIR`: clears every `GIT_*` variable, fails and undoes a test's identity or `core.bare` write; a hanging bats test fails with `timeout after` under `CI=true`. |
-| `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | Integration | Cursor destructive-op / secret-exposure hook (`.cursor/hooks/bkit-guardrails.cjs`, spawned): the tiers judge the commands that run, not quoted text (a quoted commit message, `echo`, `grep` and `gh` body allowed; a force push inside `$(…)`, `bash -c` (also `bash -c -- '…'`), `eval`, `env -S`, `find -exec`, `function f { …; }`, a heredoc fed to `bash`, literal `echo` / `printf` / `cat <<` text piped into a shell, an `echo` in `<(…)` given to `bash` or `source`, or behind `timeout` / `env -u` / `nice` / `setsid` refused; `echo … \| grep` and `echo … \| cat` allowed; a command over 256 KiB cut on a character boundary); `rm -rf` of a root or home (also `//`, `/.`, behind `doas` or `busybox`) refused and of a project path allowed, a world-writable `chmod -R` of `/` (`777`, `0777`, `a+rwx`), `sudo` and `doas` as program or wrapper, `bkit tests jump` (refused on Codex only), `cat .env` and `cat < .env`; the deny part spliced once into the Claude, Codex, Cursor and Antigravity hooks; curl-wget host allowlist read from the parsed curl / wget words only (a URL in a quoted `echo` is not a fetch; one after `--` or behind `timeout` / `env -u` is), private-key and `.env` reads, managed-block boundary. Shell-edit advice from the known-writers table: each writer names its target (`perl -lpi` and `-0777pi` too), a variable target (also `find -exec sed -i … {} +`) warns without a name, `git -C sub apply` warns, `node` / `python3` script runs, `prettier --check` and `git checkout -b` are silent; the analysis bounds and the output budget; `guardrails-shell.js` is at most 1433 lines; live visibility on any host stays unverified. |
-| `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Integration | The five hosts' guardrails hooks as install renders them: `composeAdvice` gives Codex, Cursor and Antigravity one advice text for deny, ask, secret, fetch and edit apart from the host name, and a long fetch command is cut inside the 2000-byte budget; the Claude hook prints a deny JSON and exits 0 for an `env -u FOO` force push and no deny for a quoted one; the OpenCode plugin, run in process on 1.x and 2.0 payloads, throws for that force push, returns for `git status` and returns when it errors; one command table gets the same refuse-or-allow verdict on all five hosts, with ask only on Cursor and Antigravity and the Codex-only `bkit tests jump` deny; private-key shell commands: Codex denies each command that prints a key's content or sends it off the machine (`git show`, `dd`, `openssl` encoders, `@file` uploads, `scp` to a host, globs that can match a key) and does not deny one that uses, writes, edits in place or names a key file, Cursor and Antigravity ask on every command that names a key file (`id_ed25519`, `*.key` and key globs included), and Claude Code and OpenCode allow; `classifyShell`, loaded from the rendered Cursor block, gives `deny` for `codex` and `secret` for `cursor` and `antigravity` from the host argument alone; an argv-array command (`["bash", "-lc", "git push -f origin dev"]`) is refused on Claude, Codex and Antigravity and a quoted array element is not. No test starts a host session. |
+| `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | Integration | Cursor destructive-op / secret-exposure hook (`.cursor/hooks/bkit-guardrails.cjs`, spawned): the tiers judge the commands that run, not quoted text (a quoted commit message, `echo`, `grep` and `gh` body allowed; a force push inside `$(…)`, `bash -c` (also `bash -c -- '…'`), `eval`, `env -S`, `find -exec`, `function f { …; }`, a heredoc fed to `bash`, literal `echo` / `printf` / `cat <<` text piped into a shell, an `echo` in `<(…)` given to `bash` or `source`, or behind `timeout` / `env -u` / `nice` / `setsid` refused; `echo … \| grep` and `echo … \| cat` allowed; a command over 256 KiB cut on a character boundary); `rm -rf` of a root or home (also `//`, `/.`, behind `doas` or `busybox`) refused and of a project path allowed, a world-writable `chmod -R` of `/` (`777`, `0777`, `a+rwx`), `sudo` and `doas` as program or wrapper, `bkit tests jump` (refused on Codex only), every `git reset`, `git stash` and non-denied `git push` asked on Cursor, `cat .env` and `cat < .env`; the deny part spliced once into the Claude, Codex, Cursor and Antigravity hooks; curl-wget host allowlist read from the parsed curl / wget words only (a URL in a quoted `echo` is not a fetch; one after `--` or behind `timeout` / `env -u` is), private-key and `.env` reads, managed-block boundary. Shell-edit advice from the known-writers table: each writer names its target (`perl -lpi` and `-0777pi` too), a variable target (also `find -exec sed -i … {} +`) warns without a name, `git -C sub apply` warns, `node` / `python3` script runs, `prettier --check` and `git checkout -b` are silent; the analysis bounds and the output budget; `guardrails-shell.js` is at most 1433 lines; live visibility on any host stays unverified. |
+| `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Integration | The five hosts' guardrails hooks as install renders them: `composeAdvice` gives Codex, Cursor and Antigravity one advice text for deny, ask, secret, fetch and edit apart from the host name, and a long fetch command is cut inside the 2000-byte budget; the Claude hook prints a deny JSON and exits 0 for an `env -u FOO` force push and no deny for a quoted one; the OpenCode plugin, run in process on 1.x and 2.0 payloads, throws for that force push, returns for `git status` and returns when it errors; one command table gets the same refuse-or-allow verdict on all five hosts, with ask on Cursor and Antigravity, a first-call hold and an identical-retry pass on Codex for every `git reset`, `git stash` and non-denied `git push`, and the Codex-only `bkit tests jump` deny; private-key shell commands: Codex denies each command that prints a key's content or sends it off the machine (`git show`, `dd`, `openssl` encoders, `@file` uploads, `scp` to a host, globs that can match a key) and does not deny one that uses, writes, edits in place or names a key file, Cursor and Antigravity ask on every command that names a key file (`id_ed25519`, `*.key` and key globs included), and Claude Code and OpenCode allow; `classifyShell`, loaded from the rendered Cursor block, gives `deny` for `codex` and `secret` for `cursor` and `antigravity` from the host argument alone; an argv-array command (`["bash", "-lc", "git push -f origin dev"]`) is refused on Claude, Codex and Antigravity and a quoted array element is not. No test starts a host session. |
 | `.bkit/core/engine/install/modules/core.test.ts` (authoring pointers) | Unit | The shipped rules and every audit and plan template keep their authoring pointer in the editor note, apart from the filling-agent rules; no retired `lite.md` pointer remains. |
 | `.bkit/core/engine/install/modules/core.integration.test.ts` (shell advice) | Integration | Fresh install and upgrade of the shared hook behavior in a real temporary consumer: managed shell advice arrives, customised outer driver bytes and a custom Claude registration group are preserved, and `authoring.md` resolves locally. Upgrade from the shipped registrations (Claude, Cursor and Antigravity) is covered: the old shipped gateguard entries are replaced, not duplicated. |
 | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | Integration | Claude and Cursor `bkit-preflight.sh` as generated (spawned under bash): the rules-read advisory on an IDE session and merged with the tracker guard result in the one session-start document on a cloud session, missing key / issue hard-stops in each host's output shape, the shared `preflight-tracker.sh` guard carried verbatim (GitHub, Linear by state category, Jira through `bkit issues fetch`, no-id sessions unguarded, a `GITHUB_ISSUE_ID` that is not digits stopped before any API call, an unknown `bkit.tracker.default` stopped naming the value and the valid names). |
@@ -939,7 +939,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | Unit | `scripts/gate/bkit-text-ceiling.mjs check` fails above the ceiling (naming total, ceiling, grown files and the raise command), passes at it, fails below it (naming `lower`); `raise` without a reason, `raise` from a non-terminal caller (no flag or variable skips this) and `lower` when above refuse and leave the record unchanged; `raise` at a terminal shows old and new ceilings and writes only after the typed confirmation; a missing or empty folder and an invalid-JSON record outside a merge fail with one line naming the record path read; in real temp git repos, `lower` settles a merge or rebase record conflict to the current total with the higher side's reason (ours on a tie) and leaves the record unstaged, applies the merge rule to a rebase that carries a raise above ours' ceiling, refuses (record bytes unchanged) a total above the merge rule, above the higher side when both sides raised, or above the smaller of ours and ours + theirs - base in a revert, cherry-pick, `git apply -3` or `git am -3`, and in a revert or `cherry-pick -n` while a rebase is paused, and refuses while a prompt file is unmerged, record in conflict or not; `lower` and `raise` count the staged text (a staged new file and a file deleted on disk but still in the index count, an unstaged edit or new file does not and is named as not counted, a line-ending rule alone names nothing, a folder with files on disk and none staged is refused with the `git add` hint, a leaked `GIT_DIR` does not change which index is counted), `lower` names every counted staged change not yet committed and prints no such note when the index equals `HEAD`, so a record it writes passes `check` on a commit that carries those changes; `check` inside a git repo counts disk and fails below on an unstaged shrink; a record checked out from one side but still unmerged counts as a conflict; `check` and `raise` on a conflicted record name `lower`; growth names only files that grew since the record's last commit; bkit's own folders sit at the committed ceilings. |
 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | Integration | The rules-read advisory on the hosts with no session-start event: the OpenCode plugin driven through both the 1.x `server()` and 2.0 `setup()` shapes, and the rendered Codex and Antigravity `bkit-rules.cjs` hooks spawned as their host runs them — advisory once per session (also when the state dir cannot be written: per-user state dir, in-process memory for OpenCode), fail-open, no `AGENTS.md`; the shell and JS parts hold the byte-identical advisory string. |
 | `.bkit/core/engine/render/parts.test.ts` | Unit | `renderParts` part-line splicing (JS and shell markers, no nesting, missing part throws); the host hook templates splice parts only inside the managed block, every part is used by two or more hosts, and every generated hook passes `node --check` / `bash -n`. |
-| `.bkit/core/engine/install/modules/index.integration.test.ts` | Integration | One canonical permission-gate table asserted across Claude `settings.json`, OpenCode `opencode.json`, Cursor `bkit-guardrails.cjs` and Codex `bkit-guardrails.cjs` — same verdict for every destructive command on all four hosts; secret reads asserted on Antigravity, Cursor and OpenCode `bkit-guardrails.cjs` (Codex has no file-read tool, so its reads are shell commands); Codex denies a shell command that prints or sends a private key's content (`it.each` over the exposing and the use-write-or-name commands) and keeps `.env` reads advisory. Plus shell-as-edit-channel advisories, curl / wget host matching, every hook finding `.bkit/allowlist.json` from payload dirs whatever its cwd, every reader host's install writing it (and moving a recorded `.cursor/allowlist.json`), and the documented per-host divergences. |
+| `.bkit/core/engine/install/modules/index.integration.test.ts` | Integration | One canonical permission-gate table asserted across Claude `settings.json`, OpenCode `opencode.json`, Cursor `bkit-guardrails.cjs` and Codex `bkit-guardrails.cjs` — same verdict for every destructive command on all four hosts, every `git reset`, `git stash` and non-denied `git push` asking (Codex: held once, the retry runs) while the force-push deny stays; secret reads asserted on Antigravity, Cursor and OpenCode `bkit-guardrails.cjs` (Codex has no file-read tool, so its reads are shell commands); Codex denies a shell command that prints or sends a private key's content (`it.each` over the exposing and the use-write-or-name commands) and keeps `.env` reads advisory. Plus shell-as-edit-channel advisories, curl / wget host matching, every hook finding `.bkit/allowlist.json` from payload dirs whatever its cwd, every reader host's install writing it (and moving a recorded `.cursor/allowlist.json`), and the documented per-host divergences. |
 | `.bkit/core/engine/commands/workflow/context.test.ts` | Unit | Untrusted-content fence: identical at every workflow write site, no second fence from shipped fetch blocks, `Context:` names untrusted `Read:` paths. |
 | `.bkit/core/engine/commands/conventions.test.ts` | Unit | `bkit <noun> <verb>` conventions over `commands/registry.ts`: kebab nouns / verbs / flags, camelCase output keys, own exit codes in 3-79, every exit code a source can return (its `EXIT_*` constants and exit-code maps) listed in some verb's `--help` table, every exported command present in `COMMANDS`, every source in `commands/{workflow,ci,setup}/` tested and writing only via `ctx.log` / `ctx.emit`, every `shared/*.ts` tested; checker negative controls (including a help check that fails). |
 | `commands/lib.test.ts` | Unit (boundary: real temp git repo + linked worktree) | Flag parsing and usage errors (a literal `{UPPER}` placeholder in any flag or positional value refused, exit 2), the `invocation-context/` folder is `0700` whether created or found, dispatch and classic-verb collision (`bkit status`), help rendering, exit-code mapping, UTC month, skip-CI tokens, repo root from a worktree, `status.jsonl` location per workflow kind, the active run a call is journaled under (`--fid` never matches another feature's run, and finds its own run from an earlier month); the tests-lock status file (`readLockStatus`, `classifyLockOutcome`): a give-up or refusal is read from the file and the exit code alone, a reworded script sentence changes nothing, and an absent, empty or other-lock file reads as a gate result. |
diff --git a/tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt b/tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt
new file mode 100644
index 000000000..7e244ee38
--- /dev/null
+++ b/tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt
@@ -0,0 +1,2358 @@
+#!/usr/bin/env node
+// bkit-guardrails.cjs — bkit destructive-op shell gates (Codex CLI).
+//
+// Twin of `.cursor/hooks/bkit-guardrails.cjs`: bkit generates the same shell detection and
+// deny / ask tiers into both at install (bkit's `core/hooks/`). Wired from
+// `.codex/hooks.json`, matcher `Bash` — Codex's canonical tool name for shell execution.
+//
+// TWO THINGS DIFFER FROM THE CURSOR TWIN:
+//
+//   1. NO `ask`. Codex parses `permissionDecision: "ask"` but does not implement it —
+//      an attempt is recorded as an error and the tool call proceeds anyway. The ask
+//      tier is emitted as `additionalContext`: an advisory the model reads, the command
+//      still runs. The deny tier is a real block. Asserted in bkit's hook parity
+//      tests; see providers.md.
+//   2. ENVELOPE. Codex is the Claude-family hook contract (stdin `tool_name` /
+//      `tool_input`, stdout `hookSpecificOutput`), not Cursor's `beforeShellExecution`
+//      + `{ permission }` shape.
+//
+// REGISTRATION: `.codex/hooks.json`, matcher `Bash`. Codex loads project-local hooks
+// only once the project `.codex/` layer is TRUSTED — until then this does not run.
+// See .bkit/providers.md § GateGuard.
+//
+// CONTRACT — do not regress:
+//   - FAIL OPEN: one top-level catch swallows every error and exits 0.
+//   - DENY IS REAL: the deny tier returns permissionDecision "deny" and blocks.
+//   - PURE ENGINE: everything between the markers is a decision engine only — no stdin
+//     read, no stdout write. Add your own gates in the driver below the block.
+//
+// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every
+// `bkit install` / `bkit upgrade`.
+
+"use strict";
+
+// bkit:start
+
+// bkit:managed v6.2.0 — do not edit; run `bkit upgrade` to refresh
+
+const fs = require("node:fs");
+const os = require("node:os");
+const path = require("node:path");
+
+// --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
+// Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
+
+// Basename patterns for quality-gate configs (lint / format / types / test / slop).
+// A matching path gets the gate-config advisory instead of the first-touch checklist.
+// JS / TS first, then the other ecosystems' gate configs (Python, Go, Rust). Mixed-purpose
+// manifests that also hold dependencies and metadata (package.json, pyproject.toml,
+// setup.cfg, tox.ini) are not matched: routine edits to them are not gate edits.
+const GATE_CONFIG_PATTERNS = [
+  /^tsconfig(\..+)?\.json$/,
+  /^vitest\.config\.[mc]?[jt]s$/,
+  /^vite\.config\.[mc]?[jt]s$/,
+  /^jest\.config\.([mc]?[jt]s|json)$/,
+  /^eslint\.config\.[mc]?[jt]s$/,
+  /^\.eslintrc(\.(json|js|cjs|ya?ml))?$/,
+  /^\.prettierrc(\.(json|js|cjs|mjs|ya?ml|toml))?$/,
+  /^prettier\.config\.[mc]?js$/,
+  /^\.prettierignore$/,
+  /^prettierignore\.example$/,
+  /^biome\.jsonc?$/,
+  /^\.vale\.ini$/,
+  /^slop-scan\.config\.json$/,
+  /^\.lintstagedrc(\.(json|js|cjs|mjs|ya?ml))?$/,
+  /^lintstagedrc\.example\.json$/,
+  /^lint-staged\.config\.[mc]?js$/,
+  /^ruff\.toml$/,
+  /^\.ruff\.toml$/,
+  /^\.flake8$/,
+  /^\.?mypy\.ini$/,
+  /^\.?pylintrc$/,
+  /^pytest\.ini$/,
+  /^\.golangci\.(ya?ml|toml|json)$/,
+  /^\.?clippy\.toml$/,
+  /^\.?rustfmt\.toml$/,
+];
+
+// A path under `.bkit/templates/` (bkit's reference copies, refreshed on every upgrade)
+// is not a gate config, except in bkit's own repo (package name `@cbartens/bkit`), where
+// that folder is the template source and stays guarded.
+const TEMPLATE_COPIES_DIR = ".bkit/templates/";
+
+function isBkitRepo(root) {
+  const pkg = path.join(root, "package.json");
+  if (!fs.existsSync(pkg)) return false;
+  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+}
+
+function isTemplateCopy(filePath) {
+  const p = filePath.replace(/\\/g, "/");
+  const at = p.startsWith(TEMPLATE_COPIES_DIR) ? 0 : p.indexOf("/" + TEMPLATE_COPIES_DIR);
+  if (at < 0) return false;
+  return !isBkitRepo(path.resolve(p.slice(0, at) || "."));
+}
+
+function isGateConfig(filePath) {
+  if (isTemplateCopy(filePath)) return false;
+  const base = path.basename(filePath);
+  return GATE_CONFIG_PATTERNS.some((re) => re.test(base));
+}
+
+function investigationChecklist(filePath) {
+  const base = path.basename(filePath);
+  return (
+    `[bkit GateGuard] First edit to \`${base}\` this session. Before you edit, confirm each point below, and investigate any you cannot answer:\n` +
+    `- Confirm you read this file and the exact symbols and lines you are about to change.\n` +
+    `- Confirm the exact field names, types and signatures you are changing.\n` +
+    `- Confirm the callers and importers the change affects, by searching or reading the code.\n` +
+    `- Confirm the symbols, flags and configs the change needs exist, by searching or reading the code.\n` +
+    `- Confirm the external data contracts (database schemas, APIs and SDKs) the change affects, by checking their actual shape.\n` +
+    `- Confirm the change follows the patterns and conventions already in this file or its neighbours where feasible, by reading the code.\n` +
+    `- Confirm the user instructions or plan tasks the change serves, by quoting them, not from memory.\n` +
+    `Advisory: proceed once satisfied.`
+  );
+}
+
+function reuseChecklist(filePath) {
+  const base = path.basename(filePath);
+  return (
+    `[bkit GateGuard] New file \`${base}\` this session. Before you add it, confirm each point below, and investigate any you cannot answer:\n` +
+    `- Confirm existing code does not already provide the capability, by searching or reading the code.\n` +
+    `- Confirm existing code cannot be reused or extended to provide the capability, by searching or reading the code.\n` +
+    `- Confirm anything the new code supersedes is deleted rather than left as duplicate work, by checking the removal.\n` +
+    `- Confirm the location and naming fit the project's architecture, topology and standards, by searching or reading the code.\n` +
+    `- Confirm the structures, patterns and conventions follow the closest equivalent files where feasible, by reading the code.\n` +
+    `Evolve existing code first.\n` +
+    `Advisory: proceed once satisfied.`
+  );
+}
+
+// docs/*.md authoring contract — appended to whichever base advisory applies
+// (first-touch / new-file / gate-config). Matches a `docs/` path segment, not a
+// basename. Excludes docs/plans/ and non-.md files.
+function isDocsPath(filePath) {
+  const p = filePath.replace(/\\/g, "/");
+  if (!p.endsWith(".md")) return false;
+  const inDocs = p.startsWith("docs/") || p.includes("/docs/");
+  if (!inDocs) return false;
+  const inPlans = p.startsWith("docs/plans/") || p.includes("/docs/plans/");
+  return !inPlans;
+}
+
+function docAuthoringAdvisory() {
+  return (
+    `[bkit GateGuard] docs/*.md authoring:\n` +
+    `- Read this file's \`> [!CAUTION]\` header and follow its \`Purpose\` and \`Rules\`.\n` +
+    `- Find the topic's home in the \`.agents/docs.md\` index first, and confirm that it is this doc.\n` +
+    `- Follow \`.bkit/authoring.md\` § All Agent-Read Files and § Docs.\n` +
+    `Advisory: proceed once satisfied.`
+  );
+}
+
+// Agent-read files: the files below `.agents/`, `.bkit/` and `docs/` plus the root agent
+// files, matching the scope `.bkit/authoring.md` states. Plan artifacts under `docs/plans/`
+// keep their own template contract and get no general reminder.
+const AGENT_READ_ROOT_FILES = new Set(["AGENTS.md", "CLAUDE.md", "GEMINI.md"]);
+
+function isAgentReadPath(filePath) {
+  const p = filePath.replace(/\\/g, "/");
+  if (AGENT_READ_ROOT_FILES.has(p.split("/").pop() || "")) return true;
+  if (p.startsWith("docs/plans/") || p.includes("/docs/plans/")) return false;
+  return ["docs/", ".agents/", ".bkit/"].some((d) => p.startsWith(d) || p.includes("/" + d));
+}
+
+// The one general authoring reminder, identical for every edit channel and host.
+function authoringReminder() {
+  return (
+    `[bkit GateGuard] Agent-read file. Before you edit it:\n` +
+    `- Find this file in \`.bkit/authoring.md\` § Which Sections Apply, and read the sections its row lists.\n` +
+    `- Follow those rules in the edit.`
+  );
+}
+
+function configAdvisory(filePath) {
+  const base = path.basename(filePath);
+  return (
+    `[bkit GateGuard] \`${base}\` quality-gate config (lint, format, types, tests or slop):\n` +
+    `- Prefer fixing the code over weakening any gate.\n` +
+    `- If a change is genuinely warranted, use targeted opt-outs per file or per rule rather than a blanket disable.\n` +
+    `- ALWAYS get explicit human sign-off for any quality-gate config change.\n` +
+    `- If you are inside a \`/bkit-*\` workflow, where no sign-off is available:\n` +
+    `  - Record the block and continue.\n` +
+    `  - NEVER self-approve the opt-out.\n` +
+    `With BKIT_ALLOW_CONFIG_EDIT=1 set, this file gets the normal first-edit or new-file checklist instead.\n` +
+    `Advisory: proceed once satisfied.`
+  );
+}
+
+// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
+function stateDir() {
+  return path.join(
+    os.tmpdir(),
+    typeof process.getuid === "function" ? `bkit-gateguard-${process.getuid()}` : "bkit-gateguard",
+  );
+}
+
+// (session, file) warnings this process could not write to its state file, standing in
+// for it for the process's life.
+const warnedInProcess = new Set();
+
+function inProcessKey(sessionId, filePath) {
+  return JSON.stringify([sessionId, filePath]);
+}
+
+// Normalized warning identity: an absolute path resolved against the call's effective
+// directory, so a relative, absolute or `..` spelling of one file shares one record.
+function normalizeIdentity(filePath, cwd) {
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  return path.resolve(base, filePath);
+}
+
+// Dedup scope: the session, narrowed to one agent when the host names it. A Claude Code
+// subagent shares its parent's session_id and carries its own agent_id.
+function dedupKey(sessionId, agentId) {
+  const sid = typeof sessionId === "string" ? sessionId : "no-session";
+  return typeof agentId === "string" && agentId ? `${sid}.${agentId}` : sid;
+}
+
+function stateFile(sessionId) {
+  const safe = sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) || "no-session";
+  return path.join(stateDir(), safe + ".json");
+}
+
+// Returns the per-session warned-file map. Absent state file is the NORMAL
+// first-touch case (guarded, no throw); a corrupt file reads as empty.
+function readState(sessionId) {
+  const file = stateFile(sessionId);
+  if (!fs.existsSync(file)) return { files: {} };
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(file, "utf-8"));
+  } catch {
+    // Unparseable state is treated as empty; the in-process set still prevents a deny loop.
+    return { files: {} };
+  }
+  if (parsed && typeof parsed === "object" && parsed.files && typeof parsed.files === "object") {
+    return parsed;
+  }
+  return { files: {} };
+}
+
+function alreadyWarned(sessionId, filePath) {
+  if (warnedInProcess.has(inProcessKey(sessionId, filePath))) return true;
+  return Boolean(readState(sessionId).files[filePath]);
+}
+
+// `spelling` is the path as the host wrote it; it is recorded beside the normalized key so
+// state readers that look a file up by its original spelling still find it.
+function markWarned(sessionId, filePath, spelling) {
+  fs.mkdirSync(stateDir(), { recursive: true });
+  const state = readState(sessionId);
+  state.files[filePath] = true;
+  if (typeof spelling === "string" && spelling) state.files[spelling] = true;
+  fs.writeFileSync(stateFile(sessionId), JSON.stringify(state), "utf-8");
+}
+
+// Opportunistic TTL: drops session state files older than 24h. Runs last, after the
+// advisory is decided; a cleanup race never suppresses the advisory.
+function gcOldState() {
+  const dir = stateDir();
+  if (!fs.existsSync(dir)) return;
+  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
+  for (const name of fs.readdirSync(dir)) {
+    const f = path.join(dir, name);
+    // throwIfNoEntry / force: the file can vanish between readdir and here (another
+    // session GCing the same dir); both calls tolerate that without a catch.
+    const stat = fs.statSync(f, { throwIfNoEntry: false });
+    if (stat && stat.mtimeMs < cutoff) fs.rmSync(f, { force: true });
+  }
+}
+
+// Host-declared: true when the hook process outlives one call (the opencode plugin), so a
+// deny whose state file cannot be written is still remembered in process and cannot loop.
+function processPersists() {
+  return typeof GATEGUARD_PROCESS_PERSISTS !== "undefined" && GATEGUARD_PROCESS_PERSISTS === true;
+}
+
+// Pure preparation: the advice for the first touch of `filePath` this session, or null when
+// GateGuard is off, the path is unusable, or the session was already warned about it.
+// Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
+// `isNewFile` picks the reuse checklist over the read-this-file checklist.
+function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
+  const mode = process.env.BKIT_GATEGUARD;
+  if (mode === "off") return null;
+  if (!filePath || typeof filePath !== "string") return null;
+
+  const sid = typeof sessionId === "string" ? sessionId : "no-session";
+  const key = normalizeIdentity(filePath, cwd);
+
+  // Warn once per (session, file).
+  if (alreadyWarned(sid, key)) return null;
+
+  const gated = isGateConfig(key) && process.env.BKIT_ALLOW_CONFIG_EDIT !== "1";
+  const baseContext = gated
+    ? configAdvisory(key)
+    : isNewFile
+      ? reuseChecklist(key)
+      : investigationChecklist(key);
+  const parts = [baseContext];
+  if (isDocsPath(key)) parts.push(docAuthoringAdvisory());
+  if (isAgentReadPath(key)) parts.push(authoringReminder());
+
+  return {
+    sid,
+    key,
+    mode: mode === "deny" ? "deny" : "advisory",
+    context: parts.join("\n\n"),
+    spelling: filePath,
+    agentRead: isAgentReadPath(key),
+  };
+}
+
+// Records a prepared touch. Fail-open: a state-file write error remembers the touch in
+// this process and returns false (not durable). Only a durable record, or a process that
+// outlives the call, can back a deny: a deny no later call can see was given would block
+// every retry of the edit.
+function acknowledgeAdvice(prepared) {
+  try {
+    markWarned(prepared.sid, prepared.key, prepared.spelling);
+    gcOldState();
+    return true;
+  } catch {
+    warnedInProcess.add(inProcessKey(prepared.sid, prepared.key));
+    return false;
+  }
+}
+
+// The advisory for the first touch of `filePath` this session, or null. Prepares and
+// acknowledges in one step, for callers that deliver the advice themselves.
+function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
+  const prepared = prepareAdvice(filePath, sessionId, isNewFile, cwd);
+  if (!prepared) return null;
+  const durable = acknowledgeAdvice(prepared);
+  const mode = durable || processPersists() ? prepared.mode : "advisory";
+  return { mode, context: prepared.context };
+}
+
+// Conservative per-host output budgets for delivered advice (reviewed under decision
+// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
+const ADVICE_BUDGETS = {
+  claude: { limit: 8000, unit: "chars" },
+  codex: { limit: 2000, unit: "bytes" },
+  cursor: { limit: 2000, unit: "bytes" },
+  antigravity: { limit: 2000, unit: "bytes" },
+  opencode: { limit: 8000, unit: "chars" },
+};
+const ADVICE_NOTICE_RESERVE = 512;
+
+function adviceSize(text, unit) {
+  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
+}
+
+// Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
+// `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
+// nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
+// the blocks, so the whole composed advice fits. Returns `{ selected, context }`
+// (`context` includes the omitted-target notice).
+function selectAdvice(blocks, budget, fixedCost = 0) {
+  const sep = "\n\n";
+  const pick = (room) => {
+    const selected = [];
+    const omitted = [];
+    let used = 0;
+    for (const b of blocks) {
+      const cost = adviceSize(b.context, budget.unit) + (selected.length > 0 ? sep.length : 0);
+      if (used + cost <= room) {
+        selected.push(b);
+        used += cost;
+      } else {
+        omitted.push(b);
+      }
+    }
+    return { selected, omitted };
+  };
+  const omittedNotice = (omitted) => {
+    const reminder = omitted.some((b) => b.agentRead)
+      ? " Agent-read files: see `.bkit/authoring.md` § Which Sections Apply."
+      : "";
+    return `[bkit GateGuard] ${omitted.length} target${omitted.length === 1 ? "" : "s"} omitted (output limit); they stay unacknowledged and are advised on a later edit.${reminder}`;
+  };
+  let { selected, omitted } = pick(
+    budget.limit - (fixedCost > 0 ? 0 : ADVICE_NOTICE_RESERVE) - fixedCost,
+  );
+  if (fixedCost > 0 && omitted.length > 0) {
+    // Composed advice counts its own text, so the omitted-target notice is sized exactly
+    // (worst case: every block omitted) instead of by the fixed reserve.
+    const noticeRoom = adviceSize(omittedNotice(blocks), budget.unit) + sep.length;
+    ({ selected, omitted } = pick(budget.limit - fixedCost - noticeRoom));
+  }
+  const texts = selected.map((b) => b.context);
+  if (omitted.length > 0) texts.push(omittedNotice(omitted));
+  return { selected, context: texts.join(sep) };
+}
+
+// Records the selected blocks once their route has delivered them. Returns the mode to
+// report: a deny only when every record is durable (or the process outlives the call).
+function acknowledgeSelected(selected) {
+  if (selected.length === 0) return "advisory";
+  let durable = true;
+  for (const b of selected) if (!acknowledgeAdvice(b)) durable = false;
+  return durable || processPersists() ? selected[0].mode : "advisory";
+}
+
+// Delivers prepared advice blocks inside `budget` (see `selectAdvice`). Acknowledges exactly
+// the selected blocks, and only when `verified` says the route reaches the model. Returns
+// `{ mode, context }` or null when there is nothing to say.
+function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
+  if (blocks.length === 0) return null;
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { mode: verified ? acknowledgeSelected(selected) : "advisory", context };
+}
+
+// Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
+// relative to the evidence root (`ctx.root`, else `ctx.cwd`); they normalize to the same
+// absolute identity the edit tools record, so both channels share one warning. A shell
+// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+function shellTargetBlocks(targets, ctx, sessionId, agentId) {
+  const base = (ctx && (ctx.root || ctx.cwd)) || process.cwd();
+  const sid = dedupKey(sessionId, agentId);
+  const blocks = [];
+  const seen = new Set();
+  for (const t of targets || []) {
+    const prepared = prepareAdvice(t, sid, false, base);
+    if (!prepared || seen.has(prepared.key)) continue;
+    seen.add(prepared.key);
+    // The record carries only the normalized path: the relative spelling is shell-local.
+    prepared.spelling = prepared.key;
+    blocks.push(prepared);
+  }
+  return blocks;
+}
+
+// The name each host's guardrails advice carries in its deny line.
+const ADVICE_HOST_LABELS = {
+  claude: "Claude Code",
+  codex: "Codex",
+  cursor: "Cursor",
+  antigravity: "Antigravity",
+  opencode: "OpenCode",
+};
+// The most characters of a command the advice echoes back.
+const ADVICE_COMMAND_CHARS = 300;
+
+// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
+function adviceCommand(command) {
+  const chars = Array.from(String(command || ""));
+  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
+  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
+}
+
+// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
+// apart from the host name in the deny line and the Codex-only line that its ask and secret
+// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
+// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
+// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
+// has delivered them.
+function composeAdvice(v, host, budget, call = {}) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  const shown = adviceCommand(call.command);
+  const noPrompt =
+    host === "codex"
+      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
+      : "";
+  switch (v.tier) {
+    case "deny":
+      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+    case "ask":
+      return {
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        selected: [],
+      };
+    case "secret":
+      return {
+        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
+        selected: [],
+      };
+    default:
+      break;
+  }
+  const fetchNote =
+    v.tier === "fetch"
+      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
+      : "";
+  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
+  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
+  const blocks = v.edits
+    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+    : [];
+  if (blocks.length === 0) return { text: fixed, selected: [] };
+  const sep = "\n\n";
+  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { text: `${fixed}${sep}${context}`, selected };
+}
+
+// --- Shell detection: identical in every host's guardrails hook (bkit renders it from
+// one source). Needs `fs` and `path` in scope; the host's own code above declares them. The
+// git entry of `KNOWN_WRITERS` calls `parseGit` from `guardrails-deny.js`, spliced beside it.
+
+/** Wrappers that precede the real command; skipped when finding a command's program. */
+const CMD_WRAPPERS = new Set([
+  "sudo",
+  "env",
+  "time",
+  "nohup",
+  "nice",
+  "command",
+  "exec",
+  "xargs",
+  "timeout",
+  "stdbuf",
+  "builtin",
+  "noglob",
+  "doas",
+  "setsid",
+  "busybox",
+]);
+
+/** Per program (wrappers too): the short letters and long options whose value is the next word. */
+const VALUE_OPTIONS = {
+  grep: [
+    "ABCDdefm",
+    [
+      "--regexp",
+      "--file",
+      "--after-context",
+      "--before-context",
+      "--context",
+      "--max-count",
+      "--include",
+      "--exclude",
+      "--exclude-dir",
+      "--label",
+    ],
+  ],
+  rg: [
+    "ABCMTefgjmrt",
+    [
+      "--regexp",
+      "--file",
+      "--glob",
+      "--iglob",
+      "--type",
+      "--type-not",
+      "--max-count",
+      "--after-context",
+      "--before-context",
+      "--context",
+      "--replace",
+      "--max-depth",
+      "--threads",
+    ],
+  ],
+  ag: ["ABCGgm", ["--after", "--before", "--context", "--max-count", "--file-search-regex"]],
+  sed: ["efl", ["--expression", "--file", "--line-length"]],
+  awk: ["Ffv", ["--file", "--assign", "--field-separator"]],
+  sort: ["kotST", ["--key", "--output", "--field-separator"]],
+  cut: ["bcdf", ["--bytes", "--characters", "--delimiter", "--fields"]],
+  head: ["cn", ["--bytes", "--lines"]],
+  tail: ["cn", ["--bytes", "--lines"]],
+  scp: ["cFiJloPS", []],
+  rsync: ["e", ["--rsh"]],
+  xargs: ["InPLsdEaJ", []],
+  sudo: ["ughpCDRTUrt", []],
+  doas: ["uC", []],
+  nice: ["n", []],
+  env: ["uCS", []],
+  timeout: ["ks", []],
+  exec: ["a", []],
+  stdbuf: ["ioe", []],
+};
+VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
+
+/** Whether option word `w` takes the next word as its value by `spec`, a `VALUE_OPTIONS` row. */
+function takesValue(spec, w) {
+  if (!spec || w.includes("=")) return false;
+  if (w.startsWith("--")) return spec[1].includes(w);
+  // The first value letter of a cluster takes the rest of the word (`-uroot`), so the next
+  // word is its value only when that letter ends the cluster (`-Eu root`).
+  return [...w.slice(1)].findIndex((ch) => spec[0].includes(ch)) === w.length - 2;
+}
+
+const SHELLS = new Set(["sh", "bash", "zsh", "dash", "ksh"]);
+
+/** A word that is safe to pass to a shell unquoted. */
+const PLAIN_WORD_RE = /^[A-Za-z0-9_\/.,:=+@%-]+$/;
+
+/**
+ * A host's command field as shell text: a string as is; an argv array with each element
+ * shell-quoted, so `["bash", "-lc", "git push -f"]` reads its script as one word. Else null.
+ */
+function shellCommandText(command) {
+  if (typeof command === "string") return command;
+  if (!Array.isArray(command) || !command.every((w) => typeof w === "string")) return null;
+  return command
+    .map((w) => (PLAIN_WORD_RE.test(w) ? w : "'" + w.split("'").join("'\\''") + "'"))
+    .join(" ");
+}
+
+/**
+ * A shell's script source: `{ script }` for the operand of `-c`, `{ stdin: true }` when it reads
+ * stdin (no operand, `-s`, `-`), or `{ operand }` for a script file. Options are read the way
+ * bash reads them: every option word before the first operand, `-o` / `-O` take a value, and
+ * `--` or `-` ends the options.
+ */
+function shellScriptSource(words) {
+  let dashC = false;
+  let dashS = false;
+  let i = 1;
+  for (; i < words.length; i++) {
+    const w = words[i];
+    if (w === "--" || w === "-") {
+      i++;
+      break;
+    }
+    if (!/^[-+]/.test(w)) break;
+    if (w.startsWith("--")) {
+      if (w === "--rcfile" || w === "--init-file") i++;
+      continue;
+    }
+    if (w[0] === "-" && w.includes("c")) dashC = true;
+    if (w[0] === "-" && w.includes("s")) dashS = true;
+    if (/[oO]/.test(w)) i++;
+  }
+  if (dashC) return { script: words[i] };
+  if (dashS || i >= words.length) return { stdin: true };
+  return { operand: words[i] };
+}
+
+/** The text a command prints when it only prints literal text (`echo`, `printf`, `cat <<`), else null. */
+function literalOutput(item, words) {
+  const program = (words[0] || "").replace(/^.*\//, "");
+  if (program === "cat" && words.length === 1) {
+    if (item.heredoc) return item.heredoc.body;
+    if (item.hereString !== null) return item.hereString;
+    return null;
+  }
+  const args = words.slice(1).map((w) => w.replace(/\u0000/g, ""));
+  if (program === "echo") {
+    while (/^-[neE]+$/.test(args[0] || "")) args.shift();
+    return args.join(" ");
+  }
+  if (program === "printf" && args.length > 0) {
+    return args.length > 1 ? args.slice(1).join("\n") : args[0].replace(/\\n/g, "\n");
+  }
+  return null;
+}
+
+/** `text` cut to at most `limit` bytes of UTF-8, at the last whole character. */
+function cutUtf8(text, limit) {
+  const buf = Buffer.from(text, "utf8");
+  if (buf.length <= limit) return text;
+  let end = limit;
+  // A continuation byte (10xxxxxx) at the cut belongs to a character that does not fit.
+  while (end > 0 && (buf[end] & 0xc0) === 0x80) end--;
+  return buf.subarray(0, end).toString("utf8");
+}
+
+/** Each `$(…)` and backtick body in an unquoted heredoc body, which the shell expands. */
+function heredocSubstitutions(body) {
+  const out = [];
+  for (let i = 0; i < body.length; i++) {
+    if (body[i] === "\\") i++;
+    else if (body[i] === "$" && body[i + 1] === "(" && body[i + 2] !== "(") {
+      const end = matchParen(body, i + 2);
+      out.push(body.slice(i + 2, end));
+      i = end;
+    } else if (body[i] === "`") {
+      const end = body.indexOf("`", i + 1);
+      out.push(body.slice(i + 1, end < 0 ? body.length : end));
+      i = end < 0 ? body.length : end;
+    }
+  }
+  return out;
+}
+
+/**
+ * The simple commands a shell text runs, quote-aware (`lexShell`): each list and pipeline
+ * member, the bodies of `$(…)`, backticks, subshells and `<(…)`, the script of a `sh -c '…'`,
+ * the words of `eval`, the string of `env -S`, the command of `find -exec`, a heredoc or
+ * here-string fed to a shell, the literal text `echo`, `printf` or `cat <<` pipes into a shell
+ * or a `<(…)` hands to a shell or `source`, and the substitutions of an unquoted heredoc,
+ * to depth 3. Each is `{ program, words, prefix, redirects, stdinFile, dyn, scope }`: `words` is
+ * the program and its arguments, `prefix` the assignments, wrappers and reserved words
+ * stripped ahead of it (so `sudo` stays visible), `program` the first word with its path
+ * stripped, `redirects` the output targets, `stdinFile` the `<` input file, `dyn` the
+ * words whose value is computed (`$VAR`, `$(…)`, a glob) and `scope` the ids of the
+ * subshell scopes it runs in, outermost first (a `cd` moves only its own scope). Text over
+ * 256 KiB of UTF-8 is cut at the last whole character first. Quoted text and data heredoc
+ * bodies are never commands. A text the parser cannot finish is judged on what was read.
+ * `st` (`newEvidence`) collects the analysis limits reached, the cut included.
+ */
+function shellCommands(text, st = newEvidence()) {
+  const out = [];
+  let nextScope = 0;
+  const collect = (src, depth, outer) => {
+    const scope = [...outer, nextScope++];
+    let prev = null;
+    for (const item of lexShell(src, st, depth)) {
+      if (item.kind === "open") scope.push(nextScope++);
+      else if (item.kind === "close" && scope.length > outer.length + 1) scope.pop();
+      if (item.kind !== "cmd") continue;
+      const before = prev;
+      prev = item;
+      judge(item, item.words, depth, scope, before);
+    }
+  };
+  // One simple command, then the scripts it runs: a shell's script, `eval`'s words, `env -S`'s
+  // string, a `find -exec` command, and text piped or process-substituted into a shell.
+  const judge = (item, rawWords, depth, scope, before) => {
+    const { words, prefix } = stripCommandPrefix(rawWords);
+    const program = (words[0] || "").replace(/^.*\//, "");
+    out.push({
+      program,
+      words,
+      prefix,
+      redirects: item.redirects,
+      stdinFile: item.stdinFile,
+      dyn: [...item.dyn],
+      scope: [...scope],
+    });
+    if (item.heredoc && !item.heredoc.quoted && depth < EVIDENCE_LIMITS.depth) {
+      for (const body of heredocSubstitutions(item.heredoc.body)) collect(body, depth + 1, scope);
+    }
+    const scripts = [];
+    const split = prefix.findIndex((w, i) => w === "-S" && prefix.slice(0, i).includes("env"));
+    if (split >= 0) scripts.push([prefix[split + 1], ...words].join(" "));
+    // `eval` joins its words with spaces and runs the result as a script.
+    if (program === "eval")
+      scripts.push(
+        words
+          .slice(1)
+          .join(" ")
+          .replace(/\u0000/g, ""),
+      );
+    if (program === "find") {
+      for (let i = 1; i < words.length; i++) {
+        if (!/^-(exec|execdir|ok|okdir)$/.test(words[i])) continue;
+        let end = i + 1;
+        while (end < words.length && words[end] !== ";" && words[end] !== "+") end++;
+        // `{}` stands for each found path: a target the hook cannot name.
+        const run = { ...item, redirects: [], stdinFile: null, heredoc: null, hereString: null };
+        Object.assign(run, { piped: false, procSubs: [], dyn: new Set([...item.dyn, "{}"]) });
+        judge(run, words.slice(i + 1, end), depth, scope, null);
+        i = end;
+      }
+    }
+    if (SHELLS.has(program) || program === "source" || program === ".") {
+      const src = SHELLS.has(program) ? shellScriptSource(words) : { operand: words[1] };
+      if (src.script !== undefined && !item.dyn.has(src.script)) scripts.push(src.script);
+      else if (src.operand === "\u0000" && item.procSubs.length > 0) {
+        for (const body of item.procSubs) {
+          const inner = lexShell(body, st, depth + 1).filter((c) => c.kind === "cmd");
+          const last = inner[inner.length - 1];
+          const text = last && literalOutput(last, stripCommandPrefix(last.words).words);
+          if (text) scripts.push(text);
+        }
+      } else if (src.stdin) {
+        if (item.heredoc) scripts.push(item.heredoc.body);
+        else if (item.hereString !== null) scripts.push(item.hereString);
+        else if (item.piped && before) {
+          const text = literalOutput(before, stripCommandPrefix(before.words).words);
+          if (text) scripts.push(text);
+        }
+      }
+    }
+    if (!scripts.some(Boolean)) return;
+    if (depth >= EVIDENCE_LIMITS.depth) {
+      evidenceLimit(st, "depth", false);
+      return;
+    }
+    for (const script of scripts.filter(Boolean)) collect(script, depth + 1, scope);
+  };
+  const cut = cutUtf8(String(text), EVIDENCE_LIMITS.commandBytes);
+  if (cut.length < String(text).length) evidenceLimit(st, "command-size", false);
+  collect(cut, 0, []);
+  return out;
+}
+
+/**
+ * True when some parsed command (`shellCommands`) INVOKES curl or wget, including inside
+ * `sh -c '…'`, `$(…)`, backticks and `( … )`.
+ *
+ * A token that only appears as an argument (`grep -n 'curl' file`) is not a program.
+ */
+function usesFetch(cmds) {
+  return cmds.some((c) => c.program === "curl" || c.program === "wget");
+}
+
+// --- Shell edit evidence -----------------------------------------------------
+//
+// Lexical evidence for "this command edits files", read only from the commands that match
+// `KNOWN_WRITERS` or redirect output: ordered unique exact targets, an independent
+// uncertainty set and at most one analysis limit. Nothing is executed and no file is read.
+
+/** Source-ish extensions: a write into one of these is plausibly a file edit. */
+const SOURCE_EXT_RE =
+  /\.(ts|tsx|js|jsx|cjs|mjs|json|jsonl|md|sh|bash|py|rb|go|rs|java|css|scss|html|ya?ml|toml|sql)$/i;
+
+/** Agent-read locations an edit reaches even without a source extension. */
+const EVIDENCE_AGENT_READ_RE =
+  /(?:^|\/)(?:\.agents|\.bkit)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
+
+const EVIDENCE_LIMITS = {
+  commandBytes: 256 * 1024,
+  depth: 3,
+  targets: 64,
+  targetChars: 160,
+  deadlineMs: 200,
+};
+
+/**
+ * The call context a hook passes: the effective directory, the workspace root, and `dirs`,
+ * the directories that locate the network allowlist, most authoritative first: the workspace
+ * roots (Cursor `workspace_roots`; Antigravity `workspacePaths`, carried over by its payload
+ * adapter), the payload `cwd` (Claude, Codex, Cursor), then the hook process's own cwd —
+ * which on Antigravity is the plugin dir, not the repo.
+ */
+function hookContext(payload) {
+  const p = payload && typeof payload === "object" ? payload : {};
+  const roots = Array.isArray(p.workspace_roots) ? p.workspace_roots : [];
+  const root = roots.find((r) => typeof r === "string" && r) || undefined;
+  const cwd = typeof p.cwd === "string" && p.cwd ? p.cwd : undefined;
+  const dirs = [...roots, cwd, process.cwd()].filter((d) => typeof d === "string" && d !== "");
+  return { cwd, root, dirs };
+}
+
+/** This process's own CPU time in ms; scheduler contention does not inflate it. */
+function cpuMs() {
+  const u = process.cpuUsage();
+  return (u.user + u.system) / 1000;
+}
+
+function newEvidence(ctx) {
+  const cwd = path.resolve((ctx && ctx.cwd) || process.cwd());
+  const root = path.resolve((ctx && ctx.root) || (ctx && ctx.cwd) || process.cwd());
+  return {
+    root,
+    baseCwd: cwd,
+    targets: [],
+    seen: new Set(),
+    uncertain: new Set(),
+    limit: null,
+    halted: false,
+    startWall: Date.now(),
+    startCpu: cpuMs(),
+  };
+}
+
+/** Record the first limit; `halt` stops all further analysis (a prefix is kept). */
+function evidenceLimit(st, reason, halt = true) {
+  if (!st.limit) st.limit = reason;
+  if (halt) st.halted = true;
+}
+
+function evidenceExpired(st) {
+  if (st.halted) return true;
+  // The deadline counts the process's own CPU time, so machine load cannot trip it;
+  // a wall-clock backstop (4x) still bounds a stalled process.
+  if (
+    cpuMs() - st.startCpu > EVIDENCE_LIMITS.deadlineMs ||
+    Date.now() - st.startWall > EVIDENCE_LIMITS.deadlineMs * 4
+  ) {
+    evidenceLimit(st, "deadline");
+    return true;
+  }
+  return false;
+}
+
+function isQuietLiteral(literal) {
+  return (
+    /^\/(dev|tmp|var\/folders|var\/tmp)\//.test(literal) ||
+    /\.(log|bak|tmp|out|err|orig)$/i.test(literal)
+  );
+}
+
+function insideRoot(st, abs) {
+  const rel = path.relative(st.root, abs);
+  return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
+}
+
+/**
+ * Add one literal target. `force` skips the source-extension filter (in-place editors and
+ * formatters name files whatever their extension); a forced target that is a directory is
+ * uncertainty. A relative target under an unresolved directory is uncertainty, never a
+ * guessed path.
+ */
+function addEvidenceTarget(st, literal, cwd, force) {
+  if (evidenceExpired(st) || !literal) return;
+  if (!force && !SOURCE_EXT_RE.test(literal) && !EVIDENCE_AGENT_READ_RE.test(literal)) return;
+  if (/\.(log|bak|tmp|out|err|orig)$/i.test(literal)) return;
+  if (cwd === null && !path.isAbsolute(literal)) {
+    st.uncertain.add("unresolved-directory");
+    return;
+  }
+  const abs = path.resolve(cwd === null ? path.sep : cwd, literal);
+  if (isQuietLiteral(literal) && !insideRoot(st, abs)) return;
+  const shown = insideRoot(st, abs) ? path.relative(st.root, abs).split(path.sep).join("/") : abs;
+  // A target reaches hook output: control characters, backticks, overlong names and
+  // directories become uncertainty instead of text.
+  if (
+    shown === "" ||
+    shown.length > EVIDENCE_LIMITS.targetChars ||
+    (force && fs.statSync(abs, { throwIfNoEntry: false })?.isDirectory()) ||
+    /[\u0000-\u001f\u007f-\u009f\u2028\u2029`]/.test(shown)
+  ) {
+    st.uncertain.add("unresolved-target");
+    return;
+  }
+  if (st.seen.has(shown)) return;
+  if (st.targets.length >= EVIDENCE_LIMITS.targets) {
+    evidenceLimit(st, "target-count");
+    return;
+  }
+  st.seen.add(shown);
+  st.targets.push(shown);
+}
+
+/** A target word: dynamic ones are uncertain when they could name a source file. */
+function addWordTarget(st, cmd, text, cwd, force) {
+  if (cmd.dyn.includes(text)) {
+    if (force || SOURCE_EXT_RE.test(text.replace(/\u0000/g, ""))) {
+      if (!/^\$[A-Za-z_{][A-Za-z0-9_}]*$/.test(text) || force)
+        st.uncertain.add("unresolved-target");
+    }
+    return;
+  }
+  addEvidenceTarget(st, text, cwd, force);
+}
+
+// --- Lexer -------------------------------------------------------------------
+
+/** Matching `)` of a `$(` whose body starts at `from`; quotes and nesting aware. */
+function matchParen(text, from) {
+  let depth = 1;
+  let quote = "";
+  const heredocs = [];
+  for (let i = from; i < text.length; i++) {
+    const ch = text[i];
+    if (quote) {
+      if (ch === "\\" && quote === '"') i++;
+      else if (ch === quote) quote = "";
+      continue;
+    }
+    if (ch === "<" && text[i + 1] === "<" && text[i + 2] !== "<" && text[i + 2] !== "(") {
+      const m = /^<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z0-9_.-]+))/.exec(
+        text.slice(i, i + 200),
+      );
+      if (m) {
+        heredocs.push({ delim: m[2] ?? m[3] ?? m[4], strip: m[1] === "-" });
+        i += m[0].length - 1;
+        continue;
+      }
+    }
+    if (ch === "\n" && heredocs.length > 0) {
+      // Heredoc bodies are data: skip to the line holding each delimiter.
+      let pos = i + 1;
+      for (const h of heredocs) {
+        while (pos < text.length) {
+          let eol = text.indexOf("\n", pos);
+          if (eol < 0) eol = text.length;
+          let line = text.slice(pos, eol);
+          if (h.strip) line = line.replace(/^\t+/, "");
+          pos = eol + 1;
+          if (line === h.delim) break;
+        }
+      }
+      heredocs.length = 0;
+      i = pos - 2;
+      continue;
+    }
+    if (ch === "\\") i++;
+    else if (ch === "'" || ch === '"') quote = ch;
+    else if (ch === "(") depth++;
+    else if (ch === ")" && --depth === 0) return i;
+  }
+  return text.length;
+}
+
+/**
+ * Parse `text` into command items: `{ kind: "cmd", words, dyn, redirects, heredoc,
+ * stdinFile, hereString, piped }` plus `open` / `close` scope markers around subshells and
+ * substitutions. Quotes, escapes, comments, heredoc bodies and substitutions are honoured.
+ */
+function lexShell(text, st, depth) {
+  const items = [];
+  let cmd = newLexCommand();
+  let cur = newLexWord();
+  let pending = null;
+  let pipedFromPrev = false;
+  const heredocs = [];
+
+  function newLexCommand() {
+    return {
+      kind: "cmd",
+      words: [],
+      dyn: new Set(),
+      redirects: [],
+      heredoc: null,
+      stdinFile: null,
+      hereString: null,
+      piped: false,
+      procSubs: [],
+    };
+  }
+  function newLexWord() {
+    return { t: "", started: false, dyn: false, quoted: false, digits: true };
+  }
+  function pushWord() {
+    if (!cur.started) return;
+    const word = cur;
+    cur = newLexWord();
+    if (word.dyn) cmd.dyn.add(word.t);
+    if (pending) {
+      const r = pending;
+      pending = null;
+      if (r.op === "<<") heredocs.push({ cmd, delim: word.t, quoted: word.quoted, strip: r.strip });
+      else if (r.op === "<") cmd.stdinFile = word.t;
+      else if (r.op === "<<<") cmd.hereString = word.t;
+      else if (r.op === ">" && !r.ignore) cmd.redirects.push(word.t);
+      else if (r.op === ">" && r.dup && !/^(\d+|-)$/.test(word.t)) cmd.redirects.push(word.t);
+      return;
+    }
+    cmd.words.push(word.t);
+  }
+  function endCommand(pipe) {
+    pushWord();
+    pending = null;
+    if (cmd.words.length > 0 || cmd.redirects.length > 0 || cmd.stdinFile || cmd.heredoc) {
+      cmd.piped = pipedFromPrev;
+      items.push(cmd);
+    }
+    pipedFromPrev = pipe;
+    cmd = newLexCommand();
+  }
+  function subshell(body) {
+    if (depth + 1 > EVIDENCE_LIMITS.depth) {
+      // Too deep a nesting skips that body only: the commands after it are still judged.
+      evidenceLimit(st, "depth", false);
+      return;
+    }
+    items.push({ kind: "open" });
+    items.push(...lexShell(body, st, depth + 1));
+    items.push({ kind: "close" });
+  }
+  function add(ch) {
+    cur.t += ch;
+    cur.started = true;
+    if (!/\d/.test(ch)) cur.digits = false;
+  }
+  function expansion(i) {
+    // text[i] === "$"; returns the index of the last consumed char.
+    const next = text[i + 1];
+    if (next === "(") {
+      const end = matchParen(text, i + 2);
+      if (text[i + 2] !== "(") subshell(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      return end;
+    }
+    if (next === "{") {
+      const end = text.indexOf("}", i + 2);
+      cur.dyn = true;
+      cur.t += text.slice(i, end < 0 ? text.length : end + 1);
+      cur.started = true;
+      cur.digits = false;
+      return end < 0 ? text.length : end;
+    }
+    if (next && /[A-Za-z0-9_@*#?!-]/.test(next)) cur.dyn = true;
+    add("$");
+    return i;
+  }
+  function backtick(i) {
+    const end = text.indexOf("`", i + 1);
+    subshell(text.slice(i + 1, end < 0 ? text.length : end));
+    cur.dyn = true;
+    cur.t += "\u0000";
+    cur.started = true;
+    cur.digits = false;
+    return end < 0 ? text.length : end;
+  }
+  function readHeredocBodies(from) {
+    let i = from;
+    for (const h of heredocs.splice(0)) {
+      const lines = [];
+      while (i < text.length) {
+        let eol = text.indexOf("\n", i);
+        if (eol < 0) eol = text.length;
+        const line = text.slice(i, eol);
+        i = Math.min(eol + 1, text.length);
+        if ((h.strip ? line.replace(/^\t+/, "") : line) === h.delim) break;
+        lines.push(line);
+      }
+      h.cmd.heredoc = { body: lines.join("\n"), quoted: h.quoted };
+    }
+    return i;
+  }
+
+  for (let i = 0; i < text.length; i++) {
+    if (i % 512 === 0 && evidenceExpired(st)) break;
+    const ch = text[i];
+    if (ch === "\\") {
+      if (text[i + 1] === "\n") {
+        i++;
+        continue;
+      }
+      if (i + 1 < text.length) add(text[++i]);
+      cur.quoted = true;
+      continue;
+    }
+    if (ch === "'") {
+      const end = text.indexOf("'", i + 1);
+      cur.t += text.slice(i + 1, end < 0 ? text.length : end);
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      i = end < 0 ? text.length : end;
+      continue;
+    }
+    if (ch === '"') {
+      cur.started = true;
+      cur.quoted = true;
+      cur.digits = false;
+      let j = i + 1;
+      for (; j < text.length && text[j] !== '"'; j++) {
+        const c = text[j];
+        if (c === "\\" && j + 1 < text.length) {
+          const n = text[j + 1];
+          if (n === "\n") j++;
+          else if (/["\\$`]/.test(n)) cur.t += text[++j];
+          else cur.t += c;
+        } else if (c === "$") j = expansion(j);
+        else if (c === "`") j = backtick(j);
+        else cur.t += c;
+      }
+      i = j;
+      continue;
+    }
+    if (ch === "`") {
+      i = backtick(i);
+      continue;
+    }
+    if (ch === "$") {
+      i = expansion(i);
+      continue;
+    }
+    if (ch === "#" && !cur.started) {
+      const eol = text.indexOf("\n", i);
+      i = eol < 0 ? text.length : eol - 1;
+      continue;
+    }
+    if (ch === "\n") {
+      endCommand(false);
+      i = readHeredocBodies(i + 1) - 1;
+      continue;
+    }
+    if (/\s/.test(ch)) {
+      pushWord();
+      continue;
+    }
+    if (ch === ";") {
+      endCommand(false);
+      continue;
+    }
+    if (ch === "&") {
+      if (text[i + 1] === "&") {
+        endCommand(false);
+        i++;
+      } else if (text[i + 1] === ">") {
+        pushWord();
+        pending = { op: ">", ignore: false };
+        i += text[i + 2] === ">" ? 2 : 1;
+      } else {
+        endCommand(false);
+      }
+      continue;
+    }
+    if (ch === "|") {
+      endCommand(true);
+      if (text[i + 1] === "|") {
+        pipedFromPrev = false;
+        i++;
+      } else if (text[i + 1] === "&") i++;
+      continue;
+    }
+    if (ch === "(" || ch === ")") {
+      endCommand(false);
+      items.push({ kind: ch === "(" ? "open" : "close" });
+      continue;
+    }
+    if ((ch === "<" || ch === ">") && text[i + 1] === "(") {
+      // Process substitution: its body runs, and the word is a path to its output.
+      const end = matchParen(text, i + 2);
+      subshell(text.slice(i + 2, end));
+      cmd.procSubs.push(text.slice(i + 2, end));
+      cur.dyn = true;
+      cur.t += "\u0000";
+      cur.started = true;
+      cur.digits = false;
+      i = end;
+      continue;
+    }
+    if (ch === ">" || ch === "<") {
+      let fd = false;
+      let stdoutFd = false;
+      if (cur.started && cur.digits && !cur.quoted) {
+        fd = true;
+        stdoutFd = ch === ">" && cur.t === "1";
+        cur = newLexWord();
+      } else pushWord();
+      let op = ch;
+      let strip = false;
+      let ignore = fd && !stdoutFd;
+      let dup = false;
+      let j = i + 1;
+      if (ch === ">") {
+        if (text[j] === ">" || text[j] === "|") j++;
+        else if (text[j] === "&") {
+          ignore = true;
+          dup = !fd || stdoutFd;
+          j++;
+        }
+      } else if (text[j] === "<") {
+        j++;
+        if (text[j] === "<") {
+          op = "<<<";
+          j++;
+        } else {
+          op = "<<";
+          if (text[j] === "-") {
+            strip = true;
+            j++;
+          }
+        }
+      } else if (text[j] === "&") {
+        op = ">";
+        ignore = true;
+        j++;
+      } else if (text[j] === ">") {
+        j++;
+      }
+      i = j - 1;
+      pending = { op, strip, ignore, dup };
+      continue;
+    }
+    if (!cur.started && ch === "~") cur.dyn = true;
+    if (ch === "*" || ch === "?" || ch === "[") cur.dyn = true;
+    add(ch);
+  }
+  endCommand(false);
+  readHeredocBodies(text.length);
+  return items;
+}
+
+// --- Command prefix ----------------------------------------------------------
+
+const KEYWORD_PREFIX = new Set([
+  "then",
+  "do",
+  "else",
+  "elif",
+  "if",
+  "while",
+  "until",
+  "!",
+  "{",
+  "}",
+  "time",
+]);
+
+/**
+ * Strip assignments, wrappers (with their options, the arguments those options take and
+ * the `timeout` duration), reserved words and a `function NAME` head ahead of the real program. `prefix` is the
+ * stripped words.
+ */
+function stripCommandPrefix(words) {
+  let i = 0;
+  while (
+    i < words.length &&
+    (/^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i]) ||
+      CMD_WRAPPERS.has(words[i]) ||
+      KEYWORD_PREFIX.has(words[i]) ||
+      words[i] === "function")
+  ) {
+    const wrapper = words[i];
+    // `function NAME` heads a definition; its body is the command.
+    i += wrapper === "function" ? 2 : 1;
+    if (!CMD_WRAPPERS.has(wrapper)) continue;
+    while (i < words.length && words[i].startsWith("-") && words[i].length > 1) {
+      const opt = words[i++];
+      if (opt === "--") break;
+      if (takesValue(VALUE_OPTIONS[wrapper], opt)) i++;
+    }
+    if (wrapper === "timeout" && i < words.length) i++;
+  }
+  return { words: words.slice(i), prefix: words.slice(0, i) };
+}
+
+function resolveCwd(cwd, dir) {
+  if (cwd === null) return path.isAbsolute(dir) ? path.resolve(dir) : null;
+  return path.resolve(cwd, dir);
+}
+
+/**
+ * Positional operands of `args` (a command's words after its program): non-option words and
+ * everything after `--`, skipping the value of each option `spec` (`VALUE_OPTIONS`) names.
+ */
+function operands(args, spec) {
+  const out = [];
+  for (let i = 0; i < args.length; i++) {
+    if (args[i] === "--") return out.concat(args.slice(i + 1));
+    if (args[i] === "-" || !args[i].startsWith("-")) out.push(args[i]);
+    else if (takesValue(spec, args[i])) i++;
+  }
+  return out;
+}
+
+// --- Known writers -------------------------------------------------------------
+
+/**
+ * In-place operands of an editor call, or null when it does not edit in place. `flag(a)` reads
+ * one option word: `"in-place"`, `"script"` (the program is an option value, so the first
+ * operand is a file), `"script+1"` / `"value"` (the next word is that value) or null. Without
+ * a script option the first operand is the program.
+ */
+function inPlaceOperands(args, flag) {
+  let inPlace = false;
+  let script = false;
+  const pos = [];
+  for (let i = 0; i < args.length; i++) {
+    const a = args[i];
+    if (a === "--") {
+      pos.push(...args.slice(i + 1));
+      break;
+    }
+    if (!a.startsWith("-") || a === "-") {
+      pos.push(a);
+      continue;
+    }
+    const kind = flag(a, args[i + 1]);
+    if (kind === "in-place") inPlace = true;
+    else if (kind === "in-place+1") {
+      inPlace = true;
+      i++;
+    } else if (kind === "script") script = true;
+    else if (kind === "script+1") {
+      script = true;
+      i++;
+    } else if (kind === "value") i++;
+  }
+  if (!inPlace) return null;
+  if (!script) pos.shift();
+  return pos;
+}
+
+/** sed / gsed: `-i[SUFFIX]` (BSD `-i ''`), `--in-place`; `-e` / `-f` supply the script. */
+function sedFlag(a, next) {
+  if (/^--in-place(=|$)/.test(a)) return "in-place";
+  if (/^--(expression|file)=/.test(a)) return "script";
+  if (a === "--expression" || a === "--file") return "script+1";
+  const m = /^-[A-Za-z]*?([ief])/.exec(a);
+  if (!m) return null;
+  if (m[1] === "i") return a.endsWith("i") && next === "" ? "in-place+1" : "in-place";
+  return a.endsWith(m[1]) ? "script+1" : "script";
+}
+
+/** perl / ruby: `-i[SUFFIX]` in a cluster (`-pi`); `-e` / `-E` supply the script. */
+function perlFlag(a) {
+  if (a.startsWith("--")) return null;
+  for (let k = 1; k < a.length; k++) {
+    const c = a[k];
+    if (c === "i") return "in-place";
+    if (c === "e" || c === "E") return k === a.length - 1 ? "script+1" : "script";
+    // `-l` / `-0` take only octal digits; the others take the rest of the cluster.
+    if (c === "l" || c === "0") k += a.slice(k + 1).match(/^[0-7]*/)[0].length;
+    else if ("IMmFx".includes(c)) return null;
+  }
+  return null;
+}
+
+/** awk / gawk: `-i inplace`; `-f` / `-e` supply the program; `-v`, `-F` take a value. */
+function awkFlag(a, next) {
+  if (a === "-i") return next === "inplace" ? "in-place+1" : "value";
+  if (a === "-f" || a === "-e" || a === "--file" || a === "--source") return "script+1";
+  if (a === "-v" || a === "-F") return "value";
+  return null;
+}
+
+/** Operands a formatter writes when one of `flags` is given; `values` take the next word. */
+function fixerTargets(args, flags, values) {
+  if (!args.some((a) => flags.includes(a))) return null;
+  const out = [];
+  for (let i = 0; i < args.length; i++) {
+    const a = args[i];
+    if (a === "--") {
+      out.push(...args.slice(i + 1));
+      break;
+    }
+    if (!a.startsWith("-")) out.push(a);
+    else if (values.has(a)) i++;
+  }
+  return out;
+}
+
+const PRETTIER_VALUE_OPTS = new Set([
+  "--config",
+  "--ignore-path",
+  "--plugin",
+  "--parser",
+  "--log-level",
+  "--cache-location",
+  "--cache-strategy",
+  "--stdin-filepath",
+  "--print-width",
+  "--tab-width",
+]);
+const ESLINT_VALUE_OPTS = new Set([
+  "-c",
+  "--config",
+  "-f",
+  "--format",
+  "-o",
+  "--output-file",
+  "--ext",
+  "--rule",
+  "--parser",
+  "--plugin",
+  "--ignore-path",
+  "--ignore-pattern",
+  "--max-warnings",
+  "--cache-location",
+  "--fix-type",
+]);
+const YQ_VALUE_OPTS = new Set([
+  "-o",
+  "--output-format",
+  "-p",
+  "--input-format",
+  "-I",
+  "--indent",
+  "-s",
+  "--split-exp",
+  "--front-matter",
+]);
+
+/** yq: `-i` / `--inplace`; files follow the expression (`yq eval -i EXPR FILE`). */
+function yqTargets(args) {
+  if (!args.some((a) => a === "-i" || /^--inplace(=|$)/.test(a))) return null;
+  const rest = ["e", "eval", "ea", "eval-all"].includes(args[0]) ? args.slice(1) : args;
+  let expression = false;
+  const pos = [];
+  for (let i = 0; i < rest.length; i++) {
+    const a = rest[i];
+    if (a === "--expression") {
+      expression = true;
+      i++;
+    } else if (a.startsWith("--expression=")) expression = true;
+    else if (!a.startsWith("-")) pos.push(a);
+    else if (YQ_VALUE_OPTS.has(a)) i++;
+  }
+  if (!expression) pos.shift();
+  return pos;
+}
+
+/** cp / mv: the target is an option value (`-t DIR`) the table does not name. */
+function hasTargetDir(args) {
+  return args.some((a) => a === "-t" || a.startsWith("--target-directory"));
+}
+
+/** git: `apply` (its files are in the patch body) and `checkout -- <file>`, via `parseGit`. */
+function gitTargets(args, words) {
+  const g = parseGit(words);
+  if (!g) return null;
+  if (g.sub === "apply") {
+    const report = ["--check", "--stat", "--numstat", "--summary"].some((o) => g.long.has(o));
+    return report && !g.long.has("--apply") ? null : "patch-body";
+  }
+  if (g.sub !== "checkout") return null;
+  const end = words.indexOf("--");
+  return end > 0 ? words.slice(end + 1) : null;
+}
+
+/**
+ * The commands known to write files: the only ones the "may edit files" advice names. bkit
+ * owns the list; it is not extensible. Each entry is keyed by program and gives `form`, the
+ * flag or form that makes it write, and `read(args, words)`, which returns the target words,
+ * null when this call writes nothing, or a reason code when the targets are not on the command
+ * line. `force` names a target whatever its extension; otherwise only source and agent-read
+ * files count, so `cp a.png b.png` and `tee out.txt` stay quiet. The `>` and `>>` redirects
+ * of any command are writers too (`shellEditTargets`). Every other command is silent: script
+ * runners (`node`, `python3`) are never read. `prettier` and `eslint` are also matched behind
+ * `npx`, `pnpm exec`, `pnpm dlx`, `yarn` and `bunx` (`unwrapRunner`).
+ */
+const KNOWN_WRITERS = {
+  sed: { form: "-i", force: true, read: (args) => inPlaceOperands(args, sedFlag) },
+  gsed: { form: "-i", force: true, read: (args) => inPlaceOperands(args, sedFlag) },
+  perl: { form: "-i", force: true, read: (args) => inPlaceOperands(args, perlFlag) },
+  ruby: { form: "-i", force: true, read: (args) => inPlaceOperands(args, perlFlag) },
+  awk: { form: "-i inplace", force: true, read: (args) => inPlaceOperands(args, awkFlag) },
+  gawk: { form: "-i inplace", force: true, read: (args) => inPlaceOperands(args, awkFlag) },
+  tee: { form: "its file operands", force: false, read: (args) => operands(args) },
+  cp: {
+    form: "its last operand",
+    force: false,
+    read: (args) => {
+      if (hasTargetDir(args)) return "unresolved-target";
+      const ops = operands(args);
+      return ops.length > 1 ? ops.slice(-1) : null;
+    },
+  },
+  mv: {
+    form: "both operands",
+    force: false,
+    read: (args) =>
+      hasTargetDir(args) ? "unresolved-target" : operands(args).length > 1 ? operands(args) : null,
+  },
+  patch: {
+    form: "any call but a dry run",
+    read: (args) => (args.some((a) => /^(--dry-run|--check|-C)$/.test(a)) ? null : "patch-body"),
+  },
+  git: { form: "apply, checkout -- <file>", force: true, read: gitTargets },
+  prettier: {
+    form: "--write or -w",
+    force: true,
+    read: (args) => fixerTargets(args, ["--write", "-w"], PRETTIER_VALUE_OPTS),
+  },
+  eslint: {
+    form: "--fix",
+    force: true,
+    read: (args) => fixerTargets(args, ["--fix"], ESLINT_VALUE_OPTS),
+  },
+  yq: { form: "-i or --inplace", force: true, read: yqTargets },
+  dd: {
+    form: "of=FILE",
+    force: false,
+    read: (args) => {
+      const out = args.filter((a) => a.startsWith("of=")).map((a) => a.slice(3));
+      return out.length > 0 ? out : null;
+    },
+  },
+};
+
+/** The tool a package runner starts (`npx -y prettier@3 …` -> `prettier …`), else `words`. */
+function unwrapRunner(words) {
+  const p = (words[0] || "").replace(/^.*\//, "");
+  let rest;
+  if (p === "npx" || p === "bunx") rest = words.slice(1);
+  else if (p === "pnpm" && (words[1] === "exec" || words[1] === "dlx")) rest = words.slice(2);
+  else if (p === "yarn")
+    rest = ["exec", "dlx"].includes(words[1]) ? words.slice(2) : words.slice(1);
+  else return words;
+  let i = 0;
+  while (i < rest.length && rest[i].startsWith("-")) i += /^(-p|--package)$/.test(rest[i]) ? 2 : 1;
+  rest = rest.slice(i);
+  return rest.length > 0 ? [rest[0].replace(/(.)@[^/]*$/, "$1"), ...rest.slice(1)] : rest;
+}
+
+/** Record what one parsed command writes, from its redirects and `KNOWN_WRITERS`. */
+function addCommandEdits(st, c, cwd) {
+  for (const t of c.redirects) if (!t.startsWith("&")) addWordTarget(st, c, t, cwd, false);
+  const words = unwrapRunner(c.words);
+  const program = (words[0] || "").replace(/^.*\//, "");
+  if (!Object.hasOwn(KNOWN_WRITERS, program) || c.dyn.includes(words[0])) return;
+  const writer = KNOWN_WRITERS[program];
+  const hit = writer.read(words.slice(1), words);
+  if (hit === null) return;
+  // A reason code, or operands `xargs` extends from its input: no file can be named.
+  if (typeof hit === "string") st.uncertain.add(hit);
+  else if (c.prefix.some((w) => w.replace(/^.*\//, "") === "xargs"))
+    st.uncertain.add("unresolved-target");
+  else for (const w of hit) addWordTarget(st, c, w, cwd, writer.force);
+}
+
+const EVIDENCE_REASONS = {
+  "unresolved-directory": "the working directory is not a literal path",
+  "unresolved-target": "a target path is computed, not literal, or a directory",
+  "patch-body": "a patch names its files in its body, which is not read",
+};
+const LIMIT_REASONS = {
+  "command-size": "the command is longer than 256 KiB",
+  depth: "nesting is deeper than 3 levels",
+  "target-count": "more than 64 targets",
+  deadline: "analysis took longer than 200 ms",
+};
+
+/**
+ * Edit evidence for a shell command: `{ targets, uncertain, limit }`. Each parsed command
+ * in `cmds` is matched against its redirects and `KNOWN_WRITERS`; nothing else counts.
+ * `targets` are ordered unique paths (workspace-relative where inside it), `uncertain` lists
+ * reason codes for writes whose targets cannot be named, and `limit` is the first analysis
+ * limit reached (the targets found before it are kept). A literal `cd` moves the directory
+ * relative targets resolve against, within its own subshell scope. A command that matches no
+ * writer returns empty `targets` and `uncertain` and a null `limit`.
+ *
+ * Quiet on `> /dev/null`, `>> "$GITHUB_ENV"`, `mktemp` handoff files and log capture.
+ * `st` is the `newEvidence(ctx)` state `shellCommands` filled while it parsed `cmds`.
+ */
+function shellEditTargets(cmds, st) {
+  // The directory of each scope: a scope starts in its parent's directory.
+  const cwds = new Map();
+  for (const c of cmds) {
+    if (evidenceExpired(st)) break;
+    let cwd = st.baseCwd;
+    for (const id of c.scope) {
+      if (cwds.has(id)) cwd = cwds.get(id);
+      else cwds.set(id, cwd);
+    }
+    if (c.program === "cd" || c.program === "pushd" || c.program === "popd") {
+      const arg = c.program === "popd" ? undefined : operands(c.words.slice(1))[0];
+      const known = arg !== undefined && arg !== "-" && !c.dyn.includes(arg);
+      cwds.set(c.scope[c.scope.length - 1], known ? resolveCwd(cwd, arg) : null);
+    }
+    addCommandEdits(st, c, cwd);
+  }
+  return { targets: st.targets, uncertain: [...st.uncertain], limit: st.limit };
+}
+
+/** True when the evidence has anything to report. */
+function hasEditEvidence(ev) {
+  return Boolean(ev) && (ev.targets.length > 0 || ev.uncertain.length > 0 || Boolean(ev.limit));
+}
+
+/** Shared advisory string, identical on every host. */
+function shellEditAdvisory(ev) {
+  const named = ev.targets.length > 0;
+  // The introduction counts against the host's response budget, so it names only as many
+  // targets as fit a fixed character cap; the per-file blocks carry the full list.
+  const shown = [];
+  let used = 0;
+  for (const t of ev.targets) {
+    if (shown.length > 0 && used + JSON.stringify(t).length > 200) break;
+    shown.push(JSON.stringify(t));
+    used += JSON.stringify(t).length + 2;
+  }
+  const more = ev.targets.length - shown.length;
+  const lines = [
+    named
+      ? `bkit guardrails: this command edits files through the shell (targets: ${shown.join(", ")}${more > 0 ? ` and ${more} more` : ""}). The command is allowed.`
+      : "bkit guardrails: this command may edit files through the shell. The command is allowed.",
+    "Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.",
+  ];
+  if (ev.uncertain.length > 0) {
+    lines.push(
+      `Some targets cannot be determined (${ev.uncertain.map((r) => EVIDENCE_REASONS[r] || r).join("; ")}). The authoring rules in .bkit/authoring.md still apply to every file this command may write.`,
+    );
+  }
+  if (ev.limit) {
+    lines.push(
+      `Analysis limit reached (${LIMIT_REASONS[ev.limit] || ev.limit}); the targets listed were found before it, and later ones were not examined.`,
+    );
+  }
+  lines.push(
+    "Use the edit or write tool instead.",
+    "If this is one of the exceptions in .agents/rules.md (generating files from a script, a bulk mechanical rewrite, or appending a log line to your own step output file with `>>`), proceed.",
+  );
+  return lines.join("\n");
+}
+
+/** Repo-relative path of the install-written network allowlist every host's hook reads. */
+const NETWORK_ALLOWLIST_FILE = path.join(".bkit", "allowlist.json");
+
+/**
+ * The network allowlist file for a hook call: walking up from each of `dirs` in turn,
+ * the first `.bkit/allowlist.json` found. A directory holding `.git` (the repo root)
+ * ends that walk. null when none is found.
+ */
+function findNetworkAllowlist(dirs) {
+  for (const start of dirs) {
+    let dir = path.resolve(start);
+    for (;;) {
+      const file = path.join(dir, NETWORK_ALLOWLIST_FILE);
+      if (fs.existsSync(file)) return file;
+      const parent = path.dirname(dir);
+      if (parent === dir || fs.existsSync(path.join(dir, ".git"))) break;
+      dir = parent;
+    }
+  }
+  return null;
+}
+
+/**
+ * Hosts come from `.bkit/allowlist.json`, the one install-written artifact carrying the
+ * resolved network allowlist (the shipped egress registry union the consumer's
+ * `allowed-domains`); every host's hook reads it, found from the hook call's
+ * directories (`hookContext`). There is NO hardcoded fallback list: absent or unreadable,
+ * this returns empty and every host is treated as unknown.
+ */
+function loadNetworkAllowlistBases(dirs) {
+  const bases = new Set();
+  try {
+    const p = findNetworkAllowlist(dirs);
+    if (p) {
+      const doc = JSON.parse(fs.readFileSync(p, "utf8"));
+      const domains = Array.isArray(doc.domains) ? doc.domains : [];
+      for (const d of domains) {
+        const b = String(d).replace(/^\*\./, "").trim();
+        if (b) bases.add(b);
+      }
+    }
+  } catch {
+    /* corrupt allowlist → empty set: every host reads as unknown; never crashes */
+  }
+  return bases;
+}
+
+/**
+ * The HOST of every `http(s)://…` URL in the words of the parsed curl / wget commands
+ * (`usesFetch`); a URL in another command or inside its quoted text is not fetched.
+ *
+ * Strict: only an explicit scheme counts; a scheme-less token (`./deploy.sh`,
+ * `pkg.json`) is never read as a URL.
+ */
+function extractUrlHosts(cmds) {
+  const hosts = [];
+  const words = cmds.filter((c) => usesFetch([c])).flatMap((c) => c.words);
+  for (const m of words.join(" ").matchAll(/\bhttps?:\/\/([^\s"'`\\|;&<>()]+)/gi)) {
+    // Authority ends at the first /, ? or #.
+    let authority = m[1].split(/[/?#]/)[0];
+    // Strip userinfo — `https://github.com@evil.tld/` is a request to evil.tld.
+    const at = authority.lastIndexOf("@");
+    if (at >= 0) authority = authority.slice(at + 1);
+    // Strip port.
+    authority = authority.split(":")[0];
+    if (authority) hosts.push(authority.toLowerCase());
+  }
+  return hosts;
+}
+
+/** Suffix match on host labels — `github.com` covers `api.github.com`, not `github.com.evil.tld`. */
+function hostMatchesBase(host, base) {
+  const b = String(base).toLowerCase();
+  return host === b || host.endsWith("." + b);
+}
+
+/**
+ * True when EVERY URL the parsed commands fetch targets an allowlisted host.
+ *
+ * Only each URL's host is consulted, never the rest of the command (query params,
+ * headers). No parseable URL, or any host off the list → false. `dirs` locate the
+ * allowlist (`hookContext`).
+ */
+function curlWgetHostAllowed(cmds, dirs) {
+  const hosts = extractUrlHosts(cmds);
+  if (hosts.length === 0) return false;
+  const bases = loadNetworkAllowlistBases(dirs);
+  return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
+}
+
+// --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
+// source). Reads the parsed commands `shellCommands` (`guardrails-shell.js`) returns, and
+// splits their words with `operands` from the same file.
+//
+// git commands are classified by their parsed words — subcommand, flag set (any order,
+// short clusters such as `-fdx` expanded), positionals, `+refspec` — never by a literal
+// prefix, so `git reset -q --hard` and `git push origin +dev` land in the same tier as
+// `git reset --hard` and `git push --force`.
+
+/** git global options that take the next word as their value (`git -C dir push`). */
+const GIT_GLOBAL_VALUE_OPTS = new Set([
+  "-C",
+  "-c",
+  "--git-dir",
+  "--work-tree",
+  "--namespace",
+  "--config-env",
+  "--super-prefix",
+]);
+
+/**
+ * Per subcommand, the options that take a value: `short` letters consume the rest of their
+ * cluster or the next word, `long` names consume the next word when written without `=`.
+ * A value is never read as a flag or a positional (`git commit -m "drop -n"`).
+ */
+const GIT_VALUE_OPTS = {
+  push: { short: "o", long: ["--push-option", "--repo", "--receive-pack", "--exec"] },
+  clean: { short: "e", long: ["--exclude"] },
+  checkout: { short: "bB", long: ["--orphan"] },
+  restore: { short: "s", long: ["--source"] },
+  rebase: { short: "xsXC", long: ["--onto", "--exec", "--strategy", "--strategy-option"] },
+  commit: {
+    short: "mFCct",
+    long: [
+      "--message",
+      "--file",
+      "--author",
+      "--date",
+      "--reuse-message",
+      "--reedit-message",
+      "--fixup",
+      "--squash",
+      "--template",
+      "--cleanup",
+      "--trailer",
+    ],
+  },
+};
+
+/**
+ * A git invocation's parsed words, or null when `words` does not run git:
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[] }`. Words after `--`
+ * are positionals.
+ */
+function parseGit(words) {
+  if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  const sub = words[i];
+  if (!sub) return null;
+  const spec = GIT_VALUE_OPTS[sub] || { short: "", long: [] };
+  const long = new Set();
+  const short = new Set();
+  const args = [];
+  let positionalOnly = false;
+  for (let j = i + 1; j < words.length; j++) {
+    const w = words[j];
+    if (positionalOnly || w === "-" || !w.startsWith("-")) {
+      args.push(w);
+    } else if (w === "--") {
+      positionalOnly = true;
+    } else if (w.startsWith("--")) {
+      const name = w.split("=")[0];
+      long.add(name);
+      if (!w.includes("=") && spec.long.includes(name)) j++;
+    } else {
+      for (let k = 1; k < w.length; k++) {
+        short.add(w[k]);
+        if (spec.short.includes(w[k])) {
+          if (k === w.length - 1) j++;
+          break;
+        }
+      }
+    }
+  }
+  return { sub, long, short, args };
+}
+
+/** `{ what, fix }` when a parsed command's words force-push with git, else null. */
+function gitDenyRule(words) {
+  const g = parseGit(words);
+  if (!g || g.sub !== "push") return null;
+  if (g.long.has("--force") || g.short.has("f") || g.args.some((a) => a.startsWith("+"))) {
+    return {
+      what: "git force-push",
+      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+    };
+  }
+  return null;
+}
+
+/**
+ * A filesystem root an operand names: `/` (also `//`, `/.`), or `~`, `$HOME` or `${HOME}` bare
+ * or followed by such slashes and dots, with an optional trailing `*`.
+ */
+const ROOT_OPERAND = /^(?:\/[/.]*|(?:~|\$HOME|\$\{HOME\})(?:\/[/.]*)?)\*?$/;
+
+/** The system root itself: `/`, `//`, `/.`, `/*`. */
+const SYSTEM_ROOT = /^\/[/.]*\*?$/;
+
+/** A chmod mode that makes a file world-writable: octal `777` / `0777` / `666`, or `a+w` / `o=rwx`. */
+function worldWritable(mode) {
+  if (/^[0-7]{3,4}$/.test(mode)) return /[2367]$/.test(mode);
+  return mode.split(",").some((clause) => /^[ugoa]*[ao][ugoa]*[+=][rwxXst]*w/.test(clause));
+}
+
+/** The short letters and long names of the options before `--`, and the operands, of `words`. */
+function optionsAndOperands(words) {
+  const args = words.slice(1);
+  const end = args.includes("--") ? args.indexOf("--") : args.length;
+  const opts = args.slice(0, end).filter((w) => w.length > 1 && w.startsWith("-"));
+  return {
+    short: new Set(opts.filter((w) => w[1] !== "-").flatMap((w) => [...w.slice(1)])),
+    long: new Set(opts.filter((w) => w[1] === "-").map((w) => w.split("=")[0])),
+    operands: operands(args),
+  };
+}
+
+/**
+ * Deny tier — matches Claude's settings.json deny rows and OpenCode's bash deny map.
+ * `cmds` are the parsed commands (`shellCommands`). `{ what, fix }` for a blocked
+ * command, else null.
+ */
+function denyRule(cmds) {
+  for (const c of cmds) {
+    const denied = gitDenyRule(c.words);
+    if (denied) return denied;
+    const { short, long, operands } = optionsAndOperands(c.words);
+    // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
+    // itself. A path below them (~/projects/x) is not matched.
+    if (
+      c.program === "rm" &&
+      (short.has("r") || short.has("R") || long.has("--recursive")) &&
+      (short.has("f") || long.has("--force")) &&
+      operands.some((o) => ROOT_OPERAND.test(o))
+    ) {
+      return {
+        what: "recursive delete of a filesystem root",
+        fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
+      };
+    }
+    if (
+      c.program === "chmod" &&
+      (short.has("R") || long.has("--recursive")) &&
+      worldWritable(operands[0] || "") &&
+      operands.slice(1).some((o) => SYSTEM_ROOT.test(o))
+    ) {
+      return {
+        what: "world-writable chmod -R on the filesystem root",
+        fix: "NEVER make the filesystem root world-writable.",
+      };
+    }
+  }
+  return null;
+}
+
+// --- Shell tiers: identical in the Cursor, Codex and Google Antigravity guardrails hooks
+// (bkit renders them from one source). Each host maps a tier to its own output shape and
+// wording. Needs `shellCommands` and `usesFetch` from `guardrails-shell.js`, and
+// `parseGit` and `denyRule` from `guardrails-deny.js`, above it.
+
+/** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
+const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
+
+/** What makes a parsed git invocation ask-tier, else null. */
+function gitAskRule(g) {
+  if (g.long.has("--no-verify") || (g.sub === "commit" && g.short.has("n"))) {
+    return "--no-verify (skips git hooks)";
+  }
+  switch (g.sub) {
+    case "reset":
+      return g.long.has("--hard") ? "git reset --hard" : null;
+    case "clean":
+      return g.short.has("n") || g.long.has("--dry-run") ? null : "git clean";
+    case "checkout":
+      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) ? "git checkout of the whole tree" : null;
+    case "restore": {
+      const staged = g.long.has("--staged") || g.short.has("S");
+      const worktree = g.long.has("--worktree") || g.short.has("W");
+      return g.args.some((p) => WHOLE_TREE_PATH.test(p)) && (!staged || worktree)
+        ? "git restore of the whole tree"
+        : null;
+    }
+    case "stash":
+      return g.args[0] === "drop" || g.args[0] === "clear" ? `git stash ${g.args[0]}` : null;
+    case "rebase":
+      return g.short.has("i") || g.long.has("--interactive") ? "git rebase -i" : null;
+    case "filter-branch":
+      return "git filter-branch";
+    default:
+      return null;
+  }
+}
+
+/** The basename of a word that names a program (`/usr/bin/sudo` -> `sudo`). */
+function programName(word) {
+  return String(word || "").replace(/^.*\//, "");
+}
+
+/** Whether a parsed command runs `bkit tests jump` (also `pnpm bkit ...`, `node dist/cli.js ...`). */
+function isTestsJump(words) {
+  return words.some(
+    (w, i) =>
+      (programName(w) === "bkit" || /^cli\.[jt]s$/.test(programName(w))) &&
+      words[i + 1] === "tests" &&
+      words[i + 2] === "jump",
+  );
+}
+
+/** Whether any parsed command runs `bkit tests jump`. */
+function testsJump(cmds) {
+  return cmds.some((c) => isTestsJump(c.words));
+}
+
+/** Ask tier, non-git: what makes one parsed command destructive or privileged, else null. */
+function shellAskRule(c) {
+  for (const priv of ["sudo", "doas"]) {
+    if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
+  }
+  const ops = operands(c.words.slice(1));
+  if (c.program === "brew" && ops[0] === "install") return "brew install";
+  if (["pnpm", "npm", "bun"].includes(c.program) && ops[0] === "publish") return "package publish";
+  if (c.program === "gh") {
+    const sub = `${ops[0] || ""} ${ops[1] || ""}`;
+    if (sub === "repo delete" || sub === "pr close" || sub === "release delete") return `gh ${sub}`;
+  }
+  return isTestsJump(c.words) ? "bkit tests jump" : null;
+}
+
+/** What makes one of the parsed commands ask-tier, else null. */
+function askRule(cmds) {
+  for (const c of cmds) {
+    const g = parseGit(c.words);
+    const what = (g && gitAskRule(g)) || shellAskRule(c);
+    if (what) return what;
+  }
+  return null;
+}
+
+/**
+ * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
+ * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
+ */
+function secretFileKind(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  if (!p) return null;
+  if (mayNameKeyFile(p)) return "key";
+  const base = p.split("/").pop() || p;
+  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
+  return null;
+}
+
+/** Programs that only stat, create or remove a file — naming a secret file reads nothing. */
+const NON_READING_HEADS = new Set([
+  "ls",
+  "stat",
+  "test",
+  "[",
+  "[[",
+  "touch",
+  "rm",
+  "mv",
+  "ln",
+  "chmod",
+  "chown",
+  "mkdir",
+  "echo",
+  "printf",
+  "realpath",
+  "basename",
+  "dirname",
+]);
+
+/** Programs whose last positional is the file they write (`cp .env.example .env`). */
+const COPY_HEADS = new Set(["cp", "install", "rsync", "scp"]);
+/** Programs whose first positional is a search pattern unless `-e` / `-f` supplies one. */
+const PATTERN_HEADS = new Set(["grep", "egrep", "fgrep", "rg", "ag"]);
+/** Programs whose first positional is a filter expression, never a file (`jq .key f.json`). */
+const FILTER_HEADS = new Set(["jq", "yq"]);
+
+/** Whether a grep / sed / awk invocation takes its pattern or script from an option. */
+function patternFromOption(words) {
+  return words.some((w) => /^-[a-zA-Z]*[ef]/.test(w) || /^--(?:regexp|expression|file)\b/.test(w));
+}
+
+/**
+ * The first secret file the parsed commands read (`cat .bkit/.env`, `grep KEY .env.local`,
+ * `source .env`, `curl -d @.env ...`, `wc -l < .env`), else null. Not reads: a redirect
+ * target (`> .env`), a copy destination, a grep pattern (`grep -rn ".env" docs`), a `jq` /
+ * `yq` filter, and anything `NON_READING_HEADS` runs.
+ */
+function shellSecretRead(cmds) {
+  for (const c of cmds) {
+    const words = c.words;
+    const head = c.program;
+    if (!head || NON_READING_HEADS.has(head)) continue;
+    if (c.stdinFile && secretFileKind(c.stdinFile)) return c.stdinFile;
+    const positionals = words.flatMap((w, i) => (i > 0 && !w.startsWith("-") ? [i] : []));
+    const skip = new Set();
+    if (COPY_HEADS.has(head) && positionals.length > 1) skip.add(positionals.at(-1));
+    // The pattern or filter is the first operand, past option values (`grep -A 2 PATTERN`).
+    if (FILTER_HEADS.has(head) || (PATTERN_HEADS.has(head) && !patternFromOption(words))) {
+      skip.add(words.indexOf(operands(words.slice(1), VALUE_OPTIONS[head])[0], 1));
+    }
+    for (let i = 1; i < words.length; i++) {
+      if (skip.has(i)) continue;
+      // Then the whole word: a `{a,b}` glob holds a comma.
+      for (const part of [...words[i].split(/[=:@,]/), words[i]]) {
+        if (secretFileKind(part)) return part;
+      }
+    }
+  }
+  return null;
+}
+
+/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
+const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
+/** Programs that print the content of the files they are given. */
+const CONTENT_READERS = new Set(
+  "cat tac nl head tail less more bat base64 base32 xxd od hexdump strings cut sort uniq fold rev paste column diff grep egrep fgrep rg ag sed awk".split(
+    " ",
+  ),
+);
+/** `openssl` subcommands that print the private key they read, unless told to print none. */
+const OPENSSL_KEY_PRINTERS = new Set(["rsa", "dsa", "ec", "pkey", "pkcs8", "pkcs12", "storeutl"]);
+/** `openssl` subcommands that print an encoding of whatever file they read with `-in`. */
+const OPENSSL_ENCODERS = new Set(["base64", "enc", "asn1parse"]);
+/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
+const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
+  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
+);
+const PLAIN_NAME_SAMPLES = ["k", "k.txt"];
+
+/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
+function globSource(glob) {
+  let re = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i];
+    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
+    if (ch === "*") re += ".*";
+    else if (ch === "?") re += ".";
+    else if (ch === "[" && close > 0) re += "[" + glob.slice(i + 1, close).replace(/^!/, "^") + "]";
+    else if (ch === "{" && close > 0) {
+      re +=
+        "(?:" +
+        glob
+          .slice(i + 1, close)
+          .split(",")
+          .map(globSource)
+          .join("|") +
+        ")";
+    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
+    if (close > 0 && (ch === "[" || ch === "{")) i = close;
+  }
+  return re;
+}
+
+/**
+ * Whether a file word names a private-key file, or is a glob that can match one: a glob
+ * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
+ * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
+ */
+function mayNameKeyFile(word) {
+  const p = String(word || "").replace(/\\/g, "/");
+  if (PRIVATE_KEY_RE.test(p)) return true;
+  if (!/[*?[{]/.test(p)) return false;
+  const base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
+  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
+  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
+}
+
+/** Options that upload the file named by their value (`curl -T`, `wget --post-file`). */
+const UPLOAD_OPTIONS = new Set(["-T", "--upload-file", "--post-file", "--body-file"]);
+
+/**
+ * The key file one parsed command sends off the machine, else null: an `@file` word of any
+ * program (`curl -d @key.pem`, `-F f=@key.pem`), a curl / wget upload option's value, or a
+ * local source operand of `scp` / `rsync` whose destination is `host:...`.
+ */
+function keySentBy(c) {
+  const words = c.words;
+  for (let i = 1; i < words.length; i++) {
+    const at = /(?:^-[A-Za-z]|^|=)@([^;]+)/.exec(words[i]);
+    if (at && mayNameKeyFile(at[1])) return at[1];
+    const eq = words[i].startsWith("--") ? words[i].indexOf("=") : -1;
+    const [name, value] =
+      eq > 0 ? [words[i].slice(0, eq), words[i].slice(eq + 1)] : [words[i], words[i + 1]];
+    const uploads = (c.program === "curl" || c.program === "wget") && UPLOAD_OPTIONS.has(name);
+    if (uploads && mayNameKeyFile(value)) return value;
+  }
+  if (c.program !== "scp" && c.program !== "rsync") return null;
+  const remote = (w) => /^[^/]*:/.test(w);
+  const ops = operands(words.slice(1), VALUE_OPTIONS[c.program]);
+  if (ops.length < 2 || !remote(ops.at(-1))) return null;
+  return ops.slice(0, -1).find((w) => !remote(w) && mayNameKeyFile(w)) || null;
+}
+
+/**
+ * The key file one parsed `git` or `openssl` command prints, else null: `git show` /
+ * `git cat-file` of `rev:path`, `git diff --no-index`, an `openssl` encoder's `-in` file, or
+ * a key printer's input unless it prints only the public key or nothing (`-pubout`,
+ * `-noout`, `pkcs12 -nokeys`, each without `-text`).
+ */
+function keyPrintedByTool(c) {
+  const words = c.words;
+  const g = parseGit(words);
+  if (g && (g.sub === "show" || g.sub === "cat-file")) {
+    const file = g.args.map((a) => a.slice(a.indexOf(":") + 1 || a.length)).find(mayNameKeyFile);
+    return file || null;
+  }
+  if (g)
+    return g.sub === "diff" && g.long.has("--no-index")
+      ? g.args.find(mayNameKeyFile) || null
+      : null;
+  if (c.program !== "openssl") return null;
+  const sub = words[1];
+  const inAt = words.findIndex((w) => w === "-in" || w.startsWith("-in="));
+  const named =
+    inAt < 0 ? null : words[inAt].startsWith("-in=") ? words[inAt].slice(4) : words[inAt + 1];
+  const input = sub === "storeutl" ? words.at(-1) : named;
+  if (!mayNameKeyFile(input)) return null;
+  if (OPENSSL_ENCODERS.has(sub)) return input;
+  if (!OPENSSL_KEY_PRINTERS.has(sub)) return null;
+  const has = (o) => words.includes(o);
+  const quiet = has("-pubout") || has("-noout") || (sub === "pkcs12" && has("-nokeys"));
+  return quiet && !has("-text") ? null : input;
+}
+
+/**
+ * The key file one parsed content reader prints, else null: an operand of `cat`, `head`,
+ * `grep` and the like (after a grep / sed / awk pattern unless an option supplies it, and
+ * skipping option values such as `grep -A 2`), or `dd if=`. An in-place `sed -i` prints
+ * nothing.
+ */
+function keyPrintedByReader(c) {
+  const words = c.words;
+  if (c.program === "dd") {
+    const input = (words.find((w) => w.startsWith("if=")) || "").slice(3);
+    return mayNameKeyFile(input) ? input : null;
+  }
+  if (!CONTENT_READERS.has(c.program)) return null;
+  if (c.program === "sed" && words.some((w) => /^-[a-zA-Z]*i|^--in-place/.test(w))) return null;
+  const ops = operands(words.slice(1), VALUE_OPTIONS[c.program]);
+  const scripted = PATTERN_HEADS.has(c.program) || c.program === "sed" || c.program === "awk";
+  const files = scripted && !patternFromOption(words) ? ops.slice(1) : ops;
+  return files.find(mayNameKeyFile) || null;
+}
+
+/**
+ * The private-key file whose content one of the parsed commands exposes, else null:
+ * printed (a reader, a `<` input file, `git show`, `dd`, a key-printing `openssl`
+ * subcommand) or sent off the machine (`curl -d @key`, `scp key host:`). A key passed to
+ * a program that only uses it (`ssh -i`, `curl --cacert`, `openssl x509 -in`), a write
+ * destination (`-out`, `-keyout`, `ssh-keygen -f`) and a word that only names it
+ * (`git rm`, `git commit -m`, `ls`) does not expose it.
+ */
+function privateKeyContentRead(cmds) {
+  for (const c of cmds) {
+    if (mayNameKeyFile(c.stdinFile)) return c.stdinFile;
+    const key = keySentBy(c) || keyPrintedByTool(c) || keyPrintedByReader(c);
+    if (key) return key;
+  }
+  return null;
+}
+
+/**
+ * The tier a trimmed command falls in, first match wins:
+ *   `{ tier: "deny", what, fix }` — blocked on every host;
+ *   `{ tier: "ask", what }`       — a destructive / privileged command;
+ *   `{ tier: "secret", path }`    — a shell read of an env / secrets / private-key file;
+ *   `{ tier: "fetch", edits? }`   — curl / wget to a host off the network allowlist, with the
+ *                                   edit evidence of the same command when it has any;
+ *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
+ *   null                          — nothing to say.
+ * An allowed fetch never hides an edit in the same command. `edits` is the evidence from
+ * `shellEditTargets`. `host` is the hook's host (`codex` cannot prompt); `ctx` is the call's
+ * `{ cwd, root, dirs }` (`hookContext`).
+ */
+function classifyShell(c, host, ctx) {
+  if (!c) return null;
+  const st = newEvidence(ctx);
+  const cmds = shellCommands(c, st);
+  const denied = denyRule(cmds);
+  if (denied) return { tier: "deny", ...denied };
+  if (host === "codex" && testsJump(cmds)) {
+    return {
+      tier: "deny",
+      what: "bkit tests jump",
+      fix: "Every bkit tests jump needs the human's approval and Codex cannot ask. Ask the human to run it in their own terminal.",
+    };
+  }
+  // Codex cannot prompt, so a command that exposes a private key's content (prints it or
+  // sends it off the machine) is denied there whatever tier would win; a command that uses,
+  // writes or only names a key file keeps the advisory.
+  const keyRead = host === "codex" ? privateKeyContentRead(cmds) : null;
+  if (keyRead) {
+    return {
+      tier: "deny",
+      what: `a command that exposes the content of ${keyRead}, a private-key file`,
+      fix: "NEVER read or send private keys through the shell. Ask the user to run the step that needs the key.",
+    };
+  }
+  const what = askRule(cmds);
+  if (what) return { tier: "ask", what };
+  const secret = shellSecretRead(cmds);
+  if (secret) return { tier: "secret", path: secret };
+  const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
+  const edits = shellEditTargets(cmds, st);
+  const found = hasEditEvidence(edits);
+  if (offList) return found ? { tier: "fetch", edits } : { tier: "fetch" };
+  return found ? { tier: "edit", edits } : null;
+}
+
+/** Verdicts mirror the Cursor hook's tiers so the shared gate table reads identically. */
+function allow() {
+  return { verdict: "allow" };
+}
+
+function ask(reason) {
+  return { verdict: "ask", reason };
+}
+
+function deny(reason) {
+  return { verdict: "deny", reason };
+}
+
+/**
+ * @param {string} cmd
+ * @param {{ cwd?: string, root?: string, dirs: string[] }} ctx the call's directories (`hookContext`)
+ */
+function decideShell(cmd, ctx, session) {
+  const c = String(cmd || "").trim();
+  const v = classifyShell(c, "codex", ctx);
+  if (!v) return allow();
+  const advice = composeAdvice(v, "codex", ADVICE_BUDGETS.codex, { command: c, ctx, session });
+  acknowledgeSelected(advice.selected);
+  // Every tier but deny is advisory on this host (Codex cannot prompt).
+  return v.tier === "deny" ? deny(advice.text) : ask(advice.text);
+}
+
+/**
+ * Entry point — pure. Takes the parsed hook payload, returns
+ * `{ verdict: "allow"|"ask"|"deny", reason? }`, or `null` when bkit has no opinion
+ * (the caller decides what a no-opinion result means).
+ *
+ * Codex reports shell execution as `Bash`; the aliases match a consumer-registered
+ * matcher.
+ */
+const SHELL_TOOL_NAMES = new Set(["Bash", "bash", "shell", "local_shell", "exec"]);
+
+function bkitGuardrails(payload) {
+  if (!payload || typeof payload !== "object") return null;
+  const tool = payload.tool_name;
+  if (!SHELL_TOOL_NAMES.has(tool)) return null;
+  const input = payload.tool_input || {};
+  // Codex passes the command as a string, or as an argv array for some shells.
+  const cmd = shellCommandText(input.command);
+  if (typeof cmd !== "string") return null;
+  const decision = decideShell(cmd, hookContext(payload), payload.session_id);
+  return decision.verdict === "allow" ? null : decision;
+}
+
+// bkit:end
+
+// --- Driver (yours to extend) ----------------------------------------------
+//
+// Fold in your own checks here: call bkitGuardrails(payload), combine with your own
+// verdict, and call emit() exactly once. Keep the single-emit rule — two writers on
+// one stdout produce an unparseable blob and Codex ignores the whole thing.
+
+function emit(payload) {
+  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));
+}
+
+try {
+  const raw = fs.readFileSync(0, "utf-8");
+  if (raw.trim()) {
+    const result = bkitGuardrails(JSON.parse(raw));
+    if (result) {
+      emit(
+        result.verdict === "deny"
+          ? {
+              hookEventName: "PreToolUse",
+              permissionDecision: "deny",
+              permissionDecisionReason: result.reason,
+            }
+          : // `ask` is parsed-but-unimplemented on Codex; the ask tier is emitted as
+            // advisory context.
+            { hookEventName: "PreToolUse", additionalContext: result.reason },
+      );
+    }
+  }
+} catch {
+  process.exitCode = 0; // fail open — never block, never error out
+}
