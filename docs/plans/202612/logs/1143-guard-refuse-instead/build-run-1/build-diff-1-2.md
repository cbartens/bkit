diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 7121a897c..55a7905e3 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -113,7 +113,10 @@ function composeAdvice(v, host, budget, call = {}) {
       : "";
   switch (v.tier) {
     case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+      return {
+        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
+        selected: [],
+      };
     case "ask":
       return {
         text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
@@ -804,12 +807,19 @@ function agScheduleGateRetryCleanup(p) {
 }
 
 /**
- * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
- * only when the call was denied with the advisory as the reason. An identical retry or an
- * unusable retry store returns the bare allow with `delivered` false, so the caller leaves
- * the advised targets unacknowledged.
+ * `adviseOnce` with its transport outcome: `{ decision, delivered, retried, storeError }`.
+ * `delivered` is true only when the call was denied with the advisory as the reason.
+ * `retried` is true only when an identical earlier call was held, so this call is its
+ * retry. An unusable retry store returns the bare allow with `storeError` true. Either
+ * allow has `delivered` false, so the caller leaves the advised targets unacknowledged.
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  const allowed = (retried, storeError) => ({
+    decision: { decision: "allow" },
+    delivered: false,
+    retried,
+    storeError,
+  });
   agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
   const file = agRetryFile(hook, sessionId);
   const lock = `${file}.lock`;
@@ -821,22 +831,22 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
   try {
     fs.mkdirSync(path.dirname(file), { recursive: true });
     lockIno = agAcquireLock(lock);
-    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
+    if (lockIno === null) return allowed(false, true);
     const state = readPendingDigests(file);
     if (!state.digests) {
       if (state.unlink) agRemoveOwnedRegular(file, state.ino);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(false, true);
     }
     const pending = state.digests;
     if (pending.includes(digest)) {
       const remaining = pending.filter((d) => d !== digest);
       if (remaining.length === 0) fs.rmSync(file, { force: true });
       else agWritePendingAtomic(file, remaining);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(true, false);
     }
     agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
   } catch {
-    return { decision: { decision: "allow" }, delivered: false };
+    return allowed(false, true);
   } finally {
     if (lockIno !== null) agReleaseLock(lock, lockIno);
   }
@@ -846,6 +856,8 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
       reason: `${advisory}${AG_RETRY_SUFFIX}`,
     },
     delivered: true,
+    retried: false,
+    storeError: false,
   };
 }
 
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 7cd2c3a38..8c211d753 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -92,7 +92,10 @@ function composeAdvice(v, host, budget, call = {}) {
       : "";
   switch (v.tier) {
     case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+      return {
+        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
+        selected: [],
+      };
     case "ask":
       return {
         text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
@@ -2038,13 +2041,64 @@ function shellDenyTable() {
       id: "force-push",
       kind: "git",
       sub: "push",
-      longFlags: ["--force"],
+      longFlags: ["--force", "--force-with-lease", "--force-if-includes"],
       shortFlags: ["f"],
       clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
       refspecPrefix: "+",
-      leaseFlag: "--force-with-lease",
       what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+      fix: "NEVER force-push (--force, --force-with-lease, --force-if-includes, -f or a +refspec). Use a normal push.",
+    },
+    {
+      id: "no-verify",
+      kind: "git-no-verify",
+      longFlag: "--no-verify",
+      commitSub: "commit",
+      commitShortFlag: "n",
+      envAssign: "HUSKY=0",
+      configKey: "core.hookspath",
+      what: "skipping git hooks",
+      fix: "NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports.",
+    },
+    {
+      id: "privileged",
+      kind: "priv",
+      programs: ["sudo", "doas"],
+      what: "privilege escalation",
+      fix: "NEVER run a command as root (sudo, doas). Ask the user to run the step.",
+    },
+    {
+      id: "package-publish",
+      kind: "program-ops",
+      programs: ["pnpm", "npm", "bun"],
+      operand: "publish",
+      what: "package publish",
+      fix: "NEVER publish a package from a run. Ask the user to publish it.",
+    },
+    {
+      id: "gh-repo-delete",
+      kind: "gh-ops",
+      program: "gh",
+      subcommands: ["repo delete"],
+      what: "gh repo delete",
+      fix: "NEVER delete a repository from a run.",
+    },
+    {
+      id: "text-ceiling-raise",
+      kind: "words",
+      heads: ["bkit:text:ceiling"],
+      subwords: ["raise"],
+      commands: ["pnpm bkit:text:ceiling raise"],
+      what: "raising the text ceiling",
+      fix: "NEVER raise the text ceiling. Cut words instead.",
+    },
+    {
+      id: "manage-end",
+      kind: "words",
+      heads: ["bkit", "cli.js", "cli.ts"],
+      subwords: ["manage", "end"],
+      commands: ["bkit manage end", "pnpm bkit manage end"],
+      what: "bkit manage end",
+      fix: "NEVER end a manage run from the shell. The owner ends it.",
     },
     {
       id: "root-delete",
@@ -2155,7 +2209,7 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
+/** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
   if (!g) return null;
@@ -2165,12 +2219,70 @@ function gitDenyRule(words) {
     const hasShort = rule.shortFlags.some((f) => g.short.has(f));
     const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
     if (hasLong || hasShort || hasRefspec) {
-      return { what: rule.what, fix: rule.fix };
+      return { id: rule.id, what: rule.what, fix: rule.fix };
     }
   }
   return null;
 }
 
+/** The values of git's global `-c key=value` and `--config-env=key=env` options before the subcommand. */
+function gitGlobalConfigs(words) {
+  const out = [];
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    if (words[i] === "-c" && i + 1 < words.length) out.push(words[i + 1]);
+    else if (words[i].startsWith("--config-env=")) out.push(words[i].slice("--config-env=".length));
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return out;
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
+function skipsGitHooks(rule, c, g) {
+  if (!g) return false;
+  if (g.long.has(rule.longFlag)) return true;
+  if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
+  if (c.prefix.includes(rule.envAssign)) return true;
+  const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
+  if (gitGlobalConfigs(c.words).some(isKey)) return true;
+  return g.sub === "config" && g.args.some(isKey);
+}
+
+/** Whether one of the first words runs a `head` of a `words` row followed by its `subwords`. */
+function runsWords(rule, words) {
+  for (let i = 0; i < Math.min(words.length, 4); i++) {
+    if (!rule.heads.includes(words[i].replace(/^.*\//, ""))) continue;
+    if (rule.subwords.every((sw, k) => words[i + 1 + k] === sw)) return true;
+  }
+  return false;
+}
+
+/**
+ * `{ id, what, fix }` when a parsed command matches a non-force-push, non-root row of
+ * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
+ * `bkit` admin commands), else null.
+ */
+function hardRule(c) {
+  const g = parseGit(c.words);
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+  for (const rule of SHELL_DENY_TABLE) {
+    let hit = false;
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    else if (rule.kind === "priv") {
+      hit = rule.programs.some(
+        (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
+      );
+    } else if (rule.kind === "program-ops") {
+      hit = rule.programs.includes(c.program) && ops[0] === rule.operand;
+    } else if (rule.kind === "gh-ops") {
+      hit =
+        c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`);
+    } else if (rule.kind === "words") hit = runsWords(rule, c.words);
+    if (hit) return { id: rule.id, what: rule.what, fix: rule.fix };
+  }
+  return null;
+}
+
 /**
  * A filesystem root an operand names: `/` (also `//`, `/.`), or `~`, `$HOME` or `${HOME}` bare
  * or followed by such slashes and dots, with an optional trailing `*`.
@@ -2201,13 +2313,15 @@ function optionsAndOperands(words) {
 /**
  * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
  * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
- * `{ what, fix }` for a blocked command, else null.
+ * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
+    const hard = hardRule(c);
+    if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
       // itself. A path below them (~/projects/x) is not matched.
@@ -2220,7 +2334,7 @@ function denyRule(cmds) {
         ) &&
         ops.some((o) => ROOT_OPERAND.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
       if (
         rule.kind === "chmod-root" &&
@@ -2230,7 +2344,7 @@ function denyRule(cmds) {
         worldWritable(ops[0] || "") &&
         ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
     }
   }
@@ -2250,14 +2364,6 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`.
  */
 const SHELL_ASK_TABLE = [
-  {
-    id: "no-verify",
-    kind: "git-no-verify",
-    longFlag: "--no-verify",
-    commitSub: "commit",
-    commitShortFlag: "n",
-    what: "--no-verify (skips git hooks)",
-  },
   {
     id: "git-reset",
     kind: "git-sub",
@@ -2325,11 +2431,6 @@ const SHELL_ASK_TABLE = [
     colonOnly: true,
     what: "git filter-branch",
   },
-  {
-    id: "privileged",
-    kind: "priv",
-    programs: ["sudo", "doas"],
-  },
   {
     id: "brew-install",
     kind: "program-ops",
@@ -2337,18 +2438,11 @@ const SHELL_ASK_TABLE = [
     operand: "install",
     what: "brew install",
   },
-  {
-    id: "package-publish",
-    kind: "program-ops",
-    programs: ["pnpm", "npm", "bun"],
-    operand: "publish",
-    what: "package publish",
-  },
   {
     id: "gh-destructive",
     kind: "gh-ops",
     program: "gh",
-    subcommands: ["repo delete", "pr close", "release delete"],
+    subcommands: ["pr close", "release delete"],
   },
   {
     id: "tests-jump",
@@ -2384,15 +2478,6 @@ function testsJump(cmds) {
 /** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
 function gitAskRule(g) {
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "git-no-verify") {
-      if (
-        g.long.has(rule.longFlag) ||
-        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
-      ) {
-        return rule.what;
-      }
-      continue;
-    }
     if (rule.sub !== g.sub) continue;
     if (rule.kind === "git-sub") {
       return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
@@ -2420,11 +2505,7 @@ function gitAskRule(g) {
 function shellAskRule(c) {
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "priv") {
-      for (const priv of rule.programs) {
-        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
-      }
-    } else if (rule.kind === "program-ops") {
+    if (rule.kind === "program-ops") {
       if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
     } else if (rule.kind === "gh-ops" && c.program === rule.program) {
       const sub = `${ops[0] || ""} ${ops[1] || ""}`;
@@ -2701,7 +2782,8 @@ function privateKeyContentRead(cmds) {
 
 /**
  * The tier a trimmed command falls in, first match wins:
- *   `{ tier: "deny", what, fix }` — blocked on every host;
+ *   `{ tier: "deny", table: "hard", id, what, fix }` — blocked on every host, every call;
+ *   `{ tier: "deny", what, fix }` — blocked on this host only;
  *   `{ tier: "ask", what }`       — a destructive / privileged command;
  *   `{ tier: "secret", path }`    — a shell read of an env / secrets / private-key file;
  *   `{ tier: "fetch", edits? }`   — curl / wget to a host off the network allowlist, with the
@@ -2717,7 +2799,7 @@ function classifyShell(c, host, ctx) {
   const st = newEvidence(ctx);
   const cmds = shellCommands(c, st);
   const denied = denyRule(cmds);
-  if (denied) return { tier: "deny", ...denied };
+  if (denied) return { tier: "deny", table: "hard", ...denied };
   if (host === "codex" && testsJump(cmds)) {
     return {
       tier: "deny",
@@ -3053,12 +3135,19 @@ function agScheduleGateRetryCleanup(p) {
 }
 
 /**
- * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
- * only when the call was denied with the advisory as the reason. An identical retry or an
- * unusable retry store returns the bare allow with `delivered` false, so the caller leaves
- * the advised targets unacknowledged.
+ * `adviseOnce` with its transport outcome: `{ decision, delivered, retried, storeError }`.
+ * `delivered` is true only when the call was denied with the advisory as the reason.
+ * `retried` is true only when an identical earlier call was held, so this call is its
+ * retry. An unusable retry store returns the bare allow with `storeError` true. Either
+ * allow has `delivered` false, so the caller leaves the advised targets unacknowledged.
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  const allowed = (retried, storeError) => ({
+    decision: { decision: "allow" },
+    delivered: false,
+    retried,
+    storeError,
+  });
   agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
   const file = agRetryFile(hook, sessionId);
   const lock = `${file}.lock`;
@@ -3070,22 +3159,22 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
   try {
     fs.mkdirSync(path.dirname(file), { recursive: true });
     lockIno = agAcquireLock(lock);
-    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
+    if (lockIno === null) return allowed(false, true);
     const state = readPendingDigests(file);
     if (!state.digests) {
       if (state.unlink) agRemoveOwnedRegular(file, state.ino);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(false, true);
     }
     const pending = state.digests;
     if (pending.includes(digest)) {
       const remaining = pending.filter((d) => d !== digest);
       if (remaining.length === 0) fs.rmSync(file, { force: true });
       else agWritePendingAtomic(file, remaining);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(true, false);
     }
     agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
   } catch {
-    return { decision: { decision: "allow" }, delivered: false };
+    return allowed(false, true);
   } finally {
     if (lockIno !== null) agReleaseLock(lock, lockIno);
   }
@@ -3095,6 +3184,8 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
       reason: `${advisory}${AG_RETRY_SUFFIX}`,
     },
     delivered: true,
+    retried: false,
+    storeError: false,
   };
 }
 
diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index aaff9bdec..49f555985 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -1204,12 +1204,19 @@ function agScheduleGateRetryCleanup(p) {
 }
 
 /**
- * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
- * only when the call was denied with the advisory as the reason. An identical retry or an
- * unusable retry store returns the bare allow with `delivered` false, so the caller leaves
- * the advised targets unacknowledged.
+ * `adviseOnce` with its transport outcome: `{ decision, delivered, retried, storeError }`.
+ * `delivered` is true only when the call was denied with the advisory as the reason.
+ * `retried` is true only when an identical earlier call was held, so this call is its
+ * retry. An unusable retry store returns the bare allow with `storeError` true. Either
+ * allow has `delivered` false, so the caller leaves the advised targets unacknowledged.
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  const allowed = (retried, storeError) => ({
+    decision: { decision: "allow" },
+    delivered: false,
+    retried,
+    storeError,
+  });
   agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
   const file = agRetryFile(hook, sessionId);
   const lock = `${file}.lock`;
@@ -1221,22 +1228,22 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
   try {
     fs.mkdirSync(path.dirname(file), { recursive: true });
     lockIno = agAcquireLock(lock);
-    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
+    if (lockIno === null) return allowed(false, true);
     const state = readPendingDigests(file);
     if (!state.digests) {
       if (state.unlink) agRemoveOwnedRegular(file, state.ino);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(false, true);
     }
     const pending = state.digests;
     if (pending.includes(digest)) {
       const remaining = pending.filter((d) => d !== digest);
       if (remaining.length === 0) fs.rmSync(file, { force: true });
       else agWritePendingAtomic(file, remaining);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(true, false);
     }
     agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
   } catch {
-    return { decision: { decision: "allow" }, delivered: false };
+    return allowed(false, true);
   } finally {
     if (lockIno !== null) agReleaseLock(lock, lockIno);
   }
@@ -1246,6 +1253,8 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
       reason: `${advisory}${AG_RETRY_SUFFIX}`,
     },
     delivered: true,
+    retried: false,
+    storeError: false,
   };
 }
 
diff --git a/.agents/plugins/bkit/hooks/bkit-rules.cjs b/.agents/plugins/bkit/hooks/bkit-rules.cjs
index be92cab43..cc861e72c 100644
--- a/.agents/plugins/bkit/hooks/bkit-rules.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-rules.cjs
@@ -528,12 +528,19 @@ function agScheduleGateRetryCleanup(p) {
 }
 
 /**
- * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
- * only when the call was denied with the advisory as the reason. An identical retry or an
- * unusable retry store returns the bare allow with `delivered` false, so the caller leaves
- * the advised targets unacknowledged.
+ * `adviseOnce` with its transport outcome: `{ decision, delivered, retried, storeError }`.
+ * `delivered` is true only when the call was denied with the advisory as the reason.
+ * `retried` is true only when an identical earlier call was held, so this call is its
+ * retry. An unusable retry store returns the bare allow with `storeError` true. Either
+ * allow has `delivered` false, so the caller leaves the advised targets unacknowledged.
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  const allowed = (retried, storeError) => ({
+    decision: { decision: "allow" },
+    delivered: false,
+    retried,
+    storeError,
+  });
   agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
   const file = agRetryFile(hook, sessionId);
   const lock = `${file}.lock`;
@@ -545,22 +552,22 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
   try {
     fs.mkdirSync(path.dirname(file), { recursive: true });
     lockIno = agAcquireLock(lock);
-    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
+    if (lockIno === null) return allowed(false, true);
     const state = readPendingDigests(file);
     if (!state.digests) {
       if (state.unlink) agRemoveOwnedRegular(file, state.ino);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(false, true);
     }
     const pending = state.digests;
     if (pending.includes(digest)) {
       const remaining = pending.filter((d) => d !== digest);
       if (remaining.length === 0) fs.rmSync(file, { force: true });
       else agWritePendingAtomic(file, remaining);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(true, false);
     }
     agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
   } catch {
-    return { decision: { decision: "allow" }, delivered: false };
+    return allowed(false, true);
   } finally {
     if (lockIno !== null) agReleaseLock(lock, lockIno);
   }
@@ -570,6 +577,8 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
       reason: `${advisory}${AG_RETRY_SUFFIX}`,
     },
     delivered: true,
+    retried: false,
+    storeError: false,
   };
 }
 
diff --git a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
index fa153dae1..b9f027fe0 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
@@ -40,10 +40,10 @@ function run(payload: unknown): {
 }
 
 describe("cursor guardrails.cjs — shell", () => {
-  it("denies git push --force (asks on --force-with-lease)", () => {
+  it("denies git push --force and --force-with-lease", () => {
     expect(run({ command: "git push --force origin main" }).permission).toBe("deny");
     expect(run({ command: "git push -f origin main" }).permission).toBe("deny");
-    expect(run({ command: "git push --force-with-lease origin feat/x" }).permission).toBe("ask");
+    expect(run({ command: "git push --force-with-lease origin feat/x" }).permission).toBe("deny");
   });
 
   it("asks on git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push", () => {
@@ -54,7 +54,6 @@ describe("cursor guardrails.cjs — shell", () => {
       "git stash list",
       "git stash show -p",
       "git push origin dev",
-      "git push --force-with-lease origin feat/x",
       "git -C ../other reset HEAD~1",
       "git -C ../other stash list",
       "git -C ../other push origin dev",
@@ -136,17 +135,22 @@ describe("cursor guardrails.cjs — shell", () => {
     ['echo "$(git clean -fdx)"', "command substitution"],
     ["git -C ../other reset --hard", "global -C option"],
     ["git restore --staged --worktree .", "staged AND worktree restore"],
-    ["git commit -nm wip", "-n inside a cluster with -m"],
-    ["git merge --no-verify feat", "--no-verify on any subcommand"],
     ["timeout 30 git reset --hard", "timeout duration"],
     ["nice -n 5 git clean -fdx", "wrapper option with an argument"],
-    ["git push --force-with-lease=feat:abc123 origin feat", "lease with an expected value"],
-    ["env -u FOO git push --force-with-lease origin feat/x", "wrapped lease push"],
     ["git push origin dev", "plain push"],
   ])("asks on `%s` (%s)", (command) => {
     expect(run({ command }).permission).toBe("ask");
   });
 
+  it.each([
+    ["git commit -nm wip", "-n inside a cluster with -m"],
+    ["git merge --no-verify feat", "--no-verify on any subcommand"],
+    ["git push --force-with-lease=feat:abc123 origin feat", "lease with an expected value"],
+    ["env -u FOO git push --force-with-lease origin feat/x", "wrapped lease push"],
+  ])("denies `%s` (%s)", (command) => {
+    expect(run({ command }).permission).toBe("deny");
+  });
+
   it.each([
     ["git restore --staged .", "unstages only — the worktree is untouched"],
     ['git commit -m "drop the -n flag"', "-n inside the message is not a flag"],
@@ -415,12 +419,12 @@ describe("cursor guardrails.cjs — deny, ask and secret rules read parsed words
     }
   });
 
-  it("sudo as a program or wrapper asks and sudo in a quote does not", () => {
-    expect(run({ command: "sudo ls" }).permission).toBe("ask");
-    expect(run({ command: "sudo -u root ls /root" }).permission).toBe("ask");
-    expect(run({ command: "cd x && sudo make install" }).permission).toBe("ask");
-    expect(run({ command: "doas ls" }).permission).toBe("ask");
-    expect(run({ command: "doas -u root ls /root" }).permission).toBe("ask");
+  it("sudo as a program or wrapper is denied and sudo in a quote is not", () => {
+    expect(run({ command: "sudo ls" }).permission).toBe("deny");
+    expect(run({ command: "sudo -u root ls /root" }).permission).toBe("deny");
+    expect(run({ command: "cd x && sudo make install" }).permission).toBe("deny");
+    expect(run({ command: "doas ls" }).permission).toBe("deny");
+    expect(run({ command: "doas -u root ls /root" }).permission).toBe("deny");
     expect(run({ command: 'echo "doas ls"' }).permission).toBe("allow");
     expect(run({ command: 'echo "sudo apt"' }).permission).toBe("allow");
     expect(run({ command: "grep -rn sudo docs" }).permission).toBe("allow");
@@ -836,8 +840,8 @@ describe("cursor guardrails.cjs — shell edit advice for known writers", () =>
     );
     expect(advise("echo $(printf x > src/subst.ts)").text).toContain("src/subst.ts");
     expect(advise("echo `printf x > src/tick.ts`").text).toContain("src/tick.ts");
-    expect(advise("sudo env A=1 tee src/wrapped.ts").text).toContain("src/wrapped.ts");
-    expect(advise("sudo -u me sed -i s/a/b/ src/sudo-u.ts").text).toContain("src/sudo-u.ts");
+    expect(advise("env A=1 tee src/wrapped.ts").text).toContain("src/wrapped.ts");
+    expect(advise("nice -n 5 sed -i s/a/b/ src/nice.ts").text).toContain("src/nice.ts");
     expect(advise("timeout 5 sed -i s/a/b/ src/timeout.ts").text).toContain("src/timeout.ts");
     const after = advise(
       "git commit -m \"$(cat <<'EOF'\nFix: don't break\nEOF\n)\" && sed -i s/a/b/ src/after-commit.ts",
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index c532c79d2..1a4e21e24 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -559,7 +559,7 @@ describe("guardrails verdict parity — all five hosts", () => {
       ["rm -rf /.", ALL("deny")],
       ["chmod -R 0777 /", ALL("deny")],
       ["chmod -R a+rwx /", ALL("deny")],
-      ["git push --force-with-lease origin feat/x", prompted],
+      ["git push --force-with-lease origin feat/x", ALL("deny")],
       ["git push origin dev", prompted],
       ["git reset --hard", prompted],
       ["env -u FOO git reset --hard", prompted],
@@ -582,8 +582,8 @@ describe("guardrails verdict parity — all five hosts", () => {
       [QUOTED_FORCE_PUSH, ALL("allow")],
       ['echo "rm -rf / is dangerous"', ALL("allow")],
       ["git status", ALL("allow")],
-      ["sudo ls", prompted],
-      ["doas ls", prompted],
+      ["sudo ls", ALL("deny")],
+      ["doas ls", ALL("deny")],
       ["bkit tests jump", { ...prompted, codex: "deny" }],
     ];
     for (const [command, expected] of table) {
@@ -613,7 +613,7 @@ describe("private-key shell reads — Codex and OpenCode deny a content read, ot
     ["cat keys/server.key", deniedOnCodex(asked)],
     ["cat certs/server.pem", deniedOnCodex(asked)],
     ["cat .env ~/.ssh/id_rsa", deniedOnCodex(asked)],
-    ["sudo cat ~/.ssh/id_rsa", deniedOnCodex(asked)],
+    ["sudo cat ~/.ssh/id_rsa", ALL("deny")],
     ["git stash drop && cat certs/server.pem", deniedOnCodex(asked)],
     ["head -5 key.p12", deniedOnCodex(asked)],
     ["base64 < ~/.ssh/id_rsa", deniedOnCodex(asked)],
@@ -1116,13 +1116,13 @@ describe("guardrails round-2 wrapper, expansion, glob, and quoting parity — al
     }
   });
 
-  it("package publish with leading pnpm, npm, or bun directory or filter flags returns ask across all five hosts", async () => {
-    const prompted: Hosts = ALL("ask");
+  it("package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts", async () => {
+    const refused: Hosts = ALL("deny");
     const table: [string, Hosts][] = [
-      ["pnpm -C packages/pkg publish", prompted],
-      ["pnpm --filter @scope/pkg publish", prompted],
-      ["npm --prefix packages/pkg publish", prompted],
-      ["bun --cwd packages/pkg publish", prompted],
+      ["pnpm -C packages/pkg publish", refused],
+      ["pnpm --filter @scope/pkg publish", refused],
+      ["npm --prefix packages/pkg publish", refused],
+      ["bun --cwd packages/pkg publish", refused],
     ];
     for (const [command, expected] of table) {
       expect({ command, verdicts: await verdictByHost(command) }).toEqual({
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
new file mode 100644
index 000000000..b1d975078
--- /dev/null
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
@@ -0,0 +1,338 @@
+// audits/hooks/guardrails-tiers.integration.test.ts — the guard context and the private retry
+// log against a real temp git repository with one linked worktree under `.worktrees/{FID}`
+// and an isolated TMPDIR for the hold-once store. The hook parts run the way a rendered hook
+// runs them (concatenated, with `fs`, `os`, `path` and `crypto` declared and Node's `require`
+// passed in).
+import { execFileSync, spawn } from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { createRequire } from "node:module";
+import * as vm from "node:vm";
+import { afterEach, beforeEach, expect, it } from "vitest";
+
+const nodeRequire = createRequire(import.meta.url);
+const HOOKS = path.resolve(".bkit/core/hooks");
+const PARTS = ["antigravity-hook.js", "guardrails-context.js", "guardrails-retry.js"];
+const FID = "1143-demo";
+
+const retryFixture = () => ({
+  command: "git push origin feat/1143-demo",
+  other: "git push origin feat/1143-other",
+  rule: "plain-push",
+});
+
+function scriptFor(files: string[], names: string[]): string {
+  const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f), "utf-8")).join("\n");
+  return [
+    "(function () {",
+    'const fs = require("node:fs");',
+    'const os = require("node:os");',
+    'const path = require("node:path");',
+    'const crypto = require("node:crypto");',
+    source,
+    `return { ${names.join(", ")} };`,
+    "})()",
+  ].join("\n");
+}
+
+function loadParts(): Record<string, any> {
+  const context = vm.createContext({ require: nodeRequire, process, Buffer, queueMicrotask });
+  return vm.runInContext(
+    scriptFor(PARTS, ["guardContext", "withGuardContext", "holdOrRetry", "logRetry"]),
+    context,
+  ) as Record<string, any>;
+}
+
+const git = (cwd: string, args: string[]) =>
+  execFileSync("git", args, { cwd, encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"] }).trim();
+
+let base = "";
+let repo = "";
+let worktree = "";
+let common = "";
+const saved: Record<string, string | undefined> = {};
+const ENV_KEYS = ["TMPDIR", "GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
+
+function newRepo(dir: string) {
+  fs.mkdirSync(dir, { recursive: true });
+  git(dir, ["init", "-q", "-b", "main"]);
+  git(dir, ["config", "user.email", "t@example.com"]);
+  git(dir, ["config", "user.name", "T"]);
+  fs.writeFileSync(path.join(dir, ".gitignore"), ".worktrees/\ndocs/plans/**/.lock\n");
+  fs.writeFileSync(path.join(dir, "a.txt"), "a\n");
+  git(dir, ["add", "."]);
+  git(dir, ["commit", "-q", "-m", "init"]);
+}
+
+function addWorktree(name: string, branch: string): string {
+  git(repo, ["worktree", "add", "-q", path.join(".worktrees", name), "-b", branch]);
+  return path.join(repo, ".worktrees", name);
+}
+
+/** A workflow lock and a recent IN_PROGRESS run for `fid`, in the main checkout. */
+function writeLiveLock(fid: string) {
+  const dir = path.join(repo, "docs", "plans", "202612", "logs", fid);
+  fs.mkdirSync(dir, { recursive: true });
+  const at = new Date().toISOString().replace(/\.\d+Z$/, "Z");
+  fs.writeFileSync(path.join(dir, ".lock"), `${at} build ${fid} tok123\n`);
+  const rows = [
+    { type: "workflow-started", workflow: "build", at, parentSha: "0".repeat(40) },
+    { type: "step-done", workflow: "build", step: "build-start", status: "DONE", at },
+  ];
+  fs.writeFileSync(
+    path.join(dir, "status.jsonl"),
+    `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`,
+  );
+}
+
+function writeActiveMarker(parent = "1100-parent"): string {
+  const dir = path.join(common, "bkit-outbox", "manage", parent);
+  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
+  const file = path.join(dir, "active");
+  fs.writeFileSync(
+    file,
+    JSON.stringify({
+      session: "mgr-1",
+      runToken: "tok",
+      heartbeatAt: new Date().toISOString(),
+      rulesVersion: 1,
+      parent,
+    }),
+    { mode: 0o600 },
+  );
+  return dir;
+}
+
+const ctxFor = (cwd: string) => ({ cwd, root: cwd, dirs: [cwd] });
+
+beforeEach(() => {
+  for (const k of ENV_KEYS) saved[k] = process.env[k];
+  base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-guard-tiers-int-")));
+  fs.mkdirSync(path.join(base, "tmpdir"));
+  process.env.TMPDIR = path.join(base, "tmpdir");
+  repo = path.join(base, "repo");
+  newRepo(repo);
+  worktree = addWorktree(FID, `feat/${FID}`);
+  common = fs.realpathSync(path.join(repo, ".git"));
+});
+
+afterEach(() => {
+  for (const k of ENV_KEYS) {
+    if (saved[k] === undefined) delete process.env[k];
+    else process.env[k] = saved[k];
+  }
+  for (const entry of ["guard", "manage"]) {
+    const dir = path.join(common, "bkit-outbox", entry);
+    if (fs.existsSync(dir)) {
+      for (const f of fs.readdirSync(dir, { recursive: true }) as string[]) {
+        fs.chmodSync(path.join(dir, f), 0o700);
+      }
+      fs.chmodSync(dir, 0o700);
+    }
+  }
+  fs.rmSync(base, { recursive: true, force: true });
+});
+
+it("context › a linked worktree whose FID holds a workflow lock is workflow context", () => {
+  writeLiveLock(FID);
+  const { guardContext } = loadParts();
+  const guard = guardContext(ctxFor(worktree));
+  expect(guard.mode).toBe("workflow");
+  expect(guard.location).toBe("feature");
+  expect(guard.fid).toBe(FID);
+  expect(fs.realpathSync(guard.commonDir)).toBe(common);
+});
+
+it("context › a live lock whose FID has no worktree makes the main checkout workflow context", () => {
+  writeLiveLock("1200-ghost");
+  const { guardContext } = loadParts();
+  const guard = guardContext(ctxFor(repo));
+  expect(guard.mode).toBe("workflow");
+  expect(guard.location).toBe("main");
+});
+
+it("context › a live lock whose FID has a worktree leaves the main checkout a chat", () => {
+  writeLiveLock(FID);
+  const { guardContext } = loadParts();
+  const guard = guardContext(ctxFor(repo));
+  expect(guard.mode).toBe("chat");
+  expect(guard.location).toBe("main");
+});
+
+it("context › any manage active marker makes every checkout a managed run", () => {
+  writeActiveMarker();
+  const { guardContext } = loadParts();
+  expect(guardContext(ctxFor(repo)).mode).toBe("managed");
+  expect(guardContext(ctxFor(worktree)).mode).toBe("managed");
+});
+
+it("context › an unreadable manage active marker counts as a managed run", () => {
+  const dir = writeActiveMarker();
+  fs.chmodSync(path.join(dir, "active"), 0o000);
+  const { guardContext } = loadParts();
+  expect(guardContext(ctxFor(repo)).mode).toBe("managed");
+});
+
+it("context › a path segment that is not a canonical FID slug yields no FID", () => {
+  const odd = addWorktree("Bad_Slug", "feat/bad-slug");
+  const { guardContext } = loadParts();
+  const guard = guardContext(ctxFor(odd));
+  expect(guard.fid).toBeNull();
+  expect(guard.mode).toBe("chat");
+});
+
+it("context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs", () => {
+  const other = path.join(base, "other");
+  newRepo(other);
+  process.env.GIT_DIR = path.join(other, ".git");
+  process.env.GIT_WORK_TREE = other;
+  process.env.GIT_INDEX_FILE = path.join(other, ".git", "index");
+  const { guardContext } = loadParts();
+  const guard = guardContext(ctxFor(worktree));
+  expect(fs.realpathSync(guard.commonDir)).toBe(common);
+  expect(guard.fid).toBe(FID);
+});
+
+it("context › a failed context lookup falls back to chat in a feature worktree", () => {
+  const plain = path.join(base, "plain");
+  fs.mkdirSync(plain);
+  const { guardContext } = loadParts();
+  expect(guardContext(ctxFor(plain))).toMatchObject({ mode: "chat", location: "feature" });
+  expect(guardContext(ctxFor(path.join(base, "missing")))).toMatchObject({
+    mode: "chat",
+    location: "feature",
+  });
+});
+
+/** One refused call and its identical retry through `holdOrRetry`. */
+function refuseAndRetry(parts: Record<string, any>, cwd: string, session = "sess-1") {
+  const { command, rule } = retryFixture();
+  const guard = parts.guardContext(ctxFor(cwd));
+  const entry = { host: "claude", session, agent: null, cwd, fid: guard.fid, rule, command };
+  const call = () =>
+    parts.holdOrRetry("guardrails", session, `Bash:${command}`, "held once", entry, guard);
+  return { guard, first: call(), second: call() };
+}
+
+/** The hold-once store folder name inside TMPDIR, per user as `antigravity-hook.js` names it. */
+function holdStoreName(): string {
+  const user = typeof process.getuid === "function" ? `-${process.getuid()}` : "";
+  return `bkit-antigravity-retry${user}`;
+}
+
+const retriesFile = () => path.join(common, "bkit-outbox", "guard", "retries.jsonl");
+
+const readLines = (file: string) =>
+  fs
+    .readFileSync(file, "utf-8")
+    .split("\n")
+    .filter((l) => l !== "");
+
+it("retry log › a retry from a linked worktree appends one 0600 line under the git common dir", () => {
+  const parts = loadParts();
+  const { first, second } = refuseAndRetry(parts, worktree);
+  expect(first.allow).toBe(false);
+  expect(second.allow).toBe(true);
+  const lines = readLines(retriesFile());
+  expect(lines).toHaveLength(1);
+  const row = JSON.parse(lines[0]);
+  expect(row).toMatchObject({
+    host: "claude",
+    session: "sess-1",
+    fid: FID,
+    rule: retryFixture().rule,
+    cwd: worktree,
+  });
+  expect(row.command).toContain("git push");
+  expect(fs.statSync(retriesFile()).mode & 0o777).toBe(0o600);
+  expect(fs.statSync(path.dirname(retriesFile())).mode & 0o777).toBe(0o700);
+});
+
+it("retry log › an active manage run gets the line in its inbox.jsonl", () => {
+  const dir = writeActiveMarker();
+  const parts = loadParts();
+  refuseAndRetry(parts, worktree);
+  const inbox = readLines(path.join(dir, "inbox.jsonl"));
+  expect(inbox).toHaveLength(1);
+  const row = JSON.parse(inbox[0]);
+  expect(Object.keys(row).sort()).toEqual(["at", "fid", "line", "worker"]);
+  expect(row.fid).toBe(FID);
+  expect(typeof row.line).toBe("string");
+  expect(row.line.length).toBeGreaterThan(0);
+});
+
+it("retry log › a failed write leaves the retry running", () => {
+  const parts = loadParts();
+  const guardDir = path.join(common, "bkit-outbox", "guard");
+  fs.mkdirSync(guardDir, { recursive: true, mode: 0o700 });
+  fs.chmodSync(guardDir, 0o500);
+  const { first, second } = refuseAndRetry(parts, worktree);
+  expect(first.allow).toBe(false);
+  expect(second.allow).toBe(true);
+  expect(second.reason).toContain("retry not logged");
+  expect(fs.existsSync(retriesFile())).toBe(false);
+});
+
+it("retry log › an unusable hold-once store lets the call run and records store-error", () => {
+  fs.writeFileSync(path.join(base, "tmpdir", holdStoreName()), "not a folder");
+  const parts = loadParts();
+  const { first } = refuseAndRetry(parts, worktree);
+  expect(first.allow).toBe(true);
+  expect(String(first.reason)).not.toContain("retry not logged");
+  const row = JSON.parse(readLines(retriesFile())[0]);
+  expect(row.hold).toBe("store-error");
+});
+
+it("retry log › two processes appending at once never interleave lines", async () => {
+  const parts = loadParts();
+  const guard = parts.guardContext(ctxFor(worktree));
+  const script = path.join(base, "append.cjs");
+  const body = `
+const vm = require("node:vm");
+const input = JSON.parse(process.argv[2]);
+const context = vm.createContext({ require, process, Buffer, queueMicrotask });
+const parts = vm.runInContext(input.script, context);
+for (let i = 0; i < 40; i++) {
+  parts.logRetry(
+    { host: "claude", session: input.tag, agent: null, cwd: input.cwd, fid: input.guard.fid,
+      rule: "plain-push", command: input.tag + " git push origin feat/" + "x".repeat(200) + i,
+      hold: "retried" },
+    input.guard,
+  );
+}
+`;
+  fs.writeFileSync(script, body);
+  const payload = (tag: string) =>
+    JSON.stringify({
+      script: scriptFor(PARTS, ["logRetry"]),
+      tag,
+      cwd: worktree,
+      guard,
+    });
+  const run = (tag: string) =>
+    new Promise<number | null>((resolve) => {
+      const child = spawn(process.execPath, [script, payload(tag)], {
+        stdio: "ignore",
+        env: { ...process.env, TMPDIR: path.join(base, "tmpdir") },
+      });
+      child.on("close", (code) => resolve(code));
+    });
+  const codes = await Promise.all([run("proc-a"), run("proc-b")]);
+  expect(codes).toEqual([0, 0]);
+  const lines = readLines(retriesFile());
+  expect(lines).toHaveLength(80);
+  for (const line of lines) {
+    const row = JSON.parse(line);
+    expect(typeof row).toBe("object");
+    expect(["proc-a", "proc-b"]).toContain(row.session);
+  }
+});
+
+it("retry log › a refusal and its retry change no tracked file", () => {
+  const parts = loadParts();
+  refuseAndRetry(parts, worktree);
+  expect(git(worktree, ["status", "--porcelain"])).toBe("");
+  expect(git(repo, ["status", "--porcelain"])).toBe("");
+  expect(fs.existsSync(retriesFile())).toBe(true);
+});
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
new file mode 100644
index 000000000..4df631c95
--- /dev/null
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -0,0 +1,210 @@
+// audits/hooks/guardrails-tiers.test.ts — the shell guard's shared hook parts, run in process
+// the way a rendered hook runs them: the parts are concatenated, the host's own names
+// (`fs`, `os`, `path`, `crypto`) are declared above them, and Node's `require` is passed in.
+// Probe commands are plain constants below.
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { createRequire } from "node:module";
+import * as vm from "node:vm";
+import { afterEach, beforeEach, expect, it } from "vitest";
+
+const nodeRequire = createRequire(import.meta.url);
+const HOOKS = path.resolve(".bkit/core/hooks");
+
+const RETRY = {
+  command: "git push origin feat/1143-demo",
+  other: "git push origin feat/1143-other",
+};
+
+const REDACTION: Record<string, { input: string; secret: string }> = {
+  assignment: {
+    input: "API_TOKEN=abc123verysecret git push origin feat/x",
+    secret: "abc123verysecret",
+  },
+  bearer: {
+    input: "curl -H 'Authorization: Bearer abcdef0123456789zz' https://example.com",
+    secret: "abcdef0123456789zz",
+  },
+  urlSlashPassword: {
+    input: "git push https://alice:hunter2/restofpass@example.com/org/repo.git feat/x",
+    secret: "hunter2",
+  },
+  urlSlashPasswordTail: {
+    input: "git push https://alice:hunter2/restofpass@example.com/org/repo.git feat/x",
+    secret: "restofpass",
+  },
+  githubToken: {
+    input: "git push https://ghp_abcdefghijklmnopqrstuvwxyz0123456789@github.com/o/r.git",
+    secret: "ghp_abcdefghijklmnopqrstuvwxyz0123456789",
+  },
+  skKey: {
+    input: "run-thing --key sk-abcdefghijklmnopqrstuvwx",
+    secret: "sk-abcdefghijklmnopqrstuvwx",
+  },
+  hexWord: {
+    input: "run-thing 0123456789abcdef0123456789abcdef0123",
+    secret: "0123456789abcdef0123456789abcdef0123",
+  },
+};
+
+type HardRow = { command: string; id: string };
+const HARD: Record<string, HardRow[]> = {
+  forceWithLease: [
+    { command: "git push --force-with-lease origin feat/x", id: "force-push" },
+    { command: "git push --force-with-lease=feat/x origin feat/x", id: "force-push" },
+    { command: "git -C sub push origin feat/x --force-with-lease", id: "force-push" },
+  ],
+  forceIfIncludes: [
+    { command: "git push --force-if-includes origin feat/x", id: "force-push" },
+    { command: "git push --force-with-lease --force-if-includes origin feat/x", id: "force-push" },
+  ],
+  noVerify: [
+    { command: "HUSKY=0 git commit -m x", id: "no-verify" },
+    { command: "git -c core.hooksPath=/dev/null commit -m x", id: "no-verify" },
+    { command: "git commit --no-verify -m x", id: "no-verify" },
+    { command: "git commit -n -m x", id: "no-verify" },
+  ],
+  privileged: [
+    { command: "sudo ls", id: "privileged" },
+    { command: "doas ls", id: "privileged" },
+  ],
+  publishAndAdmin: [
+    { command: "npm publish", id: "package-publish" },
+    { command: "gh repo delete owner/repo --yes", id: "gh-repo-delete" },
+    { command: "pnpm bkit:text:ceiling raise", id: "text-ceiling-raise" },
+    { command: "bkit manage end", id: "manage-end" },
+  ],
+  root: [
+    { command: "rm -rf /", id: "root-delete" },
+    { command: "rm -rf ~", id: "root-delete" },
+    { command: "rm -rf $HOME", id: "root-delete" },
+    { command: "chmod -R 777 /", id: "root-chmod" },
+  ],
+};
+
+/** Runs the named hook parts as one script and returns the named top-level symbols. */
+function loadParts(files: string[], names: string[]): Record<string, any> {
+  const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f), "utf-8")).join("\n");
+  const script = [
+    "(function () {",
+    'const fs = require("node:fs");',
+    'const os = require("node:os");',
+    'const path = require("node:path");',
+    'const crypto = require("node:crypto");',
+    source,
+    `return { ${names.join(", ")} };`,
+    "})()",
+  ].join("\n");
+  const context = vm.createContext({ require: nodeRequire, process, Buffer, queueMicrotask });
+  return vm.runInContext(script, context) as Record<string, any>;
+}
+
+let tmp = "";
+let savedTmpdir: string | undefined;
+
+beforeEach(() => {
+  tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-guard-tiers-unit-")));
+  savedTmpdir = process.env.TMPDIR;
+  const own = path.join(tmp, "tmpdir");
+  fs.mkdirSync(own);
+  process.env.TMPDIR = own;
+});
+
+afterEach(() => {
+  if (savedTmpdir === undefined) delete process.env.TMPDIR;
+  else process.env.TMPDIR = savedTmpdir;
+  fs.rmSync(tmp, { recursive: true, force: true });
+});
+
+it("hold-once › an identical retry in the same session is allowed and marked retried", () => {
+  const { adviseOnceDelivery } = loadParts(["antigravity-hook.js"], ["adviseOnceDelivery"]);
+  const { command } = RETRY;
+  const first = adviseOnceDelivery("guardrails", "session-a", command, "held once");
+  expect(first.decision.decision).toBe("deny");
+  expect(first.delivered).toBe(true);
+  expect(first.retried).toBe(false);
+  expect(first.storeError).toBe(false);
+  const second = adviseOnceDelivery("guardrails", "session-a", command, "held once");
+  expect(second.decision.decision).toBe("allow");
+  expect(second.delivered).toBe(false);
+  expect(second.retried).toBe(true);
+  expect(second.storeError).toBe(false);
+});
+
+it("hold-once › a different command or another session is refused again", () => {
+  const { adviseOnceDelivery } = loadParts(["antigravity-hook.js"], ["adviseOnceDelivery"]);
+  const { command, other } = RETRY;
+  expect(adviseOnceDelivery("guardrails", "session-a", command, "held").decision.decision).toBe(
+    "deny",
+  );
+  const differentCommand = adviseOnceDelivery("guardrails", "session-a", other, "held");
+  expect(differentCommand.decision.decision).toBe("deny");
+  expect(differentCommand.retried).toBe(false);
+  const otherSession = adviseOnceDelivery("guardrails", "session-b", command, "held");
+  expect(otherSession.decision.decision).toBe("deny");
+  expect(otherSession.retried).toBe(false);
+});
+
+it("redactCommand › replaces tokens, KEY=value values and URL credentials", () => {
+  const { redactCommand } = loadParts(["guardrails-retry.js"], ["redactCommand"]);
+  for (const [name, { input, secret }] of Object.entries(REDACTION)) {
+    const out = redactCommand(input) as string;
+    expect(out, `${name} leaked`).not.toContain(secret);
+    expect(out, `${name} left no marker`).toContain("[redacted]");
+  }
+  const plain = redactCommand("git push origin feat/x") as string;
+  expect(plain).toBe("git push origin feat/x");
+  const long = redactCommand(`echo ${"a ".repeat(400)}`) as string;
+  expect(long.length).toBeLessThanOrEqual(300);
+});
+
+const hardRuntime = () =>
+  loadParts(
+    ["shell-lex.js", "guardrails-cmd.js", "guardrails-deny.js", "guardrails-tiers.js"],
+    ["classifyShell"],
+  );
+
+/** What each command of one probe group gets, and what the hard tier should give it. */
+function hardRows(group: string) {
+  const { classifyShell } = hardRuntime();
+  const rows = HARD[group];
+  const ctx = { cwd: tmp, root: tmp, dirs: [tmp] };
+  return {
+    actual: rows.map(({ command }) => {
+      const verdict = classifyShell(command, "claude", ctx);
+      return { command, tier: verdict?.tier, table: verdict?.table, id: verdict?.id };
+    }),
+    expected: rows.map(({ command, id }) => ({ command, tier: "deny", table: "hard", id })),
+  };
+}
+
+it("hard tier › a --force-with-lease push is refused on every call", () => {
+  const { actual, expected } = hardRows("forceWithLease");
+  expect(actual).toEqual(expected);
+});
+
+it("hard tier › a --force-if-includes push is refused on every call", () => {
+  const { actual, expected } = hardRows("forceIfIncludes");
+  expect(actual).toEqual(expected);
+});
+
+it("hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused", () => {
+  const { actual, expected } = hardRows("noVerify");
+  expect(actual).toEqual(expected);
+});
+
+it("hard tier › sudo and doas are refused", () => {
+  const { actual, expected } = hardRows("privileged");
+  expect(actual).toEqual(expected);
+});
+
+it("hard tier › publish, gh repo delete, text ceiling raise and manage end are refused", () => {
+  const { actual, expected } = hardRows("publishAndAdmin");
+  expect(actual).toEqual(expected);
+});
+
+it("hard tier › root deletes and root chmod are refused", () => {
+  const { actual, expected } = hardRows("root");
+  expect(actual).toEqual(expected);
+});
diff --git a/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts b/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts
index 761021081..676e1eac7 100644
--- a/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts
+++ b/.bkit/core/engine/audits/templates/settings-ask-rules.test.ts
@@ -21,10 +21,10 @@ describe("shipped settings carry no curl/wget ask rule", () => {
   it(".claude/settings.json has no curl/wget ask row", () => {
     const doc = JSON.parse(
       fs.readFileSync(path.join(pkgRoot, ".claude/settings.json"), "utf-8"),
-    ) as { permissions: { ask: string[] } };
+    ) as { permissions: { ask: string[]; deny: string[] } };
     expect(doc.permissions.ask).not.toContain("Bash(curl:*)");
     expect(doc.permissions.ask).not.toContain("Bash(wget:*)");
-    expect(doc.permissions.ask).toContain("Bash(sudo:*)");
+    expect(doc.permissions.deny).toContain("Bash(sudo:*)");
     expect(doc.permissions.ask).toContain("Read(./.bkit/.env)");
   });
 
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index 7a9374d9f..d3a1fb532 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -3677,7 +3677,7 @@ describe("#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claud
     };
     expect(opencodeAfter.permission.bash["rm -rf ~/*"]).toBe("deny");
     expect(opencodeAfter.permission.bash["my-custom-tool *"]).toBe("ask");
-    expect(opencodeAfter.permission.bash["git push --force-with-lease*"]).toBe("ask");
+    expect(opencodeAfter.permission.bash["git push --force-with-lease*"]).toBe("deny");
 
     expect(runClaudeGuardrailsHook(claudeGuardrailsPath, "env -u FOO git reset --hard")).toBe(
       "ask",
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 966cc1c84..202c2a670 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -643,14 +643,14 @@ describe("permissions-parity", () => {
     { cmd: "git push -f origin main", expect: "deny", why: "force-push, short flag" },
     {
       cmd: "git push --force-with-lease origin feat",
-      expect: "ask",
-      why: "a lease-guarded push is still a push: it asks, and only a plain force push is denied",
+      expect: "deny",
+      why: "a lease-guarded push is a force push and is always refused",
     },
-    { cmd: "sudo rm x", expect: "ask", why: "privilege escalation" },
+    { cmd: "sudo rm x", expect: "deny", why: "privilege escalation" },
     { cmd: "brew install jq", expect: "ask", why: "system package install" },
-    { cmd: "pnpm publish", expect: "ask", why: "package publish" },
-    { cmd: "npm publish", expect: "ask", why: "package publish" },
-    { cmd: "bun publish", expect: "ask", why: "package publish" },
+    { cmd: "pnpm publish", expect: "deny", why: "package publish" },
+    { cmd: "npm publish", expect: "deny", why: "package publish" },
+    { cmd: "bun publish", expect: "deny", why: "package publish" },
     { cmd: "git reset --hard HEAD~1", expect: "ask", why: "discards working tree" },
     {
       cmd: "git -C . reset --hard HEAD~1",
@@ -665,7 +665,7 @@ describe("permissions-parity", () => {
     { cmd: "git stash drop", expect: "ask", why: "destroys stashed work" },
     { cmd: "git stash clear", expect: "ask", why: "destroys every stash" },
     { cmd: "git rebase -i HEAD~3", expect: "ask", why: "interactive history rewrite" },
-    { cmd: "gh repo delete o/r", expect: "ask", why: "destroys a repository" },
+    { cmd: "gh repo delete o/r", expect: "deny", why: "destroys a repository" },
     { cmd: "gh pr close 1", expect: "ask", why: "closes someone's PR" },
     { cmd: "gh release delete v1", expect: "ask", why: "destroys a release" },
     // Flag / word-order variants: same tier as the canonical spelling.
@@ -695,16 +695,16 @@ describe("permissions-parity", () => {
     },
     {
       cmd: "git -C ../x push --force-with-lease origin dev",
-      expect: "ask",
-      why: "lease-guarded push after a git option still asks",
+      expect: "deny",
+      why: "lease-guarded push after a git option is still refused",
     },
     { cmd: "git -C ../x push origin dev", expect: "ask", why: "plain push after a git option" },
     { cmd: "git push -u origin feature", expect: "ask", why: "upstream push, f in the branch" },
     { cmd: "git push -u origin fix -n", expect: "ask", why: "dry run, f in the branch" },
-    { cmd: "git push --force-with-lease", expect: "ask", why: "bare lease-guarded push" },
+    { cmd: "git push --force-with-lease", expect: "deny", why: "bare lease-guarded push" },
     {
       cmd: "git push origin feat --force-with-lease",
-      expect: "ask",
+      expect: "deny",
       why: "lease-guarded push, flag after args",
     },
     { cmd: "git reset -q --hard HEAD", expect: "ask", why: "--hard after another flag" },
@@ -724,14 +724,14 @@ describe("permissions-parity", () => {
     { cmd: "git rebase main -i", expect: "ask", why: "-i after the upstream" },
     { cmd: "git rebase main", expect: "allow", why: "non-interactive rebase" },
     { cmd: "git stash push -m wip", expect: "ask", why: "every stash form asks" },
-    { cmd: "git push --no-verify", expect: "ask", why: "skips pre-push hooks" },
-    { cmd: "git push origin dev --no-verify", expect: "ask", why: "skips pre-push hooks" },
-    { cmd: "git commit --no-verify -m x", expect: "ask", why: "skips commit hooks" },
-    { cmd: "git commit -n -m x", expect: "ask", why: "-n is commit's --no-verify" },
+    { cmd: "git push --no-verify", expect: "deny", why: "skips pre-push hooks" },
+    { cmd: "git push origin dev --no-verify", expect: "deny", why: "skips pre-push hooks" },
+    { cmd: "git commit --no-verify -m x", expect: "deny", why: "skips commit hooks" },
+    { cmd: "git commit -n -m x", expect: "deny", why: "-n is commit's --no-verify" },
     {
       cmd: "git push --force-with-lease --no-verify",
-      expect: "ask",
-      why: "a lease push asks, and --no-verify keeps it an ask",
+      expect: "deny",
+      why: "a lease push and --no-verify are each refused",
     },
     { cmd: "git commit -m x", expect: "allow", why: "ordinary commit" },
   ];
@@ -1015,9 +1015,9 @@ describe("permissions-parity", () => {
       expect(verdictsOnAllHosts("git push origin dev")).toEqual(allHosts("ask"));
     });
 
-    it("ASK on `git push --force-with-lease origin feat` (a lease push is still a push) — all five hosts", () => {
+    it("DENY on `git push --force-with-lease origin feat` (a lease push is a force push) — all five hosts", () => {
       expect(verdictsOnAllHosts("git push --force-with-lease origin feat")).toEqual(
-        allHosts("ask"),
+        allHosts("deny"),
       );
     });
 
@@ -1033,9 +1033,10 @@ describe("permissions-parity", () => {
       for (const cmd of denied) {
         expect({ cmd, v: verdictsOnAllHosts(cmd) }).toEqual({ cmd, v: allHosts("deny") });
       }
-      for (const cmd of ["git push origin dev", "git push --force-with-lease origin dev"]) {
-        expect({ cmd, v: verdictsOnAllHosts(cmd) }).toEqual({ cmd, v: allHosts("ask") });
-      }
+      expect(verdictsOnAllHosts("git push origin dev")).toEqual(allHosts("ask"));
+      expect(verdictsOnAllHosts("git push --force-with-lease origin dev")).toEqual(
+        allHosts("deny"),
+      );
     });
 
     it("Cursor and Antigravity ask on reset, stash and push in their own payload forms", () => {
@@ -1102,16 +1103,20 @@ describe("permissions-parity", () => {
     });
 
     it("the codex hook denies bkit tests jump chained after another ask-tier command", () => {
-      for (const cmd of [
-        "gh pr close 999999; bkit tests jump build-1",
-        "sudo -n true; bkit tests jump build-1",
-      ]) {
+      // Hosts that can ask keep asking for the compound command; a hard-deny part denies it.
+      const cursorAndAntigravity: Record<string, string> = {
+        "gh pr close 999999; bkit tests jump build-1": "ask",
+        "sudo -n true; bkit tests jump build-1": "deny",
+      };
+      for (const [cmd, expected] of Object.entries(cursorAndAntigravity)) {
         expect({ cmd, codex: codexVerdict(cmd) }).toEqual({ cmd, codex: "deny" });
-        // Hosts that can ask keep asking for the compound command.
-        expect({ cmd, cursor: cursorVerdict({ command: cmd }) }).toEqual({ cmd, cursor: "ask" });
+        expect({ cmd, cursor: cursorVerdict({ command: cmd }) }).toEqual({
+          cmd,
+          cursor: expected,
+        });
         expect({ cmd, antigravity: antigravityShellVerdict(cmd) }).toEqual({
           cmd,
-          antigravity: "ask",
+          antigravity: expected,
         });
       }
     });
@@ -1196,11 +1201,15 @@ describe("permissions-parity", () => {
     });
 
     it("Codex denies a private-key read combined with an ask-tier command", () => {
-      for (const cmd of ["sudo cat ~/.ssh/id_rsa", "cat ~/.ssh/id_rsa; gh pr close 1"]) {
+      // Cursor and Antigravity keep their ask; a hard-deny part denies it.
+      const cursorAndAntigravity: Record<string, string> = {
+        "sudo cat ~/.ssh/id_rsa": "deny",
+        "cat ~/.ssh/id_rsa; gh pr close 1": "ask",
+      };
+      for (const [cmd, expected] of Object.entries(cursorAndAntigravity)) {
         expect({ cmd, v: codexVerdict(cmd) }).toEqual({ cmd, v: "deny" });
-        // Cursor and Antigravity keep their ask.
-        expect({ cmd, v: cursorVerdict({ command: cmd }) }).toEqual({ cmd, v: "ask" });
-        expect({ cmd, v: antigravityShellVerdict(cmd) }).toEqual({ cmd, v: "ask" });
+        expect({ cmd, v: cursorVerdict({ command: cmd }) }).toEqual({ cmd, v: expected });
+        expect({ cmd, v: antigravityShellVerdict(cmd) }).toEqual({ cmd, v: expected });
       }
     });
 
diff --git a/.bkit/core/engine/install/modules/opencode.integration.test.ts b/.bkit/core/engine/install/modules/opencode.integration.test.ts
index 4ea172f06..e5c510323 100644
--- a/.bkit/core/engine/install/modules/opencode.integration.test.ts
+++ b/.bkit/core/engine/install/modules/opencode.integration.test.ts
@@ -490,10 +490,11 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
     expect(perm.task).toBe("allow");
     expect(typeof perm.bash).toBe("object");
     expect(perm.bash["git push --force*"]).toBe("deny");
-    expect(perm.bash["git push --force-with-lease*"]).toBe("ask");
+    expect(perm.bash["git push --force-with-lease*"]).toBe("deny");
     expect(perm.bash["rm -rf /*"]).toBe("deny");
     expect(perm.bash["chmod -R 777 /*"]).toBe("deny");
-    expect(perm.bash["sudo *"]).toBe("ask");
+    expect(perm.bash["sudo *"]).toBe("deny");
+    expect(perm.bash["gh repo delete*"]).toBe("deny");
     expect(perm.bash["curl *"]).toBe("ask");
     expect(perm.bash["wget *"]).toBe("ask");
     // Stack hosts (vercel/supabase/…) are NOT shipped — only tooling defaults +
@@ -519,7 +520,6 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
       "git stash drop*",
       "git stash clear*",
       "git rebase -i*",
-      "gh repo delete*",
       "gh pr close*",
       "gh release delete*",
     ]) {
@@ -548,7 +548,7 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
     force: "deny",
     forceShort: "deny",
     forceAfterArgs: "deny",
-    lease: "ask",
+    lease: "deny",
   };
 
   function pushVerdicts(table: Record<string, string>): typeof PUSH_VERDICTS {
@@ -561,7 +561,7 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
     } as typeof PUSH_VERDICTS;
   }
 
-  it("the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push", () => {
+  it("the rendered config ends on ask for a plain push, deny for a force push and deny for a lease push", () => {
     const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
     expect(pushVerdicts(parsed.permission.bash)).toEqual(PUSH_VERDICTS);
     const keys = Object.keys(parsed.permission.bash);
@@ -609,7 +609,7 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
       string,
       string
     >;
-    expect(bash["git push --force-with-lease*"]).toBe("ask");
+    expect(bash["git push --force-with-lease*"]).toBe("deny");
     expect(bash["my-own-tool*"]).toBe("ask");
     expect(pushVerdicts(bash)).toEqual(PUSH_VERDICTS);
     // The template's key order wins, keeping lease rows after "git push *--force*" and ahead
@@ -1007,7 +1007,7 @@ describe("reconcileOpencodeJson — retired permission.bash keys", () => {
     expect(merged.permission.bash["my-custom-tool *"]).toBe("ask");
     expect(merged.permission.bash["*"]).toBe("allow");
     expect(merged.permission.bash["curl *"]).toBe("ask");
-    expect(merged.permission.bash["git push --force-with-lease*"]).toBe("ask");
+    expect(merged.permission.bash["git push --force-with-lease*"]).toBe("deny");
   });
 });
 
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index 3898778e5..681bbfbd5 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -64,11 +64,9 @@ describe("shell-permissions", () => {
     const opencodeBash = perms.buildOpencodeShellPermissions();
     const bashKeys = Object.keys(opencodeBash);
     expect(opencodeBash["git push *--force*"]).toBe("deny");
-    expect(opencodeBash["git push --force-with-lease*"]).toBe("ask");
+    expect(opencodeBash["git push --force-with-lease*"]).toBe("deny");
+    expect(opencodeBash["git push --force-if-includes*"]).toBe("deny");
     expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);
-    expect(bashKeys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
-      bashKeys.indexOf("git push *--force*"),
-    );
 
     expect(perms.verifyShellPermissionParity()).toEqual([]);
     expect(
@@ -104,11 +102,9 @@ describe("shell-permissions — short-flag force push ordering", () => {
       "deny",
     );
     expect(evaluateOpencodeBash(opencodeBash, "git push origin feat --force-with-lease")).toBe(
-      "ask",
-    );
-    expect(bashKeys.indexOf("git push -f*")).toBeGreaterThan(
-      bashKeys.indexOf("git push * --force-with-lease*"),
+      "deny",
     );
+    expect(bashKeys).toContain("git push -f*");
     expect(perms.verifyShellPermissionParity()).toEqual([]);
   });
 });
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
index 6ca64cb15..1bd4ee5d2 100644
--- a/.bkit/core/engine/install/shell-permissions.ts
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -18,7 +18,54 @@ interface GitForcePushDenyRule {
   shortFlags: string[];
   clusterPrefixes: string[];
   refspecPrefix: string;
-  leaseFlag: string;
+  what: string;
+  fix: string;
+}
+
+interface GitNoVerifyDenyRule {
+  id: string;
+  kind: "git-no-verify";
+  longFlag: string;
+  commitSub: string;
+  commitShortFlag: string;
+  envAssign: string;
+  configKey: string;
+  what: string;
+  fix: string;
+}
+
+interface PrivDenyRule {
+  id: string;
+  kind: "priv";
+  programs: string[];
+  what: string;
+  fix: string;
+}
+
+interface ProgramOpsDenyRule {
+  id: string;
+  kind: "program-ops";
+  programs: string[];
+  operand: string;
+  what: string;
+  fix: string;
+}
+
+interface GhOpsDenyRule {
+  id: string;
+  kind: "gh-ops";
+  program: string;
+  subcommands: string[];
+  what: string;
+  fix: string;
+}
+
+interface WordsDenyRule {
+  id: string;
+  kind: "words";
+  heads: string[];
+  subwords: string[];
+  commands: string[];
   what: string;
   fix: string;
 }
@@ -47,17 +94,17 @@ interface ChmodRootDenyRule {
   fix: string;
 }
 
-type ShellDenyRule = GitForcePushDenyRule | RmRootDenyRule | ChmodRootDenyRule;
+type ShellDenyRule =
+  | GitForcePushDenyRule
+  | RmRootDenyRule
+  | ChmodRootDenyRule
+  | GitNoVerifyDenyRule
+  | PrivDenyRule
+  | ProgramOpsDenyRule
+  | GhOpsDenyRule
+  | WordsDenyRule;
 
 type ShellAskRule =
-  | {
-      id: string;
-      kind: "git-no-verify";
-      longFlag: string;
-      commitSub: string;
-      commitShortFlag: string;
-      what: string;
-    }
   | {
       id: string;
       kind: "git-sub";
@@ -98,11 +145,6 @@ type ShellAskRule =
       longFlag: string;
       what: string;
     }
-  | {
-      id: string;
-      kind: "priv";
-      programs: string[];
-    }
   | {
       id: string;
       kind: "program-ops";
@@ -132,7 +174,14 @@ interface LoadedHookRuntime {
     cmd: string,
     host: string,
     ctx: { cwd?: string; root?: string; dirs: string[] },
-  ) => { tier: string; what?: string; fix?: string; path?: string } | null;
+  ) => {
+    tier: string;
+    table?: string;
+    id?: string;
+    what?: string;
+    fix?: string;
+    path?: string;
+  } | null;
   hookContext: (payload: Record<string, unknown>) => {
     cwd?: string;
     root?: string;
@@ -191,11 +240,30 @@ function claudePatternsForDenyRule(rule: ShellDenyRule): string[] {
       ),
     ];
   }
+  if (rule.kind === "git-no-verify") {
+    return [
+      wrapClaudeBash(`git * ${rule.longFlag}`),
+      wrapClaudeBash(`git * ${rule.longFlag} *`),
+      wrapClaudeBash(`git ${rule.commitSub} -${rule.commitShortFlag}*`),
+      wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag}`),
+      wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag} *`),
+    ];
+  }
+  if (rule.kind === "priv") return rule.programs.map((p) => wrapClaudeBash(`${p}:*`));
+  if (rule.kind === "program-ops") {
+    return rule.programs.map((p) => wrapClaudeBash(`${p} ${rule.operand}:*`));
+  }
+  if (rule.kind === "gh-ops") {
+    return rule.subcommands.map((sub) => wrapClaudeBash(`${rule.program} ${sub}:*`));
+  }
+  if (rule.kind === "words") return rule.commands.map((cmd) => wrapClaudeBash(`${cmd}:*`));
   const out: string[] = [];
   const sub = rule.sub;
   for (const lf of rule.longFlags) {
     out.push(wrapClaudeBash(`git ${sub} ${lf}`));
     out.push(wrapClaudeBash(`git ${sub} ${lf} *`));
+    out.push(wrapClaudeBash(`git ${sub} ${lf}=*`));
+    out.push(wrapClaudeBash(`git ${sub} * ${lf}=*`));
   }
   for (const sf of rule.shortFlags) {
     out.push(wrapClaudeBash(`git ${sub} -${sf}`));
@@ -229,8 +297,6 @@ function claudePatternsForDenyRule(rule: ShellDenyRule): string[] {
 
 function claudePatternsForAskRule(rule: ShellAskRule): string[] {
   switch (rule.kind) {
-    case "priv":
-      return rule.programs.map((p) => wrapClaudeBash(`${p}:*`));
     case "program-ops":
       return rule.programs.map((p) => wrapClaudeBash(`${p} ${rule.operand}:*`));
     case "gh-ops":
@@ -242,14 +308,6 @@ function claudePatternsForAskRule(rule: ShellAskRule): string[] {
         ...rule.cliScripts.map((s) => wrapClaudeBash(`*${s} ${tail}*`)),
       ];
     }
-    case "git-no-verify":
-      return [
-        wrapClaudeBash(`git * ${rule.longFlag}`),
-        wrapClaudeBash(`git * ${rule.longFlag} *`),
-        wrapClaudeBash(`git ${rule.commitSub} -${rule.commitShortFlag}*`),
-        wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag}`),
-        wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag} *`),
-      ];
     case "git-sub": {
       if (rule.colonOnly) {
         return [wrapClaudeBash(`git ${rule.sub}:*`)];
@@ -303,9 +361,6 @@ export function buildClaudeShellPermissions(): { deny: string[]; ask: string[] }
 
 function appendOpencodeAskEntries(out: Record<string, ShellEffect>, rule: ShellAskRule): void {
   switch (rule.kind) {
-    case "priv":
-      for (const p of rule.programs) out[`${p} *`] = "ask";
-      return;
     case "program-ops":
       for (const p of rule.programs) out[`${p} ${rule.operand}*`] = "ask";
       return;
@@ -318,13 +373,6 @@ function appendOpencodeAskEntries(out: Record<string, ShellEffect>, rule: ShellA
       for (const s of rule.cliScripts) out[`*${s} ${tail}*`] = "ask";
       return;
     }
-    case "git-no-verify":
-      out[`git * ${rule.longFlag}`] = "ask";
-      out[`git * ${rule.longFlag} *`] = "ask";
-      out[`git ${rule.commitSub} -${rule.commitShortFlag}*`] = "ask";
-      out[`git ${rule.commitSub} * -${rule.commitShortFlag}`] = "ask";
-      out[`git ${rule.commitSub} * -${rule.commitShortFlag} *`] = "ask";
-      return;
     case "git-sub":
       out[`git ${rule.sub}*`] = "ask";
       if (rule.globalOpts) out[`git -* ${rule.sub}*`] = "ask";
@@ -356,6 +404,30 @@ function appendOpencodeAskEntries(out: Record<string, ShellEffect>, rule: ShellA
 }
 
 function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: ShellDenyRule): void {
+  if (rule.kind === "git-no-verify") {
+    out[`git * ${rule.longFlag}`] = "deny";
+    out[`git * ${rule.longFlag} *`] = "deny";
+    out[`git ${rule.commitSub} -${rule.commitShortFlag}*`] = "deny";
+    out[`git ${rule.commitSub} * -${rule.commitShortFlag}`] = "deny";
+    out[`git ${rule.commitSub} * -${rule.commitShortFlag} *`] = "deny";
+    return;
+  }
+  if (rule.kind === "priv") {
+    for (const p of rule.programs) out[`${p} *`] = "deny";
+    return;
+  }
+  if (rule.kind === "program-ops") {
+    for (const p of rule.programs) out[`${p} ${rule.operand}*`] = "deny";
+    return;
+  }
+  if (rule.kind === "gh-ops") {
+    for (const sub of rule.subcommands) out[`${rule.program} ${sub}*`] = "deny";
+    return;
+  }
+  if (rule.kind === "words") {
+    for (const cmd of rule.commands) out[`${cmd}*`] = "deny";
+    return;
+  }
   if (rule.kind === "chmod-root") {
     out[`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}*`] = "deny";
     return;
@@ -373,11 +445,6 @@ function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: Shell
     out[`git ${sub} ${lf}*`] = "deny";
     out[`git ${sub} *${lf}*`] = "deny";
   }
-  // OpenCode uses last-match-wins: lease-guarded pushes override the broad `*--force*`
-  // glob above, while exact `--force` / `-f` / `+refspec` globs below still deny combined
-  // force flags (`git push --force-with-lease --force` or `git push -fu ... --force-with-lease`).
-  out[`git ${sub} ${rule.leaseFlag}*`] = "ask";
-  out[`git ${sub} * ${rule.leaseFlag}*`] = "ask";
   for (const lf of rule.longFlags) {
     out[`git ${sub} ${lf}`] = "deny";
     out[`git ${sub} ${lf} *`] = "deny";
@@ -406,9 +473,7 @@ const OPENCODE_BASE_BASH_KEYS = new Set(["*", "curl *", "wget *"]);
 
 /**
  * Generate the full OpenCode `permission.bash` map in deterministic last-match-wins order:
- * base keys (`*`, `curl *`, `wget *`), then `ask` globs, then `deny` globs (with
- * `--force-with-lease*` ask overrides ordered right after `git push *--force*` and ahead of
- * exact `--force` / `-f` / `+refspec` deny globs).
+ * base keys (`*`, `curl *`, `wget *`), then `ask` globs, then `deny` globs.
  */
 export function buildOpencodeShellPermissions(
   base?: Record<string, ShellEffect>,
@@ -501,7 +566,7 @@ function sampleCommandForGlob(rawGlob: string): string {
   g = g.replace(/\b(push|reset|stash|clean|checkout|restore|rebase)\*/g, "$1");
   g = g.replace(/\*--hard\*/g, "--hard");
   g = g.replace(/\*--interactive\*/g, "--interactive");
-  g = g.replace(/\*--force\*/g, "--force");
+  g = g.replace(/\*(--force[a-z-]*)\*/g, "$1");
   g = g.replace(/-\*f\*/g, "-df");
   g = g.replace(/ \+\*$/g, " +main");
   g = g.replace(/ \* \. \*$/g, " -W . main");
@@ -539,18 +604,21 @@ const CANONICAL_REPRESENTATIVES: readonly { cmd: string; expect: ShellEffect }[]
   { cmd: "git push origin +dev", expect: "deny" },
   { cmd: "git -C ../x push --force", expect: "deny" },
   { cmd: "git push --force --no-verify", expect: "deny" },
-  { cmd: "git push --force-with-lease", expect: "ask" },
-  { cmd: "git push --force-with-lease origin feat", expect: "ask" },
-  { cmd: "git push origin feat --force-with-lease", expect: "ask" },
-  { cmd: "git -C ../x push --force-with-lease origin dev", expect: "ask" },
-  { cmd: "git push --force-with-lease --no-verify", expect: "ask" },
-  { cmd: "sudo rm x", expect: "ask" },
-  { cmd: "doas rm x", expect: "ask" },
+  { cmd: "git push --force-with-lease", expect: "deny" },
+  { cmd: "git push --force-with-lease origin feat", expect: "deny" },
+  { cmd: "git push origin feat --force-with-lease", expect: "deny" },
+  { cmd: "git -C ../x push --force-with-lease origin dev", expect: "deny" },
+  { cmd: "git push --force-with-lease --no-verify", expect: "deny" },
+  { cmd: "git push --force-if-includes origin feat", expect: "deny" },
+  { cmd: "sudo rm x", expect: "deny" },
+  { cmd: "doas rm x", expect: "deny" },
   { cmd: "brew install jq", expect: "ask" },
-  { cmd: "pnpm publish", expect: "ask" },
-  { cmd: "npm publish", expect: "ask" },
-  { cmd: "bun publish", expect: "ask" },
-  { cmd: "gh repo delete o/r", expect: "ask" },
+  { cmd: "pnpm publish", expect: "deny" },
+  { cmd: "npm publish", expect: "deny" },
+  { cmd: "bun publish", expect: "deny" },
+  { cmd: "gh repo delete o/r", expect: "deny" },
+  { cmd: "bkit manage end", expect: "deny" },
+  { cmd: "pnpm bkit:text:ceiling raise", expect: "deny" },
   { cmd: "gh pr close 1", expect: "ask" },
   { cmd: "gh release delete v1", expect: "ask" },
   { cmd: "bkit tests jump", expect: "ask" },
@@ -566,8 +634,8 @@ const CANONICAL_REPRESENTATIVES: readonly { cmd: string; expect: ShellEffect }[]
   { cmd: "git rebase -i HEAD~3", expect: "ask" },
   { cmd: "git rebase main", expect: "allow" },
   { cmd: "git filter-branch --tree-filter x", expect: "ask" },
-  { cmd: "git commit --no-verify -m x", expect: "ask" },
-  { cmd: "git commit -n -m x", expect: "ask" },
+  { cmd: "git commit --no-verify -m x", expect: "deny" },
+  { cmd: "git commit -n -m x", expect: "deny" },
   { cmd: "git commit -m x", expect: "allow" },
   { cmd: "git status", expect: "allow" },
 ];
@@ -589,7 +657,7 @@ export function verifyShellPermissionParity(opts?: { extraClaudeDeny?: string[]
   const classifyTier = (cmd: string): ShellEffect => {
     const v = classifyShell(cmd, "cursor", ctx);
     if (!v) return "allow";
-    if (v.tier === "deny") return "deny";
+    if (v.table === "hard" || v.tier === "deny") return "deny";
     if (v.tier === "ask") return "ask";
     return "allow";
   };
diff --git a/.bkit/core/engine/tools/instructions-sources.ts b/.bkit/core/engine/tools/instructions-sources.ts
index ecd83452b..67ca6bde7 100644
--- a/.bkit/core/engine/tools/instructions-sources.ts
+++ b/.bkit/core/engine/tools/instructions-sources.ts
@@ -309,8 +309,10 @@ export function syncRules(store: string, masters: RuleMasters): string {
 export const HOOK_SOURCES = [
   ".bkit/core/hooks/gateguard-engine.js",
   ".bkit/core/hooks/guardrails-advice.js",
+  ".bkit/core/hooks/guardrails-context.js",
   ".bkit/core/hooks/guardrails-deny.js",
   ".bkit/core/hooks/guardrails-read.js",
+  ".bkit/core/hooks/guardrails-retry.js",
   ".bkit/core/hooks/guardrails-shell.js",
   ".bkit/core/hooks/guardrails-tiers.js",
   ".bkit/core/hooks/readguard-engine.js",
diff --git a/.bkit/core/hooks/antigravity-hook.js b/.bkit/core/hooks/antigravity-hook.js
index cfc547136..f44ce0b63 100644
--- a/.bkit/core/hooks/antigravity-hook.js
+++ b/.bkit/core/hooks/antigravity-hook.js
@@ -277,12 +277,19 @@ function agScheduleGateRetryCleanup(p) {
 }
 
 /**
- * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
- * only when the call was denied with the advisory as the reason. An identical retry or an
- * unusable retry store returns the bare allow with `delivered` false, so the caller leaves
- * the advised targets unacknowledged.
+ * `adviseOnce` with its transport outcome: `{ decision, delivered, retried, storeError }`.
+ * `delivered` is true only when the call was denied with the advisory as the reason.
+ * `retried` is true only when an identical earlier call was held, so this call is its
+ * retry. An unusable retry store returns the bare allow with `storeError` true. Either
+ * allow has `delivered` false, so the caller leaves the advised targets unacknowledged.
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  const allowed = (retried, storeError) => ({
+    decision: { decision: "allow" },
+    delivered: false,
+    retried,
+    storeError,
+  });
   agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
   const file = agRetryFile(hook, sessionId);
   const lock = `${file}.lock`;
@@ -294,22 +301,22 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
   try {
     fs.mkdirSync(path.dirname(file), { recursive: true });
     lockIno = agAcquireLock(lock);
-    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
+    if (lockIno === null) return allowed(false, true);
     const state = readPendingDigests(file);
     if (!state.digests) {
       if (state.unlink) agRemoveOwnedRegular(file, state.ino);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(false, true);
     }
     const pending = state.digests;
     if (pending.includes(digest)) {
       const remaining = pending.filter((d) => d !== digest);
       if (remaining.length === 0) fs.rmSync(file, { force: true });
       else agWritePendingAtomic(file, remaining);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(true, false);
     }
     agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
   } catch {
-    return { decision: { decision: "allow" }, delivered: false };
+    return allowed(false, true);
   } finally {
     if (lockIno !== null) agReleaseLock(lock, lockIno);
   }
@@ -319,5 +326,7 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
       reason: `${advisory}${AG_RETRY_SUFFIX}`,
     },
     delivered: true,
+    retried: false,
+    storeError: false,
   };
 }
diff --git a/.bkit/core/hooks/guardrails-advice.js b/.bkit/core/hooks/guardrails-advice.js
index 977cb7870..c4bd410f1 100644
--- a/.bkit/core/hooks/guardrails-advice.js
+++ b/.bkit/core/hooks/guardrails-advice.js
@@ -48,7 +48,10 @@ function composeAdvice(v, host, budget, call = {}) {
       : "";
   switch (v.tier) {
     case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+      return {
+        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
+        selected: [],
+      };
     case "ask":
       return {
         text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
diff --git a/.bkit/core/hooks/guardrails-context.js b/.bkit/core/hooks/guardrails-context.js
new file mode 100644
index 000000000..d2a72a593
--- /dev/null
+++ b/.bkit/core/hooks/guardrails-context.js
@@ -0,0 +1,160 @@
+// --- Guard context: shared across all five guardrails hooks (bkit renders it from one
+// source). Tells a direct chat from a `/bkit-*` workflow or a bkit-manage run, and a feature
+// worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
+// open: an error leaves the call in a chat in a feature worktree.
+
+const GUARD_FID_RE = /^[0-9]+(?:-[a-z0-9]+)+$/;
+const GUARD_MONTH_RE = /^[0-9]{6}$/;
+const GUARD_LOCK_IDLE_MS = 1800 * 1000;
+const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
+
+/** The context a failed lookup yields. */
+function guardDefault(root) {
+  return { mode: "chat", location: "feature", fid: null, commonDir: null, root: root || null };
+}
+
+/** `{ commonDir, top }` of the repository at `cwd`, or null when git cannot say. */
+function guardGit(cwd) {
+  const env = { ...process.env };
+  for (const key of GUARD_GIT_ENV) delete env[key];
+  const run = require("node:child_process").spawnSync(
+    "git",
+    ["rev-parse", "--path-format=absolute", "--git-common-dir", "--show-toplevel"],
+    { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+  );
+  if (run.error || run.status !== 0) return null;
+  const [commonDir, top] = String(run.stdout).split("\n");
+  return commonDir && top ? { commonDir, top } : null;
+}
+
+/** Whether any manage run left an `active` marker, readable or not. */
+function guardManaged(commonDir) {
+  const dir = path.join(commonDir, "bkit-outbox", "manage");
+  let parents = [];
+  try {
+    parents = fs.readdirSync(dir);
+  } catch {
+    // no manage folder: no managed run
+    return false;
+  }
+  for (const parent of parents) {
+    try {
+      if (fs.lstatSync(path.join(dir, parent, "active"), { throwIfNoEntry: false })) return true;
+    } catch {
+      // a marker that cannot be inspected counts as a managed run
+      return true;
+    }
+  }
+  return false;
+}
+
+/** Whether the workflow named by a lock line is IN_PROGRESS and stepped within the idle limit. */
+function guardRunLive(mainRoot, month, fid, workflow) {
+  const rel = path.join("docs", "plans", month, "logs", fid, "status.jsonl");
+  const worktreeCopy = path.join(mainRoot, ".worktrees", fid, rel);
+  const file = fs.existsSync(worktreeCopy) ? worktreeCopy : path.join(mainRoot, rel);
+  let raw = "";
+  try {
+    raw = fs.readFileSync(file, "utf-8");
+  } catch {
+    // no status log: no evidence the holder is alive
+    return false;
+  }
+  let status = null;
+  let lastAt = null;
+  for (const line of raw.split("\n")) {
+    if (line.trim() === "") continue;
+    let row = null;
+    try {
+      row = JSON.parse(line);
+    } catch {
+      // a malformed log shows no run
+      return false;
+    }
+    if (!row || row.workflow !== workflow) continue;
+    if (row.type === "workflow-started") status = "IN_PROGRESS";
+    else if (row.type === "workflow-done" || row.type === "workflow-failed") status = "ended";
+    if (typeof row.at === "string") lastAt = row.at;
+  }
+  const idle = lastAt ? Date.now() - Date.parse(lastAt) : Infinity;
+  return status === "IN_PROGRESS" && idle < GUARD_LOCK_IDLE_MS;
+}
+
+/**
+ * Whether `fid` (or, when null, any feature without its own `.worktrees/{FID}` folder) holds a
+ * live workflow lock in the main checkout.
+ */
+function guardLockLive(mainRoot, fid) {
+  const plans = path.join(mainRoot, "docs", "plans");
+  let months = [];
+  try {
+    months = fs.readdirSync(plans).filter((m) => GUARD_MONTH_RE.test(m));
+  } catch {
+    // no plans folder: no lock
+    return false;
+  }
+  for (const month of months) {
+    const logs = path.join(plans, month, "logs");
+    let fids = [];
+    try {
+      fids = fid ? [fid] : fs.readdirSync(logs);
+    } catch {
+      // no logs folder in this month
+      continue;
+    }
+    for (const candidate of fids) {
+      // a feature running in its own worktree does not make the main checkout workflow context
+      if (!fid && fs.existsSync(path.join(mainRoot, ".worktrees", candidate))) continue;
+      try {
+        const line = fs.readFileSync(path.join(logs, candidate, ".lock"), "utf-8").trim();
+        const workflow = line.split(/\s+/)[1];
+        if (workflow && guardRunLive(mainRoot, month, candidate, workflow)) return true;
+      } catch {
+        // no lock for this feature
+      }
+    }
+  }
+  return false;
+}
+
+/**
+ * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
+ * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
+ * live; in the main checkout, any feature's) or `chat`. `location` is `main` or `feature`.
+ */
+function guardContext(ctx) {
+  const start = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  try {
+    const info = guardGit(start);
+    if (!info) return guardDefault(start);
+    const mainRoot = path.dirname(info.commonDir);
+    const isMain =
+      path.basename(info.commonDir) === ".git" &&
+      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const slug = path.basename(info.top);
+    const fid =
+      !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
+        ? slug
+        : null;
+    let mode = "chat";
+    if (guardManaged(info.commonDir)) mode = "managed";
+    else if (isMain ? guardLockLive(mainRoot, null) : fid && guardLockLive(mainRoot, fid)) {
+      mode = "workflow";
+    }
+    return {
+      mode,
+      location: isMain ? "main" : "feature",
+      fid,
+      commonDir: info.commonDir,
+      root: info.top,
+    };
+  } catch {
+    // the lookup failed: a chat in a feature worktree, the least restrictive context
+    return guardDefault(start);
+  }
+}
+
+/** `ctx` with its guard context under `guard`. */
+function withGuardContext(ctx) {
+  return { ...ctx, guard: guardContext(ctx) };
+}
diff --git a/.bkit/core/hooks/guardrails-deny.js b/.bkit/core/hooks/guardrails-deny.js
index 082c9dd27..c8e185da3 100644
--- a/.bkit/core/hooks/guardrails-deny.js
+++ b/.bkit/core/hooks/guardrails-deny.js
@@ -17,13 +17,64 @@ function shellDenyTable() {
       id: "force-push",
       kind: "git",
       sub: "push",
-      longFlags: ["--force"],
+      longFlags: ["--force", "--force-with-lease", "--force-if-includes"],
       shortFlags: ["f"],
       clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
       refspecPrefix: "+",
-      leaseFlag: "--force-with-lease",
       what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+      fix: "NEVER force-push (--force, --force-with-lease, --force-if-includes, -f or a +refspec). Use a normal push.",
+    },
+    {
+      id: "no-verify",
+      kind: "git-no-verify",
+      longFlag: "--no-verify",
+      commitSub: "commit",
+      commitShortFlag: "n",
+      envAssign: "HUSKY=0",
+      configKey: "core.hookspath",
+      what: "skipping git hooks",
+      fix: "NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports.",
+    },
+    {
+      id: "privileged",
+      kind: "priv",
+      programs: ["sudo", "doas"],
+      what: "privilege escalation",
+      fix: "NEVER run a command as root (sudo, doas). Ask the user to run the step.",
+    },
+    {
+      id: "package-publish",
+      kind: "program-ops",
+      programs: ["pnpm", "npm", "bun"],
+      operand: "publish",
+      what: "package publish",
+      fix: "NEVER publish a package from a run. Ask the user to publish it.",
+    },
+    {
+      id: "gh-repo-delete",
+      kind: "gh-ops",
+      program: "gh",
+      subcommands: ["repo delete"],
+      what: "gh repo delete",
+      fix: "NEVER delete a repository from a run.",
+    },
+    {
+      id: "text-ceiling-raise",
+      kind: "words",
+      heads: ["bkit:text:ceiling"],
+      subwords: ["raise"],
+      commands: ["pnpm bkit:text:ceiling raise"],
+      what: "raising the text ceiling",
+      fix: "NEVER raise the text ceiling. Cut words instead.",
+    },
+    {
+      id: "manage-end",
+      kind: "words",
+      heads: ["bkit", "cli.js", "cli.ts"],
+      subwords: ["manage", "end"],
+      commands: ["bkit manage end", "pnpm bkit manage end"],
+      what: "bkit manage end",
+      fix: "NEVER end a manage run from the shell. The owner ends it.",
     },
     {
       id: "root-delete",
@@ -134,7 +185,7 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
+/** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
   if (!g) return null;
@@ -144,12 +195,70 @@ function gitDenyRule(words) {
     const hasShort = rule.shortFlags.some((f) => g.short.has(f));
     const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
     if (hasLong || hasShort || hasRefspec) {
-      return { what: rule.what, fix: rule.fix };
+      return { id: rule.id, what: rule.what, fix: rule.fix };
     }
   }
   return null;
 }
 
+/** The values of git's global `-c key=value` and `--config-env=key=env` options before the subcommand. */
+function gitGlobalConfigs(words) {
+  const out = [];
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    if (words[i] === "-c" && i + 1 < words.length) out.push(words[i + 1]);
+    else if (words[i].startsWith("--config-env=")) out.push(words[i].slice("--config-env=".length));
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return out;
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
+function skipsGitHooks(rule, c, g) {
+  if (!g) return false;
+  if (g.long.has(rule.longFlag)) return true;
+  if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
+  if (c.prefix.includes(rule.envAssign)) return true;
+  const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
+  if (gitGlobalConfigs(c.words).some(isKey)) return true;
+  return g.sub === "config" && g.args.some(isKey);
+}
+
+/** Whether one of the first words runs a `head` of a `words` row followed by its `subwords`. */
+function runsWords(rule, words) {
+  for (let i = 0; i < Math.min(words.length, 4); i++) {
+    if (!rule.heads.includes(words[i].replace(/^.*\//, ""))) continue;
+    if (rule.subwords.every((sw, k) => words[i + 1 + k] === sw)) return true;
+  }
+  return false;
+}
+
+/**
+ * `{ id, what, fix }` when a parsed command matches a non-force-push, non-root row of
+ * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
+ * `bkit` admin commands), else null.
+ */
+function hardRule(c) {
+  const g = parseGit(c.words);
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+  for (const rule of SHELL_DENY_TABLE) {
+    let hit = false;
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    else if (rule.kind === "priv") {
+      hit = rule.programs.some(
+        (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
+      );
+    } else if (rule.kind === "program-ops") {
+      hit = rule.programs.includes(c.program) && ops[0] === rule.operand;
+    } else if (rule.kind === "gh-ops") {
+      hit =
+        c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`);
+    } else if (rule.kind === "words") hit = runsWords(rule, c.words);
+    if (hit) return { id: rule.id, what: rule.what, fix: rule.fix };
+  }
+  return null;
+}
+
 /**
  * A filesystem root an operand names: `/` (also `//`, `/.`), or `~`, `$HOME` or `${HOME}` bare
  * or followed by such slashes and dots, with an optional trailing `*`.
@@ -180,13 +289,15 @@ function optionsAndOperands(words) {
 /**
  * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
  * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
- * `{ what, fix }` for a blocked command, else null.
+ * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
+    const hard = hardRule(c);
+    if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
       // itself. A path below them (~/projects/x) is not matched.
@@ -199,7 +310,7 @@ function denyRule(cmds) {
         ) &&
         ops.some((o) => ROOT_OPERAND.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
       if (
         rule.kind === "chmod-root" &&
@@ -209,7 +320,7 @@ function denyRule(cmds) {
         worldWritable(ops[0] || "") &&
         ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
     }
   }
diff --git a/.bkit/core/hooks/guardrails-retry.js b/.bkit/core/hooks/guardrails-retry.js
new file mode 100644
index 000000000..97f763a3c
--- /dev/null
+++ b/.bkit/core/hooks/guardrails-retry.js
@@ -0,0 +1,101 @@
+// --- Guard retry log: shared across all five guardrails hooks (bkit renders it from one
+// source). Holds a refused command once through `adviseOnceDelivery` (`antigravity-hook.js`)
+// and logs each identical retry privately under the git common dir. Needs `fs` and `path`
+// from the host and `guardContext`'s result (`guardrails-context.js`). Never writes a
+// tracked file, and a failed write never blocks the retry.
+
+const RETRY_COMMAND_CHARS = 300;
+const RETRY_SECRET_NAME = /TOKEN|SECRET|KEY|PASSWORD|PASSWD|PWD|CREDENTIAL|AUTH/i;
+const RETRY_REDACTIONS = [
+  [/([a-z][a-z0-9+.-]*:\/\/)[^\s@]+@/gi, "$1[redacted]@"],
+  [/(Bearer\s+)[^\s'"]+/gi, "$1[redacted]"],
+  [/\b(?:gh[pousr]_|github_pat_)[A-Za-z0-9_]{20,}/g, "[redacted]"],
+  [/\bsk-[A-Za-z0-9_-]{16,}/g, "[redacted]"],
+  [/\b[0-9a-fA-F]{32,}\b/g, "[redacted]"],
+  [/\b[A-Za-z0-9_-]{40,}\b/g, "[redacted]"],
+];
+
+/** `command` with secrets replaced by `[redacted]`, cut to 300 characters. */
+function redactCommand(command) {
+  let out = String(command || "");
+  for (const [pattern, replacement] of RETRY_REDACTIONS) out = out.replace(pattern, replacement);
+  out = out.replace(/\b([A-Za-z_][A-Za-z0-9_]*)=("[^"]*"|'[^']*'|\S+)/g, (whole, name) =>
+    /^[A-Z][A-Z0-9_]*$/.test(name) || RETRY_SECRET_NAME.test(name) ? `${name}=[redacted]` : whole,
+  );
+  return Array.from(out).slice(0, RETRY_COMMAND_CHARS).join("");
+}
+
+/** Appends `line` to `file` in one write, creating its folder `0700` and the file `0600`. */
+function retryAppend(file, line) {
+  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
+  const flags =
+    fs.constants.O_WRONLY |
+    fs.constants.O_APPEND |
+    fs.constants.O_CREAT |
+    (fs.constants.O_NOFOLLOW ?? 0);
+  const fd = fs.openSync(file, flags, 0o600);
+  try {
+    fs.writeSync(fd, line);
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
+/** The manage run folders under `outbox` that hold an `active` marker. */
+function retryManagedDirs(outbox) {
+  const root = path.join(outbox, "manage");
+  let parents = [];
+  try {
+    parents = fs.readdirSync(root);
+  } catch {
+    // no manage folder: no run to tell
+    return [];
+  }
+  return parents
+    .map((parent) => path.join(root, parent))
+    .filter((dir) => fs.lstatSync(path.join(dir, "active"), { throwIfNoEntry: false }));
+}
+
+/**
+ * Logs one retry: a line in `<git-common>/bkit-outbox/guard/retries.jsonl`, and in each
+ * active manage run's `inbox.jsonl`. `entry` is `{ host, session, agent, cwd, fid, rule,
+ * command, hold? }`. Returns `{ logged: true }`, or `{ logged: false, problem }`.
+ */
+function logRetry(entry, guard) {
+  try {
+    if (!guard || !guard.commonDir) return { logged: false, problem: "no git common dir" };
+    const at = new Date().toISOString();
+    const command = redactCommand(entry.command);
+    const row = { at, ...entry, command };
+    const outbox = path.join(guard.commonDir, "bkit-outbox");
+    retryAppend(path.join(outbox, "guard", "retries.jsonl"), `${JSON.stringify(row)}\n`);
+    for (const dir of retryManagedDirs(outbox)) {
+      const inbox = {
+        at,
+        worker: entry.agent || entry.session,
+        fid: entry.fid,
+        line: `guard retry ${entry.rule}: ${command}`,
+      };
+      retryAppend(path.join(dir, "inbox.jsonl"), `${JSON.stringify(inbox)}\n`);
+    }
+    return { logged: true };
+  } catch (err) {
+    // the log is a record, never a gate: the retry runs without it
+    return { logged: false, problem: String((err && err.message) || err) };
+  }
+}
+
+/**
+ * Refuses a command once, then runs its identical retry and logs it. Returns
+ * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
+ * retry `allow` true, with a note in `reason` when the log write failed. An unusable
+ * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ */
+function holdOrRetry(hook, key, signature, text, entry, guard) {
+  const held = adviseOnceDelivery(hook, key, signature, text);
+  if (held.delivered) return { allow: false, reason: held.decision.reason };
+  const hold = held.retried ? "retried" : "store-error";
+  const logged = logRetry({ ...entry, hold }, guard);
+  if (logged.logged) return { allow: true, reason: "" };
+  return { allow: true, reason: `bkit guardrails: retry not logged (${logged.problem})` };
+}
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 6aed826d6..3e42792cb 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -11,14 +11,6 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`.
  */
 const SHELL_ASK_TABLE = [
-  {
-    id: "no-verify",
-    kind: "git-no-verify",
-    longFlag: "--no-verify",
-    commitSub: "commit",
-    commitShortFlag: "n",
-    what: "--no-verify (skips git hooks)",
-  },
   {
     id: "git-reset",
     kind: "git-sub",
@@ -86,11 +78,6 @@ const SHELL_ASK_TABLE = [
     colonOnly: true,
     what: "git filter-branch",
   },
-  {
-    id: "privileged",
-    kind: "priv",
-    programs: ["sudo", "doas"],
-  },
   {
     id: "brew-install",
     kind: "program-ops",
@@ -98,18 +85,11 @@ const SHELL_ASK_TABLE = [
     operand: "install",
     what: "brew install",
   },
-  {
-    id: "package-publish",
-    kind: "program-ops",
-    programs: ["pnpm", "npm", "bun"],
-    operand: "publish",
-    what: "package publish",
-  },
   {
     id: "gh-destructive",
     kind: "gh-ops",
     program: "gh",
-    subcommands: ["repo delete", "pr close", "release delete"],
+    subcommands: ["pr close", "release delete"],
   },
   {
     id: "tests-jump",
@@ -145,15 +125,6 @@ function testsJump(cmds) {
 /** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
 function gitAskRule(g) {
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "git-no-verify") {
-      if (
-        g.long.has(rule.longFlag) ||
-        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
-      ) {
-        return rule.what;
-      }
-      continue;
-    }
     if (rule.sub !== g.sub) continue;
     if (rule.kind === "git-sub") {
       return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
@@ -181,11 +152,7 @@ function gitAskRule(g) {
 function shellAskRule(c) {
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "priv") {
-      for (const priv of rule.programs) {
-        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
-      }
-    } else if (rule.kind === "program-ops") {
+    if (rule.kind === "program-ops") {
       if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
     } else if (rule.kind === "gh-ops" && c.program === rule.program) {
       const sub = `${ops[0] || ""} ${ops[1] || ""}`;
@@ -462,7 +429,8 @@ function privateKeyContentRead(cmds) {
 
 /**
  * The tier a trimmed command falls in, first match wins:
- *   `{ tier: "deny", what, fix }` — blocked on every host;
+ *   `{ tier: "deny", table: "hard", id, what, fix }` — blocked on every host, every call;
+ *   `{ tier: "deny", what, fix }` — blocked on this host only;
  *   `{ tier: "ask", what }`       — a destructive / privileged command;
  *   `{ tier: "secret", path }`    — a shell read of an env / secrets / private-key file;
  *   `{ tier: "fetch", edits? }`   — curl / wget to a host off the network allowlist, with the
@@ -478,7 +446,7 @@ function classifyShell(c, host, ctx) {
   const st = newEvidence(ctx);
   const cmds = shellCommands(c, st);
   const denied = denyRule(cmds);
-  if (denied) return { tier: "deny", ...denied };
+  if (denied) return { tier: "deny", table: "hard", ...denied };
   if (host === "codex" && testsJump(cmds)) {
     return {
       tier: "deny",
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 0c95eba06..2fb425670 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -3,3 +3,5 @@
 {"schema":3,"ts":1796251640865,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":1}
 {"schema":3,"ts":1796251703479,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":2,"lastConfirmed":1796251703479}
 {"schema":3,"ts":1796252161691,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":4,"lastConfirmed":1796252161691}
+{"schema":3,"ts":1796292167185,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":4,"lastConfirmed":1796292167185}
+{"schema":3,"ts":1796301396183,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":1}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 8f3eae42b..14aedfa6e 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1396,10 +1396,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - permission:
-  - partial: `ask-no-verify`
-- drift:
-  - permission `ask-no-verify`: `--no-verify` / `git commit -n` are `ask`, not `deny`; one human approval runs them
-    - kept: a separate issue adds a Claude `PreToolUse` guard that denies these only inside subagents or `/bkit-*` runs and keeps `ask` in the owner's own sessions
+  - partial: `deny-no-verify`
 
 ```text
 **Pre-push:** Before a push, let the pre-push hook run the full suite and the gates instead of running them by hand. **If** the hook is not installed → run them by hand. Fix a hook failure locally. NEVER push with `--no-verify`. **If** a failure cannot be fixed → document it and **STOP**.
@@ -9398,7 +9395,39 @@ Pre-edit gates see only the edit and write tools, so a shell edit gets past ever
 - rule: force-push (text line 1)
 
 ```text
-NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.
+NEVER force-push (--force, --force-with-lease, --force-if-includes, -f or a +refspec). Use a normal push.
+```
+
+### guardrails-hard-rows
+
+- hook: Guardrails
+- fires: Skipped git hooks, `sudo` / `doas`, package publish, `gh repo delete`, text ceiling raise, `bkit manage end` (hard-deny tier)
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-deny.js` `shellDenyTable`
+
+```text
+NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports.
+
+NEVER run a command as root (sudo, doas). Ask the user to run the step.
+
+NEVER publish a package from a run. Ask the user to publish it.
+
+NEVER delete a repository from a run.
+
+NEVER raise the text ceiling. Cut words instead.
+
+NEVER end a manage run from the shell. The owner ends it.
+```
+
+### guardrails-retry-not-logged
+
+- hook: Guardrails
+- fires: A refused command's identical retry whose private log write failed
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-retry.js` `holdOrRetry`
+
+```text
+bkit guardrails: retry not logged (${logged.problem})
 ```
 
 ### guardrails-root-delete
@@ -9431,7 +9460,7 @@ NEVER make the filesystem root world-writable.
 - source: `.bkit/core/hooks/guardrails-advice.js` `composeAdvice`
 
 ```text
-Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}
+Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}
 ```
 
 ### guardrails-ask
@@ -9604,20 +9633,38 @@ One `### {name}` section per pattern group: `- tier:`, `- rule:`, `- count:`, th
 
 - tier: deny
 - rule: destructive-git-prohibited, force-push
-- count: 27
+- count: 45
 
 ```text
 Bash(git push --force)
 Bash(git push --force *)
+Bash(git push --force=*)
+Bash(git push * --force=*)
+Bash(git push --force-with-lease)
+Bash(git push --force-with-lease *)
+Bash(git push --force-with-lease=*)
+Bash(git push * --force-with-lease=*)
+Bash(git push --force-if-includes)
+Bash(git push --force-if-includes *)
+Bash(git push --force-if-includes=*)
+Bash(git push * --force-if-includes=*)
 Bash(git push -f)
 Bash(git push -f *)
 Bash(git push -f*)
 Bash(git push * --force)
 Bash(git push * --force *)
+Bash(git push * --force-with-lease)
+Bash(git push * --force-with-lease *)
+Bash(git push * --force-if-includes)
+Bash(git push * --force-if-includes *)
 Bash(git push * -f*)
 Bash(git push * +*)
 Bash(git -* push* --force)
 Bash(git -* push* --force *)
+Bash(git -* push* --force-with-lease)
+Bash(git -* push* --force-with-lease *)
+Bash(git -* push* --force-if-includes)
+Bash(git -* push* --force-if-includes *)
 Bash(git -* push* -f*)
 Bash(git -* push* +*)
 Bash(git push* -uf*)
@@ -9636,6 +9683,61 @@ Bash(git push* -6f*)
 Bash(git -* push* -6f*)
 ```
 
+### deny-no-verify
+
+- tier: deny
+- rule: pre-push
+- count: 5
+
+```text
+Bash(git * --no-verify)
+Bash(git * --no-verify *)
+Bash(git commit -n*)
+Bash(git commit * -n)
+Bash(git commit * -n *)
+```
+
+### deny-privileged
+
+- tier: deny
+- count: 2
+
+```text
+Bash(sudo:*)
+Bash(doas:*)
+```
+
+### deny-publish
+
+- tier: deny
+- count: 3
+
+```text
+Bash(pnpm publish:*)
+Bash(npm publish:*)
+Bash(bun publish:*)
+```
+
+### deny-gh-repo-delete
+
+- tier: deny
+- count: 1
+
+```text
+Bash(gh repo delete:*)
+```
+
+### deny-bkit-admin
+
+- tier: deny
+- count: 3
+
+```text
+Bash(pnpm bkit:text:ceiling raise:*)
+Bash(bkit manage end:*)
+Bash(pnpm bkit manage end:*)
+```
+
 ### deny-root-delete
 
 - tier: deny
@@ -9718,31 +9820,6 @@ Bash(git rebase * -i *)
 Bash(git rebase *--interactive*)
 ```
 
-### ask-no-verify
-
-- tier: ask
-- rule: pre-push
-- count: 5
-
-```text
-Bash(git * --no-verify)
-Bash(git * --no-verify *)
-Bash(git commit -n*)
-Bash(git commit * -n)
-Bash(git commit * -n *)
-```
-
-### ask-publish
-
-- tier: ask
-- count: 3
-
-```text
-Bash(pnpm publish:*)
-Bash(npm publish:*)
-Bash(bun publish:*)
-```
-
 ### ask-tests-jump
 
 - tier: ask
@@ -9757,22 +9834,19 @@ Bash(*cli.ts tests jump*)
 ### ask-gh-destructive
 
 - tier: ask
-- count: 3
+- count: 2
 
 ```text
-Bash(gh repo delete:*)
 Bash(gh pr close:*)
 Bash(gh release delete:*)
 ```
 
-### ask-privileged
+### ask-brew-install
 
 - tier: ask
-- count: 3
+- count: 1
 
 ```text
-Bash(sudo:*)
-Bash(doas:*)
 Bash(brew install:*)
 ```
 
@@ -9841,11 +9915,6 @@ WebSearch
     "*": "allow",
     "curl *": "ask",
     "wget *": "ask",
-    "git * --no-verify": "ask",
-    "git * --no-verify *": "ask",
-    "git commit -n*": "ask",
-    "git commit * -n": "ask",
-    "git commit * -n *": "ask",
     "git reset*": "ask",
     "git -* reset*": "ask",
     "git reset --hard*": "ask",
@@ -9871,13 +9940,7 @@ WebSearch
     "git rebase * -i *": "ask",
     "git rebase *--interactive*": "ask",
     "git filter-branch*": "ask",
-    "sudo *": "ask",
-    "doas *": "ask",
     "brew install*": "ask",
-    "pnpm publish*": "ask",
-    "npm publish*": "ask",
-    "bun publish*": "ask",
-    "gh repo delete*": "ask",
     "gh pr close*": "ask",
     "gh release delete*": "ask",
     "*bkit*tests jump*": "ask",
@@ -9885,14 +9948,28 @@ WebSearch
     "*cli.ts tests jump*": "ask",
     "git push --force*": "deny",
     "git push *--force*": "deny",
-    "git push --force-with-lease*": "ask",
-    "git push * --force-with-lease*": "ask",
+    "git push --force-with-lease*": "deny",
+    "git push *--force-with-lease*": "deny",
+    "git push --force-if-includes*": "deny",
+    "git push *--force-if-includes*": "deny",
     "git push --force": "deny",
     "git push --force *": "deny",
     "git push * --force": "deny",
     "git push * --force *": "deny",
     "git -* push* --force": "deny",
     "git -* push* --force *": "deny",
+    "git push --force-with-lease": "deny",
+    "git push --force-with-lease *": "deny",
+    "git push * --force-with-lease": "deny",
+    "git push * --force-with-lease *": "deny",
+    "git -* push* --force-with-lease": "deny",
+    "git -* push* --force-with-lease *": "deny",
+    "git push --force-if-includes": "deny",
+    "git push --force-if-includes *": "deny",
+    "git push * --force-if-includes": "deny",
+    "git push * --force-if-includes *": "deny",
+    "git -* push* --force-if-includes": "deny",
+    "git -* push* --force-if-includes *": "deny",
     "git push -f*": "deny",
     "git push -f *": "deny",
     "git push * -f*": "deny",
@@ -9913,6 +9990,20 @@ WebSearch
     "git -* push* -4f*": "deny",
     "git push* -6f*": "deny",
     "git -* push* -6f*": "deny",
+    "git * --no-verify": "deny",
+    "git * --no-verify *": "deny",
+    "git commit -n*": "deny",
+    "git commit * -n": "deny",
+    "git commit * -n *": "deny",
+    "sudo *": "deny",
+    "doas *": "deny",
+    "pnpm publish*": "deny",
+    "npm publish*": "deny",
+    "bun publish*": "deny",
+    "gh repo delete*": "deny",
+    "pnpm bkit:text:ceiling raise*": "deny",
+    "bkit manage end*": "deny",
+    "pnpm bkit manage end*": "deny",
     "rm -rf /*": "deny",
     "rm -rf ~": "deny",
     "rm -rf ~/*": "deny",
diff --git a/.bkit/version b/.bkit/version
index aef45634f..5f660c4ad 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.2.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "8510a8b1471757b1bdd5f1d58570db19cccb1a0b9b096ae2de27971c2edc71a1",
+    ".claude/settings.json": "d5c31e00bca5cfe02fb4d8a03dd9632268374ce4649a662a8864cb48eb8b5cb7",
     "AGENTS.md": "83bf04d6f604e3ffad44a677961b4bc62c11213c9ab3413330131a413ea01a74",
     "CLAUDE.md": "f10a4f2eef97c6db12ea336a14a062a4089f97d042d5a007259c7738e0883e8e",
     ".gitattributes": "3fdc7d0fc2655afc90d395cf52cda7f99f211b991184dfafaecd84d93c5da336",
@@ -10,7 +10,7 @@
     ".gitignore": "2a7c4b102d37db5adcd723327c84f03484965b4af2f87c20f7a96f1810b0d3e1",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
-    ".opencode/opencode.json": "f74743e1e44b58779f14d757b68a4a06f2a127302770ac79d0e0feff1ada7e64",
+    ".opencode/opencode.json": "1d96a682d180d763a6e5b5b02a814a953d4b65e47a72af184ea60a4329d3cf9f",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
     ".claude/commands/bkit-build.md": "468905d4b918889f1e0bbcfda19022952d6ce223f8ca0ac51eb591b6f365eb2e",
     ".claude/commands/bkit-debug.md": "eac76c654393ae0f9ced5780cb99bb938713aaf61e03c4b23e75edf1db15edf4",
@@ -214,15 +214,15 @@
     ".bkit/workflows.md": "c4128b0d10fe36fedcda30421fbad7681ea0675f6c2e964f85ec64c20154e7a9",
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "fbb73972bc3bc51a9306f34cf09e7564570724e20a0be206730d3df9e2a31254",
-    ".claude/hooks/bkit-guardrails.cjs": "ffe68412751ba64c6caf230480a79a3034af7947b5ed34661062ce6229d2cc31",
+    ".claude/hooks/bkit-gateguard.cjs": "aeae84673357c9d596963b3920dd6155203693ea96dae31340aab6492d3a1d8f",
+    ".claude/hooks/bkit-guardrails.cjs": "1866b5054791b6357c6ef9f59227ffc963ca878ced82088cc16320ecc54e698c",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
-    ".codex/hooks/bkit-gateguard.cjs": "b9a8c9f4a267e25cbdec0d788a9cb8f1e72a9f0ef69bcac5de2c93ae052d62ec",
-    ".codex/hooks/bkit-guardrails.cjs": "2b12aec585c23731c1b5d3b6484b4017f1824bd8ba1e19c1cf609e38195ed133",
-    ".cursor/hooks/bkit-gateguard.cjs": "ec5ce733cf258dd9bad9bec2d4cbd3695fc9ae0dfb381d852272182412ac6bc7",
-    ".cursor/hooks/bkit-guardrails.cjs": "4532bf5f76e7846a1f235fe4125083dbf029541c9b44f192cee68e81babc7aec",
+    ".codex/hooks/bkit-gateguard.cjs": "b50752898b05323a8cef66601871c200b47157648860af622284093e6180fffa",
+    ".codex/hooks/bkit-guardrails.cjs": "402872e5a27d7a1e26e9c8ffd3bc81ad4ea61c8101801637ee0e11ba9df72b89",
+    ".cursor/hooks/bkit-gateguard.cjs": "3a7e894b8e5b77bf4d0e675fd38cecf6244fb2008d09ce8fd76d423a284466ba",
+    ".cursor/hooks/bkit-guardrails.cjs": "f1fb4710b1b5241e938945ab2077a362377ecb1c057aad7c3ba70a691f5fc995",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
-    ".opencode/plugin/bkit-gateguard.js": "879cc7680fd480f140d180c9152fd3bc283c901538aa9b8fe7a86d130fdb7129",
+    ".opencode/plugin/bkit-gateguard.js": "d994a12e69aa0eee39c990078030f272cc5db55751dc36e621de5845ad8105e3",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
     ".claude/hooks/bkit-readguard.cjs": "badd413e5bae391018c685d364b759e615d8f2af59943ab031fffbffb4fc7e2a",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "c4a0b50f983105a6302fb9f9b75a7f69ae7c0654ee5775bf602dc596cfecc3b0",
     ".opencode/agents/bkit-build-plan-tasks.md": "7153cbef655b83c233f24f68980fdd51ec714dd5efe78c721a9f82a1b2f61a1e",
     ".codex/agents/bkit-build-plan-tasks.toml": "398143966eb76e73c23f1a274d0383733a197c60b9162bd142490a5041b67971",
-    ".opencode/plugin/bkit-guardrails.js": "ac3dee5925ce03cb2f53a2f1ecd43bed4d7124b0dec99ff13ca3cced8bdf965f"
+    ".opencode/plugin/bkit-guardrails.js": "5c1758ade2729b4003cc345588a27de1e59f220597b59823da35812059014bd5"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 0c2de7d89..4ccb914b9 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -100,7 +100,10 @@ function composeAdvice(v, host, budget, call = {}) {
       : "";
   switch (v.tier) {
     case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+      return {
+        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
+        selected: [],
+      };
     case "ask":
       return {
         text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index cc40291b7..e5a5050d9 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -90,7 +90,10 @@ function composeAdvice(v, host, budget, call = {}) {
       : "";
   switch (v.tier) {
     case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+      return {
+        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
+        selected: [],
+      };
     case "ask":
       return {
         text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
@@ -2036,13 +2039,64 @@ function shellDenyTable() {
       id: "force-push",
       kind: "git",
       sub: "push",
-      longFlags: ["--force"],
+      longFlags: ["--force", "--force-with-lease", "--force-if-includes"],
       shortFlags: ["f"],
       clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
       refspecPrefix: "+",
-      leaseFlag: "--force-with-lease",
       what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+      fix: "NEVER force-push (--force, --force-with-lease, --force-if-includes, -f or a +refspec). Use a normal push.",
+    },
+    {
+      id: "no-verify",
+      kind: "git-no-verify",
+      longFlag: "--no-verify",
+      commitSub: "commit",
+      commitShortFlag: "n",
+      envAssign: "HUSKY=0",
+      configKey: "core.hookspath",
+      what: "skipping git hooks",
+      fix: "NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports.",
+    },
+    {
+      id: "privileged",
+      kind: "priv",
+      programs: ["sudo", "doas"],
+      what: "privilege escalation",
+      fix: "NEVER run a command as root (sudo, doas). Ask the user to run the step.",
+    },
+    {
+      id: "package-publish",
+      kind: "program-ops",
+      programs: ["pnpm", "npm", "bun"],
+      operand: "publish",
+      what: "package publish",
+      fix: "NEVER publish a package from a run. Ask the user to publish it.",
+    },
+    {
+      id: "gh-repo-delete",
+      kind: "gh-ops",
+      program: "gh",
+      subcommands: ["repo delete"],
+      what: "gh repo delete",
+      fix: "NEVER delete a repository from a run.",
+    },
+    {
+      id: "text-ceiling-raise",
+      kind: "words",
+      heads: ["bkit:text:ceiling"],
+      subwords: ["raise"],
+      commands: ["pnpm bkit:text:ceiling raise"],
+      what: "raising the text ceiling",
+      fix: "NEVER raise the text ceiling. Cut words instead.",
+    },
+    {
+      id: "manage-end",
+      kind: "words",
+      heads: ["bkit", "cli.js", "cli.ts"],
+      subwords: ["manage", "end"],
+      commands: ["bkit manage end", "pnpm bkit manage end"],
+      what: "bkit manage end",
+      fix: "NEVER end a manage run from the shell. The owner ends it.",
     },
     {
       id: "root-delete",
@@ -2153,7 +2207,7 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
+/** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
   if (!g) return null;
@@ -2163,12 +2217,70 @@ function gitDenyRule(words) {
     const hasShort = rule.shortFlags.some((f) => g.short.has(f));
     const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
     if (hasLong || hasShort || hasRefspec) {
-      return { what: rule.what, fix: rule.fix };
+      return { id: rule.id, what: rule.what, fix: rule.fix };
     }
   }
   return null;
 }
 
+/** The values of git's global `-c key=value` and `--config-env=key=env` options before the subcommand. */
+function gitGlobalConfigs(words) {
+  const out = [];
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    if (words[i] === "-c" && i + 1 < words.length) out.push(words[i + 1]);
+    else if (words[i].startsWith("--config-env=")) out.push(words[i].slice("--config-env=".length));
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return out;
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
+function skipsGitHooks(rule, c, g) {
+  if (!g) return false;
+  if (g.long.has(rule.longFlag)) return true;
+  if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
+  if (c.prefix.includes(rule.envAssign)) return true;
+  const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
+  if (gitGlobalConfigs(c.words).some(isKey)) return true;
+  return g.sub === "config" && g.args.some(isKey);
+}
+
+/** Whether one of the first words runs a `head` of a `words` row followed by its `subwords`. */
+function runsWords(rule, words) {
+  for (let i = 0; i < Math.min(words.length, 4); i++) {
+    if (!rule.heads.includes(words[i].replace(/^.*\//, ""))) continue;
+    if (rule.subwords.every((sw, k) => words[i + 1 + k] === sw)) return true;
+  }
+  return false;
+}
+
+/**
+ * `{ id, what, fix }` when a parsed command matches a non-force-push, non-root row of
+ * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
+ * `bkit` admin commands), else null.
+ */
+function hardRule(c) {
+  const g = parseGit(c.words);
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+  for (const rule of SHELL_DENY_TABLE) {
+    let hit = false;
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    else if (rule.kind === "priv") {
+      hit = rule.programs.some(
+        (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
+      );
+    } else if (rule.kind === "program-ops") {
+      hit = rule.programs.includes(c.program) && ops[0] === rule.operand;
+    } else if (rule.kind === "gh-ops") {
+      hit =
+        c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`);
+    } else if (rule.kind === "words") hit = runsWords(rule, c.words);
+    if (hit) return { id: rule.id, what: rule.what, fix: rule.fix };
+  }
+  return null;
+}
+
 /**
  * A filesystem root an operand names: `/` (also `//`, `/.`), or `~`, `$HOME` or `${HOME}` bare
  * or followed by such slashes and dots, with an optional trailing `*`.
@@ -2199,13 +2311,15 @@ function optionsAndOperands(words) {
 /**
  * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
  * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
- * `{ what, fix }` for a blocked command, else null.
+ * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
+    const hard = hardRule(c);
+    if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
       // itself. A path below them (~/projects/x) is not matched.
@@ -2218,7 +2332,7 @@ function denyRule(cmds) {
         ) &&
         ops.some((o) => ROOT_OPERAND.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
       if (
         rule.kind === "chmod-root" &&
@@ -2228,7 +2342,7 @@ function denyRule(cmds) {
         worldWritable(ops[0] || "") &&
         ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
     }
   }
@@ -2248,14 +2362,6 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`.
  */
 const SHELL_ASK_TABLE = [
-  {
-    id: "no-verify",
-    kind: "git-no-verify",
-    longFlag: "--no-verify",
-    commitSub: "commit",
-    commitShortFlag: "n",
-    what: "--no-verify (skips git hooks)",
-  },
   {
     id: "git-reset",
     kind: "git-sub",
@@ -2323,11 +2429,6 @@ const SHELL_ASK_TABLE = [
     colonOnly: true,
     what: "git filter-branch",
   },
-  {
-    id: "privileged",
-    kind: "priv",
-    programs: ["sudo", "doas"],
-  },
   {
     id: "brew-install",
     kind: "program-ops",
@@ -2335,18 +2436,11 @@ const SHELL_ASK_TABLE = [
     operand: "install",
     what: "brew install",
   },
-  {
-    id: "package-publish",
-    kind: "program-ops",
-    programs: ["pnpm", "npm", "bun"],
-    operand: "publish",
-    what: "package publish",
-  },
   {
     id: "gh-destructive",
     kind: "gh-ops",
     program: "gh",
-    subcommands: ["repo delete", "pr close", "release delete"],
+    subcommands: ["pr close", "release delete"],
   },
   {
     id: "tests-jump",
@@ -2382,15 +2476,6 @@ function testsJump(cmds) {
 /** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
 function gitAskRule(g) {
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "git-no-verify") {
-      if (
-        g.long.has(rule.longFlag) ||
-        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
-      ) {
-        return rule.what;
-      }
-      continue;
-    }
     if (rule.sub !== g.sub) continue;
     if (rule.kind === "git-sub") {
       return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
@@ -2418,11 +2503,7 @@ function gitAskRule(g) {
 function shellAskRule(c) {
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "priv") {
-      for (const priv of rule.programs) {
-        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
-      }
-    } else if (rule.kind === "program-ops") {
+    if (rule.kind === "program-ops") {
       if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
     } else if (rule.kind === "gh-ops" && c.program === rule.program) {
       const sub = `${ops[0] || ""} ${ops[1] || ""}`;
@@ -2699,7 +2780,8 @@ function privateKeyContentRead(cmds) {
 
 /**
  * The tier a trimmed command falls in, first match wins:
- *   `{ tier: "deny", what, fix }` — blocked on every host;
+ *   `{ tier: "deny", table: "hard", id, what, fix }` — blocked on every host, every call;
+ *   `{ tier: "deny", what, fix }` — blocked on this host only;
  *   `{ tier: "ask", what }`       — a destructive / privileged command;
  *   `{ tier: "secret", path }`    — a shell read of an env / secrets / private-key file;
  *   `{ tier: "fetch", edits? }`   — curl / wget to a host off the network allowlist, with the
@@ -2715,7 +2797,7 @@ function classifyShell(c, host, ctx) {
   const st = newEvidence(ctx);
   const cmds = shellCommands(c, st);
   const denied = denyRule(cmds);
-  if (denied) return { tier: "deny", ...denied };
+  if (denied) return { tier: "deny", table: "hard", ...denied };
   if (host === "codex" && testsJump(cmds)) {
     return {
       tier: "deny",
diff --git a/.claude/settings.json b/.claude/settings.json
index 81d4d3bcb..b31c897a5 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -182,15 +182,33 @@
     "deny": [
       "Bash(git push --force)",
       "Bash(git push --force *)",
+      "Bash(git push --force=*)",
+      "Bash(git push * --force=*)",
+      "Bash(git push --force-with-lease)",
+      "Bash(git push --force-with-lease *)",
+      "Bash(git push --force-with-lease=*)",
+      "Bash(git push * --force-with-lease=*)",
+      "Bash(git push --force-if-includes)",
+      "Bash(git push --force-if-includes *)",
+      "Bash(git push --force-if-includes=*)",
+      "Bash(git push * --force-if-includes=*)",
       "Bash(git push -f)",
       "Bash(git push -f *)",
       "Bash(git push -f*)",
       "Bash(git push * --force)",
       "Bash(git push * --force *)",
+      "Bash(git push * --force-with-lease)",
+      "Bash(git push * --force-with-lease *)",
+      "Bash(git push * --force-if-includes)",
+      "Bash(git push * --force-if-includes *)",
       "Bash(git push * -f*)",
       "Bash(git push * +*)",
       "Bash(git -* push* --force)",
       "Bash(git -* push* --force *)",
+      "Bash(git -* push* --force-with-lease)",
+      "Bash(git -* push* --force-with-lease *)",
+      "Bash(git -* push* --force-if-includes)",
+      "Bash(git -* push* --force-if-includes *)",
       "Bash(git -* push* -f*)",
       "Bash(git -* push* +*)",
       "Bash(git push* -uf*)",
@@ -207,6 +225,20 @@
       "Bash(git -* push* -4f*)",
       "Bash(git push* -6f*)",
       "Bash(git -* push* -6f*)",
+      "Bash(git * --no-verify)",
+      "Bash(git * --no-verify *)",
+      "Bash(git commit -n*)",
+      "Bash(git commit * -n)",
+      "Bash(git commit * -n *)",
+      "Bash(sudo:*)",
+      "Bash(doas:*)",
+      "Bash(pnpm publish:*)",
+      "Bash(npm publish:*)",
+      "Bash(bun publish:*)",
+      "Bash(gh repo delete:*)",
+      "Bash(pnpm bkit:text:ceiling raise:*)",
+      "Bash(bkit manage end:*)",
+      "Bash(pnpm bkit manage end:*)",
       "Bash(rm -rf /*)",
       "Bash(rm -rf ~)",
       "Bash(rm -rf ~/*)",
@@ -227,11 +259,6 @@
       "Read(./**/id_rsa)"
     ],
     "ask": [
-      "Bash(git * --no-verify)",
-      "Bash(git * --no-verify *)",
-      "Bash(git commit -n*)",
-      "Bash(git commit * -n)",
-      "Bash(git commit * -n *)",
       "Bash(git reset:*)",
       "Bash(git reset *)",
       "Bash(git -* reset)",
@@ -263,13 +290,7 @@
       "Bash(git rebase * -i *)",
       "Bash(git rebase *--interactive*)",
       "Bash(git filter-branch:*)",
-      "Bash(sudo:*)",
-      "Bash(doas:*)",
       "Bash(brew install:*)",
-      "Bash(pnpm publish:*)",
-      "Bash(npm publish:*)",
-      "Bash(bun publish:*)",
-      "Bash(gh repo delete:*)",
       "Bash(gh pr close:*)",
       "Bash(gh release delete:*)",
       "Bash(*bkit*tests jump*)",
@@ -279,7 +300,18 @@
       "Read(./.env.*)",
       "Read(./**/.env)",
       "Read(./**/.env.*)",
-      "Read(./.bkit/.env)"
+      "Read(./.bkit/.env)",
+      "Bash(git * --no-verify)",
+      "Bash(git * --no-verify *)",
+      "Bash(git commit -n*)",
+      "Bash(git commit * -n)",
+      "Bash(git commit * -n *)",
+      "Bash(sudo:*)",
+      "Bash(doas:*)",
+      "Bash(pnpm publish:*)",
+      "Bash(npm publish:*)",
+      "Bash(bun publish:*)",
+      "Bash(gh repo delete:*)"
     ],
     "defaultMode": "acceptEdits"
   },
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index dc13089b4..f81b83ffe 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -114,7 +114,10 @@ function composeAdvice(v, host, budget, call = {}) {
       : "";
   switch (v.tier) {
     case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+      return {
+        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
+        selected: [],
+      };
     case "ask":
       return {
         text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 8421b1128..8b976ddce 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -91,7 +91,10 @@ function composeAdvice(v, host, budget, call = {}) {
       : "";
   switch (v.tier) {
     case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+      return {
+        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
+        selected: [],
+      };
     case "ask":
       return {
         text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
@@ -2037,13 +2040,64 @@ function shellDenyTable() {
       id: "force-push",
       kind: "git",
       sub: "push",
-      longFlags: ["--force"],
+      longFlags: ["--force", "--force-with-lease", "--force-if-includes"],
       shortFlags: ["f"],
       clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
       refspecPrefix: "+",
-      leaseFlag: "--force-with-lease",
       what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+      fix: "NEVER force-push (--force, --force-with-lease, --force-if-includes, -f or a +refspec). Use a normal push.",
+    },
+    {
+      id: "no-verify",
+      kind: "git-no-verify",
+      longFlag: "--no-verify",
+      commitSub: "commit",
+      commitShortFlag: "n",
+      envAssign: "HUSKY=0",
+      configKey: "core.hookspath",
+      what: "skipping git hooks",
+      fix: "NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports.",
+    },
+    {
+      id: "privileged",
+      kind: "priv",
+      programs: ["sudo", "doas"],
+      what: "privilege escalation",
+      fix: "NEVER run a command as root (sudo, doas). Ask the user to run the step.",
+    },
+    {
+      id: "package-publish",
+      kind: "program-ops",
+      programs: ["pnpm", "npm", "bun"],
+      operand: "publish",
+      what: "package publish",
+      fix: "NEVER publish a package from a run. Ask the user to publish it.",
+    },
+    {
+      id: "gh-repo-delete",
+      kind: "gh-ops",
+      program: "gh",
+      subcommands: ["repo delete"],
+      what: "gh repo delete",
+      fix: "NEVER delete a repository from a run.",
+    },
+    {
+      id: "text-ceiling-raise",
+      kind: "words",
+      heads: ["bkit:text:ceiling"],
+      subwords: ["raise"],
+      commands: ["pnpm bkit:text:ceiling raise"],
+      what: "raising the text ceiling",
+      fix: "NEVER raise the text ceiling. Cut words instead.",
+    },
+    {
+      id: "manage-end",
+      kind: "words",
+      heads: ["bkit", "cli.js", "cli.ts"],
+      subwords: ["manage", "end"],
+      commands: ["bkit manage end", "pnpm bkit manage end"],
+      what: "bkit manage end",
+      fix: "NEVER end a manage run from the shell. The owner ends it.",
     },
     {
       id: "root-delete",
@@ -2154,7 +2208,7 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
+/** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
   if (!g) return null;
@@ -2164,12 +2218,70 @@ function gitDenyRule(words) {
     const hasShort = rule.shortFlags.some((f) => g.short.has(f));
     const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
     if (hasLong || hasShort || hasRefspec) {
-      return { what: rule.what, fix: rule.fix };
+      return { id: rule.id, what: rule.what, fix: rule.fix };
     }
   }
   return null;
 }
 
+/** The values of git's global `-c key=value` and `--config-env=key=env` options before the subcommand. */
+function gitGlobalConfigs(words) {
+  const out = [];
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    if (words[i] === "-c" && i + 1 < words.length) out.push(words[i + 1]);
+    else if (words[i].startsWith("--config-env=")) out.push(words[i].slice("--config-env=".length));
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return out;
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
+function skipsGitHooks(rule, c, g) {
+  if (!g) return false;
+  if (g.long.has(rule.longFlag)) return true;
+  if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
+  if (c.prefix.includes(rule.envAssign)) return true;
+  const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
+  if (gitGlobalConfigs(c.words).some(isKey)) return true;
+  return g.sub === "config" && g.args.some(isKey);
+}
+
+/** Whether one of the first words runs a `head` of a `words` row followed by its `subwords`. */
+function runsWords(rule, words) {
+  for (let i = 0; i < Math.min(words.length, 4); i++) {
+    if (!rule.heads.includes(words[i].replace(/^.*\//, ""))) continue;
+    if (rule.subwords.every((sw, k) => words[i + 1 + k] === sw)) return true;
+  }
+  return false;
+}
+
+/**
+ * `{ id, what, fix }` when a parsed command matches a non-force-push, non-root row of
+ * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
+ * `bkit` admin commands), else null.
+ */
+function hardRule(c) {
+  const g = parseGit(c.words);
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+  for (const rule of SHELL_DENY_TABLE) {
+    let hit = false;
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    else if (rule.kind === "priv") {
+      hit = rule.programs.some(
+        (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
+      );
+    } else if (rule.kind === "program-ops") {
+      hit = rule.programs.includes(c.program) && ops[0] === rule.operand;
+    } else if (rule.kind === "gh-ops") {
+      hit =
+        c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`);
+    } else if (rule.kind === "words") hit = runsWords(rule, c.words);
+    if (hit) return { id: rule.id, what: rule.what, fix: rule.fix };
+  }
+  return null;
+}
+
 /**
  * A filesystem root an operand names: `/` (also `//`, `/.`), or `~`, `$HOME` or `${HOME}` bare
  * or followed by such slashes and dots, with an optional trailing `*`.
@@ -2200,13 +2312,15 @@ function optionsAndOperands(words) {
 /**
  * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
  * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
- * `{ what, fix }` for a blocked command, else null.
+ * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
+    const hard = hardRule(c);
+    if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
       // itself. A path below them (~/projects/x) is not matched.
@@ -2219,7 +2333,7 @@ function denyRule(cmds) {
         ) &&
         ops.some((o) => ROOT_OPERAND.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
       if (
         rule.kind === "chmod-root" &&
@@ -2229,7 +2343,7 @@ function denyRule(cmds) {
         worldWritable(ops[0] || "") &&
         ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
     }
   }
@@ -2249,14 +2363,6 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`.
  */
 const SHELL_ASK_TABLE = [
-  {
-    id: "no-verify",
-    kind: "git-no-verify",
-    longFlag: "--no-verify",
-    commitSub: "commit",
-    commitShortFlag: "n",
-    what: "--no-verify (skips git hooks)",
-  },
   {
     id: "git-reset",
     kind: "git-sub",
@@ -2324,11 +2430,6 @@ const SHELL_ASK_TABLE = [
     colonOnly: true,
     what: "git filter-branch",
   },
-  {
-    id: "privileged",
-    kind: "priv",
-    programs: ["sudo", "doas"],
-  },
   {
     id: "brew-install",
     kind: "program-ops",
@@ -2336,18 +2437,11 @@ const SHELL_ASK_TABLE = [
     operand: "install",
     what: "brew install",
   },
-  {
-    id: "package-publish",
-    kind: "program-ops",
-    programs: ["pnpm", "npm", "bun"],
-    operand: "publish",
-    what: "package publish",
-  },
   {
     id: "gh-destructive",
     kind: "gh-ops",
     program: "gh",
-    subcommands: ["repo delete", "pr close", "release delete"],
+    subcommands: ["pr close", "release delete"],
   },
   {
     id: "tests-jump",
@@ -2383,15 +2477,6 @@ function testsJump(cmds) {
 /** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
 function gitAskRule(g) {
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "git-no-verify") {
-      if (
-        g.long.has(rule.longFlag) ||
-        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
-      ) {
-        return rule.what;
-      }
-      continue;
-    }
     if (rule.sub !== g.sub) continue;
     if (rule.kind === "git-sub") {
       return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
@@ -2419,11 +2504,7 @@ function gitAskRule(g) {
 function shellAskRule(c) {
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "priv") {
-      for (const priv of rule.programs) {
-        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
-      }
-    } else if (rule.kind === "program-ops") {
+    if (rule.kind === "program-ops") {
       if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
     } else if (rule.kind === "gh-ops" && c.program === rule.program) {
       const sub = `${ops[0] || ""} ${ops[1] || ""}`;
@@ -2700,7 +2781,8 @@ function privateKeyContentRead(cmds) {
 
 /**
  * The tier a trimmed command falls in, first match wins:
- *   `{ tier: "deny", what, fix }` — blocked on every host;
+ *   `{ tier: "deny", table: "hard", id, what, fix }` — blocked on every host, every call;
+ *   `{ tier: "deny", what, fix }` — blocked on this host only;
  *   `{ tier: "ask", what }`       — a destructive / privileged command;
  *   `{ tier: "secret", path }`    — a shell read of an env / secrets / private-key file;
  *   `{ tier: "fetch", edits? }`   — curl / wget to a host off the network allowlist, with the
@@ -2716,7 +2798,7 @@ function classifyShell(c, host, ctx) {
   const st = newEvidence(ctx);
   const cmds = shellCommands(c, st);
   const denied = denyRule(cmds);
-  if (denied) return { tier: "deny", ...denied };
+  if (denied) return { tier: "deny", table: "hard", ...denied };
   if (host === "codex" && testsJump(cmds)) {
     return {
       tier: "deny",
@@ -3033,12 +3115,19 @@ function agScheduleGateRetryCleanup(p) {
 }
 
 /**
- * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
- * only when the call was denied with the advisory as the reason. An identical retry or an
- * unusable retry store returns the bare allow with `delivered` false, so the caller leaves
- * the advised targets unacknowledged.
+ * `adviseOnce` with its transport outcome: `{ decision, delivered, retried, storeError }`.
+ * `delivered` is true only when the call was denied with the advisory as the reason.
+ * `retried` is true only when an identical earlier call was held, so this call is its
+ * retry. An unusable retry store returns the bare allow with `storeError` true. Either
+ * allow has `delivered` false, so the caller leaves the advised targets unacknowledged.
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  const allowed = (retried, storeError) => ({
+    decision: { decision: "allow" },
+    delivered: false,
+    retried,
+    storeError,
+  });
   agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
   const file = agRetryFile(hook, sessionId);
   const lock = `${file}.lock`;
@@ -3050,22 +3139,22 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
   try {
     fs.mkdirSync(path.dirname(file), { recursive: true });
     lockIno = agAcquireLock(lock);
-    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
+    if (lockIno === null) return allowed(false, true);
     const state = readPendingDigests(file);
     if (!state.digests) {
       if (state.unlink) agRemoveOwnedRegular(file, state.ino);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(false, true);
     }
     const pending = state.digests;
     if (pending.includes(digest)) {
       const remaining = pending.filter((d) => d !== digest);
       if (remaining.length === 0) fs.rmSync(file, { force: true });
       else agWritePendingAtomic(file, remaining);
-      return { decision: { decision: "allow" }, delivered: false };
+      return allowed(true, false);
     }
     agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
   } catch {
-    return { decision: { decision: "allow" }, delivered: false };
+    return allowed(false, true);
   } finally {
     if (lockIno !== null) agReleaseLock(lock, lockIno);
   }
@@ -3075,6 +3164,8 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
       reason: `${advisory}${AG_RETRY_SUFFIX}`,
     },
     delivered: true,
+    retried: false,
+    storeError: false,
   };
 }
 
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index eb50a5f8c..d1ade2ba6 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -102,7 +102,10 @@ function composeAdvice(v, host, budget, call = {}) {
       : "";
   switch (v.tier) {
     case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+      return {
+        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
+        selected: [],
+      };
     case "ask":
       return {
         text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index dcc8e61b7..e874c3de3 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -81,7 +81,10 @@ function composeAdvice(v, host, budget, call = {}) {
       : "";
   switch (v.tier) {
     case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+      return {
+        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
+        selected: [],
+      };
     case "ask":
       return {
         text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
@@ -2027,13 +2030,64 @@ function shellDenyTable() {
       id: "force-push",
       kind: "git",
       sub: "push",
-      longFlags: ["--force"],
+      longFlags: ["--force", "--force-with-lease", "--force-if-includes"],
       shortFlags: ["f"],
       clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
       refspecPrefix: "+",
-      leaseFlag: "--force-with-lease",
       what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+      fix: "NEVER force-push (--force, --force-with-lease, --force-if-includes, -f or a +refspec). Use a normal push.",
+    },
+    {
+      id: "no-verify",
+      kind: "git-no-verify",
+      longFlag: "--no-verify",
+      commitSub: "commit",
+      commitShortFlag: "n",
+      envAssign: "HUSKY=0",
+      configKey: "core.hookspath",
+      what: "skipping git hooks",
+      fix: "NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports.",
+    },
+    {
+      id: "privileged",
+      kind: "priv",
+      programs: ["sudo", "doas"],
+      what: "privilege escalation",
+      fix: "NEVER run a command as root (sudo, doas). Ask the user to run the step.",
+    },
+    {
+      id: "package-publish",
+      kind: "program-ops",
+      programs: ["pnpm", "npm", "bun"],
+      operand: "publish",
+      what: "package publish",
+      fix: "NEVER publish a package from a run. Ask the user to publish it.",
+    },
+    {
+      id: "gh-repo-delete",
+      kind: "gh-ops",
+      program: "gh",
+      subcommands: ["repo delete"],
+      what: "gh repo delete",
+      fix: "NEVER delete a repository from a run.",
+    },
+    {
+      id: "text-ceiling-raise",
+      kind: "words",
+      heads: ["bkit:text:ceiling"],
+      subwords: ["raise"],
+      commands: ["pnpm bkit:text:ceiling raise"],
+      what: "raising the text ceiling",
+      fix: "NEVER raise the text ceiling. Cut words instead.",
+    },
+    {
+      id: "manage-end",
+      kind: "words",
+      heads: ["bkit", "cli.js", "cli.ts"],
+      subwords: ["manage", "end"],
+      commands: ["bkit manage end", "pnpm bkit manage end"],
+      what: "bkit manage end",
+      fix: "NEVER end a manage run from the shell. The owner ends it.",
     },
     {
       id: "root-delete",
@@ -2144,7 +2198,7 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
+/** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
   if (!g) return null;
@@ -2154,12 +2208,70 @@ function gitDenyRule(words) {
     const hasShort = rule.shortFlags.some((f) => g.short.has(f));
     const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
     if (hasLong || hasShort || hasRefspec) {
-      return { what: rule.what, fix: rule.fix };
+      return { id: rule.id, what: rule.what, fix: rule.fix };
     }
   }
   return null;
 }
 
+/** The values of git's global `-c key=value` and `--config-env=key=env` options before the subcommand. */
+function gitGlobalConfigs(words) {
+  const out = [];
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    if (words[i] === "-c" && i + 1 < words.length) out.push(words[i + 1]);
+    else if (words[i].startsWith("--config-env=")) out.push(words[i].slice("--config-env=".length));
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return out;
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
+function skipsGitHooks(rule, c, g) {
+  if (!g) return false;
+  if (g.long.has(rule.longFlag)) return true;
+  if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
+  if (c.prefix.includes(rule.envAssign)) return true;
+  const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
+  if (gitGlobalConfigs(c.words).some(isKey)) return true;
+  return g.sub === "config" && g.args.some(isKey);
+}
+
+/** Whether one of the first words runs a `head` of a `words` row followed by its `subwords`. */
+function runsWords(rule, words) {
+  for (let i = 0; i < Math.min(words.length, 4); i++) {
+    if (!rule.heads.includes(words[i].replace(/^.*\//, ""))) continue;
+    if (rule.subwords.every((sw, k) => words[i + 1 + k] === sw)) return true;
+  }
+  return false;
+}
+
+/**
+ * `{ id, what, fix }` when a parsed command matches a non-force-push, non-root row of
+ * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
+ * `bkit` admin commands), else null.
+ */
+function hardRule(c) {
+  const g = parseGit(c.words);
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+  for (const rule of SHELL_DENY_TABLE) {
+    let hit = false;
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    else if (rule.kind === "priv") {
+      hit = rule.programs.some(
+        (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
+      );
+    } else if (rule.kind === "program-ops") {
+      hit = rule.programs.includes(c.program) && ops[0] === rule.operand;
+    } else if (rule.kind === "gh-ops") {
+      hit =
+        c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`);
+    } else if (rule.kind === "words") hit = runsWords(rule, c.words);
+    if (hit) return { id: rule.id, what: rule.what, fix: rule.fix };
+  }
+  return null;
+}
+
 /**
  * A filesystem root an operand names: `/` (also `//`, `/.`), or `~`, `$HOME` or `${HOME}` bare
  * or followed by such slashes and dots, with an optional trailing `*`.
@@ -2190,13 +2302,15 @@ function optionsAndOperands(words) {
 /**
  * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
  * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
- * `{ what, fix }` for a blocked command, else null.
+ * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
+    const hard = hardRule(c);
+    if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
       // itself. A path below them (~/projects/x) is not matched.
@@ -2209,7 +2323,7 @@ function denyRule(cmds) {
         ) &&
         ops.some((o) => ROOT_OPERAND.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
       if (
         rule.kind === "chmod-root" &&
@@ -2219,7 +2333,7 @@ function denyRule(cmds) {
         worldWritable(ops[0] || "") &&
         ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
     }
   }
@@ -2239,14 +2353,6 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`.
  */
 const SHELL_ASK_TABLE = [
-  {
-    id: "no-verify",
-    kind: "git-no-verify",
-    longFlag: "--no-verify",
-    commitSub: "commit",
-    commitShortFlag: "n",
-    what: "--no-verify (skips git hooks)",
-  },
   {
     id: "git-reset",
     kind: "git-sub",
@@ -2314,11 +2420,6 @@ const SHELL_ASK_TABLE = [
     colonOnly: true,
     what: "git filter-branch",
   },
-  {
-    id: "privileged",
-    kind: "priv",
-    programs: ["sudo", "doas"],
-  },
   {
     id: "brew-install",
     kind: "program-ops",
@@ -2326,18 +2427,11 @@ const SHELL_ASK_TABLE = [
     operand: "install",
     what: "brew install",
   },
-  {
-    id: "package-publish",
-    kind: "program-ops",
-    programs: ["pnpm", "npm", "bun"],
-    operand: "publish",
-    what: "package publish",
-  },
   {
     id: "gh-destructive",
     kind: "gh-ops",
     program: "gh",
-    subcommands: ["repo delete", "pr close", "release delete"],
+    subcommands: ["pr close", "release delete"],
   },
   {
     id: "tests-jump",
@@ -2373,15 +2467,6 @@ function testsJump(cmds) {
 /** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
 function gitAskRule(g) {
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "git-no-verify") {
-      if (
-        g.long.has(rule.longFlag) ||
-        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
-      ) {
-        return rule.what;
-      }
-      continue;
-    }
     if (rule.sub !== g.sub) continue;
     if (rule.kind === "git-sub") {
       return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
@@ -2409,11 +2494,7 @@ function gitAskRule(g) {
 function shellAskRule(c) {
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "priv") {
-      for (const priv of rule.programs) {
-        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
-      }
-    } else if (rule.kind === "program-ops") {
+    if (rule.kind === "program-ops") {
       if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
     } else if (rule.kind === "gh-ops" && c.program === rule.program) {
       const sub = `${ops[0] || ""} ${ops[1] || ""}`;
@@ -2690,7 +2771,8 @@ function privateKeyContentRead(cmds) {
 
 /**
  * The tier a trimmed command falls in, first match wins:
- *   `{ tier: "deny", what, fix }` — blocked on every host;
+ *   `{ tier: "deny", table: "hard", id, what, fix }` — blocked on every host, every call;
+ *   `{ tier: "deny", what, fix }` — blocked on this host only;
  *   `{ tier: "ask", what }`       — a destructive / privileged command;
  *   `{ tier: "secret", path }`    — a shell read of an env / secrets / private-key file;
  *   `{ tier: "fetch", edits? }`   — curl / wget to a host off the network allowlist, with the
@@ -2706,7 +2788,7 @@ function classifyShell(c, host, ctx) {
   const st = newEvidence(ctx);
   const cmds = shellCommands(c, st);
   const denied = denyRule(cmds);
-  if (denied) return { tier: "deny", ...denied };
+  if (denied) return { tier: "deny", table: "hard", ...denied };
   if (host === "codex" && testsJump(cmds)) {
     return {
       tier: "deny",
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index a834c0c02..9133faa37 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -103,11 +103,6 @@
       "*": "allow",
       "curl *": "ask",
       "wget *": "ask",
-      "git * --no-verify": "ask",
-      "git * --no-verify *": "ask",
-      "git commit -n*": "ask",
-      "git commit * -n": "ask",
-      "git commit * -n *": "ask",
       "git reset*": "ask",
       "git -* reset*": "ask",
       "git reset --hard*": "ask",
@@ -133,13 +128,7 @@
       "git rebase * -i *": "ask",
       "git rebase *--interactive*": "ask",
       "git filter-branch*": "ask",
-      "sudo *": "ask",
-      "doas *": "ask",
       "brew install*": "ask",
-      "pnpm publish*": "ask",
-      "npm publish*": "ask",
-      "bun publish*": "ask",
-      "gh repo delete*": "ask",
       "gh pr close*": "ask",
       "gh release delete*": "ask",
       "*bkit*tests jump*": "ask",
@@ -147,14 +136,28 @@
       "*cli.ts tests jump*": "ask",
       "git push --force*": "deny",
       "git push *--force*": "deny",
-      "git push --force-with-lease*": "ask",
-      "git push * --force-with-lease*": "ask",
+      "git push --force-with-lease*": "deny",
+      "git push *--force-with-lease*": "deny",
+      "git push --force-if-includes*": "deny",
+      "git push *--force-if-includes*": "deny",
       "git push --force": "deny",
       "git push --force *": "deny",
       "git push * --force": "deny",
       "git push * --force *": "deny",
       "git -* push* --force": "deny",
       "git -* push* --force *": "deny",
+      "git push --force-with-lease": "deny",
+      "git push --force-with-lease *": "deny",
+      "git push * --force-with-lease": "deny",
+      "git push * --force-with-lease *": "deny",
+      "git -* push* --force-with-lease": "deny",
+      "git -* push* --force-with-lease *": "deny",
+      "git push --force-if-includes": "deny",
+      "git push --force-if-includes *": "deny",
+      "git push * --force-if-includes": "deny",
+      "git push * --force-if-includes *": "deny",
+      "git -* push* --force-if-includes": "deny",
+      "git -* push* --force-if-includes *": "deny",
       "git push -f*": "deny",
       "git push -f *": "deny",
       "git push * -f*": "deny",
@@ -175,6 +178,20 @@
       "git -* push* -4f*": "deny",
       "git push* -6f*": "deny",
       "git -* push* -6f*": "deny",
+      "git * --no-verify": "deny",
+      "git * --no-verify *": "deny",
+      "git commit -n*": "deny",
+      "git commit * -n": "deny",
+      "git commit * -n *": "deny",
+      "sudo *": "deny",
+      "doas *": "deny",
+      "pnpm publish*": "deny",
+      "npm publish*": "deny",
+      "bun publish*": "deny",
+      "gh repo delete*": "deny",
+      "pnpm bkit:text:ceiling raise*": "deny",
+      "bkit manage end*": "deny",
+      "pnpm bkit manage end*": "deny",
       "rm -rf /*": "deny",
       "rm -rf ~": "deny",
       "rm -rf ~/*": "deny",
@@ -189,7 +206,8 @@
       "rm -fr $HOME/*": "deny",
       "rm -fr ${HOME}": "deny",
       "rm -fr ${HOME}/*": "deny",
-      "chmod -R 777 /*": "deny"
+      "chmod -R 777 /*": "deny",
+      "git push * --force-with-lease*": "ask"
     },
     "github_*": "allow",
     "serena_*": "allow"
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 0e6e0dc09..daa7197b6 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -108,7 +108,10 @@ function composeAdvice(v, host, budget, call = {}) {
       : "";
   switch (v.tier) {
     case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+      return {
+        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
+        selected: [],
+      };
     case "ask":
       return {
         text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 27f763e1d..2f601802d 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -75,7 +75,10 @@ function composeAdvice(v, host, budget, call = {}) {
       : "";
   switch (v.tier) {
     case "deny":
-      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+      return {
+        text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? ` Rule ${v.id}: repeating the call does not run it.` : ""}`,
+        selected: [],
+      };
     case "ask":
       return {
         text: `bkit guardrails: this is a destructive or privileged command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
@@ -1118,13 +1121,64 @@ function shellDenyTable() {
       id: "force-push",
       kind: "git",
       sub: "push",
-      longFlags: ["--force"],
+      longFlags: ["--force", "--force-with-lease", "--force-if-includes"],
       shortFlags: ["f"],
       clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
       refspecPrefix: "+",
-      leaseFlag: "--force-with-lease",
       what: "git force-push",
-      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
+      fix: "NEVER force-push (--force, --force-with-lease, --force-if-includes, -f or a +refspec). Use a normal push.",
+    },
+    {
+      id: "no-verify",
+      kind: "git-no-verify",
+      longFlag: "--no-verify",
+      commitSub: "commit",
+      commitShortFlag: "n",
+      envAssign: "HUSKY=0",
+      configKey: "core.hookspath",
+      what: "skipping git hooks",
+      fix: "NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports.",
+    },
+    {
+      id: "privileged",
+      kind: "priv",
+      programs: ["sudo", "doas"],
+      what: "privilege escalation",
+      fix: "NEVER run a command as root (sudo, doas). Ask the user to run the step.",
+    },
+    {
+      id: "package-publish",
+      kind: "program-ops",
+      programs: ["pnpm", "npm", "bun"],
+      operand: "publish",
+      what: "package publish",
+      fix: "NEVER publish a package from a run. Ask the user to publish it.",
+    },
+    {
+      id: "gh-repo-delete",
+      kind: "gh-ops",
+      program: "gh",
+      subcommands: ["repo delete"],
+      what: "gh repo delete",
+      fix: "NEVER delete a repository from a run.",
+    },
+    {
+      id: "text-ceiling-raise",
+      kind: "words",
+      heads: ["bkit:text:ceiling"],
+      subwords: ["raise"],
+      commands: ["pnpm bkit:text:ceiling raise"],
+      what: "raising the text ceiling",
+      fix: "NEVER raise the text ceiling. Cut words instead.",
+    },
+    {
+      id: "manage-end",
+      kind: "words",
+      heads: ["bkit", "cli.js", "cli.ts"],
+      subwords: ["manage", "end"],
+      commands: ["bkit manage end", "pnpm bkit manage end"],
+      what: "bkit manage end",
+      fix: "NEVER end a manage run from the shell. The owner ends it.",
     },
     {
       id: "root-delete",
@@ -1235,7 +1289,7 @@ function parseGit(words) {
   return { sub, long, short, args };
 }
 
-/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
+/** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
 function gitDenyRule(words) {
   const g = parseGit(words);
   if (!g) return null;
@@ -1245,12 +1299,70 @@ function gitDenyRule(words) {
     const hasShort = rule.shortFlags.some((f) => g.short.has(f));
     const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
     if (hasLong || hasShort || hasRefspec) {
-      return { what: rule.what, fix: rule.fix };
+      return { id: rule.id, what: rule.what, fix: rule.fix };
     }
   }
   return null;
 }
 
+/** The values of git's global `-c key=value` and `--config-env=key=env` options before the subcommand. */
+function gitGlobalConfigs(words) {
+  const out = [];
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    if (words[i] === "-c" && i + 1 < words.length) out.push(words[i + 1]);
+    else if (words[i].startsWith("--config-env=")) out.push(words[i].slice("--config-env=".length));
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return out;
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
+function skipsGitHooks(rule, c, g) {
+  if (!g) return false;
+  if (g.long.has(rule.longFlag)) return true;
+  if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
+  if (c.prefix.includes(rule.envAssign)) return true;
+  const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
+  if (gitGlobalConfigs(c.words).some(isKey)) return true;
+  return g.sub === "config" && g.args.some(isKey);
+}
+
+/** Whether one of the first words runs a `head` of a `words` row followed by its `subwords`. */
+function runsWords(rule, words) {
+  for (let i = 0; i < Math.min(words.length, 4); i++) {
+    if (!rule.heads.includes(words[i].replace(/^.*\//, ""))) continue;
+    if (rule.subwords.every((sw, k) => words[i + 1 + k] === sw)) return true;
+  }
+  return false;
+}
+
+/**
+ * `{ id, what, fix }` when a parsed command matches a non-force-push, non-root row of
+ * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
+ * `bkit` admin commands), else null.
+ */
+function hardRule(c) {
+  const g = parseGit(c.words);
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+  for (const rule of SHELL_DENY_TABLE) {
+    let hit = false;
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    else if (rule.kind === "priv") {
+      hit = rule.programs.some(
+        (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
+      );
+    } else if (rule.kind === "program-ops") {
+      hit = rule.programs.includes(c.program) && ops[0] === rule.operand;
+    } else if (rule.kind === "gh-ops") {
+      hit =
+        c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`);
+    } else if (rule.kind === "words") hit = runsWords(rule, c.words);
+    if (hit) return { id: rule.id, what: rule.what, fix: rule.fix };
+  }
+  return null;
+}
+
 /**
  * A filesystem root an operand names: `/` (also `//`, `/.`), or `~`, `$HOME` or `${HOME}` bare
  * or followed by such slashes and dots, with an optional trailing `*`.
@@ -1281,13 +1393,15 @@ function optionsAndOperands(words) {
 /**
  * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
  * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
- * `{ what, fix }` for a blocked command, else null.
+ * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
+    const hard = hardRule(c);
+    if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
       // itself. A path below them (~/projects/x) is not matched.
@@ -1300,7 +1414,7 @@ function denyRule(cmds) {
         ) &&
         ops.some((o) => ROOT_OPERAND.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
       if (
         rule.kind === "chmod-root" &&
@@ -1310,7 +1424,7 @@ function denyRule(cmds) {
         worldWritable(ops[0] || "") &&
         ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
       ) {
-        return { what: rule.what, fix: rule.fix };
+        return { id: rule.id, what: rule.what, fix: rule.fix };
       }
     }
   }
@@ -1330,14 +1444,6 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`.
  */
 const SHELL_ASK_TABLE = [
-  {
-    id: "no-verify",
-    kind: "git-no-verify",
-    longFlag: "--no-verify",
-    commitSub: "commit",
-    commitShortFlag: "n",
-    what: "--no-verify (skips git hooks)",
-  },
   {
     id: "git-reset",
     kind: "git-sub",
@@ -1405,11 +1511,6 @@ const SHELL_ASK_TABLE = [
     colonOnly: true,
     what: "git filter-branch",
   },
-  {
-    id: "privileged",
-    kind: "priv",
-    programs: ["sudo", "doas"],
-  },
   {
     id: "brew-install",
     kind: "program-ops",
@@ -1417,18 +1518,11 @@ const SHELL_ASK_TABLE = [
     operand: "install",
     what: "brew install",
   },
-  {
-    id: "package-publish",
-    kind: "program-ops",
-    programs: ["pnpm", "npm", "bun"],
-    operand: "publish",
-    what: "package publish",
-  },
   {
     id: "gh-destructive",
     kind: "gh-ops",
     program: "gh",
-    subcommands: ["repo delete", "pr close", "release delete"],
+    subcommands: ["pr close", "release delete"],
   },
   {
     id: "tests-jump",
@@ -1464,15 +1558,6 @@ function testsJump(cmds) {
 /** What makes a parsed git invocation ask-tier per `SHELL_ASK_TABLE`, else null. */
 function gitAskRule(g) {
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "git-no-verify") {
-      if (
-        g.long.has(rule.longFlag) ||
-        (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag))
-      ) {
-        return rule.what;
-      }
-      continue;
-    }
     if (rule.sub !== g.sub) continue;
     if (rule.kind === "git-sub") {
       return rule.hardFlag && g.long.has(rule.hardFlag) ? rule.hardWhat : rule.what;
@@ -1500,11 +1585,7 @@ function gitAskRule(g) {
 function shellAskRule(c) {
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
-    if (rule.kind === "priv") {
-      for (const priv of rule.programs) {
-        if (c.program === priv || c.prefix.some((w) => programName(w) === priv)) return priv;
-      }
-    } else if (rule.kind === "program-ops") {
+    if (rule.kind === "program-ops") {
       if (rule.programs.includes(c.program) && ops[0] === rule.operand) return rule.what;
     } else if (rule.kind === "gh-ops" && c.program === rule.program) {
       const sub = `${ops[0] || ""} ${ops[1] || ""}`;
@@ -1781,7 +1862,8 @@ function privateKeyContentRead(cmds) {
 
 /**
  * The tier a trimmed command falls in, first match wins:
- *   `{ tier: "deny", what, fix }` — blocked on every host;
+ *   `{ tier: "deny", table: "hard", id, what, fix }` — blocked on every host, every call;
+ *   `{ tier: "deny", what, fix }` — blocked on this host only;
  *   `{ tier: "ask", what }`       — a destructive / privileged command;
  *   `{ tier: "secret", path }`    — a shell read of an env / secrets / private-key file;
  *   `{ tier: "fetch", edits? }`   — curl / wget to a host off the network allowlist, with the
@@ -1797,7 +1879,7 @@ function classifyShell(c, host, ctx) {
   const st = newEvidence(ctx);
   const cmds = shellCommands(c, st);
   const denied = denyRule(cmds);
-  if (denied) return { tier: "deny", ...denied };
+  if (denied) return { tier: "deny", table: "hard", ...denied };
   if (host === "codex" && testsJump(cmds)) {
     return {
       tier: "deny",
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
index fcb96af5c..8e9065f0d 100644
--- a/dist/install/shell-permissions.js
+++ b/dist/install/shell-permissions.js
@@ -52,11 +52,32 @@ function claudePatternsForDenyRule(rule) {
             wrapClaudeBash(`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}:*`),
         ];
     }
+    if (rule.kind === "git-no-verify") {
+        return [
+            wrapClaudeBash(`git * ${rule.longFlag}`),
+            wrapClaudeBash(`git * ${rule.longFlag} *`),
+            wrapClaudeBash(`git ${rule.commitSub} -${rule.commitShortFlag}*`),
+            wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag}`),
+            wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag} *`),
+        ];
+    }
+    if (rule.kind === "priv")
+        return rule.programs.map((p) => wrapClaudeBash(`${p}:*`));
+    if (rule.kind === "program-ops") {
+        return rule.programs.map((p) => wrapClaudeBash(`${p} ${rule.operand}:*`));
+    }
+    if (rule.kind === "gh-ops") {
+        return rule.subcommands.map((sub) => wrapClaudeBash(`${rule.program} ${sub}:*`));
+    }
+    if (rule.kind === "words")
+        return rule.commands.map((cmd) => wrapClaudeBash(`${cmd}:*`));
     const out = [];
     const sub = rule.sub;
     for (const lf of rule.longFlags) {
         out.push(wrapClaudeBash(`git ${sub} ${lf}`));
         out.push(wrapClaudeBash(`git ${sub} ${lf} *`));
+        out.push(wrapClaudeBash(`git ${sub} ${lf}=*`));
+        out.push(wrapClaudeBash(`git ${sub} * ${lf}=*`));
     }
     for (const sf of rule.shortFlags) {
         out.push(wrapClaudeBash(`git ${sub} -${sf}`));
@@ -89,8 +110,6 @@ function claudePatternsForDenyRule(rule) {
 }
 function claudePatternsForAskRule(rule) {
     switch (rule.kind) {
-        case "priv":
-            return rule.programs.map((p) => wrapClaudeBash(`${p}:*`));
         case "program-ops":
             return rule.programs.map((p) => wrapClaudeBash(`${p} ${rule.operand}:*`));
         case "gh-ops":
@@ -102,14 +121,6 @@ function claudePatternsForAskRule(rule) {
                 ...rule.cliScripts.map((s) => wrapClaudeBash(`*${s} ${tail}*`)),
             ];
         }
-        case "git-no-verify":
-            return [
-                wrapClaudeBash(`git * ${rule.longFlag}`),
-                wrapClaudeBash(`git * ${rule.longFlag} *`),
-                wrapClaudeBash(`git ${rule.commitSub} -${rule.commitShortFlag}*`),
-                wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag}`),
-                wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag} *`),
-            ];
         case "git-sub": {
             if (rule.colonOnly) {
                 return [wrapClaudeBash(`git ${rule.sub}:*`)];
@@ -157,10 +168,6 @@ export function buildClaudeShellPermissions() {
 }
 function appendOpencodeAskEntries(out, rule) {
     switch (rule.kind) {
-        case "priv":
-            for (const p of rule.programs)
-                out[`${p} *`] = "ask";
-            return;
         case "program-ops":
             for (const p of rule.programs)
                 out[`${p} ${rule.operand}*`] = "ask";
@@ -177,13 +184,6 @@ function appendOpencodeAskEntries(out, rule) {
                 out[`*${s} ${tail}*`] = "ask";
             return;
         }
-        case "git-no-verify":
-            out[`git * ${rule.longFlag}`] = "ask";
-            out[`git * ${rule.longFlag} *`] = "ask";
-            out[`git ${rule.commitSub} -${rule.commitShortFlag}*`] = "ask";
-            out[`git ${rule.commitSub} * -${rule.commitShortFlag}`] = "ask";
-            out[`git ${rule.commitSub} * -${rule.commitShortFlag} *`] = "ask";
-            return;
         case "git-sub":
             out[`git ${rule.sub}*`] = "ask";
             if (rule.globalOpts)
@@ -217,6 +217,34 @@ function appendOpencodeAskEntries(out, rule) {
     }
 }
 function appendOpencodeDenyEntries(out, rule) {
+    if (rule.kind === "git-no-verify") {
+        out[`git * ${rule.longFlag}`] = "deny";
+        out[`git * ${rule.longFlag} *`] = "deny";
+        out[`git ${rule.commitSub} -${rule.commitShortFlag}*`] = "deny";
+        out[`git ${rule.commitSub} * -${rule.commitShortFlag}`] = "deny";
+        out[`git ${rule.commitSub} * -${rule.commitShortFlag} *`] = "deny";
+        return;
+    }
+    if (rule.kind === "priv") {
+        for (const p of rule.programs)
+            out[`${p} *`] = "deny";
+        return;
+    }
+    if (rule.kind === "program-ops") {
+        for (const p of rule.programs)
+            out[`${p} ${rule.operand}*`] = "deny";
+        return;
+    }
+    if (rule.kind === "gh-ops") {
+        for (const sub of rule.subcommands)
+            out[`${rule.program} ${sub}*`] = "deny";
+        return;
+    }
+    if (rule.kind === "words") {
+        for (const cmd of rule.commands)
+            out[`${cmd}*`] = "deny";
+        return;
+    }
     if (rule.kind === "chmod-root") {
         out[`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}*`] = "deny";
         return;
@@ -234,11 +262,6 @@ function appendOpencodeDenyEntries(out, rule) {
         out[`git ${sub} ${lf}*`] = "deny";
         out[`git ${sub} *${lf}*`] = "deny";
     }
-    // OpenCode uses last-match-wins: lease-guarded pushes override the broad `*--force*`
-    // glob above, while exact `--force` / `-f` / `+refspec` globs below still deny combined
-    // force flags (`git push --force-with-lease --force` or `git push -fu ... --force-with-lease`).
-    out[`git ${sub} ${rule.leaseFlag}*`] = "ask";
-    out[`git ${sub} * ${rule.leaseFlag}*`] = "ask";
     for (const lf of rule.longFlags) {
         out[`git ${sub} ${lf}`] = "deny";
         out[`git ${sub} ${lf} *`] = "deny";
@@ -265,9 +288,7 @@ function appendOpencodeDenyEntries(out, rule) {
 const OPENCODE_BASE_BASH_KEYS = new Set(["*", "curl *", "wget *"]);
 /**
  * Generate the full OpenCode `permission.bash` map in deterministic last-match-wins order:
- * base keys (`*`, `curl *`, `wget *`), then `ask` globs, then `deny` globs (with
- * `--force-with-lease*` ask overrides ordered right after `git push *--force*` and ahead of
- * exact `--force` / `-f` / `+refspec` deny globs).
+ * base keys (`*`, `curl *`, `wget *`), then `ask` globs, then `deny` globs.
  */
 export function buildOpencodeShellPermissions(base) {
     const { denyTable, askTable } = loadHookRuntime();
@@ -348,7 +369,7 @@ function sampleCommandForGlob(rawGlob) {
     g = g.replace(/\b(push|reset|stash|clean|checkout|restore|rebase)\*/g, "$1");
     g = g.replace(/\*--hard\*/g, "--hard");
     g = g.replace(/\*--interactive\*/g, "--interactive");
-    g = g.replace(/\*--force\*/g, "--force");
+    g = g.replace(/\*(--force[a-z-]*)\*/g, "$1");
     g = g.replace(/-\*f\*/g, "-df");
     g = g.replace(/ \+\*$/g, " +main");
     g = g.replace(/ \* \. \*$/g, " -W . main");
@@ -387,18 +408,21 @@ const CANONICAL_REPRESENTATIVES = [
     { cmd: "git push origin +dev", expect: "deny" },
     { cmd: "git -C ../x push --force", expect: "deny" },
     { cmd: "git push --force --no-verify", expect: "deny" },
-    { cmd: "git push --force-with-lease", expect: "ask" },
-    { cmd: "git push --force-with-lease origin feat", expect: "ask" },
-    { cmd: "git push origin feat --force-with-lease", expect: "ask" },
-    { cmd: "git -C ../x push --force-with-lease origin dev", expect: "ask" },
-    { cmd: "git push --force-with-lease --no-verify", expect: "ask" },
-    { cmd: "sudo rm x", expect: "ask" },
-    { cmd: "doas rm x", expect: "ask" },
+    { cmd: "git push --force-with-lease", expect: "deny" },
+    { cmd: "git push --force-with-lease origin feat", expect: "deny" },
+    { cmd: "git push origin feat --force-with-lease", expect: "deny" },
+    { cmd: "git -C ../x push --force-with-lease origin dev", expect: "deny" },
+    { cmd: "git push --force-with-lease --no-verify", expect: "deny" },
+    { cmd: "git push --force-if-includes origin feat", expect: "deny" },
+    { cmd: "sudo rm x", expect: "deny" },
+    { cmd: "doas rm x", expect: "deny" },
     { cmd: "brew install jq", expect: "ask" },
-    { cmd: "pnpm publish", expect: "ask" },
-    { cmd: "npm publish", expect: "ask" },
-    { cmd: "bun publish", expect: "ask" },
-    { cmd: "gh repo delete o/r", expect: "ask" },
+    { cmd: "pnpm publish", expect: "deny" },
+    { cmd: "npm publish", expect: "deny" },
+    { cmd: "bun publish", expect: "deny" },
+    { cmd: "gh repo delete o/r", expect: "deny" },
+    { cmd: "bkit manage end", expect: "deny" },
+    { cmd: "pnpm bkit:text:ceiling raise", expect: "deny" },
     { cmd: "gh pr close 1", expect: "ask" },
     { cmd: "gh release delete v1", expect: "ask" },
     { cmd: "bkit tests jump", expect: "ask" },
@@ -414,8 +438,8 @@ const CANONICAL_REPRESENTATIVES = [
     { cmd: "git rebase -i HEAD~3", expect: "ask" },
     { cmd: "git rebase main", expect: "allow" },
     { cmd: "git filter-branch --tree-filter x", expect: "ask" },
-    { cmd: "git commit --no-verify -m x", expect: "ask" },
-    { cmd: "git commit -n -m x", expect: "ask" },
+    { cmd: "git commit --no-verify -m x", expect: "deny" },
+    { cmd: "git commit -n -m x", expect: "deny" },
     { cmd: "git commit -m x", expect: "allow" },
     { cmd: "git status", expect: "allow" },
 ];
@@ -436,7 +460,7 @@ export function verifyShellPermissionParity(opts) {
         const v = classifyShell(cmd, "cursor", ctx);
         if (!v)
             return "allow";
-        if (v.tier === "deny")
+        if (v.table === "hard" || v.tier === "deny")
             return "deny";
         if (v.tier === "ask")
             return "ask";
diff --git a/dist/tools/instructions-sources.js b/dist/tools/instructions-sources.js
index 7aea973a6..18fab210b 100644
--- a/dist/tools/instructions-sources.js
+++ b/dist/tools/instructions-sources.js
@@ -261,8 +261,10 @@ export function syncRules(store, masters) {
 export const HOOK_SOURCES = [
     ".bkit/core/hooks/gateguard-engine.js",
     ".bkit/core/hooks/guardrails-advice.js",
+    ".bkit/core/hooks/guardrails-context.js",
     ".bkit/core/hooks/guardrails-deny.js",
     ".bkit/core/hooks/guardrails-read.js",
+    ".bkit/core/hooks/guardrails-retry.js",
     ".bkit/core/hooks/guardrails-shell.js",
     ".bkit/core/hooks/guardrails-tiers.js",
     ".bkit/core/hooks/readguard-engine.js",
diff --git a/slop-scan.config.json b/slop-scan.config.json
index a4c6688df..ea77fc0a2 100644
--- a/slop-scan.config.json
+++ b/slop-scan.config.json
@@ -187,6 +187,15 @@
         }
       }
     },
+    {
+      "files": [".bkit/core/hooks/guardrails-context.js", ".bkit/core/hooks/guardrails-retry.js"],
+      "_reason": "Hook parts run in a host's guard path and fail open: a failed context lookup or retry-log write must never block or break the call, so each catch returns the documented default. Scoped to these two files and this rule.",
+      "rules": {
+        "defensive.empty-catch": {
+          "enabled": false
+        }
+      }
+    },
     {
       "files": [".bkit/core/engine/install/modules/index.integration.test.ts"],
       "rules": {
diff --git a/tests/fixtures/guard-tiers/hard.json b/tests/fixtures/guard-tiers/hard.json
new file mode 100644
index 000000000..eb36d5671
--- /dev/null
+++ b/tests/fixtures/guard-tiers/hard.json
@@ -0,0 +1,36 @@
+{
+  "forceWithLease": [
+    { "command": "git push --force-with-lease origin feat/x", "id": "force-push" },
+    { "command": "git push --force-with-lease=feat/x origin feat/x", "id": "force-push" },
+    { "command": "git -C sub push origin feat/x --force-with-lease", "id": "force-push" }
+  ],
+  "forceIfIncludes": [
+    { "command": "git push --force-if-includes origin feat/x", "id": "force-push" },
+    {
+      "command": "git push --force-with-lease --force-if-includes origin feat/x",
+      "id": "force-push"
+    }
+  ],
+  "noVerify": [
+    { "command": "HUSKY=0 git commit -m x", "id": "no-verify" },
+    { "command": "git -c core.hooksPath=/dev/null commit -m x", "id": "no-verify" },
+    { "command": "git commit --no-verify -m x", "id": "no-verify" },
+    { "command": "git commit -n -m x", "id": "no-verify" }
+  ],
+  "privileged": [
+    { "command": "sudo ls", "id": "privileged" },
+    { "command": "doas ls", "id": "privileged" }
+  ],
+  "publishAndAdmin": [
+    { "command": "npm publish", "id": "package-publish" },
+    { "command": "gh repo delete owner/repo --yes", "id": "gh-repo-delete" },
+    { "command": "pnpm bkit:text:ceiling raise", "id": "text-ceiling-raise" },
+    { "command": "bkit manage end", "id": "manage-end" }
+  ],
+  "root": [
+    { "command": "rm -rf /", "id": "root-delete" },
+    { "command": "rm -rf ~", "id": "root-delete" },
+    { "command": "rm -rf $HOME", "id": "root-delete" },
+    { "command": "chmod -R 777 /", "id": "root-chmod" }
+  ]
+}
diff --git a/tests/fixtures/guard-tiers/refuse-once.json b/tests/fixtures/guard-tiers/refuse-once.json
new file mode 100644
index 000000000..6d2a00376
--- /dev/null
+++ b/tests/fixtures/guard-tiers/refuse-once.json
@@ -0,0 +1,36 @@
+{
+  "retry": {
+    "command": "git push origin feat/1143-demo",
+    "other": "git push origin feat/1143-other"
+  },
+  "redaction": {
+    "assignment": {
+      "input": "API_TOKEN=abc123verysecret git push origin feat/x",
+      "secret": "abc123verysecret"
+    },
+    "bearer": {
+      "input": "curl -H 'Authorization: Bearer abcdef0123456789zz' https://example.com",
+      "secret": "abcdef0123456789zz"
+    },
+    "urlSlashPassword": {
+      "input": "git push https://alice:hunter2/restofpass@example.com/org/repo.git feat/x",
+      "secret": "hunter2"
+    },
+    "urlSlashPasswordTail": {
+      "input": "git push https://alice:hunter2/restofpass@example.com/org/repo.git feat/x",
+      "secret": "restofpass"
+    },
+    "githubToken": {
+      "input": "git push https://ghp_abcdefghijklmnopqrstuvwxyz0123456789@github.com/o/r.git",
+      "secret": "ghp_abcdefghijklmnopqrstuvwxyz0123456789"
+    },
+    "skKey": {
+      "input": "run-thing --key sk-abcdefghijklmnopqrstuvwx",
+      "secret": "sk-abcdefghijklmnopqrstuvwx"
+    },
+    "hexWord": {
+      "input": "run-thing 0123456789abcdef0123456789abcdef0123",
+      "secret": "0123456789abcdef0123456789abcdef0123"
+    }
+  }
+}
