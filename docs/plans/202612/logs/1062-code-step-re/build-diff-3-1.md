diff --git a/.bkit/cli.md b/.bkit/cli.md
index ac216afd7..e74b06ab5 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -359,8 +359,8 @@ Write a step's status row, finish a step in one call, read a verdict header, che
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `done` | workflow | **`--file`** **`--workflow`** **`--step`** `--status` `--verdict` `--agent` `--allowed` `--failures` `--attempt` `--group` `--strategy` `--artifact` `--field` `--parent-sha` `--commit` `--message` | Append a step-done row and commit it (parentSha captured first). |
-| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--strategy` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
+| `done` | workflow | **`--file`** **`--workflow`** **`--step`** `--status` `--verdict` `--agent` `--allowed` `--failures` `--attempt` `--group` `--strategy` `--artifact` `--field` `--parent-sha` `--commit` `--message` | Append a step-done row and commit it (parentSha captured first). Exit 2 on build-plan-tests in a build run. |
+| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--strategy` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
 | `verdict` | by hand | **`--file`** `--agent` `--allowed` `--field` | Read an artifact's header down to <!-- verdict:end -->. |
 | `gate` | workflow | `--file` `--ref` **`--workflow`** **`--step`** `--group` `--progress-number` `--attempt` `--attempt-of` `--artifact` `--verdict-required` `--agent` `--allowed` `--placeholder` `--fid` `--issue` `--month` `--token` | Mechanical gate checks for one step: placeholders, FID, lock, artifacts, verdict, status row (with its attempt / strategy / scope where the step writes them). |
 | `stub` | workflow | `--from` **`--to`** `--strip-header` | Seed a versioned artifact: copy the prior version, then put a PENDING verdict header on top. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 9ac7e0c0c..a4d97d133 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -359,8 +359,8 @@ Write a step's status row, finish a step in one call, read a verdict header, che
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `done` | workflow | **`--file`** **`--workflow`** **`--step`** `--status` `--verdict` `--agent` `--allowed` `--failures` `--attempt` `--group` `--strategy` `--artifact` `--field` `--parent-sha` `--commit` `--message` | Append a step-done row and commit it (parentSha captured first). |
-| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--strategy` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
+| `done` | workflow | **`--file`** **`--workflow`** **`--step`** `--status` `--verdict` `--agent` `--allowed` `--failures` `--attempt` `--group` `--strategy` `--artifact` `--field` `--parent-sha` `--commit` `--message` | Append a step-done row and commit it (parentSha captured first). Exit 2 on build-plan-tests in a build run. |
+| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--strategy` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
 | `verdict` | by hand | **`--file`** `--agent` `--allowed` `--field` | Read an artifact's header down to <!-- verdict:end -->. |
 | `gate` | workflow | `--file` `--ref` **`--workflow`** **`--step`** `--group` `--progress-number` `--attempt` `--attempt-of` `--artifact` `--verdict-required` `--agent` `--allowed` `--placeholder` `--fid` `--issue` `--month` `--token` | Mechanical gate checks for one step: placeholders, FID, lock, artifacts, verdict, status row (with its attempt / strategy / scope where the step writes them). |
 | `stub` | workflow | `--from` **`--to`** `--strip-header` | Seed a versioned artifact: copy the prior version, then put a PENDING verdict header on top. |
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index cf0aebef3..cad8e20b8 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -470,6 +470,7 @@ describe("the planned-test lock across groups", () => {
       ].join("\n"),
     );
 
