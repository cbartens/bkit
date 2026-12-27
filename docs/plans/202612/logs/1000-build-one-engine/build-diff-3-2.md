diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index dea619ae7..4e98c08ca 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -241,7 +241,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Narrate** | Protocol | all 6 | User-visible lines at step start, subagent return, pivot and blocker; after each numbered completion, show the engine's `progressLine` word for word as plain text outside code blocks. Delayed bookkeeping and repeated validation gates add no duplicate. Auto forwards its delegated workflow's lines; headless runs show them without acknowledgement. |
 | **Failures** | Protocol | all 6 | Apply explicit recovery routes first, including sandbox and read-only helper recovery; unresolved failures → **Failure Path**. |
 | **Placeholders** | Protocol | all 6 | Assert required `{PLACEHOLDERS}` non-empty before tool calls → else **Failure Path**. auto and plan name their own placeholders; auto derives `{OWNER}` / `{REPO}` from `{OWNER_REPO}` at Step 1. |
-| **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); exit 81 → end turn, re-run block; a flag still holding a literal `{PLACEHOLDER}` exits 2. |
+| **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
 | **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` pairs each `--agent` with its `--artifact`, derives the attempt, validates, records, commits and prints `comment`. It folds the worst verdict, summed `Failures`, any true boolean and the first supplied other field. Exit 5 or 6 → repair `reask.agent`'s report and retry once; success continues, failure takes **Failure Path**. **Interrupted review** overrides review fan-in repair. Exit 8 changes nothing: fix the hook and retry the unchanged attempt. Exit 82 retains the row after a commit failure → **Failure Path**. |
diff --git a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
index 493280319..6ee49f893 100644
--- a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
@@ -13,6 +13,8 @@ import * as path from "node:path";
 import { describe, expect, it } from "vitest";
 
 import { debugStart } from "../../commands/workflow/status.js";
+import { parseFlags } from "../../commands/lib.js";
+import { COMMANDS } from "../../commands/registry.js";
 import { loopFixture } from "../../../../../tests/fixtures/loop-router.js";
 import {
   BKIT_BUILD_GATES,
@@ -29,13 +31,19 @@ const WORKFLOWS_DIR = getWorkflowsRoot();
 it("bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists", () => {
   const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
   expect(text.match(/exit 81[^\n]*end turn[^\n]*re-run/g)).toHaveLength(1);
-  const start = text.search(/^### .*Step 1 —/m);
+  const start = text.search(/^## .*Step 1 —/m);
   expect(start).toBeGreaterThan(0);
   expect(text.slice(0, start)).toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
   expect(text.slice(start)).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
   const greenRoutes = [...text.matchAll(/tests green[^\n]*\n\s*```([\s\S]*?)(?=\n\d+\.|\n###)/g)];
   expect(greenRoutes).toHaveLength(2);
   for (const route of greenRoutes) expect(route[1]).not.toMatch(/exit >= 2/);
+  const sites = commandRoutes(text, /tests (?:run|red|green)\b|branches push\b/);
+  expect(sites).toHaveLength(9);
+  for (const site of sites) {
+    expect(site.route).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
+    expect(site.route).not.toMatch(/exit >= 2/);
+  }
   const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf8");
   expect(catalog).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
   expect(catalog).toContain("1-minute");
@@ -44,19 +52,43 @@ it("bkit-build.md states the exit 81 end-turn re-run rule once in Commands and r
 });
 
 it("loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate", async () => {
-  for (const loop of ["verify", "holistic"]) {
+  for (const [loop, step, base] of [
+    ["verify", "build-group-gate-1", "group"],
+    ["holistic", "build-holistic-gate", "feature-base"],
+  ] as const) {
     const f = loopFixture();
     try {
       f.check(loop, "FAIL");
       f.gate(loop, "FAIL");
       const result = await f.next(loop);
       expect(result.code, result.err).toBe(0);
-      expect(String(result.json.gateCommand)).toContain("/opt/test/bkit");
-      expect(String(result.json.gateCommand)).toContain("tests run");
-      const names: Record<string, string> = { verify: "Group gate", holistic: "Holistic gate" };
-      expect(String(result.json.gateCommand)).toContain(names[loop]);
+      const words = String(result.json.gateCommand)
+        .match(/(?:'[^']*'|[^\s'])+/g)!
+        .map((word) => word.replaceAll("'", ""));
+      expect(words.slice(0, 3)).toEqual(["/opt/test/bkit", "tests", "run"]);
+      const flags = parseFlags(
+        words.slice(3),
+        COMMANDS.find((command) => command.noun === "tests")!.verbs.run!.flags,
+      );
+      const bases = { group: f.sha, "feature-base": "feature-base" };
+      expect(flags).toEqual({
+        gate: ["bkit:gate:static-unit"],
+        workflow: "build",
+        step: `${step}-fix`,
+        attempt: "1",
+        file: f.file,
+        log: path.join(f.logs, `${step}-1-fix.log`),
+        changedSince: bases[base],
+        sincePassOf: `${step},${step}-fix`,
+      });
       const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
-      expect(text).toMatch(/Invoke `@bkit-build-plan-gaps-remediate`[\s\S]*?\{GATE_COMMAND\}/);
+      const context = text.match(
+        /Invoke `@bkit-build-plan-gaps-remediate`[^\n]*\n\s*Context: ([^\n]+)/,
+      )![1]!;
+      expect(context).toContain(
+        "supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic",
+      );
+      expect(context).toContain("`GATE_VERDICT` = FAIL");
     } finally {
       f.cleanup();
     }
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 6ca4e309c..886ec30c1 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -34,20 +34,33 @@ it("Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-dec
     expect(body).not.toMatch(
       /counters route|status route[^\n]*--require=(?:verdict|repeat-tests|loosened|scope)/,
     );
-    expect(body).not.toMatch(
+    const routing = body.slice(body.lastIndexOf('"{BKIT}" loops next'));
+    expect(routing).toContain("Route on `LOOP_NEXT`:");
+    expect(routing).not.toMatch(
       /\*\*If\*\*[^\n]*(?:VERIFY_VERDICT|HOLISTIC_VERDICT|GATE_VERDICT|LIMIT_EXCEEDED|REPEAT_TESTS)/,
     );
+    expect(body).toContain("Code failure: `NEXT_STEP` = `/bkit-debug {FID}`");
   }
+  const verify = stepBody(text, /Step 8 —/);
+  expect(verify).toMatch(/\*\*If\*\* `VERIFY_VERDICT` = PASS → list the plan's groups/);
+  expect(verify).toContain("tests plan-check");
+  expect(verify.indexOf("tests plan-check")).toBeLessThan(verify.indexOf("loops next"));
+  expect(verify).toContain("printed `groups` hold a group numbered above `GROUP`");
   const fixes = stepBody(text, /Step 9 —/);
   expect(fixes).toContain("--step=build-plan-gaps-remediate ");
   expect(fixes).toContain("--step=build-plan-gaps-remediate-holistic ");
   expect(fixes).toContain("--number=9");
   expect(fixes).toContain('--who="{HELPER_WHO}"');
-  expect(fixes).toContain("Code failure: NEXT_STEP");
-  expect(fixes).toContain("APPROVED_SENSITIVE");
+  expect(fixes.match(/steps finish[^\n]*--number=9/g)).toHaveLength(2);
   expect(fixes).toMatch(
     /Invoke `@bkit-build-plan-gaps-remediate`[^\n]*(?:\n[^\n]*){0,4}Read:[^\n]*sensitive-file/,
   );
+  const failureFix = stepBody(text, /Step 14 —/);
+  expect(failureFix).toContain("Hold as `APPROVED_SENSITIVE`");
+  expect(failureFix).toContain("`Breaking Changes confirmed` is ticked");
+  expect(failureFix).toContain("owner-answered `Fix now` `Sensitive files`");
+  expect(failureFix).toContain("build-decision-{RUN}-*.md");
+  expect(failureFix).toContain("`Approved sensitive files`: `{APPROVED_SENSITIVE}`");
 });
 
 it("Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1", () => {
diff --git a/.bkit/core/engine/commands/workflow/step-table.ts b/.bkit/core/engine/commands/workflow/step-table.ts
index 7e5821bad..d03c12d59 100644
--- a/.bkit/core/engine/commands/workflow/step-table.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.ts
@@ -320,8 +320,9 @@ export function runProgress(input: {
 }): { percent: number; progressLine: string } {
   const table = WORKFLOW_STEPS[input.workflow];
   const entry =
-    table.find((s) => input.step !== undefined && s.step === input.step) ??
-    table.find((s) => s.number === input.number);
+    table.find((s) => s.number === input.number && s.step === input.step) ??
+    table.find((s) => s.number === input.number) ??
+    table.find((s) => input.step !== undefined && s.step === input.step);
   if (entry === undefined) throw new Error("unknown workflow progress position");
   const steps = new Set(table.map((s) => s.number)).size;
   const groups = input.groups?.length ? input.groups : [1];
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index c9a36c897..ea762d93d 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -293,3 +293,5 @@
 {"schema":3,"ts":1797939224388,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":19,"lastConfirmed":1797939224388}
 {"schema":3,"ts":1797939410217,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":20,"lastConfirmed":1797939410217}
 {"schema":3,"ts":1797939463667,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":21,"lastConfirmed":1797939463667}
+{"schema":3,"ts":1797939724008,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":22,"lastConfirmed":1797939724008}
+{"schema":3,"ts":1797941045131,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":23,"lastConfirmed":1797941045131}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 16d2e7200..9961d419a 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -6380,19 +6380,6 @@ Release the lock. NEVER run `workflows fail`:
 **If** `related-decisions.md` is unreadable or incomplete → say so in the reader's Context.
 ```
 
-### workflow-question-no-reset
-
-- workflow: where-used
-- carriers: workflow `bkit-debug`
-
-```text
-a question never resets a count.
-```
-
-```retired
-a question NEVER resets a count.
-```
-
 ### workflow-no-workflows-fail
 
 - workflow: where-used
@@ -7702,6 +7689,16 @@ Read the runtime:
 Read the strategy the diagnosis was written for:
 ```
 
+### workflow-strategy-held
+
+- retired: yes
+
+```retired
+`nextStrategy` as `STRATEGY` and `repeatTests` as `REPEAT_TESTS`.
+`nextStrategy` as `STRATEGY`.
+`nextStrategy` as `{STRATEGY}`.
+```
+
 ### workflow-strategy-row-held
 
 - retired: yes
@@ -10629,7 +10626,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Narrate** | Protocol | all 6 | User-visible lines at step start, subagent return, pivot and blocker; after each numbered completion, show the engine's `progressLine` word for word as plain text outside code blocks. Delayed bookkeeping and repeated validation gates add no duplicate. Auto forwards its delegated workflow's lines; headless runs show them without acknowledgement. |
 | **Failures** | Protocol | all 6 | Apply explicit recovery routes first, including sandbox and read-only helper recovery; unresolved failures → **Failure Path**. |
 | **Placeholders** | Protocol | all 6 | Assert required `{PLACEHOLDERS}` non-empty before tool calls → else **Failure Path**. auto and plan name their own placeholders; auto derives `{OWNER}` / `{REPO}` from `{OWNER_REPO}` at Step 1. |
-| **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); exit 81 → end turn, re-run block; a flag still holding a literal `{PLACEHOLDER}` exits 2. |
+| **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
 | **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` pairs each `--agent` with its `--artifact`, derives the attempt, validates, records, commits and prints `comment`. It folds the worst verdict, summed `Failures`, any true boolean and the first supplied other field. Exit 5 or 6 → repair `reask.agent`'s report and retry once; success continues, failure takes **Failure Path**. **Interrupted review** overrides review fan-in repair. Exit 8 changes nothing: fix the hook and retry the unchanged attempt. Exit 82 retains the row after a commit failure → **Failure Path**. |
@@ -11284,6 +11281,7 @@ Holistic remediation routed to shared Step 9
 - source: `.bkit/core/workflows/bkit-debug.md`
 
 ```text
+**Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count within the active run; each new run starts fresh, with no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Loop Question** stops. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
 Read status.jsonl for repeated failing tests:
 **If** `TEST_VERDICT` = PASS → Step 5.
 Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.bkit/version b/.bkit/version
index e7d476296..38026bad1 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "0d653871c552e1d2e6bac580e3a89cf98eccd290544e87e44d7a35fb4d07fc17",
     ".bkit/prompts.md": "577228e8114ffa5876ec58281e57d19cc88a1e49a17f70e3f37e853ac0648cb0",
     ".bkit/trackers.md": "dd9c40bb95431a45bd7a2fe13fdfe693f4c0b05e4cdc421bcf6bdacb0efd0112",
-    ".bkit/workflows.md": "98f1c00caad4cd12e87342aa8fe699b79753ab14de0b72996c4c26dc84408cac",
+    ".bkit/workflows.md": "c5e00ee1c99073aba8ff18ccb4fad883b1c2c238fdc7a9b7722a9a9e203aab9b",
     ".bkit/README.md": "71e10895871c0d5f499660f9ba4e877f9b8530c5068485ee02c8563113079119",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "1b06a7428f513d22bbfff68bb85b53b87fe3f96f9e7b52a6b38938b53255a4fd",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index b5edbba9a..99c505d3a 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -241,7 +241,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Narrate** | Protocol | all 6 | User-visible lines at step start, subagent return, pivot and blocker; after each numbered completion, show the engine's `progressLine` word for word as plain text outside code blocks. Delayed bookkeeping and repeated validation gates add no duplicate. Auto forwards its delegated workflow's lines; headless runs show them without acknowledgement. |
 | **Failures** | Protocol | all 6 | Apply explicit recovery routes first, including sandbox and read-only helper recovery; unresolved failures → **Failure Path**. |
 | **Placeholders** | Protocol | all 6 | Assert required `{PLACEHOLDERS}` non-empty before tool calls → else **Failure Path**. auto and plan name their own placeholders; auto derives `{OWNER}` / `{REPO}` from `{OWNER_REPO}` at Step 1. |
-| **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); exit 81 → end turn, re-run block; a flag still holding a literal `{PLACEHOLDER}` exits 2. |
+| **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
 | **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` pairs each `--agent` with its `--artifact`, derives the attempt, validates, records, commits and prints `comment`. It folds the worst verdict, summed `Failures`, any true boolean and the first supplied other field. Exit 5 or 6 → repair `reask.agent`'s report and retry once; success continues, failure takes **Failure Path**. **Interrupted review** overrides review fan-in repair. Exit 8 changes nothing: fix the hook and retry the unchanged attempt. Exit 82 retains the row after a commit failure → **Failure Path**. |
diff --git a/dist/commands/workflow/step-table.js b/dist/commands/workflow/step-table.js
index 80ce68428..815f307ac 100644
--- a/dist/commands/workflow/step-table.js
+++ b/dist/commands/workflow/step-table.js
@@ -267,8 +267,9 @@ export const isResumable = (w) => w in WORKFLOW_STEPS;
 /** A completed numbered position, with build groups expanded in plan order. */
 export function runProgress(input) {
     const table = WORKFLOW_STEPS[input.workflow];
-    const entry = table.find((s) => input.step !== undefined && s.step === input.step) ??
-        table.find((s) => s.number === input.number);
+    const entry = table.find((s) => s.number === input.number && s.step === input.step) ??
+        table.find((s) => s.number === input.number) ??
+        table.find((s) => input.step !== undefined && s.step === input.step);
     if (entry === undefined)
         throw new Error("unknown workflow progress position");
     const steps = new Set(table.map((s) => s.number)).size;
