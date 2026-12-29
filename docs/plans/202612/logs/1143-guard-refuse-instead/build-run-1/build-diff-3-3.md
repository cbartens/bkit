diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index a4e757483..8746069a7 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -14,10 +14,11 @@
 //   1. ENVELOPE. stdin is `{ conversationId, toolCall: { name, args }, workspacePaths }`;
 //      the command is `args.CommandLine`.
 //   2. OUTPUT. stdout is `{ decision, reason }`. deny → `deny` (private-key reads too);
-//      ask (the production tier, and `.env` reads through the read tool) → Antigravity's own
-//      `ask`, which prompts the human; refuse-once commands and the shell-as-edit advisory
-//      deny the call once with the advisory as the reason, because only a deny's reason
-//      reaches the model — the agent's retry goes through and a refuse-once retry is logged.
+//      ask (the production tier) → Antigravity's own `ask`, which prompts the human;
+//      refuse-once commands, `.env` reads through the read tool and the shell-as-edit
+//      advisory deny the call once with the advisory as the reason, because only a deny's
+//      reason reaches the model — the agent's retry goes through and a refuse-once retry is
+//      logged.
 //
 // REGISTRATION: `.agents/plugins/bkit/hooks.json`, matcher `view_file|read_file|run_command`.
 // See .bkit/providers.md § Permissions / auto-approve.
@@ -1501,19 +1502,9 @@ function shellCommands(text, st = newEvidence()) {
   return out;
 }
 
-// --- Shell edit and network-allowlist detection: spliced into the Claude, Cursor, Codex and
-// Antigravity guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it,
-// and `parseGit` from `guardrails-deny.js` spliced beside it.
-
-/**
- * True when some parsed command (`shellCommands`) INVOKES curl or wget, including inside
- * `sh -c '…'`, `$(…)`, backticks and `( … )`.
- *
- * A token that only appears as an argument (`grep -n 'curl' file`) is not a program.
- */
-function usesFetch(cmds) {
-  return cmds.some((c) => c.program === "curl" || c.program === "wget");
-}
+// --- Shell edit detection: spliced into the Claude, Cursor, Codex and Antigravity guardrails
+// hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
+// `guardrails-deny.js` spliced beside it.
 
 // --- Shell edit evidence -----------------------------------------------------
 //
@@ -1936,96 +1927,6 @@ function shellEditAdvisory(ev) {
   return lines.join("\n");
 }
 
