diff --git a/.bkit/cli.md b/.bkit/cli.md
index 25efa78f8..67b545457 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -179,7 +179,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
-| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written. |
+| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
 | `pending` | workflow | **`--fid`** **`--month`** `--root` `--defer` | List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item. |
 
 ### `disk`
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 761be6e28..f56228384 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -179,7 +179,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
-| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written. |
+| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
 | `pending` | workflow | **`--fid`** **`--month`** `--root` `--defer` | List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item. |
 
 ### `disk`
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index f18b742f4..6cd905e17 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -1869,11 +1869,12 @@ describe("bkit decisions counts", () => {
   it("recommends Try again when the last round made progress", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 2);
-    const r = await countsAt(
-      root,
-      out,
-      roundsAt(root, logs, [5, 2], { changeCode: true, dirty: true }),
-    );
+    const status = roundsAt(root, logs, [5, 2], { changeCode: true });
+    // The verify step's own commit, then a committed source change after it.
+    commitAll(root, "verify step");
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 99;\n");
+    commitAll(root, "fix");
+    const r = await countsAt(root, out, status);
     expect(r.code).toBe(0);
     const rows = countsRows(logs);
     expect(rows[0]).toMatchObject({ sourceChanged: true, loop: { recommended: "Try again" } });
@@ -4276,6 +4277,28 @@ describe("bkit decisions route", () => {
       number: 11,
     });
   });