+    const statusBeforeDone = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
     const fakePlanTests = bkit(
       "steps",
       "done",
@@ -479,8 +480,38 @@ describe("the planned-test lock across groups", () => {
       "--group=2",
       "--commit=none",
     );
-    expect(fakePlanTests.status, fakePlanTests.stderr).toBe(0);
-    expect(fakePlanTests.json.row).toMatchObject({
+    expect(fakePlanTests.status).toBe(2);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBeforeDone);
+
+    fs.appendFileSync(
+      path.join(cwd, STATUS),
+      `${JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify",
+        status: "DONE",
+        at: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
+        parentSha: git("rev-parse", "HEAD"),
+        group: 2,
+        attempt: 1,
+        loosened: `\`${SECOND.file}\` \`${SECOND.name}\``,
+      })}\n`,
+    );
+    const uncommittedFinish = bkit(
+      "steps",
+      "finish",
+      "--workflow=build",
+      "--step=build-plan-tests",
+      `--file=${STATUS}`,
+      "--attempt-of=build-plan-tests:next",
+      "--group=2",
+      "--plan=plan.md",
+      "--agent=bkit-build-plan-tests",
+      "--artifact=logs/build-plan-tests-2-log.md",
+      "--commit=none",
+    );
+    expect(uncommittedFinish.status, uncommittedFinish.stderr).toBe(0);
+    expect(uncommittedFinish.json.row).toMatchObject({
       step: "build-plan-tests",
       group: 2,
       uncommitted: true,
@@ -522,6 +553,266 @@ describe("the planned-test lock across groups", () => {
     expect(finish.status).toBe(11);
     expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
   });
+
+  it("blocks a code step from reopening tests red with a committed steps done build-plan-tests row", () => {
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
+    const committedHead = git("rev-parse", "HEAD");
+    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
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
+    const forgedDone = bkit(
+      "steps",
+      "done",
+      "--workflow=build",
+      "--step=build-plan-tests",
+      `--file=${STATUS}`,
+      "--group=2",
+      "--message=chore(1-x): forged plan-tests",
+    );
+    expect(forgedDone.status).toBe(2);
+    expect(git("rev-parse", "HEAD")).toBe(committedHead);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);
+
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
+    expect(rogueRed.status).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);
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
+    expect(finish.status).toBe(11);
+    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
+  });
+
+  it("blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven", () => {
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
+    const committedHead = git("rev-parse", "HEAD");
+    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+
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
+    const rogueFinish = bkit(
+      "steps",
+      "finish",
+      "--workflow=build",
+      "--step=build-plan-tests",
+      `--file=${STATUS}`,
+      "--attempt-of=build-plan-tests:next",
+      "--group=2",
+      "--plan=plan.md",
+      "--agent=bkit-build-plan-tests",
+      "--artifact=logs/build-plan-tests-2-log.md",
+      "--message=chore(1-x): rogue plan-tests",
+    );
+    expect(rogueFinish.status).toBe(2);
+    expect(git("rev-parse", "HEAD")).toBe(committedHead);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);
+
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
+    expect(rogueRed.status).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);
+
+    write("src/c.ts", "export const other = () => 2;\n");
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
+    expect(finish.status).toBe(11);
+    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
+  });
 });
 
 describe("a planned test whose name holds backticks", () => {
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 60f038d18..b03253745 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -5198,4 +5198,222 @@ describe("bkit steps finish — a build code step makes the generated output cur
     expect(rows[rows.length - 1]?.["summary"]).toBe("bkit:generate failed at a code step's finish");
     expect(rows[0]?.["summary"]).toBe("a code step edited a planned test case");
   });
+
+  it("refuses steps done for build-plan-tests in the build workflow", async () => {
+    const cwd = repo();
+    const head = git(cwd, "rev-parse", "HEAD");
+
+    const autoRes = await run(cwd, [
+      "steps",
+      "done",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-plan-tests",
+      "--group=1",
+      "--message=chore(1-x): forged plan-tests",
+    ]);
+    expect(autoRes.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+
+    const noneRes = await run(cwd, [
+      "steps",
+      "done",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-plan-tests",
+      "--group=1",
+      "--commit=none",
+    ]);
+    expect(noneRes.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+  });
+
+  it("refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore", async () => {
+    const testFile = "src/clamp.test.ts";
+    const testName = "clamp";
+    const planBody = [
+      "# Plan",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### TASK GROUP 1: Clamp",
+      "<!-- bkit:task 1 start -->",
+      "- [ ] **TASK 1:** Clamp input",
+      "  - **CREATE:** `src/clamp.ts`: clamp",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      `    - \`${testFile}\` \`${testName}\` fails on the stub`,
+      "<!-- bkit:task 1 end -->",
+      "<!-- bkit:group 1 end -->",
+      "",
+    ].join("\n");
+
+    const setupGroup = (state: "red" | "vacuous") => {
+      const cwd = repo();
+      fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+      const initialTest = `it('${testName}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`;
+      write(cwd, "plan.md", planBody);
+      write(cwd, testFile, initialTest);
+      git(cwd, "add", "-A");
+      git(cwd, "commit", "-q", "-m", "plan and test");
+
+      const head = git(cwd, "rev-parse", "HEAD");
+      const blob = git(cwd, "hash-object", testFile);
+      const block = blockHash(initialTest, testName);
+      write(
+        cwd,
+        "logs/status.jsonl",
+        [
+          JSON.stringify({
+            type: "workflow-started",
+            workflow: "build",
+            at: "2026-11-01T04:00:00Z",
+            parentSha: head,
+          }),
+          JSON.stringify({
+            type: "step-done",
+            workflow: "build",
+            step: "build-plan-tests",
+            status: "DONE",
+            at: "2026-11-01T04:01:00Z",
+            parentSha: head,
+            group: 1,
+            attempt: 1,
+            agent: "bkit-build-plan-tests",
+            artifacts: ["logs/build-plan-tests-1-1.md"],
+          }),
+          JSON.stringify({
+            type: "step-done",
+            workflow: "build",
+            step: "build-tests-red",
+            status: "DONE",
+            at: "2026-11-01T04:02:00Z",
+            parentSha: head,
+            group: 1,
+            attempt: 1,
+            enforced: true,
+            artifacts: ["logs/build-tests-red-1-1.md"],
+            tests: [{ task: 1, test: testFile, testName, state, blob, block }],
+          }),
+          "",
+        ].join("\n"),
+      );
+      git(cwd, "add", "logs/status.jsonl");
+      git(cwd, "commit", "-q", "-m", "record red");
+      return cwd;
+    };
+
+    const preparePlanTestsAttempt = (cwd: string, artifact: string) => {
+      write(
+        cwd,
+        testFile,
+        `it('${testName}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n  expect(clamp(0, 1, 10)).toBe(1);\n});\n`,
+      );
+      write(
+        cwd,
+        artifact,
+        [
+          "Verdict: PASS",
+          "",
+          "<!-- verdict:end -->",
+          "",
+          "# Build Plan Tests",
+          "",
+          "## Test Log",
+          "",
+          `WROTE — TASK 1: \`${testFile}\` \`${testName}\``,
+          "",
+        ].join("\n"),
+      );
+    };
+
+    const finishPlanTests = (cwd: string, artifact: string) =>
+      run(cwd, [
+        "steps",
+        "finish",
+        "--file=logs/status.jsonl",
+        "--workflow=build",
+        "--step=build-plan-tests",
+        "--group=1",
+        "--attempt-of=build-plan-tests:next",
+        "--plan=plan.md",
+        "--agent=bkit-build-plan-tests",
+        `--artifact=${artifact}`,
+        "--message=chore(1-x): plan-tests group 1",
+      ]);
+
+    const proven = setupGroup("red");
+    preparePlanTestsAttempt(proven, "logs/build-plan-tests-1-2.md");
+    const headBefore = git(proven, "rev-parse", "HEAD");
+    const statusBefore = fs.readFileSync(path.join(proven, "logs/status.jsonl"), "utf-8");
+    const refused = await finishPlanTests(proven, "logs/build-plan-tests-1-2.md");
+    expect(refused.code).toBe(2);
+    expect(git(proven, "rev-parse", "HEAD")).toBe(headBefore);
+    expect(fs.readFileSync(path.join(proven, "logs/status.jsonl"), "utf-8")).toBe(statusBefore);
+
+    const unproven = setupGroup("vacuous");
+    preparePlanTestsAttempt(unproven, "logs/build-plan-tests-1-2.md");
+    const retryUnproven = await finishPlanTests(unproven, "logs/build-plan-tests-1-2.md");
+    expect(retryUnproven.code, retryUnproven.err).toBe(0);
+
+    const loosenedRepo = setupGroup("red");
+    write(
+      loosenedRepo,
+      "logs/build-plan-verify-1-1.md",
+      [
+        "Verdict: CONCERNS",
+        "Failures: 1",
+        "Fixable: true",
+        "Tasks: none",
+        `Loosened: \`${testFile}\` \`${testName}\``,
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Plan Verification",
+        "",
+        "## Scope",
+        "",
+        "Group 1",
+        "",
+        "## Groups Verified",
+        "",
+        "None",
+        "",
+        "## Integration Gaps",
+        "",
+        "None",
+        "",
+        "## Previously Attempted",
+        "",
+        "None",
+        "",
+        "## Notes",
+        "",
+        "Restoring loosened test.",
+        "",
+        "## Identified Gaps Log",
+        "",
+        `TASK 1: \`${testFile}\` \`${testName}\` — test-loosened: removed check — Fixable: true`,
+        "",
+      ].join("\n"),
+    );
+    const verifyFinish = await run(loosenedRepo, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--group=1",
+      "--attempt-of=build-plan-verify:next",
+      "--agent=bkit-build-plan-verify",
+      "--artifact=logs/build-plan-verify-1-1.md",
+      "--message=chore(1-x): verify group 1",
+    ]);
+    expect(verifyFinish.code, verifyFinish.err).toBe(0);
+
+    preparePlanTestsAttempt(loosenedRepo, "logs/build-plan-tests-1-2.md");
+    const restored = await finishPlanTests(loosenedRepo, "logs/build-plan-tests-1-2.md");
+    expect(restored.code, restored.err).toBe(0);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 6ccffaa9c..750be4522 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -87,9 +87,15 @@ import {
 import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
 import {
   PLAN_TASKS_STEP,
+  RED_PROVEN,
+  RED_STEP,
   isGitObjectSha,
+  lockBaselines,
+  managedActiveWorkflowRows,
   planCaps,
+  plannedKeys,
   readTestFirst,
+  redKey,
   resolveGate,
   runPlanPath,
   sameTestName,
@@ -1398,6 +1404,88 @@ function bodyProblem(
   return undefined;
 }
 
+function verifyRowLoosened(cwd: string, row: Record<string, unknown>): string | undefined {
+  if (typeof row.loosened === "string") return row.loosened.trim();
+  const artifact = Array.isArray(row.artifacts) ? row.artifacts[0] : undefined;
+  if (typeof artifact !== "string" || isUrl(artifact)) return undefined;
+  const abs = path.resolve(cwd, artifact);
+  if (!fs.existsSync(abs)) return undefined;
+  const lines = fs.readFileSync(abs, "utf-8").split(/\r?\n/);
+  const end = lines.indexOf(VERDICT_END);
+  if (end === -1) return undefined;
+  for (const line of lines.slice(0, end)) {
+    const m = /^Loosened:\s*(.*)$/.exec(line.trim());
+    if (m) return m[1]!.trim();
+  }
+  return undefined;
+}
+
+function requireUnprovenOrLoosenedPlanTests(opts: {
+  cwd: string;
+  top: string;
+  statusAbs: string;
+  workflow: string;
+  group: number;
+  planPath: string;
+  planText: string | undefined;
+  done: ReadonlySet<number>;
+}): void {
+  const run = managedActiveWorkflowRows(opts.statusAbs, opts.workflow);
+  if (run === null) return;
+  let lastRedIdx = -1;
+  for (let i = run.activeRows.length - 1; i >= 0; i--) {
+    const r = run.activeRows[i]!;
+    if (
+      r.type === "step-done" &&
+      r.step === RED_STEP &&
+      r.group === opts.group &&
+      (r.status === undefined || r.status === "DONE")
+    ) {
+      lastRedIdx = i;
+      break;
+    }
+  }
+  if (lastRedIdx < 0) return;
+  const hasLoosenedVerify = run.activeRows.slice(lastRedIdx + 1).some((r) => {
+    if (
+      r.type !== "step-done" ||
+      r.step !== "build-plan-verify" ||
+      r.group !== opts.group ||
+      (r.status !== undefined && r.status !== "DONE")
+    ) {
+      return false;
+    }
+    const loosened = verifyRowLoosened(opts.cwd, r);
+    return loosened !== undefined && loosened !== "" && loosened.toLowerCase() !== "none";
+  });
+  if (hasLoosenedVerify) return;
+  const openTests = readTestFirst(opts.planText ?? "", opts.group).flatMap((s) =>
+    s.kind === "test" && !opts.done.has(s.task)
+      ? s.tests.map((t) => ({ task: s.task, test: t.test, name: t.name }))
+      : [],
+  );
+  const baselines = lockBaselines(run.allRows, plannedKeys(opts.planText), {
+    top: opts.top,
+    statusFile: opts.statusAbs,
+    workflow: opts.workflow,
+    planText: opts.planText,
+    planFile: opts.planPath,
+  });
+  const lastRed = run.activeRows[lastRedIdx];
+  const allOpenProven =
+    lastRed?.enforced === false ||
+    openTests.every((t) => {
+      const b = baselines.get(redKey(t.task, t.test, t.name));
+      return b !== undefined && RED_PROVEN.has(b.state);
+    });
+  if (allOpenProven) {
+    throw new CommandError(
+      EXIT.USAGE,
+      `bkit steps finish --step=${PLAN_TESTS_STEP} --group=${opts.group} is refused: group ${opts.group}'s planned tests are already proven red with no subsequent build-plan-verify Loosened restore`,
+    );
+  }
+}
+
 async function finish(ctx: RunContext): Promise<number> {
   const f = ctx.flags;
   const file = statusFile(ctx);
@@ -1596,6 +1684,8 @@ async function finish(ctx: RunContext): Promise<number> {
   }
   if (workflow === "debug" && step === "debug-failure-reproduce" && fields.Reproduced !== undefined)
     extras.reproduced = fields.Reproduced;
+  if (workflow === "build" && step === "build-plan-verify" && fields.Loosened !== undefined)
+    extras.loosened = fields.Loosened;
 
   const clampLog = str(f.clampLog);
   if (clampLog !== undefined) {
@@ -1796,56 +1886,68 @@ async function finish(ctx: RunContext): Promise<number> {
 
   // The tests step writes the group's tests: its commit may change those files, its own
   // artifacts and the run's logs only, and add files no CREATE line of the plan names.
-  if (workflow === "build" && step === PLAN_TESTS_STEP && commit === "auto") {
+  if (workflow === "build" && step === PLAN_TESTS_STEP) {
     const planArg = str(f.plan);
     if (planArg === undefined)
       throw new CommandError(EXIT.USAGE, `--plan is required to finish ${PLAN_TESTS_STEP}`);
     if (group === undefined)
       throw new CommandError(EXIT.USAGE, `--group is required to finish ${PLAN_TESTS_STEP}`);
-    const source = sourceTouched(ctx.cwd, {
-      plan: path.resolve(ctx.cwd, planArg),
-      group,
-      allowed: [...allArtifacts, path.dirname(file)],
-    });
-    if (source.length > 0) {
-      ctx.log(
-        `the tests step changed ${source.join(", ")}: it writes the group's TEST FIRST files only — put the rest back (nothing written)`,
-      );
-      ctx.emit({ pass: false, source });
-      return EXIT_SOURCE_TOUCHED;
-    }
-    // An earlier task's planned test stays as its baseline left it, unless an open task of
-    // this group names it (its own test, or one it takes over).
     const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
     const planPath = path.resolve(ctx.cwd, planArg);
     const planText = fs.existsSync(planPath) ? fs.readFileSync(planPath, "utf-8") : undefined;
     const planTasks = parsePlanBlocks(planText ?? "").tasks;
     const done = new Set(planTasks.filter((t) => t.done).map((t) => t.task));
-    const inGroup = new Set(planTasks.filter((t) => t.group === group).map((t) => t.task));
-    const mine = readTestFirst(planText ?? "", group).flatMap((s) =>
-      s.kind === "test" && !done.has(s.task) ? s.tests : [],
-    );
-    // Only a per-test lock binds here: an earlier group's test held by its whole file's blob
-    // (no line carries its name, or the file was missing) cannot tell this group's own new
-    // tests in that file from an edit to it.
-    const locked = touchedTests(top, path.resolve(ctx.cwd, file), workflow, planText, planPath)
-      .filter((c) => !c.wholeFile || inGroup.has(c.task))
-      .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)));
-    const tests = locked.map((c) => ({ test: c.test, name: c.name }));
-    if (tests.length > 0) {
-      const touched = [...new Set(tests.map((t) => t.test))];
-      const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
-      const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names. Restore its recorded lines; other edits to the file stay. ${locked.map(recordedTestBaseline).join(" ")} To change its assertions, an open task of this group must name it on TEST FIRST (a takeover). (nothing written)`;
-      ctx.log(problem);
-      recordTestLockFriction(top, step, named);
-      ctx.emit({
-        pass: false,
-        reask: agents.length ? { agent: agents[0], artifact: artifacts[0] } : null,
-        problem,
-        touched,
-        tests,
+    requireUnprovenOrLoosenedPlanTests({
+      cwd: ctx.cwd,
+      top,
+      statusAbs: path.resolve(ctx.cwd, file),
+      workflow,
+      group,
+      planPath,
+      planText,
+      done,
+    });
+    if (commit === "auto") {
+      const source = sourceTouched(ctx.cwd, {
+        plan: planPath,
+        group,
+        allowed: [...allArtifacts, path.dirname(file)],
       });
-      return EXIT_TESTS_TOUCHED;
+      if (source.length > 0) {
+        ctx.log(
+          `the tests step changed ${source.join(", ")}: it writes the group's TEST FIRST files only — put the rest back (nothing written)`,
+        );
+        ctx.emit({ pass: false, source });
+        return EXIT_SOURCE_TOUCHED;
+      }
+      // An earlier task's planned test stays as its baseline left it, unless an open task of
+      // this group names it (its own test, or one it takes over).
+      const inGroup = new Set(planTasks.filter((t) => t.group === group).map((t) => t.task));
+      const mine = readTestFirst(planText ?? "", group).flatMap((s) =>
+        s.kind === "test" && !done.has(s.task) ? s.tests : [],
+      );
+      // Only a per-test lock binds here: an earlier group's test held by its whole file's blob
+      // (no line carries its name, or the file was missing) cannot tell this group's own new
+      // tests in that file from an edit to it.
+      const locked = touchedTests(top, path.resolve(ctx.cwd, file), workflow, planText, planPath)
+        .filter((c) => !c.wholeFile || inGroup.has(c.task))
+        .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)));
+      const tests = locked.map((c) => ({ test: c.test, name: c.name }));
+      if (tests.length > 0) {
+        const touched = [...new Set(tests.map((t) => t.test))];
+        const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
+        const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names. Restore its recorded lines; other edits to the file stay. ${locked.map(recordedTestBaseline).join(" ")} To change its assertions, an open task of this group must name it on TEST FIRST (a takeover). (nothing written)`;
+        ctx.log(problem);
+        recordTestLockFriction(top, step, named);
+        ctx.emit({
+          pass: false,
+          reask: agents.length ? { agent: agents[0], artifact: artifacts[0] } : null,
+          problem,
+          touched,
+          tests,
+        });
+        return EXIT_TESTS_TOUCHED;
+      }
     }
   }
 
@@ -2178,7 +2280,8 @@ export const stepsCommand: CommandSpec = {
     "Write a step's status row, finish a step in one call, read a verdict header, check a gate, seed an artifact header.",
   verbs: {
     done: {
-      summary: "Append a step-done row and commit it (parentSha captured first).",
+      summary:
+        "Append a step-done row and commit it (parentSha captured first). Exit 2 on build-plan-tests in a build run.",
       use: "workflow",
       flags: [
         { ...FILE_FLAG, help: "path to status.jsonl (created if absent)" },
@@ -2238,6 +2341,12 @@ export const stepsCommand: CommandSpec = {
         const file = statusFile(ctx);
         const workflow = String(f.workflow);
         const step = String(f.step);
+        if (workflow === "build" && step === PLAN_TESTS_STEP) {
+          throw new CommandError(
+            EXIT.USAGE,
+            `${PLAN_TESTS_STEP} must be recorded via bkit steps finish, not bkit steps done`,
+          );
+        }
         const status = str(f.status) ?? "DONE";
         if (!["DONE", "FAILED"].includes(status))
           throw new CommandError(EXIT.USAGE, "--status must be DONE or FAILED");
@@ -2297,7 +2406,7 @@ export const stepsCommand: CommandSpec = {
     },
     finish: {
       summary:
-        "End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts.",
+        "End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts.",
       use: "workflow",
       flags: [
         { ...FILE_FLAG, help: "path to status.jsonl (created if absent)" },
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 338d12cd4..0646d5bdb 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -5710,6 +5710,88 @@ describe("bkit tests red / green", () => {
     expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-older.md"))).toBe(false);
     expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(olderOnlySnapshot);
   });
+
+  it("does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second", async () => {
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
+    const uncommittedGroup1 = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      at: "2026-11-01T00:01:00Z",
+      parentSha: "sha1",
+      group: 1,
+      attempt: 1,
+      uncommitted: true,
+    };
+    const committedGroup1 = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      at: "2026-11-01T00:01:00Z",
+      parentSha: "sha1",
+      group: 1,
+      attempt: 1,
+    };
+
+    fs.writeFileSync(
+      path.join(cwd, STATUS),
+      `${[startedAtT0, uncommittedGroup1, committedGroup1].map((r) => JSON.stringify(r)).join("\n")}\n`,
+    );
+    const openRes = await red([], "logs/build-tests-red-same-second-open.md");
+    expect(openRes.code).toBe(0);
+
+    const committedGroup2 = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "DONE",
+      at: "2026-11-01T00:01:00Z",
+      parentSha: "sha1",
+      group: 2,
+      attempt: 1,
+    };
+    const group2Snapshot = `${[startedAtT0, committedGroup1, committedGroup2]
+      .map((r) => JSON.stringify(r))
+      .join("\n")}\n`;
+    fs.writeFileSync(path.join(cwd, STATUS), group2Snapshot);
+    const closedByGroup2 = await red([], "logs/build-tests-red-same-second-group2.md");
+    expect(closedByGroup2.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-same-second-group2.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(group2Snapshot);
+
+    const failedGroup1 = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-tests",
+      status: "FAILED",
+      at: "2026-11-01T00:01:00Z",
+      parentSha: "sha1",
+      group: 1,
+      attempt: 2,
+    };
+    const failedSnapshot = `${[startedAtT0, committedGroup1, failedGroup1]
+      .map((r) => JSON.stringify(r))
+      .join("\n")}\n`;
+    fs.writeFileSync(path.join(cwd, STATUS), failedSnapshot);
+    const closedByFailed = await red([], "logs/build-tests-red-same-second-failed.md");
+    expect(closedByFailed.code).toBe(2);
+    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-same-second-failed.md"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(failedSnapshot);
+  });
 });
 
 describe("lockBaselines across build restarts", () => {
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index ac09ed648..7da80bf85 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -903,7 +903,7 @@ export function lockBaselines(
 }
 
 /** The code and remediation steps of a build run whose approved `changedTests` records move baselines. */
-const CODE_STEPS = new Set([
+export const CODE_STEPS = new Set([
   "build-plan-tasks",
   "build-plan-gaps-remediate",
   "build-plan-gaps-remediate-holistic",
@@ -913,7 +913,7 @@ const CODE_STEPS = new Set([
 /** Identity key matching `fold` in `ledgers/status.ts` for union-merge deduplication of timestamped rows. */
 function statusRowIdentity(r: Record<string, unknown>): string {
   if (r.type === "step-done") {
-    return `S\u0000${String(r.workflow)}\u0000${String(r.step)}\u0000${String(r.parentSha)}\u0000${String(r.at)}${r.ciGeneration === undefined ? "" : `\u0000${String(r.status)}\u0000${String(r.ciGeneration)}`}`;
+    return `S\u0000${String(r.workflow)}\u0000${String(r.step)}\u0000${String(r.parentSha)}\u0000${String(r.at)}\u0000${String(r.group ?? "")}\u0000${String(r.status ?? "")}\u0000${r.uncommitted === true ? "1" : "0"}${r.ciGeneration === undefined ? "" : `\u0000${String(r.ciGeneration)}`}`;
   }
   if (r.type === "workflow-meta" && r.ciSelection !== undefined) {
     return `M\u0000${String(r.workflow)}\u0000${String(r.at)}\u0000${String(r.ciGeneration)}\u0000${JSON.stringify(r.ciSelection)}`;
@@ -922,7 +922,9 @@ function statusRowIdentity(r: Record<string, unknown>): string {
 }
 
 /** Deduplicate timestamped rows and stably order them by `at`, keeping untimestamped synthetic rows in place. */
-function orderWorkflowRows(rows: Array<Record<string, unknown>>): Array<Record<string, unknown>> {
+export function orderWorkflowRows(
+  rows: Array<Record<string, unknown>>,
+): Array<Record<string, unknown>> {
   const seen = new Set<string>();
   const deduped = rows.filter((r) => {
     if (typeof r.at !== "string") return true;
@@ -949,8 +951,11 @@ function orderWorkflowRows(rows: Array<Record<string, unknown>>): Array<Record<s
   return ordered;
 }
 
-/** Refuse `tests red` in a workflow-managed run unless `group` has an unconsumed committed `build-plan-tests` row. */
-function requireOpenPlanTestsStep(file: string, workflow: string, group: number): void {
+/** Ordered workflow rows and the active run slice when workflow-managed, else null for bare fixtures. */
+export function managedActiveWorkflowRows(
+  file: string,
+  workflow: string,
+): { allRows: Array<Record<string, unknown>>; activeRows: Array<Record<string, unknown>> } | null {
   const allRows = orderWorkflowRows(workflowRows(file, workflow));
   let lastStart = -1;
   for (let i = allRows.length - 1; i >= 0; i--) {
@@ -967,9 +972,15 @@ function requireOpenPlanTestsStep(file: string, workflow: string, group: number)
       r.type === "workflow-failed" ||
       (r.type === "step-done" && (r.step === PLAN_TESTS_STEP || CODE_STEPS.has(String(r.step)))),
   );
-  if (!managed) return;
+  return managed ? { allRows, activeRows } : null;
+}
+
+/** Refuse `tests red` in a workflow-managed run unless `group` has an unconsumed committed `build-plan-tests` row. */
+function requireOpenPlanTestsStep(file: string, workflow: string, group: number): void {
+  const run = managedActiveWorkflowRows(file, workflow);
+  if (run === null) return;
   let open = false;
-  for (const r of activeRows) {
+  for (const r of run.activeRows) {
     if (r.type === "workflow-done" || r.type === "workflow-failed") {
       open = false;
       continue;
@@ -999,7 +1010,7 @@ export const workflowRows = (file: string, workflow: string) =>
     : [];
 
 /** The key set of the tests a plan's `TEST FIRST` lines name (done tasks included), or null with no plan. */
-function plannedKeys(plan: string | undefined): Set<string> | null {
+export function plannedKeys(plan: string | undefined): Set<string> | null {
   return plan === undefined
     ? null
     : new Set(
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index d74d01503..4000e6740 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -22,3 +22,4 @@
 {"schema":3,"ts":1795583314477,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"2fa3c402b5dd5e8b6637a36a686dfad63d87b394"},"recurrenceCount":36,"lastConfirmed":1795583314477}
 {"schema":3,"ts":1796165756555,"kind":"friction","key":"1062-plan-convert-helper-stall-retry","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-convert"},"references":["1062-code-step-re","1062"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"Step 4 plan-convert helper stalled past 20m reading large workflow engine files without line ranges and required one retry.","description":"The initial plan-convert swarm helper on gemini-4-carbon-medium ran past the 20-minute fallback without writing 1062-code-step-re-plan.md while inspecting large workflow command/test files (tests.ts 3816 lines, tests.test.ts 5858 lines). Retrying once with explicit line ranges finished in 6 minutes.","remediation":"Pass targeted line ranges for multi-thousand-line engine and test files in Step 4 plan-convert helper briefs.","status":"OPEN"}
 {"schema":3,"ts":1796168437322,"kind":"friction","key":"1062-plan-tasks-helper-pending-after-edits","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1062-code-step-re","1062"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"Group 1 build-plan-tasks helper completed source, test-fixture, and generated-doc edits on disk then parked with build-plan-tasks-1-log.md still PENDING.","description":"plan-tasks-1-1062 on gemini-4-carbon-medium wrote tests.ts, cli.md, tests.test.ts fixture updates, dist/, DETAILS.md, and docs/capabilities.md, then entered waiting state before finalizing Verdict in build-plan-tasks-1-log.md when the 20-minute fallback fired.","remediation":"Instruct build-plan-tasks helpers to run targeted Vitest commands synchronously with WaitMsBeforeAsync=10000 and finalize build-plan-tasks-*-log.md immediately after verification.","status":"OPEN"}
+{"schema":3,"ts":1796186608859,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` \"blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"cac9232bed637b77d0ca586eb730722fd846d834"},"recurrenceCount":1}
diff --git a/.bkit/version b/.bkit/version
index 38d0842fe..ebf36a1ab 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "db5170c84d0aa74999b0eecb403673b548328e9211b49bb5eebfe506a065457f",
+    ".bkit/cli.md": "fdd6b146dc98f3d5d7fa879da720b091a501a5115c1b580c7418d61978b50196",
     ".claude/agents/bkit-build-plan-tests.md": "5b38b3b61416499594b27d163c2b2b3e67304642907c1608bcc63b7191b4ea00",
     ".cursor/agents/bkit-build-plan-tests.md": "da8e00392da5385b20c2b232fce44b3f140cb4c6c9f3c18c26af245afb32b055",
     ".opencode/agents/bkit-build-plan-tests.md": "5f57fe96fe300bc6a04f94324f5f1d44233bbb0bfc6c18d95baba867b02f99a2",
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 1ed8365ce..b862e35fa 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -32,7 +32,7 @@ import { readHolder, resolveMonth, workflowLockPath } from "./locks.js";
 import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraField, nonNegativeInt, positiveInt, readRuns, readStatusRows, readRunsAt, statusFile, str, } from "./status.js";
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
 import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
