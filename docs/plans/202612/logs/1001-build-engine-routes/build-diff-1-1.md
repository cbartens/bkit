diff --git a/.bkit/cli.md b/.bkit/cli.md
index 11f14267b..25efa78f8 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -174,11 +174,12 @@ Build decision files: check the orchestrator's questions, write the engine's cou

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
-| `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
+| `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
 | `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
+| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written. |
 | `pending` | workflow | **`--fid`** **`--month`** `--root` `--defer` | List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item. |
 
 ### `disk`
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 04aec1da4..761be6e28 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -174,11 +174,12 @@ Build decision files: check the orchestrator's questions, write the engine's cou

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
-| `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
+| `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
 | `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
+| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written. |
 | `pending` | workflow | **`--fid`** **`--month`** `--root` `--defer` | List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item. |
 
 ### `disk`
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index d357f85ed..ac895db6b 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -12,7 +12,7 @@ import { callWords, stepSections } from "../../checks/status-holes";
 import { COMMANDS } from "../../commands/registry";
 import { parseFindings } from "../../commands/workflow/challenge";
 import { BRIEF_SECTIONS } from "../../commands/workflow/context";
-import { WORKFLOW_STEPS } from "../../commands/workflow/step-table";
+import { DECISION_ROUTES, WORKFLOW_STEPS } from "../../commands/workflow/step-table";
 import { applyCodexSkill } from "../../install/modules/codex";
 import { applyAntigravitySkill, applyOpencodeCommand, applyT1, applyT2 } from "../../render/hosts";
 import * as trackersMod from "../../render/trackers";
@@ -3592,3 +3592,116 @@ describe("plan conversion goal sections", () => {
       expect(step3, `step 3 names ## ${name}`).toContain(`## ${name}`);
   });
 });
+
+describe("Decision Pause routing and Debug loop questions live in the engine", () => {
+  const ROUTE_ARGS =
+    'decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"';
+  /** The index's `#### Decision Pause` section: its heading to the next `#### ` or `### ` heading. */
+  const indexSection = (index: string) => {
+    const lines = index.split("\n");
+    const start = lines.findIndex((l) => l === "#### Decision Pause");
+    const end = lines.findIndex((l, i) => i > start && /^#{3,4} /.test(l));
+    return lines.slice(start, end).join("\n");
+  };
+  const conditionLines = (text: string) =>
+    text.split("\n").filter((l) => /\*\*(?:If|Else)\*\*/.test(l)).length;
+
+  it("bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed", () => {
+    const build = workflow("build");
+    const pause = section(build, /Decision Pause/);
+    expect(pause).toContain(ROUTE_ARGS);
+    expect(pause).not.toContain("decisions skip");
+    expect(pause).not.toContain("tasks tick");
+    expect(pause).not.toContain("counters grant");
+    expect(build).not.toContain("--source-changed");
+    // The route the engine prints is held, and the gate re-run jumps keep their PASS holds.
+    expect(pause).toMatch(/`DECISION_ROUTE`/);
+    expect(pause).toMatch(
+      /`VERIFY_VERDICT` = `?PASS`?[^\n]*(?:sub-step 8)|(?:sub-step 8)[^\n]*`VERIFY_VERDICT` = `?PASS/,
+    );
+    expect(pause).toMatch(
+      /`HOLISTIC_VERDICT` = `?PASS`?[^\n]*(?:sub-step 5)|(?:sub-step 5)[^\n]*`HOLISTIC_VERDICT` = `?PASS/,
+    );
+    // No prose route table: no line picks a step from the route and `From:`.
+    const table = pause
+      .split("\n")
+      .filter((l) =>
+        /`DECISION_ROUTE` = `(?:retry|continue|verify|holistic|summary)`.*Step \d+/.test(l),
+      );
+    expect(table).toEqual([]);
+    // Resume's Gate rerun asks the engine for the route too.
+    expect(bulletBlock(build, "Resume")).toContain("decisions route");
+    expect(bulletBlock(build, "Resume")).not.toMatch(/with no `counters grant`/);
+  });
+
+  it("bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table", () => {
+    const pause = section(workflow("build"), /Decision Pause/);
+    expect(conditionLines(pause)).toBeLessThan(72);
+    expect(conditionLines(pause)).toBeLessThan(76);
+    // The engine's table holds every route the prose used to list.
+    expect(Object.keys(DECISION_ROUTES.build!.routes).sort()).toEqual([
+      "continue",
+      "fix",
+      "holistic",
+      "retry",
+      "summary",
+      "tests",
+      "verify",
+    ]);
+    // The workflow index no longer lists the routes: it names the command and the table.
+    const index = fs.readFileSync(
+      path.join(REPO_ROOT, ".bkit", "core", ".bkit", "workflows.md"),
+      "utf-8",
+    );
+    const decisionSection = indexSection(index);
+    expect(decisionSection).toContain("decisions route");
+    expect(decisionSection).toContain("DECISION_ROUTES");
+    expect(decisionSection).not.toContain("--source-changed");
+    expect(decisionSection).not.toMatch(/`continue`[^\n]*Step 11|Step 15[^\n]*`summary`/);
+  });
+
+  it("bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options", () => {
+    const debug = workflow("debug");
+    const loop = section(debug, /Loop Question/);
+    expect(loop).toContain(
+      'decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}',
+    );
+    expect(loop).not.toContain("counters progress");
+    expect(loop).not.toContain("**Q1 —");
+    expect(debug).not.toContain("LOOP_FIX");
+    // The wait the question records stays as it was.
+    expect(loop).toContain("--type=owner-pause --field=reason=loop");
+    // Every answer the debug workflow offers still changes something.
+    const allowed = new Set(["Stop", "Try again"]);
+    const offered = [...loop.matchAll(/^[ \t]*[A-Z]\) ([^\n]+?) — /gm)].map((m) =>
+      String(m[1]).trim(),
+    );
+    expect(offered.filter((o) => !allowed.has(o))).toEqual([]);
+  });
+
+  it("bkit-build resumes missing verification commits through full verification and fresh verdicts", () => {
+    const build = workflow("build");
+    const resume = bulletBlock(build, "Resume");
+    const pause = section(build, /Decision Pause/);
+    // Resume reads the signal before any open-decision branch; the pause before it asks or answers.
+    expect(resume).toContain("verificationRecovery");
+    expect(resume.indexOf("verificationRecovery")).toBeLessThan(
+      resume.indexOf("**Open decision:**"),
+    );
+    expect(pause).toContain("verificationRecovery");
+    expect(pause.indexOf("verificationRecovery")).toBeLessThan(
+      pause.indexOf("decisions apply --by=owner"),
+    );
+    // The recovery path runs the full check from its first sub-step and never answers the old pause.
+    const lines = build.split("\n").filter((l) => l.includes("verificationRecovery"));
+    expect(lines.length).toBeGreaterThanOrEqual(2);
+    for (const line of lines) {
+      expect(line).toMatch(/sub-step 1/);
+      expect(line).not.toMatch(/--rerun|apply --by=rerun|decisions skip/);
+      expect(line).not.toMatch(/synthes/i);
+    }
+    // The saved verdicts and the gate-only holds stay with the gate-only path.
+    expect(build).toMatch(/fresh|newly recorded/i);
+    expect(resume).toMatch(/decisions route --rerun|--rerun/);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 412b766d2..53b5a7afc 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -33,6 +33,7 @@ import {
 } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
+import { checkoutOf, SOURCE_PATHS, supersededDecisionNumber } from "./open-decision.js";
 import { headlessRun } from "./runtime.js";
 import {
   CommandError,
@@ -76,14 +77,6 @@ export function askSetting(cwd: string, point: AskPoint): AskSetting {
   return readBkitConfig(checkoutRoot(cwd)).asks[point];
 }
 
-/** Paths a fix round's code change is judged on: everything but plan logs and ledgers. */
-const SOURCE_PATHS = [
-  ".",
-  ":(exclude)docs/plans",
-  ":(exclude)docs/*.jsonl",
-  ":(exclude).bkit/*.jsonl",
-];
-
 /** Exit code: `--position=current` found no row — the step's own row is missing. */
 export const EXIT_NO_OWN_ROW = 4;
 
@@ -301,13 +294,6 @@ function derivedRows(ctx: RunContext): number {
   return typedRowCount(statusFile(ctx), String(ctx.flags.workflow), type);
 }
 
-/** The checkout a status.jsonl under `docs/plans/` belongs to; `cwd` when it is elsewhere. */
-function checkoutOf(file: string, cwd: string): string {
-  const abs = path.resolve(cwd, file);
-  const at = abs.lastIndexOf(`${path.sep}docs${path.sep}plans${path.sep}`);
-  return at < 0 ? cwd : abs.slice(0, at);
-}
-
 export type LoopTrend = "first-round" | "closing" | "stuck" | "worse" | "unknown";
 
 /**
@@ -551,32 +537,81 @@ function pointLimit(
   ctx: RunContext,
 ): { point: AskPoint; max: number; ask: boolean; out: Record<string, unknown> } | undefined {
   if (ctx.flags.point === undefined) return undefined;
-  const point = askPoint(String(ctx.flags.point));
   const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
-  const frozen = inRun
-    ? frozenAskSetting(statusFile(ctx), String(ctx.flags.workflow), point)
-    : undefined;
-  const setting = frozen ?? askSetting(ctx.cwd, point);
-  const grants = inRun
-    ? grantCount(
-        statusFile(ctx),
-        String(ctx.flags.workflow),
-        point,
-        positiveInt(ctx.flags.group, "group"),
-        ctx.flags.allRuns === true,
-      )
-    : 0;
+  return limitOf({
+    cwd: ctx.cwd,
+    point: askPoint(String(ctx.flags.point)),
+    run: inRun ? { file: statusFile(ctx), workflow: String(ctx.flags.workflow) } : undefined,
+    group: inRun ? positiveInt(ctx.flags.group, "group") : undefined,
+    allRuns: ctx.flags.allRuns === true,
+  });
+}
+
+function limitOf(o: {
+  cwd: string;
+  point: AskPoint;
+  run: { file: string; workflow: string } | undefined;
+  group: number | undefined;
+  allRuns: boolean;
+}): { point: AskPoint; max: number; ask: boolean; out: Record<string, unknown> } {
+  const { point, run } = o;
+  const frozen = run ? frozenAskSetting(run.file, run.workflow, point) : undefined;
+  const setting = frozen ?? askSetting(o.cwd, point);
+  const grants = run ? grantCount(run.file, run.workflow, point, o.group, o.allRuns) : 0;
   return {
     point,
     max: setting.max * (1 + grants),
-    ask: setting.ask && !headlessRun(ctx.cwd),
+    ask: setting.ask && !headlessRun(o.cwd),
     out: {
       limitsFrom: frozen ? "run" : "package.json",
-      ...(inRun ? { grants, allowance: setting.max } : {}),
+      ...(run ? { grants, allowance: setting.max } : {}),
     },
   };
 }
 
+/**
+ * One more full allowance for a loop whose limit is used up, after the owner chose to go on:
+ * appends the `allowance-granted` row and reports it. A value below the limit, or `ask` off,
+ * grants nothing, so a repeat call after a grant grants nothing again.
+ */
+export function grantLoopAllowance(o: {
+  cwd: string;
+  file: string;
+  workflow: string;
+  point: AskPoint;
+  value: number;
+  group?: number;
+  allRuns?: boolean;
+}): { granted: boolean; reason: string | null; max: number; grants: number } {
+  const limit = limitOf({
+    cwd: o.cwd,
+    point: o.point,
+    run: { file: o.file, workflow: o.workflow },
+    group: o.group,
+    allRuns: o.allRuns === true,
+  });
+  const grants = Number(limit.out.grants);
+  if (!limit.ask) return { granted: false, reason: "ask-off", max: limit.max, grants };
+  if (o.value < limit.max) return { granted: false, reason: "below-limit", max: limit.max, grants };
+  fs.appendFileSync(
+    o.file,
+    appendLine({
+      type: ALLOWANCE_ROW,
+      workflow: o.workflow,
+      at: statusTimestamp(),
+      point: o.point,
+      ...(o.group === undefined ? {} : { group: o.group }),
+      value: o.value,
+    }),
+  );
+  return {
+    granted: true,
+    reason: null,
+    max: limit.max + Number(limit.out.allowance),
+    grants: grants + 1,
+  };
+}
+
 /** The flags route and grant share: the counter's value, and the limit it is compared to. */
 const VALUE_FLAGS = [
   { name: "name", type: "string", required: true, help: "counter name, for the log line" },
@@ -656,7 +691,20 @@ export const countersCommand: CommandSpec = {
           );
           return EXIT_NO_OWN_ROW;
         }
-        ctx.emit({ value: position === "next" ? count + 1 : count, count });
+        let value = position === "next" ? count + 1 : count;
+        if (
+          position === "next" &&
+          ctx.flags.step === "build-decision" &&
+          ctx.flags.workflow === "build"
+        ) {
+          const file = statusFile(ctx);
+          const run = runNumber(readRuns(file), "build");
+          value = Math.max(
+            value,
+            supersededDecisionNumber(path.dirname(file), checkoutRoot(ctx.cwd), "build", run) + 1,
+          );
+        }
+        ctx.emit({ value, count });
         return EXIT.OK;
       },
     },
@@ -755,30 +803,37 @@ export const countersCommand: CommandSpec = {
         const file = statusFile(ctx);
         if (!fs.existsSync(file)) throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
         const value = counterValue(ctx);
-        const limit = pointLimit(ctx)!;
-        const grants = Number(limit.out.grants);
-        const refuse = (reason: string) => {
-          ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${reason})`);
-          ctx.emit({ granted: false, reason, value, max: limit.max, grants });
-          return EXIT.NO;
-        };
-        if (!limit.ask) return refuse("ask-off");
-        if (value < limit.max) return refuse("below-limit");
         const group = positiveInt(ctx.flags.group, "group");
-        const row = {
-          type: ALLOWANCE_ROW,
+        const result = grantLoopAllowance({
+          cwd: ctx.cwd,
+          file,
           workflow: String(ctx.flags.workflow),
-          at: statusTimestamp(),
-          point: limit.point,
-          ...(group === undefined ? {} : { group }),
+          point: askPoint(String(ctx.flags.point)),
           value,
-        };
-        fs.appendFileSync(file, appendLine(row));
-        const max = limit.max + Number(limit.out.allowance);
+          group,
+          allRuns: ctx.flags.allRuns === true,
+        });
+        if (!result.granted) {
+          ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${result.reason})`);
+          ctx.emit({
+            granted: false,
+            reason: result.reason,
+            value,
+            max: result.max,
+            grants: result.grants,
+          });
+          return EXIT.NO;
+        }
         ctx.log(
-          `counter ${String(ctx.flags.name)}: one more allowance for ${limit.point}, max=${max}`,
+          `counter ${String(ctx.flags.name)}: one more allowance for ${String(ctx.flags.point)}, max=${result.max}`,
         );
-        ctx.emit({ granted: true, reason: null, value, max, grants: grants + 1 });
+        ctx.emit({
+          granted: true,
+          reason: null,
+          value,
+          max: result.max,
+          grants: result.grants,
+        });
         return EXIT.OK;
       },
     },
@@ -963,7 +1018,20 @@ export const countersCommand: CommandSpec = {
           String(ctx.flags.workflow),
           String(ctx.flags.type),
         );
