diff --git a/.bkit/core/engine/commands/workflow/compaction-advice.test.ts b/.bkit/core/engine/commands/workflow/compaction-advice.test.ts
index e60ff8d2e..f6e404456 100644
--- a/.bkit/core/engine/commands/workflow/compaction-advice.test.ts
+++ b/.bkit/core/engine/commands/workflow/compaction-advice.test.ts
@@ -3,8 +3,9 @@ import os from "node:os";
 import path from "node:path";
 import { DatabaseSync } from "node:sqlite";
 
-import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 
+import { appendLine, statusTimestamp } from "../../ledgers/status";
 import { chatFingerprint } from "../../shared/chats";
 import {
   COMPACTION_HOST_TABLE,
@@ -13,6 +14,8 @@ import {
   formatCompactionSentence,
   prepareCompactionAdvice,
 } from "./compaction-advice";
+import { runStatusRows } from "./run-facts";
+import { readStatusEvents } from "./status";
 
 let tmp = "";
 let repoDir = "";
@@ -492,4 +495,51 @@ describe("compaction-advice", () => {
     expect(finLogs).toHaveLength(1);
     expect(finLogs[0]).toContain("compaction advice error (fail-open):");
   });
+
+  it("finalizeCompactionAdvice stamps statusTimestamp so runStatusRows keeps same-second advice rows", () => {
+    vi.useFakeTimers();
+    try {
+      vi.setSystemTime(new Date("2026-12-15T15:32:29.456Z"));
+      const startAt = statusTimestamp();
+      expect(startAt).toBe("2026-12-15T15:32:29Z");
+
+      fs.appendFileSync(
+        statusPath,
+        appendLine({ type: "workflow-started", workflow: "build", at: startAt }),
+      );
+
+      const session = chatFingerprint("antigravity", "conv-same-second");
+      const logs: string[] = [];
+      const line = finalizeCompactionAdvice(
+        {
+          kind: "advised",
+          sentence: formatCompactionSentence("4", 312480, 300000),
+          stepLabel: "4",
+          platform: "antigravity",
+          session,
+          size: 312480,
+          window: 300000,
+        },
+        {
+          statusPath,
+          workflow: "build",
+          step: "build-group",
+          commentPosted: true,
+          log: (m: string) => logs.push(m),
+        },
+      );
+
+      expect(line).not.toBeNull();
+      expect(logs).toEqual([]);
+
+      const rows = readJsonl(statusPath);
+      expect(rows).toHaveLength(2);
+      expect(rows[1]?.at).toBe(startAt);
+
+      const kept = runStatusRows(readStatusEvents(statusPath), "build", startAt);
+      expect(kept.map((r) => r.type)).toEqual(["workflow-started", "compaction-advice"]);
+    } finally {
+      vi.useRealTimers();
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/compaction-advice.ts b/.bkit/core/engine/commands/workflow/compaction-advice.ts
index 79cbd2978..21638687b 100644
--- a/.bkit/core/engine/commands/workflow/compaction-advice.ts
+++ b/.bkit/core/engine/commands/workflow/compaction-advice.ts
@@ -10,6 +10,7 @@ import { rebasePaused } from "../../ledgers/journal.js";
 import {
   COMPACTION_ADVICE_ROW,
   appendLine,
+  statusTimestamp,
   type CompactionAdviceRow,
   type StatusRow,
 } from "../../ledgers/status.js";
@@ -214,7 +215,7 @@ function buildAdviceRow(
   pending: PendingCompactionAdvice,
   opts: FinalizeCompactionAdviceOptions,
 ): CompactionAdviceRow | null {
-  const at = opts.now ?? new Date().toISOString();
+  const at = opts.now ?? statusTimestamp();
   if (pending.kind === "advised") {
     return {
       type: COMPACTION_ADVICE_ROW,
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 75c48cf12..818b191f4 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -1383,6 +1383,7 @@ describe("agentContextBlock", () => {
   const opencodeDbFile = (
     sessions: Array<{
       id: string;
+      parentId?: string | null;
       messages: Array<{
         id: string;
         seq: number;
@@ -1401,11 +1402,11 @@ describe("agentContextBlock", () => {
       create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
       time_updated integer, data text)`);
     const insSession = db.prepare(
-      "insert into session_v2 values (?, 'p', null, '/tmp/repo', 't', '2.1.2', 'build', ?, ?, ?, 'succeeded')",
+      "insert into session_v2 values (?, 'p', ?, '/tmp/repo', 't', '2.1.2', 'build', ?, ?, ?, 'succeeded')",
     );
     const insMsg = db.prepare("insert into session_message values (?, ?, 'assistant', ?, ?, ?, ?)");
     for (const s of sessions) {
-      insSession.run(s.id, T0, T0 + 10_000, T0 + 10_000);
+      insSession.run(s.id, s.parentId ?? null, T0, T0 + 10_000, T0 + 10_000);
       for (const m of s.messages) {
         insMsg.run(
           m.id,
@@ -1679,6 +1680,120 @@ describe("agentContextBlock", () => {
       byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
     });
   });
+
+  it("agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent", () => {
+    const parentId = "ses_parent";
+    const forkId = "ses_fork";
+    const dbPath = opencodeDbFile([
+      {
+        id: parentId,
+        messages: [
+          {
+            id: "m_parent",
+            seq: 1,
+            time: T0 - 30_000,
+            input: 100_000,
+            cacheRead: 20_000,
+          },
+        ],
+      },
+      {
+        id: forkId,
+        parentId,
+        messages: [
+          {
+            id: "m_fork",
+            seq: 1,
+            time: T0 + 5_000,
+            input: 260_000,
+            cacheRead: 60_000,
+            cacheWrite: 40_000,
+          },
+        ],
+      },
+    ]);
+
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      { opencodeSessionId: forkId, opencodeDb: dbPath },
+      [chatFingerprint("opencode", forkId)],
+      undefined,
+      ["opencode"],
+      { rows: [], window: 300_000, overrideSet: false },
+    );
+
+    expect(block).toEqual({
+      host: "opencode",
+      byAgent: { orchestrator: { peak: 320_000, runs: 1 } },
+      windowCrossedAdvised: 0,
+      windowCrossedUnadvised: 1,
+      sizeUnreadable: 0,
+    });
+  });
+
+  const pbVarint = (n: number) => {
+    const out: number[] = [];
+    let rem = n;
+    do {
+      let b = rem % 128;
+      rem = Math.floor(rem / 128);
+      if (rem) b |= 128;
+      out.push(b);
+    } while (rem);
+    return Buffer.from(out);
+  };
+  const pbEncode = (...fields: Array<[number, number | string | Buffer]>): Buffer =>
+    Buffer.concat(
+      fields.map(([f, v]) => {
+        if (typeof v === "number") return Buffer.concat([pbVarint(f * 8), pbVarint(v)]);
+        const b = Buffer.isBuffer(v) ? v : Buffer.from(String(v));
+        return Buffer.concat([pbVarint(f * 8 + 2), pbVarint(b.length), b]);
+      }),
+    );
+  const pbTimestamp = (t: number): Buffer =>
+    pbEncode([1, Math.floor(t / 1000)], [2, (t % 1000) * 1e6]);
+
+  it("agentContextBlock classifies an Antigravity db chat with tokenless gen_metadata as sizeUnreadable instead of peak 0", () => {
+    const CHAT_ID = "f0f0f0f0-1111-2222-3333-444455556666";
+    const appDataDir = tmp();
+    const dbFile = path.join(appDataDir, "conversations", `${CHAT_ID}.db`);
+    fs.mkdirSync(path.dirname(dbFile), { recursive: true });
+    const db = new DatabaseSync(dbFile);
+    db.exec(`create table steps (idx integer primary key, step_type integer, status integer, metadata blob, step_payload blob);
+      create table gen_metadata (idx integer primary key, data blob, size integer);
+      create table trajectory_metadata_blob (id text primary key, data blob)`);
+    db.prepare("insert into trajectory_metadata_blob values ('main', ?)").run(
+      pbEncode([2, pbTimestamp(T0 + 1_000)], [6, CHAT_ID]),
+    );
+    db.prepare("insert into steps values (0, 15, 3, ?, ?)").run(
+      pbEncode([1, pbTimestamp(T0 + 5_000)]),
+      pbEncode([20, pbEncode([3, "done"])]),
+    );
+    // gen_metadata with model (1.19) and step idx (2), but no token block (1.4.*).
+    db.prepare("insert into gen_metadata values (0, ?, 0)").run(
+      pbEncode([1, pbEncode([19, "gemini-3.5-pro"])], [2, 0]),
+    );
+    db.close();
+
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      { conversationId: CHAT_ID, appDataDir },
+      [chatFingerprint("antigravity", CHAT_ID)],
+      undefined,
+      ["antigravity"],
+      { rows: [], window: 300_000, overrideSet: false },
+    );
+
+    expect(block).toEqual({
+      host: "antigravity",
+      byAgent: {},
+      windowCrossedAdvised: 0,
+      windowCrossedUnadvised: 0,
+      sizeUnreadable: 1,
+    });
+  });
 });
 
 describe("claudeTranscripts", () => {
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 72af6f153..0275c2e9c 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -600,10 +600,10 @@ interface RunCalls {
 
 /**
  * The run's model calls of one chat's records: `[ms, context]` each.
- * Skips `model-call` records with `tokens: null` (counting them in `tokenless` so `no-tokens`
- * chats classify as `sizeUnreadable` instead of `peak: 0`). Computes `input + cacheRead` for
- * `antigravity` and `opencode` (matching live readers) and `input + cacheWrite + cacheRead` for
- * `claude-code`.
+ * Skips `model-call` records with `tokens: null` (or `tokens.input === null` on `antigravity`/
+ * `opencode`), counting them in `tokenless` so `no-tokens` chats classify as `sizeUnreadable`
+ * instead of `peak: 0`. Computes `input + cacheRead` for `antigravity` and `opencode` (matching
+ * live readers) and `input + cacheWrite + cacheRead` for `claude-code`.
  */
 function callsInRun(
   records: readonly ChatRecord[],
@@ -616,7 +616,7 @@ function callsInRun(
   for (const r of records) {
     if (r.kind !== "model-call" || r.time === null || r.time < startMs || r.time > endMs) continue;
     const t = r.tokens;
-    if (t === null) {
+    if (t === null || (host !== "claude-code" && t.input === null)) {
       tokenless++;
       continue;
     }
@@ -696,30 +696,56 @@ function hostContextBlock(
   const byAgent: ContextBlock["byAgent"] = {};
   const peakBySession = new Map<string, number>();
   const entrySessions = new Set<string>();
+  const linkedSessions = new Set<string>(wanted);
+  if (chatId !== null) linkedSessions.add(chatFingerprint(host, chatId));
+  if (compaction !== undefined) {
+    for (const r of compaction.rows) {
+      if (typeof r.session !== "string" || r.platform !== host) continue;
+      if (r.type === "session" || r.type === COMPACTION_ADVICE_ROW) {
+        linkedSessions.add(r.session);
+      }
+    }
+  }
   for (const entry of entries) {
-    const fp = chatFingerprint(host, entry.id);
-    entrySessions.add(fp);
-    let chat: ChatContents;
-    try {
-      chat = readChatSync(entry);
-    } catch (err) {
-      log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
+    if (host === "claude-code") {
+      let chat: ChatContents;
+      try {
+        chat = readChatSync(entry);
+      } catch (err) {
+        log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
+        continue;
+      }
+      for (const sub of chat.subs) {
+        const inRun = callsInRun(sub.records, startMs, endMs, host);
+        if (inRun.calls.length === 0) continue;
+        const peak = Math.max(...inRun.calls.map(([, c]) => c));
+        const a = (byAgent[sub.agent || "unknown"] ??= { peak: 0, runs: 0 });
+        a.runs++;
+        a.peak = Math.max(a.peak, peak);
+      }
       continue;
     }
-    const parts =
-      host === "claude-code"
-        ? chat.subs.map((sub) => ({ agent: sub.agent || "unknown", records: sub.records }))
-        : [{ agent: "orchestrator", records: chat.main }];
-    for (const part of parts) {
-      const inRun = callsInRun(part.records, startMs, endMs, host);
+
+    const matched = entry.members.filter((m) => linkedSessions.has(chatFingerprint(host, m.id)));
+    const membersToRead =
+      matched.length > 0 ? matched : entry.members.length > 0 ? [entry.members[0]] : [];
+    for (const member of membersToRead) {
+      const fp = chatFingerprint(host, member.id);
+      entrySessions.add(fp);
+      let records: ChatRecord[];
+      try {
+        records = member.read();
+      } catch (err) {
+        log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
+        continue;
+      }
+      const inRun = callsInRun(records, startMs, endMs, host);
       if (inRun.calls.length === 0) continue;
       const peak = Math.max(...inRun.calls.map(([, c]) => c));
-      const a = (byAgent[part.agent] ??= { peak: 0, runs: 0 });
+      const a = (byAgent.orchestrator ??= { peak: 0, runs: 0 });
       a.runs++;
       a.peak = Math.max(a.peak, peak);
-      if (host !== "claude-code") {
-        peakBySession.set(fp, Math.max(peakBySession.get(fp) ?? 0, peak));
-      }
+      peakBySession.set(fp, Math.max(peakBySession.get(fp) ?? 0, peak));
     }
   }
 
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 6ff10f62d..f9bfc2811 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -6852,4 +6852,48 @@ describe("bkit steps finish — compaction advice", () => {
     expect(gateRes.err).not.toContain("/compact");
     expect(readStatus(doneCwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
   });
+
+  it("steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory", async () => {
+    setupAgyEnv("conv-subdir-1", { input: 50_000, cacheRead: 150_000 });
+    const repoRoot = compactionRepo();
+    fs.writeFileSync(
+      path.join(repoRoot, "package.json"),
+      JSON.stringify({
+        name: "fixture",
+        bkit: { autoCompactWindow: 150_000, tracker: { default: "linear" } },
+      }),
+    );
+    const subDir = path.join(repoRoot, "docs");
+    git(repoRoot, "add", "package.json");
+    git(repoRoot, "commit", "-q", "-m", "lower compaction window");
+
+    const r = await run(subDir, [
+      "steps",
+      "finish",
+      "--file=plans/202610/logs/eng-9-x/status.jsonl",
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--group=1",
+      "--attempt=1",
+      "--agent=bkit-build-plan-verify",
+      "--artifact=plans/202610/logs/eng-9-x/verify-1.md",
+      "--message=chore(eng-9-x): plan-verify",
+      "--number=7",
+      "--title=Plan Verify",
+    ]);
+
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.progressLine).toContain(
+      "Step 7: context was 200,000 tokens, over the 150,000-token window. If you are present, run /compact in this chat; the workflow carries on.",
+    );
+    const adviceRows = readStatus(repoRoot).filter((row) => row.type === "compaction-advice");
+    expect(adviceRows).toHaveLength(1);
+    expect(adviceRows[0]).toMatchObject({
+      type: "compaction-advice",
+      result: "advised",
+      stepLabel: "7",
+      size: 200_000,
+      window: 150_000,
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index b41d1b300..f1274240b 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -2180,12 +2180,13 @@ async function finish(ctx: RunContext): Promise<number> {
     const activeRows =
       typeof startAt === "string" ? runStatusRows(readStatusEvents(file), workflow, startAt) : [];
     const chat = hostChat(process.env, undefined, ctx.log);
+    const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
     advice = prepareCompactionAdvice({
       chat,
       runRows: activeRows,
       step,
       stepLabel,
-      cwd: ctx.cwd,
+      cwd: top,
       env: process.env,
       log: ctx.log,
     });
diff --git a/.bkit/core/engine/shared/chats.test.ts b/.bkit/core/engine/shared/chats.test.ts
index f1000b7bc..868c3c1f5 100644
--- a/.bkit/core/engine/shared/chats.test.ts
+++ b/.bkit/core/engine/shared/chats.test.ts
@@ -1833,6 +1833,19 @@ describe("shared/chats: live context-size readers", () => {
     });
   });
 
+  it("readOpencodeContextSize returns unparseable instead of throwing when session_message schema lacks expected columns", () => {
+    const driftedDb = path.join(tmp, "oc-schema-drift", "opencode.db");
+    fs.mkdirSync(path.dirname(driftedDb), { recursive: true });
+    const db = new DatabaseSync(driftedDb);
+    db.exec("create table session_message (id text primary key, payload text)");
+    db.close();
+
+    expect(readOpencodeContextSize("ses_drift", { opencodeDb: driftedDb })).toEqual({
+      ok: false,
+      reason: "unparseable",
+    });
+  });
+
   it("listOpencode honors ListOptions.opencodeDb override for isolated testing", async () => {
     const customDb = path.join(tmp, "isolated-oc", "custom-opencode.db");
     const db = makeOpencodeDb(customDb);
diff --git a/.bkit/core/engine/shared/chats.ts b/.bkit/core/engine/shared/chats.ts
index 31b17889e..aed8b71d3 100644
--- a/.bkit/core/engine/shared/chats.ts
+++ b/.bkit/core/engine/shared/chats.ts
@@ -1657,19 +1657,26 @@ function agyRecords(
         .filter((v): v is number => typeof v === "number")
         .map((idx) => stepTime.get(idx))
         .find((t) => t !== undefined && Number.isFinite(t));
+      const input = nonNegSafeInt(pbNum(b, "1.4.2"));
+      const rawCacheRead = pbNum(b, "1.4.5");
+      const cacheRead = rawCacheRead === null ? null : nonNegSafeInt(rawCacheRead);
+      const tokens =
+        input !== null && (rawCacheRead === null || cacheRead !== null)
+          ? {
+              input,
+              cacheWrite: null,
+              cacheRead,
+              output: pbNum(b, "1.4.3"),
+              thinking: pbNum(b, "1.4.9"),
+            }
+          : null;
       o.call({
         id: `g${String(g.idx)}`,
         time: time ?? null,
         model,
         effort,
         agent,
-        tokens: {
-          input: pbNum(b, "1.4.2"),
-          cacheWrite: null,
-          cacheRead: pbNum(b, "1.4.5"),
-          output: pbNum(b, "1.4.3"),
-          thinking: pbNum(b, "1.4.9"),
-        },
+        tokens,
       });
     }
     for (const s of steps) {
@@ -2007,31 +2014,36 @@ export function readOpencodeContextSize(
 
   return withDbSync(dbFile, (db): ContextSizeResult => {
     if (!db) return { ok: false, reason: "unparseable" };
-    const tables = tableNames(db);
-    if (!tables.has("session_message")) return { ok: false, reason: "unparseable" };
-    const rows = db
-      .prepare(
-        "select data from session_message where session_id = ? and type = 'assistant' order by seq desc",
-      )
-      .all(sessionId);
-    let badJson = false;
-    for (const row of rows) {
-      const raw = typeof row.data === "string" ? row.data : "";
-      const r = parseJson(raw);
-      if (!r.ok || !isObj(r.value)) {
-        badJson = true;
-        continue;
+    try {
+      const tables = tableNames(db);
+      if (!tables.has("session_message")) return { ok: false, reason: "unparseable" };
+      const rows = db
+        .prepare(
+          "select data from session_message where session_id = ? and type = 'assistant' order by seq desc",
+        )
+        .all(sessionId);
+      let badJson = false;
+      for (const row of rows) {
+        const raw = typeof row.data === "string" ? row.data : "";
+        const r = parseJson(raw);
+        if (!r.ok || !isObj(r.value)) {
+          badJson = true;
+          continue;
+        }
+        const parsed = parseOpencodeMessageTokens(r.value);
+        if (parsed !== null) return { ok: true, size: parsed.total };
       }
-      const parsed = parseOpencodeMessageTokens(r.value);
-      if (parsed !== null) return { ok: true, size: parsed.total };
+      if (badJson) return { ok: false, reason: "unparseable" };
+      if (rows.length > 0) return { ok: false, reason: "no-tokens" };
+      const exists =
+        (tables.has("session_v2") &&
+          db.prepare("select 1 from session_v2 where id = ? limit 1").get(sessionId) !==
+            undefined) ||
+        db.prepare("select 1 from session_message where session_id = ? limit 1").get(sessionId) !==
+          undefined;
+      return { ok: false, reason: exists ? "no-tokens" : "missing" };
+    } catch {
+      return { ok: false, reason: "unparseable" };
     }
-    if (badJson) return { ok: false, reason: "unparseable" };
-    if (rows.length > 0) return { ok: false, reason: "no-tokens" };
-    const exists =
-      (tables.has("session_v2") &&
-        db.prepare("select 1 from session_v2 where id = ? limit 1").get(sessionId) !== undefined) ||
-      db.prepare("select 1 from session_message where session_id = ? limit 1").get(sessionId) !==
-        undefined;
-    return { ok: false, reason: exists ? "no-tokens" : "missing" };
   });
 }
diff --git a/dist/commands/workflow/compaction-advice.js b/dist/commands/workflow/compaction-advice.js
index 68577ba32..ac3b2ab62 100644
--- a/dist/commands/workflow/compaction-advice.js
+++ b/dist/commands/workflow/compaction-advice.js
@@ -5,7 +5,7 @@
 // never enters the workflow ESM import cycle.
 import fs from "node:fs";
 import { rebasePaused } from "../../ledgers/journal.js";
-import { COMPACTION_ADVICE_ROW, appendLine, } from "../../ledgers/status.js";
+import { COMPACTION_ADVICE_ROW, appendLine, statusTimestamp, } from "../../ledgers/status.js";
 import { chatFingerprint, readAntigravityContextSize, readOpencodeContextSize, } from "../../shared/chats.js";
 import { readBkitConfig } from "../../shared/settings.js";
 /** Canonical per-host compaction policy; held in parity with `.bkit/providers.md`. */
@@ -126,7 +126,7 @@ export function prepareCompactionAdvice(input) {
     }
 }
 function buildAdviceRow(pending, opts) {
-    const at = opts.now ?? new Date().toISOString();
+    const at = opts.now ?? statusTimestamp();
     if (pending.kind === "advised") {
         return {
             type: COMPACTION_ADVICE_ROW,
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 8bbe8ecb1..b93eda331 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -471,10 +471,10 @@ export function runHosts(rows) {
 }
 /**
  * The run's model calls of one chat's records: `[ms, context]` each.
- * Skips `model-call` records with `tokens: null` (counting them in `tokenless` so `no-tokens`
- * chats classify as `sizeUnreadable` instead of `peak: 0`). Computes `input + cacheRead` for
- * `antigravity` and `opencode` (matching live readers) and `input + cacheWrite + cacheRead` for
- * `claude-code`.
+ * Skips `model-call` records with `tokens: null` (or `tokens.input === null` on `antigravity`/
+ * `opencode`), counting them in `tokenless` so `no-tokens` chats classify as `sizeUnreadable`
+ * instead of `peak: 0`. Computes `input + cacheRead` for `antigravity` and `opencode` (matching
+ * live readers) and `input + cacheWrite + cacheRead` for `claude-code`.
  */
 function callsInRun(records, startMs, endMs, host) {
     const calls = [];
@@ -483,7 +483,7 @@ function callsInRun(records, startMs, endMs, host) {
         if (r.kind !== "model-call" || r.time === null || r.time < startMs || r.time > endMs)
             continue;
         const t = r.tokens;
-        if (t === null) {
+        if (t === null || (host !== "claude-code" && t.input === null)) {
             tokenless++;
             continue;
         }
@@ -545,31 +545,60 @@ function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compac
     const byAgent = {};
     const peakBySession = new Map();
     const entrySessions = new Set();
-    for (const entry of entries) {
-        const fp = chatFingerprint(host, entry.id);
-        entrySessions.add(fp);
-        let chat;
-        try {
-            chat = readChatSync(entry);
+    const linkedSessions = new Set(wanted);
+    if (chatId !== null)
+        linkedSessions.add(chatFingerprint(host, chatId));
+    if (compaction !== undefined) {
+        for (const r of compaction.rows) {
+            if (typeof r.session !== "string" || r.platform !== host)
+                continue;
+            if (r.type === "session" || r.type === COMPACTION_ADVICE_ROW) {
+                linkedSessions.add(r.session);
+            }
         }
-        catch (err) {
-            log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
+    }
+    for (const entry of entries) {
+        if (host === "claude-code") {
+            let chat;
+            try {
+                chat = readChatSync(entry);
+            }
+            catch (err) {
+                log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
+                continue;
+            }
+            for (const sub of chat.subs) {
+                const inRun = callsInRun(sub.records, startMs, endMs, host);
+                if (inRun.calls.length === 0)
+                    continue;
+                const peak = Math.max(...inRun.calls.map(([, c]) => c));
+                const a = (byAgent[sub.agent || "unknown"] ??= { peak: 0, runs: 0 });
+                a.runs++;
+                a.peak = Math.max(a.peak, peak);
+            }
             continue;
         }
-        const parts = host === "claude-code"
-            ? chat.subs.map((sub) => ({ agent: sub.agent || "unknown", records: sub.records }))
-            : [{ agent: "orchestrator", records: chat.main }];
-        for (const part of parts) {
-            const inRun = callsInRun(part.records, startMs, endMs, host);
+        const matched = entry.members.filter((m) => linkedSessions.has(chatFingerprint(host, m.id)));
+        const membersToRead = matched.length > 0 ? matched : entry.members.length > 0 ? [entry.members[0]] : [];
+        for (const member of membersToRead) {
+            const fp = chatFingerprint(host, member.id);
+            entrySessions.add(fp);
+            let records;
+            try {
+                records = member.read();
+            }
+            catch (err) {
+                log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
+                continue;
+            }
+            const inRun = callsInRun(records, startMs, endMs, host);
             if (inRun.calls.length === 0)
                 continue;
             const peak = Math.max(...inRun.calls.map(([, c]) => c));
-            const a = (byAgent[part.agent] ??= { peak: 0, runs: 0 });
+            const a = (byAgent.orchestrator ??= { peak: 0, runs: 0 });
             a.runs++;
             a.peak = Math.max(a.peak, peak);
-            if (host !== "claude-code") {
-                peakBySession.set(fp, Math.max(peakBySession.get(fp) ?? 0, peak));
-            }
+            peakBySession.set(fp, Math.max(peakBySession.get(fp) ?? 0, peak));
         }
     }
     const overrideSet = compaction?.overrideSet ?? src.overrideSet ?? false;
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 36f4188cf..ab21bf772 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -1804,12 +1804,13 @@ async function finish(ctx) {
         const startAt = fs.existsSync(file) ? activeRunStart(file, workflow)?.at : undefined;
         const activeRows = typeof startAt === "string" ? runStatusRows(readStatusEvents(file), workflow, startAt) : [];
         const chat = hostChat(process.env, undefined, ctx.log);
+        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         advice = prepareCompactionAdvice({
             chat,
             runRows: activeRows,
             step,
             stepLabel,
-            cwd: ctx.cwd,
+            cwd: top,
             env: process.env,
             log: ctx.log,
         });
diff --git a/dist/shared/chats.js b/dist/shared/chats.js
index 70833be1a..17da055a1 100644
--- a/dist/shared/chats.js
+++ b/dist/shared/chats.js
@@ -1432,19 +1432,25 @@ function agyRecords(file, rootDir, id, agent) {
                 .filter((v) => typeof v === "number")
                 .map((idx) => stepTime.get(idx))
                 .find((t) => t !== undefined && Number.isFinite(t));
+            const input = nonNegSafeInt(pbNum(b, "1.4.2"));
+            const rawCacheRead = pbNum(b, "1.4.5");
+            const cacheRead = rawCacheRead === null ? null : nonNegSafeInt(rawCacheRead);
+            const tokens = input !== null && (rawCacheRead === null || cacheRead !== null)
+                ? {
+                    input,
+                    cacheWrite: null,
+                    cacheRead,
+                    output: pbNum(b, "1.4.3"),
+                    thinking: pbNum(b, "1.4.9"),
+                }
+                : null;
             o.call({
                 id: `g${String(g.idx)}`,
                 time: time ?? null,
                 model,
                 effort,
                 agent,
-                tokens: {
-                    input: pbNum(b, "1.4.2"),
-                    cacheWrite: null,
-                    cacheRead: pbNum(b, "1.4.5"),
-                    output: pbNum(b, "1.4.3"),
-                    thinking: pbNum(b, "1.4.9"),
-                },
+                tokens,
             });
         }
         for (const s of steps) {
@@ -1769,32 +1775,38 @@ export function readOpencodeContextSize(sessionId, opts) {
     return withDbSync(dbFile, (db) => {
         if (!db)
             return { ok: false, reason: "unparseable" };
-        const tables = tableNames(db);
-        if (!tables.has("session_message"))
-            return { ok: false, reason: "unparseable" };
-        const rows = db
-            .prepare("select data from session_message where session_id = ? and type = 'assistant' order by seq desc")
-            .all(sessionId);
-        let badJson = false;
-        for (const row of rows) {
-            const raw = typeof row.data === "string" ? row.data : "";
-            const r = parseJson(raw);
-            if (!r.ok || !isObj(r.value)) {
-                badJson = true;
-                continue;
+        try {
+            const tables = tableNames(db);
+            if (!tables.has("session_message"))
+                return { ok: false, reason: "unparseable" };
+            const rows = db
+                .prepare("select data from session_message where session_id = ? and type = 'assistant' order by seq desc")
+                .all(sessionId);
+            let badJson = false;
+            for (const row of rows) {
+                const raw = typeof row.data === "string" ? row.data : "";
+                const r = parseJson(raw);
+                if (!r.ok || !isObj(r.value)) {
+                    badJson = true;
+                    continue;
+                }
+                const parsed = parseOpencodeMessageTokens(r.value);
+                if (parsed !== null)
+                    return { ok: true, size: parsed.total };
             }
-            const parsed = parseOpencodeMessageTokens(r.value);
-            if (parsed !== null)
-                return { ok: true, size: parsed.total };
+            if (badJson)
+                return { ok: false, reason: "unparseable" };
+            if (rows.length > 0)
+                return { ok: false, reason: "no-tokens" };
+            const exists = (tables.has("session_v2") &&
+                db.prepare("select 1 from session_v2 where id = ? limit 1").get(sessionId) !==
+                    undefined) ||
+                db.prepare("select 1 from session_message where session_id = ? limit 1").get(sessionId) !==
+                    undefined;
+            return { ok: false, reason: exists ? "no-tokens" : "missing" };
         }
-        if (badJson)
+        catch {
             return { ok: false, reason: "unparseable" };
-        if (rows.length > 0)
-            return { ok: false, reason: "no-tokens" };
-        const exists = (tables.has("session_v2") &&
-            db.prepare("select 1 from session_v2 where id = ? limit 1").get(sessionId) !== undefined) ||
-            db.prepare("select 1 from session_message where session_id = ? limit 1").get(sessionId) !==
-                undefined;
-        return { ok: false, reason: exists ? "no-tokens" : "missing" };
+        }
     });
 }
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 5c5e1e907..412a7f9d8 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -746,3 +746,4 @@
 {"schema":3,"ts":1797301794011,"firstTs":1797301794011,"updates":1,"kind":"deferral","key":"1188-guardrails-hard-deny-owner-answer-in-managed-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1188","#1153",".bkit/core/hooks/guardrails-tiers.js","1143-decisions-apply-by-owner-hard-deny-only-in-managed-run","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope"],"type":"issue","category":"security","severity":"LOW","reason":"scope-declared","summary":"Hard-denying bkit status row --type=owner-answer --field=by=owner in managed-run guardrails hooks belongs with #1153 rather than #1188.","description":"Issue #1188 enforces owner-only escalate allowance grants in bkit counters grant by refusing owner-answer rows with by=manager under Agents mean well. Mirroring 1143-decisions-apply-by-owner-hard-deny-only-in-managed-run as a hard-deny hook rule in .bkit/core/hooks/guardrails-tiers.js belongs with the managed-run answer-authority matrix in #1153.","remediation":"Evaluate and add any managed-run guardrails hard-deny rule for status row --type=owner-answer --field=by=owner when implementing #1153.","status":"OPEN"}
 {"schema":3,"ts":1797301794012,"firstTs":1797301794012,"updates":1,"kind":"deferral","key":"1188-harvest-run-row-unsticks-fields","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1188","scripts/harvest/bkit-harvest.mjs","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope"],"type":"feature","category":"observability","severity":"LOW","reason":"scope-declared","summary":"Duplicating unstick episode parsing inside scripts/harvest/bkit-harvest.mjs raw run rows is excluded from #1188 because harvest/stats.md already renders outcome.unsticks via renderStatsMarkdown.","description":"bkit workflows close persists outcome.unsticks into .bkit/stats.jsonl, and scripts/harvest/bkit-harvest.mjs already invokes renderStatsMarkdown over outcome rows for harvest/stats.md. Adding duplicate unstick fields to raw harvest run rows is unnecessary for #1188.","remediation":"Add unstick fields to harvest run rows only if a future cross-repo run-level query needs per-episode data independent of outcome rows.","status":"OPEN"}
 {"schema":3,"ts":1797309322661,"firstTs":1797309322661,"updates":1,"kind":"deferral","key":"1240-break-preexisting-workflow-esm-cycle","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1240","docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-1.md","docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-v2-reviewed.md",".bkit/core/engine/commands/workflow/run-facts.ts",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/engine/commands/workflow/steps.ts","workflow-ledgers-importing-tests-closes-a-steps-cycle"],"type":"issue","category":"architecture","severity":"LOW","reason":"own-cycle","summary":"Break the pre-existing run-facts.ts -> tests.ts -> steps.ts -> run-facts.ts ESM import cycle in a dedicated refactor outside #1240.","description":"Breaking the pre-existing ESM cycle across run-facts.ts, tests.ts, steps.ts, and context.ts requires extracting shared workflow helpers and re-verifying module initialization order across all workflow commands, making it plan-sized work separate from #1240. Plan #1240 keeps compaction-advice.ts strictly below run-facts.ts with zero command-module imports so it never enters the cycle.","remediation":"Run a dedicated refactor cycle to extract shared workflow primitives out of steps.ts, tests.ts, and run-facts.ts and add an acyclic import test across commands/workflow/.","source":"docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-1.md","status":"OPEN"}
+{"schema":3,"ts":1797348728506,"firstTs":1797348728506,"updates":1,"kind":"deferral","key":"1240-chat-compaction-recommendation-challenge-low-bkit-core-engine-commands-workflow-steps-ts-2269-b9629308","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1240-chat-compaction-recommendation"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Invoking `steps finish` before `status.jsonl` (or its parent directory) exists either drops the advice row via `ENOENT` while still advising on `progressLine` or skips rollback on commit failure because `preAdviceSize` is `null`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:2269: Invoking `steps finish` before `status.jsonl` (or its parent directory) exists either drops the advice row via `ENOENT` while still advising on `progressLine` or skips rollback on commit failure because `preAdviceSize` is `null`. Done when: `finalizeCompactionAdvice` creates the parent directory of `statusPath` before appending (matching `writeStepRow`), and `rollbackAdviceRow` tracks whether `status.jsonl` existed prior to `finalizeCompactionAdvice` (removing the newly created file when its full contents match `appendedAdviceLine` on rollback) so a failed commit leaves no orphaned `compaction-advice` row on disk","source":".bkit/core/engine/commands/workflow/steps.ts:2269","status":"OPEN"}