-import { PLAN_TASKS_STEP, isGitObjectSha, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
+import { PLAN_TASKS_STEP, RED_PROVEN, RED_STEP, isGitObjectSha, lockBaselines, managedActiveWorkflowRows, planCaps, plannedKeys, readTestFirst, redKey, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
 import { addTakeoverTasks } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
 /** The recorded file blob an agent can inspect while restoring one locked test. */
@@ -1121,6 +1121,75 @@ function bodyProblem(ctx, agent, artifact, declared, header, verdict) {
     }
     return undefined;
 }
+function verifyRowLoosened(cwd, row) {
+    if (typeof row.loosened === "string")
+        return row.loosened.trim();
+    const artifact = Array.isArray(row.artifacts) ? row.artifacts[0] : undefined;
+    if (typeof artifact !== "string" || isUrl(artifact))
+        return undefined;
+    const abs = path.resolve(cwd, artifact);
+    if (!fs.existsSync(abs))
+        return undefined;
+    const lines = fs.readFileSync(abs, "utf-8").split(/\r?\n/);
+    const end = lines.indexOf(VERDICT_END);
+    if (end === -1)
+        return undefined;
+    for (const line of lines.slice(0, end)) {
+        const m = /^Loosened:\s*(.*)$/.exec(line.trim());
+        if (m)
+            return m[1].trim();
+    }
+    return undefined;
+}
+function requireUnprovenOrLoosenedPlanTests(opts) {
+    const run = managedActiveWorkflowRows(opts.statusAbs, opts.workflow);
+    if (run === null)
+        return;
+    let lastRedIdx = -1;
+    for (let i = run.activeRows.length - 1; i >= 0; i--) {
+        const r = run.activeRows[i];
+        if (r.type === "step-done" &&
+            r.step === RED_STEP &&
+            r.group === opts.group &&
+            (r.status === undefined || r.status === "DONE")) {
+            lastRedIdx = i;
+            break;
+        }
+    }
+    if (lastRedIdx < 0)
+        return;
+    const hasLoosenedVerify = run.activeRows.slice(lastRedIdx + 1).some((r) => {
+        if (r.type !== "step-done" ||
+            r.step !== "build-plan-verify" ||
+            r.group !== opts.group ||
+            (r.status !== undefined && r.status !== "DONE")) {
+            return false;
+        }
+        const loosened = verifyRowLoosened(opts.cwd, r);
+        return loosened !== undefined && loosened !== "" && loosened.toLowerCase() !== "none";
+    });
+    if (hasLoosenedVerify)
+        return;
+    const openTests = readTestFirst(opts.planText ?? "", opts.group).flatMap((s) => s.kind === "test" && !opts.done.has(s.task)
+        ? s.tests.map((t) => ({ task: s.task, test: t.test, name: t.name }))
+        : []);
+    const baselines = lockBaselines(run.allRows, plannedKeys(opts.planText), {
+        top: opts.top,
+        statusFile: opts.statusAbs,
+        workflow: opts.workflow,
+        planText: opts.planText,
+        planFile: opts.planPath,
+    });
+    const lastRed = run.activeRows[lastRedIdx];
+    const allOpenProven = lastRed?.enforced === false ||
+        openTests.every((t) => {
+            const b = baselines.get(redKey(t.task, t.test, t.name));
+            return b !== undefined && RED_PROVEN.has(b.state);
+        });
+    if (allOpenProven) {
+        throw new CommandError(EXIT.USAGE, `bkit steps finish --step=${PLAN_TESTS_STEP} --group=${opts.group} is refused: group ${opts.group}'s planned tests are already proven red with no subsequent build-plan-verify Loosened restore`);
+    }
+}
 async function finish(ctx) {
     const f = ctx.flags;
     const file = statusFile(ctx);
@@ -1298,6 +1367,8 @@ async function finish(ctx) {
     }
     if (workflow === "debug" && step === "debug-failure-reproduce" && fields.Reproduced !== undefined)
         extras.reproduced = fields.Reproduced;
+    if (workflow === "build" && step === "build-plan-verify" && fields.Loosened !== undefined)
+        extras.loosened = fields.Loosened;
     const clampLog = str(f.clampLog);
     if (clampLog !== undefined) {
         const [clampStep, clampAttempt] = fill(clampLog, attempt).split(":");
@@ -1480,52 +1551,64 @@ async function finish(ctx) {
     }
     // The tests step writes the group's tests: its commit may change those files, its own
     // artifacts and the run's logs only, and add files no CREATE line of the plan names.
-    if (workflow === "build" && step === PLAN_TESTS_STEP && commit === "auto") {
+    if (workflow === "build" && step === PLAN_TESTS_STEP) {
         const planArg = str(f.plan);
         if (planArg === undefined)
             throw new CommandError(EXIT.USAGE, `--plan is required to finish ${PLAN_TESTS_STEP}`);
         if (group === undefined)
             throw new CommandError(EXIT.USAGE, `--group is required to finish ${PLAN_TESTS_STEP}`);
-        const source = sourceTouched(ctx.cwd, {
-            plan: path.resolve(ctx.cwd, planArg),
-            group,
-            allowed: [...allArtifacts, path.dirname(file)],
-        });
-        if (source.length > 0) {
-            ctx.log(`the tests step changed ${source.join(", ")}: it writes the group's TEST FIRST files only — put the rest back (nothing written)`);
-            ctx.emit({ pass: false, source });
-            return EXIT_SOURCE_TOUCHED;
-        }
-        // An earlier task's planned test stays as its baseline left it, unless an open task of
-        // this group names it (its own test, or one it takes over).
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const planPath = path.resolve(ctx.cwd, planArg);
         const planText = fs.existsSync(planPath) ? fs.readFileSync(planPath, "utf-8") : undefined;
         const planTasks = parsePlanBlocks(planText ?? "").tasks;
         const done = new Set(planTasks.filter((t) => t.done).map((t) => t.task));
-        const inGroup = new Set(planTasks.filter((t) => t.group === group).map((t) => t.task));
-        const mine = readTestFirst(planText ?? "", group).flatMap((s) => s.kind === "test" && !done.has(s.task) ? s.tests : []);
-        // Only a per-test lock binds here: an earlier group's test held by its whole file's blob
-        // (no line carries its name, or the file was missing) cannot tell this group's own new
-        // tests in that file from an edit to it.
-        const locked = touchedTests(top, path.resolve(ctx.cwd, file), workflow, planText, planPath)
-            .filter((c) => !c.wholeFile || inGroup.has(c.task))
-            .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)));
-        const tests = locked.map((c) => ({ test: c.test, name: c.name }));
-        if (tests.length > 0) {
-            const touched = [...new Set(tests.map((t) => t.test))];
-            const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
-            const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names. Restore its recorded lines; other edits to the file stay. ${locked.map(recordedTestBaseline).join(" ")} To change its assertions, an open task of this group must name it on TEST FIRST (a takeover). (nothing written)`;
-            ctx.log(problem);
-            recordTestLockFriction(top, step, named);
-            ctx.emit({
-                pass: false,
-                reask: agents.length ? { agent: agents[0], artifact: artifacts[0] } : null,
-                problem,
-                touched,
-                tests,
+        requireUnprovenOrLoosenedPlanTests({
+            cwd: ctx.cwd,
+            top,
+            statusAbs: path.resolve(ctx.cwd, file),
+            workflow,
+            group,
+            planPath,
+            planText,
+            done,
+        });
+        if (commit === "auto") {
+            const source = sourceTouched(ctx.cwd, {
+                plan: planPath,
+                group,
+                allowed: [...allArtifacts, path.dirname(file)],
             });
-            return EXIT_TESTS_TOUCHED;
+            if (source.length > 0) {
+                ctx.log(`the tests step changed ${source.join(", ")}: it writes the group's TEST FIRST files only — put the rest back (nothing written)`);
+                ctx.emit({ pass: false, source });
+                return EXIT_SOURCE_TOUCHED;
+            }
+            // An earlier task's planned test stays as its baseline left it, unless an open task of
+            // this group names it (its own test, or one it takes over).
+            const inGroup = new Set(planTasks.filter((t) => t.group === group).map((t) => t.task));
+            const mine = readTestFirst(planText ?? "", group).flatMap((s) => s.kind === "test" && !done.has(s.task) ? s.tests : []);
+            // Only a per-test lock binds here: an earlier group's test held by its whole file's blob
+            // (no line carries its name, or the file was missing) cannot tell this group's own new
+            // tests in that file from an edit to it.
+            const locked = touchedTests(top, path.resolve(ctx.cwd, file), workflow, planText, planPath)
+                .filter((c) => !c.wholeFile || inGroup.has(c.task))
+                .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)));
+            const tests = locked.map((c) => ({ test: c.test, name: c.name }));
+            if (tests.length > 0) {
+                const touched = [...new Set(tests.map((t) => t.test))];
+                const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
+                const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names. Restore its recorded lines; other edits to the file stay. ${locked.map(recordedTestBaseline).join(" ")} To change its assertions, an open task of this group must name it on TEST FIRST (a takeover). (nothing written)`;
+                ctx.log(problem);
+                recordTestLockFriction(top, step, named);
+                ctx.emit({
+                    pass: false,
+                    reask: agents.length ? { agent: agents[0], artifact: artifacts[0] } : null,
+                    problem,
+                    touched,
+                    tests,
+                });
+                return EXIT_TESTS_TOUCHED;
+            }
         }
     }
     // The attempt finished is the latest one this run saved artifacts for.
@@ -1810,7 +1893,7 @@ export const stepsCommand = {
     summary: "Write a step's status row, finish a step in one call, read a verdict header, check a gate, seed an artifact header.",
     verbs: {
         done: {
-            summary: "Append a step-done row and commit it (parentSha captured first).",
+            summary: "Append a step-done row and commit it (parentSha captured first). Exit 2 on build-plan-tests in a build run.",
             use: "workflow",
             flags: [
                 { ...FILE_FLAG, help: "path to status.jsonl (created if absent)" },
@@ -1867,6 +1950,9 @@ export const stepsCommand = {
                 const file = statusFile(ctx);
                 const workflow = String(f.workflow);
                 const step = String(f.step);
+                if (workflow === "build" && step === PLAN_TESTS_STEP) {
+                    throw new CommandError(EXIT.USAGE, `${PLAN_TESTS_STEP} must be recorded via bkit steps finish, not bkit steps done`);
+                }
                 const status = str(f.status) ?? "DONE";
                 if (!["DONE", "FAILED"].includes(status))
                     throw new CommandError(EXIT.USAGE, "--status must be DONE or FAILED");
@@ -1919,7 +2005,7 @@ export const stepsCommand = {
             },
         },
         finish: {
-            summary: "End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts.",
+            summary: "End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts.",
             use: "workflow",
             flags: [
                 { ...FILE_FLAG, help: "path to status.jsonl (created if absent)" },
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 266c408fc..46b02da8c 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -631,7 +631,7 @@ export function lockBaselines(rows, planned, approval) {
     return out;
 }
 /** The code and remediation steps of a build run whose approved `changedTests` records move baselines. */
-const CODE_STEPS = new Set([
+export const CODE_STEPS = new Set([
     "build-plan-tasks",
     "build-plan-gaps-remediate",
     "build-plan-gaps-remediate-holistic",
@@ -640,7 +640,7 @@ const CODE_STEPS = new Set([
 /** Identity key matching `fold` in `ledgers/status.ts` for union-merge deduplication of timestamped rows. */
 function statusRowIdentity(r) {
     if (r.type === "step-done") {
-        return `S\u0000${String(r.workflow)}\u0000${String(r.step)}\u0000${String(r.parentSha)}\u0000${String(r.at)}${r.ciGeneration === undefined ? "" : `\u0000${String(r.status)}\u0000${String(r.ciGeneration)}`}`;
+        return `S\u0000${String(r.workflow)}\u0000${String(r.step)}\u0000${String(r.parentSha)}\u0000${String(r.at)}\u0000${String(r.group ?? "")}\u0000${String(r.status ?? "")}\u0000${r.uncommitted === true ? "1" : "0"}${r.ciGeneration === undefined ? "" : `\u0000${String(r.ciGeneration)}`}`;
     }
     if (r.type === "workflow-meta" && r.ciSelection !== undefined) {
         return `M\u0000${String(r.workflow)}\u0000${String(r.at)}\u0000${String(r.ciGeneration)}\u0000${JSON.stringify(r.ciSelection)}`;
@@ -648,7 +648,7 @@ function statusRowIdentity(r) {
     return `W\u0000${String(r.type)}\u0000${String(r.workflow)}\u0000${String(r.at)}`;
 }
 /** Deduplicate timestamped rows and stably order them by `at`, keeping untimestamped synthetic rows in place. */
-function orderWorkflowRows(rows) {
+export function orderWorkflowRows(rows) {
     const seen = new Set();
     const deduped = rows.filter((r) => {
         if (typeof r.at !== "string")
@@ -677,8 +677,8 @@ function orderWorkflowRows(rows) {
     }
     return ordered;
 }
-/** Refuse `tests red` in a workflow-managed run unless `group` has an unconsumed committed `build-plan-tests` row. */
-function requireOpenPlanTestsStep(file, workflow, group) {
+/** Ordered workflow rows and the active run slice when workflow-managed, else null for bare fixtures. */
+export function managedActiveWorkflowRows(file, workflow) {
     const allRows = orderWorkflowRows(workflowRows(file, workflow));
     let lastStart = -1;
     for (let i = allRows.length - 1; i >= 0; i--) {
@@ -692,10 +692,15 @@ function requireOpenPlanTestsStep(file, workflow, group) {
         r.type === "workflow-done" ||
         r.type === "workflow-failed" ||
         (r.type === "step-done" && (r.step === PLAN_TESTS_STEP || CODE_STEPS.has(String(r.step)))));
-    if (!managed)
+    return managed ? { allRows, activeRows } : null;
+}
+/** Refuse `tests red` in a workflow-managed run unless `group` has an unconsumed committed `build-plan-tests` row. */
+function requireOpenPlanTestsStep(file, workflow, group) {
+    const run = managedActiveWorkflowRows(file, workflow);
+    if (run === null)
         return;
     let open = false;
-    for (const r of activeRows) {
+    for (const r of run.activeRows) {
         if (r.type === "workflow-done" || r.type === "workflow-failed") {
             open = false;
             continue;
@@ -720,7 +725,7 @@ export const workflowRows = (file, workflow) => fs.existsSync(file)
     ? readStatusRows(file).filter((r) => r.workflow === workflow)
     : [];
 /** The key set of the tests a plan's `TEST FIRST` lines name (done tasks included), or null with no plan. */
-function plannedKeys(plan) {
+export function plannedKeys(plan) {
     return plan === undefined
         ? null
         : new Set(readTestFirst(plan).flatMap((s) => s.kind === "test" ? s.tests.map((t) => redKey(s.task, t.test, t.name)) : []));
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 195468bd0..045203c0e 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -523,3 +523,4 @@
 {"schema":3,"ts":1796128556310,"firstTs":1796128556310,"updates":1,"kind":"deferral","key":"952-between-run-wait-and-issue-to-ship-days","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["952","942","https://github.com/cbartens/bkit/issues/952","https://github.com/cbartens/bkit/issues/942"],"type":"feature","category":"observability","severity":"LOW","reason":"scope-declared","summary":"Waiting time between separate workflow runs on one issue and issue-to-ship elapsed days are tracked in #942 rather than #952","description":"The #952 Constraints and non-goals section explicitly scopes #952 to within-run wall-clock splits and assigns between-run waiting time and issue-to-ship days to #942.","remediation":"Implement per-issue between-run wait and issue-to-ship duration reporting in #942.","status":"OPEN"}
 {"schema":3,"ts":1796129172160,"firstTs":1796129172160,"updates":1,"kind":"deferral","key":"1000-strategy-label-cleanup-owned-by-907","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1000-build-one-engine","907","docs/plans/202612/907-fix-loops-drop-plan.md"],"type":"issue","category":"agentic","severity":"LOW","reason":"own-cycle","status":"OPEN","summary":"Deleting Strategy, nextStrategy, finalSpent, the stale ledgers/status.ts strategy comment, and workflows.md ladder prose belongs to #907","description":"Issue #1000 notes that once STANDARD / PIVOT / FINAL go in #907, finalSpent, nextStrategy, the stale comment in .bkit/core/engine/ledgers/status.ts, and the ladder line in .bkit/core/.bkit/workflows.md can be deleted. That work is plan-sized because it spans status.ts, counters.ts, decisions.ts, steps.ts, issues.ts, run-facts.ts, five workflows, and twelve prompts, and already has its own approved plan in docs/plans/202612/907-fix-loops-drop-plan.md.","remediation":"Execute docs/plans/202612/907-fix-loops-drop-plan.md (#907) and remove the remaining status route --require=strategy calls from bkit-build.md."}
 {"schema":3,"ts":1796129172161,"firstTs":1796129172161,"updates":1,"kind":"deferral","key":"1000-debug-test-loop-routing-owned-by-1013","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1000-build-one-engine","1013",".bkit/core/engine/commands/workflow/loops.ts",".bkit/core/workflows/bkit-debug.md"],"type":"feature","category":"agentic","severity":"LOW","reason":"own-cycle","status":"OPEN","summary":"Engine-owned build test verdict ingestion, set-based loopProgress comparison, and /bkit-debug Step 3 loop routing belong to #1013","description":"Downstream #1013 extends engine-owned test-round routing to steps finish (deriving build-run-tests verdict and failures from test-run rows), replaces failure-count comparison in loopProgress with failing-test name sets, and replaces bkit-debug.md Step 3's hand-matched five-way route table. That work is plan-sized because it changes progress semantics and multi-workflow test-step contracts across build and debug.","remediation":"Implement #1013 on top of bkit loops next and LOOPS once #1000 merges."}
+{"schema":3,"ts":1796176461725,"firstTs":1796176461725,"updates":1,"kind":"deferral","key":"1062-code-step-re-challenge-low-bkit-core-engine-commands-workflow-tests-ts-934","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1062-code-step-re"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`orderWorkflowRows` reinserts sorted timestamped rows into original timestamped slots, teleporting an earlier timestamped `build-plan-tests` row past an untimestamped closing step when an older timestamped row sits at EOF","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/tests.ts:934: `orderWorkflowRows` reinserts sorted timestamped rows into original timestamped slots, teleporting an earlier timestamped `build-plan-tests` row past an untimestamped closing step when an older timestamped row sits at EOF. Done when: `orderWorkflowRows` in `.bkit/core/engine/commands/workflow/tests.ts` anchors each untimestamped row to its preceding timestamped row's `at` (or before the first timestamped row when none precedes it) and stably sorts by `(effectiveAt, originalIndex)` instead of writing sorted timestamped rows back into `slots`, so an older timestamped row appended at EOF cannot push an earlier timestamped `build-plan-tests` row past a subsequent untimestamped closing step (reopening `bkit tests red` to exit 0) or push a timestamped closing step past a subsequent untimestamped `build-plan-tests` row (falsely refusing `bkit tests red` with exit 2). Cross-ref: `.bkit/core/engine/ledgers/status.ts` (`fold` ordering contract); `docs/security.md` § Input validation.","source":".bkit/core/engine/commands/workflow/tests.ts:934","status":"OPEN"}
