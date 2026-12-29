diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 8d7aaad4c..d52efff9d 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -320,10 +320,10 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe

<!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
 | Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE` (no `ask` rows); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: OpenCode 2.6.5's `read` tool reads it with no refusal; Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
-| Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 also holds a `webfetch` to an allowlisted host once |
+| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
+| Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
-| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 shows the new-file checklist under `tmp/` and does not hold a write outside the repo; the outside-repo hold also refuses the host's own plan files, `~/.claude/plans/*.md` on Claude Code and the `/swarm` coordinator's `plan.json` on Antigravity App |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 derives the project root, so `tmp/` gets no checklist and a write outside the repo is held once; the outside-repo hold also refuses the host's own plan files, `~/.claude/plans/*.md` on Claude Code and the `/swarm` coordinator's `plan.json` on Antigravity App |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory; Antigravity delivers it by refusing the repeat read once (§ ReadGuard) |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero, once Cursor loads `.cursor/hooks.json`.
@@ -427,7 +427,7 @@ The session-start nudge, on all five hosts (Claude, Codex, Antigravity, Cursor,
 
 - Claude: `SessionStart` fires again with `source: "compact"`. The hook sends `BKIT_RULES_COMPACT_ADVISORY` in place of the startup sentence: the earlier read is gone, read the file again before the next action. Every other `source` gets the startup sentence.
 - Codex: `SessionStart` fires with `source: "compact"`. `bkit-rules.cjs` emits `RULES_COMPACT_ADVISORY` under `hookEventName: "SessionStart"` and marks the session advised so `PreToolUse` stays silent.
-- OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x fires `ctx.event.subscribe("session.compaction.ended", …)` in `setup(ctx)`. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call. On OpenCode 2.6.5 no advisory follows `/compact`.
+- OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x, including 2.6.5, delivers `session.compaction.ended` (`ev.data.sessionID`) on the stream that `ctx.event.subscribe({ types: ["session.compaction.ended"] })` returns in `setup(ctx)`; `bkit-rules.js` reads that stream in the background. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call.
 - Cursor, Antigravity: neither host exposes a verified native post-compaction context-injection route. Cursor `preCompact` fires before the summary and `sessionStart` is not verified to re-fire after compaction, and Antigravity exposes no compaction hook (§ ReadGuard). No advisory follows `/compact` or a resumed session on Grok Build 2.0.25 (`agent -c`), Antigravity CLI 1.6.1 (`--continue`) or Antigravity App 2.41.3.
 
 **Codex registration:** `SessionStart` plus two single-value `PreToolUse` groups (`apply_patch`, `Bash`), the shape every shipped Codex matcher uses. Alternation is unverified on that host, where a matcher that never fires still installs and exits 0 silently. Project-local hooks load only once the `.codex/` layer is trusted (§ Supported hosts).
diff --git a/.bkit/core/.opencode/plugin/bkit-gateguard.js b/.bkit/core/.opencode/plugin/bkit-gateguard.js
index fe6dc0340..1bccad9a3 100644
--- a/.bkit/core/.opencode/plugin/bkit-gateguard.js
+++ b/.bkit/core/.opencode/plugin/bkit-gateguard.js
@@ -51,11 +51,22 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
+import { fileURLToPath } from "node:url";
 import * as crypto from "node:crypto";
 import { createRequire } from "node:module";
 
 const require = createRequire(import.meta.url);
 
+// The repository this plugin file sits in, when it is installed at `<root>/.opencode/plugin/`;
+// undefined for any other location. A detached OpenCode server's own `process.cwd()` is not
+// the repository, so this is the root when no directory arrives with the call.
+const PLUGIN_PROJECT_ROOT = (() => {
+  const dir = path.dirname(fileURLToPath(import.meta.url));
+  return path.basename(dir) === "plugin" && path.basename(path.dirname(dir)) === ".opencode"
+    ? path.resolve(dir, "..", "..")
+    : undefined;
+})();
+
 // opencode edit-like tool names, lowercase in opencode's plugin API.
 // The terminal tool (`shell` in v2, `bash` before v2) is NOT in this list.
 const EDIT_TOOLS = new Set(["write", "edit", "patch", "apply_patch"]);
@@ -79,13 +90,15 @@ const GATEGUARD_PROCESS_PERSISTS = true;
 // returns the advisory to emit or null. Never touches opencode's client, stderr,
 // or the throw path — the driver below owns all three, so it can fold in its own
 // checks without bkit's block needing to change.
-function bkitGateguard(toolName, filePath, sessionId, isNewOverride) {
+function bkitGateguard(toolName, filePath, sessionId, isNewOverride, cwd) {
   if (!EDIT_TOOLS.has(toolName)) return null;
   // A write to a not-yet-existing path is a NEW file and gets the reuse checklist.
   const isNewFile =
     isNewOverride ??
-    (toolName === "write" && typeof filePath === "string" && !fs.existsSync(filePath));
-  return firstTouchAdvice(filePath, sessionId, isNewFile);
+    (toolName === "write" &&
+      typeof filePath === "string" &&
+      !fs.existsSync(path.resolve(cwd ?? process.cwd(), filePath)));
+  return firstTouchAdvice(filePath, sessionId, isNewFile, cwd);
 }
 
 // bkit:end
@@ -155,9 +168,9 @@ function isDenyThrow(err) {
 }
 
 /** Throws the edit-tier refusal for the first target that has one (a live file, a ledger, a workflow file or a path outside the repository). */