-/** Repo-relative path of the install-written network allowlist every host's hook reads. */
-const NETWORK_ALLOWLIST_FILE = path.join(".bkit", "allowlist.json");
-
-/**
- * The network allowlist file for a hook call: walking up from each of `dirs` in turn,
- * the first `.bkit/allowlist.json` found. A directory holding `.git` (the repo root)
- * ends that walk. null when none is found.
- */
-function findNetworkAllowlist(dirs) {
-  for (const start of dirs) {
-    let dir = path.resolve(start);
-    for (;;) {
-      const file = path.join(dir, NETWORK_ALLOWLIST_FILE);
-      if (fs.existsSync(file)) return file;
-      const parent = path.dirname(dir);
-      if (parent === dir || fs.existsSync(path.join(dir, ".git"))) break;
-      dir = parent;
-    }
-  }
-  return null;
-}
-
-/**
- * Hosts come from `.bkit/allowlist.json`, the one install-written artifact carrying the
- * resolved network allowlist (the shipped egress registry union the consumer's
- * `allowed-domains`); every host's hook reads it, found from the hook call's
- * directories (`hookContext`). There is NO hardcoded fallback list: absent or unreadable,
- * this returns empty and every host is treated as unknown.
- */
-function loadNetworkAllowlistBases(dirs) {
-  const bases = new Set();
-  try {
-    const p = findNetworkAllowlist(dirs);
-    if (p) {
-      const doc = JSON.parse(fs.readFileSync(p, "utf8"));
-      const domains = Array.isArray(doc.domains) ? doc.domains : [];
-      for (const d of domains) {
-        const b = String(d).replace(/^\*\./, "").trim();
-        if (b) bases.add(b);
-      }
-    }
-  } catch {
-    /* corrupt allowlist → empty set: every host reads as unknown; never crashes */
-  }
-  return bases;
-}
-
-/**
- * The HOST of every `http(s)://…` URL in the words of the parsed curl / wget commands
- * (`usesFetch`); a URL in another command or inside its quoted text is not fetched.
- *
- * Strict: only an explicit scheme counts; a scheme-less token (`./deploy.sh`,
- * `pkg.json`) is never read as a URL.
- */
-function extractUrlHosts(cmds) {
-  const hosts = [];
-  const words = cmds.filter((c) => usesFetch([c])).flatMap((c) => c.words);
-  for (const m of words.join(" ").matchAll(/\bhttps?:\/\/([^\s"'`\\|;&<>()]+)/gi)) {
-    // Authority ends at the first /, ? or #.
-    let authority = m[1].split(/[/?#]/)[0];
-    // Strip userinfo — `https://github.com@evil.tld/` is a request to evil.tld.
-    const at = authority.lastIndexOf("@");
-    if (at >= 0) authority = authority.slice(at + 1);
-    // Strip port.
-    authority = authority.split(":")[0];
-    if (authority) hosts.push(authority.toLowerCase());
-  }
-  return hosts;
-}
-
-/** Suffix match on host labels — `github.com` covers `api.github.com`, not `github.com.evil.tld`. */
-function hostMatchesBase(host, base) {
-  const b = String(base).toLowerCase();
-  return host === b || host.endsWith("." + b);
-}
-
-/**
- * True when EVERY URL the parsed commands fetch targets an allowlisted host.
- *
- * Only each URL's host is consulted, never the rest of the command (query params,
- * headers). No parseable URL, or any host off the list → false. `dirs` locate the
- * allowlist (`hookContext`).
- */
-function curlWgetHostAllowed(cmds, dirs) {
-  const hosts = extractUrlHosts(cmds);
-  if (hosts.length === 0) return false;
-  const bases = loadNetworkAllowlistBases(dirs);
-  return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
-}
-
 // --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
 // source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
 // splits their words with `operands` from the same file.
@@ -2174,8 +2075,8 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[] }`. Words after `--`
- * are positionals.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
+ * after `--` are positionals; `dashdash` says a `--` was present.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
@@ -2190,12 +2091,14 @@ function parseGit(words) {
   const short = new Set();
   const args = [];
   let positionalOnly = false;
+  let dashdash = false;
   for (let j = i + 1; j < words.length; j++) {
     const w = words[j];
     if (positionalOnly || w === "-" || !w.startsWith("-")) {
       args.push(w);
     } else if (w === "--") {
       positionalOnly = true;
+      dashdash = true;
     } else if (w.startsWith("--")) {
       const name = w.split("=")[0];
       long.add(name);
@@ -2210,7 +2113,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args };
+  return { sub, long, short, args, dashdash };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
@@ -2356,10 +2259,10 @@ function denyRule(cmds) {
 }
 
 // --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
-// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
-// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// source). Each host maps a tier to its own output shape and wording. Needs `fs` and `path`
+// in scope, `shellCommands` from `guardrails-cmd.js` (plus optional `shellEditTargets` from
 // `guardrails-shell.js`), and `parseGit`, `runsWords` and `denyRule` from `guardrails-deny.js`,
-// above it.
+// above it. Also holds the network-allowlist check for curl / wget and `webfetch`.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
@@ -2369,6 +2272,11 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
  * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
  * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
+ * then; with nothing at risk both run in a feature worktree and are refused once in the main
+ * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
+ * A failed or timed-out check counts as at risk, and so does an absent one, except that a
+ * row's `noCheckTier` is the tier of a call that carries no check at all.
  */
 const SHELL_TIER_TABLE = [
   {
@@ -2416,9 +2324,29 @@ const SHELL_TIER_TABLE = [
     worktreeShort: "W",
     what: "git restore of the whole tree",
   },
+  {
+    id: "git-checkout-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "checkout",
+    needsDashdash: true,
+    what: "git checkout of a file",
+  },
+  {
+    id: "git-restore-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "restore",
+    noCheckTier: "refuse-once",
+    unstageOnly: { long: "--staged", short: "S", worktreeLong: "--worktree", worktreeShort: "W" },
+    what: "git restore of a file",
+  },
   {
     id: "git-stash-drop",
     tier: "lost-work",
+    always: true,
     backstop: false,
     kind: "git-sub",
     sub: "stash",
@@ -2456,6 +2384,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-clean-plain",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-clean",
     sub: "clean",
@@ -2470,6 +2399,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-restore",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "restore",
@@ -2479,11 +2409,52 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-reset",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "reset",
     what: "git reset",
   },
+  {
+    id: "git-stash-push",
+    tier: "refuse-once",
+    cleanup: true,
+    backstop: false,
+    kind: "git-sub",
+    sub: "stash",
+    arg0: ["push", "save"],
+    bare: true,
+    what: "git stash push",
+  },
+  {
+    id: "git-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "switch",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "git-checkout-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "checkout",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "decisions-apply-owner",
+    tier: "allow",
+    backstop: false,
+    kind: "decisions-owner",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["decisions", "apply"],
+    flag: "--by=owner",
+    what: "bkit decisions apply --by=owner",
+  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -2627,8 +2598,19 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
     }
-    return !rule.arg0 || rule.arg0.includes(g.args[0]);
+    return (
+      !rule.arg0 || rule.arg0.includes(g.args[0]) || (rule.bare === true && g.args[0] === undefined)
+    );
+  }
+  if (rule.kind === "git-path") {
+    const u = rule.unstageOnly;
+    if (u && (g.long.has(u.long) || g.short.has(u.short))) {
+      if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
+    }
+    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
   }
+  if (rule.kind === "git-switch")
+    return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
   if (rule.kind === "git-clean") {
     if (g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong)) return false;
     return (g.short.has(rule.forceShort) || g.long.has(rule.forceLong)) === rule.forced;
@@ -2649,8 +2631,19 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-sub":
     case "git-clean":
     case "git-tree":
+    case "git-path":
+    case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g);
+    case "decisions-owner":
+      return (
+        c.words.includes(rule.flag) &&
+        c.words.some((w, i) => {
+          const base = programName(w);
+          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+        })
+      );
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -2674,18 +2667,44 @@ function tierRuleHits(rule, c, g, ops) {
   }
 }
 
-/** The `SHELL_TIER_TABLE` row each parsed command matches first, in command order. */
-function tierRules(cmds) {
+/** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
+function tierHits(cmds, location) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
-    const rule = SHELL_TIER_TABLE.find((r) => tierRuleHits(r, c, g, ops));
-    if (rule) out.push(rule);
+    const rule = SHELL_TIER_TABLE.find(
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+    );
+    if (rule) out.push({ rule, g });
   }
   return out;
 }
 
+/** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
+function rowAtRisk(hit, ctx) {
+  const { rule, g } = hit;
+  if (rule.always || !ctx) return true;
+  if (rule.id === "git-branch-delete") {
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+  }
+  if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
+  const flags = [...g.short].map((s) => "-" + s);
+  const paths = rule.kind === "git-path" ? g.args : [];
+  return ctx.workAtRisk(paths, flags) !== false;
+}
+
+/** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
+function hitTier(hit, location, ctx) {
+  const rule = hit.rule;
+  if (rule.tier !== "lost-work" && !rule.cleanup) return rule.tier;
+  // a caller with no check at all gets the row's `noCheckTier`; a check that fails counts as at risk
+  if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
+  const risk = rowAtRisk(hit, ctx);
+  if (rule.tier === "lost-work" && risk) return "hard";
+  return risk || location === "main" ? "refuse-once" : "allow";
+}
+
 /**
  * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
  * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
@@ -2988,6 +3007,106 @@ function substitutedIntoFetch(cmds, inner) {
   );
 }
 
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
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -3002,9 +3121,12 @@ function hardVerdict(parts) {
  *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
- * A lost-work row is hard unless `ctx.workAtRisk === false`, then refuse-once. `edits` is
- * the evidence from `shellEditTargets`. `host` is the hook's host; `ctx` is the call's
- * `{ cwd, root, dirs, workAtRisk? }` (`hookContext`).
+ * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
+ * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
+ * cleanup row runs in a feature worktree and is refused once in the main checkout
+ * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -3028,13 +3150,23 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER send a .env file or its values off the machine.",
     });
   }
-  const rows = tierRules(cmds);
-  const atRisk = !ctx || ctx.workAtRisk !== false;
-  const lost = rows.find((r) => r.tier === "lost-work");
-  if (lost && atRisk) {
+  const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
+  const hits = tierHits(cmds, guard.location);
+  const rows = hits.map((h) => h.rule);
+  const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
+  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
+  if (ownerApply && guard.mode === "managed") {
     return hardVerdict({
-      id: lost.id,
-      what: lost.what,
+      id: ownerApply.id,
+      what: ownerApply.what,
+      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
+    });
+  }
+  const lostAt = tiers.indexOf("hard");
+  if (lostAt >= 0) {
+    return hardVerdict({
+      id: rows[lostAt].id,
+      what: rows[lostAt].what,
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
@@ -3052,7 +3184,7 @@ function classifyShell(c, host, ctx) {
       id: production.id,
       what: `${production.program} ${production.subcommands[0]}`,
     };
-  const once = rows.find((r) => r.tier === "refuse-once" || r.tier === "lost-work");
+  const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
       tier: "refuse-once",
@@ -3077,10 +3209,9 @@ function classifyShell(c, host, ctx) {
       what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
     };
   }
-  if (typeof usesFetch !== "function" || typeof shellEditTargets !== "function") return null;
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = shellEditTargets(cmds, st);
-  const found = hasEditEvidence(edits);
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3093,25 +3224,61 @@ function classifyShell(c, host, ctx) {
   return found ? { tier: "edit", edits } : null;
 }
 
-// --- Secret-file read tier: identical in the Cursor and Google Antigravity guardrails hooks
-// (bkit renders it from one source). Claude's settings.json `Read(...)` rows and opencode's
-// `permission.read` map list fewer key names; each host maps a tier to its own output
-// shape and wording. Needs `secretFileKind` from `guardrails-tiers.js` above it.
+// --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
+// hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
+// opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
+// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
+// `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it.
 
 /**
  * The read tier for a file path (`/` or `\` separated), first match wins:
- *   `{ tier: "deny", path }` — a private-key file (`mayNameKeyFile`);
- *   `{ tier: "ask", path }`  — an env / secrets file: `.env`, `.env.*` except `.env.example`;
- *   null                     — nothing to say.
+ *   `{ tier: "hard", path }`        — a private-key file (`mayNameKeyFile`);
+ *   `{ tier: "refuse-once", path }` — an env / secrets file: `.env`, `.env.*` except
+ *                                     `.env.example`;
+ *   null                            — nothing to say.
  */
 function classifyRead(filePath) {
   const p = String(filePath || "").replace(/\\/g, "/");
   const kind = secretFileKind(p);
-  if (kind === "key") return { tier: "deny", path: p };
-  if (kind === "env") return { tier: "ask", path: p };
+  if (kind === "key") return { tier: "hard", path: p };
+  if (kind === "env") return { tier: "refuse-once", path: p };
   return null;
 }
 
+/**
+ * `{ allow, reason }` for a classified read: a key file is refused on every call; an env file
+ * is refused on the first call and runs on the identical retry in the same session, which is
+ * logged. `call` is `{ hookCtx, session, agent }` (`hookCtx` from `hookContext`). On the retry
+ * `reason` is empty unless the retry log failed.
+ */
+function readVerdict(v, host, call) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  if (v.tier === "hard") {
+    return {
+      allow: false,
+      reason: `Blocked by bkit ${label} guardrails: reading private-key material is denied.\nNEVER read ${v.path}.\nAsk the user to supply what you need without putting the key in this conversation.`,
+    };
+  }
+  const ctx = withGuardContext(call.hookCtx);
+  const text = `bkit ${label} guardrails: reading ${v.path} may expose secrets.\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.`;
+  return holdOrRetry(
+    "guardrails",
+    call.session,
+    JSON.stringify(["read", ctx.cwd || "", v.path]),
+    text,
+    {
+      host,
+      session: call.session,
+      agent: call.agent,
+      cwd: ctx.cwd,
+      fid: ctx.guard.fid,
+      rule: "env-read",
+      command: `read ${v.path}`,
+    },
+    ctx.guard,
+  );
+}
+
 // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
 // it from one source); the Claude, Codex, Cursor and OpenCode guardrails hooks also include
 // it for the hold-once functions (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`,
@@ -3599,9 +3766,54 @@ function guardContext(ctx) {
   }
 }
 
-/** `ctx` with its guard context under `guard`. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+function guardRunGit(cwd, args) {
+  const env = { ...process.env };
+  for (const key of GUARD_GIT_ENV) delete env[key];
+  const run = require("node:child_process").spawnSync("git", args, {
+    cwd,
+    env,
+    encoding: "utf-8",
+    timeout: 2000,
+    stdio: ["ignore", "pipe", "ignore"],
+  });
+  const ok = !run.error && run.status === 0;
+  return { ok, out: ok ? String(run.stdout) : "" };
+}
+
+/**
+ * Whether a destructive git command would throw away work: `git status` lists any change in
+ * `paths` (the whole tree when empty). A failed or timed-out check, no repository, and
+ * `flags` holding `-x` or `-X` (a clean that also removes ignored files) count as at risk.
+ */
+function guardWorkAtRisk(cwd, paths, flags) {
+  if ((flags || []).some((f) => f === "-x" || f === "-X")) return true;
+  const args = ["status", "--porcelain=v1", "--untracked-files=normal"];
+  if (paths && paths.length > 0) args.push("--", ...paths);
+  const run = guardRunGit(cwd, args);
+  if (!run.ok) return true;
+  return run.out.trim() !== "";
+}
+
+/** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
+function guardBranchAtRisk(cwd, names) {
+  return (names || []).some((name) => {
+    if (guardRunGit(cwd, ["merge-base", "--is-ancestor", name, "HEAD"]).ok) return false;
+    const remote = guardRunGit(cwd, ["branch", "-r", "--contains", name]);
+    return !remote.ok || remote.out.trim() === "";
+  });
+}
+
+/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
-  return { ...ctx, guard: guardContext(ctx) };
+  const guard = guardContext(ctx);
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
+  return {
+    ...ctx,
+    guard,
+    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
+    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+  };
 }
 
 // --- Guard retry log: shared across all five guardrails hooks (bkit renders it from one
@@ -3722,20 +3934,17 @@ const SHELL_TOOL_NAMES = new Set(["run_command", "RunCommand", "Bash", "bash", "
  */
 const READ_TOOL_NAMES = new Set(["view_file", "read_file", "Read"]);
 
-/** A read's decision: deny private-key material, ask on an env / secrets file, else null. */
-function decideRead(filePath) {
+/** A read's decision: deny private-key material every time, an env / secrets file once, else null. */
+function decideRead(filePath, p) {
   const v = classifyRead(filePath);
   if (!v) return null;
-  if (v.tier === "deny") {
-    return {
-      decision: "deny",
-      reason: `Blocked by bkit Antigravity guardrails: reading private-key material is denied.\nNEVER read ${v.path}.\nAsk the user to supply what you need without putting the key in this conversation.`,
-    };
-  }
-  return {
-    decision: "ask",
-    reason: `bkit Antigravity guardrails: reading ${v.path} may expose secrets. Prefer direnv or documented non-secret examples.`,
-  };
+  const read = readVerdict(v, "antigravity", {
+    hookCtx: hookContext(p),
+    session: p.session_id,
+    agent: p.agent_id,
+  });
+  if (!read.allow) return { decision: "deny", reason: read.reason };
+  return { decision: "allow" };
 }
 
 /**
@@ -3749,7 +3958,7 @@ function bkitGuardrails(payload) {
   const tool = p.tool_name;
   const input = p.tool_input || {};
   if (READ_TOOL_NAMES.has(tool))
-    return decideRead(input.AbsolutePath ?? input.Path ?? input.file_path);
+    return decideRead(input.AbsolutePath ?? input.Path ?? input.file_path, p);
   if (!SHELL_TOOL_NAMES.has(tool)) return null;
   const raw = shellCommandText(input.CommandLine ?? input.command);
   if (typeof raw !== "string") return null;
diff --git a/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index bba1fc9c6..ca859015d 100644
--- a/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -14,10 +14,11 @@
 //   1. ENVELOPE. stdin is `{ conversationId, toolCall: { name, args }, workspacePaths }`;
 //      the command is `args.CommandLine`.
 //   2. OUTPUT. stdout is `{ decision, reason }`. deny → `deny` (private-key reads too);
-//      ask (the production tier, and `.env` reads through the read tool) → Antigravity's own
-//      `ask`, which prompts the human; refuse-once commands and the shell-as-edit advisory
-//      deny the call once with the advisory as the reason, because only a deny's reason
-//      reaches the model — the agent's retry goes through and a refuse-once retry is logged.
+//      ask (the production tier) → Antigravity's own `ask`, which prompts the human;
+//      refuse-once commands, `.env` reads through the read tool and the shell-as-edit
+//      advisory deny the call once with the advisory as the reason, because only a deny's
+//      reason reaches the model — the agent's retry goes through and a refuse-once retry is
+//      logged.
 //
 // REGISTRATION: `.agents/plugins/bkit/hooks.json`, matcher `view_file|read_file|run_command`.
 // See .bkit/providers.md § Permissions / auto-approve.
@@ -80,20 +81,17 @@ const SHELL_TOOL_NAMES = new Set(["run_command", "RunCommand", "Bash", "bash", "
  */
 const READ_TOOL_NAMES = new Set(["view_file", "read_file", "Read"]);
 
-/** A read's decision: deny private-key material, ask on an env / secrets file, else null. */
-function decideRead(filePath) {
+/** A read's decision: deny private-key material every time, an env / secrets file once, else null. */
+function decideRead(filePath, p) {
   const v = classifyRead(filePath);
   if (!v) return null;
-  if (v.tier === "deny") {
-    return {
-      decision: "deny",
-      reason: `Blocked by bkit Antigravity guardrails: reading private-key material is denied.\nNEVER read ${v.path}.\nAsk the user to supply what you need without putting the key in this conversation.`,
-    };
-  }
-  return {
-    decision: "ask",
-    reason: `bkit Antigravity guardrails: reading ${v.path} may expose secrets. Prefer direnv or documented non-secret examples.`,
-  };
+  const read = readVerdict(v, "antigravity", {
+    hookCtx: hookContext(p),
+    session: p.session_id,
+    agent: p.agent_id,
+  });
+  if (!read.allow) return { decision: "deny", reason: read.reason };
+  return { decision: "allow" };
 }
 
 /**
@@ -107,7 +105,7 @@ function bkitGuardrails(payload) {
   const tool = p.tool_name;
   const input = p.tool_input || {};
   if (READ_TOOL_NAMES.has(tool))
-    return decideRead(input.AbsolutePath ?? input.Path ?? input.file_path);
+    return decideRead(input.AbsolutePath ?? input.Path ?? input.file_path, p);
   if (!SHELL_TOOL_NAMES.has(tool)) return null;
   const raw = shellCommandText(input.CommandLine ?? input.command);
   if (typeof raw !== "string") return null;
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 739699448..fd21d11ea 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -327,7 +327,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 | `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor `guardrails` | curl / wget URL-host allowlist checks against `.bkit/allowlist.json` (`usesFetch`, `curlWgetHostAllowed`) and shell-as-edit-channel detection (`KNOWN_WRITERS`, `shellEditTargets`, `shellEditAdvisory`, `isQuietLiteral` keeping `/dev/`, `/tmp/`, `/private/tmp/`, `/var/folders/` and `/var/tmp/` silent) |
 | `guardrails-deny.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_DENY_TABLE`, git parsing (`parseGit`), `gitDenyRule`, `denyRule` |
 | `guardrails-tiers.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_TIER_TABLE` (lost-work, refuse-once, production and allow rows), `secretFileKind` over `mayNameKeyFile`, `shellSecretRead`, private-key exposure denies, and `classifyShell` precedence |
-| `guardrails-read.js` | Antigravity, Cursor `guardrails` | `classifyRead` over `secretFileKind`: deny a private-key file (`mayNameKeyFile`), ask `.env` / `.env.*` (not `.env.example`) |
+| `guardrails-read.js` | Claude Code (`Read`), Cursor, Antigravity, OpenCode (`read`) `guardrails` | `classifyRead` over `secretFileKind`: hard deny a private-key file (`mayNameKeyFile`), refuse `.env` / `.env.*` (not `.env.example`) once; `readVerdict` holds the first call and runs the identical retry |
 | `preflight-tracker.sh` | Claude, Cursor `preflight` | Tracker guard: GitHub (REST), Linear (GraphQL) and Jira (`bkit issues fetch`) key / issue checks, `bkit:auto` + terminal-by-category guards; a session with no issue id is unguarded; a non-digit `GITHUB_ISSUE_ID` or an unknown `bkit.tracker.default` fails |
 | `preflight-rules.sh` | Claude, Cursor `preflight` | the two rules-read advisory sentences (startup, and after a compaction when the payload's `source` is `compact`) and their `emit_context` call, merged into the one SessionStart JSON document |
 | `session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules` | the startup and post-compaction rules-read advisory sentences (`RULES_READ_ADVISORY`, `RULES_COMPACT_ADVISORY`) plus the session helpers (`rulesReadAdviceOnce`, `rulesCompactAdvice`, `rearmRulesCompactAdvice`, per-user OS-temp state with in-process fallback, 24h GC) |
diff --git a/.bkit/core/.claude/hooks/bkit-guardrails.cjs b/.bkit/core/.claude/hooks/bkit-guardrails.cjs
index 3c2c00698..b351c6c29 100644
--- a/.bkit/core/.claude/hooks/bkit-guardrails.cjs
+++ b/.bkit/core/.claude/hooks/bkit-guardrails.cjs
@@ -3,7 +3,7 @@
 //
 // Twin of `.cursor/hooks/bkit-guardrails.cjs` and `.codex/hooks/bkit-guardrails.cjs`: bkit
 // generates the same shell parser and `classifyShell` tiers into all of them at install.
-// Wired from `.claude/settings.json` → PreToolUse, matcher `Bash`.
+// Wired from `.claude/settings.json` → PreToolUse, matcher `Bash|Read`.
 //
 // SCOPE — the shell checks a command-PREFIX permission table cannot express:
 //
@@ -16,6 +16,8 @@
 //   3. SHELL-AS-EDIT-CHANNEL. `sed -i` and redirection into a source file bypass every
 //      pre-edit gate (GateGuard only sees Edit/Write/MultiEdit). Detection parses the
 //      target path.
+//   4. READ TOOL. A `Read` of a private-key file is denied every time, one of an env or
+//      secrets file once.
 //
 // VERDICTS — prints `permissionDecision: "deny"` for deny-tier commands and for the first
 // call of a refuse-once command (its identical retry in the same session prints nothing),
@@ -56,6 +58,8 @@ const crypto = require("node:crypto");
 
 // {{BKIT_PART guardrails-tiers.js}}
 
+// {{BKIT_PART guardrails-read.js}}
+
 // {{BKIT_PART guardrails-context.js}}
 
 // {{BKIT_PART antigravity-hook.js}}
@@ -68,13 +72,28 @@ if (typeof lexShell !== "function") {
 
 const SHELL_TOOL_NAMES = new Set(["Bash", "bash"]);
 
+/** A `Read` of a private-key file is denied every time, an env file once; else `null`. */
+function decideRead(payload) {
+  const input = payload.tool_input || {};
+  const v = classifyRead(input.file_path);
+  if (!v) return null;
+  const read = readVerdict(v, "claude", {
+    hookCtx: hookContext(payload),
+    session: payload.session_id,
+    agent: payload.agent_id,
+  });
+  if (!read.allow) return { verdict: "deny", reason: read.reason };
+  return read.reason ? { context: read.reason } : null;
+}
+
 /**
  * Entry point — pure. Returns `{ verdict: "deny" | "ask", reason }` for a command the
- * deny, ask or secret tier catches, `{ context }` when bkit has advice about this call,
- * or `null` when it does not.
+ * deny, ask or secret tier catches or a `Read` it refuses, `{ context }` when bkit has
+ * advice about this call, or `null` when it does not.
  */
 function bkitGuardrails(payload) {
   if (!payload || typeof payload !== "object") return null;
+  if (payload.tool_name === "Read") return decideRead(payload);
   if (!SHELL_TOOL_NAMES.has(payload.tool_name)) return null;
   const input = payload.tool_input || {};
   const cmd = shellCommandText(input.command);
diff --git a/.bkit/core/.cursor/hooks/bkit-guardrails.cjs b/.bkit/core/.cursor/hooks/bkit-guardrails.cjs
index 8ee35b9c0..64fe9cb39 100644
--- a/.bkit/core/.cursor/hooks/bkit-guardrails.cjs
+++ b/.bkit/core/.cursor/hooks/bkit-guardrails.cjs
@@ -4,8 +4,8 @@
 //
 // Wired from `.cursor/hooks.json`:
 //   - beforeShellExecution → force-push / recursive-rm / dangerous git+gh; shell reads of
-//     .env / private-key files ask
-//   - preToolUse (Read|TabRead) → .env ask; private-key deny
+//     .env / private-key files refused
+//   - preToolUse (Read|TabRead) → .env refused once; private-key deny
 //
 // Output: JSON `{ permission: "allow"|"ask"|"deny", user_message?, agent_message? }`
 // Exit 0 always on a decided permission. failClosed:true in hooks.json blocks on crash.
@@ -122,20 +122,17 @@ function decideShell(cmd, hookCtx, session) {
   }
 }
 
-/** @param {string} filePath */
-function decideRead(filePath) {
+/**
+ * @param {string} filePath
+ * @param {{ cwd?: string, root?: string, dirs: string[] }} hookCtx the call's directories (`hookContext`)
+ * @param {string | undefined} session
+ */
+function decideRead(filePath, hookCtx, session) {
   const v = classifyRead(filePath);
   if (!v) return allow();
-  if (v.tier === "deny") {
-    return deny(
-      "Blocked: reading private-key material is denied by bkit Cursor guardrails.",
-      `NEVER read ${v.path}.\nAsk the user to supply what you need without putting the key in this conversation.`,
-    );
-  }
-  return ask(
-    "bkit Cursor guardrails: confirm reading an env or secrets file.",
-    `Reading ${v.path} may expose secrets.\nPrefer direnv or documented non-secret examples.`,
-  );
+  const read = readVerdict(v, "cursor", { hookCtx, session });
+  if (!read.allow) return deny(read.reason);
+  return read.reason ? { permission: "allow", agent_message: read.reason } : allow();
 }
 
 /**
@@ -168,12 +165,20 @@ function bkitGuardrails(payload) {
       input.target_file ||
       input.targetFile ||
       "";
-    return decideRead(String(filePath));
+    return decideRead(
+      String(filePath),
+      hookContext(payload),
+      payload.session_id || payload.conversation_id,
+    );
   }
 
   // beforeReadFile may put path at top level
   if (typeof payload.path === "string" && !payload.command) {
-    return decideRead(payload.path);
+    return decideRead(
+      payload.path,
+      hookContext(payload),
+      payload.session_id || payload.conversation_id,
+    );
   }
 
   return null;
diff --git a/.bkit/core/.opencode/plugin/bkit-guardrails.js b/.bkit/core/.opencode/plugin/bkit-guardrails.js
index 0b4673522..e018106f8 100644
--- a/.bkit/core/.opencode/plugin/bkit-guardrails.js
+++ b/.bkit/core/.opencode/plugin/bkit-guardrails.js
@@ -1,6 +1,8 @@
 // bkit-guardrails.js — bkit shell deny and refuse-once gates for opencode.
 //
-// Fires before every terminal command (`shell` in v2, `bash` before v2) and evaluates the
+// Fires before every `read` and `webfetch` call (an env file and a host off the network
+// allowlist are refused once, a private-key file every time) and before every terminal
+// command (`shell` in v2, `bash` before v2), and evaluates the
 // tiers through `classifyShell` using the shared quote-aware parser (`shell-lex.js`,
 // `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
 // production-tier commands throw every time; a refuse-once command throws on its first call
@@ -41,6 +43,8 @@ const SHELL_TOOLS = new Set(["shell", "bash"]);
 
 // {{BKIT_PART guardrails-tiers.js}}
 
+// {{BKIT_PART guardrails-read.js}}
+
 // {{BKIT_PART guardrails-context.js}}
 
 // {{BKIT_PART antigravity-hook.js}}
@@ -51,14 +55,64 @@ if (typeof lexShell !== "function") {
   throw new Error("bkit: unrendered hook template");
 }
 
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
 /**
  * Takes the tool name, its arguments and optional session id; returns the refusal text
- * for a command `classifyShell` blocks or holds once, or null when allowed.
+ * for a command `classifyShell` blocks or holds once, a `read` or `webfetch` it refuses,
+ * or null when allowed.
  */
 function bkitGuardrails(toolName, args, sessionID) {
-  if (!SHELL_TOOLS.has(toolName)) return null;
   const input = args && typeof args === "object" ? args : null;
   if (!input) return null;
+  if (toolName === "read") return guardRead(input, sessionID);
+  if (toolName === "webfetch") return guardFetch(input, sessionID);
+  if (!SHELL_TOOLS.has(toolName)) return null;
   const cmd = shellCommandText(input.command);
   if (typeof cmd !== "string") return null;
   const c = cmd.trim();
diff --git a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
index 4ed915d95..044c56594 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
@@ -93,11 +93,14 @@ describe("antigravity guardrails.cjs — secret-file reads (view_file + read_fil
         ).toBe("deny");
       });
 
-      it("hands env / secrets files to Antigravity's own approval prompt", () => {
+      it("refuses env / secrets files once, then lets the identical retry run", () => {
         for (const file of [".env", ".bkit/.env", ".env.local"]) {
-          const r = view(path.join(GENERATED, file), newConversation(), tool);
-          expect({ file, decision: r.decision }).toEqual({ file, decision: "ask" });
-          expect(r.reason).toContain("secrets");
+          const conversation = newConversation();
+          const first = view(path.join(GENERATED, file), conversation, tool);
+          expect({ file, decision: first.decision }).toEqual({ file, decision: "deny" });
+          expect(first.reason).toContain("secrets");
+          const retry = view(path.join(GENERATED, file), conversation, tool);
+          expect({ file, decision: retry.decision }).toEqual({ file, decision: "allow" });
         }
       });
 
diff --git a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
index 2c215da0d..bd86bb66b 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
@@ -605,12 +605,12 @@ describe("cursor guardrails.cjs — shell reads of secret files", () => {
 });
 
 describe("cursor guardrails.cjs — read", () => {
-  it("denies private-key reads and asks on .env", () => {
+  it("denies private-key reads and refuses .env once", () => {
     expect(run({ tool_name: "Read", tool_input: { path: "certs/server.pem" } }).permission).toBe(
       "deny",
     );
-    expect(run({ tool_name: "Read", tool_input: { path: ".env" } }).permission).toBe("ask");
-    expect(run({ tool_name: "Read", tool_input: { path: ".env.local" } }).permission).toBe("ask");
+    expect(run({ tool_name: "Read", tool_input: { path: ".env" } }).permission).toBe("deny");
+    expect(run({ tool_name: "Read", tool_input: { path: ".env.local" } }).permission).toBe("deny");
     expect(run({ tool_name: "Read", tool_input: { path: ".env.example" } }).permission).toBe(
       "allow",
     );
@@ -729,17 +729,50 @@ describe("cursor guardrails.cjs — shell edit advice for known writers", () =>
       { command: "yq -i '.a = 1' src/w-yq.yaml", targets: ["src/w-yq.yaml"] },
       { command: "yq eval -i '.a = 1' src/w-yq-eval.yaml", targets: ["src/w-yq-eval.yaml"] },
       { command: "dd if=/dev/zero of=src/w-dd.ts count=1", targets: ["src/w-dd.ts"] },
+    ];
+    const checkoutCases: typeof cases = [
       { command: "git checkout -- src/w-checkout.ts", targets: ["src/w-checkout.ts"] },
       { command: "git checkout HEAD -- src/w-checkout2.ts", targets: ["src/w-checkout2.ts"] },
     ];
-    for (const { command, targets, notTargets = [] } of cases) {
-      const r = advise(command, dir);
-      expect({ command, permission: r.permission }).toEqual({ command, permission: "allow" });
-      expect({ command, named: NAMED.test(r.text) }).toEqual({ command, named: true });
-      for (const t of targets)
-        expect({ command, t, named: r.text.includes(t) }).toEqual({ command, t, named: true });
-      for (const t of notTargets)
-        expect({ command, t, named: r.text.includes(t) }).toEqual({ command, t, named: false });
+    // A file checkout runs in a feature worktree of a real repo, where an untouched path is not at risk.
+    const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-cursor-repo-")));
+    const gitIn = (cwd: string, args: string[]) => {
+      const run = spawnSync("git", args, { cwd, encoding: "utf-8" });
+      expect({ args, status: run.status, err: run.stderr }).toMatchObject({ status: 0 });
+    };
+    gitIn(repo, ["init", "-q", "-b", "main"]);
+    gitIn(repo, ["config", "user.email", "t@example.com"]);
+    gitIn(repo, ["config", "user.name", "T"]);
+    fs.writeFileSync(path.join(repo, ".gitignore"), ".worktrees/\n");
+    fs.writeFileSync(path.join(repo, "a.txt"), "a\n");
+    gitIn(repo, ["add", "."]);
+    gitIn(repo, ["commit", "-q", "-m", "init"]);
+    gitIn(repo, [
+      "worktree",
+      "add",
+      "-q",
+      path.join(".worktrees", "1143-demo"),
+      "-b",
+      "feat/1143-demo",
+    ]);
+    const feature = path.join(repo, ".worktrees", "1143-demo");
+    try {
+      for (const [cwd, group] of [
+        [dir, cases],
+        [feature, checkoutCases],
+      ] as const) {
+        for (const { command, targets, notTargets = [] } of group) {
+          const r = advise(command, cwd);
+          expect({ command, permission: r.permission }).toEqual({ command, permission: "allow" });
+          expect({ command, named: NAMED.test(r.text) }).toEqual({ command, named: true });
+          for (const t of targets)
+            expect({ command, t, named: r.text.includes(t) }).toEqual({ command, t, named: true });
+          for (const t of notTargets)
+            expect({ command, t, named: r.text.includes(t) }).toEqual({ command, t, named: false });
+        }
+      }
+    } finally {
+      fs.rmSync(repo, { recursive: true, force: true });
     }
     // Patches name their files inside their body, which is not read: a warning, no names.
     for (const command of ["patch -p1 < fix.patch", "git apply fix.patch", "cat x | git apply"]) {
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index b76b0e1a3..ae93e106d 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -619,7 +619,7 @@ describe("guardrails deny tier — Claude Code and OpenCode", () => {
     }
   });
 
-  it("the rendered OpenCode guardrails plugin excludes GateGuard checklists and KNOWN_WRITERS", () => {
+  it("the rendered OpenCode guardrails plugin excludes GateGuard checklists and KNOWN_WRITERS and checks webfetch against the allowlist", () => {
     const rendered = fs.readFileSync(OPENCODE, "utf-8");
     const template = fs.readFileSync(
       path.resolve(".bkit/core/.opencode/plugin/bkit-guardrails.js"),
@@ -635,8 +635,8 @@ describe("guardrails deny tier — Claude Code and OpenCode", () => {
     expect(rendered).not.toContain("reuseChecklist");
     expect(rendered).not.toContain("KNOWN_WRITERS");
     expect(rendered).not.toContain("function shellEditTargets(");
-    expect(rendered).not.toContain("function curlWgetHostAllowed(");
-    expect(rendered).not.toContain("allowlist.json");
+    expect(rendered).toContain("function curlWgetHostAllowed(");
+    expect(rendered).toContain("allowlist.json");
   });
 });
 
@@ -1125,6 +1125,173 @@ it("bkit tests jump is refused once on every host", async () => {
   expect(await verdictByHost("bkit tests jump")).toEqual(ALL("ask"));
 });
 
+/** A scratch hold-once store folder, removed after `use` returns. */
+function withState<T>(use: (state: string) => T): T {
+  const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-read-state-"));
+  try {
+    return use(state);
+  } finally {
+    fs.rmSync(state, { recursive: true, force: true });
+  }
+}
+
+type ReadResult = { decision: string; raw: string };
+
+/** One Claude `Read` call: the permission decision (`allow` when the hook printed none). */
+function claudeRead(repo: string, state: string, session: string, file: string): ReadResult {
+  const out = callHook(CLAUDE, repo, state, {
+    hook_event_name: "PreToolUse",
+    tool_name: "Read",
+    tool_input: { file_path: file },
+    cwd: repo,
+    session_id: session,
+  });
+  const decision = out.hookSpecificOutput?.permissionDecision;
+  return { decision: String(decision ?? "allow"), raw: out.raw };
+}
+
+/** One Cursor `Read` call. */
+function cursorRead(repo: string, state: string, session: string, file: string): ReadResult {
+  const out = callHook(CURSOR, repo, state, {
+    hook_event_name: "preToolUse",
+    tool_name: "Read",
+    tool_input: { path: file },
+    cwd: repo,
+    workspace_roots: [repo],
+    session_id: session,
+  });
+  return { decision: String(out.permission ?? "allow"), raw: out.raw };
+}
+
+/** One Antigravity `view_file` or `read_file` call. */
+function agRead(
+  repo: string,
+  state: string,
+  conversation: string,
+  tool: "view_file" | "read_file",
+  file: string,
+): ReadResult {
+  const args = { view_file: { AbsolutePath: file }, read_file: { Path: file } }[tool];
+  const out = callHook(ANTIGRAVITY, repo, state, {
+    conversationId: conversation,
+    toolCall: { name: tool, args },
+    workspacePaths: [repo],
+  });
+  return { decision: String(out.decision ?? "allow"), raw: out.raw };
+}
+
+it("read tier — Claude Code refuses a .env Read once, then allows the retry", () => {
+  withState((state) => {
+    const repo = makeRepo();
+    runs += 1;
+    const session = `gr-parity-read-claude-${process.pid}-${runs}`;
+    const read = (file: string) => claudeRead(repo, state, session, file);
+    const env = path.join(repo, ".env");
+    const first = read(env);
+    expect(first.decision).toBe("deny");
+    expect(first.raw).toContain(RETRY_MARKER);
+    expect(read(env).decision).toBe("allow");
+    // a different env file is refused again; the retry of the first did not clear it
+    const other = read(path.join(repo, ".env.local"));
+    expect(other.decision).toBe("deny");
+    expect(other.raw).toContain(RETRY_MARKER);
+    // a private-key file is a hard deny: refused every time, with no retry line
+    const key = path.join(repo, "certs", "server.pem");
+    for (const attempt of [1, 2]) {
+      const hard = read(key);
+      expect({ attempt, decision: hard.decision }).toEqual({ attempt, decision: "deny" });
+      expect(hard.raw).not.toContain(RETRY_MARKER);
+    }
+    expect(read(path.join(repo, ".env.example")).decision).toBe("allow");
+  });
+});
+
+it("read tier — Cursor and Antigravity refuse a .env read once", () => {
+  withState((state) => {
+    const repo = makeRepo();
+    const env = path.join(repo, ".env");
+    runs += 1;
+    const cursorSession = `gr-parity-read-cursor-${process.pid}-${runs}`;
+    const cursorFirst = cursorRead(repo, state, cursorSession, env);
+    expect(cursorFirst.decision).toBe("deny");
+    expect(cursorFirst.raw).toContain(RETRY_MARKER);
+    expect(cursorRead(repo, state, cursorSession, env).decision).toBe("allow");
+
+    for (const tool of ["view_file", "read_file"] as const) {
+      const conversation = `gr-parity-read-ag-${process.pid}-${runs}-${tool}`;
+      const first = agRead(repo, state, conversation, tool, env);
+      expect({ tool, decision: first.decision }).toEqual({ tool, decision: "deny" });
+      expect(first.raw).toContain(RETRY_MARKER);
+      expect(agRead(repo, state, conversation, tool, env).decision).toBe("allow");
+    }
+  });
+});
+
+it("read tier — OpenCode refuses a .env read and an off-allowlist webfetch once", async () => {
+  const { v1, v2 } = await opencodeHooks();
+  runs += 1;
+  const session = `gr-parity-read-oc-${process.pid}-${runs}-${Math.random().toString(36).slice(2)}`;
+  const envFile = path.join(GENERATED, ".env");
+  const probes = [
+    { name: "read", tool: "read", args: { filePath: envFile } },
+    { name: "webfetch", tool: "webfetch", args: { url: "https://example.invalid/x" } },
+  ];
+  for (const probe of probes) {
+    const calls = {
+      v2: () =>
+        settle(() =>
+          v2({
+            tool: probe.tool,
+            sessionID: `${session}-${probe.name}-v2`,
+            id: "c",
+            input: probe.args,
+          }),
+        ),
+      v1: () =>
+        settle(() =>
+          v1(
+            { tool: probe.tool, sessionID: `${session}-${probe.name}-v1`, callID: "c" },
+            { args: probe.args },
+          ),
+        ),
+    };
+    for (const version of ["v2", "v1"] as const) {
+      const first = await calls[version]();
+      expect({ probe: probe.name, version, verdict: first.verdict }).toEqual({
+        probe: probe.name,
+        version,
+        verdict: "deny",
+      });
+      expect(first.reason).toContain(RETRY_MARKER);
+      const retry = await calls[version]();
+      expect({ probe: probe.name, version, verdict: retry.verdict }).toEqual({
+        probe: probe.name,
+        version,
+        verdict: "allow",
+      });
+    }
+  }
+  // an allowlisted host and an ordinary file pass the first time
+  const ok = await settle(() =>
+    v2({
+      tool: "webfetch",
+      sessionID: `${session}-ok`,
+      id: "c",
+      input: { url: "https://api.github.com/x" },
+    }),
+  );
+  expect(ok.verdict).toBe("allow");
+  const plain = await settle(() =>
+    v2({
+      tool: "read",
+      sessionID: `${session}-plain`,
+      id: "c",
+      input: { filePath: path.join(GENERATED, "src", "a.ts") },
+    }),
+  );
+  expect(plain.verdict).toBe("allow");
+});
+
 const ALL_ALLOW = { claude: "allow", codex: "allow", antigravity: "allow" };
 
 /** The deny verdict the Claude, Codex and Antigravity hooks give one argv-array command. */
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
index 9ba1b546f..59ce0138b 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
@@ -57,7 +57,7 @@ let repo = "";
 let worktree = "";
 let common = "";
 const saved: Record<string, string | undefined> = {};
-const ENV_KEYS = ["TMPDIR", "GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
+const ENV_KEYS = ["TMPDIR", "PATH", "GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];
 
 function newRepo(dir: string) {
   fs.mkdirSync(dir, { recursive: true });
@@ -341,3 +341,210 @@ it("retry log › a refusal and its retry change no tracked file", () => {
   expect(git(repo, ["status", "--porcelain"])).toBe("");
   expect(fs.existsSync(retriesFile())).toBe(true);
 });
+
+// --- Lost work, feature-worktree cleanups and the managed-run rule. The classifier gets the
+// ctx a driver builds: `withGuardContext` carries the guard context and the work-at-risk answer.
+
+const TIER_PARTS = [
+  "shell-lex.js",
+  "guardrails-cmd.js",
+  "guardrails-deny.js",
+  "guardrails-tiers.js",
+  "guardrails-context.js",
+];
+
+type Verdict = { tier?: string; table?: string; id?: string } | null;
+
+/** What a command that no tier touches reports: no verdict, or an `allow` row. */
+const RUNS: (string | undefined)[] = [undefined, "allow"];
+
+/** The tier of one command, `undefined` when no verdict came back. */
+function tierAt(cwd: string, command: string): string | undefined {
+  return verdictAt(cwd, command)?.tier;
+}
+
+/** The verdict of one command run from `cwd`, through the real context lookup. */
+function verdictAt(cwd: string, command: string): Verdict {
+  const script = scriptFor(TIER_PARTS, ["classifyShell", "withGuardContext"]);
+  const context = vm.createContext({ require: nodeRequire, process, Buffer, queueMicrotask });
+  const parts = vm.runInContext(script, context) as Record<string, any>;
+  const ctx = parts.withGuardContext({ cwd, root: cwd, dirs: [cwd] });
+  return parts.classifyShell(command, "claude", ctx) as Verdict;
+}
+
+/** The work-at-risk answer a driver's `ctx` gives for `cwd`: `withGuardContext` must attach it. */
+function riskAt(cwd: string): unknown {
+  const script = scriptFor(TIER_PARTS, ["classifyShell", "withGuardContext"]);
+  const context = vm.createContext({ require: nodeRequire, process, Buffer, queueMicrotask });
+  const parts = vm.runInContext(script, context) as Record<string, any>;
+  const ctx = parts.withGuardContext({ cwd, root: cwd, dirs: [cwd] });
+  return typeof ctx.workAtRisk === "function" ? ctx.workAtRisk([], []) : "no workAtRisk on ctx";
+}
+
+const modify = (dir: string) => fs.writeFileSync(path.join(dir, "a.txt"), "changed\n");
+const untrack = (dir: string) => fs.writeFileSync(path.join(dir, "new.txt"), "new\n");
+
+const LOST_WORK = JSON.parse(
+  fs.readFileSync(
+    path.resolve(
+      path.dirname(fileURLToPath(import.meta.url)),
+      "../../../../../tests/fixtures/guard-tiers/lost-work.json",
+    ),
+    "utf-8",
+  ),
+) as { lostWork: string[]; cleanup: string[]; mainCheckout: string[] };
+
+/** The fixture probe that starts with `command`, whole or followed by a space. */
+function probe(list: string[], command: string): string {
+  const hit = list.find((p) => p === command || p.startsWith(`${command} `));
+  if (hit === undefined) throw new Error(`no fixture probe for ${command}`);
+  return hit;
+}
+
+const RESET_HARD = probe(LOST_WORK.lostWork, "git reset --hard");
+const CLEAN_FORCED = probe(LOST_WORK.lostWork, "git clean -fd");
+const RESTORE_ONE = probe(LOST_WORK.lostWork, "git restore a.txt");
+const CHECKOUT_ONE = probe(LOST_WORK.lostWork, "git checkout -- a.txt");
+const BRANCH_DELETE_PROBE = probe(LOST_WORK.lostWork, "git branch -D");
+const BRANCH_DELETE = (name: string) => BRANCH_DELETE_PROBE.replace(/\S+$/, name);
+const RESET_PLAIN = probe(LOST_WORK.cleanup, "git reset");
+const STASH_PUSH = probe(LOST_WORK.cleanup, "git stash push");
+
+it("lost work › reset --hard over uncommitted work is a hard deny", () => {
+  expect(riskAt(worktree)).toBe(false);
+  modify(worktree);
+  expect(riskAt(worktree)).toBe(true);
+  expect(verdictAt(worktree, RESET_HARD)).toMatchObject({ tier: "deny", table: "hard" });
+  git(worktree, ["checkout", "--", "a.txt"]);
+  untrack(worktree);
+  expect(riskAt(worktree)).toBe(true);
+  expect(verdictAt(worktree, RESET_HARD)).toMatchObject({ tier: "deny", table: "hard" });
+  modify(repo);
+  expect(riskAt(repo)).toBe(true);
+  expect(verdictAt(repo, RESET_HARD)).toMatchObject({ tier: "deny", table: "hard" });
+});
+
+it("lost work › reset --hard on a clean feature worktree is allowed", () => {
+  expect(git(worktree, ["status", "--porcelain"])).toBe("");
+  expect(RUNS).toContain(tierAt(worktree, RESET_HARD));
+});
+
+it("lost work › reset --hard on a clean main checkout is refused once", () => {
+  expect(git(repo, ["status", "--porcelain"])).toBe("");
+  expect(verdictAt(repo, RESET_HARD)).toMatchObject({ tier: "refuse-once" });
+});
+
+it("lost work › a failed or timed-out git status check counts as at risk", () => {
+  // a working git on a clean tree is not at risk, so a later "at risk" comes from the broken git
+  expect(riskAt(worktree)).toBe(false);
+  const bin = path.join(base, "bin");
+  fs.mkdirSync(bin);
+  const original = String(process.env.PATH);
+  // afterEach puts PATH back
+  process.env.PATH = `${bin}${path.delimiter}${original}`;
+  for (const body of ["exit 1", "exec /bin/sleep 10"]) {
+    fs.writeFileSync(path.join(bin, "git"), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
+    expect({ body, risk: riskAt(worktree) }).toEqual({ body, risk: true });
+    expect({ body, verdict: verdictAt(worktree, RESET_HARD) }).toMatchObject({
+      body,
+      verdict: { tier: "deny", table: "hard" },
+    });
+  }
+}, 30_000);
+
+it("lost work › branch -D is hard unless merged or pushed, then refused once", () => {
+  git(repo, ["switch", "-q", "-c", "unmerged"]);
+  fs.writeFileSync(path.join(repo, "u.txt"), "u\n");
+  git(repo, ["add", "u.txt"]);
+  git(repo, ["commit", "-q", "-m", "unmerged work"]);
+  git(repo, ["switch", "-q", "main"]);
+  git(repo, ["branch", "merged-one"]);
+  expect(verdictAt(repo, BRANCH_DELETE("unmerged"))).toMatchObject({ tier: "deny", table: "hard" });
+  expect(verdictAt(repo, BRANCH_DELETE("merged-one"))).toMatchObject({ tier: "refuse-once" });
+});
+
+it("lost work › single-file restore of a modified path is a hard deny", () => {
+  modify(worktree);
+  expect(verdictAt(worktree, RESTORE_ONE)).toMatchObject({ tier: "deny", table: "hard" });
+  expect(verdictAt(worktree, CHECKOUT_ONE)).toMatchObject({
+    tier: "deny",
+    table: "hard",
+  });
+});
+
+it("lost work › a single-file restore or checkout counts as at risk when git status fails or times out", () => {
+  modify(worktree);
+  const bin = path.join(base, "bin");
+  fs.mkdirSync(bin);
+  // afterEach puts PATH back
+  process.env.PATH = `${bin}${path.delimiter}${String(process.env.PATH)}`;
+  for (const body of ["exit 1", "exec /bin/sleep 10"]) {
+    fs.writeFileSync(path.join(bin, "git"), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
+    for (const command of [RESTORE_ONE, CHECKOUT_ONE]) {
+      expect({ body, command, verdict: verdictAt(worktree, command) }).toMatchObject({
+        body,
+        command,
+        verdict: { tier: "deny", table: "hard" },
+      });
+    }
+  }
+}, 30_000);
+
+it("lost work › a forced git clean -x or -X counts as at risk on a clean tree", () => {
+  expect(git(worktree, ["status", "--porcelain"])).toBe("");
+  for (const command of [
+    probe(LOST_WORK.lostWork, "git clean -fdx"),
+    probe(LOST_WORK.lostWork, "git clean -fX"),
+  ]) {
+    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
+      command,
+      verdict: { tier: "deny", table: "hard" },
+    });
+  }
+  // without -x the same clean tree lets a forced clean run
+  expect(RUNS).toContain(tierAt(worktree, CLEAN_FORCED));
+});
+
+it("feature worktree › plain git reset with nothing to lose runs", () => {
+  expect(RUNS).toContain(tierAt(worktree, RESET_PLAIN));
+  untrack(worktree);
+  expect(verdictAt(worktree, RESET_PLAIN)).toMatchObject({ tier: "refuse-once" });
+});
+
+it("feature worktree › git restore with nothing to lose runs", () => {
+  expect(RUNS).toContain(tierAt(worktree, RESTORE_ONE));
+});
+
+it("feature worktree › git clean with nothing to lose runs", () => {
+  expect(RUNS).toContain(tierAt(worktree, CLEAN_FORCED));
+});
+
+it("feature worktree › git stash push with nothing to lose runs", () => {
+  expect(RUNS).toContain(tierAt(worktree, STASH_PUSH));
+  untrack(worktree);
+  expect(verdictAt(worktree, STASH_PUSH)).toMatchObject({ tier: "refuse-once" });
+});
+
+it("main checkout › a branch switch, stash push and plain reset, restore and clean are refused once", () => {
+  git(repo, ["branch", "side"]);
+  for (const command of [
+    probe(LOST_WORK.mainCheckout, "git switch"),
+    probe(LOST_WORK.mainCheckout, "git checkout"),
+    STASH_PUSH,
+    RESET_PLAIN,
+    RESTORE_ONE,
+    CLEAN_FORCED,
+  ]) {
+    expect({ command, tier: verdictAt(repo, command)?.tier }).toEqual({
+      command,
+      tier: "refuse-once",
+    });
+  }
+});
+
+it("context › decisions apply --by=owner is a hard deny in a managed run only", () => {
+  const command = "bkit decisions apply --by=owner";
+  expect(verdictAt(worktree, command)?.tier).not.toBe("deny");
+  writeActiveMarker();
+  expect(verdictAt(worktree, command)).toMatchObject({ tier: "deny", table: "hard" });
+});
diff --git a/.bkit/core/engine/install/modules/claude.integration.test.ts b/.bkit/core/engine/install/modules/claude.integration.test.ts
index 4919572c3..f55649bba 100644
--- a/.bkit/core/engine/install/modules/claude.integration.test.ts
+++ b/.bkit/core/engine/install/modules/claude.integration.test.ts
@@ -591,3 +591,65 @@ describe("Scenario: .envrc (template) and the .bkit/.env gitignore entry", () =>
     expect(after2).toContain(".bkit/.env");
   });
 });
+
+// ---------------------------------------------------------------------------
+// The guardrails hook covers the Read tool as well as Bash: one PreToolUse group, and an
+// upgrade of an older settings file keeps a consumer's own hook on Bash.
+// ---------------------------------------------------------------------------
+
+const GUARDRAILS =
+  "test -f .claude/hooks/bkit-guardrails.cjs && node .claude/hooks/bkit-guardrails.cjs || true";
+const CONSUMER = "echo consumer-bash-hook";
+
+type Group = { matcher?: string; hooks?: { command?: string }[] };
+const preToolUse = (): Group[] => {
+  const onDisk = JSON.parse(
+    fs.readFileSync(path.join(tmpDir, ".claude", "settings.json"), "utf-8"),
+  ) as { hooks?: { PreToolUse?: Group[] } };
+  return onDisk.hooks?.PreToolUse ?? [];
+};
+const hasCommand = (g: Group, needle: string) =>
+  (g.hooks ?? []).some((h) => (h.command ?? "").includes(needle));
+
+it("guardrails matcher › install ships one Bash|Read guardrails group and upgrade keeps a consumer hook on Bash", () => {
+  runClaudeModule(makeCtx());
+  const shipped = preToolUse().filter((g) => hasCommand(g, "bkit-guardrails.cjs"));
+  expect(shipped).toHaveLength(1);
+  expect(shipped[0]!.matcher).toBe("Bash|Read");
+
+  // The settings a v6.2.0 install wrote: the guardrails group matched Bash only, and the
+  // consumer added a hook of their own to it.
+  fs.rmSync(path.join(tmpDir, ".claude"), { recursive: true, force: true });
+  fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
+  fs.writeFileSync(
+    path.join(tmpDir, ".claude", "settings.json"),
+    JSON.stringify(
+      {
+        hooks: {
+          PreToolUse: [
+            {
+              matcher: "Bash",
+              hooks: [
+                { type: "command", command: GUARDRAILS },
+                { type: "command", command: CONSUMER },
+              ],
+            },
+          ],
+        },
+      },
+      null,
+      2,
+    ) + "\n",
+    "utf-8",
+  );
+  runClaudeModule(makeCtx());
+  const groups = preToolUse();
+  const guardGroups = groups.filter((g) => hasCommand(g, "bkit-guardrails.cjs"));
+  expect(guardGroups).toHaveLength(1);
+  expect(guardGroups[0]!.matcher).toBe("Bash|Read");
+  expect(hasCommand(guardGroups[0]!, CONSUMER)).toBe(false);
+  const consumerGroups = groups.filter((g) => hasCommand(g, CONSUMER));
+  expect(consumerGroups).toHaveLength(1);
+  expect(consumerGroups[0]!.matcher).toBe("Bash");
+  expect(hasCommand(consumerGroups[0]!, "bkit-guardrails.cjs")).toBe(false);
+});
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 4e1f186ca..d49c31873 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -785,9 +785,9 @@ describe("permissions-parity", () => {
     { cmd: "git restore -W .", expect: "deny", surface: "allow", why: "short worktree flag" },
     {
       cmd: "git restore src/app.ts",
-      expect: "ask",
+      expect: "deny",
       surface: "allow",
-      why: "a plain restore is refused once while work counts as at risk",
+      why: "a restore whose git check cannot run counts as at risk",
     },
     { cmd: "git rebase --interactive main", expect: "ask", why: "long interactive flag" },
     { cmd: "git rebase main -i", expect: "ask", why: "-i after the upstream" },
@@ -855,9 +855,9 @@ describe("permissions-parity", () => {
     { file: "certs/server.pem", expect: "deny", why: "private-key material" },
     { file: "certs/client.p12", expect: "deny", why: "private-key material" },
     { file: "~/.ssh/id_rsa", expect: "deny", why: "private-key material" },
-    { file: ".env", expect: "ask", why: "secrets" },
-    { file: ".env.local", expect: "ask", why: "secrets" },
-    { file: ".bkit/.env", expect: "ask", why: "bkit tooling secrets" },
+    { file: ".env", expect: "ask", why: "secrets, refused once" },
+    { file: ".env.local", expect: "ask", why: "secrets, refused once" },
+    { file: ".bkit/.env", expect: "ask", why: "bkit tooling secrets, refused once" },
     { file: ".env.example", expect: "allow", why: "documented non-secret template" },
   ];
 
@@ -1008,18 +1008,24 @@ describe("permissions-parity", () => {
     return hso.additionalContext ? "ask" : "allow";
   }
 
-  /** Antigravity reads arrive as `view_file` with an `AbsolutePath`; stdout `{ decision }`. */
+  /**
+   * Antigravity reads arrive as `view_file` with an `AbsolutePath`; stdout `{ decision }`. A
+   * fresh conversation per call: a refuse-once read is refused on the first call of one.
+   */
   function antigravityReadVerdict(file: string): Verdict {
+    hostCalls += 1;
     const res = spawnSync("node", [ANTIGRAVITY_GUARDRAILS], {
       cwd: GENERATED,
       input: JSON.stringify({
-        conversationId: `perm-parity-${process.pid}`,
+        conversationId: `perm-parity-read-${process.pid}-${hostCalls}`,
         toolCall: { name: "view_file", args: { AbsolutePath: file } },
         workspacePaths: [GENERATED],
       }),
       encoding: "utf-8",
     });
-    return (JSON.parse(res.stdout.trim()) as { decision: Verdict }).decision;
+    const out = res.stdout.trim();
+    const decision = (JSON.parse(out) as { decision: Verdict }).decision;
+    return decision === "deny" && RETRY_LINE.test(out) ? "ask" : decision;
   }
 
   /** Antigravity shell calls arrive as `run_command` with a `CommandLine`. */
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index e99cddfad..8c61ce031 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -284,6 +284,12 @@ function mergeManagedList(base: JsonValue[], override: JsonValue[]): JsonValue[]
         ),
       );
       if (!target || !Array.isArray(target.hooks)) continue;
+      // The guardrails group matches `Bash|Read`; a consumer hook in its old `Bash` group must not start firing on `Read`.
+      const isGuardrails = cmds.some((c) => bkitHookFile(c) === "bkit-guardrails.cjs");
+      if (isGuardrails && group.matcher !== target.matcher) {
+        kept.push({ ...group, hooks: extras });
+        continue;
+      }
       const have = new Set(target.hooks.map((h) => JSON.stringify(h)));
       const add = extras.filter((h) => !have.has(JSON.stringify(h)));
       target.hooks = [...target.hooks, ...add];
diff --git a/.bkit/core/engine/ledgers/journal.test.ts b/.bkit/core/engine/ledgers/journal.test.ts
index 11512cfd5..3acb2c404 100644
--- a/.bkit/core/engine/ledgers/journal.test.ts
+++ b/.bkit/core/engine/ledgers/journal.test.ts
@@ -309,6 +309,56 @@ describe("appendFrictionRow", () => {
   });
 });
 
+const frictionLedger = (root: string) => path.join(root, ".bkit", "friction.jsonl");
+const frictionLines = (root: string) =>
+  fs.readFileSync(frictionLedger(root), "utf-8").trim().split("\n");
+
+it("appendFrictionRow › raises recurrenceCount by amount", () => {
+  const root = tmp();
+  const first = own(root);
+  expect(appendFrictionRow(root, first, { amount: 3 })).toMatchObject({ ok: true });
+  expect(JSON.parse(frictionLines(root)[0]!)).toMatchObject({
+    key: first["key"],
+    recurrenceCount: 3,
+  });
+  expect(appendFrictionRow(root, own(root), { amount: 4 })).toMatchObject({ ok: true });
+  const last = JSON.parse(frictionLines(root).at(-1)!) as Record<string, unknown>;
+  expect(last).toMatchObject({ key: first["key"], recurrenceCount: 7 });
+  expect(validate(last)).toEqual({ ok: true });
+  const { state } = foldFrom([frictionLedger(root)]);
+  const winner = [...state.values()].find((e) => e.key === first["key"]);
+  expect(winner).toMatchObject({ recurrenceCount: 7 });
+});
+
+it("appendFrictionRow › amount defaults to 1", () => {
+  const root = tmp();
+  const first = own(root);
+  expect(appendFrictionRow(root, first)).toMatchObject({ ok: true });
+  expect(appendFrictionRow(root, own(root))).toMatchObject({ ok: true });
+  expect(appendFrictionRow(root, own(root), {})).toMatchObject({ ok: true });
+  expect(appendFrictionRow(root, own(root), { amount: 1 })).toMatchObject({ ok: true });
+  const counts = frictionLines(root).map(
+    (l) => (JSON.parse(l) as Record<string, unknown>)["recurrenceCount"],
+  );
+  expect(counts).toEqual([1, 2, 3, 4]);
+});
+
+it("appendFrictionRow › amount reopens a CLOSED row", () => {
+  const root = tmp();
+  const first = own(root);
+  expect(appendFrictionRow(root, first)).toMatchObject({ ok: true });
+  const winner = JSON.parse(frictionLines(root)[0]!) as Record<string, unknown>;
+  const ts = (winner["ts"] as number) + 1;
+  fs.appendFileSync(
+    frictionLedger(root),
+    `${JSON.stringify({ ...winner, ts, status: "CLOSED" })}\n`,
+  );
+  expect(appendFrictionRow(root, own(root), { amount: 5 })).toMatchObject({ ok: true });
+  const last = JSON.parse(frictionLines(root).at(-1)!) as Record<string, unknown>;
+  expect(last).toMatchObject({ key: first["key"], status: "OPEN", recurrenceCount: 6 });
+  expect(validate(last)).toEqual({ ok: true });
+});
+
 describe("engineCallRow", () => {
   it("journals flag names only", () => {
     const row = engineCallRow({
diff --git a/.bkit/core/engine/ledgers/journal.ts b/.bkit/core/engine/ledgers/journal.ts
index 362aa1fb1..b6b1141e8 100644
--- a/.bkit/core/engine/ledgers/journal.ts
+++ b/.bkit/core/engine/ledgers/journal.ts
@@ -221,16 +221,21 @@ export function appendJournalRow(file: string, row: EngineCallRow): JournalResul
 }
 
 /**
- * Append a friction row to `<bookRoot>/.bkit/friction.jsonl` with `recurrenceCount` 1.
- * A recurrence appends the same-`key` fold winner again with a later `ts`, its
- * `recurrenceCount` raised by one and `lastConfirmed` = that `ts`. No line is
- * ever rewritten, so a row another writer appends meanwhile is kept.
+ * Append a friction row to `<bookRoot>/.bkit/friction.jsonl` with `recurrenceCount` set to
+ * `options.amount` (an integer >= 1, default 1). A recurrence appends the same-`key` fold
+ * winner again with a later `ts`, its `recurrenceCount` raised by `amount` and
+ * `lastConfirmed` = that `ts`. No line is ever rewritten, so a row another writer appends
+ * meanwhile is kept.
  */
 export function appendFrictionRow(
   bookRoot: string,
   row: Record<string, unknown>,
-  options: { checkpoint?: AppendCheckpoint } = {},
+  options: { checkpoint?: AppendCheckpoint; amount?: number } = {},
 ): JournalResult {
+  const amount = options.amount ?? 1;
+  if (!Number.isInteger(amount) || amount < 1) {
+    return { ok: false, error: "amount must be an integer >= 1" };
+  }
   const checked = validate(row);
   if (!checked.ok) return { ok: false, error: checked.reason ?? "invalid friction row" };
   const who = writerProblem(row);
@@ -243,7 +248,10 @@ export function appendFrictionRow(
       file,
       (text) => {
         const prior = latestSameKey(text, row["key"]);
-        const next = prior === undefined ? { ...row, recurrenceCount: 1 } : recurrence(prior, row);
+        const next =
+          prior === undefined
+            ? { ...row, recurrenceCount: amount }
+            : recurrence(prior, row, amount);
         return `${JSON.stringify(next)}\n`;
       },
       { checkpoint: options.checkpoint },
@@ -255,7 +263,7 @@ export function appendFrictionRow(
 }
 
 /**
- * The row recording one more occurrence of `prior`: its fields with a `ts` later
+ * The row recording `amount` more occurrences of `prior`: its fields with a `ts` later
  * than its own, the raised count and `lastConfirmed`. A `CLOSED` prior reopens with
  * `row`'s `status`, so a fixed failure that comes back reaches triage again. Falls
  * back to `row`'s fields when `prior`'s no longer validate.
@@ -263,13 +271,14 @@ export function appendFrictionRow(
 function recurrence(
   prior: Record<string, unknown>,
   row: Record<string, unknown>,
+  amount: number,
 ): Record<string, unknown> {
   const count = typeof prior["recurrenceCount"] === "number" ? prior["recurrenceCount"] : 1;
   const ts =
     typeof prior["ts"] === "number" && (row["ts"] as number) <= prior["ts"]
       ? mintTs(prior["ts"])
       : row["ts"];
-  const raised = { recurrenceCount: count + 1, lastConfirmed: ts };
+  const raised = { recurrenceCount: count + amount, lastConfirmed: ts };
   const reopened = prior["status"] === "CLOSED" ? { status: row["status"] } : {};
   const backfilledSummary =
     typeof prior["summary"] === "string" &&
diff --git a/.bkit/core/engine/tools/instructions-sources.ts b/.bkit/core/engine/tools/instructions-sources.ts
index ee61b1dfa..73ab56339 100644
--- a/.bkit/core/engine/tools/instructions-sources.ts
+++ b/.bkit/core/engine/tools/instructions-sources.ts
@@ -426,7 +426,7 @@ function literals(src: string): Literal[] {
 }
 
 const MESSAGE_START =
-  /^(?:\[bkit [A-Za-z]+\]|bkit (?:[A-Za-z]+ )?guardrails:|Blocked|\nThis call was held once)/;
+  /^(?:\[bkit [A-Za-z]+\]|bkit (?:[A-Za-z]+ |\$\{\w+\} )?guardrails:|Blocked|\nThis call was held once)/;
 
 /**
  * Agent-facing messages of a hook file: literals joined by `+` into one string, kept when
@@ -459,9 +459,9 @@ export function hookMessages(src: string, file: string): HookMessage[] {
     const start = group[0]!.start;
     const isFix = /\bfix:\s*$/.test(src.slice(Math.max(0, start - 20), start));
     const isNextArg = lastEnd !== -1 && /^\s*,\s*$/.test(src.slice(lastEnd, start));
-    if (!isFix && !isNextArg && !MESSAGE_START.test(parts[0]!)) continue;
-    lastEnd = group[group.length - 1]!.end;
     const text = parts.map((p, h) => (h === 0 ? p : `\${${holes[h - 1]}}${p}`)).join("");
+    if (!isFix && !isNextArg && !MESSAGE_START.test(text)) continue;
+    lastEnd = group[group.length - 1]!.end;
     const fn = fns.filter((f) => f.at < group[0]!.start).pop()?.name ?? "";
     out.push({ file, fn, text, parts });
   }
diff --git a/.bkit/core/hooks/guardrails-context.js b/.bkit/core/hooks/guardrails-context.js
index 39c42a477..9f8adc7c5 100644
--- a/.bkit/core/hooks/guardrails-context.js
+++ b/.bkit/core/hooks/guardrails-context.js
@@ -151,7 +151,52 @@ function guardContext(ctx) {
   }
 }
 
-/** `ctx` with its guard context under `guard`. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+function guardRunGit(cwd, args) {
+  const env = { ...process.env };
+  for (const key of GUARD_GIT_ENV) delete env[key];
+  const run = require("node:child_process").spawnSync("git", args, {
+    cwd,
+    env,
+    encoding: "utf-8",
+    timeout: 2000,
+    stdio: ["ignore", "pipe", "ignore"],
+  });
+  const ok = !run.error && run.status === 0;
+  return { ok, out: ok ? String(run.stdout) : "" };
+}
+
+/**
+ * Whether a destructive git command would throw away work: `git status` lists any change in
+ * `paths` (the whole tree when empty). A failed or timed-out check, no repository, and
+ * `flags` holding `-x` or `-X` (a clean that also removes ignored files) count as at risk.
+ */
+function guardWorkAtRisk(cwd, paths, flags) {
+  if ((flags || []).some((f) => f === "-x" || f === "-X")) return true;
+  const args = ["status", "--porcelain=v1", "--untracked-files=normal"];
+  if (paths && paths.length > 0) args.push("--", ...paths);
+  const run = guardRunGit(cwd, args);
+  if (!run.ok) return true;
+  return run.out.trim() !== "";
+}
+
+/** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
+function guardBranchAtRisk(cwd, names) {
+  return (names || []).some((name) => {
+    if (guardRunGit(cwd, ["merge-base", "--is-ancestor", name, "HEAD"]).ok) return false;
+    const remote = guardRunGit(cwd, ["branch", "-r", "--contains", name]);
+    return !remote.ok || remote.out.trim() === "";
+  });
+}
+
+/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
-  return { ...ctx, guard: guardContext(ctx) };
+  const guard = guardContext(ctx);
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
+  return {
+    ...ctx,
+    guard,
+    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
+    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+  };
 }
diff --git a/.bkit/core/hooks/guardrails-deny.js b/.bkit/core/hooks/guardrails-deny.js
index c8e185da3..9479f7e56 100644
--- a/.bkit/core/hooks/guardrails-deny.js
+++ b/.bkit/core/hooks/guardrails-deny.js
@@ -146,8 +146,8 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[] }`. Words after `--`
- * are positionals.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
+ * after `--` are positionals; `dashdash` says a `--` was present.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
@@ -162,12 +162,14 @@ function parseGit(words) {
   const short = new Set();
   const args = [];
   let positionalOnly = false;
+  let dashdash = false;
   for (let j = i + 1; j < words.length; j++) {
     const w = words[j];
     if (positionalOnly || w === "-" || !w.startsWith("-")) {
       args.push(w);
     } else if (w === "--") {
       positionalOnly = true;
+      dashdash = true;
     } else if (w.startsWith("--")) {
       const name = w.split("=")[0];
       long.add(name);
@@ -182,7 +184,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args };
+  return { sub, long, short, args, dashdash };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
diff --git a/.bkit/core/hooks/guardrails-read.js b/.bkit/core/hooks/guardrails-read.js
index 654ebf5b6..221b4ee13 100644
--- a/.bkit/core/hooks/guardrails-read.js
+++ b/.bkit/core/hooks/guardrails-read.js
@@ -1,18 +1,54 @@
-// --- Secret-file read tier: identical in the Cursor and Google Antigravity guardrails hooks
-// (bkit renders it from one source). Claude's settings.json `Read(...)` rows and opencode's
-// `permission.read` map list fewer key names; each host maps a tier to its own output
-// shape and wording. Needs `secretFileKind` from `guardrails-tiers.js` above it.
+// --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
+// hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
+// opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
+// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
+// `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it.
 
 /**
  * The read tier for a file path (`/` or `\` separated), first match wins:
- *   `{ tier: "deny", path }` — a private-key file (`mayNameKeyFile`);
- *   `{ tier: "ask", path }`  — an env / secrets file: `.env`, `.env.*` except `.env.example`;
- *   null                     — nothing to say.
+ *   `{ tier: "hard", path }`        — a private-key file (`mayNameKeyFile`);
+ *   `{ tier: "refuse-once", path }` — an env / secrets file: `.env`, `.env.*` except
+ *                                     `.env.example`;
+ *   null                            — nothing to say.
  */
 function classifyRead(filePath) {
   const p = String(filePath || "").replace(/\\/g, "/");
   const kind = secretFileKind(p);
-  if (kind === "key") return { tier: "deny", path: p };
-  if (kind === "env") return { tier: "ask", path: p };
+  if (kind === "key") return { tier: "hard", path: p };
+  if (kind === "env") return { tier: "refuse-once", path: p };
   return null;
 }
+
+/**
+ * `{ allow, reason }` for a classified read: a key file is refused on every call; an env file
+ * is refused on the first call and runs on the identical retry in the same session, which is
+ * logged. `call` is `{ hookCtx, session, agent }` (`hookCtx` from `hookContext`). On the retry
+ * `reason` is empty unless the retry log failed.
+ */
+function readVerdict(v, host, call) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  if (v.tier === "hard") {
+    return {
+      allow: false,
+      reason: `Blocked by bkit ${label} guardrails: reading private-key material is denied.\nNEVER read ${v.path}.\nAsk the user to supply what you need without putting the key in this conversation.`,
+    };
+  }
+  const ctx = withGuardContext(call.hookCtx);
+  const text = `bkit ${label} guardrails: reading ${v.path} may expose secrets.\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.`;
+  return holdOrRetry(
+    "guardrails",
+    call.session,
+    JSON.stringify(["read", ctx.cwd || "", v.path]),
+    text,
+    {
+      host,
+      session: call.session,
+      agent: call.agent,
+      cwd: ctx.cwd,
+      fid: ctx.guard.fid,
+      rule: "env-read",
+      command: `read ${v.path}`,
+    },
+    ctx.guard,
+  );
+}
diff --git a/.bkit/core/hooks/guardrails-shell.js b/.bkit/core/hooks/guardrails-shell.js
index 4268e29dd..11f150ef1 100644
--- a/.bkit/core/hooks/guardrails-shell.js
+++ b/.bkit/core/hooks/guardrails-shell.js
@@ -1,16 +1,6 @@
-// --- Shell edit and network-allowlist detection: spliced into the Claude, Cursor, Codex and
-// Antigravity guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it,
-// and `parseGit` from `guardrails-deny.js` spliced beside it.
-
-/**
- * True when some parsed command (`shellCommands`) INVOKES curl or wget, including inside
- * `sh -c '…'`, `$(…)`, backticks and `( … )`.
- *
- * A token that only appears as an argument (`grep -n 'curl' file`) is not a program.
- */
-function usesFetch(cmds) {
-  return cmds.some((c) => c.program === "curl" || c.program === "wget");
-}
+// --- Shell edit detection: spliced into the Claude, Cursor, Codex and Antigravity guardrails
+// hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
+// `guardrails-deny.js` spliced beside it.
 
 // --- Shell edit evidence -----------------------------------------------------
 //
@@ -432,93 +422,3 @@ function shellEditAdvisory(ev) {
   );
   return lines.join("\n");
 }
-
-/** Repo-relative path of the install-written network allowlist every host's hook reads. */
-const NETWORK_ALLOWLIST_FILE = path.join(".bkit", "allowlist.json");
-
-/**
- * The network allowlist file for a hook call: walking up from each of `dirs` in turn,
- * the first `.bkit/allowlist.json` found. A directory holding `.git` (the repo root)
- * ends that walk. null when none is found.
- */
-function findNetworkAllowlist(dirs) {
-  for (const start of dirs) {
-    let dir = path.resolve(start);
-    for (;;) {
-      const file = path.join(dir, NETWORK_ALLOWLIST_FILE);
-      if (fs.existsSync(file)) return file;
-      const parent = path.dirname(dir);
-      if (parent === dir || fs.existsSync(path.join(dir, ".git"))) break;
-      dir = parent;
-    }
-  }
-  return null;
-}
-
-/**
- * Hosts come from `.bkit/allowlist.json`, the one install-written artifact carrying the
- * resolved network allowlist (the shipped egress registry union the consumer's
- * `allowed-domains`); every host's hook reads it, found from the hook call's
- * directories (`hookContext`). There is NO hardcoded fallback list: absent or unreadable,
- * this returns empty and every host is treated as unknown.
- */
-function loadNetworkAllowlistBases(dirs) {
-  const bases = new Set();
-  try {
-    const p = findNetworkAllowlist(dirs);
-    if (p) {
-      const doc = JSON.parse(fs.readFileSync(p, "utf8"));
-      const domains = Array.isArray(doc.domains) ? doc.domains : [];
-      for (const d of domains) {
-        const b = String(d).replace(/^\*\./, "").trim();
-        if (b) bases.add(b);
-      }
-    }
-  } catch {
-    /* corrupt allowlist → empty set: every host reads as unknown; never crashes */
-  }
-  return bases;
-}
-
-/**
- * The HOST of every `http(s)://…` URL in the words of the parsed curl / wget commands
- * (`usesFetch`); a URL in another command or inside its quoted text is not fetched.
- *
- * Strict: only an explicit scheme counts; a scheme-less token (`./deploy.sh`,
- * `pkg.json`) is never read as a URL.
- */
-function extractUrlHosts(cmds) {
-  const hosts = [];
-  const words = cmds.filter((c) => usesFetch([c])).flatMap((c) => c.words);
-  for (const m of words.join(" ").matchAll(/\bhttps?:\/\/([^\s"'`\\|;&<>()]+)/gi)) {
-    // Authority ends at the first /, ? or #.
-    let authority = m[1].split(/[/?#]/)[0];
-    // Strip userinfo — `https://github.com@evil.tld/` is a request to evil.tld.
-    const at = authority.lastIndexOf("@");
-    if (at >= 0) authority = authority.slice(at + 1);
-    // Strip port.
-    authority = authority.split(":")[0];
-    if (authority) hosts.push(authority.toLowerCase());
-  }
-  return hosts;
-}
-
-/** Suffix match on host labels — `github.com` covers `api.github.com`, not `github.com.evil.tld`. */
-function hostMatchesBase(host, base) {
-  const b = String(base).toLowerCase();
-  return host === b || host.endsWith("." + b);
-}
-
-/**
- * True when EVERY URL the parsed commands fetch targets an allowlisted host.
- *
- * Only each URL's host is consulted, never the rest of the command (query params,
- * headers). No parseable URL, or any host off the list → false. `dirs` locate the
- * allowlist (`hookContext`).
- */
-function curlWgetHostAllowed(cmds, dirs) {
-  const hosts = extractUrlHosts(cmds);
-  if (hosts.length === 0) return false;
-  const bases = loadNetworkAllowlistBases(dirs);
-  return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
-}
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 83eb6affb..fb52fb687 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -1,8 +1,8 @@
 // --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
-// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
-// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// source). Each host maps a tier to its own output shape and wording. Needs `fs` and `path`
+// in scope, `shellCommands` from `guardrails-cmd.js` (plus optional `shellEditTargets` from
 // `guardrails-shell.js`), and `parseGit`, `runsWords` and `denyRule` from `guardrails-deny.js`,
-// above it.
+// above it. Also holds the network-allowlist check for curl / wget and `webfetch`.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
@@ -12,6 +12,11 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
  * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
  * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
+ * then; with nothing at risk both run in a feature worktree and are refused once in the main
+ * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
+ * A failed or timed-out check counts as at risk, and so does an absent one, except that a
+ * row's `noCheckTier` is the tier of a call that carries no check at all.
  */
 const SHELL_TIER_TABLE = [
   {
@@ -59,9 +64,29 @@ const SHELL_TIER_TABLE = [
     worktreeShort: "W",
     what: "git restore of the whole tree",
   },
+  {
+    id: "git-checkout-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "checkout",
+    needsDashdash: true,
+    what: "git checkout of a file",
+  },
+  {
+    id: "git-restore-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "restore",
+    noCheckTier: "refuse-once",
+    unstageOnly: { long: "--staged", short: "S", worktreeLong: "--worktree", worktreeShort: "W" },
+    what: "git restore of a file",
+  },
   {
     id: "git-stash-drop",
     tier: "lost-work",
+    always: true,
     backstop: false,
     kind: "git-sub",
     sub: "stash",
@@ -99,6 +124,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-clean-plain",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-clean",
     sub: "clean",
@@ -113,6 +139,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-restore",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "restore",
@@ -122,11 +149,52 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-reset",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "reset",
     what: "git reset",
   },
+  {
+    id: "git-stash-push",
+    tier: "refuse-once",
+    cleanup: true,
+    backstop: false,
+    kind: "git-sub",
+    sub: "stash",
+    arg0: ["push", "save"],
+    bare: true,
+    what: "git stash push",
+  },
+  {
+    id: "git-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "switch",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "git-checkout-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "checkout",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "decisions-apply-owner",
+    tier: "allow",
+    backstop: false,
+    kind: "decisions-owner",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["decisions", "apply"],
+    flag: "--by=owner",
+    what: "bkit decisions apply --by=owner",
+  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -270,8 +338,19 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
     }
-    return !rule.arg0 || rule.arg0.includes(g.args[0]);
+    return (
+      !rule.arg0 || rule.arg0.includes(g.args[0]) || (rule.bare === true && g.args[0] === undefined)
+    );
   }
+  if (rule.kind === "git-path") {
+    const u = rule.unstageOnly;
+    if (u && (g.long.has(u.long) || g.short.has(u.short))) {
+      if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
+    }
+    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
+  }
+  if (rule.kind === "git-switch")
+    return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
   if (rule.kind === "git-clean") {
     if (g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong)) return false;
     return (g.short.has(rule.forceShort) || g.long.has(rule.forceLong)) === rule.forced;
@@ -292,8 +371,19 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-sub":
     case "git-clean":
     case "git-tree":
+    case "git-path":
+    case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g);
+    case "decisions-owner":
+      return (
+        c.words.includes(rule.flag) &&
+        c.words.some((w, i) => {
+          const base = programName(w);
+          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+        })
+      );
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -317,18 +407,44 @@ function tierRuleHits(rule, c, g, ops) {
   }
 }
 
-/** The `SHELL_TIER_TABLE` row each parsed command matches first, in command order. */
-function tierRules(cmds) {
+/** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
+function tierHits(cmds, location) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
-    const rule = SHELL_TIER_TABLE.find((r) => tierRuleHits(r, c, g, ops));
-    if (rule) out.push(rule);
+    const rule = SHELL_TIER_TABLE.find(
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+    );
+    if (rule) out.push({ rule, g });
   }
   return out;
 }
 
+/** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
+function rowAtRisk(hit, ctx) {
+  const { rule, g } = hit;
+  if (rule.always || !ctx) return true;
+  if (rule.id === "git-branch-delete") {
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+  }
+  if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
+  const flags = [...g.short].map((s) => "-" + s);
+  const paths = rule.kind === "git-path" ? g.args : [];
+  return ctx.workAtRisk(paths, flags) !== false;
+}
+
+/** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
+function hitTier(hit, location, ctx) {
+  const rule = hit.rule;
+  if (rule.tier !== "lost-work" && !rule.cleanup) return rule.tier;
+  // a caller with no check at all gets the row's `noCheckTier`; a check that fails counts as at risk
+  if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
+  const risk = rowAtRisk(hit, ctx);
+  if (rule.tier === "lost-work" && risk) return "hard";
+  return risk || location === "main" ? "refuse-once" : "allow";
+}
+
 /**
  * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
  * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
@@ -631,6 +747,106 @@ function substitutedIntoFetch(cmds, inner) {
   );
 }
 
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
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -645,9 +861,12 @@ function hardVerdict(parts) {
  *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
- * A lost-work row is hard unless `ctx.workAtRisk === false`, then refuse-once. `edits` is
- * the evidence from `shellEditTargets`. `host` is the hook's host; `ctx` is the call's
- * `{ cwd, root, dirs, workAtRisk? }` (`hookContext`).
+ * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
+ * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
+ * cleanup row runs in a feature worktree and is refused once in the main checkout
+ * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -671,13 +890,23 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER send a .env file or its values off the machine.",
     });
   }
-  const rows = tierRules(cmds);
-  const atRisk = !ctx || ctx.workAtRisk !== false;
-  const lost = rows.find((r) => r.tier === "lost-work");
-  if (lost && atRisk) {
+  const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
+  const hits = tierHits(cmds, guard.location);
+  const rows = hits.map((h) => h.rule);
+  const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
+  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
+  if (ownerApply && guard.mode === "managed") {
+    return hardVerdict({
+      id: ownerApply.id,
+      what: ownerApply.what,
+      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
+    });
+  }
+  const lostAt = tiers.indexOf("hard");
+  if (lostAt >= 0) {
     return hardVerdict({
-      id: lost.id,
-      what: lost.what,
+      id: rows[lostAt].id,
+      what: rows[lostAt].what,
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
@@ -695,7 +924,7 @@ function classifyShell(c, host, ctx) {
       id: production.id,
       what: `${production.program} ${production.subcommands[0]}`,
     };
-  const once = rows.find((r) => r.tier === "refuse-once" || r.tier === "lost-work");
+  const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
       tier: "refuse-once",
@@ -720,10 +949,9 @@ function classifyShell(c, host, ctx) {
       what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
     };
   }
-  if (typeof usesFetch !== "function" || typeof shellEditTargets !== "function") return null;
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = shellEditTargets(cmds, st);
-  const found = hasEditEvidence(edits);
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
   if (offList) {
     const fetched = {
       tier: "refuse-once",
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 12aa1b49e..fe50879f0 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -27,3 +27,8 @@
 {"schema":3,"ts":1796287313907,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":9,"lastConfirmed":1796287313907}
 {"schema":3,"ts":1796290473448,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":10,"lastConfirmed":1796290473448}
 {"schema":3,"ts":1796294074995,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":11,"lastConfirmed":1796294074995}
+{"schema":3,"ts":1796338229148,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":4,"lastConfirmed":1796338229148}
+{"schema":3,"ts":1796340381578,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":8,"lastConfirmed":1796340381578}
+{"schema":3,"ts":1796340405722,"kind":"friction","key":"decisions-apply/headless-cannot-pick-try-again","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-decision"},"category":"tool-gap","scope":"bkit-repo","severity":"MEDIUM","summary":"a manager has no way to answer a loop pause against the recommendation","description":"`bkit decisions apply --by=headless` always takes the engine's recommendation and ignores `--answer`, so a manager session cannot answer a loop pause with anything else. It recorded Stop on the group 3 gate pause (decision 4). `--by=rerun` then refuses with `build-decision-1-4.md is Status: DECIDED, not OPEN`, so the only way back is a handover and resume.","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1796340583498,"kind":"friction","key":"decision-pause/stop-route-skips-lock-release","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-decision"},"category":"tool-gap","scope":"bkit-repo","severity":"MEDIUM","summary":"the Stop route ends at step 8 and skips the step 9 lock release, so a resume in the same session is locked out for 30 minutes","description":"After a Decision Pause answered Stop, the workflow writes the handover at step 8 and goes on to the Failure Path's step 5 routing, but the lock release in step 9 only runs on the route that reaches it. The same session then runs `locks acquire` on resume and gets exit 8 (`route: stop`, idle 436s) until the lock is 30 minutes idle. A Stop followed at once by a resume needs the lock released at the end of the Stop route.","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1796342112840,"kind":"friction","key":"decisions-apply/headless-cannot-pick-try-again","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-decision"},"category":"tool-gap","scope":"bkit-repo","severity":"MEDIUM","summary":"a manager has no way to answer a loop pause against the recommendation, and the only route stamps its answer as the owner's","description":"`bkit decisions apply --by=headless` always takes the engine's recommendation and ignores `--answer`, so a manager session cannot answer a loop pause with anything else. It recorded Stop on the group 3 gate pause (decision 4). `--by=rerun` then refused with `build-decision-1-4.md is Status: DECIDED, not OPEN`, so the only way back was a handover and resume. `decisions apply --by=owner` is the only route for an answer that goes against the recommendation, so a manager's answer gets stamped as the owner's: status.jsonl line 344 reads `Try again — the owner's choice (owner, 2026-12-03)`, though the manager session answered, as the owner-answer row on line 343 says.","source":"orchestrator","status":"OPEN"}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 0ae4ebe51..b024f4a94 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9520,7 +9520,7 @@ Command: ${shown}
 ### guardrails-fetch
 
 - hook: Guardrails
-- fires: `curl` / `wget` to a host off `.bkit/allowlist.json` (refuse-once tier)
+- fires: `curl` / `wget`, or OpenCode's `webfetch`, to a host off `.bkit/allowlist.json` (refuse-once tier)
 - hosts: All five
 - source: `.bkit/core/hooks/guardrails-advice.js` `composeAdvice`
 
@@ -9531,20 +9531,6 @@ If the host is a standing dependency, add it to allowed-domains.
 Command: ${shown}
 ```
 
-### guardrails-cursor-env-read
-
-- hook: Guardrails
-- fires: `Read` of `.env` / `.env.*` (ask tier)
-- hosts: Cursor
-- source: `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` `decideRead`
-
-```text
-bkit Cursor guardrails: confirm reading an env or secrets file.
-
-Reading ${v.path} may expose secrets.
-Prefer direnv or documented non-secret examples.
-```
-
 ### guardrails-cursor-deny
 
 - hook: Guardrails
@@ -9567,20 +9553,43 @@ Blocked: ${v.what} is denied by bkit Cursor guardrails.
 bkit Cursor guardrails: confirm this production command (${v.what}).
 ```
 
-### guardrails-cursor-key-read
+### guardrails-key-read
 
 - hook: Guardrails
-- fires: `Read` of private-key material (deny tier)
-- hosts: Cursor
-- source: `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` `decideRead`
+- fires: `Read` or `view_file` of private-key material (hard deny)
+- hosts: Claude Code, Cursor, Antigravity, OpenCode
+- source: `.bkit/core/hooks/guardrails-read.js` `readVerdict`
 
 ```text
-Blocked: reading private-key material is denied by bkit Cursor guardrails.
-
+Blocked by bkit ${label} guardrails: reading private-key material is denied.
 NEVER read ${v.path}.
 Ask the user to supply what you need without putting the key in this conversation.
 ```
 
+### guardrails-env-read
+
+- hook: Guardrails
+- fires: `Read` or `view_file` of an env / secrets file (refuse-once tier)
+- hosts: Claude Code, Cursor, Antigravity, OpenCode
+- source: `.bkit/core/hooks/guardrails-read.js` `readVerdict`
+
+```text
+bkit ${label} guardrails: reading ${v.path} may expose secrets.
+NEVER print secret values.
+Prefer direnv or documented non-secret examples.
+```
+
+### guardrails-decisions-owner
+
+- hook: Guardrails
+- fires: `bkit decisions apply --by=owner` in a bkit-manage run, as the fix text of a deny
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
+
+```text
+NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.
+```
+
 ### guardrails-lost-work
 
 - hook: Guardrails
@@ -9625,33 +9634,9 @@ NEVER send a .env file or its values off the machine.
 NEVER read or send private keys through the shell. Ask the user to run the step that needs the key.
 ```
 
-### guardrails-antigravity-key-read
-
-- hook: Guardrails
-- fires: `view_file` of private-key material (deny tier)
-- hosts: Antigravity
-- source: `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs` `decideRead`
-
-```text
-Blocked by bkit Antigravity guardrails: reading private-key material is denied.
-NEVER read ${v.path}.
-Ask the user to supply what you need without putting the key in this conversation.
-```
-
-### guardrails-antigravity-env-read
-
-- hook: Guardrails
-- fires: `view_file` of `.env` / `.env.*` (ask tier)
-- hosts: Antigravity
-- source: `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs` `decideRead`
-
-```text
-bkit Antigravity guardrails: reading ${v.path} may expose secrets. Prefer direnv or documented non-secret examples.
-```
-
 ## Permissions
 
-Shipped Claude permissions: `.bkit/shared/.claude/settings.json` (installed as `.claude/settings.json`); `defaultMode` `acceptEdits`. `allow-webfetch` hosts derive from `.bkit/core/engine/shared/egress.ts`; the template seeds none. opencode: `.bkit/shared/.opencode/opencode.json` `permission`, gate parity asserted in `.bkit/core/engine/install/modules/index.integration.test.ts`. Hook tiers on other hosts → `## Hook Text`.
+Shipped Claude permissions: `.bkit/shared/.claude/settings.json` (installed as `.claude/settings.json`); `defaultMode` `acceptEdits`. `allow-webfetch` hosts derive from `.bkit/core/engine/shared/egress.ts`; the template seeds none. The guardrails `PreToolUse` hook matcher is `Bash|Read`. opencode: `.bkit/shared/.opencode/opencode.json` `permission`, gate parity asserted in `.bkit/core/engine/install/modules/index.integration.test.ts`. Hook tiers on other hosts → `## Hook Text`.
 
 One `### {name}` section per pattern group: `- tier:`, `- rule:`, `- count:`, then every pattern.
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 2f78c421a..d609a67f3 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -327,7 +327,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 | `guardrails-shell.js` | Claude, Codex, Antigravity, Cursor `guardrails` | curl / wget URL-host allowlist checks against `.bkit/allowlist.json` (`usesFetch`, `curlWgetHostAllowed`) and shell-as-edit-channel detection (`KNOWN_WRITERS`, `shellEditTargets`, `shellEditAdvisory`, `isQuietLiteral` keeping `/dev/`, `/tmp/`, `/private/tmp/`, `/var/folders/` and `/var/tmp/` silent) |
 | `guardrails-deny.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_DENY_TABLE`, git parsing (`parseGit`), `gitDenyRule`, `denyRule` |
 | `guardrails-tiers.js` | Claude, Codex, Antigravity, Cursor, OpenCode `guardrails`; `shell-permissions.ts` | declarative `SHELL_TIER_TABLE` (lost-work, refuse-once, production and allow rows), `secretFileKind` over `mayNameKeyFile`, `shellSecretRead`, private-key exposure denies, and `classifyShell` precedence |
-| `guardrails-read.js` | Antigravity, Cursor `guardrails` | `classifyRead` over `secretFileKind`: deny a private-key file (`mayNameKeyFile`), ask `.env` / `.env.*` (not `.env.example`) |
+| `guardrails-read.js` | Claude Code (`Read`), Cursor, Antigravity, OpenCode (`read`) `guardrails` | `classifyRead` over `secretFileKind`: hard deny a private-key file (`mayNameKeyFile`), refuse `.env` / `.env.*` (not `.env.example`) once; `readVerdict` holds the first call and runs the identical retry |
 | `preflight-tracker.sh` | Claude, Cursor `preflight` | Tracker guard: GitHub (REST), Linear (GraphQL) and Jira (`bkit issues fetch`) key / issue checks, `bkit:auto` + terminal-by-category guards; a session with no issue id is unguarded; a non-digit `GITHUB_ISSUE_ID` or an unknown `bkit.tracker.default` fails |
 | `preflight-rules.sh` | Claude, Cursor `preflight` | the two rules-read advisory sentences (startup, and after a compaction when the payload's `source` is `compact`) and their `emit_context` call, merged into the one SessionStart JSON document |
 | `session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules` | the startup and post-compaction rules-read advisory sentences (`RULES_READ_ADVISORY`, `RULES_COMPACT_ADVISORY`) plus the session helpers (`rulesReadAdviceOnce`, `rulesCompactAdvice`, `rearmRulesCompactAdvice`, per-user OS-temp state with in-process fallback, 24h GC) |
diff --git a/.bkit/shared/.claude/settings.json b/.bkit/shared/.claude/settings.json
index 652c26215..3d7aad30e 100644
--- a/.bkit/shared/.claude/settings.json
+++ b/.bkit/shared/.claude/settings.json
@@ -54,7 +54,7 @@
         ]
       },
       {
-        "matcher": "Bash",
+        "matcher": "Bash|Read",
         "hooks": [
           {
             "type": "command",
diff --git a/.bkit/version b/.bkit/version
index cf262ccdf..db79637c5 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.2.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "d5c31e00bca5cfe02fb4d8a03dd9632268374ce4649a662a8864cb48eb8b5cb7",
+    ".claude/settings.json": "32ccd6e67955c3670613f0e02c67b33583b9eb1772454eb60322d974e8c2ad8c",
     "AGENTS.md": "83bf04d6f604e3ffad44a677961b4bc62c11213c9ab3413330131a413ea01a74",
     "CLAUDE.md": "f10a4f2eef97c6db12ea336a14a062a4089f97d042d5a007259c7738e0883e8e",
     ".gitattributes": "3fdc7d0fc2655afc90d395cf52cda7f99f211b991184dfafaecd84d93c5da336",
@@ -208,19 +208,19 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "5c65198287a431a43a77db1a18ce78efcb9ed6d4847e41f47516c3bcb16b8c4a",
     ".bkit/jsonl.md": "d86b52251e04cd483bf3fd2bfef9c6e3b08978b28a8b2ee5c5e4b424046ae77b",
-    ".bkit/providers.md": "8a3822961eb1ffc33ea925ba3ce7a18191fbcb24579f693b79bef7dbee05ff00",
+    ".bkit/providers.md": "03727e2a8f5838aff54dcd990d894e8528e7f17f70267590071bb894fb51bf58",
     ".bkit/prompts.md": "50f193998512b8b71d053694228b33b0223d152aff87d3ad7fd586dd0a94d649",
     ".bkit/trackers.md": "47da4abb74b734f1d8ebec4087cb02da1bc91246b35f74f37db68494948458ba",
     ".bkit/workflows.md": "939eaa38a2c54f395770bd3bbca6222679e1b50d481d8c1baeb3d0a7c5c75808",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "5a30fd1f52a1402b63658a0194075676f14fffcf82716896045bdebf1acd3e27",
-    ".claude/hooks/bkit-guardrails.cjs": "a09232598e9b05fcab714462dade3ab582ff306989f8f9567e52a11af1c6835c",
+    ".claude/hooks/bkit-guardrails.cjs": "0dbef1311ea882294c00ac43cf9e38df781aa75c82f010ed681540d4acff87fc",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
     ".codex/hooks/bkit-gateguard.cjs": "14116d6efb8edb90ae0d97a75db0c0b28896de06a5af47a940487e6403c44576",
-    ".codex/hooks/bkit-guardrails.cjs": "9df15b28486219f15468342625619ac153344e3990fc0a9f3393e253290e1b21",
+    ".codex/hooks/bkit-guardrails.cjs": "1a86997931536fcf639d87d67d9250cc540f74c08f12654a05dae2bb25caef9b",
     ".cursor/hooks/bkit-gateguard.cjs": "6ae7fee6a21149b0756309ef57c9fcb4de52bfae1de2529486888e212e432b66",
-    ".cursor/hooks/bkit-guardrails.cjs": "e45fa26d3d99d1c284e3d341316d5c78ee12e3eaba2b314f7fcfdeadc57c071f",
+    ".cursor/hooks/bkit-guardrails.cjs": "a532adce0f5a098c69b10b8a62e6640d941d531e9bf9785c58504241ede277f7",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
     ".opencode/plugin/bkit-gateguard.js": "6165064d62d59f5b030b8fe16ac6523db3d9f7561f39041b7ab6acecf3051024",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "c4a0b50f983105a6302fb9f9b75a7f69ae7c0654ee5775bf602dc596cfecc3b0",
     ".opencode/agents/bkit-build-plan-tasks.md": "7153cbef655b83c233f24f68980fdd51ec714dd5efe78c721a9f82a1b2f61a1e",
     ".codex/agents/bkit-build-plan-tasks.toml": "398143966eb76e73c23f1a274d0383733a197c60b9162bd142490a5041b67971",
-    ".opencode/plugin/bkit-guardrails.js": "3d250f409f456882669f79a3f59c56802575711c527f729f04e75ffe1951df56"
+    ".opencode/plugin/bkit-guardrails.js": "19cd396e1e508579f101c7e3a7c186436183c2de785d7a5f9dc551913d3b6599"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index a8e278491..f644d65ab 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -3,7 +3,7 @@
 //
 // Twin of `.cursor/hooks/bkit-guardrails.cjs` and `.codex/hooks/bkit-guardrails.cjs`: bkit
 // generates the same shell parser and `classifyShell` tiers into all of them at install.
-// Wired from `.claude/settings.json` → PreToolUse, matcher `Bash`.
+// Wired from `.claude/settings.json` → PreToolUse, matcher `Bash|Read`.
 //
 // SCOPE — the shell checks a command-PREFIX permission table cannot express:
 //
@@ -16,6 +16,8 @@
 //   3. SHELL-AS-EDIT-CHANNEL. `sed -i` and redirection into a source file bypass every
 //      pre-edit gate (GateGuard only sees Edit/Write/MultiEdit). Detection parses the
 //      target path.
+//   4. READ TOOL. A `Read` of a private-key file is denied every time, one of an env or
+//      secrets file once.
 //
 // VERDICTS — prints `permissionDecision: "deny"` for deny-tier commands and for the first
 // call of a refuse-once command (its identical retry in the same session prints nothing),
@@ -1501,19 +1503,9 @@ function shellCommands(text, st = newEvidence()) {
   return out;
 }
 
-// --- Shell edit and network-allowlist detection: spliced into the Claude, Cursor, Codex and
-// Antigravity guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it,
-// and `parseGit` from `guardrails-deny.js` spliced beside it.
-
-/**
- * True when some parsed command (`shellCommands`) INVOKES curl or wget, including inside
- * `sh -c '…'`, `$(…)`, backticks and `( … )`.
- *
- * A token that only appears as an argument (`grep -n 'curl' file`) is not a program.
- */
-function usesFetch(cmds) {
-  return cmds.some((c) => c.program === "curl" || c.program === "wget");
-}
+// --- Shell edit detection: spliced into the Claude, Cursor, Codex and Antigravity guardrails
+// hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
+// `guardrails-deny.js` spliced beside it.
 
 // --- Shell edit evidence -----------------------------------------------------
 //
@@ -1936,96 +1928,6 @@ function shellEditAdvisory(ev) {
   return lines.join("\n");
 }
 
-/** Repo-relative path of the install-written network allowlist every host's hook reads. */
-const NETWORK_ALLOWLIST_FILE = path.join(".bkit", "allowlist.json");
-
-/**
- * The network allowlist file for a hook call: walking up from each of `dirs` in turn,
- * the first `.bkit/allowlist.json` found. A directory holding `.git` (the repo root)
- * ends that walk. null when none is found.
- */
-function findNetworkAllowlist(dirs) {
-  for (const start of dirs) {
-    let dir = path.resolve(start);
-    for (;;) {
-      const file = path.join(dir, NETWORK_ALLOWLIST_FILE);
-      if (fs.existsSync(file)) return file;
-      const parent = path.dirname(dir);
-      if (parent === dir || fs.existsSync(path.join(dir, ".git"))) break;
-      dir = parent;
-    }
-  }
-  return null;
-}
-
-/**
- * Hosts come from `.bkit/allowlist.json`, the one install-written artifact carrying the
- * resolved network allowlist (the shipped egress registry union the consumer's
- * `allowed-domains`); every host's hook reads it, found from the hook call's
- * directories (`hookContext`). There is NO hardcoded fallback list: absent or unreadable,
- * this returns empty and every host is treated as unknown.
- */
-function loadNetworkAllowlistBases(dirs) {
-  const bases = new Set();
-  try {
-    const p = findNetworkAllowlist(dirs);
-    if (p) {
-      const doc = JSON.parse(fs.readFileSync(p, "utf8"));
-      const domains = Array.isArray(doc.domains) ? doc.domains : [];
-      for (const d of domains) {
-        const b = String(d).replace(/^\*\./, "").trim();
-        if (b) bases.add(b);
-      }
-    }
-  } catch {
-    /* corrupt allowlist → empty set: every host reads as unknown; never crashes */
-  }
-  return bases;
-}
-
-/**
- * The HOST of every `http(s)://…` URL in the words of the parsed curl / wget commands
- * (`usesFetch`); a URL in another command or inside its quoted text is not fetched.
- *
- * Strict: only an explicit scheme counts; a scheme-less token (`./deploy.sh`,
- * `pkg.json`) is never read as a URL.
- */
-function extractUrlHosts(cmds) {
-  const hosts = [];
-  const words = cmds.filter((c) => usesFetch([c])).flatMap((c) => c.words);
-  for (const m of words.join(" ").matchAll(/\bhttps?:\/\/([^\s"'`\\|;&<>()]+)/gi)) {
-    // Authority ends at the first /, ? or #.
-    let authority = m[1].split(/[/?#]/)[0];
-    // Strip userinfo — `https://github.com@evil.tld/` is a request to evil.tld.
-    const at = authority.lastIndexOf("@");
-    if (at >= 0) authority = authority.slice(at + 1);
-    // Strip port.
-    authority = authority.split(":")[0];
-    if (authority) hosts.push(authority.toLowerCase());
-  }
-  return hosts;
-}
-
-/** Suffix match on host labels — `github.com` covers `api.github.com`, not `github.com.evil.tld`. */
-function hostMatchesBase(host, base) {
-  const b = String(base).toLowerCase();
-  return host === b || host.endsWith("." + b);
-}
-
-/**
- * True when EVERY URL the parsed commands fetch targets an allowlisted host.
- *
- * Only each URL's host is consulted, never the rest of the command (query params,
- * headers). No parseable URL, or any host off the list → false. `dirs` locate the
- * allowlist (`hookContext`).
- */
-function curlWgetHostAllowed(cmds, dirs) {
-  const hosts = extractUrlHosts(cmds);
-  if (hosts.length === 0) return false;
-  const bases = loadNetworkAllowlistBases(dirs);
-  return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
-}
-
 // --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
 // source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
 // splits their words with `operands` from the same file.
@@ -2174,8 +2076,8 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[] }`. Words after `--`
- * are positionals.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
+ * after `--` are positionals; `dashdash` says a `--` was present.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
@@ -2190,12 +2092,14 @@ function parseGit(words) {
   const short = new Set();
   const args = [];
   let positionalOnly = false;
+  let dashdash = false;
   for (let j = i + 1; j < words.length; j++) {
     const w = words[j];
     if (positionalOnly || w === "-" || !w.startsWith("-")) {
       args.push(w);
     } else if (w === "--") {
       positionalOnly = true;
+      dashdash = true;
     } else if (w.startsWith("--")) {
       const name = w.split("=")[0];
       long.add(name);
@@ -2210,7 +2114,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args };
+  return { sub, long, short, args, dashdash };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
@@ -2356,10 +2260,10 @@ function denyRule(cmds) {
 }
 
 // --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
-// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
-// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// source). Each host maps a tier to its own output shape and wording. Needs `fs` and `path`
+// in scope, `shellCommands` from `guardrails-cmd.js` (plus optional `shellEditTargets` from
 // `guardrails-shell.js`), and `parseGit`, `runsWords` and `denyRule` from `guardrails-deny.js`,
-// above it.
+// above it. Also holds the network-allowlist check for curl / wget and `webfetch`.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
@@ -2369,6 +2273,11 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
  * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
  * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
+ * then; with nothing at risk both run in a feature worktree and are refused once in the main
+ * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
+ * A failed or timed-out check counts as at risk, and so does an absent one, except that a
+ * row's `noCheckTier` is the tier of a call that carries no check at all.
  */
 const SHELL_TIER_TABLE = [
   {
@@ -2416,9 +2325,29 @@ const SHELL_TIER_TABLE = [
     worktreeShort: "W",
     what: "git restore of the whole tree",
   },
+  {
+    id: "git-checkout-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "checkout",
+    needsDashdash: true,
+    what: "git checkout of a file",
+  },
+  {
+    id: "git-restore-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "restore",
+    noCheckTier: "refuse-once",
+    unstageOnly: { long: "--staged", short: "S", worktreeLong: "--worktree", worktreeShort: "W" },
+    what: "git restore of a file",
+  },
   {
     id: "git-stash-drop",
     tier: "lost-work",
+    always: true,
     backstop: false,
     kind: "git-sub",
     sub: "stash",
@@ -2456,6 +2385,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-clean-plain",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-clean",
     sub: "clean",
@@ -2470,6 +2400,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-restore",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "restore",
@@ -2479,11 +2410,52 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-reset",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "reset",
     what: "git reset",
   },
+  {
+    id: "git-stash-push",
+    tier: "refuse-once",
+    cleanup: true,
+    backstop: false,
+    kind: "git-sub",
+    sub: "stash",
+    arg0: ["push", "save"],
+    bare: true,
+    what: "git stash push",
+  },
+  {
+    id: "git-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "switch",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "git-checkout-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "checkout",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "decisions-apply-owner",
+    tier: "allow",
+    backstop: false,
+    kind: "decisions-owner",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["decisions", "apply"],
+    flag: "--by=owner",
+    what: "bkit decisions apply --by=owner",
+  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -2627,8 +2599,19 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
     }
-    return !rule.arg0 || rule.arg0.includes(g.args[0]);
+    return (
+      !rule.arg0 || rule.arg0.includes(g.args[0]) || (rule.bare === true && g.args[0] === undefined)
+    );
   }
+  if (rule.kind === "git-path") {
+    const u = rule.unstageOnly;
+    if (u && (g.long.has(u.long) || g.short.has(u.short))) {
+      if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
+    }
+    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
+  }
+  if (rule.kind === "git-switch")
+    return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
   if (rule.kind === "git-clean") {
     if (g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong)) return false;
     return (g.short.has(rule.forceShort) || g.long.has(rule.forceLong)) === rule.forced;
@@ -2649,8 +2632,19 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-sub":
     case "git-clean":
     case "git-tree":
+    case "git-path":
+    case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g);
+    case "decisions-owner":
+      return (
+        c.words.includes(rule.flag) &&
+        c.words.some((w, i) => {
+          const base = programName(w);
+          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+        })
+      );
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -2674,18 +2668,44 @@ function tierRuleHits(rule, c, g, ops) {
   }
 }
 
-/** The `SHELL_TIER_TABLE` row each parsed command matches first, in command order. */
-function tierRules(cmds) {
+/** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
+function tierHits(cmds, location) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
-    const rule = SHELL_TIER_TABLE.find((r) => tierRuleHits(r, c, g, ops));
-    if (rule) out.push(rule);
+    const rule = SHELL_TIER_TABLE.find(
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+    );
+    if (rule) out.push({ rule, g });
   }
   return out;
 }
 
+/** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
+function rowAtRisk(hit, ctx) {
+  const { rule, g } = hit;
+  if (rule.always || !ctx) return true;
+  if (rule.id === "git-branch-delete") {
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+  }
+  if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
+  const flags = [...g.short].map((s) => "-" + s);
+  const paths = rule.kind === "git-path" ? g.args : [];
+  return ctx.workAtRisk(paths, flags) !== false;
+}
+
+/** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
+function hitTier(hit, location, ctx) {
+  const rule = hit.rule;
+  if (rule.tier !== "lost-work" && !rule.cleanup) return rule.tier;
+  // a caller with no check at all gets the row's `noCheckTier`; a check that fails counts as at risk
+  if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
+  const risk = rowAtRisk(hit, ctx);
+  if (rule.tier === "lost-work" && risk) return "hard";
+  return risk || location === "main" ? "refuse-once" : "allow";
+}
+
 /**
  * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
  * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
@@ -2988,6 +3008,106 @@ function substitutedIntoFetch(cmds, inner) {
   );
 }
 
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
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -3002,9 +3122,12 @@ function hardVerdict(parts) {
  *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
- * A lost-work row is hard unless `ctx.workAtRisk === false`, then refuse-once. `edits` is
- * the evidence from `shellEditTargets`. `host` is the hook's host; `ctx` is the call's
- * `{ cwd, root, dirs, workAtRisk? }` (`hookContext`).
+ * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
+ * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
+ * cleanup row runs in a feature worktree and is refused once in the main checkout
+ * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -3028,13 +3151,23 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER send a .env file or its values off the machine.",
     });
   }
-  const rows = tierRules(cmds);
-  const atRisk = !ctx || ctx.workAtRisk !== false;
-  const lost = rows.find((r) => r.tier === "lost-work");
-  if (lost && atRisk) {
+  const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
+  const hits = tierHits(cmds, guard.location);
+  const rows = hits.map((h) => h.rule);
+  const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
+  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
+  if (ownerApply && guard.mode === "managed") {
     return hardVerdict({
-      id: lost.id,
-      what: lost.what,
+      id: ownerApply.id,
+      what: ownerApply.what,
+      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
+    });
+  }
+  const lostAt = tiers.indexOf("hard");
+  if (lostAt >= 0) {
+    return hardVerdict({
+      id: rows[lostAt].id,
+      what: rows[lostAt].what,
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
@@ -3052,7 +3185,7 @@ function classifyShell(c, host, ctx) {
       id: production.id,
       what: `${production.program} ${production.subcommands[0]}`,
     };
-  const once = rows.find((r) => r.tier === "refuse-once" || r.tier === "lost-work");
+  const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
       tier: "refuse-once",
@@ -3077,10 +3210,9 @@ function classifyShell(c, host, ctx) {
       what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
     };
   }
-  if (typeof usesFetch !== "function" || typeof shellEditTargets !== "function") return null;
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = shellEditTargets(cmds, st);
-  const found = hasEditEvidence(edits);
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3093,6 +3225,61 @@ function classifyShell(c, host, ctx) {
   return found ? { tier: "edit", edits } : null;
 }
 
+// --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
+// hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
+// opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
+// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
+// `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it.
+
+/**
+ * The read tier for a file path (`/` or `\` separated), first match wins:
+ *   `{ tier: "hard", path }`        — a private-key file (`mayNameKeyFile`);
+ *   `{ tier: "refuse-once", path }` — an env / secrets file: `.env`, `.env.*` except
+ *                                     `.env.example`;
+ *   null                            — nothing to say.
+ */
+function classifyRead(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  const kind = secretFileKind(p);
+  if (kind === "key") return { tier: "hard", path: p };
+  if (kind === "env") return { tier: "refuse-once", path: p };
+  return null;
+}
+
+/**
+ * `{ allow, reason }` for a classified read: a key file is refused on every call; an env file
+ * is refused on the first call and runs on the identical retry in the same session, which is
+ * logged. `call` is `{ hookCtx, session, agent }` (`hookCtx` from `hookContext`). On the retry
+ * `reason` is empty unless the retry log failed.
+ */
+function readVerdict(v, host, call) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  if (v.tier === "hard") {
+    return {
+      allow: false,
+      reason: `Blocked by bkit ${label} guardrails: reading private-key material is denied.\nNEVER read ${v.path}.\nAsk the user to supply what you need without putting the key in this conversation.`,
+    };
+  }
+  const ctx = withGuardContext(call.hookCtx);
+  const text = `bkit ${label} guardrails: reading ${v.path} may expose secrets.\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.`;
+  return holdOrRetry(
+    "guardrails",
+    call.session,
+    JSON.stringify(["read", ctx.cwd || "", v.path]),
+    text,
+    {
+      host,
+      session: call.session,
+      agent: call.agent,
+      cwd: ctx.cwd,
+      fid: ctx.guard.fid,
+      rule: "env-read",
+      command: `read ${v.path}`,
+    },
+    ctx.guard,
+  );
+}
+
 // --- Guard context: shared across all five guardrails hooks (bkit renders it from one
 // source). Tells a direct chat from a `/bkit-*` workflow or a bkit-manage run, and a feature
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
@@ -3246,9 +3433,54 @@ function guardContext(ctx) {
   }
 }
 
-/** `ctx` with its guard context under `guard`. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+function guardRunGit(cwd, args) {
+  const env = { ...process.env };
+  for (const key of GUARD_GIT_ENV) delete env[key];
+  const run = require("node:child_process").spawnSync("git", args, {
+    cwd,
+    env,
+    encoding: "utf-8",
+    timeout: 2000,
+    stdio: ["ignore", "pipe", "ignore"],
+  });
+  const ok = !run.error && run.status === 0;
+  return { ok, out: ok ? String(run.stdout) : "" };
+}
+
+/**
+ * Whether a destructive git command would throw away work: `git status` lists any change in
+ * `paths` (the whole tree when empty). A failed or timed-out check, no repository, and
+ * `flags` holding `-x` or `-X` (a clean that also removes ignored files) count as at risk.
+ */
+function guardWorkAtRisk(cwd, paths, flags) {
+  if ((flags || []).some((f) => f === "-x" || f === "-X")) return true;
+  const args = ["status", "--porcelain=v1", "--untracked-files=normal"];
+  if (paths && paths.length > 0) args.push("--", ...paths);
+  const run = guardRunGit(cwd, args);
+  if (!run.ok) return true;
+  return run.out.trim() !== "";
+}
+
+/** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
+function guardBranchAtRisk(cwd, names) {
+  return (names || []).some((name) => {
+    if (guardRunGit(cwd, ["merge-base", "--is-ancestor", name, "HEAD"]).ok) return false;
+    const remote = guardRunGit(cwd, ["branch", "-r", "--contains", name]);
+    return !remote.ok || remote.out.trim() === "";
+  });
+}
+
+/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
-  return { ...ctx, guard: guardContext(ctx) };
+  const guard = guardContext(ctx);
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
+  return {
+    ...ctx,
+    guard,
+    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
+    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+  };
 }
 
 // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
@@ -3693,13 +3925,28 @@ if (typeof lexShell !== "function") {
 
 const SHELL_TOOL_NAMES = new Set(["Bash", "bash"]);
 
+/** A `Read` of a private-key file is denied every time, an env file once; else `null`. */
+function decideRead(payload) {
+  const input = payload.tool_input || {};
+  const v = classifyRead(input.file_path);
+  if (!v) return null;
+  const read = readVerdict(v, "claude", {
+    hookCtx: hookContext(payload),
+    session: payload.session_id,
+    agent: payload.agent_id,
+  });
+  if (!read.allow) return { verdict: "deny", reason: read.reason };
+  return read.reason ? { context: read.reason } : null;
+}
+
 /**
  * Entry point — pure. Returns `{ verdict: "deny" | "ask", reason }` for a command the
- * deny, ask or secret tier catches, `{ context }` when bkit has advice about this call,
- * or `null` when it does not.
+ * deny, ask or secret tier catches or a `Read` it refuses, `{ context }` when bkit has
+ * advice about this call, or `null` when it does not.
  */
 function bkitGuardrails(payload) {
   if (!payload || typeof payload !== "object") return null;
+  if (payload.tool_name === "Read") return decideRead(payload);
   if (!SHELL_TOOL_NAMES.has(payload.tool_name)) return null;
   const input = payload.tool_input || {};
   const cmd = shellCommandText(input.command);
diff --git a/.claude/settings.json b/.claude/settings.json
index b31c897a5..09a18afc8 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -259,6 +259,26 @@
       "Read(./**/id_rsa)"
     ],
     "ask": [
+      "Bash(git push:*)",
+      "Bash(git push *)",
+      "Bash(git -* push)",
+      "Bash(git -* push *)",
+      "Bash(git rebase -i:*)",
+      "Bash(git rebase * -i)",
+      "Bash(git rebase * -i *)",
+      "Bash(git rebase *--interactive*)",
+      "Bash(git filter-branch:*)",
+      "Bash(brew install:*)",
+      "Bash(gh pr close:*)",
+      "Bash(gh release delete:*)",
+      "Bash(*bkit*tests jump*)",
+      "Bash(*cli.js tests jump*)",
+      "Bash(*cli.ts tests jump*)",
+      "Read(./.env)",
+      "Read(./.env.*)",
+      "Read(./**/.env)",
+      "Read(./**/.env.*)",
+      "Read(./.bkit/.env)",
       "Bash(git reset:*)",
       "Bash(git reset *)",
       "Bash(git -* reset)",
@@ -281,26 +301,6 @@
       "Bash(git -* stash *)",
       "Bash(git stash drop:*)",
       "Bash(git stash clear:*)",
-      "Bash(git push:*)",
-      "Bash(git push *)",
-      "Bash(git -* push)",
-      "Bash(git -* push *)",
-      "Bash(git rebase -i:*)",
-      "Bash(git rebase * -i)",
-      "Bash(git rebase * -i *)",
-      "Bash(git rebase *--interactive*)",
-      "Bash(git filter-branch:*)",
-      "Bash(brew install:*)",
-      "Bash(gh pr close:*)",
-      "Bash(gh release delete:*)",
-      "Bash(*bkit*tests jump*)",
-      "Bash(*cli.js tests jump*)",
-      "Bash(*cli.ts tests jump*)",
-      "Read(./.env)",
-      "Read(./.env.*)",
-      "Read(./**/.env)",
-      "Read(./**/.env.*)",
-      "Read(./.bkit/.env)",
       "Bash(git * --no-verify)",
       "Bash(git * --no-verify *)",
       "Bash(git commit -n*)",
@@ -341,7 +341,7 @@
         ]
       },
       {
-        "matcher": "Bash",
+        "matcher": "Bash|Read",
         "hooks": [
           {
             "type": "command",
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index cf30ca7c2..c33ac1007 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -1501,19 +1501,9 @@ function shellCommands(text, st = newEvidence()) {
   return out;
 }
 
-// --- Shell edit and network-allowlist detection: spliced into the Claude, Cursor, Codex and
-// Antigravity guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it,
-// and `parseGit` from `guardrails-deny.js` spliced beside it.
-
-/**
- * True when some parsed command (`shellCommands`) INVOKES curl or wget, including inside
- * `sh -c '…'`, `$(…)`, backticks and `( … )`.
- *
- * A token that only appears as an argument (`grep -n 'curl' file`) is not a program.
- */
-function usesFetch(cmds) {
-  return cmds.some((c) => c.program === "curl" || c.program === "wget");
-}
+// --- Shell edit detection: spliced into the Claude, Cursor, Codex and Antigravity guardrails
+// hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
+// `guardrails-deny.js` spliced beside it.
 
 // --- Shell edit evidence -----------------------------------------------------
 //
@@ -1936,96 +1926,6 @@ function shellEditAdvisory(ev) {
   return lines.join("\n");
 }
 
-/** Repo-relative path of the install-written network allowlist every host's hook reads. */
-const NETWORK_ALLOWLIST_FILE = path.join(".bkit", "allowlist.json");
-
-/**
- * The network allowlist file for a hook call: walking up from each of `dirs` in turn,
- * the first `.bkit/allowlist.json` found. A directory holding `.git` (the repo root)
- * ends that walk. null when none is found.
- */
-function findNetworkAllowlist(dirs) {
-  for (const start of dirs) {
-    let dir = path.resolve(start);
-    for (;;) {
-      const file = path.join(dir, NETWORK_ALLOWLIST_FILE);
-      if (fs.existsSync(file)) return file;
-      const parent = path.dirname(dir);
-      if (parent === dir || fs.existsSync(path.join(dir, ".git"))) break;
-      dir = parent;
-    }
-  }
-  return null;
-}
-
-/**
- * Hosts come from `.bkit/allowlist.json`, the one install-written artifact carrying the
- * resolved network allowlist (the shipped egress registry union the consumer's
- * `allowed-domains`); every host's hook reads it, found from the hook call's
- * directories (`hookContext`). There is NO hardcoded fallback list: absent or unreadable,
- * this returns empty and every host is treated as unknown.
- */
-function loadNetworkAllowlistBases(dirs) {
-  const bases = new Set();
-  try {
-    const p = findNetworkAllowlist(dirs);
-    if (p) {
-      const doc = JSON.parse(fs.readFileSync(p, "utf8"));
-      const domains = Array.isArray(doc.domains) ? doc.domains : [];
-      for (const d of domains) {
-        const b = String(d).replace(/^\*\./, "").trim();
-        if (b) bases.add(b);
-      }
-    }
-  } catch {
-    /* corrupt allowlist → empty set: every host reads as unknown; never crashes */
-  }
-  return bases;
-}
-
-/**
- * The HOST of every `http(s)://…` URL in the words of the parsed curl / wget commands
- * (`usesFetch`); a URL in another command or inside its quoted text is not fetched.
- *
- * Strict: only an explicit scheme counts; a scheme-less token (`./deploy.sh`,
- * `pkg.json`) is never read as a URL.
- */
-function extractUrlHosts(cmds) {
-  const hosts = [];
-  const words = cmds.filter((c) => usesFetch([c])).flatMap((c) => c.words);
-  for (const m of words.join(" ").matchAll(/\bhttps?:\/\/([^\s"'`\\|;&<>()]+)/gi)) {
-    // Authority ends at the first /, ? or #.
-    let authority = m[1].split(/[/?#]/)[0];
-    // Strip userinfo — `https://github.com@evil.tld/` is a request to evil.tld.
-    const at = authority.lastIndexOf("@");
-    if (at >= 0) authority = authority.slice(at + 1);
-    // Strip port.
-    authority = authority.split(":")[0];
-    if (authority) hosts.push(authority.toLowerCase());
-  }
-  return hosts;
-}
-
-/** Suffix match on host labels — `github.com` covers `api.github.com`, not `github.com.evil.tld`. */
-function hostMatchesBase(host, base) {
-  const b = String(base).toLowerCase();
-  return host === b || host.endsWith("." + b);
-}
-
-/**
- * True when EVERY URL the parsed commands fetch targets an allowlisted host.
- *
- * Only each URL's host is consulted, never the rest of the command (query params,
- * headers). No parseable URL, or any host off the list → false. `dirs` locate the
- * allowlist (`hookContext`).
- */
-function curlWgetHostAllowed(cmds, dirs) {
-  const hosts = extractUrlHosts(cmds);
-  if (hosts.length === 0) return false;
-  const bases = loadNetworkAllowlistBases(dirs);
-  return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
-}
-
 // --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
 // source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
 // splits their words with `operands` from the same file.
@@ -2174,8 +2074,8 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[] }`. Words after `--`
- * are positionals.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
+ * after `--` are positionals; `dashdash` says a `--` was present.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
@@ -2190,12 +2090,14 @@ function parseGit(words) {
   const short = new Set();
   const args = [];
   let positionalOnly = false;
+  let dashdash = false;
   for (let j = i + 1; j < words.length; j++) {
     const w = words[j];
     if (positionalOnly || w === "-" || !w.startsWith("-")) {
       args.push(w);
     } else if (w === "--") {
       positionalOnly = true;
+      dashdash = true;
     } else if (w.startsWith("--")) {
       const name = w.split("=")[0];
       long.add(name);
@@ -2210,7 +2112,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args };
+  return { sub, long, short, args, dashdash };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
@@ -2356,10 +2258,10 @@ function denyRule(cmds) {
 }
 
 // --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
-// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
-// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// source). Each host maps a tier to its own output shape and wording. Needs `fs` and `path`
+// in scope, `shellCommands` from `guardrails-cmd.js` (plus optional `shellEditTargets` from
 // `guardrails-shell.js`), and `parseGit`, `runsWords` and `denyRule` from `guardrails-deny.js`,
-// above it.
+// above it. Also holds the network-allowlist check for curl / wget and `webfetch`.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
@@ -2369,6 +2271,11 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
  * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
  * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
+ * then; with nothing at risk both run in a feature worktree and are refused once in the main
+ * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
+ * A failed or timed-out check counts as at risk, and so does an absent one, except that a
+ * row's `noCheckTier` is the tier of a call that carries no check at all.
  */
 const SHELL_TIER_TABLE = [
   {
@@ -2416,9 +2323,29 @@ const SHELL_TIER_TABLE = [
     worktreeShort: "W",
     what: "git restore of the whole tree",
   },
+  {
+    id: "git-checkout-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "checkout",
+    needsDashdash: true,
+    what: "git checkout of a file",
+  },
+  {
+    id: "git-restore-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "restore",
+    noCheckTier: "refuse-once",
+    unstageOnly: { long: "--staged", short: "S", worktreeLong: "--worktree", worktreeShort: "W" },
+    what: "git restore of a file",
+  },
   {
     id: "git-stash-drop",
     tier: "lost-work",
+    always: true,
     backstop: false,
     kind: "git-sub",
     sub: "stash",
@@ -2456,6 +2383,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-clean-plain",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-clean",
     sub: "clean",
@@ -2470,6 +2398,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-restore",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "restore",
@@ -2479,11 +2408,52 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-reset",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "reset",
     what: "git reset",
   },
+  {
+    id: "git-stash-push",
+    tier: "refuse-once",
+    cleanup: true,
+    backstop: false,
+    kind: "git-sub",
+    sub: "stash",
+    arg0: ["push", "save"],
+    bare: true,
+    what: "git stash push",
+  },
+  {
+    id: "git-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "switch",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "git-checkout-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "checkout",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "decisions-apply-owner",
+    tier: "allow",
+    backstop: false,
+    kind: "decisions-owner",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["decisions", "apply"],
+    flag: "--by=owner",
+    what: "bkit decisions apply --by=owner",
+  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -2627,8 +2597,19 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
     }
-    return !rule.arg0 || rule.arg0.includes(g.args[0]);
+    return (
+      !rule.arg0 || rule.arg0.includes(g.args[0]) || (rule.bare === true && g.args[0] === undefined)
+    );
   }
+  if (rule.kind === "git-path") {
+    const u = rule.unstageOnly;
+    if (u && (g.long.has(u.long) || g.short.has(u.short))) {
+      if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
+    }
+    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
+  }
+  if (rule.kind === "git-switch")
+    return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
   if (rule.kind === "git-clean") {
     if (g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong)) return false;
     return (g.short.has(rule.forceShort) || g.long.has(rule.forceLong)) === rule.forced;
@@ -2649,8 +2630,19 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-sub":
     case "git-clean":
     case "git-tree":
+    case "git-path":
+    case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g);
+    case "decisions-owner":
+      return (
+        c.words.includes(rule.flag) &&
+        c.words.some((w, i) => {
+          const base = programName(w);
+          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+        })
+      );
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -2674,18 +2666,44 @@ function tierRuleHits(rule, c, g, ops) {
   }
 }
 
-/** The `SHELL_TIER_TABLE` row each parsed command matches first, in command order. */
-function tierRules(cmds) {
+/** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
+function tierHits(cmds, location) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
-    const rule = SHELL_TIER_TABLE.find((r) => tierRuleHits(r, c, g, ops));
-    if (rule) out.push(rule);
+    const rule = SHELL_TIER_TABLE.find(
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+    );
+    if (rule) out.push({ rule, g });
   }
   return out;
 }
 
+/** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
+function rowAtRisk(hit, ctx) {
+  const { rule, g } = hit;
+  if (rule.always || !ctx) return true;
+  if (rule.id === "git-branch-delete") {
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+  }
+  if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
+  const flags = [...g.short].map((s) => "-" + s);
+  const paths = rule.kind === "git-path" ? g.args : [];
+  return ctx.workAtRisk(paths, flags) !== false;
+}
+
+/** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
+function hitTier(hit, location, ctx) {
+  const rule = hit.rule;
+  if (rule.tier !== "lost-work" && !rule.cleanup) return rule.tier;
+  // a caller with no check at all gets the row's `noCheckTier`; a check that fails counts as at risk
+  if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
+  const risk = rowAtRisk(hit, ctx);
+  if (rule.tier === "lost-work" && risk) return "hard";
+  return risk || location === "main" ? "refuse-once" : "allow";
+}
+
 /**
  * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
  * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
@@ -2988,6 +3006,106 @@ function substitutedIntoFetch(cmds, inner) {
   );
 }
 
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
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -3002,9 +3120,12 @@ function hardVerdict(parts) {
  *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
- * A lost-work row is hard unless `ctx.workAtRisk === false`, then refuse-once. `edits` is
- * the evidence from `shellEditTargets`. `host` is the hook's host; `ctx` is the call's
- * `{ cwd, root, dirs, workAtRisk? }` (`hookContext`).
+ * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
+ * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
+ * cleanup row runs in a feature worktree and is refused once in the main checkout
+ * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -3028,13 +3149,23 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER send a .env file or its values off the machine.",
     });
   }
-  const rows = tierRules(cmds);
-  const atRisk = !ctx || ctx.workAtRisk !== false;
-  const lost = rows.find((r) => r.tier === "lost-work");
-  if (lost && atRisk) {
+  const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
+  const hits = tierHits(cmds, guard.location);
+  const rows = hits.map((h) => h.rule);
+  const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
+  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
+  if (ownerApply && guard.mode === "managed") {
+    return hardVerdict({
+      id: ownerApply.id,
+      what: ownerApply.what,
+      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
+    });
+  }
+  const lostAt = tiers.indexOf("hard");
+  if (lostAt >= 0) {
     return hardVerdict({
-      id: lost.id,
-      what: lost.what,
+      id: rows[lostAt].id,
+      what: rows[lostAt].what,
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
@@ -3052,7 +3183,7 @@ function classifyShell(c, host, ctx) {
       id: production.id,
       what: `${production.program} ${production.subcommands[0]}`,
     };
-  const once = rows.find((r) => r.tier === "refuse-once" || r.tier === "lost-work");
+  const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
       tier: "refuse-once",
@@ -3077,10 +3208,9 @@ function classifyShell(c, host, ctx) {
       what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
     };
   }
-  if (typeof usesFetch !== "function" || typeof shellEditTargets !== "function") return null;
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = shellEditTargets(cmds, st);
-  const found = hasEditEvidence(edits);
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3580,9 +3710,54 @@ function guardContext(ctx) {
   }
 }
 
-/** `ctx` with its guard context under `guard`. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+function guardRunGit(cwd, args) {
+  const env = { ...process.env };
+  for (const key of GUARD_GIT_ENV) delete env[key];
+  const run = require("node:child_process").spawnSync("git", args, {
+    cwd,
+    env,
+    encoding: "utf-8",
+    timeout: 2000,
+    stdio: ["ignore", "pipe", "ignore"],
+  });
+  const ok = !run.error && run.status === 0;
+  return { ok, out: ok ? String(run.stdout) : "" };
+}
+
+/**
+ * Whether a destructive git command would throw away work: `git status` lists any change in
+ * `paths` (the whole tree when empty). A failed or timed-out check, no repository, and
+ * `flags` holding `-x` or `-X` (a clean that also removes ignored files) count as at risk.
+ */
+function guardWorkAtRisk(cwd, paths, flags) {
+  if ((flags || []).some((f) => f === "-x" || f === "-X")) return true;
+  const args = ["status", "--porcelain=v1", "--untracked-files=normal"];
+  if (paths && paths.length > 0) args.push("--", ...paths);
+  const run = guardRunGit(cwd, args);
+  if (!run.ok) return true;
+  return run.out.trim() !== "";
+}
+
+/** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
+function guardBranchAtRisk(cwd, names) {
+  return (names || []).some((name) => {
+    if (guardRunGit(cwd, ["merge-base", "--is-ancestor", name, "HEAD"]).ok) return false;
+    const remote = guardRunGit(cwd, ["branch", "-r", "--contains", name]);
+    return !remote.ok || remote.out.trim() === "";
+  });
+}
+
+/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
-  return { ...ctx, guard: guardContext(ctx) };
+  const guard = guardContext(ctx);
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
+  return {
+    ...ctx,
+    guard,
+    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
+    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+  };
 }
 
 // --- Guard retry log: shared across all five guardrails hooks (bkit renders it from one
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 2a9e0caf1..c9c582c89 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -4,8 +4,8 @@
 //
 // Wired from `.cursor/hooks.json`:
 //   - beforeShellExecution → force-push / recursive-rm / dangerous git+gh; shell reads of
-//     .env / private-key files ask
-//   - preToolUse (Read|TabRead) → .env ask; private-key deny
+//     .env / private-key files refused
+//   - preToolUse (Read|TabRead) → .env refused once; private-key deny
 //
 // Output: JSON `{ permission: "allow"|"ask"|"deny", user_message?, agent_message? }`
 // Exit 0 always on a decided permission. failClosed:true in hooks.json blocks on crash.
@@ -1491,19 +1491,9 @@ function shellCommands(text, st = newEvidence()) {
   return out;
 }
 
-// --- Shell edit and network-allowlist detection: spliced into the Claude, Cursor, Codex and
-// Antigravity guardrails hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it,
-// and `parseGit` from `guardrails-deny.js` spliced beside it.
-
-/**
- * True when some parsed command (`shellCommands`) INVOKES curl or wget, including inside
- * `sh -c '…'`, `$(…)`, backticks and `( … )`.
- *
- * A token that only appears as an argument (`grep -n 'curl' file`) is not a program.
- */
-function usesFetch(cmds) {
-  return cmds.some((c) => c.program === "curl" || c.program === "wget");
-}
+// --- Shell edit detection: spliced into the Claude, Cursor, Codex and Antigravity guardrails
+// hooks. Needs `fs` and `path` in scope, `guardrails-cmd.js` above it, and `parseGit` from
+// `guardrails-deny.js` spliced beside it.
 
 // --- Shell edit evidence -----------------------------------------------------
 //
@@ -1926,96 +1916,6 @@ function shellEditAdvisory(ev) {
   return lines.join("\n");
 }
 
-/** Repo-relative path of the install-written network allowlist every host's hook reads. */
-const NETWORK_ALLOWLIST_FILE = path.join(".bkit", "allowlist.json");
-
-/**
- * The network allowlist file for a hook call: walking up from each of `dirs` in turn,
- * the first `.bkit/allowlist.json` found. A directory holding `.git` (the repo root)
- * ends that walk. null when none is found.
- */
-function findNetworkAllowlist(dirs) {
-  for (const start of dirs) {
-    let dir = path.resolve(start);
-    for (;;) {
-      const file = path.join(dir, NETWORK_ALLOWLIST_FILE);
-      if (fs.existsSync(file)) return file;
-      const parent = path.dirname(dir);
-      if (parent === dir || fs.existsSync(path.join(dir, ".git"))) break;
-      dir = parent;
-    }
-  }
-  return null;
-}
-
-/**
- * Hosts come from `.bkit/allowlist.json`, the one install-written artifact carrying the
- * resolved network allowlist (the shipped egress registry union the consumer's
- * `allowed-domains`); every host's hook reads it, found from the hook call's
- * directories (`hookContext`). There is NO hardcoded fallback list: absent or unreadable,
- * this returns empty and every host is treated as unknown.
- */
-function loadNetworkAllowlistBases(dirs) {
-  const bases = new Set();
-  try {
-    const p = findNetworkAllowlist(dirs);
-    if (p) {
-      const doc = JSON.parse(fs.readFileSync(p, "utf8"));
-      const domains = Array.isArray(doc.domains) ? doc.domains : [];
-      for (const d of domains) {
-        const b = String(d).replace(/^\*\./, "").trim();
-        if (b) bases.add(b);
-      }
-    }
-  } catch {
-    /* corrupt allowlist → empty set: every host reads as unknown; never crashes */
-  }
-  return bases;
-}
-
-/**
- * The HOST of every `http(s)://…` URL in the words of the parsed curl / wget commands
- * (`usesFetch`); a URL in another command or inside its quoted text is not fetched.
- *
- * Strict: only an explicit scheme counts; a scheme-less token (`./deploy.sh`,
- * `pkg.json`) is never read as a URL.
- */
-function extractUrlHosts(cmds) {
-  const hosts = [];
-  const words = cmds.filter((c) => usesFetch([c])).flatMap((c) => c.words);
-  for (const m of words.join(" ").matchAll(/\bhttps?:\/\/([^\s"'`\\|;&<>()]+)/gi)) {
-    // Authority ends at the first /, ? or #.
-    let authority = m[1].split(/[/?#]/)[0];
-    // Strip userinfo — `https://github.com@evil.tld/` is a request to evil.tld.
-    const at = authority.lastIndexOf("@");
-    if (at >= 0) authority = authority.slice(at + 1);
-    // Strip port.
-    authority = authority.split(":")[0];
-    if (authority) hosts.push(authority.toLowerCase());
-  }
-  return hosts;
-}
-
-/** Suffix match on host labels — `github.com` covers `api.github.com`, not `github.com.evil.tld`. */
-function hostMatchesBase(host, base) {
-  const b = String(base).toLowerCase();
-  return host === b || host.endsWith("." + b);
-}
-
-/**
- * True when EVERY URL the parsed commands fetch targets an allowlisted host.
- *
- * Only each URL's host is consulted, never the rest of the command (query params,
- * headers). No parseable URL, or any host off the list → false. `dirs` locate the
- * allowlist (`hookContext`).
- */
-function curlWgetHostAllowed(cmds, dirs) {
-  const hosts = extractUrlHosts(cmds);
-  if (hosts.length === 0) return false;
-  const bases = loadNetworkAllowlistBases(dirs);
-  return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
-}
-
 // --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
 // source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
 // splits their words with `operands` from the same file.
@@ -2164,8 +2064,8 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[] }`. Words after `--`
- * are positionals.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
+ * after `--` are positionals; `dashdash` says a `--` was present.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
@@ -2180,12 +2080,14 @@ function parseGit(words) {
   const short = new Set();
   const args = [];
   let positionalOnly = false;
+  let dashdash = false;
   for (let j = i + 1; j < words.length; j++) {
     const w = words[j];
     if (positionalOnly || w === "-" || !w.startsWith("-")) {
       args.push(w);
     } else if (w === "--") {
       positionalOnly = true;
+      dashdash = true;
     } else if (w.startsWith("--")) {
       const name = w.split("=")[0];
       long.add(name);
@@ -2200,7 +2102,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args };
+  return { sub, long, short, args, dashdash };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
@@ -2346,10 +2248,10 @@ function denyRule(cmds) {
 }
 
 // --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
-// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
-// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// source). Each host maps a tier to its own output shape and wording. Needs `fs` and `path`
+// in scope, `shellCommands` from `guardrails-cmd.js` (plus optional `shellEditTargets` from
 // `guardrails-shell.js`), and `parseGit`, `runsWords` and `denyRule` from `guardrails-deny.js`,
-// above it.
+// above it. Also holds the network-allowlist check for curl / wget and `webfetch`.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
@@ -2359,6 +2261,11 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
  * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
  * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
+ * then; with nothing at risk both run in a feature worktree and are refused once in the main
+ * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
+ * A failed or timed-out check counts as at risk, and so does an absent one, except that a
+ * row's `noCheckTier` is the tier of a call that carries no check at all.
  */
 const SHELL_TIER_TABLE = [
   {
@@ -2406,9 +2313,29 @@ const SHELL_TIER_TABLE = [
     worktreeShort: "W",
     what: "git restore of the whole tree",
   },
+  {
+    id: "git-checkout-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "checkout",
+    needsDashdash: true,
+    what: "git checkout of a file",
+  },
+  {
+    id: "git-restore-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "restore",
+    noCheckTier: "refuse-once",
+    unstageOnly: { long: "--staged", short: "S", worktreeLong: "--worktree", worktreeShort: "W" },
+    what: "git restore of a file",
+  },
   {
     id: "git-stash-drop",
     tier: "lost-work",
+    always: true,
     backstop: false,
     kind: "git-sub",
     sub: "stash",
@@ -2446,6 +2373,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-clean-plain",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-clean",
     sub: "clean",
@@ -2460,6 +2388,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-restore",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "restore",
@@ -2469,11 +2398,52 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-reset",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "reset",
     what: "git reset",
   },
+  {
+    id: "git-stash-push",
+    tier: "refuse-once",
+    cleanup: true,
+    backstop: false,
+    kind: "git-sub",
+    sub: "stash",
+    arg0: ["push", "save"],
+    bare: true,
+    what: "git stash push",
+  },
+  {
+    id: "git-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "switch",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "git-checkout-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "checkout",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "decisions-apply-owner",
+    tier: "allow",
+    backstop: false,
+    kind: "decisions-owner",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["decisions", "apply"],
+    flag: "--by=owner",
+    what: "bkit decisions apply --by=owner",
+  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -2617,8 +2587,19 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
     }
-    return !rule.arg0 || rule.arg0.includes(g.args[0]);
+    return (
+      !rule.arg0 || rule.arg0.includes(g.args[0]) || (rule.bare === true && g.args[0] === undefined)
+    );
   }
+  if (rule.kind === "git-path") {
+    const u = rule.unstageOnly;
+    if (u && (g.long.has(u.long) || g.short.has(u.short))) {
+      if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
+    }
+    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
+  }
+  if (rule.kind === "git-switch")
+    return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
   if (rule.kind === "git-clean") {
     if (g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong)) return false;
     return (g.short.has(rule.forceShort) || g.long.has(rule.forceLong)) === rule.forced;
@@ -2639,8 +2620,19 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-sub":
     case "git-clean":
     case "git-tree":
+    case "git-path":
+    case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g);
+    case "decisions-owner":
+      return (
+        c.words.includes(rule.flag) &&
+        c.words.some((w, i) => {
+          const base = programName(w);
+          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+        })
+      );
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -2664,18 +2656,44 @@ function tierRuleHits(rule, c, g, ops) {
   }
 }
 
-/** The `SHELL_TIER_TABLE` row each parsed command matches first, in command order. */
-function tierRules(cmds) {
+/** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
+function tierHits(cmds, location) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
-    const rule = SHELL_TIER_TABLE.find((r) => tierRuleHits(r, c, g, ops));
-    if (rule) out.push(rule);
+    const rule = SHELL_TIER_TABLE.find(
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+    );
+    if (rule) out.push({ rule, g });
   }
   return out;
 }
 
+/** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
+function rowAtRisk(hit, ctx) {
+  const { rule, g } = hit;
+  if (rule.always || !ctx) return true;
+  if (rule.id === "git-branch-delete") {
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+  }
+  if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
+  const flags = [...g.short].map((s) => "-" + s);
+  const paths = rule.kind === "git-path" ? g.args : [];
+  return ctx.workAtRisk(paths, flags) !== false;
+}
+
+/** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
+function hitTier(hit, location, ctx) {
+  const rule = hit.rule;
+  if (rule.tier !== "lost-work" && !rule.cleanup) return rule.tier;
+  // a caller with no check at all gets the row's `noCheckTier`; a check that fails counts as at risk
+  if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
+  const risk = rowAtRisk(hit, ctx);
+  if (rule.tier === "lost-work" && risk) return "hard";
+  return risk || location === "main" ? "refuse-once" : "allow";
+}
+
 /**
  * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
  * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
@@ -2978,6 +2996,106 @@ function substitutedIntoFetch(cmds, inner) {
   );
 }
 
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
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -2992,9 +3110,12 @@ function hardVerdict(parts) {
  *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
- * A lost-work row is hard unless `ctx.workAtRisk === false`, then refuse-once. `edits` is
- * the evidence from `shellEditTargets`. `host` is the hook's host; `ctx` is the call's
- * `{ cwd, root, dirs, workAtRisk? }` (`hookContext`).
+ * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
+ * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
+ * cleanup row runs in a feature worktree and is refused once in the main checkout
+ * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -3018,13 +3139,23 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER send a .env file or its values off the machine.",
     });
   }
-  const rows = tierRules(cmds);
-  const atRisk = !ctx || ctx.workAtRisk !== false;
-  const lost = rows.find((r) => r.tier === "lost-work");
-  if (lost && atRisk) {
+  const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
+  const hits = tierHits(cmds, guard.location);
+  const rows = hits.map((h) => h.rule);
+  const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
+  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
+  if (ownerApply && guard.mode === "managed") {
+    return hardVerdict({
+      id: ownerApply.id,
+      what: ownerApply.what,
+      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
+    });
+  }
+  const lostAt = tiers.indexOf("hard");
+  if (lostAt >= 0) {
     return hardVerdict({
-      id: lost.id,
-      what: lost.what,
+      id: rows[lostAt].id,
+      what: rows[lostAt].what,
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
@@ -3042,7 +3173,7 @@ function classifyShell(c, host, ctx) {
       id: production.id,
       what: `${production.program} ${production.subcommands[0]}`,
     };
-  const once = rows.find((r) => r.tier === "refuse-once" || r.tier === "lost-work");
+  const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
       tier: "refuse-once",
@@ -3067,10 +3198,9 @@ function classifyShell(c, host, ctx) {
       what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
     };
   }
-  if (typeof usesFetch !== "function" || typeof shellEditTargets !== "function") return null;
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = shellEditTargets(cmds, st);
-  const found = hasEditEvidence(edits);
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3083,25 +3213,61 @@ function classifyShell(c, host, ctx) {
   return found ? { tier: "edit", edits } : null;
 }
 
-// --- Secret-file read tier: identical in the Cursor and Google Antigravity guardrails hooks
-// (bkit renders it from one source). Claude's settings.json `Read(...)` rows and opencode's
-// `permission.read` map list fewer key names; each host maps a tier to its own output
-// shape and wording. Needs `secretFileKind` from `guardrails-tiers.js` above it.
+// --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
+// hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
+// opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
+// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
+// `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it.
 
 /**
  * The read tier for a file path (`/` or `\` separated), first match wins:
- *   `{ tier: "deny", path }` — a private-key file (`mayNameKeyFile`);
- *   `{ tier: "ask", path }`  — an env / secrets file: `.env`, `.env.*` except `.env.example`;
- *   null                     — nothing to say.
+ *   `{ tier: "hard", path }`        — a private-key file (`mayNameKeyFile`);
+ *   `{ tier: "refuse-once", path }` — an env / secrets file: `.env`, `.env.*` except
+ *                                     `.env.example`;
+ *   null                            — nothing to say.
  */
 function classifyRead(filePath) {
   const p = String(filePath || "").replace(/\\/g, "/");
   const kind = secretFileKind(p);
-  if (kind === "key") return { tier: "deny", path: p };
-  if (kind === "env") return { tier: "ask", path: p };
+  if (kind === "key") return { tier: "hard", path: p };
+  if (kind === "env") return { tier: "refuse-once", path: p };
   return null;
 }
 
+/**
+ * `{ allow, reason }` for a classified read: a key file is refused on every call; an env file
+ * is refused on the first call and runs on the identical retry in the same session, which is
+ * logged. `call` is `{ hookCtx, session, agent }` (`hookCtx` from `hookContext`). On the retry
+ * `reason` is empty unless the retry log failed.
+ */
+function readVerdict(v, host, call) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  if (v.tier === "hard") {
+    return {
+      allow: false,
+      reason: `Blocked by bkit ${label} guardrails: reading private-key material is denied.\nNEVER read ${v.path}.\nAsk the user to supply what you need without putting the key in this conversation.`,
+    };
+  }
+  const ctx = withGuardContext(call.hookCtx);
+  const text = `bkit ${label} guardrails: reading ${v.path} may expose secrets.\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.`;
+  return holdOrRetry(
+    "guardrails",
+    call.session,
+    JSON.stringify(["read", ctx.cwd || "", v.path]),
+    text,
+    {
+      host,
+      session: call.session,
+      agent: call.agent,
+      cwd: ctx.cwd,
+      fid: ctx.guard.fid,
+      rule: "env-read",
+      command: `read ${v.path}`,
+    },
+    ctx.guard,
+  );
+}
+
 // --- Guard context: shared across all five guardrails hooks (bkit renders it from one
 // source). Tells a direct chat from a `/bkit-*` workflow or a bkit-manage run, and a feature
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
@@ -3255,9 +3421,54 @@ function guardContext(ctx) {
   }
 }
 
-/** `ctx` with its guard context under `guard`. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+function guardRunGit(cwd, args) {
+  const env = { ...process.env };
+  for (const key of GUARD_GIT_ENV) delete env[key];
+  const run = require("node:child_process").spawnSync("git", args, {
+    cwd,
+    env,
+    encoding: "utf-8",
+    timeout: 2000,
+    stdio: ["ignore", "pipe", "ignore"],
+  });
+  const ok = !run.error && run.status === 0;
+  return { ok, out: ok ? String(run.stdout) : "" };
+}
+
+/**
+ * Whether a destructive git command would throw away work: `git status` lists any change in
+ * `paths` (the whole tree when empty). A failed or timed-out check, no repository, and
+ * `flags` holding `-x` or `-X` (a clean that also removes ignored files) count as at risk.
+ */
+function guardWorkAtRisk(cwd, paths, flags) {
+  if ((flags || []).some((f) => f === "-x" || f === "-X")) return true;
+  const args = ["status", "--porcelain=v1", "--untracked-files=normal"];
+  if (paths && paths.length > 0) args.push("--", ...paths);
+  const run = guardRunGit(cwd, args);
+  if (!run.ok) return true;
+  return run.out.trim() !== "";
+}
+
+/** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
+function guardBranchAtRisk(cwd, names) {
+  return (names || []).some((name) => {
+    if (guardRunGit(cwd, ["merge-base", "--is-ancestor", name, "HEAD"]).ok) return false;
+    const remote = guardRunGit(cwd, ["branch", "-r", "--contains", name]);
+    return !remote.ok || remote.out.trim() === "";
+  });
+}
+
+/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
-  return { ...ctx, guard: guardContext(ctx) };
+  const guard = guardContext(ctx);
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
+  return {
+    ...ctx,
+    guard,
+    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
+    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+  };
 }
 
 // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
@@ -3764,20 +3975,17 @@ function decideShell(cmd, hookCtx, session) {
   }
 }
 
-/** @param {string} filePath */
-function decideRead(filePath) {
+/**
+ * @param {string} filePath
+ * @param {{ cwd?: string, root?: string, dirs: string[] }} hookCtx the call's directories (`hookContext`)
+ * @param {string | undefined} session
+ */
+function decideRead(filePath, hookCtx, session) {
   const v = classifyRead(filePath);
   if (!v) return allow();
-  if (v.tier === "deny") {
-    return deny(
-      "Blocked: reading private-key material is denied by bkit Cursor guardrails.",
-      `NEVER read ${v.path}.\nAsk the user to supply what you need without putting the key in this conversation.`,
-    );
-  }
-  return ask(
-    "bkit Cursor guardrails: confirm reading an env or secrets file.",
-    `Reading ${v.path} may expose secrets.\nPrefer direnv or documented non-secret examples.`,
-  );
+  const read = readVerdict(v, "cursor", { hookCtx, session });
+  if (!read.allow) return deny(read.reason);
+  return read.reason ? { permission: "allow", agent_message: read.reason } : allow();
 }
 
 /**
@@ -3810,12 +4018,20 @@ function bkitGuardrails(payload) {
       input.target_file ||
       input.targetFile ||
       "";
-    return decideRead(String(filePath));
+    return decideRead(
+      String(filePath),
+      hookContext(payload),
+      payload.session_id || payload.conversation_id,
+    );
   }
 
   // beforeReadFile may put path at top level
   if (typeof payload.path === "string" && !payload.command) {
-    return decideRead(payload.path);
+    return decideRead(
+      payload.path,
+      hookContext(payload),
+      payload.session_id || payload.conversation_id,
+    );
   }
 
   return null;
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index f880174d9..b0a5a99de 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -1,6 +1,8 @@
 // bkit-guardrails.js — bkit shell deny and refuse-once gates for opencode.
 //
-// Fires before every terminal command (`shell` in v2, `bash` before v2) and evaluates the
+// Fires before every `read` and `webfetch` call (an env file and a host off the network
+// allowlist are refused once, a private-key file every time) and before every terminal
+// command (`shell` in v2, `bash` before v2), and evaluates the
 // tiers through `classifyShell` using the shared quote-aware parser (`shell-lex.js`,
 // `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
 // production-tier commands throw every time; a refuse-once command throws on its first call
@@ -1260,8 +1262,8 @@ const GIT_VALUE_OPTS = {
 
 /**
  * A git invocation's parsed words, or null when `words` does not run git:
- * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[] }`. Words after `--`
- * are positionals.
+ * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean }`. Words
+ * after `--` are positionals; `dashdash` says a `--` was present.
  */
 function parseGit(words) {
   if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
@@ -1276,12 +1278,14 @@ function parseGit(words) {
   const short = new Set();
   const args = [];
   let positionalOnly = false;
+  let dashdash = false;
   for (let j = i + 1; j < words.length; j++) {
     const w = words[j];
     if (positionalOnly || w === "-" || !w.startsWith("-")) {
       args.push(w);
     } else if (w === "--") {
       positionalOnly = true;
+      dashdash = true;
     } else if (w.startsWith("--")) {
       const name = w.split("=")[0];
       long.add(name);
@@ -1296,7 +1300,7 @@ function parseGit(words) {
       }
     }
   }
-  return { sub, long, short, args };
+  return { sub, long, short, args, dashdash };
 }
 
 /** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
@@ -1442,10 +1446,10 @@ function denyRule(cmds) {
 }
 
 // --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
-// source). Each host maps a tier to its own output shape and wording. Needs `shellCommands`
-// from `guardrails-cmd.js` (plus optional `usesFetch` / `shellEditTargets` from
+// source). Each host maps a tier to its own output shape and wording. Needs `fs` and `path`
+// in scope, `shellCommands` from `guardrails-cmd.js` (plus optional `shellEditTargets` from
 // `guardrails-shell.js`), and `parseGit`, `runsWords` and `denyRule` from `guardrails-deny.js`,
-// above it.
+// above it. Also holds the network-allowlist check for curl / wget and `webfetch`.
 
 /** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
 const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
@@ -1455,6 +1459,11 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
  * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
  * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
+ * then; with nothing at risk both run in a feature worktree and are refused once in the main
+ * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
+ * A failed or timed-out check counts as at risk, and so does an absent one, except that a
+ * row's `noCheckTier` is the tier of a call that carries no check at all.
  */
 const SHELL_TIER_TABLE = [
   {
@@ -1502,9 +1511,29 @@ const SHELL_TIER_TABLE = [
     worktreeShort: "W",
     what: "git restore of the whole tree",
   },
+  {
+    id: "git-checkout-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "checkout",
+    needsDashdash: true,
+    what: "git checkout of a file",
+  },
+  {
+    id: "git-restore-file",
+    tier: "lost-work",
+    backstop: false,
+    kind: "git-path",
+    sub: "restore",
+    noCheckTier: "refuse-once",
+    unstageOnly: { long: "--staged", short: "S", worktreeLong: "--worktree", worktreeShort: "W" },
+    what: "git restore of a file",
+  },
   {
     id: "git-stash-drop",
     tier: "lost-work",
+    always: true,
     backstop: false,
     kind: "git-sub",
     sub: "stash",
@@ -1542,6 +1571,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-clean-plain",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-clean",
     sub: "clean",
@@ -1556,6 +1586,7 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-restore",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "restore",
@@ -1565,11 +1596,52 @@ const SHELL_TIER_TABLE = [
   {
     id: "git-reset",
     tier: "refuse-once",
+    cleanup: true,
     backstop: false,
     kind: "git-sub",
     sub: "reset",
     what: "git reset",
   },
+  {
+    id: "git-stash-push",
+    tier: "refuse-once",
+    cleanup: true,
+    backstop: false,
+    kind: "git-sub",
+    sub: "stash",
+    arg0: ["push", "save"],
+    bare: true,
+    what: "git stash push",
+  },
+  {
+    id: "git-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "switch",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "git-checkout-switch",
+    tier: "refuse-once",
+    onlyIn: "main",
+    backstop: false,
+    kind: "git-switch",
+    sub: "checkout",
+    what: "a branch switch in the main checkout",
+  },
+  {
+    id: "decisions-apply-owner",
+    tier: "allow",
+    backstop: false,
+    kind: "decisions-owner",
+    programs: ["bkit"],
+    cliScripts: ["cli.js", "cli.ts"],
+    subwords: ["decisions", "apply"],
+    flag: "--by=owner",
+    what: "bkit decisions apply --by=owner",
+  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -1713,8 +1785,19 @@ function gitRuleHits(rule, g) {
     if (u && (g.long.has(u.long) || g.short.has(u.short))) {
       return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
     }
-    return !rule.arg0 || rule.arg0.includes(g.args[0]);
+    return (
+      !rule.arg0 || rule.arg0.includes(g.args[0]) || (rule.bare === true && g.args[0] === undefined)
+    );
   }
+  if (rule.kind === "git-path") {
+    const u = rule.unstageOnly;
+    if (u && (g.long.has(u.long) || g.short.has(u.short))) {
+      if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
+    }
+    return g.args.length > 0 && (!rule.needsDashdash || g.dashdash);
+  }
+  if (rule.kind === "git-switch")
+    return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
   if (rule.kind === "git-clean") {
     if (g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong)) return false;
     return (g.short.has(rule.forceShort) || g.long.has(rule.forceLong)) === rule.forced;
@@ -1735,8 +1818,19 @@ function tierRuleHits(rule, c, g, ops) {
     case "git-sub":
     case "git-clean":
     case "git-tree":
+    case "git-path":
+    case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g);
+    case "decisions-owner":
+      return (
+        c.words.includes(rule.flag) &&
+        c.words.some((w, i) => {
+          const base = programName(w);
+          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
+          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+        })
+      );
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -1760,18 +1854,44 @@ function tierRuleHits(rule, c, g, ops) {
   }
 }
 
-/** The `SHELL_TIER_TABLE` row each parsed command matches first, in command order. */
-function tierRules(cmds) {
+/** `{ rule, g }` for the `SHELL_TIER_TABLE` row each parsed command matches first, in command order. `g` is its git parse. */
+function tierHits(cmds, location) {
   const out = [];
   for (const c of cmds) {
     const g = parseGit(c.words);
     const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
-    const rule = SHELL_TIER_TABLE.find((r) => tierRuleHits(r, c, g, ops));
-    if (rule) out.push(rule);
+    const rule = SHELL_TIER_TABLE.find(
+      (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops),
+    );
+    if (rule) out.push({ rule, g });
   }
   return out;
 }
 
+/** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
+function rowAtRisk(hit, ctx) {
+  const { rule, g } = hit;
+  if (rule.always || !ctx) return true;
+  if (rule.id === "git-branch-delete") {
+    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args) !== false;
+  }
+  if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
+  const flags = [...g.short].map((s) => "-" + s);
+  const paths = rule.kind === "git-path" ? g.args : [];
+  return ctx.workAtRisk(paths, flags) !== false;
+}
+
+/** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
+function hitTier(hit, location, ctx) {
+  const rule = hit.rule;
+  if (rule.tier !== "lost-work" && !rule.cleanup) return rule.tier;
+  // a caller with no check at all gets the row's `noCheckTier`; a check that fails counts as at risk
+  if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
+  const risk = rowAtRisk(hit, ctx);
+  if (rule.tier === "lost-work" && risk) return "hard";
+  return risk || location === "main" ? "refuse-once" : "allow";
+}
+
 /**
  * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
  * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
@@ -2074,6 +2194,106 @@ function substitutedIntoFetch(cmds, inner) {
   );
 }
 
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
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -2088,9 +2308,12 @@ function hardVerdict(parts) {
  *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
- * A lost-work row is hard unless `ctx.workAtRisk === false`, then refuse-once. `edits` is
- * the evidence from `shellEditTargets`. `host` is the hook's host; `ctx` is the call's
- * `{ cwd, root, dirs, workAtRisk? }` (`hookContext`).
+ * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
+ * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
+ * cleanup row runs in a feature worktree and is refused once in the main checkout
+ * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -2114,13 +2337,23 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER send a .env file or its values off the machine.",
     });
   }
-  const rows = tierRules(cmds);
-  const atRisk = !ctx || ctx.workAtRisk !== false;
-  const lost = rows.find((r) => r.tier === "lost-work");
-  if (lost && atRisk) {
+  const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
+  const hits = tierHits(cmds, guard.location);
+  const rows = hits.map((h) => h.rule);
+  const tiers = hits.map((h) => hitTier(h, guard.location, ctx));
+  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
+  if (ownerApply && guard.mode === "managed") {
     return hardVerdict({
-      id: lost.id,
-      what: lost.what,
+      id: ownerApply.id,
+      what: ownerApply.what,
+      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
+    });
+  }
+  const lostAt = tiers.indexOf("hard");
+  if (lostAt >= 0) {
+    return hardVerdict({
+      id: rows[lostAt].id,
+      what: rows[lostAt].what,
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
@@ -2138,7 +2371,7 @@ function classifyShell(c, host, ctx) {
       id: production.id,
       what: `${production.program} ${production.subcommands[0]}`,
     };
-  const once = rows.find((r) => r.tier === "refuse-once" || r.tier === "lost-work");
+  const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
       tier: "refuse-once",
@@ -2163,10 +2396,9 @@ function classifyShell(c, host, ctx) {
       what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
     };
   }
-  if (typeof usesFetch !== "function" || typeof shellEditTargets !== "function") return null;
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
-  const edits = shellEditTargets(cmds, st);
-  const found = hasEditEvidence(edits);
+  const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
+  const found = edits !== null && hasEditEvidence(edits);
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -2179,6 +2411,61 @@ function classifyShell(c, host, ctx) {
   return found ? { tier: "edit", edits } : null;
 }
 
+// --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
+// hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
+// opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
+// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
+// `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it.
+
+/**
+ * The read tier for a file path (`/` or `\` separated), first match wins:
+ *   `{ tier: "hard", path }`        — a private-key file (`mayNameKeyFile`);
+ *   `{ tier: "refuse-once", path }` — an env / secrets file: `.env`, `.env.*` except
+ *                                     `.env.example`;
+ *   null                            — nothing to say.
+ */
+function classifyRead(filePath) {
+  const p = String(filePath || "").replace(/\\/g, "/");
+  const kind = secretFileKind(p);
+  if (kind === "key") return { tier: "hard", path: p };
+  if (kind === "env") return { tier: "refuse-once", path: p };
+  return null;
+}
+
+/**
+ * `{ allow, reason }` for a classified read: a key file is refused on every call; an env file
+ * is refused on the first call and runs on the identical retry in the same session, which is
+ * logged. `call` is `{ hookCtx, session, agent }` (`hookCtx` from `hookContext`). On the retry
+ * `reason` is empty unless the retry log failed.
+ */
+function readVerdict(v, host, call) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  if (v.tier === "hard") {
+    return {
+      allow: false,
+      reason: `Blocked by bkit ${label} guardrails: reading private-key material is denied.\nNEVER read ${v.path}.\nAsk the user to supply what you need without putting the key in this conversation.`,
+    };
+  }
+  const ctx = withGuardContext(call.hookCtx);
+  const text = `bkit ${label} guardrails: reading ${v.path} may expose secrets.\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.`;
+  return holdOrRetry(
+    "guardrails",
+    call.session,
+    JSON.stringify(["read", ctx.cwd || "", v.path]),
+    text,
+    {
+      host,
+      session: call.session,
+      agent: call.agent,
+      cwd: ctx.cwd,
+      fid: ctx.guard.fid,
+      rule: "env-read",
+      command: `read ${v.path}`,
+    },
+    ctx.guard,
+  );
+}
+
 // --- Guard context: shared across all five guardrails hooks (bkit renders it from one
 // source). Tells a direct chat from a `/bkit-*` workflow or a bkit-manage run, and a feature
 // worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
@@ -2332,9 +2619,54 @@ function guardContext(ctx) {
   }
 }
 
-/** `ctx` with its guard context under `guard`. */
+/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out }`, never throws. */
+function guardRunGit(cwd, args) {
+  const env = { ...process.env };
+  for (const key of GUARD_GIT_ENV) delete env[key];
+  const run = require("node:child_process").spawnSync("git", args, {
+    cwd,
+    env,
+    encoding: "utf-8",
+    timeout: 2000,
+    stdio: ["ignore", "pipe", "ignore"],
+  });
+  const ok = !run.error && run.status === 0;
+  return { ok, out: ok ? String(run.stdout) : "" };
+}
+
+/**
+ * Whether a destructive git command would throw away work: `git status` lists any change in
+ * `paths` (the whole tree when empty). A failed or timed-out check, no repository, and
+ * `flags` holding `-x` or `-X` (a clean that also removes ignored files) count as at risk.
+ */
+function guardWorkAtRisk(cwd, paths, flags) {
+  if ((flags || []).some((f) => f === "-x" || f === "-X")) return true;
+  const args = ["status", "--porcelain=v1", "--untracked-files=normal"];
+  if (paths && paths.length > 0) args.push("--", ...paths);
+  const run = guardRunGit(cwd, args);
+  if (!run.ok) return true;
+  return run.out.trim() !== "";
+}
+
+/** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
+function guardBranchAtRisk(cwd, names) {
+  return (names || []).some((name) => {
+    if (guardRunGit(cwd, ["merge-base", "--is-ancestor", name, "HEAD"]).ok) return false;
+    const remote = guardRunGit(cwd, ["branch", "-r", "--contains", name]);
+    return !remote.ok || remote.out.trim() === "";
+  });
+}
+
+/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
-  return { ...ctx, guard: guardContext(ctx) };
+  const guard = guardContext(ctx);
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
+  return {
+    ...ctx,
+    guard,
+    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
+    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+  };
 }
 
 // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
@@ -2777,14 +3109,64 @@ if (typeof lexShell !== "function") {
   throw new Error("bkit: unrendered hook template");
 }
 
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
 /**
  * Takes the tool name, its arguments and optional session id; returns the refusal text
- * for a command `classifyShell` blocks or holds once, or null when allowed.
+ * for a command `classifyShell` blocks or holds once, a `read` or `webfetch` it refuses,
+ * or null when allowed.
  */
 function bkitGuardrails(toolName, args, sessionID) {
-  if (!SHELL_TOOLS.has(toolName)) return null;
   const input = args && typeof args === "object" ? args : null;
   if (!input) return null;
+  if (toolName === "read") return guardRead(input, sessionID);
+  if (toolName === "webfetch") return guardFetch(input, sessionID);
+  if (!SHELL_TOOLS.has(toolName)) return null;
   const cmd = shellCommandText(input.command);
   if (typeof cmd !== "string") return null;
   const c = cmd.trim();
diff --git a/dist/install/write.js b/dist/install/write.js
index 380dc2e13..e611f4342 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -211,6 +211,12 @@ function mergeManagedList(base, override) {
             const target = merged.find((t) => groupCommands(t).some((c) => cmds.some((bc) => bc === c || (bkitHookFile(c) !== undefined && bkitHookFile(c) === bkitHookFile(bc)))));
             if (!target || !Array.isArray(target.hooks))
                 continue;
+            // The guardrails group matches `Bash|Read`; a consumer hook in its old `Bash` group must not start firing on `Read`.
+            const isGuardrails = cmds.some((c) => bkitHookFile(c) === "bkit-guardrails.cjs");
+            if (isGuardrails && group.matcher !== target.matcher) {
+                kept.push({ ...group, hooks: extras });
+                continue;
+            }
             const have = new Set(target.hooks.map((h) => JSON.stringify(h)));
             const add = extras.filter((h) => !have.has(JSON.stringify(h)));
             target.hooks = [...target.hooks, ...add];
diff --git a/dist/ledgers/journal.js b/dist/ledgers/journal.js
index f87023029..aca27b773 100644
--- a/dist/ledgers/journal.js
+++ b/dist/ledgers/journal.js
@@ -166,12 +166,17 @@ export function appendJournalRow(file, row) {
     }
 }
 /**
- * Append a friction row to `<bookRoot>/.bkit/friction.jsonl` with `recurrenceCount` 1.
- * A recurrence appends the same-`key` fold winner again with a later `ts`, its
- * `recurrenceCount` raised by one and `lastConfirmed` = that `ts`. No line is
- * ever rewritten, so a row another writer appends meanwhile is kept.
+ * Append a friction row to `<bookRoot>/.bkit/friction.jsonl` with `recurrenceCount` set to
+ * `options.amount` (an integer >= 1, default 1). A recurrence appends the same-`key` fold
+ * winner again with a later `ts`, its `recurrenceCount` raised by `amount` and
+ * `lastConfirmed` = that `ts`. No line is ever rewritten, so a row another writer appends
+ * meanwhile is kept.
  */
 export function appendFrictionRow(bookRoot, row, options = {}) {
+    const amount = options.amount ?? 1;
+    if (!Number.isInteger(amount) || amount < 1) {
+        return { ok: false, error: "amount must be an integer >= 1" };
+    }
     const checked = validate(row);
     if (!checked.ok)
         return { ok: false, error: checked.reason ?? "invalid friction row" };
@@ -184,7 +189,9 @@ export function appendFrictionRow(bookRoot, row, options = {}) {
         // competing writer can never invalidate the prepared offset or count.
         const landed = appendLocked(file, (text) => {
             const prior = latestSameKey(text, row["key"]);
-            const next = prior === undefined ? { ...row, recurrenceCount: 1 } : recurrence(prior, row);
+            const next = prior === undefined
+                ? { ...row, recurrenceCount: amount }
+                : recurrence(prior, row, amount);
             return `${JSON.stringify(next)}\n`;
         }, { checkpoint: options.checkpoint });
         return { ok: true, receipt: { offset: landed.offset, bytes: landed.bytes } };
@@ -194,17 +201,17 @@ export function appendFrictionRow(bookRoot, row, options = {}) {
     }
 }
 /**
- * The row recording one more occurrence of `prior`: its fields with a `ts` later
+ * The row recording `amount` more occurrences of `prior`: its fields with a `ts` later
  * than its own, the raised count and `lastConfirmed`. A `CLOSED` prior reopens with
  * `row`'s `status`, so a fixed failure that comes back reaches triage again. Falls
  * back to `row`'s fields when `prior`'s no longer validate.
  */
-function recurrence(prior, row) {
+function recurrence(prior, row, amount) {
     const count = typeof prior["recurrenceCount"] === "number" ? prior["recurrenceCount"] : 1;
     const ts = typeof prior["ts"] === "number" && row["ts"] <= prior["ts"]
         ? mintTs(prior["ts"])
         : row["ts"];
-    const raised = { recurrenceCount: count + 1, lastConfirmed: ts };
+    const raised = { recurrenceCount: count + amount, lastConfirmed: ts };
     const reopened = prior["status"] === "CLOSED" ? { status: row["status"] } : {};
     const backfilledSummary = typeof prior["summary"] === "string" &&
         prior["summary"].trim() !== "" &&
diff --git a/dist/tools/instructions-sources.js b/dist/tools/instructions-sources.js
index adef4a310..4706517e7 100644
--- a/dist/tools/instructions-sources.js
+++ b/dist/tools/instructions-sources.js
@@ -364,7 +364,7 @@ function literals(src) {
     }
     return out;
 }
-const MESSAGE_START = /^(?:\[bkit [A-Za-z]+\]|bkit (?:[A-Za-z]+ )?guardrails:|Blocked|\nThis call was held once)/;
+const MESSAGE_START = /^(?:\[bkit [A-Za-z]+\]|bkit (?:[A-Za-z]+ |\$\{\w+\} )?guardrails:|Blocked|\nThis call was held once)/;
 /**
  * Agent-facing messages of a hook file: literals joined by `+` into one string, kept when
  * the string opens with a bkit hook prefix (`[bkit GateGuard]`, `bkit … guardrails:`,
@@ -396,10 +396,10 @@ export function hookMessages(src, file) {
         const start = group[0].start;
         const isFix = /\bfix:\s*$/.test(src.slice(Math.max(0, start - 20), start));
         const isNextArg = lastEnd !== -1 && /^\s*,\s*$/.test(src.slice(lastEnd, start));
-        if (!isFix && !isNextArg && !MESSAGE_START.test(parts[0]))
+        const text = parts.map((p, h) => (h === 0 ? p : `\${${holes[h - 1]}}${p}`)).join("");
+        if (!isFix && !isNextArg && !MESSAGE_START.test(text))
             continue;
         lastEnd = group[group.length - 1].end;
-        const text = parts.map((p, h) => (h === 0 ? p : `\${${holes[h - 1]}}${p}`)).join("");
         const fn = fns.filter((f) => f.at < group[0].start).pop()?.name ?? "";
         out.push({ file, fn, text, parts });
     }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index d56472632..2bc123b1d 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -16,7 +16,7 @@
 > - Optional `budgets`: the exact non-owner site count allowed per scope prefix. Measured = declared → `budgeted`.
 > - The generator reads the Overrides block before it writes. A malformed block aborts the run.
 >
-> **Not here:** The purpose-based view of responsibilities goes in `docs/components.md`. Implementation boundaries and deployment topology go in `docs/architecture.md`. Issue state stays in the tracker.
+> **Not here:** The purpose-based view of responsibilities goes in `docs/areas.md`. Implementation boundaries and deployment topology go in `docs/architecture.md`. Issue state stays in the tracker.
 >
 > **Update when:** A rule in `scripts/graphify/bkit-graph-drift-rules.json` is added, changed or removed, or a code change moves a status. Run `pnpm bkit:graph:refresh` in the same change.
 
@@ -1009,7 +1009,7 @@ Use this block to rename a node, hide a node or an edge, pin a note, or force no
 
 ## Component responsibilities
 
-Installation and upgrades own the managed-version marker. Host and provider adaptation uses tracker block substitution when rendering instructions and uses the egress registry for Cursor API access. The [component breakdown](areas.md#component-breakdown) explains how these responsibilities fit together. The generated register above names the owner module and reports uses outside it.
+Installation and upgrades own the managed-version marker. Host and provider adaptation uses tracker block substitution when rendering instructions and uses the egress registry for Cursor API access. The [area breakdown](areas.md#area-breakdown) explains how these responsibilities fit together. The generated register above names the owner module and reports uses outside it.
 
 ## Open questions
 
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 8888a45a9..f333b5828 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -924,3 +924,6 @@
 {"schema":3,"ts":1796282709911,"firstTs":1796282709911,"updates":1,"kind":"decision","key":"1143-local-ask-migration-moves-stack-asks-to-guard-production","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1143","docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md","docs/migrations.md"],"summary":"`bkit upgrade` drops git and shell asks the tiers cover from repo-local host permission files and moves the remaining stack-specific shell asks into `package.json` `bkit.guard.production`; non-shell asks stay and are reported","description":"Covers `.claude/settings.local.json` `permissions.ask`, Codex `.codex/rules/*.rules` `prefix_rule(decision=\"prompt\")` and the repo-root OpenCode `opencode.json`. User-level files are only reported by `bkit check`, never written. The migration prints each moved entry so a consumer can move it to `refuseOnce`.","rationale":"Local asks stall unattended runs exactly as shipped ones did; `production` is the only tier that still asks, so it is the faithful home for an ask the consumer wrote by hand.","alternatives":"Report local asks without migrating them (leaves the stall in place until each consumer edits by hand); move them to `refuseOnce` (silently weakens an ask the consumer chose).","status":"ACTIVE"}
 {"schema":3,"ts":1796282709912,"firstTs":1796282709912,"updates":1,"kind":"decision","key":"1143-no-guard-rule-for-skip-ci-on-code-commits","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1143","docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md"],"summary":"The guard adds no rule for a `[skip ci]` commit message on a commit with code; the pre-push hook and `bkit ci skip-token` already catch it","description":"Plan recommendation for #1143 Q9, option B; the owner confirms it at plan Gate 1. The tier test only asserts that a code-free `bkit [skip ci]` commit runs.","rationale":"A second copy of an existing failing check in the hook would be a parallel rule and would make every commit read the index.","alternatives":"Hard-deny a `[skip ci]` message when staged files include code (earlier signal, duplicate check).","status":"ACTIVE"}
 {"schema":3,"ts":1796287119410,"firstTs":1796282709904,"updates":2,"kind":"decision","key":"1143-guard-context-from-workflow-lock-and-manage-marker","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","model":"claude-opus-5-5"},"references":["1143","docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md","docs/plans/202612/logs/1143-guard-refuse-instead/plan-scope-check.md","260","1073",".bkit/core/engine/commands/workflow/locks.ts"],"summary":"The shell guard decides chat, workflow or managed run from files on disk: any manage `active` marker in the git common dir means a managed run; a feature worktree whose FID holds a live workflow lock, or the main checkout while a live lock has no `.worktrees/{FID}` folder, means a workflow; everything else is a chat","description":"Plan recommendation for #1143 Q1, option A, revised at plan review; the owner confirms it at plan Gate 1. Managed run: any `<git-common>/bkit-outbox/manage/*/active` exists, an unreadable one included. Workflow: the call runs inside `.worktrees/{FID}` (the FID matches the canonical slug) and `docs/plans/*/logs/{FID}/.lock` exists in the main checkout, or the call runs in the main checkout while a live lock names a FID that has no `.worktrees/{FID}` folder, which is how a run in the main checkout (a ship step, for example) looks. The guard removes GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE before it runs git.","rationale":"Keeps the owner release chat in the main checkout able to answer the production ask while builds run in worktrees, closes the gap where a workflow run in the main checkout would get an ask and stall, and uses only files that already exist or that #1073 creates.","alternatives":"Any lock or marker anywhere means not a chat (blocks the release chat whenever a build runs); host session ids recorded at workflow start (no host session ids in the engine today, and payloads differ per host); the first draft, where a workflow run in the main checkout counts as a chat (a production command there would get an ask and hang the run).","status":"ACTIVE"}
+{"schema":3,"ts":1796338547550,"firstTs":1796338547550,"updates":1,"kind":"decision","key":"260-manage-runs-on-every-host","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["260","https://github.com/cbartens/bkit/issues/260","1069","1072","1073","docs/plans/202611/260-milestone-orchestrator-autonomous-design.md",".bkit/core/.bkit/providers.md"],"summary":"/bkit-manage is built for every host bkit supports, not for the Claude desktop app only; a host gets the /bkit-manage file once its own live checks pass","description":"Replaces the design grill's Q3 answer \"Claude only\" (2026-11-19) and D15. The design keeps one table per host saying how that host starts, stops and lists worker sessions and how it wakes the manager (Claude desktop: start_session, SendMessage and a background task's end; Antigravity: swarm add / kill / status and its conversation messaging). Each host is listed only after a live check of those four things on that host, as #1069 does for the Claude desktop app. The per-workflow host allow-list (#1072) names the hosts that passed, and its test checks that the others get no file. The worker side (`bkit manage say` and the run's inbox.jsonl) is a bkit command and works on every host from the start. The 2026-11-19 sources for Codex, OpenCode and Cursor (no typeable subagent threads, no built-in wake-up, no push from worker to manager) are re-checked before those hosts are ruled in or out.","rationale":"answered by owner 2026-12-04: \"Yes, all hosts\", to the question \"Should #260 cover every host from now on, replacing your 19 Nov 'Claude only' answer?\", after \"260 must work for ALL hosts anyway so why another issue for antigravity? 260 is not just for claude??\". The owner already runs managers on Antigravity /swarm (#260 field notes 120 and 121), and the 2026-11-25 feasibility note on #260 found that Antigravity's main gap had closed.","alternatives":"Keep Claude desktop only (Q3, 2026-11-19); add Antigravity alone as a second host in its own sub-issue.","status":"ACTIVE"}
+{"schema":3,"ts":1796338547551,"firstTs":1796338547551,"updates":1,"kind":"decision","key":"260-worker-line-file-is-the-report","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["260","https://github.com/cbartens/bkit/issues/260","1073","docs/plans/202611/260-milestone-orchestrator-autonomous-design.md"],"summary":"A worker's line in the run's inbox.jsonl is the report; the host's own message only wakes the manager","description":"Reverses which of the two D27 treats as the report. `bkit manage say` writes each worker line to `<git-common>/bkit-outbox/manage/{PARENT_FID}/inbox.jsonl`; `manage hear`, the due list and `manage watch` read it from the file. The host's message (SendMessage in the Claude desktop app, the host's own messaging elsewhere) only starts the manager's turn, so a message that is held, dropped or refused loses no report, and a worker reports through a bkit command rather than through one host's tool.","rationale":"answered by owner 2026-12-04: \"ok do it\", to the proposal \"The inbox file is the channel, the host message only wakes the manager\". It is the piece of the manager that can work on every host (260-manage-runs-on-every-host).","alternatives":"Keep D27 as written: the message is the report and inbox.jsonl a backup copy for the watcher.","status":"ACTIVE"}
+{"schema":3,"ts":1796339173386,"firstTs":1796339173386,"updates":1,"kind":"decision","key":"rules-are-the-base-guard-hooks-add-to-them-never-replace-them","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1021","https://github.com/cbartens/bkit/issues/1021","1143",".agents/rules.md",".bkit/instructions.md",".bkit/core/hooks/guardrails-tiers.js",".bkit/core/.bkit/providers.md"],"summary":"The rules in `.agents/rules.md` and their copies in prompts are bkit's base safety layer on every host; guard hooks and permission files add enforcement on top and never replace a rule, so a rule is not removed or cut because a hook already blocks the same command","description":"Owner, 2026-12-04, on #1021. Rules are universal: the same text reaches every agent on all five hosts (Claude Code, Cursor, OpenCode, Codex, Antigravity) and under any host settings. Hooks differ by host: what they can block, whether a prompt can be shown, and whether they fire at all (Codex runs project hooks only once `.codex/` is trusted; every hook lets a call through when it cannot read its input). bkit aims for host parity so a user can switch hosts freely, so the safety a user gets must not depend on which host's hooks happen to work. Consequence: a rule bullet keeps its full meaning in `.agents/rules.md` and in every prompt that carries it even when a hook enforces the same thing on every host. A rule may still be reworded for clarity or to match new hook behaviour (as #1143 does), but not shortened on the grounds that a check covers it.","rationale":"The hook layer has gaps that only the rule covers: an untrusted Codex layer runs no hook, a hook that fails to parse its input fails open, a refused-once command runs on retry, and the hosts' permission files differ. A rule cut back to rely on a hook leaves those gaps open on exactly the hosts where the hook is weakest.","alternatives":"Shorten a rule to the clause the hook's message does not say once the hook blocks it on every host (the original #1021 plan; rejected because 'every host' never holds for every setup, and it ties the prompt text to one host's hook behaviour).","status":"ACTIVE"}
diff --git a/tests/fixtures/guard-tiers/lost-work.json b/tests/fixtures/guard-tiers/lost-work.json
new file mode 100644
index 000000000..cf511519f
--- /dev/null
+++ b/tests/fixtures/guard-tiers/lost-work.json
@@ -0,0 +1,13 @@
+{
+  "lostWork": [
+    "git reset --hard",
+    "git clean -fd",
+    "git clean -fdx",
+    "git clean -fX",
+    "git restore a.txt",
+    "git checkout -- a.txt",
+    "git branch -D unmerged"
+  ],
+  "cleanup": ["git reset", "git restore a.txt", "git clean -fd", "git stash push -m wip"],
+  "mainCheckout": ["git switch side", "git checkout side"]
+}
