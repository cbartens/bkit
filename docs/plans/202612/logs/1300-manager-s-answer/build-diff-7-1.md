diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index f0ba814ae..179767ba1 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -7649,6 +7649,77 @@ describe("bkit decisions apply --by=manager", () => {
     expect(said(r)).toContain("Q2");
     expect(answerRows(file)).toEqual([]);
   });
+
+  it("apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause", async () => {
+    const { main, wt, logs } = linkedWorktree();
+    bind(main);
+    writePlan(wt, [[3, "MEDIUM"]]);
+    expect(fs.existsSync(path.join(main, PLAN))).toBe(false);
+    const file = pauseFile(
+      logs,
+      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
+      gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
+    );
+    const r = await manager(main, file, "--answer=Q1=A", "--step=5", "--reason=the caller caps it");
+    expect(r.code, `${r.err}${JSON.stringify(r.json)}`).toBe(0);
+    expect(answerRows(file)).toEqual([
+      expect.objectContaining({ q: 1, by: "manager", assumed: true }),
+    ]);
+  });
+
+  it("apply --by=manager refuses a question whose recorded answer already carries a fix task", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    writePlan(root, [[3, "MEDIUM"]]);
+    const file = pauseFile(
+      logs,
+      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
+      gap(1, "Task 3 [src/a.ts:10]", "B) Fix now — step 1: the retry has no cap"),
+    );
+    const first = await manager(root, file, "--answer=Q1=B", "--step=1", "--reason=no cap");
+    expect(first.code, first.err).toBe(0);
+    const lone = await run(["decisions", "apply", `--file=${file}`, "--fix-task=Q1=31"], root);
+    expect(lone.code, lone.err).toBe(0);
+    const before = answerRows(file);
+    expect(before.at(-1)).toMatchObject({ q: 1, by: "manager", fixTask: 31 });
+    const again = await manager(root, file, "--answer=Q1=B", "--step=1", "--reason=no cap");
+    expect(again.code).toBe(2);
+    expect(said(again)).toContain("Q1");
+    expect(said(again)).toMatch(/already acted/);
+    expect(answerRows(file)).toEqual(before);
+    const answers = await run(["decisions", "answers", `--file=${file}`], root);
+    expect(answers.json.items[0].fixTask).toBe(31);
+  });
+
+  it("apply --by=manager refuses a pause a build-decision row already routed", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    writePlan(root, [[3, "MEDIUM"]]);
+    const file = pauseFile(
+      logs,
+      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
+      gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
+    );
+    fs.appendFileSync(
+      seedStatus(logs),
+      `${JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-decision",
+        status: "DONE",
+        at: "2026-10-01T00:20:00Z",
+        artifacts: [path.relative(root, file)],
+        group: 1,
+      })}\n`,
+    );
+    const before = answerRows(file);
+    const r = await manager(root, file, "--answer=Q1=A", "--step=5", "--reason=the caller caps it");
+    expect(r.code).toBe(2);
+    expect(said(r)).toContain("build-decision-1-1.md");
+    expect(said(r)).toMatch(/already acted/);
+    expect(answerRows(file)).toEqual(before);
+    expect(answerRows(file).filter((x) => x.by === "manager")).toEqual([]);
+  });
 });
 
 /** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
@@ -7878,3 +7949,54 @@ describe("bkit decisions counts in a bound managed run", () => {
       for (const abs of [root, fs.realpathSync(root)]) expect(text).not.toContain(abs);
   });
 });
+
+/** A main checkout with one commit and a linked worktree beside it, each holding a `node_modules/.bin/bkit`; the worktree's log folder for `7-x`. */
+function linkedWorktree() {
+  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-linked-")));
+  dirs.push(base);
+  const main = path.join(base, "main");
+  const wt = path.join(base, "linked-wt");
+  fs.mkdirSync(main);
+  const git = (args: string[]) => {
+    const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+      cwd: main,
+      encoding: "utf-8",
+    });
+    expect(r.status, r.stderr).toBe(0);
+  };
+  git(["init", "-q", "-b", "dev"]);
+  git(["commit", "-q", "--allow-empty", "-m", "i"]);
+  git(["worktree", "add", "-q", "-b", "feat/7-x", wt]);
+  for (const dir of [main, wt]) {
+    fs.mkdirSync(path.join(dir, "node_modules/.bin"), { recursive: true });
+    fs.writeFileSync(path.join(dir, "node_modules/.bin/bkit"), "#!/bin/sh\n");
+  }
+  const logs = path.join(wt, "docs/plans/202610/logs/7-x");
+  fs.mkdirSync(logs, { recursive: true });
+  return { main, wt, logs };
+}
+
+describe("bkit decisions counts in a linked worktree", () => {
+  it("counts in a linked worktree prints the owner command with the main checkout's bkit path", async () => {
+    const { main, wt, logs } = linkedWorktree();
+    bindManagedRun(main);
+    const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
+    seedStatus(logs);
+    const r = await run(["decisions", "counts", `--decision=${out}`], wt);
+    expect(r.code, r.err).toBe(0);
+    const show = r.json.show as string[];
+    const mainBkit = path.join(main, "node_modules/.bin/bkit");
+    const wtBkit = path.join(wt, "node_modules/.bin/bkit");
+    const other = show.find((l) => /"[^"\n]*bkit" decisions apply --by=owner/.test(l));
+    const manager = show.find((l) => l.includes("--by=manager"));
+    expect(other).toBeDefined();
+    expect(manager).toBeDefined();
+    expect(other).toContain(`"${mainBkit}"`);
+    expect(manager).toContain(`"${mainBkit}"`);
+    expect(show.join("\n")).not.toContain(wtBkit);
+    expect(other).toContain(out);
+    const handover = (r.json.handoverShow as string[]).join("\n");
+    expect(handover).not.toContain(mainBkit);
+    expect(handover).not.toContain(wtBkit);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index c590fb5bf..67506122b 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -47,6 +47,7 @@ import {
   CommandError,
   EXIT,
   git,
+  mainCheckoutRoot,
   managedRunFor,
   type CommandSpec,
   type RunContext,
@@ -66,6 +67,7 @@ import {
   checkoutOf,
   decisionFileHeader,
   decisionItems,
+  decisionRouted,
   decisionRows,
   EXIT_NO_STATUS,
   gateRerun,
@@ -333,7 +335,7 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
       );
   }
   const questions = lines;
-  const bkit = resolveBkitBinary(top);
+  const bkit = resolveBkitBinary(mainCheckoutRoot(dir) ?? top);
   let host = "";
   try {
     host = (fs.readFileSync(path.join(run, "host"), "utf-8").split(/\r?\n/)[0] ?? "").trim();
@@ -1689,8 +1691,21 @@ export const decisionsCommand: CommandSpec = {
           }
           if (managerFlags !== null) {
             const { reason, ...why } = managerFlags;
-            const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+            const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
             const readAt = (rel: string) => readIf(path.resolve(top, rel));
+            if (decisionRouted(readIf, file))
+              throw new CommandError(
+                EXIT.USAGE,
+                `${path.basename(file)}: the build already acted on this pause (a build-decision row names it); no manager answer is written`,
+              );
+            const acted = [...picked.keys()].filter(
+              (q) => pause.items.find((i) => i.n === q)?.fixTask != null,
+            );
+            if (acted.length > 0)
+              throw new CommandError(
+                EXIT.USAGE,
+                `${acted.map((q) => `Q${q}`).join(", ")}: the build already acted on the recorded answer (a fix task is recorded); no manager answer is written`,
+              );
             const denied = [...picked].flatMap(([q, option]) => {
               const who = whoMayAnswer(
                 readAt,
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 6f24ac6e4..590c0ca61 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -211,6 +211,19 @@ function statusRowsBeside(read: ReadText, rel: string): StatusRow[] {
   return parsed.rows;
 }
 
+/** Whether a `build-decision` `step-done` row in the `status.jsonl` beside `rel` names `rel` in its `artifacts`. */
+export function decisionRouted(read: ReadText, rel: string): boolean {
+  const name = path.basename(rel);
+  return statusRowsBeside(read, rel).some(
+    (r) =>
+      r.type === "step-done" &&
+      r.workflow === "build" &&
+      r.step === "build-decision" &&
+      Array.isArray(r.artifacts) &&
+      r.artifacts.some((a) => typeof a === "string" && path.basename(a) === name),
+  );
+}
+
 /**
  * The `decision-counts` and `decision-answer` rows naming `rel` in the `status.jsonl` beside it,
  * in file order. A row names a file by its name: the rows sit in the file's own folder.
diff --git a/.bkit/core/engine/ledgers/migrate.test.ts b/.bkit/core/engine/ledgers/migrate.test.ts
index 1967d12ef..e1a745895 100644
--- a/.bkit/core/engine/ledgers/migrate.test.ts
+++ b/.bkit/core/engine/ledgers/migrate.test.ts
@@ -9,6 +9,7 @@ import {
   migrateLedgerText,
   migrateLedgers,
   migrateStatusAnswerText,
+  migrateStatusLogs,
   SCHEMA_LEDGERS,
 } from "./migrate.js";
 import { ledgerOperationsFile } from "./status.js";
@@ -204,3 +205,42 @@ describe("migrateStatusAnswerText", () => {
     expect(withOld.dropped).toBe(1);
   });
 });
+
+describe("migrateStatusLogs", () => {
+  let root: string;
+  beforeEach(() => {
+    root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-migrate-logs-"));
+    spawnSync("git", ["init", "-q"], { cwd: root });
+  });
+  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));
+
+  it("migrateStatusLogs leaves the target of a symbolic link at its temporary path unchanged", () => {
+    const logs = path.join(root, "docs/plans/202612/logs/7-x");
+    fs.mkdirSync(logs, { recursive: true });
+    const status = path.join(logs, "status.jsonl");
+    const old = `${line({
+      workflow: "build",
+      at: "2026-12-01T13:42:29Z",
+      file: "docs/plans/202612/logs/7-x/build-decision-1-1.md",
+      type: "decision-answer",
+      q: 1,
+      answer: "Try again",
+      by: "headless",
+    })}\n`;
+    fs.writeFileSync(status, old);
+    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-migrate-outside-"));
+    try {
+      const target = path.join(outside, "victim.txt");
+      fs.writeFileSync(target, "OUTSIDE\n");
+      const tmp = `${status}.bkit-migrate.tmp`;
+      fs.symlinkSync(target, tmp);
+      expect(() => migrateStatusLogs(root, false)).toThrow(/bkit-migrate\.tmp/);
+      expect(fs.readFileSync(target, "utf-8")).toBe("OUTSIDE\n");
+      expect(fs.lstatSync(tmp).isSymbolicLink()).toBe(true);
+      expect(fs.readlinkSync(tmp)).toBe(target);
+      expect(fs.readFileSync(status, "utf-8")).toBe(old);
+    } finally {
+      fs.rmSync(outside, { recursive: true, force: true });
+    }
+  });
+});
diff --git a/.bkit/core/engine/ledgers/migrate.ts b/.bkit/core/engine/ledgers/migrate.ts
index b0c186234..2c10d0abd 100644
--- a/.bkit/core/engine/ledgers/migrate.ts
+++ b/.bkit/core/engine/ledgers/migrate.ts
@@ -186,7 +186,15 @@ export function migrateStatusLogs(
               `${file} has ledger operation(s) with bytes but no receipt (${pending.map((p) => p.operation).join(", ")}); replay them before migrating`,
             );
           const tmp = `${abs}.bkit-migrate.tmp`;
-          fs.writeFileSync(tmp, text, "utf-8");
+          try {
+            fs.writeFileSync(tmp, text, { encoding: "utf-8", flag: "wx" });
+          } catch (err) {
+            if ((err as NodeJS.ErrnoException).code === "EEXIST")
+              throw new Error(
+                `${file}: temporary path ${tmp} already exists; remove it before migrating`,
+              );
+            throw err;
+          }
           fs.renameSync(tmp, abs);
         }
         return { file, rewritten, dropped };
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f5d04c906..3da22fa19 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -419,3 +419,4 @@
 {"schema":3,"ts":1798276047265,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":18,"lastConfirmed":1798276047265}
 {"schema":3,"ts":1798283612163,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":7,"lastConfirmed":1798283612163}
 {"schema":3,"ts":1798284130924,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":35,"lastConfirmed":1798284130924}
+{"schema":3,"ts":1798292195113,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":30,"lastConfirmed":1798292195113}
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index a14f86d14..20fbfdfc7 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -33,11 +33,11 @@ import * as path from "node:path";
 import { activeDoneSteps, appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
 import { queryLedger } from "../../ledgers/telemetry.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
-import { CommandError, EXIT, git, managedRunFor, } from "../lib.js";
+import { CommandError, EXIT, git, mainCheckoutRoot, managedRunFor, } from "../lib.js";
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
-import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, whoMayAnswer, } from "./open-decision.js";
+import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, whoMayAnswer, } from "./open-decision.js";
 import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
@@ -221,7 +221,7 @@ function whoMayAnswerParts(file) {
             lines.push(`Q${it.n}: manager may answer ${manager.join(", ")}.${owner.length === 0 ? "" : ` Only the owner may answer ${owner.join(", ")}.`}`);
     }
     const questions = lines;
-    const bkit = resolveBkitBinary(top);
+    const bkit = resolveBkitBinary(mainCheckoutRoot(dir) ?? top);
     let host = "";
     try {
         host = (fs.readFileSync(path.join(run, "host"), "utf-8").split(/\r?\n/)[0] ?? "").trim();
@@ -1352,8 +1352,13 @@ export const decisionsCommand = {
                     }
                     if (managerFlags !== null) {
                         const { reason, ...why } = managerFlags;
-                        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+                        const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                         const readAt = (rel) => readIf(path.resolve(top, rel));
+                        if (decisionRouted(readIf, file))
+                            throw new CommandError(EXIT.USAGE, `${path.basename(file)}: the build already acted on this pause (a build-decision row names it); no manager answer is written`);
+                        const acted = [...picked.keys()].filter((q) => pause.items.find((i) => i.n === q)?.fixTask != null);
+                        if (acted.length > 0)
+                            throw new CommandError(EXIT.USAGE, `${acted.map((q) => `Q${q}`).join(", ")}: the build already acted on the recorded answer (a fix task is recorded); no manager answer is written`);
                         const denied = [...picked].flatMap(([q, option]) => {
                             const who = whoMayAnswer(readAt, file, pause.items.find((i) => i.n === q), option);
                             return who.by === "owner" ? [{ q, option, point: who.point }] : [];
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 6f239fc45..c71fbd810 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -145,6 +145,15 @@ function statusRowsBeside(read, rel) {
         throw new CommandError(EXIT_NO_STATUS, `${statusRel} line ${parsed.line} is ${parsed.problem}`);
     return parsed.rows;
 }
+/** Whether a `build-decision` `step-done` row in the `status.jsonl` beside `rel` names `rel` in its `artifacts`. */
+export function decisionRouted(read, rel) {
+    const name = path.basename(rel);
+    return statusRowsBeside(read, rel).some((r) => r.type === "step-done" &&
+        r.workflow === "build" &&
+        r.step === "build-decision" &&
+        Array.isArray(r.artifacts) &&
+        r.artifacts.some((a) => typeof a === "string" && path.basename(a) === name));
+}
 /**
  * The `decision-counts` and `decision-answer` rows naming `rel` in the `status.jsonl` beside it,
  * in file order. A row names a file by its name: the rows sit in the file's own folder.
diff --git a/dist/ledgers/migrate.js b/dist/ledgers/migrate.js
index 507267c50..f24bdf48f 100644
--- a/dist/ledgers/migrate.js
+++ b/dist/ledgers/migrate.js
@@ -169,7 +169,14 @@ export function migrateStatusLogs(root, dryRun) {
                     if (pending.length > 0)
                         throw new Error(`${file} has ledger operation(s) with bytes but no receipt (${pending.map((p) => p.operation).join(", ")}); replay them before migrating`);
                     const tmp = `${abs}.bkit-migrate.tmp`;
-                    fs.writeFileSync(tmp, text, "utf-8");
+                    try {
+                        fs.writeFileSync(tmp, text, { encoding: "utf-8", flag: "wx" });
+                    }
+                    catch (err) {
+                        if (err.code === "EEXIST")
+                            throw new Error(`${file}: temporary path ${tmp} already exists; remove it before migrating`);
+                        throw err;
+                    }
                     fs.renameSync(tmp, abs);
                 }
                 return { file, rewritten, dropped };
