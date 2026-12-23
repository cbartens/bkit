diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index fa3be9415..4dc1538de 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -2948,7 +2948,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -3227,11 +3227,15 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
+      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
       return (
         flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          const head =
+            rule.programs.includes(base) ||
+            rule.cliScripts.includes(base) ||
+            (c.dyn || []).includes(w);
           return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
         })
       );
@@ -4040,7 +4044,10 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the owner-answer row on a host that can prompt, in every
+ *                                   mode, a hard deny in a managed run elsewhere and no verdict
+ *                                   outside one;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -4087,7 +4094,7 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
+  if (ownerApply && guard.mode === "managed" && !PROMPTING_HOSTS.includes(host)) {
     return hardVerdict({
       id: ownerApply.id,
       what: ownerApply.what,
@@ -4163,6 +4170,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && PROMPTING_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 8e365da7c..bb91632e9 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -314,7 +314,8 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE` (no `ask` rows); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule` | Claude Code: hook plus eight generated `permissions.ask` rows (`Bash(*decisions apply --by=owner)` and the other shapes), which also match a path or `"$B"` program word. OpenCode: hook plus the same eight globs as `"ask"` in `permission.bash`, written after the deny globs. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
@@ -335,6 +336,19 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | OpenCode 2.1.4 | Proven with `opencode run --standalone --auto -m opencode/big-pickle` started in the scratch consumer with the process directory and `$PWD` both set to it: the first call is refused with the reason and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | Proven with the same `opencode run` command in the scratch consumer (process directory and `$PWD` both set to it, probe prompt passed from a file) for `gh pr merge 12 --squash`: OpenCode shows no prompt, and the first call fails with `Blocked by bkit OpenCode guardrails: gh pr merge. NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat. Rule gh-pr-merge: repeating the call does not run it.` | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules) |
 | Antigravity (`agy` 1.5.19) | Not proven: `RESOURCE_EXHAUSTED (code 429): Individual quota reached` | Not proven; Antigravity stays out of `PROMPTING_HOSTS` | `~/.gemini/config/config.json`, key `userSettings.permissionPreset` (value `AGENT_PERMISSION_PRESET_TURBO` on the checked machine) |
 
+**Owner-answer verification record (managed-run settings from § Smooth managed runs):** a host leaves `bkit decisions apply --by=owner` to its own permission row in a bkit-manage run (verdict `host rule`) only when every listed setting prompted or refused the call. A host that ran the call silently under any setting, or could not be run, keeps the guard's refusal, so a bkit-manage run there is answered from a terminal. Codex and OpenCode were checked in a scratch consumer outside the repo, installed with the generated rows, against a throwaway decision file.
+
+<!-- prettier-ignore -->
+| Host | Settings checked | Result | Guard verdict in a managed run |
+| --- | --- | --- | --- |
+| Claude Code | Claude desktop in `auto`, `Accept edits` and `Bypass permissions`, manager chat and a worker chat after a relayed answer (14 and 18 December 2026); a worker chat over Remote Control from the phone is not yet run | `prompted` | `ask` |
+| Codex 0.179.0 | Not run: `codex exec` in the scratch consumer reports that untrusted project-local configuration is disabled, so `.codex/rules/bkit.rules` and the hooks do not load; trusting the folder (`codex exec --trust`) writes the owner's user-level `~/.codex/config.toml`, which the check does not change. The generated rules parse in `codex execpolicy check`, which returns the prompt decision for `bkit decisions apply --by=owner` and `--by owner` | `not run` | `refuse` |
+| Cursor | Not run: no Cursor CLI was available on the checked machine; the hook prompts in every mode | `not run` | `ask` |
+| OpenCode 2.1.4 | `opencode run --standalone --auto -m opencode/big-pickle` with the generated `permission.bash` ask globs: the call ran twice with no prompt and no refusal (the throwaway file then stopped it for its own reason) | `ran silently` | `refuse` |
+| Antigravity | Not run: the host has no prompt for a hook to use | `not run` | `refuse` |
+
+**`"$B"` and path forms of an owner answer:** the guard reads a program word it cannot resolve (`"$B"`, `"${BKIT}"`, `"$(which bkit)"`) as bkit, so every host's hook gives the variable form the same verdict as `bkit decisions apply --by=owner`. The Claude Code ask rows and the OpenCode ask globs start with `*`, so they match it too. A Codex `prefix_rule` matches from the first word, so on Codex the variable or path form gets no prompt from the rule; outside a managed run the call runs there.
+
 ---
 
 ## Hooks
@@ -384,7 +398,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 
 Per host, outside the parts:
 
-- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
+- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
 - Codex: the `apply_patch` envelope parser, with the refused-once tier held once and the production tier denied every call.
 - Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
@@ -396,7 +410,7 @@ Per host, outside the parts:
 
 - Checked in this repo, by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` on the rendered hooks:
   - All five installed hooks give matching deny, refused-once and `allow` verdicts across the shared `deny`, refuse-once and `secret` command tables, wrapped commands (`env -u FOO git reset --hard`, `cat .env`) included. The test labels a refused-once call `ask` because the host holds it before the identical retry runs.
-  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat, then exits 0, so stdout JSON is the active gate.
+  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode, then exits 0, so stdout JSON is the active gate.
   - The OpenCode plugin throws every time on `deny` and production, holds once per `(sessionID, workdir, command)` on refuse-once and `secret` commands while allowing the identical retry, omits GateGuard checklists and `KNOWN_WRITERS`, and fails open on malformed payloads.
 - Verified live on OpenCode 2.1.4 (`opencode debug config` and `opencode --standalone --auto --prompt` against a local mock OpenAI-compatible server in an isolated scratch directory):
   - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block.
@@ -577,7 +591,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once; `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the eight owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index 402b2d531..92065dfa4 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -1722,6 +1722,182 @@ it("production — Codex, OpenCode and Antigravity deny with the advice to use a
   }
 });
 
+// `bkit decisions apply --by=owner`: the owner answers through the host's own Allow prompt.
+// Claude Code and Cursor ask in every context; Codex, OpenCode and Antigravity run it outside
+// a managed run and refuse it inside one, unless the managed-run owner-ask verification
+// record in `.bkit/core/.bkit/providers.md` § Guardrails gives the host the verdict
+// `host rule`. The record is a table in that section whose header has a `Result` and a
+// managed-run `verdict` column, with one row per host (first cell: `Claude Code`, `Codex`,
+// `Cursor`, `OpenCode` or `Antigravity`), the result in backticks (`prompted`, `refused`,
+// `ran silently` or `not run`) and the guard's managed-run verdict in backticks (`ask`,
+// `host rule` or `refuse`).
+const OWNER_APPLY = "bkit decisions apply --by=owner";
+const OWNER_APPLY_SPACE = "bkit decisions apply --file=d.md --by owner --answer=Q1=A";
+const OWNER_APPLY_VARIABLE = [
+  '"$B" decisions apply --by=owner',
+  '"${BKIT}" decisions apply --by=owner',
+];
+const OWNER_ASK_HOSTS: [string, MatrixHost][] = [
+  ["Claude Code", "claude"],
+  ["Codex", "codex"],
+  ["Cursor", "cursor"],
+  ["OpenCode", "opencode"],
+  ["Antigravity", "antigravity"],
+];
+const OWNER_ASK_RESULTS = ["prompted", "refused", "ran silently", "not run"];
+const OWNER_ASK_VERDICTS = ["ask", "host rule", "refuse"];
+/** The hook decision each record verdict stands for: `host rule` leaves the call to the host's own row. */
+const OWNER_ASK_DECISION: Record<string, string> = {
+  ask: "ask",
+  refuse: "deny",
+  "host rule": "allow",
+};
+
+type OwnerAskRow = { result: string | undefined; verdict: string | undefined };
+
+/** The managed-run owner-ask verification record in providers.md § Guardrails, by host. */
+function ownerAskRecord(): Partial<Record<MatrixHost, OwnerAskRow>> {
+  const doc = fs.readFileSync(path.resolve(".bkit/core/.bkit/providers.md"), "utf-8");
+  const start = doc.indexOf("\n## Guardrails\n");
+  if (start < 0) return {};
+  const end = doc.indexOf("\n## ", start + 1);
+  const lines = doc.slice(start, end < 0 ? undefined : end).split("\n");
+  const header = lines.findIndex(
+    (line) => line.startsWith("|") && /\bresult\b/i.test(line) && /verdict/i.test(line),
+  );
+  if (header < 0) return {};
+  const record: Partial<Record<MatrixHost, OwnerAskRow>> = {};
+  for (const line of lines.slice(header + 1)) {
+    if (!line.startsWith("|")) break;
+    const first = line.split("|")[1]?.trim() ?? "";
+    const host = OWNER_ASK_HOSTS.find(([name]) => first.startsWith(name))?.[1];
+    if (!host) continue;
+    record[host] = {
+      result: OWNER_ASK_RESULTS.find((r) => line.includes(`\`${r}\``)),
+      verdict: OWNER_ASK_VERDICTS.find((v) => line.includes(`\`${v}\``)),
+    };
+  }
+  return record;
+}
+
+/** One host's decision for `command` run in `repo`, with a fresh hold-once store: `deny`, `ask` or `allow`. */
+async function ownerApplyDecision(
+  host: MatrixHost,
+  repo: string,
+  command: string,
+): Promise<string> {
+  const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-state-"));
+  const savedTmpdir = process.env.TMPDIR;
+  try {
+    if (host !== "opencode") {
+      const { decision, raw } = hostCall(host, repo, state)(command);
+      return decision === "deny" && raw.includes(RETRY_MARKER) ? "refuse-once" : decision;
+    }
+    process.env.TMPDIR = state;
+    const { v1, v2 } = await opencodeHooks();
+    const session = `gr-parity-oc-owner-${process.pid}-${Math.random().toString(36).slice(2)}`;
+    const a = await settle(() =>
+      v2({ tool: "shell", sessionID: `${session}-v2`, id: "c", input: { command, workdir: repo } }),
+    );
+    const b = await settle(() =>
+      v1(
+        { tool: "bash", sessionID: `${session}-v1`, callID: "c" },
+        { args: { command, workdir: repo } },
+      ),
+    );
+    expect(b.verdict, `OpenCode 1.x and 2.0 differ on ${command}`).toBe(a.verdict);
+    return a.verdict === "deny" && (a.reason ?? "").includes(RETRY_MARKER)
+      ? "refuse-once"
+      : a.verdict;
+  } finally {
+    restoreTmpdir(savedTmpdir);
+    fs.rmSync(state, { recursive: true, force: true });
+  }
+}
+
+/** The managed-run verdict a Codex or OpenCode verification result allows: only a prompt or a refusal lifts the guard's refusal. */
+function verdictForResult(result: string | undefined): string {
+  return result === "prompted" || result === "refused" ? "host rule" : "refuse";
+}
+
+/** The decision `decisions apply --by=owner` should get on `host` in `mode`. */
+function expectedOwnerApply(host: MatrixHost, mode: GuardContextName): string {
+  if (host === "claude" || host === "cursor") return "ask";
+  if (mode !== "managed") return "allow";
+  return ownerAskRecord()[host]?.verdict === "host rule" ? "allow" : "deny";
+}
+
+it(
+  "the variable form of decisions apply --by=owner gets the same verdict on all five hosts",
+  async () => {
+    for (const mode of ["chat", "workflow", "managed"] as GuardContextName[]) {
+      const repo = contextRepo(mode);
+      for (const [, host] of OWNER_ASK_HOSTS) {
+        const literal = await ownerApplyDecision(host, repo, OWNER_APPLY);
+        for (const command of OWNER_APPLY_VARIABLE) {
+          const variable = await ownerApplyDecision(host, repo, command);
+          expect({ mode, host, command, decision: variable }).toEqual({
+            mode,
+            host,
+            command,
+            decision: expectedOwnerApply(host, mode),
+          });
+          expect({ mode, host, command, decision: variable }).toEqual({
+            mode,
+            host,
+            command,
+            decision: literal,
+          });
+        }
+      }
+    }
+  },
+  localLimit(240_000),
+);
+
+it(
+  "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md",
+  async () => {
+    const record = ownerAskRecord();
+    // one row per host, each with a result and a guard verdict
+    expect(Object.keys(record).sort()).toEqual(OWNER_ASK_HOSTS.map(([, host]) => host).sort());
+    for (const [, host] of OWNER_ASK_HOSTS) {
+      expect({ host, result: record[host]?.result }).toEqual({
+        host,
+        result: expect.any(String),
+      });
+      expect({ host, verdict: record[host]?.verdict }).toEqual({
+        host,
+        verdict: expect.any(String),
+      });
+    }
+    // Claude Code and Cursor prompt through the guard; Antigravity cannot prompt
+    expect(record.claude?.verdict).toBe("ask");
+    expect(record.cursor?.verdict).toBe("ask");
+    expect(record.antigravity?.verdict).toBe("refuse");
+    // Codex and OpenCode leave the call to their own row only after they prompted or refused
+    for (const host of ["codex", "opencode"] as MatrixHost[]) {
+      expect({ host, result: record[host]?.result, verdict: record[host]?.verdict }).toEqual({
+        host,
+        result: record[host]?.result,
+        verdict: verdictForResult(record[host]?.result),
+      });
+    }
+    // the guard's real managed-run verdict matches the record on every host
+    const repo = contextRepo("managed");
+    for (const [, host] of OWNER_ASK_HOSTS) {
+      for (const command of [OWNER_APPLY, OWNER_APPLY_SPACE]) {
+        expect({ host, command, decision: await ownerApplyDecision(host, repo, command) }).toEqual({
+          host,
+          command,
+          decision: OWNER_ASK_DECISION[String(record[host]?.verdict)],
+        });
+      }
+    }
+  },
+  localLimit(240_000),
+);
+
 // ---------------------------------------------------------------------------
 // Tier matrix: every command of each tests/fixtures/guard-tiers/*.json file, on all five
 // hosts, in a feature worktree and the main checkout, with the work clean or at risk, in a
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
index b6be85b78..80c31c0b1 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
@@ -575,11 +575,22 @@ it("main checkout › a branch switch, stash push and plain reset, restore and c
   }
 });
 
-it("context › decisions apply --by=owner is a hard deny in a managed run only", () => {
+it("decisions apply --by=owner asks in a managed run on Claude", () => {
   const command = "bkit decisions apply --by=owner";
   expect(verdictAt(worktree, command)?.tier).not.toBe("deny");
   writeActiveMarker();
-  expect(verdictAt(worktree, command)).toMatchObject({ tier: "deny", table: "hard" });
+  const { guardContext } = loadParts();
+  expect(guardContext(ctxFor(worktree)).mode).toBe("managed");
+  const managed = verdictAt(worktree, command);
+  expect(managed).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
+  // an ask carries no hard-deny table and no "NEVER apply a decision as the owner" fix
+  expect(managed).not.toHaveProperty("table");
+  expect(managed).not.toHaveProperty("fix");
+  // the same call through a shell variable gets the same managed-run verdict
+  expect(verdictAt(worktree, '"$B" decisions apply --by=owner')).toMatchObject({
+    tier: "ask",
+    id: "decisions-apply-owner",
+  });
 });
 
 /** A fixture probe with `{worktree}` and `{main}` replaced by the temp checkouts' paths. */
@@ -1114,7 +1125,7 @@ it("lost work › fixture rows for --theirs/--ours split on the unmerged state o
   }
 });
 
