diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 1d6676475..5919ddfc7 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -1691,13 +1691,18 @@ describe("bkit decisions counts", () => {
       const out = orchestratorPause(logs, [], 2, false);
       fs.writeFileSync(out, fs.readFileSync(out, "utf-8").replace("From: verify", `From: ${from}`));
       const status = roundsAt(root, logs, [0]);
-      if (from === "holistic")
-        fs.writeFileSync(
-          status,
-          fs
-            .readFileSync(status, "utf8")
-            .replaceAll('"step":"build-plan-verify"', '"step":"build-plan-verify-holistic"'),
-        );
+      const steps: Record<string, string> = {
+        verify: "build-plan-verify",
+        holistic: "build-plan-verify-holistic",
+        tests: "build-plan-verify",
+      };
+      fs.writeFileSync(
+        status,
+        fs
+          .readFileSync(status, "utf8")
+          .replaceAll('"step":"build-plan-verify"', `"step":"${steps[from]}"`),
+      );
+      commitAll(root, "record verification");
       const r = await run(
         [
           "decisions",
@@ -5208,9 +5213,61 @@ describe("bkit decisions route", () => {
           from,
           headers: ["Source changed: false", "Gate: FAIL"],
           loop: "Try again — progress",
-        }),
+        })
+          .replace(/^Decision:.*\n/gm, "")
+          .replace("Status: DECIDED", "Status: OPEN"),
       });
-      expect((await f.route("--rerun")).json).toMatchObject({ number, subStep });
+      const rerun = await f.route("--rerun");
+      expect(rerun.code, rerun.err).toBe(0);
+      expect(rerun.json).toMatchObject({ number, subStep });
+      expect(f.allowances()).toEqual([]);
+
+      const counted = fixture({
+        pause: `Question: CHALLENGE\nFrom: ${from}\nGroup: 1\n`,
+        verified: (sha) => [
+          rowOf("build-plan-verify", 1, sha, { group: 1, failures: 0 }),
+          rowOf("build-plan-verify-holistic", 2, sha, { failures: 0 }),
+        ],
+      });
+      const baseCheck = path.join(counted.root, "base-check.json");
+      fs.writeFileSync(
+        baseCheck,
+        JSON.stringify({
+          verdict: "none",
+          reason: null,
+          base: counted.sha,
+          source: "local",
+          failing: 3,
+          baseRed: 0,
+          branch: 3,
+          undetermined: 0,
+          cases: [],
+          adopt: false,
+        }),
+      );
+      const counts = await run(
+        [
+          "decisions",
+          "counts",
+          `--decision=${counted.file}`,
+          `--file=${counted.status}`,
+          `--loop=${from}`,
+          "--group=1",
+          "--attempt=1",
+          "--max=2",
+          `--base-check=${baseCheck}`,
+        ],
+        counted.root,
+      );
+      expect(counts.code, counts.err).toBe(0);
+      expect(counts.json).toMatchObject({ gateRerun: true, rerunFrom: from });
+      const resumed = await run(
+        ["status", "resume", "--workflow=build", `--file=${counted.status}`],
+        counted.root,
+      );
+      expect(resumed.code, resumed.err).toBe(0);
+      expect(resumed.json).toMatchObject({ gateRerun: true, rerunFrom: from });
+      expect(counted.allowances()).toEqual([]);
     }
   });
 
diff --git a/.bkit/core/engine/commands/workflow/loops.test.ts b/.bkit/core/engine/commands/workflow/loops.test.ts
index 197c98545..a5cccd3ae 100644
--- a/.bkit/core/engine/commands/workflow/loops.test.ts
+++ b/.bkit/core/engine/commands/workflow/loops.test.ts
@@ -3,7 +3,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { loopFixture } from "../../../../../tests/fixtures/loop-router.js";
 import { WORKFLOW_STEPS } from "./step-table.js";
-import { CommandError, parseFlags } from "../lib.js";
+import { parseFlags } from "../lib.js";
 import { COMMANDS } from "../registry.js";
 
 import { LOOPS, fixTestStep, gatedCheckStep, loopGateStep } from "./loops.js";
