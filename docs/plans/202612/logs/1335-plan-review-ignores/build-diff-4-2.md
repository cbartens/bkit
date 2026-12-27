diff --git a/.agents/rules.md b/.agents/rules.md
index 4dce58f15..6d46f3214 100644
--- a/.agents/rules.md
+++ b/.agents/rules.md
@@ -190,7 +190,7 @@
 
 #### Agent Management
 
-- **Owner-only questions:** These are owner-only: a choice another rule reserves for the human, a check that could cause harm, a higher escalation cap, a plan review whose `ask` is `true`, an item with no recommended option, a question you cannot classify, and accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner, and hold only the affected work. NEVER answer one yourself.
+- **Owner-only questions:** A choice another rule reserves (protected-file approval, test exception, word-limit raise), a harmful check, a higher escalation cap, an item with no recommended option or left open by `Decision order`, an owner-decision departure or scope change, an unclassifiable question, or accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner, and hold only the affected work. NEVER answer one yourself.
 - **Other questions:** Answer every other worker question yourself under `Decide or ask`.
 - **Owner's answers:** Record an answer as the owner's ONLY when the owner gave it in a chat. Your own answer, a recommendation, silence, a worker's message or a tracker comment is not one.
 
diff --git a/.bkit/core/.agents/rules.md b/.bkit/core/.agents/rules.md
index a3c864542..13773d654 100644
--- a/.bkit/core/.agents/rules.md
+++ b/.bkit/core/.agents/rules.md
@@ -190,7 +190,7 @@
 
 #### Agent Management
 
-- **Owner-only questions:** These are owner-only: a choice another rule reserves for the human, a check that could cause harm, a higher escalation cap, a plan review whose `ask` is `true`, an item with no recommended option, a question you cannot classify, and accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner, and hold only the affected work. NEVER answer one yourself.
+- **Owner-only questions:** A choice another rule reserves (protected-file approval, test exception, word-limit raise), a harmful check, a higher escalation cap, an item with no recommended option or left open by `Decision order`, an owner-decision departure or scope change, an unclassifiable question, or accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner, and hold only the affected work. NEVER answer one yourself.
 - **Other questions:** Answer every other worker question yourself under `Decide or ask`.
 - **Owner's answers:** Record an answer as the owner's ONLY when the owner gave it in a chat. Your own answer, a recommendation, silence, a worker's message or a tracker comment is not one.
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 135b48ca2..f828a4c6e 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1079,7 +1079,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 Every ask-the-human rule, workflow pause, and prompt confirmation check belongs to one of four authority groups (`1-4`):
 
 - **Group `1` — Already covered:** Existing workflow rules already permit orchestrator action without new wording or a standing grant.
-- **Group `2` — Manager may answer:** In an active managed run, the manager ranks options by `Decision order` and records its choice as a `by: manager` assumption with the deciding `step` and any deciding `goal`, or uses `via: manager` on directed status rows when relaying the owner's words.
+- **Group `2` — Manager may answer:** In an active managed run, the manager ranks options by `Decision order` and records its choice as a `by: manager` assumption with the deciding `step` and any deciding `goal`, or uses `via: manager` on directed status rows when relaying the owner's words. A verdict built on a manager answer reads CONCERNS, never PASS, and ship and local landing report and defer every such assumption (local landing runs `bkit decisions pending --defer --root=<worktree>`).
 - **Group `3` — Standing permission:** In an active managed run, the manager acts only within the limits of a run-start `manage-permission` grant holding the owner's own words.
 - **Group `4` — Owner only, always:** The manager presents the decision and recommendation to the owner and waits. No manager answer or standing grant substitutes.
 
@@ -1137,7 +1137,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `rule:owner-only-questions` | `.agents/rules.md` § Manager Rules | Ask the owner each listed owner-only question, and hold only the affected work | `4` | `owner` | Lists the questions that no manager answer can settle. |
 | `rule:owners-answers` | `.agents/rules.md` § Manager Rules | Record an answer as the owner's only when the owner gave it in a chat | `4` | `owner` | Only the owner's own words count as an owner answer. |
 | `rule:project-rules-confirm` | `.agents/rules.md` § Project Rules | Any repository-specific rule below the managed block that asks for human confirmation | `4` | `owner` | Project-local confirmation rules fail closed to owner-only authority. |
