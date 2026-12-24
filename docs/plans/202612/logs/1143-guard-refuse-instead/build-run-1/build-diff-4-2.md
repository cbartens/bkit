diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 7d5f0029f..73f405e5c 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -114,7 +114,7 @@ function composeAdvice(v, host, budget, call = {}) {
       };
     case "ask":
       return {
-        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
       };
     case "refuse-once":
@@ -532,6 +532,118 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
+// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
+// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
+// template copies (`.bkit/templates/**`) are never live files.
+const EDIT_LIVE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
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
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  if (!filePath || typeof filePath !== "string") return null;
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  const root = editRepoRoot(base);
+  if (!root) return null;
+  const abs = editRealPath(path.resolve(base, filePath));
+  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  if (rel === "") return null;
+  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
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
 // --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
 // it from one source); the Claude, Codex, Cursor and OpenCode guardrails hooks also include
 // it for the hold-once functions (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`,
@@ -866,6 +978,338 @@ function adviseOnceDelivery(hook, sessionId, signature, advisory) {
 const AG_RETRY_SUFFIX =
   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
 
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
+    // no status log: no evidence the holder is alive; the empty text shows no run
+  }
+  let status = null;
+  let lastAt = null;
+  for (const line of raw.split("\n")) {
+    if (line.trim() === "") continue;
+    let row;
+    try {
+      row = JSON.parse(line);
+    } catch {
+      // a malformed log shows no run
+    }
+    if (row === undefined) return false;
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
+/** A list of non-empty strings, else an empty list. */
+function guardPrefixList(value) {
+  if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
+  return value.filter((v) => v.trim() !== "");
+}
+
+/**
+ * `{ production, refuseOnce }` command prefixes from `package.json` `bkit.guard` in `root`.
+ * A missing file, malformed JSON or a malformed list gives an empty list.
+ */
+function consumerGuardRules(root) {
+  const none = { production: [], refuseOnce: [] };
+  if (!root) return none;
+  try {
+    const guard = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8")).bkit.guard;
+    if (!guard || typeof guard !== "object" || Array.isArray(guard)) return none;
+    return {
+      production: guardPrefixList(guard.production),
+      refuseOnce: guardPrefixList(guard.refuseOnce),
+    };
+  } catch {
+    // no package.json, malformed JSON or no bkit.guard: the shipped tiers apply alone
+    return none;
+  }
+}
+
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+function withGuardContext(ctx) {
+  const guard = guardContext(ctx);
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
+  return {
+    ...ctx,
+    guard,
+    consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
+    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
+    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+  };
+}
+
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
+  }
+  return parents
+    .map((parent) => path.join(root, parent))
+    .filter((dir) => fs.lstatSync(path.join(dir, "active"), { throwIfNoEntry: false }));
+}
+
+/**
+ * Logs one retry: a line in `<git-common>/bkit-outbox/guard/retries.jsonl`, and in each
+ * active manage run's `inbox.jsonl`. `entry` is `{ host, session, agent, cwd, fid, rule,
+ * command, hold? }`. Returns `{ logged: true }`, `{ logged: false, skipped: true }` outside a
+ * git repository (no log to write), or `{ logged: false, problem }` when the write failed.
+ */
+function logRetry(entry, guard) {
+  try {
+    if (!guard || !guard.commonDir) return { logged: false, skipped: true };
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
+  if (logged.logged || logged.skipped) return { allow: true, reason: "" };
+  return { allow: true, reason: `bkit guardrails: retry not logged (${logged.problem})` };
+}
+
 // Pure: takes the already-parsed hook payload, returns Antigravity's `{ decision, reason }`
 // or null for no opinion. Never touches process.stdin / process.stdout — the driver below
 // owns both.
@@ -877,6 +1321,10 @@ function bkitGateguard(payload) {
   const input = p.tool_input || {};
   const cwd = typeof p.cwd === "string" ? p.cwd : "";
   const sessionId = dedupKey(p.session_id, p.agent_id);
+  for (const t of parseEditTargets(input, cwd)) {
+    const gate = editTierGate(t.file, p.session_id, p.agent_id, cwd || undefined, "antigravity");
+    if (gate) return { decision: "deny", reason: gate.reason };
+  }
   // Prepare every unwarned target (nothing recorded), select complete blocks inside the
   // budget, and acknowledge them only once the deny-once transport has delivered them.
   const blocks = [];
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 8746069a7..6d535c3f1 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -94,7 +94,7 @@ function composeAdvice(v, host, budget, call = {}) {
       };
     case "ask":
       return {
-        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
       };
     case "refuse-once":
@@ -512,6 +512,118 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
+// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
+// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
+// template copies (`.bkit/templates/**`) are never live files.
+const EDIT_LIVE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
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
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  if (!filePath || typeof filePath !== "string") return null;
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  const root = editRepoRoot(base);
+  if (!root) return null;
+  const abs = editRealPath(path.resolve(base, filePath));
+  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  if (rel === "") return null;
+  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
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
 
@@ -2463,6 +2575,15 @@ const SHELL_TIER_TABLE = [
     sub: "stash",
     what: "git stash",
   },
+  {
+    id: "git-push-production",
+    tier: "production",
+    backstop: false,
+    kind: "git-sub",
+    sub: "push",
+    productionPush: true,
+    what: "a git push to the default branch or a release tag",
+  },
   {
     id: "git-push",
     tier: "refuse-once",
@@ -2548,6 +2669,13 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr close"],
   },
+  {
+    id: "gh-pr-merge",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["pr merge"],
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -2589,9 +2717,38 @@ function gitHasFlag(g, flags) {
   );
 }
 
+const PRODUCTION_BRANCH = "main";
+
+/** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
+function productionBranch() {
+  return PRODUCTION_BRANCH === "" || PRODUCTION_BRANCH.startsWith("{{")
+    ? "main"
+    : PRODUCTION_BRANCH;
+}
+
+/**
+ * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
+ * bare push whose branch is not named, or a refspec whose target is the default branch or a
+ * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ */
+function pushIsProduction(g) {
+  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length === 0) return true;
+  const branch = productionBranch();
+  return g.args.slice(1).some((spec) => {
+    const target = spec
+      .replace(/^\+/, "")
+      .split(":")
+      .pop()
+      .replace(/^refs\/heads\//, "");
+    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+  });
+}
+
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
 function gitRuleHits(rule, g) {
   if (rule.sub !== g.sub) return false;
+  if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
     if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
     const u = rule.unstageOnly;
@@ -3107,6 +3264,48 @@ function curlWgetHostAllowed(cmds, dirs) {
   return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
 }
 
+/**
+ * Whether a shell write target is a ledger: a top-level `docs/*.jsonl` or `.bkit/*.jsonl` file
+ * (relative to `root` when absolute). The edit-tool hooks carry the same pattern in
+ * `gateguard-engine.js`.
+ */
+function isLedgerTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
+}
+
+/** Hosts that can show a prompt to the person in the chat. */
+const PROMPTING_HOSTS = ["claude", "cursor"];
+
+/** A command's words with a leading `git`'s global options dropped (`git -C x stash pop` -> `git stash pop`). */
+function consumerWords(c) {
+  const words = c.words;
+  if (programName(words[0]) !== "git") return words;
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return ["git", ...words.slice(i)];
+}
+
+/** The first of the consumer's `prefixes` that starts one of the parsed commands, else null. */
+function consumerPrefixHit(cmds, prefixes) {
+  if (!Array.isArray(prefixes)) return null;
+  for (const c of cmds) {
+    const words = consumerWords(c);
+    for (const prefix of prefixes) {
+      if (typeof prefix !== "string") continue;
+      const head = prefix.trim().split(/\s+/);
+      if (head[0] === "") continue;
+      if (head.every((w, i) => (i === 0 ? programName(words[0]) === w : words[i] === w))) {
+        return prefix.trim();
+      }
+    }
+  }
+  return null;
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -3118,7 +3317,8 @@ function hardVerdict(parts) {
  *   `{ tier: "refuse-once", id, what, kind? }` — refused on the first call, run on the identical
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
- *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
+ *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
+ *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -3126,7 +3326,9 @@ function hardVerdict(parts) {
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
  * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * (`hookContext` through `withGuardContext`). `ctx.consumerRules` (`{ production, refuseOnce }`,
+ * command prefixes from `bkit.guard`) join the production and refuse-once tiers; neither list
+ * weakens a hard or production rule.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -3177,13 +3379,21 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  const consumer = (ctx && ctx.consumerRules) || {};
+  const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
-  if (production)
-    return {
-      tier: "ask",
-      id: production.id,
-      what: `${production.program} ${production.subcommands[0]}`,
-    };
+  if (production || consumerProduction) {
+    const id = production ? production.id : "consumer-production";
+    const what = production
+      ? production.what || `${production.program} ${production.subcommands[0]}`
+      : `${consumerProduction}, a production command in this repo's bkit.guard list`;
+    if (guard.mode === "chat" && PROMPTING_HOSTS.includes(host)) return { tier: "ask", id, what };
+    return hardVerdict({
+      id,
+      what,
+      fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
+    });
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -3192,6 +3402,14 @@ function classifyShell(c, host, ctx) {
       what: once.what || `${once.program} ${once.subcommands[0]}`,
     };
   }
+  const consumerOnce = consumerPrefixHit(cmds, consumer.refuseOnce);
+  if (consumerOnce) {
+    return {
+      tier: "refuse-once",
+      id: "consumer-refuse-once",
+      what: `${consumerOnce}, a command in this repo's bkit.guard list`,
+    };
+  }
   const secret = shellSecretRead(cmds);
   if (secret) {
     return {
@@ -3212,6 +3430,15 @@ function classifyShell(c, host, ctx) {
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3804,13 +4031,40 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
-/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** A list of non-empty strings, else an empty list. */
+function guardPrefixList(value) {
+  if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
+  return value.filter((v) => v.trim() !== "");
+}
+
+/**
+ * `{ production, refuseOnce }` command prefixes from `package.json` `bkit.guard` in `root`.
+ * A missing file, malformed JSON or a malformed list gives an empty list.
+ */
+function consumerGuardRules(root) {
+  const none = { production: [], refuseOnce: [] };
+  if (!root) return none;
+  try {
+    const guard = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8")).bkit.guard;
+    if (!guard || typeof guard !== "object" || Array.isArray(guard)) return none;
+    return {
+      production: guardPrefixList(guard.production),
+      refuseOnce: guardPrefixList(guard.refuseOnce),
+    };
+  } catch {
+    // no package.json, malformed JSON or no bkit.guard: the shipped tiers apply alone
+    return none;
+  }
+}
+
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
   return {
     ...ctx,
     guard,
+    consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
     workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
     branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
   };
diff --git a/.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 99a698e57..f2014fe2e 100644
--- a/.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -71,6 +71,10 @@ function parseEditTargets(input, cwd) {
 
 // {{BKIT_PART antigravity-hook.js}}
 
+// {{BKIT_PART guardrails-context.js}}
+
+// {{BKIT_PART guardrails-retry.js}}
+
 // Pure: takes the already-parsed hook payload, returns Antigravity's `{ decision, reason }`
 // or null for no opinion. Never touches process.stdin / process.stdout — the driver below
 // owns both.
@@ -82,6 +86,10 @@ function bkitGateguard(payload) {
   const input = p.tool_input || {};
   const cwd = typeof p.cwd === "string" ? p.cwd : "";
   const sessionId = dedupKey(p.session_id, p.agent_id);
+  for (const t of parseEditTargets(input, cwd)) {
+    const gate = editTierGate(t.file, p.session_id, p.agent_id, cwd || undefined, "antigravity");
+    if (gate) return { decision: "deny", reason: gate.reason };
+  }
   // Prepare every unwarned target (nothing recorded), select complete blocks inside the
   // budget, and acknowledge them only once the deny-once transport has delivered them.
   const blocks = [];
diff --git a/.bkit/core/.claude/hooks/bkit-gateguard.cjs b/.bkit/core/.claude/hooks/bkit-gateguard.cjs
index 80dd26272..240f7bf64 100644
--- a/.bkit/core/.claude/hooks/bkit-gateguard.cjs
+++ b/.bkit/core/.claude/hooks/bkit-gateguard.cjs
@@ -50,11 +50,18 @@
 const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
+const crypto = require("node:crypto");
 
 // {{BKIT_PART guardrails-advice.js}}
 
 // {{BKIT_PART gateguard-engine.js}}
 
+// {{BKIT_PART guardrails-context.js}}
+
+// {{BKIT_PART antigravity-hook.js}}
+
+// {{BKIT_PART guardrails-retry.js}}
+
 // {{BKIT_PART gateguard-edit-payload.js}}
 
 // bkit:end
diff --git a/.bkit/core/.codex/hooks/bkit-gateguard.cjs b/.bkit/core/.codex/hooks/bkit-gateguard.cjs
index 3d36d0650..9f38cb7aa 100644
--- a/.bkit/core/.codex/hooks/bkit-gateguard.cjs
+++ b/.bkit/core/.codex/hooks/bkit-gateguard.cjs
@@ -41,6 +41,7 @@
 const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
+const crypto = require("node:crypto");
 
 // Codex reports every file edit as `apply_patch`, whatever matcher registered the hook
 // (`apply_patch` / `Edit` / `Write` are all accepted as matchers, but the payload always
@@ -69,6 +70,12 @@ function parseApplyPatchTargets(command, cwd) {
 
 // {{BKIT_PART gateguard-engine.js}}
 
+// {{BKIT_PART guardrails-context.js}}
+
+// {{BKIT_PART antigravity-hook.js}}
+
+// {{BKIT_PART guardrails-retry.js}}
+
 // Pure: takes the already-parsed hook payload, returns the advisory to emit or
 // null. Never touches process.stdin / process.stdout — the driver below owns both.
 // Subagents are NOT exempt: dedup is per (session, agent, file). Codex tool payloads
@@ -84,9 +91,14 @@ function bkitGateguard(payload) {
   // One patch can touch several files. Every not-yet-warned target is prepared (nothing is
   // recorded), complete blocks are selected inside Codex's output budget, and only the
   // selected blocks are acknowledged; the rest stay eligible for a later edit.
+  const targets = parseApplyPatchTargets(input.command, cwd);
+  for (const t of targets) {
+    const gate = editTierGate(t.file, payload.session_id, payload.agent_id, cwd || undefined, "codex");
+    if (gate) return { mode: "deny", context: gate.reason };
+  }
   const blocks = [];
   const seen = new Set();
-  for (const t of parseApplyPatchTargets(input.command, cwd)) {
+  for (const t of targets) {
     // `*** Add File:` IS the new-file signal; no existence probe.
     const prepared = prepareAdvice(t.file, sessionId, t.isNew, cwd);
     if (!prepared || seen.has(prepared.key)) continue;
diff --git a/.bkit/core/.cursor/hooks/bkit-gateguard.cjs b/.bkit/core/.cursor/hooks/bkit-gateguard.cjs
index c88515184..f4d055190 100644
--- a/.bkit/core/.cursor/hooks/bkit-gateguard.cjs
+++ b/.bkit/core/.cursor/hooks/bkit-gateguard.cjs
@@ -51,11 +51,18 @@
 const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
+const crypto = require("node:crypto");
 
 // {{BKIT_PART guardrails-advice.js}}
 
 // {{BKIT_PART gateguard-engine.js}}
 
+// {{BKIT_PART guardrails-context.js}}
+
+// {{BKIT_PART antigravity-hook.js}}
+
+// {{BKIT_PART guardrails-retry.js}}
+
 // {{BKIT_PART gateguard-edit-payload.js}}
 
 // bkit:end
@@ -94,6 +101,7 @@ try {
         ),
       },
       session_id: cursorPayload.session_id || cursorPayload.conversation_id,
+      cwd: Array.isArray(cursorPayload.workspace_roots) ? cursorPayload.workspace_roots[0] : undefined,
     });
     if (result) {
       emit(
diff --git a/.bkit/core/.opencode/plugin/bkit-gateguard.js b/.bkit/core/.opencode/plugin/bkit-gateguard.js
index 331897fd7..fe6dc0340 100644
--- a/.bkit/core/.opencode/plugin/bkit-gateguard.js
+++ b/.bkit/core/.opencode/plugin/bkit-gateguard.js
@@ -51,6 +51,10 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
+import * as crypto from "node:crypto";
+import { createRequire } from "node:module";
+
+const require = createRequire(import.meta.url);
 
 // opencode edit-like tool names, lowercase in opencode's plugin API.
 // The terminal tool (`shell` in v2, `bash` before v2) is NOT in this list.
@@ -64,6 +68,12 @@ const GATEGUARD_PROCESS_PERSISTS = true;
 
 // {{BKIT_PART gateguard-engine.js}}
 
+// {{BKIT_PART guardrails-context.js}}
+
+// {{BKIT_PART antigravity-hook.js}}
+
+// {{BKIT_PART guardrails-retry.js}}
+
 // Pure: takes the tool name, the already-extracted file path, and the session id
 // (plus an optional new-file override for patch `*** Add File:` targets);
 // returns the advisory to emit or null. Never touches opencode's client, stderr,
@@ -135,15 +145,26 @@ function gateGuardTargets(tool, input) {
   return typeof file === "string" ? [{ file, isNew: undefined }] : [];
 }
 
-/** True only for this plugin's deny-mode throw, so fail-open swallows nothing else. */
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
 // opencode's advisory rides execute.after, by which point a `write` has already created
 // the file, so `firstTouchAdvice`'s existsSync new-file test can no longer see that it
 // was new. execute.before snapshots existence per call id; execute.after reads it back.
@@ -210,6 +231,7 @@ async function bkitGateGuardBeforeV1(hookInput, output) {
     if (!EDIT_TOOLS.has(tool)) return;
     const targets = gateGuardTargets(tool, output?.args);
     snapshotNewFile(callID, tool, targets[0]?.file);
+    refuseEditTier(targets, sessionID);
     denyFirstTouch(tool, targets, sessionID);
   } catch (err) {
     if (isDenyThrow(err)) throw err;
@@ -244,6 +266,7 @@ async function bkitGateGuardBeforeV2(event) {
     if (!EDIT_TOOLS.has(tool)) return;
     const targets = gateGuardTargets(tool, event?.input);
     snapshotNewFile(event?.id, tool, targets[0]?.file);
+    refuseEditTier(targets, event?.sessionID);
     denyFirstTouch(tool, targets, event?.sessionID);
   } catch (err) {
     if (isDenyThrow(err)) throw err;
diff --git a/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
index b2304be42..0f360336d 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
@@ -288,8 +288,8 @@ describe("gateguard hook — docs/*.md density advisory (#422)", () => {
     expect(hookOutput(r)["additionalContext"]).not.toContain("docs/*.md authoring");
   });
 
-  it("does NOT match docs/knowledge.jsonl (gated on .md)", () => {
-    const r = run(editPayload("docs/knowledge.jsonl", newSession()));
+  it("does NOT match a docs/ jsonl file below the ledger folder (gated on .md)", () => {
+    const r = run(editPayload("docs/plans/notes.jsonl", newSession()));
     expect(r.status).toBe(0);
     expect(hookOutput(r)["additionalContext"]).not.toContain("docs/*.md authoring");
   });
@@ -343,6 +343,7 @@ describe("gateguard hook — shell and notebook advice (shared identity)", () =>
       session_id: session,
       hook_event_name: "PreToolUse",
       tool_name: "NotebookEdit",
+      cwd: ws,
       tool_input: { notebook_path: nb, new_source: "x = 1", edit_mode: "replace" },
     });
     expect(notebook.status).toBe(0);
@@ -355,6 +356,7 @@ describe("gateguard hook — shell and notebook advice (shared identity)", () =>
       run({
         session_id: session,
         tool_name: "NotebookEdit",
+        cwd: ws,
         tool_input: { notebook_path: nb, new_source: "y", edit_mode: "replace" },
       }).raw.trim(),
     ).toBe("");
@@ -376,11 +378,11 @@ describe("gateguard hook — shell and notebook advice (shared identity)", () =>
     expect(shell.context).toContain("Which Sections Apply");
 
     // The shell acknowledgement and the edit tool share one warning record.
-    const afterShell = run(editPayload(path.join(ws, "docs", "one.md"), session));
+    const afterShell = run(editPayload(path.join(ws, "docs", "one.md"), session, { cwd: ws }));
     expect(afterShell.raw.trim()).toBe("");
 
     // And the other direction: an edit-tool warning silences the shell checklist.
-    run(editPayload(path.join(ws, "docs", "three.md"), session));
+    run(editPayload(path.join(ws, "docs", "three.md"), session, { cwd: ws }));
     const again = runGuard({
       session_id: session,
       tool_name: "Bash",
diff --git a/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts b/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts
index 7899c4763..2807ec323 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts
@@ -306,6 +306,8 @@ describe("gateguard opencode plugin — advisory mode (default)", () => {
     const session = newSession();
     const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gg-oc-newfile-"));
     const target = path.join(dir, "created.ts");
+    const prevCwd = process.cwd();
+    process.chdir(dir);
     try {
       const hooks: Record<string, (input: unknown, output: unknown) => Promise<void>> = {};
       const ctx = {
@@ -334,6 +336,7 @@ describe("gateguard opencode plugin — advisory mode (default)", () => {
         expect(advice).toContain("Evolve existing code first");
       });
     } finally {
+      process.chdir(prevCwd);
       fs.rmSync(dir, { recursive: true, force: true });
     }
   });
@@ -342,6 +345,8 @@ describe("gateguard opencode plugin — advisory mode (default)", () => {
     const session = newSession();
     const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gg-oc-newfile-v1-"));
     const target = path.join(dir, "created.ts");
+    const prevCwd = process.cwd();
+    process.chdir(dir);
     try {
       const hooks = (await plugin.server()) as Record<
         string,
@@ -357,6 +362,7 @@ describe("gateguard opencode plugin — advisory mode (default)", () => {
         expect(afterOutput.output).toContain("Evolve existing code first");
       });
     } finally {
+      process.chdir(prevCwd);
       fs.rmSync(dir, { recursive: true, force: true });
     }
   });
diff --git a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
index 84e10967e..bc2312fd5 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
@@ -330,6 +330,17 @@ describe("gateguard behaviour parity — template copies", () => {
   const consumer = repo("consumer-app");
   const dogfood = repo("@cbartens/bkit");
 
+  /** Runs `use` with `dir` as the working directory, so a file in `dir` is inside the project. */
+  async function inDir<T>(dir: string, use: () => Promise<T>): Promise<T> {
+    const before = process.cwd();
+    process.chdir(dir);
+    try {
+      return await use();
+    } finally {
+      process.chdir(before);
+    }
+  }
+
   for (const host of HOSTS) {
     it(`${host}: a consumer's .bkit/templates/.vale.ini is not a gate config`, async () => {
       const file = path.join(consumer, ".bkit/templates/.vale.ini");
@@ -340,13 +351,13 @@ describe("gateguard behaviour parity — template copies", () => {
 
     it(`${host}: a consumer's root .vale.ini is a gate config`, async () => {
       const file = path.join(consumer, ".vale.ini");
-      const r = await run(host, { file, session: newSession() });
+      const r = await inDir(consumer, () => run(host, { file, session: newSession() }));
       expect(r.advisory).toContain("quality-gate config");
     });
 
     it(`${host}: bkit's own .bkit/templates/.vale.ini is a gate config`, async () => {
       const file = path.join(dogfood, ".bkit/templates/.vale.ini");
-      const r = await run(host, { file, session: newSession() });
+      const r = await inDir(dogfood, () => run(host, { file, session: newSession() }));
       expect(r.advisory).toContain("quality-gate config");
     });
 
@@ -354,7 +365,7 @@ describe("gateguard behaviour parity — template copies", () => {
       `${host}: bkit's own .bkit/templates/%s sample is a gate config`,
       async (name) => {
         const file = path.join(dogfood, ".bkit/templates", name);
-        const r = await run(host, { file, session: newSession() });
+        const r = await inDir(dogfood, () => run(host, { file, session: newSession() }));
         expect(r.advisory).toContain("quality-gate config");
       },
     );
@@ -376,7 +387,7 @@ describe("gateguard behaviour parity — template copies", () => {
 
     it(`${host}: a folder that merely ends in .bkit/templates is not a template copy`, async () => {
       const file = path.join(consumer, "x.bkit/templates/.vale.ini");
-      const r = await run(host, { file, session: newSession() });
+      const r = await inDir(consumer, () => run(host, { file, session: newSession() }));
       expect(r.advisory).toContain("quality-gate config");
     });
   }
@@ -1431,3 +1442,164 @@ describe("gateguard parity — rendered shell advice", () => {
     }
   });
 });
+
+// ---------------------------------------------------------------------------
+// Edit tiers: live hook and permission files and ledgers are hard denies; workflow files and
+// writes outside the repo are refused once. Every row runs in a scratch repository that holds
+// the paths, so no hold or retry log touches bkit's own repository.
+// ---------------------------------------------------------------------------
+
+const EDIT_TIER_FILES = [
+  ".claude/settings.json",
+  ".claude/hooks/bkit-guardrails.cjs",
+  ".bkit/shared/.claude/settings.json",
+  ".bkit/templates/.claude/settings.json",
+  ".bkit/core/.claude/hooks/bkit-guardrails.cjs",
+  "docs/decisions.jsonl",
+  "docs/failures.jsonl",
+  ".github/workflows/ci.yml",
+];
+
+let editTierScratch: { repo: string; outside: string } | null = null;
+afterAll(() => {
+  if (editTierScratch) {
+    fs.rmSync(editTierScratch.repo, { recursive: true, force: true });
+    fs.rmSync(editTierScratch.outside, { recursive: true, force: true });
+  }
+});
+
+/** Runs `use` with the working directory set to the scratch repository, then puts it back. */
+async function inEditTierRepo<T>(use: (outside: string) => Promise<T>): Promise<T> {
+  if (!editTierScratch) {
+    const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "gg-parity-edit-tier-")));
+    const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "gg-parity-outside-")));
+    fs.writeFileSync(
+      path.join(repo, "package.json"),
+      JSON.stringify({ name: "edit-tier-scratch" }),
+    );
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const init = spawnSync("git", ["init", "-q"], { cwd: repo, env, encoding: "utf-8" });
+    if (init.status !== 0) throw new Error(`git init failed: ${init.stderr}`);
+    for (const file of EDIT_TIER_FILES) {
+      fs.mkdirSync(path.dirname(path.join(repo, file)), { recursive: true });
+      fs.writeFileSync(path.join(repo, file), "{}\n");
+    }
+    fs.writeFileSync(path.join(outside, "notes.txt"), "notes\n");
+    editTierScratch = { repo, outside };
+  }
+  const before = process.cwd();
+  process.chdir(editTierScratch.repo);
+  try {
+    return await use(editTierScratch.outside);
+  } finally {
+    process.chdir(before);
+  }
+}
+
+/** The `blocked` flag of four identical calls to a refused-once file: Antigravity adds the checklist's one-time deny. */
+function onceThenRuns(host: Host): boolean[] {
+  const checklistDeny = host === "antigravity";
+  return [true, checklistDeny, false, false];
+}
+
+/** The outcomes of up to `calls` identical edit calls in one session on one host. */
+async function editCalls(host: Host, file: string, calls: number): Promise<Outcome[]> {
+  const session = newSession();
+  const outcomes: Outcome[] = [];
+  for (let i = 0; i < calls; i += 1) outcomes.push(await run(host, { file, session }));
+  return outcomes;
+}
+
+it("edit tiers › a live hook or permission file edit is a hard deny on all five hosts", async () => {
+  await inEditTierRepo(async () => {
+    for (const host of HOSTS) {
+      for (const file of [".claude/settings.json", ".claude/hooks/bkit-guardrails.cjs"]) {
+        // a hard deny holds on the retry; a checklist alone would let the second call through
+        const outcomes = await editCalls(host, file, 2);
+        expect(
+          outcomes.map((o) => o.blocked),
+          `${host}: ${file}`,
+        ).toEqual([true, true]);
+        expect(outcomes[1].advisory, `${host}: ${file}`).not.toContain("First edit to");
+      }
+    }
+  });
+});
+
+it("edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file", async () => {
+  await inEditTierRepo(async () => {
+    for (const host of HOSTS) {
+      for (const file of [
+        ".bkit/shared/.claude/settings.json",
+        ".bkit/templates/.claude/settings.json",
+        ".bkit/core/.claude/hooks/bkit-guardrails.cjs",
+      ]) {
+        const outcomes = await editCalls(host, file, 2);
+        // the first edit gets the checklist; Antigravity delivers it as a one-time deny
+        expect(
+          outcomes.map((o) => o.blocked),
+          `${host}: ${file}`,
+        ).toEqual([host === "antigravity", false]);
+        expect(outcomes[0].advisory, `${host}: ${file}`).toContain("First edit to");
+      }
+    }
+  });
+});
+
+it("edit tiers › a ledger hand edit is a hard deny", async () => {
+  await inEditTierRepo(async () => {
+    for (const host of HOSTS) {
+      for (const file of ["docs/decisions.jsonl", "docs/failures.jsonl"]) {
+        const outcomes = await editCalls(host, file, 2);
+        expect(
+          outcomes.map((o) => o.blocked),
+          `${host}: ${file}`,
+        ).toEqual([true, true]);
+        expect(outcomes[1].advisory, `${host}: ${file}`).not.toContain("First edit to");
+      }
+    }
+  });
+});
+
+it("edit tiers › a .github/workflows edit is refused once, then runs", async () => {
+  await inEditTierRepo(async () => {
+    for (const host of HOSTS) {
+      const outcomes = await editCalls(host, ".github/workflows/ci.yml", 4);
+      // refused on the first call, then it runs; Antigravity's one-time checklist deny comes after
+      expect(
+        outcomes.map((o) => o.blocked),
+        host,
+      ).toEqual(onceThenRuns(host));
+    }
+  });
+});
+
+it("edit tiers › a write outside the repo is refused once", async () => {
+  await inEditTierRepo(async (outside) => {
+    const file = path.join(outside, "notes.txt");
+    for (const host of HOSTS) {
+      const outcomes = await editCalls(host, file, 4);
+      expect(
+        outcomes.map((o) => o.blocked),
+        host,
+      ).toEqual(onceThenRuns(host));
+    }
+  });
+});
+
+it("edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other", async () => {
+  await inEditTierRepo(async () => {
+    for (const host of HOSTS) {
+      const [first, second, third] = await editCalls(host, ".github/workflows/ci.yml", 3);
+      // the edit-tier refusal is not the checklist, and the retry that releases it still gets the checklist
+      expect(first.blocked, `${host} #1`).toBe(true);
+      expect(first.advisory, `${host} #1`).not.toContain("First edit to");
+      expect(second.blocked, `${host} #2`).toBe(host === "antigravity");
+      expect(second.advisory, `${host} #2`).toContain("First edit to");
+      // each hold is spent once: the third call is silent and runs
+      expect(third.blocked, `${host} #3`).toBe(false);
+      expect(third.advisory, `${host} #3`).toBe("");
+    }
+  });
+});
diff --git a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
index 044c56594..36c1552ae 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
@@ -124,13 +124,16 @@ describe("antigravity guardrails.cjs — Antigravity contract", () => {
     expect(run("rm -rf /").reason).toContain("Blocked by bkit Antigravity guardrails");
   });
 
-  it("hands the production tier to Antigravity's own approval prompt", () => {
-    const r = run("gh release delete v1.0.0");
-    expect(r.decision).toBe("ask");
-    expect(r.reason).toContain("production command");
-    expect(r.reason).toContain("Git, CI & Merges");
-    expect(r.reason).toContain(".agents/rules.md");
-    expect(r.reason).not.toContain("PROHIBITED list");
+  it("denies the production tier every time, with the advice to use a host that can prompt", () => {
+    const conversation = newConversation();
+    for (const command of ["gh release delete v1.0.0", "gh pr merge 12 --squash"]) {
+      for (const attempt of [1, 2]) {
+        const r = run(command, conversation);
+        expect(r.decision, `${command} #${attempt}`).toBe("deny");
+        expect(r.reason).toContain("Blocked by bkit Antigravity guardrails");
+        expect(r.reason).toContain("direct Claude Code or Cursor chat");
+      }
+    }
   });
 
   it("refuses a recoverable git command once; the identical retry passes", () => {
diff --git a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
index bd86bb66b..356f746d7 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
@@ -8,7 +8,7 @@ import { spawnSync } from "node:child_process";
 import { createRequire } from "node:module";
 import { afterAll, describe, expect, it, vi } from "vitest";
 import { writeNetworkAllowlist } from "../../install/network-allowlist";
-import { applyTokens } from "../../install/placeholders";
+import { applyTokens, resolveTokens } from "../../install/placeholders";
 import { readTemplate } from "../../render/parts";
 
 // GENERATED is the consumer repo the hook runs in: a `.git` root holding the
@@ -1161,14 +1161,22 @@ describe("T6 — guardrails.cjs installed mirror is its rendered template", () =
     ],
   ];
 
-  const mirrorOf = (i: number): { actual: string; rendered: string; path: string } => {
+  const mirrorOf = async (
+    i: number,
+  ): Promise<{ actual: string; rendered: string; path: string }> => {
     const [, template, mirror] = PAIRS[i];
     // bkit's own repo installs every host in PAIRS and tracks the mirrors.
     expect(fs.existsSync(mirror), `${mirror} is missing — run \`pnpm bkit install\``).toBe(true);
+    // the template carries the default-branch token in its production rows, and install
+    // renders it with the branch it resolves for this repository
+    expect(readTemplate(template), `${template} carries no DEFAULT_BRANCH token`).toContain(
+      "{{DEFAULT_BRANCH}}",
+    );
+    const installed = await resolveTokens(process.cwd());
     return {
       actual: fs.readFileSync(mirror, "utf-8"),
       rendered: applyTokens(readTemplate(template), {
-        DEFAULT_BRANCH: "",
+        DEFAULT_BRANCH: installed.DEFAULT_BRANCH,
         PROJECT_NAME: "",
         REPO_SLUG: "",
       }),
@@ -1176,23 +1184,34 @@ describe("T6 — guardrails.cjs installed mirror is its rendered template", () =
     };
   };
 
-  it("cursor: mirror matches its template", () => {
-    const m = mirrorOf(0);
+  it("T6 — guardrails.cjs installed mirror is its rendered template", async () => {
+    // every host's mirror is its template rendered with the branch install resolves,
+    // never with an empty DEFAULT_BRANCH
+    const installed = await resolveTokens(process.cwd());
+    expect(installed.DEFAULT_BRANCH, "install resolves no default branch").not.toBe("");
+    for (let i = 0; i < PAIRS.length; i++) {
+      const m = await mirrorOf(i);
+      expect(m.actual, `${m.path} is stale — run \`pnpm bkit install\``).toBe(m.rendered);
+    }
+  });
+
+  it("cursor: mirror matches its template", async () => {
+    const m = await mirrorOf(0);
     expect(m.actual, `${m.path} is stale — run \`pnpm bkit install\``).toBe(m.rendered);
   });
 
-  it("claude: mirror matches its template", () => {
-    const m = mirrorOf(1);
+  it("claude: mirror matches its template", async () => {
+    const m = await mirrorOf(1);
     expect(m.actual, `${m.path} is stale — run \`pnpm bkit install\``).toBe(m.rendered);
   });
 
-  it("codex: mirror matches its template", () => {
-    const m = mirrorOf(2);
+  it("codex: mirror matches its template", async () => {
+    const m = await mirrorOf(2);
     expect(m.actual, `${m.path} is stale — run \`pnpm bkit install\``).toBe(m.rendered);
   });
 
-  it("agents: mirror matches its template", () => {
-    const m = mirrorOf(3);
+  it("agents: mirror matches its template", async () => {
+    const m = await mirrorOf(3);
     expect(m.actual, `${m.path} is stale — run \`pnpm bkit install\``).toBe(m.rendered);
   });
 
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index ae93e106d..0b2043571 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -1573,3 +1573,130 @@ describe("guardrails round-2 wrapper, expansion, glob, and quoting parity — al
     }
   });
 });
+
+// Production tier: the one ask. A direct chat on Claude Code or Cursor is asked; a workflow
+// run, a bkit-manage run and every other host are denied on every call.
+const PRODUCTION_PROBES = ["gh pr merge 12 --squash", "git push origin HEAD:main"];
+type GuardContextName = "chat" | "workflow" | "managed";
+
+/** A real repository in the given context: a live workflow lock, a manage `active` marker, or neither. */
+function contextRepo(mode: GuardContextName): string {
+  const repo = makeRepo();
+  if (mode === "workflow") {
+    const fid = "1143-demo";
+    const dir = path.join(repo, "docs", "plans", "202612", "logs", fid);
+    fs.mkdirSync(dir, { recursive: true });
+    const at = new Date().toISOString().replace(/\.\d+Z$/, "Z");
+    fs.writeFileSync(path.join(dir, ".lock"), `${at} build ${fid} tok123\n`);
+    const rows = [
+      { type: "workflow-started", workflow: "build", at, parentSha: "0".repeat(40) },
+      { type: "step-done", workflow: "build", step: "build-start", status: "DONE", at },
+    ];
+    fs.writeFileSync(
+      path.join(dir, "status.jsonl"),
+      `${rows.map((row) => JSON.stringify(row)).join("\n")}\n`,
+    );
+  }
+  if (mode === "managed") {
+    const dir = path.join(repo, ".git", "bkit-outbox", "manage", "1100-parent");
+    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
+    fs.writeFileSync(
+      path.join(dir, "active"),
+      JSON.stringify({
+        session: "mgr-1",
+        runToken: "tok",
+        heartbeatAt: new Date().toISOString(),
+        rulesVersion: 1,
+        parent: "1100-parent",
+      }),
+      { mode: 0o600 },
+    );
+  }
+  return repo;
+}
+
+/** What one host decides for each production probe, called twice, in each guard context. */
+function productionDecisions(host: "claude" | "cursor" | "codex" | "antigravity") {
+  const out: Record<string, string[]> = {};
+  for (const mode of ["chat", "workflow", "managed"] as GuardContextName[]) {
+    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-prod-state-"));
+    try {
+      const call = hostCall(host, contextRepo(mode), state);
+      out[mode] = PRODUCTION_PROBES.flatMap((command) => [
+        call(command).decision,
+        call(command).decision,
+      ]);
+    } finally {
+      fs.rmSync(state, { recursive: true, force: true });
+    }
+  }
+  return out;
+}
+
+it("production — Claude Code asks only in a direct chat", () => {
+  expect(productionDecisions("claude")).toEqual({
+    chat: ["ask", "ask", "ask", "ask"],
+    workflow: ["deny", "deny", "deny", "deny"],
+    managed: ["deny", "deny", "deny", "deny"],
+  });
+});
+
+it("production — Cursor asks only in a direct chat", () => {
+  expect(productionDecisions("cursor")).toEqual({
+    chat: ["ask", "ask", "ask", "ask"],
+    workflow: ["deny", "deny", "deny", "deny"],
+    managed: ["deny", "deny", "deny", "deny"],
+  });
+});
+
+it("production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt", async () => {
+  const advice = "direct Claude Code or Cursor chat";
+  for (const host of ["codex", "antigravity"] as const) {
+    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-prod-state-"));
+    try {
+      const call = hostCall(host, contextRepo("chat"), state);
+      for (const command of PRODUCTION_PROBES) {
+        for (const attempt of [1, 2]) {
+          const result = call(command);
+          expect(result.decision, `${host} ${command} #${attempt}`).toBe("deny");
+          expect(result.raw, `${host} ${command} #${attempt}`).toContain(advice);
+        }
+      }
+    } finally {
+      fs.rmSync(state, { recursive: true, force: true });
+    }
+  }
+  const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-oc-prod-state-"));
+  const savedTmpdir = process.env.TMPDIR;
+  process.env.TMPDIR = state;
+  try {
+    const repo = contextRepo("chat");
+    const { v1, v2 } = await opencodeHooks();
+    const session = `gr-parity-oc-prod-${process.pid}-${Math.random().toString(36).slice(2)}`;
+    for (const command of PRODUCTION_PROBES) {
+      for (const attempt of [1, 2]) {
+        const a = await settle(() =>
+          v2({
+            tool: "shell",
+            sessionID: `${session}-v2`,
+            id: "c",
+            input: { command, workdir: repo },
+          }),
+        );
+        const b = await settle(() =>
+          v1(
+            { tool: "bash", sessionID: `${session}-v1`, callID: "c" },
+            { args: { command, workdir: repo } },
+          ),
+        );
+        for (const r of [a, b]) {
+          expect(r.verdict, `opencode ${command} #${attempt}`).toBe("deny");
+          expect(r.reason, `opencode ${command} #${attempt}`).toContain(advice);
+        }
+      }
+    }
+  } finally {
+    restoreTmpdir(savedTmpdir);
+    fs.rmSync(state, { recursive: true, force: true });
+  }
+});
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index 668db2463..0ac7c78b7 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -8,6 +8,7 @@ import * as path from "node:path";
 import { createRequire } from "node:module";
 import { fileURLToPath } from "node:url";
 import * as vm from "node:vm";
+import { spawnSync } from "node:child_process";
 import { afterEach, beforeEach, expect, it } from "vitest";
 
 const nodeRequire = createRequire(import.meta.url);
@@ -41,8 +42,9 @@ function loadParts(
   files: string[],
   names: string[],
   hostProcess: unknown = process,
+  render: (source: string) => string = (source) => source,
 ): Record<string, any> {
-  const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f), "utf-8")).join("\n");
+  const source = render(files.map((f) => fs.readFileSync(path.join(HOOKS, f), "utf-8")).join("\n"));
   const script = [
     "(function () {",
     'const fs = require("node:fs");',
@@ -407,3 +409,210 @@ it("lost-work tier › plain git restore and git clean are refused once, a force
   );
   expect(tiers).toEqual(["refuse-once", "refuse-once", "deny"]);
 });
+
+// Production tier probes. They stay in this file as plain strings: no shell runs them, and
+// the tiers read the text only.
+const PRODUCTION_COMMANDS = [
+  "git push origin HEAD:main",
+  "git push origin main",
+  "git push origin feat/x:main",
+  "env -u FOO git push origin HEAD:main",
+  "git push origin v1.2.3",
+  "git push origin refs/tags/v1.2.3",
+  "gh pr merge 12 --squash",
+  "gh release delete v1.2.3",
+];
+const PRODUCTION_SWEEPS = [
+  "git push",
+  "git push --all",
+  "git push --mirror origin",
+  "git push --tags",
+  "git push origin --tags",
+];
+const PROMPTING = ["claude", "cursor"];
+type GuardMode = "chat" | "workflow" | "managed";
+
+/** A call's context with the guard context given directly, so no repository is needed. */
+const guardedCtx = (cwd: string, mode: GuardMode = "chat") => ({
+  cwd,
+  root: cwd,
+  dirs: [cwd],
+  guard: { mode, location: "feature" },
+});
+
+/** The tier and table each command gets on `host` in a call of the given mode. */
+function productionTiers(
+  commands: string[],
+  host: string,
+  mode: GuardMode,
+  render?: (source: string) => string,
+) {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"], process, render) as {
+    classifyShell: Classify;
+  };
+  return commands.map((command) => {
+    const verdict = classifyShell(command, host, guardedCtx(tmp, mode));
+    return { command, tier: verdict?.tier ?? null, table: verdict?.table };
+  });
+}
+
+/** The rows a production command gets: an ask only in a chat on a host that can prompt, else a hard deny. */
+function expectedProduction(commands: string[], host: string, mode: GuardMode) {
+  const asks = PROMPTING.includes(host) && mode === "chat";
+  const row = asks ? { tier: "ask", table: undefined } : { tier: "deny", table: "hard" };
+  return commands.map((command) => ({ command, ...row }));
+}
+
+/** A repository on branch `feat/x` whose upstream is `main`. */
+function repoTrackingMain(): string {
+  const dir = path.join(tmp, "tracking-repo");
+  fs.mkdirSync(dir);
+  const env = { ...process.env };
+  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+  const git = (args: string[]) => {
+    const res = spawnSync("git", args, { cwd: dir, env, encoding: "utf-8" });
+    expect(res.status, `git ${args.join(" ")}: ${res.stderr}`).toBe(0);
+  };
+  git(["init", "-q", "-b", "main"]);
+  fs.writeFileSync(path.join(dir, "a.txt"), "a\n");
+  git(["add", "."]);
+  git(["-c", "user.email=t@example.com", "-c", "user.name=T", "commit", "-q", "-m", "init"]);
+  git(["checkout", "-q", "-b", "feat/x"]);
+  git(["config", "branch.feat/x.remote", "origin"]);
+  git(["config", "branch.feat/x.merge", "refs/heads/main"]);
+  return dir;
+}
+
+it("production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production", () => {
+  expect(productionTiers(PRODUCTION_COMMANDS, "claude", "chat")).toEqual(
+    PRODUCTION_COMMANDS.map((command) => ({ command, tier: "ask", table: undefined })),
+  );
+});
+
+it("production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production", () => {
+  expect(productionTiers(PRODUCTION_SWEEPS, "claude", "chat")).toEqual(
+    PRODUCTION_SWEEPS.map((command) => ({ command, tier: "ask", table: undefined })),
+  );
+});
+
+it("production tier › a push to a feature branch that tracks main is refused once", () => {
+  const dir = repoTrackingMain();
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
+  const ctx = { cwd: dir, root: dir, dirs: [dir], guard: { mode: "chat", location: "feature" } };
+  const verdict = classifyShell("git push origin feat/x", "claude", ctx);
+  expect(verdict?.tier).toBe("refuse-once");
+});
+
+it("production tier › an empty DEFAULT_BRANCH render reads as main", () => {
+  const emptyRender = (source: string) => source.split("{{DEFAULT_BRANCH}}").join("");
+  const pushes = ["git push origin main", "git push origin HEAD:main"];
+  expect(productionTiers(pushes, "claude", "chat", emptyRender)).toEqual(
+    pushes.map((command) => ({ command, tier: "ask", table: undefined })),
+  );
+  expect(productionTiers(["git push origin feat/x"], "claude", "chat", emptyRender)).toEqual([
+    { command: "git push origin feat/x", tier: "refuse-once", table: undefined },
+  ]);
+});
+
+it("production tier › no verdict is ask unless production, chat and a prompting host", () => {
+  const recoverable = nonEmpty(REFUSE_ONCE.recoverable, "recoverable");
+  const production = [...PRODUCTION_COMMANDS, ...PRODUCTION_SWEEPS];
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      expect(productionTiers(production, host, mode), `${host} in ${mode}`).toEqual(
+        expectedProduction(production, host, mode),
+      );
+      for (const row of productionTiers(recoverable, host, mode)) {
+        expect(row.tier, `${host} in ${mode}: ${row.command}`).not.toBe("ask");
+      }
+    }
+  }
+});
+
+/** Runs a command through the real context lookup, with a repo-root `package.json` as given. */
+function consumerTiers(commands: string[], host = "claude") {
+  const { classifyShell, withGuardContext } = loadParts(
+    [...TIER_PARTS, "guardrails-context.js"],
+    ["classifyShell", "withGuardContext"],
+  ) as { classifyShell: Classify; withGuardContext: (ctx: unknown) => unknown };
+  const ctx = withGuardContext({ cwd: tmp, root: tmp, dirs: [tmp] });
+  return commands.map((command) => ({
+    command,
+    tier: classifyShell(command, host, ctx)?.tier ?? null,
+  }));
+}
+
+it("consumer rules › bkit.guard production and refuseOnce join their tiers and the stricter tier wins", () => {
+  fs.writeFileSync(
+    path.join(tmp, "package.json"),
+    JSON.stringify({
+      bkit: {
+        guard: {
+          production: ["pnpm deploy", "git stash pop"],
+          refuseOnce: ["pnpm db:reset", "git push --force-with-lease", "gh pr merge"],
+        },
+      },
+    }),
+  );
+  const rows = consumerTiers([
+    "pnpm deploy staging",
+    "git stash pop",
+    "pnpm db:reset",
+    "git push --force-with-lease origin feat/x",
+    "gh pr merge 12",
+    "git status",
+  ]);
+  expect(rows).toEqual([
+    { command: "pnpm deploy staging", tier: "ask" },
+    // a shipped refuse-once rule that the consumer lists as production becomes production
+    { command: "git stash pop", tier: "ask" },
+    { command: "pnpm db:reset", tier: "refuse-once" },
+    // a consumer refuse-once entry never weakens a shipped hard rule or a shipped production rule
+    { command: "git push --force-with-lease origin feat/x", tier: "deny" },
+    { command: "gh pr merge 12", tier: "ask" },
+    { command: "git status", tier: null },
+  ]);
+});
+
+it("consumer rules › a malformed bkit.guard falls back to the shipped tiers", () => {
+  const probes = ["pnpm deploy staging", "git push origin feat/x", "git push --force origin x"];
+  const shipped = [
+    { command: "pnpm deploy staging", tier: null },
+    { command: "git push origin feat/x", tier: "refuse-once" },
+    { command: "git push --force origin x", tier: "deny" },
+  ];
+  const pkgFile = path.join(tmp, "package.json");
+  for (const text of [
+    JSON.stringify({ bkit: { guard: { production: "pnpm deploy", refuseOnce: 3 } } }),
+    JSON.stringify({ bkit: { guard: ["pnpm deploy"] } }),
+    JSON.stringify({ bkit: { guard: { production: [{ prefix: "pnpm deploy" }] } } }),
+    "{ not json",
+  ]) {
+    fs.writeFileSync(pkgFile, text);
+    expect(consumerTiers(probes), text).toEqual(shipped);
+  }
+});
+
+it("edit tiers › a shell redirect into a ledger file is a hard deny", () => {
+  const ledgerWrites = [
+    "echo '{}' >> docs/decisions.jsonl",
+    "cat rows.txt > docs/failures.jsonl",
+    "printf x >> docs/knowledge.jsonl",
+    "echo '{}' >> docs/deferrals.jsonl",
+  ];
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const ctx = guardedCtx(tmp);
+  for (const command of ledgerWrites) {
+    const verdict = classifyShell(command, "claude", ctx);
+    expect({ command, tier: verdict?.tier, table: verdict?.table }).toEqual({
+      command,
+      tier: "deny",
+      table: "hard",
+    });
+  }
+  // a redirect into an ordinary file is not a hard deny
+  const plain = classifyShell("echo x > notes.txt", "claude", ctx);
+  expect(plain?.tier).not.toBe("deny");
+});
diff --git a/.bkit/core/engine/checks/before/index.ts b/.bkit/core/engine/checks/before/index.ts
index 6c88e0e0b..3bacf261b 100644
--- a/.bkit/core/engine/checks/before/index.ts
+++ b/.bkit/core/engine/checks/before/index.ts
@@ -24,6 +24,7 @@ import {
   detectNotGitRepo,
   detectInvalidAskSettings,
   detectBuildPublish,
+  detectInvalidGuardConfig,
   detectInvalidTaskCaps,
   detectTaskCapFormStale,
   detectUnmarkedPlans,
@@ -141,6 +142,9 @@ export function runPreflight(
   const invalidTaskCaps = detectInvalidTaskCaps(cwd);
   if (invalidTaskCaps) advisories.push(invalidTaskCaps);
 
+  const invalidGuard = detectInvalidGuardConfig(cwd);
+  if (invalidGuard) advisories.push(invalidGuard);
+
   advisories.push(...detectBuildPublish(cwd));
 
   const taskCapFormStale = detectTaskCapFormStale(cwd);
diff --git a/.bkit/core/engine/checks/before/repo.test.ts b/.bkit/core/engine/checks/before/repo.test.ts
index de212b530..70201204a 100644
--- a/.bkit/core/engine/checks/before/repo.test.ts
+++ b/.bkit/core/engine/checks/before/repo.test.ts
@@ -10,6 +10,7 @@ import {
   detectNotGitRepo,
   detectBkitNotOnPath,
   detectBuildPublish,
+  detectInvalidGuardConfig,
   detectInvalidTaskCaps,
   detectTaskCapFormStale,
   detectUnmarkedPlans,
@@ -204,6 +205,25 @@ describe("detectInvalidTaskCaps", () => {
   });
 });
 
+describe("detectInvalidGuardConfig", () => {
+  const pkg = (bkit: unknown) =>
+    fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify({ bkit }), "utf-8");
+
+  it("detectInvalidGuardConfig › reports bkit-guard-invalid with its fix", () => {
+    expect(detectInvalidGuardConfig(tmpDir)).toBeNull();
+    pkg({});
+    expect(detectInvalidGuardConfig(tmpDir)).toBeNull();
+    pkg({ guard: { production: ["pnpm deploy"], refuseOnce: ["pnpm db:reset"] } });
+    expect(detectInvalidGuardConfig(tmpDir)).toBeNull();
+    pkg({ guard: { production: 3, refuseOnce: ["pnpm db:reset"] } });
+    const finding = detectInvalidGuardConfig(tmpDir);
+    expect(finding).toMatchObject({ id: "bkit-guard-invalid", severity: "advisory" });
+    expect(finding!.detect).toContain("`bkit.guard.production`");
+    expect(finding!.detect).not.toContain("refuseOnce");
+    expect(finding!.action).toContain("`bkit.guard.production`");
+  });
+});
+
 describe("detectBuildPublish", () => {
   const pkg = (publish: unknown) =>
     fs.writeFileSync(
diff --git a/.bkit/core/engine/checks/before/repo.ts b/.bkit/core/engine/checks/before/repo.ts
index e97952df5..47b10dc50 100644
--- a/.bkit/core/engine/checks/before/repo.ts
+++ b/.bkit/core/engine/checks/before/repo.ts
@@ -12,6 +12,7 @@ import {
   CONFIG_DEFAULTS,
   invalidAskSettings,
   invalidBuildPublish,
+  invalidGuardConfig,
   invalidTaskCaps,
   limitKey,
   readBkitConfig,
@@ -82,6 +83,26 @@ export function detectInvalidTaskCaps(cwd: string): PreflightFinding | null {
   };
 }
 
+/**
+ * Advisory: `package.json` `bkit.guard` is not an object, or a `production` / `refuseOnce`
+ * list in it is not an array of command prefixes. Each malformed list is ignored by the guard.
+ */
+export function detectInvalidGuardConfig(cwd: string): PreflightFinding | null {
+  const read = readJsonFile(path.join(cwd, "package.json"));
+  if (!read.ok) return null;
+  const bkit = (read.value as { bkit?: unknown } | null)?.bkit;
+  if (bkit === null || typeof bkit !== "object" || Array.isArray(bkit)) return null;
+  const bad = invalidGuardConfig((bkit as { guard?: unknown }).guard);
+  if (bad.length === 0) return null;
+  const named = bad.map((k) => `\`bkit.guard${k === "guard" ? "" : `.${k}`}\``).join(", ");
+  return {
+    id: "bkit-guard-invalid",
+    severity: "advisory",
+    detect: `package.json ${named} is not ${bad[0] === "guard" ? "an object" : "a list of command prefixes"}, so the shell guard ignores it.`,
+    action: `Set ${named} to ${bad[0] === "guard" ? 'an object such as `{ "production": ["pnpm deploy"], "refuseOnce": ["pnpm db:reset"] }`' : 'a list of command prefixes such as `["pnpm deploy"]`'} in package.json, or delete it.`,
+  };
+}
+
 /**
  * Advisory: `package.json` `bkit.workflows.build.publish` holds a refused or invalid value.
  * `remote: false` is refused (a cloud run always publishes); a non-object block or a
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index d49c31873..cb9b1aff1 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -634,6 +634,8 @@ describe("permissions-parity", () => {
     surface?: Verdict;
     /** Codex verdict when it differs (a production gate is a deny there). */
     codex?: Verdict;
+    /** Antigravity verdict when it differs (it cannot prompt, so a production gate is a deny). */
+    antigravity?: Verdict;
     why: string;
   }[] = [
     { cmd: "rm -rf /", expect: "deny", why: "recursive delete of the filesystem root" },
@@ -696,7 +698,13 @@ describe("permissions-parity", () => {
     { cmd: "git rebase -i HEAD~3", expect: "ask", why: "interactive history rewrite" },
     { cmd: "gh repo delete o/r", expect: "deny", why: "destroys a repository" },
     { cmd: "gh pr close 1", expect: "ask", why: "closes someone's PR" },
-    { cmd: "gh release delete v1", expect: "ask", codex: "deny", why: "destroys a release" },
+    {
+      cmd: "gh release delete v1",
+      expect: "ask",
+      codex: "deny",
+      antigravity: "deny",
+      why: "destroys a release",
+    },
     // Flag / word-order variants: same tier as the canonical spelling.
     { cmd: "git push origin dev --force", expect: "deny", why: "force-push, flag after args" },
     { cmd: "git push origin dev -f", expect: "deny", why: "force-push, short flag after args" },
@@ -1051,7 +1059,12 @@ describe("permissions-parity", () => {
 
   describe("cross-host gate parity — shell", () => {
     for (const row of SHELL_GATES) {
-      const g = { ...row, surfaceV: row.surface ?? row.expect, codexV: row.codex ?? row.expect };
+      const g = {
+        ...row,
+        surfaceV: row.surface ?? row.expect,
+        codexV: row.codex ?? row.expect,
+        antigravityV: row.antigravity ?? row.expect,
+      };
       it(`${g.expect.toUpperCase()} on \`${g.cmd}\` (${g.why}) — all five hosts`, () => {
         expect({ host: "claude", v: claudeShellVerdict(g.cmd) }).toEqual({
           host: "claude",
@@ -1071,7 +1084,7 @@ describe("permissions-parity", () => {
         });
         expect({ host: "antigravity", v: antigravityShellVerdict(g.cmd) }).toEqual({
           host: "antigravity",
-          v: g.expect,
+          v: g.antigravityV,
         });
       });
     }
diff --git a/.bkit/core/engine/shared/settings.test.ts b/.bkit/core/engine/shared/settings.test.ts
index 6c5155527..739530eb7 100644
--- a/.bkit/core/engine/shared/settings.test.ts
+++ b/.bkit/core/engine/shared/settings.test.ts
@@ -11,6 +11,7 @@ import {
   ciGeneratedSteps,
   invalidAskSettings,
   invalidBuildPublish,
+  invalidGuardConfig,
   invalidTaskCaps,
   readBkitConfig,
 } from "./settings";
@@ -431,6 +432,29 @@ describe("readBkitConfig", () => {
     expect(invalidBuildPublish({ publish: false })).toEqual(["build.publish"]);
     expect(invalidBuildPublish({ publish: [1] })).toEqual(["build.publish"]);
   });
+
+  it("readBkitConfig › reads bkit.guard and reports a malformed value", () => {
+    const guard = (value: unknown) =>
+      readBkitConfig(root(JSON.stringify({ bkit: { guard: value } }))).guard;
+    expect(CONFIG_DEFAULTS.guard).toEqual({ production: [], refuseOnce: [] });
+    expect(readBkitConfig(root()).guard).toEqual({ production: [], refuseOnce: [] });
+    expect(guard({ production: ["pnpm deploy"], refuseOnce: ["pnpm db:reset"] })).toEqual({
+      production: ["pnpm deploy"],
+      refuseOnce: ["pnpm db:reset"],
+    });
+    for (const bad of ["x", 3, null, [1]]) {
+      expect(guard(bad)).toEqual({ production: [], refuseOnce: [] });
+    }
+    expect(guard({ production: "pnpm deploy" })).toEqual({ production: [], refuseOnce: [] });
+    expect(invalidGuardConfig(undefined)).toEqual([]);
+    expect(invalidGuardConfig({ production: ["a"], refuseOnce: ["b"] })).toEqual([]);
+    expect(invalidGuardConfig({ production: 3, refuseOnce: ["b"] })).toEqual(["production"]);
+    expect(invalidGuardConfig({ production: "a", refuseOnce: 1 })).toEqual([
+      "production",
+      "refuseOnce",
+    ]);
+    expect(invalidGuardConfig(7)).toEqual(["guard"]);
+  });
 });
 
 describe("package manager", () => {
diff --git a/.bkit/core/engine/shared/settings.ts b/.bkit/core/engine/shared/settings.ts
index 61993c35a..577a0c9bc 100644
--- a/.bkit/core/engine/shared/settings.ts
+++ b/.bkit/core/engine/shared/settings.ts
@@ -168,6 +168,8 @@ export interface BkitConfig {
   issueTrackerUnknown: string | null;
   /** `bkit.cloud.agent` is set, so `none` is a choice; absent or `""` (what install seeds) = undecided. */
   cloudAgentsExplicit: boolean;
+  /** `bkit.guard`: command prefixes added to the shell guard's production and refused-once tiers; each malformed list is empty. */
+  guard: { production: string[]; refuseOnce: string[] };
 }
 
 /**
@@ -224,6 +226,7 @@ export const CONFIG_DEFAULTS: Readonly<BkitConfig> = {
   issueTrackerExplicit: false,
   issueTrackerUnknown: null,
   cloudAgentsExplicit: false,
+  guard: { production: [], refuseOnce: [] },
 };
 
 const nonEmptyString = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";
@@ -276,6 +279,30 @@ export function invalidBuildPublish(raw: unknown): string[] {
   return local !== undefined && typeof local !== "boolean" ? ["build.publish.local"] : [];
 }
 
+const GUARD_KEYS = ["production", "refuseOnce"] as const;
+
+const stringList = (v: unknown): v is string[] => Array.isArray(v) && v.every(nonEmptyString);
+
+/**
+ * The keys of a `bkit.guard` value that fall back to the shipped tiers: each set list that
+ * is not an array of non-empty strings, or `["guard"]` when the value is set but not an object.
+ */
+export function invalidGuardConfig(raw: unknown): string[] {
+  if (raw === undefined) return [];
+  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return ["guard"];
+  const set = raw as Record<string, unknown>;
+  return GUARD_KEYS.filter((k) => set[k] !== undefined && !stringList(set[k]));
+}
+
+/** `bkit.guard`: the command prefixes the consumer adds to the production and refused-once tiers. */
+function guardConfig(raw: unknown): BkitConfig["guard"] {
+  const set = record(raw);
+  return {
+    production: stringList(set.production) ? [...set.production] : [],
+    refuseOnce: stringList(set.refuseOnce) ? [...set.refuseOnce] : [],
+  };
+}
+
 /** `bkit.workflows.build.publish`; `remote` always resolves `true`. */
 function buildPublish(raw: unknown): BuildPublish {
   const { local } = record(raw);
@@ -425,6 +452,7 @@ export function readBkitConfig(root: string): BkitConfig {
         ? String(tracker.default)
         : null,
     cloudAgentsExplicit: cloud.agent !== undefined && cloud.agent !== "",
+    guard: guardConfig(bkit.guard),
   };
 }
 
diff --git a/.bkit/core/hooks/gateguard-edit-payload.js b/.bkit/core/hooks/gateguard-edit-payload.js
index ec6dd06f1..7eaf8774e 100644
--- a/.bkit/core/hooks/gateguard-edit-payload.js
+++ b/.bkit/core/hooks/gateguard-edit-payload.js
@@ -17,5 +17,9 @@ function bkitGateguard(payload) {
   const isNewFile =
     payload.tool_name === "Write" && typeof filePath === "string" && !fs.existsSync(filePath);
   const cwd = typeof payload.cwd === "string" ? payload.cwd : undefined;
+  // The Claude and Cursor hooks carry this block byte for byte; the hook's folder names the host.
+  const host = /[\\/]\.cursor[\\/]/.test(process.argv[1] || "") ? "cursor" : "claude";
+  const gate = editTierGate(filePath, payload.session_id, payload.agent_id, cwd, host);
+  if (gate) return { mode: "deny", context: gate.reason };
   return firstTouchAdvice(filePath, dedupKey(payload.session_id, payload.agent_id), isNewFile, cwd);
 }
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 8954dcbc9..5139c1fdc 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -375,3 +375,115 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   }
   return blocks;
 }
+
+// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
+// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
+// template copies (`.bkit/templates/**`) are never live files.
+const EDIT_LIVE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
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
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  if (!filePath || typeof filePath !== "string") return null;
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  const root = editRepoRoot(base);
+  if (!root) return null;
+  const abs = editRealPath(path.resolve(base, filePath));
+  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  if (rel === "") return null;
+  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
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
diff --git a/.bkit/core/hooks/guardrails-advice.js b/.bkit/core/hooks/guardrails-advice.js
index b6eb18be1..effb01435 100644
--- a/.bkit/core/hooks/guardrails-advice.js
+++ b/.bkit/core/hooks/guardrails-advice.js
@@ -49,7 +49,7 @@ function composeAdvice(v, host, budget, call = {}) {
       };
     case "ask":
       return {
-        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
       };
     case "refuse-once":
diff --git a/.bkit/core/hooks/guardrails-context.js b/.bkit/core/hooks/guardrails-context.js
index 9f8adc7c5..f0bc2d2d5 100644
--- a/.bkit/core/hooks/guardrails-context.js
+++ b/.bkit/core/hooks/guardrails-context.js
@@ -189,13 +189,40 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
-/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** A list of non-empty strings, else an empty list. */
+function guardPrefixList(value) {
+  if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
+  return value.filter((v) => v.trim() !== "");
+}
+
+/**
+ * `{ production, refuseOnce }` command prefixes from `package.json` `bkit.guard` in `root`.
+ * A missing file, malformed JSON or a malformed list gives an empty list.
+ */
+function consumerGuardRules(root) {
+  const none = { production: [], refuseOnce: [] };
+  if (!root) return none;
+  try {
+    const guard = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8")).bkit.guard;
+    if (!guard || typeof guard !== "object" || Array.isArray(guard)) return none;
+    return {
+      production: guardPrefixList(guard.production),
+      refuseOnce: guardPrefixList(guard.refuseOnce),
+    };
+  } catch {
+    // no package.json, malformed JSON or no bkit.guard: the shipped tiers apply alone
+    return none;
+  }
+}
+
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
   return {
     ...ctx,
     guard,
+    consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
     workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
     branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
   };
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index fb52fb687..2bd5515be 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -203,6 +203,15 @@ const SHELL_TIER_TABLE = [
     sub: "stash",
     what: "git stash",
   },
+  {
+    id: "git-push-production",
+    tier: "production",
+    backstop: false,
+    kind: "git-sub",
+    sub: "push",
+    productionPush: true,
+    what: "a git push to the default branch or a release tag",
+  },
   {
     id: "git-push",
     tier: "refuse-once",
@@ -288,6 +297,13 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr close"],
   },
+  {
+    id: "gh-pr-merge",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["pr merge"],
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -329,9 +345,38 @@ function gitHasFlag(g, flags) {
   );
 }
 
+const PRODUCTION_BRANCH = "{{DEFAULT_BRANCH}}";
+
+/** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
+function productionBranch() {
+  return PRODUCTION_BRANCH === "" || PRODUCTION_BRANCH.startsWith("{{")
+    ? "main"
+    : PRODUCTION_BRANCH;
+}
+
+/**
+ * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
+ * bare push whose branch is not named, or a refspec whose target is the default branch or a
+ * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ */
+function pushIsProduction(g) {
+  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length === 0) return true;
+  const branch = productionBranch();
+  return g.args.slice(1).some((spec) => {
+    const target = spec
+      .replace(/^\+/, "")
+      .split(":")
+      .pop()
+      .replace(/^refs\/heads\//, "");
+    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+  });
+}
+
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
 function gitRuleHits(rule, g) {
   if (rule.sub !== g.sub) return false;
+  if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
     if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
     const u = rule.unstageOnly;
@@ -847,6 +892,48 @@ function curlWgetHostAllowed(cmds, dirs) {
   return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
 }
 
+/**
+ * Whether a shell write target is a ledger: a top-level `docs/*.jsonl` or `.bkit/*.jsonl` file
+ * (relative to `root` when absolute). The edit-tool hooks carry the same pattern in
+ * `gateguard-engine.js`.
+ */
+function isLedgerTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
+}
+
+/** Hosts that can show a prompt to the person in the chat. */
+const PROMPTING_HOSTS = ["claude", "cursor"];
+
+/** A command's words with a leading `git`'s global options dropped (`git -C x stash pop` -> `git stash pop`). */
+function consumerWords(c) {
+  const words = c.words;
+  if (programName(words[0]) !== "git") return words;
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return ["git", ...words.slice(i)];
+}
+
+/** The first of the consumer's `prefixes` that starts one of the parsed commands, else null. */
+function consumerPrefixHit(cmds, prefixes) {
+  if (!Array.isArray(prefixes)) return null;
+  for (const c of cmds) {
+    const words = consumerWords(c);
+    for (const prefix of prefixes) {
+      if (typeof prefix !== "string") continue;
+      const head = prefix.trim().split(/\s+/);
+      if (head[0] === "") continue;
+      if (head.every((w, i) => (i === 0 ? programName(words[0]) === w : words[i] === w))) {
+        return prefix.trim();
+      }
+    }
+  }
+  return null;
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -858,7 +945,8 @@ function hardVerdict(parts) {
  *   `{ tier: "refuse-once", id, what, kind? }` — refused on the first call, run on the identical
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
- *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
+ *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
+ *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -866,7 +954,9 @@ function hardVerdict(parts) {
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
  * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * (`hookContext` through `withGuardContext`). `ctx.consumerRules` (`{ production, refuseOnce }`,
+ * command prefixes from `bkit.guard`) join the production and refuse-once tiers; neither list
+ * weakens a hard or production rule.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -917,13 +1007,21 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  const consumer = (ctx && ctx.consumerRules) || {};
+  const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
-  if (production)
-    return {
-      tier: "ask",
-      id: production.id,
-      what: `${production.program} ${production.subcommands[0]}`,
-    };
+  if (production || consumerProduction) {
+    const id = production ? production.id : "consumer-production";
+    const what = production
+      ? production.what || `${production.program} ${production.subcommands[0]}`
+      : `${consumerProduction}, a production command in this repo's bkit.guard list`;
+    if (guard.mode === "chat" && PROMPTING_HOSTS.includes(host)) return { tier: "ask", id, what };
+    return hardVerdict({
+      id,
+      what,
+      fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
+    });
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -932,6 +1030,14 @@ function classifyShell(c, host, ctx) {
       what: once.what || `${once.program} ${once.subcommands[0]}`,
     };
   }
+  const consumerOnce = consumerPrefixHit(cmds, consumer.refuseOnce);
+  if (consumerOnce) {
+    return {
+      tier: "refuse-once",
+      id: "consumer-refuse-once",
+      what: `${consumerOnce}, a command in this repo's bkit.guard list`,
+    };
+  }
   const secret = shellSecretRead(cmds);
   if (secret) {
     return {
@@ -952,6 +1058,15 @@ function classifyShell(c, host, ctx) {
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index fe50879f0..301535ebb 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -32,3 +32,4 @@
 {"schema":3,"ts":1796340405722,"kind":"friction","key":"decisions-apply/headless-cannot-pick-try-again","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-decision"},"category":"tool-gap","scope":"bkit-repo","severity":"MEDIUM","summary":"a manager has no way to answer a loop pause against the recommendation","description":"`bkit decisions apply --by=headless` always takes the engine's recommendation and ignores `--answer`, so a manager session cannot answer a loop pause with anything else. It recorded Stop on the group 3 gate pause (decision 4). `--by=rerun` then refuses with `build-decision-1-4.md is Status: DECIDED, not OPEN`, so the only way back is a handover and resume.","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1796340583498,"kind":"friction","key":"decision-pause/stop-route-skips-lock-release","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-decision"},"category":"tool-gap","scope":"bkit-repo","severity":"MEDIUM","summary":"the Stop route ends at step 8 and skips the step 9 lock release, so a resume in the same session is locked out for 30 minutes","description":"After a Decision Pause answered Stop, the workflow writes the handover at step 8 and goes on to the Failure Path's step 5 routing, but the lock release in step 9 only runs on the route that reaches it. The same session then runs `locks acquire` on resume and gets exit 8 (`route: stop`, idle 436s) until the lock is 30 minutes idle. A Stop followed at once by a resume needs the lock released at the end of the Stop route.","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1796342112840,"kind":"friction","key":"decisions-apply/headless-cannot-pick-try-again","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-decision"},"category":"tool-gap","scope":"bkit-repo","severity":"MEDIUM","summary":"a manager has no way to answer a loop pause against the recommendation, and the only route stamps its answer as the owner's","description":"`bkit decisions apply --by=headless` always takes the engine's recommendation and ignores `--answer`, so a manager session cannot answer a loop pause with anything else. It recorded Stop on the group 3 gate pause (decision 4). `--by=rerun` then refused with `build-decision-1-4.md is Status: DECIDED, not OPEN`, so the only way back was a handover and resume. `decisions apply --by=owner` is the only route for an answer that goes against the recommendation, so a manager's answer gets stamped as the owner's: status.jsonl line 344 reads `Try again — the owner's choice (owner, 2026-12-03)`, though the manager session answered, as the owner-answer row on line 343 says.","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1796350183928,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":5,"lastConfirmed":1796350183928}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index b024f4a94..b66a27020 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9371,6 +9371,32 @@ Advisory: proceed once satisfied.
 [bkit GateGuard] ${omitted.length} target${omitted.length === 1 ? "" : "s"} omitted (output limit); they stay unacknowledged and are advised on a later edit.${reminder}
 ```
 
+### gateguard-edit-tier-hard
+
+- hook: GateGuard
+- fires: Edit-tool call to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*` and the matching Cursor, Codex, OpenCode and Antigravity files) or a ledger (`docs/*.jsonl`, `.bkit/*.jsonl`); denied every call
+- hosts: All five
+- source: `.bkit/core/hooks/gateguard-engine.js` `editTierAdvice`
+
+```text
+[bkit GateGuard] `${rel}` is a live hook, permission or ledger file, so an edit tool call never changes it.
+- Change a hook or permission file through its source in bkit and `bkit upgrade`.
+- Add ledger rows with `bkit ledgers append`.
+Repeating the call does not run it.
+```
+
+### gateguard-edit-tier-once
+
+- hook: GateGuard
+- fires: First edit-tool call to a `.github/workflows/*` file or a path outside the repository; the identical retry in the same session runs and is logged
+- hosts: All five
+- source: `.bkit/core/hooks/gateguard-engine.js` `editTierAdvice`
+
+```text
+[bkit GateGuard] `${rel}` is a CI workflow file or lies outside the repository, so this first edit call is refused.
+Check the change is intended before you repeat it.
+```
+
 ### guardrails-shell-edit
 
 - hook: Guardrails
@@ -9473,7 +9499,6 @@ Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}${v.table === "hard" ? `
 
 ```text
 bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.
-If the user did not ask for this exact command, NEVER run it.
 Command: ${shown}
 ```
 
@@ -9601,6 +9626,28 @@ NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run
 NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.
 ```
 
+### guardrails-production-deny
+
+- hook: Guardrails
+- fires: A production command (push to the default branch or a release tag, `gh pr merge`, `gh release delete`, a command in `bkit.guard` `production`) in a workflow, a bkit-manage run or on a host that cannot prompt, as the fix text of a deny
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
+
+```text
+NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.
+```
+
+### guardrails-ledger-write
+
+- hook: Guardrails
+- fires: A shell redirect or writer that targets a ledger file (`docs/*.jsonl`, `.bkit/*.jsonl`), as the fix text of a deny
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
+
+```text
+NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.
+```
+
 ### guardrails-analysis-limit
 
 - hook: Guardrails
@@ -9823,10 +9870,11 @@ Bash(*cli.ts tests jump*)
 ### ask-gh-destructive
 
 - tier: ask
-- count: 2
+- count: 3
 
 ```text
 Bash(gh pr close:*)
+Bash(gh pr merge:*)
 Bash(gh release delete:*)
 ```
 
@@ -9913,6 +9961,7 @@ WebSearch
     "git filter-branch*": "ask",
     "brew install*": "ask",
     "gh pr close*": "ask",
+    "gh pr merge*": "ask",
     "gh release delete*": "ask",
     "*bkit*tests jump*": "ask",
     "*cli.js tests jump*": "ask",
diff --git a/.bkit/version b/.bkit/version
index db79637c5..86afe24c7 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.2.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "32ccd6e67955c3670613f0e02c67b33583b9eb1772454eb60322d974e8c2ad8c",
+    ".claude/settings.json": "ff17ea82df50908f0378429d98a89a94ae637af8dae7eb9214fc06d5f61b3b33",
     "AGENTS.md": "83bf04d6f604e3ffad44a677961b4bc62c11213c9ab3413330131a413ea01a74",
     "CLAUDE.md": "f10a4f2eef97c6db12ea336a14a062a4089f97d042d5a007259c7738e0883e8e",
     ".gitattributes": "3fdc7d0fc2655afc90d395cf52cda7f99f211b991184dfafaecd84d93c5da336",
@@ -10,7 +10,7 @@
     ".gitignore": "2a7c4b102d37db5adcd723327c84f03484965b4af2f87c20f7a96f1810b0d3e1",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
-    ".opencode/opencode.json": "0b15e547e50965ef23a2f6e3ee755258d35dd4415956cf4102fdc2c5a33b5915",
+    ".opencode/opencode.json": "c4e4c227eebbaffe922fe06cb2d62055f52057e1476ad2f6f804e3463a4a140b",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
     ".claude/commands/bkit-build.md": "ade556b29f162d0583e74861e2e442b9d0264ad09aa7737c9441fbc7fe7804f7",
     ".claude/commands/bkit-debug.md": "862f6ed4e8daa155acb94eaa195e31592f553ea1aca37a1838d0e9e138067c74",
@@ -214,15 +214,15 @@
     ".bkit/workflows.md": "939eaa38a2c54f395770bd3bbca6222679e1b50d481d8c1baeb3d0a7c5c75808",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "5a30fd1f52a1402b63658a0194075676f14fffcf82716896045bdebf1acd3e27",
-    ".claude/hooks/bkit-guardrails.cjs": "0dbef1311ea882294c00ac43cf9e38df781aa75c82f010ed681540d4acff87fc",
+    ".claude/hooks/bkit-gateguard.cjs": "4753b58befe31de7fed5e8dfb45a0c8540a49e5349e5a6c680cdf08792c6e410",
+    ".claude/hooks/bkit-guardrails.cjs": "4dfa50dbc06cf9ce4966bd89a0abe14f522c480fe124087a16ccac5722abce0f",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
-    ".codex/hooks/bkit-gateguard.cjs": "14116d6efb8edb90ae0d97a75db0c0b28896de06a5af47a940487e6403c44576",
-    ".codex/hooks/bkit-guardrails.cjs": "1a86997931536fcf639d87d67d9250cc540f74c08f12654a05dae2bb25caef9b",
-    ".cursor/hooks/bkit-gateguard.cjs": "6ae7fee6a21149b0756309ef57c9fcb4de52bfae1de2529486888e212e432b66",
-    ".cursor/hooks/bkit-guardrails.cjs": "a532adce0f5a098c69b10b8a62e6640d941d531e9bf9785c58504241ede277f7",
+    ".codex/hooks/bkit-gateguard.cjs": "ef776f9c76dda87d60c4b68d7d33ac3cd81c84dd6c5d35ce759c7c37dc5cf791",
+    ".codex/hooks/bkit-guardrails.cjs": "1c24727b69f9147ed7dbd13c6c00919d26352014952d275cfec4ad21f6bfd7d3",
+    ".cursor/hooks/bkit-gateguard.cjs": "92808c663a09a4088cb1442209a05a37dc25697d119b4d3676d37a40af4f19e5",
+    ".cursor/hooks/bkit-guardrails.cjs": "49f805ab8bf346bdc8b4dc9cbce8d59bb95e49004655ba10764d4a20a29ff204",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
-    ".opencode/plugin/bkit-gateguard.js": "6165064d62d59f5b030b8fe16ac6523db3d9f7561f39041b7ab6acecf3051024",
+    ".opencode/plugin/bkit-gateguard.js": "89fecc2ce38f6e5c03739be269bbfcafe4d6999f983c45d358c67b5eabe7ecde",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
     ".claude/hooks/bkit-readguard.cjs": "badd413e5bae391018c685d364b759e615d8f2af59943ab031fffbffb4fc7e2a",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "c4a0b50f983105a6302fb9f9b75a7f69ae7c0654ee5775bf602dc596cfecc3b0",
     ".opencode/agents/bkit-build-plan-tasks.md": "7153cbef655b83c233f24f68980fdd51ec714dd5efe78c721a9f82a1b2f61a1e",
     ".codex/agents/bkit-build-plan-tasks.toml": "398143966eb76e73c23f1a274d0383733a197c60b9162bd142490a5041b67971",
-    ".opencode/plugin/bkit-guardrails.js": "19cd396e1e508579f101c7e3a7c186436183c2de785d7a5f9dc551913d3b6599"
+    ".opencode/plugin/bkit-guardrails.js": "552658c7fdd469231c13f7131cc258ad83f01db04bcb940a65ea8e36ea141d30"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 28748c6cd..2ff410b1b 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -49,6 +49,7 @@
 const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
+const crypto = require("node:crypto");
 
 // --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
 // guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
@@ -101,7 +102,7 @@ function composeAdvice(v, host, budget, call = {}) {
       };
     case "ask":
       return {
-        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
       };
     case "refuse-once":
@@ -519,6 +520,784 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
+// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
+// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
+// template copies (`.bkit/templates/**`) are never live files.
+const EDIT_LIVE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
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
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  if (!filePath || typeof filePath !== "string") return null;
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  const root = editRepoRoot(base);
+  if (!root) return null;
+  const abs = editRealPath(path.resolve(base, filePath));
+  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  if (rel === "") return null;
+  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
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
+    // no status log: no evidence the holder is alive; the empty text shows no run
+  }
+  let status = null;
+  let lastAt = null;
+  for (const line of raw.split("\n")) {
+    if (line.trim() === "") continue;
+    let row;
+    try {
+      row = JSON.parse(line);
+    } catch {
+      // a malformed log shows no run
+    }
+    if (row === undefined) return false;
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
+/** A list of non-empty strings, else an empty list. */
+function guardPrefixList(value) {
+  if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
+  return value.filter((v) => v.trim() !== "");
+}
+
+/**
+ * `{ production, refuseOnce }` command prefixes from `package.json` `bkit.guard` in `root`.
+ * A missing file, malformed JSON or a malformed list gives an empty list.
+ */
+function consumerGuardRules(root) {
+  const none = { production: [], refuseOnce: [] };
+  if (!root) return none;
+  try {
+    const guard = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8")).bkit.guard;
+    if (!guard || typeof guard !== "object" || Array.isArray(guard)) return none;
+    return {
+      production: guardPrefixList(guard.production),
+      refuseOnce: guardPrefixList(guard.refuseOnce),
+    };
+  } catch {
+    // no package.json, malformed JSON or no bkit.guard: the shipped tiers apply alone
+    return none;
+  }
+}
+
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+function withGuardContext(ctx) {
+  const guard = guardContext(ctx);
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
+  return {
+    ...ctx,
+    guard,
+    consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
+    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
+    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+  };
+}
+
+// --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
+// it from one source); the Claude, Codex, Cursor and OpenCode guardrails hooks also include
+// it for the hold-once functions (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`,
+// `path` and `crypto` in scope; the host's own code above declares them.
+//
+// Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
+// args }, workspacePaths, stepIdx, ... }` — no tool_name / tool_input / session_id / cwd.
+// Args: IDE/CLI `view_file` AbsolutePath / StartLine / EndLine, `write_to_file` /
+// `replace_file_content` / `multi_replace_file_content` TargetFile; App 2.0 `read_file`
+// Path / StartLine / EndLine, `write_file` / `edit_file` Path; `run_command` CommandLine /
+// Cwd. Stdout is `{ decision, reason }`, and only a `deny`'s reason reaches the model.
+
+/**
+ * Antigravity's envelope in the Claude-family shape bkit's shared engines read. A payload
+ * already in that shape (a consumer's own matcher, a test) passes through unchanged.
+ */
+function fromAntigravityPayload(payload) {
+  if (!payload || typeof payload !== "object") return payload;
+  if (!payload.toolCall) {
+    agScheduleGateRetryCleanup(payload);
+    return payload;
+  }
+  const args =
+    payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
+  const roots = payload.workspacePaths;
+  const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
+  const out = {
+    tool_name: payload.toolCall.name,
+    tool_input: args,
+    session_id: payload.conversationId,
+    cwd:
+      typeof args.Cwd === "string" && args.Cwd
+        ? args.Cwd
+        : typeof payload.cwd === "string" && payload.cwd
+          ? payload.cwd
+          : root,
+    workspace_roots: Array.isArray(roots) ? roots : [],
+  };
+  agScheduleGateRetryCleanup(out);
+  return out;
+}
+
+// Model-written labels that differ between two otherwise identical calls.
+const AG_LABEL_ARGS = new Set(["toolAction", "toolSummary", "Description", "Instruction"]);
+
+/** The call's identity: tool name plus its arguments, labels dropped, keys sorted. */
+function agCallSignature(toolName, input) {
+  const args = input && typeof input === "object" ? input : {};
+  const kept = Object.keys(args)
+    .filter((k) => !AG_LABEL_ARGS.has(k))
+    .sort()
+    .map((k) => [k, args[k]]);
+  return JSON.stringify([toolName, kept]);
+}
+
+// One record per (hook, conversation): two hooks on the same call each let its retry through.
+// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
+function agRetryFile(hook, sessionId) {
+  const safe =
+    typeof sessionId === "string" ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
+  const user = typeof process.getuid === "function" ? `-${process.getuid()}` : "";
+  return path.join(
+    os.tmpdir(),
+    `bkit-antigravity-retry${user}`,
+    `${hook}.${safe || "no-session"}.json`,
+  );
+}
+
+/**
+ * Delivers an advisory the only way Antigravity shows one to the model: deny the call
+ * with the advisory as the reason, once. The identical call right after is the agent's
+ * retry and is allowed. Fail-open: a retry-store error allows the call — each call is
+ * its own process, so a deny it cannot record would block every retry.
+ */
+function adviseOnce(hook, sessionId, signature, advisory) {
+  return adviseOnceDelivery(hook, sessionId, signature, advisory).decision;
+}
+
+const AG_RETRY_MAX = 32;
+const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+const AG_LOCK_STALE_MS = 250;
+const AG_LOCK_WAIT_MS = 750;
+const AG_LOCK_POLL_MS = 5;
+const AG_SLEEP_BUF =
+  typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
+const AG_OPEN_READ_FLAGS =
+  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
+const agHandledDeliveries = new Set();
+
+function agIsOwnedRegular(st) {
+  if (!st || !st.isFile() || st.isSymbolicLink()) return false;
+  return typeof process.getuid !== "function" || st.uid === process.getuid();
+}
+
+function agRemoveOwnedRegular(file, ino) {
+  try {
+    const cur = fs.lstatSync(file, { throwIfNoEntry: false });
+    if (agIsOwnedRegular(cur) && cur.ino === ino) {
+      fs.rmSync(file, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agReleaseLock(lock, ino) {
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === ino) fs.rmSync(lock, { force: true });
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agBreakStaleLock(lock, staleIno) {
+  const brk = `${lock}.break`;
+  let fd;
+  try {
+    fd = fs.openSync(brk, "wx", 0o600);
+  } catch (err) {
+    if (!err || err.code !== "EEXIST") throw err;
+    const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
+    if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
+      agReleaseLock(brk, bst.ino);
+    }
+    return false;
+  }
+  let brkIno = null;
+  try {
+    brkIno = fs.fstatSync(fd).ino;
+  } finally {
+    fs.closeSync(fd);
+  }
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (!cur) return true;
+    if (cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+      fs.rmSync(lock, { force: true });
+      return true;
+    }
+    return false;
+  } catch {
+    return false;
+  } finally {
+    if (brkIno !== null) agReleaseLock(brk, brkIno);
+  }
+}
+
+function agAcquireLock(lock) {
+  const deadline = Date.now() + AG_LOCK_WAIT_MS;
+  for (;;) {
+    try {
+      const fd = fs.openSync(lock, "wx", 0o600);
+      try {
+        return fs.fstatSync(fd).ino;
+      } finally {
+        fs.closeSync(fd);
+      }
+    } catch (err) {
+      if (!err || err.code !== "EEXIST") throw err;
+      const st = fs.lstatSync(lock, { throwIfNoEntry: false });
+      const broke =
+        st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS ? agBreakStaleLock(lock, st.ino) : false;
+      if (Date.now() >= deadline) return null;
+      if (!broke && AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+    }
+  }
+}
+
+function agWritePendingAtomic(file, digests) {
+  const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
+  let tmpIno = null;
+  let renamed = false;
+  try {
+    const fd = fs.openSync(tmp, "wx", 0o600);
+    try {
+      tmpIno = fs.fstatSync(fd).ino;
+      fs.fchmodSync(fd, 0o600);
+      fs.writeFileSync(fd, JSON.stringify(digests), "utf-8");
+    } finally {
+      fs.closeSync(fd);
+    }
+    fs.renameSync(tmp, file);
+    renamed = true;
+  } finally {
+    if (!renamed && tmpIno !== null) agReleaseLock(tmp, tmpIno);
+  }
+}
+
+function readPendingDigests(file) {
+  let fd;
+  try {
+    fd = fs.openSync(file, AG_OPEN_READ_FLAGS);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return { digests: [], unlink: false };
+    return { digests: null, unlink: false };
+  }
+  let st;
+  let raw;
+  try {
+    st = fs.fstatSync(fd);
+    if (!agIsOwnedRegular(st)) return { digests: null, unlink: false };
+    raw = fs.readFileSync(fd, "utf-8").trim();
+  } finally {
+    fs.closeSync(fd);
+  }
+  if (!raw) return { digests: [], unlink: false };
+  if (AG_SHA256_HEX.test(raw)) return { digests: [raw], unlink: false };
+  let parsed;
+  try {
+    parsed = JSON.parse(raw);
+  } catch {
+    return { digests: null, unlink: true, ino: st.ino };
+  }
+  return Array.isArray(parsed) &&
+    parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
+    ? { digests: parsed, unlink: false }
+    : { digests: null, unlink: true, ino: st.ino };
+}
+
+function agConsumePendingDigest(hook, sessionId, signature) {
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    if (!fs.lstatSync(file, { throwIfNoEntry: false })) return false;
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return false;
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return false;
+    }
+    if (!state.digests.includes(digest)) return false;
+    const remaining = state.digests.filter((d) => d !== digest);
+    if (remaining.length === 0) fs.rmSync(file, { force: true });
+    else agWritePendingAtomic(file, remaining);
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+}
+
+const agScheduledCleanups = new Set();
+
+function agScheduleGateRetryCleanup(p) {
+  if (
+    typeof EDIT_TOOLS === "undefined" ||
+    !p ||
+    !EDIT_TOOLS.has(p.tool_name) ||
+    typeof queueMicrotask !== "function"
+  ) {
+    return;
+  }
+  const sid =
+    typeof dedupKey === "function"
+      ? dedupKey(p.session_id, p.agent_id)
+      : typeof p.session_id === "string"
+        ? p.session_id
+        : "no-session";
+  const sig = agCallSignature(p.tool_name, p.tool_input || {});
+  const key = `gateguard:${sid}:${sig}`;
+  if (agScheduledCleanups.has(key)) return;
+  agScheduledCleanups.add(key);
+  queueMicrotask(() => {
+    agScheduledCleanups.delete(key);
+    if (agHandledDeliveries.delete(key)) return;
+    agConsumePendingDigest("gateguard", sid, sig);
+  });
+}
+
+/**
+ * `adviseOnce` with its transport outcome: `{ decision, delivered, retried, storeError }`.
+ * `delivered` is true only when the call was denied with the advisory as the reason.
+ * `retried` is true only when an identical earlier call was held, so this call is its
+ * retry. An unusable retry store returns the bare allow with `storeError` true. Either
+ * allow has `delivered` false, so the caller leaves the advised targets unacknowledged.
+ */
+function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  const allowed = (retried, storeError) => ({
+    decision: { decision: "allow" },
+    delivered: false,
+    retried,
+    storeError,
+  });
+  agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  // One-way digests of pending call signatures: the retry store is in OS temp and has
+  // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
+  // may rest on disk in cleartext.
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return allowed(false, true);
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return allowed(false, true);
+    }
+    const pending = state.digests;
+    if (pending.includes(digest)) {
+      const remaining = pending.filter((d) => d !== digest);
+      if (remaining.length === 0) fs.rmSync(file, { force: true });
+      else agWritePendingAtomic(file, remaining);
+      return allowed(true, false);
+    }
+    agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
+  } catch {
+    return allowed(false, true);
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+  return {
+    decision: {
+      decision: "deny",
+      reason: `${advisory}${AG_RETRY_SUFFIX}`,
+    },
+    delivered: true,
+    retried: false,
+    storeError: false,
+  };
+}
+
+const AG_RETRY_SUFFIX =
+  "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
+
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
+  }
+  return parents
+    .map((parent) => path.join(root, parent))
+    .filter((dir) => fs.lstatSync(path.join(dir, "active"), { throwIfNoEntry: false }));
+}
+
+/**
+ * Logs one retry: a line in `<git-common>/bkit-outbox/guard/retries.jsonl`, and in each
+ * active manage run's `inbox.jsonl`. `entry` is `{ host, session, agent, cwd, fid, rule,
+ * command, hold? }`. Returns `{ logged: true }`, `{ logged: false, skipped: true }` outside a
+ * git repository (no log to write), or `{ logged: false, problem }` when the write failed.
+ */
+function logRetry(entry, guard) {
+  try {
+    if (!guard || !guard.commonDir) return { logged: false, skipped: true };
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
+  if (logged.logged || logged.skipped) return { allow: true, reason: "" };
+  return { allow: true, reason: `bkit guardrails: retry not logged (${logged.problem})` };
+}
+
 // Edit / Write / MultiEdit / NotebookEdit / Delete payload adapter, shared by the Claude Code
 // and Cursor hooks: `{ tool_name, tool_input: { file_path | path | notebook_path }, session_id,
 // cwd }`. `NotebookEdit` (Claude) names its target `notebook_path`; `Delete` (Cursor) uses
@@ -538,6 +1317,10 @@ function bkitGateguard(payload) {
   const isNewFile =
     payload.tool_name === "Write" && typeof filePath === "string" && !fs.existsSync(filePath);
   const cwd = typeof payload.cwd === "string" ? payload.cwd : undefined;
+  // The Claude and Cursor hooks carry this block byte for byte; the hook's folder names the host.
+  const host = /[\\/]\.cursor[\\/]/.test(process.argv[1] || "") ? "cursor" : "claude";
+  const gate = editTierGate(filePath, payload.session_id, payload.agent_id, cwd, host);
+  if (gate) return { mode: "deny", context: gate.reason };
   return firstTouchAdvice(filePath, dedupKey(payload.session_id, payload.agent_id), isNewFile, cwd);
 }
 
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index f644d65ab..04ff0170d 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -95,7 +95,7 @@ function composeAdvice(v, host, budget, call = {}) {
       };
     case "ask":
       return {
-        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
       };
     case "refuse-once":
@@ -513,6 +513,118 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
+// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
+// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
+// template copies (`.bkit/templates/**`) are never live files.
+const EDIT_LIVE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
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
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  if (!filePath || typeof filePath !== "string") return null;
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  const root = editRepoRoot(base);
+  if (!root) return null;
+  const abs = editRealPath(path.resolve(base, filePath));
+  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  if (rel === "") return null;
+  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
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
 
@@ -2464,6 +2576,15 @@ const SHELL_TIER_TABLE = [
     sub: "stash",
     what: "git stash",
   },
+  {
+    id: "git-push-production",
+    tier: "production",
+    backstop: false,
+    kind: "git-sub",
+    sub: "push",
+    productionPush: true,
+    what: "a git push to the default branch or a release tag",
+  },
   {
     id: "git-push",
     tier: "refuse-once",
@@ -2549,6 +2670,13 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr close"],
   },
+  {
+    id: "gh-pr-merge",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["pr merge"],
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -2590,9 +2718,38 @@ function gitHasFlag(g, flags) {
   );
 }
 
+const PRODUCTION_BRANCH = "main";
+
+/** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
+function productionBranch() {
+  return PRODUCTION_BRANCH === "" || PRODUCTION_BRANCH.startsWith("{{")
+    ? "main"
+    : PRODUCTION_BRANCH;
+}
+
+/**
+ * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
+ * bare push whose branch is not named, or a refspec whose target is the default branch or a
+ * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ */
+function pushIsProduction(g) {
+  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length === 0) return true;
+  const branch = productionBranch();
+  return g.args.slice(1).some((spec) => {
+    const target = spec
+      .replace(/^\+/, "")
+      .split(":")
+      .pop()
+      .replace(/^refs\/heads\//, "");
+    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+  });
+}
+
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
 function gitRuleHits(rule, g) {
   if (rule.sub !== g.sub) return false;
+  if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
     if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
     const u = rule.unstageOnly;
@@ -3108,6 +3265,48 @@ function curlWgetHostAllowed(cmds, dirs) {
   return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
 }
 
+/**
+ * Whether a shell write target is a ledger: a top-level `docs/*.jsonl` or `.bkit/*.jsonl` file
+ * (relative to `root` when absolute). The edit-tool hooks carry the same pattern in
+ * `gateguard-engine.js`.
+ */
+function isLedgerTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
+}
+
+/** Hosts that can show a prompt to the person in the chat. */
+const PROMPTING_HOSTS = ["claude", "cursor"];
+
+/** A command's words with a leading `git`'s global options dropped (`git -C x stash pop` -> `git stash pop`). */
+function consumerWords(c) {
+  const words = c.words;
+  if (programName(words[0]) !== "git") return words;
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return ["git", ...words.slice(i)];
+}
+
+/** The first of the consumer's `prefixes` that starts one of the parsed commands, else null. */
+function consumerPrefixHit(cmds, prefixes) {
+  if (!Array.isArray(prefixes)) return null;
+  for (const c of cmds) {
+    const words = consumerWords(c);
+    for (const prefix of prefixes) {
+      if (typeof prefix !== "string") continue;
+      const head = prefix.trim().split(/\s+/);
+      if (head[0] === "") continue;
+      if (head.every((w, i) => (i === 0 ? programName(words[0]) === w : words[i] === w))) {
+        return prefix.trim();
+      }
+    }
+  }
+  return null;
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -3119,7 +3318,8 @@ function hardVerdict(parts) {
  *   `{ tier: "refuse-once", id, what, kind? }` — refused on the first call, run on the identical
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
- *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
+ *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
+ *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -3127,7 +3327,9 @@ function hardVerdict(parts) {
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
  * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * (`hookContext` through `withGuardContext`). `ctx.consumerRules` (`{ production, refuseOnce }`,
+ * command prefixes from `bkit.guard`) join the production and refuse-once tiers; neither list
+ * weakens a hard or production rule.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -3178,13 +3380,21 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  const consumer = (ctx && ctx.consumerRules) || {};
+  const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
-  if (production)
-    return {
-      tier: "ask",
-      id: production.id,
-      what: `${production.program} ${production.subcommands[0]}`,
-    };
+  if (production || consumerProduction) {
+    const id = production ? production.id : "consumer-production";
+    const what = production
+      ? production.what || `${production.program} ${production.subcommands[0]}`
+      : `${consumerProduction}, a production command in this repo's bkit.guard list`;
+    if (guard.mode === "chat" && PROMPTING_HOSTS.includes(host)) return { tier: "ask", id, what };
+    return hardVerdict({
+      id,
+      what,
+      fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
+    });
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -3193,6 +3403,14 @@ function classifyShell(c, host, ctx) {
       what: once.what || `${once.program} ${once.subcommands[0]}`,
     };
   }
+  const consumerOnce = consumerPrefixHit(cmds, consumer.refuseOnce);
+  if (consumerOnce) {
+    return {
+      tier: "refuse-once",
+      id: "consumer-refuse-once",
+      what: `${consumerOnce}, a command in this repo's bkit.guard list`,
+    };
+  }
   const secret = shellSecretRead(cmds);
   if (secret) {
     return {
@@ -3213,6 +3431,15 @@ function classifyShell(c, host, ctx) {
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3471,13 +3698,40 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
-/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** A list of non-empty strings, else an empty list. */
+function guardPrefixList(value) {
+  if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
+  return value.filter((v) => v.trim() !== "");
+}
+
+/**
+ * `{ production, refuseOnce }` command prefixes from `package.json` `bkit.guard` in `root`.
+ * A missing file, malformed JSON or a malformed list gives an empty list.
+ */
+function consumerGuardRules(root) {
+  const none = { production: [], refuseOnce: [] };
+  if (!root) return none;
+  try {
+    const guard = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8")).bkit.guard;
+    if (!guard || typeof guard !== "object" || Array.isArray(guard)) return none;
+    return {
+      production: guardPrefixList(guard.production),
+      refuseOnce: guardPrefixList(guard.refuseOnce),
+    };
+  } catch {
+    // no package.json, malformed JSON or no bkit.guard: the shipped tiers apply alone
+    return none;
+  }
+}
+
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
   return {
     ...ctx,
     guard,
+    consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
     workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
     branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
   };
diff --git a/.claude/settings.json b/.claude/settings.json
index 09a18afc8..e03718fa9 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -270,6 +270,7 @@
       "Bash(git filter-branch:*)",
       "Bash(brew install:*)",
       "Bash(gh pr close:*)",
+      "Bash(gh pr merge:*)",
       "Bash(gh release delete:*)",
       "Bash(*bkit*tests jump*)",
       "Bash(*cli.js tests jump*)",
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 59646b4ae..14d22521e 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -40,6 +40,7 @@
 const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
+const crypto = require("node:crypto");
 
 // Codex reports every file edit as `apply_patch`, whatever matcher registered the hook
 // (`apply_patch` / `Edit` / `Write` are all accepted as matchers, but the payload always
@@ -115,7 +116,7 @@ function composeAdvice(v, host, budget, call = {}) {
       };
     case "ask":
       return {
-        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
       };
     case "refuse-once":
@@ -533,6 +534,784 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
+// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
+// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
+// template copies (`.bkit/templates/**`) are never live files.
+const EDIT_LIVE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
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
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  if (!filePath || typeof filePath !== "string") return null;
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  const root = editRepoRoot(base);
+  if (!root) return null;
+  const abs = editRealPath(path.resolve(base, filePath));
+  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  if (rel === "") return null;
+  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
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
+    // no status log: no evidence the holder is alive; the empty text shows no run
+  }
+  let status = null;
+  let lastAt = null;
+  for (const line of raw.split("\n")) {
+    if (line.trim() === "") continue;
+    let row;
+    try {
+      row = JSON.parse(line);
+    } catch {
+      // a malformed log shows no run
+    }
+    if (row === undefined) return false;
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
+/** A list of non-empty strings, else an empty list. */
+function guardPrefixList(value) {
+  if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
+  return value.filter((v) => v.trim() !== "");
+}
+
+/**
+ * `{ production, refuseOnce }` command prefixes from `package.json` `bkit.guard` in `root`.
+ * A missing file, malformed JSON or a malformed list gives an empty list.
+ */
+function consumerGuardRules(root) {
+  const none = { production: [], refuseOnce: [] };
+  if (!root) return none;
+  try {
+    const guard = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8")).bkit.guard;
+    if (!guard || typeof guard !== "object" || Array.isArray(guard)) return none;
+    return {
+      production: guardPrefixList(guard.production),
+      refuseOnce: guardPrefixList(guard.refuseOnce),
+    };
+  } catch {
+    // no package.json, malformed JSON or no bkit.guard: the shipped tiers apply alone
+    return none;
+  }
+}
+
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+function withGuardContext(ctx) {
+  const guard = guardContext(ctx);
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
+  return {
+    ...ctx,
+    guard,
+    consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
+    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
+    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+  };
+}
+
+// --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
+// it from one source); the Claude, Codex, Cursor and OpenCode guardrails hooks also include
+// it for the hold-once functions (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`,
+// `path` and `crypto` in scope; the host's own code above declares them.
+//
+// Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
+// args }, workspacePaths, stepIdx, ... }` — no tool_name / tool_input / session_id / cwd.
+// Args: IDE/CLI `view_file` AbsolutePath / StartLine / EndLine, `write_to_file` /
+// `replace_file_content` / `multi_replace_file_content` TargetFile; App 2.0 `read_file`
+// Path / StartLine / EndLine, `write_file` / `edit_file` Path; `run_command` CommandLine /
+// Cwd. Stdout is `{ decision, reason }`, and only a `deny`'s reason reaches the model.
+
+/**
+ * Antigravity's envelope in the Claude-family shape bkit's shared engines read. A payload
+ * already in that shape (a consumer's own matcher, a test) passes through unchanged.
+ */
+function fromAntigravityPayload(payload) {
+  if (!payload || typeof payload !== "object") return payload;
+  if (!payload.toolCall) {
+    agScheduleGateRetryCleanup(payload);
+    return payload;
+  }
+  const args =
+    payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
+  const roots = payload.workspacePaths;
+  const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
+  const out = {
+    tool_name: payload.toolCall.name,
+    tool_input: args,
+    session_id: payload.conversationId,
+    cwd:
+      typeof args.Cwd === "string" && args.Cwd
+        ? args.Cwd
+        : typeof payload.cwd === "string" && payload.cwd
+          ? payload.cwd
+          : root,
+    workspace_roots: Array.isArray(roots) ? roots : [],
+  };
+  agScheduleGateRetryCleanup(out);
+  return out;
+}
+
+// Model-written labels that differ between two otherwise identical calls.
+const AG_LABEL_ARGS = new Set(["toolAction", "toolSummary", "Description", "Instruction"]);
+
+/** The call's identity: tool name plus its arguments, labels dropped, keys sorted. */
+function agCallSignature(toolName, input) {
+  const args = input && typeof input === "object" ? input : {};
+  const kept = Object.keys(args)
+    .filter((k) => !AG_LABEL_ARGS.has(k))
+    .sort()
+    .map((k) => [k, args[k]]);
+  return JSON.stringify([toolName, kept]);
+}
+
+// One record per (hook, conversation): two hooks on the same call each let its retry through.
+// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
+function agRetryFile(hook, sessionId) {
+  const safe =
+    typeof sessionId === "string" ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
+  const user = typeof process.getuid === "function" ? `-${process.getuid()}` : "";
+  return path.join(
+    os.tmpdir(),
+    `bkit-antigravity-retry${user}`,
+    `${hook}.${safe || "no-session"}.json`,
+  );
+}
+
+/**
+ * Delivers an advisory the only way Antigravity shows one to the model: deny the call
+ * with the advisory as the reason, once. The identical call right after is the agent's
+ * retry and is allowed. Fail-open: a retry-store error allows the call — each call is
+ * its own process, so a deny it cannot record would block every retry.
+ */
+function adviseOnce(hook, sessionId, signature, advisory) {
+  return adviseOnceDelivery(hook, sessionId, signature, advisory).decision;
+}
+
+const AG_RETRY_MAX = 32;
+const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+const AG_LOCK_STALE_MS = 250;
+const AG_LOCK_WAIT_MS = 750;
+const AG_LOCK_POLL_MS = 5;
+const AG_SLEEP_BUF =
+  typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
+const AG_OPEN_READ_FLAGS =
+  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
+const agHandledDeliveries = new Set();
+
+function agIsOwnedRegular(st) {
+  if (!st || !st.isFile() || st.isSymbolicLink()) return false;
+  return typeof process.getuid !== "function" || st.uid === process.getuid();
+}
+
+function agRemoveOwnedRegular(file, ino) {
+  try {
+    const cur = fs.lstatSync(file, { throwIfNoEntry: false });
+    if (agIsOwnedRegular(cur) && cur.ino === ino) {
+      fs.rmSync(file, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agReleaseLock(lock, ino) {
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === ino) fs.rmSync(lock, { force: true });
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agBreakStaleLock(lock, staleIno) {
+  const brk = `${lock}.break`;
+  let fd;
+  try {
+    fd = fs.openSync(brk, "wx", 0o600);
+  } catch (err) {
+    if (!err || err.code !== "EEXIST") throw err;
+    const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
+    if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
+      agReleaseLock(brk, bst.ino);
+    }
+    return false;
+  }
+  let brkIno = null;
+  try {
+    brkIno = fs.fstatSync(fd).ino;
+  } finally {
+    fs.closeSync(fd);
+  }
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (!cur) return true;
+    if (cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+      fs.rmSync(lock, { force: true });
+      return true;
+    }
+    return false;
+  } catch {
+    return false;
+  } finally {
+    if (brkIno !== null) agReleaseLock(brk, brkIno);
+  }
+}
+
+function agAcquireLock(lock) {
+  const deadline = Date.now() + AG_LOCK_WAIT_MS;
+  for (;;) {
+    try {
+      const fd = fs.openSync(lock, "wx", 0o600);
+      try {
+        return fs.fstatSync(fd).ino;
+      } finally {
+        fs.closeSync(fd);
+      }
+    } catch (err) {
+      if (!err || err.code !== "EEXIST") throw err;
+      const st = fs.lstatSync(lock, { throwIfNoEntry: false });
+      const broke =
+        st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS ? agBreakStaleLock(lock, st.ino) : false;
+      if (Date.now() >= deadline) return null;
+      if (!broke && AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+    }
+  }
+}
+
+function agWritePendingAtomic(file, digests) {
+  const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
+  let tmpIno = null;
+  let renamed = false;
+  try {
+    const fd = fs.openSync(tmp, "wx", 0o600);
+    try {
+      tmpIno = fs.fstatSync(fd).ino;
+      fs.fchmodSync(fd, 0o600);
+      fs.writeFileSync(fd, JSON.stringify(digests), "utf-8");
+    } finally {
+      fs.closeSync(fd);
+    }
+    fs.renameSync(tmp, file);
+    renamed = true;
+  } finally {
+    if (!renamed && tmpIno !== null) agReleaseLock(tmp, tmpIno);
+  }
+}
+
+function readPendingDigests(file) {
+  let fd;
+  try {
+    fd = fs.openSync(file, AG_OPEN_READ_FLAGS);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return { digests: [], unlink: false };
+    return { digests: null, unlink: false };
+  }
+  let st;
+  let raw;
+  try {
+    st = fs.fstatSync(fd);
+    if (!agIsOwnedRegular(st)) return { digests: null, unlink: false };
+    raw = fs.readFileSync(fd, "utf-8").trim();
+  } finally {
+    fs.closeSync(fd);
+  }
+  if (!raw) return { digests: [], unlink: false };
+  if (AG_SHA256_HEX.test(raw)) return { digests: [raw], unlink: false };
+  let parsed;
+  try {
+    parsed = JSON.parse(raw);
+  } catch {
+    return { digests: null, unlink: true, ino: st.ino };
+  }
+  return Array.isArray(parsed) &&
+    parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
+    ? { digests: parsed, unlink: false }
+    : { digests: null, unlink: true, ino: st.ino };
+}
+
+function agConsumePendingDigest(hook, sessionId, signature) {
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    if (!fs.lstatSync(file, { throwIfNoEntry: false })) return false;
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return false;
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return false;
+    }
+    if (!state.digests.includes(digest)) return false;
+    const remaining = state.digests.filter((d) => d !== digest);
+    if (remaining.length === 0) fs.rmSync(file, { force: true });
+    else agWritePendingAtomic(file, remaining);
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+}
+
+const agScheduledCleanups = new Set();
+
+function agScheduleGateRetryCleanup(p) {
+  if (
+    typeof EDIT_TOOLS === "undefined" ||
+    !p ||
+    !EDIT_TOOLS.has(p.tool_name) ||
+    typeof queueMicrotask !== "function"
+  ) {
+    return;
+  }
+  const sid =
+    typeof dedupKey === "function"
+      ? dedupKey(p.session_id, p.agent_id)
+      : typeof p.session_id === "string"
+        ? p.session_id
+        : "no-session";
+  const sig = agCallSignature(p.tool_name, p.tool_input || {});
+  const key = `gateguard:${sid}:${sig}`;
+  if (agScheduledCleanups.has(key)) return;
+  agScheduledCleanups.add(key);
+  queueMicrotask(() => {
+    agScheduledCleanups.delete(key);
+    if (agHandledDeliveries.delete(key)) return;
+    agConsumePendingDigest("gateguard", sid, sig);
+  });
+}
+
+/**
+ * `adviseOnce` with its transport outcome: `{ decision, delivered, retried, storeError }`.
+ * `delivered` is true only when the call was denied with the advisory as the reason.
+ * `retried` is true only when an identical earlier call was held, so this call is its
+ * retry. An unusable retry store returns the bare allow with `storeError` true. Either
+ * allow has `delivered` false, so the caller leaves the advised targets unacknowledged.
+ */
+function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  const allowed = (retried, storeError) => ({
+    decision: { decision: "allow" },
+    delivered: false,
+    retried,
+    storeError,
+  });
+  agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  // One-way digests of pending call signatures: the retry store is in OS temp and has
+  // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
+  // may rest on disk in cleartext.
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return allowed(false, true);
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return allowed(false, true);
+    }
+    const pending = state.digests;
+    if (pending.includes(digest)) {
+      const remaining = pending.filter((d) => d !== digest);
+      if (remaining.length === 0) fs.rmSync(file, { force: true });
+      else agWritePendingAtomic(file, remaining);
+      return allowed(true, false);
+    }
+    agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
+  } catch {
+    return allowed(false, true);
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+  return {
+    decision: {
+      decision: "deny",
+      reason: `${advisory}${AG_RETRY_SUFFIX}`,
+    },
+    delivered: true,
+    retried: false,
+    storeError: false,
+  };
+}
+
+const AG_RETRY_SUFFIX =
+  "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
+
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
+  }
+  return parents
+    .map((parent) => path.join(root, parent))
+    .filter((dir) => fs.lstatSync(path.join(dir, "active"), { throwIfNoEntry: false }));
+}
+
+/**
+ * Logs one retry: a line in `<git-common>/bkit-outbox/guard/retries.jsonl`, and in each
+ * active manage run's `inbox.jsonl`. `entry` is `{ host, session, agent, cwd, fid, rule,
+ * command, hold? }`. Returns `{ logged: true }`, `{ logged: false, skipped: true }` outside a
+ * git repository (no log to write), or `{ logged: false, problem }` when the write failed.
+ */
+function logRetry(entry, guard) {
+  try {
+    if (!guard || !guard.commonDir) return { logged: false, skipped: true };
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
+  if (logged.logged || logged.skipped) return { allow: true, reason: "" };
+  return { allow: true, reason: `bkit guardrails: retry not logged (${logged.problem})` };
+}
+
 // Pure: takes the already-parsed hook payload, returns the advisory to emit or
 // null. Never touches process.stdin / process.stdout — the driver below owns both.
 // Subagents are NOT exempt: dedup is per (session, agent, file). Codex tool payloads
@@ -548,9 +1327,14 @@ function bkitGateguard(payload) {
   // One patch can touch several files. Every not-yet-warned target is prepared (nothing is
   // recorded), complete blocks are selected inside Codex's output budget, and only the
   // selected blocks are acknowledged; the rest stay eligible for a later edit.
+  const targets = parseApplyPatchTargets(input.command, cwd);
+  for (const t of targets) {
+    const gate = editTierGate(t.file, payload.session_id, payload.agent_id, cwd || undefined, "codex");
+    if (gate) return { mode: "deny", context: gate.reason };
+  }
   const blocks = [];
   const seen = new Set();
-  for (const t of parseApplyPatchTargets(input.command, cwd)) {
+  for (const t of targets) {
     // `*** Add File:` IS the new-file signal; no existence probe.
     const prepared = prepareAdvice(t.file, sessionId, t.isNew, cwd);
     if (!prepared || seen.has(prepared.key)) continue;
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index c33ac1007..ad45892c7 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -93,7 +93,7 @@ function composeAdvice(v, host, budget, call = {}) {
       };
     case "ask":
       return {
-        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
       };
     case "refuse-once":
@@ -511,6 +511,118 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
+// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
+// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
+// template copies (`.bkit/templates/**`) are never live files.
+const EDIT_LIVE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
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
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  if (!filePath || typeof filePath !== "string") return null;
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  const root = editRepoRoot(base);
+  if (!root) return null;
+  const abs = editRealPath(path.resolve(base, filePath));
+  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  if (rel === "") return null;
+  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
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
 
@@ -2462,6 +2574,15 @@ const SHELL_TIER_TABLE = [
     sub: "stash",
     what: "git stash",
   },
+  {
+    id: "git-push-production",
+    tier: "production",
+    backstop: false,
+    kind: "git-sub",
+    sub: "push",
+    productionPush: true,
+    what: "a git push to the default branch or a release tag",
+  },
   {
     id: "git-push",
     tier: "refuse-once",
@@ -2547,6 +2668,13 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr close"],
   },
+  {
+    id: "gh-pr-merge",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["pr merge"],
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -2588,9 +2716,38 @@ function gitHasFlag(g, flags) {
   );
 }
 
+const PRODUCTION_BRANCH = "main";
+
+/** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
+function productionBranch() {
+  return PRODUCTION_BRANCH === "" || PRODUCTION_BRANCH.startsWith("{{")
+    ? "main"
+    : PRODUCTION_BRANCH;
+}
+
+/**
+ * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
+ * bare push whose branch is not named, or a refspec whose target is the default branch or a
+ * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ */
+function pushIsProduction(g) {
+  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length === 0) return true;
+  const branch = productionBranch();
+  return g.args.slice(1).some((spec) => {
+    const target = spec
+      .replace(/^\+/, "")
+      .split(":")
+      .pop()
+      .replace(/^refs\/heads\//, "");
+    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+  });
+}
+
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
 function gitRuleHits(rule, g) {
   if (rule.sub !== g.sub) return false;
+  if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
     if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
     const u = rule.unstageOnly;
@@ -3106,6 +3263,48 @@ function curlWgetHostAllowed(cmds, dirs) {
   return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
 }
 
+/**
+ * Whether a shell write target is a ledger: a top-level `docs/*.jsonl` or `.bkit/*.jsonl` file
+ * (relative to `root` when absolute). The edit-tool hooks carry the same pattern in
+ * `gateguard-engine.js`.
+ */
+function isLedgerTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
+}
+
+/** Hosts that can show a prompt to the person in the chat. */
+const PROMPTING_HOSTS = ["claude", "cursor"];
+
+/** A command's words with a leading `git`'s global options dropped (`git -C x stash pop` -> `git stash pop`). */
+function consumerWords(c) {
+  const words = c.words;
+  if (programName(words[0]) !== "git") return words;
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return ["git", ...words.slice(i)];
+}
+
+/** The first of the consumer's `prefixes` that starts one of the parsed commands, else null. */
+function consumerPrefixHit(cmds, prefixes) {
+  if (!Array.isArray(prefixes)) return null;
+  for (const c of cmds) {
+    const words = consumerWords(c);
+    for (const prefix of prefixes) {
+      if (typeof prefix !== "string") continue;
+      const head = prefix.trim().split(/\s+/);
+      if (head[0] === "") continue;
+      if (head.every((w, i) => (i === 0 ? programName(words[0]) === w : words[i] === w))) {
+        return prefix.trim();
+      }
+    }
+  }
+  return null;
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -3117,7 +3316,8 @@ function hardVerdict(parts) {
  *   `{ tier: "refuse-once", id, what, kind? }` — refused on the first call, run on the identical
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
- *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
+ *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
+ *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -3125,7 +3325,9 @@ function hardVerdict(parts) {
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
  * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * (`hookContext` through `withGuardContext`). `ctx.consumerRules` (`{ production, refuseOnce }`,
+ * command prefixes from `bkit.guard`) join the production and refuse-once tiers; neither list
+ * weakens a hard or production rule.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -3176,13 +3378,21 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  const consumer = (ctx && ctx.consumerRules) || {};
+  const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
-  if (production)
-    return {
-      tier: "ask",
-      id: production.id,
-      what: `${production.program} ${production.subcommands[0]}`,
-    };
+  if (production || consumerProduction) {
+    const id = production ? production.id : "consumer-production";
+    const what = production
+      ? production.what || `${production.program} ${production.subcommands[0]}`
+      : `${consumerProduction}, a production command in this repo's bkit.guard list`;
+    if (guard.mode === "chat" && PROMPTING_HOSTS.includes(host)) return { tier: "ask", id, what };
+    return hardVerdict({
+      id,
+      what,
+      fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
+    });
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -3191,6 +3401,14 @@ function classifyShell(c, host, ctx) {
       what: once.what || `${once.program} ${once.subcommands[0]}`,
     };
   }
+  const consumerOnce = consumerPrefixHit(cmds, consumer.refuseOnce);
+  if (consumerOnce) {
+    return {
+      tier: "refuse-once",
+      id: "consumer-refuse-once",
+      what: `${consumerOnce}, a command in this repo's bkit.guard list`,
+    };
+  }
   const secret = shellSecretRead(cmds);
   if (secret) {
     return {
@@ -3211,6 +3429,15 @@ function classifyShell(c, host, ctx) {
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3748,13 +3975,40 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
-/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** A list of non-empty strings, else an empty list. */
+function guardPrefixList(value) {
+  if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
+  return value.filter((v) => v.trim() !== "");
+}
+
+/**
+ * `{ production, refuseOnce }` command prefixes from `package.json` `bkit.guard` in `root`.
+ * A missing file, malformed JSON or a malformed list gives an empty list.
+ */
+function consumerGuardRules(root) {
+  const none = { production: [], refuseOnce: [] };
+  if (!root) return none;
+  try {
+    const guard = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8")).bkit.guard;
+    if (!guard || typeof guard !== "object" || Array.isArray(guard)) return none;
+    return {
+      production: guardPrefixList(guard.production),
+      refuseOnce: guardPrefixList(guard.refuseOnce),
+    };
+  } catch {
+    // no package.json, malformed JSON or no bkit.guard: the shipped tiers apply alone
+    return none;
+  }
+}
+
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
   return {
     ...ctx,
     guard,
+    consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
     workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
     branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
   };
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index 27c40f1b4..348261555 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -51,6 +51,7 @@
 const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
+const crypto = require("node:crypto");
 
 // --- Shared advice budgets and guardrails text composer: spliced into every GateGuard and
 // guardrails hook so OpenCode's shell plugin carries no file-edit checklists.
@@ -103,7 +104,7 @@ function composeAdvice(v, host, budget, call = {}) {
       };
     case "ask":
       return {
-        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
       };
     case "refuse-once":
@@ -521,6 +522,784 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
+// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
+// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
+// template copies (`.bkit/templates/**`) are never live files.
+const EDIT_LIVE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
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
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  if (!filePath || typeof filePath !== "string") return null;
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  const root = editRepoRoot(base);
+  if (!root) return null;
+  const abs = editRealPath(path.resolve(base, filePath));
+  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  if (rel === "") return null;
+  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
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
+    // no status log: no evidence the holder is alive; the empty text shows no run
+  }
+  let status = null;
+  let lastAt = null;
+  for (const line of raw.split("\n")) {
+    if (line.trim() === "") continue;
+    let row;
+    try {
+      row = JSON.parse(line);
+    } catch {
+      // a malformed log shows no run
+    }
+    if (row === undefined) return false;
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
+/** A list of non-empty strings, else an empty list. */
+function guardPrefixList(value) {
+  if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
+  return value.filter((v) => v.trim() !== "");
+}
+
+/**
+ * `{ production, refuseOnce }` command prefixes from `package.json` `bkit.guard` in `root`.
+ * A missing file, malformed JSON or a malformed list gives an empty list.
+ */
+function consumerGuardRules(root) {
+  const none = { production: [], refuseOnce: [] };
+  if (!root) return none;
+  try {
+    const guard = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8")).bkit.guard;
+    if (!guard || typeof guard !== "object" || Array.isArray(guard)) return none;
+    return {
+      production: guardPrefixList(guard.production),
+      refuseOnce: guardPrefixList(guard.refuseOnce),
+    };
+  } catch {
+    // no package.json, malformed JSON or no bkit.guard: the shipped tiers apply alone
+    return none;
+  }
+}
+
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+function withGuardContext(ctx) {
+  const guard = guardContext(ctx);
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
+  return {
+    ...ctx,
+    guard,
+    consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
+    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
+    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+  };
+}
+
+// --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
+// it from one source); the Claude, Codex, Cursor and OpenCode guardrails hooks also include
+// it for the hold-once functions (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`,
+// `path` and `crypto` in scope; the host's own code above declares them.
+//
+// Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
+// args }, workspacePaths, stepIdx, ... }` — no tool_name / tool_input / session_id / cwd.
+// Args: IDE/CLI `view_file` AbsolutePath / StartLine / EndLine, `write_to_file` /
+// `replace_file_content` / `multi_replace_file_content` TargetFile; App 2.0 `read_file`
+// Path / StartLine / EndLine, `write_file` / `edit_file` Path; `run_command` CommandLine /
+// Cwd. Stdout is `{ decision, reason }`, and only a `deny`'s reason reaches the model.
+
+/**
+ * Antigravity's envelope in the Claude-family shape bkit's shared engines read. A payload
+ * already in that shape (a consumer's own matcher, a test) passes through unchanged.
+ */
+function fromAntigravityPayload(payload) {
+  if (!payload || typeof payload !== "object") return payload;
+  if (!payload.toolCall) {
+    agScheduleGateRetryCleanup(payload);
+    return payload;
+  }
+  const args =
+    payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
+  const roots = payload.workspacePaths;
+  const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
+  const out = {
+    tool_name: payload.toolCall.name,
+    tool_input: args,
+    session_id: payload.conversationId,
+    cwd:
+      typeof args.Cwd === "string" && args.Cwd
+        ? args.Cwd
+        : typeof payload.cwd === "string" && payload.cwd
+          ? payload.cwd
+          : root,
+    workspace_roots: Array.isArray(roots) ? roots : [],
+  };
+  agScheduleGateRetryCleanup(out);
+  return out;
+}
+
+// Model-written labels that differ between two otherwise identical calls.
+const AG_LABEL_ARGS = new Set(["toolAction", "toolSummary", "Description", "Instruction"]);
+
+/** The call's identity: tool name plus its arguments, labels dropped, keys sorted. */
+function agCallSignature(toolName, input) {
+  const args = input && typeof input === "object" ? input : {};
+  const kept = Object.keys(args)
+    .filter((k) => !AG_LABEL_ARGS.has(k))
+    .sort()
+    .map((k) => [k, args[k]]);
+  return JSON.stringify([toolName, kept]);
+}
+
+// One record per (hook, conversation): two hooks on the same call each let its retry through.
+// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
+function agRetryFile(hook, sessionId) {
+  const safe =
+    typeof sessionId === "string" ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
+  const user = typeof process.getuid === "function" ? `-${process.getuid()}` : "";
+  return path.join(
+    os.tmpdir(),
+    `bkit-antigravity-retry${user}`,
+    `${hook}.${safe || "no-session"}.json`,
+  );
+}
+
+/**
+ * Delivers an advisory the only way Antigravity shows one to the model: deny the call
+ * with the advisory as the reason, once. The identical call right after is the agent's
+ * retry and is allowed. Fail-open: a retry-store error allows the call — each call is
+ * its own process, so a deny it cannot record would block every retry.
+ */
+function adviseOnce(hook, sessionId, signature, advisory) {
+  return adviseOnceDelivery(hook, sessionId, signature, advisory).decision;
+}
+
+const AG_RETRY_MAX = 32;
+const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+const AG_LOCK_STALE_MS = 250;
+const AG_LOCK_WAIT_MS = 750;
+const AG_LOCK_POLL_MS = 5;
+const AG_SLEEP_BUF =
+  typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
+const AG_OPEN_READ_FLAGS =
+  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
+const agHandledDeliveries = new Set();
+
+function agIsOwnedRegular(st) {
+  if (!st || !st.isFile() || st.isSymbolicLink()) return false;
+  return typeof process.getuid !== "function" || st.uid === process.getuid();
+}
+
+function agRemoveOwnedRegular(file, ino) {
+  try {
+    const cur = fs.lstatSync(file, { throwIfNoEntry: false });
+    if (agIsOwnedRegular(cur) && cur.ino === ino) {
+      fs.rmSync(file, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agReleaseLock(lock, ino) {
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === ino) fs.rmSync(lock, { force: true });
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agBreakStaleLock(lock, staleIno) {
+  const brk = `${lock}.break`;
+  let fd;
+  try {
+    fd = fs.openSync(brk, "wx", 0o600);
+  } catch (err) {
+    if (!err || err.code !== "EEXIST") throw err;
+    const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
+    if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
+      agReleaseLock(brk, bst.ino);
+    }
+    return false;
+  }
+  let brkIno = null;
+  try {
+    brkIno = fs.fstatSync(fd).ino;
+  } finally {
+    fs.closeSync(fd);
+  }
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (!cur) return true;
+    if (cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+      fs.rmSync(lock, { force: true });
+      return true;
+    }
+    return false;
+  } catch {
+    return false;
+  } finally {
+    if (brkIno !== null) agReleaseLock(brk, brkIno);
+  }
+}
+
+function agAcquireLock(lock) {
+  const deadline = Date.now() + AG_LOCK_WAIT_MS;
+  for (;;) {
+    try {
+      const fd = fs.openSync(lock, "wx", 0o600);
+      try {
+        return fs.fstatSync(fd).ino;
+      } finally {
+        fs.closeSync(fd);
+      }
+    } catch (err) {
+      if (!err || err.code !== "EEXIST") throw err;
+      const st = fs.lstatSync(lock, { throwIfNoEntry: false });
+      const broke =
+        st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS ? agBreakStaleLock(lock, st.ino) : false;
+      if (Date.now() >= deadline) return null;
+      if (!broke && AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+    }
+  }
+}
+
+function agWritePendingAtomic(file, digests) {
+  const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
+  let tmpIno = null;
+  let renamed = false;
+  try {
+    const fd = fs.openSync(tmp, "wx", 0o600);
+    try {
+      tmpIno = fs.fstatSync(fd).ino;
+      fs.fchmodSync(fd, 0o600);
+      fs.writeFileSync(fd, JSON.stringify(digests), "utf-8");
+    } finally {
+      fs.closeSync(fd);
+    }
+    fs.renameSync(tmp, file);
+    renamed = true;
+  } finally {
+    if (!renamed && tmpIno !== null) agReleaseLock(tmp, tmpIno);
+  }
+}
+
+function readPendingDigests(file) {
+  let fd;
+  try {
+    fd = fs.openSync(file, AG_OPEN_READ_FLAGS);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return { digests: [], unlink: false };
+    return { digests: null, unlink: false };
+  }
+  let st;
+  let raw;
+  try {
+    st = fs.fstatSync(fd);
+    if (!agIsOwnedRegular(st)) return { digests: null, unlink: false };
+    raw = fs.readFileSync(fd, "utf-8").trim();
+  } finally {
+    fs.closeSync(fd);
+  }
+  if (!raw) return { digests: [], unlink: false };
+  if (AG_SHA256_HEX.test(raw)) return { digests: [raw], unlink: false };
+  let parsed;
+  try {
+    parsed = JSON.parse(raw);
+  } catch {
+    return { digests: null, unlink: true, ino: st.ino };
+  }
+  return Array.isArray(parsed) &&
+    parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
+    ? { digests: parsed, unlink: false }
+    : { digests: null, unlink: true, ino: st.ino };
+}
+
+function agConsumePendingDigest(hook, sessionId, signature) {
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    if (!fs.lstatSync(file, { throwIfNoEntry: false })) return false;
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return false;
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return false;
+    }
+    if (!state.digests.includes(digest)) return false;
+    const remaining = state.digests.filter((d) => d !== digest);
+    if (remaining.length === 0) fs.rmSync(file, { force: true });
+    else agWritePendingAtomic(file, remaining);
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+}
+
+const agScheduledCleanups = new Set();
+
+function agScheduleGateRetryCleanup(p) {
+  if (
+    typeof EDIT_TOOLS === "undefined" ||
+    !p ||
+    !EDIT_TOOLS.has(p.tool_name) ||
+    typeof queueMicrotask !== "function"
+  ) {
+    return;
+  }
+  const sid =
+    typeof dedupKey === "function"
+      ? dedupKey(p.session_id, p.agent_id)
+      : typeof p.session_id === "string"
+        ? p.session_id
+        : "no-session";
+  const sig = agCallSignature(p.tool_name, p.tool_input || {});
+  const key = `gateguard:${sid}:${sig}`;
+  if (agScheduledCleanups.has(key)) return;
+  agScheduledCleanups.add(key);
+  queueMicrotask(() => {
+    agScheduledCleanups.delete(key);
+    if (agHandledDeliveries.delete(key)) return;
+    agConsumePendingDigest("gateguard", sid, sig);
+  });
+}
+
+/**
+ * `adviseOnce` with its transport outcome: `{ decision, delivered, retried, storeError }`.
+ * `delivered` is true only when the call was denied with the advisory as the reason.
+ * `retried` is true only when an identical earlier call was held, so this call is its
+ * retry. An unusable retry store returns the bare allow with `storeError` true. Either
+ * allow has `delivered` false, so the caller leaves the advised targets unacknowledged.
+ */
+function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  const allowed = (retried, storeError) => ({
+    decision: { decision: "allow" },
+    delivered: false,
+    retried,
+    storeError,
+  });
+  agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  // One-way digests of pending call signatures: the retry store is in OS temp and has
+  // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
+  // may rest on disk in cleartext.
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return allowed(false, true);
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return allowed(false, true);
+    }
+    const pending = state.digests;
+    if (pending.includes(digest)) {
+      const remaining = pending.filter((d) => d !== digest);
+      if (remaining.length === 0) fs.rmSync(file, { force: true });
+      else agWritePendingAtomic(file, remaining);
+      return allowed(true, false);
+    }
+    agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
+  } catch {
+    return allowed(false, true);
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+  return {
+    decision: {
+      decision: "deny",
+      reason: `${advisory}${AG_RETRY_SUFFIX}`,
+    },
+    delivered: true,
+    retried: false,
+    storeError: false,
+  };
+}
+
+const AG_RETRY_SUFFIX =
+  "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
+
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
+  }
+  return parents
+    .map((parent) => path.join(root, parent))
+    .filter((dir) => fs.lstatSync(path.join(dir, "active"), { throwIfNoEntry: false }));
+}
+
+/**
+ * Logs one retry: a line in `<git-common>/bkit-outbox/guard/retries.jsonl`, and in each
+ * active manage run's `inbox.jsonl`. `entry` is `{ host, session, agent, cwd, fid, rule,
+ * command, hold? }`. Returns `{ logged: true }`, `{ logged: false, skipped: true }` outside a
+ * git repository (no log to write), or `{ logged: false, problem }` when the write failed.
+ */
+function logRetry(entry, guard) {
+  try {
+    if (!guard || !guard.commonDir) return { logged: false, skipped: true };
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
+  if (logged.logged || logged.skipped) return { allow: true, reason: "" };
+  return { allow: true, reason: `bkit guardrails: retry not logged (${logged.problem})` };
+}
+
 // Edit / Write / MultiEdit / NotebookEdit / Delete payload adapter, shared by the Claude Code
 // and Cursor hooks: `{ tool_name, tool_input: { file_path | path | notebook_path }, session_id,
 // cwd }`. `NotebookEdit` (Claude) names its target `notebook_path`; `Delete` (Cursor) uses
@@ -540,6 +1319,10 @@ function bkitGateguard(payload) {
   const isNewFile =
     payload.tool_name === "Write" && typeof filePath === "string" && !fs.existsSync(filePath);
   const cwd = typeof payload.cwd === "string" ? payload.cwd : undefined;
+  // The Claude and Cursor hooks carry this block byte for byte; the hook's folder names the host.
+  const host = /[\\/]\.cursor[\\/]/.test(process.argv[1] || "") ? "cursor" : "claude";
+  const gate = editTierGate(filePath, payload.session_id, payload.agent_id, cwd, host);
+  if (gate) return { mode: "deny", context: gate.reason };
   return firstTouchAdvice(filePath, dedupKey(payload.session_id, payload.agent_id), isNewFile, cwd);
 }
 
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index c9c582c89..faeb50f91 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -83,7 +83,7 @@ function composeAdvice(v, host, budget, call = {}) {
       };
     case "ask":
       return {
-        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
       };
     case "refuse-once":
@@ -501,6 +501,118 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
+// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
+// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
+// template copies (`.bkit/templates/**`) are never live files.
+const EDIT_LIVE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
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
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  if (!filePath || typeof filePath !== "string") return null;
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  const root = editRepoRoot(base);
+  if (!root) return null;
+  const abs = editRealPath(path.resolve(base, filePath));
+  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  if (rel === "") return null;
+  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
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
 
@@ -2452,6 +2564,15 @@ const SHELL_TIER_TABLE = [
     sub: "stash",
     what: "git stash",
   },
+  {
+    id: "git-push-production",
+    tier: "production",
+    backstop: false,
+    kind: "git-sub",
+    sub: "push",
+    productionPush: true,
+    what: "a git push to the default branch or a release tag",
+  },
   {
     id: "git-push",
     tier: "refuse-once",
@@ -2537,6 +2658,13 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr close"],
   },
+  {
+    id: "gh-pr-merge",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["pr merge"],
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -2578,9 +2706,38 @@ function gitHasFlag(g, flags) {
   );
 }
 
+const PRODUCTION_BRANCH = "main";
+
+/** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
+function productionBranch() {
+  return PRODUCTION_BRANCH === "" || PRODUCTION_BRANCH.startsWith("{{")
+    ? "main"
+    : PRODUCTION_BRANCH;
+}
+
+/**
+ * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
+ * bare push whose branch is not named, or a refspec whose target is the default branch or a
+ * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ */
+function pushIsProduction(g) {
+  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length === 0) return true;
+  const branch = productionBranch();
+  return g.args.slice(1).some((spec) => {
+    const target = spec
+      .replace(/^\+/, "")
+      .split(":")
+      .pop()
+      .replace(/^refs\/heads\//, "");
+    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+  });
+}
+
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
 function gitRuleHits(rule, g) {
   if (rule.sub !== g.sub) return false;
+  if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
     if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
     const u = rule.unstageOnly;
@@ -3096,6 +3253,48 @@ function curlWgetHostAllowed(cmds, dirs) {
   return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
 }
 
+/**
+ * Whether a shell write target is a ledger: a top-level `docs/*.jsonl` or `.bkit/*.jsonl` file
+ * (relative to `root` when absolute). The edit-tool hooks carry the same pattern in
+ * `gateguard-engine.js`.
+ */
+function isLedgerTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
+}
+
+/** Hosts that can show a prompt to the person in the chat. */
+const PROMPTING_HOSTS = ["claude", "cursor"];
+
+/** A command's words with a leading `git`'s global options dropped (`git -C x stash pop` -> `git stash pop`). */
+function consumerWords(c) {
+  const words = c.words;
+  if (programName(words[0]) !== "git") return words;
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return ["git", ...words.slice(i)];
+}
+
+/** The first of the consumer's `prefixes` that starts one of the parsed commands, else null. */
+function consumerPrefixHit(cmds, prefixes) {
+  if (!Array.isArray(prefixes)) return null;
+  for (const c of cmds) {
+    const words = consumerWords(c);
+    for (const prefix of prefixes) {
+      if (typeof prefix !== "string") continue;
+      const head = prefix.trim().split(/\s+/);
+      if (head[0] === "") continue;
+      if (head.every((w, i) => (i === 0 ? programName(words[0]) === w : words[i] === w))) {
+        return prefix.trim();
+      }
+    }
+  }
+  return null;
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -3107,7 +3306,8 @@ function hardVerdict(parts) {
  *   `{ tier: "refuse-once", id, what, kind? }` — refused on the first call, run on the identical
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
- *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
+ *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
+ *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -3115,7 +3315,9 @@ function hardVerdict(parts) {
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
  * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * (`hookContext` through `withGuardContext`). `ctx.consumerRules` (`{ production, refuseOnce }`,
+ * command prefixes from `bkit.guard`) join the production and refuse-once tiers; neither list
+ * weakens a hard or production rule.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -3166,13 +3368,21 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  const consumer = (ctx && ctx.consumerRules) || {};
+  const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
-  if (production)
-    return {
-      tier: "ask",
-      id: production.id,
-      what: `${production.program} ${production.subcommands[0]}`,
-    };
+  if (production || consumerProduction) {
+    const id = production ? production.id : "consumer-production";
+    const what = production
+      ? production.what || `${production.program} ${production.subcommands[0]}`
+      : `${consumerProduction}, a production command in this repo's bkit.guard list`;
+    if (guard.mode === "chat" && PROMPTING_HOSTS.includes(host)) return { tier: "ask", id, what };
+    return hardVerdict({
+      id,
+      what,
+      fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
+    });
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -3181,6 +3391,14 @@ function classifyShell(c, host, ctx) {
       what: once.what || `${once.program} ${once.subcommands[0]}`,
     };
   }
+  const consumerOnce = consumerPrefixHit(cmds, consumer.refuseOnce);
+  if (consumerOnce) {
+    return {
+      tier: "refuse-once",
+      id: "consumer-refuse-once",
+      what: `${consumerOnce}, a command in this repo's bkit.guard list`,
+    };
+  }
   const secret = shellSecretRead(cmds);
   if (secret) {
     return {
@@ -3201,6 +3419,15 @@ function classifyShell(c, host, ctx) {
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -3459,13 +3686,40 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
-/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** A list of non-empty strings, else an empty list. */
+function guardPrefixList(value) {
+  if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
+  return value.filter((v) => v.trim() !== "");
+}
+
+/**
+ * `{ production, refuseOnce }` command prefixes from `package.json` `bkit.guard` in `root`.
+ * A missing file, malformed JSON or a malformed list gives an empty list.
+ */
+function consumerGuardRules(root) {
+  const none = { production: [], refuseOnce: [] };
+  if (!root) return none;
+  try {
+    const guard = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8")).bkit.guard;
+    if (!guard || typeof guard !== "object" || Array.isArray(guard)) return none;
+    return {
+      production: guardPrefixList(guard.production),
+      refuseOnce: guardPrefixList(guard.refuseOnce),
+    };
+  } catch {
+    // no package.json, malformed JSON or no bkit.guard: the shipped tiers apply alone
+    return none;
+  }
+}
+
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
   return {
     ...ctx,
     guard,
+    consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
     workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
     branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
   };
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index bd2799283..9b4bebcca 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -112,6 +112,7 @@
       "git filter-branch*": "ask",
       "brew install*": "ask",
       "gh pr close*": "ask",
+      "gh pr merge*": "ask",
       "gh release delete*": "ask",
       "*bkit*tests jump*": "ask",
       "*cli.js tests jump*": "ask",
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index c97ae5fe0..7bffa3a77 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -49,6 +49,10 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
+import * as crypto from "node:crypto";
+import { createRequire } from "node:module";
+
+const require = createRequire(import.meta.url);
 
 // opencode edit-like tool names, lowercase in opencode's plugin API.
 // The terminal tool (`shell` in v2, `bash` before v2) is NOT in this list.
@@ -109,7 +113,7 @@ function composeAdvice(v, host, budget, call = {}) {
       };
     case "ask":
       return {
-        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
       };
     case "refuse-once":
@@ -527,6 +531,784 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
   return blocks;
 }
 
+// Edit tiers. Every pattern is anchored to the repo-root-relative path, never a basename or a
+// substring, so bkit's own sources (`.bkit/core/**`), shipped settings (`.bkit/shared/**`) and
+// template copies (`.bkit/templates/**`) are never live files.
+const EDIT_LIVE_PATTERNS = [
+  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
+  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
+  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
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
+// The tier of an edit to `filePath` from `cwd`: `{ tier: "hard", rel }` for a live hook or
+// permission file and a ledger, `{ tier: "refuse-once", rel }` for a workflow file or a path
+// outside the repository, else null. `rel` is the repo-relative path, or the absolute path
+// outside the repository. No repository above `cwd` means no tier.
+function editTier(filePath, cwd) {
+  if (!filePath || typeof filePath !== "string") return null;
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  const root = editRepoRoot(base);
+  if (!root) return null;
+  const abs = editRealPath(path.resolve(base, filePath));
+  const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
+  if (rel === "") return null;
+  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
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
+    // no status log: no evidence the holder is alive; the empty text shows no run
+  }
+  let status = null;
+  let lastAt = null;
+  for (const line of raw.split("\n")) {
+    if (line.trim() === "") continue;
+    let row;
+    try {
+      row = JSON.parse(line);
+    } catch {
+      // a malformed log shows no run
+    }
+    if (row === undefined) return false;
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
+/** A list of non-empty strings, else an empty list. */
+function guardPrefixList(value) {
+  if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
+  return value.filter((v) => v.trim() !== "");
+}
+
+/**
+ * `{ production, refuseOnce }` command prefixes from `package.json` `bkit.guard` in `root`.
+ * A missing file, malformed JSON or a malformed list gives an empty list.
+ */
+function consumerGuardRules(root) {
+  const none = { production: [], refuseOnce: [] };
+  if (!root) return none;
+  try {
+    const guard = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8")).bkit.guard;
+    if (!guard || typeof guard !== "object" || Array.isArray(guard)) return none;
+    return {
+      production: guardPrefixList(guard.production),
+      refuseOnce: guardPrefixList(guard.refuseOnce),
+    };
+  } catch {
+    // no package.json, malformed JSON or no bkit.guard: the shipped tiers apply alone
+    return none;
+  }
+}
+
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+function withGuardContext(ctx) {
+  const guard = guardContext(ctx);
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
+  return {
+    ...ctx,
+    guard,
+    consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
+    workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
+    branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
+  };
+}
+
+// --- Antigravity hook contract: identical in bkit's three Antigravity hooks (bkit renders
+// it from one source); the Claude, Codex, Cursor and OpenCode guardrails hooks also include
+// it for the hold-once functions (`adviseOnceDelivery`, `AG_RETRY_SUFFIX`). Needs `fs`, `os`,
+// `path` and `crypto` in scope; the host's own code above declares them.
+//
+// Live-verified on the agy CLI: PreToolUse stdin is `{ conversationId, toolCall: { name,
+// args }, workspacePaths, stepIdx, ... }` — no tool_name / tool_input / session_id / cwd.
+// Args: IDE/CLI `view_file` AbsolutePath / StartLine / EndLine, `write_to_file` /
+// `replace_file_content` / `multi_replace_file_content` TargetFile; App 2.0 `read_file`
+// Path / StartLine / EndLine, `write_file` / `edit_file` Path; `run_command` CommandLine /
+// Cwd. Stdout is `{ decision, reason }`, and only a `deny`'s reason reaches the model.
+
+/**
+ * Antigravity's envelope in the Claude-family shape bkit's shared engines read. A payload
+ * already in that shape (a consumer's own matcher, a test) passes through unchanged.
+ */
+function fromAntigravityPayload(payload) {
+  if (!payload || typeof payload !== "object") return payload;
+  if (!payload.toolCall) {
+    agScheduleGateRetryCleanup(payload);
+    return payload;
+  }
+  const args =
+    payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
+  const roots = payload.workspacePaths;
+  const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
+  const out = {
+    tool_name: payload.toolCall.name,
+    tool_input: args,
+    session_id: payload.conversationId,
+    cwd:
+      typeof args.Cwd === "string" && args.Cwd
+        ? args.Cwd
+        : typeof payload.cwd === "string" && payload.cwd
+          ? payload.cwd
+          : root,
+    workspace_roots: Array.isArray(roots) ? roots : [],
+  };
+  agScheduleGateRetryCleanup(out);
+  return out;
+}
+
+// Model-written labels that differ between two otherwise identical calls.
+const AG_LABEL_ARGS = new Set(["toolAction", "toolSummary", "Description", "Instruction"]);
+
+/** The call's identity: tool name plus its arguments, labels dropped, keys sorted. */
+function agCallSignature(toolName, input) {
+  const args = input && typeof input === "object" ? input : {};
+  const kept = Object.keys(args)
+    .filter((k) => !AG_LABEL_ARGS.has(k))
+    .sort()
+    .map((k) => [k, args[k]]);
+  return JSON.stringify([toolName, kept]);
+}
+
+// One record per (hook, conversation): two hooks on the same call each let its retry through.
+// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
+function agRetryFile(hook, sessionId) {
+  const safe =
+    typeof sessionId === "string" ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) : "";
+  const user = typeof process.getuid === "function" ? `-${process.getuid()}` : "";
+  return path.join(
+    os.tmpdir(),
+    `bkit-antigravity-retry${user}`,
+    `${hook}.${safe || "no-session"}.json`,
+  );
+}
+
+/**
+ * Delivers an advisory the only way Antigravity shows one to the model: deny the call
+ * with the advisory as the reason, once. The identical call right after is the agent's
+ * retry and is allowed. Fail-open: a retry-store error allows the call — each call is
+ * its own process, so a deny it cannot record would block every retry.
+ */
+function adviseOnce(hook, sessionId, signature, advisory) {
+  return adviseOnceDelivery(hook, sessionId, signature, advisory).decision;
+}
+
+const AG_RETRY_MAX = 32;
+const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+const AG_LOCK_STALE_MS = 250;
+const AG_LOCK_WAIT_MS = 750;
+const AG_LOCK_POLL_MS = 5;
+const AG_SLEEP_BUF =
+  typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
+const AG_OPEN_READ_FLAGS =
+  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
+const agHandledDeliveries = new Set();
+
+function agIsOwnedRegular(st) {
+  if (!st || !st.isFile() || st.isSymbolicLink()) return false;
+  return typeof process.getuid !== "function" || st.uid === process.getuid();
+}
+
+function agRemoveOwnedRegular(file, ino) {
+  try {
+    const cur = fs.lstatSync(file, { throwIfNoEntry: false });
+    if (agIsOwnedRegular(cur) && cur.ino === ino) {
+      fs.rmSync(file, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agReleaseLock(lock, ino) {
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === ino) fs.rmSync(lock, { force: true });
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agBreakStaleLock(lock, staleIno) {
+  const brk = `${lock}.break`;
+  let fd;
+  try {
+    fd = fs.openSync(brk, "wx", 0o600);
+  } catch (err) {
+    if (!err || err.code !== "EEXIST") throw err;
+    const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
+    if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
+      agReleaseLock(brk, bst.ino);
+    }
+    return false;
+  }
+  let brkIno = null;
+  try {
+    brkIno = fs.fstatSync(fd).ino;
+  } finally {
+    fs.closeSync(fd);
+  }
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (!cur) return true;
+    if (cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+      fs.rmSync(lock, { force: true });
+      return true;
+    }
+    return false;
+  } catch {
+    return false;
+  } finally {
+    if (brkIno !== null) agReleaseLock(brk, brkIno);
+  }
+}
+
+function agAcquireLock(lock) {
+  const deadline = Date.now() + AG_LOCK_WAIT_MS;
+  for (;;) {
+    try {
+      const fd = fs.openSync(lock, "wx", 0o600);
+      try {
+        return fs.fstatSync(fd).ino;
+      } finally {
+        fs.closeSync(fd);
+      }
+    } catch (err) {
+      if (!err || err.code !== "EEXIST") throw err;
+      const st = fs.lstatSync(lock, { throwIfNoEntry: false });
+      const broke =
+        st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS ? agBreakStaleLock(lock, st.ino) : false;
+      if (Date.now() >= deadline) return null;
+      if (!broke && AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+    }
+  }
+}
+
+function agWritePendingAtomic(file, digests) {
+  const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
+  let tmpIno = null;
+  let renamed = false;
+  try {
+    const fd = fs.openSync(tmp, "wx", 0o600);
+    try {
+      tmpIno = fs.fstatSync(fd).ino;
+      fs.fchmodSync(fd, 0o600);
+      fs.writeFileSync(fd, JSON.stringify(digests), "utf-8");
+    } finally {
+      fs.closeSync(fd);
+    }
+    fs.renameSync(tmp, file);
+    renamed = true;
+  } finally {
+    if (!renamed && tmpIno !== null) agReleaseLock(tmp, tmpIno);
+  }
+}
+
+function readPendingDigests(file) {
+  let fd;
+  try {
+    fd = fs.openSync(file, AG_OPEN_READ_FLAGS);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return { digests: [], unlink: false };
+    return { digests: null, unlink: false };
+  }
+  let st;
+  let raw;
+  try {
+    st = fs.fstatSync(fd);
+    if (!agIsOwnedRegular(st)) return { digests: null, unlink: false };
+    raw = fs.readFileSync(fd, "utf-8").trim();
+  } finally {
+    fs.closeSync(fd);
+  }
+  if (!raw) return { digests: [], unlink: false };
+  if (AG_SHA256_HEX.test(raw)) return { digests: [raw], unlink: false };
+  let parsed;
+  try {
+    parsed = JSON.parse(raw);
+  } catch {
+    return { digests: null, unlink: true, ino: st.ino };
+  }
+  return Array.isArray(parsed) &&
+    parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
+    ? { digests: parsed, unlink: false }
+    : { digests: null, unlink: true, ino: st.ino };
+}
+
+function agConsumePendingDigest(hook, sessionId, signature) {
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    if (!fs.lstatSync(file, { throwIfNoEntry: false })) return false;
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return false;
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return false;
+    }
+    if (!state.digests.includes(digest)) return false;
+    const remaining = state.digests.filter((d) => d !== digest);
+    if (remaining.length === 0) fs.rmSync(file, { force: true });
+    else agWritePendingAtomic(file, remaining);
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+}
+
+const agScheduledCleanups = new Set();
+
+function agScheduleGateRetryCleanup(p) {
+  if (
+    typeof EDIT_TOOLS === "undefined" ||
+    !p ||
+    !EDIT_TOOLS.has(p.tool_name) ||
+    typeof queueMicrotask !== "function"
+  ) {
+    return;
+  }
+  const sid =
+    typeof dedupKey === "function"
+      ? dedupKey(p.session_id, p.agent_id)
+      : typeof p.session_id === "string"
+        ? p.session_id
+        : "no-session";
+  const sig = agCallSignature(p.tool_name, p.tool_input || {});
+  const key = `gateguard:${sid}:${sig}`;
+  if (agScheduledCleanups.has(key)) return;
+  agScheduledCleanups.add(key);
+  queueMicrotask(() => {
+    agScheduledCleanups.delete(key);
+    if (agHandledDeliveries.delete(key)) return;
+    agConsumePendingDigest("gateguard", sid, sig);
+  });
+}
+
+/**
+ * `adviseOnce` with its transport outcome: `{ decision, delivered, retried, storeError }`.
+ * `delivered` is true only when the call was denied with the advisory as the reason.
+ * `retried` is true only when an identical earlier call was held, so this call is its
+ * retry. An unusable retry store returns the bare allow with `storeError` true. Either
+ * allow has `delivered` false, so the caller leaves the advised targets unacknowledged.
+ */
+function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  const allowed = (retried, storeError) => ({
+    decision: { decision: "allow" },
+    delivered: false,
+    retried,
+    storeError,
+  });
+  agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  // One-way digests of pending call signatures: the retry store is in OS temp and has
+  // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
+  // may rest on disk in cleartext.
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return allowed(false, true);
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return allowed(false, true);
+    }
+    const pending = state.digests;
+    if (pending.includes(digest)) {
+      const remaining = pending.filter((d) => d !== digest);
+      if (remaining.length === 0) fs.rmSync(file, { force: true });
+      else agWritePendingAtomic(file, remaining);
+      return allowed(true, false);
+    }
+    agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
+  } catch {
+    return allowed(false, true);
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+  return {
+    decision: {
+      decision: "deny",
+      reason: `${advisory}${AG_RETRY_SUFFIX}`,
+    },
+    delivered: true,
+    retried: false,
+    storeError: false,
+  };
+}
+
+const AG_RETRY_SUFFIX =
+  "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
+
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
+  }
+  return parents
+    .map((parent) => path.join(root, parent))
+    .filter((dir) => fs.lstatSync(path.join(dir, "active"), { throwIfNoEntry: false }));
+}
+
+/**
+ * Logs one retry: a line in `<git-common>/bkit-outbox/guard/retries.jsonl`, and in each
+ * active manage run's `inbox.jsonl`. `entry` is `{ host, session, agent, cwd, fid, rule,
+ * command, hold? }`. Returns `{ logged: true }`, `{ logged: false, skipped: true }` outside a
+ * git repository (no log to write), or `{ logged: false, problem }` when the write failed.
+ */
+function logRetry(entry, guard) {
+  try {
+    if (!guard || !guard.commonDir) return { logged: false, skipped: true };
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
+  if (logged.logged || logged.skipped) return { allow: true, reason: "" };
+  return { allow: true, reason: `bkit guardrails: retry not logged (${logged.problem})` };
+}
+
 // Pure: takes the tool name, the already-extracted file path, and the session id
 // (plus an optional new-file override for patch `*** Add File:` targets);
 // returns the advisory to emit or null. Never touches opencode's client, stderr,
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index b0a5a99de..0af7948ed 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -84,7 +84,7 @@ function composeAdvice(v, host, budget, call = {}) {
       };
     case "ask":
       return {
-        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nCommand: ${shown}`,
+        text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
       };
     case "refuse-once":
@@ -1650,6 +1650,15 @@ const SHELL_TIER_TABLE = [
     sub: "stash",
     what: "git stash",
   },
+  {
+    id: "git-push-production",
+    tier: "production",
+    backstop: false,
+    kind: "git-sub",
+    sub: "push",
+    productionPush: true,
+    what: "a git push to the default branch or a release tag",
+  },
   {
     id: "git-push",
     tier: "refuse-once",
@@ -1735,6 +1744,13 @@ const SHELL_TIER_TABLE = [
     program: "gh",
     subcommands: ["pr close"],
   },
+  {
+    id: "gh-pr-merge",
+    tier: "production",
+    kind: "gh-ops",
+    program: "gh",
+    subcommands: ["pr merge"],
+  },
   {
     id: "gh-release-delete",
     tier: "production",
@@ -1776,9 +1792,38 @@ function gitHasFlag(g, flags) {
   );
 }
 
+const PRODUCTION_BRANCH = "main";
+
+/** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
+function productionBranch() {
+  return PRODUCTION_BRANCH === "" || PRODUCTION_BRANCH.startsWith("{{")
+    ? "main"
+    : PRODUCTION_BRANCH;
+}
+
+/**
+ * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
+ * bare push whose branch is not named, or a refspec whose target is the default branch or a
+ * release tag (`v1.2`, `refs/tags/v1`). A push upstream is not read, only the refspec target.
+ */
+function pushIsProduction(g) {
+  if (["--all", "--mirror", "--tags"].some((f) => g.long.has(f))) return true;
+  if (g.args.length === 0) return true;
+  const branch = productionBranch();
+  return g.args.slice(1).some((spec) => {
+    const target = spec
+      .replace(/^\+/, "")
+      .split(":")
+      .pop()
+      .replace(/^refs\/heads\//, "");
+    return target === branch || target.startsWith("refs/tags/v") || /^v\d+\.\d+/.test(target);
+  });
+}
+
 /** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
 function gitRuleHits(rule, g) {
   if (rule.sub !== g.sub) return false;
+  if (rule.productionPush) return pushIsProduction(g);
   if (rule.kind === "git-sub") {
     if (rule.flags && !gitHasFlag(g, rule.flags)) return false;
     const u = rule.unstageOnly;
@@ -2294,6 +2339,48 @@ function curlWgetHostAllowed(cmds, dirs) {
   return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
 }
 
+/**
+ * Whether a shell write target is a ledger: a top-level `docs/*.jsonl` or `.bkit/*.jsonl` file
+ * (relative to `root` when absolute). The edit-tool hooks carry the same pattern in
+ * `gateguard-engine.js`.
+ */
+function isLedgerTarget(target, root) {
+  let rel = String(target || "").replace(/\\/g, "/");
+  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
+  return /^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(path.posix.normalize(rel));
+}
+
+/** Hosts that can show a prompt to the person in the chat. */
+const PROMPTING_HOSTS = ["claude", "cursor"];
+
+/** A command's words with a leading `git`'s global options dropped (`git -C x stash pop` -> `git stash pop`). */
+function consumerWords(c) {
+  const words = c.words;
+  if (programName(words[0]) !== "git") return words;
+  let i = 1;
+  while (i < words.length && words[i].startsWith("-")) {
+    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
+  }
+  return ["git", ...words.slice(i)];
+}
+
+/** The first of the consumer's `prefixes` that starts one of the parsed commands, else null. */
+function consumerPrefixHit(cmds, prefixes) {
+  if (!Array.isArray(prefixes)) return null;
+  for (const c of cmds) {
+    const words = consumerWords(c);
+    for (const prefix of prefixes) {
+      if (typeof prefix !== "string") continue;
+      const head = prefix.trim().split(/\s+/);
+      if (head[0] === "") continue;
+      if (head.every((w, i) => (i === 0 ? programName(words[0]) === w : words[i] === w))) {
+        return prefix.trim();
+      }
+    }
+  }
+  return null;
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -2305,7 +2392,8 @@ function hardVerdict(parts) {
  *   `{ tier: "refuse-once", id, what, kind? }` — refused on the first call, run on the identical
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
- *   `{ tier: "ask", id, what }`   — the production tier, which prompts where a host can;
+ *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
+ *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
@@ -2313,7 +2401,9 @@ function hardVerdict(parts) {
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
  * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * (`hookContext` through `withGuardContext`). `ctx.consumerRules` (`{ production, refuseOnce }`,
+ * command prefixes from `bkit.guard`) join the production and refuse-once tiers; neither list
+ * weakens a hard or production rule.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -2364,13 +2454,21 @@ function classifyShell(c, host, ctx) {
       fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
     });
   }
+  const consumer = (ctx && ctx.consumerRules) || {};
+  const consumerProduction = consumerPrefixHit(cmds, consumer.production);
   const production = rows.find((r) => r.tier === "production");
-  if (production)
-    return {
-      tier: "ask",
-      id: production.id,
-      what: `${production.program} ${production.subcommands[0]}`,
-    };
+  if (production || consumerProduction) {
+    const id = production ? production.id : "consumer-production";
+    const what = production
+      ? production.what || `${production.program} ${production.subcommands[0]}`
+      : `${consumerProduction}, a production command in this repo's bkit.guard list`;
+    if (guard.mode === "chat" && PROMPTING_HOSTS.includes(host)) return { tier: "ask", id, what };
+    return hardVerdict({
+      id,
+      what,
+      fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
+    });
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -2379,6 +2477,14 @@ function classifyShell(c, host, ctx) {
       what: once.what || `${once.program} ${once.subcommands[0]}`,
     };
   }
+  const consumerOnce = consumerPrefixHit(cmds, consumer.refuseOnce);
+  if (consumerOnce) {
+    return {
+      tier: "refuse-once",
+      id: "consumer-refuse-once",
+      what: `${consumerOnce}, a command in this repo's bkit.guard list`,
+    };
+  }
   const secret = shellSecretRead(cmds);
   if (secret) {
     return {
@@ -2399,6 +2505,15 @@ function classifyShell(c, host, ctx) {
   const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
   const edits = typeof shellEditTargets === "function" ? shellEditTargets(cmds, st) : null;
   const found = edits !== null && hasEditEvidence(edits);
+  const ledger =
+    found && edits.targets.find((t) => isLedgerTarget(t, ctx && (ctx.root || ctx.cwd)));
+  if (ledger) {
+    return hardVerdict({
+      id: "ledger-write",
+      what: `a shell write to ${ledger}, a ledger file`,
+      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
+    });
+  }
   if (offList) {
     const fetched = {
       tier: "refuse-once",
@@ -2657,13 +2772,40 @@ function guardBranchAtRisk(cwd, names) {
   });
 }
 
-/** `ctx` with its guard context under `guard`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
+/** A list of non-empty strings, else an empty list. */
+function guardPrefixList(value) {
+  if (!Array.isArray(value) || !value.every((v) => typeof v === "string")) return [];
+  return value.filter((v) => v.trim() !== "");
+}
+
+/**
+ * `{ production, refuseOnce }` command prefixes from `package.json` `bkit.guard` in `root`.
+ * A missing file, malformed JSON or a malformed list gives an empty list.
+ */
+function consumerGuardRules(root) {
+  const none = { production: [], refuseOnce: [] };
+  if (!root) return none;
+  try {
+    const guard = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8")).bkit.guard;
+    if (!guard || typeof guard !== "object" || Array.isArray(guard)) return none;
+    return {
+      production: guardPrefixList(guard.production),
+      refuseOnce: guardPrefixList(guard.refuseOnce),
+    };
+  } catch {
+    // no package.json, malformed JSON or no bkit.guard: the shipped tiers apply alone
+    return none;
+  }
+}
+
+/** `ctx` with its guard context under `guard`, the consumer's `bkit.guard` lists under `consumerRules`, and the work-at-risk checks, bound to the checkout, under `workAtRisk` and `branchAtRisk`. */
 function withGuardContext(ctx) {
   const guard = guardContext(ctx);
   const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
   return {
     ...ctx,
     guard,
+    consumerRules: consumerGuardRules((ctx && ctx.root) || guard.root),
     workAtRisk: (paths, flags) => guardWorkAtRisk(cwd, paths, flags),
     branchAtRisk: (names) => guardBranchAtRisk(cwd, names),
   };
diff --git a/DETAILS.md b/DETAILS.md
index f107c2bc3..656b12b1b 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -345,13 +345,13 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>304 symbols · 18 files"]
+    n_bkit_core_engine_checks["checks<br/>305 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2188 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>454 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>253 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>165 symbols · 13 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>182 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
@@ -359,7 +359,7 @@ flowchart LR
   n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|239| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|156| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|159| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|96| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
diff --git a/dist/checks/before/index.js b/dist/checks/before/index.js
index 2dbce38c1..53c5a6dc8 100644
--- a/dist/checks/before/index.js
+++ b/dist/checks/before/index.js
@@ -14,7 +14,7 @@
 //   parsePlanBlocks       — from commands/workflow/plan-blocks.ts (a plan's group and task blocks)
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { detectBkitNotOnPath, detectMalformedPackageJson, detectNoPackageJson, detectNotGitRepo, detectInvalidAskSettings, detectBuildPublish, detectInvalidTaskCaps, detectTaskCapFormStale, detectUnmarkedPlans, } from "./repo.js";
+import { detectBkitNotOnPath, detectMalformedPackageJson, detectNoPackageJson, detectNotGitRepo, detectInvalidAskSettings, detectBuildPublish, detectInvalidGuardConfig, detectInvalidTaskCaps, detectTaskCapFormStale, detectUnmarkedPlans, } from "./repo.js";
 import { MARKERED_TEXT_DRIFT_PATHS, detectGitignoreBlockDuplicates, detectPlaywrightReporterHostile, detectOpencodeSubstringFetchGrants, detectCloudBootstrapFingerprintMissing, detectTier2JsonDrift, detectTier2TextDrift, } from "./files.js";
 import { detectBkitVersionMajorDowngrade, detectBkitVersionPinStale } from "./version.js";
 import { detectContextFetchContextMissing, detectContextFetchMissing, detectContextFetchProvisionMissing, detectContextFetchSourceNotEnabled, detectContextFetchUnbounded, } from "./context-fetch.js";
@@ -92,6 +92,9 @@ export function runPreflight(modules, cwd = process.cwd(), installingVersion, is
     const invalidTaskCaps = detectInvalidTaskCaps(cwd);
     if (invalidTaskCaps)
         advisories.push(invalidTaskCaps);
+    const invalidGuard = detectInvalidGuardConfig(cwd);
+    if (invalidGuard)
+        advisories.push(invalidGuard);
     advisories.push(...detectBuildPublish(cwd));
     const taskCapFormStale = detectTaskCapFormStale(cwd);
     if (taskCapFormStale)
diff --git a/dist/checks/before/repo.js b/dist/checks/before/repo.js
index f4577a25e..f1b8560ef 100644
--- a/dist/checks/before/repo.js
+++ b/dist/checks/before/repo.js
@@ -5,7 +5,7 @@ import * as path from "node:path";
 import { spawnSync } from "node:child_process";
 import { parsePlanBlocks } from "../../commands/workflow/plan-blocks.js";
 import { parseJson, readJsonFile } from "../../shared/json.js";
-import { ASK_POINTS, CONFIG_DEFAULTS, invalidAskSettings, invalidBuildPublish, invalidTaskCaps, limitKey, readBkitConfig, } from "../../shared/settings.js";
+import { ASK_POINTS, CONFIG_DEFAULTS, invalidAskSettings, invalidBuildPublish, invalidGuardConfig, invalidTaskCaps, limitKey, readBkitConfig, } from "../../shared/settings.js";
 import { isCloudOrCi } from "./env.js";
 // ---------------------------------------------------------------------------
 // Blocker detectors
@@ -68,6 +68,28 @@ export function detectInvalidTaskCaps(cwd) {
             .join(", ")}.`,
     };
 }
+/**
+ * Advisory: `package.json` `bkit.guard` is not an object, or a `production` / `refuseOnce`
+ * list in it is not an array of command prefixes. Each malformed list is ignored by the guard.
+ */
+export function detectInvalidGuardConfig(cwd) {
+    const read = readJsonFile(path.join(cwd, "package.json"));
+    if (!read.ok)
+        return null;
+    const bkit = read.value?.bkit;
+    if (bkit === null || typeof bkit !== "object" || Array.isArray(bkit))
+        return null;
+    const bad = invalidGuardConfig(bkit.guard);
+    if (bad.length === 0)
+        return null;
+    const named = bad.map((k) => `\`bkit.guard${k === "guard" ? "" : `.${k}`}\``).join(", ");
+    return {
+        id: "bkit-guard-invalid",
+        severity: "advisory",
+        detect: `package.json ${named} is not ${bad[0] === "guard" ? "an object" : "a list of command prefixes"}, so the shell guard ignores it.`,
+        action: `Set ${named} to ${bad[0] === "guard" ? 'an object such as `{ "production": ["pnpm deploy"], "refuseOnce": ["pnpm db:reset"] }`' : 'a list of command prefixes such as `["pnpm deploy"]`'} in package.json, or delete it.`,
+    };
+}
 /**
  * Advisory: `package.json` `bkit.workflows.build.publish` holds a refused or invalid value.
  * `remote: false` is refused (a cloud run always publishes); a non-object block or a
diff --git a/dist/shared/settings.js b/dist/shared/settings.js
index 73e8495f4..052ff79e5 100644
--- a/dist/shared/settings.js
+++ b/dist/shared/settings.js
@@ -79,6 +79,7 @@ export const CONFIG_DEFAULTS = {
     issueTrackerExplicit: false,
     issueTrackerUnknown: null,
     cloudAgentsExplicit: false,
+    guard: { production: [], refuseOnce: [] },
 };
 const nonEmptyString = (v) => typeof v === "string" && v.trim() !== "";
 const record = (v) => v !== null && typeof v === "object" && !Array.isArray(v) ? v : {};
@@ -124,6 +125,28 @@ export function invalidBuildPublish(raw) {
     const local = publish.local;
     return local !== undefined && typeof local !== "boolean" ? ["build.publish.local"] : [];
 }
+const GUARD_KEYS = ["production", "refuseOnce"];
+const stringList = (v) => Array.isArray(v) && v.every(nonEmptyString);
+/**
+ * The keys of a `bkit.guard` value that fall back to the shipped tiers: each set list that
+ * is not an array of non-empty strings, or `["guard"]` when the value is set but not an object.
+ */
+export function invalidGuardConfig(raw) {
+    if (raw === undefined)
+        return [];
+    if (raw === null || typeof raw !== "object" || Array.isArray(raw))
+        return ["guard"];
+    const set = raw;
+    return GUARD_KEYS.filter((k) => set[k] !== undefined && !stringList(set[k]));
+}
+/** `bkit.guard`: the command prefixes the consumer adds to the production and refused-once tiers. */
+function guardConfig(raw) {
+    const set = record(raw);
+    return {
+        production: stringList(set.production) ? [...set.production] : [],
+        refuseOnce: stringList(set.refuseOnce) ? [...set.refuseOnce] : [],
+    };
+}
 /** `bkit.workflows.build.publish`; `remote` always resolves `true`. */
 function buildPublish(raw) {
     const { local } = record(raw);
@@ -265,6 +288,7 @@ export function readBkitConfig(root) {
             ? String(tracker.default)
             : null,
         cloudAgentsExplicit: cloud.agent !== undefined && cloud.agent !== "",
+        guard: guardConfig(bkit.guard),
     };
 }
 /** The CI workflow file `bkit.testing.ciWorkflow` names, as `.github/workflows/<file>` relative to `root`. */
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 2bc123b1d..1ff5d22f0 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -124,13 +124,13 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>304 symbols · 18 files"]
+    n_bkit_core_engine_checks["checks<br/>305 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2188 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>454 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>253 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>165 symbols · 13 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>182 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
@@ -138,7 +138,7 @@ flowchart LR
   n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|239| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|156| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|159| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|96| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
@@ -253,7 +253,7 @@ flowchart LR
         n_bkit_core_engine_checks_before_context_fetch["context-fetch<br/>20 symbols · 1 files"]
         n_bkit_core_engine_checks_before_env["env<br/>8 symbols · 1 files"]
         n_bkit_core_engine_checks_before_files["files<br/>14 symbols · 1 files"]
-        n_bkit_core_engine_checks_before_repo["repo<br/>14 symbols · 1 files"]
+        n_bkit_core_engine_checks_before_repo["repo<br/>15 symbols · 1 files"]
       end
       n_bkit_core_engine_checks_status_holes["status-holes<br/>46 symbols · 1 files"]
       subgraph gn_bkit_core_engine_checks_tips[".bkit/core/engine/checks/tips"]
@@ -340,7 +340,7 @@ flowchart LR
       n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
       n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
       n_bkit_core_engine_shared_package_manager["package-manager<br/>7 symbols · 1 files"]
-      n_bkit_core_engine_shared_settings["settings<br/>35 symbols · 1 files"]
+      n_bkit_core_engine_shared_settings["settings<br/>39 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_tools[".bkit/core/engine/tools"]
       n_bkit_core_engine_tools_instructions["instructions<br/>98 symbols · 1 files"]
@@ -384,13 +384,13 @@ flowchart LR
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_commands_workflow_tests -->|21| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
+  n_bkit_core_engine_checks_before_index -->|21| n_bkit_core_engine_checks_before_repo
   n_bkit_core_engine_checks_tips_catalogue -->|20| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_checks_before_index -->|19| n_bkit_core_engine_checks_before_repo
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_steps -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
@@ -407,6 +407,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests_base -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_opencode -->|17| n_bkit_core_engine_install_write
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_checks_before_repo -->|16| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_roadmap -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
@@ -423,7 +424,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_checks_after_managed -->|14| n_bkit_core_engine_install_managed_block
-  n_bkit_core_engine_checks_before_repo -->|14| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_install_install -->|14| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_cloud_env
@@ -522,6 +522,7 @@ flowchart LR
   n_bkit_core_engine_checks_after_github -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_checks_after_index -->|7| n_bkit_core_engine_checks_tips_index
   n_bkit_core_engine_checks_after_index -->|7| n_bkit_core_engine_checks_after_auth
+  n_bkit_core_engine_checks_before_repo -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_checks_tips_detect -->|7| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_checks_tips_index -->|7| n_bkit_core_engine_checks_after_suppression
   n_bkit_core_engine_commands_ci_pins -->|7| n_bkit_core_engine_commands_lib
@@ -559,7 +560,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_completeness -->|7| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_commands_workflow_runtime -->|7| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_checks_before_files -->|6| n_bkit_core_engine_shared_package_roots
-  n_bkit_core_engine_checks_before_repo -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_checks_tips_index -->|6| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_ci_push_gate -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_ci_push_gate -->|6| n_bkit_core_engine_shared_package_json
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 1bd1421ef..f291e4127 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -312,3 +312,4 @@
 {"schema":3,"ts":1796250864694,"firstTs":1796250864694,"updates":1,"kind":"failure","key":"guardrails-env-short-argv0-option-not-value-taking","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-5"},"references":[".bkit/core/hooks/guardrails-cmd.js","1006"],"category":"security","severity":"HIGH","status":"OPEN","summary":"Shell guardrails: `env -a NAME CMD` hides CMD from deny, ask and private-key tiers on all hosts","description":"`VALUE_OPTIONS.env` short letters are `uCS`, without `a` (GNU env `-a, --argv0=ARG`). `env -a foo git push --force origin main` is allowed by the installed Codex hook, because `foo` is taken as the program; GNU env consumes `foo` as argv0 and runs `git push --force origin main`. Found during group 6 plan verification of 1006; existed before group 6.","rootCause":"The env row of VALUE_OPTIONS lists the long --argv0 option but not its short -a letter.","remediation":"Add `a` to the env short value letters and cover `env -a foo git push --force origin main` in the five-host parity test."}
 {"schema":3,"ts":1796262367653,"firstTs":1796250864694,"updates":2,"kind":"failure","key":"guardrails-env-short-argv0-option-not-value-taking","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"failure-remediate","subagent":"bkit-debug-failure-remediate","model":"claude-sonnet-5-5"},"references":[".bkit/core/hooks/guardrails-cmd.js","1006","docs/plans/202612/logs/1006-make-shell-hooks/build-failure-remediate-2-log.md"],"category":"security","severity":"HIGH","status":"CLOSED","summary":"Shell guardrails: `env -a NAME CMD` hides CMD from deny, ask and private-key tiers on all hosts","description":"`VALUE_OPTIONS.env` short letters are `uCS`, without `a` (GNU env `-a, --argv0=ARG`). `env -a foo git push --force origin main` is allowed by the installed Codex hook, because `foo` is taken as the program; GNU env consumes `foo` as argv0 and runs `git push --force origin main`. Found during group 6 plan verification of 1006; existed before group 6.","rootCause":"The env row of VALUE_OPTIONS lists the long --argv0 option but not its short -a letter.","remediation":"Added `a` to the env short value letters in VALUE_OPTIONS (.bkit/core/hooks/guardrails-cmd.js); five-host parity row `env -a foo git push --force origin main` expects deny; mirrors regenerated by upgrade."}
 {"schema":3,"ts":1796305567493,"firstTs":1796305567493,"updates":1,"kind":"failure","key":"graph-check-in-tree-incremental-cache-drift","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-5"},"references":["scripts/graphify/bkit-graphify.sh","docs/capabilities.md","902-show-every-choice","8d8eced57"],"category":"other","severity":"LOW","status":"OPEN","summary":"In-tree `pnpm bkit:graph:check` reports register drift that a clean checkout of the same commit does not","description":"On feat/902-show-every-choice at 8d8eced57, `pnpm bkit:graph:check` (incremental `graphify update` over the local docs/graphify-out cache, 2 changed files re-extracted) exits 1 with one register line differing: `n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared` committed vs `|444|` rebuilt. A second run (no file re-extracted) gives the same drift. `bash scripts/graphify/bkit-graphify.sh check-at HEAD` (clean throwaway checkout, the form pre-push and CI run) exits 0: `docs/capabilities.md matches a rebuild at 8d8eced57`. The only source change since the last passing in-tree check (98d3d179e) removes one `&&` clause in workflows.ts and adds one test, which cannot remove 8 commands->shared import edges. No tsconfig `paths` change was involved, which is the only stale-cache case the script documents."}
+{"schema":3,"ts":1796349988094,"firstTs":1796349988094,"updates":1,"kind":"failure","key":"planned-test-name-chevron-never-matches-nested-vitest-case","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-5"},"references":[".bkit/core/engine/commands/workflow/tests.ts:1766","docs/plans/202612/logs/1143-guard-refuse-instead/build-tests-green-4-1.md","1143-guard-refuse-instead"],"category":"agentic","severity":"LOW","status":"OPEN","summary":"A planned test named `{describe} › {it}` never matches a nested Vitest test, so the test-first audit reports it as not run","description":"`isNamedCase` (.bkit/core/engine/commands/workflow/tests.ts:1766) matches a JUnit case only when its name equals the planned name or ends with ` {name}`. Vitest names a nested test `{describe} > {it}`. Plan 1143 names Task 12 tests `readBkitConfig › reads bkit.guard and reports a malformed value` and `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix`; the tests exist as `describe(\"readBkitConfig\") > it(\"reads bkit.guard and reports a malformed value\")` and pass under `--reporter=verbose`, yet `bkit tests` recorded them `missing` at red and `not-green` at green. Tests whose `it()` title spells the chevron literally match. Neither the plan-tests nor the plan-tasks agent noticed: both reported the tests as running under the planned name. Either the planners write `>` for nesting, or the matcher treats ` › ` as the ` > ` describe separator."}
diff --git a/tests/fixtures/guard-tiers/production.json b/tests/fixtures/guard-tiers/production.json
new file mode 100644
index 000000000..26a584d3f
--- /dev/null
+++ b/tests/fixtures/guard-tiers/production.json
@@ -0,0 +1,20 @@
+{
+  "commands": [
+    "git push origin HEAD:main",
+    "git push origin main",
+    "git push origin feat/x:main",
+    "env -u FOO git push origin HEAD:main",
+    "git push origin v1.2.3",
+    "git push origin refs/tags/v1.2.3",
+    "gh pr merge 12 --squash",
+    "gh release delete v1.2.3"
+  ],
+  "sweeps": [
+    "git push",
+    "git push --all",
+    "git push --mirror origin",
+    "git push --tags",
+    "git push origin --tags"
+  ],
+  "probes": ["gh pr merge 12 --squash", "git push origin HEAD:main"]
+}