-function refuseEditTier(targets, sessionID) {
+function refuseEditTier(targets, sessionID, root) {
   for (const { file } of targets) {
-    const gate = editTierGate(file, sessionID, undefined, undefined, "opencode");
+    const gate = editTierGate(file, sessionID, undefined, root, "opencode");
     if (!gate) continue;
     const refusal = new Error(gate.reason);
     refusal.bkitEditTier = true;
@@ -171,10 +184,10 @@ function refuseEditTier(targets, sessionID) {
 // Bounded: a call that never reaches after (a deny-mode throw) is dropped on overflow.
 const NEW_FILE_BY_CALL = new Map();
 
-function snapshotNewFile(callID, tool, filePath) {
+function snapshotNewFile(callID, tool, filePath, root) {
   if (callID === undefined || tool !== "write" || typeof filePath !== "string") return;
   if (NEW_FILE_BY_CALL.size > 256) NEW_FILE_BY_CALL.clear();
-  NEW_FILE_BY_CALL.set(callID, !fs.existsSync(filePath));
+  NEW_FILE_BY_CALL.set(callID, !fs.existsSync(path.resolve(root ?? process.cwd(), filePath)));
 }
 
 function takeNewFile(callID) {
@@ -190,11 +203,11 @@ function takeNewFile(callID) {
  * A multi-file patch checks every target (each is marked warned) and throws once with
  * all their checklists, so the retry is not blocked again file by file.
  */
-function denyFirstTouch(tool, targets, sessionID) {
+function denyFirstTouch(tool, targets, sessionID, root) {
   if (process.env.BKIT_GATEGUARD !== "deny") return;
   const contexts = [];
   for (const { file, isNew } of targets) {
-    const result = bkitGateguard(tool, file, sessionID, isNew);
+    const result = bkitGateguard(tool, file, sessionID, isNew, root);
     if (result && result.mode === "deny") contexts.push(result.context);
   }
   if (contexts.length > 0) throw new Error(contexts.join("\n\n"));
@@ -206,7 +219,7 @@ function denyFirstTouch(tool, targets, sessionID) {
  * the pre-write snapshot (see NEW_FILE_BY_CALL), not the post-write filesystem; a patch
  * target carries its own new-file flag from its `*** Add File:` header.
  */
-function advisoryFor(tool, targets, sessionID, isNewFile) {
+function advisoryFor(tool, targets, sessionID, isNewFile, root) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off" || mode === "deny") return null;
   if (!EDIT_TOOLS.has(tool)) return null;
@@ -215,7 +228,7 @@ function advisoryFor(tool, targets, sessionID, isNewFile) {
   const blocks = [];
   const seen = new Set();
   for (const target of targets) {
-    const prepared = prepareAdvice(target.file, sessionID, target.isNew ?? isNewFile);
+    const prepared = prepareAdvice(target.file, sessionID, target.isNew ?? isNewFile, root);
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     blocks.push(prepared);
@@ -224,15 +237,27 @@ function advisoryFor(tool, targets, sessionID, isNewFile) {
   return delivered ? delivered.context : null;
 }
 
+// The directory OpenCode gave the plugin at load: `ctx.directory` (v2) or `input.directory` (v1).
+let rememberedDirectory;
+
+/** The project root for one call: the event's directory, the remembered one, else the plugin's own repository. */
+function projectRoot(eventDirectory) {
+  for (const d of [eventDirectory, rememberedDirectory]) {
+    if (typeof d === "string" && d) return path.resolve(d);
+  }
+  return PLUGIN_PROJECT_ROOT;
+}
+
 /** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
 async function bkitGateGuardBeforeV1(hookInput, output) {
   try {
     const { tool, sessionID, callID } = hookInput ?? {};
     if (!EDIT_TOOLS.has(tool)) return;
     const targets = gateGuardTargets(tool, output?.args);
-    snapshotNewFile(callID, tool, targets[0]?.file);
-    refuseEditTier(targets, sessionID);
-    denyFirstTouch(tool, targets, sessionID);
+    const root = projectRoot(hookInput?.directory);
+    snapshotNewFile(callID, tool, targets[0]?.file, root);
+    refuseEditTier(targets, sessionID, root);
+    denyFirstTouch(tool, targets, sessionID, root);
   } catch (err) {
     if (isDenyThrow(err)) throw err;
   }
@@ -250,6 +275,7 @@ async function bkitGateGuardAfterV1(hookInput, output) {
       gateGuardTargets(tool, args ?? output.args),
       sessionID,
       isNewFile,
+      projectRoot(hookInput?.directory),
     );
     if (!context) return;
     const existing = typeof output.output === "string" ? output.output : "";
@@ -265,9 +291,10 @@ async function bkitGateGuardBeforeV2(event) {
     const tool = event?.tool;
     if (!EDIT_TOOLS.has(tool)) return;
     const targets = gateGuardTargets(tool, event?.input);
-    snapshotNewFile(event?.id, tool, targets[0]?.file);
-    refuseEditTier(targets, event?.sessionID);
-    denyFirstTouch(tool, targets, event?.sessionID);
+    const root = projectRoot(event?.directory);
+    snapshotNewFile(event?.id, tool, targets[0]?.file, root);
+    refuseEditTier(targets, event?.sessionID, root);
+    denyFirstTouch(tool, targets, event?.sessionID, root);
   } catch (err) {
     if (isDenyThrow(err)) throw err;
   }
@@ -285,6 +312,7 @@ async function bkitGateGuardAfterV2(event) {
       gateGuardTargets(tool, event?.input),
       event?.sessionID,
       isNewFile,
+      projectRoot(event?.directory),
     );
     if (!context) return;
     const content = Array.isArray(event.result.content) ? event.result.content : [];
@@ -297,10 +325,12 @@ async function bkitGateGuardAfterV2(event) {
 const bkitGateGuardPlugin = {
   id: "bkit-gateguard",
   async setup(ctx) {
+    rememberedDirectory = ctx?.directory ?? ctx?.location?.directory;
     await ctx.tool.hook("execute.before", bkitGateGuardBeforeV2);
     await ctx.tool.hook("execute.after", bkitGateGuardAfterV2);
   },
-  async server() {
+  async server(input) {
+    rememberedDirectory = input?.directory;
     return {
       "tool.execute.before": bkitGateGuardBeforeV1,
       "tool.execute.after": bkitGateGuardAfterV1,
diff --git a/.bkit/core/.opencode/plugin/bkit-guardrails.js b/.bkit/core/.opencode/plugin/bkit-guardrails.js
index 3c55ebe43..109589aad 100644
--- a/.bkit/core/.opencode/plugin/bkit-guardrails.js
+++ b/.bkit/core/.opencode/plugin/bkit-guardrails.js
@@ -28,10 +28,21 @@ import * as fs from "node:fs";
 import { createRequire } from "node:module";
 import * as os from "node:os";
 import * as path from "node:path";
+import { fileURLToPath } from "node:url";
 import * as crypto from "node:crypto";
 
 const require = createRequire(import.meta.url);
 
+// The repository this plugin file sits in, when it is installed at `<root>/.opencode/plugin/`;
+// undefined for any other location. A detached OpenCode server's own `process.cwd()` is not
+// the repository, so this is the root when no directory arrives with the call.
+const PLUGIN_PROJECT_ROOT = (() => {
+  const dir = path.dirname(fileURLToPath(import.meta.url));
+  return path.basename(dir) === "plugin" && path.basename(path.dirname(dir)) === ".opencode"
+    ? path.resolve(dir, "..", "..")
+    : undefined;
+})();
+
 // opencode terminal tool names: `shell` in v2, `bash` before v2.
 const SHELL_TOOLS = new Set(["shell", "bash"]);
 
@@ -66,20 +77,20 @@ if (typeof lexShell !== "function") {
 }
 
 /** The refusal text for a `read` of a private-key file (every time) or an env file (once), else null. */
-function guardRead(input, sessionID) {
-  const v = classifyRead(input.filePath);
+function guardRead(input, sessionID, root) {
+  const v = classifyRead(input.path ?? input.filePath ?? input.file_path);
   if (!v) return null;
   const read = readVerdict(v, "opencode", {
-    hookCtx: hookContext({}),
+    hookCtx: hookContext({ cwd: root }),
     session: sessionID,
   });
   return read.allow ? null : read.reason;
 }
 
 /** The refusal text for the first `webfetch` of a host off the network allowlist, else null. */
-function guardFetch(input, sessionID) {
+function guardFetch(input, sessionID, root) {
   const url = String(input.url || "");
-  const ctx = withGuardContext(hookContext({}));
+  const ctx = withGuardContext(hookContext({ cwd: root }));
   const cmds = [{ program: "curl", words: ["curl", url] }];
   if (curlWgetHostAllowed(cmds, ctx.dirs)) return null;
   const v = {
@@ -97,12 +108,12 @@ function guardFetch(input, sessionID) {
   const held = holdOrRetry(
     "guardrails",
     sessionID,
-    JSON.stringify([process.cwd(), command]),
+    JSON.stringify([root, command]),
     advice.text,
     {
       host: "opencode",
       session: sessionID,
-      cwd: process.cwd(),
+      cwd: root,
       fid: ctx.guard.fid,
       rule: v.id,
       command,
@@ -117,18 +128,20 @@ function guardFetch(input, sessionID) {
  * for a command `classifyShell` blocks or holds once (a shell edit included), a `read` or
  * `webfetch` it refuses, or null when allowed.
  */
-function bkitGuardrails(toolName, args, sessionID) {
+function bkitGuardrails(toolName, args, sessionID, projectRoot) {
   const input = args && typeof args === "object" ? args : null;
   if (!input) return null;
-  if (toolName === "read") return guardRead(input, sessionID);
-  if (toolName === "webfetch") return guardFetch(input, sessionID);
+  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
+  const given = typeof projectRoot === "string" && projectRoot ? projectRoot : undefined;
+  const root = path.resolve(workdir ?? given ?? PLUGIN_PROJECT_ROOT ?? process.cwd());
+  if (toolName === "read") return guardRead(input, sessionID, root);
+  if (toolName === "webfetch") return guardFetch(input, sessionID, root);
   if (!SHELL_TOOLS.has(toolName)) return null;
   const cmd = shellCommandText(input.command);
   if (typeof cmd !== "string") return null;
   const c = cmd.trim();
   if (!c) return null;
-  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
-  const ctx = withGuardContext(hookContext({ cwd: workdir }));
+  const ctx = withGuardContext(hookContext({ cwd: root }));
   const v = classifyShell(c, "opencode", ctx);
   if (!v) return null;
   const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
@@ -138,7 +151,7 @@ function bkitGuardrails(toolName, args, sessionID) {
     reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
   });
   if (v.tier === "deny") return advice.text;
-  const dir = workdir ? path.resolve(workdir) : process.cwd();
+  const dir = root;
   if (v.tier === "edit") {
     const sent = adviseOnceDelivery("guardrails", sessionID, JSON.stringify([dir, c]), advice.text);
     if (!sent.delivered) return null;
@@ -183,15 +196,18 @@ function isDenyThrow(err) {
 }
 
 /** Throws the refusal for a denied or held command; returns for every other command. */
-function refuseDenied(tool, args, sessionID) {
-  const reason = bkitGuardrails(tool, args, sessionID);
+function refuseDenied(tool, args, sessionID, projectRoot) {
+  const reason = bkitGuardrails(tool, args, sessionID, projectRoot);
   if (reason) throw new BkitGuardrailsDeny(reason);
 }
 
+// The directory OpenCode gave the plugin at load: `ctx.directory` (v2) or `input.directory` (v1).
+let rememberedDirectory;
+
 /** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
 async function bkitGuardrailsBeforeV1(hookInput, output) {
   try {
-    refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID);
+    refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID, rememberedDirectory);
   } catch (err) {
     if (isDenyThrow(err)) throw err;
   }
@@ -200,7 +216,12 @@ async function bkitGuardrailsBeforeV1(hookInput, output) {
 /** OpenCode 2.0 before hook: one event, tool args on `event.input`. */
 async function bkitGuardrailsBeforeV2(event) {
   try {
-    refuseDenied(event?.tool, event?.input, event?.sessionID);
+    refuseDenied(
+      event?.tool,
+      event?.input,
+      event?.sessionID,
+      event?.directory ?? rememberedDirectory,
+    );
   } catch (err) {
     if (isDenyThrow(err)) throw err;
   }
@@ -209,9 +230,11 @@ async function bkitGuardrailsBeforeV2(event) {
 const bkitGuardrailsPlugin = {
   id: "bkit-guardrails",
   async setup(ctx) {
+    rememberedDirectory = ctx?.directory ?? ctx?.location?.directory;
     await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2);
   },
-  async server() {
+  async server(input) {
+    rememberedDirectory = input?.directory;
     return { "tool.execute.before": bkitGuardrailsBeforeV1 };
   },
 };
diff --git a/.bkit/core/.opencode/plugin/bkit-rules.js b/.bkit/core/.opencode/plugin/bkit-rules.js
index 46f7d1c65..028c742d1 100644
--- a/.bkit/core/.opencode/plugin/bkit-rules.js
+++ b/.bkit/core/.opencode/plugin/bkit-rules.js
@@ -42,7 +42,7 @@ const RULES_HOST = "opencode";
 // ---------------------------------------------------------------------------
 // Driver — the one export shape OpenCode 1.x and 2.0 both load (same as
 // `bkit-gateguard.js` and `bkit-readguard.js`): 2.0 calls `setup(ctx)` and registers
-// `execute.after` plus `ctx.event.subscribe("session.compaction.ended", ...)`; 1.18.29+
+// `execute.after` plus a `ctx.event.subscribe({ types: ["session.compaction.ended"] })` stream; 1.18.29+
 // calls `server()` and uses `"tool.execute.after"` plus `event` (`session.compacted`).
 // The file deliberately imports NOTHING from `@opencode/plugin`: that package only exists
 // on 2.0, and importing it would break the module load on 1.x.
@@ -90,19 +90,30 @@ async function bkitRulesAfterV2(event) {
   }
 }
 
+/** OpenCode 2.6.5 event stream: re-arm on each `session.compaction.ended` (`ev.data.sessionID`). */
+async function readCompactionStream(stream) {
+  try {
+    for await (const ev of stream) {
+      try {
+        if (ev?.type === "session.compaction.ended") rearmRulesCompactAdvice(ev?.data?.sessionID);
+      } catch {
+        // fail-open: one bad event does not end the loop
+      }
+    }
+  } catch {
+    // fail-open: a broken stream leaves the startup advisory working
+  }
+}
+
 const bkitRulesPlugin = {
   id: "bkit-rules",
   async setup(ctx) {
     await ctx.tool.hook("execute.after", bkitRulesAfterV2);
     try {
       if (typeof ctx?.event?.subscribe === "function") {
-        await ctx.event.subscribe("session.compaction.ended", (ev) => {
-          try {
-            rearmRulesCompactAdvice(ev?.sessionID ?? ev?.properties?.sessionID);
-          } catch {
-            // fail-open: never let an advisory error reach the host
-          }
-        });
+        const stream = await ctx.event.subscribe({ types: ["session.compaction.ended"] });
+        // read in the background: setup returns without waiting for the stream to end
+        void readCompactionStream(stream);
       }
     } catch {
       // fail-open: keep execute.after registered if event subscription fails
diff --git a/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts b/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts
index 2807ec323..0e8535969 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts
@@ -16,6 +16,7 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
+import { spawnSync } from "node:child_process";
 import { pathToFileURL } from "node:url";
 import { afterAll, afterEach, beforeEach, describe, expect, it } from "vitest";
 
@@ -1121,3 +1122,94 @@ describe("gateguard shared advice — general authoring reminder and identity",
     expect({ first: first.threw, second: second.threw }).toEqual({ first: true, second: false });
   });
 });
+
+// ---------------------------------------------------------------------------
+// Detached server: the host process's own cwd is not the repository
+// ---------------------------------------------------------------------------
+
+describe("gateguard opencode plugin — process.cwd outside the repository", () => {
+  it("skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo", () => {
+    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gg-opencode-out-")));
+    try {
+      const repo = path.join(base, "repo");
+      const outside = path.join(base, "elsewhere");
+      fs.mkdirSync(repo);
+      fs.mkdirSync(outside);
+      const env = { ...process.env };
+      for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+      const init = spawnSync("git", ["init", "-q"], { cwd: repo, env, encoding: "utf-8" });
+      expect(init.status).toBe(0);
+      // the plugin sits at `<repo>/.opencode/plugin/`, two levels below the repository root
+      const pluginFile = path.join(repo, ".opencode", "plugin", "bkit-gateguard.mjs");
+      fs.mkdirSync(path.dirname(pluginFile), { recursive: true });
+      fs.writeFileSync(
+        pluginFile,
+        readTemplate(path.resolve(".bkit/core/.opencode/plugin/bkit-gateguard.js")),
+      );
+      const driver = path.join(base, "driver.mjs");
+      fs.writeFileSync(
+        driver,
+        [
+          'import { pathToFileURL } from "node:url";',
+          "const [pluginPath, rawCalls] = process.argv.slice(2);",
+          "const plugin = (await import(pathToFileURL(pluginPath).href)).default;",
+          "const hooks = {};",
+          "await plugin.setup({ tool: { hook: async (name, cb) => { hooks[name] = cb; } } });",
+          "const out = [];",
+          "for (const call of JSON.parse(rawCalls)) {",
+          "  try { await hooks['execute.before'](call, {}); }",
+          "  catch (err) { out.push({ threw: true, reason: String(err && err.message), advice: '' }); continue; }",
+          "  const result = { content: [] };",
+          "  await hooks['execute.after']({ ...call, status: 'completed', result }, {});",
+          "  out.push({ threw: false, reason: '', advice: result.content.map((p) => p.text).join('') });",
+          "}",
+          "process.stdout.write(JSON.stringify(out));",
+          "",
+        ].join("\n"),
+      );
+      const session = newSession();
+      const write = (id: string, file: string) => ({
+        tool: "write",
+        sessionID: session,
+        id,
+        input: { path: file, content: "x" },
+      });
+      const state = path.join(base, "state");
+      fs.mkdirSync(state);
+      const childEnv: NodeJS.ProcessEnv = { ...env, TMPDIR: state, TMP: state, TEMP: state };
+      delete childEnv.BKIT_GATEGUARD;
+      const res = spawnSync(
+        "node",
+        [
+          driver,
+          pluginFile,
+          JSON.stringify([
+            write("c1", "tmp/probe.txt"),
+            write("c2", "../sibling.txt"),
+            write("c3", "../sibling.txt"),
+            write("c4", "src/new-file.txt"),
+          ]),
+        ],
+        { cwd: outside, env: childEnv, encoding: "utf-8", timeout: 30_000 },
+      );
+      expect(res.status, res.stderr).toBe(0);
+      const [scratch, held, retry, ordinary] = JSON.parse(res.stdout) as {
+        threw: boolean;
+        reason: string;
+        advice: string;
+      }[];
+      // the repo's tmp/ folder is scratch: no checklist, no refusal
+      expect(scratch).toEqual({ threw: false, reason: "", advice: "" });
+      // a path above the repo root is outside the repo: the first call is refused ...
+      expect(held.threw).toBe(true);
+      expect(held.reason).toContain("outside the repository");
+      // ... and the identical retry runs
+      expect(retry.threw).toBe(false);
+      // an ordinary new file still gets the reuse checklist
+      expect(ordinary.threw).toBe(false);
+      expect(ordinary.advice).toContain("[bkit GateGuard]");
+    } finally {
+      fs.rmSync(base, { recursive: true, force: true });
+    }
+  });
+});
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index ffbdd11bb..a733fc9c2 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -2270,3 +2270,151 @@ describe("guardrails tier matrix — all five hosts", () => {
     }
   }
 });
+
+// ---------------------------------------------------------------------------
+// OpenCode v2 under a detached server: the `read` payload names the file in `path`, and the
+// server's own cwd is not the repository.
+// ---------------------------------------------------------------------------
+
+describe("guardrails OpenCode v2 plugin — read path key and derived project root", () => {
+  it("opencode guardRead handles v2 path key for .env and private keys", async () => {
+    const { v1, v2 } = await opencodeHooks();
+    runs += 1;
+    const base = `gr-parity-oc-path-${process.pid}-${runs}-${Math.random().toString(36).slice(2)}`;
+    const v2Read = (sessionID: string, input: Record<string, unknown>) =>
+      settle(() => v2({ tool: "read", sessionID, id: "c", input }));
+    const v1Read = (sessionID: string, args: Record<string, unknown>) =>
+      settle(() => v1({ tool: "read", sessionID, callID: "c" }, { args }));
+
+    // v2 `{ path }`: the env file is held once, the identical retry runs.
+    const envHeld = await v2Read(`${base}-v2-env`, { path: ".env" });
+    expect(envHeld.verdict).toBe("deny");
+    expect(envHeld.reason).toContain(RETRY_MARKER);
+    expect(envHeld.reason).toContain(".env");
+    expect((await v2Read(`${base}-v2-env`, { path: ".env" })).verdict).toBe("allow");
+
+    // v2 `{ path }`: a private key is denied on every call.
+    for (const attempt of [1, 2]) {
+      const key = await v2Read(`${base}-v2-key`, { path: "probe.pem" });
+      expect(key.verdict, `v2 attempt ${attempt}`).toBe("deny");
+      expect(key.reason, `v2 attempt ${attempt}`).toContain("private-key");
+      expect(key.reason, `v2 attempt ${attempt}`).not.toContain(RETRY_MARKER);
+    }
+
+    // v1 `{ filePath }` keeps the same verdicts.
+    const v1Env = await v1Read(`${base}-v1-env`, { filePath: ".env" });
+    expect(v1Env.verdict).toBe("deny");
+    expect(v1Env.reason).toContain(RETRY_MARKER);
+    expect((await v1Read(`${base}-v1-env`, { filePath: ".env" })).verdict).toBe("allow");
+    for (const attempt of [1, 2]) {
+      const key = await v1Read(`${base}-v1-key`, { filePath: "probe.pem" });
+      expect(key.verdict, `v1 attempt ${attempt}`).toBe("deny");
+      expect(key.reason, `v1 attempt ${attempt}`).toContain("private-key");
+    }
+
+    // an ordinary file passes under both keys
+    expect((await v2Read(`${base}-v2-plain`, { path: "src/a.ts" })).verdict).toBe("allow");
+    expect((await v1Read(`${base}-v1-plain`, { filePath: "src/a.ts" })).verdict).toBe("allow");
+  });
+
+  /** A driver script that runs the plugin's hooks in a process whose cwd is outside any repo. */
+  const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-out-")));
+  const driverDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-driver-"));
+  const driver = path.join(driverDir, "driver.mjs");
+  fs.writeFileSync(
+    driver,
+    [
+      'import { pathToFileURL } from "node:url";',
+      "const [pluginPath, rawCalls] = process.argv.slice(2);",
+      "const plugin = (await import(pathToFileURL(pluginPath).href)).default;",
+      "const registered = {};",
+      "await plugin.setup({ tool: { hook: async (name, cb) => { registered[name] = cb; } } });",
+      "const out = [];",
+      "for (const call of JSON.parse(rawCalls)) {",
+      "  try { await registered['execute.before'](call); out.push({ verdict: 'allow' }); }",
+      "  catch (err) { out.push({ verdict: 'deny', reason: String(err && err.message) }); }",
+      "}",
+      "process.stdout.write(JSON.stringify(out));",
+      "",
+    ].join("\n"),
+  );
+  afterAll(() => {
+    fs.rmSync(outside, { recursive: true, force: true });
+    fs.rmSync(driverDir, { recursive: true, force: true });
+  });
+
+  /** Runs `calls` through the plugin at `pluginFile` with `process.cwd()` outside the repo. */
+  function runOutside(
+    pluginFile: string,
+    calls: unknown[],
+  ): { verdict: string; reason?: string }[] {
+    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-out-state-"));
+    try {
+      const res = spawnSync("node", [driver, pluginFile, JSON.stringify(calls)], {
+        cwd: outside,
+        env: { ...process.env, TMPDIR: state, TMP: state, TEMP: state },
+        encoding: "utf-8",
+        timeout: 30_000,
+      });
+      if (res.status !== 0) throw new Error(`driver failed: ${res.stderr}`);
+      return JSON.parse(res.stdout) as { verdict: string; reason?: string }[];
+    } finally {
+      fs.rmSync(state, { recursive: true, force: true });
+    }
+  }
+
+  it("opencode guardFetch resolves repo allowlist when process.cwd is outside the repo", () => {
+    // The plugin sits at `<GENERATED>/.opencode/plugin/`, so two levels up is the repository
+    // whose `.bkit/allowlist.json` lists github.com.
+    const plugin = render(
+      ".bkit/core/.opencode/plugin/bkit-guardrails.js",
+      path.join(".opencode", "plugin", "bkit-guardrails.mjs"),
+    );
+    const session = `gr-parity-oc-fetch-${process.pid}-${Math.random().toString(36).slice(2)}`;
+    const fetchCall = (url: string) => ({
+      tool: "webfetch",
+      sessionID: session,
+      id: "c",
+      input: { url },
+    });
+    const [github, offList, offListRetry] = runOutside(plugin, [
+      fetchCall("https://github.com"),
+      fetchCall("https://example.com"),
+      fetchCall("https://example.com"),
+    ]);
+    // allowlisted host: allowed on the first call
+    expect(github).toEqual({ verdict: "allow" });
+    // off-list host: held once, the identical retry runs
+    expect(offList.verdict).toBe("deny");
+    expect(offList.reason).toContain(RETRY_MARKER);
+    expect(offListRetry).toEqual({ verdict: "allow" });
+  });
+
+  it("opencode shell workdir takes precedence over the derived project root", () => {
+    const repo = matrixRepo("clean", "chat");
+    // keep the rendered plugin out of the work-state the guard reads
+    fs.appendFileSync(path.join(repo.main, ".git", "info", "exclude"), ".opencode/\n");
+    const pluginFile = path.join(repo.main, ".opencode", "plugin", "bkit-guardrails.mjs");
+    fs.mkdirSync(path.dirname(pluginFile), { recursive: true });
+    fs.writeFileSync(
+      pluginFile,
+      readTemplate(path.resolve(".bkit/core/.opencode/plugin/bkit-guardrails.js")),
+    );
+    const session = `gr-parity-oc-workdir-${process.pid}-${Math.random().toString(36).slice(2)}`;
+    const shell = (label: string, input: Record<string, unknown>) => ({
+      tool: "shell",
+      sessionID: `${session}-${label}`,
+      id: "c",
+      input,
+    });
+    const [inWorktree, derived] = runOutside(pluginFile, [
+      shell("wd", { command: "git reset --hard", workdir: repo.worktree }),
+      shell("root", { command: "git reset --hard" }),
+    ]);
+    // the linked worktree is a clean feature checkout: the reset is allowed there
+    expect(inWorktree).toEqual({ verdict: "allow" });
+    // no workdir: the plugin's own checkout (the main one) is the root, where the reset is refused
+    expect(derived.verdict).toBe("deny");
+    expect(derived.reason).toContain("git reset --hard");
+  });
+});
diff --git a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
index 8a78d8095..f338fdfe9 100644
--- a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
@@ -172,12 +172,61 @@ function requireHookFn(
   };
 }
 
+/**
+ * OpenCode v2.6.5's event stream as `ctx.event.subscribe({ types })` returns it: an async
+ * iterable of `{ type, data }` events. `emit` hands one event to the plugin's reader and
+ * settles once the reader asks for the next one (it has handled this one) or after a short
+ * wait (it never reads the stream).
+ */
+function makeEventStream(): {
+  stream: AsyncIterable<unknown>;
+  emit: (event: unknown) => Promise<void>;
+} {
+  const queue: unknown[] = [];
+  let waiting: ((r: IteratorResult<unknown>) => void) | undefined;
+  let handled: (() => void) | undefined;
+  const stream: AsyncIterable<unknown> = {
+    [Symbol.asyncIterator]() {
+      return {
+        next() {
+          handled?.();
+          handled = undefined;
+          const event = queue.shift();
+          if (event !== undefined) return Promise.resolve({ value: event, done: false });
+          return new Promise<IteratorResult<unknown>>((resolve) => {
+            waiting = resolve;
+          });
+        },
+        return() {
+          return Promise.resolve({ value: undefined, done: true });
+        },
+      };
+    },
+  };
+  const emit = async (event: unknown): Promise<void> => {
+    const done = new Promise<void>((resolve) => {
+      handled = resolve;
+    });
+    if (waiting) {
+      const resolve = waiting;
+      waiting = undefined;
+      resolve({ value: event, done: false });
+    } else {
+      queue.push(event);
+    }
+    await Promise.race([done, new Promise<void>((resolve) => setTimeout(resolve, 300))]);
+  };
+  return { stream, emit };
+}
+
 async function setupV2WithEvents(plugin: RulesPlugin): Promise<{
   after: (input: unknown, output?: unknown) => Promise<void>;
   compactListeners: Array<(payload: unknown) => unknown>;
+  emit: (event: unknown) => Promise<void>;
 }> {
   const hooks: Record<string, HookFn> = {};
   const events: Record<string, Array<(payload: unknown) => unknown>> = {};
+  const { stream, emit } = makeEventStream();
   await plugin.setup({
     tool: {
       hook: async (name: string, cb: HookFn) => {
@@ -185,16 +234,23 @@ async function setupV2WithEvents(plugin: RulesPlugin): Promise<{
       },
     },
     event: {
-      subscribe: async (name: string, cb: (payload: unknown) => unknown) => {
-        const list = events[name] ?? [];
-        list.push(cb);
-        events[name] = list;
+      subscribe: async (options?: { types?: string[] }) => {
+        for (const type of options?.types ?? []) {
+          // a listener plays one v2.6.5 event for `{ sessionID }` through the stream
+          const list = events[type] ?? [];
+          list.push((payload: unknown) =>
+            emit({ type, data: { sessionID: (payload as { sessionID?: string }).sessionID } }),
+          );
+          events[type] = list;
+        }
+        return stream;
       },
     },
   });
   return {
     after: requireHookFn(hooks["execute.after"], "execute.after"),
     compactListeners: events["session.compaction.ended"] ?? [],
+    emit,
   };
 }
 
@@ -290,6 +346,49 @@ describe("opencode plugin — the rules-read advisory", () => {
     }
   });
 
+  it("opencode bkit-rules re-arms post-compaction advisory for v2.6.5 compaction events", async () => {
+    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
+    const compactMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
+    expect(compactMatch).not.toBeNull();
+    const compactAdvisory = compactMatch![1]!;
+
+    const freshPath = path.join(GENERATED, `bkit-rules-v265-${Date.now()}.mjs`);
+    fs.writeFileSync(
+      freshPath,
+      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
+    );
+    const loaded: { default: RulesPlugin } = await import(pathToFileURL(freshPath).href);
+    // setupV2WithEvents resolves although the event stream never ends: setup does not wait on it
+    const { after, emit } = await setupV2WithEvents(loaded.default);
+
+    const adviceOf = async (sessionID: string): Promise<string> => {
+      const res: { content: { type: string; text: string }[] } = { content: [] };
+      await after({ tool: "read", sessionID, status: "completed", result: res }, {});
+      return res.content.map((p) => p.text).join("");
+    };
+
+    const armed = newSession();
+    const other = newSession();
+    expect(await adviceOf(armed)).toBe(shellAdvisory());
+    expect(await adviceOf(other)).toBe(shellAdvisory());
+    expect(await adviceOf(armed)).toBe("");
+
+    // an event of another type, and a compaction event without a session id, re-arm nothing
+    await emit({ type: "session.compaction.started", data: { sessionID: armed } });
+    await emit({ type: "session.compaction.ended", data: {} });
+    expect(await adviceOf(armed)).toBe("");
+
+    await emit({ type: "session.compaction.ended", data: { sessionID: armed } });
+    expect(await adviceOf(armed)).toBe(compactAdvisory);
+    expect(await adviceOf(armed)).toBe("");
+    // only the compacted session is re-armed
+    expect(await adviceOf(other)).toBe("");
+
+    // the stream keeps being read: a second compaction re-arms again
+    await emit({ type: "session.compaction.ended", data: { sessionID: armed } });
+    expect(await adviceOf(armed)).toBe(compactAdvisory);
+  });
+
   it("opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended", async () => {
     const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
     const compactMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index 1bd20d5a6..9e18022e0 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -738,6 +738,57 @@ describe("writeTier2 — retired Claude Code guardrails driver (docs/migrations.
   });
 });
 
+describe("writeTier2 — retired OpenCode guardrails, gateguard and rules drivers (docs/migrations.md)", () => {
+  const FIXTURES = path.resolve(__dirname, "../../../../tests/fixtures");
+  const DRIVERS = ["guardrails", "gateguard", "rules"] as const;
+  // 6.3.0 release drivers and the `dev` drivers just before the v2 read-path, cwd and
+  // compaction fixes; the gateguard driver is the same text in both.
+  const GENERATIONS = ["opencode-6.3.0", "opencode-dev-1288"] as const;
+
+  function outsideBlock(content: string): string {
+    return driverText(content, "slash-comment") ?? "";
+  }
+
+  function seed(root: string, generation: string, name: string, extra = ""): string {
+    const dst = path.join(root, ".opencode", "plugin", `bkit-${name}.js`);
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+    fs.writeFileSync(
+      dst,
+      fs.readFileSync(path.join(FIXTURES, generation, `bkit-${name}.js.txt`), "utf-8") + extra,
+      "utf-8",
+    );
+    return dst;
+  }
+
+  it("replaces unedited 6.3.0 and pre-fix dev OpenCode guardrails, gateguard and rules drivers", () => {
+    for (const generation of GENERATIONS) {
+      for (const name of DRIVERS) {
+        const label = `${generation} ${name}`;
+        const consumerPath = `.opencode/plugin/bkit-${name}.js`;
+        const src = path.resolve(__dirname, "../..", consumerPath);
+        const dst = seed(path.join(tmpDir, generation), generation, name);
+        const seeded = outsideBlock(fs.readFileSync(dst, "utf-8"));
+        const hash = createHash("sha256").update(seeded).digest("hex");
+        expect(RETIRED_DRIVER_HASHES[consumerPath], label).toContain(hash);
+
+        const ws = makeWriteSet();
+        writeTier2(src, dst, TOKENS, "slash-comment", false, ws);
+        // the driver below `// bkit:end` is now the template's, not the retired one
+        expect(outsideBlock(fs.readFileSync(dst, "utf-8")), label).not.toBe(seeded);
+        expect(outsideBlock(fs.readFileSync(dst, "utf-8")), label).toBe(
+          outsideBlock(fs.readFileSync(src, "utf-8")),
+        );
+        expect(ws.writes, label).toEqual([{ path: dst, action: "write" }]);
+
+        // idempotent: the new driver is not retired, so a second pass writes nothing
+        const again = makeWriteSet();
+        writeTier2(src, dst, TOKENS, "slash-comment", false, again);
+        expect(again.writes, label).toEqual([]);
+      }
+    }
+  });
+});
+
 describe("writeTier2 — retired Codex guardrails driver (docs/migrations.md)", () => {
   const FIXTURE = path.resolve(
     __dirname,
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index 292277789..594eab2ad 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -1025,16 +1025,26 @@ export const RETIRED_DRIVER_HASHES: Readonly<Record<string, readonly string[]>>
     "ec25ae7605b88dcf63910914b42c1149cb36c9ba7deaaf0e0bec272fb331af19",
   ],
   // 6.2.0: 2-argument `bkitGuardrails(tool, args)` driver drops `sessionID` on every call.
+  // 6.3.0 and pre-fix dev: `read` ignores the v2 `path` key and the repo checks use the server's `process.cwd()`.
   ".opencode/plugin/bkit-guardrails.js": [
     "1ce76d35288a8827d609c7bdcdf3bf1b7dfdcad5cade7ea7fd9f7bfbf53c6601",
+    "92942053f5836e85f0232fd1bc6ed1a5c796362f3f7d897ed087532ca1b5299a",
+    "32893089c0b24793c0344e2d09b5a306e68044137476def8f80e7158cdc7efb3",
+  ],
+  // 6.3.0 and pre-fix dev: the new-file test and the outside-repo hold use the server's `process.cwd()`.
+  ".opencode/plugin/bkit-gateguard.js": [
+    "16e49cd01b7404e27a3308f664fbf8a24d17249cb505daccfbab4a2c05143613",
   ],
   // 6.1.0-6.2.0: `PreToolUse`-only driver; misses `SessionStart` (`source: "compact"`) advice.
   ".codex/hooks/bkit-rules.cjs": [
     "bb7910c523cdcf2c0684a96c1ed2faf5b0bc840c8e0b0016e999a4a1f0784c18",
   ],
   // 6.1.0-6.2.0: startup-only driver; subscribes to neither 1.x `session.compacted` nor 2.x `session.compaction.ended`.
+  // 6.3.0 and pre-fix dev: `subscribe("session.compaction.ended", cb)` is not the v2.6.5 `{ types }` stream, so `/compact` never re-arms.
   ".opencode/plugin/bkit-rules.js": [
     "8eaea2dc56ebe2f651f793e9e7e56e57f51bacf70e9ba8930b604f6a97567466",
+    "b52025ac130e9267b129244a71d8658b8aedb3f45b32abfc6dc02c3654759d2e",
+    "6b481eb5e296f6f713d60d7a58505f418f073518740a77a095893524e4f4c51d",
   ],
 };
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index b335c86cb..a42509646 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -240,3 +240,8 @@
 {"schema":3,"ts":1797734960411,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":25,"lastConfirmed":1797734960411}
 {"schema":3,"ts":1797804114131,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":28,"lastConfirmed":1797804114131}
 {"schema":3,"ts":1797805602829,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":25,"lastConfirmed":1797805602829}
+{"schema":3,"ts":1797813701653,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":29,"lastConfirmed":1797813701653}
+{"schema":3,"ts":1797819788538,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":30,"lastConfirmed":1797819788538}
+{"schema":3,"ts":1797825535303,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":14,"lastConfirmed":1797825535303}
+{"schema":3,"ts":1797825645170,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":15,"lastConfirmed":1797825645170}
+{"schema":3,"ts":1797825889485,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":13,"lastConfirmed":1797825889485}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 942fe0562..d4159d0c7 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -320,10 +320,10 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe

<!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
 | Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE` (no `ask` rows); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: OpenCode 2.6.5's `read` tool reads it with no refusal; Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
-| Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 also holds a `webfetch` to an allowlisted host once |
+| Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
+| Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
-| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 shows the new-file checklist under `tmp/` and does not hold a write outside the repo; the outside-repo hold also refuses the host's own plan files, `~/.claude/plans/*.md` on Claude Code and the `/swarm` coordinator's `plan.json` on Antigravity App |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 derives the project root, so `tmp/` gets no checklist and a write outside the repo is held once; the outside-repo hold also refuses the host's own plan files, `~/.claude/plans/*.md` on Claude Code and the `/swarm` coordinator's `plan.json` on Antigravity App |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory; Antigravity delivers it by refusing the repeat read once (§ ReadGuard) |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero, once Cursor loads `.cursor/hooks.json`.
@@ -427,7 +427,7 @@ The session-start nudge, on all five hosts (Claude, Codex, Antigravity, Cursor,
 
 - Claude: `SessionStart` fires again with `source: "compact"`. The hook sends `BKIT_RULES_COMPACT_ADVISORY` in place of the startup sentence: the earlier read is gone, read the file again before the next action. Every other `source` gets the startup sentence.
 - Codex: `SessionStart` fires with `source: "compact"`. `bkit-rules.cjs` emits `RULES_COMPACT_ADVISORY` under `hookEventName: "SessionStart"` and marks the session advised so `PreToolUse` stays silent.
-- OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x fires `ctx.event.subscribe("session.compaction.ended", …)` in `setup(ctx)`. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call. On OpenCode 2.6.5 no advisory follows `/compact`.
+- OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x, including 2.6.5, delivers `session.compaction.ended` (`ev.data.sessionID`) on the stream that `ctx.event.subscribe({ types: ["session.compaction.ended"] })` returns in `setup(ctx)`; `bkit-rules.js` reads that stream in the background. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call.
 - Cursor, Antigravity: neither host exposes a verified native post-compaction context-injection route. Cursor `preCompact` fires before the summary and `sessionStart` is not verified to re-fire after compaction, and Antigravity exposes no compaction hook (§ ReadGuard). No advisory follows `/compact` or a resumed session on Grok Build 2.0.25 (`agent -c`), Antigravity CLI 1.6.1 (`--continue`) or Antigravity App 2.41.3.
 
 **Codex registration:** `SessionStart` plus two single-value `PreToolUse` groups (`apply_patch`, `Bash`), the shape every shipped Codex matcher uses. Alternation is unverified on that host, where a matcher that never fires still installs and exits 0 silently. Project-local hooks load only once the `.codex/` layer is trusted (§ Supported hosts).
diff --git a/.bkit/version b/.bkit/version
index 4c1ebdec3..e3eb63d01 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "2c359a90ffa01ab35faf12f868581f2f2898b04eb3f8261a3bf4e95f9411af50",
     ".bkit/jsonl.md": "60052792d849cfd4731714c21e04012dcd6d6d5b3fe8c3a2bb66302d9ee983ab",
-    ".bkit/providers.md": "41d4d67347b7459a6bbf78ed8c470c6910a62b287c4dc2fa62b864336d5325be",
+    ".bkit/providers.md": "a2fb7a07ec0451a9331d330032a68e00d606ccae50a557bce695537c81e391c6",
     ".bkit/prompts.md": "2d50e4de69c3761013ce07de577b2d95e94200b2c0da69aad28bef5aa9f8c0c6",
     ".bkit/trackers.md": "d0605ccb89c909f5668151034fea3025841b64b78ea16d1dbb87bfa1fae63734",
     ".bkit/workflows.md": "94542011e21de1d7392e1273ef32331649483ec4fb97227f786bdbd44c2ecdff",
@@ -222,7 +222,7 @@
     ".cursor/hooks/bkit-gateguard.cjs": "896a7ba693f0c5fa105aa3915418ede5dc7893871537fb559e72500fc1833a60",
     ".cursor/hooks/bkit-guardrails.cjs": "3ece09eba76b8738df015de14ed5ce636c3110807df482cb6a36b660f2e0bc09",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
-    ".opencode/plugin/bkit-gateguard.js": "4f7d7801461d550ea1ba792038ed379dce268b9a054cdb75cf74815eb82b1aee",
+    ".opencode/plugin/bkit-gateguard.js": "e4d43235236df697d8e0d32d174b11897070df3b5bb91aa06a2fa3e5c03c2c63",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
     "GEMINI.md": "8c0678246ecf16fb247790fd00bac67d3ff2084666c9b9637b7898d334f73cd4",
     ".claude/hooks/bkit-readguard.cjs": "937c7a16a032af8868a95832a1450e3ef9b311d2b022be591c4bab424a5c742d",
@@ -249,7 +249,7 @@
     ".codex/agents/bkit-build-plan-convert.toml": "b12b9bc025df1344c68cd9d8394ae75ca39439771707c8b4d5b8480a9c6caa0c",
     ".bkit/authoring.md": "0f885218e58bd534cc7d7b0bcc70848609185374e7145bef507f4227bcfb92f7",
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
-    ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
+    ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
     ".bkit/cli.md": "554b77113ef07e8568560bb74e5f100e563f1e44edd56fa730039888eb9b1977",
     ".claude/agents/bkit-build-plan-tests.md": "dc8124a529a12cb7da3641641dbaae104f1d74c44cfe33f1afb7daaa0a89d0cc",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "91458a327dcfee4bc6ef5c1b5aedec7af0471c8708bc3ec0c35497c59eba9e30",
     ".opencode/agents/bkit-build-plan-tasks.md": "66f3a05c91f2798e2885105a8238c5aa33a28e6114fa4d41c0c959d0d1110ae1",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff9df54095b115360f6c8c14da5a1f033955d9cabbae063ee80ec5f298c9520d",
-    ".opencode/plugin/bkit-guardrails.js": "0458239671957596a0c321dede750b70a16dbe2c221780003715083f5ad70a63",
+    ".opencode/plugin/bkit-guardrails.js": "1eab569429449e00cc55ccac92c91eaf266786462811113d924a4b7969846a2c",
     ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
   },
   "claudeAllowDerived": [
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 727bab905..2b5ef8276 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -30,8 +30,10 @@
 //
 //   BKIT_ALLOW_CONFIG_EDIT=1 → suppress the gate-config advisory (sanctioned edit).
 //
-// opencode tool names: the edit surface is `write`, `edit` and `patch`. The terminal
-// tool (`shell` in v2, `bash` before v2) is NOT guarded.
+// opencode tool names: the edit surface is `write`, `edit` and `patch` (`apply_patch`
+// on 1.x model-specific tool sets). `patch` carries a multi-file patch in `patchText`,
+// so one call can touch several files. The terminal tool (`shell` in v2, `bash` before
+// v2) is NOT guarded.
 //
 // The engine inside the managed block is generated at install from bkit's
 // `core/hooks/gateguard-engine.js`, the same source as the Claude, Cursor and Codex hooks.
@@ -49,11 +51,22 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
+import { fileURLToPath } from "node:url";
 import * as crypto from "node:crypto";
 import { createRequire } from "node:module";
 
 const require = createRequire(import.meta.url);
 
+// The repository this plugin file sits in, when it is installed at `<root>/.opencode/plugin/`;
+// undefined for any other location. A detached OpenCode server's own `process.cwd()` is not
+// the repository, so this is the root when no directory arrives with the call.
+const PLUGIN_PROJECT_ROOT = (() => {
+  const dir = path.dirname(fileURLToPath(import.meta.url));
+  return path.basename(dir) === "plugin" && path.basename(path.dirname(dir)) === ".opencode"
+    ? path.resolve(dir, "..", "..")
+    : undefined;
+})();
+
 // opencode edit-like tool names, lowercase in opencode's plugin API.
 // The terminal tool (`shell` in v2, `bash` before v2) is NOT in this list.
 const EDIT_TOOLS = new Set(["write", "edit", "patch", "apply_patch"]);
@@ -1422,19 +1435,19 @@ function holdOrRetry(hook, key, signature, text, entry, guard) {
 // returns the advisory to emit or null. Never touches opencode's client, stderr,
 // or the throw path — the driver below owns all three, so it can fold in its own
 // checks without bkit's block needing to change.
-function bkitGateguard(toolName, filePath, sessionId, isNewOverride) {
+function bkitGateguard(toolName, filePath, sessionId, isNewOverride, cwd) {
   if (!EDIT_TOOLS.has(toolName)) return null;
   // A write to a not-yet-existing path is a NEW file and gets the reuse checklist.
   const isNewFile =
     isNewOverride ??
-    (toolName === "write" && typeof filePath === "string" && !fs.existsSync(filePath));
-  return firstTouchAdvice(filePath, sessionId, isNewFile);
+    (toolName === "write" &&
+      typeof filePath === "string" &&
+      !fs.existsSync(path.resolve(cwd ?? process.cwd(), filePath)));
+  return firstTouchAdvice(filePath, sessionId, isNewFile, cwd);
 }
 
 // bkit:end
 
-import { fileURLToPath } from "node:url";
-
 // ---------------------------------------------------------------------------
 // DOGFOOD ONLY — bkit's own authoring rules for its own files.
 // Present in this repo's four installed GateGuard hooks (Claude Code, Cursor,
@@ -1592,6 +1605,7 @@ function bkitRepoRoot() {
   return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
 }
 
+
 // ---------------------------------------------------------------------------
 // Driver — the one export shape OpenCode 1.x and 2.0 both load.
 //
@@ -1604,8 +1618,8 @@ function bkitRepoRoot() {
 //     `"tool.execute.before"` / `"tool.execute.after"` hooks, whose arguments are
 //     `(input, output)` — tool args on `output.args`, result text on `output.output`.
 //
-// Both call the same bkitGateguard() engine above (plus this repo's dogfood advisories),
-// so behaviour is identical across the two. The file deliberately imports NOTHING from
+// Both call the same bkitGateguard() engine above (plus this repo's dogfood advisories), so advisory / deny / off behaviour
+// is identical across the two. The file deliberately imports NOTHING from
 // `@opencode/plugin`: the engine needs nothing from it, and that package only exists
 // on 2.0 — importing it would break the module load on 1.x.
 //
@@ -1614,6 +1628,8 @@ function bkitRepoRoot() {
 // plugin, or hand-port this driver to the function shape.
 // ---------------------------------------------------------------------------
 
+const PATCH_TOOLS = new Set(["patch", "apply_patch"]);
+
 /** Edit-tool args → the target file path, across 1.x and 2.0 argument keys. */
 function gateGuardFilePath(input) {
   return input && typeof input === "object"
@@ -1621,39 +1637,66 @@ function gateGuardFilePath(input) {
     : undefined;
 }
 
-/** True only for this plugin's deny-mode throw, so fail-open swallows nothing else. */
+// `patch` takes one `patchText` argument: a multi-file envelope of
+//   *** Add File: <path> | *** Update File: <path> (optional *** Move to: <path>) | *** Delete File: <path>
+// Returns [{ file, isNew }] in patch order; [] for a missing, non-string or unparseable patch.
+function parsePatchTargets(patchText) {
+  if (typeof patchText !== "string") return [];
+  const out = [];
+  for (const line of patchText.split("\n")) {
+    const m = /^\*\*\* (Add File|Update File|Delete File|Move to):\s*(.+?)\s*$/.exec(line);
+    if (m) out.push({ file: m[2], isNew: m[1] === "Add File" });
+  }
+  return out;
+}
+
+/** Every file one edit-tool call touches: all patch targets, or the single path. */
+function gateGuardTargets(tool, input) {
+  if (PATCH_TOOLS.has(tool)) {
+    const patchText =
+      input && typeof input === "object" ? (input.patchText ?? input.patch_text) : undefined;
+    return parsePatchTargets(patchText);
+  }
+  const file = gateGuardFilePath(input);
+  return typeof file === "string" ? [{ file, isNew: undefined }] : [];
+}
+
+/** True only for this plugin's deny-mode throw and its edit-tier refusals, so fail-open swallows nothing else. */
 function isDenyThrow(err) {
   return (
-    process.env.BKIT_GATEGUARD === "deny" &&
     err instanceof Error &&
-    err.message.includes("[bkit GateGuard]")
+    (err.bkitEditTier === true ||
+      (process.env.BKIT_GATEGUARD === "deny" && err.message.includes("[bkit GateGuard]")))
   );
 }
 
-/**
- * The engine's verdict for a call, with this repo's authoring advisories folded in.
- * Null when the engine has no advice (off / dedup / non-edit tool / no path).
- * `isNewFile` is the pre-write snapshot — see NEW_FILE_BY_CALL.
- */
-function bkitGateGuardVerdict(tool, filePath, sessionID, isNewFile) {
-  if (!EDIT_TOOLS.has(tool)) return null;
-  const result = firstTouchAdvice(filePath, sessionID, isNewFile);
-  if (!result) return null;
-  const dogfoodExtra = dogfoodAuthoringAdvisory(filePath || "");
-  if (dogfoodExtra) result.context = `${result.context}\n\n${dogfoodExtra}`;
-  return result;
+/** The engine's advice with this repo's authoring advisory for the file appended. */
+function withDogfood(context, filePath) {
+  const extra = dogfoodAuthoringAdvisory(filePath || "");
+  return extra ? `${context}\n\n${extra}` : context;
+}
+
+/** Throws the edit-tier refusal for the first target that has one (a live file, a ledger, a workflow file or a path outside the repository). */
+function refuseEditTier(targets, sessionID, root) {
+  for (const { file } of targets) {
+    const gate = editTierGate(file, sessionID, undefined, root, "opencode");
+    if (!gate) continue;
+    const refusal = new Error(gate.reason);
+    refusal.bkitEditTier = true;
+    throw refusal;
+  }
 }
 
 // opencode's advisory rides execute.after, by which point a `write` has already created
-// the file, so the existsSync new-file test can no longer see that it was new.
-// execute.before snapshots existence per call id; execute.after reads it back.
+// the file, so `firstTouchAdvice`'s existsSync new-file test can no longer see that it
+// was new. execute.before snapshots existence per call id; execute.after reads it back.
 // Bounded: a call that never reaches after (a deny-mode throw) is dropped on overflow.
 const NEW_FILE_BY_CALL = new Map();
 
-function snapshotNewFile(callID, tool, filePath) {
+function snapshotNewFile(callID, tool, filePath, root) {
   if (callID === undefined || tool !== "write" || typeof filePath !== "string") return;
   if (NEW_FILE_BY_CALL.size > 256) NEW_FILE_BY_CALL.clear();
-  NEW_FILE_BY_CALL.set(callID, !fs.existsSync(filePath));
+  NEW_FILE_BY_CALL.set(callID, !fs.existsSync(path.resolve(root ?? process.cwd(), filePath)));
 }
 
 function takeNewFile(callID) {
@@ -1662,31 +1705,57 @@ function takeNewFile(callID) {
   return isNew === true;
 }
 
-/** Pre-write new-file test, valid only inside execute.before (the file exists after). */
-function preWriteIsNewFile(tool, filePath) {
-  return tool === "write" && typeof filePath === "string" && !fs.existsSync(filePath);
-}
-
 /**
  * DENY MODE (execute.before — the only hook that can block). First touch of a file
  * per session throws the checklist as the reason; the dedup lets the retry through.
  * The before hook sees the file before a write creates it, so existence is accurate.
+ * A multi-file patch checks every target (each is marked warned) and throws once with
+ * all their checklists, so the retry is not blocked again file by file.
  */
-function denyFirstTouch(tool, filePath, sessionID) {
+function denyFirstTouch(tool, targets, sessionID, root) {
   if (process.env.BKIT_GATEGUARD !== "deny") return;
-  const result = bkitGateGuardVerdict(tool, filePath, sessionID, preWriteIsNewFile(tool, filePath));
-  if (result && result.mode === "deny") throw new Error(result.context);
+  const contexts = [];
+  for (const { file, isNew } of targets) {
+    const result = bkitGateguard(tool, file, sessionID, isNew, root);
+    if (result && result.mode === "deny") contexts.push(withDogfood(result.context, file));
+  }
+  if (contexts.length > 0) throw new Error(contexts.join("\n\n"));
 }
 
 /**
  * ADVISORY MODE (execute.after). Returns the checklist to append to the tool result,
- * or null when off / deny / already warned / no advice for this path.
+ * or null when off / deny / already warned / no advice for any target. `isNewFile` is
+ * the pre-write snapshot (see NEW_FILE_BY_CALL), not the post-write filesystem; a patch
+ * target carries its own new-file flag from its `*** Add File:` header.
  */
-function advisoryFor(tool, filePath, sessionID, isNewFile) {
+function advisoryFor(tool, targets, sessionID, isNewFile, root) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off" || mode === "deny") return null;
-  const result = bkitGateGuardVerdict(tool, filePath, sessionID, isNewFile);
-  return result ? result.context : null;
+  if (!EDIT_TOOLS.has(tool)) return null;
+  // Every target is prepared (nothing recorded); only complete blocks inside the OpenCode
+  // budget are shown and acknowledged. Alias spellings of one file share one identity.
+  const blocks = [];
+  const seen = new Set();
+  for (const target of targets) {
+    const prepared = prepareAdvice(target.file, sessionID, target.isNew ?? isNewFile, root);
+    if (!prepared || seen.has(prepared.key)) continue;
+    prepared.context = withDogfood(prepared.context, target.file);
+    seen.add(prepared.key);
+    blocks.push(prepared);
+  }
+  const delivered = deliverAdvice(blocks, ADVICE_BUDGETS.opencode, true);
+  return delivered ? delivered.context : null;
+}
+
+// The directory OpenCode gave the plugin at load: `ctx.directory` (v2) or `input.directory` (v1).
+let rememberedDirectory;
+
+/** The project root for one call: the event's directory, the remembered one, else the plugin's own repository. */
+function projectRoot(eventDirectory) {
+  for (const d of [eventDirectory, rememberedDirectory]) {
+    if (typeof d === "string" && d) return path.resolve(d);
+  }
+  return PLUGIN_PROJECT_ROOT;
 }
 
 /** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
@@ -1694,9 +1763,11 @@ async function bkitGateGuardBeforeV1(hookInput, output) {
   try {
     const { tool, sessionID, callID } = hookInput ?? {};
     if (!EDIT_TOOLS.has(tool)) return;
-    const filePath = gateGuardFilePath(output?.args);
-    snapshotNewFile(callID, tool, filePath);
-    denyFirstTouch(tool, filePath, sessionID);
+    const targets = gateGuardTargets(tool, output?.args);
+    const root = projectRoot(hookInput?.directory);
+    snapshotNewFile(callID, tool, targets[0]?.file, root);
+    refuseEditTier(targets, sessionID, root);
+    denyFirstTouch(tool, targets, sessionID, root);
   } catch (err) {
     if (isDenyThrow(err)) throw err;
   }
@@ -1709,7 +1780,13 @@ async function bkitGateGuardAfterV1(hookInput, output) {
     const isNewFile = takeNewFile(callID);
     if (!EDIT_TOOLS.has(tool)) return;
     if (!output || typeof output !== "object") return;
-    const context = advisoryFor(tool, gateGuardFilePath(args ?? output.args), sessionID, isNewFile);
+    const context = advisoryFor(
+      tool,
+      gateGuardTargets(tool, args ?? output.args),
+      sessionID,
+      isNewFile,
+      projectRoot(hookInput?.directory),
+    );
     if (!context) return;
     const existing = typeof output.output === "string" ? output.output : "";
     output.output = existing.length > 0 ? `${existing}\n\n${context}` : context;
@@ -1723,9 +1800,11 @@ async function bkitGateGuardBeforeV2(event) {
   try {
     const tool = event?.tool;
     if (!EDIT_TOOLS.has(tool)) return;
-    const filePath = gateGuardFilePath(event?.input);
-    snapshotNewFile(event?.id, tool, filePath);
-    denyFirstTouch(tool, filePath, event?.sessionID);
+    const targets = gateGuardTargets(tool, event?.input);
+    const root = projectRoot(event?.directory);
+    snapshotNewFile(event?.id, tool, targets[0]?.file, root);
+    refuseEditTier(targets, event?.sessionID, root);
+    denyFirstTouch(tool, targets, event?.sessionID, root);
   } catch (err) {
     if (isDenyThrow(err)) throw err;
   }
@@ -1738,7 +1817,13 @@ async function bkitGateGuardAfterV2(event) {
     const isNewFile = takeNewFile(event?.id);
     if (!EDIT_TOOLS.has(tool)) return;
     if (event?.status !== "completed" || !event.result) return;
-    const context = advisoryFor(tool, gateGuardFilePath(event?.input), event?.sessionID, isNewFile);
+    const context = advisoryFor(
+      tool,
+      gateGuardTargets(tool, event?.input),
+      event?.sessionID,
+      isNewFile,
+      projectRoot(event?.directory),
+    );
     if (!context) return;
     const content = Array.isArray(event.result.content) ? event.result.content : [];
     event.result.content = [...content, { type: "text", text: context }];
@@ -1750,10 +1835,12 @@ async function bkitGateGuardAfterV2(event) {
 const bkitGateGuardPlugin = {
   id: "bkit-gateguard",
   async setup(ctx) {
+    rememberedDirectory = ctx?.directory ?? ctx?.location?.directory;
     await ctx.tool.hook("execute.before", bkitGateGuardBeforeV2);
     await ctx.tool.hook("execute.after", bkitGateGuardAfterV2);
   },
-  async server() {
+  async server(input) {
+    rememberedDirectory = input?.directory;
     return {
       "tool.execute.before": bkitGateGuardBeforeV1,
       "tool.execute.after": bkitGateGuardAfterV1,
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 86c76218f..527c1d3e4 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -4,10 +4,12 @@
 // allowlist are refused once, a private-key file every time) and before every terminal
 // command (`shell` in v2, `bash` before v2), and evaluates the
 // tiers through `classifyShell` using the shared quote-aware parser (`shell-lex.js`,
-// `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
+// `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
 // production-tier commands throw every time; a refuse-once command throws on its first call
 // and its identical retry in the same session runs, through the hold-once store
-// (`antigravity-hook.js`) and the private retry log (`guardrails-retry.js`).
+// (`antigravity-hook.js`) and the private retry log (`guardrails-retry.js`). A shell edit
+// is held once the same way, carrying the shell-edit notice and the per-file authoring
+// checklist (`gateguard-engine.js`), and its identical retry runs.
 //
 // CONTRACT — do not regress:
 //   - REFUSE BY THROWING: the before-execute hook is block-or-allow (return = allow,
@@ -26,10 +28,21 @@ import * as fs from "node:fs";
 import { createRequire } from "node:module";
 import * as os from "node:os";
 import * as path from "node:path";
+import { fileURLToPath } from "node:url";
 import * as crypto from "node:crypto";
 
 const require = createRequire(import.meta.url);
 
+// The repository this plugin file sits in, when it is installed at `<root>/.opencode/plugin/`;
+// undefined for any other location. A detached OpenCode server's own `process.cwd()` is not
+// the repository, so this is the root when no directory arrives with the call.
+const PLUGIN_PROJECT_ROOT = (() => {
+  const dir = path.dirname(fileURLToPath(import.meta.url));
+  return path.basename(dir) === "plugin" && path.basename(path.dirname(dir)) === ".opencode"
+    ? path.resolve(dir, "..", "..")
+    : undefined;
+})();
+
 // opencode terminal tool names: `shell` in v2, `bash` before v2.
 const SHELL_TOOLS = new Set(["shell", "bash"]);
 
@@ -5005,20 +5018,20 @@ if (typeof lexShell !== "function") {
 }
 
 /** The refusal text for a `read` of a private-key file (every time) or an env file (once), else null. */
-function guardRead(input, sessionID) {
-  const v = classifyRead(input.filePath);
+function guardRead(input, sessionID, root) {
+  const v = classifyRead(input.path ?? input.filePath ?? input.file_path);
   if (!v) return null;
   const read = readVerdict(v, "opencode", {
-    hookCtx: hookContext({}),
+    hookCtx: hookContext({ cwd: root }),
     session: sessionID,
   });
   return read.allow ? null : read.reason;
 }
 
 /** The refusal text for the first `webfetch` of a host off the network allowlist, else null. */
-function guardFetch(input, sessionID) {
+function guardFetch(input, sessionID, root) {
   const url = String(input.url || "");
-  const ctx = withGuardContext(hookContext({}));
+  const ctx = withGuardContext(hookContext({ cwd: root }));
   const cmds = [{ program: "curl", words: ["curl", url] }];
   if (curlWgetHostAllowed(cmds, ctx.dirs)) return null;
   const v = {
@@ -5036,12 +5049,12 @@ function guardFetch(input, sessionID) {
   const held = holdOrRetry(
     "guardrails",
     sessionID,
-    JSON.stringify([process.cwd(), command]),
+    JSON.stringify([root, command]),
     advice.text,
     {
       host: "opencode",
       session: sessionID,
-      cwd: process.cwd(),
+      cwd: root,
       fid: ctx.guard.fid,
       rule: v.id,
       command,
@@ -5056,18 +5069,20 @@ function guardFetch(input, sessionID) {
  * for a command `classifyShell` blocks or holds once (a shell edit included), a `read` or
  * `webfetch` it refuses, or null when allowed.
  */
-function bkitGuardrails(toolName, args, sessionID) {
+function bkitGuardrails(toolName, args, sessionID, projectRoot) {
   const input = args && typeof args === "object" ? args : null;
   if (!input) return null;
-  if (toolName === "read") return guardRead(input, sessionID);
-  if (toolName === "webfetch") return guardFetch(input, sessionID);
+  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
+  const given = typeof projectRoot === "string" && projectRoot ? projectRoot : undefined;
+  const root = path.resolve(workdir ?? given ?? PLUGIN_PROJECT_ROOT ?? process.cwd());
+  if (toolName === "read") return guardRead(input, sessionID, root);
+  if (toolName === "webfetch") return guardFetch(input, sessionID, root);
   if (!SHELL_TOOLS.has(toolName)) return null;
   const cmd = shellCommandText(input.command);
   if (typeof cmd !== "string") return null;
   const c = cmd.trim();
   if (!c) return null;
-  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
-  const ctx = withGuardContext(hookContext({ cwd: workdir }));
+  const ctx = withGuardContext(hookContext({ cwd: root }));
   const v = classifyShell(c, "opencode", ctx);
   if (!v) return null;
   const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
@@ -5077,7 +5092,7 @@ function bkitGuardrails(toolName, args, sessionID) {
     reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
   });
   if (v.tier === "deny") return advice.text;
-  const dir = workdir ? path.resolve(workdir) : process.cwd();
+  const dir = root;
   if (v.tier === "edit") {
     const sent = adviseOnceDelivery("guardrails", sessionID, JSON.stringify([dir, c]), advice.text);
     if (!sent.delivered) return null;
@@ -5122,15 +5137,18 @@ function isDenyThrow(err) {
 }
 
 /** Throws the refusal for a denied or held command; returns for every other command. */
-function refuseDenied(tool, args, sessionID) {
-  const reason = bkitGuardrails(tool, args, sessionID);
+function refuseDenied(tool, args, sessionID, projectRoot) {
+  const reason = bkitGuardrails(tool, args, sessionID, projectRoot);
   if (reason) throw new BkitGuardrailsDeny(reason);
 }
 
+// The directory OpenCode gave the plugin at load: `ctx.directory` (v2) or `input.directory` (v1).
+let rememberedDirectory;
+
 /** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
 async function bkitGuardrailsBeforeV1(hookInput, output) {
   try {
-    refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID);
+    refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID, rememberedDirectory);
   } catch (err) {
     if (isDenyThrow(err)) throw err;
   }
@@ -5139,7 +5157,12 @@ async function bkitGuardrailsBeforeV1(hookInput, output) {
 /** OpenCode 2.0 before hook: one event, tool args on `event.input`. */
 async function bkitGuardrailsBeforeV2(event) {
   try {
-    refuseDenied(event?.tool, event?.input, event?.sessionID);
+    refuseDenied(
+      event?.tool,
+      event?.input,
+      event?.sessionID,
+      event?.directory ?? rememberedDirectory,
+    );
   } catch (err) {
     if (isDenyThrow(err)) throw err;
   }
@@ -5148,9 +5171,11 @@ async function bkitGuardrailsBeforeV2(event) {
 const bkitGuardrailsPlugin = {
   id: "bkit-guardrails",
   async setup(ctx) {
+    rememberedDirectory = ctx?.directory ?? ctx?.location?.directory;
     await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2);
   },
-  async server() {
+  async server(input) {
+    rememberedDirectory = input?.directory;
     return { "tool.execute.before": bkitGuardrailsBeforeV1 };
   },
 };
diff --git a/.opencode/plugin/bkit-rules.js b/.opencode/plugin/bkit-rules.js
index 163790d3d..405a7b916 100644
--- a/.opencode/plugin/bkit-rules.js
+++ b/.opencode/plugin/bkit-rules.js
@@ -273,7 +273,7 @@ function rulesReadAdviceOnce(sessionId, host) {
 // ---------------------------------------------------------------------------
 // Driver — the one export shape OpenCode 1.x and 2.0 both load (same as
 // `bkit-gateguard.js` and `bkit-readguard.js`): 2.0 calls `setup(ctx)` and registers
-// `execute.after` plus `ctx.event.subscribe("session.compaction.ended", ...)`; 1.18.29+
+// `execute.after` plus a `ctx.event.subscribe({ types: ["session.compaction.ended"] })` stream; 1.18.29+
 // calls `server()` and uses `"tool.execute.after"` plus `event` (`session.compacted`).
 // The file deliberately imports NOTHING from `@opencode/plugin`: that package only exists
 // on 2.0, and importing it would break the module load on 1.x.
@@ -285,7 +285,7 @@ async function bkitRulesAfterV1(hookInput, output) {
     // Check the delivery shape BEFORE spending the session's advisory: a call that
     // cannot carry it must leave the token for the next call.
     if (!output || typeof output !== "object") return;
-    const advisory = rulesReadAdviceOnce(hookInput?.sessionID);
+    const advisory = rulesReadAdviceOnce(hookInput?.sessionID, "opencode");
     if (!advisory) return;
     const existing = typeof output.output === "string" ? output.output : "";
     output.output = existing.length > 0 ? `${existing}\n\n${advisory}` : advisory;
@@ -312,7 +312,7 @@ async function bkitRulesAfterV2(event) {
     // Check the delivery shape BEFORE spending the session's advisory: a call that
     // cannot carry it must leave the token for the next call.
     if (!event || event.status !== "completed" || !event.result) return;
-    const advisory = rulesReadAdviceOnce(event?.sessionID);
+    const advisory = rulesReadAdviceOnce(event?.sessionID, "opencode");
     if (!advisory) return;
     const content = Array.isArray(event.result.content) ? event.result.content : [];
     event.result.content = [...content, { type: "text", text: advisory }];
@@ -321,19 +321,30 @@ async function bkitRulesAfterV2(event) {
   }
 }
 
+/** OpenCode 2.6.5 event stream: re-arm on each `session.compaction.ended` (`ev.data.sessionID`). */
+async function readCompactionStream(stream) {
+  try {
+    for await (const ev of stream) {
+      try {
+        if (ev?.type === "session.compaction.ended") rearmRulesCompactAdvice(ev?.data?.sessionID);
+      } catch {
+        // fail-open: one bad event does not end the loop
+      }
+    }
+  } catch {
+    // fail-open: a broken stream leaves the startup advisory working
+  }
+}
+
 const bkitRulesPlugin = {
   id: "bkit-rules",
   async setup(ctx) {
     await ctx.tool.hook("execute.after", bkitRulesAfterV2);
     try {
       if (typeof ctx?.event?.subscribe === "function") {
-        await ctx.event.subscribe("session.compaction.ended", (ev) => {
-          try {
-            rearmRulesCompactAdvice(ev?.sessionID ?? ev?.properties?.sessionID);
-          } catch {
-            // fail-open: never let an advisory error reach the host
-          }
-        });
+        const stream = await ctx.event.subscribe({ types: ["session.compaction.ended"] });
+        // read in the background: setup returns without waiting for the stream to end
+        void readCompactionStream(stream);
       }
     } catch {
       // fail-open: keep execute.after registered if event subscription fails
diff --git a/dist/install/write.js b/dist/install/write.js
index b3e696949..67a1702f3 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -847,16 +847,26 @@ export const RETIRED_DRIVER_HASHES = {
         "ec25ae7605b88dcf63910914b42c1149cb36c9ba7deaaf0e0bec272fb331af19",
     ],
     // 6.2.0: 2-argument `bkitGuardrails(tool, args)` driver drops `sessionID` on every call.
+    // 6.3.0 and pre-fix dev: `read` ignores the v2 `path` key and the repo checks use the server's `process.cwd()`.
     ".opencode/plugin/bkit-guardrails.js": [
         "1ce76d35288a8827d609c7bdcdf3bf1b7dfdcad5cade7ea7fd9f7bfbf53c6601",
+        "92942053f5836e85f0232fd1bc6ed1a5c796362f3f7d897ed087532ca1b5299a",
+        "32893089c0b24793c0344e2d09b5a306e68044137476def8f80e7158cdc7efb3",
+    ],
+    // 6.3.0 and pre-fix dev: the new-file test and the outside-repo hold use the server's `process.cwd()`.
+    ".opencode/plugin/bkit-gateguard.js": [
+        "16e49cd01b7404e27a3308f664fbf8a24d17249cb505daccfbab4a2c05143613",
     ],
     // 6.1.0-6.2.0: `PreToolUse`-only driver; misses `SessionStart` (`source: "compact"`) advice.
     ".codex/hooks/bkit-rules.cjs": [
         "bb7910c523cdcf2c0684a96c1ed2faf5b0bc840c8e0b0016e999a4a1f0784c18",
     ],
     // 6.1.0-6.2.0: startup-only driver; subscribes to neither 1.x `session.compacted` nor 2.x `session.compaction.ended`.
+    // 6.3.0 and pre-fix dev: `subscribe("session.compaction.ended", cb)` is not the v2.6.5 `{ types }` stream, so `/compact` never re-arms.
     ".opencode/plugin/bkit-rules.js": [
         "8eaea2dc56ebe2f651f793e9e7e56e57f51bacf70e9ba8930b604f6a97567466",
+        "b52025ac130e9267b129244a71d8658b8aedb3f45b32abfc6dc02c3654759d2e",
+        "6b481eb5e296f6f713d60d7a58505f418f073518740a77a095893524e4f4c51d",
     ],
 };
 const ANTIGRAVITY_DRIVER_FIX = {
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 94fbedab3..d1cf170a0 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -442,3 +442,8 @@
 {"schema":3,"ts":1797641931235,"firstTs":1797641931235,"updates":1,"kind":"failure","key":"tests-base-one-proven-observation-spawnsync-git-etimedout-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-1094"},"references":[".bkit/core/engine/commands/workflow/tests-base.test.ts","1121-enable-tracker-advisories","1094"],"category":"testing","severity":"LOW","status":"OPEN","summary":"tests-base.test.ts > diagnostic case matching > requires one proven observation for each original occurrence failed in the pre-push gate at about 30 s with spawnSync git ETIMEDOUT (git worktree unlock) while 1-minute load was about 19 from three parallel builds; the pushed change (#1121) does not touch it, and it is the same machine-load timeout class as the other spawnSync ETIMEDOUT rows"}
 {"schema":3,"ts":1797678910492,"firstTs":1797678910492,"updates":1,"kind":"failure","key":"awake-hard-timeout-escalation-term-ignoring-command-survives-ci","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"manage","step":"landing"},"references":["787","6b1598244","https://github.com/cbartens/bkit/actions/runs/50476871148",".bkit/templates/scripts/ci/bkit-test-awake.test.mjs",".bkit/core/engine/audits/templates/ci-scripts.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"bkit-test-awake.test.mjs 'hard timeout escalation reaches a command that ignores TERM' failed once in CI with the test command still alive","description":"CI run 50476871148 (bkit-ci, job bkit-tests-unit) on 6b1598244 failed in .bkit/core/engine/audits/templates/ci-scripts.test.ts > shipped copy-and-own test files > ci/bkit-test-awake.test.mjs passes when run on its own. The sub-test failed at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2308 with 'a hard timeout must kill the test command too' (alive: true) after 188 ms. The test sends SIGTERM then SIGKILL to the child's process group and polls isRunning(pid) for 40 x 25 ms. The commit under test changed no file near the awake script. Re-running only the failed jobs passed (attempt 2). The cause is unconfirmed; one candidate is that the 1-second poll window is too short on a loaded CI runner for the killed process to be reaped."}
 {"schema":3,"ts":1797678910494,"firstTs":1795578966322,"updates":2,"kind":"failure","key":"workflows-second-refused-close-reuses-pr-timeout","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"manage","step":"landing"},"references":["787","6b1598244","tmp/manage-1094/push-787.log"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The existing ship-close PR reuse test timed out in the changed-files gate.","description":"Recurred on 2026-12-19 in the pre-push suite for 6b1598244: 'a second refused close for one FID reuses the open ship-close PR' failed when git rev-parse ship-close/12-export-csv hit spawnSync ETIMEDOUT while the 1-minute load rose from 32 to 76. 10377 other tests passed. The identical push retried after the load fell passed. Earlier: the named pass timed out after 30 seconds and an isolated rerun of the unchanged case passed in 27.80 seconds. The cause is unconfirmed; both occurrences were under high machine load."}
+{"schema":3,"ts":1797807736584,"firstTs":1797807736584,"updates":1,"kind":"failure","key":"opencode-managed-block-import-collides-with-edited-driver","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1288","1288-opencode-v2-plugins","298d05771",".bkit/core/.opencode/plugin/bkit-gateguard.js",".bkit/core/engine/install/write.ts"],"category":"tooling","severity":"MEDIUM","summary":"bkit upgrade can leave an OpenCode plugin that fails to load: the managed block adds an import the edited driver also declares","description":"The 1288 build moves `import { fileURLToPath } from \"node:url\"` into the bkit:start/bkit:end block of bkit-gateguard.js and bkit-guardrails.js. An installed copy whose driver text matches no retired hash keeps its driver; when that driver already imports fileURLToPath (this repo's .opencode/plugin/bkit-gateguard.js does, below bkit:end), upgrade writes a second binding and the module fails to parse.","rootCause":"writeTier2 replaces only the managed block, so a new top-level binding in the block can collide with a name an edited driver declares","remediation":"keep new top-level bindings out of the managed block (resolve the plugin directory without a new import), and test upgrade of a 6.3.0 and an edited driver by loading the result","status":"OPEN"}
+{"schema":3,"ts":1797813694667,"firstTs":1797813694667,"updates":1,"kind":"failure","key":"manager-try-again-rerun-grants-no-fix-round","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-decision"},"references":["1288","1288-opencode-v2-plugins","1300","https://github.com/cbartens/bkit/issues/1300","docs/plans/202612/logs/1288-opencode-v2-plugins/build-decision-1-2.md",".bkit/core/workflows/bkit-build.md"],"category":"tooling","severity":"MEDIUM","summary":"A manager's Try again at a used-up verify loop re-runs the gate but grants no fix round, while the question promises one","description":"At a build.verify Decision Pause with the loop used up, the manager answered Try again. With no manager option, it was recorded through `decisions apply --by=rerun`. `decisions route` then printed granted: false and gateRerun: true, so only the gate re-ran. The gate stayed red, and Step 8 sub-step 10 sent the run back to a VERIFY_GAPS pause, not to Step 9. The question text says 'a fix round runs only if it is still red', but no fix round runs. Each further Try again loops the same way.","rootCause":"Only an owner answer through `decisions apply --by=owner` grants a used-up loop another allowance. A manager answer can be recorded only as headless or owner, so a manager's Try again never grants one.","remediation":"Fixed under #1300 (A manager's answer can only be recorded as headless or owner, https://github.com/cbartens/bkit/issues/1300): record a manager answer as by: manager and let a Try again grant the fix round its wording promises.","status":"OPEN"}
+{"schema":3,"ts":1797820025525,"firstTs":1797820025525,"updates":1,"kind":"failure","key":"later-group-takeover-invisible-to-gate-rerun","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-decision"},"references":["1288","1288-opencode-v2-plugins","1300","https://github.com/cbartens/bkit/issues/1300","docs/plans/202612/logs/1288-opencode-v2-plugins/build-decision-1-4.md",".bkit/core/workflows/bkit-build.md"],"category":"tooling","severity":"MEDIUM","summary":"A takeover task for a planned test that keeps a group's gate red cannot fix that gate: the group cap forces it into a later group, and the gate rerun ignores later groups","description":"Group 1's gate failed only on a type error inside a planned Task 2 test (TS2339 at gateguard-opencode.test.ts:1180). The Step 9 fixer may not rewrite a planned test, so the fix needs a takeover task whose TEST FIRST names the same test. Group 1 already held the 5-task cap, so the takeover (Task 7) went into group 2. At decision pause 4 a Try again then routed with granted: false, gateRerun: true and pendingTakeovers: false: the rerun only looks for pending takeovers in the current group, so it would re-run group 1's gate with the error still in place and loop back to the same pause. Recording the answer also needed `--point=build.verify` on `decisions apply --by=headless --answer=Q1=A`; without it the command exited 2 ('--by=headless needs --point').","rootCause":"`pendingTakeovers` in `decisions route` is scoped to the current group, and the group cap (`bkit.workflows.tasks.maxPerGroup`) stops a takeover from joining a full current group. No route lets a later group's takeover run before an earlier group's gate rerun.","remediation":"Open. Let a gate rerun run a pending takeover of a test owned by the current group, whatever group the takeover sits in, or let a takeover join a full current group above the cap. Related: #1300 (A manager's answer can only be recorded as headless or owner, https://github.com/cbartens/bkit/issues/1300).","status":"OPEN"}
+{"schema":3,"ts":1797823920219,"firstTs":1796686291963,"updates":2,"kind":"failure","key":"workflows-test-flush-refused-twice-git-timeout-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-group-gate"},"references":[".bkit/core/engine/commands/workflow/workflows.test.ts","docs/plans/202612/logs/1169-cut-hardening-stops/build-group-gate-2-2.md","docs/plans/202612/logs/1288-opencode-v2-plugins/build-group-gate-1-2.md"],"category":"flaky-test","severity":"MEDIUM","status":"OPEN","summary":"`bkit workflows handover > --flush refused by dev …` cases in `.bkit/core/engine/commands/workflow/workflows.test.ts` fail when their git subprocesses run out of the test's remaining time under heavy machine load; they pass on base and when run alone","description":"Build 1169 group 2 gate attempt 2 (2026-12-08): `--flush refused by dev twice for one FID publishes the second record through a PR` failed when `git rev-parse ship-failed/12-export-csv` timed out (spawnSync ETIMEDOUT, 13 ms of the test's 30 s left) at a 15-minute load average of about 69; the file alone passed 253/253. Build 1288 group 1 gate attempt 2 (2026-12-21) failed three cases the same way: `links the handover comment at dev once the PR merged`, `twice for one FID publishes the second record through a PR` and `onto a leftover ship-failed branch keeps the skip token on the pushed head`, each on `git worktree unlock … did not finish within 1 ms (the running test's remaining time)`. The gate had waited behind three other test runs at a load average of about 22; all three pass on base 0094b9a05 and the branch does not touch `workflows.ts`. The tests run many git subprocesses and have little slack under heavy machine load."}
+{"schema":3,"ts":1797826090379,"firstTs":1797826090379,"updates":1,"kind":"failure","key":"hand-finished-takeover-task-not-recognised-and-shifts-remediate-attempt","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["#1288","docs/plans/202612/logs/1288-opencode-v2-plugins/manual-finish-1288.md","docs/plans/202612/logs/1288-opencode-v2-plugins/build-plan-gaps-remediate-1-3-log.md",".bkit/core/workflows/bkit-build.md"],"category":"tooling","severity":"MEDIUM","status":"OPEN","summary":"A plan task fixed and ticked by hand during an owner-approved unstick is not counted as a takeover of the planned test it changes, and its remediate log, saved with no status row, makes the next `steps finish --attempt-of=build-plan-verify:current` refuse with exit 12","description":"Build 1288 group 1 (2026-12-21): under the owner's Q11 unstick, TASK 7 (a takeover of TASK 2's `skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo` test, listed by `tests plan-check` as task 7 from 2) was fixed by hand, ticked, and its log written as `build-plan-gaps-remediate-1-3-log.md` with no status row. The next fix round's `steps finish --attempt-of=build-plan-verify:current` derived attempt 2 and exited 12 (`attempt 2 is not the latest`), because the unrowed `-1-3` log sat one number above it. Retried with `--attempt=3`, it exited 11: the test differed from its recorded red baseline (blob 25693a03), since TASK 7 never ran the tests step that records a takeover. The engine then minted TASK 8 in a new group 3 to take the test over, and the hand fix had to be reverted so TASK 8 could redo it through the tests step. A hand unstick of a takeover task has no engine route that records it as a takeover."}
diff --git a/docs/migrations.md b/docs/migrations.md
index ed509cb15..34c24f3ec 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -24,6 +24,7 @@
 | Retired Codex guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.codex/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 6.2.0 driver, which turns every non-deny verdict into advisory context and so would run a `hold` verdict (the first call of an ask-tier command) → whole file replaced with the current template (`deny` and `hold` both emit `permissionDecision: "deny"`). An edited driver is kept; when it has no `"hold"` handling, install / upgrade prints the emit to add. | 6.2.0 | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/codex-6.2.0/`) |
 | Retired OpenCode guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.opencode/plugin/bkit-guardrails.js` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 6.2.0 driver (`1ce76d35…`, which calls `bkitGuardrails(tool, args)` without `sessionID` so held ask-tier and secret-read commands share one bucket across sessions) → whole file replaced with the current template (forwards `hookInput?.sessionID` and `event?.sessionID` to `bkitGuardrails(tool, args, sessionID)`). An edited driver is kept; when it has no `sessionID` forwarding, install / upgrade prints the argument to add. | 6.2.0 | `.bkit/core/engine/install/write.test.ts` |
 | Retired Codex and OpenCode rules drivers | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.codex/hooks/bkit-rules.cjs` (`bb7910c5…`) and `.opencode/plugin/bkit-rules.js` (`8eaea2dc…`) whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the `6.1.0-6.2.0` startup-only driver → whole file replaced with the current template (Codex `SessionStart` `source: "compact"` driver; OpenCode 1.x `session.compacted` and 2.x `session.compaction.ended` re-arming driver). Dry run records the same write. An edited stale driver is kept; install / upgrade prints the manual wiring fix, and an updated custom driver stays silent. | 6.1.0-6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Retired OpenCode v2 guardrails, gateguard and rules drivers | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `writeTier2`) | `.opencode/plugin/bkit-guardrails.js` (`92942053…` 6.3.0, `32893089…` pre-fix `dev`), `.opencode/plugin/bkit-gateguard.js` (`16e49cd0…`, 6.3.0 and pre-fix `dev`) and `.opencode/plugin/bkit-rules.js` (`b52025ac…` 6.3.0, `6b481eb5…` pre-fix `dev`) whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to one of those → whole file replaced with the current template (v2 `path` read key and repository root passed as `cwd` instead of the server's `process.cwd()`; v2.6.5 `{ types }` compaction stream). An edited driver is kept. | 6.3.0 | `.bkit/core/engine/install/write.test.ts` |
 | Lite workflows retired | `.bkit/core/engine/install/modules/core.ts` (`migrateRetiredLite`, called by `runBkitDocs`); `.bkit/core/engine/commands/install/uninstall.ts` (`CORE_TEMPLATE_DOCTRINE`) | Managed block stripped from `.bkit/lite.md` and `.agents/shortcuts.md`; consumer lines below `<!-- bkit:end -->` (minus the seeded `## Project Lite Workflows` / `## Project Shortcuts` headings) merge into `.bkit/lite.md` under the first line `<!-- bkit:retired-lite-stub -->`; the file is deleted when no lines remain; `.agents/shortcuts.md` deleted. A file with the sentinel and no managed block is the retired stub: silent, no write. No single managed block and no sentinel → left in place; install / upgrade prints the fix. Uninstall strips `.agents/shortcuts.md` like any managed doc and never touches the stub. | 5.1.0-6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Network allowlist moved to `.bkit/allowlist.json` | `.bkit/core/engine/install/network-allowlist.ts` (`writeNetworkAllowlist`, called by `runCoreModule` and `renderManagedOutputs`) | `.cursor/allowlist.json` whose path `.bkit/version` `canonicalHashes` records → deleted, because bkit owned the whole file and `.bkit/allowlist.json` replaces it. The hash prunes on the same run. An unrecorded file is left alone. | up to 5.2.4 | `.bkit/core/engine/install/network-allowlist.test.ts`; `.bkit/core/engine/install/modules/index.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired dev lock deleted | `.bkit/core/engine/install/modules/core.ts` (`migrateRetiredDevLock`, called by `runBkitDocs`) | `.bkit/.dev.lock` (a file; the repo-wide dev lock nothing reads any more) → deleted. A directory at that path is left alone. | up to 5.3.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
diff --git a/docs/testing.md b/docs/testing.md
index 815103515..4795dd017 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -932,7 +932,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/install/context-ci-workflow.test.ts` | Unit | `scopeCiRunLookups`: scopes the shipped `context=ci` and `context=e2e` CI-run lookups below `<!-- bkit:end -->` to the configured workflow file, keeps CR line endings, idempotent. Leaves a lookup inside the managed block, one that already names a workflow and a file without `bkit:end` unchanged; leaves an edited lookup, or every lookup when the workflow name is not a plain file name, and lists it as unscoped. |
 | `.bkit/core/engine/install/version-file.test.ts` (extended) | Unit | `.bkit/version` JSON parse (non-JSON reads as absent), `canonicalHashes` / `claudeAllowDerived` defaults, serialize round-trip, `mergeCanonicalHashes` (fresh entries overwrite; entries for paths no longer on disk and every `.agents/` entry are pruned and counted; ledger paths (`isSchemaLedger`) never hashed: existing pruned, fresh dropped). Both hash writers (install and upgrade) also re-record every rendered output from disk, and install adds a missing rendered entry even when it writes nothing else. The writers of the same merge are pinned in `install/modules/core.integration.test.ts` (a seeded stale entry is dropped by a core run) and `install/version-file.integration.test.ts` (a prune-only upgrade run is persisted; nothing is written when nothing changed). |
 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` | Integration | Claude GateGuard hook (`.claude/hooks/bkit-gateguard.cjs`, spawned as a real process): advisory / deny modes, dedup, docs/\*.md density advisory (path-scoped, segment match), `NotebookEdit` (`notebook_path`) payloads, and shell-edit targets sharing the edit tools' once-per-file warning record. |
-| `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | Unit | OpenCode GateGuard plugin: subagents included, advisory / deny modes, dedup, docs/\*.md density advisory, managed-block boundary (no `export` inside the marker region), twin parity vs the Claude hook; preparing advice leaves warning state unchanged, absolute and relative spellings of a path share one identity per session and agent, `off` writes no state, shell advice stays advisory under `deny`, and unavailable state falls back to the in-process set. |
+| `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | Unit | OpenCode GateGuard plugin: subagents included, advisory / deny modes, dedup, docs/\*.md density advisory, managed-block boundary (no `export` inside the marker region), twin parity vs the Claude hook; preparing advice leaves warning state unchanged, absolute and relative spellings of a path share one identity per session and agent, `off` writes no state, shell advice stays advisory under `deny`, unavailable state falls back to the in-process set, and a server whose `process.cwd()` is outside the repository still skips the `tmp/` checklist and holds an outside-repo write once. |
 | `.bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts` | Integration | Cursor GateGuard hook (`.cursor/hooks/bkit-gateguard.cjs`, spawned): advisory via `additional_context` on an allow, deny via `agent_message`, workspace-relative path resolution, `Delete` payloads, managed-block parity with the Claude twin; a shell target stays eligible after an edit reminder the host cannot confirm. |
 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | Integration | One GateGuard behaviour table asserted on all five hosts' generated hooks (template + `hooks/`, as install writes them) through per-host adapters — advisory content, docs density, dedup, modes, fail-open — plus the documented deviations; every host's block carries `gateguard-engine.js` verbatim. The shell corpus (exact targets, unknown-target notice, shared acknowledgement) runs through every shell adapter, OpenCode's included through a child-process runner that imports the rendered plugin and maps its first-call hold to `deny`, a fetch-plus-edit command that must carry the per-file checklist when it fits the host budget and otherwise the omission notice with the target left unacknowledged, and a serial cold-start case checks a maximum-input command (80 long multi-byte targets), the same command with a missing state folder (`unavailable-state`) and an edit run from a deleted working directory (`unavailable-cwd`) against min(1 second, a quarter of the host timeout) and the host's response budget. Scratch paths: an edit or create under the repo-root `tmp/` gets no advice on any host, `BKIT_GATEGUARD=deny` included, and a shell write there gets none on the five shell hosts, while `src/tmp/` still does; a write in a system temp folder is refused once, then runs with no checklist, and any other outside-repo retry carries the checklist. Fixture output proves emission only; whether a live model receives the advice before the pending edit stays unverified on every host. |
 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | Integration | Antigravity guardrails hook on the host's live-verified `{ toolCall, conversationId }` / `{ decision, reason }` contract: deny tier every time, ask tier → Antigravity `ask`, advisory tiers deny once then allow the identical retry through a lock-serialized atomic bounded (<= 32) SHA-256 digest array (parallel retry isolation, lock-break timeout, corrupt-file recovery, deduplicated GateGuard retry cleanup), other tools allowed, fail-open; `.bkit/allowlist.json` found from the plugin dir (payload `workspacePaths`, or the walk up to `.git`). `view_file` and `read_file` secret reads: `*.pem` / `*.p12` / `id_rsa` deny every time, `.env` / `.bkit/.env` / `.env.*` ask, ordinary files and `.env.example` allow; shipped `hooks.json` registers guardrails on `view_file\|read_file\|run_command`. Shell edits: `node dist/cli.js --version` and `python3 tools/gen.py` are not held, a stronger deny or ask decision is never downgraded by edit advice, an allowed fetch plus an edit emits both notices, multi-replace targets get the shared advice, and a target stays eligible when the retry transport cannot deliver it. |
@@ -948,7 +948,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/check-dist.integration.test.ts` | Integration | `scripts/gate/bkit-check-dist.mjs` in a scratch git repo: a staged edit with a matching staged `dist/` passes beside an unstaged engine edit; a stale staged `dist/` exits 1 with `[bkit] dist/ is stale`; the working tree's `dist/` bytes and `tmp/` stay untouched; a staged `dist/` file shadowed by a tab-named twin exits 1 as stale; a staged `dist/` that matches the build only through a `.gitattributes` filter exits 1 as stale; a staged `tsconfig.json` with `noEmit` and no staged `dist/` exits 1 with `[bkit] the staged tree compiles to no file under dist/`; `--ref=<commit>` judges that commit: a stale commit fails while the fix is staged, a correct commit passes beside an unrelated staged engine edit, a `--ref` value that is empty, starts with `-` or is not a commit exits 1 with `[bkit] --ref value is not a commit` and leaves no scratch folder; without `--ref` the index is read. |
 | `.bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts` | Integration | `tests/shell/setup_suite.bash` under a linked worktree's `GIT_DIR`: clears every `GIT_*` variable, fails and undoes a test's identity or `core.bare` write; a hanging bats test fails with `timeout after` under `CI=true`. |
 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | Integration | Cursor destructive-op / secret-exposure hook (`.cursor/hooks/bkit-guardrails.cjs`, spawned): the tiers judge the commands that run, not quoted text (a quoted commit message, `echo`, `grep` and `gh` body allowed; a force push inside `$(…)`, `bash -c` (also `bash -c -- '…'`), `eval`, `env -S`, `find -exec`, `function f { …; }`, a heredoc fed to `bash`, literal `echo` / `printf` / `cat <<` text piped into a shell, an `echo` in `<(…)` given to `bash` or `source`, or behind `timeout` / `env -u` / `nice` / `setsid` refused; `echo … \| grep` and `echo … \| cat` allowed; a command over 256 KiB cut on a character boundary); `rm -rf` of a root or home (also `//`, `/.`, behind `doas` or `busybox`) refused and of a project path allowed, a world-writable `chmod -R` of `/` (`777`, `0777`, `a+rwx`), `sudo` and `doas` as program or wrapper, `bkit tests jump` (refused on Codex only), every `git reset`, `git stash` and non-denied `git push` asked on Cursor, `cat .env` and `cat < .env`; the deny part spliced once into the Claude, Codex, Cursor and Antigravity hooks; curl-wget host allowlist read from the parsed curl / wget words only (a URL in a quoted `echo` is not a fetch; one after `--` or behind `timeout` / `env -u` is), private-key and `.env` reads, managed-block boundary. Shell-edit advice from the known-writers table: each writer names its target (`perl -lpi` and `-0777pi` too), a variable target (also `find -exec sed -i … {} +`) warns without a name, `git -C sub apply` warns, `node` / `python3` script runs, `prettier --check` and `git checkout -b` are silent; the analysis bounds and the output budget; `guardrails-shell.js` is at most 1433 lines; live visibility on any host stays unverified. |
-| `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Integration | The five hosts' guardrails hooks as install renders them: `composeAdvice` gives Codex, Cursor and Antigravity one advice text for deny, ask, secret, fetch and edit apart from the host name, and a long fetch command is cut inside the 2000-byte budget; the Claude hook prints a deny JSON and exits 0 for an `env -u FOO` force push and no deny for a quoted one; the OpenCode plugin, run in process on 1.x and 2.0 payloads, throws for that force push, returns for `git status` and returns when it errors, holds a first `sed -i` of an agent-read file once with the shell-edit notice, the per-file checklist and the retry line, runs the identical retry, and acknowledges the checklist a fetch-plus-edit hold showed; one command table gets the same refuse-or-allow verdict on all five hosts, with ask on Cursor and Antigravity, a first-call hold and an identical-retry pass on Codex for every `git reset`, `git stash` and non-denied `git push`, and the Codex-only `bkit tests jump` deny; private-key shell commands: Codex denies each command that prints a key's content or sends it off the machine (`git show`, `dd`, `openssl` encoders, `@file` uploads, `scp` to a host, globs that can match a key) and does not deny one that uses, writes, edits in place or names a key file, Cursor and Antigravity ask on every command that names a key file (`id_ed25519`, `*.key` and key globs included), and Claude Code and OpenCode allow; `classifyShell`, loaded from the rendered Cursor block, gives `deny` for `codex` and `secret` for `cursor` and `antigravity` from the host argument alone; an argv-array command (`["bash", "-lc", "git push -f origin dev"]`) is refused on Claude, Codex and Antigravity and a quoted array element is not. No test starts a host session. |
+| `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Integration | The five hosts' guardrails hooks as install renders them: `composeAdvice` gives Codex, Cursor and Antigravity one advice text for deny, ask, secret, fetch and edit apart from the host name, and a long fetch command is cut inside the 2000-byte budget; the Claude hook prints a deny JSON and exits 0 for an `env -u FOO` force push and no deny for a quoted one; the OpenCode plugin, run in process on 1.x and 2.0 payloads, throws for that force push, returns for `git status` and returns when it errors, reads the v2 `path` and v1 `filePath` keys of a `read` (`.env` held once, `*.pem` denied), resolves the repo allowlist and a linked-worktree `workdir` when `process.cwd()` is outside the repo, holds a first `sed -i` of an agent-read file once with the shell-edit notice, the per-file checklist and the retry line, runs the identical retry, and acknowledges the checklist a fetch-plus-edit hold showed; one command table gets the same refuse-or-allow verdict on all five hosts, with ask on Cursor and Antigravity, a first-call hold and an identical-retry pass on Codex for every `git reset`, `git stash` and non-denied `git push`, and the Codex-only `bkit tests jump` deny; private-key shell commands: Codex denies each command that prints a key's content or sends it off the machine (`git show`, `dd`, `openssl` encoders, `@file` uploads, `scp` to a host, globs that can match a key) and does not deny one that uses, writes, edits in place or names a key file, Cursor and Antigravity ask on every command that names a key file (`id_ed25519`, `*.key` and key globs included), and Claude Code and OpenCode allow; `classifyShell`, loaded from the rendered Cursor block, gives `deny` for `codex` and `secret` for `cursor` and `antigravity` from the host argument alone; an argv-array command (`["bash", "-lc", "git push -f origin dev"]`) is refused on Claude, Codex and Antigravity and a quoted array element is not. No test starts a host session. |
 | `.bkit/core/engine/install/modules/core.test.ts` (authoring pointers) | Unit | The shipped rules and every audit and plan template keep their authoring pointer in the editor note, apart from the filling-agent rules; no retired `lite.md` pointer remains. |
 | `.bkit/core/engine/install/modules/core.integration.test.ts` (shell advice) | Integration | Fresh install and upgrade of the shared hook behavior in a real temporary consumer: managed shell advice arrives, customised outer driver bytes and a custom Claude registration group are preserved, and `authoring.md` resolves locally. Upgrade from the shipped registrations (Claude, Cursor and Antigravity) is covered: the old shipped gateguard entries are replaced, not duplicated. |
 | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | Integration | Claude and Cursor `bkit-preflight.sh` as generated (spawned under bash): the rules-read advisory on an IDE session and merged with the tracker guard result in the one session-start document on a cloud session, missing key / issue hard-stops in each host's output shape, Cursor background-agent `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` check against `.bkit/allowlist.json` `widenedFingerprint` (silent on match, warns once on unset/differing/malformed without blocking, skips when `widenedFingerprint` or `jq` is absent), the shared `preflight-tracker.sh` guard carried verbatim (GitHub, Linear by state category, Jira through `bkit issues fetch`, no-id sessions unguarded, a `GITHUB_ISSUE_ID` that is not digits stopped before any API call, an unknown `bkit.tracker.default` stopped naming the value and the valid names). |
@@ -961,7 +961,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/checks/tips/catalogue.test.ts` | Unit | Catalogue invariants (unique ids, valid `.bkit/templates/` paths in `ask`, `.bkit/*.md` `§` headings in `steps`, per-workflow lead tips); `serena` firing until every installed host and `.serena/project.yml` are configured, resolving per-host targets (`agy mcp add` and `scripts/serena/bkit-serena.*`) or copy-only `project.yml`; `codex-mcp-approval` firing on `mcp-servers`-listed Codex tables missing `default_tools_approval_mode = "approve"` and resolving unapproved server names; `mcp-scope` firing across all five repo-local MCP files (including Antigravity plugin `mcp_config.json`) and resolving only offending files; `launchd` firing on `darwin` whenever any host is installed; `pre-push-pr-conflict`, `project-docs`, `bkit-upgrade`, `project-goals` and `share-friction`. |
 | `.bkit/core/engine/audits/repo/rules-sync.test.ts` (`Project Goals`) | Unit | The shipped `.bkit/core/.agents/rules.md` holds `## Project Rules`, `## Project Goals` and `## Project Settings` in that order below `bkit:end`, with no goal bullet and no project rule outside an HTML comment. |
 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | Unit | `scripts/gate/bkit-text-ceiling.mjs check` fails above the ceiling (naming total, ceiling, grown files and the update command), passes at it, fails below it (naming `lower`); `update` without a reason, `update` from a non-terminal caller (no flag or variable skips this) and `lower` when above refuse and leave the record unchanged (with `lower` naming the owner-only update without a ready-to-paste command); the typed confirmation accepts only the word `UPDATE`, and a closed input (EOF) counts as declined and leaves the record unchanged; `update` at a terminal shows the old ceiling, the signed change and the new ceiling on one aligned line per folder and writes only after the typed confirmation; `check` run through a symlinked script path (including with `--preserve-symlinks-main` as a flag or in `NODE_OPTIONS`) exits 1 above the ceiling; `update` with no total above its ceiling refuses before asking (naming `lower` when a total is below) and, in a real temp git repo, names another worktree whose total is above its ceiling with a `cd` command; a missing or empty folder and an invalid-JSON record outside a merge fail with one line naming the record path read; in real temp git repos, `lower` settles a merge or rebase record conflict to the current total with the higher side's reason (ours on a tie) and leaves the record unstaged, applies the merge rule to a rebase that carries a raise above ours' ceiling, refuses (record bytes unchanged) a total above the merge rule, above the higher side when both sides raised, or above the smaller of ours and ours + theirs - base in a revert, cherry-pick, `git apply -3` or `git am -3`, and in a revert or `cherry-pick -n` while a rebase is paused, and refuses while a prompt file is unmerged, record in conflict or not; `lower` and `update` count the staged text (a staged new file and a file deleted on disk but still in the index count, an unstaged edit or new file does not and is named as not counted, a line-ending rule alone names nothing, a folder with files on disk and none staged is refused with the `git add` hint, a leaked `GIT_DIR` does not change which index is counted), `lower` names every counted staged change not yet committed and prints no such note when the index equals `HEAD`, so a record it writes passes `check` on a commit that carries those changes; `check` inside a git repo counts disk and fails below on an unstaged shrink; a record checked out from one side but still unmerged counts as a conflict; `check` and `update` on a conflicted record name `lower`; growth names only files that grew since the record's last commit, and falls back to the largest files when the record commit is a shallow-clone boundary; bkit's own folders sit at the committed ceilings. |
-| `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | Integration | The rules-read advisory across JS/TS host hooks: the OpenCode plugin driven through both the 1.x `server()` and 2.0 `setup()` shapes, Codex `bkit-rules.cjs` (`PreToolUse` `additionalContext` once per session), and Antigravity `bkit-rules.cjs` (`SessionStart` `injectSteps` once per conversation suppressing repeat / `PreToolUse`, plus `PreToolUse` deny-once fallback storing a one-way digest and never a raw command line) — unwritable state dir fallback, fail-open, no `AGENTS.md`; the shell and JS parts hold the byte-identical advisory string. |
+| `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | Integration | The rules-read advisory across JS/TS host hooks: the OpenCode plugin driven through both the 1.x `server()` and 2.0 `setup()` shapes (2.x compaction through the v2.6.5 `{ types }` event stream), Codex `bkit-rules.cjs` (`PreToolUse` `additionalContext` once per session), and Antigravity `bkit-rules.cjs` (`SessionStart` `injectSteps` once per conversation suppressing repeat / `PreToolUse`, plus `PreToolUse` deny-once fallback storing a one-way digest and never a raw command line) — unwritable state dir fallback, fail-open, no `AGENTS.md`; the shell and JS parts hold the byte-identical advisory string. |
 | `.bkit/core/engine/render/parts.test.ts` | Unit | `renderParts` part-line splicing (JS and shell markers, no nesting, missing part throws); the host hook templates splice parts only inside the managed block, every part is used by two or more hosts, and every generated hook passes `node --check` / `bash -n`. |
 | `.bkit/core/engine/install/modules/index.integration.test.ts` | Integration | One canonical permission-gate table asserted across Claude `settings.json`, OpenCode `opencode.json`, Cursor `bkit-guardrails.cjs` and Codex `bkit-guardrails.cjs` — same verdict for every destructive command on all four hosts, every `git reset`, `git stash` and non-denied `git push` asking (Codex: held once, the retry runs) while the force-push deny stays; secret reads asserted on Antigravity, Cursor and OpenCode `bkit-guardrails.cjs` (Codex has no file-read tool, so its reads are shell commands); Codex denies a shell command that prints or sends a private key's content (`it.each` over the exposing and the use-write-or-name commands) and keeps `.env` reads advisory. Plus shell-as-edit-channel advisories, curl / wget host matching, every hook finding `.bkit/allowlist.json` from payload dirs whatever its cwd, every reader host's install writing it (and moving a recorded `.cursor/allowlist.json`), and the documented per-host divergences. Codex install writes `.codex/rules/bkit.rules`, `bkit check` reports a hand edit as drift, and uninstall removes it while keeping another file in `.codex/rules/`. |
 | `.bkit/core/engine/install/shell-permissions.test.ts` | Unit | The hard-deny rows rendered into each host's own deny list (Claude `permissions.deny`, OpenCode `permission.bash`, Codex `.codex/rules/bkit.rules` from `buildCodexRules`, Cursor `.cursor/cli.json` from `buildCursorShellDeny`) agree with `classifyShell` on every canonical command, with each host's hook-only gaps declared; `verifyShellPermissionParity` reports a row that is neither rendered nor on the host's hook-only list. Every Codex `match` example is denied by `classifyShell` and every `not_match` example is not; every Cursor entry denies its own sample under Cursor's matcher. No rendered row denies what the hook allows: `rm -rf` and `chmod -R 777` below the root or home folder, `git push origin HEAD`, `git stash list` and a commit whose quoted message ends in `-n` pass; the bare root and home forms and `git stash drop` / `clear` stay denied. |
@@ -1079,8 +1079,8 @@ const violations = runGrader({ parentSha, phase: "ship", gitAdapter: realGitAdap
 | install-flag selection and `bkit doctor` / `bkit status` | `.bkit/core/engine/cli.test.ts` (plan-v4-3 Task 4.1) | additive install; doctor / status verbs |
 | OpenCode manifest round-trip | `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | install → zero drift → uninstall → zero `.opencode/` footprint |
 | OpenCode reconverge on upgrade | `.bkit/core/engine/install/write.integration.test.ts` | consumer keys in `opencode.json` survive; bkit keys reconverged |
-| GateGuard OpenCode plugin | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | advisory fires, subagents included, dedup, docs density advisory, managed-block boundary |
-| Guardrails OpenCode plugin | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts` | throws for a deny-tier command, returns for a safe one and on its own error; holds a shell edit once with the shell-edit notice and the per-file checklist, then runs the identical retry; install writes, lists and removes `bkit-guardrails.js` |
+| GateGuard OpenCode plugin | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | advisory fires, subagents included, dedup, docs density advisory, managed-block boundary, `process.cwd()` outside the repo |
+| Guardrails OpenCode plugin | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts` | throws for a deny-tier command, returns for a safe one and on its own error; v2 `path` read key and repo root from the plugin location; holds a shell edit once with the shell-edit notice and the per-file checklist, then runs the identical retry; install writes, lists and removes `bkit-guardrails.js` |
 | GateGuard markered-text | `.bkit/core/engine/install/modules/claude.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | install and upgrade engines: fresh install writes the slash-comment block, a marker-less consumer file gets the block appended, upgrade round-trip refreshes the block while preserving consumer content outside it |
 | no generated shell fetch allows | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | install writes no `curl *{domain}*` / `wget *{domain}*` allows; consumer `allowed-domains` reach only the fetch tool (`webfetch`, decision 551) |
 | legacy substring fetch grants detector | `.bkit/core/engine/checks/before/files.test.ts` | `opencode-substring-fetch-grants` lists each substring `curl` / `wget` allow with its removal action; grants are reported, never rewritten |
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
diff --git a/tests/fixtures/opencode-6.3.0/bkit-gateguard.js.txt b/tests/fixtures/opencode-6.3.0/bkit-gateguard.js.txt
new file mode 100644
index 000000000..fe6dc0340
--- /dev/null
+++ b/tests/fixtures/opencode-6.3.0/bkit-gateguard.js.txt
@@ -0,0 +1,311 @@
+// bkit-gateguard.js — bkit GateGuard plugin for opencode.
+//
+// Fires on opencode's tool hooks. On the FIRST touch of a given file in a session it
+// delivers an investigation checklist into the model's tool result so the next edit is
+// made with the investigation done. A second class of paths — quality-gate configs —
+// gets a stronger "fix the code, don't weaken the gate" advisory.
+// A write to a not-yet-existing path gets the reuse-over-duplicate checklist (rules.md
+// "Improve over duplicate") instead of the read-this-file checklist.
+//
+// CONTRACT — do not regress:
+//   - ADVISORY BY DEFAULT: appends the checklist to the tool RESULT in the
+//     after-execute hook — never blocks. The before-execute hook is block-or-allow
+//     only (return = allow, throw = block) and has no "inject context without
+//     blocking" primitive, so it is reserved for deny mode; the after hook's result
+//     (`event.result.content` on 2.0, `output.output` on 1.x) is the channel the host
+//     reads back into the model's tool result. stderr is NOT a model channel on 2.0's
+//     detached server.
+//
+//   - FAIL OPEN: top-level try/catch swallows every error except the deny-mode throw.
+//   - SUBAGENTS INCLUDED: a subagent edit is an edit. Dedup is per (session, file)
+//     and a subagent runs in its own session, so it gets its own checklist.
+//   - DEDUP: warns once per (session, file); state lives in OS temp dir keyed by
+//     sessionID and is GC'd after 24h. Never writes into the consumer repo.
+//
+// MODES (BKIT_GATEGUARD env var):
+//   - unset / anything else → advisory  (append context to the tool result, never block)  [DEFAULT]
+//   - "off"                 → disabled  (no-op)
+//   - "deny"                → deny the FIRST touch per file by throwing with the checklist
+//                             as the reason; allow the retry (dedup). Opt-in.
+//
+//   BKIT_ALLOW_CONFIG_EDIT=1 → suppress the gate-config advisory (sanctioned edit).
+//
+// opencode tool names: the edit surface is `write`, `edit` and `patch` (`apply_patch`
+// on 1.x model-specific tool sets). `patch` carries a multi-file patch in `patchText`,
+// so one call can touch several files. The terminal tool (`shell` in v2, `bash` before
+// v2) is NOT guarded.
+//
+// The engine inside the managed block is generated at install from bkit's
+// `core/hooks/gateguard-engine.js`, the same source as the Claude, Cursor and Codex hooks.
+//
+// OWNERSHIP: everything between the markers below is bkit-managed and is
+// overwritten on every `bkit install` / `bkit upgrade`. It is a pure advisory
+// engine only — no client calls, no stderr write, no throw — so it composes
+// with your own checks in the exported plugin that follows the managed block,
+// without bkit's block needing to know about them.
+
+// bkit:start
+
+// {{BKIT_MANAGED_MARKER}}
+
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import * as crypto from "node:crypto";
+import { createRequire } from "node:module";
+
+const require = createRequire(import.meta.url);
+
+// opencode edit-like tool names, lowercase in opencode's plugin API.
+// The terminal tool (`shell` in v2, `bash` before v2) is NOT in this list.
+const EDIT_TOOLS = new Set(["write", "edit", "patch", "apply_patch"]);
+
+// The plugin process outlives a tool call, so a deny whose state file cannot be written is
+// remembered in process and the retry passes.
+const GATEGUARD_PROCESS_PERSISTS = true;
+
+// {{BKIT_PART guardrails-advice.js}}
+
+// {{BKIT_PART gateguard-engine.js}}
+
+// {{BKIT_PART guardrails-context.js}}
+
+// {{BKIT_PART antigravity-hook.js}}
+
+// {{BKIT_PART guardrails-retry.js}}
+
+// Pure: takes the tool name, the already-extracted file path, and the session id
+// (plus an optional new-file override for patch `*** Add File:` targets);
+// returns the advisory to emit or null. Never touches opencode's client, stderr,
+// or the throw path — the driver below owns all three, so it can fold in its own
+// checks without bkit's block needing to change.
+function bkitGateguard(toolName, filePath, sessionId, isNewOverride) {
+  if (!EDIT_TOOLS.has(toolName)) return null;
+  // A write to a not-yet-existing path is a NEW file and gets the reuse checklist.
+  const isNewFile =
+    isNewOverride ??
+    (toolName === "write" && typeof filePath === "string" && !fs.existsSync(filePath));
+  return firstTouchAdvice(filePath, sessionId, isNewFile);
+}
+
+// bkit:end
+
+// ---------------------------------------------------------------------------
+// Driver — the one export shape OpenCode 1.x and 2.0 both load.
+//
+//   - OpenCode 2.0 reads the default export's `id` and `setup()` and registers
+//     `ctx.tool.hook("execute.before", …)` (deny) and `ctx.tool.hook("execute.after", …)`
+//     (advisory). The event carries the tool name / arguments / session id as
+//     `event.tool` / `event.input` / `event.sessionID`; the after event also carries a
+//     mutable `event.result` the host reads back into the model's tool result.
+//   - OpenCode 1.18.29+ calls the default export's `server()` and uses the returned
+//     `"tool.execute.before"` / `"tool.execute.after"` hooks, whose arguments are
+//     `(input, output)` — tool args on `output.args`, result text on `output.output`.
+//
+// Both call the same bkitGateguard() engine above, so advisory / deny / off behaviour
+// is identical across the two. The file deliberately imports NOTHING from
+// `@opencode/plugin`: the engine needs nothing from it, and that package only exists
+// on 2.0 — importing it would break the module load on 1.x.
+//
+// OpenCode 1.x earlier than 1.18.29 expects a FUNCTION default export; this file ships
+// the object form the 2.0 loader requires. On such a release, delete and reinstall the
+// plugin, or hand-port this driver to the function shape.
+// ---------------------------------------------------------------------------
+
+const PATCH_TOOLS = new Set(["patch", "apply_patch"]);
+
+/** Edit-tool args → the target file path, across 1.x and 2.0 argument keys. */
+function gateGuardFilePath(input) {
+  return input && typeof input === "object"
+    ? (input.path ?? input.filePath ?? input.file_path)
+    : undefined;
+}
+
+// `patch` takes one `patchText` argument: a multi-file envelope of
+//   *** Add File: <path> | *** Update File: <path> (optional *** Move to: <path>) | *** Delete File: <path>
+// Returns [{ file, isNew }] in patch order; [] for a missing, non-string or unparseable patch.
+function parsePatchTargets(patchText) {
+  if (typeof patchText !== "string") return [];
+  const out = [];
+  for (const line of patchText.split("\n")) {
+    const m = /^\*\*\* (Add File|Update File|Delete File|Move to):\s*(.+?)\s*$/.exec(line);
+    if (m) out.push({ file: m[2], isNew: m[1] === "Add File" });
+  }
+  return out;
+}
+
+/** Every file one edit-tool call touches: all patch targets, or the single path. */
+function gateGuardTargets(tool, input) {
+  if (PATCH_TOOLS.has(tool)) {
+    const patchText =
+      input && typeof input === "object" ? (input.patchText ?? input.patch_text) : undefined;
+    return parsePatchTargets(patchText);
+  }
+  const file = gateGuardFilePath(input);
+  return typeof file === "string" ? [{ file, isNew: undefined }] : [];
+}
+
+/** True only for this plugin's deny-mode throw and its edit-tier refusals, so fail-open swallows nothing else. */
+function isDenyThrow(err) {
+  return (
+    err instanceof Error &&
+    (err.bkitEditTier === true ||
+      (process.env.BKIT_GATEGUARD === "deny" && err.message.includes("[bkit GateGuard]")))
+  );
+}
+
+/** Throws the edit-tier refusal for the first target that has one (a live file, a ledger, a workflow file or a path outside the repository). */
+function refuseEditTier(targets, sessionID) {
+  for (const { file } of targets) {
+    const gate = editTierGate(file, sessionID, undefined, undefined, "opencode");
+    if (!gate) continue;
+    const refusal = new Error(gate.reason);
+    refusal.bkitEditTier = true;
+    throw refusal;
+  }
+}
+
+// opencode's advisory rides execute.after, by which point a `write` has already created
+// the file, so `firstTouchAdvice`'s existsSync new-file test can no longer see that it
+// was new. execute.before snapshots existence per call id; execute.after reads it back.
+// Bounded: a call that never reaches after (a deny-mode throw) is dropped on overflow.
+const NEW_FILE_BY_CALL = new Map();
+
+function snapshotNewFile(callID, tool, filePath) {
+  if (callID === undefined || tool !== "write" || typeof filePath !== "string") return;
+  if (NEW_FILE_BY_CALL.size > 256) NEW_FILE_BY_CALL.clear();
+  NEW_FILE_BY_CALL.set(callID, !fs.existsSync(filePath));
+}
+
+function takeNewFile(callID) {
+  const isNew = NEW_FILE_BY_CALL.get(callID);
+  NEW_FILE_BY_CALL.delete(callID);
+  return isNew === true;
+}
+
+/**
+ * DENY MODE (execute.before — the only hook that can block). First touch of a file
+ * per session throws the checklist as the reason; the dedup lets the retry through.
+ * The before hook sees the file before a write creates it, so existence is accurate.
+ * A multi-file patch checks every target (each is marked warned) and throws once with
+ * all their checklists, so the retry is not blocked again file by file.
+ */
+function denyFirstTouch(tool, targets, sessionID) {
+  if (process.env.BKIT_GATEGUARD !== "deny") return;
+  const contexts = [];
+  for (const { file, isNew } of targets) {
+    const result = bkitGateguard(tool, file, sessionID, isNew);
+    if (result && result.mode === "deny") contexts.push(result.context);
+  }
+  if (contexts.length > 0) throw new Error(contexts.join("\n\n"));
+}
+
+/**
+ * ADVISORY MODE (execute.after). Returns the checklist to append to the tool result,
+ * or null when off / deny / already warned / no advice for any target. `isNewFile` is
+ * the pre-write snapshot (see NEW_FILE_BY_CALL), not the post-write filesystem; a patch
+ * target carries its own new-file flag from its `*** Add File:` header.
+ */
+function advisoryFor(tool, targets, sessionID, isNewFile) {
+  const mode = process.env.BKIT_GATEGUARD;
+  if (mode === "off" || mode === "deny") return null;
+  if (!EDIT_TOOLS.has(tool)) return null;
+  // Every target is prepared (nothing recorded); only complete blocks inside the OpenCode
+  // budget are shown and acknowledged. Alias spellings of one file share one identity.
+  const blocks = [];
+  const seen = new Set();
+  for (const target of targets) {
+    const prepared = prepareAdvice(target.file, sessionID, target.isNew ?? isNewFile);
+    if (!prepared || seen.has(prepared.key)) continue;
+    seen.add(prepared.key);
+    blocks.push(prepared);
+  }
+  const delivered = deliverAdvice(blocks, ADVICE_BUDGETS.opencode, true);
+  return delivered ? delivered.context : null;
+}
+
+/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
+async function bkitGateGuardBeforeV1(hookInput, output) {
+  try {
+    const { tool, sessionID, callID } = hookInput ?? {};
+    if (!EDIT_TOOLS.has(tool)) return;
+    const targets = gateGuardTargets(tool, output?.args);
+    snapshotNewFile(callID, tool, targets[0]?.file);
+    refuseEditTier(targets, sessionID);
+    denyFirstTouch(tool, targets, sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+/** OpenCode 1.x after hook: append the checklist to `output.output`, the result text. */
+async function bkitGateGuardAfterV1(hookInput, output) {
+  try {
+    const { tool, sessionID, callID, args } = hookInput ?? {};
+    const isNewFile = takeNewFile(callID);
+    if (!EDIT_TOOLS.has(tool)) return;
+    if (!output || typeof output !== "object") return;
+    const context = advisoryFor(
+      tool,
+      gateGuardTargets(tool, args ?? output.args),
+      sessionID,
+      isNewFile,
+    );
+    if (!context) return;
+    const existing = typeof output.output === "string" ? output.output : "";
+    output.output = existing.length > 0 ? `${existing}\n\n${context}` : context;
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+/** OpenCode 2.0 before hook: one event, tool args on `event.input`. Snapshot + deny. */
+async function bkitGateGuardBeforeV2(event) {
+  try {
+    const tool = event?.tool;
+    if (!EDIT_TOOLS.has(tool)) return;
+    const targets = gateGuardTargets(tool, event?.input);
+    snapshotNewFile(event?.id, tool, targets[0]?.file);
+    refuseEditTier(targets, event?.sessionID);
+    denyFirstTouch(tool, targets, event?.sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+/** OpenCode 2.0 after hook: append the checklist to `event.result.content`. */
+async function bkitGateGuardAfterV2(event) {
+  try {
+    const tool = event?.tool;
+    const isNewFile = takeNewFile(event?.id);
+    if (!EDIT_TOOLS.has(tool)) return;
+    if (event?.status !== "completed" || !event.result) return;
+    const context = advisoryFor(
+      tool,
+      gateGuardTargets(tool, event?.input),
+      event?.sessionID,
+      isNewFile,
+    );
+    if (!context) return;
+    const content = Array.isArray(event.result.content) ? event.result.content : [];
+    event.result.content = [...content, { type: "text", text: context }];
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+const bkitGateGuardPlugin = {
+  id: "bkit-gateguard",
+  async setup(ctx) {
+    await ctx.tool.hook("execute.before", bkitGateGuardBeforeV2);
+    await ctx.tool.hook("execute.after", bkitGateGuardAfterV2);
+  },
+  async server() {
+    return {
+      "tool.execute.before": bkitGateGuardBeforeV1,
+      "tool.execute.after": bkitGateGuardAfterV1,
+    };
+  },
+};
+
+export default bkitGateGuardPlugin;
diff --git a/tests/fixtures/opencode-6.3.0/bkit-guardrails.js.txt b/tests/fixtures/opencode-6.3.0/bkit-guardrails.js.txt
new file mode 100644
index 000000000..e255172b1
--- /dev/null
+++ b/tests/fixtures/opencode-6.3.0/bkit-guardrails.js.txt
@@ -0,0 +1,202 @@
+// bkit-guardrails.js — bkit shell deny and refuse-once gates for opencode.
+//
+// Fires before every `read` and `webfetch` call (an env file and a host off the network
+// allowlist are refused once, a private-key file every time) and before every terminal
+// command (`shell` in v2, `bash` before v2), and evaluates the
+// tiers through `classifyShell` using the shared quote-aware parser (`shell-lex.js`,
+// `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
+// production-tier commands throw every time; a refuse-once command throws on its first call
+// and its identical retry in the same session runs, through the hold-once store
+// (`antigravity-hook.js`) and the private retry log (`guardrails-retry.js`).
+//
+// CONTRACT — do not regress:
+//   - REFUSE BY THROWING: the before-execute hook is block-or-allow (return = allow,
+//     throw = block); the thrown message is the reason the model reads.
+//   - FAIL OPEN: every other runtime error is swallowed and the command runs.
+//
+// OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on
+// every `bkit install` / `bkit upgrade`. It is a decision engine with no client calls
+// or throws, so it composes with your own checks in the exported plugin below.
+
+// bkit:start
+
+// {{BKIT_MANAGED_MARKER}}
+
+import * as fs from "node:fs";
+import { createRequire } from "node:module";
+import * as os from "node:os";
+import * as path from "node:path";
+import * as crypto from "node:crypto";
+
+const require = createRequire(import.meta.url);
+
+// opencode terminal tool names: `shell` in v2, `bash` before v2.
+const SHELL_TOOLS = new Set(["shell", "bash"]);
+
+// {{BKIT_PART guardrails-advice.js}}
+
+// {{BKIT_PART shell-lex.js}}
+
+// {{BKIT_PART guardrails-cmd.js}}
+
+// {{BKIT_PART guardrails-shell.js}}
+
+// {{BKIT_PART guardrails-deny.js}}
+
+// {{BKIT_PART guardrails-tiers.js}}
+
+// {{BKIT_PART guardrails-read.js}}
+
+// {{BKIT_PART guardrails-context.js}}
+
+// {{BKIT_PART antigravity-hook.js}}
+
+// {{BKIT_PART guardrails-retry.js}}
+
+if (typeof lexShell !== "function") {
+  throw new Error("bkit: unrendered hook template");
+}
+
+/** The refusal text for a `read` of a private-key file (every time) or an env file (once), else null. */
+function guardRead(input, sessionID) {
+  const v = classifyRead(input.filePath);
+  if (!v) return null;
+  const read = readVerdict(v, "opencode", {
+    hookCtx: hookContext({}),
+    session: sessionID,
+  });
+  return read.allow ? null : read.reason;
+}
+
+/** The refusal text for the first `webfetch` of a host off the network allowlist, else null. */
+function guardFetch(input, sessionID) {
+  const url = String(input.url || "");
+  const ctx = withGuardContext(hookContext({}));
+  const cmds = [{ program: "curl", words: ["curl", url] }];
+  if (curlWgetHostAllowed(cmds, ctx.dirs)) return null;
+  const v = {
+    tier: "refuse-once",
+    id: "fetch",
+    kind: "fetch",
+    what: "an outbound fetch to a host off the network allowlist",
+  };
+  const command = `webfetch ${url}`;
+  const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
+    command,
+    ctx,
+    reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
+  });
+  const held = holdOrRetry(
+    "guardrails",
+    sessionID,
+    JSON.stringify([process.cwd(), command]),
+    advice.text,
+    {
+      host: "opencode",
+      session: sessionID,
+      cwd: process.cwd(),
+      fid: ctx.guard.fid,
+      rule: v.id,
+      command,
+    },
+    ctx.guard,
+  );
+  return held.allow ? null : held.reason;
+}
+
+/**
+ * Takes the tool name, its arguments and optional session id; returns the refusal text
+ * for a command `classifyShell` blocks or holds once, a `read` or `webfetch` it refuses,
+ * or null when allowed.
+ */
+function bkitGuardrails(toolName, args, sessionID) {
+  const input = args && typeof args === "object" ? args : null;
+  if (!input) return null;
+  if (toolName === "read") return guardRead(input, sessionID);
+  if (toolName === "webfetch") return guardFetch(input, sessionID);
+  if (!SHELL_TOOLS.has(toolName)) return null;
+  const cmd = shellCommandText(input.command);
+  if (typeof cmd !== "string") return null;
+  const c = cmd.trim();
+  if (!c) return null;
+  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
+  const ctx = withGuardContext(hookContext({ cwd: workdir }));
+  const v = classifyShell(c, "opencode", ctx);
+  if (!v) return null;
+  const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
+    command: c,
+    ctx,
+    reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
+  });
+  if (v.tier === "deny") return advice.text;
+  if (v.tier !== "refuse-once") return null;
+  const dir = workdir ? path.resolve(workdir) : process.cwd();
+  const held = holdOrRetry(
+    "guardrails",
+    sessionID,
+    JSON.stringify([dir, c]),
+    advice.text,
+    { host: "opencode", session: sessionID, cwd: dir, fid: ctx.guard.fid, rule: v.id, command: c },
+    ctx.guard,
+  );
+  return held.allow ? null : held.reason;
+}
+
+// bkit:end
+
+// ---------------------------------------------------------------------------
+// Driver — the one export shape OpenCode 1.x and 2.0 both load.
+//
+//   - OpenCode 2.0 reads the default export's `id` and `setup()` and registers
+//     `ctx.tool.hook("execute.before", …)`. The event carries the tool name and arguments
+//     as `event.tool` / `event.input`.
+//   - OpenCode 1.18.29+ calls the default export's `server()` and uses the returned
+//     `"tool.execute.before"` hook, whose arguments are `(input, output)`, tool args on
+//     `output.args`.
+//
+// The file imports NOTHING from `@opencode/plugin`: that package only exists on 2.0, and
+// importing it would break the module load on 1.x.
+// ---------------------------------------------------------------------------
+
+/** Marks this plugin's own refusal, so fail-open swallows every other error. */
+class BkitGuardrailsDeny extends Error {}
+
+function isDenyThrow(err) {
+  return err instanceof BkitGuardrailsDeny;
+}
+
+/** Throws the refusal for a denied or held command; returns for every other command. */
+function refuseDenied(tool, args, sessionID) {
+  const reason = bkitGuardrails(tool, args, sessionID);
+  if (reason) throw new BkitGuardrailsDeny(reason);
+}
+
+/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
+async function bkitGuardrailsBeforeV1(hookInput, output) {
+  try {
+    refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+/** OpenCode 2.0 before hook: one event, tool args on `event.input`. */
+async function bkitGuardrailsBeforeV2(event) {
+  try {
+    refuseDenied(event?.tool, event?.input, event?.sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+const bkitGuardrailsPlugin = {
+  id: "bkit-guardrails",
+  async setup(ctx) {
+    await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2);
+  },
+  async server() {
+    return { "tool.execute.before": bkitGuardrailsBeforeV1 };
+  },
+};
+
+export default bkitGuardrailsPlugin;
diff --git a/tests/fixtures/opencode-6.3.0/bkit-rules.js.txt b/tests/fixtures/opencode-6.3.0/bkit-rules.js.txt
new file mode 100644
index 000000000..fd2a8f47f
--- /dev/null
+++ b/tests/fixtures/opencode-6.3.0/bkit-rules.js.txt
@@ -0,0 +1,117 @@
+// bkit-rules.js — bkit rules-read advisory plugin for opencode.
+//
+// Fires on opencode's tool and session-compaction hooks. On the FIRST deliverable tool call
+// of a session it appends the startup rules-read advisory to the tool result, and after each
+// session compaction (1.x `session.compacted`, 2.0 `session.compaction.ended`) it appends the
+// post-compaction re-read advisory to the next deliverable tool result once.
+//
+// CONTRACT — do not regress:
+//   - ADVISORY ONLY: appends the advisory to the tool RESULT in the after-execute hook —
+//     never blocks. stderr is NOT a model channel on 2.0's detached server.
+//   - FAIL OPEN: a top-level try/catch swallows every error; the plugin never throws.
+//   - ONCE PER SESSION + COMPACTION: dedup is by sessionID, state in the OS temp dir, GC'd
+//     after 24h. A subagent runs in its own session, so it gets its own advisory; a payload
+//     carrying no session id falls back to one shared bucket. The token (startup or re-armed
+//     post-compaction) is spent only once the call is known to carry the advisory, so a call
+//     whose result never arrived leaves it for the next call instead of losing the nudge.
+//   - NO SESSION-START EVENT: opencode has none, so the advisory rides the first deliverable
+//     tool call's result instead.
+//
+// The advisory sentences and session helpers are generated at install from bkit's
+// `core/hooks/session-rules-advisory.js`, the same source as the Codex and Antigravity hooks.
+//
+// OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on
+// every `bkit install` / `bkit upgrade`. It is a pure advisory only — no client calls, no
+// stderr write, no throw — so it composes with your own checks in the exported plugin
+// that follows the managed block.
+
+// bkit:start
+
+// {{BKIT_MANAGED_MARKER}}
+
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+// {{BKIT_PART session-rules-advisory.js}}
+
+// bkit:end
+
+// ---------------------------------------------------------------------------
+// Driver — the one export shape OpenCode 1.x and 2.0 both load (same as
+// `bkit-gateguard.js` and `bkit-readguard.js`): 2.0 calls `setup(ctx)` and registers
+// `execute.after` plus `ctx.event.subscribe("session.compaction.ended", ...)`; 1.18.29+
+// calls `server()` and uses `"tool.execute.after"` plus `event` (`session.compacted`).
+// The file deliberately imports NOTHING from `@opencode/plugin`: that package only exists
+// on 2.0, and importing it would break the module load on 1.x.
+// ---------------------------------------------------------------------------
+
+/** OpenCode 1.x after hook: append the advisory to `output.output`, the result text. */
+async function bkitRulesAfterV1(hookInput, output) {
+  try {
+    // Check the delivery shape BEFORE spending the session's advisory: a call that
+    // cannot carry it must leave the token for the next call.
+    if (!output || typeof output !== "object") return;
+    const advisory = rulesReadAdviceOnce(hookInput?.sessionID);
+    if (!advisory) return;
+    const existing = typeof output.output === "string" ? output.output : "";
+    output.output = existing.length > 0 ? `${existing}\n\n${advisory}` : advisory;
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+/** OpenCode 1.x event hook: re-arm the post-compaction advisory when a session compacts. */
+async function bkitRulesEventV1(input) {
+  try {
+    const event = input?.event;
+    if (event?.type === "session.compacted") {
+      rearmRulesCompactAdvice(event.properties?.sessionID ?? event.sessionID);
+    }
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+/** OpenCode 2.0 after hook: append the advisory to `event.result.content`. */
+async function bkitRulesAfterV2(event) {
+  try {
+    // Check the delivery shape BEFORE spending the session's advisory: a call that
+    // cannot carry it must leave the token for the next call.
+    if (!event || event.status !== "completed" || !event.result) return;
+    const advisory = rulesReadAdviceOnce(event?.sessionID);
+    if (!advisory) return;
+    const content = Array.isArray(event.result.content) ? event.result.content : [];
+    event.result.content = [...content, { type: "text", text: advisory }];
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+const bkitRulesPlugin = {
+  id: "bkit-rules",
+  async setup(ctx) {
+    await ctx.tool.hook("execute.after", bkitRulesAfterV2);
+    try {
+      if (typeof ctx?.event?.subscribe === "function") {
+        await ctx.event.subscribe("session.compaction.ended", (ev) => {
+          try {
+            rearmRulesCompactAdvice(ev?.sessionID ?? ev?.properties?.sessionID);
+          } catch {
+            // fail-open: never let an advisory error reach the host
+          }
+        });
+      }
+    } catch {
+      // fail-open: keep execute.after registered if event subscription fails
+    }
+  },
+  async server() {
+    return {
+      "tool.execute.after": bkitRulesAfterV1,
+      event: bkitRulesEventV1,
+    };
+  },
+};
+
+export default bkitRulesPlugin;
diff --git a/tests/fixtures/opencode-dev-1288/bkit-gateguard.js.txt b/tests/fixtures/opencode-dev-1288/bkit-gateguard.js.txt
new file mode 100644
index 000000000..fe6dc0340
--- /dev/null
+++ b/tests/fixtures/opencode-dev-1288/bkit-gateguard.js.txt
@@ -0,0 +1,311 @@
+// bkit-gateguard.js — bkit GateGuard plugin for opencode.
+//
+// Fires on opencode's tool hooks. On the FIRST touch of a given file in a session it
+// delivers an investigation checklist into the model's tool result so the next edit is
+// made with the investigation done. A second class of paths — quality-gate configs —
+// gets a stronger "fix the code, don't weaken the gate" advisory.
+// A write to a not-yet-existing path gets the reuse-over-duplicate checklist (rules.md
+// "Improve over duplicate") instead of the read-this-file checklist.
+//
+// CONTRACT — do not regress:
+//   - ADVISORY BY DEFAULT: appends the checklist to the tool RESULT in the
+//     after-execute hook — never blocks. The before-execute hook is block-or-allow
+//     only (return = allow, throw = block) and has no "inject context without
+//     blocking" primitive, so it is reserved for deny mode; the after hook's result
+//     (`event.result.content` on 2.0, `output.output` on 1.x) is the channel the host
+//     reads back into the model's tool result. stderr is NOT a model channel on 2.0's
+//     detached server.
+//
+//   - FAIL OPEN: top-level try/catch swallows every error except the deny-mode throw.
+//   - SUBAGENTS INCLUDED: a subagent edit is an edit. Dedup is per (session, file)
+//     and a subagent runs in its own session, so it gets its own checklist.
+//   - DEDUP: warns once per (session, file); state lives in OS temp dir keyed by
+//     sessionID and is GC'd after 24h. Never writes into the consumer repo.
+//
+// MODES (BKIT_GATEGUARD env var):
+//   - unset / anything else → advisory  (append context to the tool result, never block)  [DEFAULT]
+//   - "off"                 → disabled  (no-op)
+//   - "deny"                → deny the FIRST touch per file by throwing with the checklist
+//                             as the reason; allow the retry (dedup). Opt-in.
+//
+//   BKIT_ALLOW_CONFIG_EDIT=1 → suppress the gate-config advisory (sanctioned edit).
+//
+// opencode tool names: the edit surface is `write`, `edit` and `patch` (`apply_patch`
+// on 1.x model-specific tool sets). `patch` carries a multi-file patch in `patchText`,
+// so one call can touch several files. The terminal tool (`shell` in v2, `bash` before
+// v2) is NOT guarded.
+//
+// The engine inside the managed block is generated at install from bkit's
+// `core/hooks/gateguard-engine.js`, the same source as the Claude, Cursor and Codex hooks.
+//
+// OWNERSHIP: everything between the markers below is bkit-managed and is
+// overwritten on every `bkit install` / `bkit upgrade`. It is a pure advisory
+// engine only — no client calls, no stderr write, no throw — so it composes
+// with your own checks in the exported plugin that follows the managed block,
+// without bkit's block needing to know about them.
+
+// bkit:start
+
+// {{BKIT_MANAGED_MARKER}}
+
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import * as crypto from "node:crypto";
+import { createRequire } from "node:module";
+
+const require = createRequire(import.meta.url);
+
+// opencode edit-like tool names, lowercase in opencode's plugin API.
+// The terminal tool (`shell` in v2, `bash` before v2) is NOT in this list.
+const EDIT_TOOLS = new Set(["write", "edit", "patch", "apply_patch"]);
+
+// The plugin process outlives a tool call, so a deny whose state file cannot be written is
+// remembered in process and the retry passes.
+const GATEGUARD_PROCESS_PERSISTS = true;
+
+// {{BKIT_PART guardrails-advice.js}}
+
+// {{BKIT_PART gateguard-engine.js}}
+
+// {{BKIT_PART guardrails-context.js}}
+
+// {{BKIT_PART antigravity-hook.js}}
+
+// {{BKIT_PART guardrails-retry.js}}
+
+// Pure: takes the tool name, the already-extracted file path, and the session id
+// (plus an optional new-file override for patch `*** Add File:` targets);
+// returns the advisory to emit or null. Never touches opencode's client, stderr,
+// or the throw path — the driver below owns all three, so it can fold in its own
+// checks without bkit's block needing to change.
+function bkitGateguard(toolName, filePath, sessionId, isNewOverride) {
+  if (!EDIT_TOOLS.has(toolName)) return null;
+  // A write to a not-yet-existing path is a NEW file and gets the reuse checklist.
+  const isNewFile =
+    isNewOverride ??
+    (toolName === "write" && typeof filePath === "string" && !fs.existsSync(filePath));
+  return firstTouchAdvice(filePath, sessionId, isNewFile);
+}
+
+// bkit:end
+
+// ---------------------------------------------------------------------------
+// Driver — the one export shape OpenCode 1.x and 2.0 both load.
+//
+//   - OpenCode 2.0 reads the default export's `id` and `setup()` and registers
+//     `ctx.tool.hook("execute.before", …)` (deny) and `ctx.tool.hook("execute.after", …)`
+//     (advisory). The event carries the tool name / arguments / session id as
+//     `event.tool` / `event.input` / `event.sessionID`; the after event also carries a
+//     mutable `event.result` the host reads back into the model's tool result.
+//   - OpenCode 1.18.29+ calls the default export's `server()` and uses the returned
+//     `"tool.execute.before"` / `"tool.execute.after"` hooks, whose arguments are
+//     `(input, output)` — tool args on `output.args`, result text on `output.output`.
+//
+// Both call the same bkitGateguard() engine above, so advisory / deny / off behaviour
+// is identical across the two. The file deliberately imports NOTHING from
+// `@opencode/plugin`: the engine needs nothing from it, and that package only exists
+// on 2.0 — importing it would break the module load on 1.x.
+//
+// OpenCode 1.x earlier than 1.18.29 expects a FUNCTION default export; this file ships
+// the object form the 2.0 loader requires. On such a release, delete and reinstall the
+// plugin, or hand-port this driver to the function shape.
+// ---------------------------------------------------------------------------
+
+const PATCH_TOOLS = new Set(["patch", "apply_patch"]);
+
+/** Edit-tool args → the target file path, across 1.x and 2.0 argument keys. */
+function gateGuardFilePath(input) {
+  return input && typeof input === "object"
+    ? (input.path ?? input.filePath ?? input.file_path)
+    : undefined;
+}
+
+// `patch` takes one `patchText` argument: a multi-file envelope of
+//   *** Add File: <path> | *** Update File: <path> (optional *** Move to: <path>) | *** Delete File: <path>
+// Returns [{ file, isNew }] in patch order; [] for a missing, non-string or unparseable patch.
+function parsePatchTargets(patchText) {
+  if (typeof patchText !== "string") return [];
+  const out = [];
+  for (const line of patchText.split("\n")) {
+    const m = /^\*\*\* (Add File|Update File|Delete File|Move to):\s*(.+?)\s*$/.exec(line);
+    if (m) out.push({ file: m[2], isNew: m[1] === "Add File" });
+  }
+  return out;
+}
+
+/** Every file one edit-tool call touches: all patch targets, or the single path. */
+function gateGuardTargets(tool, input) {
+  if (PATCH_TOOLS.has(tool)) {
+    const patchText =
+      input && typeof input === "object" ? (input.patchText ?? input.patch_text) : undefined;
+    return parsePatchTargets(patchText);
+  }
+  const file = gateGuardFilePath(input);
+  return typeof file === "string" ? [{ file, isNew: undefined }] : [];
+}
+
+/** True only for this plugin's deny-mode throw and its edit-tier refusals, so fail-open swallows nothing else. */
+function isDenyThrow(err) {
+  return (
+    err instanceof Error &&
+    (err.bkitEditTier === true ||
+      (process.env.BKIT_GATEGUARD === "deny" && err.message.includes("[bkit GateGuard]")))
+  );
+}
+
+/** Throws the edit-tier refusal for the first target that has one (a live file, a ledger, a workflow file or a path outside the repository). */
+function refuseEditTier(targets, sessionID) {
+  for (const { file } of targets) {
+    const gate = editTierGate(file, sessionID, undefined, undefined, "opencode");
+    if (!gate) continue;
+    const refusal = new Error(gate.reason);
+    refusal.bkitEditTier = true;
+    throw refusal;
+  }
+}
+
+// opencode's advisory rides execute.after, by which point a `write` has already created
+// the file, so `firstTouchAdvice`'s existsSync new-file test can no longer see that it
+// was new. execute.before snapshots existence per call id; execute.after reads it back.
+// Bounded: a call that never reaches after (a deny-mode throw) is dropped on overflow.
+const NEW_FILE_BY_CALL = new Map();
+
+function snapshotNewFile(callID, tool, filePath) {
+  if (callID === undefined || tool !== "write" || typeof filePath !== "string") return;
+  if (NEW_FILE_BY_CALL.size > 256) NEW_FILE_BY_CALL.clear();
+  NEW_FILE_BY_CALL.set(callID, !fs.existsSync(filePath));
+}
+
+function takeNewFile(callID) {
+  const isNew = NEW_FILE_BY_CALL.get(callID);
+  NEW_FILE_BY_CALL.delete(callID);
+  return isNew === true;
+}
+
+/**
+ * DENY MODE (execute.before — the only hook that can block). First touch of a file
+ * per session throws the checklist as the reason; the dedup lets the retry through.
+ * The before hook sees the file before a write creates it, so existence is accurate.
+ * A multi-file patch checks every target (each is marked warned) and throws once with
+ * all their checklists, so the retry is not blocked again file by file.
+ */
+function denyFirstTouch(tool, targets, sessionID) {
+  if (process.env.BKIT_GATEGUARD !== "deny") return;
+  const contexts = [];
+  for (const { file, isNew } of targets) {
+    const result = bkitGateguard(tool, file, sessionID, isNew);
+    if (result && result.mode === "deny") contexts.push(result.context);
+  }
+  if (contexts.length > 0) throw new Error(contexts.join("\n\n"));
+}
+
+/**
+ * ADVISORY MODE (execute.after). Returns the checklist to append to the tool result,
+ * or null when off / deny / already warned / no advice for any target. `isNewFile` is
+ * the pre-write snapshot (see NEW_FILE_BY_CALL), not the post-write filesystem; a patch
+ * target carries its own new-file flag from its `*** Add File:` header.
+ */
+function advisoryFor(tool, targets, sessionID, isNewFile) {
+  const mode = process.env.BKIT_GATEGUARD;
+  if (mode === "off" || mode === "deny") return null;
+  if (!EDIT_TOOLS.has(tool)) return null;
+  // Every target is prepared (nothing recorded); only complete blocks inside the OpenCode
+  // budget are shown and acknowledged. Alias spellings of one file share one identity.
+  const blocks = [];
+  const seen = new Set();
+  for (const target of targets) {
+    const prepared = prepareAdvice(target.file, sessionID, target.isNew ?? isNewFile);
+    if (!prepared || seen.has(prepared.key)) continue;
+    seen.add(prepared.key);
+    blocks.push(prepared);
+  }
+  const delivered = deliverAdvice(blocks, ADVICE_BUDGETS.opencode, true);
+  return delivered ? delivered.context : null;
+}
+
+/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
+async function bkitGateGuardBeforeV1(hookInput, output) {
+  try {
+    const { tool, sessionID, callID } = hookInput ?? {};
+    if (!EDIT_TOOLS.has(tool)) return;
+    const targets = gateGuardTargets(tool, output?.args);
+    snapshotNewFile(callID, tool, targets[0]?.file);
+    refuseEditTier(targets, sessionID);
+    denyFirstTouch(tool, targets, sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+/** OpenCode 1.x after hook: append the checklist to `output.output`, the result text. */
+async function bkitGateGuardAfterV1(hookInput, output) {
+  try {
+    const { tool, sessionID, callID, args } = hookInput ?? {};
+    const isNewFile = takeNewFile(callID);
+    if (!EDIT_TOOLS.has(tool)) return;
+    if (!output || typeof output !== "object") return;
+    const context = advisoryFor(
+      tool,
+      gateGuardTargets(tool, args ?? output.args),
+      sessionID,
+      isNewFile,
+    );
+    if (!context) return;
+    const existing = typeof output.output === "string" ? output.output : "";
+    output.output = existing.length > 0 ? `${existing}\n\n${context}` : context;
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+/** OpenCode 2.0 before hook: one event, tool args on `event.input`. Snapshot + deny. */
+async function bkitGateGuardBeforeV2(event) {
+  try {
+    const tool = event?.tool;
+    if (!EDIT_TOOLS.has(tool)) return;
+    const targets = gateGuardTargets(tool, event?.input);
+    snapshotNewFile(event?.id, tool, targets[0]?.file);
+    refuseEditTier(targets, event?.sessionID);
+    denyFirstTouch(tool, targets, event?.sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+/** OpenCode 2.0 after hook: append the checklist to `event.result.content`. */
+async function bkitGateGuardAfterV2(event) {
+  try {
+    const tool = event?.tool;
+    const isNewFile = takeNewFile(event?.id);
+    if (!EDIT_TOOLS.has(tool)) return;
+    if (event?.status !== "completed" || !event.result) return;
+    const context = advisoryFor(
+      tool,
+      gateGuardTargets(tool, event?.input),
+      event?.sessionID,
+      isNewFile,
+    );
+    if (!context) return;
+    const content = Array.isArray(event.result.content) ? event.result.content : [];
+    event.result.content = [...content, { type: "text", text: context }];
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+const bkitGateGuardPlugin = {
+  id: "bkit-gateguard",
+  async setup(ctx) {
+    await ctx.tool.hook("execute.before", bkitGateGuardBeforeV2);
+    await ctx.tool.hook("execute.after", bkitGateGuardAfterV2);
+  },
+  async server() {
+    return {
+      "tool.execute.before": bkitGateGuardBeforeV1,
+      "tool.execute.after": bkitGateGuardAfterV1,
+    };
+  },
+};
+
+export default bkitGateGuardPlugin;
diff --git a/tests/fixtures/opencode-dev-1288/bkit-guardrails.js.txt b/tests/fixtures/opencode-dev-1288/bkit-guardrails.js.txt
new file mode 100644
index 000000000..3c55ebe43
--- /dev/null
+++ b/tests/fixtures/opencode-dev-1288/bkit-guardrails.js.txt
@@ -0,0 +1,219 @@
+// bkit-guardrails.js — bkit shell deny and refuse-once gates for opencode.
+//
+// Fires before every `read` and `webfetch` call (an env file and a host off the network
+// allowlist are refused once, a private-key file every time) and before every terminal
+// command (`shell` in v2, `bash` before v2), and evaluates the
+// tiers through `classifyShell` using the shared quote-aware parser (`shell-lex.js`,
+// `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
+// production-tier commands throw every time; a refuse-once command throws on its first call
+// and its identical retry in the same session runs, through the hold-once store
+// (`antigravity-hook.js`) and the private retry log (`guardrails-retry.js`). A shell edit
+// is held once the same way, carrying the shell-edit notice and the per-file authoring
+// checklist (`gateguard-engine.js`), and its identical retry runs.
+//
+// CONTRACT — do not regress:
+//   - REFUSE BY THROWING: the before-execute hook is block-or-allow (return = allow,
+//     throw = block); the thrown message is the reason the model reads.
+//   - FAIL OPEN: every other runtime error is swallowed and the command runs.
+//
+// OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on
+// every `bkit install` / `bkit upgrade`. It is a decision engine with no client calls
+// or throws, so it composes with your own checks in the exported plugin below.
+
+// bkit:start
+
+// {{BKIT_MANAGED_MARKER}}
+
+import * as fs from "node:fs";
+import { createRequire } from "node:module";
+import * as os from "node:os";
+import * as path from "node:path";
+import * as crypto from "node:crypto";
+
+const require = createRequire(import.meta.url);
+
+// opencode terminal tool names: `shell` in v2, `bash` before v2.
+const SHELL_TOOLS = new Set(["shell", "bash"]);
+
+// The plugin process outlives a tool call, so a warned file whose state file cannot be
+// written is remembered in process.
+const GATEGUARD_PROCESS_PERSISTS = true;
+
+// {{BKIT_PART guardrails-advice.js}}
+
+// {{BKIT_PART gateguard-engine.js}}
+
+// {{BKIT_PART shell-lex.js}}
+
+// {{BKIT_PART guardrails-cmd.js}}
+
+// {{BKIT_PART guardrails-shell.js}}
+
+// {{BKIT_PART guardrails-deny.js}}
+
+// {{BKIT_PART guardrails-tiers.js}}
+
+// {{BKIT_PART guardrails-read.js}}
+
+// {{BKIT_PART guardrails-context.js}}
+
+// {{BKIT_PART antigravity-hook.js}}
+
+// {{BKIT_PART guardrails-retry.js}}
+
+if (typeof lexShell !== "function") {
+  throw new Error("bkit: unrendered hook template");
+}
+
+/** The refusal text for a `read` of a private-key file (every time) or an env file (once), else null. */
+function guardRead(input, sessionID) {
+  const v = classifyRead(input.filePath);
+  if (!v) return null;
+  const read = readVerdict(v, "opencode", {
+    hookCtx: hookContext({}),
+    session: sessionID,
+  });
+  return read.allow ? null : read.reason;
+}
+
+/** The refusal text for the first `webfetch` of a host off the network allowlist, else null. */
+function guardFetch(input, sessionID) {
+  const url = String(input.url || "");
+  const ctx = withGuardContext(hookContext({}));
+  const cmds = [{ program: "curl", words: ["curl", url] }];
+  if (curlWgetHostAllowed(cmds, ctx.dirs)) return null;
+  const v = {
+    tier: "refuse-once",
+    id: "fetch",
+    kind: "fetch",
+    what: "an outbound fetch to a host off the network allowlist",
+  };
+  const command = `webfetch ${url}`;
+  const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
+    command,
+    ctx,
+    reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
+  });
+  const held = holdOrRetry(
+    "guardrails",
+    sessionID,
+    JSON.stringify([process.cwd(), command]),
+    advice.text,
+    {
+      host: "opencode",
+      session: sessionID,
+      cwd: process.cwd(),
+      fid: ctx.guard.fid,
+      rule: v.id,
+      command,
+    },
+    ctx.guard,
+  );
+  return held.allow ? null : held.reason;
+}
+
+/**
+ * Takes the tool name, its arguments and optional session id; returns the refusal text
+ * for a command `classifyShell` blocks or holds once (a shell edit included), a `read` or
+ * `webfetch` it refuses, or null when allowed.
+ */
+function bkitGuardrails(toolName, args, sessionID) {
+  const input = args && typeof args === "object" ? args : null;
+  if (!input) return null;
+  if (toolName === "read") return guardRead(input, sessionID);
+  if (toolName === "webfetch") return guardFetch(input, sessionID);
+  if (!SHELL_TOOLS.has(toolName)) return null;
+  const cmd = shellCommandText(input.command);
+  if (typeof cmd !== "string") return null;
+  const c = cmd.trim();
+  if (!c) return null;
+  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
+  const ctx = withGuardContext(hookContext({ cwd: workdir }));
+  const v = classifyShell(c, "opencode", ctx);
+  if (!v) return null;
+  const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
+    command: c,
+    ctx,
+    session: sessionID,
+    reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
+  });
+  if (v.tier === "deny") return advice.text;
+  const dir = workdir ? path.resolve(workdir) : process.cwd();
+  if (v.tier === "edit") {
+    const sent = adviseOnceDelivery("guardrails", sessionID, JSON.stringify([dir, c]), advice.text);
+    if (!sent.delivered) return null;
+    acknowledgeSelected(advice.selected);
+    return sent.decision.reason;
+  }
+  if (v.tier !== "refuse-once") return null;
+  const held = holdOrRetry(
+    "guardrails",
+    sessionID,
+    JSON.stringify([dir, c]),
+    advice.text,
+    { host: "opencode", session: sessionID, cwd: dir, fid: ctx.guard.fid, rule: v.id, command: c },
+    ctx.guard,
+  );
+  if (held.allow) return null;
+  acknowledgeSelected(advice.selected);
+  return held.reason;
+}
+
+// bkit:end
+
+// ---------------------------------------------------------------------------
+// Driver — the one export shape OpenCode 1.x and 2.0 both load.
+//
+//   - OpenCode 2.0 reads the default export's `id` and `setup()` and registers
+//     `ctx.tool.hook("execute.before", …)`. The event carries the tool name and arguments
+//     as `event.tool` / `event.input`.
+//   - OpenCode 1.18.29+ calls the default export's `server()` and uses the returned
+//     `"tool.execute.before"` hook, whose arguments are `(input, output)`, tool args on
+//     `output.args`.
+//
+// The file imports NOTHING from `@opencode/plugin`: that package only exists on 2.0, and
+// importing it would break the module load on 1.x.
+// ---------------------------------------------------------------------------
+
+/** Marks this plugin's own refusal, so fail-open swallows every other error. */
+class BkitGuardrailsDeny extends Error {}
+
+function isDenyThrow(err) {
+  return err instanceof BkitGuardrailsDeny;
+}
+
+/** Throws the refusal for a denied or held command; returns for every other command. */
+function refuseDenied(tool, args, sessionID) {
+  const reason = bkitGuardrails(tool, args, sessionID);
+  if (reason) throw new BkitGuardrailsDeny(reason);
+}
+
+/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
+async function bkitGuardrailsBeforeV1(hookInput, output) {
+  try {
+    refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+/** OpenCode 2.0 before hook: one event, tool args on `event.input`. */
+async function bkitGuardrailsBeforeV2(event) {
+  try {
+    refuseDenied(event?.tool, event?.input, event?.sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+const bkitGuardrailsPlugin = {
+  id: "bkit-guardrails",
+  async setup(ctx) {
+    await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2);
+  },
+  async server() {
+    return { "tool.execute.before": bkitGuardrailsBeforeV1 };
+  },
+};
+
+export default bkitGuardrailsPlugin;
diff --git a/tests/fixtures/opencode-dev-1288/bkit-rules.js.txt b/tests/fixtures/opencode-dev-1288/bkit-rules.js.txt
new file mode 100644
index 000000000..46f7d1c65
--- /dev/null
+++ b/tests/fixtures/opencode-dev-1288/bkit-rules.js.txt
@@ -0,0 +1,119 @@
+// bkit-rules.js — bkit rules-read advisory plugin for opencode.
+//
+// Fires on opencode's tool and session-compaction hooks. On the FIRST deliverable tool call
+// of a session it appends the startup rules-read advisory to the tool result, and after each
+// session compaction (1.x `session.compacted`, 2.0 `session.compaction.ended`) it appends the
+// post-compaction re-read advisory to the next deliverable tool result once.
+//
+// CONTRACT — do not regress:
+//   - ADVISORY ONLY: appends the advisory to the tool RESULT in the after-execute hook —
+//     never blocks. stderr is NOT a model channel on 2.0's detached server.
+//   - FAIL OPEN: a top-level try/catch swallows every error; the plugin never throws.
+//   - ONCE PER SESSION + COMPACTION: dedup is by sessionID, state in the OS temp dir, GC'd
+//     after 24h. A subagent runs in its own session, so it gets its own advisory; a payload
+//     carrying no session id falls back to one shared bucket. The token (startup or re-armed
+//     post-compaction) is spent only once the call is known to carry the advisory, so a call
+//     whose result never arrived leaves it for the next call instead of losing the nudge.
+//   - NO SESSION-START EVENT: opencode has none, so the advisory rides the first deliverable
+//     tool call's result instead.
+//
+// The advisory sentences and session helpers are generated at install from bkit's
+// `core/hooks/session-rules-advisory.js`, the same source as the Codex and Antigravity hooks.
+//
+// OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on
+// every `bkit install` / `bkit upgrade`. It is a pure advisory only — no client calls, no
+// stderr write, no throw — so it composes with your own checks in the exported plugin
+// that follows the managed block.
+
+// bkit:start
+
+// {{BKIT_MANAGED_MARKER}}
+
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+const RULES_HOST = "opencode";
+
+// {{BKIT_PART session-rules-advisory.js}}
+
+// bkit:end
+
+// ---------------------------------------------------------------------------
+// Driver — the one export shape OpenCode 1.x and 2.0 both load (same as
+// `bkit-gateguard.js` and `bkit-readguard.js`): 2.0 calls `setup(ctx)` and registers
+// `execute.after` plus `ctx.event.subscribe("session.compaction.ended", ...)`; 1.18.29+
+// calls `server()` and uses `"tool.execute.after"` plus `event` (`session.compacted`).
+// The file deliberately imports NOTHING from `@opencode/plugin`: that package only exists
+// on 2.0, and importing it would break the module load on 1.x.
+// ---------------------------------------------------------------------------
+
+/** OpenCode 1.x after hook: append the advisory to `output.output`, the result text. */
+async function bkitRulesAfterV1(hookInput, output) {
+  try {
+    // Check the delivery shape BEFORE spending the session's advisory: a call that
+    // cannot carry it must leave the token for the next call.
+    if (!output || typeof output !== "object") return;
+    const advisory = rulesReadAdviceOnce(hookInput?.sessionID, "opencode");
+    if (!advisory) return;
+    const existing = typeof output.output === "string" ? output.output : "";
+    output.output = existing.length > 0 ? `${existing}\n\n${advisory}` : advisory;
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+/** OpenCode 1.x event hook: re-arm the post-compaction advisory when a session compacts. */
+async function bkitRulesEventV1(input) {
+  try {
+    const event = input?.event;
+    if (event?.type === "session.compacted") {
+      rearmRulesCompactAdvice(event.properties?.sessionID ?? event.sessionID);
+    }
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+/** OpenCode 2.0 after hook: append the advisory to `event.result.content`. */
+async function bkitRulesAfterV2(event) {
+  try {
+    // Check the delivery shape BEFORE spending the session's advisory: a call that
+    // cannot carry it must leave the token for the next call.
+    if (!event || event.status !== "completed" || !event.result) return;
+    const advisory = rulesReadAdviceOnce(event?.sessionID, "opencode");
+    if (!advisory) return;
+    const content = Array.isArray(event.result.content) ? event.result.content : [];
+    event.result.content = [...content, { type: "text", text: advisory }];
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+const bkitRulesPlugin = {
+  id: "bkit-rules",
+  async setup(ctx) {
+    await ctx.tool.hook("execute.after", bkitRulesAfterV2);
+    try {
+      if (typeof ctx?.event?.subscribe === "function") {
+        await ctx.event.subscribe("session.compaction.ended", (ev) => {
+          try {
+            rearmRulesCompactAdvice(ev?.sessionID ?? ev?.properties?.sessionID);
+          } catch {
+            // fail-open: never let an advisory error reach the host
+          }
+        });
+      }
+    } catch {
+      // fail-open: keep execute.after registered if event subscription fails
+    }
+  },
+  async server() {
+    return {
+      "tool.execute.after": bkitRulesAfterV1,
+      event: bkitRulesEventV1,
+    };
+  },
+};
+
+export default bkitRulesPlugin;
