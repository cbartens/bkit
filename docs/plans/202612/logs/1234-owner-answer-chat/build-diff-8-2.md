diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 50924d731..68a747732 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -3270,6 +3270,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3281,18 +3295,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head =
-            rule.programs.includes(base) ||
-            rule.cliScripts.includes(base) ||
-            (c.dyn || []).includes(w);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4093,6 +4096,88 @@ const PROMPTING_HOSTS = ["claude", "cursor"];
  */
 const MANAGED_OWNER_ASK_HOSTS = ["claude"];
 
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit) {
+  const m = OWNER_STANDARD_FORM.exec(text);
+  if (!m || m[1] !== bkit) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4106,11 +4191,13 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the owner-answer row on a host that can prompt, in chat
- *                                   and workflow modes, and in a managed run only on a host in
- *                                   `MANAGED_OWNER_ASK_HOSTS` (a hard deny there elsewhere); no
- *                                   verdict outside a managed run on other hosts. An owner answer
- *                                   chained with another guarded command is a hard deny;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   that can prompt, in chat and workflow modes, and in a
+ *                                   managed run only on a host in `MANAGED_OWNER_ASK_HOSTS` (a
+ *                                   hard deny there elsewhere); no verdict outside a managed run
+ *                                   on other hosts. An owner answer chained with another guarded
+ *                                   command, or in any other form, is a hard deny whose `fix`
+ *                                   names the standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -4170,6 +4257,14 @@ function classifyShell(c, host, ctx) {
         fix: "Run the owner answer as a call of its own, with no other command in the same call.",
       });
     }
+    const bkit = ownerBkitPath(ctx);
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+      });
+    }
   }
   if (ownerApply && guard.mode === "managed" && !MANAGED_OWNER_ASK_HOSTS.includes(host)) {
     return hardVerdict({
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index c4598d709..4b24ca498 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -319,8 +319,8 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and fires in a direct chat and a workflow, and in a bkit-manage run on Claude Code; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule`. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host; the agent runs the owner answer as a call of its own | Claude Code: hook plus generated `permissions.ask` rows, each starting with a bkit program form (`bkit`, the paths `./*/bkit`, `../*/bkit`, `node_modules/*/bkit` and `/*/bkit`, each also quoted, `node */cli.js` and `node "*/cli.js"` (also `cli.ts`), `tsx */cli.ts`, `pnpm tsx */cli.ts`, `pnpm exec tsx */cli.ts`, `pnpm bkit`, `pnpm -s bkit`, `pnpm exec bkit`, `npx bkit`, `npx @cbartens/bkit`, and each after `cd * &&` or `cd *;`) and ending in one of the four flag shapes of the spellings `--by=owner`, `--by owner`, a quoted value (`--by="owner"`, `--by='owner'`), a quoted flag word (`"--by=owner"`) and a variable value (`--by=$X`, `--by="$X"`), so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and fires for the standard form in a direct chat and a workflow, and in a bkit-manage run on Claude Code; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Owner answers | Shell, in the standard form only: `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule`. Every other spelling the guard reads as an owner answer is a hard deny on every host and in every mode: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, which name only the bare `bkit decisions apply --by=owner` and `--by owner` forms the guard refuses. A prefix rule cannot state the quoted path, so on Codex outside a bkit-manage run the standard form gets only Codex's own approval prompt and no bkit prompt rule. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: OpenCode 2.6.5's `read` tool reads it with no refusal; Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 also holds a `webfetch` to an allowlisted host once |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
@@ -353,7 +353,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 | OpenCode 2.1.4 | `opencode run --standalone --auto -m opencode/big-pickle` with the generated `permission.bash` ask globs: the call ran twice with no prompt and no refusal (the throwaway file then stopped it for its own reason) | `ran silently` | `refuse` |
 | Antigravity | Not run: the host has no prompt for a hook to use | `not run` | `refuse` |
 
-**`"$B"` and path forms of an owner answer:** the guard reads a program word it cannot resolve (`"$B"`, `"${BKIT}"`, `"$(which bkit)"`) as bkit, so every host's hook gives the variable form the same verdict as `bkit decisions apply --by=owner`. The Claude Code ask rows and the OpenCode ask globs start with a bkit program form, so they leave the `"$B"` form to the hook: Claude Code asks through the hook (Cursor's hook verdict is also `ask`, but Cursor runs no bkit hook today, so no prompt appears). On OpenCode and Codex the `"$B"` form runs with no prompt in a plain chat or a workflow, and a bkit-manage run refuses it. A Codex `prefix_rule` matches from the first word, so on Codex the variable or path form gets no prompt from the rule. The rows leave these owner-answer forms to the hook: a shell variable as the program word, an environment assignment or wrapper before the program (`VAR=x`, `timeout`, `env`), `~`, `npx -y`, `bash -c` and a `$(…)` substitution. On OpenCode outside a bkit-manage run and on Cursor they run with no prompt. The shell-permission parity test runs the covered forms through the rows and reports any form the guard asks for that no row or glob asks for.
+**Standard-form path lookup:** the guard's lookup of `<BKIT>` must match `resolveBkitBinary` (`.bkit/core/engine/commands/workflow/repo.ts`), and `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` keeps the two in step for a pinned bkit, a PATH bkit and a linked worktree. The shell-permission parity check runs the standard form through the rows and globs and reports it when no row or glob asks for it.
 
 ---
 
@@ -404,7 +404,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 
 Per host, outside the parts:
 
-- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
+- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for the standard owner answer (§ Guardrails, Owner answers row) in every mode, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
 - Codex: the `apply_patch` envelope parser, with the refused-once tier held once and the production tier denied every call.
 - Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
@@ -416,7 +416,7 @@ Per host, outside the parts:
 
 - Checked in this repo, by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` on the rendered hooks:
   - All five installed hooks give matching deny, refused-once and `allow` verdicts across the shared `deny`, refuse-once and `secret` command tables, wrapped commands (`env -u FOO git reset --hard`, `cat .env`) included. The test labels a refused-once call `ask` because the host holds it before the identical retry runs.
-  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode, then exits 0, so stdout JSON is the active gate.
+  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for the standard owner answer in every mode, then exits 0, so stdout JSON is the active gate.
   - The OpenCode plugin throws every time on `deny` and production, holds once per `(sessionID, workdir, command)` on refuse-once and `secret` commands while allowing the identical retry, omits GateGuard checklists and `KNOWN_WRITERS`, and fails open on malformed payloads.
 - Verified live on OpenCode 2.1.4 (`opencode debug config` and `opencode --standalone --auto --prompt` against a local mock OpenAI-compatible server in an isolated scratch directory):
   - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block. OpenCode 2.6.5 does the same under `--auto` and under OpenCode Desktop's `Auto-accept permissions` (off by default).
@@ -599,7 +599,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed. Neither Cursor IDE nor Grok Build runs it with the shipped `.cursor/hooks.json` (§ Guardrails) | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once (not on 2.6.5, § Guardrails); `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (§ Guardrails, Secret files). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in a chat or workflow, and in a bkit-manage run on Claude Code), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for the standard owner answer (§ Guardrails, Owner answers row) in a chat or workflow, and in a bkit-manage run on Claude Code), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index cd05c4802..cf18eebbc 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -10,6 +10,7 @@ import { spawn, spawnSync } from "node:child_process";
 import { createRequire } from "node:module";
 import { fileURLToPath, pathToFileURL } from "node:url";
 import { afterAll, afterEach, beforeEach, describe, expect, it } from "vitest";
+import { resolveBkitBinary } from "../../commands/workflow/repo";
 import { writeNetworkAllowlist } from "../../install/network-allowlist";
 import { readTemplate } from "../../render/parts";
 import { localLimit } from "../../../../../vitest.timeout-budget";
@@ -1903,7 +1904,10 @@ it("production — Codex, OpenCode and Antigravity deny with the advice to use a
   }
 });
 
-// `bkit decisions apply --by=owner`: the owner answers through the host's own Allow prompt.
+// `bkit decisions apply --by=owner`: the owner answers through the host's own Allow prompt,
+// only in the standard form `"<BKIT>" decisions apply --by=owner <other flags>`, `<BKIT>` being
+// the path `resolveBkitBinary` returns for the main checkout; every other owner-answer spelling
+// is refused on all five hosts. For the standard form,
 // Claude Code and Cursor ask in every context; Codex, OpenCode and Antigravity run it outside
 // a managed run and refuse it inside one, unless the managed-run owner-ask verification
 // record in `.bkit/core/.bkit/providers.md` § Guardrails gives the host the verdict
@@ -1918,6 +1922,19 @@ const OWNER_APPLY_VARIABLE = [
   '"$B" decisions apply --by=owner',
   '"${BKIT}" decisions apply --by=owner',
 ];
+
+/** Gives `repo` an executable `node_modules/.bin/bkit` and returns the path the guard must resolve. */
+function pinBkit(repo: string): string {
+  const bin = path.join(repo, "node_modules", ".bin", "bkit");
+  fs.mkdirSync(path.dirname(bin), { recursive: true });
+  fs.writeFileSync(bin, "#!/bin/sh\nexit 0\n");
+  fs.chmodSync(bin, 0o755);
+  return resolveBkitBinary(repo);
+}
+
+/** The standard owner-answer form for the bkit at `bkit`, with `flags` after `--by=owner`. */
+const standardOwnerApply = (bkit: string, flags = ""): string =>
+  `"${bkit}" decisions apply --by=owner${flags ? ` ${flags}` : ""}`;
 const OWNER_ASK_HOSTS: [string, MatrixHost][] = [
   ["Claude Code", "claude"],
   ["Codex", "codex"],
@@ -2014,15 +2031,19 @@ it(
   async () => {
     for (const mode of ["chat", "workflow", "managed"] as GuardContextName[]) {
       const repo = contextRepo(mode);
+      const bkit = pinBkit(repo);
       for (const [, host] of OWNER_ASK_HOSTS) {
         const literal = await ownerApplyDecision(host, repo, OWNER_APPLY);
+        // the bare literal is not the standard form: refused on every host
+        expect({ mode, host, decision: literal }).toEqual({ mode, host, decision: "deny" });
         for (const command of OWNER_APPLY_VARIABLE) {
           const variable = await ownerApplyDecision(host, repo, command);
+          // the same refusal on all five hosts
           expect({ mode, host, command, decision: variable }).toEqual({
             mode,
             host,
             command,
-            decision: expectedOwnerApply(host, mode),
+            decision: "deny",
           });
           expect({ mode, host, command, decision: variable }).toEqual({
             mode,
@@ -2031,6 +2052,26 @@ it(
             decision: literal,
           });
         }
+        // the standard form keeps the host's verdict for this mode
+        const standard = standardOwnerApply(bkit);
+        expect({
+          mode,
+          host,
+          command: standard,
+          decision: await ownerApplyDecision(host, repo, standard),
+        }).toEqual({ mode, host, command: standard, decision: expectedOwnerApply(host, mode) });
+      }
+      // Claude's refusal of the variable form names the retry in the standard form
+      const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-var-"));
+      try {
+        const { raw } = hostCall("claude", repo, state)(OWNER_APPLY_VARIABLE[0] as string);
+        const reason = String(
+          (JSON.parse(raw) as { hookSpecificOutput?: { permissionDecisionReason?: string } })
+            .hookSpecificOutput?.permissionDecisionReason,
+        );
+        expect(reason, mode).toContain(standardOwnerApply(bkit));
+      } finally {
+        fs.rmSync(state, { recursive: true, force: true });
       }
     }
   },
@@ -2067,16 +2108,28 @@ it(
         verdict: verdictForResult(record[host]?.result),
       });
     }
-    // the guard's real managed-run verdict matches the record on every host
+    // the guard's real managed-run verdict for the standard form matches the record on every host
     const repo = contextRepo("managed");
+    const bkit = pinBkit(repo);
     for (const [, host] of OWNER_ASK_HOSTS) {
-      for (const command of [OWNER_APPLY, OWNER_APPLY_SPACE]) {
+      for (const command of [
+        standardOwnerApply(bkit),
+        standardOwnerApply(bkit, "--file=d.md --answer=Q1=A"),
+      ]) {
         expect({ host, command, decision: await ownerApplyDecision(host, repo, command) }).toEqual({
           host,
           command,
           decision: OWNER_ASK_DECISION[String(record[host]?.verdict)],
         });
       }
+      // the bare and `--by owner` forms are not the standard form: refused on every host
+      for (const command of [OWNER_APPLY, OWNER_APPLY_SPACE]) {
+        expect({ host, command, decision: await ownerApplyDecision(host, repo, command) }).toEqual({
+          host,
+          command,
+          decision: "deny",
+        });
+      }
     }
   },
   localLimit(240_000),
@@ -2097,7 +2150,15 @@ it("the owner-answer ask reason names an owner answer, not a production command"
   for (const [host, mode] of cases) {
     const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-reason-"));
     try {
-      const { decision, raw } = hostCall(host, contextRepo(mode), state)(OWNER_APPLY);
+      const repo = contextRepo(mode);
+      const call = hostCall(host, repo, state);
+      // the bare form is not the standard form, so it gets no owner-answer ask
+      expect({ host, mode, decision: call(OWNER_APPLY).decision }).toEqual({
+        host,
+        mode,
+        decision: "deny",
+      });
+      const { decision, raw } = call(standardOwnerApply(pinBkit(repo)));
       expect({ host, mode, decision }).toEqual({ host, mode, decision: "ask" });
       const doc = JSON.parse(raw) as {
         hookSpecificOutput?: { permissionDecisionReason?: string };
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
index 80c31c0b1..8ee9560ca 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
@@ -11,6 +11,7 @@ import { createRequire } from "node:module";
 import { fileURLToPath } from "node:url";
 import * as vm from "node:vm";
 import { afterEach, beforeEach, expect, it } from "vitest";
+import { resolveBkitBinary } from "../../commands/workflow/repo";
 import { localLimit } from "../../../../../vitest.timeout-budget";
 
 const nodeRequire = createRequire(import.meta.url);
@@ -360,7 +361,7 @@ const TIER_PARTS = [
   "guardrails-context.js",
 ];
 
-type Verdict = { tier?: string; table?: string; id?: string } | null;
+type Verdict = { tier?: string; table?: string; id?: string; fix?: string } | null;
 
 /** What a command that no tier touches reports: no verdict, or an `allow` row. */
 const RUNS: (string | undefined)[] = [undefined, "allow"];
@@ -576,7 +577,15 @@ it("main checkout › a branch switch, stash push and plain reset, restore and c
 });
 
 it("decisions apply --by=owner asks in a managed run on Claude", () => {
-  const command = "bkit decisions apply --by=owner";
+  // the main checkout's pinned bkit: the path the standard form names, from the worktree too
+  const pinned = path.join(repo, "node_modules", ".bin", "bkit");
+  fs.mkdirSync(path.dirname(pinned), { recursive: true });
+  fs.writeFileSync(pinned, "#!/bin/sh\nexit 0\n");
+  fs.chmodSync(pinned, 0o755);
+  const bkit = resolveBkitBinary(repo);
+  expect(bkit).toBe(pinned);
+  const command = `"${bkit}" decisions apply --by=owner`;
+  const retry = `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`;
   expect(verdictAt(worktree, command)?.tier).not.toBe("deny");
   writeActiveMarker();
   const { guardContext } = loadParts();
@@ -586,11 +595,20 @@ it("decisions apply --by=owner asks in a managed run on Claude", () => {
   // an ask carries no hard-deny table and no "NEVER apply a decision as the owner" fix
   expect(managed).not.toHaveProperty("table");
   expect(managed).not.toHaveProperty("fix");
-  // the same call through a shell variable gets the same managed-run verdict
-  expect(verdictAt(worktree, '"$B" decisions apply --by=owner')).toMatchObject({
-    tier: "ask",
-    id: "decisions-apply-owner",
-  });
+  expect(verdictAt(worktree, retry)).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
+  // the bare form and the shell-variable form are refused, with the standard form as the retry
+  for (const other of [
+    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+    '"$B" decisions apply --by=owner --file=d.md --answer=Q1=A',
+  ]) {
+    const refused = verdictAt(worktree, other);
+    expect({ other, tier: refused?.tier, table: refused?.table }).toEqual({
+      other,
+      tier: "deny",
+      table: "hard",
+    });
+    expect(refused?.fix, other).toContain(retry);
+  }
 });
 
 /** A fixture probe with `{worktree}` and `{main}` replaced by the temp checkouts' paths. */
@@ -1125,24 +1143,26 @@ it("lost work › fixture rows for --theirs/--ours split on the unmerged state o
   }
 });
 
-it("context › decisions apply --by owner in the space form asks in a managed run on Claude", () => {
+it("context › decisions apply --by owner in the space form is refused with the standard form as the retry, in and out of a managed run", () => {
   const commands = [
     "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
     'bkit decisions apply --file=d.md --by "$WHO" --answer=Q1=A',
   ];
-  for (const command of commands) {
-    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
-      command,
-      tier: "deny",
-    });
-  }
+  const retry = `"${resolveBkitBinary(repo)}" decisions apply --by=owner --file=d.md --answer=Q1=A`;
+  const expectRefused = () => {
+    for (const command of commands) {
+      const verdict = verdictAt(worktree, command);
+      expect({ command, tier: verdict?.tier, table: verdict?.table }).toEqual({
+        command,
+        tier: "deny",
+        table: "hard",
+      });
+      expect(verdict?.fix, command).toContain(retry);
+    }
+  };
+  expectRefused();
   writeActiveMarker();
-  for (const command of commands) {
-    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
-      command,
-      verdict: { tier: "ask", id: "decisions-apply-owner" },
-    });
-  }
+  expectRefused();
   // a worker value is not the owner
   expect(
     verdictAt(worktree, "bkit decisions apply --file=d.md --by worker --answer=Q1=A")?.tier,
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index c8144b6f1..25d13067e 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -11,6 +11,8 @@ import * as vm from "node:vm";
 import { spawnSync } from "node:child_process";
 import { afterEach, beforeEach, expect, it } from "vitest";
 
+import { resolveBkitBinary } from "../../commands/workflow/repo";
+
 const nodeRequire = createRequire(import.meta.url);
 const HOOKS = path.resolve(".bkit/core/hooks");
 
@@ -1364,13 +1366,90 @@ it("shell-lex reads $'...' as one quoted word and does not decode its escapes",
   expect(escaped[1]).toEqual(["git", "push", "--force"]);
 });
 
-// `bkit decisions apply --by=owner`: the owner answers through the host's own Allow prompt.
+// `bkit decisions apply --by=owner`: the owner answers through the host's own Allow prompt,
+// and only in the standard form `"<BKIT>" decisions apply --by=owner <other flags>`, where
+// `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout. For the standard form,
 // Claude Code asks in every mode; Cursor asks in a chat and a workflow run and keeps the
 // managed-run refusal until a Cursor verification run passes (#1289); Codex, OpenCode and
 // Antigravity are allowed outside a managed run and refused inside one, unless the managed-run owner-ask
 // verification record in `.bkit/core/.bkit/providers.md` § Guardrails gives that host the
-// verdict `host rule` (its own permission row decides, so the guard says nothing).
+// verdict `host rule` (its own permission row decides, so the guard says nothing). Every other
+// owner-answer spelling is refused on every host and mode, with the standard form as the retry.
 const OWNER_APPLY_LITERAL = "bkit decisions apply --by=owner";
+
+/** The environment for a fixture git call, without a GIT_DIR a hook may have leaked. */
+function ownerGitEnv(): NodeJS.ProcessEnv {
+  const env = { ...process.env };
+  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+  return env;
+}
+
+function ownerGit(cwd: string, args: string[]): void {
+  const res = spawnSync("git", args, { cwd, env: ownerGitEnv(), encoding: "utf-8" });
+  expect(res.status, `git ${args.join(" ")}: ${res.stderr}`).toBe(0);
+}
+
+/** An executable stand-in for the bkit CLI at `file`. */
+function writeBkitStub(file: string): void {
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  fs.writeFileSync(file, "#!/bin/sh\nexit 0\n");
+  fs.chmodSync(file, 0o755);
+}
+
+/** A main checkout with one commit and, when `pinned`, an executable `node_modules/.bin/bkit`. */
+function ownerAnswerRepo(name = "owner-repo", pinned = true): string {
+  const dir = path.join(tmp, name);
+  fs.mkdirSync(dir);
+  ownerGit(dir, ["init", "-q", "-b", "main"]);
+  fs.writeFileSync(path.join(dir, ".gitignore"), "node_modules/\n");
+  ownerGit(dir, ["add", "."]);
+  ownerGit(dir, [
+    "-c",
+    "user.email=t@example.com",
+    "-c",
+    "user.name=T",
+    "commit",
+    "-q",
+    "-m",
+    "init",
+  ]);
+  if (pinned) writeBkitStub(path.join(dir, "node_modules", ".bin", "bkit"));
+  return dir;
+}
+
+/** The standard owner-answer form for the bkit at `bkit`, with `flags` after `--by=owner`. */
+const standardOwnerAnswer = (bkit: string, flags = ""): string =>
+  `"${bkit}" decisions apply --by=owner${flags ? ` ${flags}` : ""}`;
+
+/** The tier and table `command` gets on `host` in `mode`, called from `repo`. */
+function ownerVerdictRow(
+  classifyShell: Classify,
+  repo: string,
+  command: string,
+  host: string,
+  mode: GuardMode,
+) {
+  const verdict = classifyShell(command, host, guardedCtx(repo, mode));
+  return { host, mode, command, tier: verdict?.tier ?? null, table: verdict?.table };
+}
+
+/** Runs `fn` with `dir` first on PATH, and puts PATH back afterwards. */
+function withPathFirst(dir: string, fn: () => void): void {
+  const savedPath = process.env.PATH;
+  process.env.PATH = `${dir}${path.delimiter}${savedPath ?? ""}`;
+  try {
+    fn();
+  } finally {
+    if (savedPath === undefined) delete process.env.PATH;
+    else process.env.PATH = savedPath;
+  }
+}
+
+/** Fails unless `fix` holds `retry` as a whole command, with no further flag after it. */
+function expectRetryFix(fix: string | undefined, retry: string, label: string): void {
+  expect(fix, label).toContain(retry);
+  expect(fix, label).not.toContain(`${retry} --`);
+}
 const OWNER_APPLY_FORMS = [
   OWNER_APPLY_LITERAL,
   "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
@@ -1420,31 +1499,57 @@ it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and m
   expect(hostRule.has("antigravity")).toBe(false);
   // Cursor has no passing verification run, so its managed-run refusal stays
   expect(hostRule.has("cursor")).toBe(false);
+  const repo = ownerAnswerRepo();
+  const bkit = resolveBkitBinary(repo);
+  const standard = [
+    standardOwnerAnswer(bkit),
+    standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
+    `cd "${repo}" && ${standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A")}`,
+  ];
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const verdictOf = (command: string, host: string, mode: GuardMode) =>
+    ownerVerdictRow(classifyShell, repo, command, host, mode);
   for (const host of ALL_HOSTS) {
     for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
       const expected = expectedOwnerApply(host, mode, hostRule);
-      expect(productionTiers(OWNER_APPLY_FORMS, host, mode), `${host} in ${mode}`).toEqual(
-        OWNER_APPLY_FORMS.map((command) => ({ command, ...expected })),
-      );
+      // the standard form keeps the host's and mode's verdict
+      for (const command of standard) {
+        expect(verdictOf(command, host, mode)).toEqual({ host, mode, command, ...expected });
+      }
+      // the bare, `--by owner`, relative-path and cli.js forms are refused everywhere
+      for (const command of OWNER_APPLY_FORMS) {
+        expect(verdictOf(command, host, mode)).toEqual({
+          host,
+          mode,
+          command,
+          tier: "deny",
+          table: "hard",
+        });
+      }
     }
   }
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
-    classifyShell: Classify;
-  };
+  const lone = standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A");
   // Cursor's managed-run verdict is the hard refusal; its chat verdict stays an ask
-  expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, "managed"))).toMatchObject({
+  expect(classifyShell(lone, "cursor", guardedCtx(repo, "managed"))).toMatchObject({
     tier: "deny",
     table: "hard",
   });
-  expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, "chat"))).toMatchObject({
+  expect(classifyShell(lone, "cursor", guardedCtx(repo, "chat"))).toMatchObject({
     tier: "ask",
     id: "decisions-apply-owner",
   });
   // the managed-run ask on Claude names the owner-apply row
-  expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(tmp, "managed"))).toMatchObject({
+  expect(classifyShell(lone, "claude", guardedCtx(repo, "managed"))).toMatchObject({
     tier: "ask",
     id: "decisions-apply-owner",
   });
+  // the bare literal no longer asks on Claude in a managed run
+  expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(repo, "managed"))).toMatchObject({
+    tier: "deny",
+    table: "hard",
+  });
   // another --by value is not the owner and stays allowed everywhere
   const worker = "bkit decisions apply --file=d.md --by=worker --answer=Q1=A";
   for (const host of ALL_HOSTS) {
@@ -1459,25 +1564,44 @@ it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and m
 });
 
 it('"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner', () => {
-  const hostRule = ownerAskHostRuleHosts();
+  const repo = ownerAnswerRepo();
+  const bkit = resolveBkitBinary(repo);
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  // each variable form's retry: the resolved bkit path, --by=owner first, then its other flags
+  const retries: Record<string, string> = {
+    [OWNER_APPLY_VARIABLE_FORMS[0] as string]: standardOwnerAnswer(bkit),
+    [OWNER_APPLY_VARIABLE_FORMS[1] as string]: standardOwnerAnswer(
+      bkit,
+      "--file=d.md --answer=Q1=A",
+    ),
+    [OWNER_APPLY_VARIABLE_FORMS[2] as string]: standardOwnerAnswer(
+      bkit,
+      "--file=d.md --answer=Q1=A",
+    ),
+  };
   for (const host of ALL_HOSTS) {
     for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-      const expected = expectedOwnerApply(host, mode, hostRule);
-      const [want] = productionTiers([OWNER_APPLY_LITERAL], host, mode);
-      for (const row of productionTiers(OWNER_APPLY_VARIABLE_FORMS, host, mode)) {
-        expect({ host, mode, command: row.command, tier: row.tier, table: row.table }).toEqual({
-          host,
-          mode,
-          command: row.command,
-          ...expected,
-        });
-        expect({ host, mode, command: row.command, tier: row.tier, table: row.table }).toEqual({
+      const want = classifyShell(OWNER_APPLY_LITERAL, host, guardedCtx(repo, mode));
+      // the literal bare form is not the standard form, so it is refused
+      expect({ host, mode, tier: want?.tier, table: want?.table }).toEqual({
+        host,
+        mode,
+        tier: "deny",
+        table: "hard",
+      });
+      for (const command of OWNER_APPLY_VARIABLE_FORMS) {
+        const verdict = classifyShell(command, host, guardedCtx(repo, mode));
+        // the same verdict as the literal bare form: a hard refusal
+        expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
           host,
           mode,
-          command: row.command,
+          command,
           tier: want?.tier,
           table: want?.table,
         });
+        expectRetryFix(verdict?.fix, retries[command] as string, `${host} ${mode} ${command}`);
       }
     }
   }
@@ -1514,12 +1638,12 @@ const OWNER_CHAIN_PARTNERS = [
 ];
 
 /** Every way to join an owner answer with another command, the answer first and last. */
-function chainedWithOwnerAnswer(partner: string): string[] {
+function chainedWithOwnerAnswer(partner: string, call: string = OWNER_ANSWER_CALL): string[] {
   return [
-    `${OWNER_ANSWER_CALL} && ${partner}`,
-    `${partner} && ${OWNER_ANSWER_CALL}`,
-    `${OWNER_ANSWER_CALL}; ${partner}`,
-    `${partner} | ${OWNER_ANSWER_CALL}`,
+    `${call} && ${partner}`,
+    `${partner} && ${call}`,
+    `${call}; ${partner}`,
+    `${partner} | ${call}`,
   ];
 }
 
@@ -1527,11 +1651,18 @@ it("an owner answer chained with a refused-once, secret-read or fetch command is
   const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
     classifyShell: Classify;
   };
+  const repo = ownerAnswerRepo();
+  const standardCall = standardOwnerAnswer(resolveBkitBinary(repo), "--file=d.md --answer=Q1=A");
   for (const host of ALL_HOSTS) {
     for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
       for (const partner of OWNER_CHAIN_PARTNERS) {
-        for (const command of chainedWithOwnerAnswer(partner)) {
-          const verdict = classifyShell(command, host, guardedCtx(tmp, mode));
+        // the bare form and the standard form both keep the chained-command refusal
+        const chained = [
+          ...chainedWithOwnerAnswer(partner),
+          ...chainedWithOwnerAnswer(partner, standardCall),
+        ];
+        for (const command of chained) {
+          const verdict = classifyShell(command, host, guardedCtx(repo, mode));
           expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
             host,
             mode,
@@ -1544,7 +1675,7 @@ it("an owner answer chained with a refused-once, secret-read or fetch command is
       }
     }
   }
-  // a lone owner answer keeps its verdict on each host
+  // a lone owner answer in the standard form keeps its verdict on each host
   const lone: Record<string, (string | undefined)[]> = {
     // chat, workflow, managed
     claude: ["ask", "ask", "ask"],
@@ -1555,10 +1686,17 @@ it("an owner answer chained with a refused-once, secret-read or fetch command is
   };
   for (const host of ALL_HOSTS) {
     const tiers = (["chat", "workflow", "managed"] as GuardMode[]).map(
-      (mode) => classifyShell(OWNER_ANSWER_CALL, host, guardedCtx(tmp, mode))?.tier,
+      (mode) => classifyShell(standardCall, host, guardedCtx(repo, mode))?.tier,
     );
     expect({ host, tiers }).toEqual({ host, tiers: lone[host] });
   }
+  // a lone bare owner answer is not the standard form, so it is refused on every host and mode
+  for (const host of ALL_HOSTS) {
+    const tiers = (["chat", "workflow", "managed"] as GuardMode[]).map(
+      (mode) => classifyShell(OWNER_ANSWER_CALL, host, guardedCtx(repo, mode))?.tier,
+    );
+    expect({ host, tiers }).toEqual({ host, tiers: ["deny", "deny", "deny"] });
+  }
 });
 
 it("an owner answer chained with a production command in a direct chat is refused, not asked as production alone", () => {
@@ -1585,3 +1723,119 @@ it("an owner answer chained with a production command in a direct chat is refuse
     tier: "ask",
   });
 });
+
+it("every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path", () => {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const repo = ownerAnswerRepo();
+  const bkit = resolveBkitBinary(repo);
+  const dirnameForm =
+    '"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
+  // each non-standard form and the exact retry its refusal must name
+  const forms: [string, string][] = [
+    [
+      "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+      standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
+    ],
+    [
+      "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
+      standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
+    ],
+    [
+      'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
+      standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
+    ],
+    [
+      "pnpm -s bkit decisions apply --by=owner --file=d.md",
+      standardOwnerAnswer(bkit, "--file=d.md"),
+    ],
+    [
+      "npx @cbartens/bkit decisions apply --by=owner --file=d.md",
+      standardOwnerAnswer(bkit, "--file=d.md"),
+    ],
+    [
+      "node_modules/.bin/bkit decisions apply --by=owner --file=d.md",
+      standardOwnerAnswer(bkit, "--file=d.md"),
+    ],
+    [`${bkit} decisions apply --by=owner --file=d.md`, standardOwnerAnswer(bkit, "--file=d.md")],
+    [dirnameForm, standardOwnerAnswer(bkit, "--file=d.md")],
+    [`"${bkit}" decisions apply --file=d.md --by=owner`, standardOwnerAnswer(bkit, "--file=d.md")],
+  ];
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      for (const [command, retry] of forms) {
+        const verdict = classifyShell(command, host, guardedCtx(repo, mode));
+        expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
+          host,
+          mode,
+          command,
+          tier: "deny",
+          table: "hard",
+        });
+        expectRetryFix(verdict?.fix, retry, `${host} ${mode} ${command}`);
+      }
+    }
+  }
+  // each retry the guard names is the standard form, so it asks on Claude in every mode
+  for (const [, retry] of forms) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      expect(
+        classifyShell(retry, "claude", guardedCtx(repo, mode)),
+        `${mode} ${retry}`,
+      ).toMatchObject({
+        tier: "ask",
+        id: "decisions-apply-owner",
+      });
+    }
+  }
+});
+
+it("the guard's bkit path lookup matches resolveBkitBinary for a pinned bkit, a PATH bkit and a worktree", () => {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const nonStandard = "bkit decisions apply --by=owner --file=d.md";
+  /** The guard's retry path for a call from `cwd` must be `want`, and only `want` asks. */
+  const expectLookup = (label: string, cwd: string, want: string, wrong: string) => {
+    expect(want, label).not.toBe(wrong);
+    const refused = classifyShell(nonStandard, "claude", guardedCtx(cwd, "chat"));
+    expect(refused, label).toMatchObject({ tier: "deny", table: "hard" });
+    expectRetryFix(refused?.fix, standardOwnerAnswer(want, "--file=d.md"), label);
+    expect(
+      classifyShell(standardOwnerAnswer(want, "--file=d.md"), "claude", guardedCtx(cwd, "chat")),
+      label,
+    ).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
+    expect(
+      classifyShell(standardOwnerAnswer(wrong, "--file=d.md"), "claude", guardedCtx(cwd, "chat")),
+      label,
+    ).toMatchObject({ tier: "deny", table: "hard" });
+  };
+
+  // a main checkout with a pinned bkit
+  const pinned = ownerAnswerRepo("owner-pinned");
+  const pinnedBkit = resolveBkitBinary(pinned);
+  expect(pinnedBkit).toBe(path.join(pinned, "node_modules", ".bin", "bkit"));
+  expectLookup("pinned", pinned, pinnedBkit, path.join(tmp, "elsewhere", "bkit"));
+
+  // a linked worktree of that checkout resolves to the main checkout's pinned bkit
+  const worktree = path.join(tmp, "owner-worktree");
+  ownerGit(pinned, ["worktree", "add", "-q", "-b", "owner-wt", worktree]);
+  expect(resolveBkitBinary(pinned)).toBe(pinnedBkit);
+  expectLookup(
+    "worktree",
+    worktree,
+    pinnedBkit,
+    path.join(worktree, "node_modules", ".bin", "bkit"),
+  );
+
+  // a main checkout with no pinned bkit takes the first executable bkit on PATH
+  const unpinned = ownerAnswerRepo("owner-unpinned", false);
+  const bin = path.join(tmp, "path-bin");
+  writeBkitStub(path.join(bin, "bkit"));
+  withPathFirst(bin, () => {
+    const onPath = resolveBkitBinary(unpinned);
+    expect(onPath).toBe(path.join(bin, "bkit"));
+    expectLookup("PATH", unpinned, onPath, path.join(unpinned, "node_modules", ".bin", "bkit"));
+  });
+});
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 5c73d9c00..069b5be41 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -6,6 +6,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { buildClaudeShellPermissions } from "../../install/shell-permissions";
 import { detectHostPermissionAsks, detectUserHostSettings } from "./host-permissions";
 
 const USER_ENV = [
@@ -426,32 +427,17 @@ describe("host-permissions — bkit's own --by=owner rows", () => {
   });
 
   it("bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory", () => {
+    // the rows bkit install generates today: the standard form only (a quoted absolute path to bkit)
+    const generatedAsk = buildClaudeShellPermissions().ask;
+    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner)');
+    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner *)');
     fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
     fs.writeFileSync(
       path.join(tmpDir, ".cursor", "cli.json"),
       JSON.stringify({
         permissions: {
           deny: ["Shell(sudo)"],
-          ask: [
-            "Bash(bkit decisions apply --by=owner)",
-            "Bash(bkit decisions apply --by=owner *)",
-            "Bash(bkit decisions apply * --by=owner)",
-            "Bash(bkit decisions apply * --by=owner *)",
-            "Bash(bkit decisions apply --by owner)",
-            "Bash(bkit decisions apply --by owner *)",
-            "Bash(bkit decisions apply * --by owner)",
-            "Bash(bkit decisions apply * --by owner *)",
-            "Bash(./node_modules/.bin/bkit decisions apply --by=owner)",
-            "Bash(./node_modules/.bin/bkit decisions apply * --by owner *)",
-            'Bash("/repo/node_modules/.bin/bkit" decisions apply --by=owner)',
-            'Bash("/repo/node_modules/.bin/bkit" decisions apply * --by owner *)',
-            "Bash(node */dist/cli.js decisions apply --by=owner)",
-            "Bash(node */dist/cli.js decisions apply * --by owner *)",
-            "Bash(pnpm exec bkit decisions apply --by=owner)",
-            "Bash(pnpm exec bkit decisions apply * --by owner *)",
-            "Bash(cd * && bkit decisions apply --by=owner)",
-            "Bash(cd * && bkit decisions apply * --by owner *)",
-          ],
+          ask: generatedAsk,
         },
       }),
     );
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index 3f6020506..f1c5acdd3 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -169,9 +169,12 @@ const BKIT_OWNER_CODEX_RULE =
   /\bpattern\s*=\s*\[\s*"bkit",\s*"decisions",\s*"apply",\s*(?:"--by=owner"|"--by",\s*"owner")\s*\]/;
 
 /**
- * A `permissions.ask` row `bkit install` writes for `--by=owner`, in either flag spelling: it starts
- * with a bkit program form (the bare program, a path to it, `node …/cli.js`, a package runner or
- * `cd … &&` before one), never a bare `*`.
+ * A `--by=owner` `permissions.ask` row treated as bkit's own. It matches the four standard-form rows
+ * `bkit install` writes: a quoted absolute-path glob ending in `/bkit`, then
+ * `decisions apply --by=owner`, with ` *` after it, `cd * && ` before it, or both. It is wider than
+ * those rows: any program text not starting with `*` that ends in `bkit` or `cli.js` / `cli.ts`, an
+ * optional `* ` before the flag, and the quoted, variable and `--by owner` flag spellings, so a row
+ * in any of those forms is also left out as bkit's own.
  */
 const BKIT_OWNER_ASK_ROW =
   /^Bash\((?!\*)[^)]*(?:bkit|cli\.[jt]s)"? decisions apply (?:\* )?(?:--by[= ]owner|--by=["']owner["']|"--by=owner"|--by=\$\*|--by="\$\*")(?: \*)?\)$/;
diff --git a/.bkit/core/engine/checks/before/files.integration.test.ts b/.bkit/core/engine/checks/before/files.integration.test.ts
index ebcc3d542..18a4dfa2f 100644
--- a/.bkit/core/engine/checks/before/files.integration.test.ts
+++ b/.bkit/core/engine/checks/before/files.integration.test.ts
@@ -112,12 +112,16 @@ describe("detectTier2JsonDrift advisory", () => {
       .flat()
       .filter((row): row is string => typeof row === "string");
     const ownerRows = askRows.filter((row) => row.includes("decisions apply"));
-    expect(ownerRows).toEqual(
-      expect.arrayContaining([
-        "Bash(bkit decisions apply --by=owner)",
-        "Bash(bkit decisions apply * --by owner *)",
-      ]),
-    );
+    expect(ownerRows.length).toBeGreaterThan(0);
+    // the rows name only the standard form: a double-quoted absolute `/bkit` path with
+    // `--by=owner` first, with or without `cd * && `; the bare rows are gone
+    expect(ownerRows).not.toContain("Bash(bkit decisions apply --by=owner)");
+    expect(ownerRows).not.toContain("Bash(bkit decisions apply * --by owner *)");
+    for (const row of ownerRows) {
+      expect(row, row).toMatch(
+        /^Bash\((?:cd \* && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: \*)?\)$/,
+      );
+    }
     // the rows start with a bkit program form, never a bare `*`
     for (const row of ownerRows) expect(row.startsWith("Bash(*"), row).toBe(false);
     fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
@@ -134,13 +138,22 @@ describe("detectTier2JsonDrift advisory", () => {
     writeConsumer([...askRows, "WebFetch(domain:example.com)"]);
     expect(detectTier2JsonDrift(tmpDir, relPath)).toBeNull();
 
-    // one --by=owner ask row dropped
+    // one standard-form --by=owner ask row dropped
     writeConsumer(askRows.filter((row) => row !== ownerRows[0]));
     const oneMissing = detectTier2JsonDrift(tmpDir, relPath);
     expect(oneMissing?.id).toBe("tier2-json-drift");
     expect(oneMissing?.severity).toBe("advisory");
     expect(oneMissing?.detect).toContain("permissions.ask");
 
+    // a settings file holding only the old bare rows misses every standard-form row
+    writeConsumer([
+      "Bash(bkit decisions apply --by=owner)",
+      "Bash(bkit decisions apply * --by owner *)",
+    ]);
+    const oldRowsOnly = detectTier2JsonDrift(tmpDir, relPath);
+    expect(oldRowsOnly?.id).toBe("tier2-json-drift");
+    expect(oldRowsOnly?.detect).toContain("permissions.ask");
+
     // the whole ask list gone
     writeConsumer(undefined);
     const allMissing = detectTier2JsonDrift(tmpDir, relPath);
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 38573bafc..64e5a6fc3 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -1031,41 +1031,108 @@ describe("permissions-parity", () => {
     "bkit decisions apply --file=d.md --by headless --answer=Q1=A",
   ];
 
+  /** A real git checkout with a pinned `node_modules/.bin/bkit`: the main checkout the guard resolves. */
+  function ownerAnswerRepo(): { repo: string; bkit: string } {
+    const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-perm-owner-")));
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const init = spawnSync("git", ["init", "-q"], { cwd: repo, env, encoding: "utf-8" });
+    expect(init.status, init.stderr).toBe(0);
+    const bkit = path.join(repo, "node_modules", ".bin", "bkit");
+    fs.mkdirSync(path.dirname(bkit), { recursive: true });
+    fs.writeFileSync(bkit, "#!/bin/sh\nexit 0\n");
+    fs.chmodSync(bkit, 0o755);
+    return { repo, bkit };
+  }
+
+  /** Each host hook's decision for `cmd` run in `repo`, a fresh session per call. */
+  function ownerHookVerdicts(repo: string, cmd: string): Record<string, Verdict> {
+    hostCalls += 1;
+    const session = `perm-parity-owner-${process.pid}-${hostCalls}`;
+    const run = (hook: string, payload: unknown): string =>
+      spawnSync("node", [hook], {
+        cwd: repo,
+        input: JSON.stringify(payload),
+        encoding: "utf-8",
+      }).stdout.trim();
+    const claudeFamily = (out: string): Verdict => {
+      const hso = out
+        ? (JSON.parse(out) as { hookSpecificOutput?: Record<string, string> }).hookSpecificOutput
+        : undefined;
+      const decision = hso?.permissionDecision;
+      if (decision === "deny" && RETRY_LINE.test(hso?.permissionDecisionReason ?? "")) {
+        return "ask";
+      }
+      return decision === "deny" || decision === "ask" ? decision : "allow";
+    };
+    const shell = { tool_name: "Bash", tool_input: { command: cmd }, cwd: repo };
+    const cursorOut = run(GUARDRAILS, {
+      command: cmd,
+      cwd: repo,
+      workspace_roots: [repo],
+      session_id: `${session}-cursor`,
+    });
+    const agOut = run(ANTIGRAVITY_GUARDRAILS, {
+      conversationId: `${session}-ag`,
+      toolCall: { name: "run_command", args: { CommandLine: cmd, Cwd: repo } },
+      workspacePaths: [repo],
+    });
+    return {
+      claude: claudeFamily(
+        run(CLAUDE_GUARDRAILS, {
+          hook_event_name: "PreToolUse",
+          ...shell,
+          session_id: `${session}-claude`,
+        }),
+      ),
+      codex: claudeFamily(run(CODEX_GUARDRAILS, { ...shell, session_id: `${session}-codex` })),
+      cursor: (JSON.parse(cursorOut) as { permission: Verdict }).permission,
+      antigravity: (JSON.parse(agOut) as { decision: Verdict }).decision,
+    };
+  }
+
   it("decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict", () => {
     const codexRules = buildCodexRules();
-    for (const cmd of [...OWNER_APPLY_FLAG_FIRST, ...OWNER_APPLY_GLOB_ONLY]) {
-      // the installed permission files ask, and the prompting hosts' guard asks too
-      expect({ cmd, host: "claude", v: claudeShellVerdict(cmd) }).toEqual({
-        cmd,
-        host: "claude",
-        v: "ask",
-      });
-      expect({ cmd, host: "claude hook", v: claudeHookVerdict(cmd) }).toEqual({
-        cmd,
-        host: "claude hook",
-        v: "ask",
-      });
-      expect({ cmd, host: "opencode", v: opencodeVerdict("bash", cmd) }).toEqual({
-        cmd,
-        host: "opencode",
-        v: "ask",
-      });
-      expect({ cmd, host: "cursor hook", v: cursorVerdict({ command: cmd }) }).toEqual({
-        cmd,
-        host: "cursor hook",
-        v: "ask",
-      });
-      // outside a managed run the hooks of hosts that cannot prompt leave the call to the host
-      expect({ cmd, host: "codex hook", v: codexVerdict(cmd) }).toEqual({
-        cmd,
-        host: "codex hook",
-        v: "allow",
-      });
-      expect({ cmd, host: "antigravity hook", v: antigravityShellVerdict(cmd) }).toEqual({
-        cmd,
-        host: "antigravity hook",
-        v: "allow",
-      });
+    const { repo, bkit } = ownerAnswerRepo();
+    try {
+      // the standard form: the installed Claude and OpenCode rows ask, the prompting hosts'
+      // guard asks too, and outside a managed run the hooks of hosts that cannot prompt leave
+      // the call to the host
+      for (const cmd of [
+        `"${bkit}" decisions apply --by=owner`,
+        `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+        `cd "${repo}" && "${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+      ]) {
+        expect({
+          cmd,
+          claude: claudeShellVerdict(cmd),
+          opencode: opencodeVerdict("bash", cmd),
+        }).toEqual({ cmd, claude: "ask", opencode: "ask" });
+        expect({ cmd, hooks: ownerHookVerdicts(repo, cmd) }).toEqual({
+          cmd,
+          hooks: { claude: "ask", cursor: "ask", codex: "allow", antigravity: "allow" },
+        });
+        // Codex prompt rules name only the bare form, so the standard form gets no rule prompt
+        expect({ cmd, codex: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
+          cmd,
+          codex: "allow",
+        });
+      }
+      // the bare, `--by owner`, absolute-path and cli.js forms: no Claude or OpenCode row asks,
+      // and every host's guard refuses them
+      for (const cmd of [...OWNER_APPLY_FLAG_FIRST, ...OWNER_APPLY_GLOB_ONLY]) {
+        expect({
+          cmd,
+          claude: claudeShellVerdict(cmd),
+          opencode: opencodeVerdict("bash", cmd),
+        }).toEqual({ cmd, claude: "allow", opencode: "allow" });
+        expect({ cmd, hooks: ownerHookVerdicts(repo, cmd) }).toEqual({
+          cmd,
+          hooks: { claude: "deny", cursor: "deny", codex: "deny", antigravity: "deny" },
+        });
+      }
+    } finally {
+      fs.rmSync(repo, { recursive: true, force: true });
     }
     for (const cmd of OWNER_APPLY_FLAG_FIRST) {
       expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index db8078eaf..7f7bb84d3 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -8,7 +8,9 @@ type ParityHost = "claude" | "opencode" | "codex" | "cursor";
 
 interface ShellPermissionsModule {
   buildClaudeShellPermissions: () => { deny: string[]; ask?: string[] };
-  buildOpencodeShellPermissions: () => Record<string, "deny" | "ask" | "allow">;
+  buildOpencodeShellPermissions: (
+    base?: Record<string, "deny" | "ask" | "allow">,
+  ) => Record<string, "deny" | "ask" | "allow">;
   buildCodexRules: () => string;
   evaluateCodexShellVerdict: (rulesText: string, cmd: string) => "deny" | "ask" | "allow";
   buildCursorShellDeny: () => string[];
@@ -252,6 +254,85 @@ const QUOTE_ONLY_COMMANDS = [
   "printf '%s\\n' \"bkit decisions apply --by=owner --file=d.md\" >> tmp/probe.md",
 ];
 
+/**
+ * The standard owner-answer form the Claude ask rows and OpenCode ask globs name: a double-quoted
+ * absolute path ending in `/bkit`, then `decisions apply --by=owner` and the other flags, with or
+ * without a `cd * && ` prefix. The guard refuses every other owner-answer spelling.
+ */
+const STANDARD_OWNER_ASK_ROW =
+  /^Bash\((?:cd \* && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: \*)?\)$/;
+const STANDARD_OWNER_ASK_GLOB =
+  /^(?:cd \* && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: \*)?$/;
+/** A probe command in the standard form. */
+const STANDARD_OWNER_COMMAND =
+  /^(?:cd [^;&|]+ && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: [^;&|]*)?$/;
+
+/** The program-form probes in the standard form, and the rest. */
+const ANCHORED_ASK_COMMANDS_STANDARD = ANCHORED_ASK_COMMANDS.filter((cmd) =>
+  STANDARD_OWNER_COMMAND.test(cmd),
+);
+const ANCHORED_ASK_COMMANDS_OTHER = ANCHORED_ASK_COMMANDS.filter(
+  (cmd) => !STANDARD_OWNER_COMMAND.test(cmd),
+);
+
+/** Owner answers in the standard form, for a pinned bkit and a PATH bkit (probe data, never run). */
+const STANDARD_OWNER_COMMANDS = [
+  "/repo/node_modules/.bin/bkit",
+  "/usr/local/bin/bkit",
+  "/home/me/work/app/node_modules/.bin/bkit",
+].flatMap((bkit) =>
+  [
+    `"${bkit}" decisions apply --by=owner`,
+    `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+  ].flatMap((command) => [command, `cd /repo && ${command}`]),
+);
+
+/** Owner answers the guard refuses, so no ask row or glob names them (probe data, never run). */
+const NON_STANDARD_OWNER_COMMANDS = [
+  "bkit decisions apply --by=owner",
+  "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+  "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
+  'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
+  "./node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "/repo/node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  '"./node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
+  '"/repo/node_modules/.bin/bkit" decisions apply --file=d.md --by=owner --answer=Q1=A',
+  '"/repo/node_modules/.bin/bkit" decisions apply --by owner --file=d.md --answer=Q1=A',
+  '"/repo/node_modules/.bin/bkit" decisions apply --by="owner" --file=d.md --answer=Q1=A',
+  "node /repo/node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=d.md",
+  'node "./dist/cli.js" decisions apply --by=owner --file=d.md --answer=Q1=A',
+  "pnpm bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "pnpm -s bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "npx @cbartens/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "cd /repo && bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  'cd /repo; "/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md',
+  '"$B" decisions apply --by=owner --file=d.md --answer=Q1=A',
+];
+
+/** The commands a parity finding says no ask row or glob covers. */
+function uncoveredFindingCommands(findings: readonly string[]): string[] {
+  return findings.flatMap((line) => {
+    const m = /no (?:row|glob) asks for "(.*)", which/.exec(line);
+    return m ? [m[1] as string] : [];
+  });
+}
+
+/** Fails unless every standard-form command asks and every other owner answer gets no ask. */
+function expectOnlyStandardAsks(
+  label: string,
+  verdict: (cmd: string) => "deny" | "ask" | "allow",
+): void {
+  for (const cmd of STANDARD_OWNER_COMMANDS) {
+    expect(verdict(cmd), `${label}: ${cmd}`).toBe("ask");
+  }
+  for (const cmd of NON_STANDARD_OWNER_COMMANDS) {
+    expect(verdict(cmd), `${label}: ${cmd}`).toBe("allow");
+  }
+}
+
 /** The Codex rules of `text` whose decision is `prompt`. */
 function codexPromptRules(text: string): Record<string, StarlarkValue>[] {
   return parseCodexRules(text).filter((rule) => rule.decision === "prompt");
@@ -274,8 +355,11 @@ describe("shell-permissions", () => {
     const claude = perms.buildClaudeShellPermissions();
     expect(claude.deny.length).toBeGreaterThan(0);
     const ownRows = rowsOf(claude.ask);
-    for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).toContain(row);
+    for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
     for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
+    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
+    expect(ownRows.length).toBeGreaterThan(0);
+    expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
 
     const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { deny: string[]; ask?: string[] };
@@ -289,6 +373,7 @@ describe("shell-permissions", () => {
     expect(opencodeBash["git push --force-with-lease*"]).toBe("deny");
     expect(opencodeBash["git push --force-if-includes*"]).toBe("deny");
     expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);
+    expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
 
     expect(perms.verifyShellPermissionParity()).toEqual([]);
 
@@ -482,20 +567,21 @@ describe("codex rules", () => {
     expect(perms.evaluateCodexShellVerdict(text, "git stash list")).toBe("allow");
   });
 
-  it("codex rules › every forbidden match example is denied by classifyShell, every prompt match example is the owner-answer ask, and every not_match example is not", async () => {
+  it("codex rules › every forbidden match example is denied by classifyShell, every prompt match example is the owner-answer refusal, and every not_match example is not", async () => {
     const perms = await loadShellPerms();
     const hookVerdict = loadHookVerdict();
     const classify = loadHookClassify();
     const rules = parseCodexRules(perms.buildCodexRules());
     expect(rules.length).toBeGreaterThan(0);
 
+    // a prompt rule names the bare form, which is not the standard form: the guard refuses it
     for (const rule of rules.filter((r) => r.decision === "prompt")) {
       const label = JSON.stringify(rule.pattern);
       for (const cmd of examplesOf(rule, "match")) {
-        expect(classify(cmd), `${label} match: ${cmd}`).toEqual({
-          tier: "ask",
+        expect(classify(cmd), `${label} match: ${cmd}`).toMatchObject({
+          tier: "deny",
+          table: "hard",
           id: "decisions-apply-owner",
-          what: "bkit decisions apply --by=owner",
         });
       }
     }
@@ -899,8 +985,8 @@ it("the generated permissions carry only the --by=owner ask rows and OpenCode ba
   for (const rows of [rowsOf(claude.ask), rowsOf(rendered.permissions.ask)]) {
     expect(rows.length).toBeGreaterThan(0);
     expect(new Set(rows).size).toBe(rows.length);
-    for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).toContain(row);
-    for (const row of rows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
+    for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).not.toContain(row);
+    for (const row of rows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
   }
   expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...rowsOf(claude.ask)].sort());
 
@@ -912,6 +998,7 @@ it("the generated permissions carry only the --by=owner ask rows and OpenCode ba
   expect(askGlobs.length).toBeGreaterThan(0);
   for (const glob of askGlobs) {
     expect(glob, `OpenCode ask glob ${glob}`).toMatch(ANCHORED_OWNER_ASK_GLOB);
+    expect(glob, `OpenCode ask glob ${glob}`).toMatch(STANDARD_OWNER_ASK_GLOB);
     expect(glob.startsWith("*"), `OpenCode ask glob ${glob} starts with a bare *`).toBe(false);
   }
   expect(
@@ -923,11 +1010,22 @@ it("the generated permissions carry only the --by=owner ask rows and OpenCode ba
   const firstDeny = effectOrder.indexOf("deny");
   expect(firstDeny).toBeGreaterThanOrEqual(0);
   expect(lastAsk).toBeLessThan(firstDeny);
-  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("ask");
+  // only the standard form asks; the bare form is left to the guard, which refuses it
+  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("allow");
+  expect(
+    evaluateOpencodeBash(opencodeBash, '"/repo/node_modules/.bin/bkit" decisions apply --by=owner'),
+  ).toBe("ask");
   expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
-  // bkit's own Claude ask rows start with a bkit program form, never a bare `*`
+  expect(
+    evaluateOpencodeBash(
+      opencodeBash,
+      'sudo "/repo/node_modules/.bin/bkit" decisions apply --by=owner',
+    ),
+  ).toBe("deny");
+  // bkit's own Claude ask rows name only the standard form, never a bare `*`
   for (const row of rowsOf(claude.ask)) {
     expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
+    expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
   }
   expect(perms.verifyShellPermissionParity()).toEqual([]);
 });
@@ -936,15 +1034,15 @@ it("writes the decisions apply --by=owner ask row for every CLI form", async ()
   const perms = await loadShellPerms();
   const claude = perms.buildClaudeShellPermissions();
   const ownRows = rowsOf(claude.ask);
-  for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).toContain(row);
-  for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
-  // the rows the generator owns are anchored: a path, `cli.js` or bare form asks, `"$B"` is left to the hook
-  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
+  expect(ownRows.length).toBeGreaterThan(0);
+  for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
+  for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
+  // only the standard form, with and without `cd * && `, asks; the bare, `--by owner`,
+  // path, `cli.js` and `"$B"` forms are left to the guard, which refuses them
+  for (const cmd of OWNER_APPLY_COMMANDS) {
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
   }
-  expect(
-    evaluateClaudeBash(claude, '"$B" decisions apply --file=d.md --by=owner --answer=Q1=A'),
-  ).toBe("allow");
+  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
   for (const cmd of NON_OWNER_APPLY_COMMANDS) {
     expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
   }
@@ -959,10 +1057,8 @@ it("writes the decisions apply --by=owner ask row for every CLI form", async ()
   const askRows = rowsOf(rendered.permissions.ask);
   expect(askRows).toContain("WebFetch(domain:example.com)");
   for (const row of ownRows) expect(askRows, row).toContain(row);
-  expect(askRows.filter((row) => row === BARE_OWNER_ASK_ROWS[0])).toHaveLength(1);
-  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
-  }
+  expect(askRows.filter((row) => row === ownRows[0])).toHaveLength(1);
+  expectOnlyStandardAsks("rendered", (cmd) => evaluateClaudeBash(rendered.permissions, cmd));
   // rendering twice does not duplicate a row
   const again = JSON.parse(perms.renderClaudeSettingsJson(JSON.stringify(rendered))) as {
     permissions: { ask?: string[] };
@@ -1007,13 +1103,12 @@ it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decis
   expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
 
   const opencodeBash = perms.buildOpencodeShellPermissions();
-  // the ask globs start with a bkit program form; the `"$B"` variable form is left to the guard hook
-  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
-  }
-  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => c.startsWith('"$B"'))) {
+  // only the standard form asks; the bare, relative-path, `cli.js` and `"$B"` forms are left
+  // to the guard hook, which refuses them
+  for (const cmd of OWNER_APPLY_COMMANDS) {
     expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
   }
+  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
   for (const cmd of NON_OWNER_APPLY_COMMANDS) {
     expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
   }
@@ -1049,12 +1144,21 @@ it("the owner-answer ask rows ask for the bkit program forms and leave a command
     .map(([glob]) => glob);
   expect(askGlobs.length).toBeGreaterThan(0);
   for (const glob of askGlobs) expect(glob.startsWith("*"), `ask glob ${glob}`).toBe(false);
-  // the bkit program forms still ask, on both hosts
-  for (const cmd of ANCHORED_ASK_COMMANDS) {
+  // of the bkit program forms, only the standard form asks, on both hosts; `bkit`,
+  // `./node_modules/.bin/bkit`, `pnpm bkit`, `npx bkit` and the rest are refused by the guard
+  for (const cmd of ANCHORED_ASK_COMMANDS_STANDARD) {
     expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
     expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
     expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
   }
+  for (const cmd of ANCHORED_ASK_COMMANDS_OTHER) {
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
+  }
+  expect(ANCHORED_ASK_COMMANDS_STANDARD.length).toBeGreaterThan(0);
+  expect(ANCHORED_ASK_COMMANDS_OTHER).toContain("bkit decisions apply --by=owner");
+  expect(ANCHORED_ASK_COMMANDS_OTHER).toContain("npx bkit decisions apply --by=owner");
   // a command that only quotes the phrase in another program's arguments gets no ask
   for (const cmd of QUOTE_ONLY_COMMANDS) {
     expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
@@ -1091,11 +1195,29 @@ describe("shell-permissions — OpenCode --by=owner ask globs against deny globs
     const perms = await loadShellPerms();
     const opencodeBash = perms.buildOpencodeShellPermissions();
 
-    expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
-    expect(
-      evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by owner --file=d.md"),
-    ).toBe("deny");
-    expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("ask");
+    const standard = '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
+    // the rendered map is what install writes: the shared source's base keys, then the generated ask and deny globs
+    const sharedBash = readSharedOpencodeBash() as Record<string, "deny" | "ask" | "allow">;
+    const renderedBash = perms.buildOpencodeShellPermissions(sharedBash);
+    expect(Object.keys(renderedBash)[0]).toBe("*");
+    expect(renderedBash["*"]).toBe("allow");
+    // the generated globs and the rendered OpenCode config agree
+    for (const [label, bash] of [
+      ["generated", opencodeBash],
+      ["rendered", renderedBash],
+    ] as const) {
+      expect(evaluateOpencodeBash(bash, "sudo bkit decisions apply --by=owner"), label).toBe(
+        "deny",
+      );
+      expect(
+        evaluateOpencodeBash(bash, "sudo bkit decisions apply --by owner --file=d.md"),
+        label,
+      ).toBe("deny");
+      expect(evaluateOpencodeBash(bash, `sudo ${standard}`), label).toBe("deny");
+      // only the standard form asks; the bare form is left to the guard, which refuses it
+      expect(evaluateOpencodeBash(bash, standard), label).toBe("ask");
+      expect(evaluateOpencodeBash(bash, "bkit decisions apply --by=owner"), label).toBe("allow");
+    }
     expect(perms.verifyShellPermissionParity()).toEqual([]);
   });
 });
@@ -1114,11 +1236,16 @@ it("the owner-answer ask rows ask for the relative node_modules/.bin path forms
     "node_modules/.bin/bkit decisions apply --file=d.md --by owner --answer=Q1=A",
     "cd /repo && node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
   ];
+  // the relative path forms are not the standard form: the guard refuses them, and no row asks
   for (const cmd of forms) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
   }
+  // the standard form, a double-quoted absolute path, asks
+  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
+  expectOnlyStandardAsks("rendered", (cmd) => evaluateClaudeBash(rendered.permissions, cmd));
+  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
   // no row or glob starts with a bare `*`, and the deny globs still win
   for (const row of rowsOf(claude.ask)) {
     expect(/^Bash\(\*/.test(row), `own ask row ${row}`).toBe(false);
@@ -1143,9 +1270,14 @@ it("verifyShellPermissionParity reports an owner-answer form the guard asks for
   });
   const text = findings.join("\n");
   expect(findings.length).toBeGreaterThan(0);
-  expect(text).toContain("node_modules/.bin/bkit decisions apply --by=owner");
   expect(text).toMatch(/claude/);
   expect(text).toMatch(/opencode/);
+  // the reported forms are the standard form only: the guard refuses every other spelling
+  const reported = uncoveredFindingCommands(findings);
+  expect(reported.length).toBeGreaterThan(0);
+  for (const cmd of reported) expect(cmd, cmd).toMatch(STANDARD_OWNER_COMMAND);
+  expect(text).toMatch(/"\/[^"]*\/bkit" decisions apply --by=owner/);
+  expect(text).not.toContain('"node_modules/.bin/bkit decisions apply --by=owner');
 });
 
 it("the owner-answer ask rows ask for a quoted or variable --by value", async () => {
@@ -1155,20 +1287,38 @@ it("the owner-answer ask rows ask for a quoted or variable --by value", async ()
     permissions: { deny: string[]; ask?: string[] };
   };
   const opencodeBash = perms.buildOpencodeShellPermissions();
-  const forms = [
+  // only the standard form's plain `--by=owner` first asks; a quoted value, `--by owner` and a
+  // bare `bkit` are not the standard form, so the guard refuses them and no row asks
+  const notStandard = [
     'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
+    'bkit decisions apply --file=d.md --answer=Q1=A --by="owner"',
+    'bkit decisions apply --file=d.md --by="owner" --answer=Q1=A',
+    'cd /repo && bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
+    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+    '"/repo/node_modules/.bin/bkit" decisions apply --by="owner" --file=d.md --answer=Q1=A',
+    '"/repo/node_modules/.bin/bkit" decisions apply --by owner --file=d.md --answer=Q1=A',
+  ];
+  for (const cmd of notStandard) {
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
+  }
+  const standard = '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
+  expect(evaluateClaudeBash(claude, standard)).toBe("ask");
+  expect(evaluateClaudeBash(rendered.permissions, standard)).toBe("ask");
+  expect(evaluateOpencodeBash(opencodeBash, standard)).toBe("ask");
+  // the four spellings only an agent getting around the prompt writes are left to the hook
+  const leftToHook = [
     "bkit decisions apply --by='owner' --file=d.md --answer=Q1=A",
     'bkit decisions apply "--by=owner" --file=d.md --answer=Q1=A',
     'bkit decisions apply --by="$WHO" --file=d.md --answer=Q1=A',
     "bkit decisions apply --by=$WHO --file=d.md --answer=Q1=A",
-    'bkit decisions apply --file=d.md --answer=Q1=A --by="owner"',
-    'bkit decisions apply --file=d.md --by="owner" --answer=Q1=A',
-    'cd /repo && bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
   ];
-  for (const cmd of forms) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
+  for (const cmd of leftToHook) {
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
   }
   // a non-owner quoted value gets no ask
   for (const cmd of [
@@ -1199,10 +1349,11 @@ it("the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relat
     "cd /repo && pnpm -s bkit decisions apply --by owner --file=d.md --answer=Q1=A",
     "pnpm -s bkit decisions apply --file=d.md --answer=Q1=A --by=owner",
   ];
+  // these forms are not the standard form: the guard refuses them, and no row or glob asks
   for (const cmd of forms) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
   }
   // no row or glob starts with a bare `*`, and the deny globs still win
   for (const row of rowsOf(claude.ask)) {
@@ -1210,14 +1361,45 @@ it("the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relat
   }
   const effectOrder = Object.values(opencodeBash);
   expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
-  // the parity check runs these forms through the rows and finds none missing
+  // the parity check runs only the standard form through the rows and finds none missing
   expect(perms.verifyShellPermissionParity()).toEqual([]);
   const findings = perms.verifyShellPermissionParity({
     dropRendered: { claude: ["decisions-apply-owner"], opencode: ["decisions-apply-owner"] },
   });
   const text = findings.join("\n");
-  expect(text).toContain("pnpm -s bkit decisions apply --by=owner");
-  expect(text).toContain("npx @cbartens/bkit decisions apply --by=owner");
+  expect(text).not.toContain("pnpm -s bkit decisions apply --by=owner");
+  expect(text).not.toContain("npx @cbartens/bkit decisions apply --by=owner");
+  const reported = uncoveredFindingCommands(findings);
+  expect(reported.length).toBeGreaterThan(0);
+  for (const cmd of reported) expect(cmd, cmd).toMatch(STANDARD_OWNER_COMMAND);
+});
+
+it("the owner-answer ask rows name only the standard form on Claude and on OpenCode", async () => {
+  const perms = await loadShellPerms();
+  const claude = perms.buildClaudeShellPermissions();
+  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
+    permissions: { deny: string[]; ask?: string[] };
+  };
+  const opencodeBash = perms.buildOpencodeShellPermissions();
+  const claudeRows = rowsOf(claude.ask);
+  const opencodeGlobs = Object.entries(opencodeBash)
+    .filter(([, effect]) => effect === "ask")
+    .map(([glob]) => glob);
+  // every row and glob is the double-quoted absolute `/bkit` path with `--by=owner` first
+  expect(claudeRows.length).toBeGreaterThan(0);
+  expect(new Set(claudeRows).size).toBe(claudeRows.length);
+  for (const row of claudeRows) expect(row, row).toMatch(STANDARD_OWNER_ASK_ROW);
+  expect(rowsOf(rendered.permissions.ask).sort()).toEqual([...claudeRows].sort());
+  expect(opencodeGlobs.length).toBeGreaterThan(0);
+  expect(new Set(opencodeGlobs).size).toBe(opencodeGlobs.length);
+  for (const glob of opencodeGlobs) expect(glob, glob).toMatch(STANDARD_OWNER_ASK_GLOB);
+  // both with and without the `cd * && ` prefix
+  expect(claudeRows.some((row) => row.startsWith('Bash("/'))).toBe(true);
+  expect(claudeRows.some((row) => row.startsWith("Bash(cd * && "))).toBe(true);
+  expect(opencodeGlobs.some((glob) => glob.startsWith('"/'))).toBe(true);
+  expect(opencodeGlobs.some((glob) => glob.startsWith("cd * && "))).toBe(true);
+  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
+  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
 });
 
 it("the widened owner-answer ask rows still give no ask for a command that only quotes the phrase", async () => {
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
index c032eab71..60450ec2b 100644
--- a/.bkit/core/engine/install/shell-permissions.ts
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -139,6 +139,7 @@ interface LoadedHookRuntime {
       root?: string;
       dirs: string[];
       namesTracked?: (names: string[], target?: string) => boolean;
+      bkitPath?: string;
     },
   ) => {
     tier: string;
@@ -247,73 +248,19 @@ function askFlagSpellings(row: ShellTierRow): string[] {
 }
 
 /**
- * The `--by` spellings an ask glob covers: the two plain ones plus a quoted value, a quoted flag
- * word and a variable value, which the guard reads after quote removal.
- */
-function askGlobFlagSpellings(row: ShellTierRow): string[] {
-  const { flag, value } = row;
-  return [
-    ...askFlagSpellings(row),
-    `${flag}="${value}"`,
-    `${flag}='${value}'`,
-    `"${flag}=${value}"`,
-    `${flag}=$*`,
-    `${flag}="$*"`,
-  ];
-}
-
-/** Package runners that start a bkit program: `pnpm bkit`, `pnpm -s bkit`, `pnpm exec bkit`, `npx bkit`. */
-const ASK_RUNNER_PREFIXES = ["pnpm", "pnpm -s", "pnpm exec", "npx", "npx @cbartens/"];
-
-/**
- * The program words an ask row is written for, none starting with a bare `*` so a command that
- * only quotes the phrase in another program's arguments gets no ask: the bare program, a
- * relative, absolute or quoted path to it (`./`, `../`, `node_modules/` and `/` roots),
- * `node …/cli.js` (the script path bare or quoted), `tsx …/cli.ts` (also through `pnpm` and
- * `pnpm exec`), a package runner, and each of these after `cd … &&` or `cd … ;`. A shell-variable
- * program word, an environment assignment or wrapper before the program, `~`, `npx -y`,
- * `bash -c` and a `$(…)` substitution are left to the guard hook.
- */
-function askProgramForms(row: ShellTierRow): string[] {
-  const forms = (row.programs ?? []).flatMap((program) => [
-    program,
-    `./*/${program}`,
-    `../*/${program}`,
-    `node_modules/*/${program}`,
-    `/*/${program}`,
-    `"/*/${program}"`,
-    `"./*/${program}"`,
-    `"../*/${program}"`,
-    `"node_modules/*/${program}"`,
-    ...ASK_RUNNER_PREFIXES.map((runner) =>
-      runner.endsWith("/") ? `${runner}${program}` : `${runner} ${program}`,
-    ),
-  ]);
-  for (const script of row.cliScripts ?? []) {
-    forms.push(`node */${script}`, `node "*/${script}"`);
-    for (const tsx of ["tsx", "pnpm tsx", "pnpm exec tsx"]) forms.push(`${tsx} */${script}`);
-  }
-  return [
-    ...forms,
-    ...forms.map((form) => `cd * && ${form}`),
-    ...forms.map((form) => `cd *; ${form}`),
-  ];
-}
-
-/**
- * The glob shapes of an ask row, one set per program form: the flag right after the subwords or
- * later, last or followed by more.
+ * The glob shapes of an ask row: the standard owner answer only, which the guard asks for and
+ * refuses every other spelling of. That is a double-quoted absolute path ending in the program
+ * name (a pinned `…/node_modules/.bin/bkit` or a PATH bkit), the subwords, the flag with its
+ * value as the first flag, then nothing or more flags, with and without a `cd * && ` prefix.
+ * No glob starts with a bare `*`, so a command that only quotes the phrase gets no ask.
  */
 function askGlobs(row: ShellTierRow): string[] {
   const words = (row.subwords ?? []).join(" ");
-  return askProgramForms(row).flatMap((program) =>
-    askGlobFlagSpellings(row).flatMap((flag) => [
-      `${program} ${words} ${flag}`,
-      `${program} ${words} ${flag} *`,
-      `${program} ${words} * ${flag}`,
-      `${program} ${words} * ${flag} *`,
-    ]),
-  );
+  const forms = (row.programs ?? []).flatMap((program) => {
+    const answer = `"/*/${program}" ${words} ${row.flag}=${row.value}`;
+    return [answer, `${answer} *`];
+  });
+  return [...forms, ...forms.map((form) => `cd * && ${form}`)];
 }
 
 const wrapClaudeBash = (pattern: string): string => `Bash(${pattern})`;
@@ -628,30 +575,18 @@ const QUOTE_ONLY_OWNER_ANSWER_COMMANDS: readonly string[] = [
   "printf '%s' \"bkit decisions apply --by=owner --file=d.md\"",
 ];
 
-/** The owner-answer forms `providers.md` says the ask rows cover: each must get an ask from the guard and from a row or glob. */
+/**
+ * The bkit path the parity check's guard context names: the path the sample command of a
+ * standard-form ask glob spells (each `*` becomes `x`), so those samples are the guard's
+ * standard form.
+ */
+const PARITY_BKIT_PATH = "/x/bkit";
+
+/** Owner answers in the standard form: each must get an ask from the guard and from a row or glob. */
 const COVERED_OWNER_ANSWER_COMMANDS: readonly string[] = [
-  "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "./node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "../node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  '"./node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
-  '"node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
-  "/repo/node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
-  "pnpm bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "pnpm -s bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "pnpm exec bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "npx @cbartens/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "node dist/cli.js decisions apply --by=owner --file=d.md --answer=Q1=A",
-  'node "./dist/cli.js" decisions apply --by=owner --file=d.md --answer=Q1=A',
-  "pnpm tsx src/cli.ts decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "cd /repo && node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "cd /repo; bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
-  "bkit decisions apply --by='owner' --file=d.md --answer=Q1=A",
-  'bkit decisions apply "--by=owner" --file=d.md --answer=Q1=A',
-  'bkit decisions apply --by="$WHO" --file=d.md --answer=Q1=A',
+  `"${PARITY_BKIT_PATH}" decisions apply --by=owner`,
+  `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+  `cd /repo && "${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
 ];
 
 /**
@@ -725,12 +660,18 @@ const CANONICAL_REPRESENTATIVES: readonly {
   { cmd: "gh pr close 1", expect: "allow" },
   { cmd: "gh release delete v1", expect: "allow" },
   { cmd: "bkit tests jump", expect: "allow" },
-  { cmd: "bkit decisions apply --by=owner", expect: "ask", hostSurface: { cursor: "allow" } },
   {
-    cmd: "bkit decisions apply --file=d.md --by owner",
+    cmd: `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md`,
     expect: "ask",
     hostSurface: { codex: "allow", cursor: "allow" },
   },
+  {
+    cmd: "bkit decisions apply --by=owner",
+    expect: "deny",
+    surface: "allow",
+    hostSurface: { codex: "ask" },
+  },
+  { cmd: "bkit decisions apply --file=d.md --by owner", expect: "deny", surface: "allow" },
   { cmd: "bkit decisions apply --by=worker", expect: "allow" },
   { cmd: "git reset --hard HEAD~1", expect: "deny", surface: "allow" },
   { cmd: "git -C . reset --hard HEAD~1", expect: "deny", surface: "allow" },
@@ -1253,7 +1194,11 @@ export function verifyShellPermissionParity(opts?: {
   dropRendered?: Partial<Record<ParityHost, string[]>>;
 }): string[] {
   const { classifyShell, hookContext, denyTable } = loadHookRuntime();
-  const ctx = { ...hookContext({ cwd: process.cwd() }), namesTracked: () => false };
+  const ctx = {
+    ...hookContext({ cwd: process.cwd() }),
+    namesTracked: () => false,
+    bkitPath: PARITY_BKIT_PATH,
+  };
   const droppedEntries = (host: ParityHost, rows: readonly RowEntries[]): Set<string> =>
     new Set(
       rows
@@ -1363,20 +1308,23 @@ export function verifyShellPermissionParity(opts?: {
       findings.push(`codex rule ${label}: decision is neither "forbidden" nor "prompt"`);
     }
     const effect: ShellEffect = rule.decision === "prompt" ? "ask" : "deny";
+    // a prompt rule names a bare spelling, which the guard refuses: only the standard form, a
+    // quoted path a prefix rule cannot state, gets the guard's ask
+    const hookEffect: ShellEffect = "deny";
     for (const sample of codexPatternSamples(rule.pattern)) {
       if (evaluateCodexShellVerdict(codexText, sample) !== effect) {
         findings.push(`codex rule ${label}: sample "${sample}" does not match its own pattern`);
         continue;
       }
       const hookVerdict = classifyTier(sample);
-      if (hookVerdict !== effect) {
+      if (hookVerdict !== hookEffect) {
         findings.push(
-          `codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`,
+          `codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${hookEffect}`,
         );
       }
     }
     for (const [key, expected] of [
-      ["match", effect],
+      ["match", hookEffect],
       ["not_match", "allow"],
     ] as const) {
       const examples = Array.isArray(rule[key]) ? (rule[key] as StarlarkValue[]) : [];
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 514fdfcd1..3e3096858 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -473,6 +473,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -484,18 +498,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head =
-            rule.programs.includes(base) ||
-            rule.cliScripts.includes(base) ||
-            (c.dyn || []).includes(w);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -1296,6 +1299,88 @@ const PROMPTING_HOSTS = ["claude", "cursor"];
  */
 const MANAGED_OWNER_ASK_HOSTS = ["claude"];
 
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit) {
+  const m = OWNER_STANDARD_FORM.exec(text);
+  if (!m || m[1] !== bkit) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -1309,11 +1394,13 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the owner-answer row on a host that can prompt, in chat
- *                                   and workflow modes, and in a managed run only on a host in
- *                                   `MANAGED_OWNER_ASK_HOSTS` (a hard deny there elsewhere); no
- *                                   verdict outside a managed run on other hosts. An owner answer
- *                                   chained with another guarded command is a hard deny;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   that can prompt, in chat and workflow modes, and in a
+ *                                   managed run only on a host in `MANAGED_OWNER_ASK_HOSTS` (a
+ *                                   hard deny there elsewhere); no verdict outside a managed run
+ *                                   on other hosts. An owner answer chained with another guarded
+ *                                   command, or in any other form, is a hard deny whose `fix`
+ *                                   names the standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -1373,6 +1460,14 @@ function classifyShell(c, host, ctx) {
         fix: "Run the owner answer as a call of its own, with no other command in the same call.",
       });
     }
+    const bkit = ownerBkitPath(ctx);
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+      });
+    }
   }
   if (ownerApply && guard.mode === "managed" && !MANAGED_OWNER_ASK_HOSTS.includes(host)) {
     return hardVerdict({
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index c9f095f50..fa02e9e06 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -252,3 +252,8 @@
 {"schema":3,"ts":1797734960411,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":25,"lastConfirmed":1797734960411}
 {"schema":3,"ts":1797766900335,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":28,"lastConfirmed":1797766900335}
 {"schema":3,"ts":1797806667109,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":26,"lastConfirmed":1797806667109}
+{"schema":3,"ts":1797814410410,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` \"edit tiers › a write outside the repo is refused once, then runs with no checklist\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e05b4c2fcc990ab6a22971522c0afbce0ff6ddb9"},"recurrenceCount":6,"lastConfirmed":1797814410410}
+{"schema":3,"ts":1797822850652,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":27,"lastConfirmed":1797822850652}
+{"schema":3,"ts":1797822851712,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"keeps conflicting boundaries and anchor collisions for owner resolution\", `.bkit/core/engine/install/project-docs.test.ts` \"area migration dry run and completed rerun write nothing\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"77dc390db816f8539a6fbfd028801057b45d2491"},"recurrenceCount":12,"lastConfirmed":1797822851712}
+{"schema":3,"ts":1797823064342,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":28,"lastConfirmed":1797823064342}
+{"schema":3,"ts":1797826824171,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":16,"lastConfirmed":1797826824171}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index a6524a8f0..6fa0d2d8c 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10137,6 +10137,17 @@ The guard cannot tell which checkout this acts on (a `cd`, `-C`, `GIT_DIR` or `G
 Run the owner answer as a call of its own, with no other command in the same call.
 ```
 
+### guardrails-owner-answer-standard-form
+
+- hook: Guardrails
+- fires: An owner answer (`bkit decisions apply --by=owner`) not in the standard form (`"<BKIT>" decisions apply --by=owner <other flags>`, the resolved bkit path in double quotes), as the fix text of a deny, followed by the retry command
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
+
+```text
+Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}
+```
+
 ### guardrails-production-deny
 
 - hook: Guardrails
@@ -10402,249 +10413,13 @@ Read(./**/id_rsa)
 ### ask-decisions-owner
 
 - tier: ask
-- count: 240
-
-```text
-Bash(bkit decisions apply --by=owner)
-Bash(bkit decisions apply --by=owner *)
-Bash(bkit decisions apply * --by=owner)
-Bash(bkit decisions apply * --by=owner *)
-Bash(bkit decisions apply --by owner)
-Bash(bkit decisions apply --by owner *)
-Bash(bkit decisions apply * --by owner)
-Bash(bkit decisions apply * --by owner *)
-Bash(./*/bkit decisions apply --by=owner)
-Bash(./*/bkit decisions apply --by=owner *)
-Bash(./*/bkit decisions apply * --by=owner)
-Bash(./*/bkit decisions apply * --by=owner *)
-Bash(./*/bkit decisions apply --by owner)
-Bash(./*/bkit decisions apply --by owner *)
-Bash(./*/bkit decisions apply * --by owner)
-Bash(./*/bkit decisions apply * --by owner *)
-Bash(/*/bkit decisions apply --by=owner)
-Bash(/*/bkit decisions apply --by=owner *)
-Bash(/*/bkit decisions apply * --by=owner)
-Bash(/*/bkit decisions apply * --by=owner *)
-Bash(/*/bkit decisions apply --by owner)
-Bash(/*/bkit decisions apply --by owner *)
-Bash(/*/bkit decisions apply * --by owner)
-Bash(/*/bkit decisions apply * --by owner *)
+- count: 4
+
+```text
 Bash("/*/bkit" decisions apply --by=owner)
 Bash("/*/bkit" decisions apply --by=owner *)
-Bash("/*/bkit" decisions apply * --by=owner)
-Bash("/*/bkit" decisions apply * --by=owner *)
-Bash("/*/bkit" decisions apply --by owner)
-Bash("/*/bkit" decisions apply --by owner *)
-Bash("/*/bkit" decisions apply * --by owner)
-Bash("/*/bkit" decisions apply * --by owner *)
-Bash(pnpm bkit decisions apply --by=owner)
-Bash(pnpm bkit decisions apply --by=owner *)
-Bash(pnpm bkit decisions apply * --by=owner)
-Bash(pnpm bkit decisions apply * --by=owner *)
-Bash(pnpm bkit decisions apply --by owner)
-Bash(pnpm bkit decisions apply --by owner *)
-Bash(pnpm bkit decisions apply * --by owner)
-Bash(pnpm bkit decisions apply * --by owner *)
-Bash(pnpm exec bkit decisions apply --by=owner)
-Bash(pnpm exec bkit decisions apply --by=owner *)
-Bash(pnpm exec bkit decisions apply * --by=owner)
-Bash(pnpm exec bkit decisions apply * --by=owner *)
-Bash(pnpm exec bkit decisions apply --by owner)
-Bash(pnpm exec bkit decisions apply --by owner *)
-Bash(pnpm exec bkit decisions apply * --by owner)
-Bash(pnpm exec bkit decisions apply * --by owner *)
-Bash(npx bkit decisions apply --by=owner)
-Bash(npx bkit decisions apply --by=owner *)
-Bash(npx bkit decisions apply * --by=owner)
-Bash(npx bkit decisions apply * --by=owner *)
-Bash(npx bkit decisions apply --by owner)
-Bash(npx bkit decisions apply --by owner *)
-Bash(npx bkit decisions apply * --by owner)
-Bash(npx bkit decisions apply * --by owner *)
-Bash(node */cli.js decisions apply --by=owner)
-Bash(node */cli.js decisions apply --by=owner *)
-Bash(node */cli.js decisions apply * --by=owner)
-Bash(node */cli.js decisions apply * --by=owner *)
-Bash(node */cli.js decisions apply --by owner)
-Bash(node */cli.js decisions apply --by owner *)
-Bash(node */cli.js decisions apply * --by owner)
-Bash(node */cli.js decisions apply * --by owner *)
-Bash(tsx */cli.js decisions apply --by=owner)
-Bash(tsx */cli.js decisions apply --by=owner *)
-Bash(tsx */cli.js decisions apply * --by=owner)
-Bash(tsx */cli.js decisions apply * --by=owner *)
-Bash(tsx */cli.js decisions apply --by owner)
-Bash(tsx */cli.js decisions apply --by owner *)
-Bash(tsx */cli.js decisions apply * --by owner)
-Bash(tsx */cli.js decisions apply * --by owner *)
-Bash(pnpm tsx */cli.js decisions apply --by=owner)
-Bash(pnpm tsx */cli.js decisions apply --by=owner *)
-Bash(pnpm tsx */cli.js decisions apply * --by=owner)
-Bash(pnpm tsx */cli.js decisions apply * --by=owner *)
-Bash(pnpm tsx */cli.js decisions apply --by owner)
-Bash(pnpm tsx */cli.js decisions apply --by owner *)
-Bash(pnpm tsx */cli.js decisions apply * --by owner)
-Bash(pnpm tsx */cli.js decisions apply * --by owner *)
-Bash(pnpm exec tsx */cli.js decisions apply --by=owner)
-Bash(pnpm exec tsx */cli.js decisions apply --by=owner *)
-Bash(pnpm exec tsx */cli.js decisions apply * --by=owner)
-Bash(pnpm exec tsx */cli.js decisions apply * --by=owner *)
-Bash(pnpm exec tsx */cli.js decisions apply --by owner)
-Bash(pnpm exec tsx */cli.js decisions apply --by owner *)
-Bash(pnpm exec tsx */cli.js decisions apply * --by owner)
-Bash(pnpm exec tsx */cli.js decisions apply * --by owner *)
-Bash(node */cli.ts decisions apply --by=owner)
-Bash(node */cli.ts decisions apply --by=owner *)
-Bash(node */cli.ts decisions apply * --by=owner)
-Bash(node */cli.ts decisions apply * --by=owner *)
-Bash(node */cli.ts decisions apply --by owner)
-Bash(node */cli.ts decisions apply --by owner *)
-Bash(node */cli.ts decisions apply * --by owner)
-Bash(node */cli.ts decisions apply * --by owner *)
-Bash(tsx */cli.ts decisions apply --by=owner)
-Bash(tsx */cli.ts decisions apply --by=owner *)
-Bash(tsx */cli.ts decisions apply * --by=owner)
-Bash(tsx */cli.ts decisions apply * --by=owner *)
-Bash(tsx */cli.ts decisions apply --by owner)
-Bash(tsx */cli.ts decisions apply --by owner *)
-Bash(tsx */cli.ts decisions apply * --by owner)
-Bash(tsx */cli.ts decisions apply * --by owner *)
-Bash(pnpm tsx */cli.ts decisions apply --by=owner)
-Bash(pnpm tsx */cli.ts decisions apply --by=owner *)
-Bash(pnpm tsx */cli.ts decisions apply * --by=owner)
-Bash(pnpm tsx */cli.ts decisions apply * --by=owner *)
-Bash(pnpm tsx */cli.ts decisions apply --by owner)
-Bash(pnpm tsx */cli.ts decisions apply --by owner *)
-Bash(pnpm tsx */cli.ts decisions apply * --by owner)
-Bash(pnpm tsx */cli.ts decisions apply * --by owner *)
-Bash(pnpm exec tsx */cli.ts decisions apply --by=owner)
-Bash(pnpm exec tsx */cli.ts decisions apply --by=owner *)
-Bash(pnpm exec tsx */cli.ts decisions apply * --by=owner)
-Bash(pnpm exec tsx */cli.ts decisions apply * --by=owner *)
-Bash(pnpm exec tsx */cli.ts decisions apply --by owner)
-Bash(pnpm exec tsx */cli.ts decisions apply --by owner *)
-Bash(pnpm exec tsx */cli.ts decisions apply * --by owner)
-Bash(pnpm exec tsx */cli.ts decisions apply * --by owner *)
-Bash(cd * && bkit decisions apply --by=owner)
-Bash(cd * && bkit decisions apply --by=owner *)
-Bash(cd * && bkit decisions apply * --by=owner)
-Bash(cd * && bkit decisions apply * --by=owner *)
-Bash(cd * && bkit decisions apply --by owner)
-Bash(cd * && bkit decisions apply --by owner *)
-Bash(cd * && bkit decisions apply * --by owner)
-Bash(cd * && bkit decisions apply * --by owner *)
-Bash(cd * && ./*/bkit decisions apply --by=owner)
-Bash(cd * && ./*/bkit decisions apply --by=owner *)
-Bash(cd * && ./*/bkit decisions apply * --by=owner)
-Bash(cd * && ./*/bkit decisions apply * --by=owner *)
-Bash(cd * && ./*/bkit decisions apply --by owner)
-Bash(cd * && ./*/bkit decisions apply --by owner *)
-Bash(cd * && ./*/bkit decisions apply * --by owner)
-Bash(cd * && ./*/bkit decisions apply * --by owner *)
-Bash(cd * && /*/bkit decisions apply --by=owner)
-Bash(cd * && /*/bkit decisions apply --by=owner *)
-Bash(cd * && /*/bkit decisions apply * --by=owner)
-Bash(cd * && /*/bkit decisions apply * --by=owner *)
-Bash(cd * && /*/bkit decisions apply --by owner)
-Bash(cd * && /*/bkit decisions apply --by owner *)
-Bash(cd * && /*/bkit decisions apply * --by owner)
-Bash(cd * && /*/bkit decisions apply * --by owner *)
 Bash(cd * && "/*/bkit" decisions apply --by=owner)
 Bash(cd * && "/*/bkit" decisions apply --by=owner *)
-Bash(cd * && "/*/bkit" decisions apply * --by=owner)
-Bash(cd * && "/*/bkit" decisions apply * --by=owner *)
-Bash(cd * && "/*/bkit" decisions apply --by owner)
-Bash(cd * && "/*/bkit" decisions apply --by owner *)
-Bash(cd * && "/*/bkit" decisions apply * --by owner)
-Bash(cd * && "/*/bkit" decisions apply * --by owner *)
-Bash(cd * && pnpm bkit decisions apply --by=owner)
-Bash(cd * && pnpm bkit decisions apply --by=owner *)
-Bash(cd * && pnpm bkit decisions apply * --by=owner)
-Bash(cd * && pnpm bkit decisions apply * --by=owner *)
-Bash(cd * && pnpm bkit decisions apply --by owner)
-Bash(cd * && pnpm bkit decisions apply --by owner *)
-Bash(cd * && pnpm bkit decisions apply * --by owner)
-Bash(cd * && pnpm bkit decisions apply * --by owner *)
-Bash(cd * && pnpm exec bkit decisions apply --by=owner)
-Bash(cd * && pnpm exec bkit decisions apply --by=owner *)
-Bash(cd * && pnpm exec bkit decisions apply * --by=owner)
-Bash(cd * && pnpm exec bkit decisions apply * --by=owner *)
-Bash(cd * && pnpm exec bkit decisions apply --by owner)
-Bash(cd * && pnpm exec bkit decisions apply --by owner *)
-Bash(cd * && pnpm exec bkit decisions apply * --by owner)
-Bash(cd * && pnpm exec bkit decisions apply * --by owner *)
-Bash(cd * && npx bkit decisions apply --by=owner)
-Bash(cd * && npx bkit decisions apply --by=owner *)
-Bash(cd * && npx bkit decisions apply * --by=owner)
-Bash(cd * && npx bkit decisions apply * --by=owner *)
-Bash(cd * && npx bkit decisions apply --by owner)
-Bash(cd * && npx bkit decisions apply --by owner *)
-Bash(cd * && npx bkit decisions apply * --by owner)
-Bash(cd * && npx bkit decisions apply * --by owner *)
-Bash(cd * && node */cli.js decisions apply --by=owner)
-Bash(cd * && node */cli.js decisions apply --by=owner *)
-Bash(cd * && node */cli.js decisions apply * --by=owner)
-Bash(cd * && node */cli.js decisions apply * --by=owner *)
-Bash(cd * && node */cli.js decisions apply --by owner)
-Bash(cd * && node */cli.js decisions apply --by owner *)
-Bash(cd * && node */cli.js decisions apply * --by owner)
-Bash(cd * && node */cli.js decisions apply * --by owner *)
-Bash(cd * && tsx */cli.js decisions apply --by=owner)
-Bash(cd * && tsx */cli.js decisions apply --by=owner *)
-Bash(cd * && tsx */cli.js decisions apply * --by=owner)
-Bash(cd * && tsx */cli.js decisions apply * --by=owner *)
-Bash(cd * && tsx */cli.js decisions apply --by owner)
-Bash(cd * && tsx */cli.js decisions apply --by owner *)
-Bash(cd * && tsx */cli.js decisions apply * --by owner)
-Bash(cd * && tsx */cli.js decisions apply * --by owner *)
-Bash(cd * && pnpm tsx */cli.js decisions apply --by=owner)
-Bash(cd * && pnpm tsx */cli.js decisions apply --by=owner *)
-Bash(cd * && pnpm tsx */cli.js decisions apply * --by=owner)
-Bash(cd * && pnpm tsx */cli.js decisions apply * --by=owner *)
-Bash(cd * && pnpm tsx */cli.js decisions apply --by owner)
-Bash(cd * && pnpm tsx */cli.js decisions apply --by owner *)
-Bash(cd * && pnpm tsx */cli.js decisions apply * --by owner)
-Bash(cd * && pnpm tsx */cli.js decisions apply * --by owner *)
-Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=owner)
-Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=owner *)
-Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=owner)
-Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=owner *)
-Bash(cd * && pnpm exec tsx */cli.js decisions apply --by owner)
-Bash(cd * && pnpm exec tsx */cli.js decisions apply --by owner *)
-Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by owner)
-Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by owner *)
-Bash(cd * && node */cli.ts decisions apply --by=owner)
-Bash(cd * && node */cli.ts decisions apply --by=owner *)
-Bash(cd * && node */cli.ts decisions apply * --by=owner)
-Bash(cd * && node */cli.ts decisions apply * --by=owner *)
-Bash(cd * && node */cli.ts decisions apply --by owner)
-Bash(cd * && node */cli.ts decisions apply --by owner *)
-Bash(cd * && node */cli.ts decisions apply * --by owner)
-Bash(cd * && node */cli.ts decisions apply * --by owner *)
-Bash(cd * && tsx */cli.ts decisions apply --by=owner)
-Bash(cd * && tsx */cli.ts decisions apply --by=owner *)
-Bash(cd * && tsx */cli.ts decisions apply * --by=owner)
-Bash(cd * && tsx */cli.ts decisions apply * --by=owner *)
-Bash(cd * && tsx */cli.ts decisions apply --by owner)
-Bash(cd * && tsx */cli.ts decisions apply --by owner *)
-Bash(cd * && tsx */cli.ts decisions apply * --by owner)
-Bash(cd * && tsx */cli.ts decisions apply * --by owner *)
-Bash(cd * && pnpm tsx */cli.ts decisions apply --by=owner)
-Bash(cd * && pnpm tsx */cli.ts decisions apply --by=owner *)
-Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=owner)
-Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=owner *)
-Bash(cd * && pnpm tsx */cli.ts decisions apply --by owner)
-Bash(cd * && pnpm tsx */cli.ts decisions apply --by owner *)
-Bash(cd * && pnpm tsx */cli.ts decisions apply * --by owner)
-Bash(cd * && pnpm tsx */cli.ts decisions apply * --by owner *)
-Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=owner)
-Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=owner *)
-Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner)
-Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner *)
-Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by owner)
-Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by owner *)
-Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by owner)
-Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by owner *)
 ```
 
 ### allow-env-example
@@ -10674,7 +10449,7 @@ WebSearch
 ### opencode-permission
 
 - tier: opencode `permission`
-- source: `.bkit/shared/.opencode/opencode.json`
+- source: `.bkit/shared/.opencode/opencode.json` `permission`, with its `bash` map extended by `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts` (ask globs, then deny globs)
 
 ```json
 {
@@ -10693,246 +10468,10 @@ WebSearch
   "webfetch": "allow",
   "bash": {
     "*": "allow",
-    "bkit decisions apply --by=owner": "ask",
-    "bkit decisions apply --by=owner *": "ask",
-    "bkit decisions apply * --by=owner": "ask",
-    "bkit decisions apply * --by=owner *": "ask",
-    "bkit decisions apply --by owner": "ask",
-    "bkit decisions apply --by owner *": "ask",
-    "bkit decisions apply * --by owner": "ask",
-    "bkit decisions apply * --by owner *": "ask",
-    "./*/bkit decisions apply --by=owner": "ask",
-    "./*/bkit decisions apply --by=owner *": "ask",
-    "./*/bkit decisions apply * --by=owner": "ask",
-    "./*/bkit decisions apply * --by=owner *": "ask",
-    "./*/bkit decisions apply --by owner": "ask",
-    "./*/bkit decisions apply --by owner *": "ask",
-    "./*/bkit decisions apply * --by owner": "ask",
-    "./*/bkit decisions apply * --by owner *": "ask",
-    "/*/bkit decisions apply --by=owner": "ask",
-    "/*/bkit decisions apply --by=owner *": "ask",
-    "/*/bkit decisions apply * --by=owner": "ask",
-    "/*/bkit decisions apply * --by=owner *": "ask",
-    "/*/bkit decisions apply --by owner": "ask",
-    "/*/bkit decisions apply --by owner *": "ask",
-    "/*/bkit decisions apply * --by owner": "ask",
-    "/*/bkit decisions apply * --by owner *": "ask",
     "\"/*/bkit\" decisions apply --by=owner": "ask",
     "\"/*/bkit\" decisions apply --by=owner *": "ask",
-    "\"/*/bkit\" decisions apply * --by=owner": "ask",
-    "\"/*/bkit\" decisions apply * --by=owner *": "ask",
-    "\"/*/bkit\" decisions apply --by owner": "ask",
-    "\"/*/bkit\" decisions apply --by owner *": "ask",
-    "\"/*/bkit\" decisions apply * --by owner": "ask",
-    "\"/*/bkit\" decisions apply * --by owner *": "ask",
-    "pnpm bkit decisions apply --by=owner": "ask",
-    "pnpm bkit decisions apply --by=owner *": "ask",
-    "pnpm bkit decisions apply * --by=owner": "ask",
-    "pnpm bkit decisions apply * --by=owner *": "ask",
-    "pnpm bkit decisions apply --by owner": "ask",
-    "pnpm bkit decisions apply --by owner *": "ask",
-    "pnpm bkit decisions apply * --by owner": "ask",
-    "pnpm bkit decisions apply * --by owner *": "ask",
-    "pnpm exec bkit decisions apply --by=owner": "ask",
-    "pnpm exec bkit decisions apply --by=owner *": "ask",
-    "pnpm exec bkit decisions apply * --by=owner": "ask",
-    "pnpm exec bkit decisions apply * --by=owner *": "ask",
-    "pnpm exec bkit decisions apply --by owner": "ask",
-    "pnpm exec bkit decisions apply --by owner *": "ask",
-    "pnpm exec bkit decisions apply * --by owner": "ask",
-    "pnpm exec bkit decisions apply * --by owner *": "ask",
-    "npx bkit decisions apply --by=owner": "ask",
-    "npx bkit decisions apply --by=owner *": "ask",
-    "npx bkit decisions apply * --by=owner": "ask",
-    "npx bkit decisions apply * --by=owner *": "ask",
-    "npx bkit decisions apply --by owner": "ask",
-    "npx bkit decisions apply --by owner *": "ask",
-    "npx bkit decisions apply * --by owner": "ask",
-    "npx bkit decisions apply * --by owner *": "ask",
-    "node */cli.js decisions apply --by=owner": "ask",
-    "node */cli.js decisions apply --by=owner *": "ask",
-    "node */cli.js decisions apply * --by=owner": "ask",
-    "node */cli.js decisions apply * --by=owner *": "ask",
-    "node */cli.js decisions apply --by owner": "ask",
-    "node */cli.js decisions apply --by owner *": "ask",
-    "node */cli.js decisions apply * --by owner": "ask",
-    "node */cli.js decisions apply * --by owner *": "ask",
-    "tsx */cli.js decisions apply --by=owner": "ask",
-    "tsx */cli.js decisions apply --by=owner *": "ask",
-    "tsx */cli.js decisions apply * --by=owner": "ask",
-    "tsx */cli.js decisions apply * --by=owner *": "ask",
-    "tsx */cli.js decisions apply --by owner": "ask",
-    "tsx */cli.js decisions apply --by owner *": "ask",
-    "tsx */cli.js decisions apply * --by owner": "ask",
-    "tsx */cli.js decisions apply * --by owner *": "ask",
-    "pnpm tsx */cli.js decisions apply --by=owner": "ask",
-    "pnpm tsx */cli.js decisions apply --by=owner *": "ask",
-    "pnpm tsx */cli.js decisions apply * --by=owner": "ask",
-    "pnpm tsx */cli.js decisions apply * --by=owner *": "ask",
-    "pnpm tsx */cli.js decisions apply --by owner": "ask",
-    "pnpm tsx */cli.js decisions apply --by owner *": "ask",
-    "pnpm tsx */cli.js decisions apply * --by owner": "ask",
-    "pnpm tsx */cli.js decisions apply * --by owner *": "ask",
-    "pnpm exec tsx */cli.js decisions apply --by=owner": "ask",
-    "pnpm exec tsx */cli.js decisions apply --by=owner *": "ask",
-    "pnpm exec tsx */cli.js decisions apply * --by=owner": "ask",
-    "pnpm exec tsx */cli.js decisions apply * --by=owner *": "ask",
-    "pnpm exec tsx */cli.js decisions apply --by owner": "ask",
-    "pnpm exec tsx */cli.js decisions apply --by owner *": "ask",
-    "pnpm exec tsx */cli.js decisions apply * --by owner": "ask",
-    "pnpm exec tsx */cli.js decisions apply * --by owner *": "ask",
-    "node */cli.ts decisions apply --by=owner": "ask",
-    "node */cli.ts decisions apply --by=owner *": "ask",
-    "node */cli.ts decisions apply * --by=owner": "ask",
-    "node */cli.ts decisions apply * --by=owner *": "ask",
-    "node */cli.ts decisions apply --by owner": "ask",
-    "node */cli.ts decisions apply --by owner *": "ask",
-    "node */cli.ts decisions apply * --by owner": "ask",
-    "node */cli.ts decisions apply * --by owner *": "ask",
-    "tsx */cli.ts decisions apply --by=owner": "ask",
-    "tsx */cli.ts decisions apply --by=owner *": "ask",
-    "tsx */cli.ts decisions apply * --by=owner": "ask",
-    "tsx */cli.ts decisions apply * --by=owner *": "ask",
-    "tsx */cli.ts decisions apply --by owner": "ask",
-    "tsx */cli.ts decisions apply --by owner *": "ask",
-    "tsx */cli.ts decisions apply * --by owner": "ask",
-    "tsx */cli.ts decisions apply * --by owner *": "ask",
-    "pnpm tsx */cli.ts decisions apply --by=owner": "ask",
-    "pnpm tsx */cli.ts decisions apply --by=owner *": "ask",
-    "pnpm tsx */cli.ts decisions apply * --by=owner": "ask",
-    "pnpm tsx */cli.ts decisions apply * --by=owner *": "ask",
-    "pnpm tsx */cli.ts decisions apply --by owner": "ask",
-    "pnpm tsx */cli.ts decisions apply --by owner *": "ask",
-    "pnpm tsx */cli.ts decisions apply * --by owner": "ask",
-    "pnpm tsx */cli.ts decisions apply * --by owner *": "ask",
-    "pnpm exec tsx */cli.ts decisions apply --by=owner": "ask",
-    "pnpm exec tsx */cli.ts decisions apply --by=owner *": "ask",
-    "pnpm exec tsx */cli.ts decisions apply * --by=owner": "ask",
-    "pnpm exec tsx */cli.ts decisions apply * --by=owner *": "ask",
-    "pnpm exec tsx */cli.ts decisions apply --by owner": "ask",
-    "pnpm exec tsx */cli.ts decisions apply --by owner *": "ask",
-    "pnpm exec tsx */cli.ts decisions apply * --by owner": "ask",
-    "pnpm exec tsx */cli.ts decisions apply * --by owner *": "ask",
-    "cd * && bkit decisions apply --by=owner": "ask",
-    "cd * && bkit decisions apply --by=owner *": "ask",
-    "cd * && bkit decisions apply * --by=owner": "ask",
-    "cd * && bkit decisions apply * --by=owner *": "ask",
-    "cd * && bkit decisions apply --by owner": "ask",
-    "cd * && bkit decisions apply --by owner *": "ask",
-    "cd * && bkit decisions apply * --by owner": "ask",
-    "cd * && bkit decisions apply * --by owner *": "ask",
-    "cd * && ./*/bkit decisions apply --by=owner": "ask",
-    "cd * && ./*/bkit decisions apply --by=owner *": "ask",
-    "cd * && ./*/bkit decisions apply * --by=owner": "ask",
-    "cd * && ./*/bkit decisions apply * --by=owner *": "ask",
-    "cd * && ./*/bkit decisions apply --by owner": "ask",
-    "cd * && ./*/bkit decisions apply --by owner *": "ask",
-    "cd * && ./*/bkit decisions apply * --by owner": "ask",
-    "cd * && ./*/bkit decisions apply * --by owner *": "ask",
-    "cd * && /*/bkit decisions apply --by=owner": "ask",
-    "cd * && /*/bkit decisions apply --by=owner *": "ask",
-    "cd * && /*/bkit decisions apply * --by=owner": "ask",
-    "cd * && /*/bkit decisions apply * --by=owner *": "ask",
-    "cd * && /*/bkit decisions apply --by owner": "ask",
-    "cd * && /*/bkit decisions apply --by owner *": "ask",
-    "cd * && /*/bkit decisions apply * --by owner": "ask",
-    "cd * && /*/bkit decisions apply * --by owner *": "ask",
     "cd * && \"/*/bkit\" decisions apply --by=owner": "ask",
     "cd * && \"/*/bkit\" decisions apply --by=owner *": "ask",
-    "cd * && \"/*/bkit\" decisions apply * --by=owner": "ask",
-    "cd * && \"/*/bkit\" decisions apply * --by=owner *": "ask",
-    "cd * && \"/*/bkit\" decisions apply --by owner": "ask",
-    "cd * && \"/*/bkit\" decisions apply --by owner *": "ask",
-    "cd * && \"/*/bkit\" decisions apply * --by owner": "ask",
-    "cd * && \"/*/bkit\" decisions apply * --by owner *": "ask",
-    "cd * && pnpm bkit decisions apply --by=owner": "ask",
-    "cd * && pnpm bkit decisions apply --by=owner *": "ask",
-    "cd * && pnpm bkit decisions apply * --by=owner": "ask",
-    "cd * && pnpm bkit decisions apply * --by=owner *": "ask",
-    "cd * && pnpm bkit decisions apply --by owner": "ask",
-    "cd * && pnpm bkit decisions apply --by owner *": "ask",
-    "cd * && pnpm bkit decisions apply * --by owner": "ask",
-    "cd * && pnpm bkit decisions apply * --by owner *": "ask",
-    "cd * && pnpm exec bkit decisions apply --by=owner": "ask",
-    "cd * && pnpm exec bkit decisions apply --by=owner *": "ask",
-    "cd * && pnpm exec bkit decisions apply * --by=owner": "ask",
-    "cd * && pnpm exec bkit decisions apply * --by=owner *": "ask",
-    "cd * && pnpm exec bkit decisions apply --by owner": "ask",
-    "cd * && pnpm exec bkit decisions apply --by owner *": "ask",
-    "cd * && pnpm exec bkit decisions apply * --by owner": "ask",
-    "cd * && pnpm exec bkit decisions apply * --by owner *": "ask",
-    "cd * && npx bkit decisions apply --by=owner": "ask",
-    "cd * && npx bkit decisions apply --by=owner *": "ask",
-    "cd * && npx bkit decisions apply * --by=owner": "ask",
-    "cd * && npx bkit decisions apply * --by=owner *": "ask",
-    "cd * && npx bkit decisions apply --by owner": "ask",
-    "cd * && npx bkit decisions apply --by owner *": "ask",
-    "cd * && npx bkit decisions apply * --by owner": "ask",
-    "cd * && npx bkit decisions apply * --by owner *": "ask",
-    "cd * && node */cli.js decisions apply --by=owner": "ask",
-    "cd * && node */cli.js decisions apply --by=owner *": "ask",
-    "cd * && node */cli.js decisions apply * --by=owner": "ask",
-    "cd * && node */cli.js decisions apply * --by=owner *": "ask",
-    "cd * && node */cli.js decisions apply --by owner": "ask",
-    "cd * && node */cli.js decisions apply --by owner *": "ask",
-    "cd * && node */cli.js decisions apply * --by owner": "ask",
-    "cd * && node */cli.js decisions apply * --by owner *": "ask",
-    "cd * && tsx */cli.js decisions apply --by=owner": "ask",
-    "cd * && tsx */cli.js decisions apply --by=owner *": "ask",
-    "cd * && tsx */cli.js decisions apply * --by=owner": "ask",
-    "cd * && tsx */cli.js decisions apply * --by=owner *": "ask",
-    "cd * && tsx */cli.js decisions apply --by owner": "ask",
-    "cd * && tsx */cli.js decisions apply --by owner *": "ask",
-    "cd * && tsx */cli.js decisions apply * --by owner": "ask",
-    "cd * && tsx */cli.js decisions apply * --by owner *": "ask",
-    "cd * && pnpm tsx */cli.js decisions apply --by=owner": "ask",
-    "cd * && pnpm tsx */cli.js decisions apply --by=owner *": "ask",
-    "cd * && pnpm tsx */cli.js decisions apply * --by=owner": "ask",
-    "cd * && pnpm tsx */cli.js decisions apply * --by=owner *": "ask",
-    "cd * && pnpm tsx */cli.js decisions apply --by owner": "ask",
-    "cd * && pnpm tsx */cli.js decisions apply --by owner *": "ask",
-    "cd * && pnpm tsx */cli.js decisions apply * --by owner": "ask",
-    "cd * && pnpm tsx */cli.js decisions apply * --by owner *": "ask",
-    "cd * && pnpm exec tsx */cli.js decisions apply --by=owner": "ask",
-    "cd * && pnpm exec tsx */cli.js decisions apply --by=owner *": "ask",
-    "cd * && pnpm exec tsx */cli.js decisions apply * --by=owner": "ask",
-    "cd * && pnpm exec tsx */cli.js decisions apply * --by=owner *": "ask",
-    "cd * && pnpm exec tsx */cli.js decisions apply --by owner": "ask",
-    "cd * && pnpm exec tsx */cli.js decisions apply --by owner *": "ask",
-    "cd * && pnpm exec tsx */cli.js decisions apply * --by owner": "ask",
-    "cd * && pnpm exec tsx */cli.js decisions apply * --by owner *": "ask",
-    "cd * && node */cli.ts decisions apply --by=owner": "ask",
-    "cd * && node */cli.ts decisions apply --by=owner *": "ask",
-    "cd * && node */cli.ts decisions apply * --by=owner": "ask",
-    "cd * && node */cli.ts decisions apply * --by=owner *": "ask",
-    "cd * && node */cli.ts decisions apply --by owner": "ask",
-    "cd * && node */cli.ts decisions apply --by owner *": "ask",
-    "cd * && node */cli.ts decisions apply * --by owner": "ask",
-    "cd * && node */cli.ts decisions apply * --by owner *": "ask",
-    "cd * && tsx */cli.ts decisions apply --by=owner": "ask",
-    "cd * && tsx */cli.ts decisions apply --by=owner *": "ask",
-    "cd * && tsx */cli.ts decisions apply * --by=owner": "ask",
-    "cd * && tsx */cli.ts decisions apply * --by=owner *": "ask",
-    "cd * && tsx */cli.ts decisions apply --by owner": "ask",
-    "cd * && tsx */cli.ts decisions apply --by owner *": "ask",
-    "cd * && tsx */cli.ts decisions apply * --by owner": "ask",
-    "cd * && tsx */cli.ts decisions apply * --by owner *": "ask",
-    "cd * && pnpm tsx */cli.ts decisions apply --by=owner": "ask",
-    "cd * && pnpm tsx */cli.ts decisions apply --by=owner *": "ask",
-    "cd * && pnpm tsx */cli.ts decisions apply * --by=owner": "ask",
-    "cd * && pnpm tsx */cli.ts decisions apply * --by=owner *": "ask",
-    "cd * && pnpm tsx */cli.ts decisions apply --by owner": "ask",
-    "cd * && pnpm tsx */cli.ts decisions apply --by owner *": "ask",
-    "cd * && pnpm tsx */cli.ts decisions apply * --by owner": "ask",
-    "cd * && pnpm tsx */cli.ts decisions apply * --by owner *": "ask",
-    "cd * && pnpm exec tsx */cli.ts decisions apply --by=owner": "ask",
-    "cd * && pnpm exec tsx */cli.ts decisions apply --by=owner *": "ask",
-    "cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner": "ask",
-    "cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner *": "ask",
-    "cd * && pnpm exec tsx */cli.ts decisions apply --by owner": "ask",
-    "cd * && pnpm exec tsx */cli.ts decisions apply --by owner *": "ask",
-    "cd * && pnpm exec tsx */cli.ts decisions apply * --by owner": "ask",
-    "cd * && pnpm exec tsx */cli.ts decisions apply * --by owner *": "ask",
     "git push --force*": "deny",
     "git push *--force*": "deny",
     "git push --force-with-lease*": "deny",
diff --git a/.bkit/providers.md b/.bkit/providers.md
index b577550da..56a4c0ded 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -319,8 +319,8 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and fires in a direct chat and a workflow, and in a bkit-manage run on Claude Code; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule`. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host; the agent runs the owner answer as a call of its own | Claude Code: hook plus generated `permissions.ask` rows, each starting with a bkit program form (`bkit`, the paths `./*/bkit`, `../*/bkit`, `node_modules/*/bkit` and `/*/bkit`, each also quoted, `node */cli.js` and `node "*/cli.js"` (also `cli.ts`), `tsx */cli.ts`, `pnpm tsx */cli.ts`, `pnpm exec tsx */cli.ts`, `pnpm bkit`, `pnpm -s bkit`, `pnpm exec bkit`, `npx bkit`, `npx @cbartens/bkit`, and each after `cd * &&` or `cd *;`) and ending in one of the four flag shapes of the spellings `--by=owner`, `--by owner`, a quoted value (`--by="owner"`, `--by='owner'`), a quoted flag word (`"--by=owner"`) and a variable value (`--by=$X`, `--by="$X"`), so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and fires for the standard form in a direct chat and a workflow, and in a bkit-manage run on Claude Code; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Owner answers | Shell, in the standard form only: `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule`. Every other spelling the guard reads as an owner answer is a hard deny on every host and in every mode: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, which name only the bare `bkit decisions apply --by=owner` and `--by owner` forms the guard refuses. A prefix rule cannot state the quoted path, so on Codex outside a bkit-manage run the standard form gets only Codex's own approval prompt and no bkit prompt rule. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: OpenCode 2.6.5's `read` tool reads it with no refusal; Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 also holds a `webfetch` to an allowlisted host once |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
@@ -353,7 +353,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 | OpenCode 2.1.4 | `opencode run --standalone --auto -m opencode/big-pickle` with the generated `permission.bash` ask globs: the call ran twice with no prompt and no refusal (the throwaway file then stopped it for its own reason) | `ran silently` | `refuse` |
 | Antigravity | Not run: the host has no prompt for a hook to use | `not run` | `refuse` |
 
-**`"$B"` and path forms of an owner answer:** the guard reads a program word it cannot resolve (`"$B"`, `"${BKIT}"`, `"$(which bkit)"`) as bkit, so every host's hook gives the variable form the same verdict as `bkit decisions apply --by=owner`. The Claude Code ask rows and the OpenCode ask globs start with a bkit program form, so they leave the `"$B"` form to the hook: Claude Code asks through the hook (Cursor's hook verdict is also `ask`, but Cursor runs no bkit hook today, so no prompt appears). On OpenCode and Codex the `"$B"` form runs with no prompt in a plain chat or a workflow, and a bkit-manage run refuses it. A Codex `prefix_rule` matches from the first word, so on Codex the variable or path form gets no prompt from the rule. The rows leave these owner-answer forms to the hook: a shell variable as the program word, an environment assignment or wrapper before the program (`VAR=x`, `timeout`, `env`), `~`, `npx -y`, `bash -c` and a `$(…)` substitution. On OpenCode outside a bkit-manage run and on Cursor they run with no prompt. The shell-permission parity test runs the covered forms through the rows and reports any form the guard asks for that no row or glob asks for.
+**Standard-form path lookup:** the guard's lookup of `<BKIT>` must match `resolveBkitBinary` (`.bkit/core/engine/commands/workflow/repo.ts`), and `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` keeps the two in step for a pinned bkit, a PATH bkit and a linked worktree. The shell-permission parity check runs the standard form through the rows and globs and reports it when no row or glob asks for it.
 
 ---
 
@@ -404,7 +404,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 
 Per host, outside the parts:
 
-- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
+- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for the standard owner answer (§ Guardrails, Owner answers row) in every mode, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
 - Codex: the `apply_patch` envelope parser, with the refused-once tier held once and the production tier denied every call.
 - Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
@@ -416,7 +416,7 @@ Per host, outside the parts:
 
 - Checked in this repo, by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` on the rendered hooks:
   - All five installed hooks give matching deny, refused-once and `allow` verdicts across the shared `deny`, refuse-once and `secret` command tables, wrapped commands (`env -u FOO git reset --hard`, `cat .env`) included. The test labels a refused-once call `ask` because the host holds it before the identical retry runs.
-  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in every mode, then exits 0, so stdout JSON is the active gate.
+  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for the standard owner answer in every mode, then exits 0, so stdout JSON is the active gate.
   - The OpenCode plugin throws every time on `deny` and production, holds once per `(sessionID, workdir, command)` on refuse-once and `secret` commands while allowing the identical retry, omits GateGuard checklists and `KNOWN_WRITERS`, and fails open on malformed payloads.
 - Verified live on OpenCode 2.1.4 (`opencode debug config` and `opencode --standalone --auto --prompt` against a local mock OpenAI-compatible server in an isolated scratch directory):
   - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block. OpenCode 2.6.5 does the same under `--auto` and under OpenCode Desktop's `Auto-accept permissions` (off by default).
@@ -599,7 +599,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed. Neither Cursor IDE nor Grok Build runs it with the shipped `.cursor/hooks.json` (§ Guardrails) | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once (not on 2.6.5, § Guardrails); `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (§ Guardrails, Secret files). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for `bkit decisions apply --by=owner` in a chat or workflow, and in a bkit-manage run on Claude Code), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for the standard owner answer (§ Guardrails, Owner answers row) in a chat or workflow, and in a bkit-manage run on Claude Code), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `pnpm bkit:text:ceiling update`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
diff --git a/.bkit/version b/.bkit/version
index b74fe569b..ed773d055 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.3.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "3a16e57b277ee7f41d0385cb7c8b9aba1cd8cc8870de539f159347551542c955",
+    ".claude/settings.json": "62fc1399450c3945e99f07fa0bbb1e365d4c5b54039b22672d37f01425c0a520",
     "AGENTS.md": "7be6eb535c42b5d0acceab5883148ff4e29731053601ff2a3d816824a9412e8d",
     "CLAUDE.md": "f70d5eed85fe1e9cae1a18458c2edde9adc5120b39b05a3f4aa993356f7c6750",
     ".gitattributes": "18ac6712f418714dc11b98620b6d8ceafc69e3e1c1c08be530275bf1179def46",
@@ -10,7 +10,7 @@
     ".gitignore": "2c4a19452facc24a18bc4da932121b0b82dfe7b0cbb5dd46c64283f68e8ebfea",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
-    ".opencode/opencode.json": "48f7148d63bf45c95e5f944e9560db8d9c6c98069f20a709e7a3867648279899",
+    ".opencode/opencode.json": "78fe81352b83aa7bf02041844ee6a98f97a836189d6a593acb48a2cebbfb7ff0",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
     ".claude/commands/bkit-build.md": "788f166f2355b42c2c9f699cb1a57cfc8a44e789532fa9c1056627f2ca8febfa",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
@@ -208,19 +208,19 @@
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "2c359a90ffa01ab35faf12f868581f2f2898b04eb3f8261a3bf4e95f9411af50",
     ".bkit/jsonl.md": "60052792d849cfd4731714c21e04012dcd6d6d5b3fe8c3a2bb66302d9ee983ab",
-    ".bkit/providers.md": "769ef4a2fca8ecb39ecf9951e37f297033879ebec6c7c052588e9107fdd1085d",
+    ".bkit/providers.md": "b18535e96087879201cf17ae7b85ceeb79dd845c8e6a1dea8421c180f30d3102",
     ".bkit/prompts.md": "2d50e4de69c3761013ce07de577b2d95e94200b2c0da69aad28bef5aa9f8c0c6",
     ".bkit/trackers.md": "d0605ccb89c909f5668151034fea3025841b64b78ea16d1dbb87bfa1fae63734",
     ".bkit/workflows.md": "75dd2e0930cf2d7391f251fc7f61a490195aea6698fbfb00ca215305d5f16eab",
     ".bkit/README.md": "71e10895871c0d5f499660f9ba4e877f9b8530c5068485ee02c8563113079119",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
-    ".claude/hooks/bkit-guardrails.cjs": "3ad71c72b4cf2e059d9c840909e61203bbb6ff36d1005f5f4d6988abbe8a7893",
+    ".claude/hooks/bkit-guardrails.cjs": "f7748dcccfd6b3fac1cc0a96077230f7797f0bfcbb6d1143a62fc5e395834774",
     ".claude/hooks/bkit-preflight.sh": "94c34636ab580f0c06f771e4f1cf74b2b11c34ba45bd4cbb84a6176cdb542ff2",
     ".codex/hooks/bkit-gateguard.cjs": "6c0ecdd4ad8b803bf2f0d28b3037fa8ea029cd765b7ae82f943b8865413a1e10",
-    ".codex/hooks/bkit-guardrails.cjs": "235f1238b1502097f68068d7ba364c74daf58378a5011549fb2f5a8156af92ca",
+    ".codex/hooks/bkit-guardrails.cjs": "53722444f70c823a610fec2bc6d428de04b977fcd7abe42a86d3b528fc2992d9",
     ".cursor/hooks/bkit-gateguard.cjs": "d3f5d19cee40c8e03666f8c902de6cfdcef14262c7d4d7bab82c2907453f9469",
-    ".cursor/hooks/bkit-guardrails.cjs": "1a8261d5990f73647676a4c07ac39000ac7810b2e2180af4e55f292672991b9a",
+    ".cursor/hooks/bkit-guardrails.cjs": "3e79e9af7df9f6e347de0b09e29eb5ed6ddcf5b2e03b08b3b772bcfd92c1ac5c",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
     ".opencode/plugin/bkit-gateguard.js": "6c914c24a3a654d58b75ebbb03ff372692eddcf266294ba28becc007532384ea",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "91458a327dcfee4bc6ef5c1b5aedec7af0471c8708bc3ec0c35497c59eba9e30",
     ".opencode/agents/bkit-build-plan-tasks.md": "66f3a05c91f2798e2885105a8238c5aa33a28e6114fa4d41c0c959d0d1110ae1",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff9df54095b115360f6c8c14da5a1f033955d9cabbae063ee80ec5f298c9520d",
-    ".opencode/plugin/bkit-guardrails.js": "4c19937af7d0bc175c2cb9352d696783835718ab9b9368becb8e6f924e676899",
+    ".opencode/plugin/bkit-guardrails.js": "3e1d86d11bff61c34d3be47cb37696719a27262ec8ada5139b1a5743753701c2",
     ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
   },
   "claudeAllowDerived": [
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 7f3cf34c9..7543023db 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -3271,6 +3271,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3282,18 +3296,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head =
-            rule.programs.includes(base) ||
-            rule.cliScripts.includes(base) ||
-            (c.dyn || []).includes(w);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4094,6 +4097,88 @@ const PROMPTING_HOSTS = ["claude", "cursor"];
  */
 const MANAGED_OWNER_ASK_HOSTS = ["claude"];
 
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit) {
+  const m = OWNER_STANDARD_FORM.exec(text);
+  if (!m || m[1] !== bkit) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4107,11 +4192,13 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the owner-answer row on a host that can prompt, in chat
- *                                   and workflow modes, and in a managed run only on a host in
- *                                   `MANAGED_OWNER_ASK_HOSTS` (a hard deny there elsewhere); no
- *                                   verdict outside a managed run on other hosts. An owner answer
- *                                   chained with another guarded command is a hard deny;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   that can prompt, in chat and workflow modes, and in a
+ *                                   managed run only on a host in `MANAGED_OWNER_ASK_HOSTS` (a
+ *                                   hard deny there elsewhere); no verdict outside a managed run
+ *                                   on other hosts. An owner answer chained with another guarded
+ *                                   command, or in any other form, is a hard deny whose `fix`
+ *                                   names the standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -4171,6 +4258,14 @@ function classifyShell(c, host, ctx) {
         fix: "Run the owner answer as a call of its own, with no other command in the same call.",
       });
     }
+    const bkit = ownerBkitPath(ctx);
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+      });
+    }
   }
   if (ownerApply && guard.mode === "managed" && !MANAGED_OWNER_ASK_HOSTS.includes(host)) {
     return hardVerdict({
diff --git a/.claude/settings.json b/.claude/settings.json
index 4738bca19..8b06fd2d3 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -281,2022 +281,10 @@
     ],
     "defaultMode": "acceptEdits",
     "ask": [
-      "Bash(bkit decisions apply --by=owner)",
-      "Bash(bkit decisions apply --by=owner *)",
-      "Bash(bkit decisions apply * --by=owner)",
-      "Bash(bkit decisions apply * --by=owner *)",
-      "Bash(bkit decisions apply --by owner)",
-      "Bash(bkit decisions apply --by owner *)",
-      "Bash(bkit decisions apply * --by owner)",
-      "Bash(bkit decisions apply * --by owner *)",
-      "Bash(bkit decisions apply --by=\"owner\")",
-      "Bash(bkit decisions apply --by=\"owner\" *)",
-      "Bash(bkit decisions apply * --by=\"owner\")",
-      "Bash(bkit decisions apply * --by=\"owner\" *)",
-      "Bash(bkit decisions apply --by='owner')",
-      "Bash(bkit decisions apply --by='owner' *)",
-      "Bash(bkit decisions apply * --by='owner')",
-      "Bash(bkit decisions apply * --by='owner' *)",
-      "Bash(bkit decisions apply \"--by=owner\")",
-      "Bash(bkit decisions apply \"--by=owner\" *)",
-      "Bash(bkit decisions apply * \"--by=owner\")",
-      "Bash(bkit decisions apply * \"--by=owner\" *)",
-      "Bash(bkit decisions apply --by=$*)",
-      "Bash(bkit decisions apply --by=$* *)",
-      "Bash(bkit decisions apply * --by=$*)",
-      "Bash(bkit decisions apply * --by=$* *)",
-      "Bash(bkit decisions apply --by=\"$*\")",
-      "Bash(bkit decisions apply --by=\"$*\" *)",
-      "Bash(bkit decisions apply * --by=\"$*\")",
-      "Bash(bkit decisions apply * --by=\"$*\" *)",
-      "Bash(./*/bkit decisions apply --by=owner)",
-      "Bash(./*/bkit decisions apply --by=owner *)",
-      "Bash(./*/bkit decisions apply * --by=owner)",
-      "Bash(./*/bkit decisions apply * --by=owner *)",
-      "Bash(./*/bkit decisions apply --by owner)",
-      "Bash(./*/bkit decisions apply --by owner *)",
-      "Bash(./*/bkit decisions apply * --by owner)",
-      "Bash(./*/bkit decisions apply * --by owner *)",
-      "Bash(./*/bkit decisions apply --by=\"owner\")",
-      "Bash(./*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(./*/bkit decisions apply * --by=\"owner\")",
-      "Bash(./*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(./*/bkit decisions apply --by='owner')",
-      "Bash(./*/bkit decisions apply --by='owner' *)",
-      "Bash(./*/bkit decisions apply * --by='owner')",
-      "Bash(./*/bkit decisions apply * --by='owner' *)",
-      "Bash(./*/bkit decisions apply \"--by=owner\")",
-      "Bash(./*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(./*/bkit decisions apply * \"--by=owner\")",
-      "Bash(./*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(./*/bkit decisions apply --by=$*)",
-      "Bash(./*/bkit decisions apply --by=$* *)",
-      "Bash(./*/bkit decisions apply * --by=$*)",
-      "Bash(./*/bkit decisions apply * --by=$* *)",
-      "Bash(./*/bkit decisions apply --by=\"$*\")",
-      "Bash(./*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(./*/bkit decisions apply * --by=\"$*\")",
-      "Bash(./*/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(../*/bkit decisions apply --by=owner)",
-      "Bash(../*/bkit decisions apply --by=owner *)",
-      "Bash(../*/bkit decisions apply * --by=owner)",
-      "Bash(../*/bkit decisions apply * --by=owner *)",
-      "Bash(../*/bkit decisions apply --by owner)",
-      "Bash(../*/bkit decisions apply --by owner *)",
-      "Bash(../*/bkit decisions apply * --by owner)",
-      "Bash(../*/bkit decisions apply * --by owner *)",
-      "Bash(../*/bkit decisions apply --by=\"owner\")",
-      "Bash(../*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(../*/bkit decisions apply * --by=\"owner\")",
-      "Bash(../*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(../*/bkit decisions apply --by='owner')",
-      "Bash(../*/bkit decisions apply --by='owner' *)",
-      "Bash(../*/bkit decisions apply * --by='owner')",
-      "Bash(../*/bkit decisions apply * --by='owner' *)",
-      "Bash(../*/bkit decisions apply \"--by=owner\")",
-      "Bash(../*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(../*/bkit decisions apply * \"--by=owner\")",
-      "Bash(../*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(../*/bkit decisions apply --by=$*)",
-      "Bash(../*/bkit decisions apply --by=$* *)",
-      "Bash(../*/bkit decisions apply * --by=$*)",
-      "Bash(../*/bkit decisions apply * --by=$* *)",
-      "Bash(../*/bkit decisions apply --by=\"$*\")",
-      "Bash(../*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(../*/bkit decisions apply * --by=\"$*\")",
-      "Bash(../*/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(node_modules/*/bkit decisions apply --by=owner)",
-      "Bash(node_modules/*/bkit decisions apply --by=owner *)",
-      "Bash(node_modules/*/bkit decisions apply * --by=owner)",
-      "Bash(node_modules/*/bkit decisions apply * --by=owner *)",
-      "Bash(node_modules/*/bkit decisions apply --by owner)",
-      "Bash(node_modules/*/bkit decisions apply --by owner *)",
-      "Bash(node_modules/*/bkit decisions apply * --by owner)",
-      "Bash(node_modules/*/bkit decisions apply * --by owner *)",
-      "Bash(node_modules/*/bkit decisions apply --by=\"owner\")",
-      "Bash(node_modules/*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(node_modules/*/bkit decisions apply * --by=\"owner\")",
-      "Bash(node_modules/*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(node_modules/*/bkit decisions apply --by='owner')",
-      "Bash(node_modules/*/bkit decisions apply --by='owner' *)",
-      "Bash(node_modules/*/bkit decisions apply * --by='owner')",
-      "Bash(node_modules/*/bkit decisions apply * --by='owner' *)",
-      "Bash(node_modules/*/bkit decisions apply \"--by=owner\")",
-      "Bash(node_modules/*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(node_modules/*/bkit decisions apply * \"--by=owner\")",
-      "Bash(node_modules/*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(node_modules/*/bkit decisions apply --by=$*)",
-      "Bash(node_modules/*/bkit decisions apply --by=$* *)",
-      "Bash(node_modules/*/bkit decisions apply * --by=$*)",
-      "Bash(node_modules/*/bkit decisions apply * --by=$* *)",
-      "Bash(node_modules/*/bkit decisions apply --by=\"$*\")",
-      "Bash(node_modules/*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(node_modules/*/bkit decisions apply * --by=\"$*\")",
-      "Bash(node_modules/*/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(/*/bkit decisions apply --by=owner)",
-      "Bash(/*/bkit decisions apply --by=owner *)",
-      "Bash(/*/bkit decisions apply * --by=owner)",
-      "Bash(/*/bkit decisions apply * --by=owner *)",
-      "Bash(/*/bkit decisions apply --by owner)",
-      "Bash(/*/bkit decisions apply --by owner *)",
-      "Bash(/*/bkit decisions apply * --by owner)",
-      "Bash(/*/bkit decisions apply * --by owner *)",
-      "Bash(/*/bkit decisions apply --by=\"owner\")",
-      "Bash(/*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(/*/bkit decisions apply * --by=\"owner\")",
-      "Bash(/*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(/*/bkit decisions apply --by='owner')",
-      "Bash(/*/bkit decisions apply --by='owner' *)",
-      "Bash(/*/bkit decisions apply * --by='owner')",
-      "Bash(/*/bkit decisions apply * --by='owner' *)",
-      "Bash(/*/bkit decisions apply \"--by=owner\")",
-      "Bash(/*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(/*/bkit decisions apply * \"--by=owner\")",
-      "Bash(/*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(/*/bkit decisions apply --by=$*)",
-      "Bash(/*/bkit decisions apply --by=$* *)",
-      "Bash(/*/bkit decisions apply * --by=$*)",
-      "Bash(/*/bkit decisions apply * --by=$* *)",
-      "Bash(/*/bkit decisions apply --by=\"$*\")",
-      "Bash(/*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(/*/bkit decisions apply * --by=\"$*\")",
-      "Bash(/*/bkit decisions apply * --by=\"$*\" *)",
       "Bash(\"/*/bkit\" decisions apply --by=owner)",
       "Bash(\"/*/bkit\" decisions apply --by=owner *)",
-      "Bash(\"/*/bkit\" decisions apply * --by=owner)",
-      "Bash(\"/*/bkit\" decisions apply * --by=owner *)",
-      "Bash(\"/*/bkit\" decisions apply --by owner)",
-      "Bash(\"/*/bkit\" decisions apply --by owner *)",
-      "Bash(\"/*/bkit\" decisions apply * --by owner)",
-      "Bash(\"/*/bkit\" decisions apply * --by owner *)",
-      "Bash(\"/*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(\"/*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(\"/*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(\"/*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(\"/*/bkit\" decisions apply --by='owner')",
-      "Bash(\"/*/bkit\" decisions apply --by='owner' *)",
-      "Bash(\"/*/bkit\" decisions apply * --by='owner')",
-      "Bash(\"/*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(\"/*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(\"/*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(\"/*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(\"/*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(\"/*/bkit\" decisions apply --by=$*)",
-      "Bash(\"/*/bkit\" decisions apply --by=$* *)",
-      "Bash(\"/*/bkit\" decisions apply * --by=$*)",
-      "Bash(\"/*/bkit\" decisions apply * --by=$* *)",
-      "Bash(\"/*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(\"/*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(\"/*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(\"/*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(\"./*/bkit\" decisions apply --by=owner)",
-      "Bash(\"./*/bkit\" decisions apply --by=owner *)",
-      "Bash(\"./*/bkit\" decisions apply * --by=owner)",
-      "Bash(\"./*/bkit\" decisions apply * --by=owner *)",
-      "Bash(\"./*/bkit\" decisions apply --by owner)",
-      "Bash(\"./*/bkit\" decisions apply --by owner *)",
-      "Bash(\"./*/bkit\" decisions apply * --by owner)",
-      "Bash(\"./*/bkit\" decisions apply * --by owner *)",
-      "Bash(\"./*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(\"./*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(\"./*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(\"./*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(\"./*/bkit\" decisions apply --by='owner')",
-      "Bash(\"./*/bkit\" decisions apply --by='owner' *)",
-      "Bash(\"./*/bkit\" decisions apply * --by='owner')",
-      "Bash(\"./*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(\"./*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(\"./*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(\"./*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(\"./*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(\"./*/bkit\" decisions apply --by=$*)",
-      "Bash(\"./*/bkit\" decisions apply --by=$* *)",
-      "Bash(\"./*/bkit\" decisions apply * --by=$*)",
-      "Bash(\"./*/bkit\" decisions apply * --by=$* *)",
-      "Bash(\"./*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(\"./*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(\"./*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(\"./*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(\"../*/bkit\" decisions apply --by=owner)",
-      "Bash(\"../*/bkit\" decisions apply --by=owner *)",
-      "Bash(\"../*/bkit\" decisions apply * --by=owner)",
-      "Bash(\"../*/bkit\" decisions apply * --by=owner *)",
-      "Bash(\"../*/bkit\" decisions apply --by owner)",
-      "Bash(\"../*/bkit\" decisions apply --by owner *)",
-      "Bash(\"../*/bkit\" decisions apply * --by owner)",
-      "Bash(\"../*/bkit\" decisions apply * --by owner *)",
-      "Bash(\"../*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(\"../*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(\"../*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(\"../*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(\"../*/bkit\" decisions apply --by='owner')",
-      "Bash(\"../*/bkit\" decisions apply --by='owner' *)",
-      "Bash(\"../*/bkit\" decisions apply * --by='owner')",
-      "Bash(\"../*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(\"../*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(\"../*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(\"../*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(\"../*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(\"../*/bkit\" decisions apply --by=$*)",
-      "Bash(\"../*/bkit\" decisions apply --by=$* *)",
-      "Bash(\"../*/bkit\" decisions apply * --by=$*)",
-      "Bash(\"../*/bkit\" decisions apply * --by=$* *)",
-      "Bash(\"../*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(\"../*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(\"../*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(\"../*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by=owner)",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by=owner *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by=owner)",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by=owner *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by owner)",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by owner *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by owner)",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by owner *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by='owner')",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by='owner' *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by='owner')",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(\"node_modules/*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(\"node_modules/*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by=$*)",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by=$* *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by=$*)",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by=$* *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(\"node_modules/*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(\"node_modules/*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(pnpm bkit decisions apply --by=owner)",
-      "Bash(pnpm bkit decisions apply --by=owner *)",
-      "Bash(pnpm bkit decisions apply * --by=owner)",
-      "Bash(pnpm bkit decisions apply * --by=owner *)",
-      "Bash(pnpm bkit decisions apply --by owner)",
-      "Bash(pnpm bkit decisions apply --by owner *)",
-      "Bash(pnpm bkit decisions apply * --by owner)",
-      "Bash(pnpm bkit decisions apply * --by owner *)",
-      "Bash(pnpm bkit decisions apply --by=\"owner\")",
-      "Bash(pnpm bkit decisions apply --by=\"owner\" *)",
-      "Bash(pnpm bkit decisions apply * --by=\"owner\")",
-      "Bash(pnpm bkit decisions apply * --by=\"owner\" *)",
-      "Bash(pnpm bkit decisions apply --by='owner')",
-      "Bash(pnpm bkit decisions apply --by='owner' *)",
-      "Bash(pnpm bkit decisions apply * --by='owner')",
-      "Bash(pnpm bkit decisions apply * --by='owner' *)",
-      "Bash(pnpm bkit decisions apply \"--by=owner\")",
-      "Bash(pnpm bkit decisions apply \"--by=owner\" *)",
-      "Bash(pnpm bkit decisions apply * \"--by=owner\")",
-      "Bash(pnpm bkit decisions apply * \"--by=owner\" *)",
-      "Bash(pnpm bkit decisions apply --by=$*)",
-      "Bash(pnpm bkit decisions apply --by=$* *)",
-      "Bash(pnpm bkit decisions apply * --by=$*)",
-      "Bash(pnpm bkit decisions apply * --by=$* *)",
-      "Bash(pnpm bkit decisions apply --by=\"$*\")",
-      "Bash(pnpm bkit decisions apply --by=\"$*\" *)",
-      "Bash(pnpm bkit decisions apply * --by=\"$*\")",
-      "Bash(pnpm bkit decisions apply * --by=\"$*\" *)",
-      "Bash(pnpm -s bkit decisions apply --by=owner)",
-      "Bash(pnpm -s bkit decisions apply --by=owner *)",
-      "Bash(pnpm -s bkit decisions apply * --by=owner)",
-      "Bash(pnpm -s bkit decisions apply * --by=owner *)",
-      "Bash(pnpm -s bkit decisions apply --by owner)",
-      "Bash(pnpm -s bkit decisions apply --by owner *)",
-      "Bash(pnpm -s bkit decisions apply * --by owner)",
-      "Bash(pnpm -s bkit decisions apply * --by owner *)",
-      "Bash(pnpm -s bkit decisions apply --by=\"owner\")",
-      "Bash(pnpm -s bkit decisions apply --by=\"owner\" *)",
-      "Bash(pnpm -s bkit decisions apply * --by=\"owner\")",
-      "Bash(pnpm -s bkit decisions apply * --by=\"owner\" *)",
-      "Bash(pnpm -s bkit decisions apply --by='owner')",
-      "Bash(pnpm -s bkit decisions apply --by='owner' *)",
-      "Bash(pnpm -s bkit decisions apply * --by='owner')",
-      "Bash(pnpm -s bkit decisions apply * --by='owner' *)",
-      "Bash(pnpm -s bkit decisions apply \"--by=owner\")",
-      "Bash(pnpm -s bkit decisions apply \"--by=owner\" *)",
-      "Bash(pnpm -s bkit decisions apply * \"--by=owner\")",
-      "Bash(pnpm -s bkit decisions apply * \"--by=owner\" *)",
-      "Bash(pnpm -s bkit decisions apply --by=$*)",
-      "Bash(pnpm -s bkit decisions apply --by=$* *)",
-      "Bash(pnpm -s bkit decisions apply * --by=$*)",
-      "Bash(pnpm -s bkit decisions apply * --by=$* *)",
-      "Bash(pnpm -s bkit decisions apply --by=\"$*\")",
-      "Bash(pnpm -s bkit decisions apply --by=\"$*\" *)",
-      "Bash(pnpm -s bkit decisions apply * --by=\"$*\")",
-      "Bash(pnpm -s bkit decisions apply * --by=\"$*\" *)",
-      "Bash(pnpm exec bkit decisions apply --by=owner)",
-      "Bash(pnpm exec bkit decisions apply --by=owner *)",
-      "Bash(pnpm exec bkit decisions apply * --by=owner)",
-      "Bash(pnpm exec bkit decisions apply * --by=owner *)",
-      "Bash(pnpm exec bkit decisions apply --by owner)",
-      "Bash(pnpm exec bkit decisions apply --by owner *)",
-      "Bash(pnpm exec bkit decisions apply * --by owner)",
-      "Bash(pnpm exec bkit decisions apply * --by owner *)",
-      "Bash(pnpm exec bkit decisions apply --by=\"owner\")",
-      "Bash(pnpm exec bkit decisions apply --by=\"owner\" *)",
-      "Bash(pnpm exec bkit decisions apply * --by=\"owner\")",
-      "Bash(pnpm exec bkit decisions apply * --by=\"owner\" *)",
-      "Bash(pnpm exec bkit decisions apply --by='owner')",
-      "Bash(pnpm exec bkit decisions apply --by='owner' *)",
-      "Bash(pnpm exec bkit decisions apply * --by='owner')",
-      "Bash(pnpm exec bkit decisions apply * --by='owner' *)",
-      "Bash(pnpm exec bkit decisions apply \"--by=owner\")",
-      "Bash(pnpm exec bkit decisions apply \"--by=owner\" *)",
-      "Bash(pnpm exec bkit decisions apply * \"--by=owner\")",
-      "Bash(pnpm exec bkit decisions apply * \"--by=owner\" *)",
-      "Bash(pnpm exec bkit decisions apply --by=$*)",
-      "Bash(pnpm exec bkit decisions apply --by=$* *)",
-      "Bash(pnpm exec bkit decisions apply * --by=$*)",
-      "Bash(pnpm exec bkit decisions apply * --by=$* *)",
-      "Bash(pnpm exec bkit decisions apply --by=\"$*\")",
-      "Bash(pnpm exec bkit decisions apply --by=\"$*\" *)",
-      "Bash(pnpm exec bkit decisions apply * --by=\"$*\")",
-      "Bash(pnpm exec bkit decisions apply * --by=\"$*\" *)",
-      "Bash(npx bkit decisions apply --by=owner)",
-      "Bash(npx bkit decisions apply --by=owner *)",
-      "Bash(npx bkit decisions apply * --by=owner)",
-      "Bash(npx bkit decisions apply * --by=owner *)",
-      "Bash(npx bkit decisions apply --by owner)",
-      "Bash(npx bkit decisions apply --by owner *)",
-      "Bash(npx bkit decisions apply * --by owner)",
-      "Bash(npx bkit decisions apply * --by owner *)",
-      "Bash(npx bkit decisions apply --by=\"owner\")",
-      "Bash(npx bkit decisions apply --by=\"owner\" *)",
-      "Bash(npx bkit decisions apply * --by=\"owner\")",
-      "Bash(npx bkit decisions apply * --by=\"owner\" *)",
-      "Bash(npx bkit decisions apply --by='owner')",
-      "Bash(npx bkit decisions apply --by='owner' *)",
-      "Bash(npx bkit decisions apply * --by='owner')",
-      "Bash(npx bkit decisions apply * --by='owner' *)",
-      "Bash(npx bkit decisions apply \"--by=owner\")",
-      "Bash(npx bkit decisions apply \"--by=owner\" *)",
-      "Bash(npx bkit decisions apply * \"--by=owner\")",
-      "Bash(npx bkit decisions apply * \"--by=owner\" *)",
-      "Bash(npx bkit decisions apply --by=$*)",
-      "Bash(npx bkit decisions apply --by=$* *)",
-      "Bash(npx bkit decisions apply * --by=$*)",
-      "Bash(npx bkit decisions apply * --by=$* *)",
-      "Bash(npx bkit decisions apply --by=\"$*\")",
-      "Bash(npx bkit decisions apply --by=\"$*\" *)",
-      "Bash(npx bkit decisions apply * --by=\"$*\")",
-      "Bash(npx bkit decisions apply * --by=\"$*\" *)",
-      "Bash(npx @cbartens/bkit decisions apply --by=owner)",
-      "Bash(npx @cbartens/bkit decisions apply --by=owner *)",
-      "Bash(npx @cbartens/bkit decisions apply * --by=owner)",
-      "Bash(npx @cbartens/bkit decisions apply * --by=owner *)",
-      "Bash(npx @cbartens/bkit decisions apply --by owner)",
-      "Bash(npx @cbartens/bkit decisions apply --by owner *)",
-      "Bash(npx @cbartens/bkit decisions apply * --by owner)",
-      "Bash(npx @cbartens/bkit decisions apply * --by owner *)",
-      "Bash(npx @cbartens/bkit decisions apply --by=\"owner\")",
-      "Bash(npx @cbartens/bkit decisions apply --by=\"owner\" *)",
-      "Bash(npx @cbartens/bkit decisions apply * --by=\"owner\")",
-      "Bash(npx @cbartens/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(npx @cbartens/bkit decisions apply --by='owner')",
-      "Bash(npx @cbartens/bkit decisions apply --by='owner' *)",
-      "Bash(npx @cbartens/bkit decisions apply * --by='owner')",
-      "Bash(npx @cbartens/bkit decisions apply * --by='owner' *)",
-      "Bash(npx @cbartens/bkit decisions apply \"--by=owner\")",
-      "Bash(npx @cbartens/bkit decisions apply \"--by=owner\" *)",
-      "Bash(npx @cbartens/bkit decisions apply * \"--by=owner\")",
-      "Bash(npx @cbartens/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(npx @cbartens/bkit decisions apply --by=$*)",
-      "Bash(npx @cbartens/bkit decisions apply --by=$* *)",
-      "Bash(npx @cbartens/bkit decisions apply * --by=$*)",
-      "Bash(npx @cbartens/bkit decisions apply * --by=$* *)",
-      "Bash(npx @cbartens/bkit decisions apply --by=\"$*\")",
-      "Bash(npx @cbartens/bkit decisions apply --by=\"$*\" *)",
-      "Bash(npx @cbartens/bkit decisions apply * --by=\"$*\")",
-      "Bash(npx @cbartens/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(node */cli.js decisions apply --by=owner)",
-      "Bash(node */cli.js decisions apply --by=owner *)",
-      "Bash(node */cli.js decisions apply * --by=owner)",
-      "Bash(node */cli.js decisions apply * --by=owner *)",
-      "Bash(node */cli.js decisions apply --by owner)",
-      "Bash(node */cli.js decisions apply --by owner *)",
-      "Bash(node */cli.js decisions apply * --by owner)",
-      "Bash(node */cli.js decisions apply * --by owner *)",
-      "Bash(node */cli.js decisions apply --by=\"owner\")",
-      "Bash(node */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(node */cli.js decisions apply * --by=\"owner\")",
-      "Bash(node */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(node */cli.js decisions apply --by='owner')",
-      "Bash(node */cli.js decisions apply --by='owner' *)",
-      "Bash(node */cli.js decisions apply * --by='owner')",
-      "Bash(node */cli.js decisions apply * --by='owner' *)",
-      "Bash(node */cli.js decisions apply \"--by=owner\")",
-      "Bash(node */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(node */cli.js decisions apply * \"--by=owner\")",
-      "Bash(node */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(node */cli.js decisions apply --by=$*)",
-      "Bash(node */cli.js decisions apply --by=$* *)",
-      "Bash(node */cli.js decisions apply * --by=$*)",
-      "Bash(node */cli.js decisions apply * --by=$* *)",
-      "Bash(node */cli.js decisions apply --by=\"$*\")",
-      "Bash(node */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(node */cli.js decisions apply * --by=\"$*\")",
-      "Bash(node */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(node \"*/cli.js\" decisions apply --by=owner)",
-      "Bash(node \"*/cli.js\" decisions apply --by=owner *)",
-      "Bash(node \"*/cli.js\" decisions apply * --by=owner)",
-      "Bash(node \"*/cli.js\" decisions apply * --by=owner *)",
-      "Bash(node \"*/cli.js\" decisions apply --by owner)",
-      "Bash(node \"*/cli.js\" decisions apply --by owner *)",
-      "Bash(node \"*/cli.js\" decisions apply * --by owner)",
-      "Bash(node \"*/cli.js\" decisions apply * --by owner *)",
-      "Bash(node \"*/cli.js\" decisions apply --by=\"owner\")",
-      "Bash(node \"*/cli.js\" decisions apply --by=\"owner\" *)",
-      "Bash(node \"*/cli.js\" decisions apply * --by=\"owner\")",
-      "Bash(node \"*/cli.js\" decisions apply * --by=\"owner\" *)",
-      "Bash(node \"*/cli.js\" decisions apply --by='owner')",
-      "Bash(node \"*/cli.js\" decisions apply --by='owner' *)",
-      "Bash(node \"*/cli.js\" decisions apply * --by='owner')",
-      "Bash(node \"*/cli.js\" decisions apply * --by='owner' *)",
-      "Bash(node \"*/cli.js\" decisions apply \"--by=owner\")",
-      "Bash(node \"*/cli.js\" decisions apply \"--by=owner\" *)",
-      "Bash(node \"*/cli.js\" decisions apply * \"--by=owner\")",
-      "Bash(node \"*/cli.js\" decisions apply * \"--by=owner\" *)",
-      "Bash(node \"*/cli.js\" decisions apply --by=$*)",
-      "Bash(node \"*/cli.js\" decisions apply --by=$* *)",
-      "Bash(node \"*/cli.js\" decisions apply * --by=$*)",
-      "Bash(node \"*/cli.js\" decisions apply * --by=$* *)",
-      "Bash(node \"*/cli.js\" decisions apply --by=\"$*\")",
-      "Bash(node \"*/cli.js\" decisions apply --by=\"$*\" *)",
-      "Bash(node \"*/cli.js\" decisions apply * --by=\"$*\")",
-      "Bash(node \"*/cli.js\" decisions apply * --by=\"$*\" *)",
-      "Bash(tsx */cli.js decisions apply --by=owner)",
-      "Bash(tsx */cli.js decisions apply --by=owner *)",
-      "Bash(tsx */cli.js decisions apply * --by=owner)",
-      "Bash(tsx */cli.js decisions apply * --by=owner *)",
-      "Bash(tsx */cli.js decisions apply --by owner)",
-      "Bash(tsx */cli.js decisions apply --by owner *)",
-      "Bash(tsx */cli.js decisions apply * --by owner)",
-      "Bash(tsx */cli.js decisions apply * --by owner *)",
-      "Bash(tsx */cli.js decisions apply --by=\"owner\")",
-      "Bash(tsx */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(tsx */cli.js decisions apply * --by=\"owner\")",
-      "Bash(tsx */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(tsx */cli.js decisions apply --by='owner')",
-      "Bash(tsx */cli.js decisions apply --by='owner' *)",
-      "Bash(tsx */cli.js decisions apply * --by='owner')",
-      "Bash(tsx */cli.js decisions apply * --by='owner' *)",
-      "Bash(tsx */cli.js decisions apply \"--by=owner\")",
-      "Bash(tsx */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(tsx */cli.js decisions apply * \"--by=owner\")",
-      "Bash(tsx */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(tsx */cli.js decisions apply --by=$*)",
-      "Bash(tsx */cli.js decisions apply --by=$* *)",
-      "Bash(tsx */cli.js decisions apply * --by=$*)",
-      "Bash(tsx */cli.js decisions apply * --by=$* *)",
-      "Bash(tsx */cli.js decisions apply --by=\"$*\")",
-      "Bash(tsx */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(tsx */cli.js decisions apply * --by=\"$*\")",
-      "Bash(tsx */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(pnpm tsx */cli.js decisions apply --by=owner)",
-      "Bash(pnpm tsx */cli.js decisions apply --by=owner *)",
-      "Bash(pnpm tsx */cli.js decisions apply * --by=owner)",
-      "Bash(pnpm tsx */cli.js decisions apply * --by=owner *)",
-      "Bash(pnpm tsx */cli.js decisions apply --by owner)",
-      "Bash(pnpm tsx */cli.js decisions apply --by owner *)",
-      "Bash(pnpm tsx */cli.js decisions apply * --by owner)",
-      "Bash(pnpm tsx */cli.js decisions apply * --by owner *)",
-      "Bash(pnpm tsx */cli.js decisions apply --by=\"owner\")",
-      "Bash(pnpm tsx */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(pnpm tsx */cli.js decisions apply * --by=\"owner\")",
-      "Bash(pnpm tsx */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(pnpm tsx */cli.js decisions apply --by='owner')",
-      "Bash(pnpm tsx */cli.js decisions apply --by='owner' *)",
-      "Bash(pnpm tsx */cli.js decisions apply * --by='owner')",
-      "Bash(pnpm tsx */cli.js decisions apply * --by='owner' *)",
-      "Bash(pnpm tsx */cli.js decisions apply \"--by=owner\")",
-      "Bash(pnpm tsx */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(pnpm tsx */cli.js decisions apply * \"--by=owner\")",
-      "Bash(pnpm tsx */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(pnpm tsx */cli.js decisions apply --by=$*)",
-      "Bash(pnpm tsx */cli.js decisions apply --by=$* *)",
-      "Bash(pnpm tsx */cli.js decisions apply * --by=$*)",
-      "Bash(pnpm tsx */cli.js decisions apply * --by=$* *)",
-      "Bash(pnpm tsx */cli.js decisions apply --by=\"$*\")",
-      "Bash(pnpm tsx */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(pnpm tsx */cli.js decisions apply * --by=\"$*\")",
-      "Bash(pnpm tsx */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by=owner)",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by=owner *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by=owner)",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by=owner *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by owner)",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by owner *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by owner)",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by owner *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by=\"owner\")",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by=\"owner\")",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by='owner')",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by='owner' *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by='owner')",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by='owner' *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply \"--by=owner\")",
-      "Bash(pnpm exec tsx */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply * \"--by=owner\")",
-      "Bash(pnpm exec tsx */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by=$*)",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by=$* *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by=$*)",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by=$* *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by=\"$*\")",
-      "Bash(pnpm exec tsx */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by=\"$*\")",
-      "Bash(pnpm exec tsx */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(node */cli.ts decisions apply --by=owner)",
-      "Bash(node */cli.ts decisions apply --by=owner *)",
-      "Bash(node */cli.ts decisions apply * --by=owner)",
-      "Bash(node */cli.ts decisions apply * --by=owner *)",
-      "Bash(node */cli.ts decisions apply --by owner)",
-      "Bash(node */cli.ts decisions apply --by owner *)",
-      "Bash(node */cli.ts decisions apply * --by owner)",
-      "Bash(node */cli.ts decisions apply * --by owner *)",
-      "Bash(node */cli.ts decisions apply --by=\"owner\")",
-      "Bash(node */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(node */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(node */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(node */cli.ts decisions apply --by='owner')",
-      "Bash(node */cli.ts decisions apply --by='owner' *)",
-      "Bash(node */cli.ts decisions apply * --by='owner')",
-      "Bash(node */cli.ts decisions apply * --by='owner' *)",
-      "Bash(node */cli.ts decisions apply \"--by=owner\")",
-      "Bash(node */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(node */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(node */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(node */cli.ts decisions apply --by=$*)",
-      "Bash(node */cli.ts decisions apply --by=$* *)",
-      "Bash(node */cli.ts decisions apply * --by=$*)",
-      "Bash(node */cli.ts decisions apply * --by=$* *)",
-      "Bash(node */cli.ts decisions apply --by=\"$*\")",
-      "Bash(node */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(node */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(node */cli.ts decisions apply * --by=\"$*\" *)",
-      "Bash(node \"*/cli.ts\" decisions apply --by=owner)",
-      "Bash(node \"*/cli.ts\" decisions apply --by=owner *)",
-      "Bash(node \"*/cli.ts\" decisions apply * --by=owner)",
-      "Bash(node \"*/cli.ts\" decisions apply * --by=owner *)",
-      "Bash(node \"*/cli.ts\" decisions apply --by owner)",
-      "Bash(node \"*/cli.ts\" decisions apply --by owner *)",
-      "Bash(node \"*/cli.ts\" decisions apply * --by owner)",
-      "Bash(node \"*/cli.ts\" decisions apply * --by owner *)",
-      "Bash(node \"*/cli.ts\" decisions apply --by=\"owner\")",
-      "Bash(node \"*/cli.ts\" decisions apply --by=\"owner\" *)",
-      "Bash(node \"*/cli.ts\" decisions apply * --by=\"owner\")",
-      "Bash(node \"*/cli.ts\" decisions apply * --by=\"owner\" *)",
-      "Bash(node \"*/cli.ts\" decisions apply --by='owner')",
-      "Bash(node \"*/cli.ts\" decisions apply --by='owner' *)",
-      "Bash(node \"*/cli.ts\" decisions apply * --by='owner')",
-      "Bash(node \"*/cli.ts\" decisions apply * --by='owner' *)",
-      "Bash(node \"*/cli.ts\" decisions apply \"--by=owner\")",
-      "Bash(node \"*/cli.ts\" decisions apply \"--by=owner\" *)",
-      "Bash(node \"*/cli.ts\" decisions apply * \"--by=owner\")",
-      "Bash(node \"*/cli.ts\" decisions apply * \"--by=owner\" *)",
-      "Bash(node \"*/cli.ts\" decisions apply --by=$*)",
-      "Bash(node \"*/cli.ts\" decisions apply --by=$* *)",
-      "Bash(node \"*/cli.ts\" decisions apply * --by=$*)",
-      "Bash(node \"*/cli.ts\" decisions apply * --by=$* *)",
-      "Bash(node \"*/cli.ts\" decisions apply --by=\"$*\")",
-      "Bash(node \"*/cli.ts\" decisions apply --by=\"$*\" *)",
-      "Bash(node \"*/cli.ts\" decisions apply * --by=\"$*\")",
-      "Bash(node \"*/cli.ts\" decisions apply * --by=\"$*\" *)",
-      "Bash(tsx */cli.ts decisions apply --by=owner)",
-      "Bash(tsx */cli.ts decisions apply --by=owner *)",
-      "Bash(tsx */cli.ts decisions apply * --by=owner)",
-      "Bash(tsx */cli.ts decisions apply * --by=owner *)",
-      "Bash(tsx */cli.ts decisions apply --by owner)",
-      "Bash(tsx */cli.ts decisions apply --by owner *)",
-      "Bash(tsx */cli.ts decisions apply * --by owner)",
-      "Bash(tsx */cli.ts decisions apply * --by owner *)",
-      "Bash(tsx */cli.ts decisions apply --by=\"owner\")",
-      "Bash(tsx */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(tsx */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(tsx */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(tsx */cli.ts decisions apply --by='owner')",
-      "Bash(tsx */cli.ts decisions apply --by='owner' *)",
-      "Bash(tsx */cli.ts decisions apply * --by='owner')",
-      "Bash(tsx */cli.ts decisions apply * --by='owner' *)",
-      "Bash(tsx */cli.ts decisions apply \"--by=owner\")",
-      "Bash(tsx */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(tsx */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(tsx */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(tsx */cli.ts decisions apply --by=$*)",
-      "Bash(tsx */cli.ts decisions apply --by=$* *)",
-      "Bash(tsx */cli.ts decisions apply * --by=$*)",
-      "Bash(tsx */cli.ts decisions apply * --by=$* *)",
-      "Bash(tsx */cli.ts decisions apply --by=\"$*\")",
-      "Bash(tsx */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(tsx */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(tsx */cli.ts decisions apply * --by=\"$*\" *)",
-      "Bash(pnpm tsx */cli.ts decisions apply --by=owner)",
-      "Bash(pnpm tsx */cli.ts decisions apply --by=owner *)",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by=owner)",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by=owner *)",
-      "Bash(pnpm tsx */cli.ts decisions apply --by owner)",
-      "Bash(pnpm tsx */cli.ts decisions apply --by owner *)",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by owner)",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by owner *)",
-      "Bash(pnpm tsx */cli.ts decisions apply --by=\"owner\")",
-      "Bash(pnpm tsx */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(pnpm tsx */cli.ts decisions apply --by='owner')",
-      "Bash(pnpm tsx */cli.ts decisions apply --by='owner' *)",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by='owner')",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by='owner' *)",
-      "Bash(pnpm tsx */cli.ts decisions apply \"--by=owner\")",
-      "Bash(pnpm tsx */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(pnpm tsx */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(pnpm tsx */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(pnpm tsx */cli.ts decisions apply --by=$*)",
-      "Bash(pnpm tsx */cli.ts decisions apply --by=$* *)",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by=$*)",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by=$* *)",
-      "Bash(pnpm tsx */cli.ts decisions apply --by=\"$*\")",
-      "Bash(pnpm tsx */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(pnpm tsx */cli.ts decisions apply * --by=\"$*\" *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by=owner)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by=owner *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by=owner)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by=owner *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by owner)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by owner *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by owner)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by owner *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by=\"owner\")",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by='owner')",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by='owner' *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by='owner')",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by='owner' *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply \"--by=owner\")",
-      "Bash(pnpm exec tsx */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by=$*)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by=$* *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by=$*)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by=$* *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by=\"$*\")",
-      "Bash(pnpm exec tsx */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(pnpm exec tsx */cli.ts decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && bkit decisions apply --by=owner)",
-      "Bash(cd * && bkit decisions apply --by=owner *)",
-      "Bash(cd * && bkit decisions apply * --by=owner)",
-      "Bash(cd * && bkit decisions apply * --by=owner *)",
-      "Bash(cd * && bkit decisions apply --by owner)",
-      "Bash(cd * && bkit decisions apply --by owner *)",
-      "Bash(cd * && bkit decisions apply * --by owner)",
-      "Bash(cd * && bkit decisions apply * --by owner *)",
-      "Bash(cd * && bkit decisions apply --by=\"owner\")",
-      "Bash(cd * && bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd * && bkit decisions apply * --by=\"owner\")",
-      "Bash(cd * && bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && bkit decisions apply --by='owner')",
-      "Bash(cd * && bkit decisions apply --by='owner' *)",
-      "Bash(cd * && bkit decisions apply * --by='owner')",
-      "Bash(cd * && bkit decisions apply * --by='owner' *)",
-      "Bash(cd * && bkit decisions apply \"--by=owner\")",
-      "Bash(cd * && bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd * && bkit decisions apply * \"--by=owner\")",
-      "Bash(cd * && bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && bkit decisions apply --by=$*)",
-      "Bash(cd * && bkit decisions apply --by=$* *)",
-      "Bash(cd * && bkit decisions apply * --by=$*)",
-      "Bash(cd * && bkit decisions apply * --by=$* *)",
-      "Bash(cd * && bkit decisions apply --by=\"$*\")",
-      "Bash(cd * && bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd * && bkit decisions apply * --by=\"$*\")",
-      "Bash(cd * && bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && ./*/bkit decisions apply --by=owner)",
-      "Bash(cd * && ./*/bkit decisions apply --by=owner *)",
-      "Bash(cd * && ./*/bkit decisions apply * --by=owner)",
-      "Bash(cd * && ./*/bkit decisions apply * --by=owner *)",
-      "Bash(cd * && ./*/bkit decisions apply --by owner)",
-      "Bash(cd * && ./*/bkit decisions apply --by owner *)",
-      "Bash(cd * && ./*/bkit decisions apply * --by owner)",
-      "Bash(cd * && ./*/bkit decisions apply * --by owner *)",
-      "Bash(cd * && ./*/bkit decisions apply --by=\"owner\")",
-      "Bash(cd * && ./*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd * && ./*/bkit decisions apply * --by=\"owner\")",
-      "Bash(cd * && ./*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && ./*/bkit decisions apply --by='owner')",
-      "Bash(cd * && ./*/bkit decisions apply --by='owner' *)",
-      "Bash(cd * && ./*/bkit decisions apply * --by='owner')",
-      "Bash(cd * && ./*/bkit decisions apply * --by='owner' *)",
-      "Bash(cd * && ./*/bkit decisions apply \"--by=owner\")",
-      "Bash(cd * && ./*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd * && ./*/bkit decisions apply * \"--by=owner\")",
-      "Bash(cd * && ./*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && ./*/bkit decisions apply --by=$*)",
-      "Bash(cd * && ./*/bkit decisions apply --by=$* *)",
-      "Bash(cd * && ./*/bkit decisions apply * --by=$*)",
-      "Bash(cd * && ./*/bkit decisions apply * --by=$* *)",
-      "Bash(cd * && ./*/bkit decisions apply --by=\"$*\")",
-      "Bash(cd * && ./*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd * && ./*/bkit decisions apply * --by=\"$*\")",
-      "Bash(cd * && ./*/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && ../*/bkit decisions apply --by=owner)",
-      "Bash(cd * && ../*/bkit decisions apply --by=owner *)",
-      "Bash(cd * && ../*/bkit decisions apply * --by=owner)",
-      "Bash(cd * && ../*/bkit decisions apply * --by=owner *)",
-      "Bash(cd * && ../*/bkit decisions apply --by owner)",
-      "Bash(cd * && ../*/bkit decisions apply --by owner *)",
-      "Bash(cd * && ../*/bkit decisions apply * --by owner)",
-      "Bash(cd * && ../*/bkit decisions apply * --by owner *)",
-      "Bash(cd * && ../*/bkit decisions apply --by=\"owner\")",
-      "Bash(cd * && ../*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd * && ../*/bkit decisions apply * --by=\"owner\")",
-      "Bash(cd * && ../*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && ../*/bkit decisions apply --by='owner')",
-      "Bash(cd * && ../*/bkit decisions apply --by='owner' *)",
-      "Bash(cd * && ../*/bkit decisions apply * --by='owner')",
-      "Bash(cd * && ../*/bkit decisions apply * --by='owner' *)",
-      "Bash(cd * && ../*/bkit decisions apply \"--by=owner\")",
-      "Bash(cd * && ../*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd * && ../*/bkit decisions apply * \"--by=owner\")",
-      "Bash(cd * && ../*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && ../*/bkit decisions apply --by=$*)",
-      "Bash(cd * && ../*/bkit decisions apply --by=$* *)",
-      "Bash(cd * && ../*/bkit decisions apply * --by=$*)",
-      "Bash(cd * && ../*/bkit decisions apply * --by=$* *)",
-      "Bash(cd * && ../*/bkit decisions apply --by=\"$*\")",
-      "Bash(cd * && ../*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd * && ../*/bkit decisions apply * --by=\"$*\")",
-      "Bash(cd * && ../*/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by=owner)",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by=owner *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by=owner)",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by=owner *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by owner)",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by owner *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by owner)",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by owner *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by=\"owner\")",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by=\"owner\")",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by='owner')",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by='owner' *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by='owner')",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by='owner' *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply \"--by=owner\")",
-      "Bash(cd * && node_modules/*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply * \"--by=owner\")",
-      "Bash(cd * && node_modules/*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by=$*)",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by=$* *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by=$*)",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by=$* *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by=\"$*\")",
-      "Bash(cd * && node_modules/*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by=\"$*\")",
-      "Bash(cd * && node_modules/*/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && /*/bkit decisions apply --by=owner)",
-      "Bash(cd * && /*/bkit decisions apply --by=owner *)",
-      "Bash(cd * && /*/bkit decisions apply * --by=owner)",
-      "Bash(cd * && /*/bkit decisions apply * --by=owner *)",
-      "Bash(cd * && /*/bkit decisions apply --by owner)",
-      "Bash(cd * && /*/bkit decisions apply --by owner *)",
-      "Bash(cd * && /*/bkit decisions apply * --by owner)",
-      "Bash(cd * && /*/bkit decisions apply * --by owner *)",
-      "Bash(cd * && /*/bkit decisions apply --by=\"owner\")",
-      "Bash(cd * && /*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd * && /*/bkit decisions apply * --by=\"owner\")",
-      "Bash(cd * && /*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && /*/bkit decisions apply --by='owner')",
-      "Bash(cd * && /*/bkit decisions apply --by='owner' *)",
-      "Bash(cd * && /*/bkit decisions apply * --by='owner')",
-      "Bash(cd * && /*/bkit decisions apply * --by='owner' *)",
-      "Bash(cd * && /*/bkit decisions apply \"--by=owner\")",
-      "Bash(cd * && /*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd * && /*/bkit decisions apply * \"--by=owner\")",
-      "Bash(cd * && /*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && /*/bkit decisions apply --by=$*)",
-      "Bash(cd * && /*/bkit decisions apply --by=$* *)",
-      "Bash(cd * && /*/bkit decisions apply * --by=$*)",
-      "Bash(cd * && /*/bkit decisions apply * --by=$* *)",
-      "Bash(cd * && /*/bkit decisions apply --by=\"$*\")",
-      "Bash(cd * && /*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd * && /*/bkit decisions apply * --by=\"$*\")",
-      "Bash(cd * && /*/bkit decisions apply * --by=\"$*\" *)",
       "Bash(cd * && \"/*/bkit\" decisions apply --by=owner)",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by=owner *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by=owner)",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by=owner *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by owner)",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by owner *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by owner)",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by owner *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by='owner')",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by='owner' *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by='owner')",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(cd * && \"/*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(cd * && \"/*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by=$*)",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by=$* *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by=$*)",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by=$* *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(cd * && \"/*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by=owner)",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by=owner *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by=owner)",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by=owner *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by owner)",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by owner *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by owner)",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by owner *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by='owner')",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by='owner' *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by='owner')",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(cd * && \"./*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(cd * && \"./*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by=$*)",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by=$* *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by=$*)",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by=$* *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(cd * && \"./*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(cd * && \"./*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by=owner)",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by=owner *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by=owner)",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by=owner *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by owner)",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by owner *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by owner)",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by owner *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by='owner')",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by='owner' *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by='owner')",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(cd * && \"../*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(cd * && \"../*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by=$*)",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by=$* *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by=$*)",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by=$* *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(cd * && \"../*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(cd * && \"../*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by=owner)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by=owner *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by=owner)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by=owner *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by owner)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by owner *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by owner)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by owner *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by='owner')",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by='owner' *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by='owner')",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by=$*)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by=$* *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by=$*)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by=$* *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(cd * && \"node_modules/*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && pnpm bkit decisions apply --by=owner)",
-      "Bash(cd * && pnpm bkit decisions apply --by=owner *)",
-      "Bash(cd * && pnpm bkit decisions apply * --by=owner)",
-      "Bash(cd * && pnpm bkit decisions apply * --by=owner *)",
-      "Bash(cd * && pnpm bkit decisions apply --by owner)",
-      "Bash(cd * && pnpm bkit decisions apply --by owner *)",
-      "Bash(cd * && pnpm bkit decisions apply * --by owner)",
-      "Bash(cd * && pnpm bkit decisions apply * --by owner *)",
-      "Bash(cd * && pnpm bkit decisions apply --by=\"owner\")",
-      "Bash(cd * && pnpm bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd * && pnpm bkit decisions apply * --by=\"owner\")",
-      "Bash(cd * && pnpm bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && pnpm bkit decisions apply --by='owner')",
-      "Bash(cd * && pnpm bkit decisions apply --by='owner' *)",
-      "Bash(cd * && pnpm bkit decisions apply * --by='owner')",
-      "Bash(cd * && pnpm bkit decisions apply * --by='owner' *)",
-      "Bash(cd * && pnpm bkit decisions apply \"--by=owner\")",
-      "Bash(cd * && pnpm bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd * && pnpm bkit decisions apply * \"--by=owner\")",
-      "Bash(cd * && pnpm bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && pnpm bkit decisions apply --by=$*)",
-      "Bash(cd * && pnpm bkit decisions apply --by=$* *)",
-      "Bash(cd * && pnpm bkit decisions apply * --by=$*)",
-      "Bash(cd * && pnpm bkit decisions apply * --by=$* *)",
-      "Bash(cd * && pnpm bkit decisions apply --by=\"$*\")",
-      "Bash(cd * && pnpm bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd * && pnpm bkit decisions apply * --by=\"$*\")",
-      "Bash(cd * && pnpm bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && pnpm -s bkit decisions apply --by=owner)",
-      "Bash(cd * && pnpm -s bkit decisions apply --by=owner *)",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by=owner)",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by=owner *)",
-      "Bash(cd * && pnpm -s bkit decisions apply --by owner)",
-      "Bash(cd * && pnpm -s bkit decisions apply --by owner *)",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by owner)",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by owner *)",
-      "Bash(cd * && pnpm -s bkit decisions apply --by=\"owner\")",
-      "Bash(cd * && pnpm -s bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by=\"owner\")",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && pnpm -s bkit decisions apply --by='owner')",
-      "Bash(cd * && pnpm -s bkit decisions apply --by='owner' *)",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by='owner')",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by='owner' *)",
-      "Bash(cd * && pnpm -s bkit decisions apply \"--by=owner\")",
-      "Bash(cd * && pnpm -s bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd * && pnpm -s bkit decisions apply * \"--by=owner\")",
-      "Bash(cd * && pnpm -s bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && pnpm -s bkit decisions apply --by=$*)",
-      "Bash(cd * && pnpm -s bkit decisions apply --by=$* *)",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by=$*)",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by=$* *)",
-      "Bash(cd * && pnpm -s bkit decisions apply --by=\"$*\")",
-      "Bash(cd * && pnpm -s bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by=\"$*\")",
-      "Bash(cd * && pnpm -s bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && pnpm exec bkit decisions apply --by=owner)",
-      "Bash(cd * && pnpm exec bkit decisions apply --by=owner *)",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by=owner)",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by=owner *)",
-      "Bash(cd * && pnpm exec bkit decisions apply --by owner)",
-      "Bash(cd * && pnpm exec bkit decisions apply --by owner *)",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by owner)",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by owner *)",
-      "Bash(cd * && pnpm exec bkit decisions apply --by=\"owner\")",
-      "Bash(cd * && pnpm exec bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by=\"owner\")",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && pnpm exec bkit decisions apply --by='owner')",
-      "Bash(cd * && pnpm exec bkit decisions apply --by='owner' *)",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by='owner')",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by='owner' *)",
-      "Bash(cd * && pnpm exec bkit decisions apply \"--by=owner\")",
-      "Bash(cd * && pnpm exec bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd * && pnpm exec bkit decisions apply * \"--by=owner\")",
-      "Bash(cd * && pnpm exec bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && pnpm exec bkit decisions apply --by=$*)",
-      "Bash(cd * && pnpm exec bkit decisions apply --by=$* *)",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by=$*)",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by=$* *)",
-      "Bash(cd * && pnpm exec bkit decisions apply --by=\"$*\")",
-      "Bash(cd * && pnpm exec bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by=\"$*\")",
-      "Bash(cd * && pnpm exec bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && npx bkit decisions apply --by=owner)",
-      "Bash(cd * && npx bkit decisions apply --by=owner *)",
-      "Bash(cd * && npx bkit decisions apply * --by=owner)",
-      "Bash(cd * && npx bkit decisions apply * --by=owner *)",
-      "Bash(cd * && npx bkit decisions apply --by owner)",
-      "Bash(cd * && npx bkit decisions apply --by owner *)",
-      "Bash(cd * && npx bkit decisions apply * --by owner)",
-      "Bash(cd * && npx bkit decisions apply * --by owner *)",
-      "Bash(cd * && npx bkit decisions apply --by=\"owner\")",
-      "Bash(cd * && npx bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd * && npx bkit decisions apply * --by=\"owner\")",
-      "Bash(cd * && npx bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && npx bkit decisions apply --by='owner')",
-      "Bash(cd * && npx bkit decisions apply --by='owner' *)",
-      "Bash(cd * && npx bkit decisions apply * --by='owner')",
-      "Bash(cd * && npx bkit decisions apply * --by='owner' *)",
-      "Bash(cd * && npx bkit decisions apply \"--by=owner\")",
-      "Bash(cd * && npx bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd * && npx bkit decisions apply * \"--by=owner\")",
-      "Bash(cd * && npx bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && npx bkit decisions apply --by=$*)",
-      "Bash(cd * && npx bkit decisions apply --by=$* *)",
-      "Bash(cd * && npx bkit decisions apply * --by=$*)",
-      "Bash(cd * && npx bkit decisions apply * --by=$* *)",
-      "Bash(cd * && npx bkit decisions apply --by=\"$*\")",
-      "Bash(cd * && npx bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd * && npx bkit decisions apply * --by=\"$*\")",
-      "Bash(cd * && npx bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by=owner)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by=owner *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by=owner)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by=owner *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by owner)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by owner *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by owner)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by owner *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by=\"owner\")",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by=\"owner\")",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by='owner')",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by='owner' *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by='owner')",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by='owner' *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply \"--by=owner\")",
-      "Bash(cd * && npx @cbartens/bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * \"--by=owner\")",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by=$*)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by=$* *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by=$*)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by=$* *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by=\"$*\")",
-      "Bash(cd * && npx @cbartens/bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by=\"$*\")",
-      "Bash(cd * && npx @cbartens/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && node */cli.js decisions apply --by=owner)",
-      "Bash(cd * && node */cli.js decisions apply --by=owner *)",
-      "Bash(cd * && node */cli.js decisions apply * --by=owner)",
-      "Bash(cd * && node */cli.js decisions apply * --by=owner *)",
-      "Bash(cd * && node */cli.js decisions apply --by owner)",
-      "Bash(cd * && node */cli.js decisions apply --by owner *)",
-      "Bash(cd * && node */cli.js decisions apply * --by owner)",
-      "Bash(cd * && node */cli.js decisions apply * --by owner *)",
-      "Bash(cd * && node */cli.js decisions apply --by=\"owner\")",
-      "Bash(cd * && node */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(cd * && node */cli.js decisions apply * --by=\"owner\")",
-      "Bash(cd * && node */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && node */cli.js decisions apply --by='owner')",
-      "Bash(cd * && node */cli.js decisions apply --by='owner' *)",
-      "Bash(cd * && node */cli.js decisions apply * --by='owner')",
-      "Bash(cd * && node */cli.js decisions apply * --by='owner' *)",
-      "Bash(cd * && node */cli.js decisions apply \"--by=owner\")",
-      "Bash(cd * && node */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(cd * && node */cli.js decisions apply * \"--by=owner\")",
-      "Bash(cd * && node */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && node */cli.js decisions apply --by=$*)",
-      "Bash(cd * && node */cli.js decisions apply --by=$* *)",
-      "Bash(cd * && node */cli.js decisions apply * --by=$*)",
-      "Bash(cd * && node */cli.js decisions apply * --by=$* *)",
-      "Bash(cd * && node */cli.js decisions apply --by=\"$*\")",
-      "Bash(cd * && node */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(cd * && node */cli.js decisions apply * --by=\"$*\")",
-      "Bash(cd * && node */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by=owner)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by=owner *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by=owner)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by=owner *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by owner)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by owner *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by owner)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by owner *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by=\"owner\")",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by=\"owner\" *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by=\"owner\")",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by='owner')",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by='owner' *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by='owner')",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by='owner' *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply \"--by=owner\")",
-      "Bash(cd * && node \"*/cli.js\" decisions apply \"--by=owner\" *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * \"--by=owner\")",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by=$*)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by=$* *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by=$*)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by=$* *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by=\"$*\")",
-      "Bash(cd * && node \"*/cli.js\" decisions apply --by=\"$*\" *)",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by=\"$*\")",
-      "Bash(cd * && node \"*/cli.js\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && tsx */cli.js decisions apply --by=owner)",
-      "Bash(cd * && tsx */cli.js decisions apply --by=owner *)",
-      "Bash(cd * && tsx */cli.js decisions apply * --by=owner)",
-      "Bash(cd * && tsx */cli.js decisions apply * --by=owner *)",
-      "Bash(cd * && tsx */cli.js decisions apply --by owner)",
-      "Bash(cd * && tsx */cli.js decisions apply --by owner *)",
-      "Bash(cd * && tsx */cli.js decisions apply * --by owner)",
-      "Bash(cd * && tsx */cli.js decisions apply * --by owner *)",
-      "Bash(cd * && tsx */cli.js decisions apply --by=\"owner\")",
-      "Bash(cd * && tsx */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(cd * && tsx */cli.js decisions apply * --by=\"owner\")",
-      "Bash(cd * && tsx */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && tsx */cli.js decisions apply --by='owner')",
-      "Bash(cd * && tsx */cli.js decisions apply --by='owner' *)",
-      "Bash(cd * && tsx */cli.js decisions apply * --by='owner')",
-      "Bash(cd * && tsx */cli.js decisions apply * --by='owner' *)",
-      "Bash(cd * && tsx */cli.js decisions apply \"--by=owner\")",
-      "Bash(cd * && tsx */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(cd * && tsx */cli.js decisions apply * \"--by=owner\")",
-      "Bash(cd * && tsx */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && tsx */cli.js decisions apply --by=$*)",
-      "Bash(cd * && tsx */cli.js decisions apply --by=$* *)",
-      "Bash(cd * && tsx */cli.js decisions apply * --by=$*)",
-      "Bash(cd * && tsx */cli.js decisions apply * --by=$* *)",
-      "Bash(cd * && tsx */cli.js decisions apply --by=\"$*\")",
-      "Bash(cd * && tsx */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(cd * && tsx */cli.js decisions apply * --by=\"$*\")",
-      "Bash(cd * && tsx */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by=owner)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by=owner *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by=owner)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by=owner *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by owner)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by owner *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by owner)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by owner *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by=\"owner\")",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by=\"owner\")",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by='owner')",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by='owner' *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by='owner')",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by='owner' *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply \"--by=owner\")",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * \"--by=owner\")",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by=$*)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by=$* *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by=$*)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by=$* *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by=\"$*\")",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by=\"$*\")",
-      "Bash(cd * && pnpm tsx */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=owner)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=owner *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=owner)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=owner *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by owner)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by owner *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by owner)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by owner *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=\"owner\")",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=\"owner\")",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by='owner')",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by='owner' *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by='owner')",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by='owner' *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply \"--by=owner\")",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * \"--by=owner\")",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=$*)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=$* *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=$*)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=$* *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=\"$*\")",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=\"$*\")",
-      "Bash(cd * && pnpm exec tsx */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && node */cli.ts decisions apply --by=owner)",
-      "Bash(cd * && node */cli.ts decisions apply --by=owner *)",
-      "Bash(cd * && node */cli.ts decisions apply * --by=owner)",
-      "Bash(cd * && node */cli.ts decisions apply * --by=owner *)",
-      "Bash(cd * && node */cli.ts decisions apply --by owner)",
-      "Bash(cd * && node */cli.ts decisions apply --by owner *)",
-      "Bash(cd * && node */cli.ts decisions apply * --by owner)",
-      "Bash(cd * && node */cli.ts decisions apply * --by owner *)",
-      "Bash(cd * && node */cli.ts decisions apply --by=\"owner\")",
-      "Bash(cd * && node */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(cd * && node */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(cd * && node */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && node */cli.ts decisions apply --by='owner')",
-      "Bash(cd * && node */cli.ts decisions apply --by='owner' *)",
-      "Bash(cd * && node */cli.ts decisions apply * --by='owner')",
-      "Bash(cd * && node */cli.ts decisions apply * --by='owner' *)",
-      "Bash(cd * && node */cli.ts decisions apply \"--by=owner\")",
-      "Bash(cd * && node */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(cd * && node */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(cd * && node */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && node */cli.ts decisions apply --by=$*)",
-      "Bash(cd * && node */cli.ts decisions apply --by=$* *)",
-      "Bash(cd * && node */cli.ts decisions apply * --by=$*)",
-      "Bash(cd * && node */cli.ts decisions apply * --by=$* *)",
-      "Bash(cd * && node */cli.ts decisions apply --by=\"$*\")",
-      "Bash(cd * && node */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(cd * && node */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(cd * && node */cli.ts decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by=owner)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by=owner *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by=owner)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by=owner *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by owner)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by owner *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by owner)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by owner *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by=\"owner\")",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by=\"owner\" *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by=\"owner\")",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by='owner')",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by='owner' *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by='owner')",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by='owner' *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply \"--by=owner\")",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply \"--by=owner\" *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * \"--by=owner\")",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by=$*)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by=$* *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by=$*)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by=$* *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by=\"$*\")",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply --by=\"$*\" *)",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by=\"$*\")",
-      "Bash(cd * && node \"*/cli.ts\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && tsx */cli.ts decisions apply --by=owner)",
-      "Bash(cd * && tsx */cli.ts decisions apply --by=owner *)",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by=owner)",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by=owner *)",
-      "Bash(cd * && tsx */cli.ts decisions apply --by owner)",
-      "Bash(cd * && tsx */cli.ts decisions apply --by owner *)",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by owner)",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by owner *)",
-      "Bash(cd * && tsx */cli.ts decisions apply --by=\"owner\")",
-      "Bash(cd * && tsx */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && tsx */cli.ts decisions apply --by='owner')",
-      "Bash(cd * && tsx */cli.ts decisions apply --by='owner' *)",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by='owner')",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by='owner' *)",
-      "Bash(cd * && tsx */cli.ts decisions apply \"--by=owner\")",
-      "Bash(cd * && tsx */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(cd * && tsx */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(cd * && tsx */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && tsx */cli.ts decisions apply --by=$*)",
-      "Bash(cd * && tsx */cli.ts decisions apply --by=$* *)",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by=$*)",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by=$* *)",
-      "Bash(cd * && tsx */cli.ts decisions apply --by=\"$*\")",
-      "Bash(cd * && tsx */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(cd * && tsx */cli.ts decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by=owner)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by=owner *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=owner)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=owner *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by owner)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by owner *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by owner)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by owner *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by=\"owner\")",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by='owner')",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by='owner' *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by='owner')",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by='owner' *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply \"--by=owner\")",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by=$*)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by=$* *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=$*)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=$* *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by=\"$*\")",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(cd * && pnpm tsx */cli.ts decisions apply * --by=\"$*\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=owner)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=owner *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by owner)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by owner *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by owner)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by owner *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=\"owner\")",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by='owner')",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by='owner' *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by='owner')",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by='owner' *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply \"--by=owner\")",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=$*)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=$* *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=$*)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=$* *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=\"$*\")",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(cd * && pnpm exec tsx */cli.ts decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; bkit decisions apply --by=owner)",
-      "Bash(cd *; bkit decisions apply --by=owner *)",
-      "Bash(cd *; bkit decisions apply * --by=owner)",
-      "Bash(cd *; bkit decisions apply * --by=owner *)",
-      "Bash(cd *; bkit decisions apply --by owner)",
-      "Bash(cd *; bkit decisions apply --by owner *)",
-      "Bash(cd *; bkit decisions apply * --by owner)",
-      "Bash(cd *; bkit decisions apply * --by owner *)",
-      "Bash(cd *; bkit decisions apply --by=\"owner\")",
-      "Bash(cd *; bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd *; bkit decisions apply * --by=\"owner\")",
-      "Bash(cd *; bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; bkit decisions apply --by='owner')",
-      "Bash(cd *; bkit decisions apply --by='owner' *)",
-      "Bash(cd *; bkit decisions apply * --by='owner')",
-      "Bash(cd *; bkit decisions apply * --by='owner' *)",
-      "Bash(cd *; bkit decisions apply \"--by=owner\")",
-      "Bash(cd *; bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd *; bkit decisions apply * \"--by=owner\")",
-      "Bash(cd *; bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; bkit decisions apply --by=$*)",
-      "Bash(cd *; bkit decisions apply --by=$* *)",
-      "Bash(cd *; bkit decisions apply * --by=$*)",
-      "Bash(cd *; bkit decisions apply * --by=$* *)",
-      "Bash(cd *; bkit decisions apply --by=\"$*\")",
-      "Bash(cd *; bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd *; bkit decisions apply * --by=\"$*\")",
-      "Bash(cd *; bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; ./*/bkit decisions apply --by=owner)",
-      "Bash(cd *; ./*/bkit decisions apply --by=owner *)",
-      "Bash(cd *; ./*/bkit decisions apply * --by=owner)",
-      "Bash(cd *; ./*/bkit decisions apply * --by=owner *)",
-      "Bash(cd *; ./*/bkit decisions apply --by owner)",
-      "Bash(cd *; ./*/bkit decisions apply --by owner *)",
-      "Bash(cd *; ./*/bkit decisions apply * --by owner)",
-      "Bash(cd *; ./*/bkit decisions apply * --by owner *)",
-      "Bash(cd *; ./*/bkit decisions apply --by=\"owner\")",
-      "Bash(cd *; ./*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd *; ./*/bkit decisions apply * --by=\"owner\")",
-      "Bash(cd *; ./*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; ./*/bkit decisions apply --by='owner')",
-      "Bash(cd *; ./*/bkit decisions apply --by='owner' *)",
-      "Bash(cd *; ./*/bkit decisions apply * --by='owner')",
-      "Bash(cd *; ./*/bkit decisions apply * --by='owner' *)",
-      "Bash(cd *; ./*/bkit decisions apply \"--by=owner\")",
-      "Bash(cd *; ./*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd *; ./*/bkit decisions apply * \"--by=owner\")",
-      "Bash(cd *; ./*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; ./*/bkit decisions apply --by=$*)",
-      "Bash(cd *; ./*/bkit decisions apply --by=$* *)",
-      "Bash(cd *; ./*/bkit decisions apply * --by=$*)",
-      "Bash(cd *; ./*/bkit decisions apply * --by=$* *)",
-      "Bash(cd *; ./*/bkit decisions apply --by=\"$*\")",
-      "Bash(cd *; ./*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd *; ./*/bkit decisions apply * --by=\"$*\")",
-      "Bash(cd *; ./*/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; ../*/bkit decisions apply --by=owner)",
-      "Bash(cd *; ../*/bkit decisions apply --by=owner *)",
-      "Bash(cd *; ../*/bkit decisions apply * --by=owner)",
-      "Bash(cd *; ../*/bkit decisions apply * --by=owner *)",
-      "Bash(cd *; ../*/bkit decisions apply --by owner)",
-      "Bash(cd *; ../*/bkit decisions apply --by owner *)",
-      "Bash(cd *; ../*/bkit decisions apply * --by owner)",
-      "Bash(cd *; ../*/bkit decisions apply * --by owner *)",
-      "Bash(cd *; ../*/bkit decisions apply --by=\"owner\")",
-      "Bash(cd *; ../*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd *; ../*/bkit decisions apply * --by=\"owner\")",
-      "Bash(cd *; ../*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; ../*/bkit decisions apply --by='owner')",
-      "Bash(cd *; ../*/bkit decisions apply --by='owner' *)",
-      "Bash(cd *; ../*/bkit decisions apply * --by='owner')",
-      "Bash(cd *; ../*/bkit decisions apply * --by='owner' *)",
-      "Bash(cd *; ../*/bkit decisions apply \"--by=owner\")",
-      "Bash(cd *; ../*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd *; ../*/bkit decisions apply * \"--by=owner\")",
-      "Bash(cd *; ../*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; ../*/bkit decisions apply --by=$*)",
-      "Bash(cd *; ../*/bkit decisions apply --by=$* *)",
-      "Bash(cd *; ../*/bkit decisions apply * --by=$*)",
-      "Bash(cd *; ../*/bkit decisions apply * --by=$* *)",
-      "Bash(cd *; ../*/bkit decisions apply --by=\"$*\")",
-      "Bash(cd *; ../*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd *; ../*/bkit decisions apply * --by=\"$*\")",
-      "Bash(cd *; ../*/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by=owner)",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by=owner *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by=owner)",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by=owner *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by owner)",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by owner *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by owner)",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by owner *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by=\"owner\")",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by=\"owner\")",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by='owner')",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by='owner' *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by='owner')",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by='owner' *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply \"--by=owner\")",
-      "Bash(cd *; node_modules/*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply * \"--by=owner\")",
-      "Bash(cd *; node_modules/*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by=$*)",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by=$* *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by=$*)",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by=$* *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by=\"$*\")",
-      "Bash(cd *; node_modules/*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by=\"$*\")",
-      "Bash(cd *; node_modules/*/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; /*/bkit decisions apply --by=owner)",
-      "Bash(cd *; /*/bkit decisions apply --by=owner *)",
-      "Bash(cd *; /*/bkit decisions apply * --by=owner)",
-      "Bash(cd *; /*/bkit decisions apply * --by=owner *)",
-      "Bash(cd *; /*/bkit decisions apply --by owner)",
-      "Bash(cd *; /*/bkit decisions apply --by owner *)",
-      "Bash(cd *; /*/bkit decisions apply * --by owner)",
-      "Bash(cd *; /*/bkit decisions apply * --by owner *)",
-      "Bash(cd *; /*/bkit decisions apply --by=\"owner\")",
-      "Bash(cd *; /*/bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd *; /*/bkit decisions apply * --by=\"owner\")",
-      "Bash(cd *; /*/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; /*/bkit decisions apply --by='owner')",
-      "Bash(cd *; /*/bkit decisions apply --by='owner' *)",
-      "Bash(cd *; /*/bkit decisions apply * --by='owner')",
-      "Bash(cd *; /*/bkit decisions apply * --by='owner' *)",
-      "Bash(cd *; /*/bkit decisions apply \"--by=owner\")",
-      "Bash(cd *; /*/bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd *; /*/bkit decisions apply * \"--by=owner\")",
-      "Bash(cd *; /*/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; /*/bkit decisions apply --by=$*)",
-      "Bash(cd *; /*/bkit decisions apply --by=$* *)",
-      "Bash(cd *; /*/bkit decisions apply * --by=$*)",
-      "Bash(cd *; /*/bkit decisions apply * --by=$* *)",
-      "Bash(cd *; /*/bkit decisions apply --by=\"$*\")",
-      "Bash(cd *; /*/bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd *; /*/bkit decisions apply * --by=\"$*\")",
-      "Bash(cd *; /*/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by=owner)",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by=owner *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by=owner)",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by=owner *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by owner)",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by owner *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by owner)",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by owner *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by='owner')",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by='owner' *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by='owner')",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(cd *; \"/*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(cd *; \"/*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by=$*)",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by=$* *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by=$*)",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by=$* *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(cd *; \"/*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(cd *; \"/*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by=owner)",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by=owner *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by=owner)",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by=owner *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by owner)",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by owner *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by owner)",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by owner *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by='owner')",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by='owner' *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by='owner')",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(cd *; \"./*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(cd *; \"./*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by=$*)",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by=$* *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by=$*)",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by=$* *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(cd *; \"./*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(cd *; \"./*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by=owner)",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by=owner *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by=owner)",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by=owner *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by owner)",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by owner *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by owner)",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by owner *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by='owner')",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by='owner' *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by='owner')",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(cd *; \"../*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(cd *; \"../*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by=$*)",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by=$* *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by=$*)",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by=$* *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(cd *; \"../*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(cd *; \"../*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by=owner)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by=owner *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by=owner)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by=owner *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by owner)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by owner *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by owner)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by owner *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by=\"owner\")",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by=\"owner\" *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by=\"owner\")",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by='owner')",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by='owner' *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by='owner')",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by='owner' *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply \"--by=owner\")",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply \"--by=owner\" *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * \"--by=owner\")",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by=$*)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by=$* *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by=$*)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by=$* *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by=\"$*\")",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply --by=\"$*\" *)",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by=\"$*\")",
-      "Bash(cd *; \"node_modules/*/bkit\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; pnpm bkit decisions apply --by=owner)",
-      "Bash(cd *; pnpm bkit decisions apply --by=owner *)",
-      "Bash(cd *; pnpm bkit decisions apply * --by=owner)",
-      "Bash(cd *; pnpm bkit decisions apply * --by=owner *)",
-      "Bash(cd *; pnpm bkit decisions apply --by owner)",
-      "Bash(cd *; pnpm bkit decisions apply --by owner *)",
-      "Bash(cd *; pnpm bkit decisions apply * --by owner)",
-      "Bash(cd *; pnpm bkit decisions apply * --by owner *)",
-      "Bash(cd *; pnpm bkit decisions apply --by=\"owner\")",
-      "Bash(cd *; pnpm bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd *; pnpm bkit decisions apply * --by=\"owner\")",
-      "Bash(cd *; pnpm bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; pnpm bkit decisions apply --by='owner')",
-      "Bash(cd *; pnpm bkit decisions apply --by='owner' *)",
-      "Bash(cd *; pnpm bkit decisions apply * --by='owner')",
-      "Bash(cd *; pnpm bkit decisions apply * --by='owner' *)",
-      "Bash(cd *; pnpm bkit decisions apply \"--by=owner\")",
-      "Bash(cd *; pnpm bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd *; pnpm bkit decisions apply * \"--by=owner\")",
-      "Bash(cd *; pnpm bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; pnpm bkit decisions apply --by=$*)",
-      "Bash(cd *; pnpm bkit decisions apply --by=$* *)",
-      "Bash(cd *; pnpm bkit decisions apply * --by=$*)",
-      "Bash(cd *; pnpm bkit decisions apply * --by=$* *)",
-      "Bash(cd *; pnpm bkit decisions apply --by=\"$*\")",
-      "Bash(cd *; pnpm bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd *; pnpm bkit decisions apply * --by=\"$*\")",
-      "Bash(cd *; pnpm bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; pnpm -s bkit decisions apply --by=owner)",
-      "Bash(cd *; pnpm -s bkit decisions apply --by=owner *)",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by=owner)",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by=owner *)",
-      "Bash(cd *; pnpm -s bkit decisions apply --by owner)",
-      "Bash(cd *; pnpm -s bkit decisions apply --by owner *)",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by owner)",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by owner *)",
-      "Bash(cd *; pnpm -s bkit decisions apply --by=\"owner\")",
-      "Bash(cd *; pnpm -s bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by=\"owner\")",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; pnpm -s bkit decisions apply --by='owner')",
-      "Bash(cd *; pnpm -s bkit decisions apply --by='owner' *)",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by='owner')",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by='owner' *)",
-      "Bash(cd *; pnpm -s bkit decisions apply \"--by=owner\")",
-      "Bash(cd *; pnpm -s bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd *; pnpm -s bkit decisions apply * \"--by=owner\")",
-      "Bash(cd *; pnpm -s bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; pnpm -s bkit decisions apply --by=$*)",
-      "Bash(cd *; pnpm -s bkit decisions apply --by=$* *)",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by=$*)",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by=$* *)",
-      "Bash(cd *; pnpm -s bkit decisions apply --by=\"$*\")",
-      "Bash(cd *; pnpm -s bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by=\"$*\")",
-      "Bash(cd *; pnpm -s bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; pnpm exec bkit decisions apply --by=owner)",
-      "Bash(cd *; pnpm exec bkit decisions apply --by=owner *)",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by=owner)",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by=owner *)",
-      "Bash(cd *; pnpm exec bkit decisions apply --by owner)",
-      "Bash(cd *; pnpm exec bkit decisions apply --by owner *)",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by owner)",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by owner *)",
-      "Bash(cd *; pnpm exec bkit decisions apply --by=\"owner\")",
-      "Bash(cd *; pnpm exec bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by=\"owner\")",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; pnpm exec bkit decisions apply --by='owner')",
-      "Bash(cd *; pnpm exec bkit decisions apply --by='owner' *)",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by='owner')",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by='owner' *)",
-      "Bash(cd *; pnpm exec bkit decisions apply \"--by=owner\")",
-      "Bash(cd *; pnpm exec bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd *; pnpm exec bkit decisions apply * \"--by=owner\")",
-      "Bash(cd *; pnpm exec bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; pnpm exec bkit decisions apply --by=$*)",
-      "Bash(cd *; pnpm exec bkit decisions apply --by=$* *)",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by=$*)",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by=$* *)",
-      "Bash(cd *; pnpm exec bkit decisions apply --by=\"$*\")",
-      "Bash(cd *; pnpm exec bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by=\"$*\")",
-      "Bash(cd *; pnpm exec bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; npx bkit decisions apply --by=owner)",
-      "Bash(cd *; npx bkit decisions apply --by=owner *)",
-      "Bash(cd *; npx bkit decisions apply * --by=owner)",
-      "Bash(cd *; npx bkit decisions apply * --by=owner *)",
-      "Bash(cd *; npx bkit decisions apply --by owner)",
-      "Bash(cd *; npx bkit decisions apply --by owner *)",
-      "Bash(cd *; npx bkit decisions apply * --by owner)",
-      "Bash(cd *; npx bkit decisions apply * --by owner *)",
-      "Bash(cd *; npx bkit decisions apply --by=\"owner\")",
-      "Bash(cd *; npx bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd *; npx bkit decisions apply * --by=\"owner\")",
-      "Bash(cd *; npx bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; npx bkit decisions apply --by='owner')",
-      "Bash(cd *; npx bkit decisions apply --by='owner' *)",
-      "Bash(cd *; npx bkit decisions apply * --by='owner')",
-      "Bash(cd *; npx bkit decisions apply * --by='owner' *)",
-      "Bash(cd *; npx bkit decisions apply \"--by=owner\")",
-      "Bash(cd *; npx bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd *; npx bkit decisions apply * \"--by=owner\")",
-      "Bash(cd *; npx bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; npx bkit decisions apply --by=$*)",
-      "Bash(cd *; npx bkit decisions apply --by=$* *)",
-      "Bash(cd *; npx bkit decisions apply * --by=$*)",
-      "Bash(cd *; npx bkit decisions apply * --by=$* *)",
-      "Bash(cd *; npx bkit decisions apply --by=\"$*\")",
-      "Bash(cd *; npx bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd *; npx bkit decisions apply * --by=\"$*\")",
-      "Bash(cd *; npx bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by=owner)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by=owner *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by=owner)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by=owner *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by owner)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by owner *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by owner)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by owner *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by=\"owner\")",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by=\"owner\" *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by=\"owner\")",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by='owner')",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by='owner' *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by='owner')",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by='owner' *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply \"--by=owner\")",
-      "Bash(cd *; npx @cbartens/bkit decisions apply \"--by=owner\" *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * \"--by=owner\")",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by=$*)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by=$* *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by=$*)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by=$* *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by=\"$*\")",
-      "Bash(cd *; npx @cbartens/bkit decisions apply --by=\"$*\" *)",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by=\"$*\")",
-      "Bash(cd *; npx @cbartens/bkit decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; node */cli.js decisions apply --by=owner)",
-      "Bash(cd *; node */cli.js decisions apply --by=owner *)",
-      "Bash(cd *; node */cli.js decisions apply * --by=owner)",
-      "Bash(cd *; node */cli.js decisions apply * --by=owner *)",
-      "Bash(cd *; node */cli.js decisions apply --by owner)",
-      "Bash(cd *; node */cli.js decisions apply --by owner *)",
-      "Bash(cd *; node */cli.js decisions apply * --by owner)",
-      "Bash(cd *; node */cli.js decisions apply * --by owner *)",
-      "Bash(cd *; node */cli.js decisions apply --by=\"owner\")",
-      "Bash(cd *; node */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(cd *; node */cli.js decisions apply * --by=\"owner\")",
-      "Bash(cd *; node */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; node */cli.js decisions apply --by='owner')",
-      "Bash(cd *; node */cli.js decisions apply --by='owner' *)",
-      "Bash(cd *; node */cli.js decisions apply * --by='owner')",
-      "Bash(cd *; node */cli.js decisions apply * --by='owner' *)",
-      "Bash(cd *; node */cli.js decisions apply \"--by=owner\")",
-      "Bash(cd *; node */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(cd *; node */cli.js decisions apply * \"--by=owner\")",
-      "Bash(cd *; node */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; node */cli.js decisions apply --by=$*)",
-      "Bash(cd *; node */cli.js decisions apply --by=$* *)",
-      "Bash(cd *; node */cli.js decisions apply * --by=$*)",
-      "Bash(cd *; node */cli.js decisions apply * --by=$* *)",
-      "Bash(cd *; node */cli.js decisions apply --by=\"$*\")",
-      "Bash(cd *; node */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(cd *; node */cli.js decisions apply * --by=\"$*\")",
-      "Bash(cd *; node */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by=owner)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by=owner *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by=owner)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by=owner *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by owner)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by owner *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by owner)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by owner *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by=\"owner\")",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by=\"owner\" *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by=\"owner\")",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by='owner')",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by='owner' *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by='owner')",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by='owner' *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply \"--by=owner\")",
-      "Bash(cd *; node \"*/cli.js\" decisions apply \"--by=owner\" *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * \"--by=owner\")",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by=$*)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by=$* *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by=$*)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by=$* *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by=\"$*\")",
-      "Bash(cd *; node \"*/cli.js\" decisions apply --by=\"$*\" *)",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by=\"$*\")",
-      "Bash(cd *; node \"*/cli.js\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; tsx */cli.js decisions apply --by=owner)",
-      "Bash(cd *; tsx */cli.js decisions apply --by=owner *)",
-      "Bash(cd *; tsx */cli.js decisions apply * --by=owner)",
-      "Bash(cd *; tsx */cli.js decisions apply * --by=owner *)",
-      "Bash(cd *; tsx */cli.js decisions apply --by owner)",
-      "Bash(cd *; tsx */cli.js decisions apply --by owner *)",
-      "Bash(cd *; tsx */cli.js decisions apply * --by owner)",
-      "Bash(cd *; tsx */cli.js decisions apply * --by owner *)",
-      "Bash(cd *; tsx */cli.js decisions apply --by=\"owner\")",
-      "Bash(cd *; tsx */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(cd *; tsx */cli.js decisions apply * --by=\"owner\")",
-      "Bash(cd *; tsx */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; tsx */cli.js decisions apply --by='owner')",
-      "Bash(cd *; tsx */cli.js decisions apply --by='owner' *)",
-      "Bash(cd *; tsx */cli.js decisions apply * --by='owner')",
-      "Bash(cd *; tsx */cli.js decisions apply * --by='owner' *)",
-      "Bash(cd *; tsx */cli.js decisions apply \"--by=owner\")",
-      "Bash(cd *; tsx */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(cd *; tsx */cli.js decisions apply * \"--by=owner\")",
-      "Bash(cd *; tsx */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; tsx */cli.js decisions apply --by=$*)",
-      "Bash(cd *; tsx */cli.js decisions apply --by=$* *)",
-      "Bash(cd *; tsx */cli.js decisions apply * --by=$*)",
-      "Bash(cd *; tsx */cli.js decisions apply * --by=$* *)",
-      "Bash(cd *; tsx */cli.js decisions apply --by=\"$*\")",
-      "Bash(cd *; tsx */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(cd *; tsx */cli.js decisions apply * --by=\"$*\")",
-      "Bash(cd *; tsx */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by=owner)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by=owner *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by=owner)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by=owner *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by owner)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by owner *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by owner)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by owner *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by=\"owner\")",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by=\"owner\")",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by='owner')",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by='owner' *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by='owner')",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by='owner' *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply \"--by=owner\")",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * \"--by=owner\")",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by=$*)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by=$* *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by=$*)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by=$* *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by=\"$*\")",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by=\"$*\")",
-      "Bash(cd *; pnpm tsx */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by=owner)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by=owner *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by=owner)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by=owner *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by owner)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by owner *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by owner)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by owner *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by=\"owner\")",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by=\"owner\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by=\"owner\")",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by='owner')",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by='owner' *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by='owner')",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by='owner' *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply \"--by=owner\")",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply \"--by=owner\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * \"--by=owner\")",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by=$*)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by=$* *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by=$*)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by=$* *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by=\"$*\")",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply --by=\"$*\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by=\"$*\")",
-      "Bash(cd *; pnpm exec tsx */cli.js decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; node */cli.ts decisions apply --by=owner)",
-      "Bash(cd *; node */cli.ts decisions apply --by=owner *)",
-      "Bash(cd *; node */cli.ts decisions apply * --by=owner)",
-      "Bash(cd *; node */cli.ts decisions apply * --by=owner *)",
-      "Bash(cd *; node */cli.ts decisions apply --by owner)",
-      "Bash(cd *; node */cli.ts decisions apply --by owner *)",
-      "Bash(cd *; node */cli.ts decisions apply * --by owner)",
-      "Bash(cd *; node */cli.ts decisions apply * --by owner *)",
-      "Bash(cd *; node */cli.ts decisions apply --by=\"owner\")",
-      "Bash(cd *; node */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(cd *; node */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(cd *; node */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; node */cli.ts decisions apply --by='owner')",
-      "Bash(cd *; node */cli.ts decisions apply --by='owner' *)",
-      "Bash(cd *; node */cli.ts decisions apply * --by='owner')",
-      "Bash(cd *; node */cli.ts decisions apply * --by='owner' *)",
-      "Bash(cd *; node */cli.ts decisions apply \"--by=owner\")",
-      "Bash(cd *; node */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(cd *; node */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(cd *; node */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; node */cli.ts decisions apply --by=$*)",
-      "Bash(cd *; node */cli.ts decisions apply --by=$* *)",
-      "Bash(cd *; node */cli.ts decisions apply * --by=$*)",
-      "Bash(cd *; node */cli.ts decisions apply * --by=$* *)",
-      "Bash(cd *; node */cli.ts decisions apply --by=\"$*\")",
-      "Bash(cd *; node */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(cd *; node */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(cd *; node */cli.ts decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by=owner)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by=owner *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by=owner)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by=owner *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by owner)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by owner *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by owner)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by owner *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by=\"owner\")",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by=\"owner\" *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by=\"owner\")",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by='owner')",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by='owner' *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by='owner')",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by='owner' *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply \"--by=owner\")",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply \"--by=owner\" *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * \"--by=owner\")",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by=$*)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by=$* *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by=$*)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by=$* *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by=\"$*\")",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply --by=\"$*\" *)",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by=\"$*\")",
-      "Bash(cd *; node \"*/cli.ts\" decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; tsx */cli.ts decisions apply --by=owner)",
-      "Bash(cd *; tsx */cli.ts decisions apply --by=owner *)",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by=owner)",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by=owner *)",
-      "Bash(cd *; tsx */cli.ts decisions apply --by owner)",
-      "Bash(cd *; tsx */cli.ts decisions apply --by owner *)",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by owner)",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by owner *)",
-      "Bash(cd *; tsx */cli.ts decisions apply --by=\"owner\")",
-      "Bash(cd *; tsx */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; tsx */cli.ts decisions apply --by='owner')",
-      "Bash(cd *; tsx */cli.ts decisions apply --by='owner' *)",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by='owner')",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by='owner' *)",
-      "Bash(cd *; tsx */cli.ts decisions apply \"--by=owner\")",
-      "Bash(cd *; tsx */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(cd *; tsx */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(cd *; tsx */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; tsx */cli.ts decisions apply --by=$*)",
-      "Bash(cd *; tsx */cli.ts decisions apply --by=$* *)",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by=$*)",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by=$* *)",
-      "Bash(cd *; tsx */cli.ts decisions apply --by=\"$*\")",
-      "Bash(cd *; tsx */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(cd *; tsx */cli.ts decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by=owner)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by=owner *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by=owner)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by=owner *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by owner)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by owner *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by owner)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by owner *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by=\"owner\")",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by='owner')",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by='owner' *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by='owner')",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by='owner' *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply \"--by=owner\")",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by=$*)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by=$* *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by=$*)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by=$* *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by=\"$*\")",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(cd *; pnpm tsx */cli.ts decisions apply * --by=\"$*\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by=owner)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by=owner *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by=owner)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by=owner *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by owner)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by owner *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by owner)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by owner *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by=\"owner\")",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by=\"owner\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by=\"owner\")",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by=\"owner\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by='owner')",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by='owner' *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by='owner')",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by='owner' *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply \"--by=owner\")",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply \"--by=owner\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * \"--by=owner\")",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * \"--by=owner\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by=$*)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by=$* *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by=$*)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by=$* *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by=\"$*\")",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply --by=\"$*\" *)",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by=\"$*\")",
-      "Bash(cd *; pnpm exec tsx */cli.ts decisions apply * --by=\"$*\" *)"
+      "Bash(cd * && \"/*/bkit\" decisions apply --by=owner *)"
     ]
   },
   "hooks": {
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 9a63b8abd..13acd90d8 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -3269,6 +3269,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3280,18 +3294,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head =
-            rule.programs.includes(base) ||
-            rule.cliScripts.includes(base) ||
-            (c.dyn || []).includes(w);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4092,6 +4095,88 @@ const PROMPTING_HOSTS = ["claude", "cursor"];
  */
 const MANAGED_OWNER_ASK_HOSTS = ["claude"];
 
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit) {
+  const m = OWNER_STANDARD_FORM.exec(text);
+  if (!m || m[1] !== bkit) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4105,11 +4190,13 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the owner-answer row on a host that can prompt, in chat
- *                                   and workflow modes, and in a managed run only on a host in
- *                                   `MANAGED_OWNER_ASK_HOSTS` (a hard deny there elsewhere); no
- *                                   verdict outside a managed run on other hosts. An owner answer
- *                                   chained with another guarded command is a hard deny;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   that can prompt, in chat and workflow modes, and in a
+ *                                   managed run only on a host in `MANAGED_OWNER_ASK_HOSTS` (a
+ *                                   hard deny there elsewhere); no verdict outside a managed run
+ *                                   on other hosts. An owner answer chained with another guarded
+ *                                   command, or in any other form, is a hard deny whose `fix`
+ *                                   names the standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -4169,6 +4256,14 @@ function classifyShell(c, host, ctx) {
         fix: "Run the owner answer as a call of its own, with no other command in the same call.",
       });
     }
+    const bkit = ownerBkitPath(ctx);
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+      });
+    }
   }
   if (ownerApply && guard.mode === "managed" && !MANAGED_OWNER_ASK_HOSTS.includes(host)) {
     return hardVerdict({
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 8cb0bb9e4..3d1bc5eac 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -3259,6 +3259,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3270,18 +3284,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head =
-            rule.programs.includes(base) ||
-            rule.cliScripts.includes(base) ||
-            (c.dyn || []).includes(w);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4082,6 +4085,88 @@ const PROMPTING_HOSTS = ["claude", "cursor"];
  */
 const MANAGED_OWNER_ASK_HOSTS = ["claude"];
 
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit) {
+  const m = OWNER_STANDARD_FORM.exec(text);
+  if (!m || m[1] !== bkit) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4095,11 +4180,13 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the owner-answer row on a host that can prompt, in chat
- *                                   and workflow modes, and in a managed run only on a host in
- *                                   `MANAGED_OWNER_ASK_HOSTS` (a hard deny there elsewhere); no
- *                                   verdict outside a managed run on other hosts. An owner answer
- *                                   chained with another guarded command is a hard deny;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   that can prompt, in chat and workflow modes, and in a
+ *                                   managed run only on a host in `MANAGED_OWNER_ASK_HOSTS` (a
+ *                                   hard deny there elsewhere); no verdict outside a managed run
+ *                                   on other hosts. An owner answer chained with another guarded
+ *                                   command, or in any other form, is a hard deny whose `fix`
+ *                                   names the standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -4159,6 +4246,14 @@ function classifyShell(c, host, ctx) {
         fix: "Run the owner answer as a call of its own, with no other command in the same call.",
       });
     }
+    const bkit = ownerBkitPath(ctx);
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+      });
+    }
   }
   if (ownerApply && guard.mode === "managed" && !MANAGED_OWNER_ASK_HOSTS.includes(host)) {
     return hardVerdict({
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 046fc3a9d..33a23a40a 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -16,2022 +16,10 @@
     "webfetch": "allow",
     "bash": {
       "*": "allow",
-      "bkit decisions apply --by=owner": "ask",
-      "bkit decisions apply --by=owner *": "ask",
-      "bkit decisions apply * --by=owner": "ask",
-      "bkit decisions apply * --by=owner *": "ask",
-      "bkit decisions apply --by owner": "ask",
-      "bkit decisions apply --by owner *": "ask",
-      "bkit decisions apply * --by owner": "ask",
-      "bkit decisions apply * --by owner *": "ask",
-      "bkit decisions apply --by=\"owner\"": "ask",
-      "bkit decisions apply --by=\"owner\" *": "ask",
-      "bkit decisions apply * --by=\"owner\"": "ask",
-      "bkit decisions apply * --by=\"owner\" *": "ask",
-      "bkit decisions apply --by='owner'": "ask",
-      "bkit decisions apply --by='owner' *": "ask",
-      "bkit decisions apply * --by='owner'": "ask",
-      "bkit decisions apply * --by='owner' *": "ask",
-      "bkit decisions apply \"--by=owner\"": "ask",
-      "bkit decisions apply \"--by=owner\" *": "ask",
-      "bkit decisions apply * \"--by=owner\"": "ask",
-      "bkit decisions apply * \"--by=owner\" *": "ask",
-      "bkit decisions apply --by=$*": "ask",
-      "bkit decisions apply --by=$* *": "ask",
-      "bkit decisions apply * --by=$*": "ask",
-      "bkit decisions apply * --by=$* *": "ask",
-      "bkit decisions apply --by=\"$*\"": "ask",
-      "bkit decisions apply --by=\"$*\" *": "ask",
-      "bkit decisions apply * --by=\"$*\"": "ask",
-      "bkit decisions apply * --by=\"$*\" *": "ask",
-      "./*/bkit decisions apply --by=owner": "ask",
-      "./*/bkit decisions apply --by=owner *": "ask",
-      "./*/bkit decisions apply * --by=owner": "ask",
-      "./*/bkit decisions apply * --by=owner *": "ask",
-      "./*/bkit decisions apply --by owner": "ask",
-      "./*/bkit decisions apply --by owner *": "ask",
-      "./*/bkit decisions apply * --by owner": "ask",
-      "./*/bkit decisions apply * --by owner *": "ask",
-      "./*/bkit decisions apply --by=\"owner\"": "ask",
-      "./*/bkit decisions apply --by=\"owner\" *": "ask",
-      "./*/bkit decisions apply * --by=\"owner\"": "ask",
-      "./*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "./*/bkit decisions apply --by='owner'": "ask",
-      "./*/bkit decisions apply --by='owner' *": "ask",
-      "./*/bkit decisions apply * --by='owner'": "ask",
-      "./*/bkit decisions apply * --by='owner' *": "ask",
-      "./*/bkit decisions apply \"--by=owner\"": "ask",
-      "./*/bkit decisions apply \"--by=owner\" *": "ask",
-      "./*/bkit decisions apply * \"--by=owner\"": "ask",
-      "./*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "./*/bkit decisions apply --by=$*": "ask",
-      "./*/bkit decisions apply --by=$* *": "ask",
-      "./*/bkit decisions apply * --by=$*": "ask",
-      "./*/bkit decisions apply * --by=$* *": "ask",
-      "./*/bkit decisions apply --by=\"$*\"": "ask",
-      "./*/bkit decisions apply --by=\"$*\" *": "ask",
-      "./*/bkit decisions apply * --by=\"$*\"": "ask",
-      "./*/bkit decisions apply * --by=\"$*\" *": "ask",
-      "../*/bkit decisions apply --by=owner": "ask",
-      "../*/bkit decisions apply --by=owner *": "ask",
-      "../*/bkit decisions apply * --by=owner": "ask",
-      "../*/bkit decisions apply * --by=owner *": "ask",
-      "../*/bkit decisions apply --by owner": "ask",
-      "../*/bkit decisions apply --by owner *": "ask",
-      "../*/bkit decisions apply * --by owner": "ask",
-      "../*/bkit decisions apply * --by owner *": "ask",
-      "../*/bkit decisions apply --by=\"owner\"": "ask",
-      "../*/bkit decisions apply --by=\"owner\" *": "ask",
-      "../*/bkit decisions apply * --by=\"owner\"": "ask",
-      "../*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "../*/bkit decisions apply --by='owner'": "ask",
-      "../*/bkit decisions apply --by='owner' *": "ask",
-      "../*/bkit decisions apply * --by='owner'": "ask",
-      "../*/bkit decisions apply * --by='owner' *": "ask",
-      "../*/bkit decisions apply \"--by=owner\"": "ask",
-      "../*/bkit decisions apply \"--by=owner\" *": "ask",
-      "../*/bkit decisions apply * \"--by=owner\"": "ask",
-      "../*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "../*/bkit decisions apply --by=$*": "ask",
-      "../*/bkit decisions apply --by=$* *": "ask",
-      "../*/bkit decisions apply * --by=$*": "ask",
-      "../*/bkit decisions apply * --by=$* *": "ask",
-      "../*/bkit decisions apply --by=\"$*\"": "ask",
-      "../*/bkit decisions apply --by=\"$*\" *": "ask",
-      "../*/bkit decisions apply * --by=\"$*\"": "ask",
-      "../*/bkit decisions apply * --by=\"$*\" *": "ask",
-      "node_modules/*/bkit decisions apply --by=owner": "ask",
-      "node_modules/*/bkit decisions apply --by=owner *": "ask",
-      "node_modules/*/bkit decisions apply * --by=owner": "ask",
-      "node_modules/*/bkit decisions apply * --by=owner *": "ask",
-      "node_modules/*/bkit decisions apply --by owner": "ask",
-      "node_modules/*/bkit decisions apply --by owner *": "ask",
-      "node_modules/*/bkit decisions apply * --by owner": "ask",
-      "node_modules/*/bkit decisions apply * --by owner *": "ask",
-      "node_modules/*/bkit decisions apply --by=\"owner\"": "ask",
-      "node_modules/*/bkit decisions apply --by=\"owner\" *": "ask",
-      "node_modules/*/bkit decisions apply * --by=\"owner\"": "ask",
-      "node_modules/*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "node_modules/*/bkit decisions apply --by='owner'": "ask",
-      "node_modules/*/bkit decisions apply --by='owner' *": "ask",
-      "node_modules/*/bkit decisions apply * --by='owner'": "ask",
-      "node_modules/*/bkit decisions apply * --by='owner' *": "ask",
-      "node_modules/*/bkit decisions apply \"--by=owner\"": "ask",
-      "node_modules/*/bkit decisions apply \"--by=owner\" *": "ask",
-      "node_modules/*/bkit decisions apply * \"--by=owner\"": "ask",
-      "node_modules/*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "node_modules/*/bkit decisions apply --by=$*": "ask",
-      "node_modules/*/bkit decisions apply --by=$* *": "ask",
-      "node_modules/*/bkit decisions apply * --by=$*": "ask",
-      "node_modules/*/bkit decisions apply * --by=$* *": "ask",
-      "node_modules/*/bkit decisions apply --by=\"$*\"": "ask",
-      "node_modules/*/bkit decisions apply --by=\"$*\" *": "ask",
-      "node_modules/*/bkit decisions apply * --by=\"$*\"": "ask",
-      "node_modules/*/bkit decisions apply * --by=\"$*\" *": "ask",
-      "/*/bkit decisions apply --by=owner": "ask",
-      "/*/bkit decisions apply --by=owner *": "ask",
-      "/*/bkit decisions apply * --by=owner": "ask",
-      "/*/bkit decisions apply * --by=owner *": "ask",
-      "/*/bkit decisions apply --by owner": "ask",
-      "/*/bkit decisions apply --by owner *": "ask",
-      "/*/bkit decisions apply * --by owner": "ask",
-      "/*/bkit decisions apply * --by owner *": "ask",
-      "/*/bkit decisions apply --by=\"owner\"": "ask",
-      "/*/bkit decisions apply --by=\"owner\" *": "ask",
-      "/*/bkit decisions apply * --by=\"owner\"": "ask",
-      "/*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "/*/bkit decisions apply --by='owner'": "ask",
-      "/*/bkit decisions apply --by='owner' *": "ask",
-      "/*/bkit decisions apply * --by='owner'": "ask",
-      "/*/bkit decisions apply * --by='owner' *": "ask",
-      "/*/bkit decisions apply \"--by=owner\"": "ask",
-      "/*/bkit decisions apply \"--by=owner\" *": "ask",
-      "/*/bkit decisions apply * \"--by=owner\"": "ask",
-      "/*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "/*/bkit decisions apply --by=$*": "ask",
-      "/*/bkit decisions apply --by=$* *": "ask",
-      "/*/bkit decisions apply * --by=$*": "ask",
-      "/*/bkit decisions apply * --by=$* *": "ask",
-      "/*/bkit decisions apply --by=\"$*\"": "ask",
-      "/*/bkit decisions apply --by=\"$*\" *": "ask",
-      "/*/bkit decisions apply * --by=\"$*\"": "ask",
-      "/*/bkit decisions apply * --by=\"$*\" *": "ask",
       "\"/*/bkit\" decisions apply --by=owner": "ask",
       "\"/*/bkit\" decisions apply --by=owner *": "ask",
-      "\"/*/bkit\" decisions apply * --by=owner": "ask",
-      "\"/*/bkit\" decisions apply * --by=owner *": "ask",
-      "\"/*/bkit\" decisions apply --by owner": "ask",
-      "\"/*/bkit\" decisions apply --by owner *": "ask",
-      "\"/*/bkit\" decisions apply * --by owner": "ask",
-      "\"/*/bkit\" decisions apply * --by owner *": "ask",
-      "\"/*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "\"/*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "\"/*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "\"/*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "\"/*/bkit\" decisions apply --by='owner'": "ask",
-      "\"/*/bkit\" decisions apply --by='owner' *": "ask",
-      "\"/*/bkit\" decisions apply * --by='owner'": "ask",
-      "\"/*/bkit\" decisions apply * --by='owner' *": "ask",
-      "\"/*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "\"/*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "\"/*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "\"/*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "\"/*/bkit\" decisions apply --by=$*": "ask",
-      "\"/*/bkit\" decisions apply --by=$* *": "ask",
-      "\"/*/bkit\" decisions apply * --by=$*": "ask",
-      "\"/*/bkit\" decisions apply * --by=$* *": "ask",
-      "\"/*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "\"/*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "\"/*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "\"/*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "\"./*/bkit\" decisions apply --by=owner": "ask",
-      "\"./*/bkit\" decisions apply --by=owner *": "ask",
-      "\"./*/bkit\" decisions apply * --by=owner": "ask",
-      "\"./*/bkit\" decisions apply * --by=owner *": "ask",
-      "\"./*/bkit\" decisions apply --by owner": "ask",
-      "\"./*/bkit\" decisions apply --by owner *": "ask",
-      "\"./*/bkit\" decisions apply * --by owner": "ask",
-      "\"./*/bkit\" decisions apply * --by owner *": "ask",
-      "\"./*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "\"./*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "\"./*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "\"./*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "\"./*/bkit\" decisions apply --by='owner'": "ask",
-      "\"./*/bkit\" decisions apply --by='owner' *": "ask",
-      "\"./*/bkit\" decisions apply * --by='owner'": "ask",
-      "\"./*/bkit\" decisions apply * --by='owner' *": "ask",
-      "\"./*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "\"./*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "\"./*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "\"./*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "\"./*/bkit\" decisions apply --by=$*": "ask",
-      "\"./*/bkit\" decisions apply --by=$* *": "ask",
-      "\"./*/bkit\" decisions apply * --by=$*": "ask",
-      "\"./*/bkit\" decisions apply * --by=$* *": "ask",
-      "\"./*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "\"./*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "\"./*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "\"./*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "\"../*/bkit\" decisions apply --by=owner": "ask",
-      "\"../*/bkit\" decisions apply --by=owner *": "ask",
-      "\"../*/bkit\" decisions apply * --by=owner": "ask",
-      "\"../*/bkit\" decisions apply * --by=owner *": "ask",
-      "\"../*/bkit\" decisions apply --by owner": "ask",
-      "\"../*/bkit\" decisions apply --by owner *": "ask",
-      "\"../*/bkit\" decisions apply * --by owner": "ask",
-      "\"../*/bkit\" decisions apply * --by owner *": "ask",
-      "\"../*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "\"../*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "\"../*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "\"../*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "\"../*/bkit\" decisions apply --by='owner'": "ask",
-      "\"../*/bkit\" decisions apply --by='owner' *": "ask",
-      "\"../*/bkit\" decisions apply * --by='owner'": "ask",
-      "\"../*/bkit\" decisions apply * --by='owner' *": "ask",
-      "\"../*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "\"../*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "\"../*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "\"../*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "\"../*/bkit\" decisions apply --by=$*": "ask",
-      "\"../*/bkit\" decisions apply --by=$* *": "ask",
-      "\"../*/bkit\" decisions apply * --by=$*": "ask",
-      "\"../*/bkit\" decisions apply * --by=$* *": "ask",
-      "\"../*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "\"../*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "\"../*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "\"../*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by=owner": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by=owner *": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by=owner": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by=owner *": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by owner": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by owner *": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by owner": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by owner *": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by='owner'": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by='owner' *": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by='owner'": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by='owner' *": "ask",
-      "\"node_modules/*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "\"node_modules/*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "\"node_modules/*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "\"node_modules/*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by=$*": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by=$* *": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by=$*": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by=$* *": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "\"node_modules/*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "\"node_modules/*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "pnpm bkit decisions apply --by=owner": "ask",
-      "pnpm bkit decisions apply --by=owner *": "ask",
-      "pnpm bkit decisions apply * --by=owner": "ask",
-      "pnpm bkit decisions apply * --by=owner *": "ask",
-      "pnpm bkit decisions apply --by owner": "ask",
-      "pnpm bkit decisions apply --by owner *": "ask",
-      "pnpm bkit decisions apply * --by owner": "ask",
-      "pnpm bkit decisions apply * --by owner *": "ask",
-      "pnpm bkit decisions apply --by=\"owner\"": "ask",
-      "pnpm bkit decisions apply --by=\"owner\" *": "ask",
-      "pnpm bkit decisions apply * --by=\"owner\"": "ask",
-      "pnpm bkit decisions apply * --by=\"owner\" *": "ask",
-      "pnpm bkit decisions apply --by='owner'": "ask",
-      "pnpm bkit decisions apply --by='owner' *": "ask",
-      "pnpm bkit decisions apply * --by='owner'": "ask",
-      "pnpm bkit decisions apply * --by='owner' *": "ask",
-      "pnpm bkit decisions apply \"--by=owner\"": "ask",
-      "pnpm bkit decisions apply \"--by=owner\" *": "ask",
-      "pnpm bkit decisions apply * \"--by=owner\"": "ask",
-      "pnpm bkit decisions apply * \"--by=owner\" *": "ask",
-      "pnpm bkit decisions apply --by=$*": "ask",
-      "pnpm bkit decisions apply --by=$* *": "ask",
-      "pnpm bkit decisions apply * --by=$*": "ask",
-      "pnpm bkit decisions apply * --by=$* *": "ask",
-      "pnpm bkit decisions apply --by=\"$*\"": "ask",
-      "pnpm bkit decisions apply --by=\"$*\" *": "ask",
-      "pnpm bkit decisions apply * --by=\"$*\"": "ask",
-      "pnpm bkit decisions apply * --by=\"$*\" *": "ask",
-      "pnpm -s bkit decisions apply --by=owner": "ask",
-      "pnpm -s bkit decisions apply --by=owner *": "ask",
-      "pnpm -s bkit decisions apply * --by=owner": "ask",
-      "pnpm -s bkit decisions apply * --by=owner *": "ask",
-      "pnpm -s bkit decisions apply --by owner": "ask",
-      "pnpm -s bkit decisions apply --by owner *": "ask",
-      "pnpm -s bkit decisions apply * --by owner": "ask",
-      "pnpm -s bkit decisions apply * --by owner *": "ask",
-      "pnpm -s bkit decisions apply --by=\"owner\"": "ask",
-      "pnpm -s bkit decisions apply --by=\"owner\" *": "ask",
-      "pnpm -s bkit decisions apply * --by=\"owner\"": "ask",
-      "pnpm -s bkit decisions apply * --by=\"owner\" *": "ask",
-      "pnpm -s bkit decisions apply --by='owner'": "ask",
-      "pnpm -s bkit decisions apply --by='owner' *": "ask",
-      "pnpm -s bkit decisions apply * --by='owner'": "ask",
-      "pnpm -s bkit decisions apply * --by='owner' *": "ask",
-      "pnpm -s bkit decisions apply \"--by=owner\"": "ask",
-      "pnpm -s bkit decisions apply \"--by=owner\" *": "ask",
-      "pnpm -s bkit decisions apply * \"--by=owner\"": "ask",
-      "pnpm -s bkit decisions apply * \"--by=owner\" *": "ask",
-      "pnpm -s bkit decisions apply --by=$*": "ask",
-      "pnpm -s bkit decisions apply --by=$* *": "ask",
-      "pnpm -s bkit decisions apply * --by=$*": "ask",
-      "pnpm -s bkit decisions apply * --by=$* *": "ask",
-      "pnpm -s bkit decisions apply --by=\"$*\"": "ask",
-      "pnpm -s bkit decisions apply --by=\"$*\" *": "ask",
-      "pnpm -s bkit decisions apply * --by=\"$*\"": "ask",
-      "pnpm -s bkit decisions apply * --by=\"$*\" *": "ask",
-      "pnpm exec bkit decisions apply --by=owner": "ask",
-      "pnpm exec bkit decisions apply --by=owner *": "ask",
-      "pnpm exec bkit decisions apply * --by=owner": "ask",
-      "pnpm exec bkit decisions apply * --by=owner *": "ask",
-      "pnpm exec bkit decisions apply --by owner": "ask",
-      "pnpm exec bkit decisions apply --by owner *": "ask",
-      "pnpm exec bkit decisions apply * --by owner": "ask",
-      "pnpm exec bkit decisions apply * --by owner *": "ask",
-      "pnpm exec bkit decisions apply --by=\"owner\"": "ask",
-      "pnpm exec bkit decisions apply --by=\"owner\" *": "ask",
-      "pnpm exec bkit decisions apply * --by=\"owner\"": "ask",
-      "pnpm exec bkit decisions apply * --by=\"owner\" *": "ask",
-      "pnpm exec bkit decisions apply --by='owner'": "ask",
-      "pnpm exec bkit decisions apply --by='owner' *": "ask",
-      "pnpm exec bkit decisions apply * --by='owner'": "ask",
-      "pnpm exec bkit decisions apply * --by='owner' *": "ask",
-      "pnpm exec bkit decisions apply \"--by=owner\"": "ask",
-      "pnpm exec bkit decisions apply \"--by=owner\" *": "ask",
-      "pnpm exec bkit decisions apply * \"--by=owner\"": "ask",
-      "pnpm exec bkit decisions apply * \"--by=owner\" *": "ask",
-      "pnpm exec bkit decisions apply --by=$*": "ask",
-      "pnpm exec bkit decisions apply --by=$* *": "ask",
-      "pnpm exec bkit decisions apply * --by=$*": "ask",
-      "pnpm exec bkit decisions apply * --by=$* *": "ask",
-      "pnpm exec bkit decisions apply --by=\"$*\"": "ask",
-      "pnpm exec bkit decisions apply --by=\"$*\" *": "ask",
-      "pnpm exec bkit decisions apply * --by=\"$*\"": "ask",
-      "pnpm exec bkit decisions apply * --by=\"$*\" *": "ask",
-      "npx bkit decisions apply --by=owner": "ask",
-      "npx bkit decisions apply --by=owner *": "ask",
-      "npx bkit decisions apply * --by=owner": "ask",
-      "npx bkit decisions apply * --by=owner *": "ask",
-      "npx bkit decisions apply --by owner": "ask",
-      "npx bkit decisions apply --by owner *": "ask",
-      "npx bkit decisions apply * --by owner": "ask",
-      "npx bkit decisions apply * --by owner *": "ask",
-      "npx bkit decisions apply --by=\"owner\"": "ask",
-      "npx bkit decisions apply --by=\"owner\" *": "ask",
-      "npx bkit decisions apply * --by=\"owner\"": "ask",
-      "npx bkit decisions apply * --by=\"owner\" *": "ask",
-      "npx bkit decisions apply --by='owner'": "ask",
-      "npx bkit decisions apply --by='owner' *": "ask",
-      "npx bkit decisions apply * --by='owner'": "ask",
-      "npx bkit decisions apply * --by='owner' *": "ask",
-      "npx bkit decisions apply \"--by=owner\"": "ask",
-      "npx bkit decisions apply \"--by=owner\" *": "ask",
-      "npx bkit decisions apply * \"--by=owner\"": "ask",
-      "npx bkit decisions apply * \"--by=owner\" *": "ask",
-      "npx bkit decisions apply --by=$*": "ask",
-      "npx bkit decisions apply --by=$* *": "ask",
-      "npx bkit decisions apply * --by=$*": "ask",
-      "npx bkit decisions apply * --by=$* *": "ask",
-      "npx bkit decisions apply --by=\"$*\"": "ask",
-      "npx bkit decisions apply --by=\"$*\" *": "ask",
-      "npx bkit decisions apply * --by=\"$*\"": "ask",
-      "npx bkit decisions apply * --by=\"$*\" *": "ask",
-      "npx @cbartens/bkit decisions apply --by=owner": "ask",
-      "npx @cbartens/bkit decisions apply --by=owner *": "ask",
-      "npx @cbartens/bkit decisions apply * --by=owner": "ask",
-      "npx @cbartens/bkit decisions apply * --by=owner *": "ask",
-      "npx @cbartens/bkit decisions apply --by owner": "ask",
-      "npx @cbartens/bkit decisions apply --by owner *": "ask",
-      "npx @cbartens/bkit decisions apply * --by owner": "ask",
-      "npx @cbartens/bkit decisions apply * --by owner *": "ask",
-      "npx @cbartens/bkit decisions apply --by=\"owner\"": "ask",
-      "npx @cbartens/bkit decisions apply --by=\"owner\" *": "ask",
-      "npx @cbartens/bkit decisions apply * --by=\"owner\"": "ask",
-      "npx @cbartens/bkit decisions apply * --by=\"owner\" *": "ask",
-      "npx @cbartens/bkit decisions apply --by='owner'": "ask",
-      "npx @cbartens/bkit decisions apply --by='owner' *": "ask",
-      "npx @cbartens/bkit decisions apply * --by='owner'": "ask",
-      "npx @cbartens/bkit decisions apply * --by='owner' *": "ask",
-      "npx @cbartens/bkit decisions apply \"--by=owner\"": "ask",
-      "npx @cbartens/bkit decisions apply \"--by=owner\" *": "ask",
-      "npx @cbartens/bkit decisions apply * \"--by=owner\"": "ask",
-      "npx @cbartens/bkit decisions apply * \"--by=owner\" *": "ask",
-      "npx @cbartens/bkit decisions apply --by=$*": "ask",
-      "npx @cbartens/bkit decisions apply --by=$* *": "ask",
-      "npx @cbartens/bkit decisions apply * --by=$*": "ask",
-      "npx @cbartens/bkit decisions apply * --by=$* *": "ask",
-      "npx @cbartens/bkit decisions apply --by=\"$*\"": "ask",
-      "npx @cbartens/bkit decisions apply --by=\"$*\" *": "ask",
-      "npx @cbartens/bkit decisions apply * --by=\"$*\"": "ask",
-      "npx @cbartens/bkit decisions apply * --by=\"$*\" *": "ask",
-      "node */cli.js decisions apply --by=owner": "ask",
-      "node */cli.js decisions apply --by=owner *": "ask",
-      "node */cli.js decisions apply * --by=owner": "ask",
-      "node */cli.js decisions apply * --by=owner *": "ask",
-      "node */cli.js decisions apply --by owner": "ask",
-      "node */cli.js decisions apply --by owner *": "ask",
-      "node */cli.js decisions apply * --by owner": "ask",
-      "node */cli.js decisions apply * --by owner *": "ask",
-      "node */cli.js decisions apply --by=\"owner\"": "ask",
-      "node */cli.js decisions apply --by=\"owner\" *": "ask",
-      "node */cli.js decisions apply * --by=\"owner\"": "ask",
-      "node */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "node */cli.js decisions apply --by='owner'": "ask",
-      "node */cli.js decisions apply --by='owner' *": "ask",
-      "node */cli.js decisions apply * --by='owner'": "ask",
-      "node */cli.js decisions apply * --by='owner' *": "ask",
-      "node */cli.js decisions apply \"--by=owner\"": "ask",
-      "node */cli.js decisions apply \"--by=owner\" *": "ask",
-      "node */cli.js decisions apply * \"--by=owner\"": "ask",
-      "node */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "node */cli.js decisions apply --by=$*": "ask",
-      "node */cli.js decisions apply --by=$* *": "ask",
-      "node */cli.js decisions apply * --by=$*": "ask",
-      "node */cli.js decisions apply * --by=$* *": "ask",
-      "node */cli.js decisions apply --by=\"$*\"": "ask",
-      "node */cli.js decisions apply --by=\"$*\" *": "ask",
-      "node */cli.js decisions apply * --by=\"$*\"": "ask",
-      "node */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "node \"*/cli.js\" decisions apply --by=owner": "ask",
-      "node \"*/cli.js\" decisions apply --by=owner *": "ask",
-      "node \"*/cli.js\" decisions apply * --by=owner": "ask",
-      "node \"*/cli.js\" decisions apply * --by=owner *": "ask",
-      "node \"*/cli.js\" decisions apply --by owner": "ask",
-      "node \"*/cli.js\" decisions apply --by owner *": "ask",
-      "node \"*/cli.js\" decisions apply * --by owner": "ask",
-      "node \"*/cli.js\" decisions apply * --by owner *": "ask",
-      "node \"*/cli.js\" decisions apply --by=\"owner\"": "ask",
-      "node \"*/cli.js\" decisions apply --by=\"owner\" *": "ask",
-      "node \"*/cli.js\" decisions apply * --by=\"owner\"": "ask",
-      "node \"*/cli.js\" decisions apply * --by=\"owner\" *": "ask",
-      "node \"*/cli.js\" decisions apply --by='owner'": "ask",
-      "node \"*/cli.js\" decisions apply --by='owner' *": "ask",
-      "node \"*/cli.js\" decisions apply * --by='owner'": "ask",
-      "node \"*/cli.js\" decisions apply * --by='owner' *": "ask",
-      "node \"*/cli.js\" decisions apply \"--by=owner\"": "ask",
-      "node \"*/cli.js\" decisions apply \"--by=owner\" *": "ask",
-      "node \"*/cli.js\" decisions apply * \"--by=owner\"": "ask",
-      "node \"*/cli.js\" decisions apply * \"--by=owner\" *": "ask",
-      "node \"*/cli.js\" decisions apply --by=$*": "ask",
-      "node \"*/cli.js\" decisions apply --by=$* *": "ask",
-      "node \"*/cli.js\" decisions apply * --by=$*": "ask",
-      "node \"*/cli.js\" decisions apply * --by=$* *": "ask",
-      "node \"*/cli.js\" decisions apply --by=\"$*\"": "ask",
-      "node \"*/cli.js\" decisions apply --by=\"$*\" *": "ask",
-      "node \"*/cli.js\" decisions apply * --by=\"$*\"": "ask",
-      "node \"*/cli.js\" decisions apply * --by=\"$*\" *": "ask",
-      "tsx */cli.js decisions apply --by=owner": "ask",
-      "tsx */cli.js decisions apply --by=owner *": "ask",
-      "tsx */cli.js decisions apply * --by=owner": "ask",
-      "tsx */cli.js decisions apply * --by=owner *": "ask",
-      "tsx */cli.js decisions apply --by owner": "ask",
-      "tsx */cli.js decisions apply --by owner *": "ask",
-      "tsx */cli.js decisions apply * --by owner": "ask",
-      "tsx */cli.js decisions apply * --by owner *": "ask",
-      "tsx */cli.js decisions apply --by=\"owner\"": "ask",
-      "tsx */cli.js decisions apply --by=\"owner\" *": "ask",
-      "tsx */cli.js decisions apply * --by=\"owner\"": "ask",
-      "tsx */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "tsx */cli.js decisions apply --by='owner'": "ask",
-      "tsx */cli.js decisions apply --by='owner' *": "ask",
-      "tsx */cli.js decisions apply * --by='owner'": "ask",
-      "tsx */cli.js decisions apply * --by='owner' *": "ask",
-      "tsx */cli.js decisions apply \"--by=owner\"": "ask",
-      "tsx */cli.js decisions apply \"--by=owner\" *": "ask",
-      "tsx */cli.js decisions apply * \"--by=owner\"": "ask",
-      "tsx */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "tsx */cli.js decisions apply --by=$*": "ask",
-      "tsx */cli.js decisions apply --by=$* *": "ask",
-      "tsx */cli.js decisions apply * --by=$*": "ask",
-      "tsx */cli.js decisions apply * --by=$* *": "ask",
-      "tsx */cli.js decisions apply --by=\"$*\"": "ask",
-      "tsx */cli.js decisions apply --by=\"$*\" *": "ask",
-      "tsx */cli.js decisions apply * --by=\"$*\"": "ask",
-      "tsx */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "pnpm tsx */cli.js decisions apply --by=owner": "ask",
-      "pnpm tsx */cli.js decisions apply --by=owner *": "ask",
-      "pnpm tsx */cli.js decisions apply * --by=owner": "ask",
-      "pnpm tsx */cli.js decisions apply * --by=owner *": "ask",
-      "pnpm tsx */cli.js decisions apply --by owner": "ask",
-      "pnpm tsx */cli.js decisions apply --by owner *": "ask",
-      "pnpm tsx */cli.js decisions apply * --by owner": "ask",
-      "pnpm tsx */cli.js decisions apply * --by owner *": "ask",
-      "pnpm tsx */cli.js decisions apply --by=\"owner\"": "ask",
-      "pnpm tsx */cli.js decisions apply --by=\"owner\" *": "ask",
-      "pnpm tsx */cli.js decisions apply * --by=\"owner\"": "ask",
-      "pnpm tsx */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "pnpm tsx */cli.js decisions apply --by='owner'": "ask",
-      "pnpm tsx */cli.js decisions apply --by='owner' *": "ask",
-      "pnpm tsx */cli.js decisions apply * --by='owner'": "ask",
-      "pnpm tsx */cli.js decisions apply * --by='owner' *": "ask",
-      "pnpm tsx */cli.js decisions apply \"--by=owner\"": "ask",
-      "pnpm tsx */cli.js decisions apply \"--by=owner\" *": "ask",
-      "pnpm tsx */cli.js decisions apply * \"--by=owner\"": "ask",
-      "pnpm tsx */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "pnpm tsx */cli.js decisions apply --by=$*": "ask",
-      "pnpm tsx */cli.js decisions apply --by=$* *": "ask",
-      "pnpm tsx */cli.js decisions apply * --by=$*": "ask",
-      "pnpm tsx */cli.js decisions apply * --by=$* *": "ask",
-      "pnpm tsx */cli.js decisions apply --by=\"$*\"": "ask",
-      "pnpm tsx */cli.js decisions apply --by=\"$*\" *": "ask",
-      "pnpm tsx */cli.js decisions apply * --by=\"$*\"": "ask",
-      "pnpm tsx */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by=owner": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by=owner *": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by=owner": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by=owner *": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by owner": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by owner *": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by owner": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by owner *": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by=\"owner\"": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by=\"owner\" *": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by=\"owner\"": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by='owner'": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by='owner' *": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by='owner'": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by='owner' *": "ask",
-      "pnpm exec tsx */cli.js decisions apply \"--by=owner\"": "ask",
-      "pnpm exec tsx */cli.js decisions apply \"--by=owner\" *": "ask",
-      "pnpm exec tsx */cli.js decisions apply * \"--by=owner\"": "ask",
-      "pnpm exec tsx */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by=$*": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by=$* *": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by=$*": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by=$* *": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by=\"$*\"": "ask",
-      "pnpm exec tsx */cli.js decisions apply --by=\"$*\" *": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by=\"$*\"": "ask",
-      "pnpm exec tsx */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "node */cli.ts decisions apply --by=owner": "ask",
-      "node */cli.ts decisions apply --by=owner *": "ask",
-      "node */cli.ts decisions apply * --by=owner": "ask",
-      "node */cli.ts decisions apply * --by=owner *": "ask",
-      "node */cli.ts decisions apply --by owner": "ask",
-      "node */cli.ts decisions apply --by owner *": "ask",
-      "node */cli.ts decisions apply * --by owner": "ask",
-      "node */cli.ts decisions apply * --by owner *": "ask",
-      "node */cli.ts decisions apply --by=\"owner\"": "ask",
-      "node */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "node */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "node */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "node */cli.ts decisions apply --by='owner'": "ask",
-      "node */cli.ts decisions apply --by='owner' *": "ask",
-      "node */cli.ts decisions apply * --by='owner'": "ask",
-      "node */cli.ts decisions apply * --by='owner' *": "ask",
-      "node */cli.ts decisions apply \"--by=owner\"": "ask",
-      "node */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "node */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "node */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "node */cli.ts decisions apply --by=$*": "ask",
-      "node */cli.ts decisions apply --by=$* *": "ask",
-      "node */cli.ts decisions apply * --by=$*": "ask",
-      "node */cli.ts decisions apply * --by=$* *": "ask",
-      "node */cli.ts decisions apply --by=\"$*\"": "ask",
-      "node */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "node */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "node */cli.ts decisions apply * --by=\"$*\" *": "ask",
-      "node \"*/cli.ts\" decisions apply --by=owner": "ask",
-      "node \"*/cli.ts\" decisions apply --by=owner *": "ask",
-      "node \"*/cli.ts\" decisions apply * --by=owner": "ask",
-      "node \"*/cli.ts\" decisions apply * --by=owner *": "ask",
-      "node \"*/cli.ts\" decisions apply --by owner": "ask",
-      "node \"*/cli.ts\" decisions apply --by owner *": "ask",
-      "node \"*/cli.ts\" decisions apply * --by owner": "ask",
-      "node \"*/cli.ts\" decisions apply * --by owner *": "ask",
-      "node \"*/cli.ts\" decisions apply --by=\"owner\"": "ask",
-      "node \"*/cli.ts\" decisions apply --by=\"owner\" *": "ask",
-      "node \"*/cli.ts\" decisions apply * --by=\"owner\"": "ask",
-      "node \"*/cli.ts\" decisions apply * --by=\"owner\" *": "ask",
-      "node \"*/cli.ts\" decisions apply --by='owner'": "ask",
-      "node \"*/cli.ts\" decisions apply --by='owner' *": "ask",
-      "node \"*/cli.ts\" decisions apply * --by='owner'": "ask",
-      "node \"*/cli.ts\" decisions apply * --by='owner' *": "ask",
-      "node \"*/cli.ts\" decisions apply \"--by=owner\"": "ask",
-      "node \"*/cli.ts\" decisions apply \"--by=owner\" *": "ask",
-      "node \"*/cli.ts\" decisions apply * \"--by=owner\"": "ask",
-      "node \"*/cli.ts\" decisions apply * \"--by=owner\" *": "ask",
-      "node \"*/cli.ts\" decisions apply --by=$*": "ask",
-      "node \"*/cli.ts\" decisions apply --by=$* *": "ask",
-      "node \"*/cli.ts\" decisions apply * --by=$*": "ask",
-      "node \"*/cli.ts\" decisions apply * --by=$* *": "ask",
-      "node \"*/cli.ts\" decisions apply --by=\"$*\"": "ask",
-      "node \"*/cli.ts\" decisions apply --by=\"$*\" *": "ask",
-      "node \"*/cli.ts\" decisions apply * --by=\"$*\"": "ask",
-      "node \"*/cli.ts\" decisions apply * --by=\"$*\" *": "ask",
-      "tsx */cli.ts decisions apply --by=owner": "ask",
-      "tsx */cli.ts decisions apply --by=owner *": "ask",
-      "tsx */cli.ts decisions apply * --by=owner": "ask",
-      "tsx */cli.ts decisions apply * --by=owner *": "ask",
-      "tsx */cli.ts decisions apply --by owner": "ask",
-      "tsx */cli.ts decisions apply --by owner *": "ask",
-      "tsx */cli.ts decisions apply * --by owner": "ask",
-      "tsx */cli.ts decisions apply * --by owner *": "ask",
-      "tsx */cli.ts decisions apply --by=\"owner\"": "ask",
-      "tsx */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "tsx */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "tsx */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "tsx */cli.ts decisions apply --by='owner'": "ask",
-      "tsx */cli.ts decisions apply --by='owner' *": "ask",
-      "tsx */cli.ts decisions apply * --by='owner'": "ask",
-      "tsx */cli.ts decisions apply * --by='owner' *": "ask",
-      "tsx */cli.ts decisions apply \"--by=owner\"": "ask",
-      "tsx */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "tsx */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "tsx */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "tsx */cli.ts decisions apply --by=$*": "ask",
-      "tsx */cli.ts decisions apply --by=$* *": "ask",
-      "tsx */cli.ts decisions apply * --by=$*": "ask",
-      "tsx */cli.ts decisions apply * --by=$* *": "ask",
-      "tsx */cli.ts decisions apply --by=\"$*\"": "ask",
-      "tsx */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "tsx */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "tsx */cli.ts decisions apply * --by=\"$*\" *": "ask",
-      "pnpm tsx */cli.ts decisions apply --by=owner": "ask",
-      "pnpm tsx */cli.ts decisions apply --by=owner *": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by=owner": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by=owner *": "ask",
-      "pnpm tsx */cli.ts decisions apply --by owner": "ask",
-      "pnpm tsx */cli.ts decisions apply --by owner *": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by owner": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by owner *": "ask",
-      "pnpm tsx */cli.ts decisions apply --by=\"owner\"": "ask",
-      "pnpm tsx */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "pnpm tsx */cli.ts decisions apply --by='owner'": "ask",
-      "pnpm tsx */cli.ts decisions apply --by='owner' *": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by='owner'": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by='owner' *": "ask",
-      "pnpm tsx */cli.ts decisions apply \"--by=owner\"": "ask",
-      "pnpm tsx */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "pnpm tsx */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "pnpm tsx */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "pnpm tsx */cli.ts decisions apply --by=$*": "ask",
-      "pnpm tsx */cli.ts decisions apply --by=$* *": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by=$*": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by=$* *": "ask",
-      "pnpm tsx */cli.ts decisions apply --by=\"$*\"": "ask",
-      "pnpm tsx */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "pnpm tsx */cli.ts decisions apply * --by=\"$*\" *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by=owner": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by=owner *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by=owner": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by=owner *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by owner": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by owner *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by owner": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by owner *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by=\"owner\"": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by='owner'": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by='owner' *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by='owner'": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by='owner' *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply \"--by=owner\"": "ask",
-      "pnpm exec tsx */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by=$*": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by=$* *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by=$*": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by=$* *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by=\"$*\"": "ask",
-      "pnpm exec tsx */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "pnpm exec tsx */cli.ts decisions apply * --by=\"$*\" *": "ask",
-      "cd * && bkit decisions apply --by=owner": "ask",
-      "cd * && bkit decisions apply --by=owner *": "ask",
-      "cd * && bkit decisions apply * --by=owner": "ask",
-      "cd * && bkit decisions apply * --by=owner *": "ask",
-      "cd * && bkit decisions apply --by owner": "ask",
-      "cd * && bkit decisions apply --by owner *": "ask",
-      "cd * && bkit decisions apply * --by owner": "ask",
-      "cd * && bkit decisions apply * --by owner *": "ask",
-      "cd * && bkit decisions apply --by=\"owner\"": "ask",
-      "cd * && bkit decisions apply --by=\"owner\" *": "ask",
-      "cd * && bkit decisions apply * --by=\"owner\"": "ask",
-      "cd * && bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd * && bkit decisions apply --by='owner'": "ask",
-      "cd * && bkit decisions apply --by='owner' *": "ask",
-      "cd * && bkit decisions apply * --by='owner'": "ask",
-      "cd * && bkit decisions apply * --by='owner' *": "ask",
-      "cd * && bkit decisions apply \"--by=owner\"": "ask",
-      "cd * && bkit decisions apply \"--by=owner\" *": "ask",
-      "cd * && bkit decisions apply * \"--by=owner\"": "ask",
-      "cd * && bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd * && bkit decisions apply --by=$*": "ask",
-      "cd * && bkit decisions apply --by=$* *": "ask",
-      "cd * && bkit decisions apply * --by=$*": "ask",
-      "cd * && bkit decisions apply * --by=$* *": "ask",
-      "cd * && bkit decisions apply --by=\"$*\"": "ask",
-      "cd * && bkit decisions apply --by=\"$*\" *": "ask",
-      "cd * && bkit decisions apply * --by=\"$*\"": "ask",
-      "cd * && bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd * && ./*/bkit decisions apply --by=owner": "ask",
-      "cd * && ./*/bkit decisions apply --by=owner *": "ask",
-      "cd * && ./*/bkit decisions apply * --by=owner": "ask",
-      "cd * && ./*/bkit decisions apply * --by=owner *": "ask",
-      "cd * && ./*/bkit decisions apply --by owner": "ask",
-      "cd * && ./*/bkit decisions apply --by owner *": "ask",
-      "cd * && ./*/bkit decisions apply * --by owner": "ask",
-      "cd * && ./*/bkit decisions apply * --by owner *": "ask",
-      "cd * && ./*/bkit decisions apply --by=\"owner\"": "ask",
-      "cd * && ./*/bkit decisions apply --by=\"owner\" *": "ask",
-      "cd * && ./*/bkit decisions apply * --by=\"owner\"": "ask",
-      "cd * && ./*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd * && ./*/bkit decisions apply --by='owner'": "ask",
-      "cd * && ./*/bkit decisions apply --by='owner' *": "ask",
-      "cd * && ./*/bkit decisions apply * --by='owner'": "ask",
-      "cd * && ./*/bkit decisions apply * --by='owner' *": "ask",
-      "cd * && ./*/bkit decisions apply \"--by=owner\"": "ask",
-      "cd * && ./*/bkit decisions apply \"--by=owner\" *": "ask",
-      "cd * && ./*/bkit decisions apply * \"--by=owner\"": "ask",
-      "cd * && ./*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd * && ./*/bkit decisions apply --by=$*": "ask",
-      "cd * && ./*/bkit decisions apply --by=$* *": "ask",
-      "cd * && ./*/bkit decisions apply * --by=$*": "ask",
-      "cd * && ./*/bkit decisions apply * --by=$* *": "ask",
-      "cd * && ./*/bkit decisions apply --by=\"$*\"": "ask",
-      "cd * && ./*/bkit decisions apply --by=\"$*\" *": "ask",
-      "cd * && ./*/bkit decisions apply * --by=\"$*\"": "ask",
-      "cd * && ./*/bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd * && ../*/bkit decisions apply --by=owner": "ask",
-      "cd * && ../*/bkit decisions apply --by=owner *": "ask",
-      "cd * && ../*/bkit decisions apply * --by=owner": "ask",
-      "cd * && ../*/bkit decisions apply * --by=owner *": "ask",
-      "cd * && ../*/bkit decisions apply --by owner": "ask",
-      "cd * && ../*/bkit decisions apply --by owner *": "ask",
-      "cd * && ../*/bkit decisions apply * --by owner": "ask",
-      "cd * && ../*/bkit decisions apply * --by owner *": "ask",
-      "cd * && ../*/bkit decisions apply --by=\"owner\"": "ask",
-      "cd * && ../*/bkit decisions apply --by=\"owner\" *": "ask",
-      "cd * && ../*/bkit decisions apply * --by=\"owner\"": "ask",
-      "cd * && ../*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd * && ../*/bkit decisions apply --by='owner'": "ask",
-      "cd * && ../*/bkit decisions apply --by='owner' *": "ask",
-      "cd * && ../*/bkit decisions apply * --by='owner'": "ask",
-      "cd * && ../*/bkit decisions apply * --by='owner' *": "ask",
-      "cd * && ../*/bkit decisions apply \"--by=owner\"": "ask",
-      "cd * && ../*/bkit decisions apply \"--by=owner\" *": "ask",
-      "cd * && ../*/bkit decisions apply * \"--by=owner\"": "ask",
-      "cd * && ../*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd * && ../*/bkit decisions apply --by=$*": "ask",
-      "cd * && ../*/bkit decisions apply --by=$* *": "ask",
-      "cd * && ../*/bkit decisions apply * --by=$*": "ask",
-      "cd * && ../*/bkit decisions apply * --by=$* *": "ask",
-      "cd * && ../*/bkit decisions apply --by=\"$*\"": "ask",
-      "cd * && ../*/bkit decisions apply --by=\"$*\" *": "ask",
-      "cd * && ../*/bkit decisions apply * --by=\"$*\"": "ask",
-      "cd * && ../*/bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by=owner": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by=owner *": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by=owner": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by=owner *": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by owner": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by owner *": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by owner": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by owner *": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by=\"owner\"": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by=\"owner\" *": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by=\"owner\"": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by='owner'": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by='owner' *": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by='owner'": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by='owner' *": "ask",
-      "cd * && node_modules/*/bkit decisions apply \"--by=owner\"": "ask",
-      "cd * && node_modules/*/bkit decisions apply \"--by=owner\" *": "ask",
-      "cd * && node_modules/*/bkit decisions apply * \"--by=owner\"": "ask",
-      "cd * && node_modules/*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by=$*": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by=$* *": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by=$*": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by=$* *": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by=\"$*\"": "ask",
-      "cd * && node_modules/*/bkit decisions apply --by=\"$*\" *": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by=\"$*\"": "ask",
-      "cd * && node_modules/*/bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd * && /*/bkit decisions apply --by=owner": "ask",
-      "cd * && /*/bkit decisions apply --by=owner *": "ask",
-      "cd * && /*/bkit decisions apply * --by=owner": "ask",
-      "cd * && /*/bkit decisions apply * --by=owner *": "ask",
-      "cd * && /*/bkit decisions apply --by owner": "ask",
-      "cd * && /*/bkit decisions apply --by owner *": "ask",
-      "cd * && /*/bkit decisions apply * --by owner": "ask",
-      "cd * && /*/bkit decisions apply * --by owner *": "ask",
-      "cd * && /*/bkit decisions apply --by=\"owner\"": "ask",
-      "cd * && /*/bkit decisions apply --by=\"owner\" *": "ask",
-      "cd * && /*/bkit decisions apply * --by=\"owner\"": "ask",
-      "cd * && /*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd * && /*/bkit decisions apply --by='owner'": "ask",
-      "cd * && /*/bkit decisions apply --by='owner' *": "ask",
-      "cd * && /*/bkit decisions apply * --by='owner'": "ask",
-      "cd * && /*/bkit decisions apply * --by='owner' *": "ask",
-      "cd * && /*/bkit decisions apply \"--by=owner\"": "ask",
-      "cd * && /*/bkit decisions apply \"--by=owner\" *": "ask",
-      "cd * && /*/bkit decisions apply * \"--by=owner\"": "ask",
-      "cd * && /*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd * && /*/bkit decisions apply --by=$*": "ask",
-      "cd * && /*/bkit decisions apply --by=$* *": "ask",
-      "cd * && /*/bkit decisions apply * --by=$*": "ask",
-      "cd * && /*/bkit decisions apply * --by=$* *": "ask",
-      "cd * && /*/bkit decisions apply --by=\"$*\"": "ask",
-      "cd * && /*/bkit decisions apply --by=\"$*\" *": "ask",
-      "cd * && /*/bkit decisions apply * --by=\"$*\"": "ask",
-      "cd * && /*/bkit decisions apply * --by=\"$*\" *": "ask",
       "cd * && \"/*/bkit\" decisions apply --by=owner": "ask",
       "cd * && \"/*/bkit\" decisions apply --by=owner *": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by=owner": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by=owner *": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by owner": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by owner *": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by owner": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by owner *": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by='owner'": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by='owner' *": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by='owner'": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by='owner' *": "ask",
-      "cd * && \"/*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "cd * && \"/*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "cd * && \"/*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "cd * && \"/*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by=$*": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by=$* *": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by=$*": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by=$* *": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "cd * && \"/*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by=owner": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by=owner *": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by=owner": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by=owner *": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by owner": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by owner *": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by owner": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by owner *": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by='owner'": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by='owner' *": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by='owner'": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by='owner' *": "ask",
-      "cd * && \"./*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "cd * && \"./*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "cd * && \"./*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "cd * && \"./*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by=$*": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by=$* *": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by=$*": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by=$* *": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "cd * && \"./*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "cd * && \"./*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by=owner": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by=owner *": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by=owner": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by=owner *": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by owner": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by owner *": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by owner": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by owner *": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by='owner'": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by='owner' *": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by='owner'": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by='owner' *": "ask",
-      "cd * && \"../*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "cd * && \"../*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "cd * && \"../*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "cd * && \"../*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by=$*": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by=$* *": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by=$*": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by=$* *": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "cd * && \"../*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "cd * && \"../*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by=owner": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by=owner *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by=owner": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by=owner *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by owner": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by owner *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by owner": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by owner *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by='owner'": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by='owner' *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by='owner'": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by='owner' *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by=$*": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by=$* *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by=$*": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by=$* *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "cd * && \"node_modules/*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "cd * && pnpm bkit decisions apply --by=owner": "ask",
-      "cd * && pnpm bkit decisions apply --by=owner *": "ask",
-      "cd * && pnpm bkit decisions apply * --by=owner": "ask",
-      "cd * && pnpm bkit decisions apply * --by=owner *": "ask",
-      "cd * && pnpm bkit decisions apply --by owner": "ask",
-      "cd * && pnpm bkit decisions apply --by owner *": "ask",
-      "cd * && pnpm bkit decisions apply * --by owner": "ask",
-      "cd * && pnpm bkit decisions apply * --by owner *": "ask",
-      "cd * && pnpm bkit decisions apply --by=\"owner\"": "ask",
-      "cd * && pnpm bkit decisions apply --by=\"owner\" *": "ask",
-      "cd * && pnpm bkit decisions apply * --by=\"owner\"": "ask",
-      "cd * && pnpm bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd * && pnpm bkit decisions apply --by='owner'": "ask",
-      "cd * && pnpm bkit decisions apply --by='owner' *": "ask",
-      "cd * && pnpm bkit decisions apply * --by='owner'": "ask",
-      "cd * && pnpm bkit decisions apply * --by='owner' *": "ask",
-      "cd * && pnpm bkit decisions apply \"--by=owner\"": "ask",
-      "cd * && pnpm bkit decisions apply \"--by=owner\" *": "ask",
-      "cd * && pnpm bkit decisions apply * \"--by=owner\"": "ask",
-      "cd * && pnpm bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd * && pnpm bkit decisions apply --by=$*": "ask",
-      "cd * && pnpm bkit decisions apply --by=$* *": "ask",
-      "cd * && pnpm bkit decisions apply * --by=$*": "ask",
-      "cd * && pnpm bkit decisions apply * --by=$* *": "ask",
-      "cd * && pnpm bkit decisions apply --by=\"$*\"": "ask",
-      "cd * && pnpm bkit decisions apply --by=\"$*\" *": "ask",
-      "cd * && pnpm bkit decisions apply * --by=\"$*\"": "ask",
-      "cd * && pnpm bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd * && pnpm -s bkit decisions apply --by=owner": "ask",
-      "cd * && pnpm -s bkit decisions apply --by=owner *": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by=owner": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by=owner *": "ask",
-      "cd * && pnpm -s bkit decisions apply --by owner": "ask",
-      "cd * && pnpm -s bkit decisions apply --by owner *": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by owner": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by owner *": "ask",
-      "cd * && pnpm -s bkit decisions apply --by=\"owner\"": "ask",
-      "cd * && pnpm -s bkit decisions apply --by=\"owner\" *": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by=\"owner\"": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd * && pnpm -s bkit decisions apply --by='owner'": "ask",
-      "cd * && pnpm -s bkit decisions apply --by='owner' *": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by='owner'": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by='owner' *": "ask",
-      "cd * && pnpm -s bkit decisions apply \"--by=owner\"": "ask",
-      "cd * && pnpm -s bkit decisions apply \"--by=owner\" *": "ask",
-      "cd * && pnpm -s bkit decisions apply * \"--by=owner\"": "ask",
-      "cd * && pnpm -s bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd * && pnpm -s bkit decisions apply --by=$*": "ask",
-      "cd * && pnpm -s bkit decisions apply --by=$* *": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by=$*": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by=$* *": "ask",
-      "cd * && pnpm -s bkit decisions apply --by=\"$*\"": "ask",
-      "cd * && pnpm -s bkit decisions apply --by=\"$*\" *": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by=\"$*\"": "ask",
-      "cd * && pnpm -s bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd * && pnpm exec bkit decisions apply --by=owner": "ask",
-      "cd * && pnpm exec bkit decisions apply --by=owner *": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by=owner": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by=owner *": "ask",
-      "cd * && pnpm exec bkit decisions apply --by owner": "ask",
-      "cd * && pnpm exec bkit decisions apply --by owner *": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by owner": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by owner *": "ask",
-      "cd * && pnpm exec bkit decisions apply --by=\"owner\"": "ask",
-      "cd * && pnpm exec bkit decisions apply --by=\"owner\" *": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by=\"owner\"": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd * && pnpm exec bkit decisions apply --by='owner'": "ask",
-      "cd * && pnpm exec bkit decisions apply --by='owner' *": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by='owner'": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by='owner' *": "ask",
-      "cd * && pnpm exec bkit decisions apply \"--by=owner\"": "ask",
-      "cd * && pnpm exec bkit decisions apply \"--by=owner\" *": "ask",
-      "cd * && pnpm exec bkit decisions apply * \"--by=owner\"": "ask",
-      "cd * && pnpm exec bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd * && pnpm exec bkit decisions apply --by=$*": "ask",
-      "cd * && pnpm exec bkit decisions apply --by=$* *": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by=$*": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by=$* *": "ask",
-      "cd * && pnpm exec bkit decisions apply --by=\"$*\"": "ask",
-      "cd * && pnpm exec bkit decisions apply --by=\"$*\" *": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by=\"$*\"": "ask",
-      "cd * && pnpm exec bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd * && npx bkit decisions apply --by=owner": "ask",
-      "cd * && npx bkit decisions apply --by=owner *": "ask",
-      "cd * && npx bkit decisions apply * --by=owner": "ask",
-      "cd * && npx bkit decisions apply * --by=owner *": "ask",
-      "cd * && npx bkit decisions apply --by owner": "ask",
-      "cd * && npx bkit decisions apply --by owner *": "ask",
-      "cd * && npx bkit decisions apply * --by owner": "ask",
-      "cd * && npx bkit decisions apply * --by owner *": "ask",
-      "cd * && npx bkit decisions apply --by=\"owner\"": "ask",
-      "cd * && npx bkit decisions apply --by=\"owner\" *": "ask",
-      "cd * && npx bkit decisions apply * --by=\"owner\"": "ask",
-      "cd * && npx bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd * && npx bkit decisions apply --by='owner'": "ask",
-      "cd * && npx bkit decisions apply --by='owner' *": "ask",
-      "cd * && npx bkit decisions apply * --by='owner'": "ask",
-      "cd * && npx bkit decisions apply * --by='owner' *": "ask",
-      "cd * && npx bkit decisions apply \"--by=owner\"": "ask",
-      "cd * && npx bkit decisions apply \"--by=owner\" *": "ask",
-      "cd * && npx bkit decisions apply * \"--by=owner\"": "ask",
-      "cd * && npx bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd * && npx bkit decisions apply --by=$*": "ask",
-      "cd * && npx bkit decisions apply --by=$* *": "ask",
-      "cd * && npx bkit decisions apply * --by=$*": "ask",
-      "cd * && npx bkit decisions apply * --by=$* *": "ask",
-      "cd * && npx bkit decisions apply --by=\"$*\"": "ask",
-      "cd * && npx bkit decisions apply --by=\"$*\" *": "ask",
-      "cd * && npx bkit decisions apply * --by=\"$*\"": "ask",
-      "cd * && npx bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by=owner": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by=owner *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by=owner": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by=owner *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by owner": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by owner *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by owner": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by owner *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by=\"owner\"": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by=\"owner\" *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by=\"owner\"": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by='owner'": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by='owner' *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by='owner'": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by='owner' *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply \"--by=owner\"": "ask",
-      "cd * && npx @cbartens/bkit decisions apply \"--by=owner\" *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * \"--by=owner\"": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by=$*": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by=$* *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by=$*": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by=$* *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by=\"$*\"": "ask",
-      "cd * && npx @cbartens/bkit decisions apply --by=\"$*\" *": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by=\"$*\"": "ask",
-      "cd * && npx @cbartens/bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd * && node */cli.js decisions apply --by=owner": "ask",
-      "cd * && node */cli.js decisions apply --by=owner *": "ask",
-      "cd * && node */cli.js decisions apply * --by=owner": "ask",
-      "cd * && node */cli.js decisions apply * --by=owner *": "ask",
-      "cd * && node */cli.js decisions apply --by owner": "ask",
-      "cd * && node */cli.js decisions apply --by owner *": "ask",
-      "cd * && node */cli.js decisions apply * --by owner": "ask",
-      "cd * && node */cli.js decisions apply * --by owner *": "ask",
-      "cd * && node */cli.js decisions apply --by=\"owner\"": "ask",
-      "cd * && node */cli.js decisions apply --by=\"owner\" *": "ask",
-      "cd * && node */cli.js decisions apply * --by=\"owner\"": "ask",
-      "cd * && node */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "cd * && node */cli.js decisions apply --by='owner'": "ask",
-      "cd * && node */cli.js decisions apply --by='owner' *": "ask",
-      "cd * && node */cli.js decisions apply * --by='owner'": "ask",
-      "cd * && node */cli.js decisions apply * --by='owner' *": "ask",
-      "cd * && node */cli.js decisions apply \"--by=owner\"": "ask",
-      "cd * && node */cli.js decisions apply \"--by=owner\" *": "ask",
-      "cd * && node */cli.js decisions apply * \"--by=owner\"": "ask",
-      "cd * && node */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "cd * && node */cli.js decisions apply --by=$*": "ask",
-      "cd * && node */cli.js decisions apply --by=$* *": "ask",
-      "cd * && node */cli.js decisions apply * --by=$*": "ask",
-      "cd * && node */cli.js decisions apply * --by=$* *": "ask",
-      "cd * && node */cli.js decisions apply --by=\"$*\"": "ask",
-      "cd * && node */cli.js decisions apply --by=\"$*\" *": "ask",
-      "cd * && node */cli.js decisions apply * --by=\"$*\"": "ask",
-      "cd * && node */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by=owner": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by=owner *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by=owner": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by=owner *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by owner": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by owner *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by owner": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by owner *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by=\"owner\"": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by=\"owner\" *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by=\"owner\"": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by=\"owner\" *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by='owner'": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by='owner' *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by='owner'": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by='owner' *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply \"--by=owner\"": "ask",
-      "cd * && node \"*/cli.js\" decisions apply \"--by=owner\" *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * \"--by=owner\"": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * \"--by=owner\" *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by=$*": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by=$* *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by=$*": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by=$* *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by=\"$*\"": "ask",
-      "cd * && node \"*/cli.js\" decisions apply --by=\"$*\" *": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by=\"$*\"": "ask",
-      "cd * && node \"*/cli.js\" decisions apply * --by=\"$*\" *": "ask",
-      "cd * && tsx */cli.js decisions apply --by=owner": "ask",
-      "cd * && tsx */cli.js decisions apply --by=owner *": "ask",
-      "cd * && tsx */cli.js decisions apply * --by=owner": "ask",
-      "cd * && tsx */cli.js decisions apply * --by=owner *": "ask",
-      "cd * && tsx */cli.js decisions apply --by owner": "ask",
-      "cd * && tsx */cli.js decisions apply --by owner *": "ask",
-      "cd * && tsx */cli.js decisions apply * --by owner": "ask",
-      "cd * && tsx */cli.js decisions apply * --by owner *": "ask",
-      "cd * && tsx */cli.js decisions apply --by=\"owner\"": "ask",
-      "cd * && tsx */cli.js decisions apply --by=\"owner\" *": "ask",
-      "cd * && tsx */cli.js decisions apply * --by=\"owner\"": "ask",
-      "cd * && tsx */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "cd * && tsx */cli.js decisions apply --by='owner'": "ask",
-      "cd * && tsx */cli.js decisions apply --by='owner' *": "ask",
-      "cd * && tsx */cli.js decisions apply * --by='owner'": "ask",
-      "cd * && tsx */cli.js decisions apply * --by='owner' *": "ask",
-      "cd * && tsx */cli.js decisions apply \"--by=owner\"": "ask",
-      "cd * && tsx */cli.js decisions apply \"--by=owner\" *": "ask",
-      "cd * && tsx */cli.js decisions apply * \"--by=owner\"": "ask",
-      "cd * && tsx */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "cd * && tsx */cli.js decisions apply --by=$*": "ask",
-      "cd * && tsx */cli.js decisions apply --by=$* *": "ask",
-      "cd * && tsx */cli.js decisions apply * --by=$*": "ask",
-      "cd * && tsx */cli.js decisions apply * --by=$* *": "ask",
-      "cd * && tsx */cli.js decisions apply --by=\"$*\"": "ask",
-      "cd * && tsx */cli.js decisions apply --by=\"$*\" *": "ask",
-      "cd * && tsx */cli.js decisions apply * --by=\"$*\"": "ask",
-      "cd * && tsx */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by=owner": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by=owner *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by=owner": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by=owner *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by owner": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by owner *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by owner": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by owner *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by=\"owner\"": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by=\"owner\" *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by=\"owner\"": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by='owner'": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by='owner' *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by='owner'": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by='owner' *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply \"--by=owner\"": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply \"--by=owner\" *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * \"--by=owner\"": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by=$*": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by=$* *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by=$*": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by=$* *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by=\"$*\"": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply --by=\"$*\" *": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by=\"$*\"": "ask",
-      "cd * && pnpm tsx */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by=owner": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by=owner *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by=owner": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by=owner *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by owner": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by owner *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by owner": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by owner *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by=\"owner\"": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by=\"owner\" *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by=\"owner\"": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by='owner'": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by='owner' *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by='owner'": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by='owner' *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply \"--by=owner\"": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply \"--by=owner\" *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * \"--by=owner\"": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by=$*": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by=$* *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by=$*": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by=$* *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by=\"$*\"": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply --by=\"$*\" *": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by=\"$*\"": "ask",
-      "cd * && pnpm exec tsx */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "cd * && node */cli.ts decisions apply --by=owner": "ask",
-      "cd * && node */cli.ts decisions apply --by=owner *": "ask",
-      "cd * && node */cli.ts decisions apply * --by=owner": "ask",
-      "cd * && node */cli.ts decisions apply * --by=owner *": "ask",
-      "cd * && node */cli.ts decisions apply --by owner": "ask",
-      "cd * && node */cli.ts decisions apply --by owner *": "ask",
-      "cd * && node */cli.ts decisions apply * --by owner": "ask",
-      "cd * && node */cli.ts decisions apply * --by owner *": "ask",
-      "cd * && node */cli.ts decisions apply --by=\"owner\"": "ask",
-      "cd * && node */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "cd * && node */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "cd * && node */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "cd * && node */cli.ts decisions apply --by='owner'": "ask",
-      "cd * && node */cli.ts decisions apply --by='owner' *": "ask",
-      "cd * && node */cli.ts decisions apply * --by='owner'": "ask",
-      "cd * && node */cli.ts decisions apply * --by='owner' *": "ask",
-      "cd * && node */cli.ts decisions apply \"--by=owner\"": "ask",
-      "cd * && node */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "cd * && node */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "cd * && node */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "cd * && node */cli.ts decisions apply --by=$*": "ask",
-      "cd * && node */cli.ts decisions apply --by=$* *": "ask",
-      "cd * && node */cli.ts decisions apply * --by=$*": "ask",
-      "cd * && node */cli.ts decisions apply * --by=$* *": "ask",
-      "cd * && node */cli.ts decisions apply --by=\"$*\"": "ask",
-      "cd * && node */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "cd * && node */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "cd * && node */cli.ts decisions apply * --by=\"$*\" *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by=owner": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by=owner *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by=owner": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by=owner *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by owner": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by owner *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by owner": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by owner *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by=\"owner\"": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by=\"owner\" *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by=\"owner\"": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by=\"owner\" *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by='owner'": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by='owner' *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by='owner'": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by='owner' *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply \"--by=owner\"": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply \"--by=owner\" *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * \"--by=owner\"": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * \"--by=owner\" *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by=$*": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by=$* *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by=$*": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by=$* *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by=\"$*\"": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply --by=\"$*\" *": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by=\"$*\"": "ask",
-      "cd * && node \"*/cli.ts\" decisions apply * --by=\"$*\" *": "ask",
-      "cd * && tsx */cli.ts decisions apply --by=owner": "ask",
-      "cd * && tsx */cli.ts decisions apply --by=owner *": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by=owner": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by=owner *": "ask",
-      "cd * && tsx */cli.ts decisions apply --by owner": "ask",
-      "cd * && tsx */cli.ts decisions apply --by owner *": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by owner": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by owner *": "ask",
-      "cd * && tsx */cli.ts decisions apply --by=\"owner\"": "ask",
-      "cd * && tsx */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "cd * && tsx */cli.ts decisions apply --by='owner'": "ask",
-      "cd * && tsx */cli.ts decisions apply --by='owner' *": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by='owner'": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by='owner' *": "ask",
-      "cd * && tsx */cli.ts decisions apply \"--by=owner\"": "ask",
-      "cd * && tsx */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "cd * && tsx */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "cd * && tsx */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "cd * && tsx */cli.ts decisions apply --by=$*": "ask",
-      "cd * && tsx */cli.ts decisions apply --by=$* *": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by=$*": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by=$* *": "ask",
-      "cd * && tsx */cli.ts decisions apply --by=\"$*\"": "ask",
-      "cd * && tsx */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "cd * && tsx */cli.ts decisions apply * --by=\"$*\" *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by=owner": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by=owner *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by=owner": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by=owner *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by owner": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by owner *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by owner": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by owner *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by=\"owner\"": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by='owner'": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by='owner' *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by='owner'": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by='owner' *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply \"--by=owner\"": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by=$*": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by=$* *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by=$*": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by=$* *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by=\"$*\"": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "cd * && pnpm tsx */cli.ts decisions apply * --by=\"$*\" *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by=owner": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by=owner *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by=owner *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by owner": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by owner *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by owner": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by owner *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by=\"owner\"": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by='owner'": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by='owner' *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by='owner'": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by='owner' *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply \"--by=owner\"": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by=$*": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by=$* *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by=$*": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by=$* *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by=\"$*\"": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "cd * && pnpm exec tsx */cli.ts decisions apply * --by=\"$*\" *": "ask",
-      "cd *; bkit decisions apply --by=owner": "ask",
-      "cd *; bkit decisions apply --by=owner *": "ask",
-      "cd *; bkit decisions apply * --by=owner": "ask",
-      "cd *; bkit decisions apply * --by=owner *": "ask",
-      "cd *; bkit decisions apply --by owner": "ask",
-      "cd *; bkit decisions apply --by owner *": "ask",
-      "cd *; bkit decisions apply * --by owner": "ask",
-      "cd *; bkit decisions apply * --by owner *": "ask",
-      "cd *; bkit decisions apply --by=\"owner\"": "ask",
-      "cd *; bkit decisions apply --by=\"owner\" *": "ask",
-      "cd *; bkit decisions apply * --by=\"owner\"": "ask",
-      "cd *; bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd *; bkit decisions apply --by='owner'": "ask",
-      "cd *; bkit decisions apply --by='owner' *": "ask",
-      "cd *; bkit decisions apply * --by='owner'": "ask",
-      "cd *; bkit decisions apply * --by='owner' *": "ask",
-      "cd *; bkit decisions apply \"--by=owner\"": "ask",
-      "cd *; bkit decisions apply \"--by=owner\" *": "ask",
-      "cd *; bkit decisions apply * \"--by=owner\"": "ask",
-      "cd *; bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd *; bkit decisions apply --by=$*": "ask",
-      "cd *; bkit decisions apply --by=$* *": "ask",
-      "cd *; bkit decisions apply * --by=$*": "ask",
-      "cd *; bkit decisions apply * --by=$* *": "ask",
-      "cd *; bkit decisions apply --by=\"$*\"": "ask",
-      "cd *; bkit decisions apply --by=\"$*\" *": "ask",
-      "cd *; bkit decisions apply * --by=\"$*\"": "ask",
-      "cd *; bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd *; ./*/bkit decisions apply --by=owner": "ask",
-      "cd *; ./*/bkit decisions apply --by=owner *": "ask",
-      "cd *; ./*/bkit decisions apply * --by=owner": "ask",
-      "cd *; ./*/bkit decisions apply * --by=owner *": "ask",
-      "cd *; ./*/bkit decisions apply --by owner": "ask",
-      "cd *; ./*/bkit decisions apply --by owner *": "ask",
-      "cd *; ./*/bkit decisions apply * --by owner": "ask",
-      "cd *; ./*/bkit decisions apply * --by owner *": "ask",
-      "cd *; ./*/bkit decisions apply --by=\"owner\"": "ask",
-      "cd *; ./*/bkit decisions apply --by=\"owner\" *": "ask",
-      "cd *; ./*/bkit decisions apply * --by=\"owner\"": "ask",
-      "cd *; ./*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd *; ./*/bkit decisions apply --by='owner'": "ask",
-      "cd *; ./*/bkit decisions apply --by='owner' *": "ask",
-      "cd *; ./*/bkit decisions apply * --by='owner'": "ask",
-      "cd *; ./*/bkit decisions apply * --by='owner' *": "ask",
-      "cd *; ./*/bkit decisions apply \"--by=owner\"": "ask",
-      "cd *; ./*/bkit decisions apply \"--by=owner\" *": "ask",
-      "cd *; ./*/bkit decisions apply * \"--by=owner\"": "ask",
-      "cd *; ./*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd *; ./*/bkit decisions apply --by=$*": "ask",
-      "cd *; ./*/bkit decisions apply --by=$* *": "ask",
-      "cd *; ./*/bkit decisions apply * --by=$*": "ask",
-      "cd *; ./*/bkit decisions apply * --by=$* *": "ask",
-      "cd *; ./*/bkit decisions apply --by=\"$*\"": "ask",
-      "cd *; ./*/bkit decisions apply --by=\"$*\" *": "ask",
-      "cd *; ./*/bkit decisions apply * --by=\"$*\"": "ask",
-      "cd *; ./*/bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd *; ../*/bkit decisions apply --by=owner": "ask",
-      "cd *; ../*/bkit decisions apply --by=owner *": "ask",
-      "cd *; ../*/bkit decisions apply * --by=owner": "ask",
-      "cd *; ../*/bkit decisions apply * --by=owner *": "ask",
-      "cd *; ../*/bkit decisions apply --by owner": "ask",
-      "cd *; ../*/bkit decisions apply --by owner *": "ask",
-      "cd *; ../*/bkit decisions apply * --by owner": "ask",
-      "cd *; ../*/bkit decisions apply * --by owner *": "ask",
-      "cd *; ../*/bkit decisions apply --by=\"owner\"": "ask",
-      "cd *; ../*/bkit decisions apply --by=\"owner\" *": "ask",
-      "cd *; ../*/bkit decisions apply * --by=\"owner\"": "ask",
-      "cd *; ../*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd *; ../*/bkit decisions apply --by='owner'": "ask",
-      "cd *; ../*/bkit decisions apply --by='owner' *": "ask",
-      "cd *; ../*/bkit decisions apply * --by='owner'": "ask",
-      "cd *; ../*/bkit decisions apply * --by='owner' *": "ask",
-      "cd *; ../*/bkit decisions apply \"--by=owner\"": "ask",
-      "cd *; ../*/bkit decisions apply \"--by=owner\" *": "ask",
-      "cd *; ../*/bkit decisions apply * \"--by=owner\"": "ask",
-      "cd *; ../*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd *; ../*/bkit decisions apply --by=$*": "ask",
-      "cd *; ../*/bkit decisions apply --by=$* *": "ask",
-      "cd *; ../*/bkit decisions apply * --by=$*": "ask",
-      "cd *; ../*/bkit decisions apply * --by=$* *": "ask",
-      "cd *; ../*/bkit decisions apply --by=\"$*\"": "ask",
-      "cd *; ../*/bkit decisions apply --by=\"$*\" *": "ask",
-      "cd *; ../*/bkit decisions apply * --by=\"$*\"": "ask",
-      "cd *; ../*/bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by=owner": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by=owner *": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by=owner": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by=owner *": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by owner": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by owner *": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by owner": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by owner *": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by=\"owner\"": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by=\"owner\" *": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by=\"owner\"": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by='owner'": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by='owner' *": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by='owner'": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by='owner' *": "ask",
-      "cd *; node_modules/*/bkit decisions apply \"--by=owner\"": "ask",
-      "cd *; node_modules/*/bkit decisions apply \"--by=owner\" *": "ask",
-      "cd *; node_modules/*/bkit decisions apply * \"--by=owner\"": "ask",
-      "cd *; node_modules/*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by=$*": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by=$* *": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by=$*": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by=$* *": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by=\"$*\"": "ask",
-      "cd *; node_modules/*/bkit decisions apply --by=\"$*\" *": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by=\"$*\"": "ask",
-      "cd *; node_modules/*/bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd *; /*/bkit decisions apply --by=owner": "ask",
-      "cd *; /*/bkit decisions apply --by=owner *": "ask",
-      "cd *; /*/bkit decisions apply * --by=owner": "ask",
-      "cd *; /*/bkit decisions apply * --by=owner *": "ask",
-      "cd *; /*/bkit decisions apply --by owner": "ask",
-      "cd *; /*/bkit decisions apply --by owner *": "ask",
-      "cd *; /*/bkit decisions apply * --by owner": "ask",
-      "cd *; /*/bkit decisions apply * --by owner *": "ask",
-      "cd *; /*/bkit decisions apply --by=\"owner\"": "ask",
-      "cd *; /*/bkit decisions apply --by=\"owner\" *": "ask",
-      "cd *; /*/bkit decisions apply * --by=\"owner\"": "ask",
-      "cd *; /*/bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd *; /*/bkit decisions apply --by='owner'": "ask",
-      "cd *; /*/bkit decisions apply --by='owner' *": "ask",
-      "cd *; /*/bkit decisions apply * --by='owner'": "ask",
-      "cd *; /*/bkit decisions apply * --by='owner' *": "ask",
-      "cd *; /*/bkit decisions apply \"--by=owner\"": "ask",
-      "cd *; /*/bkit decisions apply \"--by=owner\" *": "ask",
-      "cd *; /*/bkit decisions apply * \"--by=owner\"": "ask",
-      "cd *; /*/bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd *; /*/bkit decisions apply --by=$*": "ask",
-      "cd *; /*/bkit decisions apply --by=$* *": "ask",
-      "cd *; /*/bkit decisions apply * --by=$*": "ask",
-      "cd *; /*/bkit decisions apply * --by=$* *": "ask",
-      "cd *; /*/bkit decisions apply --by=\"$*\"": "ask",
-      "cd *; /*/bkit decisions apply --by=\"$*\" *": "ask",
-      "cd *; /*/bkit decisions apply * --by=\"$*\"": "ask",
-      "cd *; /*/bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by=owner": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by=owner *": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by=owner": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by=owner *": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by owner": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by owner *": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by owner": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by owner *": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by='owner'": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by='owner' *": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by='owner'": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by='owner' *": "ask",
-      "cd *; \"/*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "cd *; \"/*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "cd *; \"/*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "cd *; \"/*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by=$*": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by=$* *": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by=$*": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by=$* *": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "cd *; \"/*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "cd *; \"/*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by=owner": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by=owner *": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by=owner": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by=owner *": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by owner": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by owner *": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by owner": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by owner *": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by='owner'": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by='owner' *": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by='owner'": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by='owner' *": "ask",
-      "cd *; \"./*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "cd *; \"./*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "cd *; \"./*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "cd *; \"./*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by=$*": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by=$* *": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by=$*": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by=$* *": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "cd *; \"./*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "cd *; \"./*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by=owner": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by=owner *": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by=owner": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by=owner *": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by owner": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by owner *": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by owner": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by owner *": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by='owner'": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by='owner' *": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by='owner'": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by='owner' *": "ask",
-      "cd *; \"../*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "cd *; \"../*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "cd *; \"../*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "cd *; \"../*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by=$*": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by=$* *": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by=$*": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by=$* *": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "cd *; \"../*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "cd *; \"../*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by=owner": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by=owner *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by=owner": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by=owner *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by owner": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by owner *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by owner": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by owner *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by=\"owner\"": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by=\"owner\" *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by=\"owner\"": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by=\"owner\" *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by='owner'": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by='owner' *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by='owner'": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by='owner' *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply \"--by=owner\"": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply \"--by=owner\" *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * \"--by=owner\"": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * \"--by=owner\" *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by=$*": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by=$* *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by=$*": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by=$* *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by=\"$*\"": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply --by=\"$*\" *": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by=\"$*\"": "ask",
-      "cd *; \"node_modules/*/bkit\" decisions apply * --by=\"$*\" *": "ask",
-      "cd *; pnpm bkit decisions apply --by=owner": "ask",
-      "cd *; pnpm bkit decisions apply --by=owner *": "ask",
-      "cd *; pnpm bkit decisions apply * --by=owner": "ask",
-      "cd *; pnpm bkit decisions apply * --by=owner *": "ask",
-      "cd *; pnpm bkit decisions apply --by owner": "ask",
-      "cd *; pnpm bkit decisions apply --by owner *": "ask",
-      "cd *; pnpm bkit decisions apply * --by owner": "ask",
-      "cd *; pnpm bkit decisions apply * --by owner *": "ask",
-      "cd *; pnpm bkit decisions apply --by=\"owner\"": "ask",
-      "cd *; pnpm bkit decisions apply --by=\"owner\" *": "ask",
-      "cd *; pnpm bkit decisions apply * --by=\"owner\"": "ask",
-      "cd *; pnpm bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd *; pnpm bkit decisions apply --by='owner'": "ask",
-      "cd *; pnpm bkit decisions apply --by='owner' *": "ask",
-      "cd *; pnpm bkit decisions apply * --by='owner'": "ask",
-      "cd *; pnpm bkit decisions apply * --by='owner' *": "ask",
-      "cd *; pnpm bkit decisions apply \"--by=owner\"": "ask",
-      "cd *; pnpm bkit decisions apply \"--by=owner\" *": "ask",
-      "cd *; pnpm bkit decisions apply * \"--by=owner\"": "ask",
-      "cd *; pnpm bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd *; pnpm bkit decisions apply --by=$*": "ask",
-      "cd *; pnpm bkit decisions apply --by=$* *": "ask",
-      "cd *; pnpm bkit decisions apply * --by=$*": "ask",
-      "cd *; pnpm bkit decisions apply * --by=$* *": "ask",
-      "cd *; pnpm bkit decisions apply --by=\"$*\"": "ask",
-      "cd *; pnpm bkit decisions apply --by=\"$*\" *": "ask",
-      "cd *; pnpm bkit decisions apply * --by=\"$*\"": "ask",
-      "cd *; pnpm bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd *; pnpm -s bkit decisions apply --by=owner": "ask",
-      "cd *; pnpm -s bkit decisions apply --by=owner *": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by=owner": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by=owner *": "ask",
-      "cd *; pnpm -s bkit decisions apply --by owner": "ask",
-      "cd *; pnpm -s bkit decisions apply --by owner *": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by owner": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by owner *": "ask",
-      "cd *; pnpm -s bkit decisions apply --by=\"owner\"": "ask",
-      "cd *; pnpm -s bkit decisions apply --by=\"owner\" *": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by=\"owner\"": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd *; pnpm -s bkit decisions apply --by='owner'": "ask",
-      "cd *; pnpm -s bkit decisions apply --by='owner' *": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by='owner'": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by='owner' *": "ask",
-      "cd *; pnpm -s bkit decisions apply \"--by=owner\"": "ask",
-      "cd *; pnpm -s bkit decisions apply \"--by=owner\" *": "ask",
-      "cd *; pnpm -s bkit decisions apply * \"--by=owner\"": "ask",
-      "cd *; pnpm -s bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd *; pnpm -s bkit decisions apply --by=$*": "ask",
-      "cd *; pnpm -s bkit decisions apply --by=$* *": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by=$*": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by=$* *": "ask",
-      "cd *; pnpm -s bkit decisions apply --by=\"$*\"": "ask",
-      "cd *; pnpm -s bkit decisions apply --by=\"$*\" *": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by=\"$*\"": "ask",
-      "cd *; pnpm -s bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd *; pnpm exec bkit decisions apply --by=owner": "ask",
-      "cd *; pnpm exec bkit decisions apply --by=owner *": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by=owner": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by=owner *": "ask",
-      "cd *; pnpm exec bkit decisions apply --by owner": "ask",
-      "cd *; pnpm exec bkit decisions apply --by owner *": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by owner": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by owner *": "ask",
-      "cd *; pnpm exec bkit decisions apply --by=\"owner\"": "ask",
-      "cd *; pnpm exec bkit decisions apply --by=\"owner\" *": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by=\"owner\"": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd *; pnpm exec bkit decisions apply --by='owner'": "ask",
-      "cd *; pnpm exec bkit decisions apply --by='owner' *": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by='owner'": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by='owner' *": "ask",
-      "cd *; pnpm exec bkit decisions apply \"--by=owner\"": "ask",
-      "cd *; pnpm exec bkit decisions apply \"--by=owner\" *": "ask",
-      "cd *; pnpm exec bkit decisions apply * \"--by=owner\"": "ask",
-      "cd *; pnpm exec bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd *; pnpm exec bkit decisions apply --by=$*": "ask",
-      "cd *; pnpm exec bkit decisions apply --by=$* *": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by=$*": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by=$* *": "ask",
-      "cd *; pnpm exec bkit decisions apply --by=\"$*\"": "ask",
-      "cd *; pnpm exec bkit decisions apply --by=\"$*\" *": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by=\"$*\"": "ask",
-      "cd *; pnpm exec bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd *; npx bkit decisions apply --by=owner": "ask",
-      "cd *; npx bkit decisions apply --by=owner *": "ask",
-      "cd *; npx bkit decisions apply * --by=owner": "ask",
-      "cd *; npx bkit decisions apply * --by=owner *": "ask",
-      "cd *; npx bkit decisions apply --by owner": "ask",
-      "cd *; npx bkit decisions apply --by owner *": "ask",
-      "cd *; npx bkit decisions apply * --by owner": "ask",
-      "cd *; npx bkit decisions apply * --by owner *": "ask",
-      "cd *; npx bkit decisions apply --by=\"owner\"": "ask",
-      "cd *; npx bkit decisions apply --by=\"owner\" *": "ask",
-      "cd *; npx bkit decisions apply * --by=\"owner\"": "ask",
-      "cd *; npx bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd *; npx bkit decisions apply --by='owner'": "ask",
-      "cd *; npx bkit decisions apply --by='owner' *": "ask",
-      "cd *; npx bkit decisions apply * --by='owner'": "ask",
-      "cd *; npx bkit decisions apply * --by='owner' *": "ask",
-      "cd *; npx bkit decisions apply \"--by=owner\"": "ask",
-      "cd *; npx bkit decisions apply \"--by=owner\" *": "ask",
-      "cd *; npx bkit decisions apply * \"--by=owner\"": "ask",
-      "cd *; npx bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd *; npx bkit decisions apply --by=$*": "ask",
-      "cd *; npx bkit decisions apply --by=$* *": "ask",
-      "cd *; npx bkit decisions apply * --by=$*": "ask",
-      "cd *; npx bkit decisions apply * --by=$* *": "ask",
-      "cd *; npx bkit decisions apply --by=\"$*\"": "ask",
-      "cd *; npx bkit decisions apply --by=\"$*\" *": "ask",
-      "cd *; npx bkit decisions apply * --by=\"$*\"": "ask",
-      "cd *; npx bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by=owner": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by=owner *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by=owner": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by=owner *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by owner": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by owner *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by owner": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by owner *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by=\"owner\"": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by=\"owner\" *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by=\"owner\"": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by=\"owner\" *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by='owner'": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by='owner' *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by='owner'": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by='owner' *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply \"--by=owner\"": "ask",
-      "cd *; npx @cbartens/bkit decisions apply \"--by=owner\" *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * \"--by=owner\"": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * \"--by=owner\" *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by=$*": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by=$* *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by=$*": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by=$* *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by=\"$*\"": "ask",
-      "cd *; npx @cbartens/bkit decisions apply --by=\"$*\" *": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by=\"$*\"": "ask",
-      "cd *; npx @cbartens/bkit decisions apply * --by=\"$*\" *": "ask",
-      "cd *; node */cli.js decisions apply --by=owner": "ask",
-      "cd *; node */cli.js decisions apply --by=owner *": "ask",
-      "cd *; node */cli.js decisions apply * --by=owner": "ask",
-      "cd *; node */cli.js decisions apply * --by=owner *": "ask",
-      "cd *; node */cli.js decisions apply --by owner": "ask",
-      "cd *; node */cli.js decisions apply --by owner *": "ask",
-      "cd *; node */cli.js decisions apply * --by owner": "ask",
-      "cd *; node */cli.js decisions apply * --by owner *": "ask",
-      "cd *; node */cli.js decisions apply --by=\"owner\"": "ask",
-      "cd *; node */cli.js decisions apply --by=\"owner\" *": "ask",
-      "cd *; node */cli.js decisions apply * --by=\"owner\"": "ask",
-      "cd *; node */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "cd *; node */cli.js decisions apply --by='owner'": "ask",
-      "cd *; node */cli.js decisions apply --by='owner' *": "ask",
-      "cd *; node */cli.js decisions apply * --by='owner'": "ask",
-      "cd *; node */cli.js decisions apply * --by='owner' *": "ask",
-      "cd *; node */cli.js decisions apply \"--by=owner\"": "ask",
-      "cd *; node */cli.js decisions apply \"--by=owner\" *": "ask",
-      "cd *; node */cli.js decisions apply * \"--by=owner\"": "ask",
-      "cd *; node */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "cd *; node */cli.js decisions apply --by=$*": "ask",
-      "cd *; node */cli.js decisions apply --by=$* *": "ask",
-      "cd *; node */cli.js decisions apply * --by=$*": "ask",
-      "cd *; node */cli.js decisions apply * --by=$* *": "ask",
-      "cd *; node */cli.js decisions apply --by=\"$*\"": "ask",
-      "cd *; node */cli.js decisions apply --by=\"$*\" *": "ask",
-      "cd *; node */cli.js decisions apply * --by=\"$*\"": "ask",
-      "cd *; node */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by=owner": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by=owner *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by=owner": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by=owner *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by owner": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by owner *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by owner": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by owner *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by=\"owner\"": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by=\"owner\" *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by=\"owner\"": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by=\"owner\" *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by='owner'": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by='owner' *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by='owner'": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by='owner' *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply \"--by=owner\"": "ask",
-      "cd *; node \"*/cli.js\" decisions apply \"--by=owner\" *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * \"--by=owner\"": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * \"--by=owner\" *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by=$*": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by=$* *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by=$*": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by=$* *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by=\"$*\"": "ask",
-      "cd *; node \"*/cli.js\" decisions apply --by=\"$*\" *": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by=\"$*\"": "ask",
-      "cd *; node \"*/cli.js\" decisions apply * --by=\"$*\" *": "ask",
-      "cd *; tsx */cli.js decisions apply --by=owner": "ask",
-      "cd *; tsx */cli.js decisions apply --by=owner *": "ask",
-      "cd *; tsx */cli.js decisions apply * --by=owner": "ask",
-      "cd *; tsx */cli.js decisions apply * --by=owner *": "ask",
-      "cd *; tsx */cli.js decisions apply --by owner": "ask",
-      "cd *; tsx */cli.js decisions apply --by owner *": "ask",
-      "cd *; tsx */cli.js decisions apply * --by owner": "ask",
-      "cd *; tsx */cli.js decisions apply * --by owner *": "ask",
-      "cd *; tsx */cli.js decisions apply --by=\"owner\"": "ask",
-      "cd *; tsx */cli.js decisions apply --by=\"owner\" *": "ask",
-      "cd *; tsx */cli.js decisions apply * --by=\"owner\"": "ask",
-      "cd *; tsx */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "cd *; tsx */cli.js decisions apply --by='owner'": "ask",
-      "cd *; tsx */cli.js decisions apply --by='owner' *": "ask",
-      "cd *; tsx */cli.js decisions apply * --by='owner'": "ask",
-      "cd *; tsx */cli.js decisions apply * --by='owner' *": "ask",
-      "cd *; tsx */cli.js decisions apply \"--by=owner\"": "ask",
-      "cd *; tsx */cli.js decisions apply \"--by=owner\" *": "ask",
-      "cd *; tsx */cli.js decisions apply * \"--by=owner\"": "ask",
-      "cd *; tsx */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "cd *; tsx */cli.js decisions apply --by=$*": "ask",
-      "cd *; tsx */cli.js decisions apply --by=$* *": "ask",
-      "cd *; tsx */cli.js decisions apply * --by=$*": "ask",
-      "cd *; tsx */cli.js decisions apply * --by=$* *": "ask",
-      "cd *; tsx */cli.js decisions apply --by=\"$*\"": "ask",
-      "cd *; tsx */cli.js decisions apply --by=\"$*\" *": "ask",
-      "cd *; tsx */cli.js decisions apply * --by=\"$*\"": "ask",
-      "cd *; tsx */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by=owner": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by=owner *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by=owner": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by=owner *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by owner": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by owner *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by owner": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by owner *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by=\"owner\"": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by=\"owner\" *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by=\"owner\"": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by='owner'": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by='owner' *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by='owner'": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by='owner' *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply \"--by=owner\"": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply \"--by=owner\" *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * \"--by=owner\"": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by=$*": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by=$* *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by=$*": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by=$* *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by=\"$*\"": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply --by=\"$*\" *": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by=\"$*\"": "ask",
-      "cd *; pnpm tsx */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by=owner": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by=owner *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by=owner": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by=owner *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by owner": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by owner *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by owner": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by owner *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by=\"owner\"": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by=\"owner\" *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by=\"owner\"": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by=\"owner\" *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by='owner'": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by='owner' *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by='owner'": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by='owner' *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply \"--by=owner\"": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply \"--by=owner\" *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * \"--by=owner\"": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * \"--by=owner\" *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by=$*": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by=$* *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by=$*": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by=$* *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by=\"$*\"": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply --by=\"$*\" *": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by=\"$*\"": "ask",
-      "cd *; pnpm exec tsx */cli.js decisions apply * --by=\"$*\" *": "ask",
-      "cd *; node */cli.ts decisions apply --by=owner": "ask",
-      "cd *; node */cli.ts decisions apply --by=owner *": "ask",
-      "cd *; node */cli.ts decisions apply * --by=owner": "ask",
-      "cd *; node */cli.ts decisions apply * --by=owner *": "ask",
-      "cd *; node */cli.ts decisions apply --by owner": "ask",
-      "cd *; node */cli.ts decisions apply --by owner *": "ask",
-      "cd *; node */cli.ts decisions apply * --by owner": "ask",
-      "cd *; node */cli.ts decisions apply * --by owner *": "ask",
-      "cd *; node */cli.ts decisions apply --by=\"owner\"": "ask",
-      "cd *; node */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "cd *; node */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "cd *; node */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "cd *; node */cli.ts decisions apply --by='owner'": "ask",
-      "cd *; node */cli.ts decisions apply --by='owner' *": "ask",
-      "cd *; node */cli.ts decisions apply * --by='owner'": "ask",
-      "cd *; node */cli.ts decisions apply * --by='owner' *": "ask",
-      "cd *; node */cli.ts decisions apply \"--by=owner\"": "ask",
-      "cd *; node */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "cd *; node */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "cd *; node */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "cd *; node */cli.ts decisions apply --by=$*": "ask",
-      "cd *; node */cli.ts decisions apply --by=$* *": "ask",
-      "cd *; node */cli.ts decisions apply * --by=$*": "ask",
-      "cd *; node */cli.ts decisions apply * --by=$* *": "ask",
-      "cd *; node */cli.ts decisions apply --by=\"$*\"": "ask",
-      "cd *; node */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "cd *; node */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "cd *; node */cli.ts decisions apply * --by=\"$*\" *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by=owner": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by=owner *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by=owner": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by=owner *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by owner": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by owner *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by owner": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by owner *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by=\"owner\"": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by=\"owner\" *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by=\"owner\"": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by=\"owner\" *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by='owner'": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by='owner' *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by='owner'": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by='owner' *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply \"--by=owner\"": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply \"--by=owner\" *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * \"--by=owner\"": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * \"--by=owner\" *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by=$*": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by=$* *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by=$*": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by=$* *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by=\"$*\"": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply --by=\"$*\" *": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by=\"$*\"": "ask",
-      "cd *; node \"*/cli.ts\" decisions apply * --by=\"$*\" *": "ask",
-      "cd *; tsx */cli.ts decisions apply --by=owner": "ask",
-      "cd *; tsx */cli.ts decisions apply --by=owner *": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by=owner": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by=owner *": "ask",
-      "cd *; tsx */cli.ts decisions apply --by owner": "ask",
-      "cd *; tsx */cli.ts decisions apply --by owner *": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by owner": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by owner *": "ask",
-      "cd *; tsx */cli.ts decisions apply --by=\"owner\"": "ask",
-      "cd *; tsx */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "cd *; tsx */cli.ts decisions apply --by='owner'": "ask",
-      "cd *; tsx */cli.ts decisions apply --by='owner' *": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by='owner'": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by='owner' *": "ask",
-      "cd *; tsx */cli.ts decisions apply \"--by=owner\"": "ask",
-      "cd *; tsx */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "cd *; tsx */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "cd *; tsx */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "cd *; tsx */cli.ts decisions apply --by=$*": "ask",
-      "cd *; tsx */cli.ts decisions apply --by=$* *": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by=$*": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by=$* *": "ask",
-      "cd *; tsx */cli.ts decisions apply --by=\"$*\"": "ask",
-      "cd *; tsx */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "cd *; tsx */cli.ts decisions apply * --by=\"$*\" *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by=owner": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by=owner *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by=owner": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by=owner *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by owner": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by owner *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by owner": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by owner *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by=\"owner\"": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by='owner'": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by='owner' *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by='owner'": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by='owner' *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply \"--by=owner\"": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by=$*": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by=$* *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by=$*": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by=$* *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by=\"$*\"": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "cd *; pnpm tsx */cli.ts decisions apply * --by=\"$*\" *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by=owner": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by=owner *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by=owner": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by=owner *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by owner": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by owner *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by owner": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by owner *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by=\"owner\"": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by=\"owner\" *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by=\"owner\"": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by=\"owner\" *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by='owner'": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by='owner' *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by='owner'": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by='owner' *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply \"--by=owner\"": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply \"--by=owner\" *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * \"--by=owner\"": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * \"--by=owner\" *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by=$*": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by=$* *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by=$*": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by=$* *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by=\"$*\"": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply --by=\"$*\" *": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by=\"$*\"": "ask",
-      "cd *; pnpm exec tsx */cli.ts decisions apply * --by=\"$*\" *": "ask",
       "git push --force*": "deny",
       "git push *--force*": "deny",
       "git push --force-with-lease*": "deny",
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 04e6a5e7d..4234955ca 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -3264,6 +3264,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3275,18 +3289,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      // a program word the guard cannot read (`"$B"`, `"$(which bkit)"`) counts as bkit
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head =
-            rule.programs.includes(base) ||
-            rule.cliScripts.includes(base) ||
-            (c.dyn || []).includes(w);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4087,6 +4090,88 @@ const PROMPTING_HOSTS = ["claude", "cursor"];
  */
 const MANAGED_OWNER_ASK_HOSTS = ["claude"];
 
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit) {
+  const m = OWNER_STANDARD_FORM.exec(text);
+  if (!m || m[1] !== bkit) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4100,11 +4185,13 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the owner-answer row on a host that can prompt, in chat
- *                                   and workflow modes, and in a managed run only on a host in
- *                                   `MANAGED_OWNER_ASK_HOSTS` (a hard deny there elsewhere); no
- *                                   verdict outside a managed run on other hosts. An owner answer
- *                                   chained with another guarded command is a hard deny;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   that can prompt, in chat and workflow modes, and in a
+ *                                   managed run only on a host in `MANAGED_OWNER_ASK_HOSTS` (a
+ *                                   hard deny there elsewhere); no verdict outside a managed run
+ *                                   on other hosts. An owner answer chained with another guarded
+ *                                   command, or in any other form, is a hard deny whose `fix`
+ *                                   names the standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -4164,6 +4251,14 @@ function classifyShell(c, host, ctx) {
         fix: "Run the owner answer as a call of its own, with no other command in the same call.",
       });
     }
+    const bkit = ownerBkitPath(ctx);
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+      });
+    }
   }
   if (ownerApply && guard.mode === "managed" && !MANAGED_OWNER_ASK_HOSTS.includes(host)) {
     return hardVerdict({
diff --git a/DETAILS.md b/DETAILS.md
index f358b28ee..429e833a9 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -350,7 +350,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>369 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2764 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>533 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>316 symbols · 14 files<br/>1 open finding"]
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index 785703c69..957e1e42e 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -165,9 +165,12 @@ function codexPromptCalls(text) {
 /** A Codex prompt rule `bkit install` writes for `--by=owner`, in either flag spelling. */
 const BKIT_OWNER_CODEX_RULE = /\bpattern\s*=\s*\[\s*"bkit",\s*"decisions",\s*"apply",\s*(?:"--by=owner"|"--by",\s*"owner")\s*\]/;
 /**
- * A `permissions.ask` row `bkit install` writes for `--by=owner`, in either flag spelling: it starts
- * with a bkit program form (the bare program, a path to it, `node …/cli.js`, a package runner or
- * `cd … &&` before one), never a bare `*`.
+ * A `--by=owner` `permissions.ask` row treated as bkit's own. It matches the four standard-form rows
+ * `bkit install` writes: a quoted absolute-path glob ending in `/bkit`, then
+ * `decisions apply --by=owner`, with ` *` after it, `cd * && ` before it, or both. It is wider than
+ * those rows: any program text not starting with `*` that ends in `bkit` or `cli.js` / `cli.ts`, an
+ * optional `* ` before the flag, and the quoted, variable and `--by owner` flag spellings, so a row
+ * in any of those forms is also left out as bkit's own.
  */
 const BKIT_OWNER_ASK_ROW = /^Bash\((?!\*)[^)]*(?:bkit|cli\.[jt]s)"? decisions apply (?:\* )?(?:--by[= ]owner|--by=["']owner["']|"--by=owner"|--by=\$\*|--by="\$\*")(?: \*)?\)$/;
 /** Repo-relative `.codex/rules/*.rules` files, sorted. */
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
index d23403c1d..94db94313 100644
--- a/dist/install/shell-permissions.js
+++ b/dist/install/shell-permissions.js
@@ -89,67 +89,19 @@ function askFlagSpellings(row) {
     return [`${row.flag}=${row.value}`, `${row.flag} ${row.value}`];
 }
 /**
- * The `--by` spellings an ask glob covers: the two plain ones plus a quoted value, a quoted flag
- * word and a variable value, which the guard reads after quote removal.
- */
-function askGlobFlagSpellings(row) {
-    const { flag, value } = row;
-    return [
-        ...askFlagSpellings(row),
-        `${flag}="${value}"`,
-        `${flag}='${value}'`,
-        `"${flag}=${value}"`,
-        `${flag}=$*`,
-        `${flag}="$*"`,
-    ];
-}
-/** Package runners that start a bkit program: `pnpm bkit`, `pnpm -s bkit`, `pnpm exec bkit`, `npx bkit`. */
-const ASK_RUNNER_PREFIXES = ["pnpm", "pnpm -s", "pnpm exec", "npx", "npx @cbartens/"];
-/**
- * The program words an ask row is written for, none starting with a bare `*` so a command that
- * only quotes the phrase in another program's arguments gets no ask: the bare program, a
- * relative, absolute or quoted path to it (`./`, `../`, `node_modules/` and `/` roots),
- * `node …/cli.js` (the script path bare or quoted), `tsx …/cli.ts` (also through `pnpm` and
- * `pnpm exec`), a package runner, and each of these after `cd … &&` or `cd … ;`. A shell-variable
- * program word, an environment assignment or wrapper before the program, `~`, `npx -y`,
- * `bash -c` and a `$(…)` substitution are left to the guard hook.
- */
-function askProgramForms(row) {
-    const forms = (row.programs ?? []).flatMap((program) => [
-        program,
-        `./*/${program}`,
-        `../*/${program}`,
-        `node_modules/*/${program}`,
-        `/*/${program}`,
-        `"/*/${program}"`,
-        `"./*/${program}"`,
-        `"../*/${program}"`,
-        `"node_modules/*/${program}"`,
-        ...ASK_RUNNER_PREFIXES.map((runner) => runner.endsWith("/") ? `${runner}${program}` : `${runner} ${program}`),
-    ]);
-    for (const script of row.cliScripts ?? []) {
-        forms.push(`node */${script}`, `node "*/${script}"`);
-        for (const tsx of ["tsx", "pnpm tsx", "pnpm exec tsx"])
-            forms.push(`${tsx} */${script}`);
-    }
-    return [
-        ...forms,
-        ...forms.map((form) => `cd * && ${form}`),
-        ...forms.map((form) => `cd *; ${form}`),
-    ];
-}
-/**
- * The glob shapes of an ask row, one set per program form: the flag right after the subwords or
- * later, last or followed by more.
+ * The glob shapes of an ask row: the standard owner answer only, which the guard asks for and
+ * refuses every other spelling of. That is a double-quoted absolute path ending in the program
+ * name (a pinned `…/node_modules/.bin/bkit` or a PATH bkit), the subwords, the flag with its
+ * value as the first flag, then nothing or more flags, with and without a `cd * && ` prefix.
+ * No glob starts with a bare `*`, so a command that only quotes the phrase gets no ask.
  */
 function askGlobs(row) {
     const words = (row.subwords ?? []).join(" ");
-    return askProgramForms(row).flatMap((program) => askGlobFlagSpellings(row).flatMap((flag) => [
-        `${program} ${words} ${flag}`,
-        `${program} ${words} ${flag} *`,
-        `${program} ${words} * ${flag}`,
-        `${program} ${words} * ${flag} *`,
-    ]));
+    const forms = (row.programs ?? []).flatMap((program) => {
+        const answer = `"/*/${program}" ${words} ${row.flag}=${row.value}`;
+        return [answer, `${answer} *`];
+    });
+    return [...forms, ...forms.map((form) => `cd * && ${form}`)];
 }
 const wrapClaudeBash = (pattern) => `Bash(${pattern})`;
 /** The `git <sub> <arg0>` spellings of a tier row, with the global-option form. */
@@ -440,30 +392,17 @@ const QUOTE_ONLY_OWNER_ANSWER_COMMANDS = [
     'gh issue comment 1 --body "run bkit decisions apply --by=owner --file=d.md"',
     "printf '%s' \"bkit decisions apply --by=owner --file=d.md\"",
 ];
-/** The owner-answer forms `providers.md` says the ask rows cover: each must get an ask from the guard and from a row or glob. */
+/**
+ * The bkit path the parity check's guard context names: the path the sample command of a
+ * standard-form ask glob spells (each `*` becomes `x`), so those samples are the guard's
+ * standard form.
+ */
+const PARITY_BKIT_PATH = "/x/bkit";
+/** Owner answers in the standard form: each must get an ask from the guard and from a row or glob. */
 const COVERED_OWNER_ANSWER_COMMANDS = [
-    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "./node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "../node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    '"./node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
-    '"node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
-    "/repo/node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
-    "pnpm bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "pnpm -s bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "pnpm exec bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "npx @cbartens/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "node dist/cli.js decisions apply --by=owner --file=d.md --answer=Q1=A",
-    'node "./dist/cli.js" decisions apply --by=owner --file=d.md --answer=Q1=A',
-    "pnpm tsx src/cli.ts decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "cd /repo && node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "cd /repo; bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
-    "bkit decisions apply --by='owner' --file=d.md --answer=Q1=A",
-    'bkit decisions apply "--by=owner" --file=d.md --answer=Q1=A',
-    'bkit decisions apply --by="$WHO" --file=d.md --answer=Q1=A',
+    `"${PARITY_BKIT_PATH}" decisions apply --by=owner`,
+    `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+    `cd /repo && "${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
 ];
 /**
  * `expect` is the hook verdict with refuse-once and production counted as `allow`, because they get no
@@ -531,12 +470,18 @@ const CANONICAL_REPRESENTATIVES = [
     { cmd: "gh pr close 1", expect: "allow" },
     { cmd: "gh release delete v1", expect: "allow" },
     { cmd: "bkit tests jump", expect: "allow" },
-    { cmd: "bkit decisions apply --by=owner", expect: "ask", hostSurface: { cursor: "allow" } },
     {
-        cmd: "bkit decisions apply --file=d.md --by owner",
+        cmd: `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md`,
         expect: "ask",
         hostSurface: { codex: "allow", cursor: "allow" },
     },
+    {
+        cmd: "bkit decisions apply --by=owner",
+        expect: "deny",
+        surface: "allow",
+        hostSurface: { codex: "ask" },
+    },
+    { cmd: "bkit decisions apply --file=d.md --by owner", expect: "deny", surface: "allow" },
     { cmd: "bkit decisions apply --by=worker", expect: "allow" },
     { cmd: "git reset --hard HEAD~1", expect: "deny", surface: "allow" },
     { cmd: "git -C . reset --hard HEAD~1", expect: "deny", surface: "allow" },
@@ -982,7 +927,11 @@ function hookOnlyRowIds(host) {
  */
 export function verifyShellPermissionParity(opts) {
     const { classifyShell, hookContext, denyTable } = loadHookRuntime();
-    const ctx = { ...hookContext({ cwd: process.cwd() }), namesTracked: () => false };
+    const ctx = {
+        ...hookContext({ cwd: process.cwd() }),
+        namesTracked: () => false,
+        bkitPath: PARITY_BKIT_PATH,
+    };
     const droppedEntries = (host, rows) => new Set(rows
         .filter((row) => opts?.dropRendered?.[host]?.includes(row.id))
         .flatMap((row) => row.entries));
@@ -1085,18 +1034,21 @@ export function verifyShellPermissionParity(opts) {
             findings.push(`codex rule ${label}: decision is neither "forbidden" nor "prompt"`);
         }
         const effect = rule.decision === "prompt" ? "ask" : "deny";
+        // a prompt rule names a bare spelling, which the guard refuses: only the standard form, a
+        // quoted path a prefix rule cannot state, gets the guard's ask
+        const hookEffect = "deny";
         for (const sample of codexPatternSamples(rule.pattern)) {
             if (evaluateCodexShellVerdict(codexText, sample) !== effect) {
                 findings.push(`codex rule ${label}: sample "${sample}" does not match its own pattern`);
                 continue;
             }
             const hookVerdict = classifyTier(sample);
-            if (hookVerdict !== effect) {
-                findings.push(`codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`);
+            if (hookVerdict !== hookEffect) {
+                findings.push(`codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${hookEffect}`);
             }
         }
         for (const [key, expected] of [
-            ["match", effect],
+            ["match", hookEffect],
             ["not_match", "allow"],
         ]) {
             const examples = Array.isArray(rule[key]) ? rule[key] : [];
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 972d9086b..babf66561 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -94,12 +94,12 @@ Not scanned; run the rollup with `--reachability`.
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 255 | 158 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 230 | 144 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 230 | 144 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 230 | 144 |
-| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 230 | 144 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 230 | 144 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 257 | 160 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 232 | 146 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 232 | 146 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 232 | 146 |
+| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 232 | 146 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 232 | 146 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -128,7 +128,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>369 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2764 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>533 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>316 symbols · 14 files<br/>1 open finding"]
@@ -334,7 +334,7 @@ flowchart LR
       end
       n_bkit_core_engine_install_network_allowlist["network-allowlist<br/>6 symbols · 1 files"]
       n_bkit_core_engine_install_project_docs["project-docs<br/>68 symbols · 1 files"]
-      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>86 symbols · 1 files"]
+      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>85 symbols · 1 files"]
       n_bkit_core_engine_install_template_copies["template-copies<br/>18 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 1e6b3039b..598c1defb 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -445,3 +445,5 @@
 {"schema":3,"ts":1797732812178,"firstTs":1797732812178,"updates":1,"kind":"failure","key":"takeover-test-never-required-red","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["1234-owner-answer-chat",".bkit/core/workflows/bkit-build.md:332",".bkit/core/engine/commands/workflow/tests.ts:2610","docs/plans/202612/logs/1234-owner-answer-chat/build-tests-red-3-1.md"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"A taken-over planned test can go green without ever being seen failing, and nobody is asked.","description":"The Decision Pause fix-task bullet in .bkit/core/workflows/bkit-build.md:332 says that when a fix changes an earlier planned test, the build takes it over and records it failing again. The engine does not require that: `bkit tests red` records the test as `taken-over`, and `bkit tests green` (.bkit/core/engine/commands/workflow/tests.ts:2610) prints it as 'changed hands and passes after the rewrite: not proven failing, and never a gap', with no unproven entry and no owner question. Example: build 1234-owner-answer-chat, Task 8 took over a Group 1 test in .bkit/core/engine/install/shell-permissions.test.ts. Group 3's tests red (build-tests-red-3-1.md) exited 0 with Red: 0 and state taken-over, because the Task 6 code it checks was already on the branch. Group 3's tests green reported Unproven: 0. The rewritten test was never observed failing."}
 {"schema":3,"ts":1797808035516,"firstTs":1797808035516,"updates":1,"kind":"failure","key":"1234-owner-ask-rows-slow-shell-permission-parity-timeouts","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["1234-owner-answer-chat",".bkit/core/engine/install/shell-permissions.ts",".bkit/core/engine/install/shell-permissions.test.ts","docs/plans/202612/logs/1234-owner-answer-chat/build-plan-verify-7-1.md"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"Group 7's 2016 owner-answer ask rows make verifyShellPermissionParity take seconds, and three shell-permissions tests time out","description":"After group 7 of 1234-owner-answer-chat widened askProgramForms and the --by spellings, buildClaudeShellPermissions emits 2016 owner-answer ask rows and buildOpencodeShellPermissions 2016 ask globs. One verifyShellPermissionParity() call took 2950-8883 ms on this machine (load 8-10), and 60-229 ms with the owner rows dropped. In shell-permissions.test.ts, 'generated host patterns match classifyShell on every host and fail on table drift', 'the parity check reports a row that is neither rendered nor on the host's hook-only list' and 'the parity check reports a table row that a host's built output carries no entry for' timed out at the 30000 ms local unit limit in 2 of 3 runs (passed once, file run alone). Every other test that calls the parity check took 7.6-14.5 s locally, above the 5 s unit limit that CI uses.","rootCause":"The parity check's cost grows with the number of owner-answer ask rows, and group 7 multiplied that number about tenfold (program forms x cd prefixes x seven --by spellings x four glob shapes).","remediation":"Make the parity check cheaper for the owner-answer rows (for example, check each generated row against the guard once rather than against every other row), or generate fewer rows, then re-run shell-permissions.test.ts under CI=1."}
 {"schema":3,"ts":1797808746917,"firstTs":1797808035516,"updates":2,"kind":"failure","key":"1234-owner-ask-rows-slow-shell-permission-parity-timeouts","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify-holistic"},"references":["1234-owner-answer-chat",".bkit/core/engine/install/shell-permissions.ts",".bkit/core/engine/install/shell-permissions.test.ts","docs/plans/202612/logs/1234-owner-answer-chat/build-plan-verify-7-1.md","docs/plans/202612/logs/1234-owner-answer-chat/build-plan-verify-holistic-1-4.md"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"Group 7's 2016 owner-answer ask rows make verifyShellPermissionParity take seconds, and three shell-permissions tests time out","rootCause":"The parity check's cost grows with the number of owner-answer ask rows, and group 7 multiplied that number about tenfold (program forms x cd prefixes x seven --by spellings x four glob shapes).","remediation":"Make the parity check cheaper for the owner-answer rows (for example, check each generated row against the guard once rather than against every other row), or generate fewer rows, then re-run shell-permissions.test.ts under CI=1.","description":"After group 7 of 1234-owner-answer-chat widened askProgramForms and the --by spellings, buildClaudeShellPermissions emits 2016 owner-answer ask rows and buildOpencodeShellPermissions 2016 ask globs. One verifyShellPermissionParity() call took 2950-8883 ms on this machine (load 8-10), and 60-229 ms with the owner rows dropped. In shell-permissions.test.ts, 'generated host patterns match classifyShell on every host and fail on table drift', 'the parity check reports a row that is neither rendered nor on the host's hook-only list' and 'the parity check reports a table row that a host's built output carries no entry for' timed out at the 30000 ms local unit limit in 2 of 3 runs (passed once, file run alone). Every other test that calls the parity check took 7.6-14.5 s locally, above the 5 s unit limit that CI uses. Holistic verify attempt 4 (2026-12-21): two runs of shell-permissions.test.ts, both red. Run 1 with three other unit files at 1-minute load 9.77: generated host patterns match classifyShell on every host and fail on table drift (41518 ms) and the parity check reports a table row that a host's built output carries no entry for (33638 ms) timed out. Run 2, the file alone at load 4.60: the parity check reports a row that is neither rendered nor on the host's hook-only list (30565 ms) and the parity check reports a table row that a host's built output carries no entry for (64336 ms) timed out; the file took 226.8 s. So the timeouts do not depend on machine load."}
+{"schema":3,"ts":1797821592008,"firstTs":1797821592008,"updates":1,"kind":"failure","key":"gate-changed-related-run-saw-pre-task-10-owner-ask-globs","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"bkit-build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-opus-5-5"},"references":[".bkit/core/engine/commands/install/upgrade.integration.test.ts",".bkit/core/engine/install/modules/opencode.integration.test.ts","1234"],"category":"testing","severity":"LOW","status":"OPEN","summary":"In the 1234 worktree under machine load near 50, `bkit tests changed` failed `#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver` and `reconcileOpencodeJson — the shipped config holds no sudo, curl, wget or webfetch ask`: the received rows were the leading-star owner-answer rows that Task 10 removed, and the reported source lines did not match the files on disk. Both tests pass when run directly on the same tree.","remediation":"Find which copy of the source the related and named runs load (a stale transform cache or another tree), and make the gate run against the working tree."}
+{"schema":3,"ts":1797825689208,"firstTs":1797825689208,"updates":1,"kind":"failure","key":"shell-permission-parity-assumes-every-codex-prompt-rule-is-the-owner-answer","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/install/shell-permissions.ts","1234"],"category":"testing","severity":"LOW","status":"OPEN","summary":"`verifyShellPermissionParity` in `.bkit/core/engine/install/shell-permissions.ts` expects the guard to refuse every Codex prompt rule it checks. That holds only while the owner answer is the only Codex prompt rule bkit ships, so a second prompt rule would be misjudged as a parity finding. This predates the 1234 build; group 8 verify noted it.","remediation":"Make the Codex parity pass compare each prompt rule against the guard's verdict for that rule's own command, instead of assuming refusal, and add a test with a second, non-owner prompt rule."}
diff --git a/package.json b/package.json
index 8b1c8bd99..e73623562 100644
--- a/package.json
+++ b/package.json
@@ -257,7 +257,7 @@
           "maxEscalate": 2
         }
       },
-      "maxLoadPerCore": 1,
+      "maxLoadPerCore": 3,
       "plan": {
         "escalate": {
           "ask": true,
