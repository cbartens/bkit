diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index b0982d4e9..6a9a10f83 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -355,11 +355,26 @@ describe("disabled candidate evidence selection", () => {
   });
 
   it("validated challenge additions receive fresh coverage", () => {
-    const { input, current } = candidateFixture();
+    const { input, reviewed, current } = candidateFixture();
+    const challengeGroup = [
+      "<!-- bkit:group 2 start -->",
+      "### TASK GROUP 2: Challenge fix",
+      "",
+      "<!-- bkit:task 3 start -->",
+      "- [ ] **TASK 3:** Repair C1-1",
+      "  - **UPDATE:** `src/c.ts`: Repair C1-1.",
+      "  - **DONE WHEN:** C1-1 is fixed.",
+      "  - **TEST FIRST:** `src/c.test.ts` `repairs C1-1`",
+      "<!-- bkit:task 3 end -->",
+      "",
+      "<!-- bkit:group 2 end -->",
+    ].join("\n");
     write(
       CANDIDATE_PLAN,
-      candidatePlan() +
-        "\n<!-- bkit:group 2 start -->\n### TASK GROUP 2: Challenge fix\n<!-- bkit:task 3 start -->\n- [ ] **TASK 3:** Repair C1-1\n  - **UPDATE:** `src/c.ts`: Repair C1-1.\n  - **DONE WHEN:** C1-1 is fixed.\n  - **TEST FIRST:** `src/c.test.ts` `repairs C1-1`\n<!-- bkit:task 3 end -->\n<!-- bkit:group 2 end -->\n\n| repairs C1-1 | Unit | `src/c.test.ts` | 3 |\n",
+      candidatePlan().replace(
+        "<!-- bkit:group 1 end -->",
+        `<!-- bkit:group 1 end -->\n\n${challengeGroup}`,
+      ) + "| repairs C1-1 | Unit | `src/c.test.ts` | 3 |\n",
     );
     write("src/c.ts", "export const c = 1;\n");
     write(
@@ -393,7 +408,18 @@ describe("disabled candidate evidence selection", () => {
     const decision = `${LOG_DIR}/build-decision-challenge-1.md`;
     write(
       decision,
-      "Question: CHALLENGE\nFrom: challenge\n\n**Q1 — C1-1 Binding repair:** fix it?\nA) Fix now — TASK 3 repairs C1-1\nB) Stop — stop\nRecommended: A) Fix now — TASK 3 repairs C1-1\nFix task: 3\nDefault if unanswered: the run waits for you; taken as A when nobody can be asked\n",
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "",
+        "**Q1 — C1-1 Binding repair:** fix it?",
+        "A) Fix now — TASK 3 repairs C1-1",
+        "B) Stop — stop",
+        "Recommended: A) Fix now — TASK 3 repairs C1-1",
+        "Fix task: 3",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
     );
     rows.push({
       type: "decision-counts",
@@ -401,6 +427,16 @@ describe("disabled candidate evidence selection", () => {
       at: "2026-12-14T10:06:30Z",
       file: decision,
     });
+    rows.push({
+      type: "decision-answer",
+      workflow: "build",
+      at: "2026-12-14T10:06:45Z",
+      file: decision,
+      q: 1,
+      answer: "Stop — stop",
+      by: "owner",
+      assumed: false,
+    });
     rows.push({
       type: "decision-answer",
       workflow: "build",
@@ -412,15 +448,40 @@ describe("disabled candidate evidence selection", () => {
       assumed: false,
     });
     writeStatusRows(rows);
-    git("add", ".");
+    git("add", CANDIDATE_PLAN, STATUS, decision, "src/c.ts", "src/c.test.ts");
     git("commit", "-q", "-m", "matching challenge fix group");
     const revision = git("rev-parse", "HEAD");
+    expect(bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`).status).toBe(
+      0,
+    );
     const selected = selectCandidateReview({ ...input, currentRevision: revision });
+    expect(selected.scope).toBe("candidate");
+    expect(selected.reasons).toEqual([]);
     expect(selected.fresh).toEqual(
       expect.arrayContaining([
-        expect.objectContaining({ task: 3, group: 2, revision, scope: "full" }),
+        expect.objectContaining({
+          task: 2,
+          group: 1,
+          revision,
+          source: CANDIDATE_DEST,
+          scope: "candidate",
+        }),
+        expect.objectContaining({
+          task: 3,
+          group: 2,
+          revision,
+          source: CANDIDATE_DEST,
+          scope: "full",
+        }),
       ]),
     );
+    expect(selected.retained).toEqual([
+      expect.objectContaining({
+        task: 1,
+        revision: reviewed,
+        source: CANDIDATE_SOURCE,
+      }),
+    ]);
     expect(selected.retained).not.toEqual(
       expect.arrayContaining([expect.objectContaining({ task: 3 })]),
     );
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 3bbc8c08e..94f7b4783 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -441,3 +441,4 @@
 {"schema":3,"ts":1798356914197,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":36,"lastConfirmed":1798356914197}
 {"schema":3,"ts":1798362798234,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":37,"lastConfirmed":1798362798234}
 {"schema":3,"ts":1798363585354,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":21,"lastConfirmed":1798363585354}
+{"schema":3,"ts":1798364702215,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":38,"lastConfirmed":1798364702215}
