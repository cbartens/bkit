diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 8572ac5f3..a6fb72e63 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -764,7 +764,7 @@ The percentage uses nearest-integer rounding, and the ten-cell bar uses nearest-
 
 A task group's start is a completion too: `/bkit-build` Step 7 records `build-group-start` and shows its line, whose percentage counts Step 7 as done.
 
-`bkit status progress --file={STATUS}` prints the line of the newest finished step of the latest run in that log. A setup step, which a resume runs again, counts only when no other step is done. The command works the line out from that step's row and the rows before it, the current plan's groups and the saved retry allowance. It writes nothing, and prints nothing when no step is done.
+`bkit status progress --file={STATUS}` prints the line of the newest finished step of one run in that log: the run with the newest start or finished step. A setup step, which a resume runs again, counts only when no other step is done. The command works the line out from that step's row and the rows before it, the current plan's groups and the saved retry allowance. It writes nothing, and prints nothing when no step is done.
 
 `steps gate --progress-number` explicitly renders a gate-only completion after validation, without appending a completion row. The five Step 1 gates use their feature, month and held lock; ship's Base Check and Re-validate gates use their status file and numbers 3 and 9. Their existing step validation remains in force. Gates without the flag remain read-only validation and print no progress line; ordinary command journaling still applies.
 
diff --git a/.bkit/core/engine/commands/workflow/latest-progress.ts b/.bkit/core/engine/commands/workflow/latest-progress.ts
index ee64768eb..8a2023bb5 100644
--- a/.bkit/core/engine/commands/workflow/latest-progress.ts
+++ b/.bkit/core/engine/commands/workflow/latest-progress.ts
@@ -2,6 +2,7 @@ import { isUtf8 } from "node:buffer";
 import * as fs from "node:fs";
 import * as path from "node:path";
 
+import { tsCompare, type WorkflowRun } from "../../ledgers/status.js";
 import { CommandError } from "../lib.js";
 import { checkoutRoot } from "./review-findings.js";
 import { EXIT_NO_STATUS, readRuns } from "./status.js";
@@ -22,14 +23,19 @@ function hasLog(file: string): boolean {
   return true;
 }
 
+/** The time of a run's newest step row, or of its start without one. */
+const lastRowAt = (run: WorkflowRun): string => run.steps.at(-1)?.at ?? run.startedAt;
+
 /**
- * The progress line of the newest finished step of the latest run in `file`, or null without one.
+ * The progress line of the newest finished step of the run in `file` with the newest start or step
+ * row, or null without one.
  * A setup step's line stands only when no other step is done, because a resume runs setup again.
  */
 export function latestProgress(file: string): string | null {
   if (!hasLog(file)) return null;
   const run = readRuns(file)
     .filter((item) => isResumable(item.workflow))
+    .sort((a, b) => tsCompare(lastRowAt(a), lastRowAt(b)))
     .at(-1);
   if (run === undefined || !isResumable(run.workflow)) return null;
   const table = WORKFLOW_STEPS[run.workflow];
diff --git a/.bkit/core/engine/commands/workflow/step-table.test.ts b/.bkit/core/engine/commands/workflow/step-table.test.ts
index f27b20095..ff67c29d4 100644
--- a/.bkit/core/engine/commands/workflow/step-table.test.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.test.ts
@@ -948,3 +948,60 @@ describe("bkit status progress on a repeated debug fix step", () => {
     });
   });
 });