+
+  it("decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write", async () => {
+    const settled = pauseText({ from: "verify", loop: "B", items: ACCEPT });
+    expect(settled).toContain("From: verify\nGroup: 1\n");
+    const variants: Array<[name: string, pause: string]> = [
+      ["From line removed", settled.replace("From: verify\n", "")],
+      ["From: Verify", settled.replace("From: verify\n", "From: Verify\n")],
+      ["Group line removed on From: verify", settled.replace("Group: 1\n", "")],
+    ];
+    for (const [name, pause] of variants) {
+      for (const extra of [[], ["--rerun"]]) {
+        const label = `${name} ${extra.join(" ")}`.trim();
+        const f = fixture({ pause });
+        const before = f.bytes();
+        const r = await f.route(...extra);
+        expect(r.code, label).toBe(2);
+        expect(r.json?.route, label).not.toBe("tests");
+        expect(f.bytes(), label).toEqual(before);
+        expect(f.allowances(), label).toEqual([]);
+      }
+    }
+  });
 });
 
 describe("bkit decisions route with missing verification evidence", () => {
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 3b2c1a77e..dc90b9cd1 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -170,6 +170,9 @@ function readBaseCheck(file: string): BaseCheck {
 /** Exit code: `check` refused the orchestrator's decision file. */
 export const EXIT_BAD_DECISION = 6;
 
+/** The `From` headers `decisions route` routes; any other exits 2. */
+const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary"] as const;
+
 /** A decision file's text, or null when the path is missing. */
 const readIf = (file: string): string | null =>
   fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
@@ -1153,7 +1156,7 @@ export const decisionsCommand: CommandSpec = {
     },
     route: {
       summary:
-        "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written.",
+        "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written.",
       use: "workflow",
       flags: [
         { name: "file", type: "string", required: true, help: "the decision file" },
@@ -1207,6 +1210,16 @@ export const decisionsCommand: CommandSpec = {
         const header = decisionFileHeader(readIf, file);
         const from = header.From ?? "";
         const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
+        if (!(ROUTE_FROMS as readonly string[]).includes(from))
+          throw new CommandError(
+            EXIT.USAGE,
+            `${path.basename(file)}: From must be one of ${ROUTE_FROMS.join(", ")}, not "${header.From ?? ""}"`,
+          );
+        if (from === "verify" && group === undefined)
+          throw new CommandError(
+            EXIT.USAGE,
+            `${path.basename(file)}: a From: verify pause needs a numeric Group`,
+          );
         const plan = readRunPlan(statusFile);
         const planFile = plan?.file ?? runPlanPath(statusFile);
         const planText = plan?.text ?? null;
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 1de6018c9..92caa8abe 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -842,4 +842,39 @@ describe("pause settlement and live source change", () => {
     const saved = rowDir(orchestratorFile(), [startRow(true), countsRow({ gate: undefined })]);
     expect(skipProblem(saved.read, saved.rel, { sourceChanged: null })).not.toBeNull();
   });
+
+  /**
+   * `repo()` after a verify step: commit A (the row's `parentSha`) is the base commit, and the
+   * step's own whole-tree commit B carries the verify row plus a gate report the verification wrote.
+   */
+  function verifiedRepo() {
+    const r = repo();
+    r.write([startRow(true), r.verify({})]);
+    fs.mkdirSync(path.join(r.root, "reports"), { recursive: true });
+    fs.writeFileSync(path.join(r.root, "reports/junit.xml"), "<testsuites/>\n");
+    r.git("add", "-A");
+    r.git("commit", "-q", "-m", "chore(7-x): plan-verify attempt 1");
+    expect(r.git("status", "--porcelain")).toBe("");
+    return r;
+  }
+
+  it("sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha", () => {
+    const r = verifiedRepo();
+    expect(r.git("rev-parse", "HEAD^")).toBe(r.sha);
+    expect(r.git("show", "--name-only", "--format=", "HEAD")).toContain("reports/junit.xml");
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
+  });
+
+  it("sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit", () => {
+    const r = verifiedRepo();
+    // Working-tree noise never counts: an untracked code file and an uncommitted edit.
+    fs.writeFileSync(path.join(r.root, "src/new.ts"), "export const n = 1;\n");
+    fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
+
+    // A committed code change after the verify step's commit does count.
+    r.git("add", "src/a.ts");
+    r.git("commit", "-q", "-m", "fix: change a");
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(true);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 92d7056a0..effb93cef 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -634,10 +634,12 @@ export function checkoutOf(file: string, cwd: string): string {
 }
 
 /**
- * Whether source changed since the applicable verification: the last `DONE` `build-plan-verify`
- * row of `group` (`build-plan-verify-holistic` when `group` is null) names a commit, and git shows
- * a tracked change or an untracked, non-ignored file against it. Null when the row, its
- * `parentSha` or the commit is missing: the verification has to run again.
+ * Whether source changed since the applicable verification: a code file (`SOURCE_PATHS`, as
+ * `branches scan-diff --code`) changed in a commit between the verify step's own commit and HEAD.
+ * The step's commit is the first one after the row's `parentSha` that holds the last `DONE`
+ * `build-plan-verify` row of `group` (`build-plan-verify-holistic` when `group` is null); a row no
+ * commit holds yet is measured from its `parentSha`. Untracked and uncommitted files never count.
+ * Null when the row, its `parentSha` or that commit is missing: the verification has to run again.
  */
 export function sourceChangedSinceVerify(
   statusFile: string,
@@ -662,14 +664,39 @@ export function sourceChangedSinceVerify(
   if (typeof sha !== "string" || !/^[0-9a-f]{7,64}$/i.test(sha)) return null;
   const top = checkoutOf(statusFile, cwd);
   if (!runGit(top, ["cat-file", "-e", `${sha}^{commit}`]).ok) return null;
+  const real = fs.realpathSync(top);
+  const statusRel = path.relative(real, fs.realpathSync(statusFile));
+  const stepCommit = rowCommit(top, sha, statusRel, JSON.stringify(row)) ?? sha;
   // The run's own log folder is never source, wherever it sits.
-  const logDir = path.relative(fs.realpathSync(top), fs.realpathSync(path.dirname(statusFile)));
+  const logDir = path.relative(real, fs.realpathSync(path.dirname(statusFile)));
   const paths = [...SOURCE_PATHS, ...(logDir === "" ? [] : [`:(exclude)${logDir}`])];
-  const diff = runGit(top, ["diff", "--quiet", sha, "--", ...paths]);
-  if (!diff.ok) return diff.stderr === "" ? true : null;
-  const untracked = runGit(top, ["ls-files", "--others", "--exclude-standard", "--", ...paths]);
-  if (!untracked.ok) return null;
-  return untracked.stdout !== "";
+  const diff = runGit(top, ["diff", "--quiet", stepCommit, "HEAD", "--", ...paths]);
+  if (diff.ok) return false;
+  return diff.stderr === "" ? true : null;
+}
+
+/**
+ * The first commit after `parentSha` on HEAD's ancestry whose `statusRel` holds the row `row`
+ * (its JSON): the step's own commit. Null when no such commit exists.
+ */
+function rowCommit(top: string, parentSha: string, statusRel: string, row: string): string | null {
+  const commits = runGit(top, [
+    "rev-list",
+    "--reverse",
+    "--ancestry-path",
+    `${parentSha}..HEAD`,
+    "--",
+    statusRel,
+  ]);
+  if (!commits.ok) return null;
+  for (const c of commits.stdout.split("\n").filter(Boolean)) {
+    const blob = runGit(top, ["show", `${c}:${statusRel}`]);
+    if (!blob.ok) continue;
+    const parsed = parseStatusLines(blob.stdout, statusRel);
+    if ("line" in parsed) continue;
+    if (parsed.rows.some((r) => JSON.stringify(r) === row)) return c;
+  }
+  return null;
 }
 
 /**
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 5fb1098d0..9192e93c8 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -1932,6 +1932,124 @@ describe("bkit steps finish", () => {
     expect(clean.json.row).toMatchObject({ step: "build-decision", route: "continue" });
   });
 
+  it("steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause", async () => {
+    const cwd = repo();
+    const header = (status: string, attempt: number) => [
+      `Status: ${status}`,
+      "Question: VERIFY",
+      "From: verify",
+      "Pause step: 9",
+      "Group: 1",
+      `Verify attempt: ${attempt}`,
+      "Plan: docs/plans/x-plan.md",
+      "",
+    ];
+    // The first pause was left OPEN; a later verification (attempt 2) replaced its findings.
+    write(
+      cwd,
+      "logs/build-decision-1-1.md",
+      [
+        ...header("OPEN", 1),
+        "**Q1 — Task 3 gap:** accept it?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — minor",
+        "",
+      ].join("\n"),
+    );
+    // The new pause that counters derive named after the superseded one, already answered.
+    write(
+      cwd,
+      "logs/build-decision-1-2.md",
+      [
+        ...header("DECIDED", 2),
+        "**Q1 — Task 4 gap:** accept it?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: B) Fix now — real gap",
+        "Decision: Fix now — real gap",
+        "",
+      ].join("\n"),
+    );
+    const rows = [
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify",
+        status: "DONE",
+        at: "2026-10-01T00:10:00Z",
+        artifacts: [],
+        parentSha: git(cwd, "rev-parse", "HEAD"),
+        group: 1,
+        attempt: 1,
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:20:00Z",
+        file: "logs/build-decision-1-1.md",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify",
+        status: "DONE",
+        at: "2026-10-01T00:30:00Z",
+        artifacts: [],
+        parentSha: git(cwd, "rev-parse", "HEAD"),
+        group: 1,
+        attempt: 2,
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:40:00Z",
+        file: "logs/build-decision-1-2.md",
+      },
+    ];
+    const statusText = rows.map((r) => JSON.stringify(r)).join("\n") + "\n";
+    write(cwd, "logs/status.jsonl", statusText);
+
+    const derived = await run(cwd, [
+      "counters",
+      "derive",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-decision",
+      "--position=next",
+    ]);
+    expect(derived.code).toBe(0);
+    expect(derived.json).toMatchObject({ value: 2, count: 0 });
+
+    const r = await run(cwd, [
+      ...FINISH,
+      "--step=build-decision",
+      "--attempt-of=build-decision:next",
+      "--artifact=logs/build-decision-1-<attempt>.md",
+      "--field=route=verify",
+      "--commit=none",
+    ]);
+    expect(r.err).not.toContain("build-decision-1-2.md");
+    expect(r.code).toBe(0);
+    expect(r.json.attempt).toBe(2);
+    expect(r.json.row).toMatchObject({
+      step: "build-decision",
+      route: "verify",
+      attempt: 2,
+      artifacts: ["logs/build-decision-1-2.md"],
+    });
+    const written = fs
+      .readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")
+      .split("\n")
+      .filter((l) => l.includes('"step":"build-decision"'));
+    expect(written).toHaveLength(1);
+    expect(JSON.parse(written[0]!)).toMatchObject({
+      attempt: 2,
+      artifacts: ["logs/build-decision-1-2.md"],
+    });
+  });
+
   it("reads the agent's header, derives the attempt, writes and commits the row, prints the comment", async () => {
     const cwd = repo();
     const before = git(cwd, "rev-parse", "HEAD");
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 7cfc59bab..f9f0e27d7 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -48,7 +48,12 @@ import { activeRunStart, savedPointLimit } from "./counters.js";
 import type { AskPoint } from "../../shared/settings.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
-import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
+import {
+  decisionHeader,
+  skipProblem,
+  sourceChangedSinceVerify,
+  supersededDecisionNumber,
+} from "./open-decision.js";
 import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
@@ -1134,9 +1139,11 @@ const POSITIONS = ["next", "current", "count"] as const;
 
 /**
  * `<step>:<next|current|count>[:all]` → the counter it names, from the active run, or
- * from every run of the workflow with `:all`.
+ * from every run of the workflow with `:all`. `build-decision:next` in a build run never names
+ * a pause file a later verification superseded, as `counters derive` does.
  */
 function derivedCounter(
+  cwd: string,
   file: string,
   workflow: string,
   spec: string,
@@ -1162,7 +1169,11 @@ function derivedCounter(
       `${step}: no DONE row in the active run — the step's own row is missing`,
     );
   }
-  return position === "next" ? count + 1 : count;
+  if (position !== "next") return count;
+  if (step !== "build-decision" || workflow !== "build" || !fs.existsSync(file)) return count + 1;
+  const tree = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+  const run = runNumber(readRuns(file), "build");
+  return Math.max(count + 1, supersededDecisionNumber(path.dirname(file), tree, "build", run) + 1);
 }
 
 /** The first `DONE …: description — …` line of a log, as a commit-subject fragment. */
@@ -1390,6 +1401,12 @@ function continueCheck(cwd: string, decisionFile: string | undefined, statusFile
   if (!read.ok) return { check, ok: false, detail: `${decisionFile} is missing or unreadable` };
   const header = decisionHeader(read.text);
   const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+  if (header.From === "verify" && group === null)
+    return {
+      check,
+      ok: false,
+      detail: `${decisionFile}: a From: verify pause needs a numeric Group`,
+    };
   const sourceChanged = sourceChangedSinceVerify(
     statusFile,
     cwd,
@@ -1536,10 +1553,10 @@ async function finish(ctx: RunContext): Promise<number> {
   let attempt: number | undefined;
   let derived = false;
   if (f.attemptOf !== undefined) {
-    attempt = derivedCounter(file, workflow, String(f.attemptOf), group);
+    attempt = derivedCounter(ctx.cwd, file, workflow, String(f.attemptOf), group);
     derived = true;
   } else if (f.attempt === "next") {
-    attempt = derivedCounter(file, workflow, `${step}:next`, group);
+    attempt = derivedCounter(ctx.cwd, file, workflow, `${step}:next`, group);
     derived = true;
   } else {
     attempt = nonNegativeInt(f.attempt, "attempt");
@@ -1549,7 +1566,7 @@ async function finish(ctx: RunContext): Promise<number> {
     const eq = spec.indexOf("=");
     if (eq <= 0)
       throw new CommandError(EXIT.USAGE, `--count-field "${spec}" must be key=<counter>`);
-    extras[spec.slice(0, eq)] = derivedCounter(file, workflow, spec.slice(eq + 1), group);
+    extras[spec.slice(0, eq)] = derivedCounter(ctx.cwd, file, workflow, spec.slice(eq + 1), group);
   }
   const scope = str(f.scope);
   if (scope !== undefined) extras.scope = scope;
@@ -2387,7 +2404,7 @@ export const stepsCommand: CommandSpec = {
 
         const attempt =
           f.attempt === "next"
-            ? derivedCounter(file, workflow, `${step}:next`, group)
+            ? derivedCounter(ctx.cwd, file, workflow, `${step}:next`, group)
             : nonNegativeInt(f.attempt, "attempt");
 
         const written = writeStepRow(
@@ -2770,7 +2787,7 @@ export const stepsCommand: CommandSpec = {
           );
         const attempt =
           f.attemptOf !== undefined
-            ? derivedCounter(file!, workflow, String(f.attemptOf), group)
+            ? derivedCounter(ctx.cwd, file!, workflow, String(f.attemptOf), group)
             : nonNegativeInt(f.attempt, "attempt");
         const checks = gateChecks(ctx.cwd, {
           file,
diff --git a/.bkit/version b/.bkit/version
index 48f003c53..e123913a2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "a4dc7defdd6fe2666715fae5e806b709c2e650e700d3b7c42c4a55e9107ad540",
     ".opencode/plugin/bkit-rules.js": "b76a64a03ab6cfccfdde988bf8460d60e68dc83e77faf036506b5dc2c8f47b67",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "f27a7313d9592eeca79945d82212c0960639adad4fc36789cfe51bf466f25425",
+    ".bkit/cli.md": "8d5538f0293bc39b98d384a18a3f609cca3bb0d8569c0f187f1d8763d4740f86",
     ".claude/agents/bkit-build-plan-tests.md": "e228721bb7ec8e82250d4f069a2b615e928b20be2e5a507ce07eb29a7d43b709",
     ".cursor/agents/bkit-build-plan-tests.md": "1be51e80647a04eb71847ce37d52e46dafc9e48e605f7bea04f8ba08d0167ee2",
     ".opencode/agents/bkit-build-plan-tests.md": "37640e199e194059f67855b5362f75b2f59ce02f95a2d743c2c4e68b3bdaf184",
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 1df2fd7fc..f5fc444a4 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -110,6 +110,8 @@ function readBaseCheck(file) {
 }
 /** Exit code: `check` refused the orchestrator's decision file. */
 export const EXIT_BAD_DECISION = 6;
+/** The `From` headers `decisions route` routes; any other exits 2. */
+const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary"];
 /** A decision file's text, or null when the path is missing. */
 const readIf = (file) => fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
 /** The effect a bare fixed option name gets. */
@@ -920,7 +922,7 @@ export const decisionsCommand = {
             },
         },
         route: {
-            summary: "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written.",
+            summary: "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written.",
             use: "workflow",
             flags: [
                 { name: "file", type: "string", required: true, help: "the decision file" },
@@ -970,6 +972,10 @@ export const decisionsCommand = {
                 const header = decisionFileHeader(readIf, file);
                 const from = header.From ?? "";
                 const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
+                if (!ROUTE_FROMS.includes(from))
+                    throw new CommandError(EXIT.USAGE, `${path.basename(file)}: From must be one of ${ROUTE_FROMS.join(", ")}, not "${header.From ?? ""}"`);
+                if (from === "verify" && group === undefined)
+                    throw new CommandError(EXIT.USAGE, `${path.basename(file)}: a From: verify pause needs a numeric Group`);
                 const plan = readRunPlan(statusFile);
                 const planFile = plan?.file ?? runPlanPath(statusFile);
                 const planText = plan?.text ?? null;
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 3bbd83878..b54c23301 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -535,10 +535,12 @@ export function checkoutOf(file, cwd) {
     return at < 0 ? cwd : abs.slice(0, at);
 }
 /**
- * Whether source changed since the applicable verification: the last `DONE` `build-plan-verify`
- * row of `group` (`build-plan-verify-holistic` when `group` is null) names a commit, and git shows
- * a tracked change or an untracked, non-ignored file against it. Null when the row, its
- * `parentSha` or the commit is missing: the verification has to run again.
+ * Whether source changed since the applicable verification: a code file (`SOURCE_PATHS`, as
+ * `branches scan-diff --code`) changed in a commit between the verify step's own commit and HEAD.
+ * The step's commit is the first one after the row's `parentSha` that holds the last `DONE`
+ * `build-plan-verify` row of `group` (`build-plan-verify-holistic` when `group` is null); a row no
+ * commit holds yet is measured from its `parentSha`. Untracked and uncommitted files never count.
+ * Null when the row, its `parentSha` or that commit is missing: the verification has to run again.
  */
 export function sourceChangedSinceVerify(statusFile, cwd, group) {
     if (!fs.existsSync(statusFile))
@@ -560,16 +562,43 @@ export function sourceChangedSinceVerify(statusFile, cwd, group) {
     const top = checkoutOf(statusFile, cwd);
     if (!runGit(top, ["cat-file", "-e", `${sha}^{commit}`]).ok)
         return null;
+    const real = fs.realpathSync(top);
+    const statusRel = path.relative(real, fs.realpathSync(statusFile));
+    const stepCommit = rowCommit(top, sha, statusRel, JSON.stringify(row)) ?? sha;
     // The run's own log folder is never source, wherever it sits.
-    const logDir = path.relative(fs.realpathSync(top), fs.realpathSync(path.dirname(statusFile)));
+    const logDir = path.relative(real, fs.realpathSync(path.dirname(statusFile)));
     const paths = [...SOURCE_PATHS, ...(logDir === "" ? [] : [`:(exclude)${logDir}`])];
-    const diff = runGit(top, ["diff", "--quiet", sha, "--", ...paths]);
-    if (!diff.ok)
-        return diff.stderr === "" ? true : null;
-    const untracked = runGit(top, ["ls-files", "--others", "--exclude-standard", "--", ...paths]);
-    if (!untracked.ok)
+    const diff = runGit(top, ["diff", "--quiet", stepCommit, "HEAD", "--", ...paths]);
+    if (diff.ok)
+        return false;
+    return diff.stderr === "" ? true : null;
+}
+/**
+ * The first commit after `parentSha` on HEAD's ancestry whose `statusRel` holds the row `row`
+ * (its JSON): the step's own commit. Null when no such commit exists.
+ */
+function rowCommit(top, parentSha, statusRel, row) {
+    const commits = runGit(top, [
+        "rev-list",
+        "--reverse",
+        "--ancestry-path",
+        `${parentSha}..HEAD`,
+        "--",
+        statusRel,
+    ]);
+    if (!commits.ok)
         return null;
-    return untracked.stdout !== "";
+    for (const c of commits.stdout.split("\n").filter(Boolean)) {
+        const blob = runGit(top, ["show", `${c}:${statusRel}`]);
+        if (!blob.ok)
+            continue;
+        const parsed = parseStatusLines(blob.stdout, statusRel);
+        if ("line" in parsed)
+            continue;
+        if (parsed.rows.some((r) => JSON.stringify(r) === row))
+            return c;
+    }
+    return null;
 }
 /**
  * Whether source changed since the verification a verify or holistic pause judged, read from git
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 2871b7461..499ff8b7a 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -23,7 +23,7 @@ import { CommandError, EXIT, git, isSharedBranch, parseJson, repoRoot, runGit, }
 import { activeRunStart, savedPointLimit } from "./counters.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
-import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
+import { decisionHeader, skipProblem, sourceChangedSinceVerify, supersededDecisionNumber, } from "./open-decision.js";
 import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
@@ -896,9 +896,10 @@ function gateChecks(cwd, o) {
 const POSITIONS = ["next", "current", "count"];
 /**
  * `<step>:<next|current|count>[:all]` → the counter it names, from the active run, or
- * from every run of the workflow with `:all`.
+ * from every run of the workflow with `:all`. `build-decision:next` in a build run never names
+ * a pause file a later verification superseded, as `counters derive` does.
  */
-function derivedCounter(file, workflow, spec, group) {
+function derivedCounter(cwd, file, workflow, spec, group) {
     const [step, position, scope] = spec.split(":");
     if (!step ||
         !POSITIONS.includes(position ?? "") ||
@@ -914,7 +915,13 @@ function derivedCounter(file, workflow, spec, group) {
     if (position === "current" && count === 0) {
         throw new CommandError(EXIT.NO, `${step}: no DONE row in the active run — the step's own row is missing`);
     }
-    return position === "next" ? count + 1 : count;
+    if (position !== "next")
+        return count;
+    if (step !== "build-decision" || workflow !== "build" || !fs.existsSync(file))
+        return count + 1;
+    const tree = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+    const run = runNumber(readRuns(file), "build");
+    return Math.max(count + 1, supersededDecisionNumber(path.dirname(file), tree, "build", run) + 1);
 }
 /** The first `DONE …: description — …` line of a log, as a commit-subject fragment. */
 export function doneDescription(file) {
@@ -1116,6 +1123,12 @@ function continueCheck(cwd, decisionFile, statusFile) {
         return { check, ok: false, detail: `${decisionFile} is missing or unreadable` };
     const header = decisionHeader(read.text);
     const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+    if (header.From === "verify" && group === null)
+        return {
+            check,
+            ok: false,
+            detail: `${decisionFile}: a From: verify pause needs a numeric Group`,
+        };
     const sourceChanged = sourceChangedSinceVerify(statusFile, cwd, header.From === "holistic" ? null : group);
     const problem = skipProblem((rel) => {
         const text = readTextFile(path.resolve(cwd, rel));
@@ -1238,11 +1251,11 @@ async function finish(ctx) {
     let attempt;
     let derived = false;
     if (f.attemptOf !== undefined) {
-        attempt = derivedCounter(file, workflow, String(f.attemptOf), group);
+        attempt = derivedCounter(ctx.cwd, file, workflow, String(f.attemptOf), group);
         derived = true;
     }
     else if (f.attempt === "next") {
-        attempt = derivedCounter(file, workflow, `${step}:next`, group);
+        attempt = derivedCounter(ctx.cwd, file, workflow, `${step}:next`, group);
         derived = true;
     }
     else {
@@ -1253,7 +1266,7 @@ async function finish(ctx) {
         const eq = spec.indexOf("=");
         if (eq <= 0)
             throw new CommandError(EXIT.USAGE, `--count-field "${spec}" must be key=<counter>`);
-        extras[spec.slice(0, eq)] = derivedCounter(file, workflow, spec.slice(eq + 1), group);
+        extras[spec.slice(0, eq)] = derivedCounter(ctx.cwd, file, workflow, spec.slice(eq + 1), group);
     }
     const scope = str(f.scope);
     if (scope !== undefined)
@@ -1987,7 +2000,7 @@ export const stepsCommand = {
                     }
                 }
                 const attempt = f.attempt === "next"
-                    ? derivedCounter(file, workflow, `${step}:next`, group)
+                    ? derivedCounter(ctx.cwd, file, workflow, `${step}:next`, group)
                     : nonNegativeInt(f.attempt, "attempt");
                 const written = writeStepRow(ctx.cwd, {
                     file,
@@ -2326,7 +2339,7 @@ export const stepsCommand = {
                 if (ref !== undefined && f.attemptOf !== undefined)
                     throw new CommandError(EXIT.USAGE, "--attempt-of reads the file on disk; give --attempt with --ref");
                 const attempt = f.attemptOf !== undefined
-                    ? derivedCounter(file, workflow, String(f.attemptOf), group)
+                    ? derivedCounter(ctx.cwd, file, workflow, String(f.attemptOf), group)
                     : nonNegativeInt(f.attempt, "attempt");
                 const checks = gateChecks(ctx.cwd, {
                     file,
