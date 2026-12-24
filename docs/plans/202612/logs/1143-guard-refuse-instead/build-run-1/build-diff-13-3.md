diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 7c5e6b3d3..38a2ac8d5 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -983,7 +983,8 @@ const AG_RETRY_SUFFIX =
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -1178,6 +1179,30 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
+ * and no repository count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const names = (args) => {
+    const run = guardRunGit(cwd, args);
+    if (!run.ok) return null;
+    return run.out
+      .split("\n")
+      .filter((line) => line !== "")
+      .map((line) => line.slice(line.indexOf("\t") + 1));
+  };
+  return paths.every((p) => {
+    const unmerged = names(["ls-files", "-u", "--", p]);
+    const tracked = names(["ls-files", "--stage", "--", p]);
+    if (!unmerged || !tracked || unmerged.length === 0) return false;
+    const set = new Set(unmerged);
+    return tracked.every((t) => set.has(t));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -1229,7 +1254,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -1241,6 +1266,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 1f13d8596..f65a030da 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -1614,8 +1614,8 @@ function shellCommands(text, st = newEvidence()) {
   return out;
 }
 
-// --- Shell edit detection: spliced into the Claude, Cursor, Codex and Antigravity guardrails
-// hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
+// --- Shell edit detection: spliced into the Claude, Cursor, Codex, Antigravity and OpenCode
+// guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
 // `guardrails-deny.js` spliced beside it.
 
 // --- Shell edit evidence -----------------------------------------------------
@@ -2611,7 +2611,8 @@ const SHELL_TIER_TABLE = [
     programs: ["bkit"],
     cliScripts: ["cli.js", "cli.ts"],
     subwords: ["decisions", "apply"],
-    flag: "--by=owner",
+    flag: "--by",
+    value: "owner",
     what: "bkit decisions apply --by=owner",
   },
   {
@@ -2723,6 +2724,20 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr merge"],
   },
+  {
+    id: "gh-release-create",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["release create"],
+  },
+  {
+    id: "gh-api-write",
+    tier: "production",
+    kind: "gh-api-write",
+    program: "gh",
+    what: "a gh api write to refs, tags, merges, pull request merges or releases",
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -2852,6 +2867,52 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
+/** `gh api` options that take a value in the next word. */
+const GH_API_VALUE_FLAGS = new Set(
+  "-X --method -H --header -f -F --field --raw-field --input -q --jq -t --template --hostname --cache -p --preview".split(
+    " ",
+  ),
+);
+/** `gh api` options that make it send a request body, so `POST` unless `-X` says otherwise. */
+const GH_API_BODY_FLAGS = ["-f", "-F", "--field", "--raw-field", "--input"];
+/** API paths whose writes create tags or releases or merge into a branch. */
+const GH_API_PRODUCTION_PATH =
+  /(?:^|\/)(?:git\/refs|git\/tags|merges|pulls\/[^/]+\/merge|releases)(?:[/?]|$)/;
+
+/** Whether a `gh api` invocation writes (a method other than `GET`, or body fields) to a ref, tag, merge or release path. */
+function ghApiWritesProduction(words) {
+  let method = null;
+  let body = false;
+  const paths = [];
+  for (let i = 2; i < words.length; i++) {
+    const w = words[i];
+    const name = w.startsWith("--") ? w.split("=")[0] : w;
+    if (name === "-X" || name === "--method") {
+      method = (w.includes("=") ? w.slice(w.indexOf("=") + 1) : words[i + 1] || "").toUpperCase();
+    } else if (/^-X./.test(w)) {
+      method = w.slice(2).toUpperCase();
+    }
+    if (GH_API_BODY_FLAGS.includes(name) || /^-[fF]./.test(w)) body = true;
+    if (!w.startsWith("-")) paths.push(w);
+    else if (GH_API_VALUE_FLAGS.has(w)) i++;
+  }
+  const writes = method !== null ? method !== "GET" : body;
+  return writes && paths.some((p) => GH_API_PRODUCTION_PATH.test(p));
+}
+
+/**
+ * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
+ * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
+ */
+function flagValueIs(words, flag, value) {
+  return words.some((w, i) => {
+    let given = null;
+    if (w === flag) given = words[i + 1];
+    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
+    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -2864,7 +2925,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
-        c.words.includes(rule.flag) &&
+        flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
           const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
@@ -2887,6 +2948,8 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return (
         c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`)
       );
+    case "gh-api-write":
+      return c.program === rule.program && c.words[1] === "api" && ghApiWritesProduction(c.words);
     case "tests-jump":
       return isTestsJump(c.words);
     default:
@@ -2937,6 +3000,16 @@ function rowAtRisk(hit, ctx) {
   const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
   if (target === null) return true;
+  // taking one side of a conflict (`--theirs` / `--ours`) of unmerged paths loses no finished work
+  const side = g.long.has("--theirs") || g.long.has("--ours");
+  if (
+    rule.kind === "git-path" &&
+    side &&
+    typeof ctx.pathsUnmerged === "function" &&
+    ctx.pathsUnmerged(g.args, target) === true
+  ) {
+    return false;
+  }
   if (rule.id === "git-branch-delete") {
     return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
@@ -3377,6 +3450,23 @@ function isLedgerTarget(target, root) {
   return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
 }
 
+// The live hook and permission files; `EDIT_LIVE_PATTERNS` in `gateguard-engine.js` carries the same patterns.
+const LIVE_FILE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+];
+
+/** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
+function isLiveFileTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  rel = path.posix.normalize(rel);
+  return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3494,6 +3584,15 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
+  const live =
+    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (live) {
+    return hardVerdict({
+      id: "live-file-write",
+      what: `a shell write to ${live}, a live hook or permission file`,
+      fix: "NEVER write a live hook or permission file through the shell. Ask the user to change it.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
@@ -3949,7 +4048,8 @@ const AG_RETRY_SUFFIX =
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -4144,6 +4244,30 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
+ * and no repository count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const names = (args) => {
+    const run = guardRunGit(cwd, args);
+    if (!run.ok) return null;
+    return run.out
+      .split("\n")
+      .filter((line) => line !== "")
+      .map((line) => line.slice(line.indexOf("\t") + 1));
+  };
+  return paths.every((p) => {
+    const unmerged = names(["ls-files", "-u", "--", p]);
+    const tracked = names(["ls-files", "--stage", "--", p]);
+    if (!unmerged || !tracked || unmerged.length === 0) return false;
+    const set = new Set(unmerged);
+    return tracked.every((t) => set.has(t));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -4195,7 +4319,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -4207,6 +4331,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 68b151486..282f0ca51 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -285,7 +285,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), `HUSKY=0` or a `core.hooksPath` set by `export` or `GIT_CONFIG_*` variables, and a shell write to a ledger file even when chained after a refused-once command; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release delete`, consumer-listed deploys and remote migrations; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry in the same session (host, working directory and command) runs on all five; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. `bkit.guard` in `package.json` (`production`, `refuseOnce`: command prefixes) adds the consumer's own commands to those two tiers. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
+| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), `HUSKY=0` or a `core.hooksPath` set by `export` or `GIT_CONFIG_*` variables, and a shell write to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`) even when chained after a refused-once command; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`, `gh api` writes to `git/refs`, `git/tags`, `merges`, `pulls/{n}/merge` or `releases`, consumer-listed deploys and remote migrations; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry in the same session (host, working directory and command) runs on all five; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. `bkit.guard` in `package.json` (`production`, `refuseOnce`: command prefixes) adds the consumer's own commands to those two tiers. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
@@ -335,7 +335,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 | `readguard-payload.js` | Claude, Codex, Antigravity, Cursor `readguard` | read / shell payload adapter `bkitReadguard(payload)`; compaction event → reset |
 | `antigravity-hook.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard` and `guardrails`; Antigravity `readguard`, `rules` | Antigravity envelope → Claude-family shape (`fromAntigravityPayload`), call signature (`agCallSignature`, stripping label args `toolAction`, `toolSummary`, `Description`, `Instruction`), and locked multi-digest deny-once advisory delivery (`adviseOnceDelivery` over `adviseOnce`, storing up to 32 SHA-256 digests per `(hook, conversationId)` in `os.tmpdir()/bkit-antigravity-retry-<uid>/`) |
 | `guardrails-cmd.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | command wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, `setsid`, `busybox`, …), `VALUE_OPTIONS`, `shellCommandText` (argv array → quoted shell text), `shellScriptSource`, `shellCommands` (`sh -c` / `bash -c` scripts, `eval`, `env -S`, `find -exec`, `$(…)`, backticks, `( … )`, `<(…)`, heredocs or here-strings fed to a shell, literal `echo` / `printf` / `cat <<` piped into a shell, to depth 3, cutting past 256 KiB at the last UTF-8 character), `stripCommandPrefix`, `operands`, `hookContext` and cooperative CPU/wall-clock bounds (`EVIDENCE_LIMITS`, `cpuMs`) |
-| `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor `guardrails` | shell-as-edit-channel detection (`KNOWN_WRITERS`, `shellEditTargets`, `shellEditAdvisory`, `isQuietLiteral` keeping `/dev/`, `/tmp/`, `/private/tmp/`, `/var/folders/` and `/var/tmp/` silent) |
+| `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | shell-as-edit-channel detection (`KNOWN_WRITERS`, `shellEditTargets`, `shellEditAdvisory`, `isQuietLiteral` keeping `/dev/`, `/tmp/`, `/private/tmp/`, `/var/folders/` and `/var/tmp/` silent) |
 | `guardrails-deny.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_DENY_TABLE`, git parsing (`parseGit`), `gitDenyRule`, `denyRule` |
 | `guardrails-tiers.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_TIER_TABLE` (lost-work, refuse-once, production and allow rows), `secretFileKind` over `mayNameKeyFile`, `shellSecretRead`, private-key exposure denies, curl / wget URL-host allowlist checks against `.bkit/allowlist.json` (`usesFetch`, `curlWgetHostAllowed`), and `classifyShell` precedence |
 | `guardrails-context.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` and `gateguard` | `guardContext` (chat, `/bkit-*` workflow or bkit-manage run, from the workflow lock and the manager's `active` marker; feature worktree or main checkout), the work-at-risk checks, and `consumerGuardRules` (`bkit.guard` in `package.json`) |
@@ -352,7 +352,7 @@ Per host, outside the parts:
 - Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
-- OpenCode `guardrails`: splices `guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js` (omitting `gateguard-engine.js` and `guardrails-shell.js`), evaluates `classifyShell` on the `shell` / `bash` tool, checks the `read` tool with `classifyRead` (a private-key file denied every time, an env file refused once) and `webfetch` against the network allowlist with `curlWgetHostAllowed` (a host off the list refused once), throws `BkitGuardrailsDeny` every time on a hard deny and on the production tier, holds a refused-once command once per `(sessionID, workdir, command)` with the retry line, and lets the command run on any other error.
+- OpenCode `guardrails`: splices `guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js` (omitting `gateguard-engine.js`), evaluates `classifyShell` on the `shell` / `bash` tool, checks the `read` tool with `classifyRead` (a private-key file denied every time, an env file refused once) and `webfetch` against the network allowlist with `curlWgetHostAllowed` (a host off the list refused once), throws `BkitGuardrailsDeny` every time on a hard deny and on the production tier, holds a refused-once command once per `(sessionID, workdir, command)` with the retry line, and lets the command run on any other error.
 - `preflight`: the trigger (Claude `LINEAR_ISSUE_ID`, Cursor `is_background_agent` and the `.bkit/.runtime-cursor` marker), the Claude-only Darwin brew check, and the `emit_context` shape.
 
 **Shell guardrails on Claude Code and OpenCode — what is checked:**
diff --git a/.bkit/core/.opencode/plugin/bkit-guardrails.js b/.bkit/core/.opencode/plugin/bkit-guardrails.js
index e018106f8..f3d0b861c 100644
--- a/.bkit/core/.opencode/plugin/bkit-guardrails.js
+++ b/.bkit/core/.opencode/plugin/bkit-guardrails.js
@@ -4,7 +4,7 @@
 // allowlist are refused once, a private-key file every time) and before every terminal
 // command (`shell` in v2, `bash` before v2), and evaluates the
 // tiers through `classifyShell` using the shared quote-aware parser (`shell-lex.js`,
-// `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
+// `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
 // production-tier commands throw every time; a refuse-once command throws on its first call
 // and its identical retry in the same session runs, through the hold-once store
 // (`antigravity-hook.js`) and the private retry log (`guardrails-retry.js`).
@@ -39,6 +39,8 @@ const SHELL_TOOLS = new Set(["shell", "bash"]);
 
 // {{BKIT_PART guardrails-cmd.js}}
 
+// {{BKIT_PART guardrails-shell.js}}
+
 // {{BKIT_PART guardrails-deny.js}}
 
 // {{BKIT_PART guardrails-tiers.js}}
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index 93d833bf3..6de0eb3f0 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -620,22 +620,22 @@ describe("guardrails deny tier — Claude Code and OpenCode", () => {
     }
   });
 
-  it("the rendered OpenCode guardrails plugin excludes GateGuard checklists and KNOWN_WRITERS and checks webfetch against the allowlist", () => {
+  it("the rendered OpenCode guardrails plugin excludes GateGuard checklists, includes the shell-write guard and checks webfetch against the allowlist", () => {
     const rendered = fs.readFileSync(OPENCODE, "utf-8");
     const template = fs.readFileSync(
       path.resolve(".bkit/core/.opencode/plugin/bkit-guardrails.js"),
       "utf-8",
     );
     expect(template).not.toContain("gateguard-engine.js");
-    expect(template).not.toContain("guardrails-shell.js");
+    expect(template).toContain("guardrails-shell.js");
     expect(rendered).toContain("function classifyShell(");
     expect(rendered).toContain("function composeAdvice(");
     expect(rendered).toContain("function lexShell(");
     expect(rendered).not.toContain("GATE_CONFIG_PATTERNS");
     expect(rendered).not.toContain("investigationChecklist");
     expect(rendered).not.toContain("reuseChecklist");
-    expect(rendered).not.toContain("KNOWN_WRITERS");
-    expect(rendered).not.toContain("function shellEditTargets(");
+    expect(rendered).toContain("KNOWN_WRITERS");
+    expect(rendered).toContain("function shellEditTargets(");
     expect(rendered).toContain("function curlWgetHostAllowed(");
     expect(rendered).toContain("allowlist.json");
   });
@@ -1761,6 +1761,8 @@ const MATRIX_LISTS: Record<
   production: [
     { list: "commands", like: "git push origin HEAD:main" },
     { list: "sweeps", like: "git push origin HEAD:main" },
+    { list: "ghWrites", like: "git push origin HEAD:main" },
+    { list: "ghReads", like: "allow" },
   ],
   "lost-work": [
     {
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
index fbc482ed9..3eec1f2f3 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
@@ -670,3 +670,133 @@ it("lost work › checkout without --, a forced switch and a forced branch delet
     });
   }
 });
+
+/** A stopped merge in the feature worktree: `a.txt` is unmerged, `b.txt` is a plain modified file. */
+function stopMergeOnA(): void {
+  fs.writeFileSync(path.join(repo, "b.txt"), "b\n");
+  git(repo, ["add", "b.txt"]);
+  git(repo, ["commit", "-q", "-m", "add b"]);
+  git(worktree, ["merge", "-q", "main"]);
+  fs.writeFileSync(path.join(worktree, "a.txt"), "feature\n");
+  git(worktree, ["commit", "-q", "-am", "feature edit"]);
+  fs.writeFileSync(path.join(repo, "a.txt"), "main\n");
+  git(repo, ["commit", "-q", "-am", "main edit"]);
+  try {
+    git(worktree, ["merge", "main"]);
+  } catch {
+    // the conflict is the point: the merge stops with a.txt unmerged
+  }
+  expect(git(worktree, ["ls-files", "-u", "--", "a.txt"])).not.toBe("");
+}
+
+it("lost work › checkout or restore --theirs/--ours of a conflicted path is not denied", () => {
+  stopMergeOnA();
+  const conflicted = [
+    "git checkout --theirs -- a.txt",
+    "git checkout --ours -- a.txt",
+    "git checkout --theirs a.txt",
+    "git restore --ours a.txt",
+    "git restore --theirs a.txt",
+  ];
+  for (const command of conflicted) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  // the same flags on a path that is not unmerged keep the work-at-risk check
+  modify(worktree);
+  fs.writeFileSync(path.join(worktree, "b.txt"), "changed b\n");
+  for (const command of ["git checkout --theirs -- b.txt", "git restore --ours b.txt"]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard" },
+    });
+  }
+});
+
+it("lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them", () => {
+  const rows = JSON.parse(
+    fs.readFileSync(
+      path.resolve(
+        path.dirname(fileURLToPath(import.meta.url)),
+        "../../../../../tests/fixtures/guard-tiers/lost-work.json",
+      ),
+      "utf-8",
+    ),
+  ) as { conflicted: string[]; notConflicted: string[] };
+  // a.txt and src/a.txt are unmerged; b.txt and src/b.txt are plain tracked files
+  fs.mkdirSync(path.join(repo, "src"));
+  for (const f of ["b.txt", "src/a.txt", "src/b.txt"]) {
+    fs.writeFileSync(path.join(repo, f), "base\n");
+  }
+  git(repo, ["add", "b.txt", "src"]);
+  git(repo, ["commit", "-q", "-m", "add files"]);
+  git(worktree, ["merge", "-q", "main"]);
+  for (const f of ["a.txt", "src/a.txt"]) fs.writeFileSync(path.join(worktree, f), "feature\n");
+  git(worktree, ["commit", "-q", "-am", "feature edit"]);
+  for (const f of ["a.txt", "src/a.txt"]) fs.writeFileSync(path.join(repo, f), "main\n");
+  git(repo, ["commit", "-q", "-am", "main edit"]);
+  try {
+    git(worktree, ["merge", "main"]);
+  } catch {
+    // the conflict is the point: a.txt and src/a.txt stay unmerged
+  }
+  expect(git(worktree, ["ls-files", "-u", "--", "src/a.txt"])).not.toBe("");
+  fs.writeFileSync(path.join(worktree, "src", "b.txt"), "unsaved edit\n");
+  fs.writeFileSync(path.join(worktree, "b.txt"), "changed b\n");
+  for (const command of rows.conflicted) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  for (const command of rows.notConflicted) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard" },
+    });
+  }
+});
+
+it("context › decisions apply --by owner in the space form is a hard deny in a managed run", () => {
+  const commands = [
+    "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
+    'bkit decisions apply --file=d.md --by "$WHO" --answer=Q1=A',
+  ];
+  for (const command of commands) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  writeActiveMarker();
+  for (const command of commands) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard" },
+    });
+  }
+  // a worker value is not the owner
+  expect(
+    verdictAt(worktree, "bkit decisions apply --file=d.md --by worker --answer=Q1=A")?.tier,
+  ).not.toBe("deny");
+});
+
+it("context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context", () => {
+  for (const fid of ["eng-12-login", "login-form"]) {
+    const dir = addWorktree(fid, `feat/${fid}`);
+    writeLiveLock(fid);
+    expect({ fid, verdict: verdictAt(dir, "gh pr merge 1") }).toMatchObject({
+      fid,
+      verdict: { tier: "deny", table: "hard" },
+    });
+    const { guardContext } = loadParts();
+    const guard = guardContext(ctxFor(dir));
+    expect({ fid, mode: guard.mode, guardFid: guard.fid }).toEqual({
+      fid,
+      mode: "workflow",
+      guardFid: fid,
+    });
+  }
+});
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index 38341629c..cf7019f39 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -714,3 +714,86 @@ it("chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git
   // a plain export of another variable is not a deny
   expect(classifyShell("export HUSKY=1; git commit -m x", "claude", ctx)?.tier).not.toBe("deny");
 });
