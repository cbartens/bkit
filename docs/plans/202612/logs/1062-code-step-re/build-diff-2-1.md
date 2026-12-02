diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index 30ffe7db5..cf0aebef3 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -391,6 +391,137 @@ describe("the planned-test lock across groups", () => {
     expect(finish.status).toBe(11);
     expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
   });
+
+  it("blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row", () => {
+    write(
+      "runner.mjs",
+      [
+        'import fs from "node:fs";',
+        "const cases = process.argv.slice(2).map((f) => {",
+        '  const src = fs.readFileSync(f, "utf8");',
+        "  const name = /it\\('([^']+)'/.exec(src)[1];",
+        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
+        "  return fail",
+        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
+        '    : `<testcase name="${name}" file="${f}"/>`;',
+        "});",
+        'const failed = cases.some((c) => c.includes("<failure"));',
+        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
+        "process.exit(failed ? 1 : 0);",
+        "",
+      ].join("\n"),
+    );
+    git("add", "runner.mjs");
+    git("commit", "-q", "-m", "runner");
+
+    const head = git("rev-parse", "HEAD");
+    write(
+      STATUS,
+      [
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-11-01T05:00:00Z",
+          parentSha: head,
+        }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-tests",
+          status: "DONE",
+          at: "2026-11-01T05:01:00Z",
+          parentSha: head,
+          group: 2,
+          attempt: 1,
+          agent: "bkit-build-plan-tests",
+          artifacts: ["logs/build-plan-tests-2-log.md"],
+        }),
+        "",
+      ].join("\n"),
+    );
+    const initialRed = bkit(
+      "tests",
+      "red",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--group=2",
+      "--plan=plan.md",
+      "--log=logs/build-tests-red-2-1.md",
+    );
+    expect(initialRed.status).toBe(0);
+    git("add", "-A");
+    git("commit", "-q", "-m", "chore(1-x): record group 2 red");
+
+    write("src/c.ts", "export const other = () => 2;\n");
+    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
+    write(
+      "logs/build-plan-tests-2-log.md",
+      [
+        "Verdict: PASS",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Build Plan Tests",
+        "",
+        "## Test Log",
+        "",
+        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
+        "",
+      ].join("\n"),
+    );
+
+    const fakePlanTests = bkit(
+      "steps",
+      "done",
+      "--workflow=build",
+      "--step=build-plan-tests",
+      `--file=${STATUS}`,
+      "--group=2",
+      "--commit=none",
+    );
+    expect(fakePlanTests.status, fakePlanTests.stderr).toBe(0);
+    expect(fakePlanTests.json.row).toMatchObject({
+      step: "build-plan-tests",
+      group: 2,
+      uncommitted: true,
+    });
+
+    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+    const rogueRed = bkit(
+      "tests",
+      "red",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--group=2",
+      "--plan=plan.md",
+      "--log=logs/build-tests-red-2-2.md",
+      "--writer-log=logs/build-plan-tests-2-log.md",
+    );
+    const statusAfter = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+
+    write(
+      "logs/execute-2-log.md",
+      [
+        "Verdict: PASS",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Build Plan",
+        "",
+        "DONE — TASK 2: added other",
+        "",
+      ].join("\n"),
+    );
+    const finish = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
+    );
+
+    expect(rogueRed.status).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md"))).toBe(false);
+    expect(statusAfter).toBe(statusBefore);
+    expect(finish.status).toBe(11);
+    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
+  });
 });
 
 describe("a planned test whose name holds backticks", () => {
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 686cfc069..338d12cd4 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -5455,6 +5455,261 @@ describe("bkit tests red / green", () => {
       expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(singleRow);
     }
   });
+
+  it("refuses tests red when the only open build-plan-tests row is uncommitted", async () => {
+    const appendStatus = (row: Record<string, unknown>) => {
+      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+      fs.appendFileSync(path.join(cwd, STATUS), `${JSON.stringify(row)}\n`);
+    };
+    fs.writeFileSync(
+      path.join(cwd, TEST),
+      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
+    );
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+
+    appendStatus({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" });
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      group: 1,
+      attempt: 1,
+      uncommitted: true,
+    });
+    const uncommittedSnapshot = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+    const refused = await red([], "logs/build-tests-red-uncommitted.md");
+    expect(refused.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-uncommitted.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(uncommittedSnapshot);
+
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      group: 1,
+      attempt: 2,
+      uncommitted: false,
+    });
+    expect((await red([], "logs/build-tests-red-committed-false.md")).code).toBe(0);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-committed-false.md"))).toBe(true);
+
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      group: 1,
+      attempt: 3,
+    });
+    expect((await red([], "logs/build-tests-red-committed-omitted.md")).code).toBe(0);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-committed-omitted.md"))).toBe(true);
+  });
+
+  it("refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row", async () => {
+    fs.writeFileSync(
+      path.join(cwd, TEST),
+      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
+    );
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+
+    for (const terminalType of ["workflow-failed", "workflow-done"] as const) {
+      const closedRun = `${[
+        JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-tests",
+          status: "DONE",
+          at: "2026-11-01T00:01:00Z",
+          parentSha: "sha1",
+          group: 1,
+          attempt: 1,
+        }),
+        JSON.stringify({ type: terminalType, workflow: "build", at: "2026-11-01T00:02:00Z" }),
+      ].join("\n")}\n`;
+      fs.writeFileSync(path.join(cwd, STATUS), closedRun);
+      const logPath = `logs/after-${terminalType}.md`;
+      const res = await red([], logPath);
+      expect(res.code).toBe(2);
+      expect(fs.existsSync(path.join(cwd, logPath))).toBe(false);
+      expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(closedRun);
+    }
+  });
+
+  it("refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window", async () => {
+    fs.writeFileSync(
+      path.join(cwd, TEST),
+      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
+    );
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+
+    const closingCases: Array<{ label: string; row: Record<string, unknown> }> = [
+      {
+        label: "workflow-failed",
+        row: { type: "workflow-failed", workflow: "build", at: "2026-11-01T00:02:00Z" },
+      },
+      {
+        label: "workflow-done",
+        row: { type: "workflow-done", workflow: "build", at: "2026-11-01T00:02:00Z" },
+      },
+      {
+        label: "build-plan-verify",
+        row: {
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-verify",
+          status: "DONE",
+          at: "2026-11-01T00:02:00Z",
+          parentSha: "sha2",
+          group: 1,
+          attempt: 1,
+        },
+      },
+      {
+        label: "group-2-plan-tests",
+        row: {
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-tests",
+          status: "DONE",
+          at: "2026-11-01T00:02:00Z",
+          parentSha: "sha2",
+          group: 2,
+          attempt: 1,
+        },
+      },
+    ];
+
+    for (const { label, row } of closingCases) {
+      const snapshot = `${[
+        JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-tests",
+          status: "DONE",
+          at: "2026-11-01T00:01:00Z",
+          parentSha: "sha1",
+          group: 1,
+          attempt: 1,
+        }),
+        JSON.stringify(row),
+      ].join("\n")}\n`;
+      fs.writeFileSync(path.join(cwd, STATUS), snapshot);
+      const logPath = `logs/window-closed-${label}.md`;
+      const res = await red([], logPath);
+      expect(res.code).toBe(2);
+      expect(fs.existsSync(path.join(cwd, logPath))).toBe(false);
+      expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(snapshot);
+    }
+  });
+
+  it("refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order", async () => {
+    fs.writeFileSync(
+      path.join(cwd, TEST),
+      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
+    );
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+
+    const startedAtT0 = {
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-11-01T00:00:00Z",
+    };
+    const planTestsAtT1 = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      at: "2026-11-01T00:01:00Z",
+      parentSha: "sha1",
+      group: 1,
+      attempt: 1,
+    };
+    const redAtT2 = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-tests-red",
+      status: "DONE",
+      at: "2026-11-01T00:02:00Z",
+      parentSha: "sha1",
+      group: 1,
+      attempt: 1,
+    };
+    const tasksAtT3 = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tasks",
+      status: "DONE",
+      at: "2026-11-01T00:03:00Z",
+      parentSha: "sha2",
+      group: 1,
+      attempt: 1,
+    };
+    const olderPlanTests = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      at: "2026-11-01T00:00:30Z",
+      parentSha: "sha0",
+      group: 1,
+      attempt: 1,
+    };
+    const sameSecondRed = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-tests-red",
+      status: "DONE",
+      at: "2026-11-01T00:01:00Z",
+      parentSha: "sha1",
+      group: 1,
+      attempt: 1,
+    };
+
+    const combinedSnapshot = `${[
+      startedAtT0,
+      planTestsAtT1,
+      redAtT2,
+      tasksAtT3,
+      planTestsAtT1,
+      olderPlanTests,
+    ]
+      .map((r) => JSON.stringify(r))
+      .join("\n")}\n`;
+    fs.writeFileSync(path.join(cwd, STATUS), combinedSnapshot);
+    const combinedRes = await red([], "logs/build-tests-red-1-2.md");
+    expect(combinedRes.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(combinedSnapshot);
+
+    const dupOnlySnapshot = `${[startedAtT0, planTestsAtT1, sameSecondRed, planTestsAtT1]
+      .map((r) => JSON.stringify(r))
+      .join("\n")}\n`;
+    fs.writeFileSync(path.join(cwd, STATUS), dupOnlySnapshot);
+    const dupRes = await red([], "logs/build-tests-red-dup.md");
+    expect(dupRes.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-dup.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(dupOnlySnapshot);
+
+    const olderOnlySnapshot = `${[startedAtT0, planTestsAtT1, redAtT2, tasksAtT3, olderPlanTests]
+      .map((r) => JSON.stringify(r))
+      .join("\n")}\n`;
+    fs.writeFileSync(path.join(cwd, STATUS), olderOnlySnapshot);
+    const olderRes = await red([], "logs/build-tests-red-older.md");
+    expect(olderRes.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-older.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(olderOnlySnapshot);
+  });
 });
 
 describe("lockBaselines across build restarts", () => {
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 4e49630eb..ac09ed648 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -902,7 +902,7 @@ export function lockBaselines(
   return out;
 }
 
-/** The code and remediation steps of a build run: `changedTests` records move baselines and `step-done` rows close open `build-plan-tests` steps. */
+/** The code and remediation steps of a build run whose approved `changedTests` records move baselines. */
 const CODE_STEPS = new Set([
   "build-plan-tasks",
   "build-plan-gaps-remediate",
@@ -910,9 +910,48 @@ const CODE_STEPS = new Set([
   "build-failure-remediate",
 ]);
 
-/** Refuse `tests red` in a workflow-managed run unless `group` has an unconsumed `build-plan-tests` row. */
+/** Identity key matching `fold` in `ledgers/status.ts` for union-merge deduplication of timestamped rows. */
+function statusRowIdentity(r: Record<string, unknown>): string {
+  if (r.type === "step-done") {
+    return `S\u0000${String(r.workflow)}\u0000${String(r.step)}\u0000${String(r.parentSha)}\u0000${String(r.at)}${r.ciGeneration === undefined ? "" : `\u0000${String(r.status)}\u0000${String(r.ciGeneration)}`}`;
+  }
+  if (r.type === "workflow-meta" && r.ciSelection !== undefined) {
+    return `M\u0000${String(r.workflow)}\u0000${String(r.at)}\u0000${String(r.ciGeneration)}\u0000${JSON.stringify(r.ciSelection)}`;
+  }
+  return `W\u0000${String(r.type)}\u0000${String(r.workflow)}\u0000${String(r.at)}`;
+}
+
+/** Deduplicate timestamped rows and stably order them by `at`, keeping untimestamped synthetic rows in place. */
+function orderWorkflowRows(rows: Array<Record<string, unknown>>): Array<Record<string, unknown>> {
+  const seen = new Set<string>();
+  const deduped = rows.filter((r) => {
+    if (typeof r.at !== "string") return true;
+    const key = statusRowIdentity(r);
+    if (seen.has(key)) return false;
+    seen.add(key);
+    return true;
+  });
+  const ordered = [...deduped];
+  const slots: number[] = [];
+  const timestamped: Array<{ idx: number; at: string; row: Record<string, unknown> }> = [];
+  for (const [idx, row] of deduped.entries()) {
+    if (typeof row.at === "string") {
+      slots.push(idx);
+      timestamped.push({ idx, at: row.at, row });
+    }
+  }
+  timestamped.sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : a.idx - b.idx));
+  for (let i = 0; i < slots.length; i++) {
+    const slot = slots[i];
+    const item = timestamped[i];
+    if (slot !== undefined && item !== undefined) ordered[slot] = item.row;
+  }
+  return ordered;
+}
+
+/** Refuse `tests red` in a workflow-managed run unless `group` has an unconsumed committed `build-plan-tests` row. */
 function requireOpenPlanTestsStep(file: string, workflow: string, group: number): void {
-  const allRows = workflowRows(file, workflow);
+  const allRows = orderWorkflowRows(workflowRows(file, workflow));
   let lastStart = -1;
   for (let i = allRows.length - 1; i >= 0; i--) {
     if (allRows[i]?.type === "workflow-started") {
@@ -924,15 +963,24 @@ function requireOpenPlanTestsStep(file: string, workflow: string, group: number)
   const managed = activeRows.some(
     (r) =>
       r.type === "workflow-started" ||
+      r.type === "workflow-done" ||
+      r.type === "workflow-failed" ||
       (r.type === "step-done" && (r.step === PLAN_TESTS_STEP || CODE_STEPS.has(String(r.step)))),
   );
   if (!managed) return;
   let open = false;
   for (const r of activeRows) {
+    if (r.type === "workflow-done" || r.type === "workflow-failed") {
+      open = false;
+      continue;
+    }
     if (r.type !== "step-done") continue;
-    if (r.step === PLAN_TESTS_STEP && r.group === group) open = true;
-    else if (r.step === RED_STEP && r.group === group) open = false;
-    else if (CODE_STEPS.has(String(r.step))) open = false;
+    if (r.step === PLAN_TESTS_STEP && r.group === group) {
+      if (r.uncommitted === true) continue;
+      open = r.status === undefined || r.status === "DONE";
+    } else {
+      open = false;
+    }
   }
   if (!open) {
     throw new CommandError(
diff --git a/DETAILS.md b/DETAILS.md
index a24c041cf..2b5738d6a 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2091 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2092 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>248 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 93aa4235a..266c408fc 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -630,16 +630,56 @@ export function lockBaselines(rows, planned, approval) {
     }
     return out;
 }
-/** The code and remediation steps of a build run: `changedTests` records move baselines and `step-done` rows close open `build-plan-tests` steps. */
+/** The code and remediation steps of a build run whose approved `changedTests` records move baselines. */
 const CODE_STEPS = new Set([
     "build-plan-tasks",
     "build-plan-gaps-remediate",
     "build-plan-gaps-remediate-holistic",
     "build-failure-remediate",
 ]);
-/** Refuse `tests red` in a workflow-managed run unless `group` has an unconsumed `build-plan-tests` row. */
+/** Identity key matching `fold` in `ledgers/status.ts` for union-merge deduplication of timestamped rows. */
+function statusRowIdentity(r) {
+    if (r.type === "step-done") {
+        return `S\u0000${String(r.workflow)}\u0000${String(r.step)}\u0000${String(r.parentSha)}\u0000${String(r.at)}${r.ciGeneration === undefined ? "" : `\u0000${String(r.status)}\u0000${String(r.ciGeneration)}`}`;
+    }
+    if (r.type === "workflow-meta" && r.ciSelection !== undefined) {
+        return `M\u0000${String(r.workflow)}\u0000${String(r.at)}\u0000${String(r.ciGeneration)}\u0000${JSON.stringify(r.ciSelection)}`;
+    }
+    return `W\u0000${String(r.type)}\u0000${String(r.workflow)}\u0000${String(r.at)}`;
+}
+/** Deduplicate timestamped rows and stably order them by `at`, keeping untimestamped synthetic rows in place. */
+function orderWorkflowRows(rows) {
+    const seen = new Set();
+    const deduped = rows.filter((r) => {
+        if (typeof r.at !== "string")
+            return true;
+        const key = statusRowIdentity(r);
+        if (seen.has(key))
+            return false;
+        seen.add(key);
+        return true;
+    });
+    const ordered = [...deduped];
+    const slots = [];
+    const timestamped = [];
+    for (const [idx, row] of deduped.entries()) {
+        if (typeof row.at === "string") {
+            slots.push(idx);
+            timestamped.push({ idx, at: row.at, row });
+        }
+    }
+    timestamped.sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : a.idx - b.idx));
+    for (let i = 0; i < slots.length; i++) {
+        const slot = slots[i];
+        const item = timestamped[i];
+        if (slot !== undefined && item !== undefined)
+            ordered[slot] = item.row;
+    }
+    return ordered;
+}
+/** Refuse `tests red` in a workflow-managed run unless `group` has an unconsumed committed `build-plan-tests` row. */
 function requireOpenPlanTestsStep(file, workflow, group) {
-    const allRows = workflowRows(file, workflow);
+    const allRows = orderWorkflowRows(workflowRows(file, workflow));
     let lastStart = -1;
     for (let i = allRows.length - 1; i >= 0; i--) {
         if (allRows[i]?.type === "workflow-started") {
@@ -649,19 +689,27 @@ function requireOpenPlanTestsStep(file, workflow, group) {
     }
     const activeRows = lastStart >= 0 ? allRows.slice(lastStart) : allRows;
     const managed = activeRows.some((r) => r.type === "workflow-started" ||
+        r.type === "workflow-done" ||
+        r.type === "workflow-failed" ||
         (r.type === "step-done" && (r.step === PLAN_TESTS_STEP || CODE_STEPS.has(String(r.step)))));
     if (!managed)
         return;
     let open = false;
     for (const r of activeRows) {
+        if (r.type === "workflow-done" || r.type === "workflow-failed") {
+            open = false;
+            continue;
+        }
         if (r.type !== "step-done")
             continue;
-        if (r.step === PLAN_TESTS_STEP && r.group === group)
-            open = true;
-        else if (r.step === RED_STEP && r.group === group)
-            open = false;
-        else if (CODE_STEPS.has(String(r.step)))
+        if (r.step === PLAN_TESTS_STEP && r.group === group) {
+            if (r.uncommitted === true)
+                continue;
+            open = r.status === undefined || r.status === "DONE";
+        }
+        else {
             open = false;
+        }
     }
     if (!open) {
         throw new CommandError(EXIT.USAGE, `bkit tests red --group=${group} requires an unconsumed ${PLAN_TESTS_STEP} step-done row for group ${group} in the active ${workflow} run`);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 25b1d4a0d..6f719d4d1 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2091 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2092 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>248 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
@@ -299,7 +299,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_summary["summary<br/>37 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>25 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>135 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>136 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>90 symbols · 1 files"]
@@ -394,10 +394,10 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|17| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tasks -->|17| n_bkit_core_engine_commands_workflow_tests
+  n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_roadmap -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
-  n_bkit_core_engine_commands_workflow_tests -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