-        ctx.emit({ value: position === "next" ? count + 1 : count, count });
+        let value = position === "next" ? count + 1 : count;
+        if (
+          position === "next" &&
+          ctx.flags.step === "build-decision" &&
+          ctx.flags.workflow === "build"
+        ) {
+          const file = statusFile(ctx);
+          const run = runNumber(readRuns(file), "build");
+          value = Math.max(
+            value,
+            supersededDecisionNumber(path.dirname(file), checkoutRoot(ctx.cwd), "build", run) + 1,
+          );
+        }
+        ctx.emit({ value, count });
         return EXIT.OK;
       },
     },
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index b5a1f1e68..f18b742f4 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -427,7 +427,7 @@ describe("bkit decisions skip", () => {
     const { root, logs } = checkout();
     const file = path.join(logs, "build-decision-1-1.md");
     fs.writeFileSync(file, text);
-    seedStatus(logs);
+    fs.appendFileSync(seedStatus(logs), `${JSON.stringify(verifiedAt(commitAll(root)))}\n`);
     return run(["decisions", "skip", `--file=${file}`], root);
   };
 
@@ -500,10 +500,8 @@ describe("bkit decisions skip", () => {
       status,
       `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-17T00:00:00Z" })}\n`,
     );
-    const counted = await run(
-      ["decisions", "counts", `--decision=${file}`, "--source-changed=false"],
-      root,
-    );
+    fs.appendFileSync(status, `${JSON.stringify(verifiedAt(commitAll(root)))}\n`);
+    const counted = await run(["decisions", "counts", `--decision=${file}`], root);
     expect(counted.code).toBe(0);
     const named = (
       JSON.parse(fs.readFileSync(status, "utf-8").trim().split("\n").at(-1)!) as { file: string }
@@ -1472,6 +1470,39 @@ describe("bkit decisions counts", () => {
     );
     return status;
   }
+  /**
+   * `statusOf` with each round's `parentSha` set to a real commit of `root`: every round at one
+   * commit, or with `changeCode` a new source commit per round. `dirty` edits the source after.
+   */
+  function roundsAt(
+    root: string,
+    logs: string,
+    counts: number[],
+    o: { changeCode?: boolean; dirty?: boolean } = {},
+  ) {
+    fs.mkdirSync(path.join(root, "src"), { recursive: true });
+    const src = path.join(root, "src/a.ts");
+    fs.writeFileSync(src, "export const a = 0;\n");
+    const shas = counts.map((_, i) => {
+      if (o.changeCode) fs.writeFileSync(src, `export const a = ${i};\n`);
+      return commitAll(root, `round ${i}`);
+    });
+    const status = path.join(logs, "status.jsonl");
+    fs.writeFileSync(
+      status,
+      [
+        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+        ...counts.map((c, i) => ({
+          ...verifyRow(`2026-10-01T00:${10 + 10 * i}:00Z`, c),
+          parentSha: shas[i],
+        })),
+      ]
+        .map((x) => JSON.stringify(x))
+        .join("\n") + "\n",
+    );
+    if (o.dirty) fs.writeFileSync(src, "export const a = 99;\n");
+    return status;
+  }
   const baseFile = (root: string, over: Record<string, unknown>) => {
     const f = path.join(root, "base-check.json");
     fs.writeFileSync(
@@ -1554,7 +1585,6 @@ describe("bkit decisions counts", () => {
         root,
         file,
         status,
-        "--source-changed=false",
         `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
       );
       expect(counted.code).toBe(0);
@@ -1782,13 +1812,7 @@ describe("bkit decisions counts", () => {
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 2);
     const before = fs.readFileSync(out, "utf-8");
     const base = baseFile(root, { verdict: "none", baseRed: 0, branch: 3 });
-    const r = await countsAt(
-      root,
-      out,
-      statusOf(logs, [4, 4]),
-      "--source-changed=false",
-      `--base-check=${base}`,
-    );
+    const r = await countsAt(root, out, roundsAt(root, logs, [4, 4]), `--base-check=${base}`);
     expect(r.code).toBe(0);
     expect(fs.readFileSync(out, "utf-8")).toBe(before);
     expect(fs.existsSync(engineOf(out))).toBe(false);
@@ -1819,7 +1843,7 @@ describe("bkit decisions counts", () => {
   it("carries the attempt, max and progress numbers in the row's loop", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 2);
-    await countsAt(root, out, statusOf(logs, [4, 4]), "--source-changed=false");
+    await countsAt(root, out, statusOf(logs, [4, 4]));
     expect(countsRows(logs)[0]!.loop).toMatchObject({
       attempt: "2",
       max: "2",
@@ -1834,7 +1858,7 @@ describe("bkit decisions counts", () => {
   it("recommends Decide when the last round changed no source", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 2);
-    const r = await countsAt(root, out, statusOf(logs, [4, 4]), "--source-changed=false");
+    const r = await countsAt(root, out, roundsAt(root, logs, [4, 4]));
     expect(r.code).toBe(0);
     const rows = countsRows(logs);
     expect(rows[0]).toMatchObject({ sourceChanged: false, loop: { recommended: "Decide" } });
@@ -1845,7 +1869,11 @@ describe("bkit decisions counts", () => {
   it("recommends Try again when the last round made progress", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 2);
-    const r = await countsAt(root, out, statusOf(logs, [5, 2]), "--source-changed=true");
+    const r = await countsAt(
+      root,
+      out,
+      roundsAt(root, logs, [5, 2], { changeCode: true, dirty: true }),
+    );
     expect(r.code).toBe(0);
     const rows = countsRows(logs);
     expect(rows[0]).toMatchObject({ sourceChanged: true, loop: { recommended: "Try again" } });
@@ -1893,14 +1921,15 @@ describe("bkit decisions counts", () => {
       path.join(logs, "status.jsonl"),
       `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`,
     );
+    fs.mkdirSync(path.join(root, "src"));
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
+    fs.appendFileSync(
+      path.join(logs, "status.jsonl"),
+      `${JSON.stringify(verifiedAt(commitAll(root)))}\n`,
+    );
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 2;\n");
     const r = await run(
-      [
-        "decisions",
-        "counts",
-        `--decision=${out}`,
-        "--source-changed=true",
-        `--base-check=${baseFile(root, {})}`,
-      ],
+      ["decisions", "counts", `--decision=${out}`, `--base-check=${baseFile(root, {})}`],
       root,
     );
     expect(r.code).toBe(0);
@@ -1920,7 +1949,6 @@ describe("bkit decisions counts", () => {
       root,
       out,
       statusOf(logs, [4, 4]),
-      "--source-changed=false",
       `--base-check=${baseFile(root, {})}`,
     );
     expect(r.code).toBe(0);
@@ -3539,3 +3567,981 @@ describe("bkit decisions apply --by=headless", () => {
     expect(fs.existsSync(path.join(logs, "status.jsonl"))).toBe(false);
   });
 });
+
+/** Commits everything in `root` (or an empty commit) and returns the new `HEAD`. */
+function commitAll(root: string, message = "base") {
+  const g = (...args: string[]) =>
+    spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+      cwd: root,
+      encoding: "utf-8",
+    }).stdout.trim();
+  g("add", "-A");
+  g("commit", "-q", "--allow-empty", "-m", message);
+  return g("rev-parse", "HEAD");
+}
+
+/** A `build-plan-verify` step row for group 1 verified at commit `sha`. */
+const verifiedAt = (sha: string, extra: Record<string, unknown> = {}) => ({
+  type: "step-done",
+  workflow: "build",
+  step: "build-plan-verify",
+  status: "DONE",
+  at: "2026-10-01T00:10:00Z",
+  artifacts: [],
+  group: 1,
+  failures: 4,
+  parentSha: sha,
+  ...extra,
+});
+
+/** Writes `rows` to the `status.jsonl` in `logs`, after a run-start row. */
+function writeStatus(logs: string, rows: object[]) {
+  const status = path.join(logs, "status.jsonl");
+  fs.writeFileSync(
+    status,
+    [{ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }, ...rows]
+      .map((r) => JSON.stringify(r))
+      .join("\n") + "\n",
+  );
+  return status;
+}
+
+describe("bkit decisions source change from git", () => {
+  /** A checkout with `src/a.ts` committed, and the verify row naming that commit. */
+  function verifiedCheckout() {
+    const { root, logs } = checkout();
+    fs.mkdirSync(path.join(root, "src"));
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
+    const sha = commitAll(root);
+    return { root, logs, sha, src: path.join(root, "src/a.ts") };
+  }
+  const countsRowsOf = (logs: string) =>
+    fs
+      .readFileSync(path.join(logs, "status.jsonl"), "utf-8")
+      .split("\n")
+      .filter(Boolean)
+      .map((l) => JSON.parse(l) as Record<string, unknown>)
+      .filter((r) => r.type === "decision-counts");
+
+  it("decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed", async () => {
+    const { root, logs, sha, src } = verifiedCheckout();
+    const file = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
+    const status = writeStatus(logs, [verifiedAt(sha)]);
+
+    // The flag is gone: the orchestrator no longer supplies the fact.
+    const before = fs.readFileSync(status, "utf-8");
+    const flagged = await run(
+      ["decisions", "counts", `--decision=${file}`, "--source-changed=false"],
+      root,
+    );
+    expect(flagged.code).toBe(2);
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+
+    // A pause with no loop, no --file and no --group: the status log and group come from the pause.
+    const clean = await run(["decisions", "counts", `--decision=${file}`], root);
+    expect(clean.code).toBe(0);
+    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: false });
+
+    fs.writeFileSync(src, "export const a = 2;\n");
+    const changed = await run(["decisions", "counts", `--decision=${file}`], root);
+    expect(changed.code).toBe(0);
+    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: true });
+
+    // A loop question reads the same fact from the verified rounds' commit.
+    const loop = await run(
+      [
+        "decisions",
+        "counts",
+        `--decision=${file}`,
+        "--loop=verify",
+        `--file=${status}`,
+        "--group=1",
+        "--attempt=2",
+        "--max=2",
+      ],
+      root,
+    );
+    expect(loop.code).toBe(0);
+    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: true });
+
+    // Unknown evidence is omitted, never false, null or "null", and an older clean value is not kept.
+    fs.writeFileSync(src, "export const a = 1;\n");
+    writeStatus(logs, [...countsRowsOf(logs), { ...verifiedAt(sha), parentSha: "0".repeat(40) }]);
+    const unknown = await run(["decisions", "counts", `--decision=${file}`], root);
+    expect(unknown.code).toBe(0);
+    const last = countsRowsOf(logs).at(-1)!;
+    expect(last).not.toHaveProperty("sourceChanged");
+    expect(JSON.stringify(unknown.json)).not.toMatch(/"sourceChanged":\s*(false|null|"null")/);
+  });
+
+  it("decisions skip refuses continue when a decision header says no source change while git diff shows modified source", async () => {
+    const { root, logs, sha, src } = verifiedCheckout();
+    const file = path.join(logs, "build-decision-1-1.md");
+    fs.writeFileSync(
+      file,
+      [
+        "Status: DECIDED",
+        "From: verify",
+        "Group: 1",
+        "Source changed: false",
+        "",
+        "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — the caller already caps it",
+        "Decision: Accept — the caller caps it",
+        "",
+      ].join("\n"),
+    );
+    const skip = () => run(["decisions", "skip", `--file=${file}`], root);
+
+    writeStatus(logs, [verifiedAt(sha)]);
+    const clean = await skip();
+    expect(clean.code).toBe(0);
+    expect(clean.json).toEqual({ route: "continue", problem: null });
+
+    fs.writeFileSync(src, "export const a = 2;\n");
+    const changed = await skip();
+    expect(changed.code).toBe(1);
+    expect(changed.json.route).toBeNull();
+    expect(changed.json.problem).toMatch(/source/i);
+
+    // No applicable verification evidence: the saved false header is no proof.
+    fs.writeFileSync(src, "export const a = 1;\n");
+    writeStatus(logs, []);
+    const unknown = await skip();
+    expect(unknown.code).toBe(1);
+    expect(unknown.json.route).toBeNull();
+    expect(unknown.json.problem).toMatch(/verif/i);
+  });
+});
+
+describe("bkit decisions route", () => {
+  const TEST_FILE = "src/a.test.ts";
+  type Item = [title: string, answer: string | null];
+  const taskBlock = (
+    n: number,
+    o: { ticked?: boolean; round?: number; takeover?: boolean } = {},
+  ) => [
+    `<!-- bkit:task ${n} start -->`,
+    `- [${o.ticked === true ? "x" : " "}] **TASK ${n}:** ${o.takeover === true ? "Take over `case 1` from TASK 1" : `Task ${n} title.`}`,
+    ...(o.round === undefined
+      ? []
+      : [
+          `  **Severity:** HIGH · **Fixable:** true · **Location:** \`src/a.ts:1\` · **Round:** ${o.round}`,
+        ]),
+    "  - **DONE WHEN:** passes",
+    "  - **TEST FIRST:**",
+    `    - \`${TEST_FILE}\` \`case ${o.takeover === true ? 1 : n}\` fails on the stub`,
+    `<!-- bkit:task ${n} end -->`,
+    "",
+  ];
+  const planOf = (o: { challenge?: Array<{ n: number; round: number }>; takeover?: boolean }) =>
+    [
+      "# Plan",
+      "",
+      "## The work",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### GROUP 1: Group 1 title",
+      "",
+      ...taskBlock(1),
+      ...taskBlock(2),
+      ...taskBlock(3),
+      ...(o.challenge ?? []).flatMap((c) => taskBlock(c.n, { round: c.round })),
+      "<!-- bkit:group 1 end -->",
+      "",
+      ...(o.takeover === true
+        ? [
+            "<!-- bkit:group 2 start -->",
+            "### GROUP 2: Planned tests the build took over",
+            "",
+            ...taskBlock(9, { takeover: true }),
+            "<!-- bkit:group 2 end -->",
+            "",
+          ]
+        : []),
+    ].join("\n");
+  /** An old-layout settled pause: headers, the loop question when `loop` is given, then one item per `items`. */
+  const pauseText = (o: { from: string; headers?: string[]; loop?: string; items?: Item[] }) =>
+    [
+      "Status: DECIDED",
+      `From: ${o.from}`,
+      ...(o.from === "holistic" || o.from === "summary" ? [] : ["Group: 1"]),
+      ...(o.headers ?? ["Source changed: false"]),
+      "",
+      ...(o.loop === undefined
+        ? []
+        : [
+            "## Progress",
+            "",
+            "**Q1 — Verify loop:** decide the items below instead of another round?",
+            "A) Try again — another fix round runs",
+            "B) Decide — the questions below are asked instead of another round",
+            "Recommended: B) Decide — another round is unlikely to help",
+            `Decision: ${o.loop}`,
+            "",
+          ]),
+      ...(o.items ?? []).flatMap(([title, answer], i) => [
+        `**Q${i + (o.loop === undefined ? 1 : 2)} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — the caller already caps it",
+        ...(answer === null ? [] : [`Decision: ${answer}`]),
+        "",
+      ]),
+    ].join("\n");
+  const at = (n: number) => `2026-10-01T00:${String(10 + n).padStart(2, "0")}:00Z`;
+  const rowOf = (step: string, n: number, sha: string, extra: Record<string, unknown> = {}) => ({
+    type: "step-done",
+    workflow: "build",
+    step,
+    status: "DONE",
+    at: at(n),
+    artifacts: [],
+    parentSha: sha,
+    failures: 4,
+    ...extra,
+  });
+
+  /** A checkout with `src/a.ts` committed, the plan beside the logs, the pause file and the status rows. */
+  function fixture(o: {
+    pause: string;
+    plan?: Parameters<typeof planOf>[0];
+    rows?: (sha: string) => object[];
+    /** The verify rows the status log starts with, instead of two group-1 rounds and one holistic. */
+    verified?: (sha: string) => object[];
+  }) {
+    const { root, logs } = checkout();
+    fs.mkdirSync(path.join(root, "src"));
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
+    const sha = commitAll(root);
+    const plan = path.join(root, "docs/plans/202610/7-x-plan.md");
+    fs.writeFileSync(plan, planOf(o.plan ?? {}));
+    const file = path.join(logs, "build-decision-1-1.md");
+    fs.writeFileSync(file, o.pause);
+    const status = writeStatus(logs, [
+      ...(o.verified?.(sha) ?? [
+        rowOf("build-plan-verify", 1, sha, { group: 1 }),
+        rowOf("build-plan-verify", 2, sha, { group: 1 }),
+        rowOf("build-plan-verify-holistic", 3, sha),
+      ]),
+      ...(o.rows?.(sha) ?? []),
+    ]);
+    const bytes = () => [status, plan, file].map((f) => fs.readFileSync(f, "utf-8"));
+    const route = (...extra: string[]) =>
+      run(["decisions", "route", `--file=${file}`, ...extra], root);
+    const allowances = () =>
+      fs
+        .readFileSync(status, "utf-8")
+        .split("\n")
+        .filter(Boolean)
+        .map((l) => JSON.parse(l) as Record<string, unknown>)
+        .filter((r) => r.type === "allowance-granted");
+    return { root, logs, sha, plan, file, status, bytes, route, allowances };
+  }
+  const ticks = (plan: string) =>
+    [...fs.readFileSync(plan, "utf-8").matchAll(/- \[([ x])\] \*\*TASK (\d+):/g)]
+      .filter((m) => m[1] === "x")
+      .map((m) => Number(m[2]));
+  const takeoverRows = (red: boolean) => (sha: string) => [
+    rowOf("build-takeover", 6, sha, {
+      task: 9,
+      from: 1,
+      test: TEST_FILE,
+      name: "case 1",
+      failures: undefined,
+    }),
+    ...(red
+      ? [
+          rowOf("build-tests-red", 7, sha, {
+            group: 2,
+            failures: undefined,
+            tests: [{ task: 9, test: TEST_FILE, testName: "case 1", state: "red", blob: null }],
+          }),
+        ]
+      : []),
+  ];
+
+  const ACCEPT: Item[] = [
+    ["Task 1 gap", "Accept — minor"],
+    ["Task 3 gap", "Accept (assumed) — headless"],
+  ];
+
+  it("decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once", async () => {
+    const cases: Array<{
+      name: string;
+      pause: string;
+      route: string;
+      step: string;
+      number: number;
+      shape?: { subStep: number };
+      ticked: number[];
+    }> = [
+      {
+        name: "verify settled",
+        pause: pauseText({ from: "verify", loop: "B", items: ACCEPT }),
+        route: "continue",
+        step: "build-plan-tasks",
+        number: 7,
+        ticked: [1, 3],
+      },
+      {
+        name: "holistic settled",
+        pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
+        route: "continue",
+        step: "build-challenge",
+        number: 11,
+        ticked: [1, 3],
+      },
+      {
+        name: "fix now",
+        pause: pauseText({
+          from: "verify",
+          loop: "B",
+          items: [ACCEPT[0]!, ["Task 2 gap", "Fix now — add it"]],
+        }),
+        route: "fix",
+        step: "build-plan-tasks",
+        number: 7,
+        shape: { subStep: 1 },
+        ticked: [],
+      },
+      {
+        name: "verify unsettled",
+        pause: pauseText({
+          from: "verify",
+          headers: ["Gate: FAIL", "Source changed: false"],
+          loop: "B",
+          items: ACCEPT,
+        }),
+        route: "verify",
+        step: "build-plan-verify",
+        number: 8,
+        ticked: [],
+      },
+      {
+        name: "holistic unsettled",
+        pause: pauseText({
+          from: "holistic",
+          headers: ["Gate: FAIL", "Source changed: false"],
+          loop: "B",
+          items: ACCEPT,
+        }),
+        route: "holistic",
+        step: "build-plan-verify-holistic",
+        number: 10,
+        ticked: [],
+      },
+      {
+        name: "verify retry",
+        pause: pauseText({ from: "verify", loop: "A", items: ACCEPT }),
+        route: "retry",
+        step: "build-plan-gaps-remediate",
+        number: 9,
+        ticked: [],
+      },
+      {
+        name: "holistic retry",
+        pause: pauseText({ from: "holistic", loop: "A", items: ACCEPT }),
+        route: "retry",
+        step: "build-plan-gaps-remediate-holistic",
+        number: 10,
+        ticked: [],
+      },
+      {
+        name: "tests retry",
+        pause: pauseText({ from: "tests", loop: "A", items: [] }),
+        route: "retry",
+        step: "build-failure-diagnose",
+        number: 13,
+        ticked: [],
+      },
+      {
+        name: "tests",
+        pause: pauseText({ from: "tests", loop: "B", items: [] }),
+        route: "tests",
+        step: "build-run-tests",
+        number: 12,
+        ticked: [],
+      },
+      {
+        name: "summary",
+        pause: pauseText({ from: "summary", items: [["Changed tests", "Accept — fine"]] }),
+        route: "summary",
+        step: "build-summary",
+        number: 15,
+        ticked: [],
+      },
+    ];
+    for (const c of cases) {
+      const f = fixture({ pause: c.pause });
+      const r = await f.route();
+      expect(r.code, c.name).toBe(0);
+      expect(r.json, c.name).toMatchObject({
+        route: c.route,
+        step: c.step,
+        number: c.number,
+        ticked: c.ticked,
+        ...c.shape,
+      });
+      expect(ticks(f.plan), c.name).toEqual(c.ticked);
+      // A second call ticks nothing again and routes the same way.
+      const again = await f.route();
+      expect(again.json, c.name).toMatchObject({ route: c.route, step: c.step, ticked: [] });
+      expect(ticks(f.plan), c.name).toEqual(c.ticked);
+    }
+
+    // An OPEN pause, and an invalid one, are refused with exit 6 and no write.
+    const invalid = [
+      "Status: DECIDED",
+      "From: verify",
+      "Group: 1",
+      "Source changed: false",
+      "",
+      "**Q1 — Task 1 gap:** accept it?",
+      "Recommended: Accept — minor",
+      "Decision: Accept — minor",
+      "",
+    ].join("\n");
+    for (const pause of [pauseText({ from: "verify", items: [["Task 1 gap", null]] }), invalid]) {
+      const f = fixture({ pause });
+      const before = f.bytes();
+      const r = await f.route();
+      expect(r.code).toBe(EXIT_BAD_DECISION);
+      expect(f.bytes()).toEqual(before);
+    }
+  });
+
+  it("decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone", async () => {
+    const used = [
+      {
+        from: "verify",
+        point: "build.verify",
+        items: ACCEPT,
+        shape: { group: 1 },
+        rows: (sha: string) => [rowOf("build-plan-verify", 4, sha, { group: 1 })],
+      },
+      {
+        from: "holistic",
+        point: "build.holistic",
+        items: ACCEPT,
+        shape: {},
+        rows: (sha: string) => [
+          rowOf("build-plan-gaps-remediate-holistic", 4, sha),
+          rowOf("build-plan-gaps-remediate-holistic", 5, sha),
+        ],
+      },
+      {
+        from: "tests",
+        point: "build.tests",
+        items: [] as Item[],
+        shape: {},
+        rows: (sha: string) => [rowOf("build-run-tests", 4, sha), rowOf("build-run-tests", 5, sha)],
+      },
+    ];
+    for (const u of used) {
+      const f = fixture({
+        pause: pauseText({ from: u.from, loop: "B", items: u.items }),
+        rows: u.rows,
+      });
+      const first = await f.route();
+      expect(first.code, u.from).toBe(0);
+      expect(first.json, u.from).toMatchObject({ granted: true });
+      expect(f.allowances(), u.from).toHaveLength(1);
+      expect(f.allowances()[0], u.from).toMatchObject({
+        workflow: "build",
+        point: u.point,
+        ...u.shape,
+      });
+      const again = await f.route();
+      expect(again.code, u.from).toBe(0);
+      expect(again.json, u.from).toMatchObject({ granted: false, ticked: [] });
+      expect(f.allowances(), u.from).toHaveLength(1);
+    }
+    // Below the limit nothing is granted.
+    const below = fixture({ pause: pauseText({ from: "tests", loop: "B", items: [] }) });
+    expect((await below.route()).json).toMatchObject({ granted: false });
+    expect(below.allowances()).toHaveLength(0);
+
+    // A challenge pause: an open task of the active round that no item names sends the run to fix.
+    const challengePause = (items: Item[]) =>
+      pauseText({ from: "challenge", headers: [], items }).replace("Group: 1\n", "");
+    const challengeRow = (round: number) => (sha: string) => [
+      rowOf("build-challenge", 4, sha, { round }),
+    ];
+    const roundOne = fixture({
+      pause: challengePause([["Task 4 [src/a.ts:1]", "Accept — fine"]]),
+      plan: {
+        challenge: [
+          { n: 4, round: 1 },
+          { n: 5, round: 1 },
+        ],
+      },
+      rows: challengeRow(1),
+    });
+    expect((await roundOne.route()).json).toMatchObject({
+      route: "fix",
+      challengeRound: 2,
+      challengeDone: false,
+    });
+    const lastRound = fixture({
+      pause: challengePause([["Task 4 [src/a.ts:1]", "Fix now — add the cap"]]),
+      plan: { challenge: [{ n: 4, round: 2 }] },
+      rows: challengeRow(2),
+    });
+    expect((await lastRound.route()).json).toMatchObject({
+      route: "fix",
+      challengeRound: 2,
+      challengeDone: true,
+    });
+    // A task left from an earlier round is not the active round's: the pause goes on to tests.
+    const oldRound = fixture({
+      pause: challengePause([["Task 4 [src/a.ts:1]", "Accept — fine"]]),
+      plan: {
+        challenge: [
+          { n: 4, round: 2 },
+          { n: 5, round: 1 },
+        ],
+      },
+      rows: challengeRow(2),
+    });
+    expect((await oldRound.route()).json).toMatchObject({
+      route: "tests",
+      challengeRound: 2,
+      challengeDone: false,
+    });
+    // A non-challenge pause leaves the challenge state as the rows give it.
+    const verifyPause = fixture({
+      pause: pauseText({ from: "verify", loop: "B", items: ACCEPT }),
+      rows: challengeRow(1),
+    });
+    expect((await verifyPause.route()).json).toMatchObject({
+      challengeRound: 1,
+      challengeDone: false,
+    });
+  });
+
+  it("decisions route overrides a header claiming no source change when git diff shows a source change since verify", async () => {
+    for (const from of ["verify", "holistic"] as const) {
+      const f = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
+      const clean = await f.route();
+      expect(clean.json, from).toMatchObject({ route: "continue" });
+      // A fresh pause whose header still says false, with the source edited since verify.
+      const g = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
+      fs.writeFileSync(path.join(g.root, "src/a.ts"), "export const a = 2;\n");
+      const before = fs.readFileSync(g.plan, "utf-8");
+      const r = await g.route();
+      expect(r.code, from).toBe(0);
+      expect(r.json, from).toMatchObject({ route: from, ticked: [] });
+      expect(fs.readFileSync(g.plan, "utf-8"), from).toBe(before);
+      // An untracked source file counts the same way.
+      const h = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
+      fs.writeFileSync(path.join(h.root, "src/new.ts"), "export const n = 1;\n");
+      expect((await h.route()).json, from).toMatchObject({ route: from, ticked: [] });
+    }
+  });
+
+  it("decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses", async () => {
+    const gateFail = ["Gate: FAIL", "Source changed: false"];
+    const cases = [
+      {
+        name: "gate-only verify",
+        pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: [] }),
+        step: "build-plan-verify",
+        number: 8,
+        shape: { subStep: 8 },
+        gateRerun: true,
+      },
+      {
+        name: "gate-only holistic",
+        pause: pauseText({ from: "holistic", headers: gateFail, loop: "A", items: [] }),
+        step: "build-plan-verify-holistic",
+        number: 10,
+        shape: { subStep: 5 },
+        gateRerun: true,
+      },
+      {
+        name: "mixed verify",
+        pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: ACCEPT }),
+        step: "build-plan-gaps-remediate",
+        number: 9,
+        gateRerun: false,
+      },
+      {
+        name: "mixed holistic",
+        pause: pauseText({ from: "holistic", headers: gateFail, loop: "A", items: ACCEPT }),
+        step: "build-plan-gaps-remediate-holistic",
+        number: 10,
+        shape: { subStep: 9 },
+        gateRerun: false,
+      },
+    ];
+    for (const c of cases) {
+      const f = fixture({ pause: c.pause });
+      const r = await f.route();
+      expect(r.code, c.name).toBe(0);
+      expect(r.json, c.name).toMatchObject({
+        route: "retry",
+        step: c.step,
+        number: c.number,
+        gateRerun: c.gateRerun,
+        ...c.shape,
+      });
+    }
+    // A takeover whose tests are not recorded red is reported as pending, not skipped.
+    const withTakeover = (red: boolean) =>
+      fixture({
+        pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: [] }),
+        plan: { takeover: true },
+        rows: takeoverRows(red),
+      });
+    const unrecorded = await withTakeover(false).route();
+    expect(unrecorded.json).toMatchObject({
+      step: "build-plan-verify",
+      subStep: 8,
+      pendingTakeovers: true,
+    });
+    const recorded = await withTakeover(true).route();
+    expect(recorded.json).toMatchObject({
+      step: "build-plan-verify",
+      subStep: 8,
+      pendingTakeovers: false,
+    });
+  });
+
+  it("decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red", async () => {
+    const toStep7 = { step: "build-plan-tasks", number: 7, subStep: 1 };
+    for (const [red, label] of [
+      [false, "before it"],
+      [true, "after build-tests-red"],
+    ] as const) {
+      // holistic: the gate would run again, but the takeover group is built first.
+      const holistic = fixture({
+        pause: pauseText({
+          from: "holistic",
+          headers: ["Gate: FAIL", "Source changed: false"],
+          loop: "B",
+          items: ACCEPT,
+        }),
+        plan: { takeover: true },
+        rows: takeoverRows(red),
+      });
+      expect((await holistic.route()).json, `holistic ${label}`).toMatchObject({
+        route: "holistic",
+        ...toStep7,
+      });
+      // holistic continue: Step 7 instead of Step 11.
+      const cont = fixture({
+        pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
+        plan: { takeover: true },
+        rows: takeoverRows(red),
+      });
+      expect((await cont.route()).json, `continue ${label}`).toMatchObject({
+        route: "continue",
+        ...toStep7,
+      });
+      // --rerun on an OPEN gate-only holistic pause: Step 7, not Step 10 sub-step 5.
+      const rerun = fixture({
+        pause: pauseText({
+          from: "holistic",
+          headers: ["Status: OPEN", "Gate: FAIL"],
+          loop: "B",
+          items: [],
+        })
+          .replace("Status: DECIDED\n", "Status: OPEN\n")
+          .replace("Status: OPEN\nGate", "Gate")
+          .replace(/Decision: B\n/, ""),
+        plan: { takeover: true },
+        rows: takeoverRows(red),
+      });
+      expect((await rerun.route("--rerun")).json, `--rerun ${label}`).toMatchObject({
+        route: "holistic",
+        ...toStep7,
+      });
+    }
+    // With the takeover task ticked, the same pauses go where they did before.
+    const built = fixture({
+      pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
+      plan: { takeover: true },
+      rows: takeoverRows(true),
+    });
+    fs.writeFileSync(
+      built.plan,
+      fs.readFileSync(built.plan, "utf-8").replace("- [ ] **TASK 9:**", "- [x] **TASK 9:**"),
+    );
+    expect((await built.route()).json).toMatchObject({
+      route: "continue",
+      step: "build-challenge",
+      number: 11,
+    });
+  });
+});
+
+describe("bkit decisions route with missing verification evidence", () => {
+  it("decisions route restarts full applicable verification without grants or ticks when its commit is missing", async () => {
+    const GONE = "0".repeat(40);
+    const gone =
+      (step: string, extra: object = {}) =>
+      () => [
+        {
+          type: "step-done",
+          workflow: "build",
+          step,
+          status: "DONE",
+          at: "2026-10-01T00:11:00Z",
+          artifacts: [],
+          parentSha: GONE,
+          failures: 4,
+          ...extra,
+        },
+      ];
+    const none = () => [] as object[];
+    const gateFail = ["Gate: FAIL", "Source changed: false"];
+    const cases = [
+      {
+        name: "settled verify pause, commit unresolvable",
+        pause: pauseTextOf("verify", ["Source changed: false"], "B", ACCEPT_ITEMS),
+        verified: gone("build-plan-verify", { group: 1 }),
+        route: "verify",
+        step: "build-plan-verify",
+        number: 8,
+      },
+      {
+        name: "settled verify pause, no verify row",
+        pause: pauseTextOf("verify", ["Source changed: false"], "B", ACCEPT_ITEMS),
+        verified: none,
+        route: "verify",
+        step: "build-plan-verify",
+        number: 8,
+      },
+      {
+        name: "settled holistic pause, whole-build commit unresolvable",
+        pause: pauseTextOf("holistic", ["Source changed: false"], "B", ACCEPT_ITEMS),
+        verified: gone("build-plan-verify-holistic"),
+        route: "holistic",
+        step: "build-plan-verify-holistic",
+        number: 10,
+      },
+      {
+        name: "gate-only verify retry, commit unresolvable",
+        pause: pauseTextOf("verify", gateFail, "A", []),
+        verified: gone("build-plan-verify", { group: 1 }),
+        route: "verify",
+        step: "build-plan-verify",
+        number: 8,
+      },
+    ];
+    for (const c of cases) {
+      const { root, logs } = checkout();
+      fs.mkdirSync(path.join(root, "src"));
+      fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
+      commitAll(root);
+      const plan = path.join(root, "docs/plans/202610/7-x-plan.md");
+      fs.writeFileSync(plan, recoveryPlan);
+      const file = path.join(logs, "build-decision-1-1.md");
+      fs.writeFileSync(file, c.pause);
+      const status = writeStatus(logs, c.verified());
+      const before = [status, plan, file].map((f) => fs.readFileSync(f, "utf-8"));
+      const r = await run(["decisions", "route", `--file=${file}`], root);
+      expect(r.code, c.name).toBe(0);
+      expect(r.json, c.name).toMatchObject({
+        route: c.route,
+        step: c.step,
+        number: c.number,
+        subStep: 1,
+        ticked: [],
+        granted: false,
+      });
+      // No tick, no grant, no write: the saved false header proved nothing.
+      expect(
+        [status, plan, file].map((f) => fs.readFileSync(f, "utf-8")),
+        c.name,
+      ).toEqual(before);
+    }
+  });
+});
+
+/** An old-layout settled pause for the recovery cases. */
+function pauseTextOf(
+  from: string,
+  headers: string[],
+  loop: string,
+  items: Array<[string, string]>,
+) {
+  return [
+    "Status: DECIDED",
+    `From: ${from}`,
+    "Group: 1",
+    ...headers,
+    "",
+    "**Q1 — Verify loop:** decide the items below instead of another round?",
+    "A) Try again — another fix round runs",
+    "B) Decide — the questions below are asked instead of another round",
+    "Recommended: B) Decide — another round is unlikely to help",
+    `Decision: ${loop}`,
+    "",
+    ...items.flatMap(([title, answer], i) => [
+      `**Q${i + 2} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — the caller already caps it",
+      `Decision: ${answer}`,
+      "",
+    ]),
+  ].join("\n");
+}
+const ACCEPT_ITEMS: Array<[string, string]> = [
+  ["Task 1 gap", "Accept — minor"],
+  ["Task 3 gap", "Accept (assumed) — headless"],
+];
+const recoveryPlan = [
+  "# Plan",
+  "",
+  "## The work",
+  "",
+  "<!-- bkit:group 1 start -->",
+  "### GROUP 1: Group 1 title",
+  "",
+  ...[1, 2, 3].flatMap((n) => [
+    `<!-- bkit:task ${n} start -->`,
+    `- [ ] **TASK ${n}:** Task ${n} title.`,
+    "  - **DONE WHEN:** passes",
+    "  - **TEST FIRST:**",
+    `    - \`src/a.test.ts\` \`case ${n}\` fails on the stub`,
+    `<!-- bkit:task ${n} end -->`,
+    "",
+  ]),
+  "<!-- bkit:group 1 end -->",
+  "",
+].join("\n");
+
+describe("bkit decisions counts --loop for the debug fix and soak loops", () => {
+  const debugRow = (step: string, n: number, extra: Record<string, unknown> = {}) => ({
+    type: "step-done",
+    workflow: "debug",
+    step,
+    status: "DONE",
+    at: `2026-10-01T00:${String(10 + n).padStart(2, "0")}:00Z`,
+    artifacts: [],
+    parentSha: "a".repeat(40),
+    ...extra,
+  });
+  /** A debug status log whose test rounds ended at `counts` failures, a fix step between rounds. */
+  function debugStatus(fixStep: string, counts: number[]) {
+    const { root, logs } = checkout();
+    const status = path.join(logs, "status.jsonl");
+    const rows = counts.flatMap((c, i) => [
+      debugRow("debug-run-tests", 2 * i, { failures: c, verdict: "FAIL" }),
+      debugRow(fixStep, 2 * i + 1),
+    ]);
+    fs.writeFileSync(
+      status,
+      [{ type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" }, ...rows]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+    return { root, status };
+  }
+  const FIX_STEP = { fix: "debug-failure-remediate", soak: "debug-failure-soak" } as const;
+  const countsFor = (
+    f: { root: string; status: string },
+    loop: string,
+    attempt: string,
+    max: string,
+  ) =>
+    run(
+      [
+        "decisions",
+        "counts",
+        `--loop=${loop}`,
+        `--file=${f.status}`,
+        `--attempt=${attempt}`,
+        `--max=${max}`,
+      ],
+      f.root,
+    );
+  const said = (json: { show?: unknown }) => JSON.stringify(json.show);
+
+  it("decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse", async () => {
+    for (const loop of ["fix", "soak"] as const) {
+      // Closing progress: the failures fell, so the loop goes on without asking, even at attempt = max.
+      const closing = debugStatus(FIX_STEP[loop], [5, 2]);
+      const bytes = fs.readFileSync(closing.status, "utf-8");
+      for (const attempt of ["1", "2"]) {
+        const r = await countsFor(closing, loop, attempt, "2");
+        expect(r.code, `${loop} ${attempt}`).toBe(0);
+        expect(r.json, `${loop} ${attempt}`).toMatchObject({ askNow: false });
+      }
+      // The loop question is composed, never recorded as a counts row.
+      expect(fs.readFileSync(closing.status, "utf-8")).toBe(bytes);
+
+      // Stuck and worse rounds ask, with Stop first and no strategy line anywhere.
+      for (const counts of [
+        [4, 4],
+        [2, 5],
+      ]) {
+        const asked = debugStatus(FIX_STEP[loop], counts);
+        const r = await countsFor(asked, loop, "2", "2");
+        expect(r.code, `${loop} ${counts}`).toBe(0);
+        expect(r.json, `${loop} ${counts}`).toMatchObject({
+          askNow: true,
+          options: ["Stop", "Try again"],
+        });
+        const shown = said(r.json);
+        expect(shown).toContain(`debug ${loop}: attempt 2 of 2`);
+        expect(shown).toContain(`**Q1 — ${loop.charAt(0).toUpperCase()}${loop.slice(1)}:**`);
+        expect(shown).toContain(
+          "A) Stop — the run ends here with a handover; the next run resumes here",
+        );
+        expect(shown).toContain("B) Try again — one more attempt runs");
+        expect(shown).toContain("Default if unanswered: the run waits for you");
+        expect(shown).not.toMatch(/Strategy/i);
+        expect(shown).not.toMatch(/STANDARD|PIVOT|FINAL/);
+        expect(shown.indexOf("A) Stop")).toBeLessThan(shown.indexOf("B) Try again"));
+      }
+    }
+
+    // A bad --attempt or --max is refused with exit 2 and the status log is not touched.
+    const f = debugStatus(FIX_STEP.fix, [4, 4]);
+    const bytes = fs.readFileSync(f.status, "utf-8");
+    for (const bad of ["", "0", "-1", "1.5", "two"]) {
+      for (const [attempt, max] of [
+        [bad, "2"],
+        ["2", bad],
+      ]) {
+        const r = await countsFor(f, "fix", attempt, max);
+        expect(r.code, `attempt=${attempt} max=${max}`).toBe(2);
+        expect(fs.readFileSync(f.status, "utf-8")).toBe(bytes);
+      }
+    }
+  });
+
+  it("decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max", async () => {
+    const f = debugStatus(FIX_STEP.soak, [4, 4]);
+    const starting = await countsFor(f, "soak", "1", "2");
+    expect(starting.code).toBe(0);
+    expect(starting.json).toMatchObject({ askNow: true });
+    expect(said(starting.json)).toContain("**Q1 — Soak:** The fix attempts are used up.");
+    expect(said(starting.json)).toContain("starting soak (a slower, step-by-step investigation)");
+    expect(said(starting.json)).not.toContain("The soak attempts are used up");
+
+    // attempt = max is a round that may still run: the plain question, not the used-up one.
+    const atMax = await countsFor(f, "soak", "2", "2");
+    expect(atMax.json).toMatchObject({ askNow: true });
+    expect(said(atMax.json)).toContain("Stop here instead of trying again?");
+    expect(said(atMax.json)).not.toContain("used up");
+    expect(said(atMax.json)).toContain(
+      "Recommended: A) Stop — the attempts so far have not brought the failures down through a code change",
+    );
+
+    // attempt > max: the limit refused a round, so the soak attempts are used up.
+    const over = await countsFor(f, "soak", "3", "2");
+    expect(over.json).toMatchObject({ askNow: true });
+    expect(said(over.json)).toContain("**Q1 — Soak:** The soak attempts are used up.");
+    expect(said(over.json)).toContain("Stop here instead of trying one more set of attempts?");
+    expect(said(over.json)).toContain(
+      "Recommended: A) Stop — the attempts set aside for this are used up",
+    );
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index fa5b541dd..f57adb1ae 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -32,6 +32,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 
 import {
+  activeDoneSteps,
   appendLine,
   appendLocked,
   parseStatusLines,
@@ -40,10 +41,10 @@ import {
   type DecisionCountsRow,
 } from "../../ledgers/status.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
-import { CommandError, EXIT, git, type CommandSpec } from "../lib.js";
-import { askPoint, loopProgress } from "./counters.js";
+import { CommandError, EXIT, git, type CommandSpec, type RunContext } from "../lib.js";
+import { askPoint, grantLoopAllowance, loopProgress } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
-import { LOOPS, loopGateStep } from "./loops.js";
+import { type FixLoop, LOOPS, loopGateStep } from "./loops.js";
 import {
   checkProblem,
   decisionFileHeader,
@@ -51,17 +52,33 @@ import {
   decisionRows,
   EXIT_NO_STATUS,
   gateRerun,
+  gateRerunAtCounts,
+  hasOpenTakeover,
   letterAt,
   loopItemOf,
+  openChallengeTasks,
   pauseProblem,
+  pauseSourceChanged,
   pauseStatus,
   parseDecisionItems,
+  pendingTakeoverGroup,
+  readRunPlan,
+  routeProblem,
+  runPlanPath,
   skipProblem,
+  tickDecisionTasks,
   undecidedBesidesLoop,
   type DecisionItem,
 } from "./open-decision.js";
 import { classifyAt } from "./runtime.js";
-import { positiveInt, str } from "./status.js";
+import { positiveInt, readRuns, str } from "./status.js";
+import {
+  nextChallengeState,
+  resolveDecisionTarget,
+  resumePoint,
+  WORKFLOW_STEPS,
+} from "./step-table.js";
+import { readBkitConfig } from "../../shared/settings.js";
 
 /** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
@@ -185,6 +202,52 @@ function loopQuestionLines(o: {
 }
 
 /** The recorded counts and loop question, with the option effect the current pause qualifies for. */
+/**
+ * The debug loop question (`--loop=fix|soak`): the attempt line, the progress counts and Q1, composed
+ * from the status rows. Nothing is written; `askNow` is false while the attempts are within the limit
+ * and the failures are not stuck or worse.
+ */
+function debugLoopQuestion(ctx: RunContext, loop: FixLoop): number {
+  if (ctx.flags.file === undefined) throw new CommandError(EXIT.USAGE, "--loop needs --file");
+  const attempt = positiveInt(ctx.flags.attempt, "attempt");
+  const max = positiveInt(ctx.flags.max, "max");
+  if (attempt === undefined || max === undefined)
+    throw new CommandError(EXIT.USAGE, "--loop=fix|soak needs --attempt and --max");
+  const p = loopProgress(
+    path.resolve(ctx.cwd, String(ctx.flags.file)),
+    ctx.cwd,
+    "debug",
+    loop.check,
+    loop.fix,
+    undefined,
+  );
+  const limit = attempt > max;
+  const askNow = limit || p.trend === "stuck" || p.trend === "worse";
+  const name = loop.title;
+  const question = limit
+    ? `**Q1 — Soak:** The soak attempts are used up. ${p.trendLine} Stop here instead of trying one more set of attempts?`
+    : loop.point === "fix"
+      ? `**Q1 — Fix:** ${p.trendLine} Stop here instead of trying again?`
+      : attempt === 1
+        ? `**Q1 — Soak:** The fix attempts are used up. ${p.trendLine} Stop here instead of starting soak (a slower, step-by-step investigation)?`
+        : `**Q1 — Soak:** ${p.trendLine} Stop here instead of trying again?`;
+  const show = [
+    `debug ${loop.point}: attempt ${attempt} of ${max}`,
+    "",
+    `Failures per test round: ${p.counts}`,
+    "",
+    question,
+    "A) Stop — the run ends here with a handover; the next run resumes here",
+    "B) Try again — one more attempt runs",
+    limit
+      ? "Recommended: A) Stop — the attempts set aside for this are used up"
+      : "Recommended: A) Stop — the attempts so far have not brought the failures down through a code change",
+    "Default if unanswered: the run waits for you",
+  ];
+  ctx.emit({ loop: name, askNow, options: ["Stop", "Try again"], trend: p.trend, show });
+  return EXIT.OK;
+}
+
 function pauseDisplay(file: string) {
   const counts = decisionRows(readIf, file)
     .filter((r): r is DecisionCountsRow => r.type === "decision-counts")
@@ -198,7 +261,7 @@ function pauseDisplay(file: string) {
   const show: string[] = [];
   const loop = counts?.loop;
   if (loop === undefined) return { ...rerun, show };
-  const config = Object.values(LOOPS).find((l) => l.title === loop.title);
+  const config = Object.values(LOOPS).find((l) => l.workflow === "build" && l.title === loop.title);
   if (config !== undefined && loop.attempt !== undefined && loop.max !== undefined)
     show.push(`build ${config.point}: attempt ${loop.attempt} of ${loop.max}`, "");
   const p = loop.progress;
@@ -282,6 +345,35 @@ const answerRow = (
   extra: Record<string, unknown> = {},
 ) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
 
+/** `--by=rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
+function answerRerun(file: string, cwd: string): void {
+  const name = path.basename(file);
+  const header = decisionFileHeader(readIf, file);
+  if (!/^FAIL\b/.test(header.Gate ?? ""))
+    throw new CommandError(EXIT.USAGE, `${name} has no Gate: FAIL header`);
+  const status = pauseStatus(readIf, file);
+  if (status !== "OPEN")
+    throw new CommandError(EXIT.USAGE, `${name} is Status: ${status}, not OPEN`);
+  const { hasLoop, undecided } = undecidedBesidesLoop(readIf, file);
+  if (!hasLoop)
+    throw new CommandError(
+      EXIT.USAGE,
+      `${name}: Q1 is not the loop question (no decision-counts loop), so a re-run cannot answer it; undecided: ${undecided.join(", ") || "none"}`,
+    );
+  if (undecided.length > 0)
+    throw new CommandError(
+      EXIT.USAGE,
+      `${name} has undecided questions besides the loop question: ${undecided.join(", ")}`,
+    );
+  answerRow(
+    file,
+    cwd,
+    1,
+    `Try again — the owner resumed the run, so the gate runs again first (${today()})`,
+    "rerun",
+  );
+}
+
 /** A headless `decision-answer` row before `appendRow` adds its workflow, time and file. */
 export type HeadlessAnswer = Pick<
   DecisionAnswerRow,
@@ -468,24 +560,18 @@ export const decisionsCommand: CommandSpec = {
     },
     counts: {
       summary:
-        "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
+        "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
       use: "workflow",
       flags: [
         {
           name: "decision",
           type: "string",
-          required: true,
-          help: "the orchestrator's decision file",
-        },
-        {
-          name: "source-changed",
-          type: "string",
-          help: "true | false: whether the last fix round changed source",
+          help: "the orchestrator's decision file; not used with --loop=fix|soak",
         },
         {
           name: "loop",
           type: "string",
-          help: "verify | holistic | tests: add the progress block and the loop question as Q1",
+          help: "verify | holistic | tests: add the progress block and the loop question as Q1; fix | soak (debug): print the loop question, writing nothing",
         },
         { name: "file", type: "string", help: "status.jsonl, with --loop" },
         { name: "group", type: "string", help: "with --loop=verify: the task group" },
@@ -514,11 +600,13 @@ export const decisionsCommand: CommandSpec = {
           "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
       },
       run: (ctx) => {
+        const debugLoop = LOOPS[str(ctx.flags.loop) ?? ""];
+        if (debugLoop?.workflow === "debug") return debugLoopQuestion(ctx, debugLoop);
+        if (ctx.flags.decision === undefined)
+          throw new CommandError(EXIT.USAGE, "--decision is required");
         const decision = path.resolve(ctx.cwd, String(ctx.flags.decision));
         const own = parseDecisionItems(readText(decision)).length;
-        const sourceChanged = str(ctx.flags.sourceChanged);
-        if (sourceChanged !== undefined && sourceChanged !== "true" && sourceChanged !== "false")
-          throw new CommandError(EXIT.USAGE, "--source-changed must be true or false");
+        const sourceChanged = pauseSourceChanged(decision, ctx.cwd);
         const baseFlag = str(ctx.flags.baseCheck);
         const baseCheck =
           baseFlag === undefined ? undefined : readBaseCheck(path.resolve(ctx.cwd, baseFlag));
@@ -611,7 +699,7 @@ export const decisionsCommand: CommandSpec = {
         }
         appendRow(decision, ctx.cwd, {
           type: "decision-counts",
-          ...(sourceChanged === undefined ? {} : { sourceChanged: sourceChanged === "true" }),
+          ...(sourceChanged === null ? {} : { sourceChanged }),
           ...(baseCheck === undefined ? {} : { gate: "FAIL", baseCheck }),
           ...(loopRow === undefined ? {} : { loop: loopRow }),
         });
@@ -855,31 +943,7 @@ export const decisionsCommand: CommandSpec = {
           return EXIT_BAD_DECISION;
         }
         if (by === "rerun") {
-          const name = path.basename(file);
-          const header = decisionFileHeader(readIf, file);
-          if (!/^FAIL\b/.test(header.Gate ?? ""))
-            throw new CommandError(EXIT.USAGE, `${name} has no Gate: FAIL header`);
-          const status = statusNow();
-          if (status !== "OPEN")
-            throw new CommandError(EXIT.USAGE, `${name} is Status: ${status}, not OPEN`);
-          const { hasLoop, undecided } = undecidedBesidesLoop(readIf, file);
-          if (!hasLoop)
-            throw new CommandError(
-              EXIT.USAGE,
-              `${name}: Q1 is not the loop question (no decision-counts loop), so a re-run cannot answer it; undecided: ${undecided.join(", ") || "none"}`,
-            );
-          if (undecided.length > 0)
-            throw new CommandError(
-              EXIT.USAGE,
-              `${name} has undecided questions besides the loop question: ${undecided.join(", ")}`,
-            );
-          answerRow(
-            file,
-            ctx.cwd,
-            1,
-            `Try again — the owner resumed the run, so the gate runs again first (${today()})`,
-            "rerun",
-          );
+          answerRerun(file, ctx.cwd);
           ctx.emit({ status: statusNow() });
           return EXIT.OK;
         }
@@ -1071,12 +1135,263 @@ export const decisionsCommand: CommandSpec = {
         const file = path.resolve(ctx.cwd, String(ctx.flags.file));
         const read = readTextFile(file);
         if (!read.ok) throw new CommandError(EXIT.USAGE, `${file} is missing or unreadable`);
-        const problem = skipProblem(readIf, file);
+        const problem = skipProblem(readIf, file, {
+          sourceChanged: pauseSourceChanged(file, ctx.cwd),
+        });
         if (problem !== null) ctx.log(`${path.basename(file)}: ${problem}`);
         ctx.emit({ route: problem === null ? "continue" : null, problem });
         return problem === null ? EXIT.OK : EXIT.NO;
       },
     },
+    route: {
+      summary:
+        "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written.",
+      use: "workflow",
+      flags: [
+        { name: "file", type: "string", required: true, help: "the decision file" },
+        {
+          name: "rerun",
+          type: "boolean",
+          help: "answer the loop question of an open gate-only red pause Try again (the gate runs again), then route it",
+        },
+        {
+          name: "root",
+          type: "string",
+          help: "the checkout the config lives in (default: the repo top)",
+        },
+      ],
+      output: {
+        route:
+          "fix | verify | holistic | tests | summary | retry | continue; with --rerun, the check whose gate runs again; null when refused",
+        record:
+          "the route to record on the build-decision row: the re-run check for a gate re-run, else route",
+        step: "the step row name the route leads to",
+        number: "that step's number",
+        subStep: "the sub-step to start at (1 unless a gate re-run or a holistic fix round)",
+        ticked: "[task numbers] ticked by this call; none on a repeat",
+        granted: "true when this call gave the used-up loop one more allowance",
+        gateRerun: "whether the pause only asked to retry a red gate, read before it was answered",
+        rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
+        pendingTakeovers: "true while a takeover group's tests are not recorded red",
+        challengeRound: "the round Step 11's challenge runs as after this route",
+        challengeDone: "true once the last allowed challenge round has merged",
+        recovery:
+          "true when no applicable verification commit resolves: the full group or whole-build verification runs again, with nothing granted or ticked",
+        problem: "with exit 6: the first fact that refuses the pause",
+      },
+      exitCodes: {
+        [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or malformed",
+        [EXIT_BAD_DECISION]:
+          "the pause is open or breaks an item rule: answer or fix it as `problem` says; nothing written",
+      },
+      run: (ctx) => {
+        const file = path.resolve(ctx.cwd, String(ctx.flags.file));
+        const top = root(ctx.cwd, ctx.flags.root);
+        const statusFile = path.join(path.dirname(file), "status.jsonl");
+        if (!fs.existsSync(statusFile))
+          throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
+        readText(file);
+        const refuse = (problem: string) => {
+          ctx.emit({ route: null, problem });
+          ctx.log(`${path.basename(file)}: ${problem}`);
+          return EXIT_BAD_DECISION;
+        };
+        const header = decisionFileHeader(readIf, file);
+        const from = header.From ?? "";
+        const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
+        const plan = readRunPlan(statusFile);
+        const planFile = plan?.file ?? runPlanPath(statusFile);
+        const planText = plan?.text ?? null;
+        const openTakeover = planText !== null && hasOpenTakeover(planText, statusFile);
+        const pendingTakeovers =
+          planText !== null && pendingTakeoverGroup(planText, statusFile) !== null;
+        const challengeMax = readBkitConfig(top).asks["build.challenge"].max;
+        const runs = readRuns(statusFile);
+        const rows = resumePoint(runs, "build", challengeMax);
+        let state = { round: rows.challengeRound ?? 1, done: rows.challengeDone ?? false };
+        const stepAt = (step: string) => WORKFLOW_STEPS.build.find((x) => x.step === step)!;
+        const live = pauseSourceChanged(file, ctx.cwd);
+        const onVerifyOrHolistic = from === "verify" || from === "holistic";
+        const base = {
+          ticked: [] as number[],
+          granted: false,
+          pendingTakeovers,
+          challengeRound: state.round,
+          challengeDone: state.done,
+        };
+        const recover = () => {
+          const target = openTakeover
+            ? "build-plan-tasks"
+            : from === "holistic"
+              ? "build-plan-verify-holistic"
+              : "build-plan-verify";
+          ctx.emit({
+            ...base,
+            route: from,
+            record: from,
+            step: target,
+            number: stepAt(target).number,
+            subStep: 1,
+            gateRerun: false,
+            rerunFrom: null,
+            recovery: true,
+          });
+          return EXIT.OK;
+        };
+
+        if (ctx.flags.rerun === true) {
+          const refused = pauseProblem(readIf, file);
+          if (refused !== null) return refuse(refused);
+          const g = gateRerun(
+            { gate: header.Gate ?? null, status: pauseStatus(readIf, file), from },
+            readIf,
+            file,
+          );
+          if (!g.gateRerun || g.rerunFrom === null)
+            throw new CommandError(
+              EXIT.USAGE,
+              `${path.basename(file)} is not an open pause that only asks to retry a red gate`,
+            );
+          if (onVerifyOrHolistic && live === null) return recover();
+          answerRerun(file, ctx.cwd);
+          const target = resolveDecisionTarget("build", g.rerunFrom, undefined, { openTakeover })!;
+          ctx.emit({
+            ...base,
+            route: g.rerunFrom,
+            record: g.rerunFrom,
+            step: target,
+            number: stepAt(target).number,
+            subStep:
+              target === "build-plan-tasks"
+                ? 1
+                : g.rerunFrom === "verify"
+                  ? 8
+                  : g.rerunFrom === "holistic"
+                    ? 5
+                    : 1,
+            gateRerun: true,
+            rerunFrom: g.rerunFrom,
+            recovery: false,
+          });
+          return EXIT.OK;
+        }
+
+        const problem = routeProblem(readIf, file);
+        if (problem !== null) return refuse(problem);
+        const items = decisionItems(readIf, file);
+        const loop = loopItemOf(items, undecidedBesidesLoop(readIf, file).hasLoop);
+        const gaps = items.filter((i) => i !== loop);
+        const named = new Set(
+          items
+            .map((i) => /^task\s+(\d+)\b/i.exec(i.title.trim())?.[1])
+            .filter((n): n is string => n !== undefined)
+            .map(Number),
+        );
+        const unnamedChallenge =
+          from === "challenge" &&
+          planText !== null &&
+          openChallengeTasks(planText, state.round).some((n) => !named.has(n));
+        const fixNow = gaps.some((i) => /^Fix now\b/.test(i.decision ?? ""));
+        const skipOk =
+          onVerifyOrHolistic && skipProblem(readIf, file, { sourceChanged: false }) === null;
+        let route: string;
+        if (from === "challenge" && (fixNow || unnamedChallenge)) {
+          route = "fix";
+          state = nextChallengeState(state, challengeMax, from, route);
+        } else if (fixNow) route = "fix";
+        else if (/^Try again\b/.test(loop?.decision ?? "")) route = "retry";
+        else if (skipOk && live === false) route = "continue";
+        else if (from === "holistic" || from === "verify" || from === "summary") route = from;
+        else route = "tests";
+
+        const rerun =
+          route === "retry"
+            ? gateRerunAtCounts(readIf, file)
+            : { gateRerun: false, rerunFrom: null };
+        if (
+          onVerifyOrHolistic &&
+          live === null &&
+          ((skipOk && route !== "fix" && route !== "retry") ||
+            (route === "retry" && rerun.gateRerun))
+        )
+          return recover();
+
+        const prior =
+          from === "verify"
+            ? "build-plan-verify"
+            : from === "holistic"
+              ? "build-plan-verify-holistic"
+              : from === "tests"
+                ? "build-run-tests"
+                : undefined;
+        let target = resolveDecisionTarget("build", route, prior, {
+          openTakeover,
+          pendingTakeover: pendingTakeovers,
+        });
+        let subStep = 1;
+        if (route === "retry" && rerun.gateRerun && rerun.rerunFrom !== null) {
+          target = resolveDecisionTarget("build", rerun.rerunFrom, undefined, { openTakeover });
+          if (target !== "build-plan-tasks")
+            subStep = rerun.rerunFrom === "verify" ? 8 : rerun.rerunFrom === "holistic" ? 5 : 1;
+        } else if (target === "build-plan-gaps-remediate-holistic") subStep = 9;
+        if (target === undefined)
+          return refuse(`no step follows route ${route} from a ${from || "headerless"} pause`);
+
+        let granted = false;
+        const loops: Record<
+          string,
+          { point: "build.verify" | "build.holistic" | "build.tests"; value?: number }
+        > = {
+          verify: {
+            point: "build.verify",
+            value:
+              group === undefined
+                ? undefined
+                : activeDoneSteps(runs, "build", { step: "build-plan-verify", group }).length,
+          },
+          holistic: {
+            point: "build.holistic",
+            value:
+              activeDoneSteps(runs, "build", { step: "build-plan-gaps-remediate-holistic" })
+                .length + 1,
+          },
+          tests: {
+            point: "build.tests",
+            value: activeDoneSteps(runs, "build", { step: "build-run-tests" }).length,
+          },
+        };
+        const owed = loops[from];
+        if (owed?.value !== undefined)
+          granted = grantLoopAllowance({
+            cwd: top,
+            file: statusFile,
+            workflow: "build",
+            point: owed.point,
+            value: owed.value,
+            group: from === "verify" ? group : undefined,
+          }).granted;
+        const ticked =
+          route === "continue" && planText !== null
+            ? tickDecisionTasks(planFile, readIf, file, from === "verify" ? group : undefined)
+            : [];
+        ctx.emit({
+          ...base,
+          ticked,
+          granted,
+          challengeRound: state.round,
+          challengeDone: state.done,
+          route,
+          record: route === "retry" && rerun.gateRerun ? rerun.rerunFrom : route,
+          step: target,
+          number: stepAt(target).number,
+          subStep,
+          gateRerun: rerun.gateRerun,
+          rerunFrom: rerun.rerunFrom,
+          recovery: false,
+        });
+        return EXIT.OK;
+      },
+    },
     pending: {
       summary:
         "List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item.",
diff --git a/.bkit/core/engine/commands/workflow/loops.ts b/.bkit/core/engine/commands/workflow/loops.ts
index fe28fb2c5..5e65dd3a3 100644
--- a/.bkit/core/engine/commands/workflow/loops.ts
+++ b/.bkit/core/engine/commands/workflow/loops.ts
@@ -2,6 +2,8 @@
 // Kept apart from decisions.ts and status.ts so both can import it without an import cycle.
 
 export interface FixLoop {
+  /** The workflow whose decision or loop question the loop belongs to. */
+  workflow: "build" | "debug";
   /** The loop question's title in a decision file. */
   title: string;
   /** The step that counts the loop's problems. */
@@ -22,6 +24,7 @@ export interface FixLoop {
 
 export const LOOPS: Readonly<Record<string, FixLoop>> = {
   verify: {
+    workflow: "build",
     title: "Verify",
     check: "build-plan-verify",
     fix: "build-plan-gaps-remediate",
@@ -32,6 +35,7 @@ export const LOOPS: Readonly<Record<string, FixLoop>> = {
   },
   // The whole-feature check reopens after each clean round, so its loop starts there. Its allowance is `build.holistic`.
   holistic: {
+    workflow: "build",
     title: "Holistic verify",
     check: "build-plan-verify-holistic",
     fix: "build-plan-gaps-remediate-holistic",
@@ -41,13 +45,31 @@ export const LOOPS: Readonly<Record<string, FixLoop>> = {
     gateTitle: "Holistic gate",
   },
   tests: {
+    workflow: "build",
     title: "Tests",
     check: "build-run-tests",
     fix: "build-failure-diagnose",
     point: "tests",
   },
+  // The debug loop questions have no decision file: `decisions counts --loop=fix|soak` composes them.
+  fix: {
+    workflow: "debug",
+    title: "Fix",
+    check: "debug-run-tests",
+    fix: "debug-failure-remediate",
+    point: "fix",
+  },
+  soak: {
+    workflow: "debug",
+    title: "Soak",
+    check: "debug-run-tests",
+    fix: "debug-failure-soak",
+    point: "soak",
+  },
 };
 
+const buildLoops = () => Object.values(LOOPS).filter((l) => l.workflow === "build");
+
 /** Fix steps outside the build loops, and the test step each one's rounds are judged by. */
 const OTHER_FIX_TESTS: Readonly<Record<string, string>> = {
   "debug-failure-diagnose": "debug-run-tests",
@@ -71,7 +93,7 @@ export function loopGateStep(loop: FixLoop, group?: number): string | undefined
 export function fixTestStep(fix: string, group?: number): string | undefined {
   const other = OTHER_FIX_TESTS[fix];
   if (other !== undefined) return other;
-  const loop = Object.values(LOOPS).find((l) => l.fix === fix);
+  const loop = buildLoops().find((l) => l.fix === fix);
   if (loop === undefined) return undefined;
   return loop.gate === undefined ? loop.check : loopGateStep(loop, group);
 }
@@ -82,6 +104,6 @@ export function fixTestStep(fix: string, group?: number): string | undefined {
  * Undefined for a loop with no gate, whose test step is the check itself.
  */
 export function gatedCheckStep(fix: string): string | undefined {
-  const loop = Object.values(LOOPS).find((l) => l.fix === fix);
+  const loop = buildLoops().find((l) => l.fix === fix);
   return loop?.gate === undefined ? undefined : loop.check;
 }
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 9e0cb99b9..1de6018c9 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1,3 +1,4 @@
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -8,11 +9,14 @@ import {
   decisionHeader,
   decisionItems,
   gateRerun,
+  isPauseSettled,
   openDecision,
   optionAnswer,
   parseDecisionItems,
   pauseStatus,
+  settledPause,
   skipProblem,
+  sourceChangedSinceVerify,
   statusOf,
   undecidedBesidesLoop,
 } from "./open-decision.js";
@@ -684,3 +688,158 @@ describe("decision rows", () => {
     });
   });
 });
+
+describe("pause settlement and live source change", () => {
+  /** A pause whose rows are `rows`; Q1 is the loop question and Q2 the one gap item. */
+  const settleRows = (rows: object[], o: { from?: string } = {}) =>
+    rowDir(orchestratorFile({ from: o.from }), [startRow(true), ...rows]);
+  const CLEAN = () => countsRow({ gate: undefined });
+
+  it("settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks", () => {
+    const accepted = [answerRow(1, "Decide"), answerRow(2, "Accept — the caller caps it")];
+    const cases: Array<[string, { read: (r: string) => string | null; rel: string }, boolean]> = [
+      ["all Accept, Source changed false, Q1 Decide", settleRows([CLEAN(), ...accepted]), true],
+      [
+        "Source changed header missing",
+        settleRows([countsRow({ gate: undefined, sourceChanged: undefined }), ...accepted]),
+        false,
+      ],
+      ["Gate: FAIL header", settleRows([countsRow(), ...accepted]), false],
+      [
+        "a rejected item on a ship row",
+        settleRows([
+          CLEAN(),
+          answerRow(1, "Decide"),
+          answerRow(2, "Accept — the owner confirmed it", { workflow: "ship", rejected: true }),
+        ]),
+        false,
+      ],
+      [
+        "Q1 answered Try again",
+        settleRows([CLEAN(), answerRow(1, "Try again"), answerRow(2, "Accept — fine")]),
+        false,
+      ],
+      ["Q2 undecided", settleRows([CLEAN(), answerRow(1, "Decide")]), false],
+      [
+        "verify pause with Fix now",
+        settleRows([CLEAN(), answerRow(1, "Decide"), answerRow(2, "Fix now — add the cap")]),
+        true,
+      ],
+      [
+        "holistic pause with Fix now",
+        settleRows([CLEAN(), answerRow(1, "Decide"), answerRow(2, "Fix now — add the cap")], {
+          from: "holistic",
+        }),
+        false,
+      ],
+    ];
+    for (const [name, { read, rel }, expected] of cases) {
+      expect(settledPause(read, rel), name).toBe(expected);
+      expect(isPauseSettled(read, rel), name).toBe(expected);
+    }
+    // A pause holding no gap item at all settles nothing: there is nothing to have answered.
+    const bare = [
+      "Question: CHALLENGE",
+      "From: verify",
+      "Group: 1",
+      "",
+      'Reply with a letter per question, or "yes" to take every recommendation.',
+      "",
+    ].join("\n");
+    const zero = rowDir(bare, [startRow(true), CLEAN()]);
+    expect(settledPause(zero.read, zero.rel)).toBe(false);
+    expect(isPauseSettled(zero.read, zero.rel)).toBe(false);
+  });
+
+  /** A git checkout with `src/a.ts` committed and a plan log folder; returns helpers. */
+  function repo() {
+    const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-source-changed-"));
+    tmpDirs.push(root);
+    const git = (...args: string[]) =>
+      spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+        cwd: root,
+        encoding: "utf-8",
+      }).stdout.trim();
+    git("init", "-q", "-b", "dev");
+    fs.mkdirSync(path.join(root, "src"), { recursive: true });
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
+    fs.writeFileSync(path.join(root, ".gitignore"), "ignored.log\n");
+    git("add", "-A");
+    git("commit", "-q", "-m", "base");
+    const sha = git("rev-parse", "HEAD");
+    const logs = path.join(root, "docs/plans/202610/logs/7-x");
+    fs.mkdirSync(logs, { recursive: true });
+    const status = path.join(logs, "status.jsonl");
+    const write = (rows: object[]) =>
+      fs.writeFileSync(status, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+    const verify = (o: Record<string, unknown>) => ({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-verify",
+      status: "DONE",
+      at: "2026-10-01T00:10:00Z",
+      artifacts: [],
+      parentSha: sha,
+      group: 1,
+      ...o,
+    });
+    return { root, git, sha, logs, status, write, verify };
+  }
+
+  it("sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source", () => {
+    const r = repo();
+    r.write([startRow(true), r.verify({})]);
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
+    // Plan logs and ignored files are never source.
+    fs.writeFileSync(path.join(r.root, "ignored.log"), "noise\n");
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
+
+    const settled = rowDir(orchestratorFile(), [
+      startRow(true),
+      countsRow({ gate: undefined, sourceChanged: false }),
+      answerRow(1, "Decide"),
+      answerRow(2, "Accept — the caller caps it"),
+    ]);
+    expect(skipProblem(settled.read, settled.rel)).toBeNull();
+    expect(skipProblem(settled.read, settled.rel, { sourceChanged: false })).toBeNull();
+
+    fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
+    const modified = sourceChangedSinceVerify(r.status, r.root, 1);
+    expect(modified).toBe(true);
+    expect(skipProblem(settled.read, settled.rel, { sourceChanged: modified })).toMatch(/source/i);
+
+    r.git("checkout", "--", "src/a.ts");
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
+    fs.writeFileSync(path.join(r.root, "src/new.ts"), "export const n = 1;\n");
+    const untracked = sourceChangedSinceVerify(r.status, r.root, 1);
+    expect(untracked).toBe(true);
+    expect(skipProblem(settled.read, settled.rel, { sourceChanged: untracked })).not.toBeNull();
+    // Unknown evidence refuses too, whatever the header says.
+    expect(skipProblem(settled.read, settled.rel, { sourceChanged: null })).not.toBeNull();
+  });
+
+  it("sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers", () => {
+    const r = repo();
+    r.write([startRow(true)]);
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
+    expect(sourceChangedSinceVerify(r.status, r.root, null)).toBeNull();
+
+    r.write([startRow(true), r.verify({ parentSha: "0".repeat(40) })]);
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
+
+    // Another group's verification commit is no evidence for group 1.
+    r.write([startRow(true), r.verify({ group: 2 })]);
+    expect(sourceChangedSinceVerify(r.status, r.root, 2)).toBe(false);
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
+
+    // A group verification is no evidence for the whole build.
+    expect(sourceChangedSinceVerify(r.status, r.root, null)).toBeNull();
+    r.write([startRow(true), r.verify({ step: "build-plan-verify-holistic", group: undefined })]);
+    expect(sourceChangedSinceVerify(r.status, r.root, null)).toBe(false);
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
+
+    // A saved header that says false never turns unknown into verified.
+    const saved = rowDir(orchestratorFile(), [startRow(true), countsRow({ gate: undefined })]);
+    expect(skipProblem(saved.read, saved.rel, { sourceChanged: null })).not.toBeNull();
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index c23bd7134..e2fce1ad8 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -19,7 +19,8 @@ import {
   type StatusEvent,
   type StatusRow,
 } from "../../ledgers/status.js";
-import { CommandError } from "../lib.js";
+import { CommandError, runGit } from "../lib.js";
+import { parsePlanBlocks } from "./plan-blocks.js";
 
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
 export const EXIT_NO_STATUS = 3;
@@ -407,7 +408,7 @@ export function itemProblem(text: string, loop: { options: string[] } | null): s
     const offersStop = loop.options.includes("Stop");
     const offersDecide = loop.options.includes("Decide");
     if ((own > 0 && offersStop) || (own === 0 && offersDecide))
-      return "the `decision-counts` row's loop question was built for a different question count; re-run Decision Pause step 2's `decisions counts` block with the pause's own count flags, since the last row wins and a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`, the `Source changed` header from `--source-changed`), then check again; a resume does not re-run it, so there this ends in the Failure Path";
+      return "the `decision-counts` row's loop question was built for a different question count; re-run Decision Pause step 2's `decisions counts` block with the pause's own count flags, since the last row wins and a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`), then check again; a resume does not re-run it, so there this ends in the Failure Path";
   }
   for (const part of text.split(ITEM_SPLIT).slice(1)) {
     const n = Number(/^\*\*Q(\d+) — /.exec(part)?.[1] ?? 0);
@@ -499,11 +500,16 @@ const ACCEPTED = /^Accept(?: \(assumed\))?(?:$|[ \t]+—)/;
 /**
  * The first fact that stops a settled pause from routing `continue`, or null when all five
  * hold: `From` is `verify` or `holistic`; every item is `Accept` or `Accept (assumed)`; the
- * loop question, when asked, is `Decide`; no `Gate: FAIL` header; and a `Source changed`
- * header that reads `false`. Headers count only in the header block, so a line inside an item
- * never stands in for one. A missing fact refuses; it is never guessed.
+ * loop question, when asked, is `Decide`; no `Gate: FAIL` header; and no source change since
+ * the verification. With `live`, `live.sourceChanged` is the repository's own reading
+ * (`sourceChangedSinceVerify`): `true` and `null` (unknown) refuse whatever the header says, and the
+ * header only has to be present. Without `live`, the header must read `false`. A missing fact refuses; it is never guessed.
  */
-export function skipProblem(source: DecisionSource, rel?: string): string | null {
+export function skipProblem(
+  source: DecisionSource,
+  rel?: string,
+  live?: { sourceChanged?: boolean | null },
+): string | null {
   const { read, rel: r, text } = sourceOf(source, rel);
   const { items, header, hasLoop } = foldDecision(read, r, undefined, text);
   const from = header.From;
@@ -521,10 +527,300 @@ export function skipProblem(source: DecisionSource, rel?: string): string | null
   if (/^FAIL\b/.test(header.Gate ?? "")) return "Gate: FAIL header: the gate is red";
   const changed = header["Source changed"];
   if (changed === undefined) return "no Source changed header";
-  if (changed !== "false") return `Source changed is "${changed}", not false`;
+  if (live === undefined)
+    return changed === "false" ? null : `Source changed is "${changed}", not false`;
+  if (live.sourceChanged === true) return "source changed since the verification (git diff)";
+  if (live.sourceChanged === null || live.sourceChanged === undefined)
+    return "the applicable verification commit is missing or unresolvable, so run the full verification again";
   return null;
 }
 
+/**
+ * Whether a verify or holistic pause is answered in full: `From` is `verify` or `holistic`, it
+ * holds at least one gap item (any item besides the loop question), the loop question reads
+ * `Decide`, no `Gate: FAIL` header, no item is rejected, and every gap is `Accept` (with or
+ * without words) or, on a verify pause, `Fix now`. A pause with no `Fix now` also needs a
+ * `Source changed` header of `false`. Answer rows of every workflow count.
+ */
+export function settledPause(read: ReadText, rel: string): boolean {
+  const { items, header, hasLoop } = foldDecision(read, rel);
+  const from = header.From;
+  if (from !== "verify" && from !== "holistic") return false;
+  const loop = loopItemOf(items, hasLoop);
+  const gaps = items.filter((i) => i !== loop);
+  if (gaps.length === 0) return false;
+  if (loop !== undefined && !/^Decide\b/.test(loop.decision ?? "")) return false;
+  if (/^FAIL\b/.test(header.Gate ?? "")) return false;
+  const fixNow = (i: DecisionItem) => from === "verify" && /^Fix now\b/.test(i.decision ?? "");
+  if (gaps.some((i) => i.rejected)) return false;
+  if (!gaps.every((i) => fixNow(i) || /^Accept\b/.test(i.decision ?? ""))) return false;
+  return gaps.some(fixNow) || header["Source changed"] === "false";
+}
+
+/** `settledPause`, the one rule `summary.ts`, `decisions` and `steps` share. */
+export const isPauseSettled = (read: ReadText, rel: string): boolean => settledPause(read, rel);
+
+/**
+ * `gateRerun` read from a pause as its last `decision-counts` row saw it: the rows after that row
+ * (answers) are dropped, so a settled `retry` pause still reports the gate re-run it answered.
+ */
+export function gateRerunAtCounts(
+  read: ReadText,
+  rel: string,
+): { gateRerun: boolean; rerunFrom: RerunFrom | null } {
+  const text = read(rel);
+  const statusRel = path.join(path.dirname(rel), "status.jsonl");
+  const rows = decisionRows(read, rel);
+  const lastCounts = rows.map((r) => r.type).lastIndexOf("decision-counts");
+  if (text === null) return { gateRerun: false, rerunFrom: null };
+  if (lastCounts < 0) {
+    // An old file is read as written: its pre-answer state is the text with every `Decision:` line gone.
+    const header = decisionHeader(text);
+    if (!isOldLayout(read, rel, header, rows)) return { gateRerun: false, rerunFrom: null };
+    return gateRerun(
+      { gate: header.Gate ?? null, status: "OPEN", from: header.From ?? "" },
+      text.replace(/^Decision:.*\r?\n/gm, ""),
+    );
+  }
+  const kept = new Set(rows.slice(0, lastCounts + 1));
+  const status = statusRowsBeside(read, rel)
+    .filter((r) => !rows.includes(r) || kept.has(r))
+    .map((r) => JSON.stringify(r))
+    .join("\n");
+  const atCounts: ReadText = (p) => (p === rel ? text : p === statusRel ? status : read(p));
+  const header = decisionFileHeader(atCounts, rel);
+  return gateRerun(
+    { gate: header.Gate ?? null, status: pauseStatus(atCounts, rel), from: header.From ?? "" },
+    atCounts,
+    rel,
+  );
+}
+
+/** The pause's own status, read from its folded items (an old file's written `Status:` line is not trusted). */
+export function foldedStatus(read: ReadText, rel: string): "OPEN" | "ASSUMED" | "DECIDED" {
+  return statusOf(decisionItems(read, rel), undecidedBesidesLoop(read, rel).hasLoop);
+}
+
+/**
+ * The first fact that stops a pause from routing: a file `pauseProblem` refuses, a question with no
+ * lettered options (an old file passes `pauseProblem` as written), or a question left open.
+ */
+export function routeProblem(read: ReadText, rel: string): string | null {
+  if (read(rel) === null) return `${path.basename(rel)} does not exist`;
+  const refused = pauseProblem(read, rel);
+  if (refused !== null) return refused;
+  const items = decisionItems(read, rel);
+  const bare = items.find((i) => i.options.length === 0);
+  if (bare !== undefined) return `Q${bare.n} has no lettered options`;
+  if (items.length === 0) return "the file holds no question";
+  const status = foldedStatus(read, rel);
+  return status === "OPEN" ? "the pause still has unanswered questions" : null;
+}
+
+/** Paths a code change is judged on: everything but plan logs and ledgers. */
+export const SOURCE_PATHS = [
+  ".",
+  ":(exclude)docs/plans",
+  ":(exclude)docs/*.jsonl",
+  ":(exclude).bkit/*.jsonl",
+];
+
+/** The checkout a status.jsonl under `docs/plans/` belongs to; `cwd` when it is elsewhere. */
+export function checkoutOf(file: string, cwd: string): string {
+  const abs = path.resolve(cwd, file);
+  const at = abs.lastIndexOf(`${path.sep}docs${path.sep}plans${path.sep}`);
+  return at < 0 ? cwd : abs.slice(0, at);
+}
+
+/**
+ * Whether source changed since the applicable verification: the last `DONE` `build-plan-verify`
+ * row of `group` (`build-plan-verify-holistic` when `group` is null) names a commit, and git shows
+ * a tracked change or an untracked, non-ignored file against it. Null when the row, its
+ * `parentSha` or the commit is missing: the verification has to run again.
+ */
+export function sourceChangedSinceVerify(
+  statusFile: string,
+  cwd: string,
+  group: number | null,
+): boolean | null {
+  if (!fs.existsSync(statusFile)) return null;
+  const parsed = parseStatusLines(fs.readFileSync(statusFile, "utf-8"), statusFile);
+  if ("line" in parsed) return null;
+  const step = group === null ? "build-plan-verify-holistic" : "build-plan-verify";
+  const row = parsed.rows
+    .filter(
+      (r) =>
+        r.type === "step-done" &&
+        r.workflow === "build" &&
+        r.step === step &&
+        r.status === "DONE" &&
+        (group === null || r.group === group),
+    )
+    .at(-1);
+  const sha = row?.parentSha;
+  if (typeof sha !== "string" || !/^[0-9a-f]{7,64}$/i.test(sha)) return null;
+  const top = checkoutOf(statusFile, cwd);
+  if (!runGit(top, ["cat-file", "-e", `${sha}^{commit}`]).ok) return null;
+  // The run's own log folder is never source, wherever it sits.
+  const logDir = path.relative(fs.realpathSync(top), fs.realpathSync(path.dirname(statusFile)));
+  const paths = [...SOURCE_PATHS, ...(logDir === "" ? [] : [`:(exclude)${logDir}`])];
+  const diff = runGit(top, ["diff", "--quiet", sha, "--", ...paths]);
+  if (!diff.ok) return diff.stderr === "" ? true : null;
+  const untracked = runGit(top, ["ls-files", "--others", "--exclude-standard", "--", ...paths]);
+  if (!untracked.ok) return null;
+  return untracked.stdout !== "";
+}
+
+/**
+ * Whether source changed since the verification a verify or holistic pause judged, read from git
+ * and the `status.jsonl` beside `decision`; null when the pause is neither or no applicable
+ * verification commit resolves.
+ */
+export function pauseSourceChanged(decision: string, cwd: string): boolean | null {
+  if (!fs.existsSync(decision)) return null;
+  const header = decisionHeader(fs.readFileSync(decision, "utf-8"));
+  const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+  const statusFile = path.join(path.dirname(decision), "status.jsonl");
+  if (header.From === "holistic") return sourceChangedSinceVerify(statusFile, cwd, null);
+  if (header.From !== "verify" || group === null) return null;
+  return sourceChangedSinceVerify(statusFile, cwd, group);
+}
+
+/** The unticked tasks of the plan whose `**Round:**` meta names `round`: the build challenge's open tasks. */
+export function openChallengeTasks(text: string, round: number): number[] {
+  return parsePlanBlocks(text)
+    .tasks.filter((t) => {
+      if (t.done) return false;
+      const m = /\*\*Round:\*\*\s*([0-9][0-9,\s]*)/.exec(t.text);
+      return m !== null && m[1]!.split(",").some((r) => Number(r.trim()) === round);
+    })
+    .map((t) => t.task);
+}
+
+const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
+
+/** The `build-takeover` rows' task numbers and the `build-tests-red` entry keys of a status file. */
+function takeoverState(statusPath: string): { named: Set<number>; reds: Set<string> } {
+  const named = new Set<number>();
+  const reds = new Set<string>();
+  if (!fs.existsSync(statusPath)) return { named, reds };
+  const parsed = parseStatusLines(fs.readFileSync(statusPath, "utf-8"), statusPath);
+  if ("line" in parsed) return { named, reds };
+  for (const r of parsed.rows) {
+    if (r.type !== "step-done" || r.workflow !== "build") continue;
+    if (r.step === "build-takeover" && typeof r.task === "number") named.add(r.task);
+    if (r.step === "build-tests-red" && typeof r.group === "number" && Array.isArray(r.tests))
+      for (const t of r.tests as Array<{ task: number; test: string; testName: string }>)
+        reds.add(JSON.stringify([t.task, t.test, t.testName]));
+  }
+  return { named, reds };
+}
+
+/**
+ * All takeover groups whose tests half has not run: the plan's unticked tasks a `build-takeover`
+ * row names, in ascending group order, holding a planned test with no `build-tests-red` entry.
+ */
+export function pendingTakeoverGroups(
+  text: string,
+  statusPath: string,
+): Array<{ group: number; tasks: number[] }> {
+  const { named, reds } = takeoverState(statusPath);
+  const open = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
+  const out: Array<{ group: number; tasks: number[] }> = [];
+  for (const group of [...new Set(open.map((t) => t.group))].sort((a, b) => a - b)) {
+    const mine = open.filter((t) => t.group === group);
+    const unrecorded = mine.some((t) => {
+      const tf = t.testFirst;
+      return (
+        tf !== undefined &&
+        tf.malformed.length === 0 &&
+        tf.tests.some((x) => !reds.has(JSON.stringify([t.task, x.test, x.name])))
+      );
+    });
+    if (unrecorded) out.push({ group, tasks: mine.map((t) => t.task) });
+  }
+  return out;
+}
+
+/** The earliest takeover group with unrecorded red tests, else null. */
+export const pendingTakeoverGroup = (
+  text: string,
+  statusPath: string,
+): { group: number; tasks: number[] } | null => pendingTakeoverGroups(text, statusPath)[0] ?? null;
+
+/**
+ * The plan beside a run's status file: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` →
+ * `docs/plans/{YYYYMM}/{FID}-plan.md`.
+ */
+export function runPlanPath(statusFile: string): string {
+  const logs = path.dirname(statusFile);
+  return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
+}
+
+/**
+ * The text of a run's plan: the plan beside its logs (`runPlanPath`), else `plan.md` one folder
+ * above a log folder kept outside `docs/plans`; null when neither exists.
+ */
+export function readRunPlan(statusFile: string): { file: string; text: string } | null {
+  const flat = path.join(path.dirname(path.dirname(statusFile)), "plan.md");
+  for (const file of [runPlanPath(statusFile), flat])
+    if (fs.existsSync(file)) return { file, text: fs.readFileSync(file, "utf-8") };
+  return null;
+}
+
+/** Whether any takeover task a `build-takeover` row names is still unticked. */
+export function hasOpenTakeover(text: string, statusPath: string): boolean {
+  const { named } = takeoverState(statusPath);
+  return parsePlanBlocks(text).tasks.some((t) => !t.done && named.has(t.task));
+}
+
+/** The task numbers of the items answered `Accept`, each named at the start of its title (`Task {N}`). */
+export function acceptedTaskNumbers(read: ReadText, rel: string): number[] {
+  return decisionItems(read, rel)
+    .filter((it) => it.decision !== null && /^Accept\b/.test(it.decision))
+    .map((it) => /^task\s+(\d+)\b/i.exec(it.title.trim()))
+    .filter((m): m is RegExpExecArray => m !== null)
+    .map((m) => Number(m[1]));
+}
+
+/**
+ * Ticks, once, the tasks a settled verify (its own `group`) or holistic pause accepted: each item
+ * answered `Accept` whose title starts `Task {N}` and whose task is in scope. Returns the numbers
+ * ticked, none for a pause with `Gate: FAIL`, another group or a `From` besides verify or holistic.
+ */
+export function tickDecisionTasks(
+  planFile: string,
+  read: ReadText,
+  rel: string,
+  group?: number,
+): number[] {
+  const header = decisionFileHeader(read, rel);
+  const from = header.From;
+  if ((from !== "verify" && from !== "holistic") || /^FAIL\b/.test(header.Gate ?? "")) return [];
+  if (from === "verify" && (group === undefined || header.Group !== String(group))) return [];
+  const text = fs.readFileSync(planFile, "utf-8");
+  const tasks = parsePlanBlocks(text).tasks.filter((t) => group === undefined || t.group === group);
+  const accepted = acceptedTaskNumbers(read, rel);
+  const lines = text.split(/\r?\n/);
+  const ticked: number[] = [];
+  for (const n of accepted) {
+    const task = tasks.find((t) => t.task === n);
+    if (task === undefined || ticked.includes(n)) continue;
+    for (let i = task.line - 1; i < task.end; i++) {
+      const box = TASK_BOX.exec(lines[i]!);
+      if (box === null || Number(box[3]) !== n) continue;
+      if (box[2] === " ") {
+        lines[i] = lines[i]!.replace(/^(\s*)- \[ \] /, "$1- [x] ");
+        ticked.push(n);
+      }
+      break;
+    }
+  }
+  if (ticked.length > 0)
+    fs.writeFileSync(planFile, lines.join(text.includes("\r\n") ? "\r\n" : "\n"));
+  return ticked;
+}
+
 /** An OPEN Decision Pause file of the current run, as `workflows start` prints it. */
 export interface OpenDecision {
   file: string;
@@ -561,6 +857,62 @@ export function unwrittenPause(read: ReadText, rel: string): boolean {
   return pauseProblem(read, rel) !== null || items.length === 0;
 }
 
+/**
+ * Whether a verify or holistic pause's finding snapshot is replaced: a later `DONE` verification
+ * of the same group (the whole build, for a holistic pause) than the pause's creation, which is its
+ * first `decision-counts` row, else its file's last write. Another group's result never replaces it.
+ */
+function supersededPause(
+  read: ReadText,
+  rel: string,
+  abs: string,
+  header: Record<string, string>,
+): boolean {
+  const from = header.From;
+  if (from !== "verify" && from !== "holistic") return false;
+  if (from === "verify" && !/^[0-9]+$/.test(header.Group ?? "")) return false;
+  const counts = decisionRows(read, rel).find((r) => r.type === "decision-counts");
+  const made = counts === undefined ? fs.statSync(abs).mtimeMs : Date.parse(String(counts.at));
+  if (!Number.isFinite(made)) return false;
+  const step = from === "verify" ? "build-plan-verify" : "build-plan-verify-holistic";
+  return statusRowsBeside(read, rel).some(
+    (r) =>
+      r.type === "step-done" &&
+      r.workflow === "build" &&
+      r.step === step &&
+      r.status === "DONE" &&
+      (from === "holistic" || String(r.group) === header.Group) &&
+      Date.parse(String(r.at)) > made,
+  );
+}
+
+/**
+ * The highest decision number among the run's pause files a later verification replaced
+ * (`supersededPause`), 0 when none: a new pause takes the number after it and never overwrites it.
+ */
+export function supersededDecisionNumber(
+  logDir: string,
+  tree: string,
+  workflow: string,
+  run: number,
+): number {
+  if (!fs.existsSync(logDir)) return 0;
+  const name = new RegExp(`^${workflow}-decision-${run}-([0-9]+)\\.md$`);
+  let highest = 0;
+  for (const f of fs.readdirSync(logDir)) {
+    const m = name.exec(f);
+    if (m === null) continue;
+    const rel = path.relative(tree, path.join(logDir, f));
+    const read: ReadText = (r) => {
+      const abs = path.join(tree, r);
+      return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+    };
+    if (supersededPause(read, rel, path.join(logDir, f), decisionHeader(read(rel) ?? "")))
+      highest = Math.max(highest, Number(m[1]));
+  }
+  return highest;
+}
+
 /**
  * The highest-numbered `{workflow}-decision-{run}-{N}.md` in `logDir` whose header holds
  * `Status: OPEN`, or a `DECIDED` / `ASSUMED` file that none of the run's `{workflow}-decision`
@@ -596,6 +948,7 @@ export function openDecision(
     const status = pauseStatus(read, rel);
     const unfinished = (status === "DECIDED" || status === "ASSUMED") && !finished.includes(rel);
     if ((status !== "OPEN" && !unfinished) || unwrittenPause(read, rel)) continue;
+    if (workflow === "build" && supersededPause(read, rel, path.join(logDir, f), header)) continue;
     const counted = decisionRows(read, rel).some((r) => r.type === "decision-counts");
     const questions = pauseProblem(read, rel) === null ? items.length : 0;
     const num = (key: string) => {
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index 149ed6e2c..d2a32fb6c 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -1079,3 +1079,187 @@ describe("a takeover of an earlier task's planned test", () => {
     expect(exceptionGreen.json.unproven).toEqual([]);
   });
 });
+
+describe("missing verification evidence recovery over the real CLI", () => {
+  const GONE = "0".repeat(40);
+  const DECISION = "logs/build-decision-1-1.md";
+  /** An open mixed pause saved with a header that says nothing changed: Q1 answered, Q2 not. */
+  const MIXED = (from: string) =>
+    [
+      "Status: OPEN",
+      `From: ${from}`,
+      "Group: 1",
+      "Source changed: false",
+      "",
+      "**Q1 — Task 1 gap:** accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — minor",
+      "Decision: Accept — minor",
+      "",
+      "**Q2 — Task 2 gap:** accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — minor",
+      "",
+    ].join("\n");
+  /** The local verification fixture: it writes its entry marker first, then the report. */
+  const VERIFY_FIXTURE = [
+    'import fs from "node:fs";',
+    "const [scope, group, outcome, n] = process.argv.slice(2);",
+    "fs.writeFileSync(`logs/verify-entered-${scope}-${group}.marker`, `${scope} ${group}\\n`);",
+    'const pass = outcome === "PASS";',
+    "fs.writeFileSync(`logs/verify-${n}.md`, [",
+    "  `Verdict: ${outcome}`,",
+    "  `Failures: ${pass ? 0 : 1}`,",
+    '  `Fixable: ${pass ? "false" : "true"}`, "Tasks: none", "Loosened: none", "",',
+    '  "<!-- verdict:end -->", "", "# Verify", "", "## Scope", "", `Group ${group}`, "",',
+    '  "## Groups Verified", "", "None", "", "## Integration Gaps", "", "None", "",',
+    '  "## Previously Attempted", "", "None", "", "## Notes", "", "Checked.", "",',
+    '  "## Identified Gaps Log", "", ...(pass ? ["None"] : ["- Gap one at `a.ts:1` — Fixable: true"]), "",',
+    '].join("\\n"));',
+    "",
+  ].join("\n");
+
+  /** Seeds a run whose `step` row names a commit that no longer exists, plus the saved mixed pause. */
+  const seed = (step: string, from: string, extra: object[] = []) => {
+    write("verify-fixture.mjs", VERIFY_FIXTURE);
+    write(DECISION, MIXED(from));
+    const rows = [
+      { type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step,
+        status: "DONE",
+        at: "2026-11-01T00:10:00Z",
+        parentSha: GONE,
+        attempt: 1,
+        verdict: "PASS",
+        failures: 0,
+        artifacts: [],
+        ...(step === "build-plan-verify" ? { group: 1 } : {}),
+      },
+      ...extra,
+    ];
+    write(STATUS, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+    git("add", "-A");
+    git("commit", "-q", "-m", `seed ${step}`);
+  };
+  const resume = () => bkit("status", "resume", "--workflow=build", `--file=${STATUS}`);
+  const read = (rel: string) => fs.readFileSync(path.join(cwd, rel), "utf-8");
+
+  it(
+    "real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer",
+    () => {
+      for (const outcome of ["PASS", "FAIL"] as const) {
+        // Group scope: the saved pause is not asked; full group verification comes first.
+        fs.rmSync(path.join(cwd, "logs/verify-entered-group-1.marker"), { force: true });
+        seed("build-plan-verify", "verify");
+        const decisionBefore = read(DECISION);
+        const planBefore = read("plan.md");
+        const recovery = resume();
+        expect(recovery.status, recovery.stderr).toBe(0);
+        expect(recovery.json).toMatchObject({
+          step: "build-plan-verify",
+          number: 8,
+          verificationRecovery: { scope: "group", group: 1 },
+        });
+        expect(String(recovery.json.verificationRecovery.file)).toContain("build-decision-1-1.md");
+        // Recovery asks nothing, answers nothing and writes nothing.
+        expect(read(DECISION)).toBe(decisionBefore);
+        expect(resume().json.verificationRecovery).toMatchObject({ scope: "group", group: 1 });
+
+        // Run the verification for real: the entry marker proves it ran before any result exists.
+        expect(fs.existsSync(path.join(cwd, "logs/verify-entered-group-1.marker"))).toBe(false);
+        const ran = spawnSync("node", ["verify-fixture.mjs", "group", "1", outcome, "2"], {
+          cwd,
+          env,
+          encoding: "utf-8",
+        });
+        expect(ran.status, ran.stderr).toBe(0);
+        expect(read("logs/verify-entered-group-1.marker")).toBe("group 1\n");
+        expect(read(STATUS)).not.toContain('"attempt":2');
+
+        // Only now is the fresh result recorded.
+        const finished = bkit(
+          "steps",
+          "finish",
+          `--file=${STATUS}`,
+          "--workflow=build",
+          "--step=build-plan-verify",
+          "--group=1",
+          "--attempt=2",
+          "--agent=bkit-build-plan-verify",
+          "--artifact=logs/verify-2.md",
+          "--commit=none",
+        );
+        expect(finished.status, finished.stderr).toBe(0);
+        expect(finished.json).toMatchObject({ verdict: outcome, attempt: 2 });
+
+        // After a restart (a new process), the fresh result decides: no recovery, the stale
+        // questions are not asked, no tick or grant happened, and the old answers are intact.
+        const after = resume();
+        expect(after.status, after.stderr).toBe(0);
+        expect(after.json.verificationRecovery).toBeFalsy();
+        expect(after.json.questions).toBeNull();
+        expect(read(DECISION)).toBe(decisionBefore);
+        expect(read("plan.md")).toBe(planBefore);
+        expect(read(STATUS)).not.toContain("allowance-granted");
+        git("add", "-A");
+        git("commit", "-q", "-m", `fresh ${outcome}`);
+      }
+
+      // Whole-build scope with an unfinished takeover task: its code is built first.
+      seed("build-plan-verify-holistic", "holistic", [
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-takeover",
+          status: "DONE",
+          at: "2026-11-01T00:11:00Z",
+          parentSha: GONE,
+          artifacts: [],
+          task: 2,
+          from: 1,
+          test: SECOND.file,
+          name: SECOND.name,
+          reason: "prior change",
+        },
+      ]);
+      expect(resume().json).toMatchObject({
+        step: "build-plan-tasks",
+        number: 7,
+        verificationRecovery: { scope: "build" },
+      });
+      // The takeover task ticked: whole-build verification is the target.
+      write("plan.md", read("plan.md").replace("- [ ] **TASK 2:**", "- [x] **TASK 2:**"));
+      expect(resume().json).toMatchObject({
+        step: "build-plan-verify-holistic",
+        number: 10,
+        verificationRecovery: { scope: "build" },
+      });
+      const ranBuild = spawnSync("node", ["verify-fixture.mjs", "build", "0", "PASS", "3"], {
+        cwd,
+        env,
+        encoding: "utf-8",
+      });
+      expect(ranBuild.status, ranBuild.stderr).toBe(0);
+      expect(fs.existsSync(path.join(cwd, "logs/verify-entered-build-0.marker"))).toBe(true);
+      const wholeFinished = bkit(
+        "steps",
+        "finish",
+        `--file=${STATUS}`,
+        "--workflow=build",
+        "--step=build-plan-verify-holistic",
+        "--attempt=2",
+        "--agent=bkit-build-plan-verify",
+        "--artifact=logs/verify-3.md",
+        "--commit=none",
+      );
+      expect(wholeFinished.status, wholeFinished.stderr).toBe(0);
+      expect(resume().json.verificationRecovery).toBeFalsy();
+    },
+    BUDGET.testTimeout * 4,
+  );
+});
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 35af425d9..a31321252 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -2072,3 +2072,292 @@ describe("bkit status invocation", () => {
     });
   });
 });
+
+describe("bkit status resume with an unticked takeover task", () => {
+  const TEST = "src/a.test.ts";
+  const takeoverPlan = (ticked: boolean) =>
+    [
+      "# Plan",
+      "",
+      "## The work",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### GROUP 1: Group 1 title",
+      "",
+      "<!-- bkit:task 1 start -->",
+      "- [x] **TASK 1:** Task 1 title.",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`adds a row\` fails on the stub`,
+      "<!-- bkit:task 1 end -->",
+      "",
+      "<!-- bkit:group 1 end -->",
+      "",
+      "<!-- bkit:group 2 start -->",
+      "### GROUP 2: Planned tests the build took over",
+      "",
+      "<!-- bkit:task 2 start -->",
+      `- [${ticked ? "x" : " "}] **TASK 2:** Take over \`adds a row\` from TASK 1`,
+      "  - **DEPENDS ON:** 1",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`adds a row\` fails until TASK 1's code exists: prior change`,
+      "<!-- bkit:task 2 end -->",
+      "",
+      "<!-- bkit:group 2 end -->",
+      "",
+    ].join("\n");
+  const takeoverRow = {
+    type: "step-done",
+    workflow: "build",
+    step: "build-takeover",
+    status: "DONE",
+    at: "2026-11-01T00:11:00Z",
+    parentSha: SHA,
+    artifacts: [],
+    task: 2,
+    from: 1,
+    test: TEST,
+    name: "adds a row",
+    reason: "prior change",
+  };
+  const redRow = {
+    type: "step-done",
+    workflow: "build",
+    step: "build-tests-red",
+    status: "DONE",
+    at: "2026-11-01T00:12:00Z",
+    parentSha: SHA,
+    artifacts: [],
+    group: 2,
+    tests: [{ task: 2, test: TEST, testName: "adds a row", state: "red", blob: null }],
+  };
+  /** A red holistic pause: the loop question the only one undecided. */
+  const holisticPause = [
+    "Status: OPEN",
+    "From: holistic",
+    "Group: 1",
+    "Gate: FAIL",
+    "",
+    "build holistic: attempt 3 of 3",
+    "",
+    "## Progress",
+    "",
+    "**Q1 — Holistic loop:** another fix round?",
+    "A) Try again — another fix round runs",
+    "B) Stop — the run ends here",
+    "Recommended: A) Try again — the last round made progress",
+    "",
+  ].join("\n");
+
+  /** A checkout laid out as a feature's logs: status rows, the run plan beside them, and `pause` when given. */
+  function feature(o: { rows: object[]; ticked?: boolean; pause?: string }) {
+    const root = tmp();
+    const logs = path.join(root, "docs/plans/202612/logs/9-x");
+    fs.mkdirSync(logs, { recursive: true });
+    const status = path.join(logs, "status.jsonl");
+    fs.writeFileSync(status, o.rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+    fs.writeFileSync(
+      path.join(root, "docs/plans/202612/9-x-plan.md"),
+      takeoverPlan(o.ticked === true),
+    );
+    if (o.pause !== undefined) fs.writeFileSync(path.join(logs, "build-decision-1-1.md"), o.pause);
+    return { root, status };
+  }
+  const resume = (f: { root: string; status: string }) =>
+    run(["status", "resume", "--workflow=build", `--file=${f.status}`], f.root);
+  const holisticRows = [
+    started("build", "2026-11-01T00:00:00Z"),
+    done("build", "build-plan-verify-holistic", "2026-11-01T00:10:00Z", { verdict: "FAIL" }),
+    takeoverRow,
+  ];
+
+  it("status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red", async () => {
+    const plain = await resume(feature({ rows: holisticRows, pause: holisticPause }));
+    expect(plain.code).toBe(0);
+    expect(plain.json).toMatchObject({
+      gateRerun: true,
+      rerunFrom: "holistic",
+      step: "build-plan-tasks",
+      number: 7,
+      title: "Plan Execute",
+    });
+    const recorded = await resume(
+      feature({ rows: [...holisticRows, redRow], pause: holisticPause }),
+    );
+    expect(recorded.json).toMatchObject({
+      gateRerun: true,
+      rerunFrom: "holistic",
+      step: "build-plan-tasks",
+      number: 7,
+    });
+    // Every takeover task ticked: the holistic gate re-runs at Step 10 as before.
+    const built = await resume(
+      feature({ rows: [...holisticRows, redRow], ticked: true, pause: holisticPause }),
+    );
+    expect(built.json).toMatchObject({ gateRerun: true, rerunFrom: "holistic", number: 10 });
+  });
+
+  it("status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked", async () => {
+    const decided = (route: string, extra: object[] = []) => [
+      ...holisticRows,
+      ...extra,
+      done("build", "build-decision", "2026-11-01T00:20:00Z", { route }),
+    ];
+    for (const route of ["continue", "holistic"]) {
+      const r = await resume(feature({ rows: decided(route) }));
+      expect(r.code, route).toBe(0);
+      expect(r.json, route).toMatchObject({
+        step: "build-plan-tasks",
+        number: 7,
+        title: "Plan Execute",
+      });
+      const afterRed = await resume(feature({ rows: decided(route, [redRow]) }));
+      expect(afterRed.json, route).toMatchObject({ step: "build-plan-tasks", number: 7 });
+    }
+    // With every takeover task ticked the recorded routes stand.
+    const cont = await resume(feature({ rows: decided("continue", [redRow]), ticked: true }));
+    expect(cont.json).toMatchObject({ step: "build-challenge", number: 11 });
+    const hol = await resume(feature({ rows: decided("holistic", [redRow]), ticked: true }));
+    expect(hol.json).toMatchObject({ step: "build-plan-verify-holistic", number: 10 });
+  });
+
+  /** `feature`, in a git checkout whose HEAD is the commit a verify row can name. */
+  function recoverable(o: {
+    rows: (sha: string) => object[];
+    pause?: string;
+    ticked?: boolean;
+    resolvable: boolean;
+  }) {
+    const root = tmp();
+    const git = (...args: string[]) =>
+      spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+        cwd: root,
+        encoding: "utf-8",
+      }).stdout.trim();
+    git("init", "-q", "-b", "dev");
+    fs.writeFileSync(path.join(root, "a.ts"), "export const a = 1;\n");
+    git("add", "-A");
+    git("commit", "-q", "-m", "base");
+    const sha = o.resolvable ? git("rev-parse", "HEAD") : "0".repeat(40);
+    const logs = path.join(root, "docs/plans/202612/logs/9-x");
+    fs.mkdirSync(logs, { recursive: true });
+    const status = path.join(logs, "status.jsonl");
+    fs.writeFileSync(
+      status,
+      o
+        .rows(sha)
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+    fs.writeFileSync(
+      path.join(root, "docs/plans/202612/9-x-plan.md"),
+      takeoverPlan(o.ticked === true),
+    );
+    if (o.pause !== undefined) fs.writeFileSync(path.join(logs, "build-decision-1-1.md"), o.pause);
+    return { root, status };
+  }
+  const verifyRow = (sha: string, step: string, extra: Record<string, unknown> = {}) =>
+    done("build", step, "2026-11-01T00:10:00Z", { verdict: "FAIL", parentSha: sha, ...extra });
+  /** An open pause with one answered item and one unanswered one: a mixed pause. */
+  const mixedPause = (from: string) =>
+    [
+      "Status: OPEN",
+      `From: ${from}`,
+      "Group: 1",
+      "Source changed: false",
+      "",
+      "**Q1 — Task 1 gap:** accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — minor",
+      "Decision: Accept — minor",
+      "",
+      "**Q2 — Task 3 gap:** accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — minor",
+      "",
+    ].join("\n");
+
+  it("status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers", async () => {
+    // An open mixed pause whose group verification commit cannot be resolved: the signal comes
+    // before the unanswered question, names the group, and leaves the questions as they are.
+    const mixed = recoverable({
+      resolvable: false,
+      rows: (sha) => [
+        started("build", "2026-11-01T00:00:00Z"),
+        verifyRow(sha, "build-plan-verify", { group: 1 }),
+      ],
+      pause: mixedPause("verify"),
+    });
+    const decisionBefore = fs.readFileSync(
+      path.join(path.dirname(mixed.status), "build-decision-1-1.md"),
+      "utf-8",
+    );
+    const open = await resume(mixed);
+    expect(open.code).toBe(0);
+    expect(open.json).toMatchObject({
+      step: "build-plan-verify",
+      number: 8,
+      verificationRecovery: { scope: "group", group: 1 },
+    });
+    expect(String(open.json.verificationRecovery.file)).toMatch(/build-decision-1-1\.md$/);
+    expect(
+      fs.readFileSync(path.join(path.dirname(mixed.status), "build-decision-1-1.md"), "utf-8"),
+    ).toBe(decisionBefore);
+
+    // The same pause with a resolvable commit asks its question as before: no recovery signal.
+    const known = recoverable({
+      resolvable: true,
+      rows: (sha) => [
+        started("build", "2026-11-01T00:00:00Z"),
+        verifyRow(sha, "build-plan-verify", { group: 1 }),
+      ],
+      pause: mixedPause("verify"),
+    });
+    expect((await resume(known)).json.verificationRecovery).toBeFalsy();
+
+    // A recorded settled decision: continue does not skip the verification whose commit is gone.
+    const recorded = (route: string, step: string, group?: object) =>
+      recoverable({
+        resolvable: false,
+        rows: (sha) => [
+          started("build", "2026-11-01T00:00:00Z"),
+          verifyRow(sha, step, group),
+          done("build", "build-decision", "2026-11-01T00:20:00Z", { route, parentSha: sha }),
+        ],
+      });
+    const group = await resume(recorded("continue", "build-plan-verify", { group: 1 }));
+    expect(group.json).toMatchObject({
+      step: "build-plan-verify",
+      number: 8,
+      verificationRecovery: { scope: "group", group: 1 },
+    });
+    const whole = await resume(recorded("continue", "build-plan-verify-holistic"));
+    expect(whole.json).toMatchObject({
+      step: "build-plan-verify-holistic",
+      number: 10,
+      verificationRecovery: { scope: "build" },
+    });
+
+    // Unfinished takeover code is built first; verification follows it.
+    const takeover = recoverable({
+      resolvable: false,
+      rows: (sha) => [
+        started("build", "2026-11-01T00:00:00Z"),
+        verifyRow(sha, "build-plan-verify-holistic"),
+        { ...takeoverRow, parentSha: sha },
+        done("build", "build-decision", "2026-11-01T00:20:00Z", {
+          route: "continue",
+          parentSha: sha,
+        }),
+      ],
+    });
+    expect((await resume(takeover)).json).toMatchObject({
+      step: "build-plan-tasks",
+      number: 7,
+      verificationRecovery: { scope: "build" },
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index a77388267..5694de9fd 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -44,8 +44,15 @@ import {
   type RunContext,
 } from "../lib.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
-import { gateRerun, openDecision } from "./open-decision.js";
-import { WORKFLOW_STEPS, isResumable, resumePoint } from "./step-table.js";
+import {
+  gateRerun,
+  hasOpenTakeover,
+  type OpenDecision,
+  openDecision,
+  readRunPlan,
+  sourceChangedSinceVerify,
+} from "./open-decision.js";
+import { WORKFLOW_STEPS, isResumable, resumePoint, type ResumePoint } from "./step-table.js";
 
 // ---------------------------------------------------------------------------
 // Shared with counters / steps
@@ -420,6 +427,59 @@ function oneOf(v: string, allowed: string[], flag: string): string {
 // Command
 // ---------------------------------------------------------------------------
 
+/** The decision rows' prior verification step names, by scope. */
+const HOLISTIC_STEPS = new Set([
+  "build-plan-verify-holistic",
+  "build-holistic-gate",
+  "build-plan-gaps-remediate-holistic",
+]);
+
+/**
+ * Whether the verification an open or just-recorded pause relied on has no commit to compare with:
+ * the full group or whole-build verification has to run again. Null when the verification commit
+ * resolves or no pause relies on one. `target` is the verify step that runs again.
+ */
+function verificationRecovery(
+  runs: WorkflowRun[],
+  point: ResumePoint,
+  open: OpenDecision | null,
+  file: string,
+  root: string,
+): { file: string | null; scope: "group" | "build"; group: number | null; target: string } | null {
+  let scope: "group" | "build" | null = null;
+  let group: number | null = null;
+  let pauseFile: string | null = null;
+  if (open !== null && (open.from === "verify" || open.from === "holistic")) {
+    scope = open.from === "verify" ? "group" : "build";
+    group = open.from === "verify" ? open.group : null;
+    pauseFile = open.file;
+  } else if (open === null && point.after === "build-decision") {
+    const steps = lastRun(runs, "build")?.steps ?? [];
+    const decision = steps.filter((s) => s.step === "build-decision" && s.status === "DONE").at(-1);
+    if ((decision as { route?: unknown } | undefined)?.route !== "continue") return null;
+    const known = new Set(WORKFLOW_STEPS.build.map((s) => s.step));
+    const prior = steps
+      .slice(0, steps.lastIndexOf(decision!))
+      .filter((s) => s.status === "DONE" && s.step !== "build-decision" && known.has(s.step))
+      .at(-1);
+    if (prior === undefined) return null;
+    scope = HOLISTIC_STEPS.has(prior.step) ? "build" : "group";
+    group = scope === "group" ? ((prior.group as number | undefined) ?? point.group) : null;
+  }
+  if (scope === null || (scope === "group" && group === null)) return null;
+  // Only a log inside a git checkout names commits that can be compared.
+  const inside = (p: string) => fs.realpathSync(p);
+  if (!inside(path.dirname(file)).startsWith(inside(root) + path.sep)) return null;
+  if (git(root, ["rev-parse", "--git-dir"]) === null) return null;
+  if (sourceChangedSinceVerify(file, root, group) !== null) return null;
+  return {
+    file: pauseFile,
+    scope,
+    group,
+    target: scope === "group" ? "build-plan-verify" : "build-plan-verify-holistic",
+  };
+}
+
 export const statusCommand: CommandSpec = {
   noun: "status",
   summary: "Read and annotate a workflow's status.jsonl.",
@@ -831,6 +891,8 @@ export const statusCommand: CommandSpec = {
           "build: the round Step 11's challenge runs as (1 up to bkit.workflows.build.challenge.maxAttempts), from the build-challenge rows' round field; null for other workflows",
         challengeDone:
           "build: true once the last allowed challenge round has merged, so Step 11 goes on to Step 12; null for other workflows",
+        verificationRecovery:
+          "build: {file, scope: group|build, group} when the open pause, or the recorded continue the run resumes after, relied on a verification whose commit is missing or unresolvable (step and number then name the full verification, or Step 7 while a takeover task is unticked); null otherwise",
         gateRerun:
           "true when the active run's open decision file (as `workflows start` prints it in openDecision) has a Gate: FAIL header, Status: OPEN, From verify, holistic or tests, and the loop question as its only undecided question: re-run that gate instead of asking again; else false",
         rerunFrom:
@@ -861,8 +923,10 @@ export const statusCommand: CommandSpec = {
         const root = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const challengeMax = readBkitConfig(root).asks["build.challenge"].max;
         const runs = fs.existsSync(file) ? readRuns(file) : [];
-        const point = resumePoint(runs, workflow, challengeMax);
-        const current = point.active ? lastRun(runs, workflow) : undefined;
+        const plan = workflow === "build" ? readRunPlan(file) : null;
+        const openTakeover = plan !== null && hasOpenTakeover(plan.text, file);
+        const resumed = resumePoint(runs, workflow, challengeMax, openTakeover);
+        const current = resumed.active ? lastRun(runs, workflow) : undefined;
         const open =
           current === undefined
             ? null
@@ -875,19 +939,40 @@ export const statusCommand: CommandSpec = {
                   .filter((s) => s.step === `${workflow}-decision`)
                   .flatMap((s) => s.artifacts),
               );
+        const rerun = gateRerun(
+          open,
+          open === null
+            ? ""
+            : (rel) => {
+                const abs = path.resolve(root, rel);
+                return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+              },
+          open?.file,
+        );
+        const buildStep = (step: string) => WORKFLOW_STEPS.build.find((s) => s.step === step)!;
+        const at = (step: string, extra: Partial<ResumePoint>): ResumePoint => {
+          const entry = buildStep(step);
+          return { ...resumed, step, number: entry.number, title: entry.title, ...extra };
+        };
+        const recovery =
+          workflow === "build" && resumed.active
+            ? verificationRecovery(runs, resumed, open, file, root)
+            : null;
+        let point = resumed;
+        if (recovery !== null)
+          point = at(openTakeover ? "build-plan-tasks" : recovery.target, {
+            group: recovery.group ?? resumed.group,
+          });
+        else if (rerun.gateRerun && rerun.rerunFrom === "holistic" && openTakeover)
+          point = at("build-plan-tasks", {});
         const round = debugTestRound(runs, workflow);
         ctx.emit({
           ...point,
-          ...gateRerun(
-            open,
-            open === null
-              ? ""
-              : (rel) => {
-                  const abs = path.resolve(root, rel);
-                  return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
-                },
-            open?.file,
-          ),
+          ...rerun,
+          verificationRecovery:
+            recovery === null
+              ? null
+              : { file: recovery.file, scope: recovery.scope, group: recovery.group },
           questions: open?.questions ?? null,
           counted: open?.counted ?? null,
           ...round,
diff --git a/.bkit/core/engine/commands/workflow/step-table.test.ts b/.bkit/core/engine/commands/workflow/step-table.test.ts
index 69d66d595..b4233091d 100644
--- a/.bkit/core/engine/commands/workflow/step-table.test.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.test.ts
@@ -6,7 +6,15 @@ import { afterEach, describe, expect, it } from "vitest";
 
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
-import { WORKFLOW_STEPS, runProgress, type ResumableWorkflow } from "./step-table";
+import type { Step, WorkflowRun } from "../../ledgers/status";
+import {
+  DECISION_ROUTES,
+  WORKFLOW_STEPS,
+  resolveDecisionTarget,
+  resumePoint,
+  runProgress,
+  type ResumableWorkflow,
+} from "./step-table";
 
 const dirs: string[] = [];
 afterEach(() => {
@@ -632,3 +640,83 @@ describe("bkit status resume", () => {
     expect((await resume("build", bad)).code).toBe(3);
   });
 });
+
+describe("Decision Pause routing table", () => {
+  /** An active build run whose DONE rows are `rows`. */
+  const buildRun = (rows: Array<Record<string, unknown>>): WorkflowRun[] => [
+    {
+      workflow: "build",
+      startedAt: "2026-10-01T00:00:00Z",
+      status: "IN_PROGRESS",
+      steps: rows.map((r, i) => ({
+        status: "DONE",
+        at: `2026-10-01T00:00:${String(i + 1).padStart(2, "0")}Z`,
+        parentSha: SHA,
+        artifacts: [],
+        ...r,
+      })) as Step[],
+    },
+  ];
+  const stepsOf = (route: string, step?: string) =>
+    buildRun([
+      ...setUp("build")
+        .slice(1)
+        .map((r) => ({ step: (r as { step: string }).step })),
+      { step: step ?? "build-plan-verify-holistic" },
+      { step: "build-decision", route },
+    ]);
+
+  it("DECISION_ROUTES and resolveDecisionTarget resolve summary and route holistic, holistic continue, and holistic resume to build-plan-tasks when openTakeover is true", () => {
+    expect(DECISION_ROUTES.build?.routes.summary).toBe("build-summary");
+    expect(DECISION_ROUTES.build?.routes.fix).toBe("build-plan-tasks");
+
+    const resolve = (
+      route: string,
+      prior: string | undefined,
+      flags: { pendingTakeover?: boolean; openTakeover?: boolean } = {},
+    ) => resolveDecisionTarget("build", route, prior, flags);
+    expect(resolve("summary", undefined)).toBe("build-summary");
+    expect(resolve("fix", undefined)).toBe("build-plan-tasks");
+    expect(resolve("verify", undefined)).toBe("build-plan-verify");
+    expect(resolve("tests", undefined)).toBe("build-run-tests");
+    expect(resolve("retry", "build-plan-verify")).toBe("build-plan-gaps-remediate");
+    expect(resolve("nonsense", undefined)).toBeUndefined();
+
+    // Without an unticked takeover task, holistic and holistic continue keep their routes.
+    expect(resolve("holistic", undefined)).toBe("build-plan-verify-holistic");
+    expect(resolve("continue", "build-plan-verify-holistic")).toBe("build-challenge");
+    expect(resolve("continue", "build-holistic-gate")).toBe("build-challenge");
+    expect(resolve("continue", "build-plan-verify")).toBe("build-plan-tasks");
+
+    // An unticked takeover task sends the holistic routes to Step 7 first.
+    expect(resolve("holistic", undefined, { openTakeover: true })).toBe("build-plan-tasks");
+    expect(resolve("continue", "build-plan-verify-holistic", { openTakeover: true })).toBe(
+      "build-plan-tasks",
+    );
+    expect(resolve("continue", "build-holistic-gate", { openTakeover: true })).toBe(
+      "build-plan-tasks",
+    );
+    // Other routes are untouched by it.
+    expect(resolve("tests", undefined, { openTakeover: true })).toBe("build-run-tests");
+    expect(resolve("summary", undefined, { openTakeover: true })).toBe("build-summary");
+
+    // pendingTakeover is only about unrecorded red tests: alone it moves nothing.
+    expect(resolve("holistic", undefined, { pendingTakeover: true })).toBe(
+      "build-plan-verify-holistic",
+    );
+    expect(resolve("continue", "build-plan-verify-holistic", { pendingTakeover: true })).toBe(
+      "build-challenge",
+    );
+
+    // resumePoint reads the recorded row the same way.
+    const point = (route: string, openTakeover?: boolean) =>
+      resumePoint(stepsOf(route), "build", undefined, openTakeover);
+    expect(point("holistic", true)).toMatchObject({ step: "build-plan-tasks", number: 7 });
+    expect(point("continue", true)).toMatchObject({ step: "build-plan-tasks", number: 7 });
+    expect(point("holistic", false)).toMatchObject({
+      step: "build-plan-verify-holistic",
+      number: 10,
+    });
+    expect(point("continue", false)).toMatchObject({ step: "build-challenge", number: 11 });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/step-table.ts b/.bkit/core/engine/commands/workflow/step-table.ts
index c3a2df72a..5b1064512 100644
--- a/.bkit/core/engine/commands/workflow/step-table.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.ts
@@ -229,6 +229,7 @@ export const DECISION_ROUTES: Readonly<
       verify: "build-plan-verify",
       holistic: "build-plan-verify-holistic",
       tests: "build-run-tests",
+      summary: "build-summary",
       // Try again: a verify loop goes on to its gaps fix (Step 9 or Step 10's), a tests loop to Step 13.
       retry: {
         "build-plan-verify": "build-plan-gaps-remediate",
@@ -253,6 +254,44 @@ export const DECISION_ROUTES: Readonly<
   },
 };
 
+/** The step a decision `route` leads to, given the step before the pause and any open takeover. */
+export function resolveDecisionTarget(
+  workflow: ResumableWorkflow,
+  route: string,
+  priorStep: string | undefined,
+  flags: { pendingTakeover?: boolean; openTakeover?: boolean } = {},
+): string | undefined {
+  const table = DECISION_ROUTES[workflow];
+  if (table === undefined || !Object.hasOwn(table.routes, route)) return undefined;
+  const target = table.routes[route]!;
+  const resolved =
+    typeof target === "string"
+      ? target
+      : priorStep === undefined
+        ? undefined
+        : Object.hasOwn(target, priorStep)
+          ? target[priorStep]
+          : undefined;
+  if (
+    flags.openTakeover === true &&
+    (resolved === "build-plan-verify-holistic" ||
+      (route === "continue" && resolved === "build-challenge"))
+  )
+    return "build-plan-tasks";
+  return resolved;
+}
+
+/** The challenge state after a pause routed `route` from `from`: a challenge `fix` starts the next round. */
+export function nextChallengeState(
+  state: { round: number; done: boolean },
+  max: number,
+  from: string | null,
+  route: string,
+): { round: number; done: boolean } {
+  if (from !== "challenge" || route !== "fix") return state;
+  return { round: Math.min(state.round + 1, max), done: state.round >= max };
+}
+
 export const isResumable = (w: string): w is ResumableWorkflow => w in WORKFLOW_STEPS;
 
 /** A completed numbered position, with build groups expanded in plan order. */
@@ -354,6 +393,7 @@ export function resumePoint(
   runs: WorkflowRun[],
   workflow: ResumableWorkflow,
   challengeMax = CONFIG_DEFAULTS.asks["build.challenge"].max,
+  openTakeover = false,
 ): ResumePoint {
   const table = WORKFLOW_STEPS[workflow];
   const retired = RETIRED_STEPS[workflow] ?? {};
@@ -374,13 +414,13 @@ export function resumePoint(
   });
   const routeOf = (s: WorkflowRun["steps"][number]): string | undefined => {
     if (decision === undefined || s.step !== decision.step) return undefined;
-    const route = decision.routes[String((s as { route?: unknown }).route)];
-    if (typeof route !== "object") return route;
     const prior = steps
       .slice(0, steps.lastIndexOf(s))
       .filter((r) => r.status === "DONE" && r.step !== decision.step && byStep.has(r.step))
       .at(-1);
-    return prior === undefined ? undefined : route[prior.step];
+    return resolveDecisionTarget(workflow, String((s as { route?: unknown }).route), prior?.step, {
+      openTakeover,
+    });
   };
   const done = steps.filter(
     (s) =>
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index bba5e46b7..5fb1098d0 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -1834,7 +1834,17 @@ describe("bkit steps finish", () => {
       ].join("\n");
     // Run 1 started before the engine marked its start row, so these old files read as written.
     const started = `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`;
-    write(cwd, "logs/status.jsonl", started);
+    const verified = `${JSON.stringify({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-verify",
+      status: "DONE",
+      at: "2026-10-01T00:10:00Z",
+      artifacts: [],
+      parentSha: git(cwd, "rev-parse", "HEAD"),
+      group: 1,
+    })}\n`;
+    write(cwd, "logs/status.jsonl", started + verified);
     write(cwd, "logs/build-decision-1-1.md", pause(["Gate: FAIL"]));
     write(cwd, "logs/build-decision-1-2.md", pause([]));
     const finishDecision = (n: number) =>
@@ -1849,12 +1859,79 @@ describe("bkit steps finish", () => {
     const refused = await finishDecision(1);
     expect(refused.code).toBe(1);
     expect(refused.err).toContain("Gate: FAIL");
-    expect(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")).toBe(started);
+    expect(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")).toBe(started + verified);
     const clean = await finishDecision(2);
     expect(clean.code).toBe(0);
     expect(clean.json.row).toMatchObject({ step: "build-decision", route: "continue" });
   });
 
+  it("steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false", async () => {
+    const cwd = repo();
+    write(cwd, "a.ts", "export const a = 1;\n");
+    git(cwd, "add", "a.ts");
+    git(cwd, "commit", "-q", "-m", "source");
+    const sha = git(cwd, "rev-parse", "HEAD");
+    write(
+      cwd,
+      "logs/build-decision-1-1.md",
+      [
+        "Status: DECIDED",
+        "From: verify",
+        "Group: 1",
+        "Source changed: false",
+        "",
+        "**Q1 — Task 3 gap:** accept it?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — minor",
+        "Decision: Accept — minor",
+        "",
+      ].join("\n"),
+    );
+    const started = `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`;
+    const verified = `${JSON.stringify({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-verify",
+      status: "DONE",
+      at: "2026-10-01T00:10:00Z",
+      artifacts: [],
+      parentSha: sha,
+      group: 1,
+    })}\n`;
+    const finish = () =>
+      run(cwd, [
+        ...FINISH,
+        "--step=build-decision",
+        "--attempt=1",
+        "--artifact=logs/build-decision-1-1.md",
+        "--field=route=continue",
+        "--commit=none",
+      ]);
+    const statusFile = path.join(cwd, "logs/status.jsonl");
+
+    // No applicable verification row: the evidence is unknown, so the saved false header refuses.
+    write(cwd, "logs/status.jsonl", started);
+    const unknown = await finish();
+    expect(unknown.code).toBe(1);
+    expect(unknown.err).toMatch(/verif/i);
+    expect(fs.readFileSync(statusFile, "utf-8")).toBe(started);
+
+    // The verified commit is known, and the source changed since: the engine's reading wins.
+    write(cwd, "logs/status.jsonl", started + verified);
+    write(cwd, "a.ts", "export const a = 2;\n");
+    const changed = await finish();
+    expect(changed.code).toBe(1);
+    expect(changed.err).toMatch(/source/i);
+    expect(fs.readFileSync(statusFile, "utf-8")).toBe(started + verified);
+
+    // Source back at the verified commit: the same pause settles.
+    git(cwd, "checkout", "--", "a.ts");
+    const clean = await finish();
+    expect(clean.code).toBe(0);
+    expect(clean.json.row).toMatchObject({ step: "build-decision", route: "continue" });
+  });
+
   it("reads the agent's header, derives the attempt, writes and commits the row, prints the comment", async () => {
     const cwd = repo();
     const before = git(cwd, "rev-parse", "HEAD");
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index a3bcac9da..7cfc59bab 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -48,7 +48,7 @@ import { activeRunStart, savedPointLimit } from "./counters.js";
 import type { AskPoint } from "../../shared/settings.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
-import { skipProblem } from "./open-decision.js";
+import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
 import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
@@ -1382,16 +1382,27 @@ const list = (v: FlagValue) => (v as string[] | undefined) ?? [];
  * A build decision row may say `route=continue` only when `bkit decisions skip` would pass
  * its decision file (the step's first artifact): the same `skipProblem` rule, read here.
  */
-function continueCheck(cwd: string, decisionFile: string | undefined): Check {
+function continueCheck(cwd: string, decisionFile: string | undefined, statusFile: string): Check {
   const check = "route=continue";
   if (decisionFile === undefined)
     return { check, ok: false, detail: "no decision file: pass it as the first --artifact" };
   const read = readTextFile(path.resolve(cwd, decisionFile));
   if (!read.ok) return { check, ok: false, detail: `${decisionFile} is missing or unreadable` };
-  const problem = skipProblem((rel) => {
-    const text = readTextFile(path.resolve(cwd, rel));
-    return text.ok ? text.text : null;
-  }, decisionFile);
+  const header = decisionHeader(read.text);
+  const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+  const sourceChanged = sourceChangedSinceVerify(
+    statusFile,
+    cwd,
+    header.From === "holistic" ? null : group,
+  );
+  const problem = skipProblem(
+    (rel) => {
+      const text = readTextFile(path.resolve(cwd, rel));
+      return text.ok ? text.text : null;
+    },
+    decisionFile,
+    { sourceChanged },
+  );
   return problem === null
     ? { check, ok: true, detail: `${decisionFile} passes decisions skip` }
     : { check, ok: false, detail: `${decisionFile}: ${problem}` };
@@ -1790,7 +1801,7 @@ async function finish(ctx: RunContext): Promise<number> {
   if (missing.length)
     pre.push({ check: "status row", ok: false, detail: `row would miss ${missing.join(", ")}` });
   if (workflow === "build" && step === "build-decision" && extras.route === "continue")
-    pre.push(continueCheck(ctx.cwd, artifacts[0]));
+    pre.push(continueCheck(ctx.cwd, artifacts[0], file));
   if (pre.some((c) => !c.ok)) {
     for (const c of pre.filter((x) => !x.ok)) ctx.log(`${c.check}: ${c.detail}`);
     ctx.emit({ pass: false, checks: pre });
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 774456460..984152c39 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -1215,8 +1215,11 @@ describe("buildSummary", () => {
         }),
       );
 
+    const unchanged = (text: string) =>
+      text.replace("Pause step: 10", "Pause step: 10\nSource changed: false");
+
     it("an all-Accept holistic pause settles the holistic FAIL before it", () => {
-      const s = run(pause("Accept — minor", "Accept (assumed) — headless"));
+      const s = run(unchanged(pause("Accept — minor", "Accept (assumed) — headless")));
       expect(s.reasons).not.toContain("build-plan-verify-holistic FAIL");
       expect(s.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
       const resolved = s.markdown.split("## Resolved Findings")[1]!.split("## ")[0]!;
@@ -1230,14 +1233,24 @@ describe("buildSummary", () => {
 
     it("an all-Accept holistic pause with a Decide loop question settles the holistic FAIL", () => {
       const loop = (answer: string) => [
-        "**Q3 — Holistic verify:** the round limit is used up, go on?",
+        "## Progress",
+        "",
+        "Trend: flat",
+        "",
+        "**Q1 — Holistic verify:** the round limit is used up, go on?",
         "Options: A) Decide / B) Try again",
         "Recommended: A) Decide",
         `Decision: ${answer}`,
         "",
       ];
-      const withLoop = (answer: string) =>
-        [pause("Accept — minor", "Accept (assumed) — headless"), ...loop(answer)].join("\n");
+      const withLoop = (answer: string) => {
+        const gaps = unchanged(pause("Accept — minor", "Accept (assumed) — headless")).replace(
+          /\*\*Q(\d) —/g,
+          (_m, n: string) => `**Q${Number(n) + 1} —`,
+        );
+        const at = gaps.indexOf("**Q2 —");
+        return gaps.slice(0, at) + loop(answer).join("\n") + gaps.slice(at);
+      };
       const settled = run(withLoop("Decide"));
       expect(settled.reasons).not.toContain("build-plan-verify-holistic FAIL");
       expect(settled.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
@@ -1259,6 +1272,32 @@ describe("buildSummary", () => {
       expect(s.verdict).toBe("FAIL");
     });
 
+    it("buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items", () => {
+      const accepted = () => pause("Accept — minor", "Accept (assumed) — headless");
+      const withHeader = (line: string) =>
+        accepted().replace("Pause step: 10", `Pause step: 10\n${line}`);
+      // Control: the same pause with Source changed false is settled.
+      const settled = run(withHeader("Source changed: false"));
+      expect(settled.reasons).not.toContain("build-plan-verify-holistic FAIL");
+      expect(settled.verdict).not.toBe("FAIL");
+
+      const refused = {
+        "no Source changed header": accepted(),
+        "Gate: FAIL header": withHeader("Source changed: false\nGate: FAIL"),
+        "a rejected item": withHeader("Source changed: false").replace(
+          "Decision: Accept — minor\n",
+          "Decision: Accept — minor\nRejected: the owner rejected the assumed accept at ship\n",
+        ),
+      };
+      for (const [name, text] of Object.entries(refused)) {
+        const s = run(text);
+        expect(s.reasons, name).toContain("build-plan-verify-holistic FAIL");
+        expect(s.reasons, name).toContain("build-plan-gaps-remediate-holistic FAIL");
+        expect(s.markdown, name).not.toContain("resolved by the Decision Pause");
+        expect(s.verdict, name).toBe("FAIL");
+      }
+    });
+
     it("a holistic pause settled by an accepted pause resolves the whole-run failed rows before it", () => {
       const withSource = (value: string) =>
         pause("Accept — minor", "Accept (assumed) — headless").replace(
@@ -2473,6 +2512,7 @@ describe("buildSummary", () => {
         "Plan: docs/plans/p-plan.md",
         `Group: ${opts.group ?? "9"}`,
         "Verify attempt: 2",
+        "Source changed: false",
         "",
       ];
       let n = 1;
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 60d25d080..948b9ef6c 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -10,6 +10,7 @@ import {
   decisionItems,
   gateRerun,
   pauseStatus,
+  settledPause,
   unwrittenPause,
   type RerunFrom,
 } from "./open-decision.js";
@@ -618,20 +619,11 @@ export function buildSummary(input: SummaryInput): Summary {
         if (rule === undefined) continue;
         const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
         if (rule.grouped && group === undefined) continue;
-        const items = decisionItems(read, rel, "build");
-        const gaps = items.filter((i) => i.title !== rule.loop);
-        const loop = items.filter((i) => i.title === rule.loop);
-        if (gaps.length === 0) continue;
-        const loopAnswered = (d: string | null) =>
-          rule.loopDecide ? /^Decide\b/.test(d ?? "") : d !== null;
-        if (!loop.every((i) => loopAnswered(i.decision))) continue;
+        if (!settledPause(read, rel)) continue;
+        const gaps = decisionItems(read, rel, "build").filter((i) => i.title !== rule.loop);
         const fixes = rule.fixNow ? gaps.filter((i) => /^Fix now\b/.test(i.decision ?? "")) : [];
-        if (!gaps.every((i) => fixes.includes(i) || /^Accept\b/.test(i.decision ?? ""))) continue;
         let how = "every item accepted";
-        if (fixes.length === 0) {
-          const source = header["Source changed"];
-          if (source !== undefined && source !== "false") continue;
-        } else {
+        if (fixes.length > 0) {
           const fixTasks = fixes.map((i) => tasks.find((t) => t.task === i.fixTask));
           if (fixTasks.some((t) => t === undefined || !taskVerified(input, t, index))) continue;
           how = `task ${fixes.map((i) => i.fixTask).join(", ")} verified`;
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index 1ad1c967c..90979f70f 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -19,7 +19,12 @@ import { parseJson } from "../../shared/json.js";
 import type { TaskCaps } from "../../shared/settings.js";
 import { CommandError, EXIT, type CommandSpec, git, runGit } from "../lib.js";
 import { EXIT_DIFF_FAILED, fetchRemoteRef } from "./branches.js";
-import { decisionFileHeader, decisionItems } from "./open-decision.js";
+import {
+  acceptedTaskNumbers,
+  decisionFileHeader,
+  pendingTakeoverGroup,
+  pendingTakeoverGroups,
+} from "./open-decision.js";
 const DIFF_BASE = "origin/dev";
 import {
   codeSpan,
@@ -37,7 +42,6 @@ import { writeStepRow } from "./steps.js";
 import {
   checkPlanText,
   doneTasks,
-  readTestFirst,
   redEntries,
   redKey,
   planCaps,
@@ -242,44 +246,6 @@ function takeoverRows(statusPath: string): TakeoverRow[] {
     }));
 }
 
-/**
- * All takeover groups whose tests half has not run: the plan's tasks a `build-takeover`
- * row names, in ascending group order, holding at least one planned test with no
- * `tests red` entry.
- */
-function pendingTakeoverGroups(
-  text: string,
-  statusPath: string,
-): Array<{ group: number; tasks: number[] }> {
-  const named = new Set(takeoverRows(statusPath).map((r) => r.task));
-  const tasks = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
-  const openTasks = new Set(tasks.map((t) => t.task));
-  const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => a - b);
-  const reds = redEntries(statusPath, "build");
-  const out: Array<{ group: number; tasks: number[] }> = [];
-  for (const group of groups) {
-    const open = readTestFirst(text, group).some(
-      (s) =>
-        openTasks.has(s.task) &&
-        s.kind === "test" &&
-        s.tests.some((t) => !reds.has(redKey(s.task, t.test, t.name))),
-    );
-    if (open) out.push({ group, tasks: tasks.filter((t) => t.group === group).map((t) => t.task) });
-  }
-  return out;
-}
-
-/**
- * The earliest takeover group whose tests half has not run, or null when every takeover
- * group's tests are recorded.
- */
-function pendingTakeovers(
-  text: string,
-  statusPath: string,
-): { group: number; tasks: number[] } | null {
-  return pendingTakeoverGroups(text, statusPath)[0] ?? null;
-}
-
 /** A plan line's text: one line, no backticks or pipes, so it never breaks a field or a table cell. */
 const planWords = (s: string) => s.replace(/\s+/g, " ").replace(/[`|]/g, "'").trim();
 
@@ -716,12 +682,7 @@ export const tasksCommand: CommandSpec = {
               EXIT.USAGE,
               `--decision ${decisionArg}: ${problem}, so nothing is ticked`,
             );
-          // A title names its task only at its start (`Task {N}`): a gap that mentions a task elsewhere ticks nothing.
-          const accepted = decisionItems(readDecision, decisionFile)
-            .filter((it) => it.decision !== null && /^Accept\b/.test(it.decision))
-            .map((it) => /^task\s+(\d+)\b/i.exec(it.title.trim()))
-            .filter((m): m is RegExpExecArray => m !== null)
-            .map((m) => Number(m[1]));
+          const accepted = acceptedTaskNumbers(readDecision, decisionFile);
           named = [
             ...(named ?? []),
             ...accepted.filter((n) => candidates.some((t) => t.task === n)),
@@ -857,7 +818,7 @@ export const tasksCommand: CommandSpec = {
             "tasks takeover only reads, with --pending: steps finish adds the takeover tasks",
           );
         const plan = readPlan(ctx.cwd, planArg);
-        const pending = pendingTakeovers(plan.text, path.resolve(ctx.cwd, statusArg));
+        const pending = pendingTakeoverGroup(plan.text, path.resolve(ctx.cwd, statusArg));
         if (pending !== null)
           ctx.log(
             `takeover group ${pending.group} has tests to record: TASK ${pending.tasks.join(", ")}`,
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 0d7da0245..9bbfc7555 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -701,14 +701,7 @@ export function redEntries(file: string, workflow: string, group?: number): Map<
   return out;
 }
 
-/**
- * The plan beside a run's status file: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` →
- * `docs/plans/{YYYYMM}/{FID}-plan.md`.
- */
-export function runPlanPath(statusFile: string): string {
-  const logs = path.dirname(statusFile);
-  return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
-}
+export { runPlanPath } from "./open-decision.js";
 
 /** A planned test that differs from how the group's tests step left it. */
 export interface TouchedTest {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 5e91f5282..51e5bd253 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -93,3 +93,4 @@
 {"schema":3,"ts":1796870416027,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":18,"lastConfirmed":1796870416027}
 {"schema":3,"ts":1796884414130,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":19,"lastConfirmed":1796884414130}
 {"schema":3,"ts":1796901872879,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":7,"lastConfirmed":1796901872879}
+{"schema":3,"ts":1796944917222,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":12,"lastConfirmed":1796944917222}
diff --git a/.bkit/version b/.bkit/version
index 75ce15376..f094cb092 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "a4dc7defdd6fe2666715fae5e806b709c2e650e700d3b7c42c4a55e9107ad540",
     ".opencode/plugin/bkit-rules.js": "b76a64a03ab6cfccfdde988bf8460d60e68dc83e77faf036506b5dc2c8f47b67",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "5d9c04bc13b679409fe40fce61041df63fae77198946076c159ac20c455be623",
+    ".bkit/cli.md": "f27a7313d9592eeca79945d82212c0960639adad4fc36789cfe51bf466f25425",
     ".claude/agents/bkit-build-plan-tests.md": "e228721bb7ec8e82250d4f069a2b615e928b20be2e5a507ce07eb29a7d43b709",
     ".cursor/agents/bkit-build-plan-tests.md": "1be51e80647a04eb71847ce37d52e46dafc9e48e605f7bea04f8ba08d0167ee2",
     ".opencode/agents/bkit-build-plan-tests.md": "37640e199e194059f67855b5362f75b2f59ce02f95a2d743c2c4e68b3bdaf184",
diff --git a/DETAILS.md b/DETAILS.md
index 369137eb9..02433ec0d 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2206 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2216 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -355,7 +355,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|541| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index d0556a305..ecf1d34ee 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -14,6 +14,7 @@ import { activeDoneSteps, activeDoneStepsSinceClean, allRunsDoneSteps, appendLin
 import { ASK_POINTS, readBkitConfig, } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
+import { checkoutOf, SOURCE_PATHS, supersededDecisionNumber } from "./open-decision.js";
 import { headlessRun } from "./runtime.js";
 import { CommandError, EXIT, git, runGit, wholeNumber, } from "../lib.js";
 import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, positiveInt, readRuns, readStatusRows, statusFile, str, } from "./status.js";
@@ -31,13 +32,6 @@ const checkoutRoot = (cwd) => git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
 export function askSetting(cwd, point) {
     return readBkitConfig(checkoutRoot(cwd)).asks[point];
 }
-/** Paths a fix round's code change is judged on: everything but plan logs and ledgers. */
-const SOURCE_PATHS = [
-    ".",
-    ":(exclude)docs/plans",
-    ":(exclude)docs/*.jsonl",
-    ":(exclude).bkit/*.jsonl",
-];
 /** Exit code: `--position=current` found no row — the step's own row is missing. */
 export const EXIT_NO_OWN_ROW = 4;
 const nonNegativeInt = (v, flag) => {
@@ -197,12 +191,6 @@ function derivedRows(ctx) {
         throw new CommandError(EXIT.USAGE, "--rows needs --file and --workflow");
     return typedRowCount(statusFile(ctx), String(ctx.flags.workflow), type);
 }
-/** The checkout a status.jsonl under `docs/plans/` belongs to; `cwd` when it is elsewhere. */
-function checkoutOf(file, cwd) {
-    const abs = path.resolve(cwd, file);
-    const at = abs.lastIndexOf(`${path.sep}docs${path.sep}plans${path.sep}`);
-    return at < 0 ? cwd : abs.slice(0, at);
-}
 /**
  * The loop's direction from its check rounds: `worse` when the problem count rose,
  * `closing` when it fell and the rounds changed code, `stuck` otherwise, and `unknown` when
@@ -399,25 +387,63 @@ export function loopProgress(file, cwd, workflow, check, fix, group, sinceClean
 function pointLimit(ctx) {
     if (ctx.flags.point === undefined)
         return undefined;
-    const point = askPoint(String(ctx.flags.point));
     const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
-    const frozen = inRun
-        ? frozenAskSetting(statusFile(ctx), String(ctx.flags.workflow), point)
-        : undefined;
-    const setting = frozen ?? askSetting(ctx.cwd, point);
-    const grants = inRun
-        ? grantCount(statusFile(ctx), String(ctx.flags.workflow), point, positiveInt(ctx.flags.group, "group"), ctx.flags.allRuns === true)
-        : 0;
+    return limitOf({
+        cwd: ctx.cwd,
+        point: askPoint(String(ctx.flags.point)),
+        run: inRun ? { file: statusFile(ctx), workflow: String(ctx.flags.workflow) } : undefined,
+        group: inRun ? positiveInt(ctx.flags.group, "group") : undefined,
+        allRuns: ctx.flags.allRuns === true,
+    });
+}
+function limitOf(o) {
+    const { point, run } = o;
+    const frozen = run ? frozenAskSetting(run.file, run.workflow, point) : undefined;
+    const setting = frozen ?? askSetting(o.cwd, point);
+    const grants = run ? grantCount(run.file, run.workflow, point, o.group, o.allRuns) : 0;
     return {
         point,
         max: setting.max * (1 + grants),
-        ask: setting.ask && !headlessRun(ctx.cwd),
+        ask: setting.ask && !headlessRun(o.cwd),
         out: {
             limitsFrom: frozen ? "run" : "package.json",
-            ...(inRun ? { grants, allowance: setting.max } : {}),
+            ...(run ? { grants, allowance: setting.max } : {}),
         },
     };
 }
+/**
+ * One more full allowance for a loop whose limit is used up, after the owner chose to go on:
+ * appends the `allowance-granted` row and reports it. A value below the limit, or `ask` off,
+ * grants nothing, so a repeat call after a grant grants nothing again.
+ */
+export function grantLoopAllowance(o) {
+    const limit = limitOf({
+        cwd: o.cwd,
+        point: o.point,
+        run: { file: o.file, workflow: o.workflow },
+        group: o.group,
+        allRuns: o.allRuns === true,
+    });
+    const grants = Number(limit.out.grants);
+    if (!limit.ask)
+        return { granted: false, reason: "ask-off", max: limit.max, grants };
+    if (o.value < limit.max)
+        return { granted: false, reason: "below-limit", max: limit.max, grants };
+    fs.appendFileSync(o.file, appendLine({
+        type: ALLOWANCE_ROW,
+        workflow: o.workflow,
+        at: statusTimestamp(),
+        point: o.point,
+        ...(o.group === undefined ? {} : { group: o.group }),
+        value: o.value,
+    }));
+    return {
+        granted: true,
+        reason: null,
+        max: limit.max + Number(limit.out.allowance),
+        grants: grants + 1,
+    };
+}
 /** The flags route and grant share: the counter's value, and the limit it is compared to. */
 const VALUE_FLAGS = [
     { name: "name", type: "string", required: true, help: "counter name, for the log line" },
@@ -489,7 +515,15 @@ export const countersCommand = {
                     ctx.log(`${String(ctx.flags.step)}: no DONE row in the active run — the step's own row is missing`);
                     return EXIT_NO_OWN_ROW;
                 }
-                ctx.emit({ value: position === "next" ? count + 1 : count, count });
+                let value = position === "next" ? count + 1 : count;
+                if (position === "next" &&
+                    ctx.flags.step === "build-decision" &&
+                    ctx.flags.workflow === "build") {
+                    const file = statusFile(ctx);
+                    const run = runNumber(readRuns(file), "build");
+                    value = Math.max(value, supersededDecisionNumber(path.dirname(file), checkoutRoot(ctx.cwd), "build", run) + 1);
+                }
+                ctx.emit({ value, count });
                 return EXIT.OK;
             },
         },
@@ -584,30 +618,35 @@ export const countersCommand = {
                 if (!fs.existsSync(file))
                     throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
                 const value = counterValue(ctx);
-                const limit = pointLimit(ctx);
-                const grants = Number(limit.out.grants);
-                const refuse = (reason) => {
-                    ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${reason})`);
-                    ctx.emit({ granted: false, reason, value, max: limit.max, grants });
-                    return EXIT.NO;
-                };
-                if (!limit.ask)
-                    return refuse("ask-off");
-                if (value < limit.max)
-                    return refuse("below-limit");
                 const group = positiveInt(ctx.flags.group, "group");
-                const row = {
-                    type: ALLOWANCE_ROW,
+                const result = grantLoopAllowance({
+                    cwd: ctx.cwd,
+                    file,
                     workflow: String(ctx.flags.workflow),
-                    at: statusTimestamp(),
-                    point: limit.point,
-                    ...(group === undefined ? {} : { group }),
+                    point: askPoint(String(ctx.flags.point)),
                     value,
-                };
-                fs.appendFileSync(file, appendLine(row));
-                const max = limit.max + Number(limit.out.allowance);
-                ctx.log(`counter ${String(ctx.flags.name)}: one more allowance for ${limit.point}, max=${max}`);
-                ctx.emit({ granted: true, reason: null, value, max, grants: grants + 1 });
+                    group,
+                    allRuns: ctx.flags.allRuns === true,
+                });
+                if (!result.granted) {
+                    ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${result.reason})`);
+                    ctx.emit({
+                        granted: false,
+                        reason: result.reason,
+                        value,
+                        max: result.max,
+                        grants: result.grants,
+                    });
+                    return EXIT.NO;
+                }
+                ctx.log(`counter ${String(ctx.flags.name)}: one more allowance for ${String(ctx.flags.point)}, max=${result.max}`);
+                ctx.emit({
+                    granted: true,
+                    reason: null,
+                    value,
+                    max: result.max,
+                    grants: result.grants,
+                });
                 return EXIT.OK;
             },
         },
@@ -763,7 +802,15 @@ export const countersCommand = {
                 if (!["next", "count"].includes(position))
                     throw new CommandError(EXIT.USAGE, "--position must be next or count");
                 const count = typedRowCount(statusFile(ctx), String(ctx.flags.workflow), String(ctx.flags.type));
-                ctx.emit({ value: position === "next" ? count + 1 : count, count });
+                let value = position === "next" ? count + 1 : count;
+                if (position === "next" &&
+                    ctx.flags.step === "build-decision" &&
+                    ctx.flags.workflow === "build") {
+                    const file = statusFile(ctx);
+                    const run = runNumber(readRuns(file), "build");
+                    value = Math.max(value, supersededDecisionNumber(path.dirname(file), checkoutRoot(ctx.cwd), "build", run) + 1);
+                }
+                ctx.emit({ value, count });
                 return EXIT.OK;
             },
         },
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index c1703c0a7..dae225484 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -29,15 +29,17 @@
 // deferral per item nobody confirmed.
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
+import { activeDoneSteps, appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git } from "../lib.js";
-import { askPoint, loopProgress } from "./counters.js";
+import { askPoint, grantLoopAllowance, loopProgress } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
-import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, letterAt, loopItemOf, pauseProblem, pauseStatus, parseDecisionItems, skipProblem, undecidedBesidesLoop, } from "./open-decision.js";
+import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopItemOf, openChallengeTasks, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, tickDecisionTasks, undecidedBesidesLoop, } from "./open-decision.js";
 import { classifyAt } from "./runtime.js";
-import { positiveInt, str } from "./status.js";
+import { positiveInt, readRuns, str } from "./status.js";
+import { nextChallengeState, resolveDecisionTarget, resumePoint, WORKFLOW_STEPS, } from "./step-table.js";
+import { readBkitConfig } from "../../shared/settings.js";
 /** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
 /** The option list as it is written: `A) {A} / B) {B}`. */
@@ -127,6 +129,45 @@ function loopQuestionLines(o) {
     ];
 }
 /** The recorded counts and loop question, with the option effect the current pause qualifies for. */
+/**
+ * The debug loop question (`--loop=fix|soak`): the attempt line, the progress counts and Q1, composed
+ * from the status rows. Nothing is written; `askNow` is false while the attempts are within the limit
+ * and the failures are not stuck or worse.
+ */
+function debugLoopQuestion(ctx, loop) {
+    if (ctx.flags.file === undefined)
+        throw new CommandError(EXIT.USAGE, "--loop needs --file");
+    const attempt = positiveInt(ctx.flags.attempt, "attempt");
+    const max = positiveInt(ctx.flags.max, "max");
+    if (attempt === undefined || max === undefined)
+        throw new CommandError(EXIT.USAGE, "--loop=fix|soak needs --attempt and --max");
+    const p = loopProgress(path.resolve(ctx.cwd, String(ctx.flags.file)), ctx.cwd, "debug", loop.check, loop.fix, undefined);
+    const limit = attempt > max;
+    const askNow = limit || p.trend === "stuck" || p.trend === "worse";
+    const name = loop.title;
+    const question = limit
+        ? `**Q1 — Soak:** The soak attempts are used up. ${p.trendLine} Stop here instead of trying one more set of attempts?`
+        : loop.point === "fix"
+            ? `**Q1 — Fix:** ${p.trendLine} Stop here instead of trying again?`
+            : attempt === 1
+                ? `**Q1 — Soak:** The fix attempts are used up. ${p.trendLine} Stop here instead of starting soak (a slower, step-by-step investigation)?`
+                : `**Q1 — Soak:** ${p.trendLine} Stop here instead of trying again?`;
+    const show = [
+        `debug ${loop.point}: attempt ${attempt} of ${max}`,
+        "",
+        `Failures per test round: ${p.counts}`,
+        "",
+        question,
+        "A) Stop — the run ends here with a handover; the next run resumes here",
+        "B) Try again — one more attempt runs",
+        limit
+            ? "Recommended: A) Stop — the attempts set aside for this are used up"
+            : "Recommended: A) Stop — the attempts so far have not brought the failures down through a code change",
+        "Default if unanswered: the run waits for you",
+    ];
+    ctx.emit({ loop: name, askNow, options: ["Stop", "Try again"], trend: p.trend, show });
+    return EXIT.OK;
+}
 function pauseDisplay(file) {
     const counts = decisionRows(readIf, file)
         .filter((r) => r.type === "decision-counts")
@@ -137,7 +178,7 @@ function pauseDisplay(file) {
     const loop = counts?.loop;
     if (loop === undefined)
         return { ...rerun, show };
-    const config = Object.values(LOOPS).find((l) => l.title === loop.title);
+    const config = Object.values(LOOPS).find((l) => l.workflow === "build" && l.title === loop.title);
     if (config !== undefined && loop.attempt !== undefined && loop.max !== undefined)
         show.push(`build ${config.point}: attempt ${loop.attempt} of ${loop.max}`, "");
     const p = loop.progress;
@@ -193,6 +234,22 @@ function appendRow(file, cwd, row) {
 }
 /** One `decision-answer` row for question `q` of the decision file. */
 const answerRow = (file, cwd, q, answer, by, extra = {}) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
+/** `--by=rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
+function answerRerun(file, cwd) {
+    const name = path.basename(file);
+    const header = decisionFileHeader(readIf, file);
+    if (!/^FAIL\b/.test(header.Gate ?? ""))
+        throw new CommandError(EXIT.USAGE, `${name} has no Gate: FAIL header`);
+    const status = pauseStatus(readIf, file);
+    if (status !== "OPEN")
+        throw new CommandError(EXIT.USAGE, `${name} is Status: ${status}, not OPEN`);
+    const { hasLoop, undecided } = undecidedBesidesLoop(readIf, file);
+    if (!hasLoop)
+        throw new CommandError(EXIT.USAGE, `${name}: Q1 is not the loop question (no decision-counts loop), so a re-run cannot answer it; undecided: ${undecided.join(", ") || "none"}`);
+    if (undecided.length > 0)
+        throw new CommandError(EXIT.USAGE, `${name} has undecided questions besides the loop question: ${undecided.join(", ")}`);
+    answerRow(file, cwd, 1, `Try again — the owner resumed the run, so the gate runs again first (${today()})`, "rerun");
+}
 /**
  * Each undecided item's recommendation as a `decision-answer` row; hard blockers left for the
  * owner. The loop question is `loopItemOf(items, hasLoop)`, the rule the pause's Status uses.
@@ -347,24 +404,18 @@ export const decisionsCommand = {
             },
         },
         counts: {
-            summary: "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
+            summary: "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
             use: "workflow",
             flags: [
                 {
                     name: "decision",
                     type: "string",
-                    required: true,
-                    help: "the orchestrator's decision file",
-                },
-                {
-                    name: "source-changed",
-                    type: "string",
-                    help: "true | false: whether the last fix round changed source",
+                    help: "the orchestrator's decision file; not used with --loop=fix|soak",
                 },
                 {
                     name: "loop",
                     type: "string",
-                    help: "verify | holistic | tests: add the progress block and the loop question as Q1",
+                    help: "verify | holistic | tests: add the progress block and the loop question as Q1; fix | soak (debug): print the loop question, writing nothing",
                 },
                 { name: "file", type: "string", help: "status.jsonl, with --loop" },
                 { name: "group", type: "string", help: "with --loop=verify: the task group" },
@@ -392,11 +443,14 @@ export const decisionsCommand = {
                 [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
             },
             run: (ctx) => {
+                const debugLoop = LOOPS[str(ctx.flags.loop) ?? ""];
+                if (debugLoop?.workflow === "debug")
+                    return debugLoopQuestion(ctx, debugLoop);
+                if (ctx.flags.decision === undefined)
+                    throw new CommandError(EXIT.USAGE, "--decision is required");
                 const decision = path.resolve(ctx.cwd, String(ctx.flags.decision));
                 const own = parseDecisionItems(readText(decision)).length;
-                const sourceChanged = str(ctx.flags.sourceChanged);
-                if (sourceChanged !== undefined && sourceChanged !== "true" && sourceChanged !== "false")
-                    throw new CommandError(EXIT.USAGE, "--source-changed must be true or false");
+                const sourceChanged = pauseSourceChanged(decision, ctx.cwd);
                 const baseFlag = str(ctx.flags.baseCheck);
                 const baseCheck = baseFlag === undefined ? undefined : readBaseCheck(path.resolve(ctx.cwd, baseFlag));
                 const loopName = str(ctx.flags.loop);
@@ -479,7 +533,7 @@ export const decisionsCommand = {
                 }
                 appendRow(decision, ctx.cwd, {
                     type: "decision-counts",
-                    ...(sourceChanged === undefined ? {} : { sourceChanged: sourceChanged === "true" }),
+                    ...(sourceChanged === null ? {} : { sourceChanged }),
                     ...(baseCheck === undefined ? {} : { gate: "FAIL", baseCheck }),
                     ...(loopRow === undefined ? {} : { loop: loopRow }),
                 });
@@ -703,19 +757,7 @@ export const decisionsCommand = {
                     return EXIT_BAD_DECISION;
                 }
                 if (by === "rerun") {
-                    const name = path.basename(file);
-                    const header = decisionFileHeader(readIf, file);
-                    if (!/^FAIL\b/.test(header.Gate ?? ""))
-                        throw new CommandError(EXIT.USAGE, `${name} has no Gate: FAIL header`);
-                    const status = statusNow();
-                    if (status !== "OPEN")
-                        throw new CommandError(EXIT.USAGE, `${name} is Status: ${status}, not OPEN`);
-                    const { hasLoop, undecided } = undecidedBesidesLoop(readIf, file);
-                    if (!hasLoop)
-                        throw new CommandError(EXIT.USAGE, `${name}: Q1 is not the loop question (no decision-counts loop), so a re-run cannot answer it; undecided: ${undecided.join(", ") || "none"}`);
-                    if (undecided.length > 0)
-                        throw new CommandError(EXIT.USAGE, `${name} has undecided questions besides the loop question: ${undecided.join(", ")}`);
-                    answerRow(file, ctx.cwd, 1, `Try again — the owner resumed the run, so the gate runs again first (${today()})`, "rerun");
+                    answerRerun(file, ctx.cwd);
                     ctx.emit({ status: statusNow() });
                     return EXIT.OK;
                 }
@@ -861,13 +903,242 @@ export const decisionsCommand = {
                 const read = readTextFile(file);
                 if (!read.ok)
                     throw new CommandError(EXIT.USAGE, `${file} is missing or unreadable`);
-                const problem = skipProblem(readIf, file);
+                const problem = skipProblem(readIf, file, {
+                    sourceChanged: pauseSourceChanged(file, ctx.cwd),
+                });
                 if (problem !== null)
                     ctx.log(`${path.basename(file)}: ${problem}`);
                 ctx.emit({ route: problem === null ? "continue" : null, problem });
                 return problem === null ? EXIT.OK : EXIT.NO;
             },
         },
+        route: {
+            summary: "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written.",
+            use: "workflow",
+            flags: [
+                { name: "file", type: "string", required: true, help: "the decision file" },
+                {
+                    name: "rerun",
+                    type: "boolean",
+                    help: "answer the loop question of an open gate-only red pause Try again (the gate runs again), then route it",
+                },
+                {
+                    name: "root",
+                    type: "string",
+                    help: "the checkout the config lives in (default: the repo top)",
+                },
+            ],
+            output: {
+                route: "fix | verify | holistic | tests | summary | retry | continue; with --rerun, the check whose gate runs again; null when refused",
+                record: "the route to record on the build-decision row: the re-run check for a gate re-run, else route",
+                step: "the step row name the route leads to",
+                number: "that step's number",
+                subStep: "the sub-step to start at (1 unless a gate re-run or a holistic fix round)",
+                ticked: "[task numbers] ticked by this call; none on a repeat",
+                granted: "true when this call gave the used-up loop one more allowance",
+                gateRerun: "whether the pause only asked to retry a red gate, read before it was answered",
+                rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
+                pendingTakeovers: "true while a takeover group's tests are not recorded red",
+                challengeRound: "the round Step 11's challenge runs as after this route",
+                challengeDone: "true once the last allowed challenge round has merged",
+                recovery: "true when no applicable verification commit resolves: the full group or whole-build verification runs again, with nothing granted or ticked",
+                problem: "with exit 6: the first fact that refuses the pause",
+            },
+            exitCodes: {
+                [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or malformed",
+                [EXIT_BAD_DECISION]: "the pause is open or breaks an item rule: answer or fix it as `problem` says; nothing written",
+            },
+            run: (ctx) => {
+                const file = path.resolve(ctx.cwd, String(ctx.flags.file));
+                const top = root(ctx.cwd, ctx.flags.root);
+                const statusFile = path.join(path.dirname(file), "status.jsonl");
+                if (!fs.existsSync(statusFile))
+                    throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
+                readText(file);
+                const refuse = (problem) => {
+                    ctx.emit({ route: null, problem });
+                    ctx.log(`${path.basename(file)}: ${problem}`);
+                    return EXIT_BAD_DECISION;
+                };
+                const header = decisionFileHeader(readIf, file);
+                const from = header.From ?? "";
+                const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
+                const plan = readRunPlan(statusFile);
+                const planFile = plan?.file ?? runPlanPath(statusFile);
+                const planText = plan?.text ?? null;
+                const openTakeover = planText !== null && hasOpenTakeover(planText, statusFile);
+                const pendingTakeovers = planText !== null && pendingTakeoverGroup(planText, statusFile) !== null;
+                const challengeMax = readBkitConfig(top).asks["build.challenge"].max;
+                const runs = readRuns(statusFile);
+                const rows = resumePoint(runs, "build", challengeMax);
+                let state = { round: rows.challengeRound ?? 1, done: rows.challengeDone ?? false };
+                const stepAt = (step) => WORKFLOW_STEPS.build.find((x) => x.step === step);
+                const live = pauseSourceChanged(file, ctx.cwd);
+                const onVerifyOrHolistic = from === "verify" || from === "holistic";
+                const base = {
+                    ticked: [],
+                    granted: false,
+                    pendingTakeovers,
+                    challengeRound: state.round,
+                    challengeDone: state.done,
+                };
+                const recover = () => {
+                    const target = openTakeover
+                        ? "build-plan-tasks"
+                        : from === "holistic"
+                            ? "build-plan-verify-holistic"
+                            : "build-plan-verify";
+                    ctx.emit({
+                        ...base,
+                        route: from,
+                        record: from,
+                        step: target,
+                        number: stepAt(target).number,
+                        subStep: 1,
+                        gateRerun: false,
+                        rerunFrom: null,
+                        recovery: true,
+                    });
+                    return EXIT.OK;
+                };
+                if (ctx.flags.rerun === true) {
+                    const refused = pauseProblem(readIf, file);
+                    if (refused !== null)
+                        return refuse(refused);
+                    const g = gateRerun({ gate: header.Gate ?? null, status: pauseStatus(readIf, file), from }, readIf, file);
+                    if (!g.gateRerun || g.rerunFrom === null)
+                        throw new CommandError(EXIT.USAGE, `${path.basename(file)} is not an open pause that only asks to retry a red gate`);
+                    if (onVerifyOrHolistic && live === null)
+                        return recover();
+                    answerRerun(file, ctx.cwd);
+                    const target = resolveDecisionTarget("build", g.rerunFrom, undefined, { openTakeover });
+                    ctx.emit({
+                        ...base,
+                        route: g.rerunFrom,
+                        record: g.rerunFrom,
+                        step: target,
+                        number: stepAt(target).number,
+                        subStep: target === "build-plan-tasks"
+                            ? 1
+                            : g.rerunFrom === "verify"
+                                ? 8
+                                : g.rerunFrom === "holistic"
+                                    ? 5
+                                    : 1,
+                        gateRerun: true,
+                        rerunFrom: g.rerunFrom,
+                        recovery: false,
+                    });
+                    return EXIT.OK;
+                }
+                const problem = routeProblem(readIf, file);
+                if (problem !== null)
+                    return refuse(problem);
+                const items = decisionItems(readIf, file);
+                const loop = loopItemOf(items, undecidedBesidesLoop(readIf, file).hasLoop);
+                const gaps = items.filter((i) => i !== loop);
+                const named = new Set(items
+                    .map((i) => /^task\s+(\d+)\b/i.exec(i.title.trim())?.[1])
+                    .filter((n) => n !== undefined)
+                    .map(Number));
+                const unnamedChallenge = from === "challenge" &&
+                    planText !== null &&
+                    openChallengeTasks(planText, state.round).some((n) => !named.has(n));
+                const fixNow = gaps.some((i) => /^Fix now\b/.test(i.decision ?? ""));
+                const skipOk = onVerifyOrHolistic && skipProblem(readIf, file, { sourceChanged: false }) === null;
+                let route;
+                if (from === "challenge" && (fixNow || unnamedChallenge)) {
+                    route = "fix";
+                    state = nextChallengeState(state, challengeMax, from, route);
+                }
+                else if (fixNow)
+                    route = "fix";
+                else if (/^Try again\b/.test(loop?.decision ?? ""))
+                    route = "retry";
+                else if (skipOk && live === false)
+                    route = "continue";
+                else if (from === "holistic" || from === "verify" || from === "summary")
+                    route = from;
+                else
+                    route = "tests";
+                const rerun = route === "retry"
+                    ? gateRerunAtCounts(readIf, file)
+                    : { gateRerun: false, rerunFrom: null };
+                if (onVerifyOrHolistic &&
+                    live === null &&
+                    ((skipOk && route !== "fix" && route !== "retry") ||
+                        (route === "retry" && rerun.gateRerun)))
+                    return recover();
+                const prior = from === "verify"
+                    ? "build-plan-verify"
+                    : from === "holistic"
+                        ? "build-plan-verify-holistic"
+                        : from === "tests"
+                            ? "build-run-tests"
+                            : undefined;
+                let target = resolveDecisionTarget("build", route, prior, {
+                    openTakeover,
+                    pendingTakeover: pendingTakeovers,
+                });
+                let subStep = 1;
+                if (route === "retry" && rerun.gateRerun && rerun.rerunFrom !== null) {
+                    target = resolveDecisionTarget("build", rerun.rerunFrom, undefined, { openTakeover });
+                    if (target !== "build-plan-tasks")
+                        subStep = rerun.rerunFrom === "verify" ? 8 : rerun.rerunFrom === "holistic" ? 5 : 1;
+                }
+                else if (target === "build-plan-gaps-remediate-holistic")
+                    subStep = 9;
+                if (target === undefined)
+                    return refuse(`no step follows route ${route} from a ${from || "headerless"} pause`);
+                let granted = false;
+                const loops = {
+                    verify: {
+                        point: "build.verify",
+                        value: group === undefined
+                            ? undefined
+                            : activeDoneSteps(runs, "build", { step: "build-plan-verify", group }).length,
+                    },
+                    holistic: {
+                        point: "build.holistic",
+                        value: activeDoneSteps(runs, "build", { step: "build-plan-gaps-remediate-holistic" })
+                            .length + 1,
+                    },
+                    tests: {
+                        point: "build.tests",
+                        value: activeDoneSteps(runs, "build", { step: "build-run-tests" }).length,
+                    },
+                };
+                const owed = loops[from];
+                if (owed?.value !== undefined)
+                    granted = grantLoopAllowance({
+                        cwd: top,
+                        file: statusFile,
+                        workflow: "build",
+                        point: owed.point,
+                        value: owed.value,
+                        group: from === "verify" ? group : undefined,
+                    }).granted;
+                const ticked = route === "continue" && planText !== null
+                    ? tickDecisionTasks(planFile, readIf, file, from === "verify" ? group : undefined)
+                    : [];
+                ctx.emit({
+                    ...base,
+                    ticked,
+                    granted,
+                    challengeRound: state.round,
+                    challengeDone: state.done,
+                    route,
+                    record: route === "retry" && rerun.gateRerun ? rerun.rerunFrom : route,
+                    step: target,
+                    number: stepAt(target).number,
+                    subStep,
+                    gateRerun: rerun.gateRerun,
+                    rerunFrom: rerun.rerunFrom,
+                    recovery: false,
+                });
+                return EXIT.OK;
+            },
+        },
         pending: {
             summary: "List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item.",
             use: "workflow",
diff --git a/dist/commands/workflow/loops.js b/dist/commands/workflow/loops.js
index 86b2b69f3..f29c864e8 100644
--- a/dist/commands/workflow/loops.js
+++ b/dist/commands/workflow/loops.js
@@ -2,6 +2,7 @@
 // Kept apart from decisions.ts and status.ts so both can import it without an import cycle.
 export const LOOPS = {
     verify: {
+        workflow: "build",
         title: "Verify",
         check: "build-plan-verify",
         fix: "build-plan-gaps-remediate",
@@ -12,6 +13,7 @@ export const LOOPS = {
     },
     // The whole-feature check reopens after each clean round, so its loop starts there. Its allowance is `build.holistic`.
     holistic: {
+        workflow: "build",
         title: "Holistic verify",
         check: "build-plan-verify-holistic",
         fix: "build-plan-gaps-remediate-holistic",
@@ -21,12 +23,29 @@ export const LOOPS = {
         gateTitle: "Holistic gate",
     },
     tests: {
+        workflow: "build",
         title: "Tests",
         check: "build-run-tests",
         fix: "build-failure-diagnose",
         point: "tests",
     },
+    // The debug loop questions have no decision file: `decisions counts --loop=fix|soak` composes them.
+    fix: {
+        workflow: "debug",
+        title: "Fix",
+        check: "debug-run-tests",
+        fix: "debug-failure-remediate",
+        point: "fix",
+    },
+    soak: {
+        workflow: "debug",
+        title: "Soak",
+        check: "debug-run-tests",
+        fix: "debug-failure-soak",
+        point: "soak",
+    },
 };
+const buildLoops = () => Object.values(LOOPS).filter((l) => l.workflow === "build");
 /** Fix steps outside the build loops, and the test step each one's rounds are judged by. */
 const OTHER_FIX_TESTS = {
     "debug-failure-diagnose": "debug-run-tests",
@@ -51,7 +70,7 @@ export function fixTestStep(fix, group) {
     const other = OTHER_FIX_TESTS[fix];
     if (other !== undefined)
         return other;
-    const loop = Object.values(LOOPS).find((l) => l.fix === fix);
+    const loop = buildLoops().find((l) => l.fix === fix);
     if (loop === undefined)
         return undefined;
     return loop.gate === undefined ? loop.check : loopGateStep(loop, group);
@@ -62,6 +81,6 @@ export function fixTestStep(fix, group) {
  * Undefined for a loop with no gate, whose test step is the check itself.
  */
 export function gatedCheckStep(fix) {
-    const loop = Object.values(LOOPS).find((l) => l.fix === fix);
+    const loop = buildLoops().find((l) => l.fix === fix);
     return loop?.gate === undefined ? undefined : loop.check;
 }
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index ca285db0e..c4822592f 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -10,7 +10,8 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { fold, parseStatusLines, } from "../../ledgers/status.js";
-import { CommandError } from "../lib.js";
+import { CommandError, runGit } from "../lib.js";
+import { parsePlanBlocks } from "./plan-blocks.js";
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
 export const EXIT_NO_STATUS = 3;
 /** Splits a decision file before each `**Q{n} — ` item line. */
@@ -321,7 +322,7 @@ export function itemProblem(text, loop) {
         const offersStop = loop.options.includes("Stop");
         const offersDecide = loop.options.includes("Decide");
         if ((own > 0 && offersStop) || (own === 0 && offersDecide))
-            return "the `decision-counts` row's loop question was built for a different question count; re-run Decision Pause step 2's `decisions counts` block with the pause's own count flags, since the last row wins and a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`, the `Source changed` header from `--source-changed`), then check again; a resume does not re-run it, so there this ends in the Failure Path";
+            return "the `decision-counts` row's loop question was built for a different question count; re-run Decision Pause step 2's `decisions counts` block with the pause's own count flags, since the last row wins and a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`), then check again; a resume does not re-run it, so there this ends in the Failure Path";
     }
     for (const part of text.split(ITEM_SPLIT).slice(1)) {
         const n = Number(/^\*\*Q(\d+) — /.exec(part)?.[1] ?? 0);
@@ -403,11 +404,12 @@ const ACCEPTED = /^Accept(?: \(assumed\))?(?:$|[ \t]+—)/;
 /**
  * The first fact that stops a settled pause from routing `continue`, or null when all five
  * hold: `From` is `verify` or `holistic`; every item is `Accept` or `Accept (assumed)`; the
- * loop question, when asked, is `Decide`; no `Gate: FAIL` header; and a `Source changed`
- * header that reads `false`. Headers count only in the header block, so a line inside an item
- * never stands in for one. A missing fact refuses; it is never guessed.
+ * loop question, when asked, is `Decide`; no `Gate: FAIL` header; and no source change since
+ * the verification. With `live`, `live.sourceChanged` is the repository's own reading
+ * (`sourceChangedSinceVerify`): `true` and `null` (unknown) refuse whatever the header says, and the
+ * header only has to be present. Without `live`, the header must read `false`. A missing fact refuses; it is never guessed.
  */
-export function skipProblem(source, rel) {
+export function skipProblem(source, rel, live) {
     const { read, rel: r, text } = sourceOf(source, rel);
     const { items, header, hasLoop } = foldDecision(read, r, undefined, text);
     const from = header.From;
@@ -431,10 +433,283 @@ export function skipProblem(source, rel) {
     const changed = header["Source changed"];
     if (changed === undefined)
         return "no Source changed header";
-    if (changed !== "false")
-        return `Source changed is "${changed}", not false`;
+    if (live === undefined)
+        return changed === "false" ? null : `Source changed is "${changed}", not false`;
+    if (live.sourceChanged === true)
+        return "source changed since the verification (git diff)";
+    if (live.sourceChanged === null || live.sourceChanged === undefined)
+        return "the applicable verification commit is missing or unresolvable, so run the full verification again";
     return null;
 }
+/**
+ * Whether a verify or holistic pause is answered in full: `From` is `verify` or `holistic`, it
+ * holds at least one gap item (any item besides the loop question), the loop question reads
+ * `Decide`, no `Gate: FAIL` header, no item is rejected, and every gap is `Accept` (with or
+ * without words) or, on a verify pause, `Fix now`. A pause with no `Fix now` also needs a
+ * `Source changed` header of `false`. Answer rows of every workflow count.
+ */
+export function settledPause(read, rel) {
+    const { items, header, hasLoop } = foldDecision(read, rel);
+    const from = header.From;
+    if (from !== "verify" && from !== "holistic")
+        return false;
+    const loop = loopItemOf(items, hasLoop);
+    const gaps = items.filter((i) => i !== loop);
+    if (gaps.length === 0)
+        return false;
+    if (loop !== undefined && !/^Decide\b/.test(loop.decision ?? ""))
+        return false;
+    if (/^FAIL\b/.test(header.Gate ?? ""))
+        return false;
+    const fixNow = (i) => from === "verify" && /^Fix now\b/.test(i.decision ?? "");
+    if (gaps.some((i) => i.rejected))
+        return false;
+    if (!gaps.every((i) => fixNow(i) || /^Accept\b/.test(i.decision ?? "")))
+        return false;
+    return gaps.some(fixNow) || header["Source changed"] === "false";
+}
+/** `settledPause`, the one rule `summary.ts`, `decisions` and `steps` share. */
+export const isPauseSettled = (read, rel) => settledPause(read, rel);
+/**
+ * `gateRerun` read from a pause as its last `decision-counts` row saw it: the rows after that row
+ * (answers) are dropped, so a settled `retry` pause still reports the gate re-run it answered.
+ */
+export function gateRerunAtCounts(read, rel) {
+    const text = read(rel);
+    const statusRel = path.join(path.dirname(rel), "status.jsonl");
+    const rows = decisionRows(read, rel);
+    const lastCounts = rows.map((r) => r.type).lastIndexOf("decision-counts");
+    if (text === null)
+        return { gateRerun: false, rerunFrom: null };
+    if (lastCounts < 0) {
+        // An old file is read as written: its pre-answer state is the text with every `Decision:` line gone.
+        const header = decisionHeader(text);
+        if (!isOldLayout(read, rel, header, rows))
+            return { gateRerun: false, rerunFrom: null };
+        return gateRerun({ gate: header.Gate ?? null, status: "OPEN", from: header.From ?? "" }, text.replace(/^Decision:.*\r?\n/gm, ""));
+    }
+    const kept = new Set(rows.slice(0, lastCounts + 1));
+    const status = statusRowsBeside(read, rel)
+        .filter((r) => !rows.includes(r) || kept.has(r))
+        .map((r) => JSON.stringify(r))
+        .join("\n");
+    const atCounts = (p) => (p === rel ? text : p === statusRel ? status : read(p));
+    const header = decisionFileHeader(atCounts, rel);
+    return gateRerun({ gate: header.Gate ?? null, status: pauseStatus(atCounts, rel), from: header.From ?? "" }, atCounts, rel);
+}
+/** The pause's own status, read from its folded items (an old file's written `Status:` line is not trusted). */
+export function foldedStatus(read, rel) {
+    return statusOf(decisionItems(read, rel), undecidedBesidesLoop(read, rel).hasLoop);
+}
+/**
+ * The first fact that stops a pause from routing: a file `pauseProblem` refuses, a question with no
+ * lettered options (an old file passes `pauseProblem` as written), or a question left open.
+ */
+export function routeProblem(read, rel) {
+    if (read(rel) === null)
+        return `${path.basename(rel)} does not exist`;
+    const refused = pauseProblem(read, rel);
+    if (refused !== null)
+        return refused;
+    const items = decisionItems(read, rel);
+    const bare = items.find((i) => i.options.length === 0);
+    if (bare !== undefined)
+        return `Q${bare.n} has no lettered options`;
+    if (items.length === 0)
+        return "the file holds no question";
+    const status = foldedStatus(read, rel);
+    return status === "OPEN" ? "the pause still has unanswered questions" : null;
+}
+/** Paths a code change is judged on: everything but plan logs and ledgers. */
+export const SOURCE_PATHS = [
+    ".",
+    ":(exclude)docs/plans",
+    ":(exclude)docs/*.jsonl",
+    ":(exclude).bkit/*.jsonl",
+];
+/** The checkout a status.jsonl under `docs/plans/` belongs to; `cwd` when it is elsewhere. */
+export function checkoutOf(file, cwd) {
+    const abs = path.resolve(cwd, file);
+    const at = abs.lastIndexOf(`${path.sep}docs${path.sep}plans${path.sep}`);
+    return at < 0 ? cwd : abs.slice(0, at);
+}
+/**
+ * Whether source changed since the applicable verification: the last `DONE` `build-plan-verify`
+ * row of `group` (`build-plan-verify-holistic` when `group` is null) names a commit, and git shows
+ * a tracked change or an untracked, non-ignored file against it. Null when the row, its
+ * `parentSha` or the commit is missing: the verification has to run again.
+ */
+export function sourceChangedSinceVerify(statusFile, cwd, group) {
+    if (!fs.existsSync(statusFile))
+        return null;
+    const parsed = parseStatusLines(fs.readFileSync(statusFile, "utf-8"), statusFile);
+    if ("line" in parsed)
+        return null;
+    const step = group === null ? "build-plan-verify-holistic" : "build-plan-verify";
+    const row = parsed.rows
+        .filter((r) => r.type === "step-done" &&
+        r.workflow === "build" &&
+        r.step === step &&
+        r.status === "DONE" &&
+        (group === null || r.group === group))
+        .at(-1);
+    const sha = row?.parentSha;
+    if (typeof sha !== "string" || !/^[0-9a-f]{7,64}$/i.test(sha))
+        return null;
+    const top = checkoutOf(statusFile, cwd);
+    if (!runGit(top, ["cat-file", "-e", `${sha}^{commit}`]).ok)
+        return null;
+    // The run's own log folder is never source, wherever it sits.
+    const logDir = path.relative(fs.realpathSync(top), fs.realpathSync(path.dirname(statusFile)));
+    const paths = [...SOURCE_PATHS, ...(logDir === "" ? [] : [`:(exclude)${logDir}`])];
+    const diff = runGit(top, ["diff", "--quiet", sha, "--", ...paths]);
+    if (!diff.ok)
+        return diff.stderr === "" ? true : null;
+    const untracked = runGit(top, ["ls-files", "--others", "--exclude-standard", "--", ...paths]);
+    if (!untracked.ok)
+        return null;
+    return untracked.stdout !== "";
+}
+/**
+ * Whether source changed since the verification a verify or holistic pause judged, read from git
+ * and the `status.jsonl` beside `decision`; null when the pause is neither or no applicable
+ * verification commit resolves.
+ */
+export function pauseSourceChanged(decision, cwd) {
+    if (!fs.existsSync(decision))
+        return null;
+    const header = decisionHeader(fs.readFileSync(decision, "utf-8"));
+    const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+    const statusFile = path.join(path.dirname(decision), "status.jsonl");
+    if (header.From === "holistic")
+        return sourceChangedSinceVerify(statusFile, cwd, null);
+    if (header.From !== "verify" || group === null)
+        return null;
+    return sourceChangedSinceVerify(statusFile, cwd, group);
+}
+/** The unticked tasks of the plan whose `**Round:**` meta names `round`: the build challenge's open tasks. */
+export function openChallengeTasks(text, round) {
+    return parsePlanBlocks(text)
+        .tasks.filter((t) => {
+        if (t.done)
+            return false;
+        const m = /\*\*Round:\*\*\s*([0-9][0-9,\s]*)/.exec(t.text);
+        return m !== null && m[1].split(",").some((r) => Number(r.trim()) === round);
+    })
+        .map((t) => t.task);
+}
+const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
+/** The `build-takeover` rows' task numbers and the `build-tests-red` entry keys of a status file. */
+function takeoverState(statusPath) {
+    const named = new Set();
+    const reds = new Set();
+    if (!fs.existsSync(statusPath))
+        return { named, reds };
+    const parsed = parseStatusLines(fs.readFileSync(statusPath, "utf-8"), statusPath);
+    if ("line" in parsed)
+        return { named, reds };
+    for (const r of parsed.rows) {
+        if (r.type !== "step-done" || r.workflow !== "build")
+            continue;
+        if (r.step === "build-takeover" && typeof r.task === "number")
+            named.add(r.task);
+        if (r.step === "build-tests-red" && typeof r.group === "number" && Array.isArray(r.tests))
+            for (const t of r.tests)
+                reds.add(JSON.stringify([t.task, t.test, t.testName]));
+    }
+    return { named, reds };
+}
+/**
+ * All takeover groups whose tests half has not run: the plan's unticked tasks a `build-takeover`
+ * row names, in ascending group order, holding a planned test with no `build-tests-red` entry.
+ */
+export function pendingTakeoverGroups(text, statusPath) {
+    const { named, reds } = takeoverState(statusPath);
+    const open = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
+    const out = [];
+    for (const group of [...new Set(open.map((t) => t.group))].sort((a, b) => a - b)) {
+        const mine = open.filter((t) => t.group === group);
+        const unrecorded = mine.some((t) => {
+            const tf = t.testFirst;
+            return (tf !== undefined &&
+                tf.malformed.length === 0 &&
+                tf.tests.some((x) => !reds.has(JSON.stringify([t.task, x.test, x.name]))));
+        });
+        if (unrecorded)
+            out.push({ group, tasks: mine.map((t) => t.task) });
+    }
+    return out;
+}
+/** The earliest takeover group with unrecorded red tests, else null. */
+export const pendingTakeoverGroup = (text, statusPath) => pendingTakeoverGroups(text, statusPath)[0] ?? null;
+/**
+ * The plan beside a run's status file: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` →
+ * `docs/plans/{YYYYMM}/{FID}-plan.md`.
+ */
+export function runPlanPath(statusFile) {
+    const logs = path.dirname(statusFile);
+    return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
+}
+/**
+ * The text of a run's plan: the plan beside its logs (`runPlanPath`), else `plan.md` one folder
+ * above a log folder kept outside `docs/plans`; null when neither exists.
+ */
+export function readRunPlan(statusFile) {
+    const flat = path.join(path.dirname(path.dirname(statusFile)), "plan.md");
+    for (const file of [runPlanPath(statusFile), flat])
+        if (fs.existsSync(file))
+            return { file, text: fs.readFileSync(file, "utf-8") };
+    return null;
+}
+/** Whether any takeover task a `build-takeover` row names is still unticked. */
+export function hasOpenTakeover(text, statusPath) {
+    const { named } = takeoverState(statusPath);
+    return parsePlanBlocks(text).tasks.some((t) => !t.done && named.has(t.task));
+}
+/** The task numbers of the items answered `Accept`, each named at the start of its title (`Task {N}`). */
+export function acceptedTaskNumbers(read, rel) {
+    return decisionItems(read, rel)
+        .filter((it) => it.decision !== null && /^Accept\b/.test(it.decision))
+        .map((it) => /^task\s+(\d+)\b/i.exec(it.title.trim()))
+        .filter((m) => m !== null)
+        .map((m) => Number(m[1]));
+}
+/**
+ * Ticks, once, the tasks a settled verify (its own `group`) or holistic pause accepted: each item
+ * answered `Accept` whose title starts `Task {N}` and whose task is in scope. Returns the numbers
+ * ticked, none for a pause with `Gate: FAIL`, another group or a `From` besides verify or holistic.
+ */
+export function tickDecisionTasks(planFile, read, rel, group) {
+    const header = decisionFileHeader(read, rel);
+    const from = header.From;
+    if ((from !== "verify" && from !== "holistic") || /^FAIL\b/.test(header.Gate ?? ""))
+        return [];
+    if (from === "verify" && (group === undefined || header.Group !== String(group)))
+        return [];
+    const text = fs.readFileSync(planFile, "utf-8");
+    const tasks = parsePlanBlocks(text).tasks.filter((t) => group === undefined || t.group === group);
+    const accepted = acceptedTaskNumbers(read, rel);
+    const lines = text.split(/\r?\n/);
+    const ticked = [];
+    for (const n of accepted) {
+        const task = tasks.find((t) => t.task === n);
+        if (task === undefined || ticked.includes(n))
+            continue;
+        for (let i = task.line - 1; i < task.end; i++) {
+            const box = TASK_BOX.exec(lines[i]);
+            if (box === null || Number(box[3]) !== n)
+                continue;
+            if (box[2] === " ") {
+                lines[i] = lines[i].replace(/^(\s*)- \[ \] /, "$1- [x] ");
+                ticked.push(n);
+            }
+            break;
+        }
+    }
+    if (ticked.length > 0)
+        fs.writeFileSync(planFile, lines.join(text.includes("\r\n") ? "\r\n" : "\n"));
+    return ticked;
+}
 /** The pauses whose `decisions counts` takes no flags, so a resume can write their row. */
 export const BARE_COUNT_QUESTIONS = ["CHALLENGE", "CHANGED_TESTS", "UNPROVEN"];
 /**
@@ -451,6 +726,52 @@ export function unwrittenPause(read, rel) {
         return false;
     return pauseProblem(read, rel) !== null || items.length === 0;
 }
+/**
+ * Whether a verify or holistic pause's finding snapshot is replaced: a later `DONE` verification
+ * of the same group (the whole build, for a holistic pause) than the pause's creation, which is its
+ * first `decision-counts` row, else its file's last write. Another group's result never replaces it.
+ */
+function supersededPause(read, rel, abs, header) {
+    const from = header.From;
+    if (from !== "verify" && from !== "holistic")
+        return false;
+    if (from === "verify" && !/^[0-9]+$/.test(header.Group ?? ""))
+        return false;
+    const counts = decisionRows(read, rel).find((r) => r.type === "decision-counts");
+    const made = counts === undefined ? fs.statSync(abs).mtimeMs : Date.parse(String(counts.at));
+    if (!Number.isFinite(made))
+        return false;
+    const step = from === "verify" ? "build-plan-verify" : "build-plan-verify-holistic";
+    return statusRowsBeside(read, rel).some((r) => r.type === "step-done" &&
+        r.workflow === "build" &&
+        r.step === step &&
+        r.status === "DONE" &&
+        (from === "holistic" || String(r.group) === header.Group) &&
+        Date.parse(String(r.at)) > made);
+}
+/**
+ * The highest decision number among the run's pause files a later verification replaced
+ * (`supersededPause`), 0 when none: a new pause takes the number after it and never overwrites it.
+ */
+export function supersededDecisionNumber(logDir, tree, workflow, run) {
+    if (!fs.existsSync(logDir))
+        return 0;
+    const name = new RegExp(`^${workflow}-decision-${run}-([0-9]+)\\.md$`);
+    let highest = 0;
+    for (const f of fs.readdirSync(logDir)) {
+        const m = name.exec(f);
+        if (m === null)
+            continue;
+        const rel = path.relative(tree, path.join(logDir, f));
+        const read = (r) => {
+            const abs = path.join(tree, r);
+            return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+        };
+        if (supersededPause(read, rel, path.join(logDir, f), decisionHeader(read(rel) ?? "")))
+            highest = Math.max(highest, Number(m[1]));
+    }
+    return highest;
+}
 /**
  * The highest-numbered `{workflow}-decision-{run}-{N}.md` in `logDir` whose header holds
  * `Status: OPEN`, or a `DECIDED` / `ASSUMED` file that none of the run's `{workflow}-decision`
@@ -482,6 +803,8 @@ export function openDecision(logDir, tree, workflow, run, finished = []) {
         const unfinished = (status === "DECIDED" || status === "ASSUMED") && !finished.includes(rel);
         if ((status !== "OPEN" && !unfinished) || unwrittenPause(read, rel))
             continue;
+        if (workflow === "build" && supersededPause(read, rel, path.join(logDir, f), header))
+            continue;
         const counted = decisionRows(read, rel).some((r) => r.type === "decision-counts");
         const questions = pauseProblem(read, rel) === null ? items.length : 0;
         const num = (key) => {
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index c0d958e40..460a372e9 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -9,7 +9,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { activeDoneSteps, validateCiSelection, ciSelectionIdentity, allRunsDoneSteps, appendLine, ENGINE_ROW_TYPES, fold, lastDoneStepAllRuns, lastRun, parseStatusLines, repeatStrategy, runNumber, runOrStepField, statusTimestamp, } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, parseJson, resolveActiveRun, statusLocation, worktreeFingerprint, writeInvocation, } from "../lib.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
-import { gateRerun, openDecision } from "./open-decision.js";
+import { gateRerun, hasOpenTakeover, openDecision, readRunPlan, sourceChangedSinceVerify, } from "./open-decision.js";
 import { WORKFLOW_STEPS, isResumable, resumePoint } from "./step-table.js";
 // ---------------------------------------------------------------------------
 // Shared with counters / steps
@@ -337,6 +337,58 @@ function oneOf(v, allowed, flag) {
 // ---------------------------------------------------------------------------
 // Command
 // ---------------------------------------------------------------------------
+/** The decision rows' prior verification step names, by scope. */
+const HOLISTIC_STEPS = new Set([
+    "build-plan-verify-holistic",
+    "build-holistic-gate",
+    "build-plan-gaps-remediate-holistic",
+]);
+/**
+ * Whether the verification an open or just-recorded pause relied on has no commit to compare with:
+ * the full group or whole-build verification has to run again. Null when the verification commit
+ * resolves or no pause relies on one. `target` is the verify step that runs again.
+ */
+function verificationRecovery(runs, point, open, file, root) {
+    let scope = null;
+    let group = null;
+    let pauseFile = null;
+    if (open !== null && (open.from === "verify" || open.from === "holistic")) {
+        scope = open.from === "verify" ? "group" : "build";
+        group = open.from === "verify" ? open.group : null;
+        pauseFile = open.file;
+    }
+    else if (open === null && point.after === "build-decision") {
+        const steps = lastRun(runs, "build")?.steps ?? [];
+        const decision = steps.filter((s) => s.step === "build-decision" && s.status === "DONE").at(-1);
+        if (decision?.route !== "continue")
+            return null;
+        const known = new Set(WORKFLOW_STEPS.build.map((s) => s.step));
+        const prior = steps
+            .slice(0, steps.lastIndexOf(decision))
+            .filter((s) => s.status === "DONE" && s.step !== "build-decision" && known.has(s.step))
+            .at(-1);
+        if (prior === undefined)
+            return null;
+        scope = HOLISTIC_STEPS.has(prior.step) ? "build" : "group";
+        group = scope === "group" ? (prior.group ?? point.group) : null;
+    }
+    if (scope === null || (scope === "group" && group === null))
+        return null;
+    // Only a log inside a git checkout names commits that can be compared.
+    const inside = (p) => fs.realpathSync(p);
+    if (!inside(path.dirname(file)).startsWith(inside(root) + path.sep))
+        return null;
+    if (git(root, ["rev-parse", "--git-dir"]) === null)
+        return null;
+    if (sourceChangedSinceVerify(file, root, group) !== null)
+        return null;
+    return {
+        file: pauseFile,
+        scope,
+        group,
+        target: scope === "group" ? "build-plan-verify" : "build-plan-verify-holistic",
+    };
+}
 export const statusCommand = {
     noun: "status",
     summary: "Read and annotate a workflow's status.jsonl.",
@@ -690,6 +742,7 @@ export const statusCommand = {
                 active: "whether the latest run is this workflow, still IN_PROGRESS",
                 challengeRound: "build: the round Step 11's challenge runs as (1 up to bkit.workflows.build.challenge.maxAttempts), from the build-challenge rows' round field; null for other workflows",
                 challengeDone: "build: true once the last allowed challenge round has merged, so Step 11 goes on to Step 12; null for other workflows",
+                verificationRecovery: "build: {file, scope: group|build, group} when the open pause, or the recorded continue the run resumes after, relied on a verification whose commit is missing or unresolvable (step and number then name the full verification, or Step 7 while a takeover task is unticked); null otherwise",
                 gateRerun: "true when the active run's open decision file (as `workflows start` prints it in openDecision) has a Gate: FAIL header, Status: OPEN, From verify, holistic or tests, and the loop question as its only undecided question: re-run that gate instead of asking again; else false",
                 rerunFrom: "verify | holistic | tests: the open decision file's From header, the check whose gate re-runs; null when gateRerun is false",
                 questions: "the number of questions in the active run's open decision file (the loop question included; 0 while its text or its missing decision-counts row fails decisions check), or null when no decision is open",
@@ -710,22 +763,43 @@ export const statusCommand = {
                 const root = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                 const challengeMax = readBkitConfig(root).asks["build.challenge"].max;
                 const runs = fs.existsSync(file) ? readRuns(file) : [];
-                const point = resumePoint(runs, workflow, challengeMax);
-                const current = point.active ? lastRun(runs, workflow) : undefined;
+                const plan = workflow === "build" ? readRunPlan(file) : null;
+                const openTakeover = plan !== null && hasOpenTakeover(plan.text, file);
+                const resumed = resumePoint(runs, workflow, challengeMax, openTakeover);
+                const current = resumed.active ? lastRun(runs, workflow) : undefined;
                 const open = current === undefined
                     ? null
                     : openDecision(path.dirname(file), root, workflow, runNumber(runs, workflow), current.steps
                         .filter((s) => s.step === `${workflow}-decision`)
                         .flatMap((s) => s.artifacts));
+                const rerun = gateRerun(open, open === null
+                    ? ""
+                    : (rel) => {
+                        const abs = path.resolve(root, rel);
+                        return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+                    }, open?.file);
+                const buildStep = (step) => WORKFLOW_STEPS.build.find((s) => s.step === step);
+                const at = (step, extra) => {
+                    const entry = buildStep(step);
+                    return { ...resumed, step, number: entry.number, title: entry.title, ...extra };
+                };
+                const recovery = workflow === "build" && resumed.active
+                    ? verificationRecovery(runs, resumed, open, file, root)
+                    : null;
+                let point = resumed;
+                if (recovery !== null)
+                    point = at(openTakeover ? "build-plan-tasks" : recovery.target, {
+                        group: recovery.group ?? resumed.group,
+                    });
+                else if (rerun.gateRerun && rerun.rerunFrom === "holistic" && openTakeover)
+                    point = at("build-plan-tasks", {});
                 const round = debugTestRound(runs, workflow);
                 ctx.emit({
                     ...point,
-                    ...gateRerun(open, open === null
-                        ? ""
-                        : (rel) => {
-                            const abs = path.resolve(root, rel);
-                            return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
-                        }, open?.file),
+                    ...rerun,
+                    verificationRecovery: recovery === null
+                        ? null
+                        : { file: recovery.file, scope: recovery.scope, group: recovery.group },
                     questions: open?.questions ?? null,
                     counted: open?.counted ?? null,
                     ...round,
diff --git a/dist/commands/workflow/step-table.js b/dist/commands/workflow/step-table.js
index a6c03d791..37710b01b 100644
--- a/dist/commands/workflow/step-table.js
+++ b/dist/commands/workflow/step-table.js
@@ -200,6 +200,7 @@ export const DECISION_ROUTES = {
             verify: "build-plan-verify",
             holistic: "build-plan-verify-holistic",
             tests: "build-run-tests",
+            summary: "build-summary",
             // Try again: a verify loop goes on to its gaps fix (Step 9 or Step 10's), a tests loop to Step 13.
             retry: {
                 "build-plan-verify": "build-plan-gaps-remediate",
@@ -223,6 +224,31 @@ export const DECISION_ROUTES = {
         },
     },
 };
+/** The step a decision `route` leads to, given the step before the pause and any open takeover. */
+export function resolveDecisionTarget(workflow, route, priorStep, flags = {}) {
+    const table = DECISION_ROUTES[workflow];
+    if (table === undefined || !Object.hasOwn(table.routes, route))
+        return undefined;
+    const target = table.routes[route];
+    const resolved = typeof target === "string"
+        ? target
+        : priorStep === undefined
+            ? undefined
+            : Object.hasOwn(target, priorStep)
+                ? target[priorStep]
+                : undefined;
+    if (flags.openTakeover === true &&
+        (resolved === "build-plan-verify-holistic" ||
+            (route === "continue" && resolved === "build-challenge")))
+        return "build-plan-tasks";
+    return resolved;
+}
+/** The challenge state after a pause routed `route` from `from`: a challenge `fix` starts the next round. */
+export function nextChallengeState(state, max, from, route) {
+    if (from !== "challenge" || route !== "fix")
+        return state;
+    return { round: Math.min(state.round + 1, max), done: state.round >= max };
+}
 export const isResumable = (w) => w in WORKFLOW_STEPS;
 /** A completed numbered position, with build groups expanded in plan order. */
 export function runProgress(input) {
@@ -281,7 +307,7 @@ function challengeRound(steps, max) {
     return done.length === 0 ? 1 : Math.min(Math.max(...done) + 1, max);
 }
 /** Where `workflow`'s active run resumes; Step 1 when no run is active or no known step is DONE. */
-export function resumePoint(runs, workflow, challengeMax = CONFIG_DEFAULTS.asks["build.challenge"].max) {
+export function resumePoint(runs, workflow, challengeMax = CONFIG_DEFAULTS.asks["build.challenge"].max, openTakeover = false) {
     const table = WORKFLOW_STEPS[workflow];
     const retired = RETIRED_STEPS[workflow] ?? {};
     const decision = DECISION_ROUTES[workflow];
@@ -302,14 +328,13 @@ export function resumePoint(runs, workflow, challengeMax = CONFIG_DEFAULTS.asks[
     const routeOf = (s) => {
         if (decision === undefined || s.step !== decision.step)
             return undefined;
-        const route = decision.routes[String(s.route)];
-        if (typeof route !== "object")
-            return route;
         const prior = steps
             .slice(0, steps.lastIndexOf(s))
             .filter((r) => r.status === "DONE" && r.step !== decision.step && byStep.has(r.step))
             .at(-1);
-        return prior === undefined ? undefined : route[prior.step];
+        return resolveDecisionTarget(workflow, String(s.route), prior?.step, {
+            openTakeover,
+        });
     };
     const done = steps.filter((s) => s.status === "DONE" && (byStep.has(s.step) || s.step in retired || routeOf(s) !== undefined));
     const last = done.filter((s) => byStep.get(s.step)?.setup !== true).at(-1) ?? done.at(-1);
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index ec57da7c4..2871b7461 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -23,7 +23,7 @@ import { CommandError, EXIT, git, isSharedBranch, parseJson, repoRoot, runGit, }
 import { activeRunStart, savedPointLimit } from "./counters.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
-import { skipProblem } from "./open-decision.js";
+import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
 import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
@@ -1107,17 +1107,20 @@ const list = (v) => v ?? [];
  * A build decision row may say `route=continue` only when `bkit decisions skip` would pass
  * its decision file (the step's first artifact): the same `skipProblem` rule, read here.
  */
-function continueCheck(cwd, decisionFile) {
+function continueCheck(cwd, decisionFile, statusFile) {
     const check = "route=continue";
     if (decisionFile === undefined)
         return { check, ok: false, detail: "no decision file: pass it as the first --artifact" };
     const read = readTextFile(path.resolve(cwd, decisionFile));
     if (!read.ok)
         return { check, ok: false, detail: `${decisionFile} is missing or unreadable` };
+    const header = decisionHeader(read.text);
+    const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+    const sourceChanged = sourceChangedSinceVerify(statusFile, cwd, header.From === "holistic" ? null : group);
     const problem = skipProblem((rel) => {
         const text = readTextFile(path.resolve(cwd, rel));
         return text.ok ? text.text : null;
-    }, decisionFile);
+    }, decisionFile, { sourceChanged });
     return problem === null
         ? { check, ok: true, detail: `${decisionFile} passes decisions skip` }
         : { check, ok: false, detail: `${decisionFile}: ${problem}` };
@@ -1463,7 +1466,7 @@ async function finish(ctx) {
     if (missing.length)
         pre.push({ check: "status row", ok: false, detail: `row would miss ${missing.join(", ")}` });
     if (workflow === "build" && step === "build-decision" && extras.route === "continue")
-        pre.push(continueCheck(ctx.cwd, artifacts[0]));
+        pre.push(continueCheck(ctx.cwd, artifacts[0], file));
     if (pre.some((c) => !c.ok)) {
         for (const c of pre.filter((x) => !x.ok))
             ctx.log(`${c.check}: ${c.detail}`);
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 89b912b70..9339d407e 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -4,7 +4,7 @@
 // disk and passes `read` for the log files.
 import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
-import { decisionFileHeader, decisionItems, gateRerun, pauseStatus, unwrittenPause, } from "./open-decision.js";
+import { decisionFileHeader, decisionItems, gateRerun, pauseStatus, settledPause, unwrittenPause, } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { parseJson } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
@@ -502,24 +502,12 @@ export function buildSummary(input) {
                 const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
                 if (rule.grouped && group === undefined)
                     continue;
-                const items = decisionItems(read, rel, "build");
-                const gaps = items.filter((i) => i.title !== rule.loop);
-                const loop = items.filter((i) => i.title === rule.loop);
-                if (gaps.length === 0)
-                    continue;
-                const loopAnswered = (d) => rule.loopDecide ? /^Decide\b/.test(d ?? "") : d !== null;
-                if (!loop.every((i) => loopAnswered(i.decision)))
+                if (!settledPause(read, rel))
                     continue;
+                const gaps = decisionItems(read, rel, "build").filter((i) => i.title !== rule.loop);
                 const fixes = rule.fixNow ? gaps.filter((i) => /^Fix now\b/.test(i.decision ?? "")) : [];
-                if (!gaps.every((i) => fixes.includes(i) || /^Accept\b/.test(i.decision ?? "")))
-                    continue;
                 let how = "every item accepted";
-                if (fixes.length === 0) {
-                    const source = header["Source changed"];
-                    if (source !== undefined && source !== "false")
-                        continue;
-                }
-                else {
+                if (fixes.length > 0) {
                     const fixTasks = fixes.map((i) => tasks.find((t) => t.task === i.fixTask));
                     if (fixTasks.some((t) => t === undefined || !taskVerified(input, t, index)))
                         continue;
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index 590635cfe..a60480074 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -16,12 +16,12 @@ import * as path from "node:path";
 import { parseJson } from "../../shared/json.js";
 import { CommandError, EXIT, git, runGit } from "../lib.js";
 import { EXIT_DIFF_FAILED, fetchRemoteRef } from "./branches.js";
-import { decisionFileHeader, decisionItems } from "./open-decision.js";
+import { acceptedTaskNumbers, decisionFileHeader, pendingTakeoverGroup, pendingTakeoverGroups, } from "./open-decision.js";
 const DIFF_BASE = "origin/dev";
 import { codeSpan, derivedTestMatrix, NO_MARKERS_REASON, parsePlanBlocks, TAKEOVER_GROUP_TITLE, testTier, } from "./plan-blocks.js";
 import { positiveInt, readStatusRows, str } from "./status.js";
 import { writeStepRow } from "./steps.js";
-import { checkPlanText, doneTasks, readTestFirst, redEntries, redKey, planCaps, sameTestName, TAKEOVER_STEP, } from "./tests.js";
+import { checkPlanText, doneTasks, redEntries, redKey, planCaps, sameTestName, TAKEOVER_STEP, } from "./tests.js";
 /** A task's heading line: the box and the number the tick addresses. */
 const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
 /** A `tests green` report's gap line: `- Task {N} \`{kind}\` — …`. */
@@ -197,34 +197,6 @@ function takeoverRows(statusPath) {
         name: r.name,
     }));
 }
-/**
- * All takeover groups whose tests half has not run: the plan's tasks a `build-takeover`
- * row names, in ascending group order, holding at least one planned test with no
- * `tests red` entry.
- */
-function pendingTakeoverGroups(text, statusPath) {
-    const named = new Set(takeoverRows(statusPath).map((r) => r.task));
-    const tasks = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
-    const openTasks = new Set(tasks.map((t) => t.task));
-    const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => a - b);
-    const reds = redEntries(statusPath, "build");
-    const out = [];
-    for (const group of groups) {
-        const open = readTestFirst(text, group).some((s) => openTasks.has(s.task) &&
-            s.kind === "test" &&
-            s.tests.some((t) => !reds.has(redKey(s.task, t.test, t.name))));
-        if (open)
-            out.push({ group, tasks: tasks.filter((t) => t.group === group).map((t) => t.task) });
-    }
-    return out;
-}
-/**
- * The earliest takeover group whose tests half has not run, or null when every takeover
- * group's tests are recorded.
- */
-function pendingTakeovers(text, statusPath) {
-    return pendingTakeoverGroups(text, statusPath)[0] ?? null;
-}
 /** A plan line's text: one line, no backticks or pipes, so it never breaks a field or a table cell. */
 const planWords = (s) => s.replace(/\s+/g, " ").replace(/[`|]/g, "'").trim();
 /** Task-heading pattern written for engine-allocated pure takeover tasks. */
@@ -586,12 +558,7 @@ export const tasksCommand = {
                     const problem = decisionProblem(decisionFileHeader(readDecision, decisionFile), group);
                     if (problem !== null)
                         throw new CommandError(EXIT.USAGE, `--decision ${decisionArg}: ${problem}, so nothing is ticked`);
-                    // A title names its task only at its start (`Task {N}`): a gap that mentions a task elsewhere ticks nothing.
-                    const accepted = decisionItems(readDecision, decisionFile)
-                        .filter((it) => it.decision !== null && /^Accept\b/.test(it.decision))
-                        .map((it) => /^task\s+(\d+)\b/i.exec(it.title.trim()))
-                        .filter((m) => m !== null)
-                        .map((m) => Number(m[1]));
+                    const accepted = acceptedTaskNumbers(readDecision, decisionFile);
                     named = [
                         ...(named ?? []),
                         ...accepted.filter((n) => candidates.some((t) => t.task === n)),
@@ -722,7 +689,7 @@ export const tasksCommand = {
                 if (ctx.flags.pending !== true)
                     throw new CommandError(EXIT.USAGE, "tasks takeover only reads, with --pending: steps finish adds the takeover tasks");
                 const plan = readPlan(ctx.cwd, planArg);
-                const pending = pendingTakeovers(plan.text, path.resolve(ctx.cwd, statusArg));
+                const pending = pendingTakeoverGroup(plan.text, path.resolve(ctx.cwd, statusArg));
                 if (pending !== null)
                     ctx.log(`takeover group ${pending.group} has tests to record: TASK ${pending.tasks.join(", ")}`);
                 ctx.emit({ plan: planArg, pending });
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index bf292234e..5a904df64 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -472,14 +472,7 @@ export function redEntries(file, workflow, group) {
         }
     return out;
 }
-/**
- * The plan beside a run's status file: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` →
- * `docs/plans/{YYYYMM}/{FID}-plan.md`.
- */
-export function runPlanPath(statusFile) {
-    const logs = path.dirname(statusFile);
-    return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
-}
+export { runPlanPath } from "./open-decision.js";
 /**
  * The lock's baseline per planned test, from the status rows in order: every `build-tests-red`
  * entry (a proven red is never replaced by an unproven result for the same lines); the latest
diff --git a/docs/capabilities.md b/docs/capabilities.md
index ef9dfc461..4d2c4c94e 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2206 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2216 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -134,7 +134,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|541| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
@@ -278,8 +278,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>49 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>4 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>92 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_counters["counters<br/>30 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>28 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_counters["counters<br/>28 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>29 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>58 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
@@ -288,7 +288,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>137 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>7 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>41 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>52 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>57 symbols · 1 files"]
@@ -369,6 +369,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_branches -->|28| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|28| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_decisions -->|27| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_status -->|27| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
@@ -379,7 +380,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tests -->|23| n_bkit_core_engine_commands_workflow_junit
-  n_bkit_core_engine_commands_workflow_decisions -->|23| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_summary_findings -->|23| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_checks_after_tools -->|22| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_commands_workflow_steps -->|22| n_bkit_core_engine_commands_workflow_tests
@@ -464,6 +464,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_open_decision -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runs -->|11| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
@@ -495,7 +496,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_uninstall -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
-  n_bkit_core_engine_commands_workflow_open_decision -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
@@ -549,6 +549,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_plans -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_shared_json
+  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
@@ -965,6 +966,7 @@ flowchart LR
   linkStyle 247 stroke:#59636e80,stroke-width:2px
   linkStyle 248 stroke:#59636e80,stroke-width:2px
   linkStyle 249 stroke:#59636e80,stroke-width:2px
+  linkStyle 250 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