+
+const GH_WRITES = [
+  "gh release create v1.2.3",
+  "gh api -X PUT repos/o/r/pulls/1/merge",
+  "gh api --method POST repos/o/r/merges",
+  "gh api repos/o/r/git/refs -f ref=refs/tags/v1.2.3 -f sha=abc",
+  "gh api repos/o/r/git/tags --raw-field tag=v1.2.3",
+  "gh api repos/o/r/releases --input body.json",
+];
+const GH_READS = [
+  "gh api repos/o/r/pulls/1",
+  "gh api -X GET repos/o/r/git/refs",
+  "gh api --method GET repos/o/r/releases",
+  "gh release list",
+];
+
+it("production tier › gh release create and gh api writes to refs, merges or releases are production", () => {
+  for (const host of PROMPTING) {
+    expect(productionTiers(GH_WRITES, host, "chat")).toEqual(
+      GH_WRITES.map((command) => ({ command, tier: "ask", table: undefined })),
+    );
+  }
+  for (const mode of ["workflow", "managed"] as GuardMode[]) {
+    expect(productionTiers(GH_WRITES, "claude", mode)).toEqual(
+      GH_WRITES.map((command) => ({ command, tier: "deny", table: "hard" })),
+    );
+  }
+  // reads of the same paths are not production
+  for (const row of productionTiers(GH_READS, "claude", "chat")) {
+    expect({ command: row.command, tier: row.tier }).not.toEqual({
+      command: row.command,
+      tier: "ask",
+    });
+  }
+});
+
+const LIVE_FILE_WRITES = [
+  "sed -i '' 's/a/b/' .claude/settings.json",
+  "printf x > .claude/hooks/bkit-guardrails.cjs",
+  "echo '{}' > .codex/hooks.json",
+];
+
+it("edit tiers › a shell write to a live hook or permission file is a hard deny", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      const ctx = guardedCtx(tmp, mode);
+      for (const command of LIVE_FILE_WRITES) {
+        const verdict = classifyShell(command, host, ctx);
+        expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
+          host,
+          mode,
+          command,
+          tier: "deny",
+          table: "hard",
+        });
+      }
+    }
+  }
+  // a write into an ordinary file is not a hard deny
+  const plain = classifyShell("echo x > notes.txt", "claude", guardedCtx(tmp));
+  expect(plain?.tier).not.toBe("deny");
+});
+
+it("edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical", () => {
+  const listOf = (file: string, name: string): string => {
+    const source = fs.readFileSync(path.join(HOOKS, file), "utf-8");
+    const match = new RegExp(`const ${name} = \\[([\\s\\S]*?)\\n\\];`).exec(source);
+    expect(match, `${name} in ${file}`).not.toBeNull();
+    return match![1].trim();
+  };
+  expect(listOf("guardrails-tiers.js", "LIVE_FILE_PATTERNS")).toBe(
+    listOf("gateguard-engine.js", "EDIT_LIVE_PATTERNS"),
+  );
+});
+
+it("production tier › the fixture lists of gh writes and reads keep their tiers", () => {
+  const fixture = readFixture<{ ghWrites: string[]; ghReads: string[] }>("production.json");
+  expect(fixture.ghWrites).toEqual(GH_WRITES);
+  expect(fixture.ghReads).toEqual(GH_READS);
+});
diff --git a/.bkit/core/hooks/guardrails-context.js b/.bkit/core/hooks/guardrails-context.js
index ffa9d2ad2..e4bde3a64 100644
--- a/.bkit/core/hooks/guardrails-context.js
+++ b/.bkit/core/hooks/guardrails-context.js
@@ -3,7 +3,8 @@
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -198,6 +199,30 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
+ * and no repository count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const names = (args) => {
+    const run = guardRunGit(cwd, args);
+    if (!run.ok) return null;
+    return run.out
+      .split("\n")
+      .filter((line) => line !== "")
+      .map((line) => line.slice(line.indexOf("\t") + 1));
+  };
+  return paths.every((p) => {
+    const unmerged = names(["ls-files", "-u", "--", p]);
+    const tracked = names(["ls-files", "--stage", "--", p]);
+    if (!unmerged || !tracked || unmerged.length === 0) return false;
+    const set = new Set(unmerged);
+    return tracked.every((t) => set.has(t));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -249,7 +274,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -261,6 +286,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.bkit/core/hooks/guardrails-shell.js b/.bkit/core/hooks/guardrails-shell.js
index 11f150ef1..b96afe1f1 100644
--- a/.bkit/core/hooks/guardrails-shell.js
+++ b/.bkit/core/hooks/guardrails-shell.js
@@ -1,5 +1,5 @@
-// --- Shell edit detection: spliced into the Claude, Cursor, Codex and Antigravity guardrails
-// hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
+// --- Shell edit detection: spliced into the Claude, Cursor, Codex, Antigravity and OpenCode
+// guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
 // `guardrails-deny.js` spliced beside it.
 
 // --- Shell edit evidence -----------------------------------------------------
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index fad3c2ba9..bf502416c 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -210,7 +210,8 @@ const SHELL_TIER_TABLE = [
     programs: ["bkit"],
     cliScripts: ["cli.js", "cli.ts"],
     subwords: ["decisions", "apply"],
-    flag: "--by=owner",
+    flag: "--by",
+    value: "owner",
     what: "bkit decisions apply --by=owner",
   },
   {
@@ -322,6 +323,20 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr merge"],
   },
+  {
+    id: "gh-release-create",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["release create"],
+  },
+  {
+    id: "gh-api-write",
+    tier: "production",
+    kind: "gh-api-write",
+    program: "gh",
+    what: "a gh api write to refs, tags, merges, pull request merges or releases",
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -451,6 +466,52 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
+/** `gh api` options that take a value in the next word. */
+const GH_API_VALUE_FLAGS = new Set(
+  "-X --method -H --header -f -F --field --raw-field --input -q --jq -t --template --hostname --cache -p --preview".split(
+    " ",
+  ),
+);
+/** `gh api` options that make it send a request body, so `POST` unless `-X` says otherwise. */
+const GH_API_BODY_FLAGS = ["-f", "-F", "--field", "--raw-field", "--input"];
+/** API paths whose writes create tags or releases or merge into a branch. */
+const GH_API_PRODUCTION_PATH =
+  /(?:^|\/)(?:git\/refs|git\/tags|merges|pulls\/[^/]+\/merge|releases)(?:[/?]|$)/;
+
+/** Whether a `gh api` invocation writes (a method other than `GET`, or body fields) to a ref, tag, merge or release path. */
+function ghApiWritesProduction(words) {
+  let method = null;
+  let body = false;
+  const paths = [];
+  for (let i = 2; i < words.length; i++) {
+    const w = words[i];
+    const name = w.startsWith("--") ? w.split("=")[0] : w;
+    if (name === "-X" || name === "--method") {
+      method = (w.includes("=") ? w.slice(w.indexOf("=") + 1) : words[i + 1] || "").toUpperCase();
+    } else if (/^-X./.test(w)) {
+      method = w.slice(2).toUpperCase();
+    }
+    if (GH_API_BODY_FLAGS.includes(name) || /^-[fF]./.test(w)) body = true;
+    if (!w.startsWith("-")) paths.push(w);
+    else if (GH_API_VALUE_FLAGS.has(w)) i++;
+  }
+  const writes = method !== null ? method !== "GET" : body;
+  return writes && paths.some((p) => GH_API_PRODUCTION_PATH.test(p));
+}
+
+/**
+ * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
+ * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
+ */
+function flagValueIs(words, flag, value) {
+  return words.some((w, i) => {
+    let given = null;
+    if (w === flag) given = words[i + 1];
+    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
+    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -463,7 +524,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
-        c.words.includes(rule.flag) &&
+        flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
           const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
@@ -486,6 +547,8 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return (
         c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`)
       );
+    case "gh-api-write":
+      return c.program === rule.program && c.words[1] === "api" && ghApiWritesProduction(c.words);
     case "tests-jump":
       return isTestsJump(c.words);
     default:
@@ -536,6 +599,16 @@ function rowAtRisk(hit, ctx) {
   const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
   if (target === null) return true;
+  // taking one side of a conflict (`--theirs` / `--ours`) of unmerged paths loses no finished work
+  const side = g.long.has("--theirs") || g.long.has("--ours");
+  if (
+    rule.kind === "git-path" &&
+    side &&
+    typeof ctx.pathsUnmerged === "function" &&
+    ctx.pathsUnmerged(g.args, target) === true
+  ) {
+    return false;
+  }
   if (rule.id === "git-branch-delete") {
     return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
@@ -976,6 +1049,23 @@ function isLedgerTarget(target, root) {
   return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
 }
 
+// The live hook and permission files; `EDIT_LIVE_PATTERNS` in `gateguard-engine.js` carries the same patterns.
+const LIVE_FILE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+];
+
+/** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
+function isLiveFileTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  rel = path.posix.normalize(rel);
+  return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -1093,6 +1183,15 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
+  const live =
+    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (live) {
+    return hardVerdict({
+      id: "live-file-write",
+      what: `a shell write to ${live}, a live hook or permission file`,
+      fix: "NEVER write a live hook or permission file through the shell. Ask the user to change it.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 894a6eee2..53a1dbffe 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -43,3 +43,5 @@
 {"schema":3,"ts":1796376546435,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":9,"lastConfirmed":1796376546435}
 {"schema":3,"ts":1796386731872,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":10,"lastConfirmed":1796386731872}
 {"schema":3,"ts":1796400291926,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":11,"lastConfirmed":1796400291926}
+{"schema":3,"ts":1796424016382,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":5,"lastConfirmed":1796424016382}
+{"schema":3,"ts":1796426709994,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":12,"lastConfirmed":1796426709994}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 69aaf79e0..5fc02bb82 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9707,6 +9707,17 @@ NEVER run a production command from a workflow, a bkit-manage run or a host that
 NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.
 ```
 
+### guardrails-live-file-write
+
+- hook: Guardrails
+- fires: A shell redirect or writer that targets a live hook or permission file, as the fix text of a deny
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
+
+```text
+NEVER write a live hook or permission file through the shell. Ask the user to change it.
+```
+
 ### guardrails-analysis-limit
 
 - hook: Guardrails
diff --git a/.bkit/providers.md b/.bkit/providers.md
index f1f5c0eb2..838c407ff 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -285,7 +285,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), `HUSKY=0` or a `core.hooksPath` set by `export` or `GIT_CONFIG_*` variables, and a shell write to a ledger file even when chained after a refused-once command; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release delete`, consumer-listed deploys and remote migrations; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry in the same session (host, working directory and command) runs on all five; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. `bkit.guard` in `package.json` (`production`, `refuseOnce`: command prefixes) adds the consumer's own commands to those two tiers. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
+| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), `HUSKY=0` or a `core.hooksPath` set by `export` or `GIT_CONFIG_*` variables, and a shell write to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`) even when chained after a refused-once command; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`, `gh api` writes to `git/refs`, `git/tags`, `merges`, `pulls/{n}/merge` or `releases`, consumer-listed deploys and remote migrations; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry in the same session (host, working directory and command) runs on all five; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. `bkit.guard` in `package.json` (`production`, `refuseOnce`: command prefixes) adds the consumer's own commands to those two tiers. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
@@ -335,7 +335,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 | `readguard-payload.js` | Claude, Codex, Antigravity, Cursor `readguard` | read / shell payload adapter `bkitReadguard(payload)`; compaction event → reset |
 | `antigravity-hook.js` | Claude, Codex, Antigravity, Cursor, OpenCode `gateguard` and `guardrails`; Antigravity `readguard`, `rules` | Antigravity envelope → Claude-family shape (`fromAntigravityPayload`), call signature (`agCallSignature`, stripping label args `toolAction`, `toolSummary`, `Description`, `Instruction`), and locked multi-digest deny-once advisory delivery (`adviseOnceDelivery` over `adviseOnce`, storing up to 32 SHA-256 digests per `(hook, conversationId)` in `os.tmpdir()/bkit-antigravity-retry-<uid>/`) |
 | `guardrails-cmd.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | command wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, `setsid`, `busybox`, …), `VALUE_OPTIONS`, `shellCommandText` (argv array → quoted shell text), `shellScriptSource`, `shellCommands` (`sh -c` / `bash -c` scripts, `eval`, `env -S`, `find -exec`, `$(…)`, backticks, `( … )`, `<(…)`, heredocs or here-strings fed to a shell, literal `echo` / `printf` / `cat <<` piped into a shell, to depth 3, cutting past 256 KiB at the last UTF-8 character), `stripCommandPrefix`, `operands`, `hookContext` and cooperative CPU/wall-clock bounds (`EVIDENCE_LIMITS`, `cpuMs`) |
-| `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor `guardrails` | shell-as-edit-channel detection (`KNOWN_WRITERS`, `shellEditTargets`, `shellEditAdvisory`, `isQuietLiteral` keeping `/dev/`, `/tmp/`, `/private/tmp/`, `/var/folders/` and `/var/tmp/` silent) |
+| `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` | shell-as-edit-channel detection (`KNOWN_WRITERS`, `shellEditTargets`, `shellEditAdvisory`, `isQuietLiteral` keeping `/dev/`, `/tmp/`, `/private/tmp/`, `/var/folders/` and `/var/tmp/` silent) |
 | `guardrails-deny.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_DENY_TABLE`, git parsing (`parseGit`), `gitDenyRule`, `denyRule` |
 | `guardrails-tiers.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_TIER_TABLE` (lost-work, refuse-once, production and allow rows), `secretFileKind` over `mayNameKeyFile`, `shellSecretRead`, private-key exposure denies, curl / wget URL-host allowlist checks against `.bkit/allowlist.json` (`usesFetch`, `curlWgetHostAllowed`), and `classifyShell` precedence |
 | `guardrails-context.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails` and `gateguard` | `guardContext` (chat, `/bkit-*` workflow or bkit-manage run, from the workflow lock and the manager's `active` marker; feature worktree or main checkout), the work-at-risk checks, and `consumerGuardRules` (`bkit.guard` in `package.json`) |
@@ -352,7 +352,7 @@ Per host, outside the parts:
 - Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
-- OpenCode `guardrails`: splices `guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js` (omitting `gateguard-engine.js` and `guardrails-shell.js`), evaluates `classifyShell` on the `shell` / `bash` tool, checks the `read` tool with `classifyRead` (a private-key file denied every time, an env file refused once) and `webfetch` against the network allowlist with `curlWgetHostAllowed` (a host off the list refused once), throws `BkitGuardrailsDeny` every time on a hard deny and on the production tier, holds a refused-once command once per `(sessionID, workdir, command)` with the retry line, and lets the command run on any other error.
+- OpenCode `guardrails`: splices `guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js` (omitting `gateguard-engine.js`), evaluates `classifyShell` on the `shell` / `bash` tool, checks the `read` tool with `classifyRead` (a private-key file denied every time, an env file refused once) and `webfetch` against the network allowlist with `curlWgetHostAllowed` (a host off the list refused once), throws `BkitGuardrailsDeny` every time on a hard deny and on the production tier, holds a refused-once command once per `(sessionID, workdir, command)` with the retry line, and lets the command run on any other error.
 - `preflight`: the trigger (Claude `LINEAR_ISSUE_ID`, Cursor `is_background_agent` and the `.bkit/.runtime-cursor` marker), the Claude-only Darwin brew check, and the `emit_context` shape.
 
 **Shell guardrails on Claude Code and OpenCode — what is checked:**
diff --git a/.bkit/version b/.bkit/version
index b7e065f88..93fe0b71c 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,21 +208,21 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "6224e1a12dc777dfdc1024868f3ac7fb1fe48afdb8837016c28aed8254f5036d",
     ".bkit/jsonl.md": "d86b52251e04cd483bf3fd2bfef9c6e3b08978b28a8b2ee5c5e4b424046ae77b",
-    ".bkit/providers.md": "1cf9402659b183e848068483437684e2880e8a45424ab337413d3019f9e9c47e",
+    ".bkit/providers.md": "26a10c7a15dd8bee7808c27dda3c6f365017b13336869f66a4aa18589ac65f95",
     ".bkit/prompts.md": "c0b27e7ecb9d143da14e28c0e7f3ffc25cad839fd7a27c5fde69b07270a22712",
     ".bkit/trackers.md": "47da4abb74b734f1d8ebec4087cb02da1bc91246b35f74f37db68494948458ba",
     ".bkit/workflows.md": "939eaa38a2c54f395770bd3bbca6222679e1b50d481d8c1baeb3d0a7c5c75808",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "07cac7673e8aa238deb2192de383757125a688e9a0db19a5b8785f1e8c926162",
-    ".claude/hooks/bkit-guardrails.cjs": "8ef780ec416b7d28e2084e5ae8e01b48715e0b5247a238bbd655f1c6ab20926f",
+    ".claude/hooks/bkit-gateguard.cjs": "44ed172ad51bc1c2f181c90e20be6ee1ada4bf8a5e4650ab2ffde6237cb3a5ed",
+    ".claude/hooks/bkit-guardrails.cjs": "95bf07250bf2d6daf0bd95c2a531b40be99ba37f64e65b5aa2f82fe03d288d93",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
-    ".codex/hooks/bkit-gateguard.cjs": "d290d0950e2beb1db7e780d83293cf526f3168cafd6a05bfdf784a03b56ffb22",
-    ".codex/hooks/bkit-guardrails.cjs": "afab91ebfb657188a6790826b3d643b4b67fc23af6c2f03b92c9e47d1f71008d",
-    ".cursor/hooks/bkit-gateguard.cjs": "fa816911c1b323158d6548569e9aac4a419fbf94e6d6fb470b39954879f7d652",
-    ".cursor/hooks/bkit-guardrails.cjs": "ae393b3bf87582d56de13396ae37201cbc8a3a12f47428c6415156eb8337de6c",
+    ".codex/hooks/bkit-gateguard.cjs": "db30d9c8724d5968537c35a7c18eb0c06c8be157dd5882cd206795bae7b992bb",
+    ".codex/hooks/bkit-guardrails.cjs": "4ce90e017210e559e43103aedb1ef5e44c41ea32434b92c4a11db4dc4d37c5bc",
+    ".cursor/hooks/bkit-gateguard.cjs": "6594a7596d6b80f58af50b57160860743ee5cff8a29dc429e2174e047722ce34",
+    ".cursor/hooks/bkit-guardrails.cjs": "a6f1d197de97deaec081ed8267b32275df8f3be231196a6e532f003f78c2cd92",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
-    ".opencode/plugin/bkit-gateguard.js": "8e10e9889a2ad1f5580a9b8e46d23fa8e9c2dff9f9a41799140ec2f33ba1c373",
+    ".opencode/plugin/bkit-gateguard.js": "de099c08e0759e88292f4fc62e1c8bf851de442dde9b6a765ec2e2a71fa81628",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
     ".claude/hooks/bkit-readguard.cjs": "badd413e5bae391018c685d364b759e615d8f2af59943ab031fffbffb4fc7e2a",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "60e653a12e52dfe51bceb954b9ded6ec8bbc9356fefa2340094cc2bee1ac01c8",
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
-    ".opencode/plugin/bkit-guardrails.js": "ad373857135f40512b9bea77eb5c547a6ef5ad3c9b46e9105354b1492b977576"
+    ".opencode/plugin/bkit-guardrails.js": "7d62d7c2ce0ee79c10108bd3d6199204c7fe954b1f0d42f474d54b15df6be555"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index eb06ddd56..1bcee91b3 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -637,7 +637,8 @@ function editTierGate(filePath, sessionId, agentId, cwd, host) {
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -832,6 +833,30 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
+ * and no repository count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const names = (args) => {
+    const run = guardRunGit(cwd, args);
+    if (!run.ok) return null;
+    return run.out
+      .split("\n")
+      .filter((line) => line !== "")
+      .map((line) => line.slice(line.indexOf("\t") + 1));
+  };
+  return paths.every((p) => {
+    const unmerged = names(["ls-files", "-u", "--", p]);
+    const tracked = names(["ls-files", "--stage", "--", p]);
+    if (!unmerged || !tracked || unmerged.length === 0) return false;
+    const set = new Set(unmerged);
+    return tracked.every((t) => set.has(t));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -883,7 +908,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -895,6 +920,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index c6440a1e5..ac21592ab 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -1615,8 +1615,8 @@ function shellCommands(text, st = newEvidence()) {
   return out;
 }
 
-// --- Shell edit detection: spliced into the Claude, Cursor, Codex and Antigravity guardrails
-// hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
+// --- Shell edit detection: spliced into the Claude, Cursor, Codex, Antigravity and OpenCode
+// guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
 // `guardrails-deny.js` spliced beside it.
 
 // --- Shell edit evidence -----------------------------------------------------
@@ -2612,7 +2612,8 @@ const SHELL_TIER_TABLE = [
     programs: ["bkit"],
     cliScripts: ["cli.js", "cli.ts"],
     subwords: ["decisions", "apply"],
-    flag: "--by=owner",
+    flag: "--by",
+    value: "owner",
     what: "bkit decisions apply --by=owner",
   },
   {
@@ -2724,6 +2725,20 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr merge"],
   },
+  {
+    id: "gh-release-create",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["release create"],
+  },
+  {
+    id: "gh-api-write",
+    tier: "production",
+    kind: "gh-api-write",
+    program: "gh",
+    what: "a gh api write to refs, tags, merges, pull request merges or releases",
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -2853,6 +2868,52 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
+/** `gh api` options that take a value in the next word. */
+const GH_API_VALUE_FLAGS = new Set(
+  "-X --method -H --header -f -F --field --raw-field --input -q --jq -t --template --hostname --cache -p --preview".split(
+    " ",
+  ),
+);
+/** `gh api` options that make it send a request body, so `POST` unless `-X` says otherwise. */
+const GH_API_BODY_FLAGS = ["-f", "-F", "--field", "--raw-field", "--input"];
+/** API paths whose writes create tags or releases or merge into a branch. */
+const GH_API_PRODUCTION_PATH =
+  /(?:^|\/)(?:git\/refs|git\/tags|merges|pulls\/[^/]+\/merge|releases)(?:[/?]|$)/;
+
+/** Whether a `gh api` invocation writes (a method other than `GET`, or body fields) to a ref, tag, merge or release path. */
+function ghApiWritesProduction(words) {
+  let method = null;
+  let body = false;
+  const paths = [];
+  for (let i = 2; i < words.length; i++) {
+    const w = words[i];
+    const name = w.startsWith("--") ? w.split("=")[0] : w;
+    if (name === "-X" || name === "--method") {
+      method = (w.includes("=") ? w.slice(w.indexOf("=") + 1) : words[i + 1] || "").toUpperCase();
+    } else if (/^-X./.test(w)) {
+      method = w.slice(2).toUpperCase();
+    }
+    if (GH_API_BODY_FLAGS.includes(name) || /^-[fF]./.test(w)) body = true;
+    if (!w.startsWith("-")) paths.push(w);
+    else if (GH_API_VALUE_FLAGS.has(w)) i++;
+  }
+  const writes = method !== null ? method !== "GET" : body;
+  return writes && paths.some((p) => GH_API_PRODUCTION_PATH.test(p));
+}
+
+/**
+ * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
+ * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
+ */
+function flagValueIs(words, flag, value) {
+  return words.some((w, i) => {
+    let given = null;
+    if (w === flag) given = words[i + 1];
+    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
+    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -2865,7 +2926,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
-        c.words.includes(rule.flag) &&
+        flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
           const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
@@ -2888,6 +2949,8 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return (
         c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`)
       );
+    case "gh-api-write":
+      return c.program === rule.program && c.words[1] === "api" && ghApiWritesProduction(c.words);
     case "tests-jump":
       return isTestsJump(c.words);
     default:
@@ -2938,6 +3001,16 @@ function rowAtRisk(hit, ctx) {
   const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
   if (target === null) return true;
+  // taking one side of a conflict (`--theirs` / `--ours`) of unmerged paths loses no finished work
+  const side = g.long.has("--theirs") || g.long.has("--ours");
+  if (
+    rule.kind === "git-path" &&
+    side &&
+    typeof ctx.pathsUnmerged === "function" &&
+    ctx.pathsUnmerged(g.args, target) === true
+  ) {
+    return false;
+  }
   if (rule.id === "git-branch-delete") {
     return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
@@ -3378,6 +3451,23 @@ function isLedgerTarget(target, root) {
   return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
 }
 
+// The live hook and permission files; `EDIT_LIVE_PATTERNS` in `gateguard-engine.js` carries the same patterns.
+const LIVE_FILE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+];
+
+/** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
+function isLiveFileTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  rel = path.posix.normalize(rel);
+  return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3495,6 +3585,15 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
+  const live =
+    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (live) {
+    return hardVerdict({
+      id: "live-file-write",
+      what: `a shell write to ${live}, a live hook or permission file`,
+      fix: "NEVER write a live hook or permission file through the shell. Ask the user to change it.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
@@ -3616,7 +3715,8 @@ function readVerdict(v, host, call) {
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -3811,6 +3911,30 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
+ * and no repository count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const names = (args) => {
+    const run = guardRunGit(cwd, args);
+    if (!run.ok) return null;
+    return run.out
+      .split("\n")
+      .filter((line) => line !== "")
+      .map((line) => line.slice(line.indexOf("\t") + 1));
+  };
+  return paths.every((p) => {
+    const unmerged = names(["ls-files", "-u", "--", p]);
+    const tracked = names(["ls-files", "--stage", "--", p]);
+    if (!unmerged || !tracked || unmerged.length === 0) return false;
+    const set = new Set(unmerged);
+    return tracked.every((t) => set.has(t));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -3862,7 +3986,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -3874,6 +3998,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index ef91cd9dc..12c6f6bfd 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -651,7 +651,8 @@ function editTierGate(filePath, sessionId, agentId, cwd, host) {
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -846,6 +847,30 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
+ * and no repository count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const names = (args) => {
+    const run = guardRunGit(cwd, args);
+    if (!run.ok) return null;
+    return run.out
+      .split("\n")
+      .filter((line) => line !== "")
+      .map((line) => line.slice(line.indexOf("\t") + 1));
+  };
+  return paths.every((p) => {
+    const unmerged = names(["ls-files", "-u", "--", p]);
+    const tracked = names(["ls-files", "--stage", "--", p]);
+    if (!unmerged || !tracked || unmerged.length === 0) return false;
+    const set = new Set(unmerged);
+    return tracked.every((t) => set.has(t));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -897,7 +922,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -909,6 +934,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 93cd8db2e..71483d78e 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -1613,8 +1613,8 @@ function shellCommands(text, st = newEvidence()) {
   return out;
 }
 
-// --- Shell edit detection: spliced into the Claude, Cursor, Codex and Antigravity guardrails
-// hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
+// --- Shell edit detection: spliced into the Claude, Cursor, Codex, Antigravity and OpenCode
+// guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
 // `guardrails-deny.js` spliced beside it.
 
 // --- Shell edit evidence -----------------------------------------------------
@@ -2610,7 +2610,8 @@ const SHELL_TIER_TABLE = [
     programs: ["bkit"],
     cliScripts: ["cli.js", "cli.ts"],
     subwords: ["decisions", "apply"],
-    flag: "--by=owner",
+    flag: "--by",
+    value: "owner",
     what: "bkit decisions apply --by=owner",
   },
   {
@@ -2722,6 +2723,20 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr merge"],
   },
+  {
+    id: "gh-release-create",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["release create"],
+  },
+  {
+    id: "gh-api-write",
+    tier: "production",
+    kind: "gh-api-write",
+    program: "gh",
+    what: "a gh api write to refs, tags, merges, pull request merges or releases",
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -2851,6 +2866,52 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
+/** `gh api` options that take a value in the next word. */
+const GH_API_VALUE_FLAGS = new Set(
+  "-X --method -H --header -f -F --field --raw-field --input -q --jq -t --template --hostname --cache -p --preview".split(
+    " ",
+  ),
+);
+/** `gh api` options that make it send a request body, so `POST` unless `-X` says otherwise. */
+const GH_API_BODY_FLAGS = ["-f", "-F", "--field", "--raw-field", "--input"];
+/** API paths whose writes create tags or releases or merge into a branch. */
+const GH_API_PRODUCTION_PATH =
+  /(?:^|\/)(?:git\/refs|git\/tags|merges|pulls\/[^/]+\/merge|releases)(?:[/?]|$)/;
+
+/** Whether a `gh api` invocation writes (a method other than `GET`, or body fields) to a ref, tag, merge or release path. */
+function ghApiWritesProduction(words) {
+  let method = null;
+  let body = false;
+  const paths = [];
+  for (let i = 2; i < words.length; i++) {
+    const w = words[i];
+    const name = w.startsWith("--") ? w.split("=")[0] : w;
+    if (name === "-X" || name === "--method") {
+      method = (w.includes("=") ? w.slice(w.indexOf("=") + 1) : words[i + 1] || "").toUpperCase();
+    } else if (/^-X./.test(w)) {
+      method = w.slice(2).toUpperCase();
+    }
+    if (GH_API_BODY_FLAGS.includes(name) || /^-[fF]./.test(w)) body = true;
+    if (!w.startsWith("-")) paths.push(w);
+    else if (GH_API_VALUE_FLAGS.has(w)) i++;
+  }
+  const writes = method !== null ? method !== "GET" : body;
+  return writes && paths.some((p) => GH_API_PRODUCTION_PATH.test(p));
+}
+
+/**
+ * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
+ * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
+ */
+function flagValueIs(words, flag, value) {
+  return words.some((w, i) => {
+    let given = null;
+    if (w === flag) given = words[i + 1];
+    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
+    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -2863,7 +2924,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
-        c.words.includes(rule.flag) &&
+        flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
           const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
@@ -2886,6 +2947,8 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return (
         c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`)
       );
+    case "gh-api-write":
+      return c.program === rule.program && c.words[1] === "api" && ghApiWritesProduction(c.words);
     case "tests-jump":
       return isTestsJump(c.words);
     default:
@@ -2936,6 +2999,16 @@ function rowAtRisk(hit, ctx) {
   const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
   if (target === null) return true;
+  // taking one side of a conflict (`--theirs` / `--ours`) of unmerged paths loses no finished work
+  const side = g.long.has("--theirs") || g.long.has("--ours");
+  if (
+    rule.kind === "git-path" &&
+    side &&
+    typeof ctx.pathsUnmerged === "function" &&
+    ctx.pathsUnmerged(g.args, target) === true
+  ) {
+    return false;
+  }
   if (rule.id === "git-branch-delete") {
     return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
@@ -3376,6 +3449,23 @@ function isLedgerTarget(target, root) {
   return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
 }
 
+// The live hook and permission files; `EDIT_LIVE_PATTERNS` in `gateguard-engine.js` carries the same patterns.
+const LIVE_FILE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+];
+
+/** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
+function isLiveFileTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  rel = path.posix.normalize(rel);
+  return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3493,6 +3583,15 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
+  const live =
+    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (live) {
+    return hardVerdict({
+      id: "live-file-write",
+      what: `a shell write to ${live}, a live hook or permission file`,
+      fix: "NEVER write a live hook or permission file through the shell. Ask the user to change it.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
@@ -3893,7 +3992,8 @@ const AG_RETRY_SUFFIX =
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -4088,6 +4188,30 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
+ * and no repository count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const names = (args) => {
+    const run = guardRunGit(cwd, args);
+    if (!run.ok) return null;
+    return run.out
+      .split("\n")
+      .filter((line) => line !== "")
+      .map((line) => line.slice(line.indexOf("\t") + 1));
+  };
+  return paths.every((p) => {
+    const unmerged = names(["ls-files", "-u", "--", p]);
+    const tracked = names(["ls-files", "--stage", "--", p]);
+    if (!unmerged || !tracked || unmerged.length === 0) return false;
+    const set = new Set(unmerged);
+    return tracked.every((t) => set.has(t));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -4139,7 +4263,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -4151,6 +4275,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index ab80738f1..ee970b380 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -639,7 +639,8 @@ function editTierGate(filePath, sessionId, agentId, cwd, host) {
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -834,6 +835,30 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
+ * and no repository count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const names = (args) => {
+    const run = guardRunGit(cwd, args);
+    if (!run.ok) return null;
+    return run.out
+      .split("\n")
+      .filter((line) => line !== "")
+      .map((line) => line.slice(line.indexOf("\t") + 1));
+  };
+  return paths.every((p) => {
+    const unmerged = names(["ls-files", "-u", "--", p]);
+    const tracked = names(["ls-files", "--stage", "--", p]);
+    if (!unmerged || !tracked || unmerged.length === 0) return false;
+    const set = new Set(unmerged);
+    return tracked.every((t) => set.has(t));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -885,7 +910,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -897,6 +922,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 25b1f3ab9..462611014 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -1603,8 +1603,8 @@ function shellCommands(text, st = newEvidence()) {
   return out;
 }
 
-// --- Shell edit detection: spliced into the Claude, Cursor, Codex and Antigravity guardrails
-// hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
+// --- Shell edit detection: spliced into the Claude, Cursor, Codex, Antigravity and OpenCode
+// guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
 // `guardrails-deny.js` spliced beside it.
 
 // --- Shell edit evidence -----------------------------------------------------
@@ -2600,7 +2600,8 @@ const SHELL_TIER_TABLE = [
     programs: ["bkit"],
     cliScripts: ["cli.js", "cli.ts"],
     subwords: ["decisions", "apply"],
-    flag: "--by=owner",
+    flag: "--by",
+    value: "owner",
     what: "bkit decisions apply --by=owner",
   },
   {
@@ -2712,6 +2713,20 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr merge"],
   },
+  {
+    id: "gh-release-create",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["release create"],
+  },
+  {
+    id: "gh-api-write",
+    tier: "production",
+    kind: "gh-api-write",
+    program: "gh",
+    what: "a gh api write to refs, tags, merges, pull request merges or releases",
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -2841,6 +2856,52 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
+/** `gh api` options that take a value in the next word. */
+const GH_API_VALUE_FLAGS = new Set(
+  "-X --method -H --header -f -F --field --raw-field --input -q --jq -t --template --hostname --cache -p --preview".split(
+    " ",
+  ),
+);
+/** `gh api` options that make it send a request body, so `POST` unless `-X` says otherwise. */
+const GH_API_BODY_FLAGS = ["-f", "-F", "--field", "--raw-field", "--input"];
+/** API paths whose writes create tags or releases or merge into a branch. */
+const GH_API_PRODUCTION_PATH =
+  /(?:^|\/)(?:git\/refs|git\/tags|merges|pulls\/[^/]+\/merge|releases)(?:[/?]|$)/;
+
+/** Whether a `gh api` invocation writes (a method other than `GET`, or body fields) to a ref, tag, merge or release path. */
+function ghApiWritesProduction(words) {
+  let method = null;
+  let body = false;
+  const paths = [];
+  for (let i = 2; i < words.length; i++) {
+    const w = words[i];
+    const name = w.startsWith("--") ? w.split("=")[0] : w;
+    if (name === "-X" || name === "--method") {
+      method = (w.includes("=") ? w.slice(w.indexOf("=") + 1) : words[i + 1] || "").toUpperCase();
+    } else if (/^-X./.test(w)) {
+      method = w.slice(2).toUpperCase();
+    }
+    if (GH_API_BODY_FLAGS.includes(name) || /^-[fF]./.test(w)) body = true;
+    if (!w.startsWith("-")) paths.push(w);
+    else if (GH_API_VALUE_FLAGS.has(w)) i++;
+  }
+  const writes = method !== null ? method !== "GET" : body;
+  return writes && paths.some((p) => GH_API_PRODUCTION_PATH.test(p));
+}
+
+/**
+ * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
+ * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
+ */
+function flagValueIs(words, flag, value) {
+  return words.some((w, i) => {
+    let given = null;
+    if (w === flag) given = words[i + 1];
+    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
+    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -2853,7 +2914,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
-        c.words.includes(rule.flag) &&
+        flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
           const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
@@ -2876,6 +2937,8 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return (
         c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`)
       );
+    case "gh-api-write":
+      return c.program === rule.program && c.words[1] === "api" && ghApiWritesProduction(c.words);
     case "tests-jump":
       return isTestsJump(c.words);
     default:
@@ -2926,6 +2989,16 @@ function rowAtRisk(hit, ctx) {
   const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
   if (target === null) return true;
+  // taking one side of a conflict (`--theirs` / `--ours`) of unmerged paths loses no finished work
+  const side = g.long.has("--theirs") || g.long.has("--ours");
+  if (
+    rule.kind === "git-path" &&
+    side &&
+    typeof ctx.pathsUnmerged === "function" &&
+    ctx.pathsUnmerged(g.args, target) === true
+  ) {
+    return false;
+  }
   if (rule.id === "git-branch-delete") {
     return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
@@ -3366,6 +3439,23 @@ function isLedgerTarget(target, root) {
   return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
 }
 
+// The live hook and permission files; `EDIT_LIVE_PATTERNS` in `gateguard-engine.js` carries the same patterns.
+const LIVE_FILE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+];
+
+/** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
+function isLiveFileTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  rel = path.posix.normalize(rel);
+  return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3483,6 +3573,15 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
+  const live =
+    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (live) {
+    return hardVerdict({
+      id: "live-file-write",
+      what: `a shell write to ${live}, a live hook or permission file`,
+      fix: "NEVER write a live hook or permission file through the shell. Ask the user to change it.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
@@ -3604,7 +3703,8 @@ function readVerdict(v, host, call) {
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -3799,6 +3899,30 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
+ * and no repository count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const names = (args) => {
+    const run = guardRunGit(cwd, args);
+    if (!run.ok) return null;
+    return run.out
+      .split("\n")
+      .filter((line) => line !== "")
+      .map((line) => line.slice(line.indexOf("\t") + 1));
+  };
+  return paths.every((p) => {
+    const unmerged = names(["ls-files", "-u", "--", p]);
+    const tracked = names(["ls-files", "--stage", "--", p]);
+    if (!unmerged || !tracked || unmerged.length === 0) return false;
+    const set = new Set(unmerged);
+    return tracked.every((t) => set.has(t));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -3850,7 +3974,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -3862,6 +3986,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 4cd6feb5d..f8cb95ec8 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -648,7 +648,8 @@ function editTierGate(filePath, sessionId, agentId, cwd, host) {
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -843,6 +844,30 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
+ * and no repository count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const names = (args) => {
+    const run = guardRunGit(cwd, args);
+    if (!run.ok) return null;
+    return run.out
+      .split("\n")
+      .filter((line) => line !== "")
+      .map((line) => line.slice(line.indexOf("\t") + 1));
+  };
+  return paths.every((p) => {
+    const unmerged = names(["ls-files", "-u", "--", p]);
+    const tracked = names(["ls-files", "--stage", "--", p]);
+    if (!unmerged || !tracked || unmerged.length === 0) return false;
+    const set = new Set(unmerged);
+    return tracked.every((t) => set.has(t));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -894,7 +919,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -906,6 +931,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 7b301e369..0487adce8 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -1114,6 +1114,431 @@ function shellCommands(text, st = newEvidence()) {
   return out;
 }
 
+// --- Shell edit detection: spliced into the Claude, Cursor, Codex, Antigravity and OpenCode
+// guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
+// `guardrails-deny.js` spliced beside it.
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
+function isQuietLiteral(literal) {
+  return (
+    /^\/(dev|tmp|private\/tmp|var\/folders|var\/tmp)\//.test(literal) ||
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
+function resolveCwd(cwd, dir) {
+  if (cwd === null) return path.isAbsolute(dir) ? path.resolve(dir) : null;
+  return path.resolve(cwd, dir);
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
 // --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
 // source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
 // splits their words with `operands` from the same file.
@@ -1686,7 +2111,8 @@ const SHELL_TIER_TABLE = [
     programs: ["bkit"],
     cliScripts: ["cli.js", "cli.ts"],
     subwords: ["decisions", "apply"],
-    flag: "--by=owner",
+    flag: "--by",
+    value: "owner",
     what: "bkit decisions apply --by=owner",
   },
   {
@@ -1798,6 +2224,20 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr merge"],
   },
+  {
+    id: "gh-release-create",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["release create"],
+  },
+  {
+    id: "gh-api-write",
+    tier: "production",
+    kind: "gh-api-write",
+    program: "gh",
+    what: "a gh api write to refs, tags, merges, pull request merges or releases",
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -1927,6 +2367,52 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
+/** `gh api` options that take a value in the next word. */
+const GH_API_VALUE_FLAGS = new Set(
+  "-X --method -H --header -f -F --field --raw-field --input -q --jq -t --template --hostname --cache -p --preview".split(
+    " ",
+  ),
+);
+/** `gh api` options that make it send a request body, so `POST` unless `-X` says otherwise. */
+const GH_API_BODY_FLAGS = ["-f", "-F", "--field", "--raw-field", "--input"];
+/** API paths whose writes create tags or releases or merge into a branch. */
+const GH_API_PRODUCTION_PATH =
+  /(?:^|\/)(?:git\/refs|git\/tags|merges|pulls\/[^/]+\/merge|releases)(?:[/?]|$)/;
+
+/** Whether a `gh api` invocation writes (a method other than `GET`, or body fields) to a ref, tag, merge or release path. */
+function ghApiWritesProduction(words) {
+  let method = null;
+  let body = false;
+  const paths = [];
+  for (let i = 2; i < words.length; i++) {
+    const w = words[i];
+    const name = w.startsWith("--") ? w.split("=")[0] : w;
+    if (name === "-X" || name === "--method") {
+      method = (w.includes("=") ? w.slice(w.indexOf("=") + 1) : words[i + 1] || "").toUpperCase();
+    } else if (/^-X./.test(w)) {
+      method = w.slice(2).toUpperCase();
+    }
+    if (GH_API_BODY_FLAGS.includes(name) || /^-[fF]./.test(w)) body = true;
+    if (!w.startsWith("-")) paths.push(w);
+    else if (GH_API_VALUE_FLAGS.has(w)) i++;
+  }
+  const writes = method !== null ? method !== "GET" : body;
+  return writes && paths.some((p) => GH_API_PRODUCTION_PATH.test(p));
+}
+
+/**
+ * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
+ * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
+ */
+function flagValueIs(words, flag, value) {
+  return words.some((w, i) => {
+    let given = null;
+    if (w === flag) given = words[i + 1];
+    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
+    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -1939,7 +2425,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
-        c.words.includes(rule.flag) &&
+        flagValueIs(c.words, rule.flag, rule.value) &&
         c.words.some((w, i) => {
           const base = programName(w);
           const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
@@ -1962,6 +2448,8 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
       return (
         c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`)
       );
+    case "gh-api-write":
+      return c.program === rule.program && c.words[1] === "api" && ghApiWritesProduction(c.words);
     case "tests-jump":
       return isTestsJump(c.words);
     default:
@@ -2012,6 +2500,16 @@ function rowAtRisk(hit, ctx) {
   const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
   if (target === null) return true;
+  // taking one side of a conflict (`--theirs` / `--ours`) of unmerged paths loses no finished work
+  const side = g.long.has("--theirs") || g.long.has("--ours");
+  if (
+    rule.kind === "git-path" &&
+    side &&
+    typeof ctx.pathsUnmerged === "function" &&
+    ctx.pathsUnmerged(g.args, target) === true
+  ) {
+    return false;
+  }
   if (rule.id === "git-branch-delete") {
     return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
@@ -2452,6 +2950,23 @@ function isLedgerTarget(target, root) {
   return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
 }
 
+// The live hook and permission files; `EDIT_LIVE_PATTERNS` in `gateguard-engine.js` carries the same patterns.
+const LIVE_FILE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+];
+
+/** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
+function isLiveFileTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  rel = path.posix.normalize(rel);
+  return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -2569,6 +3084,15 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
     });
   }
+  const live =
+    found && edits.targets.find((t) => isLiveFileTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (live) {
+    return hardVerdict({
+      id: "live-file-write",
+      what: `a shell write to ${live}, a live hook or permission file`,
+      fix: "NEVER write a live hook or permission file through the shell. Ask the user to change it.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
@@ -2690,7 +3214,8 @@ function readVerdict(v, host, call) {
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
 // open: an error leaves the call in a chat in a feature worktree.
 
-const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
+const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
 const GUARD_MONTH_RE = /^[0-9]{6}$/;
 const GUARD_LOCK_IDLE_MS = 1800 * 1000;
 const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
@@ -2885,6 +3410,30 @@ function guardWorkAtRisk(cwd, paths, flags) {
   return run.out.trim() !== "";
 }
 
+/**
+ * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
+ * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
+ * and no repository count as not unmerged.
+ */
+function guardPathsUnmerged(cwd, paths) {
+  if (!paths || paths.length === 0) return false;
+  const names = (args) => {
+    const run = guardRunGit(cwd, args);
+    if (!run.ok) return null;
+    return run.out
+      .split("\n")
+      .filter((line) => line !== "")
+      .map((line) => line.slice(line.indexOf("\t") + 1));
+  };
+  return paths.every((p) => {
+    const unmerged = names(["ls-files", "-u", "--", p]);
+    const tracked = names(["ls-files", "--stage", "--", p]);
+    if (!unmerged || !tracked || unmerged.length === 0) return false;
+    const set = new Set(unmerged);
+    return tracked.every((t) => set.has(t));
+  });
+}
+
 /** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
 function guardBranchAtRisk(cwd, names) {
   return (names || []).some((name) => {
@@ -2936,7 +3485,7 @@ function consumerGuardRules(root) {
   }
 }
 
-/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
@@ -2948,6 +3497,7 @@ function withGuardContext(ctx) {
       guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
     branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
     targetLocation: (target) => guardTargetLocation(cwd, target),
+    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
     namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 16b20f013..0ddc95f49 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -936,3 +936,5 @@
 {"schema":3,"ts":1796385613408,"firstTs":1796385613408,"updates":1,"kind":"decision","key":"1143-local-asks-fixture-clause-reported-leftover","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-decision"},"references":["1143",".bkit/core/engine/install/local-asks.ts","tests/fixtures/local-asks-6.2.0/","docs/plans/202612/1143-guard-refuse-instead-plan.md"],"status":"ACTIVE","summary":"1143 step 8 group 6 gap accepted: after upgrade on the 6.2.0 fixture a leftover non-shell ask stays and check reports it","description":"Task 22's last done-when clause says no local ask is left after node dist/cli.js upgrade on tests/fixtures/local-asks-6.2.0/ and check reports none. The migration keeps any row that is not a plain shell command by design (local-asks.ts:7), so the fixture's WebFetch ask stays and check reports it; the fixture has no package.json, so its vercel deploy and supabase db push rows cannot move. Owner accepted a reported leftover non-shell ask as meeting the clause at Decision Pause 1-6 (Q9).","rationale":"accepted by owner: A) Accept (no further reason given)","alternatives":"Fix now: change the fixture or make the migration drop WebFetch asks, which needs the owner's direction. Stop: hand the run over."}
 {"schema":3,"ts":1796385509247,"firstTs":1796385509247,"updates":1,"kind":"decision","key":"1151-fix-now-opt-out-can-be-lost-across-failed-run","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-decision"},"references":["1151-rules-say-workflow","docs/plans/202612/logs/1151-rules-say-workflow/build-decision-2-3.md",".bkit/core/workflows/bkit-build.md"],"summary":"1151-rules-say-workflow step 11 task 12: the owner accepts that a Fix now on a forbids it item can be lost when a run fails or a newer decision file is written, and is then asked again","rationale":"accepted by owner: Accept chosen at decision pause 2-3 Q1 (2026-12-04); the Step 7 reads stay on the highest decision file of the current run"}
 {"schema":3,"ts":1796422005616,"firstTs":1796422005616,"updates":1,"kind":"decision","key":"1143-guard-control-files-shell-writable-accepted","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-decision"},"references":["1143",".bkit/core/hooks/guardrails-context.js","docs/plans/202612/1143-guard-refuse-instead-plan.md","docs/plans/202612/logs/1143-guard-refuse-instead/build-decision-1-7.md"],"status":"ACTIVE","summary":"1143 step 11 task 49: the guard's own control files (bkit-outbox/manage/<run>/active and bkit-outbox/guard/retries.jsonl) stay writable by shell commands; owner accepted this as advisory, not tamper-proof","description":"Both challenge reviewers found that a shell command can delete the managed-run marker or empty the retry log. The owner chose Accept at Decision Pause 1-7 (Q1), so the plan's tests for Task 49 are not built and the two files stay advisory.","rationale":"accepted by owner: A) Accept (no further reason given)","alternatives":"Fix now: hard-deny shell and edit writes under bkit-outbox/manage/ and bkit-outbox/guard/ on all five hosts, or record both as advisory in docs/security.md. Stop: hand the run over."}
+{"schema":3,"ts":1796426774019,"firstTs":1796422005616,"updates":2,"kind":"decision","key":"1143-guard-control-files-shell-writable-accepted","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-decision"},"references":["1143","docs/plans/202612/1143-guard-refuse-instead-plan.md","docs/plans/202612/logs/1143-guard-refuse-instead/build-decision-1-7.md"],"status":"SUPERSEDED","summary":"1143 task 49: the owner's first answer (Accept, control files stay shell-writable) was replaced by Fix now (hard deny)","description":"The owner first chose Accept at Decision Pause 1-7 (Q1), then recorded Fix now for the same question. Superseded by 1143-guard-control-files-hard-denied.","rationale":"owner changed the answer on 2026-12-05"}
+{"schema":3,"ts":1796426774020,"firstTs":1796426774020,"updates":1,"kind":"decision","key":"1143-guard-control-files-hard-denied","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-decision"},"references":["1143",".bkit/core/hooks/guardrails-context.js",".bkit/core/hooks/guardrails-tiers.js","docs/plans/202612/1143-guard-refuse-instead-plan.md","docs/plans/202612/logs/1143-guard-refuse-instead/build-decision-1-7.md"],"status":"ACTIVE","summary":"1143 task 49: shell and edit writes under bkit-outbox/manage/ and bkit-outbox/guard/ are a hard deny on all five hosts; hooks and bkit commands keep writing them in-process","description":"A shell command could delete the managed-run marker or empty the retry log the manager reviews. The owner chose Fix now at Decision Pause 1-7 (Q1 B): the guard hard-denies shell and Edit-tool writes to both folders through the shared live-file list, reads stay allowed, and the marker contract that #1073 owns does not change. This is an owner-chosen exception to the build workflow's rule that a plan tick already made stays: Task 49 was unticked and rewritten in place.","rationale":"owner's choice (Q1 B, recorded 2026-12-05): the managed-run deny and the manager's retry review both rest on these files, so they need the same protection as hook and permission files","alternatives":"Accept: leave both files advisory and not tamper-proof (the owner's first answer). Record both as advisory in docs/security.md and docs/deferrals.jsonl."}
diff --git a/docs/security.md b/docs/security.md
index ad9222452..f78a2d000 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -272,6 +272,7 @@ The shell hooks read a command, an inline script, a patch or a directly named sc
 - **Fixed bounds.** 256 KiB of command text, depth 3, 64 exact targets and a 200 ms cooperative deadline. At the first limit the hook keeps the targets already found and reports `analysis-limit`.
 - **No source in output or state.** Output carries safe reason codes, counts and display paths only: no command, inline source or environment value. GateGuard state in `os.tmpdir()/bkit-gateguard-<uid>` holds normalized edited paths.
 - **Advisory, fail-open.** An analysis failure never blocks the command and never downgrades a stronger deny, ask, secret or fetch decision.
+- **Hard denies on found targets.** A found write target that is a ledger (`ledger-write`) or a live hook or permission file such as `.claude/settings.json` or `.codex/hooks.json` (`live-file-write`) is a hard deny on all five hosts, the same targets the Edit tool refuses.
 - **Known limit.** The state folder is not yet created owner-only (`0o700`) and checked before use, so on a shared `/tmp` another local user can plant a symlink there. `docs/deferrals.jsonl` records the limit.
 
 ## CI Auto-Route Trust (bkit-cloud)
diff --git a/tests/fixtures/guard-tiers/lost-work.json b/tests/fixtures/guard-tiers/lost-work.json
index 7cf5f9f43..5556cdb63 100644
--- a/tests/fixtures/guard-tiers/lost-work.json
+++ b/tests/fixtures/guard-tiers/lost-work.json
@@ -96,5 +96,18 @@
     "git branch -D unmerged"
   ],
   "cleanup": ["git reset", "git restore a.txt", "git clean -fd", "git stash push -m wip"],
-  "mainCheckout": ["git switch side", "git checkout side"]
+  "mainCheckout": ["git switch side", "git checkout side"],
+  "conflicted": [
+    "git checkout --theirs -- a.txt",
+    "git checkout --ours -- a.txt",
+    "git checkout --theirs a.txt",
+    "git restore --ours a.txt",
+    "git restore --theirs a.txt"
+  ],
+  "notConflicted": [
+    "git checkout --theirs -- b.txt",
+    "git restore --ours b.txt",
+    "git checkout --ours -- src/",
+    "git restore --theirs src/"
+  ]
 }
diff --git a/tests/fixtures/guard-tiers/production.json b/tests/fixtures/guard-tiers/production.json
index 42bbf5f4a..88f29e8d9 100644
--- a/tests/fixtures/guard-tiers/production.json
+++ b/tests/fixtures/guard-tiers/production.json
@@ -129,5 +129,19 @@
     "git push --tags",
     "git push origin --tags"
   ],
+  "ghWrites": [
+    "gh release create v1.2.3",
+    "gh api -X PUT repos/o/r/pulls/1/merge",
+    "gh api --method POST repos/o/r/merges",
+    "gh api repos/o/r/git/refs -f ref=refs/tags/v1.2.3 -f sha=abc",
+    "gh api repos/o/r/git/tags --raw-field tag=v1.2.3",
+    "gh api repos/o/r/releases --input body.json"
+  ],
+  "ghReads": [
+    "gh api repos/o/r/pulls/1",
+    "gh api -X GET repos/o/r/git/refs",
+    "gh api --method GET repos/o/r/releases",
+    "gh release list"
+  ],
   "probes": ["gh pr merge 12 --squash", "git push origin HEAD:main"]
 }
