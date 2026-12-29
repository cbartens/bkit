diff --git a/.bkit/core/engine/tools/instructions.test.ts b/.bkit/core/engine/tools/instructions.test.ts
index 5db4c785c..2a8bf76a6 100644
--- a/.bkit/core/engine/tools/instructions.test.ts
+++ b/.bkit/core/engine/tools/instructions.test.ts
@@ -2426,34 +2426,38 @@ it("auto Linear failure fallback writes labels and state in separate calls", ()
   expect(calls[stateCall]).not.toContain("labels:");
 });
 
-it("retired strategy clauses stay recorded and synced carriers match instructions.md", () => {
-  const retiredNames = new Set(CLAUSES.filter((c) => c.fullyRetired).map((c) => c.name));
-  for (const name of [
-    "strategy-from-context",
-    "strategy-header-set",
-    "strategy-header-missing",
-    "workflow-strategy-read",
-    "workflow-strategy-held",
-    "workflow-strategy-row-held",
-  ]) {
-    expect(retiredNames.has(name), `${name} recorded as fullyRetired`).toBe(true);
-  }
+it(
+  "retired strategy clauses stay recorded and synced carriers match instructions.md",
+  CORPUS_CASE,
+  () => {
+    const retiredNames = new Set(CLAUSES.filter((c) => c.fullyRetired).map((c) => c.name));
+    for (const name of [
+      "strategy-from-context",
+      "strategy-header-set",
+      "strategy-header-missing",
+      "workflow-strategy-read",
+      "workflow-strategy-held",
+      "workflow-strategy-row-held",
+    ]) {
+      expect(retiredNames.has(name), `${name} recorded as fullyRetired`).toBe(true);
+    }
 
-  for (const name of [
-    "workflow-status",
-    "workflow-gate-source-modified",
-    "decision-record-owner-words",
-    "remediate-verdict-fail",
-    "steps-finish-derives",
-  ]) {
-    const entry = CLAUSES.find((c) => c.name === name);
-    expect(entry, name).toBeDefined();
-    expect(entry!.retired.length, `${name} retains retired wording`).toBeGreaterThan(0);
-    expect(entry!.texts.join("\n"), `${name} drops Strategy wording`).not.toMatch(
-      /Strategy|strategy|STANDARD|PIVOT|FINAL/,
-    );
-  }
+    for (const name of [
+      "workflow-status",
+      "workflow-gate-source-modified",
+      "decision-record-owner-words",
+      "remediate-verdict-fail",
+      "steps-finish-derives",
+    ]) {
+      const entry = CLAUSES.find((c) => c.name === name);
+      expect(entry, name).toBeDefined();
+      expect(entry!.retired.length, `${name} retains retired wording`).toBeGreaterThan(0);
+      expect(entry!.texts.join("\n"), `${name} drops Strategy wording`).not.toMatch(
+        /Strategy|strategy|STANDARD|PIVOT|FINAL/,
+      );
+    }
 
-  expect(checkClauses(CLAUSES, CORPUS)).toEqual([]);
-  expect(syncClauses(CLAUSES, CORPUS).size).toBe(0);
-});
+    expect(checkClauses(CLAUSES, CORPUS)).toEqual([]);
+    expect(syncClauses(CLAUSES, CORPUS).size).toBe(0);
+  },
+);
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 41e58ee3d..f25464386 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -158,3 +158,4 @@
 {"schema":3,"ts":1797319112919,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":3,"lastConfirmed":1797319112919}
 {"schema":3,"ts":1797375514303,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":16,"lastConfirmed":1797375514303}
 {"schema":3,"ts":1797378628126,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":12,"lastConfirmed":1797378628126}
+{"schema":3,"ts":1797396368282,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":17,"lastConfirmed":1797396368282}
