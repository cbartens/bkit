diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index 901a80488..27d6cec6c 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -2611,8 +2611,11 @@ describe("who-may-answer points", () => {
     for (const point of ownerPoints) {
       expect(byPoint.get(point)?.group, `${point} must be a Group 4 row`).toBe("4");
     }
+    expect(Object.keys(MANAGER_ANSWER_POINTS).sort()).toEqual(
+      ["CHALLENGE", "PLAN_REVIEW", "TESTS_LOOP", "VERIFY_GAPS"].sort(),
+    );
     expect(Object.keys(OWNER_ONLY_QUESTIONS).sort()).toEqual(
-      ["CHANGED_TESTS", "CHECK_HARM", "PLAN_REVIEW", "UNPROVEN", "UNSETTLED"].sort(),
+      ["CHANGED_TESTS", "CHECK_HARM", "UNPROVEN", "UNSETTLED"].sort(),
     );
   });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index b21e4312a..8a5c47571 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -7776,7 +7776,7 @@ describe("bkit decisions apply --by=manager", () => {
     expect(String(rows[0]!.answer)).toMatch(/^Accept \(assumed\)/);
   });
 
-  it("apply --by=manager refuses a plan review and names ask:build.plan", async () => {
+  it("apply --by=manager records a plan review's Accept and names ask:build.plan", async () => {
     const { root, logs } = checkout();
     bind(root);
     const file = pauseFile(
@@ -7792,10 +7792,17 @@ describe("bkit decisions apply --by=manager", () => {
       ],
     );
     const r = await manager(root, file, "--answer=Q1=A", "--step=5", "--reason=ready");
-    expect(r.code).toBe(7);
-    expect(said(r)).toContain("ask:build.plan");
-    expect(said(r)).toContain("Q1");
-    expect(answerRows(file)).toEqual([]);
+    expect(r.code, r.err).toBe(0);
+    const rows = answerRows(file);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      q: 1,
+      by: "manager",
+      why: "managed-run",
+      point: "build.plan",
+      assumed: true,
+    });
+    expect(String(rows[0]!.answer)).toMatch(/^Accept \(assumed\)/);
   });
 
   it("apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH", async () => {
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index f89795eb3..8bf6b0e4a 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1444,7 +1444,7 @@ describe("whoMayAnswer", () => {
     }
   });
 
-  it("a plan review is the owner's and names ask:build.plan", () => {
+  it("a plan review's Accept is the manager's and names ask:build.plan", () => {
     const d = whoPause({
       question: "PLAN_REVIEW",
       from: "plan",
@@ -1454,7 +1454,7 @@ describe("whoMayAnswer", () => {
     });
     for (const option of ["Accept", "Stop"]) {
       expect(whoMayAnswer(d.read, d.rel, d.item(1), option)).toEqual({
-        by: "owner",
+        by: "manager",
         point: "ask:build.plan",
       });
     }
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 590c0ca61..340e41115 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1212,10 +1212,11 @@ export interface WhoMayAnswer {
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
 
 /**
- * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: the
- * loop question and every fix, stop or retry on a verify, holistic, tests or challenge pause go to
- * the manager; accepting a gap, a hard blocker, a `Sensitive files` item, an owner-only pause
- * question, an unknown question and a challenge finding the manager may not accept go to the owner.
+ * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
+ * review, the loop question and every fix, stop or retry on a verify, holistic, tests or challenge
+ * pause go to the manager; accepting a gap, a hard blocker, a `Sensitive files` item, an
+ * owner-only pause question, an unknown question and a challenge finding the manager may not
+ * accept go to the owner.
  */
 export function whoMayAnswer(
   read: ReadText,
@@ -1240,6 +1241,7 @@ export function whoMayAnswer(
   if (item.recommended === null) return owner;
   if (loopItemOf(folded.items, folded.hasLoop)?.n === item.n) return manager;
   if (bareName(option.trim()) !== "Accept") return manager;
+  if (question === "PLAN_REVIEW") return manager;
   if (question !== "CHALLENGE") return owner;
   const task = /^task\s+(\d+)\b/i.exec(item.title.trim());
   const text = plan === "" ? null : read(plan);
diff --git a/.bkit/core/engine/shared/settings.ts b/.bkit/core/engine/shared/settings.ts
index e86d07406..d6dc02626 100644
--- a/.bkit/core/engine/shared/settings.ts
+++ b/.bkit/core/engine/shared/settings.ts
@@ -103,6 +103,7 @@ export type AskPoint = (typeof ASK_POINTS)[number];
  * in the managed-run authority table (Group 2). A bare string holds for every `From`.
  */
 export const MANAGER_ANSWER_POINTS = {
+  PLAN_REVIEW: "build.plan",
   VERIFY_GAPS: { verify: "build.verify", holistic: "build.holistic" },
   TESTS_LOOP: "build.tests",
   CHALLENGE: "build.challenge",
@@ -110,7 +111,6 @@ export const MANAGER_ANSWER_POINTS = {
 
 /** The build pause questions only the owner may answer, with the authority table row (Group 4) each sits under. */
 export const OWNER_ONLY_QUESTIONS = {
-  PLAN_REVIEW: "ask:build.plan",
   CHECK_HARM: "workflow:build.check-harm",
   UNSETTLED: "workflow:build.unsettled",
   UNPROVEN: "workflow:build.test-exception",
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 41998ed4f..f9e005149 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -434,3 +434,4 @@
 {"schema":3,"ts":1798292195113,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":30,"lastConfirmed":1798292195113}
 {"schema":3,"ts":1798279827521,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":7,"lastConfirmed":1798279827521}
 {"schema":3,"ts":1798280720789,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":6,"lastConfirmed":1798280720789}
+{"schema":3,"ts":1798334890251,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":31,"lastConfirmed":1798334890251}
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index c71fbd810..ee0712a5a 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1043,10 +1043,11 @@ export const BARE_COUNT_QUESTIONS = [
 ];
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
 /**
- * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: the
- * loop question and every fix, stop or retry on a verify, holistic, tests or challenge pause go to
- * the manager; accepting a gap, a hard blocker, a `Sensitive files` item, an owner-only pause
- * question, an unknown question and a challenge finding the manager may not accept go to the owner.
+ * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
+ * review, the loop question and every fix, stop or retry on a verify, holistic, tests or challenge
+ * pause go to the manager; accepting a gap, a hard blocker, a `Sensitive files` item, an
+ * owner-only pause question, an unknown question and a challenge finding the manager may not
+ * accept go to the owner.
  */
 export function whoMayAnswer(read, rel, item, option) {
     const folded = foldDecision(read, rel);
@@ -1069,6 +1070,8 @@ export function whoMayAnswer(read, rel, item, option) {
         return manager;
     if (bareName(option.trim()) !== "Accept")
         return manager;
+    if (question === "PLAN_REVIEW")
+        return manager;
     if (question !== "CHALLENGE")
         return owner;
     const task = /^task\s+(\d+)\b/i.exec(item.title.trim());
diff --git a/dist/shared/settings.js b/dist/shared/settings.js
index a9613e240..1b4615925 100644
--- a/dist/shared/settings.js
+++ b/dist/shared/settings.js
@@ -31,13 +31,13 @@ export const ASK_POINTS = [
  * in the managed-run authority table (Group 2). A bare string holds for every `From`.
  */
 export const MANAGER_ANSWER_POINTS = {
+    PLAN_REVIEW: "build.plan",
     VERIFY_GAPS: { verify: "build.verify", holistic: "build.holistic" },
     TESTS_LOOP: "build.tests",
     CHALLENGE: "build.challenge",
 };
 /** The build pause questions only the owner may answer, with the authority table row (Group 4) each sits under. */
 export const OWNER_ONLY_QUESTIONS = {
-    PLAN_REVIEW: "ask:build.plan",
     CHECK_HARM: "workflow:build.check-harm",
     UNSETTLED: "workflow:build.unsettled",
     UNPROVEN: "workflow:build.test-exception",
