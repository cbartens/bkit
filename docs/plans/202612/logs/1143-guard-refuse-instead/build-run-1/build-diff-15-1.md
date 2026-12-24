diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index fce6d57f9..93d1d18d0 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -547,6 +547,7 @@ const EDIT_LIVE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -587,6 +588,9 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (EDIT_LIVE_PATTERNS.some((re) => re.test(abs.replace(/\\/g, "/")))) {
+    return { tier: "hard", rel: abs, control: /\/bkit-outbox\//.test(abs.replace(/\\/g, "/")) };
+  }
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -596,7 +600,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -616,7 +626,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index f8718aa02..930b9c22d 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -527,6 +527,7 @@ const EDIT_LIVE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -567,6 +568,9 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (EDIT_LIVE_PATTERNS.some((re) => re.test(abs.replace(/\\/g, "/")))) {
+    return { tier: "hard", rel: abs, control: /\/bkit-outbox\//.test(abs.replace(/\\/g, "/")) };
+  }
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -576,7 +580,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -596,7 +606,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -3463,6 +3473,7 @@ const LIVE_FILE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
@@ -3473,6 +3484,44 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs that only read their file operands. */
+const CONTROL_READERS = new Set(
+  "cat tail head less more grep egrep fgrep rg ag ls wc stat file jq nl od xxd diff cmp sort uniq".split(
+    " ",
+  ),
+);
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`]/.test(word)) return null;
+  if (path.isAbsolute(word)) return word;
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** Whether `word` names a file under the guard's `bkit-outbox/manage` or `bkit-outbox/guard` folder. */
+function isControlTarget(word, cwd) {
+  const abs = controlPath(word, cwd);
+  return abs !== null && /\/bkit-outbox\//.test(abs + "/") && isLiveFileTarget(abs, path.sep);
+}
+
+/** The first control file a parsed command writes (a redirect, or any operand of a non-reader), else null. */
+function controlFileWrite(cmds, cwd) {
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, cwd)) return t;
+    }
+    const program = programName(c.words[0]);
+    if (CONTROL_READERS.has(program)) continue;
+    const args = c.words.slice(1);
+    const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+    if ((program === "sed" || program === "gsed") && !inPlace) continue;
+    const operands = program === "cp" ? args.slice(-1) : args;
+    const hit = operands.find((w) => isControlTarget(w, cwd));
+    if (hit) return hit;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3570,6 +3619,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
index 3eec1f2f3..b9e201f25 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
@@ -3,7 +3,7 @@
 // and an isolated TMPDIR for the hold-once store. The hook parts run the way a rendered hook
 // runs them (concatenated, with `fs`, `os`, `path` and `crypto` declared and Node's `require`
 // passed in).
-import { execFileSync, spawn } from "node:child_process";
+import { execFileSync, spawn, spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -12,6 +12,7 @@ import { fileURLToPath } from "node:url";
 import * as vm from "node:vm";
 import { afterEach, beforeEach, expect, it } from "vitest";
 import { localLimit } from "../../../../../vitest.timeout-budget";
+import { readTemplate } from "../../render/parts";
 
 const nodeRequire = createRequire(import.meta.url);
 const HOOKS = path.resolve(".bkit/core/hooks");
@@ -800,3 +801,130 @@ it("context › a worktree named for a Linear, Jira or issue-less FID with a liv
     });
   }
 });
+
+// --- Control files: the manage `active` marker and the retry log are the guard's own state, so
+// a shell write or an edit-tool write to them is a hard deny; reads and the hooks' own writes stay.
+
+/** Shell writes of every kind onto `target`. */
+const controlWrites = (target: string): string[] => [
+  `rm ${target}`,
+  `: > ${target}`,
+  `echo x | tee ${target}`,
+  `sed -i '' 's/a/b/' ${target}`,
+  `mv ${target} ${target}.bak`,
+  `echo x > ${target}`,
+  `cp /dev/null ${target}`,
+];
+
+/** Shell reads of `target`. */
+const controlReads = (target: string): string[] => [`cat ${target}`, `tail -n 5 ${target}`];
+
+/** Whether the Claude GateGuard hook, run from `cwd`, blocks `calls` identical Edit calls in one session. */
+function editBlocked(cwd: string, file: string, calls = 2): boolean[] {
+  const hook = path.join(base, "claude-gateguard.cjs");
+  fs.writeFileSync(hook, readTemplate(path.resolve(".bkit/core/.claude/hooks/bkit-gateguard.cjs")));
+  const session = `ctl-${process.pid}-${Math.random().toString(36).slice(2)}`;
+  const env = { ...process.env };
+  delete env.BKIT_GATEGUARD;
+  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+  const out: boolean[] = [];
+  for (let i = 0; i < calls; i += 1) {
+    const res = spawnSync("node", [hook], {
+      cwd,
+      env,
+      encoding: "utf-8",
+      input: JSON.stringify({
+        tool_name: "Edit",
+        tool_input: { file_path: file },
+        session_id: session,
+        cwd,
+      }),
+    });
+    const body = res.stdout.trim() ? JSON.parse(res.stdout.trim()) : {};
+    out.push(body.hookSpecificOutput?.permissionDecision === "deny");
+  }
+  return out;
+}
+
+it("context › a shell delete of a manage active marker is a hard deny", () => {
+  const dir = writeActiveMarker();
+  const marker = path.join(dir, "active");
+  expect(marker).toBe(path.join(common, "bkit-outbox", "manage", "1100-parent", "active"));
+  for (const cwd of [worktree, repo]) {
+    for (const command of controlWrites(marker)) {
+      expect({ cwd, command, verdict: verdictAt(cwd, command) }).toMatchObject({
+        cwd,
+        command,
+        verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+      });
+    }
+  }
+  // a glob onto the folder of markers is the same write
+  expect(verdictAt(worktree, `rm ${common}/bkit-outbox/manage/*/active`)).toMatchObject({
+    tier: "deny",
+    table: "hard",
+    id: "control-file-write",
+  });
+  // reads stay allowed
+  for (const command of controlReads(marker)) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  // the marker is untouched, and the manage marker writer still writes it from its own process
+  expect(fs.existsSync(marker)).toBe(true);
+  fs.rmSync(dir, { recursive: true, force: true });
+  expect(fs.existsSync(writeActiveMarker() + "/active")).toBe(true);
+});
+
+it("retry log › a shell truncate of retries.jsonl is a hard deny", () => {
+  const parts = loadParts();
+  refuseAndRetry(parts, worktree);
+  const before = fs.readFileSync(retriesFile(), "utf-8");
+  expect(before).not.toBe("");
+  for (const cwd of [worktree, repo]) {
+    for (const command of controlWrites(retriesFile())) {
+      expect({ cwd, command, verdict: verdictAt(cwd, command) }).toMatchObject({
+        cwd,
+        command,
+        verdict: { tier: "deny", table: "hard", id: "control-file-write" },
+      });
+    }
+  }
+  // the guard folder's other files are covered too
+  expect(verdictAt(worktree, `rm -rf ${path.dirname(retriesFile())}`)).toMatchObject({
+    tier: "deny",
+    table: "hard",
+  });
+  for (const command of controlReads(retriesFile())) {
+    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+      command,
+      tier: "deny",
+    });
+  }
+  // the hook's own append from its process still writes the file
+  refuseAndRetry(parts, worktree, "sess-2");
+  expect(fs.readFileSync(retriesFile(), "utf-8").startsWith(before)).toBe(true);
+  expect(readLines(retriesFile())).toHaveLength(2);
+});
+
+it("retry log › an edit-tool write to the manage marker or retries.jsonl is a hard deny, and a read is not", () => {
+  const marker = path.join(writeActiveMarker(), "active");
+  refuseAndRetry(loadParts(), worktree);
+  for (const file of [marker, retriesFile()]) {
+    // a hard deny holds on the identical retry
+    expect({ file, blocked: editBlocked(worktree, file) }).toEqual({
+      file,
+      blocked: [true, true],
+    });
+    expect({ file, blocked: editBlocked(repo, file) }).toEqual({ file, blocked: [true, true] });
+    // a read is not denied
+    for (const command of controlReads(file)) {
+      expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
+        command,
+        tier: "deny",
+      });
+    }
+  }
+});
diff --git a/.bkit/core/engine/install/local-asks.test.ts b/.bkit/core/engine/install/local-asks.test.ts
index b1a5c429d..7b77f26ca 100644
--- a/.bkit/core/engine/install/local-asks.test.ts
+++ b/.bkit/core/engine/install/local-asks.test.ts
@@ -224,4 +224,37 @@ describe("migrateLocalAsks", () => {
     expect(moved).toContain("Bash(supabase db push:*)");
     expect(JSON.stringify(result.kept)).toContain("WebFetch(domain:example.org)");
   });
+
+  it("migrateLocalAsks › moves a git or curl ask the tiers do not decide", () => {
+    put(
+      CLAUDE_LOCAL,
+      JSON.stringify(
+        {
+          permissions: {
+            ask: [
+              "Bash(git push origin production:*)",
+              "Bash(curl -X POST https://deploy.example.com:*)",
+              "Bash(git reset:*)",
+              "Bash(git stash drop:*)",
+            ],
+          },
+        },
+        null,
+        2,
+      ) + "\n",
+    );
+    put("package.json", JSON.stringify({ name: "scratch", version: "1.0.0" }, null, 2) + "\n");
+    const result = migrateLocalAsks(root, { dryRun: false });
+    const action = (entry: string): string | undefined =>
+      result.moved.find((m) => m.entry === entry)?.action;
+    expect(action("Bash(git push origin production:*)")).toBe("moved");
+    expect(action("Bash(curl -X POST https://deploy.example.com:*)")).toBe("moved");
+    expect(action("Bash(git reset:*)")).toBe("dropped");
+    expect(action("Bash(git stash drop:*)")).toBe("dropped");
+    const moved = production();
+    expect(moved).toContain("git push origin production");
+    expect(moved).toContain("curl -X POST https://deploy.example.com");
+    expect(moved).not.toContain("git reset");
+    expect(claudeAsks()).toEqual([]);
+  });
 });
diff --git a/.bkit/core/engine/install/local-asks.ts b/.bkit/core/engine/install/local-asks.ts
index 24c65def6..a61e193a7 100644
--- a/.bkit/core/engine/install/local-asks.ts
+++ b/.bkit/core/engine/install/local-asks.ts
@@ -35,7 +35,40 @@ const CLAUDE_LOCAL = ".claude/settings.local.json";
 const CODEX_RULES_DIR = ".codex/rules";
 const OPENCODE_LOCAL = "opencode.json";
 
-const COVERED_FIRST_WORDS = new Set(["git", "sudo", "doas", "curl", "wget"]);
+const COVERED_FIRST_WORDS = new Set(["sudo", "doas"]);
+
+/** Git subcommands whose `lost-work` rows in the tier table hard-deny work that would be lost. */
+const LOST_WORK_GIT_SUBS = new Set([
+  "reset",
+  "clean",
+  "checkout",
+  "switch",
+  "restore",
+  "stash",
+  "worktree",
+  "branch",
+]);
+
+/** True when a hard, lost-work or production tier decides this `git` prefix. */
+function gitCovered(prefix: string): boolean {
+  const words = prefix.split(/\s+/);
+  let i = 1;
+  while (words[i] === "-C" || words[i] === "-c") i += 2;
+  const sub = words[i] ?? "";
+  if (LOST_WORK_GIT_SUBS.has(sub)) return true;
+  if (/(^|\s)(--no-verify|-n)(\s|$)/.test(prefix) && (sub === "commit" || sub === "push"))
+    return true;
+  if (sub !== "push") return false;
+  const forced = words.some(
+    (w) => w === "--force" || w.startsWith("--force-") || /^-[a-z]*f/.test(w),
+  );
+  const refs = words.slice(i + 1).filter((w) => !w.startsWith("-"));
+  const names = refs.length > 1 ? refs.slice(1) : [];
+  return (
+    forced ||
+    names.some((n) => /^(main|master)$/.test(n.replace(/^.*:/, "")) || /^(refs\/)?tags\//.test(n))
+  );
+}
 const COVERED_PREFIXES = [
   /^gh (repo delete|pr close|pr merge|release delete)\b/,
   /^brew install\b/,
@@ -46,6 +79,7 @@ const COVERED_PREFIXES = [
 /** True when the shipped guard tiers already decide a command with this prefix. */
 function covered(prefix: string): boolean {
   const first = prefix.split(/\s+/)[0] ?? "";
+  if (first === "git") return gitCovered(prefix);
   return COVERED_FIRST_WORDS.has(first) || COVERED_PREFIXES.some((re) => re.test(prefix));
 }
 
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 43e35cd22..aa3229424 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -385,6 +385,7 @@ const EDIT_LIVE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -425,6 +426,9 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (EDIT_LIVE_PATTERNS.some((re) => re.test(abs.replace(/\\/g, "/")))) {
+    return { tier: "hard", rel: abs, control: /\/bkit-outbox\//.test(abs.replace(/\\/g, "/")) };
+  }
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -434,7 +438,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -454,7 +464,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 3cb2b7aba..fc9bbfb75 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -1056,6 +1056,7 @@ const LIVE_FILE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
@@ -1066,6 +1067,44 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs that only read their file operands. */
+const CONTROL_READERS = new Set(
+  "cat tail head less more grep egrep fgrep rg ag ls wc stat file jq nl od xxd diff cmp sort uniq".split(
+    " ",
+  ),
+);
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`]/.test(word)) return null;
+  if (path.isAbsolute(word)) return word;
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** Whether `word` names a file under the guard's `bkit-outbox/manage` or `bkit-outbox/guard` folder. */
+function isControlTarget(word, cwd) {
+  const abs = controlPath(word, cwd);
+  return abs !== null && /\/bkit-outbox\//.test(abs + "/") && isLiveFileTarget(abs, path.sep);
+}
+
+/** The first control file a parsed command writes (a redirect, or any operand of a non-reader), else null. */
+function controlFileWrite(cmds, cwd) {
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, cwd)) return t;
+    }
+    const program = programName(c.words[0]);
+    if (CONTROL_READERS.has(program)) continue;
+    const args = c.words.slice(1);
+    const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+    if ((program === "sed" || program === "gsed") && !inPlace) continue;
+    const operands = program === "cp" ? args.slice(-1) : args;
+    const hit = operands.find((w) => isControlTarget(w, cwd));
+    if (hit) return hit;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -1163,6 +1202,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 044b0f82e..9d2bd0633 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9444,6 +9444,18 @@ Advisory: proceed once satisfied.
 Repeating the call does not run it.
 ```
 
+### gateguard-edit-control-file
+
+- hook: GateGuard
+- fires: Edit-tool call to a file under the git common dir's `bkit-outbox/manage/` or `bkit-outbox/guard/`; denied every call
+- hosts: All five
+- source: `.bkit/core/hooks/gateguard-engine.js` `editTierAdvice`
+
+```text
+[bkit GateGuard] `${rel}` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.
+The hooks and `bkit` commands write it. Repeating the call does not run it.
+```
+
 ### gateguard-edit-tier-once
 
 - hook: GateGuard
@@ -9732,6 +9744,17 @@ NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`
 NEVER write a live hook or permission file through the shell. Ask the user to change it.
 ```
 
+### guardrails-control-file-write
+
+- hook: Guardrails
+- fires: A shell write to a file under the git common dir's `bkit-outbox/manage/` or `bkit-outbox/guard/`, as the fix text of a deny
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
+
+```text
+NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.
+```
+
 ### guardrails-analysis-limit
 
 - hook: Guardrails
diff --git a/.bkit/version b/.bkit/version
index aec5f44ee..b3490ee57 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -214,15 +214,15 @@
     ".bkit/workflows.md": "939eaa38a2c54f395770bd3bbca6222679e1b50d481d8c1baeb3d0a7c5c75808",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "5634b5bac05f7dc505879b452c407dd1227b01ac5748b3d83e837cf964ad144c",
-    ".claude/hooks/bkit-guardrails.cjs": "a1e96afc1ae06b4b6f679f411667ade24c78c2902758329091c61d7b32728a88",
+    ".claude/hooks/bkit-gateguard.cjs": "e9675403e01d48eb0e282de790da4e957f0c0012a3a09cbf6b3049e6f95d2c9f",
+    ".claude/hooks/bkit-guardrails.cjs": "ce95dc26f01699977054eaba966884d01fc78670591ee0ebb3b64699e639bf17",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
-    ".codex/hooks/bkit-gateguard.cjs": "93358dee1ebf66f1f5decc161c8431778b55650572b96145ae283ff0492ca0f2",
-    ".codex/hooks/bkit-guardrails.cjs": "7b68b02896307bbbcef266cb1deb6adc2d8adb9ce63f77659522941029af33c0",
-    ".cursor/hooks/bkit-gateguard.cjs": "e0f11e59f5c67e24cb1ce4c03724e6a9bc823989842e5d4d3ed2711c9aa7236f",
-    ".cursor/hooks/bkit-guardrails.cjs": "5f458517cf2ef9bc04abfd258a888c52f89df45c9dad9c74b6f13acbf814d3af",
+    ".codex/hooks/bkit-gateguard.cjs": "d75d8fb5bac475579a7380b54388d4127264fd5efe40f2ed71b0961ef41a9a23",
+    ".codex/hooks/bkit-guardrails.cjs": "5e5daf1fb47901a92a2195a3f188e287c5ca1fc40e4bce52befec49ff9276c1e",
+    ".cursor/hooks/bkit-gateguard.cjs": "faaf1a6b4b1f9fda02dde4ae3d6009b11a5d14f612b17c5720a077b1bbeaed07",
+    ".cursor/hooks/bkit-guardrails.cjs": "94f41b707f19d12ed959810c7ab6d716d0f2fab9d4c010373fa89d5f991db555",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
-    ".opencode/plugin/bkit-gateguard.js": "3d8719999516f0fb0ad0187bcc6c0cb1bf25b2d19b8030d1fd12ec444ff1e529",
+    ".opencode/plugin/bkit-gateguard.js": "7f82c7736c624227c719c6dffafbe2671e9b44c5e0183fbfc7fd3c99475fc0a2",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
     ".claude/hooks/bkit-readguard.cjs": "badd413e5bae391018c685d364b759e615d8f2af59943ab031fffbffb4fc7e2a",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "60e653a12e52dfe51bceb954b9ded6ec8bbc9356fefa2340094cc2bee1ac01c8",
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
-    ".opencode/plugin/bkit-guardrails.js": "b5c80b0121f013cb8b43d206ae60efcd6de65a824c1154bddda640905369fda7"
+    ".opencode/plugin/bkit-guardrails.js": "8a6b7b86dac1e64e2cd96f878994d3f1ad8ffb373cf42bbaaa3e02b3bbaaba6b"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 87e45f657..5228830ac 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -535,6 +535,7 @@ const EDIT_LIVE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -575,6 +576,9 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (EDIT_LIVE_PATTERNS.some((re) => re.test(abs.replace(/\\/g, "/")))) {
+    return { tier: "hard", rel: abs, control: /\/bkit-outbox\//.test(abs.replace(/\\/g, "/")) };
+  }
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -584,7 +588,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -604,7 +614,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 56e11ae28..1474d7067 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -528,6 +528,7 @@ const EDIT_LIVE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -568,6 +569,9 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (EDIT_LIVE_PATTERNS.some((re) => re.test(abs.replace(/\\/g, "/")))) {
+    return { tier: "hard", rel: abs, control: /\/bkit-outbox\//.test(abs.replace(/\\/g, "/")) };
+  }
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -577,7 +581,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -597,7 +607,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -3464,6 +3474,7 @@ const LIVE_FILE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
@@ -3474,6 +3485,44 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs that only read their file operands. */
+const CONTROL_READERS = new Set(
+  "cat tail head less more grep egrep fgrep rg ag ls wc stat file jq nl od xxd diff cmp sort uniq".split(
+    " ",
+  ),
+);
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`]/.test(word)) return null;
+  if (path.isAbsolute(word)) return word;
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** Whether `word` names a file under the guard's `bkit-outbox/manage` or `bkit-outbox/guard` folder. */
+function isControlTarget(word, cwd) {
+  const abs = controlPath(word, cwd);
+  return abs !== null && /\/bkit-outbox\//.test(abs + "/") && isLiveFileTarget(abs, path.sep);
+}
+
+/** The first control file a parsed command writes (a redirect, or any operand of a non-reader), else null. */
+function controlFileWrite(cmds, cwd) {
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, cwd)) return t;
+    }
+    const program = programName(c.words[0]);
+    if (CONTROL_READERS.has(program)) continue;
+    const args = c.words.slice(1);
+    const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+    if ((program === "sed" || program === "gsed") && !inPlace) continue;
+    const operands = program === "cp" ? args.slice(-1) : args;
+    const hit = operands.find((w) => isControlTarget(w, cwd));
+    if (hit) return hit;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3571,6 +3620,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 28e066e53..d952a9fe6 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -549,6 +549,7 @@ const EDIT_LIVE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -589,6 +590,9 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (EDIT_LIVE_PATTERNS.some((re) => re.test(abs.replace(/\\/g, "/")))) {
+    return { tier: "hard", rel: abs, control: /\/bkit-outbox\//.test(abs.replace(/\\/g, "/")) };
+  }
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -598,7 +602,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -618,7 +628,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index b09dfbb0a..929a7c2c7 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -526,6 +526,7 @@ const EDIT_LIVE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -566,6 +567,9 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (EDIT_LIVE_PATTERNS.some((re) => re.test(abs.replace(/\\/g, "/")))) {
+    return { tier: "hard", rel: abs, control: /\/bkit-outbox\//.test(abs.replace(/\\/g, "/")) };
+  }
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -575,7 +579,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -595,7 +605,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -3462,6 +3472,7 @@ const LIVE_FILE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
@@ -3472,6 +3483,44 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs that only read their file operands. */
+const CONTROL_READERS = new Set(
+  "cat tail head less more grep egrep fgrep rg ag ls wc stat file jq nl od xxd diff cmp sort uniq".split(
+    " ",
+  ),
+);
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`]/.test(word)) return null;
+  if (path.isAbsolute(word)) return word;
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** Whether `word` names a file under the guard's `bkit-outbox/manage` or `bkit-outbox/guard` folder. */
+function isControlTarget(word, cwd) {
+  const abs = controlPath(word, cwd);
+  return abs !== null && /\/bkit-outbox\//.test(abs + "/") && isLiveFileTarget(abs, path.sep);
+}
+
+/** The first control file a parsed command writes (a redirect, or any operand of a non-reader), else null. */
+function controlFileWrite(cmds, cwd) {
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, cwd)) return t;
+    }
+    const program = programName(c.words[0]);
+    if (CONTROL_READERS.has(program)) continue;
+    const args = c.words.slice(1);
+    const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+    if ((program === "sed" || program === "gsed") && !inPlace) continue;
+    const operands = program === "cp" ? args.slice(-1) : args;
+    const hit = operands.find((w) => isControlTarget(w, cwd));
+    if (hit) return hit;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3569,6 +3618,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index c5ca46a28..2c9b38696 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -537,6 +537,7 @@ const EDIT_LIVE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -577,6 +578,9 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (EDIT_LIVE_PATTERNS.some((re) => re.test(abs.replace(/\\/g, "/")))) {
+    return { tier: "hard", rel: abs, control: /\/bkit-outbox\//.test(abs.replace(/\\/g, "/")) };
+  }
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -586,7 +590,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -606,7 +616,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 68afde26b..aa6b56ac2 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -516,6 +516,7 @@ const EDIT_LIVE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -556,6 +557,9 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (EDIT_LIVE_PATTERNS.some((re) => re.test(abs.replace(/\\/g, "/")))) {
+    return { tier: "hard", rel: abs, control: /\/bkit-outbox\//.test(abs.replace(/\\/g, "/")) };
+  }
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -565,7 +569,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -585,7 +595,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
@@ -3452,6 +3462,7 @@ const LIVE_FILE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
@@ -3462,6 +3473,44 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs that only read their file operands. */
+const CONTROL_READERS = new Set(
+  "cat tail head less more grep egrep fgrep rg ag ls wc stat file jq nl od xxd diff cmp sort uniq".split(
+    " ",
+  ),
+);
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`]/.test(word)) return null;
+  if (path.isAbsolute(word)) return word;
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** Whether `word` names a file under the guard's `bkit-outbox/manage` or `bkit-outbox/guard` folder. */
+function isControlTarget(word, cwd) {
+  const abs = controlPath(word, cwd);
+  return abs !== null && /\/bkit-outbox\//.test(abs + "/") && isLiveFileTarget(abs, path.sep);
+}
+
+/** The first control file a parsed command writes (a redirect, or any operand of a non-reader), else null. */
+function controlFileWrite(cmds, cwd) {
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, cwd)) return t;
+    }
+    const program = programName(c.words[0]);
+    if (CONTROL_READERS.has(program)) continue;
+    const args = c.words.slice(1);
+    const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+    if ((program === "sed" || program === "gsed") && !inPlace) continue;
+    const operands = program === "cp" ? args.slice(-1) : args;
+    const hit = operands.find((w) => isControlTarget(w, cwd));
+    if (hit) return hit;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3559,6 +3608,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index fed7c5ae8..d785aa4de 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -546,6 +546,7 @@ const EDIT_LIVE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -586,6 +587,9 @@ function editTier(filePath, cwd) {
   const abs = editRealPath(path.resolve(base, filePath));
   const rel = path.relative(editRealPath(root), abs).replace(/\\/g, "/");
   if (rel === "") return null;
+  if (EDIT_LIVE_PATTERNS.some((re) => re.test(abs.replace(/\\/g, "/")))) {
+    return { tier: "hard", rel: abs, control: /\/bkit-outbox\//.test(abs.replace(/\\/g, "/")) };
+  }
   if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel)) {
     return { tier: "refuse-once", rel: abs };
   }
@@ -595,7 +599,13 @@ function editTier(filePath, cwd) {
   return EDIT_ONCE_PATTERN.test(rel) ? { tier: "refuse-once", rel } : null;
 }
 
-function editTierAdvice(tier, rel) {
+function editTierAdvice(tier, rel, control) {
+  if (tier === "hard" && control) {
+    return (
+      `[bkit GateGuard] \`${rel}\` is a guard control file (a bkit-manage marker or the retry log), so an edit tool call never changes it.\n` +
+      `The hooks and \`bkit\` commands write it. Repeating the call does not run it.`
+    );
+  }
   if (tier === "hard") {
     return (
       `[bkit GateGuard] \`${rel}\` is a live hook, permission or ledger file, so an edit tool call never changes it.\n` +
@@ -615,7 +625,7 @@ function editTierAdvice(tier, rel) {
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
   const found = editTier(filePath, cwd);
   if (!found) return null;
-  const text = editTierAdvice(found.tier, found.rel);
+  const text = editTierAdvice(found.tier, found.rel, found.control);
   if (found.tier === "hard") return { reason: text };
   if (process.env.BKIT_GATEGUARD === "off") return null;
   const sid = dedupKey(sessionId, agentId);
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 157d8e849..cbf20aeaf 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -2963,6 +2963,7 @@ const LIVE_FILE_PATTERNS = [
   /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
   /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
+  /^(?:.*\/)?\.git\/bkit-outbox\/(?:manage|guard)(?:\/.*)?$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
@@ -2973,6 +2974,44 @@ function isLiveFileTarget(target, root) {
   return LIVE_FILE_PATTERNS.some((re) => re.test(rel));
 }
 
+/** Programs that only read their file operands. */
+const CONTROL_READERS = new Set(
+  "cat tail head less more grep egrep fgrep rg ag ls wc stat file jq nl od xxd diff cmp sort uniq".split(
+    " ",
+  ),
+);
+
+/** `word` as an absolute path when it is a literal path, else null. */
+function controlPath(word, cwd) {
+  if (typeof word !== "string" || word === "" || /[$`]/.test(word)) return null;
+  if (path.isAbsolute(word)) return word;
+  return cwd ? path.resolve(cwd, word) : null;
+}
+
+/** Whether `word` names a file under the guard's `bkit-outbox/manage` or `bkit-outbox/guard` folder. */
+function isControlTarget(word, cwd) {
+  const abs = controlPath(word, cwd);
+  return abs !== null && /\/bkit-outbox\//.test(abs + "/") && isLiveFileTarget(abs, path.sep);
+}
+
+/** The first control file a parsed command writes (a redirect, or any operand of a non-reader), else null. */
+function controlFileWrite(cmds, cwd) {
+  for (const c of cmds) {
+    for (const t of c.redirects) {
+      if (!t.startsWith("&") && isControlTarget(t, cwd)) return t;
+    }
+    const program = programName(c.words[0]);
+    if (CONTROL_READERS.has(program)) continue;
+    const args = c.words.slice(1);
+    const inPlace = args.some((a) => /^-[a-zA-Z]*i/.test(a) || a === "--in-place");
+    if ((program === "sed" || program === "gsed") && !inPlace) continue;
+    const operands = program === "cp" ? args.slice(-1) : args;
+    const hit = operands.find((w) => isControlTarget(w, cwd));
+    if (hit) return hit;
+  }
+  return null;
+}
+
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
@@ -3070,6 +3109,14 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
     });
   }
+  const control = controlFileWrite(cmds, ctx && ctx.cwd);
+  if (control) {
+    return hardVerdict({
+      id: "control-file-write",
+      what: `a shell write to ${control}, a guard control file`,
+      fix: "NEVER write the guard's manage or retry-log files through the shell. The hooks and bkit commands write them.",
+    });
+  }
   if (st.limit === "depth" || st.limit === "command-size") {
     return hardVerdict({
       id: "analysis-limit",
diff --git a/dist/install/local-asks.js b/dist/install/local-asks.js
index 236bfaa4d..6fb9895cb 100644
--- a/dist/install/local-asks.js
+++ b/dist/install/local-asks.js
@@ -11,7 +11,37 @@ import { parseJson } from "../shared/json.js";
 const CLAUDE_LOCAL = ".claude/settings.local.json";
 const CODEX_RULES_DIR = ".codex/rules";
 const OPENCODE_LOCAL = "opencode.json";
-const COVERED_FIRST_WORDS = new Set(["git", "sudo", "doas", "curl", "wget"]);
+const COVERED_FIRST_WORDS = new Set(["sudo", "doas"]);
+/** Git subcommands whose `lost-work` rows in the tier table hard-deny work that would be lost. */
+const LOST_WORK_GIT_SUBS = new Set([
+    "reset",
+    "clean",
+    "checkout",
+    "switch",
+    "restore",
+    "stash",
+    "worktree",
+    "branch",
+]);
+/** True when a hard, lost-work or production tier decides this `git` prefix. */
+function gitCovered(prefix) {
+    const words = prefix.split(/\s+/);
+    let i = 1;
+    while (words[i] === "-C" || words[i] === "-c")
+        i += 2;
+    const sub = words[i] ?? "";
+    if (LOST_WORK_GIT_SUBS.has(sub))
+        return true;
+    if (/(^|\s)(--no-verify|-n)(\s|$)/.test(prefix) && (sub === "commit" || sub === "push"))
+        return true;
+    if (sub !== "push")
+        return false;
+    const forced = words.some((w) => w === "--force" || w.startsWith("--force-") || /^-[a-z]*f/.test(w));
+    const refs = words.slice(i + 1).filter((w) => !w.startsWith("-"));
+    const names = refs.length > 1 ? refs.slice(1) : [];
+    return (forced ||
+        names.some((n) => /^(main|master)$/.test(n.replace(/^.*:/, "")) || /^(refs\/)?tags\//.test(n)));
+}
 const COVERED_PREFIXES = [
     /^gh (repo delete|pr close|pr merge|release delete)\b/,
     /^brew install\b/,
@@ -21,6 +51,8 @@ const COVERED_PREFIXES = [
 /** True when the shipped guard tiers already decide a command with this prefix. */
 function covered(prefix) {
     const first = prefix.split(/\s+/)[0] ?? "";
+    if (first === "git")
+        return gitCovered(prefix);
     return COVERED_FIRST_WORDS.has(first) || COVERED_PREFIXES.some((re) => re.test(prefix));
 }
 /** The plain command prefix a Claude `Bash(...)` row or OpenCode bash key names, else null. */
diff --git a/docs/security.md b/docs/security.md
index f78a2d000..87e856335 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -273,6 +273,7 @@ The shell hooks read a command, an inline script, a patch or a directly named sc
 - **No source in output or state.** Output carries safe reason codes, counts and display paths only: no command, inline source or environment value. GateGuard state in `os.tmpdir()/bkit-gateguard-<uid>` holds normalized edited paths.
 - **Advisory, fail-open.** An analysis failure never blocks the command and never downgrades a stronger deny, ask, secret or fetch decision.
 - **Hard denies on found targets.** A found write target that is a ledger (`ledger-write`) or a live hook or permission file such as `.claude/settings.json` or `.codex/hooks.json` (`live-file-write`) is a hard deny on all five hosts, the same targets the Edit tool refuses.
+- **Hard deny on guard control files.** A shell write (a delete, truncate, redirect, `tee`, `sed -i`, `mv` or `cp` onto it) or an Edit-tool write to any file under `<git-common>/bkit-outbox/manage/` or `<git-common>/bkit-outbox/guard/` is a hard deny (`control-file-write`) on all five hosts and in the OpenCode plugin. Reads stay allowed; the hooks and `bkit` commands write these folders from their own process.
 - **Known limit.** The state folder is not yet created owner-only (`0o700`) and checked before use, so on a shared `/tmp` another local user can plant a symlink there. `docs/deferrals.jsonl` records the limit.
 
 ## CI Auto-Route Trust (bkit-cloud)
