diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index c3037e6c7..04c5a8e36 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -1074,14 +1074,19 @@ function collectGroup4WorkflowSurfaces(
     }
 
     if (basename === "bkit-build.md") {
+      const ownerOverrideOrWaiverRe =
+        /\bwaiver\b|--by=(?:owner|manager)|hard[\s-]blocker|accepted by owner|owner(?:'s)?\s+approval|\*\*Accept\*\*\s+by\s+the\s+owner/i;
       const isAllowedAcceptVerifiedLine = (line: string): boolean =>
         /^\s*-\s+\*\*Accept \(verified\)\*\*/.test(line) &&
         /\bwrite no\b[^\n]*TEST EXCEPTION/i.test(line) &&
-        !/--by=manager|hard[\s-]blocker/i.test(line);
+        !ownerOverrideOrWaiverRe.test(line);
       const isAllowedAttendedUnprovenLine = (line: string): boolean =>
         /`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?\s+\*\*and\*\*\s+`?RUNTIME_HEADLESS`?\s*=\s*`?false`?/.test(
           line,
-        ) && !/TEST EXCEPTION|waiver|--by=manager|hard[\s-]blocker/i.test(line);
+        ) &&
+        /→[^\n]*\bstep 4\b/i.test(line) &&
+        !/TEST EXCEPTION/i.test(line) &&
+        !ownerOverrideOrWaiverRe.test(line);
       for (let i = 0; i < lines.length; i++) {
         const line = lines[i]!;
         if (/`?PAUSE_QUESTION`?\s*=\s*`?PLAN_REVIEW`?/.test(line)) {
@@ -1114,9 +1119,7 @@ function collectGroup4WorkflowSurfaces(
         } else if (
           /\*\*Accept\*\* by the owner|accepted by owner|Acceptances written only on the owner's approval|--by=(?:owner|manager)|hard blocker with options `Accept`/i.test(
             line,
-          ) &&
-          !isAllowedAttendedUnprovenLine(line) &&
-          !isAllowedAcceptVerifiedLine(line)
+          )
         ) {
           pushLine("workflow:build.hard-blocker-accept", i);
         }
@@ -2752,4 +2755,61 @@ describe("who-may-answer points", () => {
       ).toBeGreaterThanOrEqual(1);
     }
   });
+
+  it("Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION waivers or hard blockers even on Accept (verified) or attended UNPROVEN branch lines", () => {
+    const cases = [
+      {
+        name: "Accept (verified) delegating a TEST EXCEPTION waiver to manager",
+        content: [
+          "5. Apply each decision:",
+          "   - **Accept (verified)** (written by a manager) → write a `TEST EXCEPTION` waiver in the plan.",
+        ].join("\n"),
+      },
+      {
+        name: "Accept (verified) combining write-no-TEST-EXCEPTION with --by=owner manager delegation",
+        content: [
+          "5. Apply each decision:",
+          "   - **Accept (verified)** → the manager runs `--by=owner` to accept; write no `TEST EXCEPTION`.",
+        ].join("\n"),
+      },
+      {
+        name: "Accept (verified) combining write-no-TEST-EXCEPTION with accepted-by-owner manager delegation",
+        content: [
+          "5. Apply each decision:",
+          "   - **Accept (verified)** → `accepted by owner` or manager; write no `TEST EXCEPTION`.",
+        ].join("\n"),
+      },
+      {
+        name: "attended UNPROVEN line delegating a TEST EXCEPTION waiver to manager",
+        content: [
+          "3. Read the runtime:",
+          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → manager writes a `TEST EXCEPTION` waiver.",
+        ].join("\n"),
+      },
+      {
+        name: "attended UNPROVEN line delegating --by=owner to manager",
+        content: [
+          "3. Read the runtime:",
+          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → manager applies `--by=owner` to close the pause.",
+        ].join("\n"),
+      },
+      {
+        name: "attended UNPROVEN line delegating hard-blocker owner approval to manager",
+        content: [
+          "3. Read the runtime:",
+          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → Acceptances written only on the owner's approval or manager.",
+        ].join("\n"),
+      },
+    ];
+
+    for (const c of cases) {
+      const surfaces = collectGroup4WorkflowSurfaces([
+        { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: c.content },
+      ]);
+      expect(
+        findGroup4DelegationViolations(surfaces).length,
+        `${c.name} must produce at least one Group 4 violation`,
+      ).toBeGreaterThanOrEqual(1);
+    }
+  });
 });