-| `ask:build.plan` | `.bkit/core/workflows/bkit-build.md` § Step 4 and Decision Pause | Plan review pause, only when the saved `ask` is true and the run is not headless (`From: plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`, `owner-pause` `reason=decision`); with `ask` false or headless the build continues with the plan recorded as unreviewed | `4` | `owner` | The manager relays an enabled question to the owner and only the owner answers it; a disabled or headless run asks nobody and keeps the plan unreviewed. |
+| `ask:build.plan` | `.bkit/core/workflows/bkit-build.md` § Step 4 and Decision Pause | Plan review pause, only when the saved `ask` is true and the run is not headless (`From: plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`, `owner-pause` `reason=decision`); with `ask` false or headless the build continues with the plan recorded as unreviewed | `2` | `manager` | The manager answers an enabled plan review by `Decision order` and `Project Goals` as a `by: manager` assumption; it asks the owner only when unsure (no recommended option, `Decision order` step 7 leaves it open, a departure from an owner decision or a scope change, or a question it cannot classify). A disabled or headless run asks nobody and keeps the plan unreviewed. |
 | `workflow:failure.escalate` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Failure Path | Escalation cap allowance pause (`owner-pause` `reason=escalate`) | `4` | `owner` | Raising the managed-run escalation cap always requires explicit owner approval. |
 | `workflow:build.test-exception` | `.bkit/core/workflows/bkit-build.md` § Decision Pause and prompt `TEST EXCEPTION` clauses | Writing a `TEST EXCEPTION` field after `UNPROVEN` or `exception-refused` | `4` | `owner` | Waiving a planned test's red proof always requires explicit owner approval. |
 | `workflow:build.hard-blocker-accept` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Accepting items with no recommended option, `HIGH` / `CRITICAL` / unfixable findings, or verify gaps | `4` | `owner` | Accepting unresolved hard blockers, verify gaps, or high-severity findings always requires the owner. |
diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index d3b00da0f..01e3c2973 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -40,9 +40,9 @@ const EXPECTED_HEADERS = [
 const VALID_GROUPS = new Set(["1", "2", "3", "4"]);
 
 /** Canonical Group 4 completeness invariants enforced on shipped authority tables. */
-const EXPECTED_GROUP4_COUNT = 29;
+const EXPECTED_GROUP4_COUNT = 28;
 const ASK_POINT_EXPECTED_GROUP: Readonly<Record<string, string>> = Object.fromEntries(
-  ASK_POINTS.map((point) => [point, point === "build.plan" ? "4" : "2"]),
+  ASK_POINTS.map((point) => [point, "2"]),
 );
 const REQUIRED_GROUP4_POINTS = [
   "rule:decision-order",
@@ -59,7 +59,6 @@ const REQUIRED_GROUP4_POINTS = [
   "rule:owner-only-questions",
   "rule:owners-answers",
   "rule:project-rules-confirm",
-  "ask:build.plan",
   "workflow:failure.escalate",
   "workflow:build.test-exception",
   "workflow:build.hard-blocker-accept",
@@ -1153,7 +1152,7 @@ describe("managed-run ask-point authority", () => {
     };
 
     expect(byGroup["1"]).toHaveLength(8);
-    expect(byGroup["2"]).toHaveLength(18);
+    expect(byGroup["2"]).toHaveLength(19);
     expect(byGroup["3"]).toHaveLength(1);
     expect(byGroup["4"]).toHaveLength(EXPECTED_GROUP4_COUNT);
 
@@ -1214,7 +1213,7 @@ describe("managed-run ask-point authority", () => {
     expect(byPoint.get("workflow:startup.pre-status")?.group).toBe("2");
 
     // Required Group 4 workflow waits and stops.
-    expect(byPoint.get("ask:build.plan")?.group).toBe("4");
+    expect(byPoint.get("ask:build.plan")?.group).toBe("2");
     expect(byPoint.get("workflow:failure.escalate")?.group).toBe("4");
     expect(byPoint.has("workflow:ship.confirm-assumed")).toBe(false);
     expect(byPoint.get("workflow:build.test-exception")?.group).toBe("4");
@@ -1329,21 +1328,40 @@ describe("managed-run ask-point authority", () => {
     for (const { rows } of [core, rendered]) {
       const row = rows.find((r) => r.point === "ask:build.plan");
       expect(row, "missing ask:build.plan row").toBeDefined();
-      expect(row!.group).toBe("4");
-      expect(stripBackticks(row!.attribution)).toBe("owner");
+      // An enabled plan review is answered by the manager, not held for the owner.
+      expect(row!.group).toBe("2");
+      expect(stripBackticks(row!.attribution)).toBe("manager");
       const prose = `${row!.trigger} ${row!.why}`;
-      // The owner hold applies only while the saved ask is on and the run is attended.
       expect(prose).toMatch(/saved `?ask`?[^.|]*(true|enabled)|`?ask`? (is )?(true|enabled)/i);
       expect(prose).toMatch(/headless/i);
       expect(prose).toMatch(/disabled|false|off|unreviewed/i);
-      // The manager relays the question; only the owner answers it.
-      expect(prose).toMatch(/manager relays/i);
-      expect(prose).toMatch(/only the owner answers/i);
-      expect(prose).not.toMatch(/always require the owner/i);
+      expect(prose).toMatch(/Decision order/);
+      expect(prose).toMatch(/by: manager/);
+      // The owner is asked only in the escalation cases.
+      expect(prose).toMatch(/owner/i);
+      expect(prose).toMatch(/unsure|escalat|no recommended option|cannot classify/i);
+      expect(prose).not.toMatch(/only the owner answers/i);
+      // Safety rows stay owner-only.
+      for (const point of [
+        "workflow:build.sensitive-file",
+        "workflow:build.test-exception",
+        "workflow:build.hard-blocker-accept",
+      ]) {
+        const safety = rows.find((r) => r.point === point);
+        expect(safety, `missing ${point} row`).toBeDefined();
+        expect(safety!.group, `${point} left Group 4`).toBe("4");
+        expect(stripBackticks(safety!.attribution)).toBe("owner");
+      }
     }
     expect(rendered.rows.find((r) => r.point === "ask:build.plan")?.cells).toEqual(
       core.rows.find((r) => r.point === "ask:build.plan")?.cells,
     );
+    // The Owner-only questions clause no longer lists the plan review.
+    const ownerOnly = readRepo(".agents/rules.md")
+      .split("\n")
+      .filter((line) => line.includes("Owner-only questions"))
+      .join("\n");
+    expect(ownerOnly).not.toMatch(/a plan review whose `?ask`? is `?true`?/);
   });
 
   it("ship and local landing report assumptions without another question", () => {
@@ -2232,7 +2250,7 @@ describe("managed-run ask-point authority", () => {
 
       const parsed = parseAuthorityTable(swappedMd, CORE_WORKFLOWS_DOC);
       expect(parsed.rows.filter((r) => r.group === "1")).toHaveLength(8);
-      expect(parsed.rows.filter((r) => r.group === "2")).toHaveLength(18);
+      expect(parsed.rows.filter((r) => r.group === "2")).toHaveLength(19);
       expect(parsed.rows.filter((r) => r.group === "3")).toHaveLength(1);
       expect(parsed.rows.filter((r) => r.group === "4")).toHaveLength(EXPECTED_GROUP4_COUNT);
 
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 7c3b3ca95..cc1392fb0 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3279,6 +3279,28 @@ describe("buildSummary", () => {
       expect(s.markdown).not.toContain("item(s) accepted at the Decision Pause");
     });
 
+    it("a manager-answered item keeps the verdict at CONCERNS", () => {
+      const run = (by: string) =>
+        buildSummary(
+          input({
+            planReviewed: true,
+            rows: [decisionStepRow],
+            decisionFiles: [PLAN_DEC],
+            read: planStatusReader({ by, assumed: false }),
+          }),
+        );
+      const manager = run("manager");
+      expect(manager.verdict).toBe("CONCERNS");
+      const listed = `${manager.reasons.join("\n")}\n${manager.markdown}`;
+      expect(listed).toContain(PLAN_DEC);
+      expect(listed).toMatch(/Q1\b/);
+      expect(listed).toMatch(/manager/i);
+      // The same answer given by the owner keeps PASS.
+      const owner = run("owner");
+      expect(owner.verdict).toBe("PASS");
+      expect(owner.reasons).toEqual([]);
+    });
+
     it("lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked", () => {
       const tickedPlan = [
         donePlan,
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 47a905d50..1ccdcc204 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -818,6 +818,10 @@ export function buildSummary(input: SummaryInput): Summary {
     concerns.push(`${accepted.length} item(s) accepted at the Decision Pause`);
   if (assumed.length > 0)
     concerns.push(`${assumed.length} item(s) accepted without the owner (assumed)`);
+  // A manager's answer is never the owner's: every verdict built on one reads CONCERNS.
+  for (const rel of decided)
+    for (const i of decisionItems(read, rel, "build").filter((d) => d.by === "manager"))
+      concerns.push(`Q${i.n} in ${rel} answered by the manager, not the owner: ${i.title}`);
   // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
   const suppressedPlan =
     workflow === "ship" || workflow === "build"
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index c1fab641d..0bef02e70 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -418,3 +418,4 @@
 {"schema":3,"ts":1798211695879,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":6,"lastConfirmed":1798211695879}
 {"schema":3,"ts":1798211750998,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":5,"lastConfirmed":1798211750998}
 {"schema":3,"ts":1798276526284,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":36,"lastConfirmed":1798276526284}
+{"schema":3,"ts":1798291915234,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":29,"lastConfirmed":1798291915234}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 212222ce3..b227c2bc6 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -2334,6 +2334,14 @@ Clause section lines:
 - rule: Manager Rules › Agent Management
 
 ```text
+**Owner-only questions:** A choice another rule reserves (protected-file approval, test exception, word-limit raise), a harmful check, a higher escalation cap, an item with no recommended option or left open by `Decision order`, an owner-decision departure or scope change, an unclassifiable question, or accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner, and hold only the affected work. NEVER answer one yourself.
+```
+
+```retired
+**Owner-only questions:** A choice another rule reserves (protected-file approval, test exception, word-limit raise), a harmful check, a higher escalation cap, an item with no recommended option or left open by `Decision order`, an owner-decision departure or scope change, an unclassifiable question, or accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner; hold only the affected work. NEVER answer one yourself.
+**Owner-only questions:** A choice another rule reserves for the human (protected-file approval, test exception, word-limit raise), a harmful check, a higher escalation cap, an item with no recommended option or left open by `Decision order`, an owner-decision departure or scope change, an unclassifiable question, or accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner; hold only the affected work. NEVER answer one yourself.
+**Owner-only questions:** A choice another rule reserves for the human (a protected-file approval, test exception or word-limit raise), a check that could cause harm, a higher escalation cap, an item with no recommended option or left open by `Decision order`, an owner-decision departure or scope change, an unclassifiable question, or accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner, and hold only the affected work. NEVER answer one yourself.
+**Owner-only questions:** A choice another rule reserves for the human, a check that could cause harm, a higher escalation cap, an item with no recommended option or left open by `Decision order`, an owner-decision departure or scope change, an unclassifiable question, and accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner, and hold only the affected work. NEVER answer one yourself.
 **Owner-only questions:** These are owner-only: a choice another rule reserves for the human, a check that could cause harm, a higher escalation cap, a plan review whose `ask` is `true`, an item with no recommended option, a question you cannot classify, and accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner, and hold only the affected work. NEVER answer one yourself.
 ```
 
diff --git a/.bkit/version b/.bkit/version
index 77e3f394e..a63028d4d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "d63d554846791876ac5819e3ae55716bc13bc5fa478329b5915171542c73d12f",
     ".bkit/prompts.md": "78ba15e398dcd0b88e1458f9b9392f4b1ffed47a5133b042ce2cf8b022b3ec7d",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "72825cc93f6dede5973049d3e7549f501a073277b1046c4496b1fcd83e192147",
+    ".bkit/workflows.md": "8d6155b702e3b080effebf5b43f57915d3d82c6ee30c4ecad1d33066b447f4f4",
     ".bkit/README.md": "2d3b3020fa2d34a0cdbb52894df972b92ac9b39c15d499990bd703baa5694af6",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index ad3b53325..685128f6c 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1079,7 +1079,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 Every ask-the-human rule, workflow pause, and prompt confirmation check belongs to one of four authority groups (`1-4`):
 
 - **Group `1` — Already covered:** Existing workflow rules already permit orchestrator action without new wording or a standing grant.
-- **Group `2` — Manager may answer:** In an active managed run, the manager ranks options by `Decision order` and records its choice as a `by: manager` assumption with the deciding `step` and any deciding `goal`, or uses `via: manager` on directed status rows when relaying the owner's words.
+- **Group `2` — Manager may answer:** In an active managed run, the manager ranks options by `Decision order` and records its choice as a `by: manager` assumption with the deciding `step` and any deciding `goal`, or uses `via: manager` on directed status rows when relaying the owner's words. A verdict built on a manager answer reads CONCERNS, never PASS, and ship and local landing report and defer every such assumption (local landing runs `bkit decisions pending --defer --root=<worktree>`).
 - **Group `3` — Standing permission:** In an active managed run, the manager acts only within the limits of a run-start `manage-permission` grant holding the owner's own words.
 - **Group `4` — Owner only, always:** The manager presents the decision and recommendation to the owner and waits. No manager answer or standing grant substitutes.
 
@@ -1137,7 +1137,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `rule:owner-only-questions` | `.agents/rules.md` § Manager Rules | Ask the owner each listed owner-only question, and hold only the affected work | `4` | `owner` | Lists the questions that no manager answer can settle. |
 | `rule:owners-answers` | `.agents/rules.md` § Manager Rules | Record an answer as the owner's only when the owner gave it in a chat | `4` | `owner` | Only the owner's own words count as an owner answer. |
 | `rule:project-rules-confirm` | `.agents/rules.md` § Project Rules | Any repository-specific rule below the managed block that asks for human confirmation | `4` | `owner` | Project-local confirmation rules fail closed to owner-only authority. |
-| `ask:build.plan` | `.bkit/core/workflows/bkit-build.md` § Step 4 and Decision Pause | Plan review pause, only when the saved `ask` is true and the run is not headless (`From: plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`, `owner-pause` `reason=decision`); with `ask` false or headless the build continues with the plan recorded as unreviewed | `4` | `owner` | The manager relays an enabled question to the owner and only the owner answers it; a disabled or headless run asks nobody and keeps the plan unreviewed. |
+| `ask:build.plan` | `.bkit/core/workflows/bkit-build.md` § Step 4 and Decision Pause | Plan review pause, only when the saved `ask` is true and the run is not headless (`From: plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`, `owner-pause` `reason=decision`); with `ask` false or headless the build continues with the plan recorded as unreviewed | `2` | `manager` | The manager answers an enabled plan review by `Decision order` and `Project Goals` as a `by: manager` assumption; it asks the owner only when unsure (no recommended option, `Decision order` step 7 leaves it open, a departure from an owner decision or a scope change, or a question it cannot classify). A disabled or headless run asks nobody and keeps the plan unreviewed. |
 | `workflow:failure.escalate` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Failure Path | Escalation cap allowance pause (`owner-pause` `reason=escalate`) | `4` | `owner` | Raising the managed-run escalation cap always requires explicit owner approval. |
 | `workflow:build.test-exception` | `.bkit/core/workflows/bkit-build.md` § Decision Pause and prompt `TEST EXCEPTION` clauses | Writing a `TEST EXCEPTION` field after `UNPROVEN` or `exception-refused` | `4` | `owner` | Waiving a planned test's red proof always requires explicit owner approval. |
 | `workflow:build.hard-blocker-accept` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Accepting items with no recommended option, `HIGH` / `CRITICAL` / unfixable findings, or verify gaps | `4` | `owner` | Accepting unresolved hard blockers, verify gaps, or high-severity findings always requires the owner. |
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index f014dbe26..384744154 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -646,6 +646,10 @@ export function buildSummary(input) {
         concerns.push(`${accepted.length} item(s) accepted at the Decision Pause`);
     if (assumed.length > 0)
         concerns.push(`${assumed.length} item(s) accepted without the owner (assumed)`);
+    // A manager's answer is never the owner's: every verdict built on one reads CONCERNS.
+    for (const rel of decided)
+        for (const i of decisionItems(read, rel, "build").filter((d) => d.by === "manager"))
+            concerns.push(`Q${i.n} in ${rel} answered by the manager, not the owner: ${i.title}`);
     // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
     const suppressedPlan = workflow === "ship" || workflow === "build"
         ? suppressedPlanReviewFiles(read, "", input.decisionFiles)
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index bad18b9cd..8fd2d771b 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -920,3 +920,4 @@
 {"schema":3,"ts":1798245205891,"firstTs":1798153375221,"updates":2,"kind":"deferral","key":"1289-live-cursor-checks-deferred-to-owner-use","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:cursor-owner-answer"},"references":["1289","719-live-checks-deferred-to-owner-use","https://github.com/cbartens/bkit/issues/1289#issuecomment-8036923555","https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096","Q126","1234-cursor-asks-for-the-owner-answer-in-managed-runs"],"type":"issue","category":"testing","severity":"MEDIUM","reason":"hard-blocked","status":"OPEN","summary":"Live Cursor checks of the fixed hooks.json and of the owner-answer prompt are left to the owner's own use.","description":"Blocked by the need for a person at Cursor's approval card: an agent cannot click Allow or Run Everything in Cursor. Two live checks remain. (1) Open a consumer repo in Cursor IDE, confirm Customize -> Hooks lists all 7 bkit hooks from .cursor/hooks.json and that git push --force is hard-denied. (2) Run the six owner-answer probes from #1282 comment 7879524096 in Cursor IDE and Cursor CLI, in a managed run and in a plain chat, also under Run Everything. Until then Cursor's row in the owner-answer verification record says not run. The guard already answers ask for the owner-answer command on Cursor in every mode (decision 1234-cursor-asks-for-the-owner-answer-in-managed-runs). Owner decision Q126 D, 2026-12-24.","remediation":"Owner runs both checks. If the approval card appears, set Cursor's result in the verification record of .bkit/core/.bkit/providers.md. If the command runs with no card, make ownerPromptGap in .bkit/core/hooks/guardrails-tiers.js refuse it on Cursor in a managed run again."}
 {"schema":3,"ts":1798245205892,"firstTs":1798209308443,"updates":4,"kind":"deferral","key":"1289-cursor-owner-answer-docs-wait-on-live-probes","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:cursor-owner-answer"},"references":["1289","docs/plans/202612/1289-cursor-ignores-bkit-plan.md TASK 5","1289-live-cursor-checks-deferred-to-owner-use","docs/plans/202612/logs/1289-cursor-ignores-bkit/deferred-sweep-2.md","docs/security.md:22",".bkit/core/.bkit/providers.md:322",".bkit/core/.bkit/providers.md:352",".bkit/core/.bkit/prompts.md:488","Q126","1234-cursor-asks-for-the-owner-answer-in-managed-runs"],"type":"issue","category":"docs","severity":"MEDIUM","reason":"hard-blocked","summary":"Cursor owner-answer wording in docs/security.md, providers.md and prompts.md states the guard's ask verdict; the live check stays open under 1289-live-cursor-checks-deferred-to-owner-use.","description":"docs/security.md:22, .bkit/core/.bkit/providers.md:322 and :352 and .bkit/core/.bkit/prompts.md:488 say that bkit's hook asks for the owner answer on Cursor in every mode, which the guard tests and a real hook call show. The providers.md record says that nobody has seen the card for this command yet.","remediation":"None left here. The live check has its own open row, 1289-live-cursor-checks-deferred-to-owner-use.","status":"CLOSED"}
 {"schema":3,"ts":1798259571951,"firstTs":1798259571951,"updates":1,"kind":"deferral","key":"1335-plan-review-ignores-challenge-out-of-goal-docs-plans-202612-logs-1335-plan-review-ignores-build-holistic-gate-1-1-md-10-8f796fde","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1335-plan-review-ignores"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Landing this branch publishes another consumer's repository name, feature worktree and absolute checkout path in the public repo, because the committed holistic-gate log keeps a machine-lock wait line that names the lock holder by its path","description":"Out-of-goal MEDIUM build challenge finding at docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md:10: Landing this branch publishes another consumer's repository name, feature worktree and absolute checkout path in the public repo, because the committed holistic-gate log keeps a machine-lock wait line that names the lock holder by its path. Done when: Before the branch lands, `docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md` and every other committed file of this run name no consumer repository, feature worktree or checkout path outside this repo (the holder is named by its run label and feature id only, or the path is redacted); the fix to the wait, busy and timeout lines in `scripts/ci/bkit-machine-lock.sh` and `.bkit/templates/scripts/ci/bkit-machine-lock.sh` stays with the deferral above.. Tests: `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `the wait line names the lock holder without its checkout path` fails on the stderr wait line, written while a second caller waits, holding the first holder's absolute checkout path","remediation":"Before the branch lands, `docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md` and every other committed file of this run name no consumer repository, feature worktree or checkout path outside this repo (the holder is named by its run label and feature id only, or the path is redacted); the fix to the wait, busy and timeout lines in `scripts/ci/bkit-machine-lock.sh` and `.bkit/templates/scripts/ci/bkit-machine-lock.sh` stays with the deferral above.","source":"docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md:10","status":"OPEN"}
+{"schema":3,"ts":1798281111961,"firstTs":1798259571951,"updates":2,"kind":"deferral","key":"1335-plan-review-ignores-challenge-out-of-goal-docs-plans-202612-logs-1335-plan-review-ignores-build-holistic-gate-1-1-md-10-8f796fde","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1335-plan-review-ignores","TASK 13: fixed, path replaced with a consumer checkout in the committed logs"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Landing this branch publishes another consumer's repository name, feature worktree and absolute checkout path in the public repo, because the committed holistic-gate log keeps a machine-lock wait line that names the lock holder by its path","description":"Out-of-goal MEDIUM build challenge finding at docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md:10: Landing this branch publishes another consumer's repository name, feature worktree and absolute checkout path in the public repo, because the committed holistic-gate log keeps a machine-lock wait line that names the lock holder by its path. Done when: Before the branch lands, `docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md` and every other committed file of this run name no consumer repository, feature worktree or checkout path outside this repo (the holder is named by its run label and feature id only, or the path is redacted); the fix to the wait, busy and timeout lines in `scripts/ci/bkit-machine-lock.sh` and `.bkit/templates/scripts/ci/bkit-machine-lock.sh` stays with the deferral above.. Tests: `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `the wait line names the lock holder without its checkout path` fails on the stderr wait line, written while a second caller waits, holding the first holder's absolute checkout path","remediation":"Before the branch lands, `docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md` and every other committed file of this run name no consumer repository, feature worktree or checkout path outside this repo (the holder is named by its run label and feature id only, or the path is redacted); the fix to the wait, busy and timeout lines in `scripts/ci/bkit-machine-lock.sh` and `.bkit/templates/scripts/ci/bkit-machine-lock.sh` stays with the deferral above.","source":"docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md:10","status":"CLOSED"}
diff --git a/docs/observability.md b/docs/observability.md
index 4e59d113d..446609eb4 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -102,7 +102,7 @@ Write friction in the active worktree's ledger. A failed friction write emits on
 
 A `bkit` command that fails before any write prints a structured error with `effects: none`, `correctable` and, for ledger appends, a `scope`; an uncertain write prints `effects: uncertain`. An append success prints a `receipt` (`operation`, `replayed`, per-row `key` and `ts`); a corrected retry adds `correction` (`scope`, `used`, `limit`, `verified`). Status rows `correction-rejected`, `correction-candidate`, `correction-succeeded` and `ci-handoff` record the recovery path in the run's status log; a runless (standalone) invocation keeps its correction events in `<outbox>/invocation-context/<id>.corrections.jsonl` next to the receipt (the `invocation-context/` folder is `0700`, the `<id>.corrections.jsonl` file `0600` whether created or found), and its two-retry budget is per invocation. None of them stores a secret, a row body or a token. A ledger operation's intent (the prepared row bytes) and receipt live in `<git common dir>/bkit-outbox/ledger-operations/<root hash>.jsonl` (0600 file, 0700 directories), never in a committed or unioned path, so no row body reaches committed content through the operation store.
 
-**Decision rows in the run summary.** Each decision revision a run appends is linked by a `decision-ledger-append` row in that run's `status.jsonl`, carrying the invocation, step, key and exact `ts`. `bkit workflows summary` matches the links to canonical winning rows, so the summary lists only its own run's agent-written rows, each with its key, step and deciding goal under `## Decisions Taken Without You`. If the ledger write succeeds and the link write fails, the call exits with the stage error `decision rows reached {ledger}, but linking them to the run's status.jsonl failed (...); repeat the identical call (operation {id}) to finish the link`. An in-run decision append with no `--operation` gets one the engine issues from the invocation and the rows, so repeating the identical call writes the missing link and no second ledger row. Agent-written rows since the run began that have no link (legacy rows, or another run's) are not attributed: the summary prints one line saying linkage is unavailable and how many rows it skipped.
+**Decision rows in the run summary.** Each decision revision a run appends is linked by a `decision-ledger-append` row in that run's `status.jsonl`, carrying the invocation, step, key and exact `ts`. `bkit workflows summary` matches the links to canonical winning rows, so the summary lists only its own run's agent-written rows, each with its key, step and deciding goal under `## Decisions Taken Without You`. If the ledger write succeeds and the link write fails, the call exits with the stage error `decision rows reached {ledger}, but linking them to the run's status.jsonl failed (...); repeat the identical call (operation {id}) to finish the link`. An in-run decision append with no `--operation` gets one the engine issues from the invocation and the rows, so repeating the identical call writes the missing link and no second ledger row. Agent-written rows since the run began that have no link (legacy rows, or another run's) are not attributed: the summary prints one line saying linkage is unavailable and how many rows it skipped. A build summary whose decision answer has `by: manager` reads CONCERNS, never PASS, and lists each such item with its question number and decision file.
 
 **Manager unsticks in the run summary and managed Failure Path hand-off.** When active-run `directed-fix` (`by: manager`) rows exist in `status.jsonl`, `bkit workflows summary` emits `## Manager Unsticks` with distinct episode count, commit row count, step, effort and model before and after, commits, files and why, omitting the section when zero episodes exist and excluding `by: owner` rows. In a managed run, `bkit workflows fail` exits 8 (`handoff: "manager"` or `"owner"`) before writing or releasing the lock while episodes remain or owner confirmation is needed, and exits 17 when `bkit.workflows.<workflow>.escalate` is missing or invalid.
 
diff --git a/docs/testing.md b/docs/testing.md
index bdbab2ecd..51df020eb 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -810,7 +810,7 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | Unit (markdown-invariant) | No prose `Init` / `Increment`, no bare `*_ATTEMPT` comparison outside fenced blocks; counters derived in the block that routes on them, or by the routing / writing command itself (`steps finish --attempt=next` / `--attempt-of`, `counters route --of`); each derived counter maps to the right step; counted steps commit in-block or are exempted The holistic grant is asserted on `decisions route` (`grantLoopAllowance`), not on a `counters grant` line in `bkit-build.md`. |
 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Unit (markdown-invariant) | Every owner question lists lettered options with effects, a Recommended line and a Default line; Debug's Loop Question is checked on the lines `bkit decisions counts --loop=fix\|soak` prints. |
 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | Unit (markdown-invariant) | Every `ASK_POINTS` entry is classified, and each ask point's routing line in its workflow writes the choice record (`decisions apply --by=headless --point=`, `decisions record`) before it narrates; a new ask point without a record fails. |
-| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Unit (markdown-invariant) | Managed-run ask-point authority parity: validates the canonical four-group table in `.bkit/core/.bkit/workflows.md` (unique `Point` keys, valid Group `1-4` values, consumer-clean prose) and its rendered `.bkit/workflows.md` mirror, maps every `ASK_POINTS` entry, workflow wait or pause, and ask-bearing `.agents/rules.md` bullet (or content-guarded non-ask allowlist entry) to a classified row, verifies active managed-run scoping on Group 2 and Group 3 rules and `owner\|manager` on paired build and debug prompt clauses, and asserts Group 4 rules and prompt clauses never delegate authority to the manager. The plan review is owner-only only while the saved `ask` is true and the run is not headless, and ship and local landing report assumed accepts without a confirmation row. |
+| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Unit (markdown-invariant) | Managed-run ask-point authority parity: validates the canonical four-group table in `.bkit/core/.bkit/workflows.md` (unique `Point` keys, valid Group `1-4` values, consumer-clean prose) and its rendered `.bkit/workflows.md` mirror, maps every `ASK_POINTS` entry, workflow wait or pause, and ask-bearing `.agents/rules.md` bullet (or content-guarded non-ask allowlist entry) to a classified row, verifies active managed-run scoping on Group 2 and Group 3 rules and `owner\|manager` on paired build and debug prompt clauses, and asserts Group 4 rules and prompt clauses never delegate authority to the manager. The plan review is answered by the manager (Group `2`) while the saved `ask` is true and the run is not headless, and safety rows stay owner-only (Group `4`); ship and local landing report assumed accepts without a confirmation row. |
 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | Unit (markdown-invariant) | The `Sensitive files` rule in build and debug: build prompts (`plan-tasks`, `plan-gaps-remediate`, `plan-tests`) log an unnamed sensitive-file change `BLOCKED` against the plan's `Sensitive-file changes` list (with `Fix now` bound to `owner`, `fixTask`, file, rule, and approved change) and `plan-convert` resets unconfirmed lists to `None`; the build Decision Pause titles task-owned gaps with `Task {N}`, asks with `Recommended: none`, keeps blocked unticked tasks in place on `Fix now`, and routes Step 14 `TESTS_LOOP` sensitive-file blocks using the latest remediation/diagnosis logs; debug asks `**Q1 — Sensitive file:**` between Steps 6 and 7 (after the soak switch, and on resume only after exit-4/`CI_GENERATION` checks) and before Step 8 soak `steps finish`, routing headless on `RUNTIME_HEADLESS`, re-asking unknown replies, scoping approval to file and change, starting soak with none, and stopping with a handover, never the Failure Path; `reproduce` carries the rule |
 
 ### Deterministic bookkeeping test coverage
