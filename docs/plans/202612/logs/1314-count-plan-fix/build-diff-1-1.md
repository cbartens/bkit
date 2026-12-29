diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 0292e3deb..b14ec8365 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -10,8 +10,151 @@ import { COMMANDS } from "../registry";
 import type { Step } from "../../ledgers/status";
 import { continuedByOwner, formatEscalateOwnerQuestion, loopProgress, loopTrend } from "./counters";
 import { ASK_POINTS } from "../../shared/settings";
+import { sourceChangedSinceVerify } from "./open-decision";
 
 const dirs: string[] = [];
+async function planProgressMatrix(holistic: boolean) {
+  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plan-progress-")));
+  dirs.push(cwd);
+  const git = (...args: string[]) => {
+    const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+      cwd,
+      encoding: "utf8",
+    });
+    expect(r.status, r.stderr).toBe(0);
+    return r.stdout.trim();
+  };
+  git("init", "-q");
+  const logs = path.join(cwd, "docs/plans/202610/logs/1-x");
+  fs.mkdirSync(logs, { recursive: true });
+  const plan = path.join(cwd, "docs/plans/202610/1-x-plan.md");
+  const original = "# Plan\n- [ ] **TASK 1:** Fix\n  - **DONE WHEN:** old criterion\n";
+  fs.writeFileSync(plan, original);
+  git("add", "-A");
+  git("commit", "-qm", "base");
+  const first = git("rev-parse", "HEAD");
+  const check = holistic ? "build-plan-verify-holistic" : "build-plan-verify";
+  const fix = holistic ? "build-plan-gaps-remediate-holistic" : "build-plan-gaps-remediate";
+  const file = path.join(logs, "status.jsonl");
+  for (const [kind, count, trend] of [
+    ["substantive", 2, "closing"],
+    ["same", 5, "stuck"],
+    ["higher", 7, "worse"],
+    ["tick", 2, "stuck"],
+    ["other", 2, "stuck"],
+    ["latest", 2, "stuck"],
+    ["unknown", 2, "closing"],
+    ["scope", 2, "unknown"],
+  ] as const) {
+    git("checkout", first, "--", "docs/plans/202610/1-x-plan.md");
+    fs.writeFileSync(
+      plan,
+      kind === "tick"
+        ? original.replace("[ ]", "[x]")
+        : kind === "other"
+          ? original
+          : original.replace("old criterion", `criterion ${kind}`),
+    );
+    if (kind === "other")
+      fs.writeFileSync(path.join(cwd, "docs/plans/202610/2-other-plan.md"), "other fix\n");
+    git("add", "docs/plans/202610");
+    git("commit", "-qm", kind, "--allow-empty");
+    const last = git("rev-parse", "HEAD");
+    const rows = [
+      started("build", "2026-10-01T00:00:00Z"),
+      done("build", check, "2026-10-01T00:01:00Z", {
+        failures: 5,
+        parentSha: kind === "unknown" ? "abcdefabcdef" : first,
+        group: holistic ? undefined : 1,
+        scope: kind === "scope" ? "other" : "same",
+        attempt: 1,
+      }),
+      done("build", check, "2026-10-01T00:02:00Z", {
+        failures: count,
+        parentSha: last,
+        group: holistic ? undefined : 1,
+        scope: "same",
+        attempt: 2,
+      }),
+    ];
+    if (kind === "latest")
+      rows.push(
+        done("build", check, "2026-10-01T00:03:00Z", {
+          failures: count,
+          parentSha: last,
+          group: holistic ? undefined : 1,
+          scope: "same",
+          attempt: 3,
+        }),
+      );
+    fs.writeFileSync(file, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+    const direct = loopProgress(file, cwd, "build", check, fix, holistic ? undefined : 1);
+    expect(direct.trend, kind).toBe(trend);
+    expect(direct.codeChanged, kind).toBe(
+      kind === "unknown" || kind === "scope" ? null : kind === "substantive",
+    );
+    expect(sourceChangedSinceVerify(file, cwd, holistic ? null : 1), kind).toBe(false);
+    const testRows = rows.map((row) => ({ ...row, step: "build-run-tests" }));
+    const testFile = path.join(logs, "tests-status.jsonl");
+    fs.writeFileSync(testFile, testRows.map((row) => JSON.stringify(row)).join("\n") + "\n");
+    expect(
+      loopProgress(
+        testFile,
+        cwd,
+        "build",
+        "build-run-tests",
+        "build-plan-tasks",
+        holistic ? undefined : 1,
+      ).codeChanged,
+      kind,
+    ).toBe(kind === "unknown" || kind === "scope" ? null : false);
+    const group = holistic ? [] : ["--group=1"];
+    const progress = await run(
+      [
+        "counters",
+        "progress",
+        `--file=${file}`,
+        "--workflow=build",
+        `--check=${check}`,
+        `--fix=${fix}`,
+        ...group,
+      ],
+      cwd,
+    );
+    expect(progress.code, progress.err).toBe(0);
+    expect(progress.json.trend, kind).toBe(trend);
+    const decision = await run(
+      [
+        "decisions",
+        "counts",
+        `--decision=${path.join(logs, "decision.md")}`,
+        `--file=${file}`,
+        `--loop=${holistic ? "holistic" : "verify"}`,
+        "--attempt=2",
+        "--max=2",
+        ...group,
+      ],
+      cwd,
+    );
+    expect(decision.code, decision.err).toBe(0);
+    const countRows = fs
+      .readFileSync(file, "utf8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line));
+    expect(countRows.filter((row) => row.type === "decision-counts").at(-1).loop.trend, kind).toBe(
+      trend,
+    );
+  }
+}
+
+it("loopProgress reports trend closing when a plan-only fix reduces verify failures", async () => {
+  await expect(planProgressMatrix(false)).resolves.toBeUndefined();
+});
+
+it("loopProgress counts only substantive current-plan fixes for holistic progress", async () => {
+  await expect(planProgressMatrix(true)).resolves.toBeUndefined();
+});
 afterEach(() => {
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 4571349b1..394877921 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -42,6 +42,7 @@ import {
   checkoutOf,
   decisionHeader,
   parseDecisionItems,
+  runPlanPath,
   SOURCE_PATHS,
   supersededDecisionNumber,
 } from "./open-decision.js";
@@ -792,10 +793,29 @@ export function loopProgress(
     return diff.stderr === "" ? true : null;
   };
   let codeChanged: boolean | null = null;
+  const changed = (from: Step, to: Step): boolean | null => {
+    const source = sourceChanged(from.parentSha, to.parentSha);
+    if (
+      source !== false ||
+      workflow !== "build" ||
+      !["build-plan-verify", "build-plan-verify-holistic"].includes(check) ||
+      from.failures === undefined ||
+      to.failures === undefined ||
+      to.failures >= from.failures
+    )
+      return source;
+    const top = checkoutOf(file, cwd);
+    const plan = path.relative(top, runPlanPath(path.resolve(cwd, file)));
+    const before = runGit(top, ["show", `${from.parentSha}:${plan}`]);
+    const after = runGit(top, ["show", `${to.parentSha}:${plan}`]);
+    if (!before.ok || !after.ok) return false;
+    const normalize = (text: string) => text.replace(/^(\s*- )\[[ xX]\]/gm, "$1[ ]");
+    return normalize(before.stdout) !== normalize(after.stdout);
+  };
   let latestUnchanged = false;
   if (first && last && first !== last) {
-    codeChanged = sourceChanged(first.parentSha, last.parentSha);
-    if (codeChanged !== false && prev && sourceChanged(prev.parentSha, last.parentSha) === false) {
+    codeChanged = changed(first, last);
+    if (codeChanged !== false && prev && changed(prev, last) === false) {
       codeChanged = false;
       latestUnchanged = true;
     }
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index efe060132..9eeb723ea 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -62,6 +62,96 @@ vi.mock("node:url", async (importOriginal) => {
 
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 
+async function finishContainmentMatrix() {
+  for (const step of ["build-plan-verify", "build-plan-verify-holistic"]) {
+    const cwd = repo();
+    const outside = repo();
+    const body =
+      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
+    const green = "Gaps: 0\nUnproven: 0\n\n<!-- verdict:end -->\n\n## Gaps\n\nNone\n";
+    const decision = `Status: DECIDED\nQuestion: VERIFY_GAPS\nFrom: ${step.endsWith("holistic") ? "holistic" : "verify"}\nGroup: 1\n`;
+    write(
+      cwd,
+      "logs/verify-1.md",
+      `Verdict: PASS\nFailures: 0\nFixable: false\nTasks: 1\nLoosened: none\n\n<!-- verdict:end -->\n\n# Verify\n\n## Scope\n${step.endsWith("holistic") ? "Holistic" : "Group 1"}\n\n## Groups Verified\nGroup 1\n\n## Integration Gaps\nNone\n\n## Previously Attempted\nNone\n\n## Notes\nSatisfied.\n\n## Identified Gaps Log\nNone\n`,
+    );
+    for (const root of [cwd, outside]) {
+      write(root, "plan.md", body);
+      write(root, "green.md", green);
+      write(root, "decision.md", decision);
+    }
+    write(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        scripts: {
+          "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
+        },
+      }),
+    );
+    fs.symlinkSync(outside, path.join(cwd, "parent"));
+    for (const flag of ["plan", "green", "decision"])
+      fs.symlinkSync(path.join(outside, `${flag}.md`), path.join(cwd, `link-${flag}.md`));
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "fixture");
+    const args = [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      `--step=${step}`,
+      "--group=1",
+      `--attempt-of=${step}:next`,
+      `--agent=bkit-${step}`,
+      "--artifact=logs/verify-1.md",
+      "--message=chore(1-x): verify",
+    ];
+    for (const flag of ["plan", "green", "decision"]) {
+      const target = path.join(outside, `${flag}.md`);
+      for (const escaped of [
+        path.relative(cwd, target),
+        target,
+        `link-${flag}.md`,
+        `parent/${flag}.md`,
+      ]) {
+        const head = git(cwd, "rev-parse", "HEAD");
+        const status = git(cwd, "status", "--porcelain");
+        const index = git(cwd, "write-tree");
+        vi.mocked(fs.readFileSync).mockClear();
+        const result = await run(cwd, [
+          ...args,
+          `--plan=${flag === "plan" ? escaped : "plan.md"}`,
+          ...(flag === "plan" ? [] : [`--${flag}=${escaped}`]),
+        ]);
+        const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+        expect(result.code, `${step} ${flag} ${escaped}: ${result.err}`).toBe(2);
+        expect(
+          reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target),
+        ).toEqual([]);
+        expect(fs.readFileSync(target, "utf8")).toBe(
+          flag === "plan" ? body : flag === "green" ? green : decision,
+        );
+        expect(fs.readFileSync(path.join(cwd, "plan.md"), "utf8")).toBe(body);
+        expect(fs.existsSync(path.join(cwd, "generated-marker"))).toBe(false);
+        expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+        expect(git(cwd, "status", "--porcelain")).toBe(status);
+        expect(git(cwd, "write-tree")).toBe(index);
+        expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+      }
+    }
+    const positive = await run(cwd, [
+      ...args,
+      `--plan=${path.join(cwd, "plan.md")}`,
+      `--green=${path.join(cwd, "green.md")}`,
+      `--decision=${path.join(cwd, "decision.md")}`,
+    ]);
+    expect(positive.code, positive.err).toBe(0);
+  }
+}
+it("steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd", async () => {
+  await expect(finishContainmentMatrix()).resolves.toBeUndefined();
+});
+
 const dirs: string[] = [];
 afterEach(() => {
   pkgRootOverride.dir = null;
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 5ca8a8c14..6529dbd65 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -124,6 +124,7 @@ import {
 } from "./tests.js";
 import {
   addTakeoverTasks,
+  containedPlanInput,
   PlanTickTasksError,
   preparePlanTick,
   type PlanTickPreparation,
@@ -1529,6 +1530,11 @@ async function finish(ctx: RunContext): Promise<number> {
   const group = positiveInt(f.group, "group");
   const agents = list(f.agent);
 
+  if (workflow === "build" && ["build-plan-verify", "build-plan-verify-holistic"].includes(step)) {
+    for (const arg of [str(f.plan), str(f.green)])
+      if (arg !== undefined) containedPlanInput(ctx.cwd, arg);
+  }
+
   // Attempt: given, next from the log, or another step's counter.
   if ([f.attempt, f.attemptOf].filter((v) => v !== undefined).length > 1)
     throw new CommandError(EXIT.USAGE, "give --attempt or --attempt-of, not both");
@@ -1543,6 +1549,10 @@ async function finish(ctx: RunContext): Promise<number> {
   } else {
     attempt = nonNegativeInt(f.attempt, "attempt");
   }
+  if (workflow === "build" && ["build-plan-verify", "build-plan-verify-holistic"].includes(step)) {
+    const green = str(f.green);
+    if (green !== undefined) containedPlanInput(ctx.cwd, fill(green, attempt));
+  }
   const extras: Record<string, unknown> = fieldExtras(list(f.field));
   for (const spec of list(f.countField)) {
     const eq = spec.indexOf("=");
diff --git a/.bkit/core/engine/commands/workflow/tasks.test.ts b/.bkit/core/engine/commands/workflow/tasks.test.ts
index 625eaae34..494fd3f06 100644
--- a/.bkit/core/engine/commands/workflow/tasks.test.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.test.ts
@@ -14,7 +14,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 import { localLimit } from "../../../../../vitest.timeout-budget";
 
 import { CONFIG_DEFAULTS } from "../../shared/settings";
@@ -23,7 +23,86 @@ import { parsePlanBlocks } from "./plan-blocks";
 import { addTakeoverTasks, gappedTasks, tasksCommand } from "./tasks";
 import { checkPlanText, planTakeovers } from "./tests";
 
+vi.mock("node:fs", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("node:fs")>();
+  const readFileSync = vi.fn(actual.readFileSync);
+  return { ...actual, readFileSync, default: { ...actual, readFileSync } };
+});
+
 const dirs: string[] = [];
+async function taskContainmentMatrix() {
+  const body = planText(group(1, task(1)));
+  const green = "Gaps: 0\nUnproven: 0\n\n<!-- verdict:end -->\n\n## Gaps\n\nNone\n";
+  const decision = "Status: DECIDED\nQuestion: VERIFY_GAPS\nFrom: verify\nGroup: 1\n";
+  cwd = repo({ "plan.md": body, "green.md": green, "decision.md": decision, "execute.md": "" });
+  const outside = tmp();
+  for (const [name, text] of Object.entries({
+    "plan.md": body,
+    "green.md": green,
+    "decision.md": decision,
+  }))
+    fs.writeFileSync(path.join(outside, name), text);
+  fs.symlinkSync(outside, path.join(cwd, "parent"));
+  for (const name of ["plan", "green", "decision"])
+    fs.symlinkSync(path.join(outside, `${name}.md`), path.join(cwd, `link-${name}.md`));
+  const readSpy = vi.mocked(fs.readFileSync);
+  try {
+    for (const flag of ["plan", "green", "decision"]) {
+      const target = path.join(outside, `${flag}.md`);
+      for (const escaped of [
+        path.relative(cwd, target),
+        target,
+        `link-${flag}.md`,
+        `parent/${flag}.md`,
+      ]) {
+        const commands =
+          flag === "plan"
+            ? [
+                ["tick", "--tasks=1"],
+                ["open", "--log=execute.md"],
+                ["takeover", "--pending", "--file=status.jsonl"],
+                ["currency", "--base=HEAD", "--against=HEAD"],
+              ]
+            : [["tick", "--tasks=1"]];
+        for (const command of commands) {
+          const before = git(cwd, "status", "--porcelain");
+          const head = git(cwd, "rev-parse", "HEAD");
+          readSpy.mockClear();
+          const result = await run([
+            ...command,
+            "--group=1",
+            `--plan=${flag === "plan" ? escaped : "plan.md"}`,
+            ...(flag === "plan" ? [] : [`--${flag}=${escaped}`]),
+          ]);
+          const reads = readSpy.mock.calls.map((call) => String(call[0]));
+          expect(result.code, `${command[0]} ${flag} ${escaped}: ${result.err}`).toBe(2);
+          expect(
+            reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target),
+          ).toEqual([]);
+          expect(read(target)).toBe(flag === "plan" ? body : flag === "green" ? green : decision);
+          expect(read(path.join(cwd, "plan.md"))).toBe(body);
+          expect(git(cwd, "status", "--porcelain")).toBe(before);
+          expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+        }
+      }
+    }
+    const positive = await run([
+      "tick",
+      `--plan=${path.join(cwd, "plan.md")}`,
+      `--green=${path.join(cwd, "green.md")}`,
+      `--decision=${path.join(cwd, "decision.md")}`,
+      "--group=1",
+      "--tasks=1",
+    ]);
+    expect(positive.code, positive.err).toBe(0);
+    expect(read(path.join(cwd, "plan.md"))).toContain("- [x] **TASK 1:**");
+  } finally {
+    readSpy.mockClear();
+  }
+}
+it("tasks rejects escaped plan green and decision inputs before reading or ticking", async () => {
+  await expect(taskContainmentMatrix()).resolves.toBeUndefined();
+});
 const tmp = () => {
   const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tasks-")));
   dirs.push(d);
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index 1d4dcec12..600238410 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -64,9 +64,35 @@ interface Plan {
   tasks: PlanTaskBlock[];
 }
 
+/** Resolve a plan-related input without allowing lexical or symbolic link escapes. */
+export function containedPlanInput(cwd: string, arg: string): string {
+  const file = path.resolve(cwd, arg);
+  const outside = (base: string, target: string) => {
+    const rel = path.relative(base, target);
+    return rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel);
+  };
+  const refuse = () => {
+    throw new CommandError(EXIT.USAGE, `${arg} must name a file inside the checkout`);
+  };
+  if (outside(path.resolve(cwd), file)) refuse();
+  try {
+    let existing = file;
+    while (!fs.lstatSync(existing, { throwIfNoEntry: false })) {
+      const parent = path.dirname(existing);
+      if (parent === existing) refuse();
+      existing = parent;
+    }
+    if (outside(fs.realpathSync(cwd), fs.realpathSync(existing))) refuse();
+  } catch (error) {
+    if (error instanceof CommandError) throw error;
+    refuse();
+  }
+  return file;
+}
+
 /** The plan at `arg`, its blocks parsed: exit 2 for no such file or a block that does not parse, 1 for no task blocks. */
 function readPlan(cwd: string, arg: string): Plan {
-  const file = path.resolve(cwd, arg);
+  const file = containedPlanInput(cwd, arg);
   if (fs.statSync(file, { throwIfNoEntry: false })?.isFile() !== true)
     throw new CommandError(EXIT.USAGE, `${arg} does not exist`);
   const text = fs.readFileSync(file, "utf-8");
@@ -615,6 +641,8 @@ export function preparePlanTick(opts: {
     decisionArg,
     allowCrossGroup,
   } = opts;
+  for (const arg of [planArg, greenArg, decisionArg])
+    if (arg !== undefined) containedPlanInput(cwd, arg);
   if (greenArg === "") throw new CommandError(EXIT.USAGE, "--green must be non-empty");
   if (decisionArg === "") throw new CommandError(EXIT.USAGE, "--decision must be non-empty");
   if (tasksFlag === undefined && greenArg === undefined && decisionArg === undefined)
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 66dd26919..ae887c74a 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -316,3 +316,5 @@
 {"schema":3,"ts":1797908181421,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":30,"lastConfirmed":1797908181421}
 {"schema":3,"ts":1797911607484,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":24,"lastConfirmed":1797911607484}
 {"schema":3,"ts":1797911733057,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":25,"lastConfirmed":1797911733057}
+{"schema":3,"ts":1797912082898,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":26,"lastConfirmed":1797912082898}
+{"schema":3,"ts":1797915287314,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":26,"lastConfirmed":1797915287314}
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 4f4fa4eb5..54f6705cf 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -14,7 +14,7 @@ import { activeDoneSteps, activeDoneStepsSinceClean, activeRunStatusRows, allRun
 import { ASK_POINTS, ESCALATE_WORKFLOWS, readBkitConfig, readEscalateSetting, } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { LOOPS } from "./loops.js";
-import { checkoutOf, decisionHeader, parseDecisionItems, SOURCE_PATHS, supersededDecisionNumber, } from "./open-decision.js";
+import { checkoutOf, decisionHeader, parseDecisionItems, runPlanPath, SOURCE_PATHS, supersededDecisionNumber, } from "./open-decision.js";
 import { headlessRun } from "./runtime.js";
 import { CommandError, EXIT, git, runGit, wholeNumber, } from "../lib.js";
 import { ALLOWANCE_ROW, EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, activeRunStart, frozenAskSetting, grantCount, positiveInt, readRuns, readStatusRows, statusFile, str, } from "./status.js";
@@ -560,10 +560,28 @@ export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean
         return diff.stderr === "" ? true : null;
     };
     let codeChanged = null;
+    const changed = (from, to) => {
+        const source = sourceChanged(from.parentSha, to.parentSha);
+        if (source !== false ||
+            workflow !== "build" ||
+            !["build-plan-verify", "build-plan-verify-holistic"].includes(check) ||
+            from.failures === undefined ||
+            to.failures === undefined ||
+            to.failures >= from.failures)
+            return source;
+        const top = checkoutOf(file, cwd);
+        const plan = path.relative(top, runPlanPath(path.resolve(cwd, file)));
+        const before = runGit(top, ["show", `${from.parentSha}:${plan}`]);
+        const after = runGit(top, ["show", `${to.parentSha}:${plan}`]);
+        if (!before.ok || !after.ok)
+            return false;
+        const normalize = (text) => text.replace(/^(\s*- )\[[ xX]\]/gm, "$1[ ]");
+        return normalize(before.stdout) !== normalize(after.stdout);
+    };
     let latestUnchanged = false;
     if (first && last && first !== last) {
-        codeChanged = sourceChanged(first.parentSha, last.parentSha);
-        if (codeChanged !== false && prev && sourceChanged(prev.parentSha, last.parentSha) === false) {
+        codeChanged = changed(first, last);
+        if (codeChanged !== false && prev && changed(prev, last) === false) {
             codeChanged = false;
             latestUnchanged = true;
         }
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index c0c0f9b48..f674a7ac0 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -36,7 +36,7 @@ import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraF
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
 import { codeSpan, parsePlanBlocks } from "./plan-blocks.js";
 import { PLAN_TASKS_STEP, isGitObjectSha, managedActiveWorkflowRows, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
-import { addTakeoverTasks, PlanTickTasksError, preparePlanTick, } from "./tasks.js";
+import { addTakeoverTasks, containedPlanInput, PlanTickTasksError, preparePlanTick, } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
 /** The baseline file blob an agent can inspect while restoring one locked test. */
 function recordedTestBaseline(test) {
@@ -1222,6 +1222,11 @@ async function finish(ctx) {
     const step = String(f.step);
     const group = positiveInt(f.group, "group");
     const agents = list(f.agent);
+    if (workflow === "build" && ["build-plan-verify", "build-plan-verify-holistic"].includes(step)) {
+        for (const arg of [str(f.plan), str(f.green)])
+            if (arg !== undefined)
+                containedPlanInput(ctx.cwd, arg);
+    }
     // Attempt: given, next from the log, or another step's counter.
     if ([f.attempt, f.attemptOf].filter((v) => v !== undefined).length > 1)
         throw new CommandError(EXIT.USAGE, "give --attempt or --attempt-of, not both");
@@ -1238,6 +1243,11 @@ async function finish(ctx) {
     else {
         attempt = nonNegativeInt(f.attempt, "attempt");
     }
+    if (workflow === "build" && ["build-plan-verify", "build-plan-verify-holistic"].includes(step)) {
+        const green = str(f.green);
+        if (green !== undefined)
+            containedPlanInput(ctx.cwd, fill(green, attempt));
+    }
     const extras = fieldExtras(list(f.field));
     for (const spec of list(f.countField)) {
         const eq = spec.indexOf("=");
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index 616a4a9b9..2d3a4211d 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -26,9 +26,39 @@ import { checkPlanText, doneTasks, redEntries, redKey, planCaps, sameTestName, T
 const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
 /** A `tests green` report's gap line: `- Task {N} \`{kind}\` — …`. */
 const REPORT_GAP = /^-\s+Task\s+(\d+)\s+`/gm;
+/** Resolve a plan-related input without allowing lexical or symbolic link escapes. */
+export function containedPlanInput(cwd, arg) {
+    const file = path.resolve(cwd, arg);
+    const outside = (base, target) => {
+        const rel = path.relative(base, target);
+        return rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel);
+    };
+    const refuse = () => {
+        throw new CommandError(EXIT.USAGE, `${arg} must name a file inside the checkout`);
+    };
+    if (outside(path.resolve(cwd), file))
+        refuse();
+    try {
+        let existing = file;
+        while (!fs.lstatSync(existing, { throwIfNoEntry: false })) {
+            const parent = path.dirname(existing);
+            if (parent === existing)
+                refuse();
+            existing = parent;
+        }
+        if (outside(fs.realpathSync(cwd), fs.realpathSync(existing)))
+            refuse();
+    }
+    catch (error) {
+        if (error instanceof CommandError)
+            throw error;
+        refuse();
+    }
+    return file;
+}
 /** The plan at `arg`, its blocks parsed: exit 2 for no such file or a block that does not parse, 1 for no task blocks. */
 function readPlan(cwd, arg) {
-    const file = path.resolve(cwd, arg);
+    const file = containedPlanInput(cwd, arg);
     if (fs.statSync(file, { throwIfNoEntry: false })?.isFile() !== true)
         throw new CommandError(EXIT.USAGE, `${arg} does not exist`);
     const text = fs.readFileSync(file, "utf-8");
@@ -466,6 +496,9 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log, capsOv
  */
 export function preparePlanTick(opts) {
     const { cwd, planArg, group, tasks: tasksFlag, tasksLabel = "--tasks", greenArg, decisionArg, allowCrossGroup, } = opts;
+    for (const arg of [planArg, greenArg, decisionArg])
+        if (arg !== undefined)
+            containedPlanInput(cwd, arg);
     if (greenArg === "")
         throw new CommandError(EXIT.USAGE, "--green must be non-empty");
     if (decisionArg === "")
diff --git a/docs/security.md b/docs/security.md
index 9194be6ef..02a2fe548 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -62,6 +62,7 @@ GitHub tracker calls run through `gh` with `GH_TOKEN` set from `BKIT_GH_TOKEN` w

<!-- prettier-ignore -->
 | Input | Checked in | How |
 | --- | --- | --- |
 | CLI invocation and ledger rows | CLI flag parsing and `.bkit/core/engine/ledgers/telemetry.ts` | The command validates the flags and ledger row kind, writer and required fields before append. |
+| Task and verification plan, green and decision paths | `.bkit/core/engine/commands/workflow/tasks.ts` and `steps.ts` | Reject paths outside the checkout, including symbolic link escapes, with exit 2 before input reads or effects. Absolute paths inside the checkout are accepted. |
 | Paths and identities for a comment update | `.bkit/core/engine/commands/workflow/tracker.ts` | Resolve the owning session or run and check provider evidence against private progress state (§ Workflow comment ownership). |
 | Cloud event and feature identifier | `.github/workflows/bkit-cloud.yml` | Check event provenance, parse the identifier with the engine and validate it before constructing a path. |
 | Shell input and Actions expressions | Project commands and host guardrails | Pass variable arguments as argv. Route untrusted Actions values through the step environment. See § Shell Injection and § Shell-Edit Inspection (GateGuard hooks). |
diff --git a/docs/testing.md b/docs/testing.md
index f657becee..397e01e8a 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -63,6 +63,8 @@
 
 ## Test data
 
+Workflow progress regressions use real temporary Git histories to distinguish substantive changes to the current plan from checkbox ticks, other plans and source changes. Task and verification input regressions use real files and symbolic links, observing outside reads and preserving plan bytes, generation markers, index, status and HEAD on refusal.
+
 Helper fallback tests use a controlled monotonic clock and isolated benign lock contention. Verified consecutive observations of the same waiting process and ticket exclude time. Running, held, ambiguous, missing or incomplete identities consume the budget. Existing deadline assertions retain their configured values.
 
 `bkit tests base --diagnose` selects one unambiguous failed local `test-run` candidate within the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and checks the checkout against its `tested` snapshot before and after running each safe failed file once. Competing same-journal same-path candidates return `verdict: "unknown"` with `formalFailures: null` and no file run, including across resume and reused-log retries, while preserving every formal row and capture. Missing, incomplete or legacy evidence keeps the selected `formalFailures` denominator and reports `evidenceStatus: "unverified"` without runner entry. Each original failure occurrence matches a distinct passing rerun case one-to-one by resolved `file`, `classname` and `name`, so two classes sharing a file and display name rerun once and receive independent proven outcomes while duplicate indistinguishable identities or missing fields stay `unknown`. Source provenance exempts newly created regular command outputs (`--log` of any suffix, all inventoried XML reports including passing-only files, `--artifact` including paths under `docs/plans/`, clamp logs) and unchanged prior diagnostic `--out` receipts while rejecting pre-existing source collisions, tracked edits and mid-run mutations. Producer-backed lock-wait and refusal fixtures verify runner entry via an external marker and preserve null file verdicts, lock classification and the absence of a formal passing row. Passing in isolation leaves `cause` `unknown`, and assertion text alone establishes neither a subprocess timeout nor machine load.
