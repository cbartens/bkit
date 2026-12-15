diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index ae6c3577f..cae98fd6e 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -1877,6 +1877,124 @@ describe("agentContextBlock", () => {
       sizeUnreadable: 0,
     });
   });
+
+  it("agentContextBlock lists compaction-advice sessions omitted from chats and counts recovered mid-step crossings", () => {
+    const CHAT_A = "aaaa1414-1111-2222-3333-444455556666";
+    const CHAT_B = "bbbb1414-1111-2222-3333-444455556666";
+    const CHAT_C = "cccc1414-1111-2222-3333-444455556666";
+    const CLAUDE_CHAT = "dddd1414-1111-2222-3333-444455556666";
+    const dir = antigravityDir([
+      { id: CHAT_A, lines: [plannerTurn(T0 + 1000, 100_000, 20_000)] },
+      { id: CHAT_B, lines: [plannerTurn(T0 + 2000, 300_000, 50_000)] },
+      { id: CHAT_C, lines: [plannerTurn(T0 + 3000, 270_000, 50_000)] },
+    ]);
+    const chatAFp = chatFingerprint("antigravity", CHAT_A);
+    const chatBFp = chatFingerprint("antigravity", CHAT_B);
+    const chatCFp = chatFingerprint("antigravity", CHAT_C);
+
+    // CHAT_B ran steps finish without a prior session row (omitted from chats), had an earlier
+    // unreadable row, and then recovered and crossed 350,000 tokens mid-step without advice.
+    const recoveredBlock = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      antigravitySrc(CHAT_A, dir),
+      [chatAFp],
+      undefined,
+      ["antigravity"],
+      {
+        rows: [
+          {
+            at: iso(T0 + 500),
+            workflow: "build",
+            type: "compaction-advice",
+            step: "build-plan-tests",
+            platform: "antigravity",
+            session: chatBFp,
+            result: "unreadable",
+            reason: "no-tokens",
+          },
+        ],
+        window: 300_000,
+        overrideSet: false,
+      },
+    );
+
+    expect(recoveredBlock).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 350_000, runs: 2 } },
+      windowCrossedAdvised: 0,
+      windowCrossedUnadvised: 1,
+      sizeUnreadable: 1,
+    });
+
+    const advisedRow = {
+      at: iso(T0 + 2500),
+      workflow: "build",
+      type: "compaction-advice",
+      step: "build-plan-tasks",
+      stepLabel: "Plan tasks",
+      platform: "antigravity",
+      session: chatCFp,
+      result: "advised",
+      size: 320_000,
+      window: 300_000,
+      posted: true,
+    };
+
+    // Run started without a chat ID and closed with no closing chat ID: chats is empty, but
+    // compaction.rows names an advised Antigravity chat.
+    const noClosingChatBlock = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      antigravitySrc(undefined, dir),
+      [],
+      undefined,
+      [],
+      {
+        rows: [advisedRow],
+        window: 300_000,
+        overrideSet: false,
+      },
+    );
+
+    expect(noClosingChatBlock).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 320_000, runs: 1 } },
+      windowCrossedAdvised: 1,
+      windowCrossedUnadvised: 0,
+      sizeUnreadable: 0,
+    });
+
+    // Cross-host fallback when closing Claude Code chat has no subagents, chats is empty, and
+    // hosts names only claude-code while compaction.rows names an advised Antigravity chat.
+    const emptyClaude = claudeDir([]);
+    const crossHostBlock = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      {
+        sessionId: CLAUDE_CHAT,
+        claudeDir: emptyClaude,
+        conversationId: undefined,
+        appDataDir: dir,
+      },
+      [],
+      undefined,
+      ["claude-code"],
+      {
+        rows: [advisedRow],
+        window: 300_000,
+        overrideSet: false,
+      },
+    );
+
+    expect(crossHostBlock).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 320_000, runs: 1 } },
+      windowCrossedAdvised: 1,
+      windowCrossedUnadvised: 0,
+      sizeUnreadable: 0,
+    });
+  });
 });
 
 describe("claudeTranscripts", () => {
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index bf3607151..62557f53a 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -671,6 +671,16 @@ function hostContextBlock(
   log: ((m: string) => void) | undefined,
   compaction: CompactionContextOptions | undefined,
 ): ContextBlock | undefined {
+  const linkedSessions = new Set<string>(wanted);
+  if (chatId !== null) linkedSessions.add(chatFingerprint(host, chatId));
+  if (compaction !== undefined) {
+    for (const r of compaction.rows) {
+      if (typeof r.session !== "string" || r.session === "" || r.platform !== host) continue;
+      if (r.type === "session" || r.type === COMPACTION_ADVICE_ROW) {
+        linkedSessions.add(r.session);
+      }
+    }
+  }
   let entries: ChatEntry[] = [];
   try {
     entries = listChatsSync(os.homedir(), {
@@ -685,7 +695,7 @@ function hostContextBlock(
         ? { opencodeDb: src.opencodeDb }
         : {}),
       run: {
-        sessions: [...wanted],
+        sessions: [...linkedSessions],
         start: startMs,
         ...(chatId === null ? {} : { chat: { platform: host, id: chatId } }),
       },
@@ -696,16 +706,6 @@ function hostContextBlock(
   const byAgent: ContextBlock["byAgent"] = {};
   const peakBySession = new Map<string, number>();
   const entrySessions = new Set<string>();
-  const linkedSessions = new Set<string>(wanted);
-  if (chatId !== null) linkedSessions.add(chatFingerprint(host, chatId));
-  if (compaction !== undefined) {
-    for (const r of compaction.rows) {
-      if (typeof r.session !== "string" || r.platform !== host) continue;
-      if (r.type === "session" || r.type === COMPACTION_ADVICE_ROW) {
-        linkedSessions.add(r.session);
-      }
-    }
-  }
   for (const entry of entries) {
     if (host === "claude-code") {
       let chat: ChatContents;
@@ -828,7 +828,19 @@ export function agentContextBlock(
   compaction?: CompactionContextOptions,
 ): ContextBlock | undefined {
   const wanted = new Set(chats);
-  const named = (host: ContextHost) => hosts.length === 0 || hosts.includes(host);
+  const compactionHosts = new Set<string>();
+  let hasCompactionSessions = false;
+  if (compaction !== undefined) {
+    for (const r of compaction.rows) {
+      if (r.type !== "session" && r.type !== COMPACTION_ADVICE_ROW) continue;
+      if (typeof r.session !== "string" || r.session === "") continue;
+      hasCompactionSessions = true;
+      if (typeof r.platform === "string" && r.platform !== "") compactionHosts.add(r.platform);
+    }
+  }
+  const hasLinkedChats = wanted.size > 0 || hasCompactionSessions;
+  const named = (host: ContextHost) =>
+    hosts.length === 0 || hosts.includes(host) || compactionHosts.has(host);
   const block = (host: ContextHost, chatId: string | null) =>
     hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compaction);
   const hasAgents = (b: ContextBlock | undefined): b is ContextBlock =>
@@ -841,7 +853,7 @@ export function agentContextBlock(
     const primary = block(primaryHost, primaryId);
     if (hasAgents(primary)) return primary;
     let fallbackUnreadable: ContextBlock | undefined;
-    if (wanted.size > 0) {
+    if (hasLinkedChats) {
       for (const fb of fallbacks) {
         if (!named(fb)) continue;
         const candidate = block(fb, null);
@@ -865,7 +877,7 @@ export function agentContextBlock(
     if (!SESSION_ID.test(src.opencodeSessionId)) return undefined;
     return pickWithFallback("opencode", src.opencodeSessionId, ["claude-code", "antigravity"]);
   }
-  if (wanted.size === 0) return undefined;
+  if (!hasLinkedChats) return undefined;
   let fallbackUnreadable: ContextBlock | undefined;
   for (const host of ["claude-code", "antigravity", "opencode"] as const) {
     if (!named(host)) continue;
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 729fc6ba9..4cc53aa7f 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -519,6 +519,18 @@ export function undeliveredCompactionAdvice(rows) {
 }
 /** The context block of one host's chats linked to the run, from `listChatsSync` and `readChatSync`. */
 function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compaction) {
+    const linkedSessions = new Set(wanted);
+    if (chatId !== null)
+        linkedSessions.add(chatFingerprint(host, chatId));
+    if (compaction !== undefined) {
+        for (const r of compaction.rows) {
+            if (typeof r.session !== "string" || r.session === "" || r.platform !== host)
+                continue;
+            if (r.type === "session" || r.type === COMPACTION_ADVICE_ROW) {
+                linkedSessions.add(r.session);
+            }
+        }
+    }
     let entries = [];
     try {
         entries = listChatsSync(os.homedir(), {
@@ -533,7 +545,7 @@ function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compac
                 ? { opencodeDb: src.opencodeDb }
                 : {}),
             run: {
-                sessions: [...wanted],
+                sessions: [...linkedSessions],
                 start: startMs,
                 ...(chatId === null ? {} : { chat: { platform: host, id: chatId } }),
             },
@@ -545,18 +557,6 @@ function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compac
     const byAgent = {};
     const peakBySession = new Map();
     const entrySessions = new Set();
-    const linkedSessions = new Set(wanted);
-    if (chatId !== null)
-        linkedSessions.add(chatFingerprint(host, chatId));
-    if (compaction !== undefined) {
-        for (const r of compaction.rows) {
-            if (typeof r.session !== "string" || r.platform !== host)
-                continue;
-            if (r.type === "session" || r.type === COMPACTION_ADVICE_ROW) {
-                linkedSessions.add(r.session);
-            }
-        }
-    }
     for (const entry of entries) {
         if (host === "claude-code") {
             let chat;
@@ -677,7 +677,21 @@ function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compac
  */
 export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts = [], compaction) {
     const wanted = new Set(chats);
-    const named = (host) => hosts.length === 0 || hosts.includes(host);
+    const compactionHosts = new Set();
+    let hasCompactionSessions = false;
+    if (compaction !== undefined) {
+        for (const r of compaction.rows) {
+            if (r.type !== "session" && r.type !== COMPACTION_ADVICE_ROW)
+                continue;
+            if (typeof r.session !== "string" || r.session === "")
+                continue;
+            hasCompactionSessions = true;
+            if (typeof r.platform === "string" && r.platform !== "")
+                compactionHosts.add(r.platform);
+        }
+    }
+    const hasLinkedChats = wanted.size > 0 || hasCompactionSessions;
+    const named = (host) => hosts.length === 0 || hosts.includes(host) || compactionHosts.has(host);
     const block = (host, chatId) => hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compaction);
     const hasAgents = (b) => b !== undefined && Object.keys(b.byAgent).length > 0;
     const pickWithFallback = (primaryHost, primaryId, fallbacks) => {
@@ -685,7 +699,7 @@ export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts =
         if (hasAgents(primary))
             return primary;
         let fallbackUnreadable;
-        if (wanted.size > 0) {
+        if (hasLinkedChats) {
             for (const fb of fallbacks) {
                 if (!named(fb))
                     continue;
@@ -714,7 +728,7 @@ export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts =
             return undefined;
         return pickWithFallback("opencode", src.opencodeSessionId, ["claude-code", "antigravity"]);
     }
-    if (wanted.size === 0)
+    if (!hasLinkedChats)
         return undefined;
     let fallbackUnreadable;
     for (const host of ["claude-code", "antigravity", "opencode"]) {
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 412a7f9d8..9474f1ae9 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -747,3 +747,4 @@
 {"schema":3,"ts":1797301794012,"firstTs":1797301794012,"updates":1,"kind":"deferral","key":"1188-harvest-run-row-unsticks-fields","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1188","scripts/harvest/bkit-harvest.mjs","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope"],"type":"feature","category":"observability","severity":"LOW","reason":"scope-declared","summary":"Duplicating unstick episode parsing inside scripts/harvest/bkit-harvest.mjs raw run rows is excluded from #1188 because harvest/stats.md already renders outcome.unsticks via renderStatsMarkdown.","description":"bkit workflows close persists outcome.unsticks into .bkit/stats.jsonl, and scripts/harvest/bkit-harvest.mjs already invokes renderStatsMarkdown over outcome rows for harvest/stats.md. Adding duplicate unstick fields to raw harvest run rows is unnecessary for #1188.","remediation":"Add unstick fields to harvest run rows only if a future cross-repo run-level query needs per-episode data independent of outcome rows.","status":"OPEN"}
 {"schema":3,"ts":1797309322661,"firstTs":1797309322661,"updates":1,"kind":"deferral","key":"1240-break-preexisting-workflow-esm-cycle","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1240","docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-1.md","docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-v2-reviewed.md",".bkit/core/engine/commands/workflow/run-facts.ts",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/engine/commands/workflow/steps.ts","workflow-ledgers-importing-tests-closes-a-steps-cycle"],"type":"issue","category":"architecture","severity":"LOW","reason":"own-cycle","summary":"Break the pre-existing run-facts.ts -> tests.ts -> steps.ts -> run-facts.ts ESM import cycle in a dedicated refactor outside #1240.","description":"Breaking the pre-existing ESM cycle across run-facts.ts, tests.ts, steps.ts, and context.ts requires extracting shared workflow helpers and re-verifying module initialization order across all workflow commands, making it plan-sized work separate from #1240. Plan #1240 keeps compaction-advice.ts strictly below run-facts.ts with zero command-module imports so it never enters the cycle.","remediation":"Run a dedicated refactor cycle to extract shared workflow primitives out of steps.ts, tests.ts, and run-facts.ts and add an acyclic import test across commands/workflow/.","source":"docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-1.md","status":"OPEN"}
 {"schema":3,"ts":1797348728506,"firstTs":1797348728506,"updates":1,"kind":"deferral","key":"1240-chat-compaction-recommendation-challenge-low-bkit-core-engine-commands-workflow-steps-ts-2269-b9629308","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1240-chat-compaction-recommendation"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Invoking `steps finish` before `status.jsonl` (or its parent directory) exists either drops the advice row via `ENOENT` while still advising on `progressLine` or skips rollback on commit failure because `preAdviceSize` is `null`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:2269: Invoking `steps finish` before `status.jsonl` (or its parent directory) exists either drops the advice row via `ENOENT` while still advising on `progressLine` or skips rollback on commit failure because `preAdviceSize` is `null`. Done when: `finalizeCompactionAdvice` creates the parent directory of `statusPath` before appending (matching `writeStepRow`), and `rollbackAdviceRow` tracks whether `status.jsonl` existed prior to `finalizeCompactionAdvice` (removing the newly created file when its full contents match `appendedAdviceLine` on rollback) so a failed commit leaves no orphaned `compaction-advice` row on disk","source":".bkit/core/engine/commands/workflow/steps.ts:2269","status":"OPEN"}
+{"schema":3,"ts":1797353244381,"firstTs":1797353244381,"updates":1,"kind":"deferral","key":"1240-chat-compaction-recommendation-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-644-e1597bcc","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1240-chat-compaction-recommendation"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A duplicate or out-of-order `advised` (`posted: false`) row after a `delivered` or `posted: true` row (e.g. from same-second `merge=union` duplication in `status.jsonl`) re-opens the session in `undeliveredCompactionAdvice` and emits a spurious undelivered warning at close","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/run-facts.ts:644: A duplicate or out-of-order `advised` (`posted: false`) row after a `delivered` or `posted: true` row (e.g. from same-second `merge=union` duplication in `status.jsonl`) re-opens the session in `undeliveredCompactionAdvice` and emits a spurious undelivered warning at close. Done when: `undeliveredCompactionAdvice` tracks delivered/posted sessions in a dedicated `Set<string>` (adding on `result === \"delivered\"` or `result === \"advised\"` with `posted === true`) and excludes every delivered session from the returned list regardless of row order, matching `prepareCompactionAdvice`'s order-independent `hasDelivered` check","source":".bkit/core/engine/commands/workflow/run-facts.ts:644","status":"OPEN"}