@@ -152,11 +152,35 @@ it("loops next returns continue after a green Gate rerun and routes red Gate rer
         ["FAIL", 1, "pause"],
       ] as const) {
         const f = fixture(true, max);
-        f.check(loop, "FAIL");
-        f.gate(loop, "FAIL");
+        const priorRepair: Record<string, () => void> = {
+          verify: () => {},
+          holistic: () => {
+            f.check("holistic", "FAIL");
+            f.step("build-plan-gaps-remediate-holistic", {
+              attempt: 1,
+              artifacts: [f.report("fix.md", "Verdict: PASS\nFixed: 1\n")],
+            });
+          },
+        };
+        priorRepair[loop]!();
+        const attempts: Record<string, number> = { verify: 1, holistic: 2 };
+        const attempt = attempts[loop]!;
+        f.check(loop, "FAIL", 1, { attempt });
+        const gateSteps: Record<string, string> = {
+          verify: "build-group-gate-1",
+          holistic: "build-holistic-gate",
+        };
+        f.row("test-run", {
+          step: gateSteps[loop],
+          verdict: "FAIL",
+          failures: 1,
+          attempt,
+          failedTests: ["a.test.ts > fails"],
+        });
+        const groupHeaders: Record<string, string> = { verify: "Group: 1\n", holistic: "" };
         const file = f.report(
           "build-decision-1-1.md",
-          `Question: CHALLENGE\nFrom: ${loop}\nGroup: 1\nSource changed: false\nGate: FAIL\n\n**Q1 — Verify loop:** another round?\nA) Try again — retry\nB) Decide — decide\nRecommended: A) Try again — step 3: progress\n`,
+          `Question: CHALLENGE\nFrom: ${loop}\n${groupHeaders[loop]}`,
         );
         f.row("decision-counts", {
           file,
@@ -164,7 +188,7 @@ it("loops next returns continue after a green Gate rerun and routes red Gate rer
           gate: "FAIL",
           loop: {
             title: "Verify",
-            options: ["Try again", "Decide"],
+            options: ["Try again", "Stop"],
             recommended: "Try again",
             reason: "progress",
           },
@@ -172,7 +196,14 @@ it("loops next returns continue after a green Gate rerun and routes red Gate rer
         f.row("decision-answer", { file, q: 1, by, answer: "Try again — progress" });
         const routes: Record<string, string> = { rerun: loop, owner: "retry" };
         f.step("build-decision", { route: routes[by], artifacts: [file] });
-        f.gate(loop, verdict);
+        const failures = { PASS: 0, FAIL: 1 };
+        f.row("test-run", {
+          step: gateSteps[loop],
+          verdict,
+          failures: failures[verdict],
+          attempt,
+          failedTests: ["a.test.ts > fails"],
+        });
         expect((await f.next(loop)).json.next, `${loop} ${by} ${verdict} ${max}`).toBe(next);
       }
     }
@@ -302,9 +333,9 @@ it("loops next routes tests rounds across continue, fix, pause on stuck trend or
 });
 
 it("loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff", async () => {
-  for (const loop of ["verify", "holistic"]) {
-    for (const changed of ["source", "plan", "none"]) {
-      for (const fixed of ["1", "0", "absent"]) {
+  for (const loop of ["verify", "holistic"] as const) {
+    for (const changed of ["source", "plan", "none"] as const) {
+      for (const fixed of ["1", "0", "absent"] as const) {
         const f = fixture();
         f.check(loop, "FAIL");
         f.step(fixMode[loop]!.step, {
@@ -316,7 +347,7 @@ it("loops next routes post-fix verify and holistic rounds to continue on source
         const targets = {
           source: path.join(f.root, "src/a.ts"),
           plan: f.plan,
-          none: path.join(f.root, "notes.md"),
+          none: path.join(f.logs, "notes.md"),
         };
         fs.writeFileSync(targets[changed], "changed\n");
         f.git("add", ".");
@@ -362,7 +393,9 @@ it("loops next rejects invalid workflow, debug loop names, bad group flags, miss
   const broken = fixture();
   broken.check("verify", "FAIL");
   broken.step("build-plan-gaps-remediate", { group: 1, attempt: 1, parentSha: "f".repeat(40) });
-  await expect(broken.next("verify")).rejects.toBeInstanceOf(CommandError);
+  const result = await broken.next("verify");
+  expect(result.code).toBe(2);
+  expect(result.err).toContain("[bkit-loops] post-fix git diff failed");
 });
 
 describe("build fix loops", () => {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 531d80f7b..066ad5322 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -287,3 +287,7 @@
 {"schema":3,"ts":1797933373401,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":28,"lastConfirmed":1797933373401}
 {"schema":3,"ts":1797933845804,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":14,"lastConfirmed":1797933845804}
 {"schema":3,"ts":1797937416914,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":15,"lastConfirmed":1797937416914}
+{"schema":3,"ts":1797938050931,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":16,"lastConfirmed":1797938050931}
+{"schema":3,"ts":1797938651714,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":17,"lastConfirmed":1797938651714}
+{"schema":3,"ts":1797939014323,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":18,"lastConfirmed":1797939014323}
+{"schema":3,"ts":1797939224388,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":19,"lastConfirmed":1797939224388}