-it("context › decisions apply --by owner in the space form is a hard deny in a managed run", () => {
+it("context › decisions apply --by owner in the space form asks in a managed run on Claude", () => {
   const commands = [
     "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
     'bkit decisions apply --file=d.md --by "$WHO" --answer=Q1=A',
@@ -1129,7 +1140,7 @@ it("context › decisions apply --by owner in the space form is a hard deny in a
   for (const command of commands) {
     expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
       command,
-      verdict: { tier: "deny", table: "hard" },
+      verdict: { tier: "ask", id: "decisions-apply-owner" },
     });
   }
   // a worker value is not the owner
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index c9a698d3d..8e4ca6761 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -1363,3 +1363,128 @@ it("shell-lex reads $'...' as one quoted word and does not decode its escapes",
   expect(escaped).toHaveLength(2);
   expect(escaped[1]).toEqual(["git", "push", "--force"]);
 });
+
+// `bkit decisions apply --by=owner`: the owner answers through the host's own Allow prompt.
+// Claude Code and Cursor ask in every mode; Codex, OpenCode and Antigravity are allowed
+// outside a managed run and refused inside one, unless the managed-run owner-ask
+// verification record in `.bkit/core/.bkit/providers.md` § Guardrails gives that host the
+// verdict `host rule` (its own permission row decides, so the guard says nothing).
+const OWNER_APPLY_LITERAL = "bkit decisions apply --by=owner";
+const OWNER_APPLY_FORMS = [
+  OWNER_APPLY_LITERAL,
+  "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
+  "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "node dist/cli.js decisions apply --by=owner --file=d.md --answer=Q1=A",
+];
+const OWNER_APPLY_VARIABLE_FORMS = [
+  '"$B" decisions apply --by=owner',
+  '"${BKIT}" decisions apply --by=owner --file=d.md --answer=Q1=A',
+  '"$(which bkit)" decisions apply --by owner --file=d.md --answer=Q1=A',
+];
+const OWNER_ASK_HOST_NAMES: Record<string, string> = {
+  "Claude Code": "claude",
+  Codex: "codex",
+  Cursor: "cursor",
+  OpenCode: "opencode",
+  Antigravity: "antigravity",
+};
+
+/** Hosts whose managed-run owner-ask record in providers.md § Guardrails says `host rule`. */
+function ownerAskHostRuleHosts(): Set<string> {
+  const doc = fs.readFileSync(path.resolve(".bkit/core/.bkit/providers.md"), "utf-8");
+  const start = doc.indexOf("\n## Guardrails\n");
+  const end = doc.indexOf("\n## ", start + 1);
+  const section = start < 0 ? "" : doc.slice(start, end < 0 ? undefined : end);
+  const hosts = new Set<string>();
+  for (const line of section.split("\n")) {
+    if (!line.startsWith("|") || !line.includes("`host rule`")) continue;
+    const first = line.split("|")[1]?.trim() ?? "";
+    const name = Object.keys(OWNER_ASK_HOST_NAMES).find((n) => first.startsWith(n));
+    if (name) hosts.add(OWNER_ASK_HOST_NAMES[name] as string);
+  }
+  return hosts;
+}
+
+/** The tier and table `decisions apply --by=owner` should get on `host` in `mode`. */
+function expectedOwnerApply(host: string, mode: GuardMode, hostRule: Set<string>) {
+  if (PROMPTING.includes(host)) return { tier: "ask", table: undefined };
+  if (mode !== "managed" || hostRule.has(host)) return { tier: null, table: undefined };
+  return { tier: "deny", table: "hard" };
+}
+
+it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity", () => {
+  const hostRule = ownerAskHostRuleHosts();
+  // Antigravity cannot prompt, so no verification lifts its refusal.
+  expect(hostRule.has("antigravity")).toBe(false);
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      const expected = expectedOwnerApply(host, mode, hostRule);
+      expect(productionTiers(OWNER_APPLY_FORMS, host, mode), `${host} in ${mode}`).toEqual(
+        OWNER_APPLY_FORMS.map((command) => ({ command, ...expected })),
+      );
+    }
+  }
+  // the managed-run ask on Claude names the owner-apply row
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(tmp, "managed"))).toMatchObject({
+    tier: "ask",
+    id: "decisions-apply-owner",
+  });
+  // another --by value is not the owner and stays allowed everywhere
+  const worker = "bkit decisions apply --file=d.md --by=worker --answer=Q1=A";
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      expect({ host, mode, rows: productionTiers([worker], host, mode) }).toEqual({
+        host,
+        mode,
+        rows: [{ command: worker, tier: null, table: undefined }],
+      });
+    }
+  }
+});
+
+it('"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner', () => {
+  const hostRule = ownerAskHostRuleHosts();
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      const expected = expectedOwnerApply(host, mode, hostRule);
+      const [want] = productionTiers([OWNER_APPLY_LITERAL], host, mode);
+      for (const row of productionTiers(OWNER_APPLY_VARIABLE_FORMS, host, mode)) {
+        expect({ host, mode, command: row.command, tier: row.tier, table: row.table }).toEqual({
+          host,
+          mode,
+          command: row.command,
+          ...expected,
+        });
+        expect({ host, mode, command: row.command, tier: row.tier, table: row.table }).toEqual({
+          host,
+          mode,
+          command: row.command,
+          tier: want?.tier,
+          table: want?.table,
+        });
+      }
+    }
+  }
+  // a variable program word without `decisions apply --by=owner` is not caught
+  const uncaught = [
+    '"$B" decisions apply --by=worker --file=d.md --answer=Q1=A',
+    '"$B" decisions list --by=owner',
+    '"$B" status --by=owner',
+    '"$B" decisions apply --file=d.md --answer=Q1=A',
+  ];
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      for (const row of productionTiers(uncaught, host, mode)) {
+        expect({ host, mode, command: row.command, tier: row.tier }).toEqual({
+          host,
+          mode,
+          command: row.command,
+          tier: null,
+        });
+      }
+    }
+  }
+});
diff --git a/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts b/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts
index 69f739589..790b38423 100644
--- a/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts
+++ b/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts
@@ -4,6 +4,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { describe, expect, it } from "vitest";
+import { buildClaudeShellPermissions } from "../../install/shell-permissions";
 
 // A content-scoped `ask` rule such as `Bash(curl:*)` forces a prompt in every permission
 // mode, and a cloud session cannot answer one, so every `context=web` context-fetch block
@@ -22,7 +23,9 @@ describe("shipped settings carry no curl/wget ask rule", () => {
     const doc = JSON.parse(
       fs.readFileSync(path.join(pkgRoot, ".claude/settings.json"), "utf-8"),
     ) as { permissions: { ask?: string[]; deny: string[] } };
-    expect(doc.permissions.ask).toBeUndefined();
+    const ownerAnswerAsk = buildClaudeShellPermissions().ask;
+    expect(ownerAnswerAsk).toHaveLength(8);
+    expect(doc.permissions.ask).toEqual(ownerAnswerAsk);
     expect(doc.permissions.deny).toContain("Bash(sudo:*)");
   });
 
diff --git a/.bkit/core/engine/checks/before/files.integration.test.ts b/.bkit/core/engine/checks/before/files.integration.test.ts
index cae0c0a40..8568f0718 100644
--- a/.bkit/core/engine/checks/before/files.integration.test.ts
+++ b/.bkit/core/engine/checks/before/files.integration.test.ts
@@ -10,6 +10,7 @@ import type { ModuleContext } from "../../install/modules/index";
 import { applyTokens } from "../../install/placeholders";
 import { detectTier2JsonDrift, detectTier2TextDrift } from "./files";
 import { findTemplateSource } from "../../shared/package-roots";
+import { renderClaudeSettingsJson } from "../../install/shell-permissions";
 
 // ---------------------------------------------------------------------------
 // Helpers
@@ -101,6 +102,49 @@ describe("detectTier2JsonDrift advisory", () => {
     expect(result!.id).toBe("tier2-json-drift");
     expect(result!.severity).toBe("advisory");
   });
