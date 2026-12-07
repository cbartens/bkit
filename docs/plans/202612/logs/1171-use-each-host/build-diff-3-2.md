diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 918f87d1a..7aaedabfb 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -13,8 +13,8 @@
 //
 //   1. ENVELOPE. stdin is `{ conversationId, toolCall: { name, args }, workspacePaths }`;
 //      the command is `args.CommandLine`.
-//   2. OUTPUT. stdout is `{ decision, reason }`. deny → `deny` (private-key reads too);
-//      ask (the production tier) → Antigravity's own `ask`, which prompts the human;
+//   2. OUTPUT. stdout is `{ decision, reason }`. deny → `deny` (private-key reads too, and
+//      the production tier, which `classifyShell` returns to Antigravity as a deny);
 //      refuse-once commands, `.env` reads through the read tool and the shell-as-edit
 //      advisory deny the call once with the advisory as the reason, because only a deny's
 //      reason reaches the model — the agent's retry goes through and a refuse-once retry is
@@ -5117,7 +5117,7 @@ function decideRead(filePath, p) {
 
 /**
  * Entry point — pure. Takes the parsed hook payload, returns Antigravity's
- * `{ decision: "allow"|"ask"|"deny", reason? }`, or `null` when bkit has no opinion
+ * `{ decision: "allow"|"deny", reason? }`, or `null` when bkit has no opinion
  * (the caller decides what a no-opinion result means).
  */
 function bkitGuardrails(payload) {
@@ -5135,7 +5135,7 @@ function bkitGuardrails(payload) {
   const ctx = withGuardContext(hookContext(p));
   const tier = classifyShell(cmd, "antigravity", ctx);
   if (!tier) return null;
-  const hold = tier.tier !== "deny" && tier.tier !== "ask";
+  const hold = tier.tier !== "deny";
   const advice = composeAdvice(tier, "antigravity", ADVICE_BUDGETS.antigravity, {
     command: cmd,
     ctx,
@@ -5144,7 +5144,7 @@ function bkitGuardrails(payload) {
     // The retry text the hold-once delivery appends counts against the budget.
     reserve: hold ? adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.antigravity.unit) : 0,
   });
-  if (!hold) return { decision: tier.tier === "deny" ? "deny" : "ask", reason: advice.text };
+  if (!hold) return { decision: "deny", reason: advice.text };
   const signature = agCallSignature(tool, input);
   if (tier.tier === "refuse-once") {
     const held = holdOrRetry(
diff --git a/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index ca859015d..bc887688c 100644
--- a/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -13,8 +13,8 @@
 //
 //   1. ENVELOPE. stdin is `{ conversationId, toolCall: { name, args }, workspacePaths }`;
 //      the command is `args.CommandLine`.
-//   2. OUTPUT. stdout is `{ decision, reason }`. deny → `deny` (private-key reads too);
-//      ask (the production tier) → Antigravity's own `ask`, which prompts the human;
+//   2. OUTPUT. stdout is `{ decision, reason }`. deny → `deny` (private-key reads too, and
+//      the production tier, which `classifyShell` returns to Antigravity as a deny);
 //      refuse-once commands, `.env` reads through the read tool and the shell-as-edit
 //      advisory deny the call once with the advisory as the reason, because only a deny's
 //      reason reaches the model — the agent's retry goes through and a refuse-once retry is
@@ -96,7 +96,7 @@ function decideRead(filePath, p) {
 
 /**
  * Entry point — pure. Takes the parsed hook payload, returns Antigravity's
- * `{ decision: "allow"|"ask"|"deny", reason? }`, or `null` when bkit has no opinion
+ * `{ decision: "allow"|"deny", reason? }`, or `null` when bkit has no opinion
  * (the caller decides what a no-opinion result means).
  */
 function bkitGuardrails(payload) {
@@ -114,7 +114,7 @@ function bkitGuardrails(payload) {
   const ctx = withGuardContext(hookContext(p));
   const tier = classifyShell(cmd, "antigravity", ctx);
   if (!tier) return null;
-  const hold = tier.tier !== "deny" && tier.tier !== "ask";
+  const hold = tier.tier !== "deny";
   const advice = composeAdvice(tier, "antigravity", ADVICE_BUDGETS.antigravity, {
     command: cmd,
     ctx,
@@ -123,7 +123,7 @@ function bkitGuardrails(payload) {
     // The retry text the hold-once delivery appends counts against the budget.
     reserve: hold ? adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.antigravity.unit) : 0,
   });
-  if (!hold) return { decision: tier.tier === "deny" ? "deny" : "ask", reason: advice.text };
+  if (!hold) return { decision: "deny", reason: advice.text };
   const signature = agCallSignature(tool, input);
   if (tier.tier === "refuse-once") {
     const held = holdOrRetry(
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index a14db807f..33b07a5bc 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -57,7 +57,7 @@ A host with a subscription has a pinned provider and a flag that takes no value
 
 > **GateGuard needs the `.codex/` layer trusted.** Codex loads project-local hooks only once that layer is trusted. Until then the hook is installed but never fires, so its presence proves nothing. The same holds for `bkit-guardrails.cjs`.
 >
-> **Codex hooks cannot prompt.** Codex parses a hook's `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the hard-deny tier for real and refuses the refused-once tier once: the first call of a recoverable command (a main-checkout `git reset`, `git stash push`, a branch switch) is denied with the advice as the reason, and the identical retry in the same session runs and is logged privately (§ Guardrails). The hook has no prompt, so the production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`) is a hard deny on every call: the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this. Codex's own rules files can prompt: a `prefix_rule` in `.codex/rules/*.rules` takes `decision = "allow"`, `"prompt"` or `"forbidden"`. Rules are experimental and load only once the `.codex/` layer is trusted. bkit writes no rules file.
+> **Codex hooks cannot prompt.** Codex parses a hook's `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the hard-deny tier for real and refuses the refused-once tier once: the first call of a recoverable command (a main-checkout `git reset`, `git stash push`, a branch switch) is denied with the advice as the reason, and the identical retry in the same session runs and is logged privately (§ Guardrails). The hook has no prompt, so the production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`) is a hard deny on every call: the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this. Codex's own rules files can prompt: a `prefix_rule` in `.codex/rules/*.rules` takes `decision = "allow"`, `"prompt"` or `"forbidden"`. Rules are experimental and load only once the `.codex/` layer is trusted. bkit writes `.codex/rules/bkit.rules`, which holds only the hard-deny shell rows as `decision = "forbidden"` prefix rules, so Codex refuses them even when the hook is missing; like the hooks, the file loads only once the layer is trusted (§ Permissions / auto-approve, `Shell / destructive` row).
 
 ### Antigravity — installs as a workspace plugin
 
@@ -285,7 +285,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE` (no `ask` rows); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
@@ -428,7 +428,7 @@ It is fail-open and includes subagents. It dedups on `(session, agent, file)` vi
 | Codex | `bkit-gateguard.cjs` (CJS) — Claude's stdin / stdout contract; parses the `apply_patch` envelope for target paths | `.codex/hooks/bkit-gateguard.cjs` | `.codex/hooks.json` → `hooks.PreToolUse` on `apply_patch` |
 | Antigravity | `bkit-gateguard.cjs` (CJS) — Antigravity's `{ toolCall, conversationId }` stdin / `{ decision, reason }` stdout; IDE `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`args.TargetFile`) and App 2.0 `write_file` / `edit_file` (`args.Path`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs` | `.agents/plugins/bkit/hooks.json` → `hooks.PreToolUse` on `write_to_file\|replace_file_content\|multi_replace_file_content\|write_file\|edit_file` |
 | Cursor | `bkit-gateguard.cjs` (CJS) — managed block generated from the same parts as the Claude twin, so byte-identical | `.cursor/hooks/bkit-gateguard.cjs` | `.cursor/hooks.json` → `preToolUse` (matcher `Write\|Delete`), no `failClosed`, because an advisory hook that fails closed would block the edit it only meant to comment on |
-| Cursor | `bkit-guardrails.cjs` (CJS) — the destructive-op / secret-exposure gates shared by all five hosts' hooks (`classifyShell`), paired with generated crash-backstop permission globs on Claude and OpenCode | `.cursor/hooks/bkit-guardrails.cjs` | `.cursor/hooks.json` → `beforeShellExecution` + `preToolUse` (`Read\|TabRead`), both `failClosed` |
+| Cursor | `bkit-guardrails.cjs` (CJS) — the destructive-op / secret-exposure gates shared by all five hosts' hooks (`classifyShell`), paired with the host deny lists bkit generates on Claude, OpenCode, Codex and Cursor | `.cursor/hooks/bkit-guardrails.cjs` | `.cursor/hooks.json` → `beforeShellExecution` + `preToolUse` (`Read\|TabRead`), both `failClosed` |
 | OpenCode | `bkit-gateguard.js` (ESM) | `.opencode/plugin/bkit-gateguard.js` | `.opencode/opencode.json` → `plugin` array, spec `./plugin/bkit-gateguard.js` (config-file-relative; OpenCode 2.0 reads a bare `.opencode/…` spec as an npm package and fails to load — the plugin also auto-loads from `.opencode/plugin/`) |
 
 **Ownership:** both GateGuard files, and Cursor's `bkit-guardrails.cjs`, are markered-text (slash-comment: `// bkit:start` / `// bkit:end`). bkit owns only the advisory engine between the markers and reconverges it on every install / upgrade. The driver around it (Claude's stdin read and single `emit()`, OpenCode's exported `plugin`) is consumer-owned from first install onward, so consumer advisories survive upgrades. bkit's block is pure (no stdin, no stdout / stderr, no top-level call). Claude parses hook stdout as one JSON document, so two emitters would produce `{...}{...}`, and the whole hook's output, bkit's included, is discarded. On upgrade, a marker-less file is handled by its hash:
@@ -548,7 +548,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once; `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). As a crash backstop, `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` directly from `SHELL_DENY_TABLE` and `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`): force-push in any argument position (`--force`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options, never `--force-with-lease`), `rm -rf` / `rm -fr` on `/*` and on `~`, `$HOME` and `${HOME}` bare or followed by `/*` (delimited, so `$HOME_CACHE`, `${HOME}_tmp` and `~backup` stay allowed), `chmod -R 777 /`, `sudo`, `doas`, `--no-verify` and `git commit -n`. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks) | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). As a static backstop, `renderOpencodeJson` populates `permission.bash` with `"deny"` entries for the hard-deny tier only, from `SHELL_DENY_TABLE` (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling raise`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` does not cross `/`. Left to the hook: a later force or `--no-verify` flag when an argument before it holds `/`, `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
@@ -568,7 +568,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg

<!-- prettier-ignore -->
 | Host | Where the allowlist lives | Why that shape |
 | --- | --- | --- |
 | **Claude** | `.claude/settings.json` `WebFetch(domain:…)` allow rules; shell fetches host-checked against `.bkit/allowlist.json` by `.claude/hooks/bkit-guardrails.cjs` (refused once) | Claude has a first-class settings permission model for the fetch tool. Shell `curl` is not domain-enforced by settings — Claude rules match a command prefix, not a URL host, so the hook refuses the first off-allowlist call and runs the identical retry, and `deny` + the auto-mode classifier are the backstops. Prefer `WebFetch` for allowlisted hosts; context-fetch uses `curl` / CLI under `Bash(*)`. |
-| **Codex** | Reads the same `.bkit/allowlist.json` at runtime via `.codex/hooks/bkit-guardrails.cjs` | Codex's project-level permission files, `.codex/rules/*.rules`, match a command prefix, not a URL host, and bkit writes none. The hook flags a `curl` / `wget` that the parser reads as a program, not one named only inside quotes, and refuses the first call unless every URL host in the command is on the allowlist; the identical retry runs. |
+| **Codex** | Reads the same `.bkit/allowlist.json` at runtime via `.codex/hooks/bkit-guardrails.cjs` | Codex's project-level permission files, `.codex/rules/*.rules`, match a command prefix, not a URL host, and bkit's `.codex/rules/bkit.rules` holds only the hard-deny shell rows. The hook flags a `curl` / `wget` that the parser reads as a program, not one named only inside quotes, and refuses the first call unless every URL host in the command is on the allowlist; the identical retry runs. |
 | **Antigravity** | Reads the same `.bkit/allowlist.json` at runtime via `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` | Antigravity has no project-level permission file. The hook flags a `curl` / `wget` that the parser reads as a program on the `run_command` matcher, the same way as Codex, and denies a non-allowlisted fetch once with the advisory as the reason; the retry passes. |
 | **Cursor** | Generated `.bkit/allowlist.json` read at runtime by `.cursor/hooks/bkit-guardrails.cjs` | Cursor has no project settings equivalent to Claude `permissions` / OpenCode `permission` for curl host globs. Parity is a hook (`beforeShellExecution`): refuse `curl`/`wget` once unless every URL host is on the allowlist. |
 | **OpenCode** | Read at runtime from `.bkit/allowlist.json` by `.opencode/plugin/bkit-guardrails.js`; `.opencode/opencode.json` holds `permission.webfetch: "allow"`; upgrade keeps a `permission.webfetch` map only when it holds a row that is not `"allow"`, a choice of yours. Substring `curl` / `wget` allows an earlier install wrote are reported by the `opencode-substring-fetch-grants` advisory for owner review, never removed | The plugin refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the allowlist and runs the identical retry. It compares each URL's parsed host, with `host` or `*.host` allowed for an allowlisted `host`, so a domain inside a query or user-info part never matches (no glob over the whole URL string). |
diff --git a/.bkit/core/.codex/hooks/bkit-guardrails.cjs b/.bkit/core/.codex/hooks/bkit-guardrails.cjs
index 86a510b35..a9813fd83 100644
--- a/.bkit/core/.codex/hooks/bkit-guardrails.cjs
+++ b/.bkit/core/.codex/hooks/bkit-guardrails.cjs
@@ -10,9 +10,9 @@
 //   1. REFUSE-ONCE IS HELD ONCE. Codex parses `permissionDecision: "ask"` but does not
 //      implement it — an attempt is recorded as an error and the tool call proceeds anyway.
 //      A refuse-once command is blocked once with the advice as the reason (verdict `hold`);
-//      the identical retry passes and is logged. The production tier is blocked like the
-//      deny tier, because Codex cannot prompt. The edit tier is `additionalContext`: an
-//      advisory the model reads, the command still runs. The deny tier is a real block on
+//      the identical retry passes and is logged. `classifyShell` returns the production tier
+//      to Codex as a deny, because Codex cannot prompt. The edit tier is `additionalContext`:
+//      an advisory the model reads, the command still runs. The deny tier is a real block on
 //      every call. Asserted in bkit's hook parity tests; see providers.md.
 //   2. ENVELOPE. Codex is the Claude-family hook contract (stdin `tool_name` /
 //      `tool_input`, stdout `hookSpecificOutput`), not Cursor's `beforeShellExecution`
@@ -102,10 +102,8 @@ function decideShell(cmd, hookCtx, session) {
     acknowledgeSelected(advice.selected);
     return deny(advice.text);
   }
-  // Codex cannot prompt: the production tier is refused every time like the deny tier, and a
-  // refuse-once command is held once, so its identical retry in the same cwd runs. The edit
+  // A refuse-once command is held once, so its identical retry in the same cwd runs. The edit
   // tier is context the model reads while the command runs.
-  if (v.tier === "ask") return deny(advice.text);
   if (v.tier === "refuse-once") {
     const signature = JSON.stringify([path.resolve((ctx && ctx.cwd) || process.cwd()), c]);
     const held = holdOrRetry(
@@ -179,8 +177,8 @@ try {
               permissionDecision: "deny",
               permissionDecisionReason: result.reason,
             }
-          : // `ask` is parsed-but-unimplemented on Codex; the advisory tiers are emitted as
-            // context.
+          : // Codex parses `permissionDecision: "ask"` but does not implement it, so the
+            // advisory verdicts are emitted as context.
             { hookEventName: "PreToolUse", additionalContext: result.reason },
       );
     }
diff --git a/.bkit/core/.opencode/plugin/bkit-guardrails.js b/.bkit/core/.opencode/plugin/bkit-guardrails.js
index f3d0b861c..e255172b1 100644
--- a/.bkit/core/.opencode/plugin/bkit-guardrails.js
+++ b/.bkit/core/.opencode/plugin/bkit-guardrails.js
@@ -128,7 +128,7 @@ function bkitGuardrails(toolName, args, sessionID) {
     ctx,
     reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
   });
-  if (v.tier === "deny" || v.tier === "ask") return advice.text;
+  if (v.tier === "deny") return advice.text;
   if (v.tier !== "refuse-once") return null;
   const dir = workdir ? path.resolve(workdir) : process.cwd();
   const held = holdOrRetry(
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index a11d9f902..57600bdbb 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -3683,7 +3683,8 @@ describe("#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claud
       permissions: { deny: string[]; ask: string[]; allow: string[] };
     };
     expect(claudeAfter.permissions.allow).not.toContain("Bash(git push --force-with-lease:*)");
-    expect(claudeAfter.permissions.deny.filter((e) => e === "Bash(rm -rf ~/*)")).toHaveLength(1);
+    expect(claudeAfter.permissions.deny).not.toContain("Bash(rm -rf ~/*)");
+    expect(claudeAfter.permissions.deny.filter((e) => e === "Bash(rm -rf ~/)")).toHaveLength(1);
     expect(claudeAfter.permissions.deny).toContain("Bash(my-custom-tool *)");
     expect(generatedBashEntries(claudeAfter.permissions.deny).length).toBeGreaterThan(0);
     const asksAfter = listRows(claudeAfter.permissions.ask);
@@ -3694,7 +3695,8 @@ describe("#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claud
     const opencodeAfter = JSON.parse(fs.readFileSync(opencodeJsonPath, "utf-8")) as {
       permission: { bash: Record<string, string> };
     };
-    expect(opencodeAfter.permission.bash["rm -rf ~/*"]).toBe("deny");
+    expect(opencodeAfter.permission.bash["rm -rf ~/*"]).toBeUndefined();
+    expect(opencodeAfter.permission.bash["rm -rf ~/"]).toBe("deny");
     expect(opencodeAfter.permission.bash["my-custom-tool *"]).toBe("ask");
     expect(opencodeAfter.permission.bash["git push --force-with-lease*"]).toBe("deny");
 
diff --git a/.bkit/core/engine/install/manifest.ts b/.bkit/core/engine/install/manifest.ts
index b1f183a50..276cc03f3 100644
--- a/.bkit/core/engine/install/manifest.ts
+++ b/.bkit/core/engine/install/manifest.ts
@@ -480,9 +480,9 @@ export const CODEX_MANIFEST: ManifestEntry[] = [
   },
   // bkit-guardrails.cjs — Tier-2 markered-text, twin of the Cursor hook (same decision
   // engine). Registered on matcher `Bash`, Codex's shell tool name. Codex parses but
-  // does not implement `permissionDecision: "ask"`, so the deny tier blocks for real
-  // and the ask tier is emitted as advisory `additionalContext` — the documented
-  // divergence asserted in install/modules/index.integration.test.ts.
+  // does not implement `permissionDecision: "ask"`, so the deny tier (the production tier
+  // included) blocks for real and the advisory tiers are emitted as `additionalContext` —
+  // the documented divergence asserted in install/modules/index.integration.test.ts.
   {
     path: ".codex/hooks/bkit-guardrails.cjs",
     format: "markered-text",
diff --git a/.bkit/core/engine/install/modules/codex.ts b/.bkit/core/engine/install/modules/codex.ts
index e9fb73c90..fa7b6aa65 100644
--- a/.bkit/core/engine/install/modules/codex.ts
+++ b/.bkit/core/engine/install/modules/codex.ts
@@ -209,8 +209,9 @@ export function runCodexModule(ctx: ModuleContext): void {
 
   // --- bkit-guardrails.cjs — Tier-2 markered-text, twin of the Cursor hook ---
   // Registered on matcher `Bash` in hooks.json above. Same decision engine as Cursor;
-  // the deny tier blocks, the ask tier is advisory because Codex parses but does not
-  // implement `permissionDecision: "ask"`.
+  // the deny tier (the production tier included) blocks, and the advisory tiers are
+  // `additionalContext` because Codex parses but does not implement
+  // `permissionDecision: "ask"`.
   {
     const railSrc = path.join(codexHooks, "bkit-guardrails.cjs");
     const railDst = ".codex/hooks/bkit-guardrails.cjs";
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index fce8e74e9..5b88bd176 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -578,9 +578,9 @@ describe(".husky/pre-push is the consumer's file", () => {
 // that lacks it.
 //
 // Codex carries ONE structural exception: it parses
-// `permissionDecision: "ask"` but does not implement it, so its ask tier is advisory
-// `additionalContext` — the gate fires and informs, it cannot stop the command. Deny
-// blocks for real on all four.
+// `permissionDecision: "ask"` but does not implement it, so its advisory tiers are
+// `additionalContext` — the gate fires and informs, it cannot stop the command. Deny,
+// which includes the production tier on Codex, blocks for real on all four.
 //
 // Shell reads of secret files are the one gate the permission tables do not carry
 // (SHELL_SECRET_READS): a command-text glob cannot tell a read from a mention.
diff --git a/.bkit/core/engine/install/modules/opencode.integration.test.ts b/.bkit/core/engine/install/modules/opencode.integration.test.ts
index 6f66981be..e741b460f 100644
--- a/.bkit/core/engine/install/modules/opencode.integration.test.ts
+++ b/.bkit/core/engine/install/modules/opencode.integration.test.ts
@@ -974,6 +974,7 @@ describe("reconcileOpencodeJson — retired permission.bash keys", () => {
             bash: {
               "*": "allow",
               "rm -rf ~/*": "deny",
+              "rm -rf ~/": "deny",
               "my-custom-tool *": "ask",
             },
           },
@@ -988,7 +989,8 @@ describe("reconcileOpencodeJson — retired permission.bash keys", () => {
     const merged = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
       permission: { bash: Record<string, string> };
     };
-    expect(merged.permission.bash["rm -rf ~/*"]).toBe("deny");
+    expect(merged.permission.bash["rm -rf ~/*"]).toBeUndefined();
+    expect(merged.permission.bash["rm -rf ~/"]).toBe("deny");
     expect(merged.permission.bash["my-custom-tool *"]).toBe("ask");
     expect(merged.permission.bash["*"]).toBe("allow");
     expect(merged.permission.bash["curl *"]).toBeUndefined();
@@ -1043,6 +1045,79 @@ describe("reconcileOpencodeJson — retired permission.bash keys", () => {
     expect(merged.permission.webfetch).not.toEqual({ "*": "ask" });
   });
 
+  it("reconcileOpencodeJson — retired permission.bash keys › prunes the over-broad root and chmod deny keys and keeps consumer keys", () => {
+    // The `/*` root and chmod keys v6.2.0 shipped in permission.bash.
+    const overBroad = [
+      "chmod -R 777 /*",
+      "rm -rf /*",
+      "rm -rf ~/*",
+      "rm -rf $HOME/*",
+      "rm -rf ${HOME}/*",
+      "rm -fr /*",
+      "rm -fr ~/*",
+      "rm -fr $HOME/*",
+      "rm -fr ${HOME}/*",
+    ];
+    // The bare root and chmod keys buildOpencodeShellPermissions still generates.
+    const bare = [
+      "rm -rf /",
+      "rm -rf ~",
+      "rm -rf ~/",
+      "rm -rf $HOME",
+      "rm -rf $HOME/",
+      "rm -rf ${HOME}",
+      "rm -rf ${HOME}/",
+      "rm -fr /",
+      "rm -fr ~",
+      "rm -fr ~/",
+      "rm -fr $HOME",
+      "rm -fr $HOME/",
+      "rm -fr ${HOME}",
+      "rm -fr ${HOME}/",
+      "chmod -R 777 /",
+      "chmod -R 777 / *",
+    ];
+    const consumer = { "rm -rf ./build/*": "deny", "my-custom-tool *": "ask" };
+    fs.mkdirSync(".opencode", { recursive: true });
+    fs.writeFileSync(
+      DST,
+      JSON.stringify(
+        {
+          permission: {
+            bash: {
+              "*": "allow",
+              ...Object.fromEntries(overBroad.map((key) => [key, "deny"])),
+              ...Object.fromEntries(bare.map((key) => [key, "deny"])),
+              ...consumer,
+            },
+          },
+        },
+        null,
+        2,
+      ) + "\n",
+      "utf-8",
+    );
+    const rendered = renderOpencodeJson(TEMPLATE, "github", "openrouter");
+    reconcileOpencodeJson(rendered, DST, false, makeWriteSet());
+    const merged = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
+      permission: { bash: Record<string, string> };
+    };
+    for (const key of overBroad) {
+      expect(merged.permission.bash[key], `${key} must be pruned`).toBeUndefined();
+    }
+    for (const key of bare) {
+      expect(merged.permission.bash[key], `${key} must stay denied`).toBe("deny");
+    }
+    expect(merged.permission.bash["rm -rf ./build/*"]).toBe("deny");
+    expect(merged.permission.bash["my-custom-tool *"]).toBe("ask");
+    expect(merged.permission.bash["*"]).toBe("allow");
+
+    // A second upgrade changes nothing.
+    const firstRun = fs.readFileSync(DST, "utf-8");
+    reconcileOpencodeJson(rendered, DST, false, makeWriteSet());
+    expect(fs.readFileSync(DST, "utf-8")).toBe(firstRun);
+  });
+
   it("reconcileOpencodeJson — the shipped config holds no sudo, curl, wget or webfetch ask", () => {
     fs.mkdirSync(".opencode", { recursive: true });
     fs.writeFileSync(
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index b465a35df..1bd20d5a6 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -1531,15 +1531,96 @@ it("retired settings entries — find and prune › upgrade prunes the v6.2.0 Cl
   expect(again).toEqual(out);
 });
 
-it("retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask", () => {
-  expect(RETIRED_SETTINGS_ENTRIES).toHaveLength(12 + V620_CLAUDE_ASKS.length);
+/** The `/*` root rows v6.2.0 shipped in `.claude/settings.json` `permissions.deny`. */
+const OVER_BROAD_CLAUDE_ROOT_ROWS = [
+  "Bash(rm -rf /*)",
+  "Bash(rm -rf ~/*)",
+  "Bash(rm -rf $HOME/*)",
+  "Bash(rm -rf ${HOME}/*)",
+  "Bash(rm -fr /*)",
+  "Bash(rm -fr ~/*)",
+  "Bash(rm -fr $HOME/*)",
+  "Bash(rm -fr ${HOME}/*)",
+];
+
+/** The bare root rows `buildClaudeShellPermissions` still generates. */
+const BARE_CLAUDE_ROOT_ROWS = [
+  "Bash(rm -rf /)",
+  "Bash(rm -rf ~)",
+  "Bash(rm -rf ~/)",
+  "Bash(rm -rf $HOME)",
+  "Bash(rm -rf $HOME/)",
+  "Bash(rm -rf ${HOME})",
+  "Bash(rm -rf ${HOME}/)",
+  "Bash(rm -fr /)",
+  "Bash(rm -fr ~)",
+  "Bash(rm -fr ~/)",
+  "Bash(rm -fr $HOME)",
+  "Bash(rm -fr $HOME/)",
+  "Bash(rm -fr ${HOME})",
+  "Bash(rm -fr ${HOME}/)",
+  "Bash(chmod -R 777 /:*)",
+];
+
+it("retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows", () => {
+  const mine = ["Bash(rm -rf ./build/*)", "Read(./**/*.pem)"];
+  const oldShape = {
+    permissions: {
+      allow: ["Bash(*)"],
+      deny: [...OVER_BROAD_CLAUDE_ROOT_ROWS, ...BARE_CLAUDE_ROOT_ROWS, ...mine],
+    },
+  };
+
+  const registered = RETIRED_SETTINGS_ENTRIES.filter((e) => e.path === "permissions.deny")
+    .filter((e) => e.file === ".claude/settings.json")
+    .map((e) => e.value);
+  expect(registered).toEqual(expect.arrayContaining(OVER_BROAD_CLAUDE_ROOT_ROWS));
+  for (const bare of BARE_CLAUDE_ROOT_ROWS) expect(registered).not.toContain(bare);
+
+  const pruned = pruneRetiredSettingsEntries(".claude/settings.json", oldShape as JsonValue) as {
+    permissions: { allow: string[]; deny: string[] };
+  };
+  expect(pruned.permissions.deny).toEqual([...BARE_CLAUDE_ROOT_ROWS, ...mine]);
+  expect(pruned.permissions.allow).toEqual(["Bash(*)"]);
+
+  // The upgrade path: the old-shape file on disk against the current template.
+  const src = path.join(tmpDir, "template-settings.json");
+  const dst = path.join(tmpDir, ".claude", "settings.json");
+  fs.mkdirSync(path.dirname(dst), { recursive: true });
+  fs.writeFileSync(
+    src,
+    JSON.stringify({ permissions: { allow: ["Bash(*)"], deny: BARE_CLAUDE_ROOT_ROWS } }, null, 2) +
+      "\n",
+    "utf-8",
+  );
+  fs.writeFileSync(dst, JSON.stringify(oldShape, null, 2) + "\n", "utf-8");
+
+  writeTier2JsonContained(src, dst, false, makeWriteSet());
+  const onDisk = JSON.parse(fs.readFileSync(dst, "utf-8")) as {
+    permissions: { allow: string[]; deny: string[] };
+  };
+  for (const row of OVER_BROAD_CLAUDE_ROOT_ROWS) expect(onDisk.permissions.deny).not.toContain(row);
+  for (const row of BARE_CLAUDE_ROOT_ROWS) expect(onDisk.permissions.deny).toContain(row);
+  for (const row of mine) expect(onDisk.permissions.deny).toContain(row);
+  expect(onDisk.permissions.allow).toEqual(["Bash(*)"]);
+
+  // A second upgrade changes nothing.
+  const firstRun = fs.readFileSync(dst, "utf-8");
+  writeTier2JsonContained(src, dst, false, makeWriteSet());
+  expect(fs.readFileSync(dst, "utf-8")).toBe(firstRun);
+});
+
+it("retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row", () => {
+  expect(RETIRED_SETTINGS_ENTRIES).toHaveLength(
+    12 + V620_CLAUDE_ASKS.length + OVER_BROAD_CLAUDE_ROOT_ROWS.length,
+  );
   const keys = RETIRED_SETTINGS_ENTRIES.map((e) => `${e.file}|${e.path}|${e.value}`);
   expect(keys).toEqual(
     expect.arrayContaining(
       V620_CLAUDE_ASKS.map((value) => `.claude/settings.json|permissions.ask|${value}`),
     ),
   );
-  const earlier = RETIRED_SETTINGS_ENTRIES.filter((e) => e.path !== "permissions.ask");
+  const earlier = RETIRED_SETTINGS_ENTRIES.filter((e) => e.path === "permissions.allow");
   expect(earlier).toHaveLength(12);
 });
 
@@ -1552,7 +1633,8 @@ describe("retired settings entries — find and prune", () => {
     expect(text).toContain(RETIRED_LINEAR);
     expect(RETIRED_SETTINGS_ENTRIES.length).toBeGreaterThanOrEqual(12);
     expect(text).toContain("Bash(git push --force-with-lease:*)");
-    expect(text).not.toContain("Bash(rm -rf ~/*)");
+    expect(text).toContain("Bash(rm -rf ~/*)");
+    expect(text).not.toContain('"Bash(rm -rf ~/)"');
   });
 
   it("removes the retired force-with-lease allow row and keeps the person's entries", () => {
@@ -2498,7 +2580,7 @@ describe("pruneRetiredSettingsEntries — retired shell permission rows", () =>
     const doc = {
       permissions: {
         allow: ["Bash(*)", lease],
-        deny: ["Bash(rm -rf ~/*)", "Bash(my-custom-tool *)", "Read(./**/*.pem)"],
+        deny: ["Bash(rm -rf ~/*)", "Bash(rm -rf ~/)", "Bash(my-custom-tool *)", "Read(./**/*.pem)"],
         ask: ["Bash(my-custom-ask *)"],
       },
     };
@@ -2506,7 +2588,8 @@ describe("pruneRetiredSettingsEntries — retired shell permission rows", () =>
       permissions: { allow: string[]; deny: string[]; ask: string[] };
     };
     expect(pruned.permissions.allow).toEqual(["Bash(*)"]);
-    expect(pruned.permissions.deny).toContain("Bash(rm -rf ~/*)");
+    expect(pruned.permissions.deny).not.toContain("Bash(rm -rf ~/*)");
+    expect(pruned.permissions.deny).toContain("Bash(rm -rf ~/)");
     expect(pruned.permissions.deny).toContain("Bash(my-custom-tool *)");
     expect(pruned.permissions.deny).toContain("Read(./**/*.pem)");
     expect(pruned.permissions.ask).toEqual(["Bash(my-custom-ask *)"]);
@@ -2537,7 +2620,8 @@ describe("pruneRetiredSettingsEntries — retired shell permission rows", () =>
       permissions: { allow: string[]; deny: string[]; ask: string[] };
     };
     expect(onDisk.permissions.allow).not.toContain(lease);
-    expect(onDisk.permissions.deny).toContain("Bash(rm -rf ~/*)");
+    expect(onDisk.permissions.deny).not.toContain("Bash(rm -rf ~/*)");
+    expect(onDisk.permissions.deny).toContain("Bash(rm -rf ~/)");
     expect(onDisk.permissions.deny).toContain("Bash(my-custom-tool *)");
     expect(onDisk.permissions.ask).toEqual(["Bash(my-custom-ask *)"]);
   });
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index 8e504c3d9..292277789 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -472,6 +472,11 @@ export interface RetiredSettingsEntry {
   value: string;
 }
 
+/** The `rm` root-delete commands with a `/*` root that v6.2.0 shipped as host deny rows. */
+const OVER_BROAD_ROOT_RM_ARGS: readonly string[] = ["rm -rf", "rm -fr"].flatMap((rm) =>
+  ["/*", "~/*", "$HOME/*", "${HOME}/*"].map((root) => `${rm} ${root}`),
+);
+
 /**
  * Exact `"deny"` and `"ask"` keys a release shipped in `.opencode/opencode.json`
  * `permission.bash` and a later one dropped, pruned by `reconcileOpencodeJson` unless the
@@ -528,6 +533,10 @@ export const RETIRED_OPENCODE_BASH_ENTRIES: Readonly<Record<string, "deny" | "as
       "*cli.ts tests jump*",
     ].map((key) => [key, "ask" as const]),
   ),
+  // v6.2.0, dropped in v6.3.0: `*` matches any text, so these denied more than the hook.
+  ...Object.fromEntries(
+    ["chmod -R 777 /*", ...OVER_BROAD_ROOT_RM_ARGS].map((key) => [key, "deny" as const]),
+  ),
 };
 
 /**
@@ -594,6 +603,12 @@ export const RETIRED_SETTINGS_ENTRIES: readonly RetiredSettingsEntry[] = [
     path: "permissions.ask",
     value,
   })),
+  // v6.2.0, dropped in v6.3.0: `*` matches any text, so these denied more than the hook.
+  ...OVER_BROAD_ROOT_RM_ARGS.map((cmd) => ({
+    file: ".claude/settings.json",
+    path: "permissions.deny",
+    value: `Bash(${cmd})`,
+  })),
   // v4.12.0-v6.2.0, dropped in v6.3.0: a lease push is a hard deny, and Claude evaluates deny before allow.
   {
     file: ".claude/settings.json",
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 3171c274b..1f7185ca1 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -57,7 +57,7 @@ A host with a subscription has a pinned provider and a flag that takes no value
 
 > **GateGuard needs the `.codex/` layer trusted.** Codex loads project-local hooks only once that layer is trusted. Until then the hook is installed but never fires, so its presence proves nothing. The same holds for `bkit-guardrails.cjs`.
 >
-> **Codex hooks cannot prompt.** Codex parses a hook's `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the hard-deny tier for real and refuses the refused-once tier once: the first call of a recoverable command (a main-checkout `git reset`, `git stash push`, a branch switch) is denied with the advice as the reason, and the identical retry in the same session runs and is logged privately (§ Guardrails). The hook has no prompt, so the production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`) is a hard deny on every call: the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this. Codex's own rules files can prompt: a `prefix_rule` in `.codex/rules/*.rules` takes `decision = "allow"`, `"prompt"` or `"forbidden"`. Rules are experimental and load only once the `.codex/` layer is trusted. bkit writes no rules file.
+> **Codex hooks cannot prompt.** Codex parses a hook's `permissionDecision: "ask"` but does not implement it: an ask is recorded as an error, and the call proceeds, so `bkit-guardrails.cjs` blocks the hard-deny tier for real and refuses the refused-once tier once: the first call of a recoverable command (a main-checkout `git reset`, `git stash push`, a branch switch) is denied with the advice as the reason, and the identical retry in the same session runs and is logged privately (§ Guardrails). The hook has no prompt, so the production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`) is a hard deny on every call: the agent asks the human to run it in their own terminal. `.bkit/core/engine/install/modules/index.integration.test.ts` asserts this. Codex's own rules files can prompt: a `prefix_rule` in `.codex/rules/*.rules` takes `decision = "allow"`, `"prompt"` or `"forbidden"`. Rules are experimental and load only once the `.codex/` layer is trusted. bkit writes `.codex/rules/bkit.rules`, which holds only the hard-deny shell rows as `decision = "forbidden"` prefix rules, so Codex refuses them even when the hook is missing; like the hooks, the file loads only once the layer is trusted (§ Permissions / auto-approve, `Shell / destructive` row).
 
 ### Antigravity — installs as a workspace plugin
 
@@ -285,7 +285,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE` (no `ask` rows); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
@@ -428,7 +428,7 @@ It is fail-open and includes subagents. It dedups on `(session, agent, file)` vi
 | Codex | `bkit-gateguard.cjs` (CJS) — Claude's stdin / stdout contract; parses the `apply_patch` envelope for target paths | `.codex/hooks/bkit-gateguard.cjs` | `.codex/hooks.json` → `hooks.PreToolUse` on `apply_patch` |
 | Antigravity | `bkit-gateguard.cjs` (CJS) — Antigravity's `{ toolCall, conversationId }` stdin / `{ decision, reason }` stdout; IDE `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`args.TargetFile`) and App 2.0 `write_file` / `edit_file` (`args.Path`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs` | `.agents/plugins/bkit/hooks.json` → `hooks.PreToolUse` on `write_to_file\|replace_file_content\|multi_replace_file_content\|write_file\|edit_file` |
 | Cursor | `bkit-gateguard.cjs` (CJS) — managed block generated from the same parts as the Claude twin, so byte-identical | `.cursor/hooks/bkit-gateguard.cjs` | `.cursor/hooks.json` → `preToolUse` (matcher `Write\|Delete`), no `failClosed`, because an advisory hook that fails closed would block the edit it only meant to comment on |
-| Cursor | `bkit-guardrails.cjs` (CJS) — the destructive-op / secret-exposure gates shared by all five hosts' hooks (`classifyShell`), paired with generated crash-backstop permission globs on Claude and OpenCode | `.cursor/hooks/bkit-guardrails.cjs` | `.cursor/hooks.json` → `beforeShellExecution` + `preToolUse` (`Read\|TabRead`), both `failClosed` |
+| Cursor | `bkit-guardrails.cjs` (CJS) — the destructive-op / secret-exposure gates shared by all five hosts' hooks (`classifyShell`), paired with the host deny lists bkit generates on Claude, OpenCode, Codex and Cursor | `.cursor/hooks/bkit-guardrails.cjs` | `.cursor/hooks.json` → `beforeShellExecution` + `preToolUse` (`Read\|TabRead`), both `failClosed` |
 | OpenCode | `bkit-gateguard.js` (ESM) | `.opencode/plugin/bkit-gateguard.js` | `.opencode/opencode.json` → `plugin` array, spec `./plugin/bkit-gateguard.js` (config-file-relative; OpenCode 2.0 reads a bare `.opencode/…` spec as an npm package and fails to load — the plugin also auto-loads from `.opencode/plugin/`) |
 
 **Ownership:** both GateGuard files, and Cursor's `bkit-guardrails.cjs`, are markered-text (slash-comment: `// bkit:start` / `// bkit:end`). bkit owns only the advisory engine between the markers and reconverges it on every install / upgrade. The driver around it (Claude's stdin read and single `emit()`, OpenCode's exported `plugin`) is consumer-owned from first install onward, so consumer advisories survive upgrades. bkit's block is pure (no stdin, no stdout / stderr, no top-level call). Claude parses hook stdout as one JSON document, so two emitters would produce `{...}{...}`, and the whole hook's output, bkit's included, is discarded. On upgrade, a marker-less file is handled by its hash:
@@ -548,7 +548,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once; `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). As a crash backstop, `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` directly from `SHELL_DENY_TABLE` and `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`): force-push in any argument position (`--force`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options, never `--force-with-lease`), `rm -rf` / `rm -fr` on `/*` and on `~`, `$HOME` and `${HOME}` bare or followed by `/*` (delimited, so `$HOME_CACHE`, `${HOME}_tmp` and `~backup` stay allowed), `chmod -R 777 /`, `sudo`, `doas`, `--no-verify` and `git commit -n`. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks) | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). As a static backstop, `renderOpencodeJson` populates `permission.bash` with `"deny"` entries for the hard-deny tier only, from `SHELL_DENY_TABLE` (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling raise`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` does not cross `/`. Left to the hook: a later force or `--no-verify` flag when an argument before it holds `/`, `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
@@ -568,7 +568,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg

<!-- prettier-ignore -->
 | Host | Where the allowlist lives | Why that shape |
 | --- | --- | --- |
 | **Claude** | `.claude/settings.json` `WebFetch(domain:…)` allow rules; shell fetches host-checked against `.bkit/allowlist.json` by `.claude/hooks/bkit-guardrails.cjs` (refused once) | Claude has a first-class settings permission model for the fetch tool. Shell `curl` is not domain-enforced by settings — Claude rules match a command prefix, not a URL host, so the hook refuses the first off-allowlist call and runs the identical retry, and `deny` + the auto-mode classifier are the backstops. Prefer `WebFetch` for allowlisted hosts; context-fetch uses `curl` / CLI under `Bash(*)`. |
-| **Codex** | Reads the same `.bkit/allowlist.json` at runtime via `.codex/hooks/bkit-guardrails.cjs` | Codex's project-level permission files, `.codex/rules/*.rules`, match a command prefix, not a URL host, and bkit writes none. The hook flags a `curl` / `wget` that the parser reads as a program, not one named only inside quotes, and refuses the first call unless every URL host in the command is on the allowlist; the identical retry runs. |
+| **Codex** | Reads the same `.bkit/allowlist.json` at runtime via `.codex/hooks/bkit-guardrails.cjs` | Codex's project-level permission files, `.codex/rules/*.rules`, match a command prefix, not a URL host, and bkit's `.codex/rules/bkit.rules` holds only the hard-deny shell rows. The hook flags a `curl` / `wget` that the parser reads as a program, not one named only inside quotes, and refuses the first call unless every URL host in the command is on the allowlist; the identical retry runs. |
 | **Antigravity** | Reads the same `.bkit/allowlist.json` at runtime via `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` | Antigravity has no project-level permission file. The hook flags a `curl` / `wget` that the parser reads as a program on the `run_command` matcher, the same way as Codex, and denies a non-allowlisted fetch once with the advisory as the reason; the retry passes. |
 | **Cursor** | Generated `.bkit/allowlist.json` read at runtime by `.cursor/hooks/bkit-guardrails.cjs` | Cursor has no project settings equivalent to Claude `permissions` / OpenCode `permission` for curl host globs. Parity is a hook (`beforeShellExecution`): refuse `curl`/`wget` once unless every URL host is on the allowlist. |
 | **OpenCode** | Read at runtime from `.bkit/allowlist.json` by `.opencode/plugin/bkit-guardrails.js`; `.opencode/opencode.json` holds `permission.webfetch: "allow"`; upgrade keeps a `permission.webfetch` map only when it holds a row that is not `"allow"`, a choice of yours. Substring `curl` / `wget` allows an earlier install wrote are reported by the `opencode-substring-fetch-grants` advisory for owner review, never removed | The plugin refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the allowlist and runs the identical retry. It compares each URL's parsed host, with `host` or `*.host` allowed for an allowlisted `host`, so a domain inside a query or user-info part never matches (no glob over the whole URL string). |
diff --git a/.bkit/version b/.bkit/version
index d62d992e2..71ab202db 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.2.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "29d70b5dd558cde450d389b664a7906dc3b987c7cef2c96a6cc50de71f279092",
+    ".claude/settings.json": "d34ccb499c3acea69a389dd984007a70e4f92ae44c72d8094f7164eb18edd939",
     "AGENTS.md": "83bf04d6f604e3ffad44a677961b4bc62c11213c9ab3413330131a413ea01a74",
     "CLAUDE.md": "f10a4f2eef97c6db12ea336a14a062a4089f97d042d5a007259c7738e0883e8e",
     ".gitattributes": "3fdc7d0fc2655afc90d395cf52cda7f99f211b991184dfafaecd84d93c5da336",
@@ -10,7 +10,7 @@
     ".gitignore": "2a7c4b102d37db5adcd723327c84f03484965b4af2f87c20f7a96f1810b0d3e1",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
-    ".opencode/opencode.json": "16446d697239a367777329681cec50cd4aeabd9afbe57ab3f95a3871b0ad56ac",
+    ".opencode/opencode.json": "19e2fb5bef3bf7ea19e3f8408c3fc65ec206be5ca35e42574ac649c3818a0b02",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
     ".claude/commands/bkit-build.md": "1c1e3b779ec580fb4226ff28915edbb19de6ad1faac4b678b27a7d814f31d165",
     ".claude/commands/bkit-debug.md": "862f6ed4e8daa155acb94eaa195e31592f553ea1aca37a1838d0e9e138067c74",
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "c1b34cd55d1e73140812432ec575971a2d417a856ecdff9f5cd23766bad99f9d",
     ".bkit/jsonl.md": "d86b52251e04cd483bf3fd2bfef9c6e3b08978b28a8b2ee5c5e4b424046ae77b",
-    ".bkit/providers.md": "26042d5d76f67e1c45e50c2c82e66470b9754119952a5432c160cb237bac2f0d",
+    ".bkit/providers.md": "7152021e43b609811d9738d4f8766afc2075f3da0259f54b08eff1257384791a",
     ".bkit/prompts.md": "fac74cadf0adc5584c3d80c6b78e593954518342c63c4fe62c17e0c4d65a3af8",
     ".bkit/trackers.md": "47da4abb74b734f1d8ebec4087cb02da1bc91246b35f74f37db68494948458ba",
     ".bkit/workflows.md": "bbcf8d4cc4e61acc75732f66aa9c1ab2dfe7290ecd90b5de55d369a4e354a976",
@@ -218,7 +218,7 @@
     ".claude/hooks/bkit-guardrails.cjs": "df69c05b61d063f7ea9182d0a322dca0bee9524dbf451bbecf177964dd9830a2",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
     ".codex/hooks/bkit-gateguard.cjs": "6d372577c600b88268636a6a037b0fdb7ea934a5421c65d42d03cb53085a904e",
-    ".codex/hooks/bkit-guardrails.cjs": "2f33ae851afe2c0899625dd362412518b00a26a50af2b568bd6bc5f0f15d6d86",
+    ".codex/hooks/bkit-guardrails.cjs": "23fae7142c8f907dd81e038b8674e08491fc7d8d4101fbf44317a970d25ea6ed",
     ".cursor/hooks/bkit-gateguard.cjs": "c9340dc3743ba4e36bd1e612ea8118edd9f82dcf843c054d68ee998069a640d0",
     ".cursor/hooks/bkit-guardrails.cjs": "7b863d506d8ceea7303ded64487e8d41d6254ef74dc2eb81a9ecdf860766588f",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "60e653a12e52dfe51bceb954b9ded6ec8bbc9356fefa2340094cc2bee1ac01c8",
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
-    ".opencode/plugin/bkit-guardrails.js": "ee63f5081a89ebb4fcc293a292f5a0c86e8cb460534f868caa8c37180a900b75",
+    ".opencode/plugin/bkit-guardrails.js": "ec9f078eab65aa5a112e0aacac55ed4d16dd11ec2a557fbeef04146b1d99e634",
     ".cursor/cli.json": "4cf91e949ae2750873d1c3543ca55681452981fb6b2f58a1ea09a6e9c63d6bae",
     ".codex/rules/bkit.rules": "52b4063b4c5d8b07710b437b1592701ad38d082ce7d51be8d95fe2d431a8abdb"
   },
diff --git a/.claude/settings.json b/.claude/settings.json
index bda0ee082..c138b9f01 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -262,15 +262,7 @@
       "Bash(git -* stash clear*)",
       "Read(./**/*.pem)",
       "Read(./**/*.p12)",
-      "Read(./**/id_rsa)",
-      "Bash(rm -rf /*)",
-      "Bash(rm -rf ~/*)",
-      "Bash(rm -rf $HOME/*)",
-      "Bash(rm -rf ${HOME}/*)",
-      "Bash(rm -fr /*)",
-      "Bash(rm -fr ~/*)",
-      "Bash(rm -fr $HOME/*)",
-      "Bash(rm -fr ${HOME}/*)"
+      "Read(./**/id_rsa)"
     ],
     "defaultMode": "acceptEdits"
   },
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 9d953e169..195ca1adf 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -10,9 +10,9 @@
 //   1. REFUSE-ONCE IS HELD ONCE. Codex parses `permissionDecision: "ask"` but does not
 //      implement it — an attempt is recorded as an error and the tool call proceeds anyway.
 //      A refuse-once command is blocked once with the advice as the reason (verdict `hold`);
-//      the identical retry passes and is logged. The production tier is blocked like the
-//      deny tier, because Codex cannot prompt. The edit tier is `additionalContext`: an
-//      advisory the model reads, the command still runs. The deny tier is a real block on
+//      the identical retry passes and is logged. `classifyShell` returns the production tier
+//      to Codex as a deny, because Codex cannot prompt. The edit tier is `additionalContext`:
+//      an advisory the model reads, the command still runs. The deny tier is a real block on
 //      every call. Asserted in bkit's hook parity tests; see providers.md.
 //   2. ENVELOPE. Codex is the Claude-family hook contract (stdin `tool_name` /
 //      `tool_input`, stdout `hookSpecificOutput`), not Cursor's `beforeShellExecution`
@@ -5065,10 +5065,8 @@ function decideShell(cmd, hookCtx, session) {
     acknowledgeSelected(advice.selected);
     return deny(advice.text);
   }
-  // Codex cannot prompt: the production tier is refused every time like the deny tier, and a
-  // refuse-once command is held once, so its identical retry in the same cwd runs. The edit
+  // A refuse-once command is held once, so its identical retry in the same cwd runs. The edit
   // tier is context the model reads while the command runs.
-  if (v.tier === "ask") return deny(advice.text);
   if (v.tier === "refuse-once") {
     const signature = JSON.stringify([path.resolve((ctx && ctx.cwd) || process.cwd()), c]);
     const held = holdOrRetry(
@@ -5142,8 +5140,8 @@ try {
               permissionDecision: "deny",
               permissionDecisionReason: result.reason,
             }
-          : // `ask` is parsed-but-unimplemented on Codex; the advisory tiers are emitted as
-            // context.
+          : // Codex parses `permissionDecision: "ask"` but does not implement it, so the
+            // advisory verdicts are emitted as context.
             { hookEventName: "PreToolUse", additionalContext: result.reason },
       );
     }
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 70116e87e..39d1670b0 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -95,16 +95,7 @@
       "git -* stash drop*": "deny",
       "git stash clear": "deny",
       "git stash clear *": "deny",
-      "git -* stash clear*": "deny",
-      "rm -rf /*": "deny",
-      "rm -rf ~/*": "deny",
-      "rm -rf $HOME/*": "deny",
-      "rm -rf ${HOME}/*": "deny",
-      "rm -fr /*": "deny",
-      "rm -fr ~/*": "deny",
-      "rm -fr $HOME/*": "deny",
-      "rm -fr ${HOME}/*": "deny",
-      "chmod -R 777 /*": "deny"
+      "git -* stash clear*": "deny"
     },
     "github_*": "allow",
     "serena_*": "allow"
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index a9131f48a..2b5b12e4d 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -4632,7 +4632,7 @@ function bkitGuardrails(toolName, args, sessionID) {
     ctx,
     reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
   });
-  if (v.tier === "deny" || v.tier === "ask") return advice.text;
+  if (v.tier === "deny") return advice.text;
   if (v.tier !== "refuse-once") return null;
   const dir = workdir ? path.resolve(workdir) : process.cwd();
   const held = holdOrRetry(
diff --git a/DETAILS.md b/DETAILS.md
index 44c0c4062..e0f95d4ac 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -348,7 +348,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>490 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>491 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
diff --git a/dist/install/manifest.js b/dist/install/manifest.js
index 32ac6f1ee..b0f1c5699 100644
--- a/dist/install/manifest.js
+++ b/dist/install/manifest.js
@@ -413,9 +413,9 @@ export const CODEX_MANIFEST = [
     },
     // bkit-guardrails.cjs — Tier-2 markered-text, twin of the Cursor hook (same decision
     // engine). Registered on matcher `Bash`, Codex's shell tool name. Codex parses but
-    // does not implement `permissionDecision: "ask"`, so the deny tier blocks for real
-    // and the ask tier is emitted as advisory `additionalContext` — the documented
-    // divergence asserted in install/modules/index.integration.test.ts.
+    // does not implement `permissionDecision: "ask"`, so the deny tier (the production tier
+    // included) blocks for real and the advisory tiers are emitted as `additionalContext` —
+    // the documented divergence asserted in install/modules/index.integration.test.ts.
     {
         path: ".codex/hooks/bkit-guardrails.cjs",
         format: "markered-text",
diff --git a/dist/install/modules/codex.js b/dist/install/modules/codex.js
index 0e07af790..98313eb66 100644
--- a/dist/install/modules/codex.js
+++ b/dist/install/modules/codex.js
@@ -179,8 +179,9 @@ export function runCodexModule(ctx) {
     }
     // --- bkit-guardrails.cjs — Tier-2 markered-text, twin of the Cursor hook ---
     // Registered on matcher `Bash` in hooks.json above. Same decision engine as Cursor;
-    // the deny tier blocks, the ask tier is advisory because Codex parses but does not
-    // implement `permissionDecision: "ask"`.
+    // the deny tier (the production tier included) blocks, and the advisory tiers are
+    // `additionalContext` because Codex parses but does not implement
+    // `permissionDecision: "ask"`.
     {
         const railSrc = path.join(codexHooks, "bkit-guardrails.cjs");
         const railDst = ".codex/hooks/bkit-guardrails.cjs";
diff --git a/dist/install/write.js b/dist/install/write.js
index 5961f3e2f..b3e696949 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -377,6 +377,8 @@ export function trackerEntryInSync(existing, owned) {
         return false;
     return deepContains(mergeTrackerEntry(existing, owned), existing).ok;
 }
+/** The `rm` root-delete commands with a `/*` root that v6.2.0 shipped as host deny rows. */
+const OVER_BROAD_ROOT_RM_ARGS = ["rm -rf", "rm -fr"].flatMap((rm) => ["/*", "~/*", "$HOME/*", "${HOME}/*"].map((root) => `${rm} ${root}`));
 /**
  * Exact `"deny"` and `"ask"` keys a release shipped in `.opencode/opencode.json`
  * `permission.bash` and a later one dropped, pruned by `reconcileOpencodeJson` unless the
@@ -431,6 +433,8 @@ export const RETIRED_OPENCODE_BASH_ENTRIES = {
         "*cli.js tests jump*",
         "*cli.ts tests jump*",
     ].map((key) => [key, "ask"])),
+    // v6.2.0, dropped in v6.3.0: `*` matches any text, so these denied more than the hook.
+    ...Object.fromEntries(["chmod -R 777 /*", ...OVER_BROAD_ROOT_RM_ARGS].map((key) => [key, "deny"])),
 };
 /**
  * Exact `"ask"` keys a release shipped in `.opencode/opencode.json` `permission.read` and
@@ -492,6 +496,12 @@ export const RETIRED_SETTINGS_ENTRIES = [
         path: "permissions.ask",
         value,
     })),
+    // v6.2.0, dropped in v6.3.0: `*` matches any text, so these denied more than the hook.
+    ...OVER_BROAD_ROOT_RM_ARGS.map((cmd) => ({
+        file: ".claude/settings.json",
+        path: "permissions.deny",
+        value: `Bash(${cmd})`,
+    })),
     // v4.12.0-v6.2.0, dropped in v6.3.0: a lease push is a hard deny, and Claude evaluates deny before allow.
     {
         file: ".claude/settings.json",
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 200e4c177..05749f72f 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>490 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>491 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
@@ -229,7 +229,7 @@ flowchart LR
     n_bkit_core_engine_install_manifest[".bkit/core/engine/install/manifest<br/>34 symbols · 1 files"]
     n_bkit_core_engine_install_modules_index[".bkit/core/engine/install/modules/index<br/>12 symbols · 1 files"]
     n_bkit_core_engine_install_version_file[".bkit/core/engine/install/version-file<br/>18 symbols · 1 files"]
-    n_bkit_core_engine_install_write[".bkit/core/engine/install/write<br/>47 symbols · 1 files"]
+    n_bkit_core_engine_install_write[".bkit/core/engine/install/write<br/>48 symbols · 1 files"]
     n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
   end
   subgraph gncustom_telemetry["Telemetry"]
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 2f993f1f2..6abbe7fc1 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -195,3 +195,4 @@
 {"schema":3,"ts":1796078515085,"firstTs":1796078515085,"updates":1,"kind":"knowledge","key":"agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"gemini-4-carbon"},"references":["1129","scripts/gate/bkit-text-ceiling.mjs","scripts/gate/bkit-text-ceiling.json",".bkit/core/engine/audits/repo/agent-text-ceiling.test.ts"],"summary":"agent-text-ceiling.test.ts fails on both net word growth and net word shrinkage in .bkit/core/workflows/*.md and .bkit/core/prompts/*.md during unstaged subagent steps where git add is forbidden","description":"scripts/gate/bkit-text-ceiling.mjs check counts words on disk and requires exact equality with scripts/gate/bkit-text-ceiling.json, whereas lower counts only staged index files (requiring git add) and raise requires interactive terminal owner confirmation.","rootCause":"Subagent steps forbid git add, so an unstaged workflow or prompt edit that adds words fails check above the ceiling and one that removes more words than it adds fails check below the ceiling without a way to run lower.","remediation":"In an unstaged subagent step editing .bkit/core/workflows/*.md or .bkit/core/prompts/*.md, balance added tokens by trimming an equal number of filler words in the edited file, update matching ## Local Instructions lines in .bkit/instructions.md, and verify with pnpm bkit:text:ceiling check."}
 {"schema":3,"ts":1796120084658,"firstTs":1796120084658,"updates":1,"kind":"knowledge","key":"plan-test-first-gt-separator-splits-as-junit-suite-path","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":[".bkit/core/engine/commands/workflow/tests.ts"],"summary":"A TEST FIRST test title containing ' > ' is split as a JUnit suite path by testSpan and false-matches existing tokens","description":"In .bkit/core/engine/commands/workflow/tests.ts, testSpan falls back to name.split(' > ').pop() to extract the leaf of a JUnit 'suite > test' path, then matches that leaf as a whole word across the target test file.","rootCause":"A planned test title containing an inequality such as 'NORMAL_ATTEMPT > 1' splits on ' > ' into leaf '1', which matches any standalone '1' in the target file and classifies a brand-new test as an existing test to edit in place.","remediation":"Avoid literal ' > ' in TEST FIRST test titles (write 'after round 1' or 'greater than 1' instead) unless intentionally naming a JUnit suite hierarchy, and inspect the 'existing' array of 'bkit tests plan-check --json'.","status":"ACTIVE"}
 {"schema":3,"ts":1796207152747,"firstTs":1796207152747,"updates":1,"kind":"knowledge","key":"changed-generated-shell-permission-rows-linger-as-consumer-rows","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"gemini-4-carbon"},"references":[".bkit/core/engine/install/write.ts",".bkit/core/engine/install/modules/opencode.ts",".bkit/core/engine/install/shell-permissions.ts"],"summary":"Changing a hook rule table leaves the old generated Bash(...) and permission.bash rows in an existing .claude/settings.json and .opencode/opencode.json","description":"After SHELL_DENY_TABLE rootGlobs moved from `~*` / `$HOME*` / `${HOME}*` back to delimited globs, `bkit upgrade` added the new rows but kept the six un-delimited rows in bkit's own .claude/settings.json and .opencode/opencode.json, so the over-deny the change fixed stayed in force.","rootCause":"Install merges with the existing file as base: a row the rendered template no longer carries is indistinguishable from a consumer-added row, and only exact values registered in RETIRED_SETTINGS_ENTRIES / RETIRED_OPENCODE_BASH_ENTRIES are pruned.","remediation":"When a released generator output changes, register each dropped row as retired (with a docs/migrations.md row). For rows only an unreleased branch generated, remove them from the dogfood mirrors in the same change and confirm with `bkit check` (0 writes).","status":"ACTIVE"}
+{"schema":3,"ts":1796601328005,"firstTs":1796601328005,"updates":1,"kind":"knowledge","key":"live-host-deny-checks-need-hook-free-config-and-stdin-prompt","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-5"},"references":[".bkit/core/.bkit/providers.md"],"summary":"A live host-deny check proves nothing unless the scratch repo loads no hook, and `claude -p --allowedTools \"Bash\" \"<prompt>\"` swallows the prompt","description":"Checking that Claude Code or OpenCode refuses a hard-deny command on its own needs a scratch repo outside the bkit checkout whose rendered config carries no hook. A copied `.claude/settings.json` still holds the `hooks` key and `.opencode/opencode.json` still holds the `plugin` list, and user-level Claude settings can add hooks. Separately, `--allowedTools` takes a variadic list, so a prompt passed after it is read as a tool name and the run exits with 'Input must be provided either through stdin or as a prompt argument'.","rootCause":"Rendered host config bundles hooks or plugins with the deny rows, and the Claude CLI parses `--allowedTools <tools...>` greedily.","remediation":"In the scratch copy run `jq 'del(.hooks)'` on .claude/settings.json and `jq 'del(.plugin)'` on .opencode/opencode.json, run Claude with `--setting-sources project`, and pipe the prompt on stdin (`echo \"<prompt>\" | claude -p ... --allowedTools \"Bash\" --output-format stream-json --verbose`). Create the bare origin with `git clone --bare` instead of a push, because the bkit guard refuses a push to a default branch even to a local folder.","status":"ACTIVE"}
diff --git a/docs/migrations.md b/docs/migrations.md
index 11c168384..1baf48c0a 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -49,9 +49,9 @@
 | Slop plugin ignores inert skip text | `.bkit/core/engine/install/modules/core.ts` (`migrateSlopTypeSuppression`, `RETIRED_SLOP_PLUGIN_HASH`, called by `runBkitDocs`) | `scripts/slop/bkit-slop-type-suppression.mjs` byte-identical to the shipped v6.0.0 template → replaced with the current template. An edited copy, a non-file or a symlinked path stays with a warning to merge `.bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs` by hand. An absent or current copy stays untouched. Dry run records the same update without writing; `unhashed` keeps the copy consumer-owned. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` (fixture `tests/fixtures/slop-6.0.0/`) |
 | Project docs moved out of managed ownership | `.bkit/core/engine/install/project-docs.ts` (`syncProjectDocs`, `LEGACY_STARTER_DIGEST_HISTORY`), `.bkit/core/engine/install/managed-block.ts` (`stripManagedWrapper`); called by `runInstall` and `runUpgradeCommand` | `docs/{architecture,technology,security,data-schema,testing,deployments,observability,design,noise,setup}.md` carrying the `<!-- bkit:start -->` / `<!-- bkit:end -->` lines and the `bkit:managed` notice → those lines (and one padding blank line each) removed, every other byte kept, CRLF included. Ambiguous wrappers (missing partner, inverted, repeated, inside a code fence) and symlinked or non-file paths are kept and reported. Then `.agents/docs.md` `## Project Documents` gains a row per present default doc whose indexed equivalent row is absent, out of tree or unsafe (an equivalent is the same basename or a Scope naming "Equivalent to docs/x.md"; skipped equivalents are printed); an unreadable index is left byte-for-byte with a warning. Dry run reports the same writeset. | 5.0.0-6.1.x (every released starter, branch-agnostic normalization) | `.bkit/core/engine/install/project-docs.test.ts`; `.bkit/core/engine/install/managed-block.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Responsibility map moved to `docs/areas.md` | `.bkit/core/engine/install/project-docs.ts` (`syncAreaMap`); called by `runCoreModule` and `runUpgradeCommand` | Universal across tracker modes (`github`, `linear`, `jira`, `none`, or declined tracker adoption): an old-only `docs/components.md` moves to `docs/areas.md` only when it is a legacy bkit area map (first heading `# Components` and the purpose line `A purpose-based view of what the repository does`); any other `docs/components.md` stays untouched and unregistered, no link to it is rewritten, and install and upgrade print one `left alone` note naming it. A migrated map keeps authored text and heading/HTML anchors (`# Components` → `# Areas`), a new-only `docs/areas.md` stays byte-for-byte, neither present writes the `.bkit/templates/docs/areas.md` starter and registers its `docs/areas.md` row (a `docs/components.md` left alone because it is not a legacy bkit area map counts as not present), and both present deduplicate identical sections or combine compatible unique sections while keeping conflicting section boundaries or anchor collisions untouched on both files (`outcome: "conflict"`). Current-checkout Markdown links and branch URLs to `docs/components.md` outside code fences rewrite to `docs/areas.md`, while links pinned to any tag or commit of the repository stay untouched. `.agents/docs.md` `## Project Documents` rewrites `docs/components.md` or registers one canonical `docs/areas.md` row. A row in `.agents/docs.md` that bkit cannot parse is reported with a warning naming `.agents/docs.md` and the first unreadable row, only when bkit leaves the index unedited, the index has an unreadable row and no `docs/areas.md` row exists yet. Symlinks, non-regular files, concurrent mid-run edits and partial write failures leave `docs/components.md` intact (`outcome: "unsafe"` or `"incomplete"`), and a failed map, link or index write keeps the target's original bytes. Dry run computes the same report without writing, and completed reruns write nothing. | up to 6.2.x | `.bkit/core/engine/install/project-docs.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
-| Retired settings entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | `mcp__claude_ai_Linear__*` in `permissions.allow` of `.claude/settings.json` → removed; shipped `v3.0.0` through `v5.4.0`, dropped in `v5.5.0` (`f57bc5942`). The ten Linear connector tool grants `mcp__claude_ai_Linear__list_teams`, `mcp__claude_ai_Linear__list_projects`, `mcp__claude_ai_Linear__list_issues`, `mcp__claude_ai_Linear__list_issue_labels`, `mcp__claude_ai_Linear__list_issue_statuses`, `mcp__claude_ai_Linear__get_issue`, `mcp__claude_ai_Linear__get_issue_status`, `mcp__claude_ai_Linear__save_issue`, `mcp__claude_ai_Linear__list_comments`, `mcp__claude_ai_Linear__save_comment` → removed the same way; `get_issue`, `list_issues`, `save_issue`, `list_comments`, `save_comment` shipped from `v0.4.0`, the other five from `v2.0.5`, all last in `v2.2.3`. `Bash(git push --force-with-lease:*)` in `permissions.allow` of `.claude/settings.json` → removed the same way; shipped from `v4.12.0` through `v6.2.0`, dropped in `v6.3.0` (a lease push is a hard deny, and Claude evaluates deny before allow). An exact match is removed even when a person added it, and the install / upgrade output names each removed entry so it can be added back: in that person's `.claude/settings.local.json`, or, for the whole team, by listing `Linear` in the `mcp-servers` block of `.agents/context.md`; bkit then derives `mcp__claude_ai_Linear__*` for Claude, which pre-approves every Linear connector tool, reads and writes (`.bkit/providers.md` § MCP servers). A removed grant that `mcp__claude_ai_Linear__*`, derived from that block, covers is named as covered by it. When the file already holds the whole template, key and entry order stay as they are. An entry that only starts like a retired one (for example `mcp__claude_ai_Linear__my_own_tool`) is kept, and only `bkit upgrade` warns about it, once per run; `bkit check` names a retired entry still held (`retired-settings-entry`). A value that `resolveClaudeDerivedAllows` derives (a `Linear` row in the `mcp-servers` block) is kept and not reported. Arbitrary caller lists may retire `permissions.allow` entries only; superseded `permissions.deny` or `permissions.ask` rows must be registered in `RETIRED_SETTINGS_ENTRIES`. Add one list line and one row here per later retired entry. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`, `writeTier2JsonContained`, list-versus-migrations test); `.bkit/core/engine/install/modules/claude.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Retired settings entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | `mcp__claude_ai_Linear__*` in `permissions.allow` of `.claude/settings.json` → removed; shipped `v3.0.0` through `v5.4.0`, dropped in `v5.5.0` (`f57bc5942`). The ten Linear connector tool grants `mcp__claude_ai_Linear__list_teams`, `mcp__claude_ai_Linear__list_projects`, `mcp__claude_ai_Linear__list_issues`, `mcp__claude_ai_Linear__list_issue_labels`, `mcp__claude_ai_Linear__list_issue_statuses`, `mcp__claude_ai_Linear__get_issue`, `mcp__claude_ai_Linear__get_issue_status`, `mcp__claude_ai_Linear__save_issue`, `mcp__claude_ai_Linear__list_comments`, `mcp__claude_ai_Linear__save_comment` → removed the same way; `get_issue`, `list_issues`, `save_issue`, `list_comments`, `save_comment` shipped from `v0.4.0`, the other five from `v2.0.5`, all last in `v2.2.3`. `Bash(git push --force-with-lease:*)` in `permissions.allow` of `.claude/settings.json` → removed the same way; shipped from `v4.12.0` through `v6.2.0`, dropped in `v6.3.0` (a lease push is a hard deny, and Claude evaluates deny before allow). The eight root-delete rows `Bash(rm -rf /*)`, `Bash(rm -rf ~/*)`, `Bash(rm -rf $HOME/*)`, `Bash(rm -rf ${HOME}/*)`, `Bash(rm -fr /*)`, `Bash(rm -fr ~/*)`, `Bash(rm -fr $HOME/*)` and `Bash(rm -fr ${HOME}/*)` in `permissions.deny` of `.claude/settings.json` → removed the same way; shipped in `v6.2.0`, dropped in `v6.3.0`, because Claude reads `*` as any text, so they denied a temp-folder delete the hook allows. The bare root rows (`Bash(rm -rf /)`, `Bash(rm -rf ~/)` and the rest) are still generated and stay. An exact match is removed even when a person added it, and the install / upgrade output names each removed entry so it can be added back: in that person's `.claude/settings.local.json`, or, for the whole team, by listing `Linear` in the `mcp-servers` block of `.agents/context.md`; bkit then derives `mcp__claude_ai_Linear__*` for Claude, which pre-approves every Linear connector tool, reads and writes (`.bkit/providers.md` § MCP servers). A removed grant that `mcp__claude_ai_Linear__*`, derived from that block, covers is named as covered by it. When the file already holds the whole template, key and entry order stay as they are. An entry that only starts like a retired one (for example `mcp__claude_ai_Linear__my_own_tool`) is kept, and only `bkit upgrade` warns about it, once per run; `bkit check` names a retired entry still held (`retired-settings-entry`). A value that `resolveClaudeDerivedAllows` derives (a `Linear` row in the `mcp-servers` block) is kept and not reported. Arbitrary caller lists may retire `permissions.allow` entries only; superseded `permissions.deny` or `permissions.ask` rows must be registered in `RETIRED_SETTINGS_ENTRIES`. Add one list line and one row here per later retired entry. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`, `writeTier2JsonContained`, list-versus-migrations test); `.bkit/core/engine/install/modules/claude.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired v6.2.0 shipped Claude asks removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `pruneRetiredSettingsEntries`) | The 41 `permissions.ask` rows `v6.2.0` shipped in `.claude/settings.json` → removed by exact match: `Bash(sudo:*)`, `Bash(doas:*)`, `Bash(brew install:*)`, `Bash(pnpm publish:*)`, `Bash(npm publish:*)`, `Bash(bun publish:*)`, `Bash(git reset --hard:*)`, `Bash(git clean -fd:*)`, `Bash(git clean -fdx:*)`, `Bash(git filter-branch:*)`, `Bash(git checkout -- .:*)`, `Bash(git restore .:*)`, `Bash(git stash drop:*)`, `Bash(git stash clear:*)`, `Bash(git rebase -i:*)`, `Bash(gh repo delete:*)`, `Bash(gh pr close:*)`, `Bash(gh release delete:*)`, `Bash(git reset *--hard*)`, `Bash(git -* reset *--hard*)`, `Bash(git clean -*f*)`, `Bash(git checkout *.)`, `Bash(git checkout * . *)`, `Bash(git restore *.)`, `Bash(git restore * . *)`, `Bash(git rebase * -i)`, `Bash(git rebase * -i *)`, `Bash(git rebase *--interactive*)`, `Bash(git * --no-verify)`, `Bash(git * --no-verify *)`, `Bash(git commit -n*)`, `Bash(git commit * -n)`, `Bash(git commit * -n *)`, `Bash(*bkit*tests jump*)`, `Bash(*cli.js tests jump*)`, `Bash(*cli.ts tests jump*)`, `Read(./.env)`, `Read(./.env.*)`, `Read(./**/.env)`, `Read(./**/.env.*)`, `Read(./.bkit/.env)`. Shipped through `v6.2.0`, dropped in `v6.3.0`: the shipped permission files carry no ask rule, and the shell guard refuses the commands once or denies them. A person's own ask rows stay. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
-| Retired OpenCode permission asks removed | `.bkit/core/engine/install/write.ts` (`RETIRED_OPENCODE_BASH_ENTRIES`, `RETIRED_OPENCODE_PERMISSION_ENTRIES`); `.bkit/core/engine/install/modules/opencode.ts` (`reconcileOpencodeJson`) | An exact `"ask"` key listed in `RETIRED_OPENCODE_BASH_ENTRIES` in `permission.bash`, or in `RETIRED_OPENCODE_PERMISSION_ENTRIES` in `permission.read` (`*.env`, `*.env.*`) and `permission.webfetch` (`*`), of `.opencode/opencode.json` → removed before `deepMergeJson` unless the rendered template still ships the key; the template now ships `permission.webfetch` as `"allow"`. A `permission` map for a key the template ships as a plain string (`webfetch`) is kept only when it holds a row whose value is not `"allow"`; a map of `"allow"` rows, such as the `*<host>*` rows `v6.1.0` to `v6.2.0` wrote, is replaced by the shipped string. The `"ask"` keys cover the `curl *` / `wget *` rows and every generated shell ask through `v6.2.0`; the twelve `rm -rf` / `rm -fr` home-root deny keys and every other `"deny"` key are still generated from `SHELL_DENY_TABLE`, so install and upgrade keep them. Consumer-owned keys and any key with another effect stay untouched. Add one list line and one release range here per later retired key. | up to 6.2.0 | `.bkit/core/engine/install/modules/opencode.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Retired OpenCode permission asks removed | `.bkit/core/engine/install/write.ts` (`RETIRED_OPENCODE_BASH_ENTRIES`, `RETIRED_OPENCODE_PERMISSION_ENTRIES`); `.bkit/core/engine/install/modules/opencode.ts` (`reconcileOpencodeJson`) | An exact `"ask"` key listed in `RETIRED_OPENCODE_BASH_ENTRIES` in `permission.bash`, or in `RETIRED_OPENCODE_PERMISSION_ENTRIES` in `permission.read` (`*.env`, `*.env.*`) and `permission.webfetch` (`*`), of `.opencode/opencode.json` → removed before `deepMergeJson` unless the rendered template still ships the key; the template now ships `permission.webfetch` as `"allow"`. A `permission` map for a key the template ships as a plain string (`webfetch`) is kept only when it holds a row whose value is not `"allow"`; a map of `"allow"` rows, such as the `*<host>*` rows `v6.1.0` to `v6.2.0` wrote, is replaced by the shipped string. The `"ask"` keys cover the `curl *` / `wget *` rows and every generated shell ask through `v6.2.0`. The `"deny"` keys `rm -rf /*`, `rm -rf ~/*`, `rm -rf $HOME/*`, `rm -rf ${HOME}/*`, `rm -fr /*`, `rm -fr ~/*`, `rm -fr $HOME/*`, `rm -fr ${HOME}/*` and `chmod -R 777 /*`, shipped in `v6.2.0` and dropped in `v6.3.0`, are removed the same way, because OpenCode reads `*` as any text, so they denied a temp-folder delete or `chmod` the hook allows. The bare root keys (`rm -rf /`, `rm -rf ~/`, `chmod -R 777 /` and the rest) and every other `"deny"` key are still generated from `SHELL_DENY_TABLE`, so install and upgrade keep them. Consumer-owned keys and any key with another effect stay untouched. Add one list line and one release range here per later retired key. | up to 6.2.0 | `.bkit/core/engine/install/modules/opencode.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 
 ## Detect-only guards
 
