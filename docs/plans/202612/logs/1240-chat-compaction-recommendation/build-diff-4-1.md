diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 818b191f4..ae6c3577f 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -1794,6 +1794,89 @@ describe("agentContextBlock", () => {
       sizeUnreadable: 1,
     });
   });
+
+  it("agentContextBlock preserves unreadable recommend-once fallback block when closing Claude Code chat has no subagents", () => {
+    const CLAUDE_CHAT = "aaaa1313-1111-2222-3333-444455556666";
+    const MISSING_AGY = "bbbb1313-1111-2222-3333-444455556666";
+    const agyFp = chatFingerprint("antigravity", MISSING_AGY);
+    const emptyClaude = claudeDir([]);
+    const emptyAgy = antigravityDir([]);
+
+    const unreadableBlock = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      {
+        sessionId: CLAUDE_CHAT,
+        claudeDir: emptyClaude,
+        conversationId: undefined,
+        appDataDir: emptyAgy,
+      },
+      [agyFp],
+      undefined,
+      ["claude-code", "antigravity"],
+      {
+        rows: [
+          {
+            at: iso(T0 + 1000),
+            workflow: "build",
+            type: "session",
+            platform: "antigravity",
+            session: agyFp,
+          },
+        ],
+        window: 300_000,
+        overrideSet: false,
+      },
+    );
+
+    expect(unreadableBlock).toEqual({
+      host: "antigravity",
+      byAgent: {},
+      windowCrossedAdvised: 0,
+      windowCrossedUnadvised: 0,
+      sizeUnreadable: 1,
+    });
+
+    const advisedBlock = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      {
+        sessionId: CLAUDE_CHAT,
+        claudeDir: emptyClaude,
+        conversationId: undefined,
+        appDataDir: emptyAgy,
+      },
+      [agyFp],
+      undefined,
+      ["claude-code", "antigravity"],
+      {
+        rows: [
+          {
+            at: iso(T0 + 1500),
+            workflow: "build",
+            type: "compaction-advice",
+            step: "build-plan-tasks",
+            platform: "antigravity",
+            session: agyFp,
+            result: "advised",
+            size: 320_000,
+            window: 300_000,
+            posted: true,
+          },
+        ],
+        window: 300_000,
+        overrideSet: false,
+      },
+    );
+
+    expect(advisedBlock).toEqual({
+      host: "antigravity",
+      byAgent: {},
+      windowCrossedAdvised: 1,
+      windowCrossedUnadvised: 0,
+      sizeUnreadable: 0,
+    });
+  });
 });
 
 describe("claudeTranscripts", () => {
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 0275c2e9c..bf3607151 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -840,14 +840,18 @@ export function agentContextBlock(
   ): ContextBlock | undefined => {
     const primary = block(primaryHost, primaryId);
     if (hasAgents(primary)) return primary;
+    let fallbackUnreadable: ContextBlock | undefined;
     if (wanted.size > 0) {
       for (const fb of fallbacks) {
         if (!named(fb)) continue;
         const candidate = block(fb, null);
         if (hasAgents(candidate)) return candidate;
+        if (candidate !== undefined && fallbackUnreadable === undefined) {
+          fallbackUnreadable = candidate;
+        }
       }
     }
-    return primary;
+    return primary ?? fallbackUnreadable;
   };
   if (src.sessionId !== undefined && src.sessionId !== "") {
     if (!SESSION_ID.test(src.sessionId)) return undefined;
diff --git a/DETAILS.md b/DETAILS.md
index ac0d4c6fe..8fc5e9503 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|583| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|585| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|493| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index b93eda331..729fc6ba9 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -684,6 +684,7 @@ export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts =
         const primary = block(primaryHost, primaryId);
         if (hasAgents(primary))
             return primary;
+        let fallbackUnreadable;
         if (wanted.size > 0) {
             for (const fb of fallbacks) {
                 if (!named(fb))
@@ -691,9 +692,12 @@ export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts =
                 const candidate = block(fb, null);
                 if (hasAgents(candidate))
                     return candidate;
+                if (candidate !== undefined && fallbackUnreadable === undefined) {
+                    fallbackUnreadable = candidate;
+                }
             }
         }
-        return primary;
+        return primary ?? fallbackUnreadable;
     };
     if (src.sessionId !== undefined && src.sessionId !== "") {
         if (!SESSION_ID.test(src.sessionId))
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 9e4ebcbf0..7a89ecce9 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -134,7 +134,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|583| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|585| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|493| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
@@ -507,6 +507,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_uninstall -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_commands_workflow_compaction_advice -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_open_decision
@@ -559,7 +560,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_challenge -->|7| n_bkit_core_engine_commands_workflow_counters
-  n_bkit_core_engine_commands_workflow_compaction_advice -->|7| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