+
+  it("detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json", () => {
+    const relPath = ".claude/settings.json";
+    const rendered = JSON.parse(
+      renderClaudeSettingsJson(fs.readFileSync(findTemplateSource(relPath)!, "utf-8")),
+    ) as { permissions: { ask?: string[] } & Record<string, unknown> } & Record<string, unknown>;
+    const askRows = [rendered.permissions.ask]
+      .flat()
+      .filter((row): row is string => typeof row === "string");
+    const ownerRows = askRows.filter((row) => row.includes("decisions apply"));
+    expect(ownerRows).toEqual(
+      expect.arrayContaining([
+        "Bash(*decisions apply --by=owner)",
+        "Bash(*decisions apply * --by owner *)",
+      ]),
+    );
+    fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
+    const writeConsumer = (ask: string[] | undefined) =>
+      fs.writeFileSync(
+        path.join(tmpDir, relPath),
+        JSON.stringify({ ...rendered, permissions: { ...rendered.permissions, ask } }, null, 2),
+        "utf-8",
+      );
+
+    // the full render, and the render plus a consumer's own ask row, carry no drift
+    writeConsumer(askRows);
+    expect(detectTier2JsonDrift(tmpDir, relPath)).toBeNull();
+    writeConsumer([...askRows, "WebFetch(domain:example.com)"]);
+    expect(detectTier2JsonDrift(tmpDir, relPath)).toBeNull();
+
+    // one --by=owner ask row dropped
+    writeConsumer(askRows.filter((row) => row !== ownerRows[0]));
+    const oneMissing = detectTier2JsonDrift(tmpDir, relPath);
+    expect(oneMissing?.id).toBe("tier2-json-drift");
+    expect(oneMissing?.severity).toBe("advisory");
+    expect(oneMissing?.detect).toContain("permissions.ask");
+
+    // the whole ask list gone
+    writeConsumer(undefined);
+    const allMissing = detectTier2JsonDrift(tmpDir, relPath);
+    expect(allMissing?.id).toBe("tier2-json-drift");
+    expect(allMissing?.detect).toContain("permissions.ask");
+  });
 });
 
 describe("tier2-json-drift advisory on managed JSON, never on a template", () => {
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index 9ab1e546f..ea641b1f1 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -8,6 +8,7 @@ import { afterEach, beforeEach, describe, expect, it } from "vitest";
 import { runUpgrade, updateCanonicalHashesAfterUpgrade, type UpgradeCandidate } from "./upgrade";
 import { listFilesRecursive, remapTemplateDest } from "../../install/template-copies";
 import { listStampedFiles } from "../../install/modules/index";
+import { buildClaudeShellPermissions } from "../../install/shell-permissions";
 import { readInstallingVersion } from "../../shared/package-json";
 import { getTemplatesRoot } from "../../shared/package-roots";
 import { PACKAGE_RUNNER } from "../../shared/package-manager";
@@ -3688,7 +3689,7 @@ describe("#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claud
     expect(claudeAfter.permissions.deny).toContain("Bash(my-custom-tool *)");
     expect(generatedBashEntries(claudeAfter.permissions.deny).length).toBeGreaterThan(0);
     const asksAfter = listRows(claudeAfter.permissions.ask);
-    expect(generatedBashEntries(asksAfter)).toEqual([]);
+    expect(generatedBashEntries(asksAfter)).toEqual(buildClaudeShellPermissions().ask);
     expect(asksAfter).not.toContain("Read(./.env)");
     expect(asksAfter).toContain("Bash(my-custom-tool *)");
 
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 5db0424b5..38573bafc 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -28,7 +28,11 @@ import { NETWORK_ALLOWLIST_RELPATH, writeNetworkAllowlist } from "../network-all
 import { enrichClaudeSettingsAllows, runClaudeModule } from "./claude";
 import { requireTsx } from "../../../../../vitest.tsx-bin";
 import { localLimit } from "../../../../../vitest.timeout-budget";
-import { buildCodexRules } from "../shell-permissions";
+import {
+  buildCodexRules,
+  evaluateCodexShellVerdict,
+  verifyShellPermissionParity,
+} from "../shell-permissions";
 
 // ---------------------------------------------------------------------------
 // Helpers
@@ -987,6 +991,123 @@ describe("permissions-parity", () => {
     expect(renderedShellGateMismatches()).toEqual([]);
   });
 
+  /** The Claude hook's decision for one command in a fresh session; silence is allow. */
+  function claudeHookVerdict(cmd: string): Verdict {
+    hostCalls += 1;
+    const res = spawnSync("node", [CLAUDE_GUARDRAILS], {
+      cwd: GENERATED,
+      input: JSON.stringify({
+        hook_event_name: "PreToolUse",
+        tool_name: "Bash",
+        tool_input: { command: cmd },
+        cwd: GENERATED,
+        session_id: `perm-parity-claude-owner-${process.pid}-${hostCalls}`,
+      }),
+      encoding: "utf-8",
+    });
+    const out = res.stdout.trim();
+    const decision = out
+      ? (JSON.parse(out) as { hookSpecificOutput?: { permissionDecision?: string } })
+          .hookSpecificOutput?.permissionDecision
+      : undefined;
+    return decision === "deny" || decision === "ask" ? decision : "allow";
+  }
+
+  // Owner answers: every CLI form a prefix rule can state (Codex matches from the first word).
+  const OWNER_APPLY_FLAG_FIRST = [
+    "bkit decisions apply --by=owner",
+    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+  ];
+  // Forms only the glob hosts (Claude, OpenCode) and the guard can match.
+  const OWNER_APPLY_GLOB_ONLY = [
+    "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
+    "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
+    "/repo/node_modules/.bin/bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
+    "node /repo/node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=d.md",
+  ];
+  const NOT_OWNER_APPLY = [
+    "bkit decisions apply --by=worker --file=d.md --answer=Q1=A",
+    "bkit decisions apply --file=d.md --by headless --answer=Q1=A",
+  ];
+
+  it("decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict", () => {
+    const codexRules = buildCodexRules();
+    for (const cmd of [...OWNER_APPLY_FLAG_FIRST, ...OWNER_APPLY_GLOB_ONLY]) {
+      // the installed permission files ask, and the prompting hosts' guard asks too
+      expect({ cmd, host: "claude", v: claudeShellVerdict(cmd) }).toEqual({
+        cmd,
+        host: "claude",
+        v: "ask",
+      });
+      expect({ cmd, host: "claude hook", v: claudeHookVerdict(cmd) }).toEqual({
+        cmd,
+        host: "claude hook",
+        v: "ask",
+      });
+      expect({ cmd, host: "opencode", v: opencodeVerdict("bash", cmd) }).toEqual({
+        cmd,
+        host: "opencode",
+        v: "ask",
+      });
+      expect({ cmd, host: "cursor hook", v: cursorVerdict({ command: cmd }) }).toEqual({
+        cmd,
+        host: "cursor hook",
+        v: "ask",
+      });
+      // outside a managed run the hooks of hosts that cannot prompt leave the call to the host
+      expect({ cmd, host: "codex hook", v: codexVerdict(cmd) }).toEqual({
+        cmd,
+        host: "codex hook",
+        v: "allow",
+      });
+      expect({ cmd, host: "antigravity hook", v: antigravityShellVerdict(cmd) }).toEqual({
+        cmd,
+        host: "antigravity hook",
+        v: "allow",
+      });
+    }
+    for (const cmd of OWNER_APPLY_FLAG_FIRST) {
+      expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
+        cmd,
+        host: "codex",
+        v: "ask",
+      });
+    }
+    for (const cmd of NOT_OWNER_APPLY) {
+      expect({
+        cmd,
+        claude: claudeShellVerdict(cmd),
+        opencode: opencodeVerdict("bash", cmd),
+      }).toEqual({ cmd, claude: "allow", opencode: "allow" });
+      expect({ cmd, codex: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
+        cmd,
+        codex: "allow",
+      });
+      expect({ cmd, hook: claudeHookVerdict(cmd) }).toEqual({ cmd, hook: "allow" });
+    }
+
+    // the ask rows are rendered on Claude, OpenCode and Codex and hook-only on Cursor
+    expect(verifyShellPermissionParity()).toEqual([]);
+    const hookOnlyDropped = verifyShellPermissionParity({
+      dropHookOnly: { cursor: ["decisions-apply-owner"] },
+    });
+    expect(hookOnlyDropped.length).toBeGreaterThan(0);
+    for (const line of hookOnlyDropped) {
+      expect(line).toContain("cursor");
+      expect(line).toContain("decisions-apply-owner");
+    }
+    for (const host of ["claude", "opencode", "codex"] as const) {
+      const findings = verifyShellPermissionParity({
+        dropRendered: { [host]: ["decisions-apply-owner"] },
+      });
+      expect({
+        host,
+        named: findings.some((line) => line.includes("decisions-apply-owner")),
+      }).toEqual({ host, named: true });
+    }
+  });
+
   const RETRY_LINE = /Repeat the same call to proceed/;
   let hostCalls = 0;
   function cursorVerdict(payload: unknown): Verdict {
diff --git a/.bkit/core/engine/install/modules/opencode.integration.test.ts b/.bkit/core/engine/install/modules/opencode.integration.test.ts
index e741b460f..956bcd3fe 100644
--- a/.bkit/core/engine/install/modules/opencode.integration.test.ts
+++ b/.bkit/core/engine/install/modules/opencode.integration.test.ts
@@ -9,6 +9,7 @@ import { parseModelLookup, buildOpencodeModelLookup, parseEffortMap } from "../.
 import type { PreflightFinding } from "../../checks/before/index";
 import { runClaudeModule } from "./claude";
 import { runOpencodeModule, renderOpencodeJson, reconcileOpencodeJson } from "./opencode";
+import { buildOpencodeShellPermissions } from "../shell-permissions";
 import type { ModuleContext } from "./index";
 import { getBkitDocsRoot } from "../../shared/package-roots";
 import { OPENCODE_MANIFEST } from "../manifest";
@@ -1139,7 +1140,14 @@ describe("reconcileOpencodeJson — retired permission.bash keys", () => {
     for (const key of ["sudo *", "curl *", "wget *"]) {
       expect(merged.permission.bash[key], `${key} must not be 'ask'`).not.toBe("ask");
     }
-    expect(JSON.stringify(merged.permission)).not.toContain('"ask"');
+    const generated = buildOpencodeShellPermissions();
+    const ownerAnswerAsk = Object.keys(generated).filter((key) => generated[key] === "ask");
+    expect(ownerAnswerAsk).toHaveLength(8);
+    const shippedAsk = Object.keys(merged.permission.bash).filter(
+      (key) => merged.permission.bash[key] === "ask",
+    );
+    expect(shippedAsk).toEqual(ownerAnswerAsk);
+    expect(JSON.stringify({ ...merged.permission, bash: {} })).not.toContain('"ask"');
   });
 
   it("reconcileOpencodeJson — a webfetch map with a non-allow row survives the shipped plain allow", () => {
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index 2a7fadce5..7ba2c4cbc 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -10,7 +10,7 @@ interface ShellPermissionsModule {
   buildClaudeShellPermissions: () => { deny: string[]; ask?: string[] };
   buildOpencodeShellPermissions: () => Record<string, "deny" | "ask" | "allow">;
   buildCodexRules: () => string;
-  evaluateCodexShellVerdict: (rulesText: string, cmd: string) => "deny" | "allow";
+  evaluateCodexShellVerdict: (rulesText: string, cmd: string) => "deny" | "ask" | "allow";
   buildCursorShellDeny: () => string[];
   evaluateCursorShellVerdict: (deny: readonly string[], cmd: string) => "deny" | "allow";
   renderClaudeSettingsJson: (raw?: string) => string;
@@ -26,6 +26,15 @@ interface ShellPermissionsModule {
 
 /** The hook's own verdict for a command: `deny` for the hard table, `allow` for everything else. */
 function loadHookVerdict(): (cmd: string) => "deny" | "allow" {
+  const classify = loadHookClassify();
+  return (cmd) => {
+    const v = classify(cmd);
+    return v && (v.table === "hard" || v.tier === "deny") ? "deny" : "allow";
+  };
+}
+
+/** The hook's raw tier and row id for a command on Cursor, a host whose hook can prompt. */
+function loadHookClassify(): (cmd: string) => { tier: string; table?: string; id?: string } | null {
   const hooksDir = getHooksRoot();
   const parts = [
     "shell-lex.js",
@@ -54,14 +63,11 @@ function loadHookVerdict(): (cmd: string) => "deny" | "allow" {
       cmd: string,
       host: string,
       ctx: Record<string, unknown>,
-    ) => { tier: string; table?: string } | null;
+    ) => { tier: string; table?: string; id?: string } | null;
     hookContext: (payload: Record<string, unknown>) => Record<string, unknown>;
   };
   const ctx = { ...runtime.hookContext({ cwd: process.cwd() }), namesTracked: () => false };
-  return (cmd) => {
-    const v = runtime.classifyShell(cmd, "cursor", ctx);
-    return v && (v.table === "hard" || v.tier === "deny") ? "deny" : "allow";
-  };
+  return (cmd) => runtime.classifyShell(cmd, "cursor", ctx);
 }
 
 type StarlarkValue = string | StarlarkValue[];
@@ -171,6 +177,45 @@ function readSharedOpencodeBash(): Record<string, string> {
   return parsed.permission.bash;
 }
 
+/** The Claude `permissions.ask` rows for `bkit decisions apply --by=owner`: four shapes per flag spelling. */
+const OWNER_ASK_ROWS = [
+  "Bash(*decisions apply --by=owner)",
+  "Bash(*decisions apply --by=owner *)",
+  "Bash(*decisions apply * --by=owner)",
+  "Bash(*decisions apply * --by=owner *)",
+  "Bash(*decisions apply --by owner)",
+  "Bash(*decisions apply --by owner *)",
+  "Bash(*decisions apply * --by owner)",
+  "Bash(*decisions apply * --by owner *)",
+];
+
+/** Every CLI form of an owner answer: bare, path, `cli.js`, a shell variable, both flag spellings. */
+const OWNER_APPLY_COMMANDS = [
+  "bkit decisions apply --by=owner",
+  "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
+  "bkit decisions apply --file=d.md --answer=Q1=A --by=owner",
+  "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+  "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
+  "bkit decisions apply --file=d.md --answer=Q1=A --by owner",
+  "/repo/node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "node /repo/node_modules/@cbartens/bkit/dist/cli.js decisions apply --file=d.md --by owner --answer=Q1=A",
+  '"$B" decisions apply --file=d.md --by=owner --answer=Q1=A',
+];
+
+/** Answers by anyone but the owner: no ask row applies to them. */
+const NON_OWNER_APPLY_COMMANDS = [
+  "bkit decisions apply --by=worker --file=d.md --answer=Q1=A",
+  "bkit decisions apply --file=d.md --by headless --answer=Q1=A",
+  "bkit decisions apply --by=manager --file=d.md --answer=Q1=A",
+  "bkit decisions list",
+];
+
+/** The Codex rules of `text` whose decision is `prompt`. */
+function codexPromptRules(text: string): Record<string, StarlarkValue>[] {
+  return parseCodexRules(text).filter((rule) => rule.decision === "prompt");
+}
+
 describe("shell-permissions", () => {
   it("shared settings templates contain no hand-written destructive or ask shell globs", () => {
     const claude = readSharedClaudePermissions();
@@ -187,13 +232,13 @@ describe("shell-permissions", () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     expect(claude.deny.length).toBeGreaterThan(0);
-    expect(rowsOf(claude.ask)).toEqual([]);
+    expect([...rowsOf(claude.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
 
     const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { deny: string[]; ask?: string[] };
     };
     expect(bashEntries(renderedClaude.permissions.deny)).toEqual(bashEntries(claude.deny));
-    expect(renderedClaude.permissions.ask).toBeUndefined();
+    expect(rowsOf(renderedClaude.permissions.ask)).toEqual(rowsOf(claude.ask));
 
     const opencodeBash = perms.buildOpencodeShellPermissions();
     const bashKeys = Object.keys(opencodeBash);
@@ -326,15 +371,23 @@ describe("shell-permissions", () => {
 });
 
 describe("codex rules", () => {
-  it("codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples", async () => {
+  it("codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples", async () => {
     const perms = await loadShellPerms();
     const text = perms.buildCodexRules();
     const rules = parseCodexRules(text);
     expect(rules.length).toBeGreaterThan(0);
 
+    const promptRules = rules.filter((rule) => rule.decision === "prompt");
+    expect(promptRules.map((rule) => rule.pattern)).toEqual([
+      ["bkit", "decisions", "apply", "--by=owner"],
+      ["bkit", "decisions", "apply", "--by", "owner"],
+    ]);
+    for (const rule of rules.filter((r) => r.decision !== "prompt")) {
+      expect(rule.decision, JSON.stringify(rule.pattern)).toBe("forbidden");
+    }
+
     for (const rule of rules) {
       const label = JSON.stringify(rule.pattern);
-      expect(rule.decision, label).toBe("forbidden");
       expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
       expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
       expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(
@@ -386,17 +439,31 @@ describe("codex rules", () => {
     expect(perms.evaluateCodexShellVerdict(text, "git stash list")).toBe("allow");
   });
 
-  it("codex rules › every match example is denied by classifyShell and every not_match example is not", async () => {
+  it("codex rules › every forbidden match example is denied by classifyShell, every prompt match example is the owner-answer ask, and every not_match example is not", async () => {
     const perms = await loadShellPerms();
     const hookVerdict = loadHookVerdict();
+    const classify = loadHookClassify();
     const rules = parseCodexRules(perms.buildCodexRules());
     expect(rules.length).toBeGreaterThan(0);
 
-    for (const rule of rules) {
+    for (const rule of rules.filter((r) => r.decision === "prompt")) {
+      const label = JSON.stringify(rule.pattern);
+      for (const cmd of examplesOf(rule, "match")) {
+        expect(classify(cmd), `${label} match: ${cmd}`).toEqual({
+          tier: "ask",
+          id: "decisions-apply-owner",
+          what: "bkit decisions apply --by=owner",
+        });
+      }
+    }
+    for (const rule of rules.filter((r) => r.decision !== "prompt")) {
       const label = JSON.stringify(rule.pattern);
       for (const cmd of examplesOf(rule, "match")) {
         expect(hookVerdict(cmd), `${label} match: ${cmd}`).toBe("deny");
       }
+    }
+    for (const rule of rules) {
+      const label = JSON.stringify(rule.pattern);
       for (const cmd of examplesOf(rule, "not_match")) {
         expect(hookVerdict(cmd), `${label} not_match: ${cmd}`).toBe("allow");
       }
@@ -780,18 +847,109 @@ it("shell-permissions › the generated Claude deny list holds only hard-tier co
   }
 });
 
-it("shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs", async () => {
+it("the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs", async () => {
   const perms = await loadShellPerms();
   const claude = perms.buildClaudeShellPermissions();
-  expect(rowsOf(claude.ask)).toEqual([]);
+  expect([...rowsOf(claude.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
   const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
     permissions: { ask?: string[] };
   };
-  expect(rendered.permissions.ask).toBeUndefined();
+  expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
 
   const opencodeBash = perms.buildOpencodeShellPermissions();
   expect(Object.keys(opencodeBash)).not.toContain("curl *");
   expect(Object.keys(opencodeBash)).not.toContain("wget *");
-  expect(Object.values(opencodeBash).every((effect) => effect === "deny")).toBe(true);
+  const effects = Object.entries(opencodeBash);
+  const askGlobs = effects.filter(([, effect]) => effect === "ask").map(([glob]) => glob);
+  expect(askGlobs.length).toBeGreaterThan(0);
+  for (const glob of askGlobs) {
+    expect(glob, `OpenCode ask glob ${glob}`).toMatch(/decisions apply .*--by[= ]owner/);
+  }
+  expect(
+    effects.filter(([, effect]) => effect !== "ask").every(([, effect]) => effect === "deny"),
+  ).toBe(true);
+  // the ask globs come after the deny globs
+  const keys = Object.keys(opencodeBash);
+  const lastDeny = keys.map((k) => opencodeBash[k]).lastIndexOf("deny");
+  const firstAsk = keys.map((k) => opencodeBash[k]).indexOf("ask");
+  expect(firstAsk).toBeGreaterThan(lastDeny);
   expect(perms.verifyShellPermissionParity()).toEqual([]);
 });
+
+it("writes the decisions apply --by=owner ask row for every CLI form", async () => {
+  const perms = await loadShellPerms();
+  const claude = perms.buildClaudeShellPermissions();
+  expect([...rowsOf(claude.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
+  for (const cmd of OWNER_APPLY_COMMANDS) {
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
+  }
+  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+  }
+
+  // the rendered settings carry the rows in permissions.ask and keep a non-bkit ask entry
+  const raw = JSON.stringify({
+    permissions: { allow: [], deny: [], ask: ["WebFetch(domain:example.com)"] },
+  });
+  const rendered = JSON.parse(perms.renderClaudeSettingsJson(raw)) as {
+    permissions: { deny: string[]; ask?: string[] };
+  };
+  const askRows = rowsOf(rendered.permissions.ask);
+  expect(askRows).toContain("WebFetch(domain:example.com)");
+  for (const row of OWNER_ASK_ROWS) expect(askRows, row).toContain(row);
+  expect(askRows.filter((row) => row === OWNER_ASK_ROWS[0])).toHaveLength(1);
+  for (const cmd of OWNER_APPLY_COMMANDS) {
+    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
+  }
+  // rendering twice does not duplicate a row
+  const again = JSON.parse(perms.renderClaudeSettingsJson(JSON.stringify(rendered))) as {
+    permissions: { ask?: string[] };
+  };
+  expect(rowsOf(again.permissions.ask)).toEqual(askRows);
+});
+
+it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner", async () => {
+  const perms = await loadShellPerms();
+  const text = perms.buildCodexRules();
+  const prompts = codexPromptRules(text);
+  expect(prompts.length).toBeGreaterThan(0);
+  const patterns = prompts.map((rule) => rule.pattern);
+  expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by=owner"]);
+  expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by", "owner"]);
+  for (const rule of prompts) {
+    const label = JSON.stringify(rule.pattern);
+    expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
+    expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
+    expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(0);
+    for (const cmd of examplesOf(rule, "match")) {
+      expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} match: ${cmd}`).toBe("ask");
+    }
+    for (const cmd of examplesOf(rule, "not_match")) {
+      expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} not_match: ${cmd}`).toBe(
+        "allow",
+      );
+    }
+  }
+  // flag-first: a prefix rule matches from the first word
+  for (const cmd of [
+    "bkit decisions apply --by=owner",
+    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+  ]) {
+    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("ask");
+  }
+  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
+    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("allow");
+  }
+  // a forbidden rule still denies
+  expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
+
+  const opencodeBash = perms.buildOpencodeShellPermissions();
+  for (const cmd of OWNER_APPLY_COMMANDS) {
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
+  }
+  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
+  }
+  expect(evaluateOpencodeBash(opencodeBash, "git push --force origin dev")).toBe("deny");
+});
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
index 6a2ee652c..096ecc83f 100644
--- a/.bkit/core/engine/install/shell-permissions.ts
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -1,8 +1,9 @@
 // install/shell-permissions.ts — generate each host's own shell deny list from the hard-deny table
 // (`SHELL_DENY_TABLE` in `guardrails-deny.js`) and the tier rows that carry a permission-file rule:
 // Claude Code `Bash(...)` `permissions.deny`, OpenCode `permission.bash` deny globs, Codex
-// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. Verify parity against
-// `classifyShell`. No ask rule is generated.
+// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. The ask-tier row (an owner
+// answer) renders as a Claude `permissions.ask` row, an OpenCode `"ask"` glob and a Codex `prompt`
+// rule; Cursor and Antigravity ask through the guardrails hook. Verify parity against `classifyShell`.
 
 import * as fs from "node:fs";
 import * as path from "node:path";
@@ -107,7 +108,10 @@ type ShellDenyRule =
   | GhOpsDenyRule
   | WordsDenyRule;
 
-/** A `SHELL_TIER_TABLE` row; a `git-sub` row without `backstop: false` gets a permission-file rule. */
+/**
+ * A `SHELL_TIER_TABLE` row; a `git-sub` row without `backstop: false` gets a permission-file deny
+ * rule, and an `ask` row a permission-file ask rule.
+ */
 interface ShellTierRow {
   id: string;
   tier: string;
@@ -116,6 +120,10 @@ interface ShellTierRow {
   sub?: string;
   arg0?: string[];
   flags?: unknown;
+  programs?: string[];
+  subwords?: string[];
+  flag?: string;
+  value?: string;
   what: string;
 }
 
@@ -213,6 +221,44 @@ function backstopTierRows(): ShellTierRow[] {
   return rows;
 }
 
+/** The tier rows that carry a permission-file ask rule: the `decisions-owner` row of the `ask` tier. */
+function askTierRows(): ShellTierRow[] {
+  const rows = loadHookRuntime().tierTable.filter((row) => row.tier === "ask");
+  for (const row of rows) {
+    if (
+      row.kind !== "decisions-owner" ||
+      !row.programs?.length ||
+      !row.subwords?.length ||
+      !row.flag ||
+      !row.value
+    ) {
+      throw new Error(
+        `shell tier row ${row.id}: only a decisions-owner row with programs, subwords, flag and value renders as an ask rule`,
+      );
+    }
+  }
+  return rows;
+}
+
+/** The two flag spellings the CLI parses for an ask row: `--by=owner` and `--by owner`. */
+function askFlagSpellings(row: ShellTierRow): string[] {
+  return [`${row.flag}=${row.value}`, `${row.flag} ${row.value}`];
+}
+
+/**
+ * The glob shapes of an ask row, each with a leading `*` so a path, `cli.js` or shell-variable
+ * program word matches too: the flag right after the subwords or later, last or followed by more.
+ */
+function askGlobs(row: ShellTierRow): string[] {
+  const words = (row.subwords ?? []).join(" ");
+  return askFlagSpellings(row).flatMap((flag) => [
+    `*${words} ${flag}`,
+    `*${words} ${flag} *`,
+    `*${words} * ${flag}`,
+    `*${words} * ${flag} *`,
+  ]);
+}
+
 const wrapClaudeBash = (pattern: string): string => `Bash(${pattern})`;
 
 /** The `git <sub> <arg0>` spellings of a tier row, with the global-option form. */
@@ -314,9 +360,19 @@ function claudeRowEntries(): RowEntries[] {
   ];
 }
 
-/** Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table. */
-export function buildClaudeShellPermissions(): { deny: string[] } {
-  return { deny: claudeRowEntries().flatMap((row) => row.entries) };
+function claudeAskRowEntries(): RowEntries[] {
+  return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row).map(wrapClaudeBash) }));
+}
+
+/**
+ * Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table, and the
+ * `permissions.ask` list from the ask-tier rows.
+ */
+export function buildClaudeShellPermissions(): { deny: string[]; ask: string[] } {
+  return {
+    deny: claudeRowEntries().flatMap((row) => row.entries),
+    ask: claudeAskRowEntries().flatMap((row) => row.entries),
+  };
 }
 
 function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: ShellDenyRule): void {
@@ -392,7 +448,7 @@ const OPENCODE_BASE_BASH_KEYS = new Set(["*"]);
 
 /**
  * Generate the OpenCode `permission.bash` map in deterministic last-match-wins order:
- * the caller's base keys (when supplied), then the hard-deny globs.
+ * the caller's base keys (when supplied), then the hard-deny globs, then the ask-tier globs.
  */
 export function buildOpencodeShellPermissions(
   base?: Record<string, ShellEffect>,
@@ -401,9 +457,16 @@ export function buildOpencodeShellPermissions(
   for (const row of opencodeRowEntries()) {
     for (const glob of row.entries) out[glob] = "deny";
   }
+  for (const row of opencodeAskRowEntries()) {
+    for (const glob of row.entries) out[glob] = "ask";
+  }
   return out;
 }
 
+function opencodeAskRowEntries(): RowEntries[] {
+  return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row) }));
+}
+
 function opencodeRowEntries(): RowEntries[] {
   const { denyTable } = loadHookRuntime();
   return [
@@ -418,18 +481,20 @@ function opencodeRowEntries(): RowEntries[] {
 
 /**
  * Render `.claude/settings.json` by combining the non-Bash entries from `.bkit/shared/.claude/settings.json`
- * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` array. It writes no `ask` array.
+ * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` and `ask` arrays.
  */
 export function renderClaudeSettingsJson(raw?: string): string {
   const src =
     raw ?? fs.readFileSync(path.join(getSharedRoot(), ".claude", "settings.json"), "utf-8");
   const doc = JSON.parse(src) as {
-    permissions?: { deny?: string[]; allow?: string[] };
+    permissions?: { deny?: string[]; ask?: string[]; allow?: string[] };
   };
-  const { deny } = buildClaudeShellPermissions();
+  const { deny, ask } = buildClaudeShellPermissions();
   const perms = doc.permissions ?? {};
   const nonBashDeny = (perms.deny ?? []).filter((entry) => !entry.startsWith("Bash("));
   perms.deny = [...deny, ...nonBashDeny];
+  const nonBashAsk = (perms.ask ?? []).filter((entry) => !entry.startsWith("Bash("));
+  perms.ask = [...ask, ...nonBashAsk];
   doc.permissions = perms;
   return JSON.stringify(doc, null, 2) + "\n";
 }
@@ -446,12 +511,19 @@ function claudeRuleMatches(pat: string, cmd: string): boolean {
   return globToRegExp(p).test(cmd);
 }
 
-function evaluateClaudeShellVerdict(deny: readonly string[], cmd: string): ShellEffect {
-  const denied = deny.some((raw) => {
-    const m = /^Bash\((.*)\)$/.exec(raw);
-    return m ? claudeRuleMatches(m[1]!, cmd) : false;
-  });
-  return denied ? "deny" : "allow";
+/** Claude Code's verdict for `cmd`: a deny row wins over an ask row. */
+function evaluateClaudeShellVerdict(
+  deny: readonly string[],
+  ask: readonly string[],
+  cmd: string,
+): ShellEffect {
+  const matches = (rows: readonly string[]): boolean =>
+    rows.some((raw) => {
+      const m = /^Bash\((.*)\)$/.exec(raw);
+      return m ? claudeRuleMatches(m[1]!, cmd) : false;
+    });
+  if (matches(deny)) return "deny";
+  return matches(ask) ? "ask" : "allow";
 }
 
 function evaluateOpencodeShellVerdict(
@@ -468,6 +540,7 @@ function evaluateOpencodeShellVerdict(
 /** Synthesize a concrete representative shell command that matches `rawGlob`. */
 function sampleCommandForGlob(rawGlob: string): string {
   let g = rawGlob.endsWith(":*") ? rawGlob.slice(0, -2) : rawGlob;
+  g = g.replace(/^\*decisions /, "bkit decisions ");
   if (g === "*bkit*tests jump*") return "bkit tests jump";
   if (g === "*cli.js tests jump*") return "cli.js tests jump";
   if (g === "*cli.ts tests jump*") return "cli.ts tests jump";
@@ -492,7 +565,7 @@ function sampleCommandForGlob(rawGlob: string): string {
 
 /**
  * `expect` is the hook verdict with refuse-once and production counted as `allow`, because they get no
- * permission-file row; `surface` is the permission-file verdict on every host when it differs (the `/*` root
+ * permission-file row, and an ask-tier row's verdict as `ask`; `surface` is the permission-file verdict on every host when it differs (the `/*` root
  * forms and lost-work rows get no rule); `hostSurface` overrides it for a host whose syntax states the row
  * differently (Codex matches `/*` as a literal token, and cannot state some flag positions).
  */
@@ -561,6 +634,13 @@ const CANONICAL_REPRESENTATIVES: readonly {
   { cmd: "gh pr close 1", expect: "allow" },
   { cmd: "gh release delete v1", expect: "allow" },
   { cmd: "bkit tests jump", expect: "allow" },
+  { cmd: "bkit decisions apply --by=owner", expect: "ask", hostSurface: { cursor: "allow" } },
+  {
+    cmd: "bkit decisions apply --file=d.md --by owner",
+    expect: "ask",
+    hostSurface: { codex: "allow", cursor: "allow" },
+  },
+  { cmd: "bkit decisions apply --by=worker", expect: "allow" },
   { cmd: "git reset --hard HEAD~1", expect: "deny", surface: "allow" },
   { cmd: "git -C . reset --hard HEAD~1", expect: "deny", surface: "allow" },
   { cmd: "git clean -fd", expect: "deny", surface: "allow" },
@@ -677,6 +757,7 @@ const CODEX_NO_VERIFY_CLUSTERS = [
 
 interface CodexRuleSpec {
   pattern: StarlarkValue[];
+  decision: "forbidden" | "prompt";
   justification: string;
   match: string[];
   notMatch: string[];
@@ -701,6 +782,7 @@ function gitLeadingClusterSpellings(rule: GitForcePushDenyRule): string[] {
 function codexSpecsForDenyRule(rule: ShellDenyRule): CodexRuleSpec[] {
   const spec = (pattern: StarlarkValue[], match: string, notMatch: string): CodexRuleSpec => ({
     pattern,
+    decision: "forbidden",
     justification: rule.fix,
     match: [match],
     notMatch: [notMatch],
@@ -793,6 +875,7 @@ function codexSpecsForTierRow(row: ShellTierRow): CodexRuleSpec[] {
   return [
     {
       pattern: ["git", row.sub ?? "", args.length === 1 ? args[0]! : args],
+      decision: "forbidden",
       justification: `NEVER run ${row.what}. Work it removes is not recoverable.`,
       match: [`git ${row.sub} ${args[0]}`],
       notMatch: ["git status"],
@@ -800,12 +883,30 @@ function codexSpecsForTierRow(row: ShellTierRow): CodexRuleSpec[] {
   ];
 }
 
+/**
+ * The flag-first `prompt` rules of an ask row: Codex matches from the first word, so only the
+ * bare program with the flag right after the subwords can be stated.
+ */
+function codexSpecsForAskRow(row: ShellTierRow): CodexRuleSpec[] {
+  const programs = row.programs ?? [];
+  const head: StarlarkValue = programs.length === 1 ? programs[0]! : programs;
+  const words = row.subwords ?? [];
+  const prefix = [programs[0], ...words].join(" ");
+  return askFlagSpellings(row).map((flag) => ({
+    pattern: [head, ...words, ...flag.split(" ")],
+    decision: "prompt",
+    justification: `${row.what} records an answer as the owner: only the owner approves it.`,
+    match: [`${prefix} ${flag} --file=d.md --answer=Q1=A`],
+    notMatch: [`${prefix} ${row.flag}=worker --file=d.md --answer=Q1=A`],
+  }));
+}
+
 const codexRulesHeader = (): string =>
   [
     managedVersionMarker(readInstallingVersion(), "hash"),
     "# Written by bkit install and upgrade; a hand edit is reported as drift.",
-    "# Each rule forbids a hard-deny command that Codex's prefix rules can state. The guardrails hook",
-    "# refuses the rest, and covers these too.",
+    "# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state; a prompt rule",
+    "# asks before an owner answer. The guardrails hook refuses the rest, and covers these too.",
   ].join("\n");
 
 const starlarkLiteral = (value: StarlarkValue): string =>
@@ -816,10 +917,11 @@ function codexRowSpecs(): { id: string; specs: CodexRuleSpec[] }[] {
   return [
     ...denyTable.map((rule) => ({ id: rule.id, specs: codexSpecsForDenyRule(rule) })),
     ...backstopTierRows().map((row) => ({ id: row.id, specs: codexSpecsForTierRow(row) })),
+    ...askTierRows().map((row) => ({ id: row.id, specs: codexSpecsForAskRow(row) })),
   ];
 }
 
-/** The text of `.codex/rules/bkit.rules`: one `forbidden` `prefix_rule` per rendered row. */
+/** The text of `.codex/rules/bkit.rules`: `forbidden` and `prompt` `prefix_rule`s per rendered row. */
 export function buildCodexRules(): string {
   return renderCodexRules(codexRowSpecs().flatMap((row) => row.specs));
 }
@@ -829,7 +931,7 @@ function renderCodexRules(specs: readonly CodexRuleSpec[]): string {
     [
       "prefix_rule(",
       `    pattern = ${starlarkLiteral(s.pattern)},`,
-      '    decision = "forbidden",',
+      `    decision = ${starlarkLiteral(s.decision)},`,
       `    justification = ${starlarkLiteral(s.justification)},`,
       `    match = ${starlarkLiteral(s.match)},`,
       `    not_match = ${starlarkLiteral(s.notMatch)},`,
@@ -861,20 +963,25 @@ export function writeCodexRulesArtifact(
   return { path: CODEX_RULES_RELPATH, wrote: true };
 }
 
-/** `deny` when a `forbidden` rule's pattern is a prefix of the command's whitespace-split tokens. */
-export function evaluateCodexShellVerdict(rulesText: string, cmd: string): "deny" | "allow" {
+/**
+ * Codex's verdict for `cmd` from the rules whose pattern is a prefix of its whitespace-split tokens:
+ * `deny` for a `forbidden` rule, else `ask` for a `prompt` rule, else `allow`.
+ */
+export function evaluateCodexShellVerdict(rulesText: string, cmd: string): ShellEffect {
   const tokens = cmd.split(/\s+/).filter(Boolean);
-  const denied = parseCodexRules(rulesText).some((rule) => {
-    const pattern = rule.pattern;
-    if (!Array.isArray(pattern) || pattern.length === 0 || pattern.length > tokens.length) {
-      return false;
-    }
-    if (rule.decision !== "forbidden") return false;
-    return pattern.every((position, idx) =>
-      Array.isArray(position) ? position.includes(tokens[idx]!) : position === tokens[idx],
-    );
-  });
-  return denied ? "deny" : "allow";
+  const decisions = parseCodexRules(rulesText)
+    .filter((rule) => {
+      const pattern = rule.pattern;
+      if (!Array.isArray(pattern) || pattern.length === 0 || pattern.length > tokens.length) {
+        return false;
+      }
+      return pattern.every((position, idx) =>
+        Array.isArray(position) ? position.includes(tokens[idx]!) : position === tokens[idx],
+      );
+    })
+    .map((rule) => rule.decision);
+  if (decisions.includes("forbidden")) return "deny";
+  return decisions.includes("prompt") ? "ask" : "allow";
 }
 
 /** Every command a Codex pattern states: one spelling per alternative at each position. */
@@ -1022,21 +1129,25 @@ const HOOK_ONLY_INLINE_ROW_IDS = [
   "ledger-write",
   "live-file-write",
   "analysis-limit",
-  "decisions-owner",
 ];
 
-function hookOnlyRowIds(): string[] {
+/** Hosts whose permission file states no ask rule, so the ask-tier rows are hook-only there. */
+const ASK_HOOK_ONLY_HOSTS: readonly ParityHost[] = ["cursor"];
+
+function hookOnlyRowIds(host: ParityHost): string[] {
   const tierIds = loadHookRuntime()
     .tierTable.filter(
       (row) => !isBackstopTierRow(row) && (row.tier === "lost-work" || row.tier === "production"),
     )
     .map((row) => row.id);
-  return [...tierIds, ...HOOK_ONLY_INLINE_ROW_IDS];
+  const askIds = ASK_HOOK_ONLY_HOSTS.includes(host) ? askTierRows().map((row) => row.id) : [];
+  return [...tierIds, ...HOOK_ONLY_INLINE_ROW_IDS, ...askIds];
 }
 
 /**
- * Verify every generated Claude `Bash(...)` rule, OpenCode `permission.bash` rule, Codex `prefix_rule`
- * and Cursor `Shell(...)` entry agrees with `classifyShell`, that every hook row is rendered on a host
+ * Verify every generated Claude `Bash(...)` deny and ask rule, OpenCode `permission.bash` rule, Codex
+ * `prefix_rule` and Cursor `Shell(...)` entry agrees with `classifyShell` (an ask rule with the ask-tier
+ * verdict), that every hook row is rendered on a host
  * or listed as hook-only for it (Antigravity has no repo-level rules, so every row is hook-only there),
  * and that every canonical command gets the expected verdict on each host.
  * `opts.extra` adds entries per host in that host's own format; `opts.dropHookOnly` removes row ids from a host's
@@ -1056,13 +1167,15 @@ export function verifyShellPermissionParity(opts?: {
         .filter((row) => opts?.dropRendered?.[host]?.includes(row.id))
         .flatMap((row) => row.entries),
     );
-  const claudeRows = claudeRowEntries();
+  const claudeRows = [...claudeRowEntries(), ...claudeAskRowEntries()];
   const claudeDropped = droppedEntries("claude", claudeRows);
+  const claudeBuilt = buildClaudeShellPermissions();
   const claudeDeny = [
-    ...buildClaudeShellPermissions().deny.filter((entry) => !claudeDropped.has(entry)),
+    ...claudeBuilt.deny.filter((entry) => !claudeDropped.has(entry)),
     ...(opts?.extra?.claude ?? []),
   ];
-  const opencodeRows = opencodeRowEntries();
+  const claudeAsk = claudeBuilt.ask.filter((entry) => !claudeDropped.has(entry));
+  const opencodeRows = [...opencodeRowEntries(), ...opencodeAskRowEntries()];
   const opencodeBash: Record<string, ShellEffect> = buildOpencodeShellPermissions();
   for (const glob of droppedEntries("opencode", opencodeRows)) delete opencodeBash[glob];
   for (const glob of opts?.extra?.opencode ?? []) opencodeBash[glob] = "deny";
@@ -1083,30 +1196,38 @@ export function verifyShellPermissionParity(opts?: {
   ];
   const findings: string[] = [];
 
+  const askIds = new Set(askTierRows().map((row) => row.id));
+  // Cursor is a host whose hook can prompt; only an ask-tier row's `ask` has a permission-file rule.
   const classifyTier = (cmd: string): ShellEffect => {
     const v = classifyShell(cmd, "cursor", ctx);
     if (!v) return "allow";
     if (v.table === "hard" || v.tier === "deny") return "deny";
+    if (v.tier === "ask" && v.id && askIds.has(v.id)) return "ask";
     return "allow";
   };
 
-  for (const raw of claudeDeny) {
-    const m = /^Bash\((.*)\)$/.exec(raw);
-    if (!m) {
-      findings.push(`claude deny: non-Bash entry ${raw}`);
-      continue;
-    }
-    const pat = m[1]!;
-    const sample = sampleCommandForGlob(pat);
-    if (!claudeRuleMatches(pat, sample)) {
-      findings.push(`claude deny ${raw}: sample "${sample}" does not match its own glob`);
-      continue;
-    }
-    const hookVerdict = classifyTier(sample);
-    if (hookVerdict !== "deny") {
-      findings.push(
-        `claude deny ${raw}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected deny`,
-      );
+  for (const [effect, rows] of [
+    ["deny", claudeDeny],
+    ["ask", claudeAsk],
+  ] as const) {
+    for (const raw of rows) {
+      const m = /^Bash\((.*)\)$/.exec(raw);
+      if (!m) {
+        findings.push(`claude ${effect}: non-Bash entry ${raw}`);
+        continue;
+      }
+      const pat = m[1]!;
+      const sample = sampleCommandForGlob(pat);
+      if (!claudeRuleMatches(pat, sample)) {
+        findings.push(`claude ${effect} ${raw}: sample "${sample}" does not match its own glob`);
+        continue;
+      }
+      const hookVerdict = classifyTier(sample);
+      if (hookVerdict !== effect) {
+        findings.push(
+          `claude ${effect} ${raw}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`,
+        );
+      }
     }
   }
 
@@ -1141,23 +1262,24 @@ export function verifyShellPermissionParity(opts?: {
   }
   for (const rule of codexRules) {
     const label = JSON.stringify(rule.pattern);
-    if (rule.decision !== "forbidden") {
-      findings.push(`codex rule ${label}: decision is not "forbidden"`);
+    if (rule.decision !== "forbidden" && rule.decision !== "prompt") {
+      findings.push(`codex rule ${label}: decision is neither "forbidden" nor "prompt"`);
     }
+    const effect: ShellEffect = rule.decision === "prompt" ? "ask" : "deny";
     for (const sample of codexPatternSamples(rule.pattern)) {
-      if (evaluateCodexShellVerdict(codexText, sample) !== "deny") {
+      if (evaluateCodexShellVerdict(codexText, sample) !== effect) {
         findings.push(`codex rule ${label}: sample "${sample}" does not match its own pattern`);
         continue;
       }
       const hookVerdict = classifyTier(sample);
-      if (hookVerdict !== "deny") {
+      if (hookVerdict !== effect) {
         findings.push(
-          `codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected deny`,
+          `codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`,
         );
       }
     }
     for (const [key, expected] of [
-      ["match", "deny"],
+      ["match", effect],
       ["not_match", "allow"],
     ] as const) {
       const examples = Array.isArray(rule[key]) ? (rule[key] as StarlarkValue[]) : [];
@@ -1195,10 +1317,10 @@ export function verifyShellPermissionParity(opts?: {
     );
   const codexOutput = new Set(codexRules.map((rule) => JSON.stringify(rule.pattern)));
   const renderedByHost: Record<ParityHost, Set<string>> = {
-    claude: renderedOn(claudeRows, new Set(claudeDeny)),
+    claude: renderedOn(claudeRows, new Set([...claudeDeny, ...claudeAsk])),
     opencode: renderedOn(
       opencodeRows,
-      new Set(Object.keys(opencodeBash).filter((glob) => opencodeBash[glob] === "deny")),
+      new Set(Object.keys(opencodeBash).filter((glob) => opencodeBash[glob] !== "allow")),
     ),
     codex: renderedOn(
       codexRows.map((row) => ({
@@ -1209,12 +1331,12 @@ export function verifyShellPermissionParity(opts?: {
     ),
     cursor: renderedOn(cursorRows, new Set(cursorDeny)),
   };
-  const hookOnlyIds = hookOnlyRowIds();
   const allIds = [
     ...new Set([
       ...denyTable.map((rule) => rule.id),
       ...backstopTierRows().map((row) => row.id),
-      ...hookOnlyIds,
+      ...askIds,
+      ...PARITY_HOSTS.flatMap(hookOnlyRowIds),
     ]),
   ];
   const coverage: { host: string; rendered: ReadonlySet<string>; hookOnly: ReadonlySet<string> }[] =
@@ -1222,7 +1344,9 @@ export function verifyShellPermissionParity(opts?: {
       ...PARITY_HOSTS.map((host) => ({
         host,
         rendered: renderedByHost[host],
-        hookOnly: new Set(hookOnlyIds.filter((id) => !opts?.dropHookOnly?.[host]?.includes(id))),
+        hookOnly: new Set(
+          hookOnlyRowIds(host).filter((id) => !opts?.dropHookOnly?.[host]?.includes(id)),
+        ),
       })),
       { host: "antigravity", rendered: new Set<string>(), hookOnly: new Set(allIds) },
     ];
@@ -1235,7 +1359,7 @@ export function verifyShellPermissionParity(opts?: {
   }
 
   const surfaces: Record<ParityHost, (cmd: string) => ShellEffect> = {
-    claude: (cmd) => evaluateClaudeShellVerdict(claudeDeny, cmd),
+    claude: (cmd) => evaluateClaudeShellVerdict(claudeDeny, claudeAsk, cmd),
     opencode: (cmd) => evaluateOpencodeShellVerdict(opencodeBash, cmd),
     codex: (cmd) => evaluateCodexShellVerdict(codexText, cmd),
     cursor: (cmd) => evaluateCursorShellVerdict(cursorDeny, cmd),
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index d20b89ec2..0f995bf78 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -205,7 +205,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -484,11 +484,15 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
+      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
       return (
         flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          const head =
+            rule.programs.includes(base) ||
+            rule.cliScripts.includes(base) ||
+            (c.dyn || []).includes(w);
           return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
         })
       );
@@ -1297,7 +1301,10 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the owner-answer row on a host that can prompt, in every
+ *                                   mode, a hard deny in a managed run elsewhere and no verdict
+ *                                   outside one;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -1344,7 +1351,7 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
+  if (ownerApply && guard.mode === "managed" && !PROMPTING_HOSTS.includes(host)) {
     return hardVerdict({
       id: ownerApply.id,
       what: ownerApply.what,
@@ -1420,6 +1427,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && PROMPTING_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index a7e204f64..15c1f98f6 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10065,7 +10065,7 @@ Prefer direnv or documented non-secret examples.
 ### guardrails-decisions-owner
 
 - hook: Guardrails
-- fires: `bkit decisions apply --by=owner` in a bkit-manage run, as the fix text of a deny
+- fires: `bkit decisions apply --by=owner` in a bkit-manage run on a host that cannot prompt (Codex, OpenCode, Antigravity), as the fix text of a deny
 - hosts: All five
 - source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
 
@@ -10357,6 +10357,22 @@ Read(./**/*.p12)
 Read(./**/id_rsa)
 ```
 
+### ask-decisions-owner
+
+- tier: ask
+- count: 8
+
+```text
+Bash(*decisions apply --by=owner)
+Bash(*decisions apply --by=owner *)
+Bash(*decisions apply * --by=owner)
+Bash(*decisions apply * --by=owner *)
+Bash(*decisions apply --by owner)
+Bash(*decisions apply --by owner *)
+Bash(*decisions apply * --by owner)
+Bash(*decisions apply * --by owner *)
+```
+
 ### allow-env-example
 
 - tier: allow
@@ -10496,7 +10512,15 @@ WebSearch
     "git -* stash drop*": "deny",
     "git stash clear": "deny",
     "git stash clear *": "deny",
-    "git -* stash clear*": "deny"
+    "git -* stash clear*": "deny",
+    "*decisions apply --by=owner": "ask",
+    "*decisions apply --by=owner *": "ask",
+    "*decisions apply * --by=owner": "ask",
+    "*decisions apply * --by=owner *": "ask",
+    "*decisions apply --by owner": "ask",
+    "*decisions apply --by owner *": "ask",
+    "*decisions apply * --by owner": "ask",
+    "*decisions apply * --by owner *": "ask"
   }
 }
 ```
diff --git a/.bkit/providers.md b/.bkit/providers.md
index acfa56613..aae34af97 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -314,7 +314,8 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE` (no `ask` rows); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule` | Claude Code: hook plus eight generated `permissions.ask` rows (`Bash(*decisions apply --by=owner)` and the other shapes), which also match a path or `"$B"` program word. OpenCode: hook plus the same eight globs as `"ask"` in `permission.bash`, written after the deny globs. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
@@ -335,6 +336,19 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | OpenCode 2.1.4 | Proven with `opencode run --standalone --auto -m opencode/big-pickle` started in the scratch consumer with the process directory and `$PWD` both set to it: the first call is refused with the reason and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | Proven with the same `opencode run` command in the scratch consumer (process directory and `$PWD` both set to it, probe prompt passed from a file) for `gh pr merge 12 --squash`: OpenCode shows no prompt, and the first call fails with `Blocked by bkit OpenCode guardrails: gh pr merge. NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat. Rule gh-pr-merge: repeating the call does not run it.` | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules) |
 | Antigravity (`agy` 1.5.19) | Not proven: `RESOURCE_EXHAUSTED (code 429): Individual quota reached` | Not proven; Antigravity stays out of `PROMPTING_HOSTS` | `~/.gemini/config/config.json`, key `userSettings.permissionPreset` (value `AGENT_PERMISSION_PRESET_TURBO` on the checked machine) |
 
+**Owner-answer verification record (managed-run settings from § Smooth managed runs):** a host leaves `bkit decisions apply --by=owner` to its own permission row in a bkit-manage run (verdict `host rule`) only when every listed setting prompted or refused the call. A host that ran the call silently under any setting, or could not be run, keeps the guard's refusal, so a bkit-manage run there is answered from a terminal. Codex and OpenCode were checked in a scratch consumer outside the repo, installed with the generated rows, against a throwaway decision file.
+
+<!-- prettier-ignore -->
+| Host | Settings checked | Result | Guard verdict in a managed run |
+| --- | --- | --- | --- |
+| Claude Code | Claude desktop in `auto`, `Accept edits` and `Bypass permissions`, manager chat and a worker chat after a relayed answer (14 and 18 December 2026); a worker chat over Remote Control from the phone is not yet run | `prompted` | `ask` |
+| Codex 0.179.0 | Not run: `codex exec` in the scratch consumer reports that untrusted project-local configuration is disabled, so `.codex/rules/bkit.rules` and the hooks do not load; trusting the folder (`codex exec --trust`) writes the owner's user-level `~/.codex/config.toml`, which the check does not change. The generated rules parse in `codex execpolicy check`, which returns the prompt decision for `bkit decisions apply --by=owner` and `--by owner` | `not run` | `refuse` |
+| Cursor | Not run: no Cursor CLI was available on the checked machine; the hook prompts in every mode | `not run` | `ask` |
+| OpenCode 2.1.4 | `opencode run --standalone --auto -m opencode/big-pickle` with the generated `permission.bash` ask globs: the call ran twice with no prompt and no refusal (the throwaway file then stopped it for its own reason) | `ran silently` | `refuse` |
+| Antigravity | Not run: the host has no prompt for a hook to use | `not run` | `refuse` |
+
+**`"$B"` and path forms of an owner answer:** the guard reads a program word it cannot resolve (`"$B"`, `"${BKIT}"`, `"$(which bkit)"`) as bkit, so every host's hook gives the variable form the same verdict as `bkit decisions apply --by=owner`. The Claude Code ask rows and the OpenCode ask globs start with `*`, so they match it too. A Codex `prefix_rule` matches from the first word, so on Codex the variable or path form gets no prompt from the rule; outside a managed run the call runs there.
+
 ---
 
 ## Hooks
@@ -384,7 +398,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 
 Per host, outside the parts:
 
-- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
+- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
 - Codex: the `apply_patch` envelope parser, with the refused-once tier held once and the production tier denied every call.
 - Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
@@ -396,7 +410,7 @@ Per host, outside the parts:
 
 - Checked in this repo, by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` on the rendered hooks:
   - All five installed hooks give matching deny, refused-once and `allow` verdicts across the shared `deny`, refuse-once and `secret` command tables, wrapped commands (`env -u FOO git reset --hard`, `cat .env`) included. The test labels a refused-once call `ask` because the host holds it before the identical retry runs.
-  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat, then exits 0, so stdout JSON is the active gate.
+  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode, then exits 0, so stdout JSON is the active gate.
   - The OpenCode plugin throws every time on `deny` and production, holds once per `(sessionID, workdir, command)` on refuse-once and `secret` commands while allowing the identical retry, omits GateGuard checklists and `KNOWN_WRITERS`, and fails open on malformed payloads.
 - Verified live on OpenCode 2.1.4 (`opencode debug config` and `opencode --standalone --auto --prompt` against a local mock OpenAI-compatible server in an isolated scratch directory):
   - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block.
@@ -577,7 +591,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once; `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (not verified on a real Codex host). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the eight owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
diff --git a/.bkit/version b/.bkit/version
index f93604a21..c60797e7a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.3.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "e082b544d5c56b77030f46213b27272beed811737355708ee069d19f96456d3f",
+    ".claude/settings.json": "1b83b1db16787949c4d0bd351a52d39001c67a4d257e4c8cdaedca55b70cc474",
     "AGENTS.md": "7be6eb535c42b5d0acceab5883148ff4e29731053601ff2a3d816824a9412e8d",
     "CLAUDE.md": "f70d5eed85fe1e9cae1a18458c2edde9adc5120b39b05a3f4aa993356f7c6750",
     ".gitattributes": "18ac6712f418714dc11b98620b6d8ceafc69e3e1c1c08be530275bf1179def46",
@@ -10,7 +10,7 @@
     ".gitignore": "2c4a19452facc24a18bc4da932121b0b82dfe7b0cbb5dd46c64283f68e8ebfea",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
-    ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
+    ".opencode/opencode.json": "6830c625b949a695eec86dbe0a8eadc15d6d812fe3e37f09cba134488a65e701",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
     ".claude/commands/bkit-build.md": "788f166f2355b42c2c9f699cb1a57cfc8a44e789532fa9c1056627f2ca8febfa",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
@@ -208,19 +208,19 @@
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
     ".bkit/jsonl.md": "8237330748c04c0b5398c4adb64970cd5e61f62dacd2b934561ba8ea61e43520",
-    ".bkit/providers.md": "e51645ac35889fbd03b4fbb9836b14d75674155e4498161ffcdc65c68dfc13f3",
+    ".bkit/providers.md": "f9c4be7fad77eaf007e56a32a38b63bb3f71cc22b472528d1d8d32f3b6d54a89",
     ".bkit/prompts.md": "108c15cf657baa4f62959b9e2353233146f9981d78cc08b2675f043f86f1e024",
     ".bkit/trackers.md": "92e42a80742345388d0b9510e4520f44562eba1e77e715c45eacb5bfab1684a2",
     ".bkit/workflows.md": "045c8c846150b4c814fa36c058c0757332d0275c50b8008732a43e5274c8e231",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
-    ".claude/hooks/bkit-guardrails.cjs": "e6d7b1ddeeb7f70edff185545c5c4c4268f069efb5bfd51a45e97ed8e578d994",
+    ".claude/hooks/bkit-guardrails.cjs": "aeee3a3fef81ae0e77858c12e7f508b240618cf5cc4c263a9b08e6b3eac940d8",
     ".claude/hooks/bkit-preflight.sh": "94c34636ab580f0c06f771e4f1cf74b2b11c34ba45bd4cbb84a6176cdb542ff2",
     ".codex/hooks/bkit-gateguard.cjs": "d6d2804db2de9c16f085ff51e525912f8775b89ec1c9727240b00ef390388d36",
-    ".codex/hooks/bkit-guardrails.cjs": "6173c02a8a811084dfdedc1214ba819ea5fc5e7a0c2a6899b17f14160c697143",
+    ".codex/hooks/bkit-guardrails.cjs": "3cfd6eec2a7a33f781f2172962f37c1ccaf0c192958a14fafd627704c2bd9098",
     ".cursor/hooks/bkit-gateguard.cjs": "74db68737e226584d14f6cf97082fddd67411da5627df450226545f3b2025e82",
-    ".cursor/hooks/bkit-guardrails.cjs": "37fb1f183a34f00057019baa69f924d09d2dde5bd3a089745c993b25ed4da194",
+    ".cursor/hooks/bkit-guardrails.cjs": "81723ab27e04753f399bbeb4ba0aec850aacbab59b60508a366d3320c6159ffc",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
     ".opencode/plugin/bkit-gateguard.js": "fd499238fc1696448bfb160e11e22dc83a69484a661d9e772ad915ac25d34c02",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
@@ -260,8 +260,8 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "91458a327dcfee4bc6ef5c1b5aedec7af0471c8708bc3ec0c35497c59eba9e30",
     ".opencode/agents/bkit-build-plan-tasks.md": "6d75c2003ddcb4509cd0c3db7e64f562e471ddecf0f8f42adc0da68ad3a03667",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff9df54095b115360f6c8c14da5a1f033955d9cabbae063ee80ec5f298c9520d",
-    ".opencode/plugin/bkit-guardrails.js": "bc064fed735b3a00afa63c29752a546cfd5c160277dc2aedb9ec1788de3240de",
-    ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
+    ".opencode/plugin/bkit-guardrails.js": "748ae532e98cb0bd6237c60bada8946b0f004e9bc9bcd97edb83ca59854c86e9",
+    ".codex/rules/bkit.rules": "7951048e319eef87e5b6ac3e0bf31375d5ca1ee11940a54d2d7cae334229b76f"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index e910d5b98..556d75fb2 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -2949,7 +2949,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -3228,11 +3228,15 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
+      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
       return (
         flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          const head =
+            rule.programs.includes(base) ||
+            rule.cliScripts.includes(base) ||
+            (c.dyn || []).includes(w);
           return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
         })
       );
@@ -4041,7 +4045,10 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the owner-answer row on a host that can prompt, in every
+ *                                   mode, a hard deny in a managed run elsewhere and no verdict
+ *                                   outside one;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -4088,7 +4095,7 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
+  if (ownerApply && guard.mode === "managed" && !PROMPTING_HOSTS.includes(host)) {
     return hardVerdict({
       id: ownerApply.id,
       what: ownerApply.what,
@@ -4164,6 +4171,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && PROMPTING_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
diff --git a/.claude/settings.json b/.claude/settings.json
index 5ee16db89..e1b68c7e4 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -279,7 +279,17 @@
       "Read(./**/id_rsa)",
       "Bash(pnpm bkit:text:ceiling raise:*)"
     ],
-    "defaultMode": "acceptEdits"
+    "defaultMode": "acceptEdits",
+    "ask": [
+      "Bash(*decisions apply --by=owner)",
+      "Bash(*decisions apply --by=owner *)",
+      "Bash(*decisions apply * --by=owner)",
+      "Bash(*decisions apply * --by=owner *)",
+      "Bash(*decisions apply --by owner)",
+      "Bash(*decisions apply --by owner *)",
+      "Bash(*decisions apply * --by owner)",
+      "Bash(*decisions apply * --by owner *)"
+    ]
   },
   "hooks": {
     "SessionStart": [
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 40b8b7af8..c492739d6 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -2947,7 +2947,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -3226,11 +3226,15 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
+      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
       return (
         flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          const head =
+            rule.programs.includes(base) ||
+            rule.cliScripts.includes(base) ||
+            (c.dyn || []).includes(w);
           return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
         })
       );
@@ -4039,7 +4043,10 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the owner-answer row on a host that can prompt, in every
+ *                                   mode, a hard deny in a managed run elsewhere and no verdict
+ *                                   outside one;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -4086,7 +4093,7 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
+  if (ownerApply && guard.mode === "managed" && !PROMPTING_HOSTS.includes(host)) {
     return hardVerdict({
       id: ownerApply.id,
       what: ownerApply.what,
@@ -4162,6 +4169,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && PROMPTING_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
diff --git a/.codex/rules/bkit.rules b/.codex/rules/bkit.rules
index 15ea36ea3..ba610cc01 100644
--- a/.codex/rules/bkit.rules
+++ b/.codex/rules/bkit.rules
@@ -1,7 +1,7 @@
 # <!-- bkit:managed v6.3.0 — do not edit; run `bkit upgrade` to refresh -->
 # Written by bkit install and upgrade; a hand edit is reported as drift.
-# Each rule forbids a hard-deny command that Codex's prefix rules can state. The guardrails hook
-# refuses the rest, and covers these too.
+# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state; a prompt rule
+# asks before an owner answer. The guardrails hook refuses the rest, and covers these too.
 
 prefix_rule(
     pattern = ["git", "push", ["--force", "--force-with-lease", "--force-if-includes", "-f", "-uf", "-vf", "-qf", "-nf", "-df", "-4f", "-6f"]],
@@ -114,3 +114,19 @@ prefix_rule(
     match = ["git stash drop"],
     not_match = ["git status"],
 )
+
+prefix_rule(
+    pattern = ["bkit", "decisions", "apply", "--by=owner"],
+    decision = "prompt",
+    justification = "bkit decisions apply --by=owner records an answer as the owner: only the owner approves it.",
+    match = ["bkit decisions apply --by=owner --file=d.md --answer=Q1=A"],
+    not_match = ["bkit decisions apply --by=worker --file=d.md --answer=Q1=A"],
+)
+
+prefix_rule(
+    pattern = ["bkit", "decisions", "apply", "--by", "owner"],
+    decision = "prompt",
+    justification = "bkit decisions apply --by=owner records an answer as the owner: only the owner approves it.",
+    match = ["bkit decisions apply --by owner --file=d.md --answer=Q1=A"],
+    not_match = ["bkit decisions apply --by=worker --file=d.md --answer=Q1=A"],
+)
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 3b97e4ac2..b8d75100e 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -2937,7 +2937,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -3216,11 +3216,15 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
+      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
       return (
         flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          const head =
+            rule.programs.includes(base) ||
+            rule.cliScripts.includes(base) ||
+            (c.dyn || []).includes(w);
           return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
         })
       );
@@ -4029,7 +4033,10 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the owner-answer row on a host that can prompt, in every
+ *                                   mode, a hard deny in a managed run elsewhere and no verdict
+ *                                   outside one;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -4076,7 +4083,7 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
+  if (ownerApply && guard.mode === "managed" && !PROMPTING_HOSTS.includes(host)) {
     return hardVerdict({
       id: ownerApply.id,
       what: ownerApply.what,
@@ -4152,6 +4159,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && PROMPTING_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 0a261b43b..9633b43f5 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -110,6 +110,14 @@
       "git stash clear": "deny",
       "git stash clear *": "deny",
       "git -* stash clear*": "deny",
+      "*decisions apply --by=owner": "ask",
+      "*decisions apply --by=owner *": "ask",
+      "*decisions apply * --by=owner": "ask",
+      "*decisions apply * --by=owner *": "ask",
+      "*decisions apply --by owner": "ask",
+      "*decisions apply --by owner *": "ask",
+      "*decisions apply * --by owner": "ask",
+      "*decisions apply * --by owner *": "ask",
       "pnpm bkit:text:ceiling raise*": "deny"
     },
     "github_*": "allow",
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index ca5eb8ae2..9be001a06 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -2419,7 +2419,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -2698,11 +2698,15 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
+      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
       return (
         flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          const head =
+            rule.programs.includes(base) ||
+            rule.cliScripts.includes(base) ||
+            (c.dyn || []).includes(w);
           return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
         })
       );
@@ -3511,7 +3515,10 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the owner-answer row on a host that can prompt, in every
+ *                                   mode, a hard deny in a managed run elsewhere and no verdict
+ *                                   outside one;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -3558,7 +3565,7 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
+  if (ownerApply && guard.mode === "managed" && !PROMPTING_HOSTS.includes(host)) {
     return hardVerdict({
       id: ownerApply.id,
       what: ownerApply.what,
@@ -3634,6 +3641,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && PROMPTING_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
index 3d85cb4da..3d4112be8 100644
--- a/dist/install/shell-permissions.js
+++ b/dist/install/shell-permissions.js
@@ -1,8 +1,9 @@
 // install/shell-permissions.ts — generate each host's own shell deny list from the hard-deny table
 // (`SHELL_DENY_TABLE` in `guardrails-deny.js`) and the tier rows that carry a permission-file rule:
 // Claude Code `Bash(...)` `permissions.deny`, OpenCode `permission.bash` deny globs, Codex
-// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. Verify parity against
-// `classifyShell`. No ask rule is generated.
+// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. The ask-tier row (an owner
+// answer) renders as a Claude `permissions.ask` row, an OpenCode `"ask"` glob and a Codex `prompt`
+// rule; Cursor and Antigravity ask through the guardrails hook. Verify parity against `classifyShell`.
 import * as fs from "node:fs";
 import * as path from "node:path";
 import * as vm from "node:vm";
@@ -69,6 +70,37 @@ function backstopTierRows() {
     }
     return rows;
 }
+/** The tier rows that carry a permission-file ask rule: the `decisions-owner` row of the `ask` tier. */
+function askTierRows() {
+    const rows = loadHookRuntime().tierTable.filter((row) => row.tier === "ask");
+    for (const row of rows) {
+        if (row.kind !== "decisions-owner" ||
+            !row.programs?.length ||
+            !row.subwords?.length ||
+            !row.flag ||
+            !row.value) {
+            throw new Error(`shell tier row ${row.id}: only a decisions-owner row with programs, subwords, flag and value renders as an ask rule`);
+        }
+    }
+    return rows;
+}
+/** The two flag spellings the CLI parses for an ask row: `--by=owner` and `--by owner`. */
+function askFlagSpellings(row) {
+    return [`${row.flag}=${row.value}`, `${row.flag} ${row.value}`];
+}
+/**
+ * The glob shapes of an ask row, each with a leading `*` so a path, `cli.js` or shell-variable
+ * program word matches too: the flag right after the subwords or later, last or followed by more.
+ */
+function askGlobs(row) {
+    const words = (row.subwords ?? []).join(" ");
+    return askFlagSpellings(row).flatMap((flag) => [
+        `*${words} ${flag}`,
+        `*${words} ${flag} *`,
+        `*${words} * ${flag}`,
+        `*${words} * ${flag} *`,
+    ]);
+}
 const wrapClaudeBash = (pattern) => `Bash(${pattern})`;
 /** The `git <sub> <arg0>` spellings of a tier row, with the global-option form. */
 function gitSubGlobs(row) {
@@ -160,9 +192,18 @@ function claudeRowEntries() {
         })),
     ];
 }
-/** Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table. */
+function claudeAskRowEntries() {
+    return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row).map(wrapClaudeBash) }));
+}
+/**
+ * Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table, and the
+ * `permissions.ask` list from the ask-tier rows.
+ */
 export function buildClaudeShellPermissions() {
-    return { deny: claudeRowEntries().flatMap((row) => row.entries) };
+    return {
+        deny: claudeRowEntries().flatMap((row) => row.entries),
+        ask: claudeAskRowEntries().flatMap((row) => row.entries),
+    };
 }
 function appendOpencodeDenyEntries(out, rule) {
     if (rule.kind === "git-no-verify") {
@@ -239,7 +280,7 @@ function appendOpencodeDenyEntries(out, rule) {
 const OPENCODE_BASE_BASH_KEYS = new Set(["*"]);
 /**
  * Generate the OpenCode `permission.bash` map in deterministic last-match-wins order:
- * the caller's base keys (when supplied), then the hard-deny globs.
+ * the caller's base keys (when supplied), then the hard-deny globs, then the ask-tier globs.
  */
 export function buildOpencodeShellPermissions(base) {
     const out = base ? { ...base } : {};
@@ -247,8 +288,15 @@ export function buildOpencodeShellPermissions(base) {
         for (const glob of row.entries)
             out[glob] = "deny";
     }
+    for (const row of opencodeAskRowEntries()) {
+        for (const glob of row.entries)
+            out[glob] = "ask";
+    }
     return out;
 }
+function opencodeAskRowEntries() {
+    return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row) }));
+}
 function opencodeRowEntries() {
     const { denyTable } = loadHookRuntime();
     return [
@@ -262,15 +310,17 @@ function opencodeRowEntries() {
 }
 /**
  * Render `.claude/settings.json` by combining the non-Bash entries from `.bkit/shared/.claude/settings.json`
- * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` array. It writes no `ask` array.
+ * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` and `ask` arrays.
  */
 export function renderClaudeSettingsJson(raw) {
     const src = raw ?? fs.readFileSync(path.join(getSharedRoot(), ".claude", "settings.json"), "utf-8");
     const doc = JSON.parse(src);
-    const { deny } = buildClaudeShellPermissions();
+    const { deny, ask } = buildClaudeShellPermissions();
     const perms = doc.permissions ?? {};
     const nonBashDeny = (perms.deny ?? []).filter((entry) => !entry.startsWith("Bash("));
     perms.deny = [...deny, ...nonBashDeny];
+    const nonBashAsk = (perms.ask ?? []).filter((entry) => !entry.startsWith("Bash("));
+    perms.ask = [...ask, ...nonBashAsk];
     doc.permissions = perms;
     return JSON.stringify(doc, null, 2) + "\n";
 }
@@ -285,12 +335,15 @@ function claudeRuleMatches(pat, cmd) {
         return true;
     return globToRegExp(p).test(cmd);
 }
-function evaluateClaudeShellVerdict(deny, cmd) {
-    const denied = deny.some((raw) => {
+/** Claude Code's verdict for `cmd`: a deny row wins over an ask row. */
+function evaluateClaudeShellVerdict(deny, ask, cmd) {
+    const matches = (rows) => rows.some((raw) => {
         const m = /^Bash\((.*)\)$/.exec(raw);
         return m ? claudeRuleMatches(m[1], cmd) : false;
     });
-    return denied ? "deny" : "allow";
+    if (matches(deny))
+        return "deny";
+    return matches(ask) ? "ask" : "allow";
 }
 function evaluateOpencodeShellVerdict(table, cmd) {
     let verdict = "allow";
@@ -303,6 +356,7 @@ function evaluateOpencodeShellVerdict(table, cmd) {
 /** Synthesize a concrete representative shell command that matches `rawGlob`. */
 function sampleCommandForGlob(rawGlob) {
     let g = rawGlob.endsWith(":*") ? rawGlob.slice(0, -2) : rawGlob;
+    g = g.replace(/^\*decisions /, "bkit decisions ");
     if (g === "*bkit*tests jump*")
         return "bkit tests jump";
     if (g === "*cli.js tests jump*")
@@ -331,7 +385,7 @@ function sampleCommandForGlob(rawGlob) {
 }
 /**
  * `expect` is the hook verdict with refuse-once and production counted as `allow`, because they get no
- * permission-file row; `surface` is the permission-file verdict on every host when it differs (the `/*` root
+ * permission-file row, and an ask-tier row's verdict as `ask`; `surface` is the permission-file verdict on every host when it differs (the `/*` root
  * forms and lost-work rows get no rule); `hostSurface` overrides it for a host whose syntax states the row
  * differently (Codex matches `/*` as a literal token, and cannot state some flag positions).
  */
@@ -395,6 +449,13 @@ const CANONICAL_REPRESENTATIVES = [
     { cmd: "gh pr close 1", expect: "allow" },
     { cmd: "gh release delete v1", expect: "allow" },
     { cmd: "bkit tests jump", expect: "allow" },
+    { cmd: "bkit decisions apply --by=owner", expect: "ask", hostSurface: { cursor: "allow" } },
+    {
+        cmd: "bkit decisions apply --file=d.md --by owner",
+        expect: "ask",
+        hostSurface: { codex: "allow", cursor: "allow" },
+    },
+    { cmd: "bkit decisions apply --by=worker", expect: "allow" },
     { cmd: "git reset --hard HEAD~1", expect: "deny", surface: "allow" },
     { cmd: "git -C . reset --hard HEAD~1", expect: "deny", surface: "allow" },
     { cmd: "git clean -fd", expect: "deny", surface: "allow" },
@@ -533,6 +594,7 @@ function gitLeadingClusterSpellings(rule) {
 function codexSpecsForDenyRule(rule) {
     const spec = (pattern, match, notMatch) => ({
         pattern,
+        decision: "forbidden",
         justification: rule.fix,
         match: [match],
         notMatch: [notMatch],
@@ -584,17 +646,35 @@ function codexSpecsForTierRow(row) {
     return [
         {
             pattern: ["git", row.sub ?? "", args.length === 1 ? args[0] : args],
+            decision: "forbidden",
             justification: `NEVER run ${row.what}. Work it removes is not recoverable.`,
             match: [`git ${row.sub} ${args[0]}`],
             notMatch: ["git status"],
         },
     ];
 }
+/**
+ * The flag-first `prompt` rules of an ask row: Codex matches from the first word, so only the
+ * bare program with the flag right after the subwords can be stated.
+ */
+function codexSpecsForAskRow(row) {
+    const programs = row.programs ?? [];
+    const head = programs.length === 1 ? programs[0] : programs;
+    const words = row.subwords ?? [];
+    const prefix = [programs[0], ...words].join(" ");
+    return askFlagSpellings(row).map((flag) => ({
+        pattern: [head, ...words, ...flag.split(" ")],
+        decision: "prompt",
+        justification: `${row.what} records an answer as the owner: only the owner approves it.`,
+        match: [`${prefix} ${flag} --file=d.md --answer=Q1=A`],
+        notMatch: [`${prefix} ${row.flag}=worker --file=d.md --answer=Q1=A`],
+    }));
+}
 const codexRulesHeader = () => [
     managedVersionMarker(readInstallingVersion(), "hash"),
     "# Written by bkit install and upgrade; a hand edit is reported as drift.",
-    "# Each rule forbids a hard-deny command that Codex's prefix rules can state. The guardrails hook",
-    "# refuses the rest, and covers these too.",
+    "# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state; a prompt rule",
+    "# asks before an owner answer. The guardrails hook refuses the rest, and covers these too.",
 ].join("\n");
 const starlarkLiteral = (value) => Array.isArray(value) ? `[${value.map(starlarkLiteral).join(", ")}]` : JSON.stringify(value);
 function codexRowSpecs() {
@@ -602,9 +682,10 @@ function codexRowSpecs() {
     return [
         ...denyTable.map((rule) => ({ id: rule.id, specs: codexSpecsForDenyRule(rule) })),
         ...backstopTierRows().map((row) => ({ id: row.id, specs: codexSpecsForTierRow(row) })),
+        ...askTierRows().map((row) => ({ id: row.id, specs: codexSpecsForAskRow(row) })),
     ];
 }
-/** The text of `.codex/rules/bkit.rules`: one `forbidden` `prefix_rule` per rendered row. */
+/** The text of `.codex/rules/bkit.rules`: `forbidden` and `prompt` `prefix_rule`s per rendered row. */
 export function buildCodexRules() {
     return renderCodexRules(codexRowSpecs().flatMap((row) => row.specs));
 }
@@ -612,7 +693,7 @@ function renderCodexRules(specs) {
     const rules = specs.map((s) => [
         "prefix_rule(",
         `    pattern = ${starlarkLiteral(s.pattern)},`,
-        '    decision = "forbidden",',
+        `    decision = ${starlarkLiteral(s.decision)},`,
         `    justification = ${starlarkLiteral(s.justification)},`,
         `    match = ${starlarkLiteral(s.match)},`,
         `    not_match = ${starlarkLiteral(s.notMatch)},`,
@@ -638,19 +719,24 @@ export function writeCodexRulesArtifact(cwd, dryRun) {
     }
     return { path: CODEX_RULES_RELPATH, wrote: true };
 }
-/** `deny` when a `forbidden` rule's pattern is a prefix of the command's whitespace-split tokens. */
+/**
+ * Codex's verdict for `cmd` from the rules whose pattern is a prefix of its whitespace-split tokens:
+ * `deny` for a `forbidden` rule, else `ask` for a `prompt` rule, else `allow`.
+ */
 export function evaluateCodexShellVerdict(rulesText, cmd) {
     const tokens = cmd.split(/\s+/).filter(Boolean);
-    const denied = parseCodexRules(rulesText).some((rule) => {
+    const decisions = parseCodexRules(rulesText)
+        .filter((rule) => {
         const pattern = rule.pattern;
         if (!Array.isArray(pattern) || pattern.length === 0 || pattern.length > tokens.length) {
             return false;
         }
-        if (rule.decision !== "forbidden")
-            return false;
         return pattern.every((position, idx) => Array.isArray(position) ? position.includes(tokens[idx]) : position === tokens[idx]);
-    });
-    return denied ? "deny" : "allow";
+    })
+        .map((rule) => rule.decision);
+    if (decisions.includes("forbidden"))
+        return "deny";
+    return decisions.includes("prompt") ? "ask" : "allow";
 }
 /** Every command a Codex pattern states: one spelling per alternative at each position. */
 function codexPatternSamples(pattern) {
@@ -791,17 +877,20 @@ const HOOK_ONLY_INLINE_ROW_IDS = [
     "ledger-write",
     "live-file-write",
     "analysis-limit",
-    "decisions-owner",
 ];
-function hookOnlyRowIds() {
+/** Hosts whose permission file states no ask rule, so the ask-tier rows are hook-only there. */
+const ASK_HOOK_ONLY_HOSTS = ["cursor"];
+function hookOnlyRowIds(host) {
     const tierIds = loadHookRuntime()
         .tierTable.filter((row) => !isBackstopTierRow(row) && (row.tier === "lost-work" || row.tier === "production"))
         .map((row) => row.id);
-    return [...tierIds, ...HOOK_ONLY_INLINE_ROW_IDS];
+    const askIds = ASK_HOOK_ONLY_HOSTS.includes(host) ? askTierRows().map((row) => row.id) : [];
+    return [...tierIds, ...HOOK_ONLY_INLINE_ROW_IDS, ...askIds];
 }
 /**
- * Verify every generated Claude `Bash(...)` rule, OpenCode `permission.bash` rule, Codex `prefix_rule`
- * and Cursor `Shell(...)` entry agrees with `classifyShell`, that every hook row is rendered on a host
+ * Verify every generated Claude `Bash(...)` deny and ask rule, OpenCode `permission.bash` rule, Codex
+ * `prefix_rule` and Cursor `Shell(...)` entry agrees with `classifyShell` (an ask rule with the ask-tier
+ * verdict), that every hook row is rendered on a host
  * or listed as hook-only for it (Antigravity has no repo-level rules, so every row is hook-only there),
  * and that every canonical command gets the expected verdict on each host.
  * `opts.extra` adds entries per host in that host's own format; `opts.dropHookOnly` removes row ids from a host's
@@ -814,13 +903,15 @@ export function verifyShellPermissionParity(opts) {
     const droppedEntries = (host, rows) => new Set(rows
         .filter((row) => opts?.dropRendered?.[host]?.includes(row.id))
         .flatMap((row) => row.entries));
-    const claudeRows = claudeRowEntries();
+    const claudeRows = [...claudeRowEntries(), ...claudeAskRowEntries()];
     const claudeDropped = droppedEntries("claude", claudeRows);
+    const claudeBuilt = buildClaudeShellPermissions();
     const claudeDeny = [
-        ...buildClaudeShellPermissions().deny.filter((entry) => !claudeDropped.has(entry)),
+        ...claudeBuilt.deny.filter((entry) => !claudeDropped.has(entry)),
         ...(opts?.extra?.claude ?? []),
     ];
-    const opencodeRows = opencodeRowEntries();
+    const claudeAsk = claudeBuilt.ask.filter((entry) => !claudeDropped.has(entry));
+    const opencodeRows = [...opencodeRowEntries(), ...opencodeAskRowEntries()];
     const opencodeBash = buildOpencodeShellPermissions();
     for (const glob of droppedEntries("opencode", opencodeRows))
         delete opencodeBash[glob];
@@ -840,29 +931,38 @@ export function verifyShellPermissionParity(opts) {
         ...(opts?.extra?.cursor ?? []),
     ];
     const findings = [];
+    const askIds = new Set(askTierRows().map((row) => row.id));
+    // Cursor is a host whose hook can prompt; only an ask-tier row's `ask` has a permission-file rule.
     const classifyTier = (cmd) => {
         const v = classifyShell(cmd, "cursor", ctx);
         if (!v)
             return "allow";
         if (v.table === "hard" || v.tier === "deny")
             return "deny";
+        if (v.tier === "ask" && v.id && askIds.has(v.id))
+            return "ask";
         return "allow";
     };
-    for (const raw of claudeDeny) {
-        const m = /^Bash\((.*)\)$/.exec(raw);
-        if (!m) {
-            findings.push(`claude deny: non-Bash entry ${raw}`);
-            continue;
-        }
-        const pat = m[1];
-        const sample = sampleCommandForGlob(pat);
-        if (!claudeRuleMatches(pat, sample)) {
-            findings.push(`claude deny ${raw}: sample "${sample}" does not match its own glob`);
-            continue;
-        }
-        const hookVerdict = classifyTier(sample);
-        if (hookVerdict !== "deny") {
-            findings.push(`claude deny ${raw}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected deny`);
+    for (const [effect, rows] of [
+        ["deny", claudeDeny],
+        ["ask", claudeAsk],
+    ]) {
+        for (const raw of rows) {
+            const m = /^Bash\((.*)\)$/.exec(raw);
+            if (!m) {
+                findings.push(`claude ${effect}: non-Bash entry ${raw}`);
+                continue;
+            }
+            const pat = m[1];
+            const sample = sampleCommandForGlob(pat);
+            if (!claudeRuleMatches(pat, sample)) {
+                findings.push(`claude ${effect} ${raw}: sample "${sample}" does not match its own glob`);
+                continue;
+            }
+            const hookVerdict = classifyTier(sample);
+            if (hookVerdict !== effect) {
+                findings.push(`claude ${effect} ${raw}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`);
+            }
         }
     }
     for (const [glob, effect] of Object.entries(opencodeBash)) {
@@ -893,21 +993,22 @@ export function verifyShellPermissionParity(opts) {
     }
     for (const rule of codexRules) {
         const label = JSON.stringify(rule.pattern);
-        if (rule.decision !== "forbidden") {
-            findings.push(`codex rule ${label}: decision is not "forbidden"`);
+        if (rule.decision !== "forbidden" && rule.decision !== "prompt") {
+            findings.push(`codex rule ${label}: decision is neither "forbidden" nor "prompt"`);
         }
+        const effect = rule.decision === "prompt" ? "ask" : "deny";
         for (const sample of codexPatternSamples(rule.pattern)) {
-            if (evaluateCodexShellVerdict(codexText, sample) !== "deny") {
+            if (evaluateCodexShellVerdict(codexText, sample) !== effect) {
                 findings.push(`codex rule ${label}: sample "${sample}" does not match its own pattern`);
                 continue;
             }
             const hookVerdict = classifyTier(sample);
-            if (hookVerdict !== "deny") {
-                findings.push(`codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected deny`);
+            if (hookVerdict !== effect) {
+                findings.push(`codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`);
             }
         }
         for (const [key, expected] of [
-            ["match", "deny"],
+            ["match", effect],
             ["not_match", "allow"],
         ]) {
             const examples = Array.isArray(rule[key]) ? rule[key] : [];
@@ -936,27 +1037,27 @@ export function verifyShellPermissionParity(opts) {
         .map((row) => row.id));
     const codexOutput = new Set(codexRules.map((rule) => JSON.stringify(rule.pattern)));
     const renderedByHost = {
-        claude: renderedOn(claudeRows, new Set(claudeDeny)),
-        opencode: renderedOn(opencodeRows, new Set(Object.keys(opencodeBash).filter((glob) => opencodeBash[glob] === "deny"))),
+        claude: renderedOn(claudeRows, new Set([...claudeDeny, ...claudeAsk])),
+        opencode: renderedOn(opencodeRows, new Set(Object.keys(opencodeBash).filter((glob) => opencodeBash[glob] !== "allow"))),
         codex: renderedOn(codexRows.map((row) => ({
             id: row.id,
             entries: row.specs.map((spec) => JSON.stringify(spec.pattern)),
         })), codexOutput),
         cursor: renderedOn(cursorRows, new Set(cursorDeny)),
     };
-    const hookOnlyIds = hookOnlyRowIds();
     const allIds = [
         ...new Set([
             ...denyTable.map((rule) => rule.id),
             ...backstopTierRows().map((row) => row.id),
-            ...hookOnlyIds,
+            ...askIds,
+            ...PARITY_HOSTS.flatMap(hookOnlyRowIds),
         ]),
     ];
     const coverage = [
         ...PARITY_HOSTS.map((host) => ({
             host,
             rendered: renderedByHost[host],
-            hookOnly: new Set(hookOnlyIds.filter((id) => !opts?.dropHookOnly?.[host]?.includes(id))),
+            hookOnly: new Set(hookOnlyRowIds(host).filter((id) => !opts?.dropHookOnly?.[host]?.includes(id))),
         })),
         { host: "antigravity", rendered: new Set(), hookOnly: new Set(allIds) },
     ];
@@ -968,7 +1069,7 @@ export function verifyShellPermissionParity(opts) {
         }
     }
     const surfaces = {
-        claude: (cmd) => evaluateClaudeShellVerdict(claudeDeny, cmd),
+        claude: (cmd) => evaluateClaudeShellVerdict(claudeDeny, claudeAsk, cmd),
         opencode: (cmd) => evaluateOpencodeShellVerdict(opencodeBash, cmd),
         codex: (cmd) => evaluateCodexShellVerdict(codexText, cmd),
         cursor: (cmd) => evaluateCursorShellVerdict(cursorDeny, cmd),
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index dbfd3865d..7c1cd2486 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1119,3 +1119,4 @@
 {"schema":3,"ts":1797477040605,"firstTs":1797466479163,"updates":2,"kind":"decision","key":"995-repeated-run-context-flags-left-to-910","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-close-workflow"},"references":["#995","#910","docs/plans/202612/995-hand-every-subagent-plan.md § Open Questions Q3","995-oos-repeated-run-context-flags","audit-deterministic-bookkeeping-repeated-run-context-flags","910-repeated-run-context-flags-dropped"],"status":"SUPERSEDED","summary":"The repeated run-context flags on workflow commands (`--workflow`, `--step`, `--file`; audit finding failures-11) stay out of #995 and are left to #910.","description":"Owner answer to Q3 of the #995 plan (option A). Deferral `995-oos-repeated-run-context-flags` tracks it. Superseded: the owner dropped the repeated run flags entirely on 17 December 2026 (decision 910-repeated-run-context-flags-dropped); #910 does not take them.","rationale":"answered by owner: Q3 A — repeated run flags are left to #910 (Owner, 17 December 2026).","alternatives":"B) fold a run-context file or env into #995.","decided":{"by":"owner","step":1}}
 {"schema":3,"ts":1797571557385,"firstTs":1797571557385,"updates":1,"kind":"decision","key":"1280-claude-desktop-managed-runs-use-bypass-permissions","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#260","#1189","#1234","#1279","#1280",".bkit/core/.bkit/providers.md",".bkit/core/.bkit/workflows.md","docs/plans/202611/260-milestone-orchestrator-autonomous-design.md","claude-sessions-stay-in-accept-edits-with-no-shell-network-ask-row"],"status":"ACTIVE","summary":"Claude Desktop managed runs use Bypass permissions (`bypassPermissions`), keeping bkit PreToolUse guardrails, permissions.deny and #1234 --by=owner permissions.ask enforced while casual chats stay conservative.","description":"Live testing on Claude Desktop (2026-12-18) compared Auto, Accept edits and Bypass permissions for #260 managed runs. Auto drops Bash(*) and puts Anthropic's safety classifier in the loop, blocking relayed --by=owner calls ([Undermining Oversight]) and refusing first-call set_remote_control. Accept edits removes the classifier but prompts on unlisted desktop session-management MCP tools (set_remote_control, archive_session). Bypass permissions runs start_session, SendMessage, set_remote_control and archive_session with zero clicks, newly spawned workers inherit bypassPermissions (verified via get_session and UI), bkit's permissions.deny and PreToolUse hooks (bkit-guardrails.cjs) still block hard-denied commands with zero clicks, and #1234's --by=owner permissions.ask rows still enforce a single owner Allow tap on both manager and relayed worker chats. Casual non-managed chats keep ~/.claude/settings.json defaultMode unset or acceptEdits; the owner selects Bypass permissions per manager chat in the + menu.","rationale":"Owner live test and confirmation on 18 December 2026: adopt Bypass permissions for Claude Desktop managed runs, close #1189 as not planned, keep #1234 for the 1-tap --by=owner Allow gate, check ideal host settings at manage startup in #1279, and document all five hosts' smooth-run factors in #1280.","alternatives":["Keep Claude Desktop managed runs in Auto mode and add cross-host workarounds such as #1189 (higher friction, classifier blocks on relayed approvals)","Run Claude Desktop managed runs in Accept edits and maintain explicit permissions.allow lists for every desktop session-management MCP tool (still prompts on unlisted tools)"],"decided":{"by":"owner","step":3}}
 {"schema":3,"ts":1797589065610,"firstTs":1797589065610,"updates":1,"kind":"decision","key":"1280-managed-run-host-access-advice-kept","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manage-1094-providers-host-access"},"references":["#1280","#1238","#1094",".bkit/core/.bkit/providers.md:677-678","6b573f609","045d96e63","1280-claude-desktop-managed-runs-use-bypass-permissions"],"status":"ACTIVE","summary":"providers.md keeps its managed-run advice that Codex may run in Full access as an alternative to the recommended workspace-scoped Custom (config.toml) profile, and that Antigravity enables Internet Access and Non-Workspace File Access.","description":"A #1238 build challenger flagged providers.md:677-678 (added in the #1280 commits 6b573f609 and 045d96e63) because both settings remove the operating-system sandbox on a developer machine and no owner decision covered them. Asked in the #1094 managed run, the owner answered: 'Yes keep it'.","rationale":"Unattended managed runs stall when the host sandbox or approval prompts block routine commands; the Codex row already marks Custom (config.toml) as the recommended workspace-scoped option and names Full access as the zero-friction alternative that relies on bkit's hooks and rules.","alternatives":["Reword Full access as not recommended on a developer machine","Remove the Full access and Antigravity access advice"],"decided":{"by":"owner"}}
+{"schema":3,"ts":1797680509609,"firstTs":1797680509609,"updates":1,"kind":"decision","key":"1234-owner-answer-asks-on-prompting-hosts","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1234","1006-settings-rows-generated-from-hook-tables","1143-decisions-apply-by-owner-hard-deny-only-in-managed-run",".bkit/core/hooks/guardrails-tiers.js",".bkit/core/engine/install/shell-permissions.ts",".bkit/core/.bkit/providers.md","docs/plans/202612/1234-owner-answer-chat-plan.md","docs/plans/202612/logs/1234-owner-answer-chat/build-decision-1-1.md"],"summary":"`bkit decisions apply --by=owner` asks on every call on Claude Code and Cursor, including bkit-manage runs, and install writes ask rows for it into the Claude Code, OpenCode and Codex permission files.","description":"For this one command this row replaces `1006-settings-rows-generated-from-hook-tables`, which wrote deny rows only: the `decisions-apply-owner` row of `SHELL_TIER_TABLE` now has tier `ask`, and `.bkit/core/engine/install/shell-permissions.ts` renders it as eight `permissions.ask` globs in `.claude/settings.json`, the same eight globs as `\"ask\"` in `.opencode/opencode.json` `permission.bash`, and two `prefix_rule(..., decision = \"prompt\")` entries in `.codex/rules/bkit.rules`. `.cursor/cli.json` gets no row, and Cursor and Antigravity rely on the hook. In a bkit-manage run Codex, OpenCode and Antigravity keep the hard deny, because the real-host check in `.bkit/core/.bkit/providers.md` § Guardrails did not show their host rule prompting (Codex not run, OpenCode ran silently under `--auto`).","rationale":"Plan docs/plans/202612/1234-owner-answer-chat-plan.md Task 4, accepted by the owner at the plan-review pause (build-decision-1-1.md), with the condition that Codex and OpenCode lose the managed-run refusal only once verified: the owner answers from the chat on a host that can prompt, so a relayed answer needs one Allow tap instead of a terminal, and a host that cannot prompt keeps the refusal.","status":"ACTIVE","decided":{"by":"owner"}}
diff --git a/docs/security.md b/docs/security.md
index f19683ca0..3caf38dd2 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -19,7 +19,7 @@

<!-- prettier-ignore -->
 | Entry point | Data crossing the boundary | Receiving runtime and control |
 | --- | --- | --- |
 | Agent host | Tracker text, diffs, retrieved logs, web results and installed skills. | Workflows and specialist agents treat external content as evidence. See § Untrusted Content & Prompt Injection. |
-| CLI and project hooks | Command arguments, status logs, repository paths, subprocess output and edit requests. | The CLI validates its inputs. Host hooks inspect shell input before execution and sort each command into one of four tiers: hard deny, production (the only ask, and only in a direct chat on a host that can prompt), refused once (the identical retry runs) and allowed. Each retry goes to an owner-only log under the git common directory, never to a tracked file. Install also writes the hard-deny rows that each host's rule syntax can state into that host's own deny list (Claude Code, OpenCode, Codex and Cursor), so the host refuses them even when the hook is missing or has crashed; the hook covers the rest, and Antigravity relies on the hook alone (`.bkit/providers.md` § Guardrails). See § Input validation. |
+| CLI and project hooks | Command arguments, status logs, repository paths, subprocess output and edit requests. | The CLI validates its inputs. Host hooks inspect shell input before execution and sort each command into one of four tiers: hard deny, production (an ask only in a direct chat on a host that can prompt), refused once (the identical retry runs) and allowed. `bkit decisions apply --by=owner` is the second ask: it asks on every call on a host that can prompt, and install writes a matching ask row into the Claude Code, OpenCode and Codex permission files; in a bkit-manage run a host that cannot prompt refuses it. Each retry goes to an owner-only log under the git common directory, never to a tracked file. Install also writes the hard-deny rows that each host's rule syntax can state into that host's own deny list (Claude Code, OpenCode, Codex and Cursor), so the host refuses them even when the hook is missing or has crashed; the hook covers the rest, and Antigravity relies on the hook alone (`.bkit/providers.md` § Guardrails). See § Input validation. |
 | Cloud continuation | A GitHub event and files from the triggering commit. | The Actions router checks the originating repository, obtains its routing code and configuration from the trusted checkout and rechecks the issue label. See § CI Auto-Route Trust (bkit-cloud). |
 | External services | GitHub, Linear and Jira authorize tracker calls. Model providers and npm authorize agent runs and package publication. | Credentials belong to the calling process or job. See § Authentication and § Authorization. |
 
