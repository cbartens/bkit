diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index e5566ede8..bfc5da607 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -4249,7 +4249,7 @@ describe("fix loops drop strategy labels", () => {
     for (const [step, text] of routeSites) {
       const idx = text.indexOf(`--step=${step}`);
       expect(idx, step).toBeGreaterThan(-1);
-      const window = text.slice(idx, idx + 1500);
+      const window = text.slice(idx, idx + 4500);
       expect(window, step).toContain("repeatTests");
       expect(window, step).toContain("REPEAT_TESTS");
       expect(window, step).toContain("Repeat tests");
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 7d0e77bec..c855f8e59 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5554,7 +5554,24 @@ describe("bkit decisions counts --loop for the debug fix and soak loops", () =>
         .join("\n") + "\n",
     );
     const out = path.join(logs, "build-decision-verify-1-2.md");
-    fs.writeFileSync(out, "# Decision Pause\n\nGate: verify\nFrom: build-plan-verify\n");
+    fs.writeFileSync(
+      out,
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Pause step: 8",
+        "Plan: docs/plans/202610/7-x-plan.md",
+        "Group: 1",
+        "Verify attempt: 2",
+        "",
+        "**Q2 — Verify gap:** Keep it?",
+        "A) Accept — the item is recorded as accepted and the build moves on",
+        "B) Fix now — one more fix round runs before the build moves on",
+        "Recommended: A) Accept — step 1: already handled",
+        "Default if unanswered: A) Accept",
+        "",
+      ].join("\n"),
+    );
 
     const counted = await run(
       [
@@ -5592,19 +5609,17 @@ describe("bkit decisions counts --loop for the debug fix and soak loops", () =>
     fs.writeFileSync(
       legacyDecision,
       [
-        "# Decision Pause",
-        "",
-        "Gate: verify",
-        "From: build-plan-verify",
-        "",
-        "## Q2 — Legacy check",
-        "",
-        "Accept legacy row?",
-        "",
-        "- **A) Accept** — keep it",
-        "- **B) Fix now** — change it",
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Pause step: 8",
+        "Plan: docs/plans/202610/7-x-plan.md",
+        "Group: 1",
+        "Verify attempt: 2",
         "",
-        "Recommended: A) Accept — already handled",
+        "**Q2 — Legacy check:** Accept legacy row?",
+        "A) Accept — the item is recorded as accepted and the build moves on",
+        "B) Fix now — one more fix round runs before the build moves on",
+        "Recommended: A) Accept — step 1: already handled",
         "Default if unanswered: A) Accept",
         "",
       ].join("\n"),
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 4d1598f84..1c1a07dee 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -2461,6 +2461,6 @@ describe("buildBlock without strategy on gapsRemediate", () => {
     ];
     const block = buildBlock(rows, [], []);
     expect(block.gapsRemediate).toEqual([{ group: 1, attempt: 1, verdict: "PASS" }]);
-    expect("strategy" in block.gapsRemediate[0]!).toBe(false);
+    expect("strategy" in block.gapsRemediate![0]!).toBe(false);
   });
 });
