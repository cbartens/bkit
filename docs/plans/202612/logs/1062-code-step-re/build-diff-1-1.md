diff --git a/.bkit/cli.md b/.bkit/cli.md
index e0f40b741..ac216afd7 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -388,7 +388,7 @@ Run the deepest declared local gate, or one test file to record a red and audit
 | `changed` | by hand | `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
 | `run` | by hand | **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
-| `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
+| `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
 | `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index dc5e615ba..9ac7e0c0c 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -388,7 +388,7 @@ Run the deepest declared local gate, or one test file to record a red and audit
 | `changed` | by hand | `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
 | `run` | by hand | **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
-| `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
+| `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
 | `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
 
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index 556410b86..30ffe7db5 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -276,6 +276,121 @@ describe("the planned-test lock across groups", () => {
       "## Changed by a code step",
     );
   });
+
+  it("blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish", () => {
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
index d452edcd6..686cfc069 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -4162,6 +4162,14 @@ describe("bkit tests red / green", () => {
           answer: "Accept — keep the recorded test change",
           by: "owner",
         }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-tests",
+          status: "DONE",
+          group: 1,
+          attempt: 2,
+        }),
       ].join("\n") + "\n",
     );
     const second = await red([], "logs/build-tests-red-1-2.md");
@@ -4353,8 +4361,18 @@ describe("bkit tests red / green", () => {
         path.join(cwd, "plan.md"),
         `# Plan\n\n${[groupBlock(1, TASK_1), groupBlock(2, testTask(2, [[TEST, NAME]]))].join("\n")}\n`,
       );
-    const red2 = (extra: string[] = [], log = "logs/build-tests-red-2-1.md") =>
-      run(
+    const planTestsDone = (group: number) =>
+      statusRow({
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tests",
+        status: "DONE",
+        group,
+        attempt: 1,
+      });
+    const red2 = (extra: string[] = [], log = "logs/build-tests-red-2-1.md") => {
+      planTestsDone(2);
+      return run(
         [
           `--file=${STATUS}`,
           "--workflow=build",
@@ -4366,8 +4384,10 @@ describe("bkit tests red / green", () => {
         cwd,
         "red",
       );
+    };
     /** Group 1's proven red of TASK 1, on `body(5)`. */
     const groupOneRed = async () => {
+      planTestsDone(1);
       fs.writeFileSync(path.join(cwd, TEST), body(5));
       vi.stubEnv("FAKE_EXIT", "1");
       vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
@@ -4437,12 +4457,14 @@ describe("bkit tests red / green", () => {
           groupBlock(3, testTask(3, [[TEST, NAME]])),
         ].join("\n")}\n`,
       );
-    const groupThree = (verb: "red" | "green", log: string) =>
-      run(
+    const groupThree = (verb: "red" | "green", log: string) => {
+      if (verb === "red") planTestsDone(3);
+      return run(
         [`--file=${STATUS}`, "--workflow=build", "--group=3", "--plan=plan.md", `--log=${log}`],
         cwd,
         verb,
       );
+    };
 
     it("tests red records from as the owner when an unbuilt task between the two names the test", async () => {
       writeUnbuiltPlan();
@@ -4776,6 +4798,17 @@ describe("bkit tests red / green", () => {
       fs.writeFileSync(path.join(cwd, TEST), body(6));
       codeStepRow([{ test: TEST, testName: NAME, reason: "stale reason" }]);
       // The tests step rewrites the test again, so its red is a new baseline.
+      fs.appendFileSync(
+        path.join(cwd, STATUS),
+        `${JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-tests",
+          status: "DONE",
+          group: 1,
+          attempt: 2,
+        })}\n`,
+      );
       fs.writeFileSync(path.join(cwd, TEST), body(7));
       vi.stubEnv("FAKE_EXIT", "1");
       vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
@@ -5217,6 +5250,211 @@ describe("bkit tests red / green", () => {
       expect(report()).toMatch(/- Task 1 — honoured; cleared /);
     });
   });
+
+  it("refuses tests red after a group code step until a new build-plan-tests row reopens the group", async () => {
+    const appendStatus = (row: Record<string, unknown>) => {
+      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+      fs.appendFileSync(path.join(cwd, STATUS), `${JSON.stringify(row)}\n`);
+    };
+    fs.writeFileSync(
+      path.join(cwd, TEST),
+      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
+    );
+    appendStatus({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" });
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      group: 1,
+      attempt: 1,
+    });
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+    expect((await red()).code).toBe(0);
+
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tasks",
+      status: "DONE",
+      group: 1,
+      attempt: 1,
+    });
+    fs.writeFileSync(
+      path.join(cwd, TEST),
+      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(99);\n});\n`,
+    );
+    const rewrittenBlob = spawnSync("git", ["-C", cwd, "hash-object", TEST], {
+      encoding: "utf-8",
+    }).stdout.trim();
+    fs.writeFileSync(
+      path.join(cwd, WRITER_LOG),
+      `# Tests\n\nPASSES — TASK 1: \`${TEST}\` \`${NAME}\`: clamp already returns 99\n`,
+    );
+    vi.stubEnv("FAKE_EXIT", "0");
+    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
+
+    const beforeTasks = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+    const afterTasks = await red([`--writer-log=${WRITER_LOG}`], "logs/build-tests-red-1-2.md");
+    expect(afterTasks.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(beforeTasks);
+    expect(spawnSync("git", ["-C", cwd, "cat-file", "-e", rewrittenBlob]).status).not.toBe(0);
+
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-gaps-remediate",
+      status: "DONE",
+      group: 1,
+      attempt: 1,
+    });
+    const beforeRemediate = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+    const afterRemediate = await red([`--writer-log=${WRITER_LOG}`], "logs/build-tests-red-1-2.md");
+    expect(afterRemediate.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(beforeRemediate);
+
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      group: 1,
+      attempt: 2,
+    });
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+    expect((await red([], "logs/build-tests-red-1-2.md")).code).toBe(0);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(true);
+  });
+
+  it("refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row", async () => {
+    const appendStatus = (row: Record<string, unknown>) => {
+      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+      fs.appendFileSync(path.join(cwd, STATUS), `${JSON.stringify(row)}\n`);
+    };
+    const redGroup2 = (log = "logs/build-tests-red-2-1.md") =>
+      run(
+        [`--file=${STATUS}`, "--workflow=build", "--group=2", "--plan=plan.md", `--log=${log}`],
+        cwd,
+        "red",
+      );
+    fs.writeFileSync(
+      path.join(cwd, "plan.md"),
+      `# Plan\n\n${[groupBlock(1, TASK_1), groupBlock(2, testTask(2, [[OTHER, "in range"]]))].join(
+        "\n",
+      )}\n`,
+    );
+    fs.writeFileSync(
+      path.join(cwd, TEST),
+      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
+    );
+    fs.writeFileSync(
+      path.join(cwd, OTHER),
+      "it('in range', () => {\n  expect(inRange(5)).toBe(true);\n});\n",
+    );
+    appendStatus({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" });
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      group: 1,
+      attempt: 1,
+    });
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+    expect((await red()).code).toBe(0);
+
+    const consumedSnapshot = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+    const repeatGroup1 = await red([], "logs/build-tests-red-1-2.md");
+    expect(repeatGroup1.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(consumedSnapshot);
+
+    vi.stubEnv("FAKE_JUNIT", junit(failed("in range")));
+    const unreadyGroup2 = await redGroup2();
+    expect(unreadyGroup2.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-1.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(consumedSnapshot);
+
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      group: 2,
+      attempt: 1,
+    });
+    expect((await redGroup2()).code).toBe(0);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-1.md"))).toBe(true);
+  });
+
+  it("refuses tests red after holistic or failure remediation without an open build-plan-tests row", async () => {
+    const appendStatus = (row: Record<string, unknown>) => {
+      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+      fs.appendFileSync(path.join(cwd, STATUS), `${JSON.stringify(row)}\n`);
+    };
+    fs.writeFileSync(
+      path.join(cwd, TEST),
+      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
+    );
+    appendStatus({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" });
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      group: 1,
+      attempt: 1,
+    });
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+    expect((await red()).code).toBe(0);
+
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-gaps-remediate-holistic",
+      status: "DONE",
+      attempt: 1,
+    });
+    const holisticSnapshot = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+    const afterHolistic = await red([], "logs/build-tests-red-1-2.md");
+    expect(afterHolistic.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(holisticSnapshot);
+
+    appendStatus({
+      type: "step-done",
+      workflow: "build",
+      step: "build-failure-remediate",
+      status: "DONE",
+      attempt: 1,
+    });
+    const failureSnapshot = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+    const afterFailure = await red([], "logs/build-tests-red-1-3.md");
+    expect(afterFailure.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-3.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(failureSnapshot);
+
+    for (const step of ["build-plan-gaps-remediate-holistic", "build-failure-remediate"]) {
+      const singleRow = `${JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step,
+        status: "DONE",
+        attempt: 1,
+      })}\n`;
+      fs.writeFileSync(path.join(cwd, STATUS), singleRow);
+      const onlyRemediation = await red([], `logs/only-${step}.md`);
+      expect(onlyRemediation.code).toBe(2);
+      expect(fs.existsSync(path.join(cwd, `logs/only-${step}.md`))).toBe(false);
+      expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(singleRow);
+    }
+  });
 });
 
 describe("lockBaselines across build restarts", () => {
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 662d7a763..4e49630eb 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -64,7 +64,7 @@ import {
   type PlanTaskBlock,
 } from "./plan-blocks.js";
 import { decisionFileHeader, decisionItems, type ReadText } from "./open-decision.js";
-import { writeStepRow } from "./steps.js";
+import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import {
   REPORT_ENV,
@@ -902,13 +902,46 @@ export function lockBaselines(
   return out;
 }
 
-/** The code steps whose `changedTests` records move the lock's baseline. */
+/** The code and remediation steps of a build run: `changedTests` records move baselines and `step-done` rows close open `build-plan-tests` steps. */
 const CODE_STEPS = new Set([
   "build-plan-tasks",
   "build-plan-gaps-remediate",
   "build-plan-gaps-remediate-holistic",
+  "build-failure-remediate",
 ]);
 
+/** Refuse `tests red` in a workflow-managed run unless `group` has an unconsumed `build-plan-tests` row. */
+function requireOpenPlanTestsStep(file: string, workflow: string, group: number): void {
+  const allRows = workflowRows(file, workflow);
+  let lastStart = -1;
+  for (let i = allRows.length - 1; i >= 0; i--) {
+    if (allRows[i]?.type === "workflow-started") {
+      lastStart = i;
+      break;
+    }
+  }
+  const activeRows = lastStart >= 0 ? allRows.slice(lastStart) : allRows;
+  const managed = activeRows.some(
+    (r) =>
+      r.type === "workflow-started" ||
+      (r.type === "step-done" && (r.step === PLAN_TESTS_STEP || CODE_STEPS.has(String(r.step)))),
+  );
+  if (!managed) return;
+  let open = false;
+  for (const r of activeRows) {
+    if (r.type !== "step-done") continue;
+    if (r.step === PLAN_TESTS_STEP && r.group === group) open = true;
+    else if (r.step === RED_STEP && r.group === group) open = false;
+    else if (CODE_STEPS.has(String(r.step))) open = false;
+  }
+  if (!open) {
+    throw new CommandError(
+      EXIT.USAGE,
+      `bkit tests red --group=${group} requires an unconsumed ${PLAN_TESTS_STEP} step-done row for group ${group} in the active ${workflow} run`,
+    );
+  }
+}
+
 /** The status rows of one workflow. */
 export const workflowRows = (file: string, workflow: string) =>
   fs.existsSync(file)
@@ -3009,7 +3042,7 @@ export const testsCommand: CommandSpec = {
     },
     red: {
       summary:
-        "Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run.",
+        "Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run.",
       use: "workflow",
       flags: [
         FILE_FLAG,
@@ -3063,11 +3096,12 @@ export const testsCommand: CommandSpec = {
         if (logArg === "") throw new CommandError(EXIT.USAGE, "--log must be non-empty");
         const log = path.resolve(ctx.cwd, logArg);
         const top = toplevel(ctx.cwd);
+        const status = statusFile(ctx);
+        requireOpenPlanTestsStep(status, workflow, group);
         const exists = (p: string) => fs.existsSync(path.resolve(ctx.cwd, p));
         const plan = (ctx.flags.plan as string[]).find(exists);
         const planText = plan ? fs.readFileSync(path.resolve(ctx.cwd, plan), "utf-8") : "";
         const parsed = parsePlanBlocks(planText);
-        const status = statusFile(ctx);
         const attempt = redAttempt(status, workflow, group);
         const refusal = planRefusal(plan, parsed);
         if (refusal !== undefined) {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 900a6d9f5..d74d01503 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -21,3 +21,4 @@
 {"schema":3,"ts":1795578967054,"kind":"friction","key":"1057-boundary-fixture-spy-initialization","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1057","docs/plans/202611/logs/1057-ledger-commit-leftovers/build-final-fixture-red.md","docs/plans/202611/logs/1057-ledger-commit-leftovers/build-tests-green-1-1.md"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","status":"CLOSED","summary":"The new boundary fixtures needed corrections to separate setup activity from validation calls.","description":"Two initial failures came from locating the real process launcher. The first fixed-code run also exposed fixture setup calls retained by the spies and a mismatched error expectation in a helper.","remediation":"Capture the original launcher explicitly, clear fixture setup calls before the exercise and recognize only the expected mock boundary error. The final fixtures failed all seven tests against the pre-fix source and passed all seven on the fixed source.","source":"orchestrator"}
 {"schema":3,"ts":1795583314477,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"2fa3c402b5dd5e8b6637a36a686dfad63d87b394"},"recurrenceCount":36,"lastConfirmed":1795583314477}
 {"schema":3,"ts":1796165756555,"kind":"friction","key":"1062-plan-convert-helper-stall-retry","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-convert"},"references":["1062-code-step-re","1062"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"Step 4 plan-convert helper stalled past 20m reading large workflow engine files without line ranges and required one retry.","description":"The initial plan-convert swarm helper on gemini-4-carbon-medium ran past the 20-minute fallback without writing 1062-code-step-re-plan.md while inspecting large workflow command/test files (tests.ts 3816 lines, tests.test.ts 5858 lines). Retrying once with explicit line ranges finished in 6 minutes.","remediation":"Pass targeted line ranges for multi-thousand-line engine and test files in Step 4 plan-convert helper briefs.","status":"OPEN"}
+{"schema":3,"ts":1796168437322,"kind":"friction","key":"1062-plan-tasks-helper-pending-after-edits","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1062-code-step-re","1062"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"Group 1 build-plan-tasks helper completed source, test-fixture, and generated-doc edits on disk then parked with build-plan-tasks-1-log.md still PENDING.","description":"plan-tasks-1-1062 on gemini-4-carbon-medium wrote tests.ts, cli.md, tests.test.ts fixture updates, dist/, DETAILS.md, and docs/capabilities.md, then entered waiting state before finalizing Verdict in build-plan-tasks-1-log.md when the 20-minute fallback fired.","remediation":"Instruct build-plan-tasks helpers to run targeted Vitest commands synchronously with WaitMsBeforeAsync=10000 and finalize build-plan-tasks-*-log.md immediately after verification.","status":"OPEN"}
diff --git a/.bkit/version b/.bkit/version
index 346d5f359..38d0842fe 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "82fd33a9f867a90d093aa0dc21eb7cd50f49d96205cfe5248431b6980a8b8167",
+    ".bkit/cli.md": "db5170c84d0aa74999b0eecb403673b548328e9211b49bb5eebfe506a065457f",
     ".claude/agents/bkit-build-plan-tests.md": "5b38b3b61416499594b27d163c2b2b3e67304642907c1608bcc63b7191b4ea00",
     ".cursor/agents/bkit-build-plan-tests.md": "da8e00392da5385b20c2b232fce44b3f140cb4c6c9f3c18c26af245afb32b055",
     ".opencode/agents/bkit-build-plan-tests.md": "5f57fe96fe300bc6a04f94324f5f1d44233bbb0bfc6c18d95baba867b02f99a2",
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index b7ffb2d14..93aa4235a 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -32,7 +32,7 @@ import { CONFIG_DEFAULTS, readBkitConfig, taskCaps } from "../../shared/settings
 import { FILE_FLAG, GROUP_FLAG, WORKFLOW_FLAG, positiveInt, readStatusRows, readRuns, statusFile, str, } from "./status.js";
 import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, parsePlanBlocks, reuseInventory, spansOf, spanValue, supersessionInventory, } from "./plan-blocks.js";
 import { decisionFileHeader, decisionItems } from "./open-decision.js";
-import { writeStepRow } from "./steps.js";
+import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import { REPORT_ENV, reportFailures, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
 import { appendRecord, clampFile } from "./context.js";
@@ -630,12 +630,43 @@ export function lockBaselines(rows, planned, approval) {
     }
     return out;
 }
-/** The code steps whose `changedTests` records move the lock's baseline. */
+/** The code and remediation steps of a build run: `changedTests` records move baselines and `step-done` rows close open `build-plan-tests` steps. */
 const CODE_STEPS = new Set([
     "build-plan-tasks",
     "build-plan-gaps-remediate",
     "build-plan-gaps-remediate-holistic",
+    "build-failure-remediate",
 ]);
+/** Refuse `tests red` in a workflow-managed run unless `group` has an unconsumed `build-plan-tests` row. */
+function requireOpenPlanTestsStep(file, workflow, group) {
+    const allRows = workflowRows(file, workflow);
+    let lastStart = -1;
+    for (let i = allRows.length - 1; i >= 0; i--) {
+        if (allRows[i]?.type === "workflow-started") {
+            lastStart = i;
+            break;
+        }
+    }
+    const activeRows = lastStart >= 0 ? allRows.slice(lastStart) : allRows;
+    const managed = activeRows.some((r) => r.type === "workflow-started" ||
+        (r.type === "step-done" && (r.step === PLAN_TESTS_STEP || CODE_STEPS.has(String(r.step)))));
+    if (!managed)
+        return;
+    let open = false;
+    for (const r of activeRows) {
+        if (r.type !== "step-done")
+            continue;
+        if (r.step === PLAN_TESTS_STEP && r.group === group)
+            open = true;
+        else if (r.step === RED_STEP && r.group === group)
+            open = false;
+        else if (CODE_STEPS.has(String(r.step)))
+            open = false;
+    }
+    if (!open) {
+        throw new CommandError(EXIT.USAGE, `bkit tests red --group=${group} requires an unconsumed ${PLAN_TESTS_STEP} step-done row for group ${group} in the active ${workflow} run`);
+    }
+}
 /** The status rows of one workflow. */
 export const workflowRows = (file, workflow) => fs.existsSync(file)
     ? readStatusRows(file).filter((r) => r.workflow === workflow)
@@ -2330,7 +2361,7 @@ export const testsCommand = {
             },
         },
         red: {
-            summary: "Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run.",
+            summary: "Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run.",
             use: "workflow",
             flags: [
                 FILE_FLAG,
@@ -2381,11 +2412,12 @@ export const testsCommand = {
                     throw new CommandError(EXIT.USAGE, "--log must be non-empty");
                 const log = path.resolve(ctx.cwd, logArg);
                 const top = toplevel(ctx.cwd);
+                const status = statusFile(ctx);
+                requireOpenPlanTestsStep(status, workflow, group);
                 const exists = (p) => fs.existsSync(path.resolve(ctx.cwd, p));
                 const plan = ctx.flags.plan.find(exists);
                 const planText = plan ? fs.readFileSync(path.resolve(ctx.cwd, plan), "utf-8") : "";
                 const parsed = parsePlanBlocks(planText);
-                const status = statusFile(ctx);
                 const attempt = redAttempt(status, workflow, group);
                 const refusal = planRefusal(plan, parsed);
                 if (refusal !== undefined) {
