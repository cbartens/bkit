diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 38a2ac8d5..fce6d57f9 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -124,6 +124,12 @@ function composeAdvice(v, host, budget, call = {}) {
           selected: [],
         };
       }
+      if (v.id === "analysis-deadline") {
+        return {
+          text: `bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nRepeating it is refused again while its analysis hits the deadline: split it into shorter commands.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       if (v.kind !== "fetch") {
         return {
           text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
@@ -538,9 +544,9 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
 const EDIT_LIVE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -1362,9 +1368,12 @@ function logRetry(entry, guard) {
  * Refuses a command once, then runs its identical retry and logs it. Returns
  * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
  * retry `allow` true, with a note in `reason` when the log write failed. An unusable
- * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ * hold-once store lets the call run and logs it with `hold: "store-error"`. A command whose
+ * analysis hit the deadline (`entry.rule` `analysis-deadline`) is refused on every call, because
+ * its retry may hit the deadline again and run text the guard never read.
  */
 function holdOrRetry(hook, key, signature, text, entry, guard) {
+  if (entry && entry.rule === "analysis-deadline") return { allow: false, reason: text };
   const held = adviseOnceDelivery(hook, key, signature, text);
   if (held.delivered) return { allow: false, reason: held.decision.reason };
   const hold = held.retried ? "retried" : "store-error";
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index f65a030da..f8718aa02 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -104,6 +104,12 @@ function composeAdvice(v, host, budget, call = {}) {
           selected: [],
         };
       }
+      if (v.id === "analysis-deadline") {
+        return {
+          text: `bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nRepeating it is refused again while its analysis hits the deadline: split it into shorter commands.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       if (v.kind !== "fetch") {
         return {
           text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
@@ -518,9 +524,9 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
 const EDIT_LIVE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -1630,7 +1636,7 @@ const SOURCE_EXT_RE =
 
 /** Agent-read locations an edit reaches even without a source extension. */
 const EVIDENCE_AGENT_READ_RE =
-  /(?:^|\/)(?:\.agents|\.bkit)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
+  /(?:^|\/)(?:\.agents|\.bkit|\.codex\/rules)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
 
 function isQuietLiteral(literal) {
   return (
@@ -3454,9 +3460,9 @@ function isLedgerTarget(target, root) {
 const LIVE_FILE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
@@ -4427,9 +4433,12 @@ function logRetry(entry, guard) {
  * Refuses a command once, then runs its identical retry and logs it. Returns
  * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
  * retry `allow` true, with a note in `reason` when the log write failed. An unusable
- * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ * hold-once store lets the call run and logs it with `hold: "store-error"`. A command whose
+ * analysis hit the deadline (`entry.rule` `analysis-deadline`) is refused on every call, because
+ * its retry may hit the deadline again and run text the guard never read.
  */
 function holdOrRetry(hook, key, signature, text, entry, guard) {
+  if (entry && entry.rule === "analysis-deadline") return { allow: false, reason: text };
   const held = adviseOnceDelivery(hook, key, signature, text);
   if (held.delivered) return { allow: false, reason: held.decision.reason };
   const hold = held.retried ? "retried" : "store-error";
diff --git a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
index bc2312fd5..525ef0a0a 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
@@ -1452,6 +1452,8 @@ describe("gateguard parity — rendered shell advice", () => {
 const EDIT_TIER_FILES = [
   ".claude/settings.json",
   ".claude/hooks/bkit-guardrails.cjs",
+  ".agents/plugins/bkit/hooks.json",
+  ".codex/rules/local.rules",
   ".bkit/shared/.claude/settings.json",
   ".bkit/templates/.claude/settings.json",
   ".bkit/core/.claude/hooks/bkit-guardrails.cjs",
@@ -1527,6 +1529,22 @@ it("edit tiers › a live hook or permission file edit is a hard deny on all fiv
   });
 });
 
+it("edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny", async () => {
+  await inEditTierRepo(async () => {
+    for (const host of HOSTS) {
+      for (const file of [".agents/plugins/bkit/hooks.json", ".codex/rules/local.rules"]) {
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
 it("edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file", async () => {
   await inEditTierRepo(async () => {
     for (const host of HOSTS) {
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index 6de0eb3f0..ce2a2c807 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -657,6 +657,60 @@ it("refuse once — Antigravity refuses, then runs the identical retry", () => {
   expect(observeRefuseOnce("antigravity")).toEqual(REFUSED_THEN_RETRIED);
 });
 
+/** The Claude hook's decision for one Bash command, run with a CPU clock that jumps 300 ms on every read. */
+function claudeDecisionWithJumpingClock(
+  preload: string,
+  repo: string,
+  state: string,
+  session: string,
+  command: string,
+): string {
+  const res = spawnSync("node", ["--require", preload, CLAUDE], {
+    cwd: repo,
+    env: { ...process.env, TMPDIR: state, TMP: state, TEMP: state },
+    input: JSON.stringify({
+      hook_event_name: "PreToolUse",
+      tool_name: "Bash",
+      tool_input: { command },
+      cwd: repo,
+      session_id: session,
+    }),
+    encoding: "utf-8",
+    timeout: 20_000,
+  });
+  const found = /"permissionDecision"\s*:\s*"(\w+)"/.exec(res.stdout);
+  return found?.[1] ?? "allow";
+}
+
+it("refuse once — Claude Code refuses a retry whose analysis hits the deadline again", () => {
+  // A preload that makes the CPU clock jump 300 ms on every read, so the 200 ms deadline is past at once.
+  const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-deadline-state-"));
+  try {
+    const preload = path.join(state, "cpu-jump.cjs");
+    fs.writeFileSync(
+      preload,
+      [
+        "let micros = 0;",
+        "process.cpuUsage = () => {",
+        "  micros += 300000;",
+        "  return { user: micros, system: 0 };",
+        "};",
+        "",
+      ].join("\n"),
+    );
+    const repo = makeRepo();
+    runs += 1;
+    const session = `gr-parity-deadline-${process.pid}-${runs}`;
+    const command = `${"echo step; ".repeat(40)}echo done`;
+    const decisions = [1, 2, 3].map(() =>
+      claudeDecisionWithJumpingClock(preload, repo, state, session, command),
+    );
+    expect(decisions).toEqual(["deny", "deny", "deny"]);
+  } finally {
+    fs.rmSync(state, { recursive: true, force: true });
+  }
+});
+
 type Verdict = "deny" | "ask" | "allow";
 type Hosts = {
   claude: Verdict;
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index cf7019f39..ab2ae5afc 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -780,6 +780,32 @@ it("edit tiers › a shell write to a live hook or permission file is a hard den
   expect(plain?.tier).not.toBe("deny");
 });
 
+const LIVE_FILE_WRITES_MORE = [
+  "echo {} > .claude/settings.json",
+  "jq '.permissions.deny = []' .claude/settings.json > .claude/settings.json",
+  "echo {} > .agents/plugins/bkit/hooks.json",
+  "printf x > .codex/rules/local.rules",
+];
+
+it("chained forms › a shell write into a live hook or permission file is a hard deny", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  for (const host of ALL_HOSTS) {
+    for (const command of LIVE_FILE_WRITES_MORE) {
+      const verdict = classifyShell(command, host, guardedCtx(tmp));
+      expect({ host, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
+        host,
+        command,
+        tier: "deny",
+        table: "hard",
+      });
+    }
+  }
+  // a write into an ordinary file is not a hard deny
+  expect(classifyShell("echo {} > notes.txt", "claude", guardedCtx(tmp))?.tier).not.toBe("deny");
+});
+
 it("edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical", () => {
   const listOf = (file: string, name: string): string => {
     const source = fs.readFileSync(path.join(HOOKS, file), "utf-8");
diff --git a/.bkit/core/engine/commands/install/upgrade.ts b/.bkit/core/engine/commands/install/upgrade.ts
index cac1aca80..587bc3d5b 100644
--- a/.bkit/core/engine/commands/install/upgrade.ts
+++ b/.bkit/core/engine/commands/install/upgrade.ts
@@ -813,6 +813,11 @@ export async function runUpgradeCommand(upgradeFlags: UpgradeFlags): Promise<voi
       `${LOG_PREFIX}${askTag} upgrade: ${k.file}: ${k.entry} kept (bkit cannot place it; review it by hand)`,
     );
   }
+  if (localAsks.failure) {
+    console.error(
+      `${LOG_PREFIX} upgrade: could not write ${localAsks.failure.file} (${localAsks.failure.error}); the ask rows listed as kept stay in their files, so fix the file and run bkit upgrade again`,
+    );
+  }
 
   // Refresh the consumer's `.bkit/templates/` copies and name what changed, plus any
   // change to the embedded tracker guide template in `.bkit/trackers.md` before
diff --git a/.bkit/core/engine/commands/workflow/guard.integration.test.ts b/.bkit/core/engine/commands/workflow/guard.integration.test.ts
index d8866547e..539476824 100644
--- a/.bkit/core/engine/commands/workflow/guard.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/guard.integration.test.ts
@@ -161,6 +161,18 @@ describe("bkit guard retries", () => {
     expect(latestCount(f, "git-reset")).toBe(2);
   });
 
+  it("bkit guard retries › a retry before --since is counted by a later run with an earlier --since", async () => {
+    const f = fixture();
+    retry(f, "2026-11-20T10:00:00.000Z", "git-stash-push", "git stash push -m earlier");
+    retry(f, "2026-12-02T10:00:00.000Z", "git-stash-push", "git stash push -m later");
+    const first = await guard(f.main, "retries", `--since=${SINCE}`);
+    expect(first.code).toBe(0);
+    expect(latestCount(f, "git-stash-push")).toBe(1);
+    const second = await guard(f.main, "retries", "--since=2026-11-01T00:00:00.000Z");
+    expect(second.code).toBe(0);
+    expect(latestCount(f, "git-stash-push")).toBe(2);
+  });
+
   it("bkit guard retries › a bad --since exits 2 and rolls nothing up", async () => {
     const f = fixture();
     retry(f, "2026-12-02T10:00:00.000Z", "git-stash-push", "git stash push -m one");
diff --git a/.bkit/core/engine/commands/workflow/guard.ts b/.bkit/core/engine/commands/workflow/guard.ts
index 1c5405f59..47dcbcfcc 100644
--- a/.bkit/core/engine/commands/workflow/guard.ts
+++ b/.bkit/core/engine/commands/workflow/guard.ts
@@ -55,12 +55,25 @@ function readRetries(file: string): RetryLine[] {
   return rows;
 }
 
-function readCursor(file: string): number {
-  if (!fs.existsSync(file)) return 0;
+/** The counted lines: every index below `lines`, and each index in `extra` (all at or above it). */
+interface Cursor {
+  lines: number;
+  extra: number[];
+}
+
+const isIndex = (n: unknown): n is number => typeof n === "number" && Number.isInteger(n) && n >= 0;
+
+function readCursor(file: string): Cursor {
+  const none: Cursor = { lines: 0, extra: [] };
+  if (!fs.existsSync(file)) return none;
   const read = readJsonFile(file);
-  if (!read.ok || typeof read.value !== "object" || read.value === null) return 0;
-  const lines = (read.value as { lines?: unknown }).lines;
-  return typeof lines === "number" && Number.isInteger(lines) && lines >= 0 ? lines : 0;
+  if (!read.ok || typeof read.value !== "object" || read.value === null) return none;
+  const { lines, extra } = read.value as { lines?: unknown; extra?: unknown };
+  if (!isIndex(lines)) return none;
+  return {
+    lines,
+    extra: Array.isArray(extra) ? extra.filter((n): n is number => isIndex(n) && n >= lines) : [],
+  };
 }
 
 const ruleKey = (rule: string) =>
@@ -88,7 +101,9 @@ function frictionFor(bookRoot: string, rule: string): Record<string, unknown> {
 
 /**
  * List the retries at or after `sinceMs` and count each retry line once into friction. The
- * cursor in `rollup.json` is the number of lines already counted; it moves only after the
+ * cursor in `rollup.json` is `lines` (every line below it counted) plus `extra` (counted lines
+ * above a line `sinceMs` left out); it moves past lines counted and lines whose `at` does not
+ * parse (they can never be counted), and only after the
  * friction rows landed, under the lock on `rollup.json`.
  */
 export function rollupGuardRetries(cwd: string, sinceMs: number): GuardRollup {
@@ -104,19 +119,35 @@ export function rollupGuardRetries(cwd: string, sinceMs: number): GuardRollup {
     const all = readRetries(retriesFile);
     const since = all.filter((r) => Date.parse(r.at) >= sinceMs);
     const cursor = readCursor(rollupFile);
+    const done = new Set(cursor.extra);
     const counted: Record<string, number> = {};
-    for (const r of all.slice(cursor)) {
-      if (Date.parse(r.at) >= sinceMs) counted[r.rule] = (counted[r.rule] ?? 0) + 1;
+    const fresh: number[] = [];
+    for (let i = cursor.lines; i < all.length; i += 1) {
+      if (done.has(i)) continue;
+      const at = Date.parse(all[i]!.at);
+      if (Number.isNaN(at)) {
+        fresh.push(i);
+        continue;
+      }
+      if (!(at >= sinceMs)) continue;
+      counted[all[i]!.rule] = (counted[all[i]!.rule] ?? 0) + 1;
+      fresh.push(i);
     }
     for (const [rule, amount] of Object.entries(counted)) {
       const res = appendFrictionRow(bookRoot, frictionFor(bookRoot, rule), { amount });
       if (!res.ok) throw new Error(`friction row for ${rule} not written: ${res.error}`);
     }
-    if (all.length !== cursor) {
+    if (fresh.length > 0) {
+      for (const i of fresh) done.add(i);
+      let lines = cursor.lines;
+      while (done.has(lines)) {
+        done.delete(lines);
+        lines += 1;
+      }
       const failed = replaceFile(
         rollupFile,
         `${rollupFile}.${process.pid}.tmp`,
-        Buffer.from(`${JSON.stringify({ lines: all.length })}\n`),
+        Buffer.from(`${JSON.stringify({ lines, extra: [...done].sort((a, b) => a - b) })}\n`),
       );
       if (failed !== undefined) throw new Error(`rollup cursor not written: ${failed}`);
     }
diff --git a/.bkit/core/engine/install/local-asks.test.ts b/.bkit/core/engine/install/local-asks.test.ts
index d4c359bdc..b1a5c429d 100644
--- a/.bkit/core/engine/install/local-asks.test.ts
+++ b/.bkit/core/engine/install/local-asks.test.ts
@@ -158,6 +158,58 @@ describe("migrateLocalAsks", () => {
     expect(second.moved).toEqual([]);
   });
 
+  it("migrateLocalAsks › a failed package.json write leaves the local ask rows in place", () => {
+    seedClaude();
+    const before = text(CLAUDE_LOCAL);
+    // package.json cannot be written: the file is read-only and its folder takes no new entries,
+    // so neither a direct write nor a temp file and rename can land.
+    fs.chmodSync(path.join(root, "package.json"), 0o444);
+    fs.chmodSync(root, 0o555);
+    try {
+      try {
+        migrateLocalAsks(root, { dryRun: false });
+      } catch {
+        // a throw or a reported failure both leave the source files alone; the files are checked below
+      }
+    } finally {
+      fs.chmodSync(root, 0o755);
+      fs.chmodSync(path.join(root, "package.json"), 0o644);
+    }
+    expect(claudeAsks()).toContain("Bash(supabase db push:*)");
+    expect(claudeAsks()).toContain("Bash(vercel deploy:*)");
+    expect(text(CLAUDE_LOCAL)).toBe(before);
+  });
+
+  it("migrateLocalAsks › finds prompt rules in every .codex/rules/*.rules file and with extra keyword arguments", () => {
+    seedClaude();
+    put(
+      ".codex/rules/deploy.rules",
+      ['prefix_rule(pattern=["fly", "deploy"], decision="prompt")', ""].join("\n"),
+    );
+    put(
+      CODEX_RULES,
+      [
+        'prefix_rule(pattern=["terraform", "apply"], decision="prompt", justification="prod")',
+        'prefix_rule(justification="prod", decision="prompt", pattern=["netlify", "deploy"])',
+        'prefix_rule(pattern=["ls"], decision="allow")',
+        "",
+      ].join("\n"),
+    );
+    const dry = migrateLocalAsks(root, { dryRun: true });
+    const reported = JSON.stringify([dry.moved, dry.kept]);
+    expect(reported).toContain("fly");
+    expect(reported).toContain("terraform");
+    expect(reported).toContain("netlify");
+    migrateLocalAsks(root, { dryRun: false });
+    const moved = production();
+    expect(moved).toContain("fly deploy");
+    expect(moved).toContain("terraform apply");
+    expect(moved).toContain("netlify deploy");
+    expect(text(".codex/rules/deploy.rules")).not.toContain('decision="prompt"');
+    expect(text(CODEX_RULES)).not.toContain('decision="prompt"');
+    expect(text(CODEX_RULES)).toContain('prefix_rule(pattern=["ls"], decision="allow")');
+  });
+
   it("migrateLocalAsks › a dry run writes nothing and returns every moved and kept entry", () => {
     seedClaude();
     seedCodex();
diff --git a/.bkit/core/engine/install/local-asks.ts b/.bkit/core/engine/install/local-asks.ts
index 7ea2dcc86..24c65def6 100644
--- a/.bkit/core/engine/install/local-asks.ts
+++ b/.bkit/core/engine/install/local-asks.ts
@@ -27,10 +27,12 @@ export interface LocalAskMove extends LocalAskEntry {
 export interface LocalAskResult {
   moved: LocalAskMove[];
   kept: LocalAskEntry[];
+  /** The first file whose write failed; later files were not written, so their entries are in `kept`. */
+  failure?: { file: string; error: string };
 }
 
 const CLAUDE_LOCAL = ".claude/settings.local.json";
-const CODEX_RULES = ".codex/rules/local.rules";
+const CODEX_RULES_DIR = ".codex/rules";
 const OPENCODE_LOCAL = "opencode.json";
 
 const COVERED_FIRST_WORDS = new Set(["git", "sudo", "doas", "curl", "wget"]);
@@ -85,9 +87,11 @@ export function findLocalAsks(cwd: string): LocalAskEntry[] {
 }
 
 /**
- * Remove or move the ask rows in `.claude/settings.local.json`, `.codex/rules/local.rules` and
- * the repo-root `opencode.json`. Idempotent: a second run finds nothing to move and writes
- * nothing. A dry run writes nothing and returns what a real run would do.
+ * Remove or move the ask rows in `.claude/settings.local.json`, every `.codex/rules/*.rules`
+ * file and the repo-root `opencode.json`. Idempotent: a second run finds nothing to move and
+ * writes nothing. A dry run writes nothing and returns what a real run would do. Each file is
+ * written through a temp file and a rename, `package.json` first; a failed write stops the run
+ * and is returned as `failure`, and the files after it keep their rows.
  */
 export function migrateLocalAsks(cwd: string, options: { dryRun: boolean }): LocalAskResult {
   const moved: LocalAskMove[] = [];
@@ -138,20 +142,13 @@ export function migrateLocalAsks(cwd: string, options: { dryRun: boolean }): Loc
     }
   }
 
-  const codexText = readText(path.join(cwd, CODEX_RULES));
-  if (codexText !== null) {
-    const lines = codexText.split("\n");
-    const out = lines.filter((line) => {
-      const items =
-        /^\s*prefix_rule\(\s*pattern=\[([^\]]*)\]\s*,\s*decision="prompt"\s*\)\s*$/.exec(line)?.[1];
-      if (items === undefined) return true;
-      const prefix = items
-        .split(",")
-        .map((s) => s.trim().replace(/^"|"$/g, ""))
-        .join(" ");
-      return apply(CODEX_RULES, line.trim(), decide(shellPrefix(prefix), canMove));
-    });
-    if (out.length !== lines.length) writes.push({ file: CODEX_RULES, text: out.join("\n") });
+  for (const file of codexRuleFiles(cwd)) {
+    const codexText = readText(path.join(cwd, file));
+    if (codexText === null) continue;
+    const out = stripPromptRules(codexText, (call, prefix) =>
+      apply(file, call, prefix === null ? keep : decide(shellPrefix(prefix), canMove)),
+    );
+    if (out !== codexText) writes.push({ file, text: out });
   }
 
   const openText = readText(path.join(cwd, OPENCODE_LOCAL));
@@ -194,19 +191,120 @@ export function migrateLocalAsks(cwd: string, options: { dryRun: boolean }): Loc
       guard["production"] = merged;
       bkit["guard"] = guard;
       pkg["bkit"] = bkit;
-      writes.push({
+      // first: a row leaves its source file only after its prefix is in package.json
+      writes.unshift({
         file: "package.json",
         text: `${JSON.stringify(pkg, null, indentOf(pkgText))}\n`,
       });
     }
   }
 
-  if (!options.dryRun) {
-    for (const w of writes) fs.writeFileSync(path.join(cwd, w.file), w.text, "utf-8");
+  if (options.dryRun) return { moved, kept };
+  const written = new Set<string>();
+  for (const w of writes) {
+    try {
+      writeAtomic(path.join(cwd, w.file), w.text);
+    } catch (err) {
+      const failure = { file: w.file, error: err instanceof Error ? err.message : String(err) };
+      const left = moved.filter((m) => !written.has(m.file));
+      return {
+        moved: moved.filter((m) => written.has(m.file)),
+        kept: [...kept, ...left.map(({ file, entry }) => ({ file, entry }))],
+        failure,
+      };
+    }
+    written.add(w.file);
   }
   return { moved, kept };
 }
 
+/** Writes `text` to a temp file next to `file` and renames it over `file`. */
+function writeAtomic(file: string, text: string): void {
+  const tmp = `${file}.${process.pid}.tmp`;
+  try {
+    const mode = fs.existsSync(file) ? fs.statSync(file).mode & 0o777 : 0o644;
+    fs.writeFileSync(tmp, text, { encoding: "utf-8", mode });
+    fs.renameSync(tmp, file);
+  } catch (err) {
+    fs.rmSync(tmp, { force: true });
+    throw err;
+  }
+}
+
+/** Repo-relative `.codex/rules/*.rules` files, sorted. */
+function codexRuleFiles(cwd: string): string[] {
+  const dir = path.join(cwd, CODEX_RULES_DIR);
+  if (!fs.existsSync(dir)) return [];
+  return fs
+    .readdirSync(dir)
+    .filter((name) => name.endsWith(".rules"))
+    .sort()
+    .map((name) => `${CODEX_RULES_DIR}/${name}`);
+}
+
+/** The index after the `)` that closes the call whose `(` is at `open`; -1 when it never closes. */
+function callEnd(text: string, open: number): number {
+  let depth = 0;
+  let quote = "";
+  for (let i = open; i < text.length; i += 1) {
+    const ch = text[i]!;
+    if (quote !== "") {
+      if (ch === "\\") i += 1;
+      else if (ch === quote) quote = "";
+    } else if (ch === '"' || ch === "'") quote = ch;
+    else if (ch === "(") depth += 1;
+    else if (ch === ")") {
+      depth -= 1;
+      if (depth === 0) return i + 1;
+    }
+  }
+  return -1;
+}
+
+const QUOTED = /^\s*(?:"([^"\\]*)"|'([^'\\]*)')\s*$/;
+
+/** The words of a `pattern=[...]` list of plain strings, else null. */
+function patternWords(call: string): string | null {
+  const items = /\bpattern\s*=\s*\[([^\]]*)\]/.exec(call)?.[1];
+  if (items === undefined) return null;
+  const words: string[] = [];
+  for (const item of items.split(",")) {
+    if (item.trim() === "") continue;
+    const hit = QUOTED.exec(item);
+    if (hit === null) return null;
+    words.push(hit[1] ?? hit[2] ?? "");
+  }
+  return words.length === 0 ? null : words.join(" ");
+}
+
+/**
+ * Removes each `prefix_rule(...)` call with `decision="prompt"` for which `onRule(call, prefix)`
+ * returns false; `prefix` is null when the call's pattern is not a plain list of strings.
+ */
+function stripPromptRules(
+  text: string,
+  onRule: (call: string, prefix: string | null) => boolean,
+): string {
+  let out = "";
+  let from = 0;
+  const calls = /prefix_rule\s*\(/g;
+  for (let hit = calls.exec(text); hit !== null; hit = calls.exec(text)) {
+    const lineStart = text.lastIndexOf("\n", hit.index) + 1;
+    if (text.slice(lineStart, hit.index).includes("#")) continue;
+    const end = callEnd(text, hit.index + hit[0].length - 1);
+    if (end < 0) break;
+    const call = text.slice(hit.index, end);
+    calls.lastIndex = end;
+    if (!/\bdecision\s*=\s*["']prompt["']/.test(call)) continue;
+    if (onRule(call.replace(/\s+/g, " "), patternWords(call))) continue;
+    const alone = text.slice(lineStart, hit.index).trim() === "";
+    const tail = /^[ \t]*\r?\n?/.exec(text.slice(end))?.[0] ?? "";
+    out += text.slice(from, alone ? lineStart : hit.index);
+    from = alone ? end + tail.length : end;
+  }
+  return out + text.slice(from);
+}
+
 function parseObject(text: string): Record<string, unknown> | null {
   const read = parseJson(text);
   return read.ok ? asObject(read.value) : null;
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 5139c1fdc..43e35cd22 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -382,9 +382,9 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
 const EDIT_LIVE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
diff --git a/.bkit/core/hooks/guardrails-advice.js b/.bkit/core/hooks/guardrails-advice.js
index effb01435..4bed01aad 100644
--- a/.bkit/core/hooks/guardrails-advice.js
+++ b/.bkit/core/hooks/guardrails-advice.js
@@ -59,6 +59,12 @@ function composeAdvice(v, host, budget, call = {}) {
           selected: [],
         };
       }
+      if (v.id === "analysis-deadline") {
+        return {
+          text: `bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nRepeating it is refused again while its analysis hits the deadline: split it into shorter commands.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       if (v.kind !== "fetch") {
         return {
           text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
diff --git a/.bkit/core/hooks/guardrails-retry.js b/.bkit/core/hooks/guardrails-retry.js
index b4869031b..6553f308d 100644
--- a/.bkit/core/hooks/guardrails-retry.js
+++ b/.bkit/core/hooks/guardrails-retry.js
@@ -89,9 +89,12 @@ function logRetry(entry, guard) {
  * Refuses a command once, then runs its identical retry and logs it. Returns
  * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
  * retry `allow` true, with a note in `reason` when the log write failed. An unusable
- * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ * hold-once store lets the call run and logs it with `hold: "store-error"`. A command whose
+ * analysis hit the deadline (`entry.rule` `analysis-deadline`) is refused on every call, because
+ * its retry may hit the deadline again and run text the guard never read.
  */
 function holdOrRetry(hook, key, signature, text, entry, guard) {
+  if (entry && entry.rule === "analysis-deadline") return { allow: false, reason: text };
   const held = adviseOnceDelivery(hook, key, signature, text);
   if (held.delivered) return { allow: false, reason: held.decision.reason };
   const hold = held.retried ? "retried" : "store-error";
diff --git a/.bkit/core/hooks/guardrails-shell.js b/.bkit/core/hooks/guardrails-shell.js
index b96afe1f1..fc3bbb3c6 100644
--- a/.bkit/core/hooks/guardrails-shell.js
+++ b/.bkit/core/hooks/guardrails-shell.js
@@ -14,7 +14,7 @@ const SOURCE_EXT_RE =
 
 /** Agent-read locations an edit reaches even without a source extension. */
 const EVIDENCE_AGENT_READ_RE =
-  /(?:^|\/)(?:\.agents|\.bkit)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
+  /(?:^|\/)(?:\.agents|\.bkit|\.codex\/rules)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
 
 function isQuietLiteral(literal) {
   return (
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index bf502416c..3cb2b7aba 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -1053,9 +1053,9 @@ function isLedgerTarget(target, root) {
 const LIVE_FILE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 5fc02bb82..044b0f82e 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9575,6 +9575,20 @@ An identical retry in this session runs and is logged for review.
 Command: ${shown}
 ```
 
+### guardrails-analysis-deadline
+
+- hook: Guardrails
+- fires: Shell command whose analysis hit the deadline; refused on every call while the analysis hits it, so an identical retry does not run
+- hosts: All five
+- source: `.bkit/core/hooks/guardrails-advice.js` `composeAdvice`
+
+```text
+bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.
+If the user did not ask for this exact command, NEVER run it.
+Repeating it is refused again while its analysis hits the deadline: split it into shorter commands.
+Command: ${shown}
+```
+
 ### guardrails-retry-suffix
 
 - hook: Guardrails
diff --git a/.bkit/version b/.bkit/version
index 93fe0b71c..aec5f44ee 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -214,15 +214,15 @@
     ".bkit/workflows.md": "939eaa38a2c54f395770bd3bbca6222679e1b50d481d8c1baeb3d0a7c5c75808",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
-    ".claude/hooks/bkit-gateguard.cjs": "44ed172ad51bc1c2f181c90e20be6ee1ada4bf8a5e4650ab2ffde6237cb3a5ed",
-    ".claude/hooks/bkit-guardrails.cjs": "95bf07250bf2d6daf0bd95c2a531b40be99ba37f64e65b5aa2f82fe03d288d93",
+    ".claude/hooks/bkit-gateguard.cjs": "5634b5bac05f7dc505879b452c407dd1227b01ac5748b3d83e837cf964ad144c",
+    ".claude/hooks/bkit-guardrails.cjs": "a1e96afc1ae06b4b6f679f411667ade24c78c2902758329091c61d7b32728a88",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
-    ".codex/hooks/bkit-gateguard.cjs": "db30d9c8724d5968537c35a7c18eb0c06c8be157dd5882cd206795bae7b992bb",
-    ".codex/hooks/bkit-guardrails.cjs": "4ce90e017210e559e43103aedb1ef5e44c41ea32434b92c4a11db4dc4d37c5bc",
-    ".cursor/hooks/bkit-gateguard.cjs": "6594a7596d6b80f58af50b57160860743ee5cff8a29dc429e2174e047722ce34",
-    ".cursor/hooks/bkit-guardrails.cjs": "a6f1d197de97deaec081ed8267b32275df8f3be231196a6e532f003f78c2cd92",
+    ".codex/hooks/bkit-gateguard.cjs": "93358dee1ebf66f1f5decc161c8431778b55650572b96145ae283ff0492ca0f2",
+    ".codex/hooks/bkit-guardrails.cjs": "7b68b02896307bbbcef266cb1deb6adc2d8adb9ce63f77659522941029af33c0",
+    ".cursor/hooks/bkit-gateguard.cjs": "e0f11e59f5c67e24cb1ce4c03724e6a9bc823989842e5d4d3ed2711c9aa7236f",
+    ".cursor/hooks/bkit-guardrails.cjs": "5f458517cf2ef9bc04abfd258a888c52f89df45c9dad9c74b6f13acbf814d3af",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
-    ".opencode/plugin/bkit-gateguard.js": "de099c08e0759e88292f4fc62e1c8bf851de442dde9b6a765ec2e2a71fa81628",
+    ".opencode/plugin/bkit-gateguard.js": "3d8719999516f0fb0ad0187bcc6c0cb1bf25b2d19b8030d1fd12ec444ff1e529",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
     ".claude/hooks/bkit-readguard.cjs": "badd413e5bae391018c685d364b759e615d8f2af59943ab031fffbffb4fc7e2a",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "60e653a12e52dfe51bceb954b9ded6ec8bbc9356fefa2340094cc2bee1ac01c8",
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
-    ".opencode/plugin/bkit-guardrails.js": "7d62d7c2ce0ee79c10108bd3d6199204c7fe954b1f0d42f474d54b15df6be555"
+    ".opencode/plugin/bkit-guardrails.js": "b5c80b0121f013cb8b43d206ae60efcd6de65a824c1154bddda640905369fda7"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 1bcee91b3..87e45f657 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -112,6 +112,12 @@ function composeAdvice(v, host, budget, call = {}) {
           selected: [],
         };
       }
+      if (v.id === "analysis-deadline") {
+        return {
+          text: `bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nRepeating it is refused again while its analysis hits the deadline: split it into shorter commands.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       if (v.kind !== "fetch") {
         return {
           text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
@@ -526,9 +532,9 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
 const EDIT_LIVE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -1350,9 +1356,12 @@ function logRetry(entry, guard) {
  * Refuses a command once, then runs its identical retry and logs it. Returns
  * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
  * retry `allow` true, with a note in `reason` when the log write failed. An unusable
- * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ * hold-once store lets the call run and logs it with `hold: "store-error"`. A command whose
+ * analysis hit the deadline (`entry.rule` `analysis-deadline`) is refused on every call, because
+ * its retry may hit the deadline again and run text the guard never read.
  */
 function holdOrRetry(hook, key, signature, text, entry, guard) {
+  if (entry && entry.rule === "analysis-deadline") return { allow: false, reason: text };
   const held = adviseOnceDelivery(hook, key, signature, text);
   if (held.delivered) return { allow: false, reason: held.decision.reason };
   const hold = held.retried ? "retried" : "store-error";
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index ac21592ab..56e11ae28 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -105,6 +105,12 @@ function composeAdvice(v, host, budget, call = {}) {
           selected: [],
         };
       }
+      if (v.id === "analysis-deadline") {
+        return {
+          text: `bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nRepeating it is refused again while its analysis hits the deadline: split it into shorter commands.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       if (v.kind !== "fetch") {
         return {
           text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
@@ -519,9 +525,9 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
 const EDIT_LIVE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -1631,7 +1637,7 @@ const SOURCE_EXT_RE =
 
 /** Agent-read locations an edit reaches even without a source extension. */
 const EVIDENCE_AGENT_READ_RE =
-  /(?:^|\/)(?:\.agents|\.bkit)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
+  /(?:^|\/)(?:\.agents|\.bkit|\.codex\/rules)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
 
 function isQuietLiteral(literal) {
   return (
@@ -3455,9 +3461,9 @@ function isLedgerTarget(target, root) {
 const LIVE_FILE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
@@ -4428,9 +4434,12 @@ function logRetry(entry, guard) {
  * Refuses a command once, then runs its identical retry and logs it. Returns
  * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
  * retry `allow` true, with a note in `reason` when the log write failed. An unusable
- * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ * hold-once store lets the call run and logs it with `hold: "store-error"`. A command whose
+ * analysis hit the deadline (`entry.rule` `analysis-deadline`) is refused on every call, because
+ * its retry may hit the deadline again and run text the guard never read.
  */
 function holdOrRetry(hook, key, signature, text, entry, guard) {
+  if (entry && entry.rule === "analysis-deadline") return { allow: false, reason: text };
   const held = adviseOnceDelivery(hook, key, signature, text);
   if (held.delivered) return { allow: false, reason: held.decision.reason };
   const hold = held.retried ? "retried" : "store-error";
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 12c6f6bfd..28e066e53 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -126,6 +126,12 @@ function composeAdvice(v, host, budget, call = {}) {
           selected: [],
         };
       }
+      if (v.id === "analysis-deadline") {
+        return {
+          text: `bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nRepeating it is refused again while its analysis hits the deadline: split it into shorter commands.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       if (v.kind !== "fetch") {
         return {
           text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
@@ -540,9 +546,9 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
 const EDIT_LIVE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -1364,9 +1370,12 @@ function logRetry(entry, guard) {
  * Refuses a command once, then runs its identical retry and logs it. Returns
  * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
  * retry `allow` true, with a note in `reason` when the log write failed. An unusable
- * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ * hold-once store lets the call run and logs it with `hold: "store-error"`. A command whose
+ * analysis hit the deadline (`entry.rule` `analysis-deadline`) is refused on every call, because
+ * its retry may hit the deadline again and run text the guard never read.
  */
 function holdOrRetry(hook, key, signature, text, entry, guard) {
+  if (entry && entry.rule === "analysis-deadline") return { allow: false, reason: text };
   const held = adviseOnceDelivery(hook, key, signature, text);
   if (held.delivered) return { allow: false, reason: held.decision.reason };
   const hold = held.retried ? "retried" : "store-error";
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 71483d78e..b09dfbb0a 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -103,6 +103,12 @@ function composeAdvice(v, host, budget, call = {}) {
           selected: [],
         };
       }
+      if (v.id === "analysis-deadline") {
+        return {
+          text: `bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nRepeating it is refused again while its analysis hits the deadline: split it into shorter commands.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       if (v.kind !== "fetch") {
         return {
           text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
@@ -517,9 +523,9 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
 const EDIT_LIVE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -1629,7 +1635,7 @@ const SOURCE_EXT_RE =
 
 /** Agent-read locations an edit reaches even without a source extension. */
 const EVIDENCE_AGENT_READ_RE =
-  /(?:^|\/)(?:\.agents|\.bkit)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
+  /(?:^|\/)(?:\.agents|\.bkit|\.codex\/rules)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
 
 function isQuietLiteral(literal) {
   return (
@@ -3453,9 +3459,9 @@ function isLedgerTarget(target, root) {
 const LIVE_FILE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
@@ -4371,9 +4377,12 @@ function logRetry(entry, guard) {
  * Refuses a command once, then runs its identical retry and logs it. Returns
  * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
  * retry `allow` true, with a note in `reason` when the log write failed. An unusable
- * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ * hold-once store lets the call run and logs it with `hold: "store-error"`. A command whose
+ * analysis hit the deadline (`entry.rule` `analysis-deadline`) is refused on every call, because
+ * its retry may hit the deadline again and run text the guard never read.
  */
 function holdOrRetry(hook, key, signature, text, entry, guard) {
+  if (entry && entry.rule === "analysis-deadline") return { allow: false, reason: text };
   const held = adviseOnceDelivery(hook, key, signature, text);
   if (held.delivered) return { allow: false, reason: held.decision.reason };
   const hold = held.retried ? "retried" : "store-error";
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index ee970b380..c5ca46a28 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -114,6 +114,12 @@ function composeAdvice(v, host, budget, call = {}) {
           selected: [],
         };
       }
+      if (v.id === "analysis-deadline") {
+        return {
+          text: `bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nRepeating it is refused again while its analysis hits the deadline: split it into shorter commands.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       if (v.kind !== "fetch") {
         return {
           text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
@@ -528,9 +534,9 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
 const EDIT_LIVE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -1352,9 +1358,12 @@ function logRetry(entry, guard) {
  * Refuses a command once, then runs its identical retry and logs it. Returns
  * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
  * retry `allow` true, with a note in `reason` when the log write failed. An unusable
- * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ * hold-once store lets the call run and logs it with `hold: "store-error"`. A command whose
+ * analysis hit the deadline (`entry.rule` `analysis-deadline`) is refused on every call, because
+ * its retry may hit the deadline again and run text the guard never read.
  */
 function holdOrRetry(hook, key, signature, text, entry, guard) {
+  if (entry && entry.rule === "analysis-deadline") return { allow: false, reason: text };
   const held = adviseOnceDelivery(hook, key, signature, text);
   if (held.delivered) return { allow: false, reason: held.decision.reason };
   const hold = held.retried ? "retried" : "store-error";
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 462611014..68afde26b 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -93,6 +93,12 @@ function composeAdvice(v, host, budget, call = {}) {
           selected: [],
         };
       }
+      if (v.id === "analysis-deadline") {
+        return {
+          text: `bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nRepeating it is refused again while its analysis hits the deadline: split it into shorter commands.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       if (v.kind !== "fetch") {
         return {
           text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
@@ -507,9 +513,9 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
 const EDIT_LIVE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -1619,7 +1625,7 @@ const SOURCE_EXT_RE =
 
 /** Agent-read locations an edit reaches even without a source extension. */
 const EVIDENCE_AGENT_READ_RE =
-  /(?:^|\/)(?:\.agents|\.bkit)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
+  /(?:^|\/)(?:\.agents|\.bkit|\.codex\/rules)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
 
 function isQuietLiteral(literal) {
   return (
@@ -3443,9 +3449,9 @@ function isLedgerTarget(target, root) {
 const LIVE_FILE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
@@ -4416,9 +4422,12 @@ function logRetry(entry, guard) {
  * Refuses a command once, then runs its identical retry and logs it. Returns
  * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
  * retry `allow` true, with a note in `reason` when the log write failed. An unusable
- * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ * hold-once store lets the call run and logs it with `hold: "store-error"`. A command whose
+ * analysis hit the deadline (`entry.rule` `analysis-deadline`) is refused on every call, because
+ * its retry may hit the deadline again and run text the guard never read.
  */
 function holdOrRetry(hook, key, signature, text, entry, guard) {
+  if (entry && entry.rule === "analysis-deadline") return { allow: false, reason: text };
   const held = adviseOnceDelivery(hook, key, signature, text);
   if (held.delivered) return { allow: false, reason: held.decision.reason };
   const hold = held.retried ? "retried" : "store-error";
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index f8cb95ec8..fed7c5ae8 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -123,6 +123,12 @@ function composeAdvice(v, host, budget, call = {}) {
           selected: [],
         };
       }
+      if (v.id === "analysis-deadline") {
+        return {
+          text: `bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nRepeating it is refused again while its analysis hits the deadline: split it into shorter commands.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       if (v.kind !== "fetch") {
         return {
           text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
@@ -537,9 +543,9 @@ function shellTargetBlocks(targets, ctx, sessionId, agentId) {
 const EDIT_LIVE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 // Top-level `docs/*.jsonl` and `.bkit/*.jsonl`; `isLedgerTarget` in `guardrails-tiers.js` carries the same pattern.
 const EDIT_LEDGER_PATTERN = /^(?:docs|\.bkit)\/[^/]+\.jsonl$/;
@@ -1361,9 +1367,12 @@ function logRetry(entry, guard) {
  * Refuses a command once, then runs its identical retry and logs it. Returns
  * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
  * retry `allow` true, with a note in `reason` when the log write failed. An unusable
- * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ * hold-once store lets the call run and logs it with `hold: "store-error"`. A command whose
+ * analysis hit the deadline (`entry.rule` `analysis-deadline`) is refused on every call, because
+ * its retry may hit the deadline again and run text the guard never read.
  */
 function holdOrRetry(hook, key, signature, text, entry, guard) {
+  if (entry && entry.rule === "analysis-deadline") return { allow: false, reason: text };
   const held = adviseOnceDelivery(hook, key, signature, text);
   if (held.delivered) return { allow: false, reason: held.decision.reason };
   const hold = held.retried ? "retried" : "store-error";
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 0487adce8..157d8e849 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -94,6 +94,12 @@ function composeAdvice(v, host, budget, call = {}) {
           selected: [],
         };
       }
+      if (v.id === "analysis-deadline") {
+        return {
+          text: `bkit guardrails: this command is refused (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nRepeating it is refused again while its analysis hits the deadline: split it into shorter commands.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       if (v.kind !== "fetch") {
         return {
           text: `bkit guardrails: this command is refused once (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nIf the user did not ask for this exact command, NEVER run it.\nAn identical retry in this session runs and is logged for review.\nCommand: ${shown}`,
@@ -1130,7 +1136,7 @@ const SOURCE_EXT_RE =
 
 /** Agent-read locations an edit reaches even without a source extension. */
 const EVIDENCE_AGENT_READ_RE =
-  /(?:^|\/)(?:\.agents|\.bkit)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
+  /(?:^|\/)(?:\.agents|\.bkit|\.codex\/rules)\/|(?:^|\/)(?:AGENTS|CLAUDE|GEMINI)\.md$/;
 
 function isQuietLiteral(literal) {
   return (
@@ -2954,9 +2960,9 @@ function isLedgerTarget(target, root) {
 const LIVE_FILE_PATTERNS = [
   /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
   /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
-  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+)$/,
+  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
   /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
-  /^\.agents\/plugins\/[^/]+\/hooks\/.+$/,
+  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
 ];
 
 /** Whether a shell write target is a live hook or permission file (relative to `root` when absolute). */
@@ -3927,9 +3933,12 @@ function logRetry(entry, guard) {
  * Refuses a command once, then runs its identical retry and logs it. Returns
  * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
  * retry `allow` true, with a note in `reason` when the log write failed. An unusable
- * hold-once store lets the call run and logs it with `hold: "store-error"`.
+ * hold-once store lets the call run and logs it with `hold: "store-error"`. A command whose
+ * analysis hit the deadline (`entry.rule` `analysis-deadline`) is refused on every call, because
+ * its retry may hit the deadline again and run text the guard never read.
  */
 function holdOrRetry(hook, key, signature, text, entry, guard) {
+  if (entry && entry.rule === "analysis-deadline") return { allow: false, reason: text };
   const held = adviseOnceDelivery(hook, key, signature, text);
   if (held.delivered) return { allow: false, reason: held.decision.reason };
   const hold = held.retried ? "retried" : "store-error";
diff --git a/DETAILS.md b/DETAILS.md
index b6e32e6f5..9cbace7c7 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,8 +347,8 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>323 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2198 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>472 symbols · 23 files"]
+    n_bkit_core_engine_commands["commands<br/>2200 symbols · 60 files"]
+    n_bkit_core_engine_install["install<br/>477 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>165 symbols · 13 files<br/>1 open finding"]
diff --git a/dist/commands/install/upgrade.js b/dist/commands/install/upgrade.js
index 3bd5882b7..20820543b 100644
--- a/dist/commands/install/upgrade.js
+++ b/dist/commands/install/upgrade.js
@@ -556,6 +556,9 @@ export async function runUpgradeCommand(upgradeFlags) {
     for (const k of localAsks.kept) {
         console.log(`${LOG_PREFIX}${askTag} upgrade: ${k.file}: ${k.entry} kept (bkit cannot place it; review it by hand)`);
     }
+    if (localAsks.failure) {
+        console.error(`${LOG_PREFIX} upgrade: could not write ${localAsks.failure.file} (${localAsks.failure.error}); the ask rows listed as kept stay in their files, so fix the file and run bkit upgrade again`);
+    }
     // Refresh the consumer's `.bkit/templates/` copies and name what changed, plus any
     // change to the embedded tracker guide template in `.bkit/trackers.md` before
     // `renderManagedOutputs` replaces that managed doc below. The copies carry no hash,
diff --git a/dist/commands/workflow/guard.js b/dist/commands/workflow/guard.js
index c2ff69d84..1492db149 100644
--- a/dist/commands/workflow/guard.js
+++ b/dist/commands/workflow/guard.js
@@ -39,14 +39,21 @@ function readRetries(file) {
     }
     return rows;
 }
+const isIndex = (n) => typeof n === "number" && Number.isInteger(n) && n >= 0;
 function readCursor(file) {
+    const none = { lines: 0, extra: [] };
     if (!fs.existsSync(file))
-        return 0;
+        return none;
     const read = readJsonFile(file);
     if (!read.ok || typeof read.value !== "object" || read.value === null)
-        return 0;
-    const lines = read.value.lines;
-    return typeof lines === "number" && Number.isInteger(lines) && lines >= 0 ? lines : 0;
+        return none;
+    const { lines, extra } = read.value;
+    if (!isIndex(lines))
+        return none;
+    return {
+        lines,
+        extra: Array.isArray(extra) ? extra.filter((n) => isIndex(n) && n >= lines) : [],
+    };
 }
 const ruleKey = (rule) => `guard-retry-${rule.replace(/[^a-z0-9-]/gi, "-").slice(0, RULE_KEY_LIMIT)}`;
 function frictionFor(bookRoot, rule) {
@@ -70,7 +77,9 @@ function frictionFor(bookRoot, rule) {
 }
 /**
  * List the retries at or after `sinceMs` and count each retry line once into friction. The
- * cursor in `rollup.json` is the number of lines already counted; it moves only after the
+ * cursor in `rollup.json` is `lines` (every line below it counted) plus `extra` (counted lines
+ * above a line `sinceMs` left out); it moves past lines counted and lines whose `at` does not
+ * parse (they can never be counted), and only after the
  * friction rows landed, under the lock on `rollup.json`.
  */
 export function rollupGuardRetries(cwd, sinceMs) {
@@ -87,18 +96,36 @@ export function rollupGuardRetries(cwd, sinceMs) {
         const all = readRetries(retriesFile);
         const since = all.filter((r) => Date.parse(r.at) >= sinceMs);
         const cursor = readCursor(rollupFile);
+        const done = new Set(cursor.extra);
         const counted = {};
-        for (const r of all.slice(cursor)) {
-            if (Date.parse(r.at) >= sinceMs)
-                counted[r.rule] = (counted[r.rule] ?? 0) + 1;
+        const fresh = [];
+        for (let i = cursor.lines; i < all.length; i += 1) {
+            if (done.has(i))
+                continue;
+            const at = Date.parse(all[i].at);
+            if (Number.isNaN(at)) {
+                fresh.push(i);
+                continue;
+            }
+            if (!(at >= sinceMs))
+                continue;
+            counted[all[i].rule] = (counted[all[i].rule] ?? 0) + 1;
+            fresh.push(i);
         }
         for (const [rule, amount] of Object.entries(counted)) {
             const res = appendFrictionRow(bookRoot, frictionFor(bookRoot, rule), { amount });
             if (!res.ok)
                 throw new Error(`friction row for ${rule} not written: ${res.error}`);
         }
-        if (all.length !== cursor) {
-            const failed = replaceFile(rollupFile, `${rollupFile}.${process.pid}.tmp`, Buffer.from(`${JSON.stringify({ lines: all.length })}\n`));
+        if (fresh.length > 0) {
+            for (const i of fresh)
+                done.add(i);
+            let lines = cursor.lines;
+            while (done.has(lines)) {
+                done.delete(lines);
+                lines += 1;
+            }
+            const failed = replaceFile(rollupFile, `${rollupFile}.${process.pid}.tmp`, Buffer.from(`${JSON.stringify({ lines, extra: [...done].sort((a, b) => a - b) })}\n`));
             if (failed !== undefined)
                 throw new Error(`rollup cursor not written: ${failed}`);
         }
diff --git a/dist/install/local-asks.js b/dist/install/local-asks.js
index 86a11ee5a..236bfaa4d 100644
--- a/dist/install/local-asks.js
+++ b/dist/install/local-asks.js
@@ -9,7 +9,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { parseJson } from "../shared/json.js";
 const CLAUDE_LOCAL = ".claude/settings.local.json";
-const CODEX_RULES = ".codex/rules/local.rules";
+const CODEX_RULES_DIR = ".codex/rules";
 const OPENCODE_LOCAL = "opencode.json";
 const COVERED_FIRST_WORDS = new Set(["git", "sudo", "doas", "curl", "wget"]);
 const COVERED_PREFIXES = [
@@ -54,9 +54,11 @@ export function findLocalAsks(cwd) {
     return [...moved, ...kept].map(({ file, entry }) => ({ file, entry }));
 }
 /**
- * Remove or move the ask rows in `.claude/settings.local.json`, `.codex/rules/local.rules` and
- * the repo-root `opencode.json`. Idempotent: a second run finds nothing to move and writes
- * nothing. A dry run writes nothing and returns what a real run would do.
+ * Remove or move the ask rows in `.claude/settings.local.json`, every `.codex/rules/*.rules`
+ * file and the repo-root `opencode.json`. Idempotent: a second run finds nothing to move and
+ * writes nothing. A dry run writes nothing and returns what a real run would do. Each file is
+ * written through a temp file and a rename, `package.json` first; a failed write stops the run
+ * and is returned as `failure`, and the files after it keep their rows.
  */
 export function migrateLocalAsks(cwd, options) {
     const moved = [];
@@ -101,21 +103,13 @@ export function migrateLocalAsks(cwd, options) {
             }
         }
     }
-    const codexText = readText(path.join(cwd, CODEX_RULES));
-    if (codexText !== null) {
-        const lines = codexText.split("\n");
-        const out = lines.filter((line) => {
-            const items = /^\s*prefix_rule\(\s*pattern=\[([^\]]*)\]\s*,\s*decision="prompt"\s*\)\s*$/.exec(line)?.[1];
-            if (items === undefined)
-                return true;
-            const prefix = items
-                .split(",")
-                .map((s) => s.trim().replace(/^"|"$/g, ""))
-                .join(" ");
-            return apply(CODEX_RULES, line.trim(), decide(shellPrefix(prefix), canMove));
-        });
-        if (out.length !== lines.length)
-            writes.push({ file: CODEX_RULES, text: out.join("\n") });
+    for (const file of codexRuleFiles(cwd)) {
+        const codexText = readText(path.join(cwd, file));
+        if (codexText === null)
+            continue;
+        const out = stripPromptRules(codexText, (call, prefix) => apply(file, call, prefix === null ? keep : decide(shellPrefix(prefix), canMove)));
+        if (out !== codexText)
+            writes.push({ file, text: out });
     }
     const openText = readText(path.join(cwd, OPENCODE_LOCAL));
     if (openText !== null) {
@@ -160,18 +154,126 @@ export function migrateLocalAsks(cwd, options) {
             guard["production"] = merged;
             bkit["guard"] = guard;
             pkg["bkit"] = bkit;
-            writes.push({
+            // first: a row leaves its source file only after its prefix is in package.json
+            writes.unshift({
                 file: "package.json",
                 text: `${JSON.stringify(pkg, null, indentOf(pkgText))}\n`,
             });
         }
     }
-    if (!options.dryRun) {
-        for (const w of writes)
-            fs.writeFileSync(path.join(cwd, w.file), w.text, "utf-8");
+    if (options.dryRun)
+        return { moved, kept };
+    const written = new Set();
+    for (const w of writes) {
+        try {
+            writeAtomic(path.join(cwd, w.file), w.text);
+        }
+        catch (err) {
+            const failure = { file: w.file, error: err instanceof Error ? err.message : String(err) };
+            const left = moved.filter((m) => !written.has(m.file));
+            return {
+                moved: moved.filter((m) => written.has(m.file)),
+                kept: [...kept, ...left.map(({ file, entry }) => ({ file, entry }))],
+                failure,
+            };
+        }
+        written.add(w.file);
     }
     return { moved, kept };
 }
+/** Writes `text` to a temp file next to `file` and renames it over `file`. */
+function writeAtomic(file, text) {
+    const tmp = `${file}.${process.pid}.tmp`;
+    try {
+        const mode = fs.existsSync(file) ? fs.statSync(file).mode & 0o777 : 0o644;
+        fs.writeFileSync(tmp, text, { encoding: "utf-8", mode });
+        fs.renameSync(tmp, file);
+    }
+    catch (err) {
+        fs.rmSync(tmp, { force: true });
+        throw err;
+    }
+}
+/** Repo-relative `.codex/rules/*.rules` files, sorted. */
+function codexRuleFiles(cwd) {
+    const dir = path.join(cwd, CODEX_RULES_DIR);
+    if (!fs.existsSync(dir))
+        return [];
+    return fs
+        .readdirSync(dir)
+        .filter((name) => name.endsWith(".rules"))
+        .sort()
+        .map((name) => `${CODEX_RULES_DIR}/${name}`);
+}
+/** The index after the `)` that closes the call whose `(` is at `open`; -1 when it never closes. */
+function callEnd(text, open) {
+    let depth = 0;
+    let quote = "";
+    for (let i = open; i < text.length; i += 1) {
+        const ch = text[i];
+        if (quote !== "") {
+            if (ch === "\\")
+                i += 1;
+            else if (ch === quote)
+                quote = "";
+        }
+        else if (ch === '"' || ch === "'")
+            quote = ch;
+        else if (ch === "(")
+            depth += 1;
+        else if (ch === ")") {
+            depth -= 1;
+            if (depth === 0)
+                return i + 1;
+        }
+    }
+    return -1;
+}
+const QUOTED = /^\s*(?:"([^"\\]*)"|'([^'\\]*)')\s*$/;
+/** The words of a `pattern=[...]` list of plain strings, else null. */
+function patternWords(call) {
+    const items = /\bpattern\s*=\s*\[([^\]]*)\]/.exec(call)?.[1];
+    if (items === undefined)
+        return null;
+    const words = [];
+    for (const item of items.split(",")) {
+        if (item.trim() === "")
+            continue;
+        const hit = QUOTED.exec(item);
+        if (hit === null)
+            return null;
+        words.push(hit[1] ?? hit[2] ?? "");
+    }
+    return words.length === 0 ? null : words.join(" ");
+}
+/**
+ * Removes each `prefix_rule(...)` call with `decision="prompt"` for which `onRule(call, prefix)`
+ * returns false; `prefix` is null when the call's pattern is not a plain list of strings.
+ */
+function stripPromptRules(text, onRule) {
+    let out = "";
+    let from = 0;
+    const calls = /prefix_rule\s*\(/g;
+    for (let hit = calls.exec(text); hit !== null; hit = calls.exec(text)) {
+        const lineStart = text.lastIndexOf("\n", hit.index) + 1;
+        if (text.slice(lineStart, hit.index).includes("#"))
+            continue;
+        const end = callEnd(text, hit.index + hit[0].length - 1);
+        if (end < 0)
+            break;
+        const call = text.slice(hit.index, end);
+        calls.lastIndex = end;
+        if (!/\bdecision\s*=\s*["']prompt["']/.test(call))
+            continue;
+        if (onRule(call.replace(/\s+/g, " "), patternWords(call)))
+            continue;
+        const alone = text.slice(lineStart, hit.index).trim() === "";
+        const tail = /^[ \t]*\r?\n?/.exec(text.slice(end))?.[0] ?? "";
+        out += text.slice(from, alone ? lineStart : hit.index);
+        from = alone ? end + tail.length : end;
+    }
+    return out + text.slice(from);
+}
 function parseObject(text) {
     const read = parseJson(text);
     return read.ok ? asObject(read.value) : null;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index ef3a5744f..0b45e1106 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,8 +126,8 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>323 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2198 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>472 symbols · 23 files"]
+    n_bkit_core_engine_commands["commands<br/>2200 symbols · 60 files"]
+    n_bkit_core_engine_install["install<br/>477 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>165 symbols · 13 files<br/>1 open finding"]
@@ -282,7 +282,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>28 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>58 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_guard["guard<br/>10 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_issues["issues<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_junit["junit<br/>32 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>137 symbols · 1 files"]
diff --git a/docs/data-schema.md b/docs/data-schema.md
index 86bfa217a..9c83df816 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -62,7 +62,7 @@ The engine places the outbox under Git's common directory. Linked worktrees shar
 | Gate capture `id`, `row`, `rawLog`, `artifactOutput`, `clampOutput`, `reportsComplete`, `reports` | JSON manifest and sealed log/XML files | `id` names `gate-evidence/{id}/`. | `bkit-outbox/gate-evidence/{id}/manifest.json` binds the formal row identity (including `tested`, `failures`, `failedTests` and `failedTestsTruncated`), sealed copies and preimage/postimage provenance of requested outputs. |
 | Diagnostic receipt `kind`, `version`, `evidenceId`, `output` (`repoRel`, `resolvedPath`, `preExisted`, `sha256`, `bytes`) | JSON receipt and per-file run logs | Timestamp-sequence-random `receipts/*.json` files under `gate-diagnostics/{id}/`, folded in lexical order by `output.repoRel`. | `bkit-outbox/gate-diagnostics/{id}/` stores `runs/diag-*/` logs and `result.json`, plus `receipts/*.json` (`kind: "bkit-diagnostic-out-receipt"`, `version: 1`) so a later diagnostic recognizes only its unchanged checkout-relative `--out`. |
 | Guard retry `at`, `host`, `session`, `agent`, `cwd`, `fid`, `rule`, `command` | JSONL record, one line per retried refused-once command | No | `bkit-outbox/guard/retries.jsonl` is appended by the guard hooks; `command` stays in this file and never reaches a ledger. |
-| Guard roll-up cursor `lines` | JSON object | One per outbox | `bkit-outbox/guard/rollup.json` holds the number of `retries.jsonl` lines `bkit guard retries` has counted into friction; it is replaced under the lock on that file. |
+| Guard roll-up cursor `lines`, `extra` | JSON object | One per outbox | `bkit-outbox/guard/rollup.json` holds `lines`, the number of leading `retries.jsonl` lines `bkit guard retries` has counted into friction (or skipped because their `at` does not parse), and `extra`, the indexes of counted lines past an uncounted one (a retry before `--since`); it is replaced under the lock on that file. |
 
 **Indices and access.** The CLI locates receipts by invocation ID and progress records by a hash of the target and invocation. These files sit outside the tracked worktree. Progress and receipt files are created with owner-only permissions. [Tracker ownership and access](security.md#workflow-comment-ownership)
 
