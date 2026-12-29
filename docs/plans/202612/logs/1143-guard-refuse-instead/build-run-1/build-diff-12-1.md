diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 73f405e5c..7c5e6b3d3 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -1094,6 +1094,14 @@ function guardLockLive(mainRoot, fid) {
   return false;
 }
 
+/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
+function guardIsMain(info) {
+  return (
+    path.basename(info.commonDir) === ".git" &&
+    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
+  );
+}
+
 /**
  * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
  * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
@@ -1105,9 +1113,7 @@ function guardContext(ctx) {
     const info = guardGit(start);
     if (!info) return guardDefault(start);
     const mainRoot = path.dirname(info.commonDir);
-    const isMain =
-      path.basename(info.commonDir) === ".git" &&
-      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const isMain = guardIsMain(info);
     const slug = path.basename(info.top);
     const fid =
       !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
@@ -1131,7 +1137,7 @@ function guardContext(ctx) {
   }
 }
 
-/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
 function guardRunGit(cwd, args) {
   const env = { ...process.env };
   for (const key of GUARD_GIT_ENV) delete env[key];
@@ -1143,7 +1149,19 @@ function guardRunGit(cwd, args) {
     stdio: ["ignore", "pipe", "ignore"],
   });
   const ok = !run.error && run.status === 0;
-  return { ok, out: ok ? String(run.stdout) : "" };
+  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
+}
+
+/**
+ * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
+ * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
+ * counts as tracked.
+ */
+function guardNamesTrackedPath(cwd, names) {
+  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
+  if (run.failed) return true;
+  if (run.status === 128) return false;
+  return !run.ok || run.out.trim() !== "";
 }
 
 /**
@@ -1169,6 +1187,22 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
+/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
+function guardTargetDir(cwd, target) {
+  return target ? path.resolve(cwd, ...target.dirs) : cwd;
+}
+
+/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
+function guardTargetLocation(cwd, target) {
+  try {
+    const info = guardGit(guardTargetDir(cwd, target));
+    return info ? (guardIsMain(info) ? "main" : "feature") : null;
+  } catch {
+    // an unreadable target gives no location; the caller keeps the call's own
+    return null;
+  }
+}
+
 /** A list of non-empty strings, else an empty list. */
 function guardPrefixList(value) {
   if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
@@ -1203,8 +1237,11 @@ function withGuardContext(ctx) {
     ...ctx,
     guard,
     consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
-    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
-    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+    workAtRisk: (paths, flags, target) =>
+      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
+    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
+    targetLocation: (target) => guardTargetLocation(cwd, target),
+    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
 
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 6d535c3f1..1f13d8596 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -2187,14 +2187,23 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
- * after `--` are positionals; `dashdash` says a `--` was present.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean, tree }`.
+ * Words after `--` are positionals; `dashdash` says a `--` was present. `tree` is the global
+ * options that move git off the cwd: `{ dirs: string[] (every -C), workTree, gitDir }`.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
   let i = 1;
+  const tree = { dirs: [], workTree: null, gitDir: null };
   while (i < words.length && words[i].startsWith("-")) {
-    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+    const w = words[i];
+    const next = words[i + 1];
+    if (w === "-C" && next !== undefined) tree.dirs.push(next);
+    else if (w === "--work-tree" && next !== undefined) tree.workTree = next;
+    else if (w.startsWith("--work-tree=")) tree.workTree = w.slice("--work-tree=".length);
+    else if (w === "--git-dir" && next !== undefined) tree.gitDir = next;
+    else if (w.startsWith("--git-dir=")) tree.gitDir = w.slice("--git-dir=".length);
+    i += GIT_GLOBAL_VALUE_OPTS.has(w) ? 2 : 1;
   }
   const sub = words[i];
   if (!sub) return null;
@@ -2225,7 +2234,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args, dashdash };
+  return { sub, long, short, args, dashdash, tree };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
@@ -2256,12 +2265,29 @@ function gitGlobalConfigs(words) {
   return out;
 }
 
-/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
-function skipsGitHooks(rule, c, g) {
+/**
+ * Whether environment assignments (`NAME=value` words) turn git hooks off: `HUSKY=0`, a
+ * `core.hooksPath` in `GIT_CONFIG_PARAMETERS`, or a `GIT_CONFIG_KEY_n` naming `core.hooksPath`.
+ */
+function envSkipsHooks(rule, assigns) {
+  return assigns.some((w) => {
+    if (w === rule.envAssign) return true;
+    const eq = w.indexOf("=");
+    if (eq < 0) return false;
+    const name = w.slice(0, eq);
+    const value = w.slice(eq + 1).toLowerCase();
+    if (name === "GIT_CONFIG_PARAMETERS") return value.includes(rule.configKey);
+    return /^GIT_CONFIG_KEY_\d+$/.test(name) && value.replace(/['"]/g, "") === rule.configKey;
+  });
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`; `exported` says an earlier `export` already turned them off. */
+function skipsGitHooks(rule, c, g, exported) {
   if (!g) return false;
   if (g.long.has(rule.longFlag)) return true;
   if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
-  if (c.prefix.includes(rule.envAssign)) return true;
+  if (envSkipsHooks(rule, c.prefix)) return true;
+  if (exported && (g.sub === rule.commitSub || g.sub === "push")) return true;
   const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
   if (gitGlobalConfigs(c.words).some(isKey)) return true;
   return g.sub === "config" && g.args.some(isKey);
@@ -2281,12 +2307,12 @@ function runsWords(rule, words) {
  * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
  * `bkit` admin commands), else null.
  */
-function hardRule(c) {
+function hardRule(c, exported) {
   const g = parseGit(c.words);
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_DENY_TABLE) {
     let hit = false;
-    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g, exported);
     else if (rule.kind === "priv") {
       hit = rule.programs.some(
         (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
@@ -2335,11 +2361,14 @@ function optionsAndOperands(words) {
  * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
+  const hooksRule = SHELL_DENY_TABLE.find((r) => r.kind === "git-no-verify");
+  let exported = false;
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
-    const hard = hardRule(c);
+    const hard = hardRule(c, exported);
+    if (c.program === "export" && envSkipsHooks(hooksRule, c.words.slice(1))) exported = true;
     if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
@@ -2442,9 +2471,26 @@ const SHELL_TIER_TABLE = [
     backstop: false,
     kind: "git-path",
     sub: "checkout",
-    needsDashdash: true,
     what: "git checkout of a file",
   },
+  {
+    id: "git-checkout-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "checkout",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git checkout --force",
+  },
+  {
+    id: "git-switch-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "switch",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git switch --force",
+  },
   {
     id: "git-restore-file",
     tier: "lost-work",
@@ -2482,6 +2528,7 @@ const SHELL_TIER_TABLE = [
     kind: "git-sub",
     sub: "branch",
     flags: { short: ["D"] },
+    forcedDelete: true,
     what: "git branch -D",
   },
   {
@@ -2717,6 +2764,12 @@ function gitHasFlag(g, flags) {
   );
 }
 
+/** Whether a parsed `git branch` forces a delete: `-D`, or `-d` / `--delete` with `-f` / `--force`. */
+function forcedBranchDelete(g) {
+  const del = g.short.has("d") || g.long.has("--delete");
+  return g.short.has("D") || (del && (g.short.has("f") || g.long.has("--force")));
+}
+
 const PRODUCTION_BRANCH = "main";
 
 /** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
@@ -2728,12 +2781,14 @@ function productionBranch() {
 
 /**
  * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
- * bare push whose branch is not named, or a refspec whose target is the default branch or a
- * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ * bare or remote-only push whose branch is not named, or a refspec whose target is the default
+ * branch, a release tag (`v1.2`, `refs/tags/v1`), the current branch (`HEAD`, `@`), empty
+ * (`:`) or a wildcard. `--follow-tags` also counts. A push upstream is not read, only the
+ * refspec target.
  */
 function pushIsProduction(g) {
-  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
-  if (g.args.length === 0) return true;
+  if (["--all", "--mirror", "--tags", "--follow-tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length <= 1) return true;
   const branch = productionBranch();
   return g.args.slice(1).some((spec) => {
     const target = spec
@@ -2741,16 +2796,26 @@ function pushIsProduction(g) {
       .split(":")
       .pop()
       .replace(/^refs\/heads\//, "");
-    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+    return (
+      target === branch ||
+      target === "" ||
+      target === "HEAD" ||
+      target === "@" ||
+      target.includes("*") ||
+      target.startsWith("refs/tags/v") ||
+      /^v\d+\.\d+/.test(target)
+    );
   });
 }
 
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
-function gitRuleHits(rule, g) {
+function gitRuleHits(rule, g, ctx, target) {
   if (rule.sub !== g.sub) return false;
   if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
-    if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
+    if (rule.flags && !gitHasFlag(g, rule.flags) && !(rule.forcedDelete && forcedBranchDelete(g))) {
+      return false;
+    }
     const u = rule.unstageOnly;
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
@@ -2764,7 +2829,12 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
     }
-    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
+    if (g.args.length === 0) return false;
+    // a checkout without `--` is a path restore only when an operand is a tracked path, else a branch switch
+    if (rule.sub !== "checkout" || g.dashdash) return true;
+    return (
+      !ctx || typeof ctx.namesTracked !== "function" || ctx.namesTracked(g.args, target) !== false
+    );
   }
   if (rule.kind === "git-switch")
     return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
@@ -2783,7 +2853,7 @@ function gitRuleHits(rule, g) {
 }
 
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
-function tierRuleHits(rule, c, g, ops) {
+function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
     case "git-sub":
     case "git-clean":
@@ -2791,7 +2861,7 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-path":
     case "git-switch":
     case "git-rebase":
-      return Boolean(g) && gitRuleHits(rule, g);
+      return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
         c.words.includes(rule.flag) &&
@@ -2825,30 +2895,62 @@ function tierRuleHits(rule, c, g, ops) {
 }
 
 /** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
-function tierHits(cmds, location) {
+function tierHits(cmds, location, ctx) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+    const base = gitTarget({}, c, g);
     const rule = SHELL_TIER_TABLE.find(
-      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops, ctx, base),
     );
-    if (rule) out.push({ rule, g });
+    if (rule) out.push({ rule, g, target: gitTarget(rule, c, g) });
   }
   return out;
 }
 
+/** A path the guard cannot resolve to one directory: a variable, a command substitution, `~` or a glob. */
+const UNRESOLVABLE_PATH = /[$`~*?]/;
+
+/**
+ * The tree a git row acts on: `undefined` for the cwd, `{ dirs }` (resolved in order against
+ * the cwd) for a `-C` chain, a `--work-tree`, or the path `git worktree remove` names, and
+ * `null` when the guard cannot resolve it (`--git-dir` alone, `GIT_DIR`, a variable or a glob).
+ */
+function gitTarget(rule, c, g) {
+  if (!g) return undefined;
+  const tree = g.tree;
+  const dirs = [...tree.dirs];
+  if (tree.workTree !== null) dirs.push(tree.workTree);
+  else if (tree.gitDir !== null) return null;
+  if ((c.prefix || []).some((w) => /^GIT_(?:DIR|WORK_TREE)=/.test(w))) return null;
+  if (rule.id === "git-worktree-remove-force") {
+    if (g.args[1] === undefined) return null;
+    dirs.push(g.args[1]);
+  }
+  if (dirs.length === 0) return undefined;
+  return dirs.some((d) => UNRESOLVABLE_PATH.test(d)) ? null : { dirs };
+}
+
 /** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
 function rowAtRisk(hit, ctx) {
-  const { rule, g } = hit;
+  const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
+  if (target === null) return true;
   if (rule.id === "git-branch-delete") {
-    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
   if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
   const flags = [...g.short].map((s) => "-" + s);
-  const paths = rule.kind === "git-path" ? g.args : [];
-  return ctx.workAtRisk(paths, flags) !== false;
+  // a checkout without `--` may name a branch or a path, so it checks the whole tree
+  const paths = rule.kind === "git-path" && (g.dashdash || rule.sub !== "checkout") ? g.args : [];
+  return ctx.workAtRisk(paths, flags, target) !== false;
+}
+
+/** Where a hit acts: the call's `location`, or the location of the tree its `-C` / path names. */
+function hitLocation(hit, location, ctx) {
+  if (!hit.target || !ctx || typeof ctx.targetLocation !== "function") return location;
+  return ctx.targetLocation(hit.target) || location;
 }
 
 /** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
@@ -2859,7 +2961,7 @@ function hitTier(hit, location, ctx) {
   if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
   const risk = rowAtRisk(hit, ctx);
   if (rule.tier === "lost-work" && risk) return "hard";
-  return risk || location === "main" ? "refuse-once" : "allow";
+  return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
 /**
@@ -3353,7 +3455,7 @@ function classifyShell(c, host, ctx) {
     });
   }
   const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
-  const hits = tierHits(cmds, guard.location);
+  const hits = tierHits(cmds, guard.location, ctx);
   const rows = hits.map((h) => h.rule);
   const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
@@ -3379,6 +3481,19 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  // the limit hit by the command's own analysis, before the edit analysis can add one
+  const limitHit = st.limit;
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
@@ -3420,25 +3535,14 @@ function classifyShell(c, host, ctx) {
       path: secret.path,
     };
   }
-  if (st.limit) {
+  if (limitHit) {
     return {
       tier: "refuse-once",
-      id: st.limit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
-      what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
+      id: limitHit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
+      what: `a command whose analysis hit a limit (${limitHit}), so it could hide a guarded command`,
     };
   }
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
-  const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
-  if (ledger) {
-    return hardVerdict({
-      id: "ledger-write",
-      what: `a shell write to ${ledger}, a ledger file`,
-      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
-    });
-  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3956,6 +4060,14 @@ function guardLockLive(mainRoot, fid) {
   return false;
 }
 
+/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
+function guardIsMain(info) {
+  return (
+    path.basename(info.commonDir) === ".git" &&
+    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
+  );
+}
+
 /**
  * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
  * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
@@ -3967,9 +4079,7 @@ function guardContext(ctx) {
     const info = guardGit(start);
     if (!info) return guardDefault(start);
     const mainRoot = path.dirname(info.commonDir);
-    const isMain =
-      path.basename(info.commonDir) === ".git" &&
-      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const isMain = guardIsMain(info);
     const slug = path.basename(info.top);
     const fid =
       !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
@@ -3993,7 +4103,7 @@ function guardContext(ctx) {
   }
 }
 
-/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
 function guardRunGit(cwd, args) {
   const env = { ...process.env };
   for (const key of GUARD_GIT_ENV) delete env[key];
@@ -4005,7 +4115,19 @@ function guardRunGit(cwd, args) {
     stdio: ["ignore", "pipe", "ignore"],
   });
   const ok = !run.error && run.status === 0;
-  return { ok, out: ok ? String(run.stdout) : "" };
+  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
+}
+
+/**
+ * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
+ * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
+ * counts as tracked.
+ */
+function guardNamesTrackedPath(cwd, names) {
+  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
+  if (run.failed) return true;
+  if (run.status === 128) return false;
+  return !run.ok || run.out.trim() !== "";
 }
 
 /**
@@ -4031,6 +4153,22 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
+/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
+function guardTargetDir(cwd, target) {
+  return target ? path.resolve(cwd, ...target.dirs) : cwd;
+}
+
+/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
+function guardTargetLocation(cwd, target) {
+  try {
+    const info = guardGit(guardTargetDir(cwd, target));
+    return info ? (guardIsMain(info) ? "main" : "feature") : null;
+  } catch {
+    // an unreadable target gives no location; the caller keeps the call's own
+    return null;
+  }
+}
+
 /** A list of non-empty strings, else an empty list. */
 function guardPrefixList(value) {
   if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
@@ -4065,8 +4203,11 @@ function withGuardContext(ctx) {
     ...ctx,
     guard,
     consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
-    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
-    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+    workAtRisk: (paths, flags, target) =>
+      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
+    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
+    targetLocation: (target) => guardTargetLocation(cwd, target),
+    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 0505801a5..68b151486 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -285,7 +285,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree `git checkout` / `git restore` or branch delete that would lose work for good (decided by a `git status` check; an unknown state counts as at risk); production: a push or merge to `main`, release tags, `gh release delete`, consumer-listed deploys and remote migrations; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry in the same session (host, working directory and command) runs on all five; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. `bkit.guard` in `package.json` (`production`, `refuseOnce`: command prefixes) adds the consumer's own commands to those two tiers. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
+| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), `HUSKY=0` or a `core.hooksPath` set by `export` or `GIT_CONFIG_*` variables, and a shell write to a ledger file even when chained after a refused-once command; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release delete`, consumer-listed deploys and remote migrations; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry in the same session (host, working directory and command) runs on all five; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. `bkit.guard` in `package.json` (`production`, `refuseOnce`: command prefixes) adds the consumer's own commands to those two tiers. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
index 621ff882b..fbc482ed9 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
@@ -395,6 +395,24 @@ const LOST_WORK = JSON.parse(
   ),
 ) as { lostWork: string[]; cleanup: string[]; mainCheckout: string[] };
 
+/** Probes for the target-tree, unchecked-form and forced-branch-delete tests. `{worktree}` and `{main}` take the temp checkouts' paths. */
+const OTHER_TREE = ["git worktree remove --force {worktree}", "git -C {worktree} reset --hard"];
+const MAIN_TARGET = ["git -C {main} reset --hard"];
+const UNCHECKED_FORMS = [
+  "git checkout a.txt",
+  "git checkout src/",
+  "git switch -f other",
+  "git checkout -f other",
+  "git checkout --force other",
+  "git switch --discard-changes other",
+];
+const BRANCH_DELETE_FORMS = [
+  "git branch -d -f unmerged",
+  "git branch -df unmerged",
+  "git branch --delete --force unmerged",
+];
+const HEAD_PUSHES = ["git push origin HEAD", "git push origin", "git push origin @"];
+
 /** The fixture probe that starts with `command`, whole or followed by a space. */
 function probe(list: string[], command: string): string {
   const hit = list.find((p) => p === command || p.startsWith(`${command} `));
@@ -557,3 +575,98 @@ it("context › decisions apply --by=owner is a hard deny in a managed run only"
   writeActiveMarker();
   expect(verdictAt(worktree, command)).toMatchObject({ tier: "deny", table: "hard" });
 });
+
+/** A fixture probe with `{worktree}` and `{main}` replaced by the temp checkouts' paths. */
+const fill = (command: string) =>
+  command.split("{worktree}").join(worktree).split("{main}").join(repo);
+
+it("lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout", () => {
+  const remove = fill(probe(OTHER_TREE, "git worktree remove --force"));
+  expect(git(repo, ["status", "--porcelain"])).toBe("");
+  modify(worktree);
+  untrack(worktree);
+  expect(git(repo, ["status", "--porcelain"])).toBe("");
+  expect({ remove, verdict: verdictAt(repo, remove) }).toMatchObject({
+    remove,
+    verdict: { tier: "deny", table: "hard" },
+  });
+  // the relative spelling names the same tree
+  const relative = remove.split(worktree).join(path.join(".worktrees", FID));
+  expect({ relative, verdict: verdictAt(repo, relative) }).toMatchObject({
+    relative,
+    verdict: { tier: "deny", table: "hard" },
+  });
+});
+
+it("lost work › git -C into a dirty worktree keeps reset --hard a hard deny", () => {
+  const second = addWorktree("second", "feat/second");
+  const intoWorktree = fill(probe(OTHER_TREE, "git -C"));
+  const intoMain = fill(probe(MAIN_TARGET, "git -C"));
+  // a clean target never reads as a feature-worktree cleanup: the -C target is the main checkout
+  expect(git(worktree, ["status", "--porcelain"])).toBe("");
+  expect(verdictAt(worktree, intoMain)).toMatchObject({ tier: "refuse-once" });
+  expect(verdictAt(second, intoMain)).toMatchObject({ tier: "refuse-once" });
+  modify(worktree);
+  for (const cwd of [repo, second]) {
+    expect(git(cwd, ["status", "--porcelain"])).toBe("");
+    expect({ cwd, verdict: verdictAt(cwd, intoWorktree) }).toMatchObject({
+      cwd,
+      verdict: { tier: "deny", table: "hard" },
+    });
+  }
+});
+
+it("production › a push of HEAD or a remote-only push from the default branch is production", () => {
+  expect(git(repo, ["branch", "--show-current"])).toBe("main");
+  for (const command of HEAD_PUSHES) {
+    expect({ command, tier: verdictAt(repo, command)?.tier }).toEqual({ command, tier: "ask" });
+  }
+  // inside a workflow the same push is a hard deny, not a refusal that the retry gets past
+  writeLiveLock(FID);
+  for (const command of HEAD_PUSHES) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard" },
+    });
+  }
+});
+
+it("lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier", () => {
+  git(repo, ["branch", "other"]);
+  fs.mkdirSync(path.join(worktree, "src"));
+  fs.writeFileSync(path.join(worktree, "src", "x.txt"), "x\n");
+  git(worktree, ["add", "src/x.txt"]);
+  git(worktree, ["commit", "-q", "-m", "add src"]);
+  git(repo, ["switch", "-q", "-c", "unmerged"]);
+  fs.writeFileSync(path.join(repo, "u.txt"), "u\n");
+  git(repo, ["add", "u.txt"]);
+  git(repo, ["commit", "-q", "-m", "unmerged work"]);
+  git(repo, ["switch", "-q", "main"]);
+  git(repo, ["branch", "merged-one"]);
+
+  expect(git(worktree, ["status", "--porcelain"])).toBe("");
+  modify(worktree);
+  for (const command of UNCHECKED_FORMS) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard" },
+    });
+  }
+  // a plain branch switch in the main checkout keeps its refuse-once row
+  expect(verdictAt(repo, probe(LOST_WORK.mainCheckout, "git switch"))).toMatchObject({
+    tier: "refuse-once",
+  });
+
+  for (const command of BRANCH_DELETE_FORMS) {
+    expect({ command, verdict: verdictAt(repo, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard" },
+    });
+    // the same forced spelling on a merged branch has nothing to lose
+    const merged = command.replace("unmerged", "merged-one");
+    expect({ merged, tier: verdictAt(repo, merged)?.tier }).toEqual({
+      merged,
+      tier: "refuse-once",
+    });
+  }
+});
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index 0ac7c78b7..38341629c 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -616,3 +616,101 @@ it("edit tiers › a shell redirect into a ledger file is a hard deny", () => {
   const plain = classifyShell("echo x > notes.txt", "claude", ctx);
   expect(plain?.tier).not.toBe("deny");
 });
+
+const REFSPEC_PUSHES = [
+  "git push origin :",
+  "git push origin 'refs/heads/*:refs/heads/*'",
+  "git push origin 'refs/tags/*'",
+  "git push --follow-tags origin feat",
+  "git push origin HEAD",
+  "git push origin @",
+];
+
+const LEDGER_CHAINED: HardRow[] = [
+  { command: "git push origin feat && echo '{}' >> docs/decisions.jsonl", id: "ledger-write" },
+  { command: "cat .env; echo x >> .bkit/friction.jsonl", id: "ledger-write" },
+  { command: "git stash pop; echo x >> docs/failures.jsonl", id: "ledger-write" },
+  { command: "pnpm db:reset && printf x >> docs/knowledge.jsonl", id: "ledger-write" },
+];
+
+const NO_VERIFY_EXPORTED: HardRow[] = [
+  { command: "export HUSKY=0; git commit -m x", id: "no-verify" },
+  { command: "export HUSKY=0 && git push origin feat/x", id: "no-verify" },
+  { command: "env HUSKY=0 git commit -m x", id: "no-verify" },
+  {
+    command:
+      "GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=/dev/null git commit -m x",
+    id: "no-verify",
+  },
+  {
+    command:
+      "export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=/dev/null; git commit -m x",
+    id: "no-verify",
+  },
+  {
+    command: "GIT_CONFIG_PARAMETERS=\"'core.hooksPath=/dev/null'\" git commit -m x",
+    id: "no-verify",
+  },
+];
+
+it("production › matching, wildcard and tag-glob refspecs and --follow-tags are production", () => {
+  const forms = REFSPEC_PUSHES;
+  for (const host of PROMPTING) {
+    expect(productionTiers(forms, host, "chat")).toEqual(
+      forms.map((command) => ({ command, tier: "ask", table: undefined })),
+    );
+  }
+  for (const mode of ["workflow", "managed"] as GuardMode[]) {
+    expect(productionTiers(forms, "claude", mode)).toEqual(
+      forms.map((command) => ({ command, tier: "deny", table: "hard" })),
+    );
+  }
+  // a push of a named feature branch stays refused once
+  expect(productionTiers(["git push origin feat/x"], "claude", "chat")).toEqual([
+    { command: "git push origin feat/x", tier: "refuse-once", table: undefined },
+  ]);
+});
+
+it("chained forms › a ledger shell write chained after a refused-once command stays a hard deny", () => {
+  const rows = LEDGER_CHAINED;
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      const ctx = guardedCtx(tmp, mode);
+      for (const { command, id } of rows) {
+        const verdict = classifyShell(command, host, ctx);
+        expect({
+          host,
+          mode,
+          command,
+          tier: verdict?.tier,
+          table: verdict?.table,
+          id: verdict?.id,
+        }).toEqual({
+          host,
+          mode,
+          command,
+          tier: "deny",
+          table: "hard",
+          id,
+        });
+      }
+    }
+  }
+});
+
+it("chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git commit is a hard deny", () => {
+  const { classifyShell } = hardRuntime();
+  const ctx = { cwd: tmp, root: tmp, dirs: [tmp] };
+  const actual = NO_VERIFY_EXPORTED.map(({ command }) => {
+    const verdict = classifyShell(command, "claude", ctx);
+    return { command, tier: verdict?.tier, table: verdict?.table, id: verdict?.id };
+  });
+  expect(actual).toEqual(
+    NO_VERIFY_EXPORTED.map(({ command, id }) => ({ command, tier: "deny", table: "hard", id })),
+  );
+  // a plain export of another variable is not a deny
+  expect(classifyShell("export HUSKY=1; git commit -m x", "claude", ctx)?.tier).not.toBe("deny");
+});
diff --git a/.bkit/core/hooks/guardrails-context.js b/.bkit/core/hooks/guardrails-context.js
index f0bc2d2d5..ffa9d2ad2 100644
--- a/.bkit/core/hooks/guardrails-context.js
+++ b/.bkit/core/hooks/guardrails-context.js
@@ -114,6 +114,14 @@ function guardLockLive(mainRoot, fid) {
   return false;
 }
 
+/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
+function guardIsMain(info) {
+  return (
+    path.basename(info.commonDir) === ".git" &&
+    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
+  );
+}
+
 /**
  * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
  * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
@@ -125,9 +133,7 @@ function guardContext(ctx) {
     const info = guardGit(start);
     if (!info) return guardDefault(start);
     const mainRoot = path.dirname(info.commonDir);
-    const isMain =
-      path.basename(info.commonDir) === ".git" &&
-      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const isMain = guardIsMain(info);
     const slug = path.basename(info.top);
     const fid =
       !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
@@ -151,7 +157,7 @@ function guardContext(ctx) {
   }
 }
 
-/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
 function guardRunGit(cwd, args) {
   const env = { ...process.env };
   for (const key of GUARD_GIT_ENV) delete env[key];
@@ -163,7 +169,19 @@ function guardRunGit(cwd, args) {
     stdio: ["ignore", "pipe", "ignore"],
   });
   const ok = !run.error && run.status === 0;
-  return { ok, out: ok ? String(run.stdout) : "" };
+  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
+}
+
+/**
+ * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
+ * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
+ * counts as tracked.
+ */
+function guardNamesTrackedPath(cwd, names) {
+  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
+  if (run.failed) return true;
+  if (run.status === 128) return false;
+  return !run.ok || run.out.trim() !== "";
 }
 
 /**
@@ -189,6 +207,22 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
+/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
+function guardTargetDir(cwd, target) {
+  return target ? path.resolve(cwd, ...target.dirs) : cwd;
+}
+
+/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
+function guardTargetLocation(cwd, target) {
+  try {
+    const info = guardGit(guardTargetDir(cwd, target));
+    return info ? (guardIsMain(info) ? "main" : "feature") : null;
+  } catch {
+    // an unreadable target gives no location; the caller keeps the call's own
+    return null;
+  }
+}
+
 /** A list of non-empty strings, else an empty list. */
 function guardPrefixList(value) {
   if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
@@ -223,7 +257,10 @@ function withGuardContext(ctx) {
     ...ctx,
     guard,
     consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
-    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
-    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+    workAtRisk: (paths, flags, target) =>
+      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
+    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
+    targetLocation: (target) => guardTargetLocation(cwd, target),
+    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
diff --git a/.bkit/core/hooks/guardrails-deny.js b/.bkit/core/hooks/guardrails-deny.js
index 9479f7e56..2e0027141 100644
--- a/.bkit/core/hooks/guardrails-deny.js
+++ b/.bkit/core/hooks/guardrails-deny.js
@@ -146,14 +146,23 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
- * after `--` are positionals; `dashdash` says a `--` was present.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean, tree }`.
+ * Words after `--` are positionals; `dashdash` says a `--` was present. `tree` is the global
+ * options that move git off the cwd: `{ dirs: string[] (every -C), workTree, gitDir }`.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
   let i = 1;
+  const tree = { dirs: [], workTree: null, gitDir: null };
   while (i < words.length && words[i].startsWith("-")) {
-    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+    const w = words[i];
+    const next = words[i + 1];
+    if (w === "-C" && next !== undefined) tree.dirs.push(next);
+    else if (w === "--work-tree" && next !== undefined) tree.workTree = next;
+    else if (w.startsWith("--work-tree=")) tree.workTree = w.slice("--work-tree=".length);
+    else if (w === "--git-dir" && next !== undefined) tree.gitDir = next;
+    else if (w.startsWith("--git-dir=")) tree.gitDir = w.slice("--git-dir=".length);
+    i += GIT_GLOBAL_VALUE_OPTS.has(w) ? 2 : 1;
   }
   const sub = words[i];
   if (!sub) return null;
@@ -184,7 +193,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args, dashdash };
+  return { sub, long, short, args, dashdash, tree };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
@@ -215,12 +224,29 @@ function gitGlobalConfigs(words) {
   return out;
 }
 
-/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
-function skipsGitHooks(rule, c, g) {
+/**
+ * Whether environment assignments (`NAME=value` words) turn git hooks off: `HUSKY=0`, a
+ * `core.hooksPath` in `GIT_CONFIG_PARAMETERS`, or a `GIT_CONFIG_KEY_n` naming `core.hooksPath`.
+ */
+function envSkipsHooks(rule, assigns) {
+  return assigns.some((w) => {
+    if (w === rule.envAssign) return true;
+    const eq = w.indexOf("=");
+    if (eq < 0) return false;
+    const name = w.slice(0, eq);
+    const value = w.slice(eq + 1).toLowerCase();
+    if (name === "GIT_CONFIG_PARAMETERS") return value.includes(rule.configKey);
+    return /^GIT_CONFIG_KEY_\d+$/.test(name) && value.replace(/['"]/g, "") === rule.configKey;
+  });
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`; `exported` says an earlier `export` already turned them off. */
+function skipsGitHooks(rule, c, g, exported) {
   if (!g) return false;
   if (g.long.has(rule.longFlag)) return true;
   if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
-  if (c.prefix.includes(rule.envAssign)) return true;
+  if (envSkipsHooks(rule, c.prefix)) return true;
+  if (exported && (g.sub === rule.commitSub || g.sub === "push")) return true;
   const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
   if (gitGlobalConfigs(c.words).some(isKey)) return true;
   return g.sub === "config" && g.args.some(isKey);
@@ -240,12 +266,12 @@ function runsWords(rule, words) {
  * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
  * `bkit` admin commands), else null.
  */
-function hardRule(c) {
+function hardRule(c, exported) {
   const g = parseGit(c.words);
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_DENY_TABLE) {
     let hit = false;
-    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g, exported);
     else if (rule.kind === "priv") {
       hit = rule.programs.some(
         (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
@@ -294,11 +320,14 @@ function optionsAndOperands(words) {
  * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
+  const hooksRule = SHELL_DENY_TABLE.find((r) => r.kind === "git-no-verify");
+  let exported = false;
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
-    const hard = hardRule(c);
+    const hard = hardRule(c, exported);
+    if (c.program === "export" && envSkipsHooks(hooksRule, c.words.slice(1))) exported = true;
     if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 2bd5515be..fad3c2ba9 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -70,9 +70,26 @@ const SHELL_TIER_TABLE = [
     backstop: false,
     kind: "git-path",
     sub: "checkout",
-    needsDashdash: true,
     what: "git checkout of a file",
   },
+  {
+    id: "git-checkout-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "checkout",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git checkout --force",
+  },
+  {
+    id: "git-switch-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "switch",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git switch --force",
+  },
   {
     id: "git-restore-file",
     tier: "lost-work",
@@ -110,6 +127,7 @@ const SHELL_TIER_TABLE = [
     kind: "git-sub",
     sub: "branch",
     flags: { short: ["D"] },
+    forcedDelete: true,
     what: "git branch -D",
   },
   {
@@ -345,6 +363,12 @@ function gitHasFlag(g, flags) {
   );
 }
 
+/** Whether a parsed `git branch` forces a delete: `-D`, or `-d` / `--delete` with `-f` / `--force`. */
+function forcedBranchDelete(g) {
+  const del = g.short.has("d") || g.long.has("--delete");
+  return g.short.has("D") || (del && (g.short.has("f") || g.long.has("--force")));
+}
+
 const PRODUCTION_BRANCH = "{{DEFAULT_BRANCH}}";
 
 /** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
@@ -356,12 +380,14 @@ function productionBranch() {
 
 /**
  * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
- * bare push whose branch is not named, or a refspec whose target is the default branch or a
- * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ * bare or remote-only push whose branch is not named, or a refspec whose target is the default
+ * branch, a release tag (`v1.2`, `refs/tags/v1`), the current branch (`HEAD`, `@`), empty
+ * (`:`) or a wildcard. `--follow-tags` also counts. A push upstream is not read, only the
+ * refspec target.
  */
 function pushIsProduction(g) {
-  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
-  if (g.args.length === 0) return true;
+  if (["--all", "--mirror", "--tags", "--follow-tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length <= 1) return true;
   const branch = productionBranch();
   return g.args.slice(1).some((spec) => {
     const target = spec
@@ -369,16 +395,26 @@ function pushIsProduction(g) {
       .split(":")
       .pop()
       .replace(/^refs\/heads\//, "");
-    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+    return (
+      target === branch ||
+      target === "" ||
+      target === "HEAD" ||
+      target === "@" ||
+      target.includes("*") ||
+      target.startsWith("refs/tags/v") ||
+      /^v\d+\.\d+/.test(target)
+    );
   });
 }
 
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
-function gitRuleHits(rule, g) {
+function gitRuleHits(rule, g, ctx, target) {
   if (rule.sub !== g.sub) return false;
   if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
-    if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
+    if (rule.flags && !gitHasFlag(g, rule.flags) && !(rule.forcedDelete && forcedBranchDelete(g))) {
+      return false;
+    }
     const u = rule.unstageOnly;
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
@@ -392,7 +428,12 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
     }
-    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
+    if (g.args.length === 0) return false;
+    // a checkout without `--` is a path restore only when an operand is a tracked path, else a branch switch
+    if (rule.sub !== "checkout" || g.dashdash) return true;
+    return (
+      !ctx || typeof ctx.namesTracked !== "function" || ctx.namesTracked(g.args, target) !== false
+    );
   }
   if (rule.kind === "git-switch")
     return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
@@ -411,7 +452,7 @@ function gitRuleHits(rule, g) {
 }
 
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
-function tierRuleHits(rule, c, g, ops) {
+function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
     case "git-sub":
     case "git-clean":
@@ -419,7 +460,7 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-path":
     case "git-switch":
     case "git-rebase":
-      return Boolean(g) && gitRuleHits(rule, g);
+      return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
         c.words.includes(rule.flag) &&
@@ -453,30 +494,62 @@ function tierRuleHits(rule, c, g, ops) {
 }
 
 /** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
-function tierHits(cmds, location) {
+function tierHits(cmds, location, ctx) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+    const base = gitTarget({}, c, g);
     const rule = SHELL_TIER_TABLE.find(
-      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops, ctx, base),
     );
-    if (rule) out.push({ rule, g });
+    if (rule) out.push({ rule, g, target: gitTarget(rule, c, g) });
   }
   return out;
 }
 
+/** A path the guard cannot resolve to one directory: a variable, a command substitution, `~` or a glob. */
+const UNRESOLVABLE_PATH = /[$`~*?]/;
+
+/**
+ * The tree a git row acts on: `undefined` for the cwd, `{ dirs }` (resolved in order against
+ * the cwd) for a `-C` chain, a `--work-tree`, or the path `git worktree remove` names, and
+ * `null` when the guard cannot resolve it (`--git-dir` alone, `GIT_DIR`, a variable or a glob).
+ */
+function gitTarget(rule, c, g) {
+  if (!g) return undefined;
+  const tree = g.tree;
+  const dirs = [...tree.dirs];
+  if (tree.workTree !== null) dirs.push(tree.workTree);
+  else if (tree.gitDir !== null) return null;
+  if ((c.prefix || []).some((w) => /^GIT_(?:DIR|WORK_TREE)=/.test(w))) return null;
+  if (rule.id === "git-worktree-remove-force") {
+    if (g.args[1] === undefined) return null;
+    dirs.push(g.args[1]);
+  }
+  if (dirs.length === 0) return undefined;
+  return dirs.some((d) => UNRESOLVABLE_PATH.test(d)) ? null : { dirs };
+}
+
 /** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
 function rowAtRisk(hit, ctx) {
-  const { rule, g } = hit;
+  const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
+  if (target === null) return true;
   if (rule.id === "git-branch-delete") {
-    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
   if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
   const flags = [...g.short].map((s) => "-" + s);
-  const paths = rule.kind === "git-path" ? g.args : [];
-  return ctx.workAtRisk(paths, flags) !== false;
+  // a checkout without `--` may name a branch or a path, so it checks the whole tree
+  const paths = rule.kind === "git-path" && (g.dashdash || rule.sub !== "checkout") ? g.args : [];
+  return ctx.workAtRisk(paths, flags, target) !== false;
+}
+
+/** Where a hit acts: the call's `location`, or the location of the tree its `-C` / path names. */
+function hitLocation(hit, location, ctx) {
+  if (!hit.target || !ctx || typeof ctx.targetLocation !== "function") return location;
+  return ctx.targetLocation(hit.target) || location;
 }
 
 /** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
@@ -487,7 +560,7 @@ function hitTier(hit, location, ctx) {
   if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
   const risk = rowAtRisk(hit, ctx);
   if (rule.tier === "lost-work" && risk) return "hard";
-  return risk || location === "main" ? "refuse-once" : "allow";
+  return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
 /**
@@ -981,7 +1054,7 @@ function classifyShell(c, host, ctx) {
     });
   }
   const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
-  const hits = tierHits(cmds, guard.location);
+  const hits = tierHits(cmds, guard.location, ctx);
   const rows = hits.map((h) => h.rule);
   const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
@@ -1007,6 +1080,19 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  // the limit hit by the command's own analysis, before the edit analysis can add one
+  const limitHit = st.limit;
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
@@ -1048,25 +1134,14 @@ function classifyShell(c, host, ctx) {
       path: secret.path,
     };
   }
-  if (st.limit) {
+  if (limitHit) {
     return {
       tier: "refuse-once",
-      id: st.limit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
-      what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
+      id: limitHit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
+      what: `a command whose analysis hit a limit (${limitHit}), so it could hide a guarded command`,
     };
   }
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
-  const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
-  if (ledger) {
-    return hardVerdict({
-      id: "ledger-write",
-      what: `a shell write to ${ledger}, a ledger file`,
-      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
-    });
-  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 5e705c130..f1f5c0eb2 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -285,7 +285,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree `git checkout` / `git restore` or branch delete that would lose work for good (decided by a `git status` check; an unknown state counts as at risk); production: a push or merge to `main`, release tags, `gh release delete`, consumer-listed deploys and remote migrations; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry in the same session (host, working directory and command) runs on all five; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. `bkit.guard` in `package.json` (`production`, `refuseOnce`: command prefixes) adds the consumer's own commands to those two tiers. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
+| Destructive commands | Shell | deny: force-push (never `--force-with-lease`), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, secrets sent off the machine, edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), `HUSKY=0` or a `core.hooksPath` set by `export` or `GIT_CONFIG_*` variables, and a shell write to a ledger file even when chained after a refused-once command; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release delete`, consumer-listed deploys and remote migrations; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry in the same session (host, working directory and command) runs on all five; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. `bkit.guard` in `package.json` (`production`, `refuseOnce`: command prefixes) adds the consumer's own commands to those two tiers. Install and upgrade also generate crash-backstop `Bash(...)` `deny` globs (hard tier only, no `ask` rows) in `.claude/settings.json` and `permission.bash` entries in `.opencode/opencode.json` from the hook rule tables (`SHELL_DENY_TABLE`, `SHELL_TIER_TABLE`) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent | Advisory: edit skips pre-edit gates | All hosts except OpenCode |
diff --git a/.bkit/version b/.bkit/version
index 24a4ba6b6..b7e065f88 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,21 +208,21 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "6224e1a12dc777dfdc1024868f3ac7fb1fe48afdb8837016c28aed8254f5036d",
     ".bkit/jsonl.md": "d86b52251e04cd483bf3fd2bfef9c6e3b08978b28a8b2ee5c5e4b424046ae77b",
-    ".bkit/providers.md": "9107b8c87db1530df69d2db33666db50b689371154c6feb71e34ffa06703874f",
+    ".bkit/providers.md": "1cf9402659b183e848068483437684e2880e8a45424ab337413d3019f9e9c47e",
     ".bkit/prompts.md": "c0b27e7ecb9d143da14e28c0e7f3ffc25cad839fd7a27c5fde69b07270a22712",
     ".bkit/trackers.md": "47da4abb74b734f1d8ebec4087cb02da1bc91246b35f74f37db68494948458ba",
     ".bkit/workflows.md": "939eaa38a2c54f395770bd3bbca6222679e1b50d481d8c1baeb3d0a7c5c75808",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "4753b58befe31de7fed5e8dfb45a0c8540a49e5349e5a6c680cdf08792c6e410",
-    ".claude/hooks/bkit-guardrails.cjs": "4dfa50dbc06cf9ce4966bd89a0abe14f522c480fe124087a16ccac5722abce0f",
+    ".claude/hooks/bkit-gateguard.cjs": "07cac7673e8aa238deb2192de383757125a688e9a0db19a5b8785f1e8c926162",
+    ".claude/hooks/bkit-guardrails.cjs": "8ef780ec416b7d28e2084e5ae8e01b48715e0b5247a238bbd655f1c6ab20926f",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
-    ".codex/hooks/bkit-gateguard.cjs": "ef776f9c76dda87d60c4b68d7d33ac3cd81c84dd6c5d35ce759c7c37dc5cf791",
-    ".codex/hooks/bkit-guardrails.cjs": "1c24727b69f9147ed7dbd13c6c00919d26352014952d275cfec4ad21f6bfd7d3",
-    ".cursor/hooks/bkit-gateguard.cjs": "92808c663a09a4088cb1442209a05a37dc25697d119b4d3676d37a40af4f19e5",
-    ".cursor/hooks/bkit-guardrails.cjs": "49f805ab8bf346bdc8b4dc9cbce8d59bb95e49004655ba10764d4a20a29ff204",
+    ".codex/hooks/bkit-gateguard.cjs": "d290d0950e2beb1db7e780d83293cf526f3168cafd6a05bfdf784a03b56ffb22",
+    ".codex/hooks/bkit-guardrails.cjs": "afab91ebfb657188a6790826b3d643b4b67fc23af6c2f03b92c9e47d1f71008d",
+    ".cursor/hooks/bkit-gateguard.cjs": "fa816911c1b323158d6548569e9aac4a419fbf94e6d6fb470b39954879f7d652",
+    ".cursor/hooks/bkit-guardrails.cjs": "ae393b3bf87582d56de13396ae37201cbc8a3a12f47428c6415156eb8337de6c",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
-    ".opencode/plugin/bkit-gateguard.js": "89fecc2ce38f6e5c03739be269bbfcafe4d6999f983c45d358c67b5eabe7ecde",
+    ".opencode/plugin/bkit-gateguard.js": "8e10e9889a2ad1f5580a9b8e46d23fa8e9c2dff9f9a41799140ec2f33ba1c373",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
     ".claude/hooks/bkit-readguard.cjs": "badd413e5bae391018c685d364b759e615d8f2af59943ab031fffbffb4fc7e2a",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "60e653a12e52dfe51bceb954b9ded6ec8bbc9356fefa2340094cc2bee1ac01c8",
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
-    ".opencode/plugin/bkit-guardrails.js": "552658c7fdd469231c13f7131cc258ad83f01db04bcb940a65ea8e36ea141d30"
+    ".opencode/plugin/bkit-guardrails.js": "ad373857135f40512b9bea77eb5c547a6ef5ad3c9b46e9105354b1492b977576"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 2ff410b1b..eb06ddd56 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -748,6 +748,14 @@ function guardLockLive(mainRoot, fid) {
   return false;
 }
 
+/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
+function guardIsMain(info) {
+  return (
+    path.basename(info.commonDir) === ".git" &&
+    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
+  );
+}
+
 /**
  * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
  * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
@@ -759,9 +767,7 @@ function guardContext(ctx) {
     const info = guardGit(start);
     if (!info) return guardDefault(start);
     const mainRoot = path.dirname(info.commonDir);
-    const isMain =
-      path.basename(info.commonDir) === ".git" &&
-      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const isMain = guardIsMain(info);
     const slug = path.basename(info.top);
     const fid =
       !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
@@ -785,7 +791,7 @@ function guardContext(ctx) {
   }
 }
 
-/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
 function guardRunGit(cwd, args) {
   const env = { ...process.env };
   for (const key of GUARD_GIT_ENV) delete env[key];
@@ -797,7 +803,19 @@ function guardRunGit(cwd, args) {
     stdio: ["ignore", "pipe", "ignore"],
   });
   const ok = !run.error && run.status === 0;
-  return { ok, out: ok ? String(run.stdout) : "" };
+  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
+}
+
+/**
+ * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
+ * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
+ * counts as tracked.
+ */
+function guardNamesTrackedPath(cwd, names) {
+  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
+  if (run.failed) return true;
+  if (run.status === 128) return false;
+  return !run.ok || run.out.trim() !== "";
 }
 
 /**
@@ -823,6 +841,22 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
+/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
+function guardTargetDir(cwd, target) {
+  return target ? path.resolve(cwd, ...target.dirs) : cwd;
+}
+
+/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
+function guardTargetLocation(cwd, target) {
+  try {
+    const info = guardGit(guardTargetDir(cwd, target));
+    return info ? (guardIsMain(info) ? "main" : "feature") : null;
+  } catch {
+    // an unreadable target gives no location; the caller keeps the call's own
+    return null;
+  }
+}
+
 /** A list of non-empty strings, else an empty list. */
 function guardPrefixList(value) {
   if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
@@ -857,8 +891,11 @@ function withGuardContext(ctx) {
     ...ctx,
     guard,
     consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
-    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
-    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+    workAtRisk: (paths, flags, target) =>
+      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
+    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
+    targetLocation: (target) => guardTargetLocation(cwd, target),
+    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
 
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 04ff0170d..c6440a1e5 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -2188,14 +2188,23 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
- * after `--` are positionals; `dashdash` says a `--` was present.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean, tree }`.
+ * Words after `--` are positionals; `dashdash` says a `--` was present. `tree` is the global
+ * options that move git off the cwd: `{ dirs: string[] (every -C), workTree, gitDir }`.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
   let i = 1;
+  const tree = { dirs: [], workTree: null, gitDir: null };
   while (i < words.length && words[i].startsWith("-")) {
-    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+    const w = words[i];
+    const next = words[i + 1];
+    if (w === "-C" && next !== undefined) tree.dirs.push(next);
+    else if (w === "--work-tree" && next !== undefined) tree.workTree = next;
+    else if (w.startsWith("--work-tree=")) tree.workTree = w.slice("--work-tree=".length);
+    else if (w === "--git-dir" && next !== undefined) tree.gitDir = next;
+    else if (w.startsWith("--git-dir=")) tree.gitDir = w.slice("--git-dir=".length);
+    i += GIT_GLOBAL_VALUE_OPTS.has(w) ? 2 : 1;
   }
   const sub = words[i];
   if (!sub) return null;
@@ -2226,7 +2235,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args, dashdash };
+  return { sub, long, short, args, dashdash, tree };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
@@ -2257,12 +2266,29 @@ function gitGlobalConfigs(words) {
   return out;
 }
 
-/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
-function skipsGitHooks(rule, c, g) {
+/**
+ * Whether environment assignments (`NAME=value` words) turn git hooks off: `HUSKY=0`, a
+ * `core.hooksPath` in `GIT_CONFIG_PARAMETERS`, or a `GIT_CONFIG_KEY_n` naming `core.hooksPath`.
+ */
+function envSkipsHooks(rule, assigns) {
+  return assigns.some((w) => {
+    if (w === rule.envAssign) return true;
+    const eq = w.indexOf("=");
+    if (eq < 0) return false;
+    const name = w.slice(0, eq);
+    const value = w.slice(eq + 1).toLowerCase();
+    if (name === "GIT_CONFIG_PARAMETERS") return value.includes(rule.configKey);
+    return /^GIT_CONFIG_KEY_\d+$/.test(name) && value.replace(/['"]/g, "") === rule.configKey;
+  });
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`; `exported` says an earlier `export` already turned them off. */
+function skipsGitHooks(rule, c, g, exported) {
   if (!g) return false;
   if (g.long.has(rule.longFlag)) return true;
   if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
-  if (c.prefix.includes(rule.envAssign)) return true;
+  if (envSkipsHooks(rule, c.prefix)) return true;
+  if (exported && (g.sub === rule.commitSub || g.sub === "push")) return true;
   const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
   if (gitGlobalConfigs(c.words).some(isKey)) return true;
   return g.sub === "config" && g.args.some(isKey);
@@ -2282,12 +2308,12 @@ function runsWords(rule, words) {
  * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
  * `bkit` admin commands), else null.
  */
-function hardRule(c) {
+function hardRule(c, exported) {
   const g = parseGit(c.words);
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_DENY_TABLE) {
     let hit = false;
-    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g, exported);
     else if (rule.kind === "priv") {
       hit = rule.programs.some(
         (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
@@ -2336,11 +2362,14 @@ function optionsAndOperands(words) {
  * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
+  const hooksRule = SHELL_DENY_TABLE.find((r) => r.kind === "git-no-verify");
+  let exported = false;
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
-    const hard = hardRule(c);
+    const hard = hardRule(c, exported);
+    if (c.program === "export" && envSkipsHooks(hooksRule, c.words.slice(1))) exported = true;
     if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
@@ -2443,9 +2472,26 @@ const SHELL_TIER_TABLE = [
     backstop: false,
     kind: "git-path",
     sub: "checkout",
-    needsDashdash: true,
     what: "git checkout of a file",
   },
+  {
+    id: "git-checkout-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "checkout",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git checkout --force",
+  },
+  {
+    id: "git-switch-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "switch",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git switch --force",
+  },
   {
     id: "git-restore-file",
     tier: "lost-work",
@@ -2483,6 +2529,7 @@ const SHELL_TIER_TABLE = [
     kind: "git-sub",
     sub: "branch",
     flags: { short: ["D"] },
+    forcedDelete: true,
     what: "git branch -D",
   },
   {
@@ -2718,6 +2765,12 @@ function gitHasFlag(g, flags) {
   );
 }
 
+/** Whether a parsed `git branch` forces a delete: `-D`, or `-d` / `--delete` with `-f` / `--force`. */
+function forcedBranchDelete(g) {
+  const del = g.short.has("d") || g.long.has("--delete");
+  return g.short.has("D") || (del && (g.short.has("f") || g.long.has("--force")));
+}
+
 const PRODUCTION_BRANCH = "main";
 
 /** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
@@ -2729,12 +2782,14 @@ function productionBranch() {
 
 /**
  * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
- * bare push whose branch is not named, or a refspec whose target is the default branch or a
- * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ * bare or remote-only push whose branch is not named, or a refspec whose target is the default
+ * branch, a release tag (`v1.2`, `refs/tags/v1`), the current branch (`HEAD`, `@`), empty
+ * (`:`) or a wildcard. `--follow-tags` also counts. A push upstream is not read, only the
+ * refspec target.
  */
 function pushIsProduction(g) {
-  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
-  if (g.args.length === 0) return true;
+  if (["--all", "--mirror", "--tags", "--follow-tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length <= 1) return true;
   const branch = productionBranch();
   return g.args.slice(1).some((spec) => {
     const target = spec
@@ -2742,16 +2797,26 @@ function pushIsProduction(g) {
       .split(":")
       .pop()
       .replace(/^refs\/heads\//, "");
-    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+    return (
+      target === branch ||
+      target === "" ||
+      target === "HEAD" ||
+      target === "@" ||
+      target.includes("*") ||
+      target.startsWith("refs/tags/v") ||
+      /^v\d+\.\d+/.test(target)
+    );
   });
 }
 
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
-function gitRuleHits(rule, g) {
+function gitRuleHits(rule, g, ctx, target) {
   if (rule.sub !== g.sub) return false;
   if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
-    if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
+    if (rule.flags && !gitHasFlag(g, rule.flags) && !(rule.forcedDelete && forcedBranchDelete(g))) {
+      return false;
+    }
     const u = rule.unstageOnly;
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
@@ -2765,7 +2830,12 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
     }
-    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
+    if (g.args.length === 0) return false;
+    // a checkout without `--` is a path restore only when an operand is a tracked path, else a branch switch
+    if (rule.sub !== "checkout" || g.dashdash) return true;
+    return (
+      !ctx || typeof ctx.namesTracked !== "function" || ctx.namesTracked(g.args, target) !== false
+    );
   }
   if (rule.kind === "git-switch")
     return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
@@ -2784,7 +2854,7 @@ function gitRuleHits(rule, g) {
 }
 
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
-function tierRuleHits(rule, c, g, ops) {
+function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
     case "git-sub":
     case "git-clean":
@@ -2792,7 +2862,7 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-path":
     case "git-switch":
     case "git-rebase":
-      return Boolean(g) && gitRuleHits(rule, g);
+      return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
         c.words.includes(rule.flag) &&
@@ -2826,30 +2896,62 @@ function tierRuleHits(rule, c, g, ops) {
 }
 
 /** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
-function tierHits(cmds, location) {
+function tierHits(cmds, location, ctx) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+    const base = gitTarget({}, c, g);
     const rule = SHELL_TIER_TABLE.find(
-      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops, ctx, base),
     );
-    if (rule) out.push({ rule, g });
+    if (rule) out.push({ rule, g, target: gitTarget(rule, c, g) });
   }
   return out;
 }
 
+/** A path the guard cannot resolve to one directory: a variable, a command substitution, `~` or a glob. */
+const UNRESOLVABLE_PATH = /[$`~*?]/;
+
+/**
+ * The tree a git row acts on: `undefined` for the cwd, `{ dirs }` (resolved in order against
+ * the cwd) for a `-C` chain, a `--work-tree`, or the path `git worktree remove` names, and
+ * `null` when the guard cannot resolve it (`--git-dir` alone, `GIT_DIR`, a variable or a glob).
+ */
+function gitTarget(rule, c, g) {
+  if (!g) return undefined;
+  const tree = g.tree;
+  const dirs = [...tree.dirs];
+  if (tree.workTree !== null) dirs.push(tree.workTree);
+  else if (tree.gitDir !== null) return null;
+  if ((c.prefix || []).some((w) => /^GIT_(?:DIR|WORK_TREE)=/.test(w))) return null;
+  if (rule.id === "git-worktree-remove-force") {
+    if (g.args[1] === undefined) return null;
+    dirs.push(g.args[1]);
+  }
+  if (dirs.length === 0) return undefined;
+  return dirs.some((d) => UNRESOLVABLE_PATH.test(d)) ? null : { dirs };
+}
+
 /** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
 function rowAtRisk(hit, ctx) {
-  const { rule, g } = hit;
+  const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
+  if (target === null) return true;
   if (rule.id === "git-branch-delete") {
-    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
   if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
   const flags = [...g.short].map((s) => "-" + s);
-  const paths = rule.kind === "git-path" ? g.args : [];
-  return ctx.workAtRisk(paths, flags) !== false;
+  // a checkout without `--` may name a branch or a path, so it checks the whole tree
+  const paths = rule.kind === "git-path" && (g.dashdash || rule.sub !== "checkout") ? g.args : [];
+  return ctx.workAtRisk(paths, flags, target) !== false;
+}
+
+/** Where a hit acts: the call's `location`, or the location of the tree its `-C` / path names. */
+function hitLocation(hit, location, ctx) {
+  if (!hit.target || !ctx || typeof ctx.targetLocation !== "function") return location;
+  return ctx.targetLocation(hit.target) || location;
 }
 
 /** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
@@ -2860,7 +2962,7 @@ function hitTier(hit, location, ctx) {
   if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
   const risk = rowAtRisk(hit, ctx);
   if (rule.tier === "lost-work" && risk) return "hard";
-  return risk || location === "main" ? "refuse-once" : "allow";
+  return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
 /**
@@ -3354,7 +3456,7 @@ function classifyShell(c, host, ctx) {
     });
   }
   const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
-  const hits = tierHits(cmds, guard.location);
+  const hits = tierHits(cmds, guard.location, ctx);
   const rows = hits.map((h) => h.rule);
   const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
@@ -3380,6 +3482,19 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  // the limit hit by the command's own analysis, before the edit analysis can add one
+  const limitHit = st.limit;
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
@@ -3421,25 +3536,14 @@ function classifyShell(c, host, ctx) {
       path: secret.path,
     };
   }
-  if (st.limit) {
+  if (limitHit) {
     return {
       tier: "refuse-once",
-      id: st.limit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
-      what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
+      id: limitHit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
+      what: `a command whose analysis hit a limit (${limitHit}), so it could hide a guarded command`,
     };
   }
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
-  const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
-  if (ledger) {
-    return hardVerdict({
-      id: "ledger-write",
-      what: `a shell write to ${ledger}, a ledger file`,
-      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
-    });
-  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3623,6 +3727,14 @@ function guardLockLive(mainRoot, fid) {
   return false;
 }
 
+/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
+function guardIsMain(info) {
+  return (
+    path.basename(info.commonDir) === ".git" &&
+    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
+  );
+}
+
 /**
  * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
  * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
@@ -3634,9 +3746,7 @@ function guardContext(ctx) {
     const info = guardGit(start);
     if (!info) return guardDefault(start);
     const mainRoot = path.dirname(info.commonDir);
-    const isMain =
-      path.basename(info.commonDir) === ".git" &&
-      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const isMain = guardIsMain(info);
     const slug = path.basename(info.top);
     const fid =
       !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
@@ -3660,7 +3770,7 @@ function guardContext(ctx) {
   }
 }
 
-/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
 function guardRunGit(cwd, args) {
   const env = { ...process.env };
   for (const key of GUARD_GIT_ENV) delete env[key];
@@ -3672,7 +3782,19 @@ function guardRunGit(cwd, args) {
     stdio: ["ignore", "pipe", "ignore"],
   });
   const ok = !run.error && run.status === 0;
-  return { ok, out: ok ? String(run.stdout) : "" };
+  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
+}
+
+/**
+ * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
+ * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
+ * counts as tracked.
+ */
+function guardNamesTrackedPath(cwd, names) {
+  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
+  if (run.failed) return true;
+  if (run.status === 128) return false;
+  return !run.ok || run.out.trim() !== "";
 }
 
 /**
@@ -3698,6 +3820,22 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
+/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
+function guardTargetDir(cwd, target) {
+  return target ? path.resolve(cwd, ...target.dirs) : cwd;
+}
+
+/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
+function guardTargetLocation(cwd, target) {
+  try {
+    const info = guardGit(guardTargetDir(cwd, target));
+    return info ? (guardIsMain(info) ? "main" : "feature") : null;
+  } catch {
+    // an unreadable target gives no location; the caller keeps the call's own
+    return null;
+  }
+}
+
 /** A list of non-empty strings, else an empty list. */
 function guardPrefixList(value) {
   if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
@@ -3732,8 +3870,11 @@ function withGuardContext(ctx) {
     ...ctx,
     guard,
     consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
-    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
-    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+    workAtRisk: (paths, flags, target) =>
+      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
+    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
+    targetLocation: (target) => guardTargetLocation(cwd, target),
+    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
 
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 14d22521e..ef91cd9dc 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -762,6 +762,14 @@ function guardLockLive(mainRoot, fid) {
   return false;
 }
 
+/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
+function guardIsMain(info) {
+  return (
+    path.basename(info.commonDir) === ".git" &&
+    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
+  );
+}
+
 /**
  * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
  * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
@@ -773,9 +781,7 @@ function guardContext(ctx) {
     const info = guardGit(start);
     if (!info) return guardDefault(start);
     const mainRoot = path.dirname(info.commonDir);
-    const isMain =
-      path.basename(info.commonDir) === ".git" &&
-      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const isMain = guardIsMain(info);
     const slug = path.basename(info.top);
     const fid =
       !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
@@ -799,7 +805,7 @@ function guardContext(ctx) {
   }
 }
 
-/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
 function guardRunGit(cwd, args) {
   const env = { ...process.env };
   for (const key of GUARD_GIT_ENV) delete env[key];
@@ -811,7 +817,19 @@ function guardRunGit(cwd, args) {
     stdio: ["ignore", "pipe", "ignore"],
   });
   const ok = !run.error && run.status === 0;
-  return { ok, out: ok ? String(run.stdout) : "" };
+  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
+}
+
+/**
+ * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
+ * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
+ * counts as tracked.
+ */
+function guardNamesTrackedPath(cwd, names) {
+  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
+  if (run.failed) return true;
+  if (run.status === 128) return false;
+  return !run.ok || run.out.trim() !== "";
 }
 
 /**
@@ -837,6 +855,22 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
+/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
+function guardTargetDir(cwd, target) {
+  return target ? path.resolve(cwd, ...target.dirs) : cwd;
+}
+
+/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
+function guardTargetLocation(cwd, target) {
+  try {
+    const info = guardGit(guardTargetDir(cwd, target));
+    return info ? (guardIsMain(info) ? "main" : "feature") : null;
+  } catch {
+    // an unreadable target gives no location; the caller keeps the call's own
+    return null;
+  }
+}
+
 /** A list of non-empty strings, else an empty list. */
 function guardPrefixList(value) {
   if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
@@ -871,8 +905,11 @@ function withGuardContext(ctx) {
     ...ctx,
     guard,
     consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
-    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
-    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+    workAtRisk: (paths, flags, target) =>
+      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
+    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
+    targetLocation: (target) => guardTargetLocation(cwd, target),
+    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
 
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index ad45892c7..93cd8db2e 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -2186,14 +2186,23 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
- * after `--` are positionals; `dashdash` says a `--` was present.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean, tree }`.
+ * Words after `--` are positionals; `dashdash` says a `--` was present. `tree` is the global
+ * options that move git off the cwd: `{ dirs: string[] (every -C), workTree, gitDir }`.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
   let i = 1;
+  const tree = { dirs: [], workTree: null, gitDir: null };
   while (i < words.length && words[i].startsWith("-")) {
-    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+    const w = words[i];
+    const next = words[i + 1];
+    if (w === "-C" && next !== undefined) tree.dirs.push(next);
+    else if (w === "--work-tree" && next !== undefined) tree.workTree = next;
+    else if (w.startsWith("--work-tree=")) tree.workTree = w.slice("--work-tree=".length);
+    else if (w === "--git-dir" && next !== undefined) tree.gitDir = next;
+    else if (w.startsWith("--git-dir=")) tree.gitDir = w.slice("--git-dir=".length);
+    i += GIT_GLOBAL_VALUE_OPTS.has(w) ? 2 : 1;
   }
   const sub = words[i];
   if (!sub) return null;
@@ -2224,7 +2233,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args, dashdash };
+  return { sub, long, short, args, dashdash, tree };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
@@ -2255,12 +2264,29 @@ function gitGlobalConfigs(words) {
   return out;
 }
 
-/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
-function skipsGitHooks(rule, c, g) {
+/**
+ * Whether environment assignments (`NAME=value` words) turn git hooks off: `HUSKY=0`, a
+ * `core.hooksPath` in `GIT_CONFIG_PARAMETERS`, or a `GIT_CONFIG_KEY_n` naming `core.hooksPath`.
+ */
+function envSkipsHooks(rule, assigns) {
+  return assigns.some((w) => {
+    if (w === rule.envAssign) return true;
+    const eq = w.indexOf("=");
+    if (eq < 0) return false;
+    const name = w.slice(0, eq);
+    const value = w.slice(eq + 1).toLowerCase();
+    if (name === "GIT_CONFIG_PARAMETERS") return value.includes(rule.configKey);
+    return /^GIT_CONFIG_KEY_\d+$/.test(name) && value.replace(/['"]/g, "") === rule.configKey;
+  });
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`; `exported` says an earlier `export` already turned them off. */
+function skipsGitHooks(rule, c, g, exported) {
   if (!g) return false;
   if (g.long.has(rule.longFlag)) return true;
   if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
-  if (c.prefix.includes(rule.envAssign)) return true;
+  if (envSkipsHooks(rule, c.prefix)) return true;
+  if (exported && (g.sub === rule.commitSub || g.sub === "push")) return true;
   const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
   if (gitGlobalConfigs(c.words).some(isKey)) return true;
   return g.sub === "config" && g.args.some(isKey);
@@ -2280,12 +2306,12 @@ function runsWords(rule, words) {
  * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
  * `bkit` admin commands), else null.
  */
-function hardRule(c) {
+function hardRule(c, exported) {
   const g = parseGit(c.words);
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_DENY_TABLE) {
     let hit = false;
-    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g, exported);
     else if (rule.kind === "priv") {
       hit = rule.programs.some(
         (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
@@ -2334,11 +2360,14 @@ function optionsAndOperands(words) {
  * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
+  const hooksRule = SHELL_DENY_TABLE.find((r) => r.kind === "git-no-verify");
+  let exported = false;
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
-    const hard = hardRule(c);
+    const hard = hardRule(c, exported);
+    if (c.program === "export" && envSkipsHooks(hooksRule, c.words.slice(1))) exported = true;
     if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
@@ -2441,9 +2470,26 @@ const SHELL_TIER_TABLE = [
     backstop: false,
     kind: "git-path",
     sub: "checkout",
-    needsDashdash: true,
     what: "git checkout of a file",
   },
+  {
+    id: "git-checkout-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "checkout",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git checkout --force",
+  },
+  {
+    id: "git-switch-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "switch",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git switch --force",
+  },
   {
     id: "git-restore-file",
     tier: "lost-work",
@@ -2481,6 +2527,7 @@ const SHELL_TIER_TABLE = [
     kind: "git-sub",
     sub: "branch",
     flags: { short: ["D"] },
+    forcedDelete: true,
     what: "git branch -D",
   },
   {
@@ -2716,6 +2763,12 @@ function gitHasFlag(g, flags) {
   );
 }
 
+/** Whether a parsed `git branch` forces a delete: `-D`, or `-d` / `--delete` with `-f` / `--force`. */
+function forcedBranchDelete(g) {
+  const del = g.short.has("d") || g.long.has("--delete");
+  return g.short.has("D") || (del && (g.short.has("f") || g.long.has("--force")));
+}
+
 const PRODUCTION_BRANCH = "main";
 
 /** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
@@ -2727,12 +2780,14 @@ function productionBranch() {
 
 /**
  * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
- * bare push whose branch is not named, or a refspec whose target is the default branch or a
- * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ * bare or remote-only push whose branch is not named, or a refspec whose target is the default
+ * branch, a release tag (`v1.2`, `refs/tags/v1`), the current branch (`HEAD`, `@`), empty
+ * (`:`) or a wildcard. `--follow-tags` also counts. A push upstream is not read, only the
+ * refspec target.
  */
 function pushIsProduction(g) {
-  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
-  if (g.args.length === 0) return true;
+  if (["--all", "--mirror", "--tags", "--follow-tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length <= 1) return true;
   const branch = productionBranch();
   return g.args.slice(1).some((spec) => {
     const target = spec
@@ -2740,16 +2795,26 @@ function pushIsProduction(g) {
       .split(":")
       .pop()
       .replace(/^refs\/heads\//, "");
-    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+    return (
+      target === branch ||
+      target === "" ||
+      target === "HEAD" ||
+      target === "@" ||
+      target.includes("*") ||
+      target.startsWith("refs/tags/v") ||
+      /^v\d+\.\d+/.test(target)
+    );
   });
 }
 
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
-function gitRuleHits(rule, g) {
+function gitRuleHits(rule, g, ctx, target) {
   if (rule.sub !== g.sub) return false;
   if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
-    if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
+    if (rule.flags && !gitHasFlag(g, rule.flags) && !(rule.forcedDelete && forcedBranchDelete(g))) {
+      return false;
+    }
     const u = rule.unstageOnly;
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
@@ -2763,7 +2828,12 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
     }
-    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
+    if (g.args.length === 0) return false;
+    // a checkout without `--` is a path restore only when an operand is a tracked path, else a branch switch
+    if (rule.sub !== "checkout" || g.dashdash) return true;
+    return (
+      !ctx || typeof ctx.namesTracked !== "function" || ctx.namesTracked(g.args, target) !== false
+    );
   }
   if (rule.kind === "git-switch")
     return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
@@ -2782,7 +2852,7 @@ function gitRuleHits(rule, g) {
 }
 
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
-function tierRuleHits(rule, c, g, ops) {
+function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
     case "git-sub":
     case "git-clean":
@@ -2790,7 +2860,7 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-path":
     case "git-switch":
     case "git-rebase":
-      return Boolean(g) && gitRuleHits(rule, g);
+      return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
         c.words.includes(rule.flag) &&
@@ -2824,30 +2894,62 @@ function tierRuleHits(rule, c, g, ops) {
 }
 
 /** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
-function tierHits(cmds, location) {
+function tierHits(cmds, location, ctx) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+    const base = gitTarget({}, c, g);
     const rule = SHELL_TIER_TABLE.find(
-      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops, ctx, base),
     );
-    if (rule) out.push({ rule, g });
+    if (rule) out.push({ rule, g, target: gitTarget(rule, c, g) });
   }
   return out;
 }
 
+/** A path the guard cannot resolve to one directory: a variable, a command substitution, `~` or a glob. */
+const UNRESOLVABLE_PATH = /[$`~*?]/;
+
+/**
+ * The tree a git row acts on: `undefined` for the cwd, `{ dirs }` (resolved in order against
+ * the cwd) for a `-C` chain, a `--work-tree`, or the path `git worktree remove` names, and
+ * `null` when the guard cannot resolve it (`--git-dir` alone, `GIT_DIR`, a variable or a glob).
+ */
+function gitTarget(rule, c, g) {
+  if (!g) return undefined;
+  const tree = g.tree;
+  const dirs = [...tree.dirs];
+  if (tree.workTree !== null) dirs.push(tree.workTree);
+  else if (tree.gitDir !== null) return null;
+  if ((c.prefix || []).some((w) => /^GIT_(?:DIR|WORK_TREE)=/.test(w))) return null;
+  if (rule.id === "git-worktree-remove-force") {
+    if (g.args[1] === undefined) return null;
+    dirs.push(g.args[1]);
+  }
+  if (dirs.length === 0) return undefined;
+  return dirs.some((d) => UNRESOLVABLE_PATH.test(d)) ? null : { dirs };
+}
+
 /** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
 function rowAtRisk(hit, ctx) {
-  const { rule, g } = hit;
+  const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
+  if (target === null) return true;
   if (rule.id === "git-branch-delete") {
-    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
   if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
   const flags = [...g.short].map((s) => "-" + s);
-  const paths = rule.kind === "git-path" ? g.args : [];
-  return ctx.workAtRisk(paths, flags) !== false;
+  // a checkout without `--` may name a branch or a path, so it checks the whole tree
+  const paths = rule.kind === "git-path" && (g.dashdash || rule.sub !== "checkout") ? g.args : [];
+  return ctx.workAtRisk(paths, flags, target) !== false;
+}
+
+/** Where a hit acts: the call's `location`, or the location of the tree its `-C` / path names. */
+function hitLocation(hit, location, ctx) {
+  if (!hit.target || !ctx || typeof ctx.targetLocation !== "function") return location;
+  return ctx.targetLocation(hit.target) || location;
 }
 
 /** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
@@ -2858,7 +2960,7 @@ function hitTier(hit, location, ctx) {
   if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
   const risk = rowAtRisk(hit, ctx);
   if (rule.tier === "lost-work" && risk) return "hard";
-  return risk || location === "main" ? "refuse-once" : "allow";
+  return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
 /**
@@ -3352,7 +3454,7 @@ function classifyShell(c, host, ctx) {
     });
   }
   const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
-  const hits = tierHits(cmds, guard.location);
+  const hits = tierHits(cmds, guard.location, ctx);
   const rows = hits.map((h) => h.rule);
   const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
@@ -3378,6 +3480,19 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  // the limit hit by the command's own analysis, before the edit analysis can add one
+  const limitHit = st.limit;
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
@@ -3419,25 +3534,14 @@ function classifyShell(c, host, ctx) {
       path: secret.path,
     };
   }
-  if (st.limit) {
+  if (limitHit) {
     return {
       tier: "refuse-once",
-      id: st.limit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
-      what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
+      id: limitHit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
+      what: `a command whose analysis hit a limit (${limitHit}), so it could hide a guarded command`,
     };
   }
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
-  const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
-  if (ledger) {
-    return hardVerdict({
-      id: "ledger-write",
-      what: `a shell write to ${ledger}, a ledger file`,
-      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
-    });
-  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3900,6 +4004,14 @@ function guardLockLive(mainRoot, fid) {
   return false;
 }
 
+/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
+function guardIsMain(info) {
+  return (
+    path.basename(info.commonDir) === ".git" &&
+    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
+  );
+}
+
 /**
  * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
  * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
@@ -3911,9 +4023,7 @@ function guardContext(ctx) {
     const info = guardGit(start);
     if (!info) return guardDefault(start);
     const mainRoot = path.dirname(info.commonDir);
-    const isMain =
-      path.basename(info.commonDir) === ".git" &&
-      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const isMain = guardIsMain(info);
     const slug = path.basename(info.top);
     const fid =
       !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
@@ -3937,7 +4047,7 @@ function guardContext(ctx) {
   }
 }
 
-/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
 function guardRunGit(cwd, args) {
   const env = { ...process.env };
   for (const key of GUARD_GIT_ENV) delete env[key];
@@ -3949,7 +4059,19 @@ function guardRunGit(cwd, args) {
     stdio: ["ignore", "pipe", "ignore"],
   });
   const ok = !run.error && run.status === 0;
-  return { ok, out: ok ? String(run.stdout) : "" };
+  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
+}
+
+/**
+ * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
+ * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
+ * counts as tracked.
+ */
+function guardNamesTrackedPath(cwd, names) {
+  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
+  if (run.failed) return true;
+  if (run.status === 128) return false;
+  return !run.ok || run.out.trim() !== "";
 }
 
 /**
@@ -3975,6 +4097,22 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
+/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
+function guardTargetDir(cwd, target) {
+  return target ? path.resolve(cwd, ...target.dirs) : cwd;
+}
+
+/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
+function guardTargetLocation(cwd, target) {
+  try {
+    const info = guardGit(guardTargetDir(cwd, target));
+    return info ? (guardIsMain(info) ? "main" : "feature") : null;
+  } catch {
+    // an unreadable target gives no location; the caller keeps the call's own
+    return null;
+  }
+}
+
 /** A list of non-empty strings, else an empty list. */
 function guardPrefixList(value) {
   if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
@@ -4009,8 +4147,11 @@ function withGuardContext(ctx) {
     ...ctx,
     guard,
     consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
-    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
-    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+    workAtRisk: (paths, flags, target) =>
+      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
+    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
+    targetLocation: (target) => guardTargetLocation(cwd, target),
+    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
 
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index 348261555..ab80738f1 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -750,6 +750,14 @@ function guardLockLive(mainRoot, fid) {
   return false;
 }
 
+/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
+function guardIsMain(info) {
+  return (
+    path.basename(info.commonDir) === ".git" &&
+    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
+  );
+}
+
 /**
  * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
  * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
@@ -761,9 +769,7 @@ function guardContext(ctx) {
     const info = guardGit(start);
     if (!info) return guardDefault(start);
     const mainRoot = path.dirname(info.commonDir);
-    const isMain =
-      path.basename(info.commonDir) === ".git" &&
-      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const isMain = guardIsMain(info);
     const slug = path.basename(info.top);
     const fid =
       !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
@@ -787,7 +793,7 @@ function guardContext(ctx) {
   }
 }
 
-/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
 function guardRunGit(cwd, args) {
   const env = { ...process.env };
   for (const key of GUARD_GIT_ENV) delete env[key];
@@ -799,7 +805,19 @@ function guardRunGit(cwd, args) {
     stdio: ["ignore", "pipe", "ignore"],
   });
   const ok = !run.error && run.status === 0;
-  return { ok, out: ok ? String(run.stdout) : "" };
+  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
+}
+
+/**
+ * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
+ * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
+ * counts as tracked.
+ */
+function guardNamesTrackedPath(cwd, names) {
+  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
+  if (run.failed) return true;
+  if (run.status === 128) return false;
+  return !run.ok || run.out.trim() !== "";
 }
 
 /**
@@ -825,6 +843,22 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
+/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
+function guardTargetDir(cwd, target) {
+  return target ? path.resolve(cwd, ...target.dirs) : cwd;
+}
+
+/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
+function guardTargetLocation(cwd, target) {
+  try {
+    const info = guardGit(guardTargetDir(cwd, target));
+    return info ? (guardIsMain(info) ? "main" : "feature") : null;
+  } catch {
+    // an unreadable target gives no location; the caller keeps the call's own
+    return null;
+  }
+}
+
 /** A list of non-empty strings, else an empty list. */
 function guardPrefixList(value) {
   if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
@@ -859,8 +893,11 @@ function withGuardContext(ctx) {
     ...ctx,
     guard,
     consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
-    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
-    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+    workAtRisk: (paths, flags, target) =>
+      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
+    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
+    targetLocation: (target) => guardTargetLocation(cwd, target),
+    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
 
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index faeb50f91..25b1f3ab9 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -2176,14 +2176,23 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
- * after `--` are positionals; `dashdash` says a `--` was present.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean, tree }`.
+ * Words after `--` are positionals; `dashdash` says a `--` was present. `tree` is the global
+ * options that move git off the cwd: `{ dirs: string[] (every -C), workTree, gitDir }`.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
   let i = 1;
+  const tree = { dirs: [], workTree: null, gitDir: null };
   while (i < words.length && words[i].startsWith("-")) {
-    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+    const w = words[i];
+    const next = words[i + 1];
+    if (w === "-C" && next !== undefined) tree.dirs.push(next);
+    else if (w === "--work-tree" && next !== undefined) tree.workTree = next;
+    else if (w.startsWith("--work-tree=")) tree.workTree = w.slice("--work-tree=".length);
+    else if (w === "--git-dir" && next !== undefined) tree.gitDir = next;
+    else if (w.startsWith("--git-dir=")) tree.gitDir = w.slice("--git-dir=".length);
+    i += GIT_GLOBAL_VALUE_OPTS.has(w) ? 2 : 1;
   }
   const sub = words[i];
   if (!sub) return null;
@@ -2214,7 +2223,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args, dashdash };
+  return { sub, long, short, args, dashdash, tree };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
@@ -2245,12 +2254,29 @@ function gitGlobalConfigs(words) {
   return out;
 }
 
-/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
-function skipsGitHooks(rule, c, g) {
+/**
+ * Whether environment assignments (`NAME=value` words) turn git hooks off: `HUSKY=0`, a
+ * `core.hooksPath` in `GIT_CONFIG_PARAMETERS`, or a `GIT_CONFIG_KEY_n` naming `core.hooksPath`.
+ */
+function envSkipsHooks(rule, assigns) {
+  return assigns.some((w) => {
+    if (w === rule.envAssign) return true;
+    const eq = w.indexOf("=");
+    if (eq < 0) return false;
+    const name = w.slice(0, eq);
+    const value = w.slice(eq + 1).toLowerCase();
+    if (name === "GIT_CONFIG_PARAMETERS") return value.includes(rule.configKey);
+    return /^GIT_CONFIG_KEY_\d+$/.test(name) && value.replace(/['"]/g, "") === rule.configKey;
+  });
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`; `exported` says an earlier `export` already turned them off. */
+function skipsGitHooks(rule, c, g, exported) {
   if (!g) return false;
   if (g.long.has(rule.longFlag)) return true;
   if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
-  if (c.prefix.includes(rule.envAssign)) return true;
+  if (envSkipsHooks(rule, c.prefix)) return true;
+  if (exported && (g.sub === rule.commitSub || g.sub === "push")) return true;
   const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
   if (gitGlobalConfigs(c.words).some(isKey)) return true;
   return g.sub === "config" && g.args.some(isKey);
@@ -2270,12 +2296,12 @@ function runsWords(rule, words) {
  * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
  * `bkit` admin commands), else null.
  */
-function hardRule(c) {
+function hardRule(c, exported) {
   const g = parseGit(c.words);
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_DENY_TABLE) {
     let hit = false;
-    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g, exported);
     else if (rule.kind === "priv") {
       hit = rule.programs.some(
         (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
@@ -2324,11 +2350,14 @@ function optionsAndOperands(words) {
  * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
+  const hooksRule = SHELL_DENY_TABLE.find((r) => r.kind === "git-no-verify");
+  let exported = false;
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
-    const hard = hardRule(c);
+    const hard = hardRule(c, exported);
+    if (c.program === "export" && envSkipsHooks(hooksRule, c.words.slice(1))) exported = true;
     if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
@@ -2431,9 +2460,26 @@ const SHELL_TIER_TABLE = [
     backstop: false,
     kind: "git-path",
     sub: "checkout",
-    needsDashdash: true,
     what: "git checkout of a file",
   },
+  {
+    id: "git-checkout-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "checkout",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git checkout --force",
+  },
+  {
+    id: "git-switch-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "switch",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git switch --force",
+  },
   {
     id: "git-restore-file",
     tier: "lost-work",
@@ -2471,6 +2517,7 @@ const SHELL_TIER_TABLE = [
     kind: "git-sub",
     sub: "branch",
     flags: { short: ["D"] },
+    forcedDelete: true,
     what: "git branch -D",
   },
   {
@@ -2706,6 +2753,12 @@ function gitHasFlag(g, flags) {
   );
 }
 
+/** Whether a parsed `git branch` forces a delete: `-D`, or `-d` / `--delete` with `-f` / `--force`. */
+function forcedBranchDelete(g) {
+  const del = g.short.has("d") || g.long.has("--delete");
+  return g.short.has("D") || (del && (g.short.has("f") || g.long.has("--force")));
+}
+
 const PRODUCTION_BRANCH = "main";
 
 /** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
@@ -2717,12 +2770,14 @@ function productionBranch() {
 
 /**
  * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
- * bare push whose branch is not named, or a refspec whose target is the default branch or a
- * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ * bare or remote-only push whose branch is not named, or a refspec whose target is the default
+ * branch, a release tag (`v1.2`, `refs/tags/v1`), the current branch (`HEAD`, `@`), empty
+ * (`:`) or a wildcard. `--follow-tags` also counts. A push upstream is not read, only the
+ * refspec target.
  */
 function pushIsProduction(g) {
-  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
-  if (g.args.length === 0) return true;
+  if (["--all", "--mirror", "--tags", "--follow-tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length <= 1) return true;
   const branch = productionBranch();
   return g.args.slice(1).some((spec) => {
     const target = spec
@@ -2730,16 +2785,26 @@ function pushIsProduction(g) {
       .split(":")
       .pop()
       .replace(/^refs\/heads\//, "");
-    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+    return (
+      target === branch ||
+      target === "" ||
+      target === "HEAD" ||
+      target === "@" ||
+      target.includes("*") ||
+      target.startsWith("refs/tags/v") ||
+      /^v\d+\.\d+/.test(target)
+    );
   });
 }
 
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
-function gitRuleHits(rule, g) {
+function gitRuleHits(rule, g, ctx, target) {
   if (rule.sub !== g.sub) return false;
   if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
-    if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
+    if (rule.flags && !gitHasFlag(g, rule.flags) && !(rule.forcedDelete && forcedBranchDelete(g))) {
+      return false;
+    }
     const u = rule.unstageOnly;
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
@@ -2753,7 +2818,12 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
     }
-    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
+    if (g.args.length === 0) return false;
+    // a checkout without `--` is a path restore only when an operand is a tracked path, else a branch switch
+    if (rule.sub !== "checkout" || g.dashdash) return true;
+    return (
+      !ctx || typeof ctx.namesTracked !== "function" || ctx.namesTracked(g.args, target) !== false
+    );
   }
   if (rule.kind === "git-switch")
     return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
@@ -2772,7 +2842,7 @@ function gitRuleHits(rule, g) {
 }
 
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
-function tierRuleHits(rule, c, g, ops) {
+function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
     case "git-sub":
     case "git-clean":
@@ -2780,7 +2850,7 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-path":
     case "git-switch":
     case "git-rebase":
-      return Boolean(g) && gitRuleHits(rule, g);
+      return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
         c.words.includes(rule.flag) &&
@@ -2814,30 +2884,62 @@ function tierRuleHits(rule, c, g, ops) {
 }
 
 /** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
-function tierHits(cmds, location) {
+function tierHits(cmds, location, ctx) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+    const base = gitTarget({}, c, g);
     const rule = SHELL_TIER_TABLE.find(
-      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops, ctx, base),
     );
-    if (rule) out.push({ rule, g });
+    if (rule) out.push({ rule, g, target: gitTarget(rule, c, g) });
   }
   return out;
 }
 
+/** A path the guard cannot resolve to one directory: a variable, a command substitution, `~` or a glob. */
+const UNRESOLVABLE_PATH = /[$`~*?]/;
+
+/**
+ * The tree a git row acts on: `undefined` for the cwd, `{ dirs }` (resolved in order against
+ * the cwd) for a `-C` chain, a `--work-tree`, or the path `git worktree remove` names, and
+ * `null` when the guard cannot resolve it (`--git-dir` alone, `GIT_DIR`, a variable or a glob).
+ */
+function gitTarget(rule, c, g) {
+  if (!g) return undefined;
+  const tree = g.tree;
+  const dirs = [...tree.dirs];
+  if (tree.workTree !== null) dirs.push(tree.workTree);
+  else if (tree.gitDir !== null) return null;
+  if ((c.prefix || []).some((w) => /^GIT_(?:DIR|WORK_TREE)=/.test(w))) return null;
+  if (rule.id === "git-worktree-remove-force") {
+    if (g.args[1] === undefined) return null;
+    dirs.push(g.args[1]);
+  }
+  if (dirs.length === 0) return undefined;
+  return dirs.some((d) => UNRESOLVABLE_PATH.test(d)) ? null : { dirs };
+}
+
 /** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
 function rowAtRisk(hit, ctx) {
-  const { rule, g } = hit;
+  const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
+  if (target === null) return true;
   if (rule.id === "git-branch-delete") {
-    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
   if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
   const flags = [...g.short].map((s) => "-" + s);
-  const paths = rule.kind === "git-path" ? g.args : [];
-  return ctx.workAtRisk(paths, flags) !== false;
+  // a checkout without `--` may name a branch or a path, so it checks the whole tree
+  const paths = rule.kind === "git-path" && (g.dashdash || rule.sub !== "checkout") ? g.args : [];
+  return ctx.workAtRisk(paths, flags, target) !== false;
+}
+
+/** Where a hit acts: the call's `location`, or the location of the tree its `-C` / path names. */
+function hitLocation(hit, location, ctx) {
+  if (!hit.target || !ctx || typeof ctx.targetLocation !== "function") return location;
+  return ctx.targetLocation(hit.target) || location;
 }
 
 /** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
@@ -2848,7 +2950,7 @@ function hitTier(hit, location, ctx) {
   if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
   const risk = rowAtRisk(hit, ctx);
   if (rule.tier === "lost-work" && risk) return "hard";
-  return risk || location === "main" ? "refuse-once" : "allow";
+  return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
 /**
@@ -3342,7 +3444,7 @@ function classifyShell(c, host, ctx) {
     });
   }
   const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
-  const hits = tierHits(cmds, guard.location);
+  const hits = tierHits(cmds, guard.location, ctx);
   const rows = hits.map((h) => h.rule);
   const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
@@ -3368,6 +3470,19 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  // the limit hit by the command's own analysis, before the edit analysis can add one
+  const limitHit = st.limit;
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
@@ -3409,25 +3524,14 @@ function classifyShell(c, host, ctx) {
       path: secret.path,
     };
   }
-  if (st.limit) {
+  if (limitHit) {
     return {
       tier: "refuse-once",
-      id: st.limit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
-      what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
+      id: limitHit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
+      what: `a command whose analysis hit a limit (${limitHit}), so it could hide a guarded command`,
     };
   }
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
-  const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
-  if (ledger) {
-    return hardVerdict({
-      id: "ledger-write",
-      what: `a shell write to ${ledger}, a ledger file`,
-      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
-    });
-  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3611,6 +3715,14 @@ function guardLockLive(mainRoot, fid) {
   return false;
 }
 
+/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
+function guardIsMain(info) {
+  return (
+    path.basename(info.commonDir) === ".git" &&
+    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
+  );
+}
+
 /**
  * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
  * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
@@ -3622,9 +3734,7 @@ function guardContext(ctx) {
     const info = guardGit(start);
     if (!info) return guardDefault(start);
     const mainRoot = path.dirname(info.commonDir);
-    const isMain =
-      path.basename(info.commonDir) === ".git" &&
-      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const isMain = guardIsMain(info);
     const slug = path.basename(info.top);
     const fid =
       !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
@@ -3648,7 +3758,7 @@ function guardContext(ctx) {
   }
 }
 
-/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
 function guardRunGit(cwd, args) {
   const env = { ...process.env };
   for (const key of GUARD_GIT_ENV) delete env[key];
@@ -3660,7 +3770,19 @@ function guardRunGit(cwd, args) {
     stdio: ["ignore", "pipe", "ignore"],
   });
   const ok = !run.error && run.status === 0;
-  return { ok, out: ok ? String(run.stdout) : "" };
+  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
+}
+
+/**
+ * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
+ * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
+ * counts as tracked.
+ */
+function guardNamesTrackedPath(cwd, names) {
+  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
+  if (run.failed) return true;
+  if (run.status === 128) return false;
+  return !run.ok || run.out.trim() !== "";
 }
 
 /**
@@ -3686,6 +3808,22 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
+/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
+function guardTargetDir(cwd, target) {
+  return target ? path.resolve(cwd, ...target.dirs) : cwd;
+}
+
+/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
+function guardTargetLocation(cwd, target) {
+  try {
+    const info = guardGit(guardTargetDir(cwd, target));
+    return info ? (guardIsMain(info) ? "main" : "feature") : null;
+  } catch {
+    // an unreadable target gives no location; the caller keeps the call's own
+    return null;
+  }
+}
+
 /** A list of non-empty strings, else an empty list. */
 function guardPrefixList(value) {
   if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
@@ -3720,8 +3858,11 @@ function withGuardContext(ctx) {
     ...ctx,
     guard,
     consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
-    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
-    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+    workAtRisk: (paths, flags, target) =>
+      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
+    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
+    targetLocation: (target) => guardTargetLocation(cwd, target),
+    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
 
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 7bffa3a77..4cd6feb5d 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -759,6 +759,14 @@ function guardLockLive(mainRoot, fid) {
   return false;
 }
 
+/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
+function guardIsMain(info) {
+  return (
+    path.basename(info.commonDir) === ".git" &&
+    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
+  );
+}
+
 /**
  * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
  * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
@@ -770,9 +778,7 @@ function guardContext(ctx) {
     const info = guardGit(start);
     if (!info) return guardDefault(start);
     const mainRoot = path.dirname(info.commonDir);
-    const isMain =
-      path.basename(info.commonDir) === ".git" &&
-      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const isMain = guardIsMain(info);
     const slug = path.basename(info.top);
     const fid =
       !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
@@ -796,7 +802,7 @@ function guardContext(ctx) {
   }
 }
 
-/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
 function guardRunGit(cwd, args) {
   const env = { ...process.env };
   for (const key of GUARD_GIT_ENV) delete env[key];
@@ -808,7 +814,19 @@ function guardRunGit(cwd, args) {
     stdio: ["ignore", "pipe", "ignore"],
   });
   const ok = !run.error && run.status === 0;
-  return { ok, out: ok ? String(run.stdout) : "" };
+  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
+}
+
+/**
+ * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
+ * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
+ * counts as tracked.
+ */
+function guardNamesTrackedPath(cwd, names) {
+  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
+  if (run.failed) return true;
+  if (run.status === 128) return false;
+  return !run.ok || run.out.trim() !== "";
 }
 
 /**
@@ -834,6 +852,22 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
+/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
+function guardTargetDir(cwd, target) {
+  return target ? path.resolve(cwd, ...target.dirs) : cwd;
+}
+
+/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
+function guardTargetLocation(cwd, target) {
+  try {
+    const info = guardGit(guardTargetDir(cwd, target));
+    return info ? (guardIsMain(info) ? "main" : "feature") : null;
+  } catch {
+    // an unreadable target gives no location; the caller keeps the call's own
+    return null;
+  }
+}
+
 /** A list of non-empty strings, else an empty list. */
 function guardPrefixList(value) {
   if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
@@ -868,8 +902,11 @@ function withGuardContext(ctx) {
     ...ctx,
     guard,
     consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
-    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
-    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+    workAtRisk: (paths, flags, target) =>
+      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
+    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
+    targetLocation: (target) => guardTargetLocation(cwd, target),
+    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
 
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 0af7948ed..7b301e369 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -1262,14 +1262,23 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
- * after `--` are positionals; `dashdash` says a `--` was present.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean, tree }`.
+ * Words after `--` are positionals; `dashdash` says a `--` was present. `tree` is the global
+ * options that move git off the cwd: `{ dirs: string[] (every -C), workTree, gitDir }`.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
   let i = 1;
+  const tree = { dirs: [], workTree: null, gitDir: null };
   while (i < words.length && words[i].startsWith("-")) {
-    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+    const w = words[i];
+    const next = words[i + 1];
+    if (w === "-C" && next !== undefined) tree.dirs.push(next);
+    else if (w === "--work-tree" && next !== undefined) tree.workTree = next;
+    else if (w.startsWith("--work-tree=")) tree.workTree = w.slice("--work-tree=".length);
+    else if (w === "--git-dir" && next !== undefined) tree.gitDir = next;
+    else if (w.startsWith("--git-dir=")) tree.gitDir = w.slice("--git-dir=".length);
+    i += GIT_GLOBAL_VALUE_OPTS.has(w) ? 2 : 1;
   }
   const sub = words[i];
   if (!sub) return null;
@@ -1300,7 +1309,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args, dashdash };
+  return { sub, long, short, args, dashdash, tree };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
@@ -1331,12 +1340,29 @@ function gitGlobalConfigs(words) {
   return out;
 }
 
-/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
-function skipsGitHooks(rule, c, g) {
+/**
+ * Whether environment assignments (`NAME=value` words) turn git hooks off: `HUSKY=0`, a
+ * `core.hooksPath` in `GIT_CONFIG_PARAMETERS`, or a `GIT_CONFIG_KEY_n` naming `core.hooksPath`.
+ */
+function envSkipsHooks(rule, assigns) {
+  return assigns.some((w) => {
+    if (w === rule.envAssign) return true;
+    const eq = w.indexOf("=");
+    if (eq < 0) return false;
+    const name = w.slice(0, eq);
+    const value = w.slice(eq + 1).toLowerCase();
+    if (name === "GIT_CONFIG_PARAMETERS") return value.includes(rule.configKey);
+    return /^GIT_CONFIG_KEY_\d+$/.test(name) && value.replace(/['"]/g, "") === rule.configKey;
+  });
+}
+
+/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`; `exported` says an earlier `export` already turned them off. */
+function skipsGitHooks(rule, c, g, exported) {
   if (!g) return false;
   if (g.long.has(rule.longFlag)) return true;
   if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
-  if (c.prefix.includes(rule.envAssign)) return true;
+  if (envSkipsHooks(rule, c.prefix)) return true;
+  if (exported && (g.sub === rule.commitSub || g.sub === "push")) return true;
   const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
   if (gitGlobalConfigs(c.words).some(isKey)) return true;
   return g.sub === "config" && g.args.some(isKey);
@@ -1356,12 +1382,12 @@ function runsWords(rule, words) {
  * `SHELL_DENY_TABLE` (skipped hooks, privilege escalation, publish, repo delete, the two
  * `bkit` admin commands), else null.
  */
-function hardRule(c) {
+function hardRule(c, exported) {
   const g = parseGit(c.words);
   const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_DENY_TABLE) {
     let hit = false;
-    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
+    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g, exported);
     else if (rule.kind === "priv") {
       hit = rule.programs.some(
         (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
@@ -1410,11 +1436,14 @@ function optionsAndOperands(words) {
  * `{ id, what, fix }` for a blocked command, else null.
  */
 function denyRule(cmds) {
+  const hooksRule = SHELL_DENY_TABLE.find((r) => r.kind === "git-no-verify");
+  let exported = false;
   for (const c of cmds) {
     const denied = gitDenyRule(c.words);
     if (denied) return denied;
     const { short, long, operands: ops } = optionsAndOperands(c.words);
-    const hard = hardRule(c);
+    const hard = hardRule(c, exported);
+    if (c.program === "export" && envSkipsHooks(hooksRule, c.words.slice(1))) exported = true;
     if (hard) return hard;
     for (const rule of SHELL_DENY_TABLE) {
       // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
@@ -1517,9 +1546,26 @@ const SHELL_TIER_TABLE = [
     backstop: false,
     kind: "git-path",
     sub: "checkout",
-    needsDashdash: true,
     what: "git checkout of a file",
   },
+  {
+    id: "git-checkout-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "checkout",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git checkout --force",
+  },
+  {
+    id: "git-switch-force",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-sub",
+    sub: "switch",
+    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
+    what: "git switch --force",
+  },
   {
     id: "git-restore-file",
     tier: "lost-work",
@@ -1557,6 +1603,7 @@ const SHELL_TIER_TABLE = [
     kind: "git-sub",
     sub: "branch",
     flags: { short: ["D"] },
+    forcedDelete: true,
     what: "git branch -D",
   },
   {
@@ -1792,6 +1839,12 @@ function gitHasFlag(g, flags) {
   );
 }
 
+/** Whether a parsed `git branch` forces a delete: `-D`, or `-d` / `--delete` with `-f` / `--force`. */
+function forcedBranchDelete(g) {
+  const del = g.short.has("d") || g.long.has("--delete");
+  return g.short.has("D") || (del && (g.short.has("f") || g.long.has("--force")));
+}
+
 const PRODUCTION_BRANCH = "main";
 
 /** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
@@ -1803,12 +1856,14 @@ function productionBranch() {
 
 /**
  * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
- * bare push whose branch is not named, or a refspec whose target is the default branch or a
- * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ * bare or remote-only push whose branch is not named, or a refspec whose target is the default
+ * branch, a release tag (`v1.2`, `refs/tags/v1`), the current branch (`HEAD`, `@`), empty
+ * (`:`) or a wildcard. `--follow-tags` also counts. A push upstream is not read, only the
+ * refspec target.
  */
 function pushIsProduction(g) {
-  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
-  if (g.args.length === 0) return true;
+  if (["--all", "--mirror", "--tags", "--follow-tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length <= 1) return true;
   const branch = productionBranch();
   return g.args.slice(1).some((spec) => {
     const target = spec
@@ -1816,16 +1871,26 @@ function pushIsProduction(g) {
       .split(":")
       .pop()
       .replace(/^refs\/heads\//, "");
-    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+    return (
+      target === branch ||
+      target === "" ||
+      target === "HEAD" ||
+      target === "@" ||
+      target.includes("*") ||
+      target.startsWith("refs/tags/v") ||
+      /^v\d+\.\d+/.test(target)
+    );
   });
 }
 
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
-function gitRuleHits(rule, g) {
+function gitRuleHits(rule, g, ctx, target) {
   if (rule.sub !== g.sub) return false;
   if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
-    if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
+    if (rule.flags && !gitHasFlag(g, rule.flags) && !(rule.forcedDelete && forcedBranchDelete(g))) {
+      return false;
+    }
     const u = rule.unstageOnly;
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
@@ -1839,7 +1904,12 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
     }
-    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
+    if (g.args.length === 0) return false;
+    // a checkout without `--` is a path restore only when an operand is a tracked path, else a branch switch
+    if (rule.sub !== "checkout" || g.dashdash) return true;
+    return (
+      !ctx || typeof ctx.namesTracked !== "function" || ctx.namesTracked(g.args, target) !== false
+    );
   }
   if (rule.kind === "git-switch")
     return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
@@ -1858,7 +1928,7 @@ function gitRuleHits(rule, g) {
 }
 
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
-function tierRuleHits(rule, c, g, ops) {
+function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
     case "git-sub":
     case "git-clean":
@@ -1866,7 +1936,7 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-path":
     case "git-switch":
     case "git-rebase":
-      return Boolean(g) && gitRuleHits(rule, g);
+      return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
       return (
         c.words.includes(rule.flag) &&
@@ -1900,30 +1970,62 @@ function tierRuleHits(rule, c, g, ops) {
 }
 
 /** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
-function tierHits(cmds, location) {
+function tierHits(cmds, location, ctx) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
+    const base = gitTarget({}, c, g);
     const rule = SHELL_TIER_TABLE.find(
-      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops, ctx, base),
     );
-    if (rule) out.push({ rule, g });
+    if (rule) out.push({ rule, g, target: gitTarget(rule, c, g) });
   }
   return out;
 }
 
+/** A path the guard cannot resolve to one directory: a variable, a command substitution, `~` or a glob. */
+const UNRESOLVABLE_PATH = /[$`~*?]/;
+
+/**
+ * The tree a git row acts on: `undefined` for the cwd, `{ dirs }` (resolved in order against
+ * the cwd) for a `-C` chain, a `--work-tree`, or the path `git worktree remove` names, and
+ * `null` when the guard cannot resolve it (`--git-dir` alone, `GIT_DIR`, a variable or a glob).
+ */
+function gitTarget(rule, c, g) {
+  if (!g) return undefined;
+  const tree = g.tree;
+  const dirs = [...tree.dirs];
+  if (tree.workTree !== null) dirs.push(tree.workTree);
+  else if (tree.gitDir !== null) return null;
+  if ((c.prefix || []).some((w) => /^GIT_(?:DIR|WORK_TREE)=/.test(w))) return null;
+  if (rule.id === "git-worktree-remove-force") {
+    if (g.args[1] === undefined) return null;
+    dirs.push(g.args[1]);
+  }
+  if (dirs.length === 0) return undefined;
+  return dirs.some((d) => UNRESOLVABLE_PATH.test(d)) ? null : { dirs };
+}
+
 /** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
 function rowAtRisk(hit, ctx) {
-  const { rule, g } = hit;
+  const { rule, g, target } = hit;
   if (rule.always || !ctx) return true;
+  if (target === null) return true;
   if (rule.id === "git-branch-delete") {
-    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
   }
   if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
   const flags = [...g.short].map((s) => "-" + s);
-  const paths = rule.kind === "git-path" ? g.args : [];
-  return ctx.workAtRisk(paths, flags) !== false;
+  // a checkout without `--` may name a branch or a path, so it checks the whole tree
+  const paths = rule.kind === "git-path" && (g.dashdash || rule.sub !== "checkout") ? g.args : [];
+  return ctx.workAtRisk(paths, flags, target) !== false;
+}
+
+/** Where a hit acts: the call's `location`, or the location of the tree its `-C` / path names. */
+function hitLocation(hit, location, ctx) {
+  if (!hit.target || !ctx || typeof ctx.targetLocation !== "function") return location;
+  return ctx.targetLocation(hit.target) || location;
 }
 
 /** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
@@ -1934,7 +2036,7 @@ function hitTier(hit, location, ctx) {
   if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
   const risk = rowAtRisk(hit, ctx);
   if (rule.tier === "lost-work" && risk) return "hard";
-  return risk || location === "main" ? "refuse-once" : "allow";
+  return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
 }
 
 /**
@@ -2428,7 +2530,7 @@ function classifyShell(c, host, ctx) {
     });
   }
   const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
-  const hits = tierHits(cmds, guard.location);
+  const hits = tierHits(cmds, guard.location, ctx);
   const rows = hits.map((h) => h.rule);
   const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
@@ -2454,6 +2556,19 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  // the limit hit by the command's own analysis, before the edit analysis can add one
+  const limitHit = st.limit;
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   const consumer = (ctx && ctx.consumerRules) || {};
   const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
@@ -2495,25 +2610,14 @@ function classifyShell(c, host, ctx) {
       path: secret.path,
     };
   }
-  if (st.limit) {
+  if (limitHit) {
     return {
       tier: "refuse-once",
-      id: st.limit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
-      what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
+      id: limitHit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
+      what: `a command whose analysis hit a limit (${limitHit}), so it could hide a guarded command`,
     };
   }
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
-  const found = edits !== null && hasEditEvidence(edits);
-  const ledger =
-    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
-  if (ledger) {
-    return hardVerdict({
-      id: "ledger-write",
-      what: `a shell write to ${ledger}, a ledger file`,
-      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
-    });
-  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -2697,6 +2801,14 @@ function guardLockLive(mainRoot, fid) {
   return false;
 }
 
+/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
+function guardIsMain(info) {
+  return (
+    path.basename(info.commonDir) === ".git" &&
+    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
+  );
+}
+
 /**
  * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
  * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
@@ -2708,9 +2820,7 @@ function guardContext(ctx) {
     const info = guardGit(start);
     if (!info) return guardDefault(start);
     const mainRoot = path.dirname(info.commonDir);
-    const isMain =
-      path.basename(info.commonDir) === ".git" &&
-      fs.realpathSync(info.top) === fs.realpathSync(mainRoot);
+    const isMain = guardIsMain(info);
     const slug = path.basename(info.top);
     const fid =
       !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
@@ -2734,7 +2844,7 @@ function guardContext(ctx) {
   }
 }
 
-/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
 function guardRunGit(cwd, args) {
   const env = { ...process.env };
   for (const key of GUARD_GIT_ENV) delete env[key];
@@ -2746,7 +2856,19 @@ function guardRunGit(cwd, args) {
     stdio: ["ignore", "pipe", "ignore"],
   });
   const ok = !run.error && run.status === 0;
-  return { ok, out: ok ? String(run.stdout) : "" };
+  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
+}
+
+/**
+ * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
+ * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
+ * counts as tracked.
+ */
+function guardNamesTrackedPath(cwd, names) {
+  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
+  if (run.failed) return true;
+  if (run.status === 128) return false;
+  return !run.ok || run.out.trim() !== "";
 }
 
 /**
@@ -2772,6 +2894,22 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
+/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
+function guardTargetDir(cwd, target) {
+  return target ? path.resolve(cwd, ...target.dirs) : cwd;
+}
+
+/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
+function guardTargetLocation(cwd, target) {
+  try {
+    const info = guardGit(guardTargetDir(cwd, target));
+    return info ? (guardIsMain(info) ? "main" : "feature") : null;
+  } catch {
+    // an unreadable target gives no location; the caller keeps the call's own
+    return null;
+  }
+}
+
 /** A list of non-empty strings, else an empty list. */
 function guardPrefixList(value) {
   if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
@@ -2806,8 +2944,11 @@ function withGuardContext(ctx) {
     ...ctx,
     guard,
     consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
-    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
-    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+    workAtRisk: (paths, flags, target) =>
+      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
+    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
+    targetLocation: (target) => guardTargetLocation(cwd, target),
+    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
   };
 }
 
