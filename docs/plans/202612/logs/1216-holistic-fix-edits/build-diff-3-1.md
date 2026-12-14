diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index f3a43fece..f3caf2308 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -6275,3 +6275,218 @@ describe("bkit steps finish — a build code step makes the generated output cur
     expect(git(cwd, "status", "--porcelain")).toBe("");
   });
 });
+
+describe("bkit steps finish — plan tick rollback and Tasks validation", () => {
+  function seedVerifyRepo() {
+    const cwd = repo();
+    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/1-x"), { recursive: true });
+    const planRel = "docs/plans/202612/1-x-plan.md";
+    const statusRel = "docs/plans/202612/logs/1-x/status.jsonl";
+    const planBody = [
+      "# Plan",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### TASK GROUP 1: First",
+      "",
+      "<!-- bkit:task 1 start -->",
+      "- [ ] **TASK 1:** First task",
+      "<!-- bkit:task 1 end -->",
+      "<!-- bkit:group 1 end -->",
+      "",
+      "<!-- bkit:group 2 start -->",
+      "### TASK GROUP 2: Second",
+      "",
+      "<!-- bkit:task 2 start -->",
+      "- [ ] **TASK 2:** Second task",
+      "<!-- bkit:task 2 end -->",
+      "<!-- bkit:group 2 end -->",
+      "",
+    ].join("\n");
+    write(cwd, planRel, planBody);
+    const baseSha = git(cwd, "rev-parse", "HEAD");
+    const statusBody =
+      JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-14T10:00:00Z",
+        parentSha: baseSha,
+      }) + "\n";
+    write(cwd, statusRel, statusBody);
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-q", "-m", "start build");
+    return { cwd, planRel, statusRel, planBody, statusBody };
+  }
+
+  function verifyArtifact(tasksHeader: string, scope = "Group 1") {
+    return [
+      "Verdict: PASS",
+      "Failures: 0",
+      "Fixable: false",
+      `Tasks: ${tasksHeader}`,
+      "Loosened: none",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Verify",
+      "",
+      "## Scope",
+      scope,
+      "",
+      "## Groups Verified",
+      scope,
+      "",
+      "## Integration Gaps",
+      "None",
+      "",
+      "## Previously Attempted",
+      "None",
+      "",
+      "## Notes",
+      "All satisfied.",
+      "",
+      "## Identified Gaps Log",
+      "None",
+      "",
+    ].join("\n");
+  }
+
+  it("rolls back ticked plan file when writeStepRow throws during build-plan-verify finish", async () => {
+    const { cwd, planRel, statusRel, planBody } = seedVerifyRepo();
+    const verifyRel = "docs/plans/202612/logs/1-x/build-plan-verify-1-1.md";
+    write(cwd, verifyRel, verifyArtifact("1"));
+
+    const res = await run(cwd, [
+      "steps",
+      "finish",
+      `--file=${statusRel}`,
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--group=1",
+      "--attempt-of=build-plan-verify:next",
+      "--agent=bkit-build-plan-verify",
+      "--artifact=docs/plans/202612/logs/1-x/build-plan-verify-1-<attempt>.md",
+      `--plan=${planRel}`,
+    ]);
+
+    expect(res.code).toBe(2);
+    expect(res.err).toContain("--message");
+    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toBe(planBody);
+    expect(git(cwd, "diff", "--", planRel)).toBe("");
+  });
+
+  it("emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks", async () => {
+    const { cwd, planRel, statusRel, planBody } = seedVerifyRepo();
+    const verifyRel = "docs/plans/202612/logs/1-x/build-plan-verify-1-1.md";
+    write(cwd, verifyRel, verifyArtifact("1"));
+    write(cwd, ".git/hooks/pre-commit", "#!/bin/sh\necho blocked >&2\nexit 1\n");
+    fs.chmodSync(path.join(cwd, ".git/hooks/pre-commit"), 0o755);
+
+    const res = await run(cwd, [
+      "steps",
+      "finish",
+      `--file=${statusRel}`,
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--group=1",
+      "--attempt-of=build-plan-verify:next",
+      "--agent=bkit-build-plan-verify",
+      "--artifact=docs/plans/202612/logs/1-x/build-plan-verify-1-<attempt>.md",
+      `--plan=${planRel}`,
+      "--message=chore(1-x): plan-verify group 1 attempt <attempt>",
+    ]);
+
+    expect(res.code).toBe(8);
+    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toBe(planBody);
+    expect(res.json.ticked).toEqual([]);
+  });
+
+  it("returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header", async () => {
+    const { cwd, planRel, statusRel, planBody, statusBody } = seedVerifyRepo();
+    const verifyRel = "docs/plans/202612/logs/1-x/build-plan-verify-1-1.md";
+    const verifyArgs = [
+      "steps",
+      "finish",
+      `--file=${statusRel}`,
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--group=1",
+      "--attempt-of=build-plan-verify:next",
+      "--agent=bkit-build-plan-verify",
+      "--artifact=docs/plans/202612/logs/1-x/build-plan-verify-1-<attempt>.md",
+      `--plan=${planRel}`,
+      "--message=chore(1-x): plan-verify group 1 attempt <attempt>",
+    ];
+
+    // Malformed Tasks header in group mode.
+    write(cwd, verifyRel, verifyArtifact("TASK 1"));
+    const malformed = await run(cwd, verifyArgs);
+    expect(malformed.code, malformed.err).toBe(6);
+    expect(malformed.json.reask).toEqual({
+      agent: "bkit-build-plan-verify",
+      artifact: verifyRel,
+    });
+    expect(malformed.json.problem).toContain("Tasks:");
+    expect(malformed.json.problem).not.toContain("--tasks");
+    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toBe(planBody);
+    expect(fs.readFileSync(path.join(cwd, statusRel), "utf-8")).toBe(statusBody);
+
+    // Out-of-group task number (task 2 belongs to group 2, not group 1).
+    write(cwd, verifyRel, verifyArtifact("2"));
+    const outOfGroup = await run(cwd, verifyArgs);
+    expect(outOfGroup.code, outOfGroup.err).toBe(6);
+    expect(outOfGroup.json.reask).toEqual({
+      agent: "bkit-build-plan-verify",
+      artifact: verifyRel,
+    });
+    expect(outOfGroup.json.problem).toContain("Tasks:");
+    expect(outOfGroup.json.problem).not.toContain("--tasks");
+    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toBe(planBody);
+    expect(fs.readFileSync(path.join(cwd, statusRel), "utf-8")).toBe(statusBody);
+
+    // Malformed Tasks header in holistic mode.
+    const holisticRel = "docs/plans/202612/logs/1-x/build-plan-verify-holistic-1-1.md";
+    const holisticArgs = [
+      "steps",
+      "finish",
+      `--file=${statusRel}`,
+      "--workflow=build",
+      "--step=build-plan-verify-holistic",
+      "--attempt-of=build-plan-verify-holistic:next",
+      "--agent=bkit-build-plan-verify",
+      "--artifact=docs/plans/202612/logs/1-x/build-plan-verify-holistic-1-<attempt>.md",
+      `--plan=${planRel}`,
+      "--message=chore(1-x): plan-verify-holistic attempt <attempt>",
+    ];
+    write(cwd, holisticRel, verifyArtifact("Group 1: 1", "Holistic"));
+    const holisticMalformed = await run(cwd, holisticArgs);
+    expect(holisticMalformed.code, holisticMalformed.err).toBe(6);
+    expect(holisticMalformed.json.reask).toEqual({
+      agent: "bkit-build-plan-verify",
+      artifact: holisticRel,
+    });
+    expect(holisticMalformed.json.problem).toContain("Tasks:");
+    expect(holisticMalformed.json.problem).not.toContain("--tasks");
+    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toBe(planBody);
+    expect(fs.readFileSync(path.join(cwd, statusRel), "utf-8")).toBe(statusBody);
+
+    // Task absent from the plan in holistic mode.
+    write(cwd, holisticRel, verifyArtifact("99", "Holistic"));
+    const missingTask = await run(cwd, holisticArgs);
+    expect(missingTask.code, missingTask.err).toBe(6);
+    expect(missingTask.json.reask).toEqual({
+      agent: "bkit-build-plan-verify",
+      artifact: holisticRel,
+    });
+    expect(missingTask.json.problem).toContain("Tasks:");
+    expect(missingTask.json.problem).not.toContain("--tasks");
+
+    // CLI input errors (e.g. missing --plan file) still exit 2 without reask.
+    write(cwd, verifyRel, verifyArtifact("1"));
+    const badPlan = await run(cwd, [
+      ...verifyArgs.filter((a) => !a.startsWith("--plan=")),
+      "--plan=docs/plans/202612/missing-plan.md",
+    ]);
+    expect(badPlan.code).toBe(2);
+    expect(badPlan.json).toBeUndefined();
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index cb04cfa7b..0685a7c58 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -100,6 +100,7 @@ import {
 } from "./tests.js";
 import {
   addTakeoverTasks,
+  PlanTickTasksError,
   preparePlanTick,
   type PlanTickPreparation,
   type TakeoverEntry,
@@ -2130,14 +2131,26 @@ async function finish(ctx: RunContext): Promise<number> {
   if (isVerifyTickStep && str(f.plan) !== undefined) {
     if (fields.Tasks === undefined)
       throw new CommandError(EXIT.USAGE, `--plan on ${step} requires a Tasks header field`);
-    planTick = preparePlanTick({
-      cwd: ctx.cwd,
-      planArg: str(f.plan)!,
-      group: step === "build-plan-verify" ? group : undefined,
-      tasks: [fields.Tasks],
-      greenArg: greenFlag === undefined ? undefined : fill(greenFlag, attempt),
-      allowCrossGroup: step === "build-plan-verify-holistic",
-    });
+    try {
+      planTick = preparePlanTick({
+        cwd: ctx.cwd,
+        planArg: str(f.plan)!,
+        group: step === "build-plan-verify" ? group : undefined,
+        tasks: [fields.Tasks],
+        tasksLabel: "Tasks:",
+        greenArg: greenFlag === undefined ? undefined : fill(greenFlag, attempt),
+        allowCrossGroup: step === "build-plan-verify-holistic",
+      });
+    } catch (err) {
+      if (err instanceof PlanTickTasksError && agents.length > 0) {
+        const detail = err.message.startsWith("Tasks:") ? err.message : `Tasks: ${err.message}`;
+        const problem = `${artifacts[0]}: ${detail}`;
+        ctx.log(problem);
+        ctx.emit({ reask: { agent: agents[0], artifact: artifacts[0] }, problem });
+        return EXIT_INVALID;
+      }
+      throw err;
+    }
   }
 
   let message = str(f.message);
@@ -2228,25 +2241,32 @@ async function finish(ctx: RunContext): Promise<number> {
 
   if (planTick !== undefined && planTick.ticked.length > 0)
     fs.writeFileSync(planTick.planFile, planTick.nextText);
-  const written = writeStepRow(
-    ctx.cwd,
-    {
-      file,
-      workflow,
-      step,
-      verdict,
-      failures,
-      attempt,
-      group,
-      strategy,
-      artifacts: allArtifacts,
-      extras,
-      parentSha: str(f.parentSha),
-      commit: commit as "auto" | "none",
-      message,
-    },
-    ctx.log,
-  );
+  let written: ReturnType<typeof writeStepRow>;
+  try {
+    written = writeStepRow(
+      ctx.cwd,
+      {
+        file,
+        workflow,
+        step,
+        verdict,
+        failures,
+        attempt,
+        group,
+        strategy,
+        artifacts: allArtifacts,
+        extras,
+        parentSha: str(f.parentSha),
+        commit: commit as "auto" | "none",
+        message,
+      },
+      ctx.log,
+    );
+  } catch (err) {
+    if (planTick !== undefined && planTick.ticked.length > 0)
+      fs.writeFileSync(planTick.planFile, planTick.originalText);
+    throw err;
+  }
   if (written.code !== EXIT.OK && planTick !== undefined && planTick.ticked.length > 0)
     fs.writeFileSync(planTick.planFile, planTick.originalText);
   if (written.code === EXIT.OK && planTick !== undefined) {
@@ -2276,7 +2296,7 @@ async function finish(ctx: RunContext): Promise<number> {
     parentSha: written.row.parentSha,
     commit: written.commit,
     ...(written.progressLine === undefined ? {} : { progressLine: written.progressLine }),
-    ...(planTick === undefined ? {} : { ticked: planTick.ticked }),
+    ...(planTick === undefined ? {} : { ticked: written.code === EXIT.OK ? planTick.ticked : [] }),
     pass,
     generate,
     ...(addedWorkflowKeys.length > 0 ? { generatedWorkflows: addedWorkflowKeys } : {}),
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index 37bc35264..1d4dcec12 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -88,12 +88,19 @@ function groupTasks(plan: Plan, arg: string, group: number): PlanTaskBlock[] {
   return plan.tasks.filter((t) => t.group === group);
 }
 
+/** Thrown when the task list passed to `preparePlanTick` is malformed, unknown, or out of group. */
+export class PlanTickTasksError extends CommandError {
+  constructor(message: string) {
+    super(EXIT.USAGE, message);
+  }
+}
+
 /**
  * The task numbers a repeated value names: comma- or space-separated, each a positive
  * integer. The token `none` names nothing to tick, so the verify header's empty form
  * (`Tasks: none`) passes straight through as `ticked: []`.
  */
-function taskNumbers(values: readonly string[], flag: string): number[] {
+function taskNumbers(values: readonly string[], label: string): number[] {
   const numbers: number[] = [];
   let none = false;
   for (const value of values)
@@ -103,14 +110,11 @@ function taskNumbers(values: readonly string[], flag: string): number[] {
         continue;
       }
       if (!/^[1-9][0-9]*$/.test(token))
-        throw new CommandError(
-          EXIT.USAGE,
-          `--${flag} must name positive task numbers, got "${token}"`,
-        );
+        throw new PlanTickTasksError(`${label} must name positive task numbers, got "${token}"`);
       const n = Number(token);
       if (!numbers.includes(n)) numbers.push(n);
     }
-  if (numbers.length === 0 && !none) throw new CommandError(EXIT.USAGE, `--${flag} names no task`);
+  if (numbers.length === 0 && !none) throw new PlanTickTasksError(`${label} names no task`);
   return numbers;
 }
 
@@ -596,11 +600,21 @@ export function preparePlanTick(opts: {
   planArg: string;
   group?: number;
   tasks?: readonly string[];
+  tasksLabel?: string;
   greenArg?: string;
   decisionArg?: string;
   allowCrossGroup?: boolean;
 }): PlanTickPreparation {
-  const { cwd, planArg, group, tasks: tasksFlag, greenArg, decisionArg, allowCrossGroup } = opts;
+  const {
+    cwd,
+    planArg,
+    group,
+    tasks: tasksFlag,
+    tasksLabel = "--tasks",
+    greenArg,
+    decisionArg,
+    allowCrossGroup,
+  } = opts;
   if (greenArg === "") throw new CommandError(EXIT.USAGE, "--green must be non-empty");
   if (decisionArg === "") throw new CommandError(EXIT.USAGE, "--decision must be non-empty");
   if (tasksFlag === undefined && greenArg === undefined && decisionArg === undefined)
@@ -622,12 +636,12 @@ export function preparePlanTick(opts: {
     throw new CommandError(EXIT.USAGE, "missing required flag --group");
   const plan = readPlan(cwd, planArg);
   const candidates = group === undefined ? plan.tasks : groupTasks(plan, planArg, group);
-  let named = tasksFlag === undefined ? undefined : taskNumbers(tasksFlag, "tasks");
+  let named = tasksFlag === undefined ? undefined : taskNumbers(tasksFlag, tasksLabel);
   for (const n of named ?? []) {
     const task = plan.tasks.find((t) => t.task === n);
-    if (task === undefined) throw new CommandError(EXIT.USAGE, `${planArg} has no TASK ${n}`);
+    if (task === undefined) throw new PlanTickTasksError(`${planArg} has no TASK ${n}`);
     if (group !== undefined && task.group !== group)
-      throw new CommandError(EXIT.USAGE, `TASK ${n} is in group ${task.group}, not group ${group}`);
+      throw new PlanTickTasksError(`TASK ${n} is in group ${task.group}, not group ${group}`);
   }
   if (decisionFile !== undefined) {
     const problem = decisionProblem(decisionFileHeader(readDecision, decisionFile), group);
diff --git a/DETAILS.md b/DETAILS.md
index 34791bf4d..1c04cbf1a 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>347 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2484 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2487 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 8b32cc854..27fe5154d 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -33,7 +33,7 @@ import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraF
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
 import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
 import { PLAN_TASKS_STEP, isGitObjectSha, managedActiveWorkflowRows, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
-import { addTakeoverTasks, preparePlanTick, } from "./tasks.js";
+import { addTakeoverTasks, PlanTickTasksError, preparePlanTick, } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
 /** The recorded file blob an agent can inspect while restoring one locked test. */
 function recordedTestBaseline(test) {
@@ -1759,14 +1759,27 @@ async function finish(ctx) {
     if (isVerifyTickStep && str(f.plan) !== undefined) {
         if (fields.Tasks === undefined)
             throw new CommandError(EXIT.USAGE, `--plan on ${step} requires a Tasks header field`);
-        planTick = preparePlanTick({
-            cwd: ctx.cwd,
-            planArg: str(f.plan),
-            group: step === "build-plan-verify" ? group : undefined,
-            tasks: [fields.Tasks],
-            greenArg: greenFlag === undefined ? undefined : fill(greenFlag, attempt),
-            allowCrossGroup: step === "build-plan-verify-holistic",
-        });
+        try {
+            planTick = preparePlanTick({
+                cwd: ctx.cwd,
+                planArg: str(f.plan),
+                group: step === "build-plan-verify" ? group : undefined,
+                tasks: [fields.Tasks],
+                tasksLabel: "Tasks:",
+                greenArg: greenFlag === undefined ? undefined : fill(greenFlag, attempt),
+                allowCrossGroup: step === "build-plan-verify-holistic",
+            });
+        }
+        catch (err) {
+            if (err instanceof PlanTickTasksError && agents.length > 0) {
+                const detail = err.message.startsWith("Tasks:") ? err.message : `Tasks: ${err.message}`;
+                const problem = `${artifacts[0]}: ${detail}`;
+                ctx.log(problem);
+                ctx.emit({ reask: { agent: agents[0], artifact: artifacts[0] }, problem });
+                return EXIT_INVALID;
+            }
+            throw err;
+        }
     }
     let message = str(f.message);
     if (message !== undefined) {
@@ -1844,21 +1857,29 @@ async function finish(ctx) {
     }
     if (planTick !== undefined && planTick.ticked.length > 0)
         fs.writeFileSync(planTick.planFile, planTick.nextText);
-    const written = writeStepRow(ctx.cwd, {
-        file,
-        workflow,
-        step,
-        verdict,
-        failures,
-        attempt,
-        group,
-        strategy,
-        artifacts: allArtifacts,
-        extras,
-        parentSha: str(f.parentSha),
-        commit: commit,
-        message,
-    }, ctx.log);
+    let written;
+    try {
+        written = writeStepRow(ctx.cwd, {
+            file,
+            workflow,
+            step,
+            verdict,
+            failures,
+            attempt,
+            group,
+            strategy,
+            artifacts: allArtifacts,
+            extras,
+            parentSha: str(f.parentSha),
+            commit: commit,
+            message,
+        }, ctx.log);
+    }
+    catch (err) {
+        if (planTick !== undefined && planTick.ticked.length > 0)
+            fs.writeFileSync(planTick.planFile, planTick.originalText);
+        throw err;
+    }
     if (written.code !== EXIT.OK && planTick !== undefined && planTick.ticked.length > 0)
         fs.writeFileSync(planTick.planFile, planTick.originalText);
     if (written.code === EXIT.OK && planTick !== undefined) {
@@ -1889,7 +1910,7 @@ async function finish(ctx) {
         parentSha: written.row.parentSha,
         commit: written.commit,
         ...(written.progressLine === undefined ? {} : { progressLine: written.progressLine }),
-        ...(planTick === undefined ? {} : { ticked: planTick.ticked }),
+        ...(planTick === undefined ? {} : { ticked: written.code === EXIT.OK ? planTick.ticked : [] }),
         pass,
         generate,
         ...(addedWorkflowKeys.length > 0 ? { generatedWorkflows: addedWorkflowKeys } : {}),
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index 6f0c36c1d..616a4a9b9 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -46,12 +46,18 @@ function groupTasks(plan, arg, group) {
         throw new CommandError(EXIT.USAGE, `${arg} has no GROUP ${group}`);
     return plan.tasks.filter((t) => t.group === group);
 }
+/** Thrown when the task list passed to `preparePlanTick` is malformed, unknown, or out of group. */
+export class PlanTickTasksError extends CommandError {
+    constructor(message) {
+        super(EXIT.USAGE, message);
+    }
+}
 /**
  * The task numbers a repeated value names: comma- or space-separated, each a positive
  * integer. The token `none` names nothing to tick, so the verify header's empty form
  * (`Tasks: none`) passes straight through as `ticked: []`.
  */
-function taskNumbers(values, flag) {
+function taskNumbers(values, label) {
     const numbers = [];
     let none = false;
     for (const value of values)
@@ -61,13 +67,13 @@ function taskNumbers(values, flag) {
                 continue;
             }
             if (!/^[1-9][0-9]*$/.test(token))
-                throw new CommandError(EXIT.USAGE, `--${flag} must name positive task numbers, got "${token}"`);
+                throw new PlanTickTasksError(`${label} must name positive task numbers, got "${token}"`);
             const n = Number(token);
             if (!numbers.includes(n))
                 numbers.push(n);
         }
     if (numbers.length === 0 && !none)
-        throw new CommandError(EXIT.USAGE, `--${flag} names no task`);
+        throw new PlanTickTasksError(`${label} names no task`);
     return numbers;
 }
 /**
@@ -459,7 +465,7 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log, capsOv
  * fail before side effects (tracker comments, commits) and roll back cleanly on failure.
  */
 export function preparePlanTick(opts) {
-    const { cwd, planArg, group, tasks: tasksFlag, greenArg, decisionArg, allowCrossGroup } = opts;
+    const { cwd, planArg, group, tasks: tasksFlag, tasksLabel = "--tasks", greenArg, decisionArg, allowCrossGroup, } = opts;
     if (greenArg === "")
         throw new CommandError(EXIT.USAGE, "--green must be non-empty");
     if (decisionArg === "")
@@ -482,13 +488,13 @@ export function preparePlanTick(opts) {
         throw new CommandError(EXIT.USAGE, "missing required flag --group");
     const plan = readPlan(cwd, planArg);
     const candidates = group === undefined ? plan.tasks : groupTasks(plan, planArg, group);
-    let named = tasksFlag === undefined ? undefined : taskNumbers(tasksFlag, "tasks");
+    let named = tasksFlag === undefined ? undefined : taskNumbers(tasksFlag, tasksLabel);
     for (const n of named ?? []) {
         const task = plan.tasks.find((t) => t.task === n);
         if (task === undefined)
-            throw new CommandError(EXIT.USAGE, `${planArg} has no TASK ${n}`);
+            throw new PlanTickTasksError(`${planArg} has no TASK ${n}`);
         if (group !== undefined && task.group !== group)
-            throw new CommandError(EXIT.USAGE, `TASK ${n} is in group ${task.group}, not group ${group}`);
+            throw new PlanTickTasksError(`TASK ${n} is in group ${task.group}, not group ${group}`);
     }
     if (decisionFile !== undefined) {
         const problem = decisionProblem(decisionFileHeader(readDecision, decisionFile), group);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 3e052eba3..642061af9 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>347 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2484 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2487 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -305,7 +305,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_steps["steps<br/>107 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>43 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tasks["tasks<br/>31 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tasks["tasks<br/>34 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests["tests<br/>163 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>39 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>14 symbols · 1 files"]
@@ -487,6 +487,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runtime -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_ledgers_journal
+  n_bkit_core_engine_commands_workflow_tasks -->|10| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_install_modules_antigravity -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_install_modules_claude -->|10| n_bkit_core_engine_install_modules_core
@@ -562,10 +563,10 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_counters
+  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_tasks
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
-  n_bkit_core_engine_commands_workflow_tasks -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_worktrees
@@ -960,7 +961,7 @@ flowchart LR
   linkStyle 222 stroke:#59636eb3,stroke-width:3px
   linkStyle 223 stroke:#59636eb3,stroke-width:3px
   linkStyle 224 stroke:#59636eb3,stroke-width:3px
-  linkStyle 225 stroke:#59636e80,stroke-width:2px
+  linkStyle 225 stroke:#59636eb3,stroke-width:3px
   linkStyle 226 stroke:#59636e80,stroke-width:2px
   linkStyle 227 stroke:#59636e80,stroke-width:2px
   linkStyle 228 stroke:#59636e80,stroke-width:2px
@@ -1001,6 +1002,7 @@ flowchart LR
   linkStyle 263 stroke:#59636e80,stroke-width:2px
   linkStyle 264 stroke:#59636e80,stroke-width:2px
   linkStyle 265 stroke:#59636e80,stroke-width:2px
+  linkStyle 266 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 249824f41..a431e8612 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -716,3 +716,6 @@
 {"schema":3,"ts":1797220893511,"firstTs":1797220893511,"updates":1,"kind":"deferral","key":"1214-build-recording-fix-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1125-79facc62","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1214-build-recording-fix"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A worker that passes `--by=headless --point=build.verify` or `--by=rerun` with a lone `--fix-task=Q2=31` gets no refusal: the headless branch returns before the new check, re-applies the recommendations and exits 0 with no `fixTask` recorded, and rerun on an open `Gate: FAIL` loop pause appends a `Try again` row for Q1, though Success Criterion 2 says any lone `--fix-task` passed with `--by` is a usage error","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1125: A worker that passes `--by=headless --point=build.verify` or `--by=rerun` with a lone `--fix-task=Q2=31` gets no refusal: the headless branch returns before the new check, re-applies the recommendations and exits 0 with no `fixTask` recorded, and rerun on an open `Gate: FAIL` loop pause appends a `Try again` row for Q1, though Success Criterion 2 says any lone `--fix-task` passed with `--by` is a usage error. Done when: The owner decides which part of the plan governs, because the plan says both and no agent can choose between them. Success Criterion 2 says \"A lone `--fix-task` passed together with `--by` is a usage error\". The Open Questions assumption says `--by=headless` and `--by=rerun` keep ignoring a stray `--fix-task`, and that box is unticked. Then either the lone-form refusal runs before the `by === \"headless\"` branch and covers every `--by` value, or Success Criterion 2 and the test name say `--by=owner`.","source":".bkit/core/engine/commands/workflow/decisions.ts:1125","status":"OPEN"}
 {"schema":3,"ts":1797222590652,"firstTs":1797222590652,"updates":1,"kind":"deferral","key":"1214-build-recording-fix-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1207-092f598b","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1214-build-recording-fix"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A worker that passes `--by=owner --fix-task=Q2=31` together with `--q`, `--confirm`, `--reject` or `--reason-file` is told `--fix-task` goes \"alone for a Fix now already recorded\", drops the extra flag but keeps `--by=owner` because the message never says the lone form takes no `--by`, and is refused a second time by the new lone-form check before it learns to drop `--by`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1207: A worker that passes `--by=owner --fix-task=Q2=31` together with `--q`, `--confirm`, `--reject` or `--reason-file` is told `--fix-task` goes \"alone for a Fix now already recorded\", drops the extra flag but keeps `--by=owner` because the message never says the lone form takes no `--by`, and is refused a second time by the new lone-form check before it learns to drop `--by`. Done when: The usage error for `--fix-task` mixed with `--q`, `--confirm`, `--reject` or `--reason-file` says the lone form takes no `--by` (for example \"or alone, with no --by, for a Fix now already recorded\"), matching the `fix-task` flag help and the `--fix-task alone takes no --by` refusal; the call still exits 2 and writes no row.","source":".bkit/core/engine/commands/workflow/decisions.ts:1207","status":"OPEN"}
 {"schema":3,"ts":1797244197029,"firstTs":1797244197029,"updates":1,"kind":"deferral","key":"1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-counters-ts-514-ef41d8cb","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1216-holistic-fix-edits"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"counters progress excludes the plan file via SOURCE_PATHS and marks a plan-only verify or holistic fix that reduced failures as stuck","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/counters.ts:514: counters progress excludes the plan file via SOURCE_PATHS and marks a plan-only verify or holistic fix that reduced failures as stuck. Done when: When a verify or holistic fix round edits only the run's plan file and reduces the next verification's failure count before hitting `maxAttempts`, `bkit counters progress` and `bkit decisions counts --loop=verify|holistic` report `trend: \"closing\"` instead of `\"stuck\"`. No agent can settle this because `SOURCE_PATHS` in `.bkit/core/engine/commands/workflow/open-decision.ts:729-734` is shared with `sourceChangedSinceVerify` (used by `decisions skip`) and naively adding the plan file would cause Step 8/10 `tasks tick` or Decision Pause plan edits to falsely report `codeChanged: true` / `sourceChanged: true`: the owner must decide whether `loopProgress` tracks non-tick plan edits separately for verify/holistic loops while keeping `SOURCE_PATHS` unchanged for `build.tests` and `decisions skip`.. Tests: `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports trend closing when a plan-only fix reduces verify failures` fails on `counters progress` returning `codeChanged: false` and `trend: \"stuck\"` when only `docs/plans/202610/1-x-plan.md` changed between two verify rounds whose failures dropped from 5 to 2","remediation":"When a verify or holistic fix round edits only the run's plan file and reduces the next verification's failure count before hitting `maxAttempts`, `bkit counters progress` and `bkit decisions counts --loop=verify|holistic` report `trend: \"closing\"` instead of `\"stuck\"`. No agent can settle this because `SOURCE_PATHS` in `.bkit/core/engine/commands/workflow/open-decision.ts:729-734` is shared with `sourceChangedSinceVerify` (used by `decisions skip`) and naively adding the plan file would cause Step 8/10 `tasks tick` or Decision Pause plan edits to falsely report `codeChanged: true` / `sourceChanged: true`: the owner must decide whether `loopProgress` tracks non-tick plan edits separately for verify/holistic loops while keeping `SOURCE_PATHS` unchanged for `build.tests` and `decisions skip`.","source":".bkit/core/engine/commands/workflow/counters.ts:514","status":"OPEN"}
+{"schema":3,"ts":1797254504275,"firstTs":1797254504275,"updates":1,"kind":"deferral","key":"1216-holistic-fix-edits-challenge-low-bkit-core-engine-commands-workflow-steps-ts-2125-d1857520","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1216-holistic-fix-edits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`steps finish` checks `--green` validity only after running `bkit:generate`, staging files, and mutating the plan via `addTakeoverTasks`, leaving side effects behind on a usage error","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:2125: `steps finish` checks `--green` validity only after running `bkit:generate`, staging files, and mutating the plan via `addTakeoverTasks`, leaving side effects behind on a usage error. Done when: In `.bkit/core/engine/commands/workflow/steps.ts`, the `--green` usage checks (`--green is only valid on build-plan-verify`, `--green requires --plan`) run before `bkit:generate`, `sourceTouched`, `addTakeoverTasks`, and `--docs-only` staging, so a misplaced `--green` flag exits 2 (`EXIT.USAGE`) with zero working-tree, index, plan, or status mutations; `dist/` is rebuilt to match.","source":".bkit/core/engine/commands/workflow/steps.ts:2125","status":"OPEN"}
+{"schema":3,"ts":1797254504276,"firstTs":1797254504276,"updates":1,"kind":"deferral","key":"1216-holistic-fix-edits-challenge-low-bkit-core-engine-commands-workflow-steps-ts-2229-434bf096","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1216-holistic-fix-edits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`steps finish --docs-only` validates staged paths before `planTick` writes `--plan`, letting a `build-plan-verify` call commit a ticked file outside `docs/plans/`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:2229: `steps finish --docs-only` validates staged paths before `planTick` writes `--plan`, letting a `build-plan-verify` call commit a ticked file outside `docs/plans/`. Done when: Per `docs/security.md` § Input validation, `.bkit/core/engine/commands/workflow/steps.ts:2111-2141,2229-2231` checks any `planTick` target against `DOCS_ONLY` (`^docs/plans/`) whenever `--docs-only` and `--commit=auto` are active, rejecting a `--plan` path outside `docs/plans/` with `EXIT_OUTSIDE_DOCS` (9) before writing the plan file, posting comments, or committing.","source":".bkit/core/engine/commands/workflow/steps.ts:2229","status":"OPEN"}
+{"schema":3,"ts":1797254504277,"firstTs":1797254504277,"updates":1,"kind":"deferral","key":"1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-steps-ts-2133-6dcd2a78","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1216-holistic-fix-edits"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"`steps finish` on `build-plan-verify` and `build-plan-verify-holistic` follows traversal paths and symlinks in `--plan` and `--green` outside the checkout, mutating external plan files without committing them and trusting external green reports","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:2133: `steps finish` on `build-plan-verify` and `build-plan-verify-holistic` follows traversal paths and symlinks in `--plan` and `--green` outside the checkout, mutating external plan files without committing them and trusting external green reports. Done when: Per `docs/security.md` § Trust boundaries and § Input validation, `.bkit/core/engine/commands/workflow/steps.ts:2133,2230` and `preparePlanTick` in `.bkit/core/engine/commands/workflow/tasks.ts:68-82,594-658` validate `--plan`, `--green`, and `--decision` paths against `ctx.cwd` (rejecting `..` traversal, external absolute paths, file symlinks, and symlinked parent directories via `lstatSync` and `realpathSync`, matching `steps.ts:569-588` and `branches.ts:1612-1624`) and exit with `EXIT.USAGE` before reading or writing, leaving external files untouched and writing no status row or commit.. Tests: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` fails on `steps finish --workflow=build --step=build-plan-verify` exiting 0 and ticking `- [x]` in an external plan file (via `../` traversal or a symlink inside `cwd`) or reading an external `Gaps: 0` `--green` report instead of exiting 2 with external files unchanged","remediation":"Per `docs/security.md` § Trust boundaries and § Input validation, `.bkit/core/engine/commands/workflow/steps.ts:2133,2230` and `preparePlanTick` in `.bkit/core/engine/commands/workflow/tasks.ts:68-82,594-658` validate `--plan`, `--green`, and `--decision` paths against `ctx.cwd` (rejecting `..` traversal, external absolute paths, file symlinks, and symlinked parent directories via `lstatSync` and `realpathSync`, matching `steps.ts:569-588` and `branches.ts:1612-1624`) and exit with `EXIT.USAGE` before reading or writing, leaving external files untouched and writing no status row or commit.","source":".bkit/core/engine/commands/workflow/steps.ts:2133","status":"OPEN"}
