diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index ef2d773c6..241a31360 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -915,4 +915,107 @@ describe("runAnalysis — full report (WS4-T3)", () => {
       "[bkit-analysis] (workflow) Post-compaction rules re-reads: 3/4 (75.0%)",
     );
   });
+
+  it("resolves outcome compaction pairs from one scope and ignores non-integer compaction values", () => {
+    const scopeSplitPath = path.join(tmpDir, "scope-split-compactions.jsonl");
+    const splitOutcome = {
+      ...outcomeRow(1_700_000_080_000, 80, 2),
+      compactions: 0,
+      context: {
+        host: "claude-code",
+        byAgent: {},
+        compactionRulesRereads: 2,
+      },
+    };
+    fs.writeFileSync(scopeSplitPath, JSON.stringify(splitOutcome) + "\n", "utf-8");
+
+    const splitReport = runAnalysis([scopeSplitPath]);
+    expect(splitReport.reportLines.join("\n")).toContain(
+      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 0/0 (n/a)",
+    );
+
+    const nonIntegerPath = path.join(tmpDir, "non-integer-compactions.jsonl");
+    const fracCompactionsOutcome = {
+      ...outcomeRow(1_700_000_081_000, 60, 1),
+      compactions: 2.5,
+      compactionRulesRereads: 1,
+    };
+    const fracRereadsOutcome = {
+      ...outcomeRow(1_700_000_082_000, 65, 1),
+      compactions: 2,
+      compactionRulesRereads: 1.5,
+    };
+    const malformedNestedContextOutcome = {
+      ...outcomeRow(1_700_000_083_000, 70, 2),
+      compactions: 2,
+      compactionRulesRereads: 1,
+      context: {
+        host: "claude-code",
+        byAgent: {},
+        compactions: 1.5,
+      },
+    };
+    const malformedNestedUsageChat = {
+      schema: 3,
+      ts: 1_700_000_084_000,
+      kind: "chat",
+      key: "claude-code:non-int-chat-1",
+      repo: "cbartens/bkit",
+      bkit: { version: "4.1.4" },
+      by: { workflow: "build", step: "harvest" },
+      summary: "Chat row with non-integer nested compaction values.",
+      session: { platform: "claude-code", id: "non-int-chat-1" },
+      time: { start: 1_700_000_083_500, end: 1_700_000_084_000, totalMinutes: 1 },
+      issue: { id: null, all: [], mentioned: [] },
+      run: { parentShas: [] },
+      scan: { files: 1, bytes: 100, settled: true },
+      usage: {
+        total: {
+          turns: 2,
+          tokens: { input: 10, cacheWrite: 0, cacheRead: 0, output: 5, outputEst: 5, read: 10 },
+          context: { start: 10, peak: 20 },
+          compactions: 4,
+          compactionRulesRereads: 2,
+        },
+        main: {
+          turns: 2,
+          tokens: { input: 10, cacheWrite: 0, cacheRead: 0, output: 5, outputEst: 5, read: 10 },
+          context: { peak: 20 },
+          compactions: 1.5,
+          compactionRulesRereads: 1,
+          mix: {},
+        },
+      },
+      agents: {
+        byAgent: {
+          x: {
+            usage: {
+              turns: 0,
+              tokens: { input: 0, cacheWrite: 0, cacheRead: 0, output: 0, outputEst: 0, read: 0 },
+              context: { peak: 0 },
+              compactions: 2.5,
+              compactionRulesRereads: 1,
+            },
+          },
+        },
+      },
+    };
+    fs.writeFileSync(
+      nonIntegerPath,
+      [
+        fracCompactionsOutcome,
+        fracRereadsOutcome,
+        malformedNestedContextOutcome,
+        malformedNestedUsageChat,
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+      "utf-8",
+    );
+
+    const nonIntReport = runAnalysis([nonIntegerPath]);
+    expect(nonIntReport.reportLines.join("\n")).toContain(
+      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 0/0 (n/a)",
+    );
+  });
 });
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index e70d4adcb..40f15df91 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -23,6 +23,7 @@
 import {
   AGENT_CONTEXT_CAP,
   UNJUSTIFIED_REASON,
+  compactionBoundsProblem,
   foldFrom,
   type ChatPayload,
   type CompliancePayload,
@@ -490,7 +491,7 @@ interface CompactionPairScope {
 }
 
 function isObjectRecord(value: unknown): value is Record<string, unknown> {
-  return value !== null && typeof value === "object";
+  return value !== null && typeof value === "object" && !Array.isArray(value);
 }
 
 function measuredCompactionPair(scope: CompactionPairScope | undefined): [number, number] | null {
@@ -510,6 +511,98 @@ function measuredCompactionPair(scope: CompactionPairScope | undefined): [number
   return null;
 }
 
+function outcomeCompactionPair(r: OutcomeRow): [number, number] | null {
+  if (!isObjectRecord(r) || compactionBoundsProblem("outcome", r) !== undefined) {
+    return null;
+  }
+  if (
+    r.context !== undefined &&
+    (!isObjectRecord(r.context) ||
+      compactionBoundsProblem("outcome.context", r.context) !== undefined)
+  ) {
+    return null;
+  }
+  const scope =
+    r.compactions !== undefined || r.compactionRulesRereads !== undefined ? r : r.context;
+  return measuredCompactionPair(scope);
+}
+
+function chatAgentUsageBlocks(agents: unknown): Record<string, unknown>[] | null {
+  if (agents === undefined) return [];
+  if (!isObjectRecord(agents)) return null;
+  const byAgent = agents["byAgent"];
+  if (byAgent === undefined) return [];
+  if (!isObjectRecord(byAgent)) return null;
+  const blocks: Record<string, unknown>[] = [];
+  for (const [name, entry] of Object.entries(byAgent)) {
+    if (!isObjectRecord(entry)) return null;
+    const usage = entry["usage"];
+    if (usage === undefined) continue;
+    if (
+      !isObjectRecord(usage) ||
+      compactionBoundsProblem(`agents.byAgent.${name}.usage`, usage) !== undefined
+    ) {
+      return null;
+    }
+    blocks.push(usage);
+  }
+  return blocks;
+}
+
+function chatByRunValid(byRun: unknown): boolean {
+  if (byRun === undefined) return true;
+  if (!Array.isArray(byRun)) return false;
+  for (const [i, item] of byRun.entries()) {
+    if (!isObjectRecord(item) || compactionBoundsProblem(`usage.byRun[${i}]`, item) !== undefined) {
+      return false;
+    }
+  }
+  return true;
+}
+
+function componentSumMatches(
+  totalVal: number,
+  parts: Record<string, unknown>[],
+  key: "compactions" | "compactionRulesRereads",
+): boolean {
+  if (!parts.some((p) => p[key] !== undefined)) return true;
+  let sum = 0;
+  for (const p of parts) {
+    const v = p[key];
+    if (v === undefined) continue;
+    if (typeof v !== "number" || !Number.isInteger(v) || v < 0) return false;
+    sum += v;
+  }
+  return sum === totalVal;
+}
+
+function chatCompactionPair(c: ChatRow): [number, number] | null {
+  if (!isObjectRecord(c.usage)) return null;
+  const total = c.usage["total"];
+  if (!isObjectRecord(total) || compactionBoundsProblem("usage.total", total) !== undefined) {
+    return null;
+  }
+  const main = c.usage["main"];
+  if (
+    main !== undefined &&
+    (!isObjectRecord(main) || compactionBoundsProblem("usage.main", main) !== undefined)
+  ) {
+    return null;
+  }
+  if (!chatByRunValid(c.usage["byRun"])) return null;
+  const agentBlocks = chatAgentUsageBlocks(c.agents);
+  if (agentBlocks === null) return null;
+  const pair = measuredCompactionPair({
+    compactions: total["compactions"],
+    compactionRulesRereads: total["compactionRulesRereads"],
+  });
+  if (!pair) return null;
+  const parts = [...(main ? [main] : []), ...agentBlocks];
+  if (!componentSumMatches(pair[0], parts, "compactions")) return null;
+  if (!componentSumMatches(pair[1], parts, "compactionRulesRereads")) return null;
+  return pair;
+}
+
 /** Sum post-compaction `.agents/rules.md` re-reads across outcome and optional chat rows. */
 export function computeCompactionRereads(
   outcomeRows: OutcomeRow[],
@@ -518,22 +611,14 @@ export function computeCompactionRereads(
   let compactions = 0;
   let rereads = 0;
   for (const r of outcomeRows) {
-    const scope =
-      r.compactions !== undefined || r.compactionRulesRereads !== undefined ? r : r.context;
-    const pair = measuredCompactionPair(scope);
+    const pair = outcomeCompactionPair(r);
     if (pair) {
       compactions += pair[0];
       rereads += pair[1];
     }
   }
   for (const c of chatRows) {
-    if (!isObjectRecord(c.usage)) continue;
-    const total = c.usage["total"];
-    if (!isObjectRecord(total)) continue;
-    const pair = measuredCompactionPair({
-      compactions: total["compactions"],
-      compactionRulesRereads: total["compactionRulesRereads"],
-    });
+    const pair = chatCompactionPair(c);
     if (pair) {
       compactions += pair[0];
       rereads += pair[1];
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index f49d991a7..b223068c0 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -3411,3 +3411,76 @@ describe("queryLedger — composite stats identity on empty or blank key fields"
     expect(queryLedger(raw, { key: "" }).rows).toEqual([]);
   });
 });
+
+describe("validate — compactionRulesRereads requires compactions", () => {
+  it("rejects compactionRulesRereads when compactions is omitted", () => {
+    expect(
+      validate(
+        outcomeEvent({
+          ts: 6_101,
+          run: { parentSha: "sha-no-comp" },
+          compactionRulesRereads: 2,
+        }),
+      ).ok,
+    ).toBe(false);
+    expect(
+      validate(
+        chatEvent("claude-code:no-comp", {
+          usage: {
+            total: { compactionRulesRereads: 2 },
+            main: { compactionRulesRereads: 2 },
+          },
+        }),
+      ).ok,
+    ).toBe(false);
+
+    expect(validate(outcomeEvent({ ts: 6_102, run: { parentSha: "sha-legacy-ok" } }))).toEqual({
+      ok: true,
+    });
+    expect(
+      validate(
+        chatEvent("claude-code:legacy-ok", {
+          usage: { total: { compactions: 2 }, main: { compactions: 2 } },
+        }),
+      ),
+    ).toEqual({ ok: true });
+  });
+
+  it("rejects compactionRulesRereads when compactions is omitted on outcome and chat rows", () => {
+    const cases = [
+      outcomeEvent({
+        ts: 6_201,
+        run: { parentSha: "sha-orphan-out" },
+        compactionRulesRereads: 2,
+      }),
+      outcomeEvent({
+        ts: 6_202,
+        run: { parentSha: "sha-orphan-ctx" },
+        context: { host: "claude-code", byAgent: {}, compactionRulesRereads: 2 },
+      }),
+      chatEvent("claude-code:orphan-total", {
+        usage: {
+          total: { compactionRulesRereads: 2 },
+          main: { compactions: 2, compactionRulesRereads: 2 },
+        },
+      }),
+      chatEvent("claude-code:orphan-main", {
+        usage: {
+          main: { compactionRulesRereads: 2 },
+        },
+      }),
+      chatEvent("claude-code:orphan-agent", {
+        agents: {
+          total: { n: 1, errors: 0 },
+          byAgent: { x: { n: 1, errors: 0, usage: { compactionRulesRereads: 2 } } },
+        },
+      }),
+    ];
+
+    for (const row of cases) {
+      const res = validate(row);
+      expect(res.ok).toBe(false);
+      expect(res.reason).toContain(".compactions");
+    }
+  });
+});
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 9a911371e..baa71fbdc 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -1590,7 +1590,10 @@ function isNonNegInt(v: unknown): v is number {
   return typeof v === "number" && Number.isInteger(v) && v >= 0;
 }
 
-function compactionBoundsProblem(label: string, obj: Obj): string | undefined {
+export function compactionBoundsProblem(
+  label: string,
+  obj: Record<string, unknown>,
+): string | undefined {
   const comp = obj["compactions"];
   const rereads = obj["compactionRulesRereads"];
   if (comp !== undefined && !isNonNegInt(comp)) {
@@ -1600,7 +1603,10 @@ function compactionBoundsProblem(label: string, obj: Obj): string | undefined {
   if (!isNonNegInt(rereads)) {
     return `${label}.compactionRulesRereads must be a non-negative integer`;
   }
-  if (comp !== undefined && rereads > comp) {
+  if (comp === undefined) {
+    return `${label}.compactionRulesRereads requires ${label}.compactions`;
+  }
+  if (rereads > comp) {
     return `${label}.compactionRulesRereads (${rereads}) cannot exceed ${label}.compactions (${comp})`;
   }
   return undefined;
@@ -1923,6 +1929,14 @@ export function validate(event: unknown): ValidationResult {
           if (prob !== undefined) return { ok: false, reason: prob };
         }
       }
+      if (Array.isArray(chatUsage["byRun"])) {
+        for (const [i, block] of chatUsage["byRun"].entries()) {
+          if (isObj(block)) {
+            const prob = compactionBoundsProblem(`usage.byRun[${i}]`, block);
+            if (prob !== undefined) return { ok: false, reason: prob };
+          }
+        }
+      }
     }
     const chatByAgent = field(e, "agents", "byAgent");
     if (isObj(chatByAgent)) {
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index e8b5b2e3f..be6527470 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -19,7 +19,7 @@
 //
 // All computation is advisory + inform-only; never gates any workflow.
 // See DE-34 for the shared-entrypoint + crash-isolation contract.
-import { AGENT_CONTEXT_CAP, UNJUSTIFIED_REASON, foldFrom, } from "../ledgers/telemetry.js";
+import { AGENT_CONTEXT_CAP, UNJUSTIFIED_REASON, compactionBoundsProblem, foldFrom, } from "../ledgers/telemetry.js";
 // ---------------------------------------------------------------------------
 // Counts / rates summary
 // ---------------------------------------------------------------------------
@@ -274,7 +274,7 @@ export function computeDeferralDiscipline(rows) {
         a.writer.localeCompare(b.writer));
 }
 function isObjectRecord(value) {
-    return value !== null && typeof value === "object";
+    return value !== null && typeof value === "object" && !Array.isArray(value);
 }
 function measuredCompactionPair(scope) {
     if (!scope)
@@ -291,28 +291,112 @@ function measuredCompactionPair(scope) {
     }
     return null;
 }
+function outcomeCompactionPair(r) {
+    if (!isObjectRecord(r) || compactionBoundsProblem("outcome", r) !== undefined) {
+        return null;
+    }
+    if (r.context !== undefined &&
+        (!isObjectRecord(r.context) ||
+            compactionBoundsProblem("outcome.context", r.context) !== undefined)) {
+        return null;
+    }
+    const scope = r.compactions !== undefined || r.compactionRulesRereads !== undefined ? r : r.context;
+    return measuredCompactionPair(scope);
+}
+function chatAgentUsageBlocks(agents) {
+    if (agents === undefined)
+        return [];
+    if (!isObjectRecord(agents))
+        return null;
+    const byAgent = agents["byAgent"];
+    if (byAgent === undefined)
+        return [];
+    if (!isObjectRecord(byAgent))
+        return null;
+    const blocks = [];
+    for (const [name, entry] of Object.entries(byAgent)) {
+        if (!isObjectRecord(entry))
+            return null;
+        const usage = entry["usage"];
+        if (usage === undefined)
+            continue;
+        if (!isObjectRecord(usage) ||
+            compactionBoundsProblem(`agents.byAgent.${name}.usage`, usage) !== undefined) {
+            return null;
+        }
+        blocks.push(usage);
+    }
+    return blocks;
+}
+function chatByRunValid(byRun) {
+    if (byRun === undefined)
+        return true;
+    if (!Array.isArray(byRun))
+        return false;
+    for (const [i, item] of byRun.entries()) {
+        if (!isObjectRecord(item) || compactionBoundsProblem(`usage.byRun[${i}]`, item) !== undefined) {
+            return false;
+        }
+    }
+    return true;
+}
+function componentSumMatches(totalVal, parts, key) {
+    if (!parts.some((p) => p[key] !== undefined))
+        return true;
+    let sum = 0;
+    for (const p of parts) {
+        const v = p[key];
+        if (v === undefined)
+            continue;
+        if (typeof v !== "number" || !Number.isInteger(v) || v < 0)
+            return false;
+        sum += v;
+    }
+    return sum === totalVal;
+}
+function chatCompactionPair(c) {
+    if (!isObjectRecord(c.usage))
+        return null;
+    const total = c.usage["total"];
+    if (!isObjectRecord(total) || compactionBoundsProblem("usage.total", total) !== undefined) {
+        return null;
+    }
+    const main = c.usage["main"];
+    if (main !== undefined &&
+        (!isObjectRecord(main) || compactionBoundsProblem("usage.main", main) !== undefined)) {
+        return null;
+    }
+    if (!chatByRunValid(c.usage["byRun"]))
+        return null;
+    const agentBlocks = chatAgentUsageBlocks(c.agents);
+    if (agentBlocks === null)
+        return null;
+    const pair = measuredCompactionPair({
+        compactions: total["compactions"],
+        compactionRulesRereads: total["compactionRulesRereads"],
+    });
+    if (!pair)
+        return null;
+    const parts = [...(main ? [main] : []), ...agentBlocks];
+    if (!componentSumMatches(pair[0], parts, "compactions"))
+        return null;
+    if (!componentSumMatches(pair[1], parts, "compactionRulesRereads"))
+        return null;
+    return pair;
+}
 /** Sum post-compaction `.agents/rules.md` re-reads across outcome and optional chat rows. */
 export function computeCompactionRereads(outcomeRows, chatRows = []) {
     let compactions = 0;
     let rereads = 0;
     for (const r of outcomeRows) {
-        const scope = r.compactions !== undefined || r.compactionRulesRereads !== undefined ? r : r.context;
-        const pair = measuredCompactionPair(scope);
+        const pair = outcomeCompactionPair(r);
         if (pair) {
             compactions += pair[0];
             rereads += pair[1];
         }
     }
     for (const c of chatRows) {
-        if (!isObjectRecord(c.usage))
-            continue;
-        const total = c.usage["total"];
-        if (!isObjectRecord(total))
-            continue;
-        const pair = measuredCompactionPair({
-            compactions: total["compactions"],
-            compactionRulesRereads: total["compactionRulesRereads"],
-        });
+        const pair = chatCompactionPair(c);
         if (pair) {
             compactions += pair[0];
             rereads += pair[1];
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index dcd2e9bbc..225422593 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -913,7 +913,7 @@ export function totalsProblem(row) {
 function isNonNegInt(v) {
     return typeof v === "number" && Number.isInteger(v) && v >= 0;
 }
-function compactionBoundsProblem(label, obj) {
+export function compactionBoundsProblem(label, obj) {
     const comp = obj["compactions"];
     const rereads = obj["compactionRulesRereads"];
     if (comp !== undefined && !isNonNegInt(comp)) {
@@ -924,7 +924,10 @@ function compactionBoundsProblem(label, obj) {
     if (!isNonNegInt(rereads)) {
         return `${label}.compactionRulesRereads must be a non-negative integer`;
     }
-    if (comp !== undefined && rereads > comp) {
+    if (comp === undefined) {
+        return `${label}.compactionRulesRereads requires ${label}.compactions`;
+    }
+    if (rereads > comp) {
         return `${label}.compactionRulesRereads (${rereads}) cannot exceed ${label}.compactions (${comp})`;
     }
     return undefined;
@@ -1241,6 +1244,15 @@ export function validate(event) {
                         return { ok: false, reason: prob };
                 }
             }
+            if (Array.isArray(chatUsage["byRun"])) {
+                for (const [i, block] of chatUsage["byRun"].entries()) {
+                    if (isObj(block)) {
+                        const prob = compactionBoundsProblem(`usage.byRun[${i}]`, block);
+                        if (prob !== undefined)
+                            return { ok: false, reason: prob };
+                    }
+                }
+            }
         }
         const chatByAgent = field(e, "agents", "byAgent");
         if (isObj(chatByAgent)) {
