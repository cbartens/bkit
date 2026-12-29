diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index adb58666a..e930a6878 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -466,7 +466,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | --- | --- | --- | --- | --- |
 | GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
-| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → the one ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit (not on OpenCode) → advisory naming the bypassed gate | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
+| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → the one ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
 - **Never a must-do:** hook text is advisory and fails open. The guardrails deny tier refuses the command, but it fails open too. It never fires on an untrusted Codex `.codex/` layer, and it arrives after the edit on OpenCode. A prompt instruction that must hold stays in the prompt.
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index f5adf08d2..262c00d4b 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -316,7 +316,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE` (no `ask` rows); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
-| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
+| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All five; OpenCode and Antigravity hold the first call once with the advisory, and the identical retry runs |
 | GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
 
@@ -363,7 +363,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Part | Shared by | Holds |
 | --- | --- | --- |
-| `gateguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard`; Claude, Codex, Antigravity, Cursor `guardrails` | gate-config table, checklists, docs advisory, dedup state, `firstTouchAdvice`, `selectAdvice` |
+| `gateguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard`; Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | gate-config table, checklists, docs advisory, dedup state, `firstTouchAdvice`, `selectAdvice` |
 | `guardrails-advice.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard` and `guardrails` | per-host `ADVICE_BUDGETS`, `adviceSize` and `composeAdvice`, the one function that writes every host's guardrails refusal and advice text (delegating file-edit block selection only when `selectAdvice` and `shellEditAdvisory` are spliced in) |
 | `gateguard-edit-payload.js` | Claude, Cursor `gateguard` | `Edit` / `Write` / `MultiEdit` payload adapter `bkitGateguard(payload)` |
 | `shell-lex.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` and `readguard` | quote-aware shell lexer (`matchParen`, `lexShell`), handling quotes, backslash escapes, comments, heredoc bodies and nested substitutions, and recording the variables each command expands (`expandedNames`) |
@@ -388,7 +388,7 @@ Per host, outside the parts:
 - Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
-- OpenCode `guardrails`: splices `guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js` (omitting `gateguard-engine.js`), evaluates `classifyShell` on the `shell` / `bash` tool, checks the `read` tool with `classifyRead` (a private-key file denied every time, an env file refused once) and `webfetch` against the network allowlist with `curlWgetHostAllowed` (a host off the list refused once), throws `BkitGuardrailsDeny` every time on a hard deny and on the production tier, holds a refused-once command once per `(sessionID, workdir, command)` with the retry line, and lets the command run on any other error.
+- OpenCode `guardrails`: splices `guardrails-advice.js`, `gateguard-engine.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js`, evaluates `classifyShell` on the `shell` / `bash` tool, checks the `read` tool with `classifyRead` (a private-key file denied every time, an env file refused once) and `webfetch` against the network allowlist with `curlWgetHostAllowed` (a host off the list refused once), throws `BkitGuardrailsDeny` every time on a hard deny and on the production tier, holds a refused-once command or a shell edit once per `(sessionID, workdir, command)` with the retry line, the shell-edit notice and the per-file checklist acknowledged only when the hold delivers it, and lets the command run on any other error.
 - `preflight`: the trigger (Claude `LINEAR_ISSUE_ID`, Cursor `is_background_agent` and the `.bkit/.runtime-cursor` marker), the Claude-only Darwin brew check, and the `emit_context` shape.
 
 **Shell guardrails on Claude Code and OpenCode — what is checked:**
@@ -505,7 +505,7 @@ Tool registration, target extraction and delivery are three separate checks. A f
 | Cursor | `Write`, `Delete` | `beforeShellExecution` guard | The shipped edit driver sends `additional_context` on an allow. Current docs describe `agent_message` for a denied call, so the `additional_context` envelope is unverified. Shell hooks document `agent_message` separately. |
 | Codex | `apply_patch` (every target in the batch) | `Bash` initial commands | `PreToolUse.additionalContext` is documented as model-visible. Timing before the pending edit is unverified. Later interactive input through `write_stdin` is not checked. The `.codex/` layer must be trusted. |
 | Antigravity | `write_to_file`, `replace_file_content`, `multi_replace_file_content`, `write_file`, `edit_file` | `run_command` | Deny once with the reminder as `reason`, then allow the identical retry. No new shell denial. |
-| OpenCode | `write`, `edit`, `patch` | none | The advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage, and `bkit-guardrails.js` evaluates the deny, refuse-once, production and `secret` shell tiers without edit advice. |
+| OpenCode | `write`, `edit`, `patch` | `shell` / `bash` | Edit tools: the advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage. Shell: `bkit-guardrails.js` holds the first call once with the reminder as the thrown reason, then allows the identical retry. |
 
 Arbitrary custom or MCP tools are not inferred from a generic tool name.
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 69e1c28eb..a11e8594a 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1936,7 +1936,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
 - **The report, never the exit code:** a misspelled path, a syntax error, and an import of unwritten code all exit non-zero like a real failure; a test-name filter matching nothing exits 0 with the test skipped. Only the named test's own outcome counts, except that when no case carries the planned name and the report holds no case, or every case is non-passing with a name containing the file's stem, the file is `red-not-loaded` (per-runner commands: `docs/testing.md` § Test first): the tests step writes no source, so an import of unwritten code is the expected shape of a red.
-- **Each planned test case is locked, not its file:** `steps finish` compares every recorded planned test with its baseline and refuses any code-step change, including formatting, with exit 11. Its `problem` names the test and recorded red, gives a `git show` command, and directs the agent to restore those lines while preserving other source edits. The workflow passes that problem unchanged in one re-ask, then takes Failure Path on another refusal. Other tests, helpers and new tests in the file remain editable. A missing recorded block is derived from the stored blob, falling back to the whole file only when no block can be found.
+- **Each planned test case is locked, not its file:** `steps finish` compares every recorded planned test with its baseline and refuses any code-step change, including formatting, with exit 11. Its `problem` names the test and recorded red, gives a `git show` command, and directs the agent to restore those lines while preserving other source edits. The workflow passes that problem unchanged in one re-ask, then takes Failure Path on another refusal. Other tests, helpers and new tests in the file remain editable. A missing recorded block is derived from the stored blob, falling back to the whole file only when no block can be found. A red recorded before the active run started, with no `workflow-failed` row since, is compared with the test's lines at the active run's `workflow-started` `parentSha` when those differ and that commit is readable, and the refusal then names those run-start lines.
 - **Literal names:** a planned name must be a `<testcase name>` the repo's `bkit:test:file` writes (red and green match a case whose name equals it or ends with ` {name}`); a runner that reports one case per file means the plan names the file (per-runner commands: `docs/testing.md` § Test first). The lock finds a test by its name, so a new planned test carries its name as a literal string. A plan may name a test by its suite path as a JUnit report does (`suite > test`); red and green match that path as a suffix of the case name, and the lock finds the test by the last `>` segment when no line carries the whole path, before it tries an each-title against the whole path. A name found no way (a `${…}` template string, a table held in a variable, `@pytest.mark.parametrize`) locks the whole file. An existing test titled by an `it.each` / `test.each` / `describe.each` template (an each-title) is found by the name the runner reports, at the first title where all three hold, test lines in file order before suite lines:
   - the title is the first argument of the curried call: the text before it, spaces ignored, ends with `)(` or a backtick and `(`, on its line or, when the title opens its line, on the line before;
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
diff --git a/.bkit/core/.opencode/plugin/bkit-guardrails.js b/.bkit/core/.opencode/plugin/bkit-guardrails.js
index e255172b1..3c55ebe43 100644
--- a/.bkit/core/.opencode/plugin/bkit-guardrails.js
+++ b/.bkit/core/.opencode/plugin/bkit-guardrails.js
@@ -7,7 +7,9 @@
 // `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
 // production-tier commands throw every time; a refuse-once command throws on its first call
 // and its identical retry in the same session runs, through the hold-once store
-// (`antigravity-hook.js`) and the private retry log (`guardrails-retry.js`).
+// (`antigravity-hook.js`) and the private retry log (`guardrails-retry.js`). A shell edit
+// is held once the same way, carrying the shell-edit notice and the per-file authoring
+// checklist (`gateguard-engine.js`), and its identical retry runs.
 //
 // CONTRACT — do not regress:
 //   - REFUSE BY THROWING: the before-execute hook is block-or-allow (return = allow,
@@ -33,8 +35,14 @@ const require = createRequire(import.meta.url);
 // opencode terminal tool names: `shell` in v2, `bash` before v2.
 const SHELL_TOOLS = new Set(["shell", "bash"]);
 
+// The plugin process outlives a tool call, so a warned file whose state file cannot be
+// written is remembered in process.
+const GATEGUARD_PROCESS_PERSISTS = true;
+
 // {{BKIT_PART guardrails-advice.js}}
 
+// {{BKIT_PART gateguard-engine.js}}
+
 // {{BKIT_PART shell-lex.js}}
 
 // {{BKIT_PART guardrails-cmd.js}}
@@ -106,8 +114,8 @@ function guardFetch(input, sessionID) {
 
 /**
  * Takes the tool name, its arguments and optional session id; returns the refusal text
- * for a command `classifyShell` blocks or holds once, a `read` or `webfetch` it refuses,
- * or null when allowed.
+ * for a command `classifyShell` blocks or holds once (a shell edit included), a `read` or
+ * `webfetch` it refuses, or null when allowed.
  */
 function bkitGuardrails(toolName, args, sessionID) {
   const input = args && typeof args === "object" ? args : null;
@@ -126,11 +134,18 @@ function bkitGuardrails(toolName, args, sessionID) {
   const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
     command: c,
     ctx,
+    session: sessionID,
     reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
   });
   if (v.tier === "deny") return advice.text;
-  if (v.tier !== "refuse-once") return null;
   const dir = workdir ? path.resolve(workdir) : process.cwd();
+  if (v.tier === "edit") {
+    const sent = adviseOnceDelivery("guardrails", sessionID, JSON.stringify([dir, c]), advice.text);
+    if (!sent.delivered) return null;
+    acknowledgeSelected(advice.selected);
+    return sent.decision.reason;
+  }
+  if (v.tier !== "refuse-once") return null;
   const held = holdOrRetry(
     "guardrails",
     sessionID,
@@ -139,7 +154,9 @@ function bkitGuardrails(toolName, args, sessionID) {
     { host: "opencode", session: sessionID, cwd: dir, fid: ctx.guard.fid, rule: v.id, command: c },
     ctx.guard,
   );
-  return held.allow ? null : held.reason;
+  if (held.allow) return null;
+  acknowledgeSelected(advice.selected);
+  return held.reason;
 }
 
 // bkit:end
diff --git a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
index 2397e16a9..be4128f29 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
@@ -1142,15 +1142,47 @@ describe("opencode gateguard — edit coverage and boundary", () => {
 // cold-start and response-size bounds, across every adapter that sees shell commands.
 // ---------------------------------------------------------------------------
 
-type ShellHost = "claude" | "cursor" | "codex" | "antigravity";
-const SHELL_HOSTS: ShellHost[] = ["claude", "cursor", "codex", "antigravity"];
+type ShellHost = "claude" | "cursor" | "codex" | "antigravity" | "opencode";
+const SHELL_HOSTS: ShellHost[] = ["claude", "cursor", "codex", "antigravity", "opencode"];
 
 const GUARDS: Record<ShellHost, string> = {
   claude: path.join(GENERATED, "claude-guardrails.cjs"),
   cursor: path.join(GENERATED, "cursor-guardrails.cjs"),
   codex: CODEX_GUARD,
   antigravity: path.join(GENERATED, "antigravity-guardrails.cjs"),
+  opencode: path.join(GENERATED, "opencode-runner.mjs"),
 };
+// The rendered OpenCode guardrails plugin (an ES module, so `.mjs`) and a small runner that
+// stands in for the host: it registers the 2.0 hook, replays one shell call read from stdin
+// and prints `{ decision, reason }`, where a throw from the plugin is a `deny` with its reason.
+const OPENCODE_GUARDRAILS = path.join(GENERATED, "opencode-guardrails.mjs");
+fs.writeFileSync(
+  OPENCODE_GUARDRAILS,
+  readTemplate(path.resolve(".bkit/core/.opencode/plugin/bkit-guardrails.js")),
+);
+fs.writeFileSync(
+  GUARDS.opencode,
+  `import fs from "node:fs";
+const input = JSON.parse(fs.readFileSync(0, "utf-8"));
+const plugin = (await import(${JSON.stringify(pathToFileURL(OPENCODE_GUARDRAILS).href)})).default;
+const registered = {};
+await plugin.setup({ tool: { hook: async (name, cb) => { registered[name] = cb; } } });
+let out;
+try {
+  await registered["execute.before"]({
+    tool: "shell",
+    sessionID: input.sessionID,
+    id: "call-1",
+    input: { command: input.command, workdir: input.workdir },
+  });
+  out = { decision: "allow" };
+} catch (err) {
+  out = { decision: "deny", reason: err instanceof Error ? err.message : String(err) };
+}
+process.stdout.write(JSON.stringify(out));
+process.exit(0);
+`,
+);
 fs.writeFileSync(
   GUARDS.claude,
   readTemplate(path.resolve(".bkit/core/.claude/hooks/bkit-guardrails.cjs")),
@@ -1195,6 +1227,7 @@ function shellPayload(host: ShellHost, command: string, session: string, ws: str
       hook_event_name: "beforeShellExecution",
     };
   }
+  if (host === "opencode") return { command, workdir: ws, sessionID: session };
   return {
     conversationId: session,
     toolCall: { name: "run_command", args: { CommandLine: command, Cwd: ws, toolAction: "Run" } },
@@ -1293,8 +1326,7 @@ describe("gateguard parity — rendered shell advice", () => {
     expect(sentences.size).toBe(1);
     expect([...sentences][0]).toContain("edits files through the shell");
 
-    // Explicit exception: OpenCode registers no shell hook, so a shell edit gets nothing,
-    // while its edit tool carries the same per-file checklist.
+    // OpenCode's edit tool carries the same per-file checklist as its shell hook.
     const oc = await run("opencode", { file: "src/parity-oc.ts", session: newSession() });
     expect(oc.advisory).toContain("First edit to");
   });
@@ -1355,6 +1387,8 @@ describe("gateguard parity — rendered shell advice", () => {
       cursor: { limit: 2000, unit: "bytes", measure: bytes },
       codex: { limit: 2000, unit: "bytes", measure: bytes },
       antigravity: { limit: 2000, unit: "bytes", measure: bytes },
+      // Rendered `opencode-guardrails.mjs`: the hold is the thrown error's message.
+      opencode: { limit: 8000, unit: "chars", measure: chars },
     };
     const blockedBy: { host: string; blocked: boolean }[] = [];
     const ws = fs.mkdtempSync(path.join(GENERATED, "ws-"));
@@ -1390,6 +1424,9 @@ describe("gateguard parity — rendered shell advice", () => {
           ),
         },
       ];
+      // The maximum input is a known edit, so every host answers with the shell notice
+      // (an empty response would satisfy the size bound without delivering anything).
+      expect(cases[0].result.text, `${host}/maximum`).toContain("edits files through the shell");
       for (const { label, result } of cases) {
         const budget = BUDGETS[host];
         const size = budget.measure(result.text);
@@ -1408,7 +1445,8 @@ describe("gateguard parity — rendered shell advice", () => {
       }
     }
 
-    // Only Antigravity delivers advice as a one-time deny; no other adapter ever blocks.
+    // Only Antigravity delivers advice as a one-time permission deny; OpenCode's one-time hold
+    // is a throw the runner reports as a `deny` decision, not a block. No other adapter blocks.
     expect(
       blockedBy
         .filter((e) => e.blocked)
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index 402b2d531..a39a5cbe6 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -599,6 +599,98 @@ describe("guardrails deny tier — Claude Code and OpenCode", () => {
     }
   });
 
+  /** One OpenCode shell call on the 2.0 (`v2`) or the 1.x (`v1`) hook, in `repo`. */
+  function ocShell(
+    hooks: { v1: BeforeHook; v2: BeforeHook },
+    which: "v1" | "v2",
+    session: string,
+    repo: string,
+    command: string,
+  ): Promise<{ verdict: string; reason?: string }> {
+    return settle(() =>
+      which === "v2"
+        ? hooks.v2({
+            tool: "shell",
+            sessionID: session,
+            id: "c",
+            input: { command, workdir: repo },
+          })
+        : hooks.v1(
+            { tool: "bash", sessionID: session, callID: "c" },
+            { args: { command, workdir: repo } },
+          ),
+    );
+  }
+
+  it("holds an OpenCode shell edit once with its authoring checklist", async () => {
+    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-oc-edit-state-"));
+    const savedTmpdir = process.env.TMPDIR;
+    process.env.TMPDIR = state;
+    try {
+      const hooks = await opencodeHooks();
+      const repo = makeRepo();
+      const base = `gr-parity-oc-edit-${process.pid}-${Math.random().toString(36).slice(2)}`;
+      for (const which of ["v1", "v2"] as const) {
+        const session = `${base}-${which}`;
+        const command = "sed -i s/a/b/ docs/oc-edit.md";
+        const first = await ocShell(hooks, which, session, repo, command);
+        expect(first.verdict, which).toBe("deny");
+        expect(first.reason, which).toContain("edits files through the shell");
+        expect(first.reason, which).toContain("First edit to `oc-edit.md`");
+        expect(first.reason, which).toContain(RETRY_MARKER);
+        // the identical retry runs
+        expect(await ocShell(hooks, which, session, repo, command), which).toEqual({
+          verdict: "allow",
+        });
+        // the file's checklist was shown, so a later shell edit of it does not repeat it
+        const later = await ocShell(hooks, which, session, repo, "sed -i s/c/d/ docs/oc-edit.md");
+        expect(String(later.reason), which).not.toContain("First edit to");
+        // scripts and read-only commands stay silent; an unresolved target keeps its notice
+        expect(await ocShell(hooks, which, session, repo, "python3 gen.py"), which).toEqual({
+          verdict: "allow",
+        });
+        expect(await ocShell(hooks, which, session, repo, "cat docs/oc-edit.md"), which).toEqual({
+          verdict: "allow",
+        });
+        const unknown = await ocShell(hooks, which, session, repo, 'sed -i s/a/b/ "$FILE"');
+        expect(unknown.verdict, which).toBe("deny");
+        expect(unknown.reason, which).toContain("cannot be determined");
+        // a write under tmp/ is scratch and gets nothing
+        expect(
+          await ocShell(hooks, which, session, repo, "echo x > tmp/oc-edit.md"),
+          which,
+        ).toEqual({ verdict: "allow" });
+      }
+    } finally {
+      restoreTmpdir(savedTmpdir);
+      fs.rmSync(state, { recursive: true, force: true });
+    }
+  });
+
+  it("acknowledges the checklist an OpenCode fetch-plus-edit hold showed", async () => {
+    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-oc-fetch-state-"));
+    const savedTmpdir = process.env.TMPDIR;
+    process.env.TMPDIR = state;
+    try {
+      const hooks = await opencodeHooks();
+      const repo = makeRepo();
+      const base = `gr-parity-oc-fetch-${process.pid}-${Math.random().toString(36).slice(2)}`;
+      for (const which of ["v1", "v2"] as const) {
+        const session = `${base}-${which}`;
+        const fetchEdit = "curl -s https://evil.example.com/x && sed -i s/a/b/ docs/oc-fetch.md";
+        const first = await ocShell(hooks, which, session, repo, fetchEdit);
+        expect(first.verdict, which).toBe("deny");
+        expect(first.reason, which).toContain("First edit to `oc-fetch.md`");
+        // a later edit of the same file does not repeat the checklist
+        const later = await ocShell(hooks, which, session, repo, "sed -i s/c/d/ docs/oc-fetch.md");
+        expect(String(later.reason), which).not.toContain("First edit to");
+      }
+    } finally {
+      restoreTmpdir(savedTmpdir);
+      fs.rmSync(state, { recursive: true, force: true });
+    }
+  });
+
   it("the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry", async () => {
     const { v1, v2 } = await opencodeHooks();
     runs += 1;
@@ -637,20 +729,19 @@ describe("guardrails deny tier — Claude Code and OpenCode", () => {
     }
   });
 
-  it("the rendered OpenCode guardrails plugin excludes GateGuard checklists, includes the shell-write guard and checks webfetch against the allowlist", () => {
+  it("the rendered OpenCode guardrails plugin carries GateGuard checklists and the shell-write guard and checks webfetch against the allowlist", () => {
     const rendered = fs.readFileSync(OPENCODE, "utf-8");
     const template = fs.readFileSync(
       path.resolve(".bkit/core/.opencode/plugin/bkit-guardrails.js"),
       "utf-8",
     );
-    expect(template).not.toContain("gateguard-engine.js");
+    expect(template).toContain("gateguard-engine.js");
     expect(template).toContain("guardrails-shell.js");
     expect(rendered).toContain("function classifyShell(");
     expect(rendered).toContain("function composeAdvice(");
     expect(rendered).toContain("function lexShell(");
-    expect(rendered).not.toContain("GATE_CONFIG_PATTERNS");
-    expect(rendered).not.toContain("investigationChecklist");
-    expect(rendered).not.toContain("reuseChecklist");
+    expect(rendered).toContain("function shellTargetBlocks(");
+    expect(rendered).toContain("function acknowledgeSelected(");
     expect(rendered).toContain("KNOWN_WRITERS");
     expect(rendered).toContain("function shellEditTargets(");
     expect(rendered).toContain("function curlWgetHostAllowed(");
@@ -1819,16 +1910,19 @@ const MATRIX_LISTS: Record<
 };
 
 /**
- * Rows where a host decides differently for a list command. Antigravity delivers the
- * shell-as-edit advisory of a file checkout as a deny held once, the other hosts as context.
+ * Rows where a host decides differently for a list command. Antigravity and OpenCode
+ * deliver the shell-as-edit advisory of a file checkout as a deny held once, the other
+ * hosts as context.
  */
+const CHECKOUT_EDIT_HOLD = {
+  "feature/clean/chat": "refuse-once",
+  "feature/clean/workflow": "refuse-once",
+  "feature/clean/managed": "refuse-once",
+};
 const MATRIX_HOST_ROWS: Record<string, MatrixCase["hosts"]> = {
   "git checkout -- a.txt": {
-    antigravity: {
-      "feature/clean/chat": "refuse-once",
-      "feature/clean/workflow": "refuse-once",
-      "feature/clean/managed": "refuse-once",
-    },
+    antigravity: CHECKOUT_EDIT_HOLD,
+    opencode: CHECKOUT_EDIT_HOLD,
   },
 };
 
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index e04ae158c..6f60d4af8 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -646,6 +646,60 @@ describe("planned-test refusal and takeover", () => {
     expect(git("show", `HEAD:${FIRST.file}`)).toBe(takeoverBody.trim());
   });
 
+  /** Run 1 records the reds; `dev` then lands a change to the first test before run 2 starts. */
+  const reopenedRun = () => {
+    const started = (at: string) =>
+      JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at,
+        parentSha: git("rev-parse", "HEAD"),
+        decisionLayout: "rows",
+      });
+    redRows();
+    const rows = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+    write(STATUS, `${started("2026-11-01T04:00:00Z")}\n${rows}`);
+    git("add", "-A");
+    git("commit", "-q", "-m", "run 1");
+    write(FIRST.file, takeoverBody);
+    git("add", FIRST.file);
+    git("commit", "-q", "-m", "landed on dev");
+    fs.appendFileSync(path.join(cwd, STATUS), `${started("2026-11-02T04:00:00Z")}\n`);
+    git("add", "-A");
+    git("commit", "-q", "-m", "run 2");
+    write(
+      "logs/tests-log.md",
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\n## Test Log\n\nWROTE — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`\n`,
+    );
+  };
+
+  it("a later run's tests step finishes when dev changed an earlier run's planned test before the run started", () => {
+    reopenedRun();
+    const finished = bkit(
+      ...finishArgs("build-plan-tests", "bkit-build-plan-tests", "logs/tests-log.md", 2),
+    );
+    expect(finished.status, finished.stderr).toBe(0);
+    expect(git("show", `HEAD:${FIRST.file}`)).toBe(takeoverBody.trim());
+  });
+
+  it("a later run's refusal of its own edit names the run-start lines to restore", () => {
+    reopenedRun();
+    const runStartBlob = git("rev-parse", `HEAD:${FIRST.file}`);
+    write(FIRST.file, FIRST_BODY.replace("toBe(1)", "toBe(3)"));
+    write(
+      "logs/execute-log.md",
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Code\n\n## Execution Log\n\nDONE — TASK 2: added other\n`,
+    );
+    const refused = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-log.md", 2),
+    );
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.problem).toContain(
+      `\`${FIRST.file}\` \`${FIRST.name}\` run-start lines are blob ${runStartBlob}`,
+    );
+    expect(refused.json.problem).toContain(`git show ${runStartBlob}`);
+  });
+
   it("the code step's refusal identifies the recorded red to restore", () => {
     openOwnerFix();
     const row = JSON.parse(fs.readFileSync(path.join(cwd, STATUS), "utf-8").trim().split("\n")[1]);
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 1bff070f5..486d3405f 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -126,8 +126,12 @@ import {
 } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
 
-/** The recorded file blob an agent can inspect while restoring one locked test. */
+/** The baseline file blob an agent can inspect while restoring one locked test. */
 function recordedTestBaseline(test: TouchedDetail): string {
+  if (test.runStart)
+    return !isGitObjectSha(test.text)
+      ? `${codeSpan(test.test)} ${codeSpan(test.name)} did not exist at this run's start commit.`
+      : `${codeSpan(test.test)} ${codeSpan(test.name)} run-start lines are blob ${test.text} (the file at this run's start commit). Inspect it with \`git show ${test.text}\`.`;
   const baseline = test.fromChange ? "recorded change" : "recorded red";
   return !isGitObjectSha(test.text)
     ? `${codeSpan(test.test)} ${codeSpan(test.name)} has no recorded file blob. Read its TASK ${test.task} red record before restoring it.`
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index aa1c15f1d..c32e2ba6c 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -7259,3 +7259,195 @@ describe("lockBaselines across build restarts", () => {
     });
   });
 });
+
+describe("touchedTests across build runs", () => {
+  const GIT_ENV = {
+    ...process.env,
+    GIT_AUTHOR_NAME: "t",
+    GIT_AUTHOR_EMAIL: "t@t",
+    GIT_COMMITTER_NAME: "t",
+    GIT_COMMITTER_EMAIL: "t@t",
+  };
+  const git = (...args: string[]) => {
+    const res = spawnSync("git", args, { cwd, env: GIT_ENV, encoding: "utf-8" });
+    expect(res.status, res.stderr).toBe(0);
+    return res.stdout.trim();
+  };
+  const TEST = "src/a.test.ts";
+  const NAME = "adds a row";
+  const STATUS = "logs/status.jsonl";
+  const body = (n: number) => `it('${NAME}', () => {\n  expect(rows()).toBe(${n});\n});\n`;
+  const started = (at: string, parentSha = git("rev-parse", "HEAD")) =>
+    JSON.stringify({
+      type: "workflow-started",
+      workflow: "build",
+      at,
+      parentSha,
+      decisionLayout: "rows",
+    });
+  const red = (at: string, n: number, name = NAME) =>
+    JSON.stringify({
+      type: "step-done",
+      workflow: "build",
+      step: "build-tests-red",
+      status: "DONE",
+      at,
+      parentSha: git("rev-parse", "HEAD"),
+      group: 1,
+      attempt: 1,
+      enforced: true,
+      artifacts: ["logs/build-tests-red-1-1.md"],
+      tests: [
+        {
+          task: 1,
+          test: TEST,
+          testName: name,
+          state: "red",
+          blob: git("hash-object", "-w", TEST),
+          block: blockHash(body(n), name),
+        },
+      ],
+    });
+  const append = (...lines: string[]) =>
+    fs.appendFileSync(path.join(cwd, STATUS), `${lines.join("\n")}\n`);
+  const commit = (message: string) => {
+    git("add", "-A");
+    git("commit", "-q", "-m", message);
+  };
+  /** Run 1 records the red of body(1); `dev` then lands body(2) before run 2 starts. */
+  const reopened = () => {
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    append(red("2026-11-01T05:00:00Z", 1));
+    commit("chore(1-x): tests-red group 1");
+    fs.writeFileSync(path.join(cwd, TEST), body(2));
+    commit("feat: landed on dev");
+    append(started("2026-11-02T04:00:00Z"));
+    commit("chore(1-x): run 2 start");
+  };
+  /** Run 1 records the red of body(1); run 2 starts at a commit this clone does not hold. */
+  const reopenedAtMissingCommit = () => {
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    append(red("2026-11-01T05:00:00Z", 1));
+    commit("chore(1-x): tests-red group 1");
+    append(started("2026-11-02T04:00:00Z", "1".repeat(40)));
+    commit("chore(1-x): run 2 start");
+  };
+
+  it("an earlier run's planned test that dev changed before this run started is not touched", () => {
+    reopened();
+    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
+  });
+
+  it("an earlier run's planned test this run then edits is touched, against its run-start lines", () => {
+    reopened();
+    const runStartBlob = git("rev-parse", `HEAD:${TEST}`);
+    fs.writeFileSync(path.join(cwd, TEST), body(3));
+    const touched = touchedTests(cwd, STATUS, "build");
+    expect(touched.map((t) => t.name)).toEqual([NAME]);
+    expect(touched[0]).toMatchObject({ task: 1, test: TEST, text: runStartBlob, runStart: true });
+  });
+
+  it("an earlier run's planned test this run puts back to its recorded red lines is touched", () => {
+    reopened();
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    expect(touchedTests(cwd, STATUS, "build").map((t) => t.name)).toEqual([NAME]);
+  });
+
+  it("within one run, a change after the red is touched even when it is committed", () => {
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    append(red("2026-11-01T05:00:00Z", 1));
+    commit("chore(1-x): tests-red group 1");
+    fs.writeFileSync(path.join(cwd, TEST), body(2));
+    commit("feat(1-x): code step");
+    expect(touchedTests(cwd, STATUS, "build").map((t) => t.name)).toEqual([NAME]);
+  });
+
+  it("within one run, a red that updated a test the run start held stays the baseline", () => {
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    fs.writeFileSync(path.join(cwd, TEST), body(2));
+    append(red("2026-11-01T05:00:00Z", 2));
+    commit("chore(1-x): tests-red group 1");
+    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    expect(touchedTests(cwd, STATUS, "build").map((t) => t.name)).toEqual([NAME]);
+  });
+
+  it("an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed", () => {
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    append(red("2026-11-01T05:00:00Z", 1));
+    commit("chore(1-x): tests-red group 1");
+    const redBlob = git("rev-parse", `HEAD:${TEST}`);
+    fs.writeFileSync(path.join(cwd, TEST), body(2));
+    append(
+      JSON.stringify({ type: "workflow-failed", workflow: "build", at: "2026-11-01T06:00:00Z" }),
+    );
+    commit("docs(1-x): build aborted");
+    append(started("2026-11-02T04:00:00Z"));
+    commit("chore(1-x): run 2 start");
+    const touched = touchedTests(cwd, STATUS, "build");
+    expect(touched.map((t) => t.name)).toEqual([NAME]);
+    expect(touched[0]).toMatchObject({ text: redBlob, runStart: false });
+  });
+
+  it("an unreadable run-start commit keeps the red as the baseline of an unchanged test", () => {
+    reopenedAtMissingCommit();
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
+  });
+
+  it("an unreadable run-start commit keeps the red as the baseline of a test this run deletes", () => {
+    reopenedAtMissingCommit();
+    const redBlob = git("rev-parse", `HEAD~1:${TEST}`);
+    fs.writeFileSync(path.join(cwd, TEST), "it('other', () => {});\n");
+    const touched = touchedTests(cwd, STATUS, "build");
+    expect(touched.map((t) => t.name)).toEqual([NAME]);
+    expect(touched[0]).toMatchObject({ text: redBlob, runStart: false });
+  });
+
+  it("a whole-file lock from an earlier run follows the file dev changed before this run started", () => {
+    const UNNAMED = "a name no line carries";
+    git("config", "commit.gpgsign", "false");
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    commit("initial");
+    append(started("2026-11-01T04:00:00Z"));
+    append(red("2026-11-01T05:00:00Z", 1, UNNAMED));
+    commit("chore(1-x): tests-red group 1");
+    fs.writeFileSync(path.join(cwd, TEST), body(2));
+    commit("feat: landed on dev");
+    append(started("2026-11-02T04:00:00Z"));
+    commit("chore(1-x): run 2 start");
+    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
+    const runStartBlob = git("rev-parse", `HEAD:${TEST}`);
+    fs.writeFileSync(path.join(cwd, TEST), body(3));
+    const touched = touchedTests(cwd, STATUS, "build");
+    expect(touched.map((t) => t.name)).toEqual([UNNAMED]);
+    expect(touched[0]).toMatchObject({ wholeFile: true, text: runStartBlob, runStart: true });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index ec7e9a011..64b93ae39 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -36,6 +36,7 @@ import {
   statusTimestamp,
   validateCiSelection,
   testRunProblem,
+  tsCompare,
   type LocalEvidenceRef,
 } from "../../ledgers/status.js";
 import {
@@ -744,6 +745,8 @@ export interface TouchedDetail extends TouchedTest {
   fromChange: boolean;
   /** True when no per-test block exists, so the whole file's blob stands in for the test. */
   wholeFile: boolean;
+  /** True when `text` is the test file at the active run's start commit, not the recorded one. */
+  runStart: boolean;
 }
 
 /** The lock's baseline for one planned test: its latest red or recorded change. */
@@ -756,6 +759,8 @@ export interface LockBaseline extends RedTest {
   text: string | null;
   /** The blob of the chain's first baseline (what `tests green` diffs against); null when unknown. */
   origin: string | null;
+  /** The `at` of the newest red row that recorded or moved this baseline. */
+  recordedAt?: string;
 }
 
 /**
@@ -770,12 +775,13 @@ export function lockBaselines(
 ): Map<string, LockBaseline> {
   const out = new Map<string, LockBaseline>();
   /** The newest blob any red recorded per test file (a later tests step's additions included). */
-  const newestBlob = new Map<string, string>();
+  const newestBlob = new Map<string, { blob: string; at: string | undefined }>();
   for (const row of rows) {
     if (row.type !== "step-done") continue;
     if (row.step === RED_STEP && typeof row.group === "number") {
+      const recordedAt = typeof row.at === "string" ? row.at : undefined;
       for (const t of redTestsOf(row)) {
-        if (isGitObjectSha(t.blob)) newestBlob.set(t.test, t.blob);
+        if (isGitObjectSha(t.blob)) newestBlob.set(t.test, { blob: t.blob, at: recordedAt });
         const key = redKey(t.task, t.test, t.testName);
         if (planned !== null && !planned.has(key)) continue;
         const earlier = out.get(key);
@@ -785,13 +791,15 @@ export function lockBaselines(
           !RED_PROVEN.has(t.state) &&
           typeof earlier.block === "string" &&
           earlier.block === t.block;
-        if (!keepsProof)
+        if (keepsProof) earlier.recordedAt = recordedAt;
+        else
           out.set(key, {
             ...t,
             reasons: earlier?.reasons ?? [],
             fromChange: false,
             text: t.blob,
             origin: t.blob,
+            recordedAt,
           });
         // A later task's entry, whatever its state and with or without `from`, is the new
         // baseline of every earlier key of another task naming the same test: the earlier
@@ -806,17 +814,19 @@ export function lockBaselines(
               fromChange: false,
               text: t.blob,
               origin: t.blob,
+              recordedAt,
             });
       }
     }
   }
   // A test no line names (block null) is locked by its whole file, against the file's newest red blob.
   for (const b of out.values()) {
-    const blob = newestBlob.get(b.test);
-    if (b.fromChange || b.block !== null || blob === undefined || b.blob === null) continue;
-    b.blob = blob;
-    b.text = blob;
-    b.origin = blob;
+    const newest = newestBlob.get(b.test);
+    if (b.fromChange || b.block !== null || newest === undefined || b.blob === null) continue;
+    b.blob = newest.blob;
+    b.text = newest.blob;
+    b.origin = newest.blob;
+    b.recordedAt = newest.at;
   }
   return out;
 }
@@ -943,7 +953,10 @@ export function plannedKeys(plan: string | undefined): Set<string> | null {
  * test whose own lines (`testBlock`) no longer hash to the recorded block. A record with no
  * block (written before per-test locking, or when no line carried the name) derives the block
  * from the recorded blob (a `changedTests` record from its `after` blob); when that holds no
- * block either, the whole file's blob is compared.
+ * block either, the whole file's blob is compared. A baseline recorded before the active run's
+ * `workflow-started` row, with no `workflow-failed` row between the two, is compared at the run's
+ * start commit instead when the test's lines (or its whole file) differ there and that commit is
+ * readable, so only this run's edits touch it.
  * Other edits to a test file are free. With `plan` (the plan's text), only tests a `TEST FIRST`
  * line still names are checked: a name the plan dropped locks nothing. Each result carries the
  * test's task, its current block and the reasons already recorded, for `finish`.
@@ -968,8 +981,37 @@ export function touchedTests(
     : fs.existsSync(path.join(top, file))
       ? path.join(top, file)
       : path.resolve(file);
-  for (const t of lockBaselines(workflowRows(statusAbs, workflow), plannedKeys(plan)).values()) {
+  const rows = workflowRows(statusAbs, workflow);
+  const start = activeRunStart(statusAbs, workflow);
+  const startSha =
+    typeof start?.parentSha === "string" &&
+    runGit(top, ["cat-file", "-e", `${start.parentSha}^{commit}`]).ok
+      ? start.parentSha
+      : undefined;
+  const failedAts = rows.filter((r) => r.type === "workflow-failed").map((r) => r.at);
+  const startFiles = new Map<string, { blob: string | null; text: string | null }>();
+  /**
+   * The test file at the active run's start commit, for a baseline recorded before that run
+   * started by a run that did not fail: a failed run's handover commits its edits, which the
+   * next run's start commit then holds.
+   */
+  const atRunStart = (t: LockBaseline) => {
+    if (startSha === undefined || typeof t.recordedAt !== "string") return undefined;
+    const recordedAt = t.recordedAt;
+    if (tsCompare(recordedAt, start?.at) >= 0) return undefined;
+    if (failedAts.some((at) => tsCompare(at, recordedAt) >= 0 && tsCompare(at, start?.at) < 0))
+      return undefined;
+    if (!startFiles.has(t.test)) {
+      const blob = git(top, ["rev-parse", "--verify", "-q", `${startSha}:${t.test}`]);
+      startFiles.set(t.test, { blob, text: blobText(top, blob) });
+    }
+    return startFiles.get(t.test);
+  };
+  for (const t of lockBaselines(rows, plannedKeys(plan)).values()) {
     const now = blockHash(textOf(t.test), t.testName);
+    const startFile = atRunStart(t);
+    let text = t.text;
+    let runStart = false;
     const hit = (wholeFile: boolean) =>
       touched.push({
         test: t.test,
@@ -977,10 +1019,11 @@ export function touchedTests(
         task: t.task,
         block: now,
         reasons: t.reasons,
-        text: t.text,
+        text,
         origin: t.origin,
         fromChange: t.fromChange,
         wholeFile,
+        runStart,
       });
     let block = t.block ?? null;
     if (block === null) block = blockHash(blobText(top, t.blob ?? t.text), t.testName);
@@ -989,9 +1032,25 @@ export function touchedTests(
         if (now !== null && t.reasons.length > 0) hit(true);
         continue;
       }
-      if (git(top, ["hash-object", "--", t.test]) !== t.blob) hit(true);
+      // A file that differs at the run start from an earlier run's red is locked at its run-start blob.
+      let blob = t.blob;
+      if (startFile !== undefined && startFile.blob !== blob) {
+        blob = startFile.blob;
+        text = startFile.blob;
+        runStart = true;
+      }
+      if (git(top, ["hash-object", "--", t.test]) !== blob) hit(true);
       continue;
     }
+    // A test whose lines differ at the run start from an earlier run's red is locked at its run-start lines.
+    if (startFile !== undefined) {
+      const startBlock = blockHash(startFile.text, t.testName);
+      if (startBlock !== block) {
+        block = startBlock;
+        text = startFile.blob;
+        runStart = true;
+      }
+    }
     if (now !== block) hit(false);
   }
   return touched;
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index abf2796f6..ce60d073d 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -192,3 +192,6 @@
 {"schema":3,"ts":1797459593071,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":4,"lastConfirmed":1797459593071}
 {"schema":3,"ts":1797460055463,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":3,"lastConfirmed":1797460055463}
 {"schema":3,"ts":1797577794487,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":25,"lastConfirmed":1797577794487}
+{"schema":3,"ts":1797579572313,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` \"edit tiers › a write outside the repo is refused once, then runs with no checklist\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e05b4c2fcc990ab6a22971522c0afbce0ff6ddb9"},"recurrenceCount":3,"lastConfirmed":1797579572313}
+{"schema":3,"ts":1797580117185,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` \"edit tiers › a write outside the repo is refused once, then runs with no checklist\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e05b4c2fcc990ab6a22971522c0afbce0ff6ddb9"},"recurrenceCount":4,"lastConfirmed":1797580117185}
+{"schema":3,"ts":1797586948230,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":20,"lastConfirmed":1797586948230}
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 3093fa99f..e463a6f3c 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -466,7 +466,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | --- | --- | --- | --- | --- |
 | GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
-| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → the one ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit (not on OpenCode) → advisory naming the bypassed gate | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
+| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → the one ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
 - **Never a must-do:** hook text is advisory and fails open. The guardrails deny tier refuses the command, but it fails open too. It never fires on an untrusted Codex `.codex/` layer, and it arrives after the edit on OpenCode. A prompt instruction that must hold stays in the prompt.
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 3fcbbce26..6f6fdd6ce 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -316,7 +316,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE` (no `ask` rows); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
-| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
+| Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All five; OpenCode and Antigravity hold the first call once with the advisory, and the identical retry runs |
 | GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory, never blocks |
 
@@ -363,7 +363,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Part | Shared by | Holds |
 | --- | --- | --- |
-| `gateguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard`; Claude, Codex, Antigravity, Cursor `guardrails` | gate-config table, checklists, docs advisory, dedup state, `firstTouchAdvice`, `selectAdvice` |
+| `gateguard-engine.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard`; Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | gate-config table, checklists, docs advisory, dedup state, `firstTouchAdvice`, `selectAdvice` |
 | `guardrails-advice.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard` and `guardrails` | per-host `ADVICE_BUDGETS`, `adviceSize` and `composeAdvice`, the one function that writes every host's guardrails refusal and advice text (delegating file-edit block selection only when `selectAdvice` and `shellEditAdvisory` are spliced in) |
 | `gateguard-edit-payload.js` | Claude, Cursor `gateguard` | `Edit` / `Write` / `MultiEdit` payload adapter `bkitGateguard(payload)` |
 | `shell-lex.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` and `readguard` | quote-aware shell lexer (`matchParen`, `lexShell`), handling quotes, backslash escapes, comments, heredoc bodies and nested substitutions, and recording the variables each command expands (`expandedNames`) |
@@ -388,7 +388,7 @@ Per host, outside the parts:
 - Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
-- OpenCode `guardrails`: splices `guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js` (omitting `gateguard-engine.js`), evaluates `classifyShell` on the `shell` / `bash` tool, checks the `read` tool with `classifyRead` (a private-key file denied every time, an env file refused once) and `webfetch` against the network allowlist with `curlWgetHostAllowed` (a host off the list refused once), throws `BkitGuardrailsDeny` every time on a hard deny and on the production tier, holds a refused-once command once per `(sessionID, workdir, command)` with the retry line, and lets the command run on any other error.
+- OpenCode `guardrails`: splices `guardrails-advice.js`, `gateguard-engine.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js`, evaluates `classifyShell` on the `shell` / `bash` tool, checks the `read` tool with `classifyRead` (a private-key file denied every time, an env file refused once) and `webfetch` against the network allowlist with `curlWgetHostAllowed` (a host off the list refused once), throws `BkitGuardrailsDeny` every time on a hard deny and on the production tier, holds a refused-once command or a shell edit once per `(sessionID, workdir, command)` with the retry line, the shell-edit notice and the per-file checklist acknowledged only when the hold delivers it, and lets the command run on any other error.
 - `preflight`: the trigger (Claude `LINEAR_ISSUE_ID`, Cursor `is_background_agent` and the `.bkit/.runtime-cursor` marker), the Claude-only Darwin brew check, and the `emit_context` shape.
 
 **Shell guardrails on Claude Code and OpenCode — what is checked:**
@@ -505,7 +505,7 @@ Tool registration, target extraction and delivery are three separate checks. A f
 | Cursor | `Write`, `Delete` | `beforeShellExecution` guard | The shipped edit driver sends `additional_context` on an allow. Current docs describe `agent_message` for a denied call, so the `additional_context` envelope is unverified. Shell hooks document `agent_message` separately. |
 | Codex | `apply_patch` (every target in the batch) | `Bash` initial commands | `PreToolUse.additionalContext` is documented as model-visible. Timing before the pending edit is unverified. Later interactive input through `write_stdin` is not checked. The `.codex/` layer must be trusted. |
 | Antigravity | `write_to_file`, `replace_file_content`, `multi_replace_file_content`, `write_file`, `edit_file` | `run_command` | Deny once with the reminder as `reason`, then allow the identical retry. No new shell denial. |
-| OpenCode | `write`, `edit`, `patch` | none | The advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage, and `bkit-guardrails.js` evaluates the deny, refuse-once, production and `secret` shell tiers without edit advice. |
+| OpenCode | `write`, `edit`, `patch` | `shell` / `bash` | Edit tools: the advisory is appended to the tool result after the edit. This is an explicit gap: it is not before-edit coverage. Shell: `bkit-guardrails.js` holds the first call once with the reminder as the thrown reason, then allows the identical retry. |
 
 Arbitrary custom or MCP tools are not inferred from a generic tool name.
 
diff --git a/.bkit/templates/scripts/ci/bkit-unit-budget.mjs b/.bkit/templates/scripts/ci/bkit-unit-budget.mjs
index f0043c7c8..553a63992 100644
--- a/.bkit/templates/scripts/ci/bkit-unit-budget.mjs
+++ b/.bkit/templates/scripts/ci/bkit-unit-budget.mjs
@@ -1,5 +1,7 @@
 #!/usr/bin/env node
-// Copy into scripts/ci/ next to the test launcher. Read the lock budget before Turbo filters the environment.
+// Example. Copy into scripts/ci/ next to the test launcher and own it.
+// bkit install does not write this file and does not overwrite a copy.
+// Read the lock budget before Turbo filters the environment.
 import { pathToFileURL } from "node:url";
 
 function positiveInteger(value, name) {
diff --git a/.bkit/version b/.bkit/version
index 1d9c0f24b..008e9474d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,10 +208,10 @@
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
     ".bkit/jsonl.md": "930f2a8266d9502fd59214ef9a511248c0029d88952262cee05ed6d20405235d",
-    ".bkit/providers.md": "d56999fe93b69958be0b97fb9fd2963401cac58b008c5aca905640d4f10c60e8",
-    ".bkit/prompts.md": "108c15cf657baa4f62959b9e2353233146f9981d78cc08b2675f043f86f1e024",
+    ".bkit/providers.md": "a080f9dbb85b79227dbbbdcb73365aec9a07cb1685366017a2ed457bf1ea0ed2",
+    ".bkit/prompts.md": "642d518913a866f3344e57bf8f0782e35b43845a399a3f65a96108ef6694749c",
     ".bkit/trackers.md": "92e42a80742345388d0b9510e4520f44562eba1e77e715c45eacb5bfab1684a2",
-    ".bkit/workflows.md": "4102a8a08607f495038f11bf7e26b20e8ad4cd36a6de4423cb2cdb99541364ce",
+    ".bkit/workflows.md": "4acb54744eaa92e81fe404f35d5419c8bc1b579fd09f7af324cba1b8bd2db659",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "91458a327dcfee4bc6ef5c1b5aedec7af0471c8708bc3ec0c35497c59eba9e30",
     ".opencode/agents/bkit-build-plan-tasks.md": "6d75c2003ddcb4509cd0c3db7e64f562e471ddecf0f8f42adc0da68ad3a03667",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff9df54095b115360f6c8c14da5a1f033955d9cabbae063ee80ec5f298c9520d",
-    ".opencode/plugin/bkit-guardrails.js": "bc064fed735b3a00afa63c29752a546cfd5c160277dc2aedb9ec1788de3240de",
+    ".opencode/plugin/bkit-guardrails.js": "d23e0b1693144648c8a84f658bec8648f6ec97b2935b83590f824839e7fd6813",
     ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
   },
   "claudeAllowDerived": [
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 865c94d52..0f36bd7a5 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1936,7 +1936,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
 - **The report, never the exit code:** a misspelled path, a syntax error, and an import of unwritten code all exit non-zero like a real failure; a test-name filter matching nothing exits 0 with the test skipped. Only the named test's own outcome counts, except that when no case carries the planned name and the report holds no case, or every case is non-passing with a name containing the file's stem, the file is `red-not-loaded` (per-runner commands: `docs/testing.md` § Test first): the tests step writes no source, so an import of unwritten code is the expected shape of a red.
-- **Each planned test case is locked, not its file:** `steps finish` compares every recorded planned test with its baseline and refuses any code-step change, including formatting, with exit 11. Its `problem` names the test and recorded red, gives a `git show` command, and directs the agent to restore those lines while preserving other source edits. The workflow passes that problem unchanged in one re-ask, then takes Failure Path on another refusal. Other tests, helpers and new tests in the file remain editable. A missing recorded block is derived from the stored blob, falling back to the whole file only when no block can be found.
+- **Each planned test case is locked, not its file:** `steps finish` compares every recorded planned test with its baseline and refuses any code-step change, including formatting, with exit 11. Its `problem` names the test and recorded red, gives a `git show` command, and directs the agent to restore those lines while preserving other source edits. The workflow passes that problem unchanged in one re-ask, then takes Failure Path on another refusal. Other tests, helpers and new tests in the file remain editable. A missing recorded block is derived from the stored blob, falling back to the whole file only when no block can be found. A red recorded before the active run started, with no `workflow-failed` row since, is compared with the test's lines at the active run's `workflow-started` `parentSha` when those differ and that commit is readable, and the refusal then names those run-start lines.
 - **Literal names:** a planned name must be a `<testcase name>` the repo's `bkit:test:file` writes (red and green match a case whose name equals it or ends with ` {name}`); a runner that reports one case per file means the plan names the file (per-runner commands: `docs/testing.md` § Test first). The lock finds a test by its name, so a new planned test carries its name as a literal string. A plan may name a test by its suite path as a JUnit report does (`suite > test`); red and green match that path as a suffix of the case name, and the lock finds the test by the last `>` segment when no line carries the whole path, before it tries an each-title against the whole path. A name found no way (a `${…}` template string, a table held in a variable, `@pytest.mark.parametrize`) locks the whole file. An existing test titled by an `it.each` / `test.each` / `describe.each` template (an each-title) is found by the name the runner reports, at the first title where all three hold, test lines in file order before suite lines:
   - the title is the first argument of the curried call: the text before it, spaces ignored, ends with `)(` or a backtick and `(`, on its line or, when the title opens its line, on the line before;
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index ca5eb8ae2..e00570c40 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -33,6 +33,10 @@ const require = createRequire(import.meta.url);
 // opencode terminal tool names: `shell` in v2, `bash` before v2.
 const SHELL_TOOLS = new Set(["shell", "bash"]);
 
+// The plugin process outlives a tool call, so a warned file whose state file cannot be
+// written is remembered in process.
+const GATEGUARD_PROCESS_PERSISTS = true;
+
 // --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
 // guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
 
@@ -124,6 +128,525 @@ function composeAdvice(v, host, budget, call = {}) {
   return { text: `${fixed}${sep}${context}`, selected };
 }
 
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
+  if (isScratchPath(filePath, cwd)) return null;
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
+const ADVICE_NOTICE_RESERVE = 512;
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
+// relative to `root`, the evidence root the shell analysis used; they normalize to the same
+// absolute identity the edit tools record, so both channels share one warning. A shell
+// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+function shellTargetBlocks(targets, root, sessionId, agentId) {
+  const base = root || process.cwd();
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
+// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
+// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
+// template copies (`.bkit/templates/**`) are never live files.
+const EDIT_LIVE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+];
+// Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
+const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
+const EDIT_ONCE_PATTERN = /^\.github\/workflows\/.+/;
+
+// The nearest directory at or above `dir` that holds a `.git` entry (a folder, or a file in a
+// worktree), or null.
+function editRepoRoot(dir) {
+  let at = path.resolve(dir);
+  for (;;) {
+    if (fs.existsSync(path.join(at, ".git"))) return at;
+    const up = path.dirname(at);
+    if (up === at) return null;
+    at = up;
+  }
+}
+
+// `abs` with its symlinks resolved as far as it exists, so a temp dir spelled two ways compares equal.
+function editRealPath(abs) {
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    // the file does not exist yet: resolve its folder instead
+    const dir = path.dirname(abs);
+    return dir === abs ? abs : path.join(editRealPath(dir), path.basename(abs));
+  }
+}
+
+// `filePath` resolved against `cwd` (empty means `process.cwd()`) and made relative to the
+// repository above it: `{ abs, rel }` with real paths, or null when the path is unusable or no
+// repository is found. `rel` starts with `..` or is absolute for a path outside the repository.
+function editRepoRelative(filePath, cwd) {
+  if (!filePath || typeof filePath !== "string") return null;
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  const root = editRepoRoot(base);
+  if (!root) return null;
+  const abs = editRealPath(path.resolve(base, filePath));
+  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  return { abs, rel };
+}
+
+function editRelOutside(rel) {
+  return rel === ".." || rel.startsWith("../") || path.isAbsolute(rel);
+}
+
+// True for a scratch path: the repo-root `tmp/` folder of the repository above `cwd` or a path
+// under it, or a path in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under
+// one, each compared as a real path. False when no repository is found.
+function isScratchPath(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return false;
+  if (!editRelOutside(found.rel)) return found.rel === "tmp" || found.rel.startsWith("tmp/");
+  return [os.tmpdir(), "/tmp", "/private/tmp"].some((dir) => {
+    const inTemp = path.relative(editRealPath(dir), found.abs).replace(/\\/g, "/");
+    return !editRelOutside(inTemp);
+  });
+}
+
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  const found = editRepoRelative(filePath, cwd);
+  if (!found) return null;
+  const { abs, rel } = found;
+  if (rel === "") return null;
+  if (editRelOutside(rel)) {
+    return { tier: "refuse-once", rel: abs };
+  }
+  if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
+    return { tier: "hard", rel };
+  }
+  return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
+}
+
+function editTierAdvice(tier, rel) {
+  if (tier === "hard") {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
+      `- Change a hook or permission file through its source in bkit and \`bkit upgrade\`.\n` +
+      `- Add ledger rows with \`bkit ledgers append\`.\n` +
+      `Repeating the call does not run it.`
+    );
+  }
+  return `[bkit GateGuard] \`${rel}\` is a CI workflow file or lies outside the repository, so this first edit call is refused.\nCheck the change is intended before you repeat it.`;
+}
+
+// The edit-tier decision for one edit: null to go on to the checklist, or `{ reason }` to refuse.
+// A hard tier refuses every call. A refuse-once tier refuses the first call under its own
+// `gateguard-edit` hold and logs the identical retry; the retry is spent for the session, so
+// the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
+// and `guardContext` from the guard parts in scope.
+function editTierGate(filePath, sessionId, agentId, cwd, host) {
+  const found = editTier(filePath, cwd);
+  if (!found) return null;
+  const text = editTierAdvice(found.tier, found.rel);
+  if (found.tier === "hard") return { reason: text };
+  if (process.env.BKIT_GATEGUARD === "off") return null;
+  const sid = dedupKey(sessionId, agentId);
+  const key = normalizeIdentity(filePath, cwd);
+  const spent = `edit-tier:${key}`;
+  if (alreadyWarned(sid, spent)) return null;
+  const guard = guardContext({ cwd: cwd || process.cwd() });
+  const held = holdOrRetry(
+    "gateguard-edit",
+    sid,
+    JSON.stringify(["edit-tier", key]),
+    text,
+    {
+      host,
+      session: sessionId,
+      agent: agentId,
+      cwd: cwd || process.cwd(),
+      fid: guard.fid,
+      rule: "edit-tier",
+      command: `edit ${found.rel}`,
+    },
+    guard,
+  );
+  if (!held.allow) return { reason: held.reason };
+  try {
+    markWarned(sid, spent);
+  } catch {
+    // the state file cannot be written: remember the spent hold in this process
+    warnedInProcess.add(inProcessKey(sid, spent));
+  }
+  return null;
+}
+
 // --- Shared shell lexer: spliced into every guardrails and ReadGuard hook.
 // Plain quote-aware tokenization with no host imports or runtime dependencies.
 
@@ -4482,8 +5005,8 @@ function guardFetch(input, sessionID) {
 
 /**
  * Takes the tool name, its arguments and optional session id; returns the refusal text
- * for a command `classifyShell` blocks or holds once, a `read` or `webfetch` it refuses,
- * or null when allowed.
+ * for a command `classifyShell` blocks or holds once (a shell edit included), a `read` or
+ * `webfetch` it refuses, or null when allowed.
  */
 function bkitGuardrails(toolName, args, sessionID) {
   const input = args && typeof args === "object" ? args : null;
@@ -4502,11 +5025,18 @@ function bkitGuardrails(toolName, args, sessionID) {
   const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
     command: c,
     ctx,
+    session: sessionID,
     reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
   });
   if (v.tier === "deny") return advice.text;
-  if (v.tier !== "refuse-once") return null;
   const dir = workdir ? path.resolve(workdir) : process.cwd();
+  if (v.tier === "edit") {
+    const sent = adviseOnceDelivery("guardrails", sessionID, JSON.stringify([dir, c]), advice.text);
+    if (!sent.delivered) return null;
+    acknowledgeSelected(advice.selected);
+    return sent.decision.reason;
+  }
+  if (v.tier !== "refuse-once") return null;
   const held = holdOrRetry(
     "guardrails",
     sessionID,
@@ -4515,7 +5045,9 @@ function bkitGuardrails(toolName, args, sessionID) {
     { host: "opencode", session: sessionID, cwd: dir, fid: ctx.guard.fid, rule: v.id, command: c },
     ctx.guard,
   );
-  return held.allow ? null : held.reason;
+  if (held.allow) return null;
+  acknowledgeSelected(advice.selected);
+  return held.reason;
 }
 
 // bkit:end
diff --git a/DETAILS.md b/DETAILS.md
index 91c928ad3..f36e3b252 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2733 symbols · 64 files"]
+    n_bkit_core_engine_commands["commands<br/>2734 symbols · 64 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|637| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|523| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index ba1c5397b..cac054e77 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -36,8 +36,12 @@ import { codeSpan, parsePlanBlocks } from "./plan-blocks.js";
 import { PLAN_TASKS_STEP, isGitObjectSha, managedActiveWorkflowRows, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
 import { addTakeoverTasks, PlanTickTasksError, preparePlanTick, } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
-/** The recorded file blob an agent can inspect while restoring one locked test. */
+/** The baseline file blob an agent can inspect while restoring one locked test. */
 function recordedTestBaseline(test) {
+    if (test.runStart)
+        return !isGitObjectSha(test.text)
+            ? `${codeSpan(test.test)} ${codeSpan(test.name)} did not exist at this run's start commit.`
+            : `${codeSpan(test.test)} ${codeSpan(test.name)} run-start lines are blob ${test.text} (the file at this run's start commit). Inspect it with \`git show ${test.text}\`.`;
     const baseline = test.fromChange ? "recorded change" : "recorded red";
     return !isGitObjectSha(test.text)
         ? `${codeSpan(test.test)} ${codeSpan(test.name)} has no recorded file blob. Read its TASK ${test.task} red record before restoring it.`
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index a16d19197..65fab4831 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -24,7 +24,7 @@ import { BKIT_GATE_CHANGED_SCRIPT, BKIT_LINT_FILE_SCRIPT, BKIT_TEST_FILE_SCRIPT,
 import { clampLogPath } from "../../ledgers/clamp-log.js";
 import { COMPACT_LEDGERS } from "../../ledgers/compact.js";
 import { fold, normalizeEvent } from "../../ledgers/telemetry.js";
-import { appendLine, createExclusive, statusTimestamp, validateCiSelection, testRunProblem, } from "../../ledgers/status.js";
+import { appendLine, createExclusive, statusTimestamp, validateCiSelection, testRunProblem, tsCompare, } from "../../ledgers/status.js";
 import { CommandError, EXIT, classifyLockOutcome, git, outboxRel, outboxRoot, runGit, wholeNumber, } from "../lib.js";
 import { parseJson } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
@@ -494,9 +494,10 @@ export function lockBaselines(rows, planned) {
         if (row.type !== "step-done")
             continue;
         if (row.step === RED_STEP && typeof row.group === "number") {
+            const recordedAt = typeof row.at === "string" ? row.at : undefined;
             for (const t of redTestsOf(row)) {
                 if (isGitObjectSha(t.blob))
-                    newestBlob.set(t.test, t.blob);
+                    newestBlob.set(t.test, { blob: t.blob, at: recordedAt });
                 const key = redKey(t.task, t.test, t.testName);
                 if (planned !== null && !planned.has(key))
                     continue;
@@ -506,13 +507,16 @@ export function lockBaselines(rows, planned) {
                     !RED_PROVEN.has(t.state) &&
                     typeof earlier.block === "string" &&
                     earlier.block === t.block;
-                if (!keepsProof)
+                if (keepsProof)
+                    earlier.recordedAt = recordedAt;
+                else
                     out.set(key, {
                         ...t,
                         reasons: earlier?.reasons ?? [],
                         fromChange: false,
                         text: t.blob,
                         origin: t.blob,
+                        recordedAt,
                     });
                 // A later task's entry, whatever its state and with or without `from`, is the new
                 // baseline of every earlier key of another task naming the same test: the earlier
@@ -527,18 +531,20 @@ export function lockBaselines(rows, planned) {
                             fromChange: false,
                             text: t.blob,
                             origin: t.blob,
+                            recordedAt,
                         });
             }
         }
     }
     // A test no line names (block null) is locked by its whole file, against the file's newest red blob.
     for (const b of out.values()) {
-        const blob = newestBlob.get(b.test);
-        if (b.fromChange || b.block !== null || blob === undefined || b.blob === null)
+        const newest = newestBlob.get(b.test);
+        if (b.fromChange || b.block !== null || newest === undefined || b.blob === null)
             continue;
-        b.blob = blob;
-        b.text = blob;
-        b.origin = blob;
+        b.blob = newest.blob;
+        b.text = newest.blob;
+        b.origin = newest.blob;
+        b.recordedAt = newest.at;
     }
     return out;
 }
@@ -645,7 +651,10 @@ export function plannedKeys(plan) {
  * test whose own lines (`testBlock`) no longer hash to the recorded block. A record with no
  * block (written before per-test locking, or when no line carried the name) derives the block
  * from the recorded blob (a `changedTests` record from its `after` blob); when that holds no
- * block either, the whole file's blob is compared.
+ * block either, the whole file's blob is compared. A baseline recorded before the active run's
+ * `workflow-started` row, with no `workflow-failed` row between the two, is compared at the run's
+ * start commit instead when the test's lines (or its whole file) differ there and that commit is
+ * readable, so only this run's edits touch it.
  * Other edits to a test file are free. With `plan` (the plan's text), only tests a `TEST FIRST`
  * line still names are checked: a name the plan dropped locks nothing. Each result carries the
  * test's task, its current block and the reasons already recorded, for `finish`.
@@ -665,18 +674,49 @@ export function touchedTests(top, file, workflow, plan) {
         : fs.existsSync(path.join(top, file))
             ? path.join(top, file)
             : path.resolve(file);
-    for (const t of lockBaselines(workflowRows(statusAbs, workflow), plannedKeys(plan)).values()) {
+    const rows = workflowRows(statusAbs, workflow);
+    const start = activeRunStart(statusAbs, workflow);
+    const startSha = typeof start?.parentSha === "string" &&
+        runGit(top, ["cat-file", "-e", `${start.parentSha}^{commit}`]).ok
+        ? start.parentSha
+        : undefined;
+    const failedAts = rows.filter((r) => r.type === "workflow-failed").map((r) => r.at);
+    const startFiles = new Map();
+    /**
+     * The test file at the active run's start commit, for a baseline recorded before that run
+     * started by a run that did not fail: a failed run's handover commits its edits, which the
+     * next run's start commit then holds.
+     */
+    const atRunStart = (t) => {
+        if (startSha === undefined || typeof t.recordedAt !== "string")
+            return undefined;
+        const recordedAt = t.recordedAt;
+        if (tsCompare(recordedAt, start?.at) >= 0)
+            return undefined;
+        if (failedAts.some((at) => tsCompare(at, recordedAt) >= 0 && tsCompare(at, start?.at) < 0))
+            return undefined;
+        if (!startFiles.has(t.test)) {
+            const blob = git(top, ["rev-parse", "--verify", "-q", `${startSha}:${t.test}`]);
+            startFiles.set(t.test, { blob, text: blobText(top, blob) });
+        }
+        return startFiles.get(t.test);
+    };
+    for (const t of lockBaselines(rows, plannedKeys(plan)).values()) {
         const now = blockHash(textOf(t.test), t.testName);
+        const startFile = atRunStart(t);
+        let text = t.text;
+        let runStart = false;
         const hit = (wholeFile) => touched.push({
             test: t.test,
             name: t.testName,
             task: t.task,
             block: now,
             reasons: t.reasons,
-            text: t.text,
+            text,
             origin: t.origin,
             fromChange: t.fromChange,
             wholeFile,
+            runStart,
         });
         let block = t.block ?? null;
         if (block === null)
@@ -687,10 +727,26 @@ export function touchedTests(top, file, workflow, plan) {
                     hit(true);
                 continue;
             }
-            if (git(top, ["hash-object", "--", t.test]) !== t.blob)
+            // A file that differs at the run start from an earlier run's red is locked at its run-start blob.
+            let blob = t.blob;
+            if (startFile !== undefined && startFile.blob !== blob) {
+                blob = startFile.blob;
+                text = startFile.blob;
+                runStart = true;
+            }
+            if (git(top, ["hash-object", "--", t.test]) !== blob)
                 hit(true);
             continue;
         }
+        // A test whose lines differ at the run start from an earlier run's red is locked at its run-start lines.
+        if (startFile !== undefined) {
+            const startBlock = blockHash(startFile.text, t.testName);
+            if (startBlock !== block) {
+                block = startBlock;
+                text = startFile.blob;
+                runStart = true;
+            }
+        }
         if (now !== block)
             hit(false);
     }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index ed5e7a290..0fe2c6c2e 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2733 symbols · 64 files"]
+    n_bkit_core_engine_commands["commands<br/>2734 symbols · 64 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -135,7 +135,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|637| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|523| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
@@ -312,7 +312,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_summary["summary<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>11 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>36 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>162 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>163 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>39 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
@@ -394,6 +394,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_workflows -->|25| n_bkit_core_engine_commands_workflow_locks
+  n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_checks_before_index -->|23| n_bkit_core_engine_checks_before_repo
@@ -401,7 +402,6 @@ flowchart LR
   n_bkit_core_engine_checks_before_repo -->|22| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_junit -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_locks -->|22| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|22| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
@@ -428,11 +428,11 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_opencode -->|18| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_runtime -->|16| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests -->|16| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
@@ -466,6 +466,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_open_decision -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_commands_workflow_time_split
   n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_ledgers_journal
+  n_bkit_core_engine_commands_workflow_tests -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
@@ -488,7 +489,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_status -->|11| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tasks -->|11| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_workflows -->|11| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_worktrees -->|11| n_bkit_core_engine_ledgers_status
diff --git a/docs/testing.md b/docs/testing.md
index 2a2972241..70e7a43d3 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -933,7 +933,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` | Integration | Claude GateGuard hook (`.claude/hooks/bkit-gateguard.cjs`, spawned as a real process): advisory / deny modes, dedup, docs/\*.md density advisory (path-scoped, segment match), `NotebookEdit` (`notebook_path`) payloads, and shell-edit targets sharing the edit tools' once-per-file warning record. |
 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | Unit | OpenCode GateGuard plugin: subagents included, advisory / deny modes, dedup, docs/\*.md density advisory, managed-block boundary (no `export` inside the marker region), twin parity vs the Claude hook; preparing advice leaves warning state unchanged, absolute and relative spellings of a path share one identity per session and agent, `off` writes no state, shell advice stays advisory under `deny`, and unavailable state falls back to the in-process set. |
 | `.bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts` | Integration | Cursor GateGuard hook (`.cursor/hooks/bkit-gateguard.cjs`, spawned): advisory via `additional_context` on an allow, deny via `agent_message`, workspace-relative path resolution, `Delete` payloads, managed-block parity with the Claude twin; a shell target stays eligible after an edit reminder the host cannot confirm. |
-| `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | Integration | One GateGuard behaviour table asserted on all five hosts' generated hooks (template + `hooks/`, as install writes them) through per-host adapters — advisory content, docs density, dedup, modes, fail-open — plus the documented deviations; every host's block carries `gateguard-engine.js` verbatim. The shell corpus (exact targets, unknown-target notice, shared acknowledgement) runs through every shell adapter, a fetch-plus-edit command that must carry the per-file checklist when it fits the host budget and otherwise the omission notice with the target left unacknowledged, and a serial cold-start case checks a maximum-input command (80 long multi-byte targets), the same command with a missing state folder (`unavailable-state`) and an edit run from a deleted working directory (`unavailable-cwd`) against min(1 second, a quarter of the host timeout) and the host's response budget. Scratch paths: an edit or create under the repo-root `tmp/` gets no advice on any host, `BKIT_GATEGUARD=deny` included, and a shell write there gets none on the four shell hosts, while `src/tmp/` still does; a write in a system temp folder is refused once, then runs with no checklist, and any other outside-repo retry carries the checklist. Fixture output proves emission only; whether a live model receives the advice before the pending edit stays unverified on every host. |
+| `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | Integration | One GateGuard behaviour table asserted on all five hosts' generated hooks (template + `hooks/`, as install writes them) through per-host adapters — advisory content, docs density, dedup, modes, fail-open — plus the documented deviations; every host's block carries `gateguard-engine.js` verbatim. The shell corpus (exact targets, unknown-target notice, shared acknowledgement) runs through every shell adapter, OpenCode's included through a child-process runner that imports the rendered plugin and maps its first-call hold to `deny`, a fetch-plus-edit command that must carry the per-file checklist when it fits the host budget and otherwise the omission notice with the target left unacknowledged, and a serial cold-start case checks a maximum-input command (80 long multi-byte targets), the same command with a missing state folder (`unavailable-state`) and an edit run from a deleted working directory (`unavailable-cwd`) against min(1 second, a quarter of the host timeout) and the host's response budget. Scratch paths: an edit or create under the repo-root `tmp/` gets no advice on any host, `BKIT_GATEGUARD=deny` included, and a shell write there gets none on the five shell hosts, while `src/tmp/` still does; a write in a system temp folder is refused once, then runs with no checklist, and any other outside-repo retry carries the checklist. Fixture output proves emission only; whether a live model receives the advice before the pending edit stays unverified on every host. |
 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | Integration | Antigravity guardrails hook on the host's live-verified `{ toolCall, conversationId }` / `{ decision, reason }` contract: deny tier every time, ask tier → Antigravity `ask`, advisory tiers deny once then allow the identical retry through a lock-serialized atomic bounded (<= 32) SHA-256 digest array (parallel retry isolation, lock-break timeout, corrupt-file recovery, deduplicated GateGuard retry cleanup), other tools allowed, fail-open; `.bkit/allowlist.json` found from the plugin dir (payload `workspacePaths`, or the walk up to `.git`). `view_file` and `read_file` secret reads: `*.pem` / `*.p12` / `id_rsa` deny every time, `.env` / `.bkit/.env` / `.env.*` ask, ordinary files and `.env.example` allow; shipped `hooks.json` registers guardrails on `view_file\|read_file\|run_command`. Shell edits: `node dist/cli.js --version` and `python3 tools/gen.py` are not held, a stronger deny or ask decision is never downgraded by edit advice, an allowed fetch plus an edit emits both notices, multi-replace targets get the shared advice, and a target stays eligible when the retry transport cannot deliver it. |
 | `.bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts` | Integration | Real `bkit install --antigravity` into a temp repo; runs the three shell commands from the installed `.agents/plugins/bkit/hooks.json` (GateGuard, guardrails, ReadGuard) via `sh -c` from the plugin folder and from the workspace root, and asserts each prints its hook's JSON `deny` (every command ends `\|\| true`, so only stdout proves the script ran); control with the hook scripts deleted prints nothing. |
 | `.bkit/core/engine/audits/hooks/claude-hook-commands.integration.test.ts` | Integration | Real `bkit install --claude` into a temp repo; runs the installed `.claude/settings.json` hook commands via `sh -c` from `src/` with `CLAUDE_PROJECT_DIR` set to the project root: guardrails asks on a `main` push, GateGuard gives its one-time new-file advisory, ReadGuard gives the repeat-read note on the identical second read, and preflight prints the rules-read advisory; every bkit hook command reaches its script through `"$CLAUDE_PROJECT_DIR"/.claude/hooks/`; control with the hook scripts deleted: the guarded commands (guardrails, GateGuard, ReadGuard, cloud-bootstrap) print nothing and exit 0. |
@@ -947,7 +947,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/check-dist.integration.test.ts` | Integration | `scripts/gate/bkit-check-dist.mjs` in a scratch git repo: a staged edit with a matching staged `dist/` passes beside an unstaged engine edit; a stale staged `dist/` exits 1 with `[bkit] dist/ is stale`; the working tree's `dist/` bytes and `tmp/` stay untouched; a staged `dist/` file shadowed by a tab-named twin exits 1 as stale; a staged `dist/` that matches the build only through a `.gitattributes` filter exits 1 as stale; a staged `tsconfig.json` with `noEmit` and no staged `dist/` exits 1 with `[bkit] the staged tree compiles to no file under dist/`; `--ref=<commit>` judges that commit: a stale commit fails while the fix is staged, a correct commit passes beside an unrelated staged engine edit, a `--ref` value that is empty, starts with `-` or is not a commit exits 1 with `[bkit] --ref value is not a commit` and leaves no scratch folder; without `--ref` the index is read. |
 | `.bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts` | Integration | `tests/shell/setup_suite.bash` under a linked worktree's `GIT_DIR`: clears every `GIT_*` variable, fails and undoes a test's identity or `core.bare` write; a hanging bats test fails with `timeout after` under `CI=true`. |
 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | Integration | Cursor destructive-op / secret-exposure hook (`.cursor/hooks/bkit-guardrails.cjs`, spawned): the tiers judge the commands that run, not quoted text (a quoted commit message, `echo`, `grep` and `gh` body allowed; a force push inside `$(…)`, `bash -c` (also `bash -c -- '…'`), `eval`, `env -S`, `find -exec`, `function f { …; }`, a heredoc fed to `bash`, literal `echo` / `printf` / `cat <<` text piped into a shell, an `echo` in `<(…)` given to `bash` or `source`, or behind `timeout` / `env -u` / `nice` / `setsid` refused; `echo … \| grep` and `echo … \| cat` allowed; a command over 256 KiB cut on a character boundary); `rm -rf` of a root or home (also `//`, `/.`, behind `doas` or `busybox`) refused and of a project path allowed, a world-writable `chmod -R` of `/` (`777`, `0777`, `a+rwx`), `sudo` and `doas` as program or wrapper, `bkit tests jump` (refused on Codex only), every `git reset`, `git stash` and non-denied `git push` asked on Cursor, `cat .env` and `cat < .env`; the deny part spliced once into the Claude, Codex, Cursor and Antigravity hooks; curl-wget host allowlist read from the parsed curl / wget words only (a URL in a quoted `echo` is not a fetch; one after `--` or behind `timeout` / `env -u` is), private-key and `.env` reads, managed-block boundary. Shell-edit advice from the known-writers table: each writer names its target (`perl -lpi` and `-0777pi` too), a variable target (also `find -exec sed -i … {} +`) warns without a name, `git -C sub apply` warns, `node` / `python3` script runs, `prettier --check` and `git checkout -b` are silent; the analysis bounds and the output budget; `guardrails-shell.js` is at most 1433 lines; live visibility on any host stays unverified. |
-| `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Integration | The five hosts' guardrails hooks as install renders them: `composeAdvice` gives Codex, Cursor and Antigravity one advice text for deny, ask, secret, fetch and edit apart from the host name, and a long fetch command is cut inside the 2000-byte budget; the Claude hook prints a deny JSON and exits 0 for an `env -u FOO` force push and no deny for a quoted one; the OpenCode plugin, run in process on 1.x and 2.0 payloads, throws for that force push, returns for `git status` and returns when it errors; one command table gets the same refuse-or-allow verdict on all five hosts, with ask on Cursor and Antigravity, a first-call hold and an identical-retry pass on Codex for every `git reset`, `git stash` and non-denied `git push`, and the Codex-only `bkit tests jump` deny; private-key shell commands: Codex denies each command that prints a key's content or sends it off the machine (`git show`, `dd`, `openssl` encoders, `@file` uploads, `scp` to a host, globs that can match a key) and does not deny one that uses, writes, edits in place or names a key file, Cursor and Antigravity ask on every command that names a key file (`id_ed25519`, `*.key` and key globs included), and Claude Code and OpenCode allow; `classifyShell`, loaded from the rendered Cursor block, gives `deny` for `codex` and `secret` for `cursor` and `antigravity` from the host argument alone; an argv-array command (`["bash", "-lc", "git push -f origin dev"]`) is refused on Claude, Codex and Antigravity and a quoted array element is not. No test starts a host session. |
+| `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Integration | The five hosts' guardrails hooks as install renders them: `composeAdvice` gives Codex, Cursor and Antigravity one advice text for deny, ask, secret, fetch and edit apart from the host name, and a long fetch command is cut inside the 2000-byte budget; the Claude hook prints a deny JSON and exits 0 for an `env -u FOO` force push and no deny for a quoted one; the OpenCode plugin, run in process on 1.x and 2.0 payloads, throws for that force push, returns for `git status` and returns when it errors, holds a first `sed -i` of an agent-read file once with the shell-edit notice, the per-file checklist and the retry line, runs the identical retry, and acknowledges the checklist a fetch-plus-edit hold showed; one command table gets the same refuse-or-allow verdict on all five hosts, with ask on Cursor and Antigravity, a first-call hold and an identical-retry pass on Codex for every `git reset`, `git stash` and non-denied `git push`, and the Codex-only `bkit tests jump` deny; private-key shell commands: Codex denies each command that prints a key's content or sends it off the machine (`git show`, `dd`, `openssl` encoders, `@file` uploads, `scp` to a host, globs that can match a key) and does not deny one that uses, writes, edits in place or names a key file, Cursor and Antigravity ask on every command that names a key file (`id_ed25519`, `*.key` and key globs included), and Claude Code and OpenCode allow; `classifyShell`, loaded from the rendered Cursor block, gives `deny` for `codex` and `secret` for `cursor` and `antigravity` from the host argument alone; an argv-array command (`["bash", "-lc", "git push -f origin dev"]`) is refused on Claude, Codex and Antigravity and a quoted array element is not. No test starts a host session. |
 | `.bkit/core/engine/install/modules/core.test.ts` (authoring pointers) | Unit | The shipped rules and every audit and plan template keep their authoring pointer in the editor note, apart from the filling-agent rules; no retired `lite.md` pointer remains. |
 | `.bkit/core/engine/install/modules/core.integration.test.ts` (shell advice) | Integration | Fresh install and upgrade of the shared hook behavior in a real temporary consumer: managed shell advice arrives, customised outer driver bytes and a custom Claude registration group are preserved, and `authoring.md` resolves locally. Upgrade from the shipped registrations (Claude, Cursor and Antigravity) is covered: the old shipped gateguard entries are replaced, not duplicated. |
 | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | Integration | Claude and Cursor `bkit-preflight.sh` as generated (spawned under bash): the rules-read advisory on an IDE session and merged with the tracker guard result in the one session-start document on a cloud session, missing key / issue hard-stops in each host's output shape, Cursor background-agent `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` check against `.bkit/allowlist.json` `widenedFingerprint` (silent on match, warns once on unset/differing/malformed without blocking, skips when `widenedFingerprint` or `jq` is absent), the shared `preflight-tracker.sh` guard carried verbatim (GitHub, Linear by state category, Jira through `bkit issues fetch`, no-id sessions unguarded, a `GITHUB_ISSUE_ID` that is not digits stopped before any API call, an unknown `bkit.tracker.default` stopped naming the value and the valid names). |
@@ -1079,7 +1079,7 @@ const violations = runGrader({ parentSha, phase: "ship", gitAdapter: realGitAdap
 | OpenCode manifest round-trip | `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | install → zero drift → uninstall → zero `.opencode/` footprint |
 | OpenCode reconverge on upgrade | `.bkit/core/engine/install/write.integration.test.ts` | consumer keys in `opencode.json` survive; bkit keys reconverged |
 | GateGuard OpenCode plugin | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | advisory fires, subagents included, dedup, docs density advisory, managed-block boundary |
-| Guardrails OpenCode plugin | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts` | throws for a deny-tier command, returns for a safe one and on its own error; install writes, lists and removes `bkit-guardrails.js` |
+| Guardrails OpenCode plugin | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts` | throws for a deny-tier command, returns for a safe one and on its own error; holds a shell edit once with the shell-edit notice and the per-file checklist, then runs the identical retry; install writes, lists and removes `bkit-guardrails.js` |
 | GateGuard markered-text | `.bkit/core/engine/install/modules/claude.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | install and upgrade engines: fresh install writes the slash-comment block, a marker-less consumer file gets the block appended, upgrade round-trip refreshes the block while preserving consumer content outside it |
 | no generated shell fetch allows | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | install writes no `curl *{domain}*` / `wget *{domain}*` allows; consumer `allowed-domains` reach only the fetch tool (`webfetch`, decision 551) |
 | legacy substring fetch grants detector | `.bkit/core/engine/checks/before/files.test.ts` | `opencode-substring-fetch-grants` lists each substring `curl` / `wget` allow with its removal action; grants are reported, never rewritten |