+
+describe("bkit status progress after another workflow ran in between", () => {
+  /** The line the command prints for this log, or undefined when it prints nothing. */
+  async function progressOf(rows: object[]) {
+    const file = log(rows);
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand(["status", "progress", `--file=${file}`, "--json"], COMMANDS, {
+      classicVerbs: new Set(["status"]),
+      cwd: path.dirname(file),
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    });
+    expect(code, err.join("")).toBe(0);
+    return out.length ? (JSON.parse(out.join("")) as { progressLine: string }) : undefined;
+  }
+
+  it("status progress follows a resumed build after another workflow ran in between", async () => {
+    const stopped = [
+      ...setUp("build"),
+      done("build", "build-plan-tasks", { group: 1, verdict: "PASS" }),
+    ];
+    const planStarted = [...stopped, started("plan")];
+    // The newer run is still working: nothing shows until it has a finished step.
+    expect(await progressOf(planStarted)).toBeUndefined();
+
+    const planFinished = [
+      ...planStarted,
+      done("plan", "plan-generate"),
+      done("plan", "plan-close-workflow"),
+    ];
+    expect(await progressOf(planFinished)).toEqual({
+      progressLine: "Progress: ██████████ 100% · Step 8/8 Close Workflow",
+    });
+
+    // A resumed build writes no new start row, only its repeated setup steps.
+    const resumed = [
+      ...planFinished,
+      done("build", "build-start-workflow"),
+      done("build", "build-worktree-setup"),
+    ];
+    expect(await progressOf(resumed)).toEqual({
+      progressLine: "Progress: ████░░░░░░ 44% · Step 7/16 Plan Execute · Group 1 of 1",
+    });
+  });
+
+  it("status progress shows a newer run's own line while that run is still working", async () => {
+    const rows = [
+      ...setUp("build"),
+      done("build", "build-plan-tasks", { group: 1, verdict: "PASS" }),
+      started("plan"),
+      done("plan", "plan-generate"),
+    ];
+    expect(await progressOf(rows)).toEqual({
+      progressLine: "Progress: ████░░░░░░ 38% · Step 3/8 Generate Plan",
+    });
+  });
+});
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 963a62211..c4dc67d5e 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -6,3 +6,4 @@
 {"schema":3,"ts":1798805484808,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/894#issuecomment-8279767986"],"recurrenceCount":6,"lastConfirmed":1798805484808}
 {"schema":3,"ts":1798805812245,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/894#issuecomment-8279767986"],"recurrenceCount":7,"lastConfirmed":1798805812245}
 {"schema":3,"ts":1798806162607,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/894#issuecomment-8279767986"],"recurrenceCount":8,"lastConfirmed":1798806162607}
+{"schema":3,"ts":1798846920666,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/894#issuecomment-8279767986"],"recurrenceCount":9,"lastConfirmed":1798846920666}
diff --git a/.bkit/version b/.bkit/version
index ecc99ead4..69f52180e 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "33d5626d54cbce6f0597f2ed44049876960fe90fce48a8369714bbc7d8a78573",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "618f87db8d733a86dd9d2078056da25b09ca0b8cb49fac1aefd33b0474251e5e",
+    ".bkit/workflows.md": "e4c200b4d8dc9d2aa13016b39524bb10d91c3709ac4df91b48c69158b6c04e1f",
     ".bkit/README.md": "dd9ae748c358bb9385196cbae48f4d50c4d51db6906a6a655085510246dea167",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 354c8ea85..eb380aa14 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -764,7 +764,7 @@ The percentage uses nearest-integer rounding, and the ten-cell bar uses nearest-
 
 A task group's start is a completion too: `/bkit-build` Step 7 records `build-group-start` and shows its line, whose percentage counts Step 7 as done.
 
-`bkit status progress --file={STATUS}` prints the line of the newest finished step of the latest run in that log. A setup step, which a resume runs again, counts only when no other step is done. The command works the line out from that step's row and the rows before it, the current plan's groups and the saved retry allowance. It writes nothing, and prints nothing when no step is done.
+`bkit status progress --file={STATUS}` prints the line of the newest finished step of one run in that log: the run with the newest start or finished step. A setup step, which a resume runs again, counts only when no other step is done. The command works the line out from that step's row and the rows before it, the current plan's groups and the saved retry allowance. It writes nothing, and prints nothing when no step is done.
 
 `steps gate --progress-number` explicitly renders a gate-only completion after validation, without appending a completion row. The five Step 1 gates use their feature, month and held lock; ship's Base Check and Re-validate gates use their status file and numbers 3 and 9. Their existing step validation remains in force. Gates without the flag remain read-only validation and print no progress line; ordinary command journaling still applies.
 
diff --git a/DETAILS.md b/DETAILS.md
index 750249eab..78d6b69bb 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3191 symbols · 70 files"]
+    n_bkit_core_engine_commands["commands<br/>3192 symbols · 70 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -363,7 +363,7 @@ flowchart LR
     nscripts_gate["gate<br/>100 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
-  n_bkit_core_engine_commands -->|717| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|721| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|616| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|260| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/latest-progress.js b/dist/commands/workflow/latest-progress.js
index e85674fc6..c78023590 100644
--- a/dist/commands/workflow/latest-progress.js
+++ b/dist/commands/workflow/latest-progress.js
@@ -1,6 +1,7 @@
 import { isUtf8 } from "node:buffer";
 import * as fs from "node:fs";
 import * as path from "node:path";
+import { tsCompare } from "../../ledgers/status.js";
 import { CommandError } from "../lib.js";
 import { checkoutRoot } from "./review-findings.js";
 import { EXIT_NO_STATUS, readRuns } from "./status.js";
@@ -22,8 +23,11 @@ function hasLog(file) {
         throw new CommandError(EXIT_NO_STATUS, `${file} is not valid UTF-8`);
     return true;
 }
+/** The time of a run's newest step row, or of its start without one. */
+const lastRowAt = (run) => run.steps.at(-1)?.at ?? run.startedAt;
 /**
- * The progress line of the newest finished step of the latest run in `file`, or null without one.
+ * The progress line of the newest finished step of the run in `file` with the newest start or step
+ * row, or null without one.
  * A setup step's line stands only when no other step is done, because a resume runs setup again.
  */
 export function latestProgress(file) {
@@ -31,6 +35,7 @@ export function latestProgress(file) {
         return null;
     const run = readRuns(file)
         .filter((item) => isResumable(item.workflow))
+        .sort((a, b) => tsCompare(lastRowAt(a), lastRowAt(b)))
         .at(-1);
     if (run === undefined || !isResumable(run.workflow))
         return null;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 9a0801b5e..9389a0df4 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3191 symbols · 70 files"]
+    n_bkit_core_engine_commands["commands<br/>3192 symbols · 70 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -140,7 +140,7 @@ flowchart LR
     nscripts_gate["gate<br/>100 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
-  n_bkit_core_engine_commands -->|717| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|721| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|616| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|260| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
diff --git a/docs/testing.md b/docs/testing.md
index 54a70a39d..1903713b6 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -914,7 +914,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 <!-- prettier-ignore -->
 | File | Tier | Scope |
 | --- | --- | --- |
-| `.bkit/core/engine/commands/workflow/step-table.test.ts` | Unit | Exact progress strings across all five workflow tables, build groups and sparse markers, changing group totals, loop backtracking, retry suffixes, ten-cell width and final-only 100%; `status resume` after a `route=continue` decision row (Build Challenge after a holistic round, Plan Execute after a group verify); a holistic verify row of any verdict with no gate row after it, and a `build-holistic-gate` row, resuming at Plan Verify Holistic, a done holistic fix row resuming at Plan Execute (no group), with `retry` to the holistic fix round and `continue` to Build Challenge; a `design-summary` FAIL row resuming at Summary, and a PASS or CONCERNS one at Suggest Plans. `DECISION_ROUTES` and `resolveDecisionTarget` send `holistic`, `holistic continue` and `holistic resume` to Plan Execute while a takeover task is unticked. `status progress` prints the line from before a stop, not the repeated setup steps, and takes the newer of two `debug-failure-remediate` rows, counted as attempt 2. |
+| `.bkit/core/engine/commands/workflow/step-table.test.ts` | Unit | Exact progress strings across all five workflow tables, build groups and sparse markers, changing group totals, loop backtracking, retry suffixes, ten-cell width and final-only 100%; `status resume` after a `route=continue` decision row (Build Challenge after a holistic round, Plan Execute after a group verify); a holistic verify row of any verdict with no gate row after it, and a `build-holistic-gate` row, resuming at Plan Verify Holistic, a done holistic fix row resuming at Plan Execute (no group), with `retry` to the holistic fix round and `continue` to Build Challenge; a `design-summary` FAIL row resuming at Summary, and a PASS or CONCERNS one at Suggest Plans. `DECISION_ROUTES` and `resolveDecisionTarget` send `holistic`, `holistic continue` and `holistic resume` to Plan Execute while a takeover task is unticked. `status progress` prints the line from before a stop, not the repeated setup steps, and takes the newer of two `debug-failure-remediate` rows, counted as attempt 2. With several workflows in one log, it prints the line of the run with the newest start or finished step: a newer run that is still working, or a build resumed after it. |
 | `.bkit/core/engine/commands/workflow/latest-progress.test.ts` | Unit | `status progress` exits 3 with the reason and prints no line on a log that is a directory, a link to itself or not valid UTF-8. |
 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | Unit | Shared finding parser for build challenge task blocks and plan/design `CRITICAL`/`OPTIONAL` section items, first-line and own-line `Confidence`/`Evidence`/`Location`/`Prior`, stronger-confidence deterministic merge, severity-pair matching, stable id assignment, active-run status derivation, `finding-check` binding, `build-tests-red` join, stale-evidence caller widening, check budget and floored `reviewVerdict`. |
 | `.bkit/core/engine/commands/workflow/review.test.ts` | Unit | `bkit review open` and `bkit review check` flag validation, secret scrubbing, replay/conflict/budget refusal, build-challenge round-2 scope artifact generation, plan/design snapshot open-list and rejected/unsettled rendering without code diffs, and unresolved-base fallback. |
