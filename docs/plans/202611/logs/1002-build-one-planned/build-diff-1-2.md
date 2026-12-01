diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index a7a8f2eef..10e335b0f 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -10,7 +10,6 @@ import { describe, expect, it } from "vitest";
 import { callWords, stepSections } from "../../checks/status-holes";
 import { COMMANDS } from "../../commands/registry";
 import { WORKFLOW_STEPS } from "../../commands/workflow/step-table";
-import { blockedTests } from "../../commands/workflow/tests";
 import { substituteWorkflow } from "../../render/trackers";
 
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
@@ -3070,13 +3069,6 @@ describe("questions never re-run a check without a change", () => {
 describe("planned tests a code step changed", () => {
   const prompt = (name: string) =>
     fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");
-  /** A BLOCKED test line form (`{N}`, `{file}`, `{name}`, `{why}`) filled in the way an agent fills it. */
-  const filled = (form: string) =>
-    form
-      .replaceAll("{N}", "1")
-      .replaceAll("{file}", "src/a.test.ts")
-      .replaceAll("{name}", "adds a row")
-      .replaceAll("{why}", "the new setup line");
   const FORM = (kind: "TASK" | "Gap") =>
     new RegExp(`BLOCKED — ${kind} \\{N\\}: test \`\\{file\\}\` \`\\{name\\}\` — \\{why\\}`);
   /** The line holding the keep-and-log case (a correct code change forces a planned-test edit), with the lines under it. */
@@ -3097,20 +3089,10 @@ describe("planned tests a code step changed", () => {
       .filter((l) => l.includes("planned test case"));
     expect(reasks).toHaveLength(3);
     const kinds = ["TASK", "Gap", "Gap"] as const;
-    /** The task a filled line names: `TASK {N}` names task 1, a `Gap {N}` line names none. */
-    const taskOf = { TASK: 1, Gap: null } as const;
     reasks.forEach((line, i) => {
       const kind = kinds[i]!;
       const form = FORM(kind).exec(line.replaceAll("``", ""));
       expect(form, `exit 11 re-ask ${i + 1} offers no ${kind} test line form`).not.toBeNull();
-      expect(blockedTests(filled(form![0]))).toEqual([
-        {
-          test: "src/a.test.ts",
-          name: "adds a row",
-          reason: "the new setup line",
-          task: taskOf[kind],
-        },
-      ]);
       // The agent appends its DONE line again after the BLOCKED one.
       const after = line.slice(line.indexOf(form![0]) + form![0].length);
       expect(after).toMatch(new RegExp(`DONE — ${kind} \\{N\\}`));
@@ -3144,7 +3126,6 @@ describe("planned tests a code step changed", () => {
     const text = keepCase(prompt("bkit-build-plan-tasks"));
     const form = FORM("TASK").exec(text.replaceAll("``", ""));
     expect(form, "the keep-and-log case has no TASK test line form").not.toBeNull();
-    expect(blockedTests(filled(form![0]))).toHaveLength(1);
     expect(text).toMatch(/DONE/);
     expect(text).toMatch(/prettier/);
   });
@@ -3154,7 +3135,6 @@ describe("planned tests a code step changed", () => {
     const text = keepCase(whole);
     const form = FORM("Gap").exec(text.replaceAll("``", ""));
     expect(form, "the keep-and-log case has no Gap test line form").not.toBeNull();
-    expect(blockedTests(filled(form![0]))).toHaveLength(1);
     expect(text).toMatch(/DONE/);
     expect(text).toMatch(/prettier/);
     const log = whole.slice(whole.indexOf("## Remediation Log"));
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index a1afa63f3..a7876119d 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -14,7 +14,13 @@ import {
   EXIT_HARD_BLOCKERS,
 } from "./decisions";
 import { EXIT_ROW_REFUSED } from "./ledgers";
-import { decisionHeader, decisionItems, parseDecisionItems, pauseStatus } from "./open-decision";
+import {
+  decisionHeader,
+  decisionItems,
+  openDecision,
+  parseDecisionItems,
+  pauseStatus,
+} from "./open-decision";
 
 const dirs: string[] = [];
 const runtimeBefore = process.env.BKIT_RUNTIME;
@@ -539,6 +545,37 @@ describe("bkit decisions skip", () => {
 });
 
 describe("bkit decisions apply --by=headless", () => {
+  it("an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
+    fs.writeFileSync(
+      out,
+      fs
+        .readFileSync(out, "utf-8")
+        .replace("Question: CHALLENGE", "Question: CHANGED_TESTS")
+        .replace("From: challenge", "From: summary\nPause step: 15"),
+    );
+    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
+    const applied = await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    expect(applied.code, applied.err).toBe(0);
+    const before = fs.readFileSync(out, "utf-8");
+    expect(openDecision(logs, root, "build", 1)).toMatchObject({
+      question: "CHANGED_TESTS",
+      from: "summary",
+      pauseStep: 15,
+      status: "ASSUMED",
+    });
+    expect(pauseItems(out)[0]).toMatchObject({
+      decision: expect.stringMatching(/^Accept \(assumed\)/),
+      by: "headless",
+    });
+    expect(fs.readFileSync(out, "utf-8")).toBe(before);
+    expect(statusRows(out).filter((row) => row.type === "decision-answer")).toHaveLength(1);
+    expect(fs.readdirSync(logs).filter((name) => /^build-decision-/.test(name))).toEqual([
+      path.basename(out),
+    ]);
+  });
+
   it("takes each recommendation: an Accept is assumed, Fix now is written as such", async () => {
     const { root, logs } = checkout();
     const { out } = await composeCounted(root, logs, ITEMS);
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 884118389..9e0cb99b9 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -122,6 +122,22 @@ const pause = (o: { headers: string[]; loop?: string | null; answer?: string | n
 const SETTLED = ["Status: DECIDED", "From: verify", "Group: 1", "Source changed: false"];
 
 describe("decision file readers", () => {
+  it("an existing CHANGED_TESTS pause remains readable after the summary stops creating it", () => {
+    const text = orchestratorFile({ from: "summary" }).replace(
+      "Question: CHALLENGE",
+      "Question: CHANGED_TESTS",
+    );
+    const { tree, logDir, read, rel } = rowDir(text, [startRow(true)]);
+    expect(openDecision(logDir, tree, "build", 1)).toMatchObject({
+      question: "CHANGED_TESTS",
+      from: "summary",
+      status: "OPEN",
+      counted: false,
+    });
+    expect(decisionItems(read, rel)).toEqual([expect.objectContaining({ n: 2, decision: null })]);
+    expect(pauseStatus(read, rel)).toBe("OPEN");
+  });
+
   it("decisionHeader reads the header block only, first value winning", () => {
     const text = pause({ headers: [...SETTLED, "From: tests"], answer: "Gate: FAIL" });
     expect(decisionHeader(text)).toEqual({
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index 6803dc86c..48a144dd6 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -11,6 +11,7 @@ import { afterEach, beforeEach, describe, expect, it } from "vitest";
 import { useGateRunner } from "../../../../../vitest.gate-fixture";
 import { tierTimeouts } from "../../../../../vitest.timeout-budget";
 import { requireTsx } from "../../../../../vitest.tsx-bin";
+import { blockHash } from "./tests";
 
 const BUDGET = tierTimeouts(true);
 const CLI = path.resolve(".bkit/core/engine/cli.ts");
@@ -160,7 +161,7 @@ const finishArgs = (step: string, agent: string, log: string, group?: number) =>
 ];
 
 describe("the planned-test lock across groups", () => {
-  it("a cross-group change logged BLOCKED passes its own step and every later one, and green lists it as changed", () => {
+  it("a persisted cross-group code change remains readable by later steps and green", () => {
     redRows();
     // Group 2's code step edits group 1's planned test (new setup line) and logs it BLOCKED.
     write(FIRST.file, FIRST_BODY.replace("    expect(", "    setup();\n    expect("));
@@ -179,10 +180,29 @@ describe("the planned-test lock across groups", () => {
         "",
       ].join("\n"),
     );
-    const own = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
+    fs.appendFileSync(
+      path.join(cwd, STATUS),
+      JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tasks",
+        status: "DONE",
+        group: 2,
+        changedTests: [
+          {
+            task: 1,
+            test: FIRST.file,
+            testName: FIRST.name,
+            reason: "the new src/c.ts needs setup()",
+            blob: git("rev-parse", `HEAD:${FIRST.file}`),
+            after: git("hash-object", "-w", FIRST.file),
+            block: blockHash(fs.readFileSync(path.join(cwd, FIRST.file), "utf-8"), FIRST.name),
+          },
+        ],
+      }) + "\n",
     );
-    expect(own.status, own.stderr).toBe(0);
+    git("add", "-A");
+    git("commit", "-q", "-m", "legacy code change");
     const rows = fs
       .readFileSync(path.join(cwd, STATUS), "utf-8")
       .trim()
@@ -404,6 +424,141 @@ const groupOneRed = () => {
 };
 const takeoverBody = FIRST_BODY.replace("toBe(1)", "toBe(2)");
 
+/** A fix round in group 3 with its owning TASK 6 still open. */
+const openOwnerFix = () => {
+  redRows();
+  const plan = PLAN.replaceAll("group 2", "group 3")
+    .replace("TASK GROUP 2", "TASK GROUP 3")
+    .replaceAll("task 2", "task 6")
+    .replace("TASK 2:", "TASK 6:");
+  write("plan.md", plan);
+  const rows = fs
+    .readFileSync(path.join(cwd, STATUS), "utf-8")
+    .trim()
+    .split("\n")
+    .map((line) => JSON.parse(line));
+  rows[1].group = 3;
+  rows[1].tests[0].task = 6;
+  write(STATUS, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
+  git("add", "-A");
+  git("commit", "-q", "-m", "open owner red");
+  write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
+  write("src/c.ts", "export const other = () => 2;\n");
+  write(
+    "logs/fix-log.md",
+    "Verdict: PASS\nStrategy: STANDARD\nFailures: 0\nFixed: 1\n\n<!-- verdict:end -->\n\n# Fix\n\nDONE — Gap 1: corrected row setup\n",
+  );
+};
+
+const finishOpenFix = () =>
+  bkit(
+    ...finishArgs(
+      "build-plan-gaps-remediate",
+      "bkit-build-plan-gaps-remediate",
+      "logs/fix-log.md",
+      3,
+    ),
+  );
+
+describe("planned-test refusal and takeover", () => {
+  it("a fix that removes lines of an open task's planned test in its own group", () => {
+    openOwnerFix();
+    const refused = finishOpenFix();
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.contradicts).toEqual([
+      expect.objectContaining({ test: SECOND.file, name: SECOND.name, from: 6 }),
+    ]);
+    const after = fs.readFileSync(path.join(cwd, "plan.md"), "utf-8");
+    expect(after).toContain("from TASK 6");
+    const retry = finishOpenFix();
+    expect(retry.status).toBe(11);
+    expect(retry.json.contradicts).toEqual(refused.json.contradicts);
+    expect(fs.readFileSync(path.join(cwd, "plan.md"), "utf-8")).toBe(after);
+  });
+
+  it("one refused finish hands a ticked owner's test and an open owner's test to one takeover group", () => {
+    openOwnerFix();
+    write(FIRST.file, FIRST_BODY.replace("toBe(1)", "toBe(2)"));
+    const refused = finishOpenFix();
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.contradicts).toEqual(
+      expect.arrayContaining([
+        expect.objectContaining({ test: FIRST.file, from: 1 }),
+        expect.objectContaining({ test: SECOND.file, from: 6 }),
+      ]),
+    );
+    expect(refused.json.contradicts).toHaveLength(2);
+    const pending = bkit("tasks", "takeover", "--pending", "--plan=plan.md", `--file=${STATUS}`);
+    expect(pending.json.pending).toMatchObject({ group: 4 });
+    expect(pending.json.pending.tasks).toEqual([
+      ...new Set(refused.json.contradicts.map((entry: { takeover: number }) => entry.takeover)),
+    ]);
+  });
+
+  it("a BLOCKED line cannot permit an additive change to a planned test", () => {
+    groupOneRed();
+    write(FIRST.file, FIRST_BODY.replace("    expect", "    const setup = 1;\n    expect"));
+    write(
+      "logs/execute-log.md",
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Code\n\nBLOCKED — TASK 2: test \`${FIRST.file}\` \`${FIRST.name}\` — new setup\nDONE — TASK 2: added setup\n`,
+    );
+    const refused = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-log.md", 2),
+    );
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.tests).toEqual([
+      expect.objectContaining({ test: FIRST.file, name: FIRST.name }),
+    ]);
+  });
+
+  it("a takeover reason comes from the recorded test change without a BLOCKED line", () => {
+    openOwnerFix();
+    const refused = finishOpenFix();
+    expect(refused.status, refused.stderr).toBe(11);
+    const rows = fs
+      .readFileSync(path.join(cwd, STATUS), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line));
+    const takeover = rows.find((row) => row.step === "build-takeover");
+    expect(takeover).toMatchObject({ from: 6, test: SECOND.file, name: SECOND.name });
+    expect(takeover.reason).toEqual(expect.any(String));
+    expect(takeover.reason.trim().length).toBeGreaterThan(0);
+    expect(refused.json.problem).toContain(SECOND.name);
+  });
+
+  it("the tests step's refusal names the recorded red of the test it refuses", () => {
+    redRows();
+    const blob = git("hash-object", "-w", FIRST.file);
+    write(FIRST.file, takeoverBody);
+    git("add", FIRST.file);
+    git("commit", "-q", "-m", "different head test");
+    write(
+      "logs/tests-log.md",
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\nWROTE — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`\n`,
+    );
+    const refused = bkit(
+      ...finishArgs("build-plan-tests", "bkit-build-plan-tests", "logs/tests-log.md", 2),
+    );
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.problem).toContain(blob);
+    expect(refused.json.problem).toContain(`git show ${blob}`);
+    expect(git("show", blob)).toBe(FIRST_BODY.trim());
+    expect(git("show", `HEAD:${FIRST.file}`)).toBe(takeoverBody.trim());
+  });
+
+  it("the code step's refusal identifies the recorded red to restore", () => {
+    openOwnerFix();
+    const row = JSON.parse(fs.readFileSync(path.join(cwd, STATUS), "utf-8").trim().split("\n")[1]);
+    const blob = row.tests[0].blob;
+    const refused = finishOpenFix();
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.problem).toContain(blob);
+    expect(refused.json.problem).toContain(`git show ${blob}`);
+    expect(git("show", blob)).toContain("toBe(1)");
+  });
+});
+
 describe("a takeover of an earlier task's planned test", () => {
   it("a takeover across groups lets the next code step finish", () => {
     write("plan.md", TAKEOVER_PLAN);
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 51967abe6..f385a6d45 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -2915,7 +2915,7 @@ describe("bkit steps finish — the tests step touches only tests, the code step
       artifact: "logs/execute-1-log.md",
     });
     expect(r.json.problem).toContain(TEST.file);
-    expect(r.json.problem).toContain("BLOCKED");
+    expect(r.json.problem).toContain("recorded planned-test baseline");
     unchanged(cwd, head, status);
   });
 
@@ -3031,7 +3031,7 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
     expect(r.json.touched).toEqual([TEST.file]);
     expect(r.json.problem).toContain(`"${TEST.name}"`);
-    expect(r.json.problem).toContain("other edits to the file stay");
+    expect(r.json.problem).toContain("Other edits to those files stay");
     const friction = fs
       .readFileSync(path.join(cwd, ".bkit/friction.jsonl"), "utf-8")
       .trim()
@@ -3276,6 +3276,35 @@ describe("bkit steps finish — the tests step touches only tests, the code step
   const later = (argv: string[], from: string, to: string) => argv.map((a) => a.replace(from, to));
   const textOfTest = (cwd: string) => fs.readFileSync(path.join(cwd, TEST.file), "utf-8");
 
+  /** A persisted code-step change written by an earlier engine. */
+  const legacyChange = (cwd: string) => {
+    const blob = git(cwd, "rev-parse", `HEAD:${TEST.file}`);
+    fs.appendFileSync(
+      path.join(cwd, STATUS),
+      JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tasks",
+        status: "DONE",
+        group: 1,
+        attempt: 1,
+        changedTests: [
+          {
+            task: 1,
+            test: TEST.file,
+            testName: TEST.name,
+            block: blockHash(textOfTest(cwd), TEST.name),
+            reason: "legacy setup",
+            blob,
+            after: blobOf(cwd, TEST.file),
+          },
+        ],
+      }) + "\n",
+    );
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "legacy recorded change");
+  };
+
   /** The two-test file with `a` expectation lines added to the planned test and `b` to the other (changes that only add). */
   const grown = (body: (p: string, o: string) => string, a: number, b: number) =>
     body("1", "0")
@@ -3294,7 +3323,7 @@ describe("bkit steps finish — the tests step touches only tests, the code step
         ].join("\n"),
       );
 
-  it("lets a code step through when its log's BLOCKED line names the changed planned test, and records the change on its row", async () => {
+  it("refuses a code step whose BLOCKED line names its changed planned test", async () => {
     const { cwd, body } = twoTests();
     write(
       cwd,
@@ -3306,22 +3335,12 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     );
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "new setup line"));
     const r = await run(cwd, EXECUTE);
-    expect(r.code).toBe(0);
-    const [row] = stepRows(cwd, "build-plan-tasks");
-    expect(row!.changedTests).toEqual([
-      {
-        task: 1,
-        test: TEST.file,
-        testName: TEST.name,
-        block: blockHash(textOfTest(cwd), TEST.name),
-        reason: "new setup line",
-        blob: expect.any(String),
-        after: expect.any(String),
-      },
-    ]);
+    expect(r.code).toBe(11);
+    expect(stepRows(cwd, "build-plan-tasks")).toEqual([]);
+    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
   });
 
-  it("lets a code step through when its BLOCKED line names the changed test by the last segment of its name", async () => {
+  it("refuses a changed planned test named by its last segment in a BLOCKED line", async () => {
     const { cwd, body } = twoTests();
     const status = path.join(cwd, STATUS);
     fs.writeFileSync(
@@ -3333,27 +3352,19 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     write(cwd, TEST.file, grown(body, 1, 0));
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
     const r = await run(cwd, EXECUTE);
-    expect(r.code).toBe(0);
-    const [row] = stepRows(cwd, "build-plan-tasks");
-    expect(row!.changedTests).toEqual([
-      expect.objectContaining({ testName: `rows > ${TEST.name}`, reason: "needs a 2" }),
-    ]);
+    expect(r.code).toBe(11);
+    expect(stepRows(cwd, "build-plan-tasks")).toEqual([]);
+    expect(r.json.tests).toEqual([{ test: TEST.file, name: `rows > ${TEST.name}` }]);
   });
 
-  it("lets a gaps-remediate step through when its log's Gap BLOCKED line names the changed planned test", async () => {
+  it("refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test", async () => {
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, grown(body, 1, 0));
     appendTo(cwd, "logs/remediate-1-log.md", blockedLine("Gap", 1, TEST.name, "gap fix needs a 2"));
     const r = await run(cwd, REMEDIATE);
-    expect(r.code).toBe(0);
-    const [row] = stepRows(cwd, "build-plan-gaps-remediate");
-    expect(row!.changedTests).toEqual([
-      expect.objectContaining({
-        test: TEST.file,
-        testName: TEST.name,
-        reason: "gap fix needs a 2",
-      }),
-    ]);
+    expect(r.code).toBe(11);
+    expect(stepRows(cwd, "build-plan-gaps-remediate")).toEqual([]);
+    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
   });
 
   /** twoTests, plus a second planned test ("counts rows") recorded red at its committed lines. */
@@ -3376,7 +3387,7 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     return fx;
   }
 
-  it("records only the changed test when a BLOCKED line also names an unchanged one", async () => {
+  it("refuses only the changed test when a BLOCKED line also names an unchanged one", async () => {
     const { cwd, body } = withCountsRow();
     write(cwd, TEST.file, grown(body, 1, 0));
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
@@ -3386,38 +3397,41 @@ describe("bkit steps finish — the tests step touches only tests, the code step
       blockedLine("TASK", 2, "counts rows", "thought it changed"),
     );
     const r = await run(cwd, EXECUTE);
-    expect(r.code).toBe(0);
-    const [row] = stepRows(cwd, "build-plan-tasks");
-    expect(row!.changedTests).toEqual([expect.objectContaining({ testName: TEST.name })]);
+    expect(r.code).toBe(11);
+    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
   });
 
-  it("refuses only the changed planned tests no BLOCKED line of the log names", async () => {
+  it("refuses all changed planned tests whether a BLOCKED line names them", async () => {
     const { cwd, body } = withCountsRow();
     write(cwd, TEST.file, grown(body, 1, 1));
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 2, "counts rows", "needs a 3"));
     const r = await run(cwd, EXECUTE);
     expect(r.code).toBe(11);
-    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
+    expect(r.json.tests).toEqual([
+      { test: TEST.file, name: TEST.name },
+      { test: TEST.file, name: "counts rows" },
+    ]);
   });
 
-  it("the refusal names the BLOCKED line the engine reads", async () => {
+  it("the refusal names the recorded baseline to restore", async () => {
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, grown(body, 1, 1));
     const r = await run(cwd, EXECUTE);
     expect(r.code).toBe(11);
-    expect(r.json.problem).toMatch(/BLOCKED — TASK [^:]+: test `src\/a\.test\.ts` `adds a row` — /);
+    expect(r.json.problem).toContain("git show ");
   });
 
-  it("the exit 11 help names the BLOCKED line that lets a change through", () => {
+  it("the exit 11 help names restoration and takeover", () => {
     const codes = stepsCommand.verbs.finish!.exitCodes as Record<number, string>;
-    expect(codes[11]).toMatch(/BLOCKED — [^`]*test `/);
+    expect(codes[11]).toContain("restore the recorded baseline");
+    expect(codes[11]).toContain("takeover");
   });
 
   it("passes a later code step that leaves a BLOCKED change as it is", async () => {
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, grown(body, 1, 0));
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
-    expect((await run(cwd, EXECUTE)).code).toBe(0);
+    legacyChange(cwd);
     expect(stepRows(cwd, "build-plan-tasks")[0]!.changedTests).toHaveLength(1);
     write(cwd, "src/b.ts", "export const b = 2;\n");
     const r = await run(cwd, REMEDIATE);
@@ -3428,7 +3442,7 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, grown(body, 1, 0));
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
-    expect((await run(cwd, EXECUTE)).code).toBe(0);
+    legacyChange(cwd);
     expect(stepRows(cwd, "build-plan-tasks")[0]!.changedTests).toEqual([
       expect.objectContaining({ testName: TEST.name }),
     ]);
@@ -3439,11 +3453,11 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
   });
 
-  it("records the newer lines when a later code step re-changes a recorded test under a new BLOCKED line", async () => {
+  it("refuses a new BLOCKED reason for another edit of a legacy recorded change", async () => {
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, grown(body, 1, 0));
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
-    expect((await run(cwd, EXECUTE)).code).toBe(0);
+    legacyChange(cwd);
     write(cwd, TEST.file, grown(body, 2, 0));
     copyLog(
       cwd,
@@ -3452,22 +3466,16 @@ describe("bkit steps finish — the tests step touches only tests, the code step
       blockedLine("TASK", 1, TEST.name, "needs a 3 after all"),
     );
     const r = await run(cwd, later(EXECUTE, "execute-1-log", "execute-2-log"));
-    expect(r.code).toBe(0);
-    const rows = stepRows(cwd, "build-plan-tasks");
-    expect(rows.at(-1)!.changedTests).toEqual([
-      expect.objectContaining({
-        testName: TEST.name,
-        block: blockHash(textOfTest(cwd), TEST.name),
-        reason: "needs a 3 after all",
-      }),
-    ]);
+    expect(r.code).toBe(11);
+    expect(stepRows(cwd, "build-plan-tasks")).toHaveLength(1);
+    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
   });
 
   it("uses a red the tests step recorded after a code step's change as the baseline", async () => {
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, grown(body, 1, 0));
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
-    expect((await run(cwd, EXECUTE)).code).toBe(0);
+    legacyChange(cwd);
     expect(stepRows(cwd, "build-plan-tasks")[0]!.changedTests).toEqual([
       expect.objectContaining({ testName: TEST.name }),
     ]);
@@ -3525,7 +3533,7 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, addsLines(body("1", "0"), "expect(addRow()).toBeDefined();"));
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a check"));
-    expect((await run(cwd, EXECUTE)).code).toBe(0);
+    legacyChange(cwd);
     expect(stepRows(cwd, "build-plan-tasks")[0]!.changedTests).toHaveLength(1);
     // A later remediate step puts the test back as the tests step wrote it.
     write(cwd, TEST.file, body("1", "0"));
@@ -3539,11 +3547,11 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(r.json.problem).toMatch(/recorded change|changedTests/);
   });
 
-  it("the refusal of a re-change says the logged reason is already recorded", async () => {
+  it("a repeated BLOCKED reason cannot permit an edit to a legacy recorded change", async () => {
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, addsLines(body("1", "0"), "expect(addRow()).toBeDefined();"));
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
-    expect((await run(cwd, EXECUTE)).code).toBe(0);
+    legacyChange(cwd);
     write(
       cwd,
       TEST.file,
@@ -3557,9 +3565,8 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     const r = await run(cwd, later(EXECUTE, "execute-1-log", "execute-2-log"));
     expect(r.code).toBe(11);
     expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
-    expect(r.json.problem).toContain("needs a 2");
-    expect(r.json.problem).toMatch(/already recorded/);
-    expect(r.json.problem).toMatch(/new reason/);
+    expect(r.json.problem).toContain("recorded change");
+    expect(r.json.problem).toContain("git show ");
   });
 
   it("refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11", async () => {
@@ -3570,11 +3577,9 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     const r = await run(cwd, EXECUTE);
     expect(r.code).toBe(11);
     expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
-    expect(r.json.problem).toMatch(/refuses a BLOCKED-named change that removes a line/);
-    expect(r.json.problem).toMatch(
-      /the engine refuses a BLOCKED-named change that removes a line of a planned test/,
-    );
+    expect(r.json.problem).toContain("recorded planned-test baseline");
     expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    expect(stepRows(cwd, "build-plan-tasks")).toEqual([]);
   });
 
   /**
@@ -3606,26 +3611,28 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(r.code).toBe(11);
     expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
     expect(r.json.contradicts).toEqual([
-      { test: TEST.file, name: TEST.name, from: 1, task: 2, takeover: 3 },
+      { test: TEST.file, name: TEST.name, from: 1, task: 1, takeover: 3 },
     ]);
     const plan = planOf(cwd);
     expect(plan).toContain("<!-- bkit:group 3 start -->");
     expect(plan).toContain("- [ ] **TASK 3:** Take over `adds a row` from TASK 1");
-    expect(plan).toContain("  - **DEPENDS ON:** 2");
+    expect(plan).toContain("  - **DEPENDS ON:** 1");
     expect(stepRows(cwd, "build-takeover")).toEqual([
       expect.objectContaining({ task: 3, from: 1, test: TEST.file, name: TEST.name }),
     ]);
-    expect(stepRows(cwd, "build-takeover")[0]!.reason).toBe("rows now start at 0");
+    expect(stepRows(cwd, "build-takeover")[0]!.reason).toContain(
+      "changed the recorded planned test from TASK 1",
+    );
     expect(stepRows(cwd, "build-plan-tasks")).toEqual([]);
     expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
   });
 
   it("the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it", async () => {
     const r = await contradicting(true).finish();
-    expect(r.json.problem).toContain("owned by an earlier, ticked task (TASK 1)");
-    expect(r.json.problem).toContain("the build added takeover TASK 3");
-    expect(r.json.problem).toContain("put it back as the tests step left it");
-    expect(r.json.problem).toContain("a BLOCKED line does not keep it");
+    expect(r.json.problem).toContain("recorded planned-test baseline");
+    expect(r.json.problem).toContain("The build assigned takeover TASK 3");
+    expect(r.json.problem).toContain("Restore each test's recorded lines");
+    expect(r.json.problem).toContain("rewrite the tests in its tests step");
     expect(r.json.problem).not.toContain("or keep the edit and log");
   });
 
@@ -3636,20 +3643,20 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     const again = await finish();
     expect(again.code).toBe(11);
     expect(again.json.contradicts).toEqual([
-      { test: TEST.file, name: TEST.name, from: 1, task: 2, takeover: 3 },
+      { test: TEST.file, name: TEST.name, from: 1, task: 1, takeover: 3 },
     ]);
     expect(planOf(cwd)).toBe(once);
     expect(stepRows(cwd, "build-takeover")).toHaveLength(1);
   });
 
-  it("exit 11 names no contradiction and adds no task while the owning task is open", async () => {
+  it("exit 11 adds a takeover while the owning task is open", async () => {
     const { cwd, finish } = contradicting(false);
     const before = planOf(cwd);
     const r = await finish();
     expect(r.code).toBe(11);
-    expect(r.json.contradicts).toEqual([]);
-    expect(planOf(cwd)).toBe(before);
-    expect(stepRows(cwd, "build-takeover")).toEqual([]);
+    expect(r.json.contradicts).toEqual([expect.objectContaining({ from: 1, takeover: 3 })]);
+    expect(planOf(cwd)).not.toBe(before);
+    expect(stepRows(cwd, "build-takeover")).toHaveLength(1);
   });
 
   it("a mixed refusal names both tests and words the problem for each kind", async () => {
@@ -3682,17 +3689,13 @@ describe("bkit steps finish — the tests step touches only tests, the code step
       { test: TEST.file, name: "counts rows" },
     ]);
     expect(r.json.contradicts).toEqual([
-      { test: TEST.file, name: TEST.name, from: 1, task: 2, takeover: 3 },
+      expect.objectContaining({ test: TEST.file, name: TEST.name, from: 1, takeover: 3 }),
+      expect.objectContaining({ test: TEST.file, name: "counts rows", from: 2, takeover: 4 }),
     ]);
-    expect(r.json.problem).toContain(
-      `\`${TEST.file}\` "${TEST.name}" is owned by an earlier, ticked task`,
-    );
-    expect(r.json.problem).toContain(
-      `\`${TEST.file}\` "counts rows" differs from what the group's tests step recorded at its red`,
-    );
-    expect(r.json.problem).toContain("or keep the edit and log one line per test");
-    expect(r.json.problem).toContain("BLOCKED — TASK {N}: test `src/a.test.ts` `counts rows`");
-    expect(r.json.problem).not.toContain("BLOCKED — TASK {N}: test `src/a.test.ts` `adds a row`");
+    expect(r.json.problem).toContain("Restore each test's recorded lines");
+    expect(r.json.problem).toContain("The build assigned takeover TASK 3, 4");
+    expect(r.json.problem).toContain("git show ");
+    expect(r.json.problem).not.toContain("or keep the edit");
   });
 
   it("a chain of takeovers gives one contradiction, from the latest owner", async () => {
@@ -3739,16 +3742,15 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     const r = await run(cwd, EXECUTE);
     expect(r.code).toBe(11);
     expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
-    expect(r.json.problem).toMatch(/refuses a BLOCKED-named change that removes a line/);
+    expect(r.json.problem).toContain("recorded planned-test baseline");
     expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
   });
 
-  it("records the baseline blob on a BLOCKED-named change that only adds lines", async () => {
+  it("preserves the baseline blob in a legacy additive change record", async () => {
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, addsLines(body("1", "0"), "expect(addRow()).toBeDefined();"));
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "an added check"));
-    const r = await run(cwd, EXECUTE);
-    expect(r.code).toBe(0);
+    legacyChange(cwd);
     const [row] = stepRows(cwd, "build-plan-tasks");
     const [record] = row!.changedTests as Array<Record<string, unknown>>;
     expect(typeof record!.blob).toBe("string");
@@ -3935,8 +3937,8 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "the check is wrong"));
     const r = await run(cwd, EXECUTE);
     expect(r.code).toBe(11);
-    expect(r.json.problem).toMatch(/verify reads[^.]*added lines?/);
-    expect(r.json.problem).not.toMatch(/cannot remove or loosen/);
+    expect(r.json.problem).toContain("Restore each test's recorded lines");
+    expect(r.json.problem).toContain("git show ");
   });
 
   it("exit codes list 11 as planned tests touched and 15 as source touched in the tests step", () => {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 9cf3469c2..d5b5cd5b8 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -86,18 +86,26 @@ import {
 } from "./tracker.js";
 import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
 import {
-  blockedTests,
   PLAN_TASKS_STEP,
   readTestFirst,
   resolveGate,
   runPlanPath,
   sameTestName,
   touchedTests,
-  baselineDiff,
+  type TouchedDetail,
+  doneTasks,
 } from "./tests.js";
 import { addTakeoverTasks, type TakeoverEntry } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
 
+/** The recorded file blob an agent can inspect while restoring one locked test. */
+function recordedTestBaseline(test: TouchedDetail): string {
+  const baseline = test.fromChange ? "recorded change" : "recorded red";
+  return test.text === null
+    ? `${codeSpan(test.test)} ${codeSpan(test.name)} has no recorded file blob. Read its TASK ${test.task} red record before restoring it.`
+    : `${codeSpan(test.test)} ${codeSpan(test.name)} ${baseline} is blob ${test.text}. Inspect it with \`git show ${test.text}\`.`;
+}
+
 /**
  * An `agent-rework` friction row for a refused planned-test edit: the step reruns, so
  * `bkit stats` counts it. Best effort — a ledger that cannot be written never changes
@@ -1792,74 +1800,33 @@ async function finish(ctx: RunContext): Promise<number> {
         ? runPlanPath(path.resolve(ctx.cwd, file))
         : path.resolve(ctx.cwd, planArg);
     const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
-    const changed = touchedTests(top, file, workflow, plan);
-    // A BLOCKED line of the step's log naming a changed test lets it through (recorded on the
-    // row), unless an earlier record of that test already carries the line's reason.
-    const logRead = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
-    const blocked = logRead?.ok ? blockedTests(logRead.text) : [];
-    const changedTests: Array<Record<string, unknown>> = [];
-    const tests: Array<{ test: string; name: string }> = [];
-    /** Why each refused test is refused, in step with `tests`. */
-    const why: Array<{ fromChange: boolean; removed: boolean; reused: string | null }> = [];
-    /**
-     * Refused tests a later task contradicts: a BLOCKED line names the test, the change removes
-     * lines, and the owning task's box is ticked. One entry per test, from its latest owner
-     * (a chain of takeovers gives every owner the same baseline).
-     */
-    const latestOwner = new Map<string, TakeoverEntry>();
-    const ticked = new Set(
+    const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
+    const completed = execution?.ok ? doneTasks(execution.text) : [];
+    const changingTask =
       parsePlanBlocks(plan ?? "")
-        .tasks.filter((t) => t.done)
-        .map((t) => t.task),
-    );
+        .tasks.filter((t) => t.group === group && completed.includes(t.task))
+        .at(-1)?.task ?? null;
+    const changed = touchedTests(top, file, workflow, plan);
+    const latestOwner = new Map<string, (typeof changed)[number]>();
     for (const c of changed) {
-      const last = c.name.split(">").pop()!.trim();
-      const naming = blocked.filter(
-        (b) => b.test === c.test && (b.name === c.name || b.name === last),
-      );
-      const line = naming.find((b) => !c.reasons.includes(b.reason));
-      const diff = line === undefined ? null : baselineDiff(top, c.text, c.test, c.name);
-      // A test gone from the file (or renamed) against a recorded baseline removes its lines.
-      const removes = diff === null ? c.text !== null : !diff.additive;
-      if (line === undefined || removes) {
-        if (!tests.some((t) => t.test === c.test && t.name === c.name)) {
-          tests.push({ test: c.test, name: c.name });
-          why.push({
-            fromChange: c.fromChange,
-            removed: line !== undefined,
-            reused: line === undefined ? (naming[0]?.reason ?? null) : null,
-          });
-        }
-        const key = `${c.test}\0${c.name}`;
-        if (line !== undefined && ticked.has(c.task) && c.task > (latestOwner.get(key)?.from ?? 0))
-          latestOwner.set(key, {
-            test: c.test,
-            name: c.name,
-            from: c.task,
-            task: line.task,
-            reason: line.reason,
-          });
-      } else {
-        const after = git(top, ["hash-object", "-w", "--", c.test]);
-        changedTests.push({
-          task: c.task,
-          test: c.test,
-          testName: c.name,
-          block: c.block,
-          reason: line.reason,
-          blob: c.text,
-          ...(after === null ? {} : { after }),
-        });
-      }
+      const key = JSON.stringify([c.test, c.name]);
+      if (c.task > (latestOwner.get(key)?.task ?? 0)) latestOwner.set(key, c);
     }
-    if (tests.length === 0 && changedTests.length > 0) extras.changedTests = changedTests;
+    const locked = [...latestOwner.values()];
+    const tests = locked.map((c) => ({ test: c.test, name: c.name }));
     if (tests.length > 0) {
       const touched = [...new Set(tests.map((t) => t.test))];
-      const nameOf = (t: { test: string; name: string }) => `\`${t.test}\` "${t.name}"`;
-      const named = tests.map(nameOf).join(", ");
-      // The build hands each contradicted test to a takeover task before it re-asks.
-      const entries = [...latestOwner.values()];
-      // An entry needs a ticked owner, so the plan exists whenever there is one.
+      const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
+      const entries: TakeoverEntry[] =
+        plan === undefined
+          ? []
+          : locked.map((c) => ({
+              test: c.test,
+              name: c.name,
+              from: c.task,
+              task: changingTask,
+              reason: `${step}${group === undefined ? "" : ` in group ${group}`} changed the recorded planned test from TASK ${c.task}${c.text === null ? "" : ` at blob ${c.text}`}`,
+            }));
       const takeovers = addTakeoverTasks(
         ctx.cwd,
         planFile,
@@ -1874,56 +1841,12 @@ async function finish(ctx: RunContext): Promise<number> {
         task: e.task,
         takeover: takeovers[i]!,
       }));
-      const isContradicted = (t: { test: string; name: string }) =>
-        contradicts.some((x) => x.test === t.test && x.name === t.name);
-      const contradictedPart = () => {
-        if (contradicts.length === 0) return "";
-        const many = contradicts.length > 1;
-        const them = many ? "them" : "it";
-        const owners = contradicts.map((x) => `TASK ${x.from}`).join(", ");
-        const added = [...new Set(contradicts.map((x) => x.takeover))].join(", ");
-        return `${contradicts.map(nameOf).join(", ")} ${many ? "are" : "is"} owned by an earlier, ticked task (${owners}) and this change contradicts ${them}: the build added takeover TASK ${added}, which rewrites ${them} in its own tests step — put ${them} back as the tests step left ${them} (other edits to the file stay); a BLOCKED line does not keep ${them}, so the keep-the-edit choice does not apply to ${them}`;
-      };
-      const logLines = (list: typeof tests) =>
-        list
-          .map((t) => `BLOCKED — TASK {N}: test ${codeSpan(t.test)} ${codeSpan(t.name)} — {why}`)
-          .join("; ");
-      const part = (fromChange: boolean) => {
-        const list = tests.filter(
-          (t, i) => why[i]!.fromChange === fromChange && !isContradicted(t),
-        );
-        if (list.length === 0) return "";
-        const many = list.length > 1;
-        const subject = `${list.map(nameOf).join(", ")} differ${many ? "" : "s"} from`;
-        const them = many ? "those tests" : "that test";
-        const it = many ? "them" : "it";
-        return fromChange
-          ? `${subject} the change a code step already recorded for ${many ? "them" : "it"} (changedTests): put ${them} back as that recorded change left ${it}, or keep the edit and log one line per test in the step's log: ${logLines(list)}`
-          : `${subject} what the group's tests step recorded at its red: a code step never edits a planned test case — put ${them} back as the tests step left ${it} (other edits to the file stay), or keep the edit and log one line per test in the step's log: ${logLines(list)}`;
-      };
-      const notes: string[] = [];
-      for (const [i, t] of tests.entries()) {
-        const w = why[i]!;
-        if (isContradicted(t)) continue;
-        if (w.removed)
-          notes.push(
-            `${nameOf(t)}: the engine refuses a BLOCKED-named change that removes a line of a planned test; it lets through only a change that adds lines, and verify reads every added line`,
-          );
-        if (w.reused !== null)
-          notes.push(
-            `${nameOf(t)}: the BLOCKED line's reason "${w.reused}" is already recorded for that test — log a new reason`,
-          );
-      }
-      const refused = [part(false), part(true)].filter(Boolean);
-      const refusedText =
-        refused.length > 0
-          ? `${refused.join(" | ")}${notes.length ? ` (${notes.join("; ")})` : ""} (Gap {N} in a gaps fix)`
-          : "";
-      const written =
-        contradicts.length > 0
-          ? "(no step row written; the plan and its build-takeover rows are)"
-          : "(nothing written)";
-      const problem = `${[contradictedPart(), refusedText].filter(Boolean).join(" | ")} ${written}`;
+      const baselines = locked.map((c) => recordedTestBaseline(c));
+      const handover =
+        takeovers.length === 0
+          ? ""
+          : ` The build assigned takeover TASK ${[...new Set(takeovers)].join(", ")} to rewrite the tests in its tests step.`;
+      const problem = `${named} ${tests.length === 1 ? "differs" : "differ"} from the recorded planned-test baseline. Restore each test's recorded lines before retrying the code step. Other edits to those files stay. ${baselines.join(" ")}${handover} ${takeovers.length === 0 ? "(nothing written)" : "(no code-step row written; the plan and build-takeover rows are recorded)"}`;
       ctx.log(problem);
       recordTestLockFriction(top, step, named);
       ctx.emit({
@@ -1972,14 +1895,14 @@ async function finish(ctx: RunContext): Promise<number> {
     // Only a per-test lock binds here: an earlier group's test held by its whole file's blob
     // (no line carries its name, or the file was missing) cannot tell this group's own new
     // tests in that file from an edit to it.
-    const tests = touchedTests(top, file, workflow, planText)
+    const locked = touchedTests(top, file, workflow, planText)
       .filter((c) => !c.wholeFile || inGroup.has(c.task))
-      .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)))
-      .map((c) => ({ test: c.test, name: c.name }));
+      .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)));
+    const tests = locked.map((c) => ({ test: c.test, name: c.name }));
     if (tests.length > 0) {
       const touched = [...new Set(tests.map((t) => t.test))];
       const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
-      const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names: the tests step never changes it — put it back as the earlier task's red left it (other edits to the file stay); to change what it asserts, the plan names it on this group's task TEST FIRST (a takeover) (nothing written)`;
+      const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names. Restore its recorded lines; other edits to the file stay. ${locked.map(recordedTestBaseline).join(" ")} To change its assertions, an open task of this group must name it on TEST FIRST (a takeover). (nothing written)`;
       ctx.log(problem);
       recordTestLockFriction(top, step, named);
       ctx.emit({
@@ -2544,7 +2467,7 @@ export const stepsCommand: CommandSpec = {
         [EXIT_OUTSIDE_DOCS]:
           "--docs-only and the step staged a file outside the artifact tree (nothing written)",
         [EXIT_TESTS_TOUCHED]:
-          "build plan-execute / plan-gaps-remediate: a planned test case (of any group) differs from the lines recorded in status.jsonl (`tests`: [{test, name}]; `touched`: their files) — re-ask `reask.agent` to put that test back, or to keep the edit and log ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` (Gap {N} in a gaps fix) in the step's log, which lets that change through and records it in the row's `changedTests`; other edits to the file stay (nothing written; an agent-rework friction row is appended). A BLOCKED test that removes lines of a ticked task's planned test is contradicted instead: no BLOCKED line keeps it, the engine adds a takeover task and its build-takeover row (once per test, however often the finish runs) and lists it in `contradicts`; the agent puts it back",
+          "a recorded planned test changed (`tests` names tests, `touched` names files). Re-ask `reask.agent` with `problem` to restore the recorded baseline. The problem names its blob and a git show command. A code or fix refusal assigns the test to an open later owner or adds a takeover task, including when the current owner is open; `contradicts` names the allocation. The tests step performs the rewrite. No code-step row is written; takeover plan and status records may be written",
         [EXIT_LATER_ATTEMPT]:
           "this run saved an artifact of a later attempt (`later`) than the one finished (nothing written)",
         [EXIT_WORKFLOWS_CHANGED]:
diff --git a/.bkit/core/engine/commands/workflow/tasks.test.ts b/.bkit/core/engine/commands/workflow/tasks.test.ts
index 4f3b48314..2de4bc516 100644
--- a/.bkit/core/engine/commands/workflow/tasks.test.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.test.ts
@@ -932,6 +932,223 @@ describe("bkit tasks takeover", () => {
     expect(rows()).toHaveLength(1);
   });
 
+  it("a refusal batch opens one fresh takeover group when the last group is at the task cap", () => {
+    setup();
+    for (let i = 0; i < 5; i++) takeover(`old case ${i}`);
+    const before = parsePlanBlocks(plan());
+    expect(before.tasks.filter((t) => t.group === 3)).toHaveLength(5);
+    const allocated = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      ["batch first", "batch second"].map((name) => ({
+        test: TEST,
+        name,
+        from: 1,
+        task: 2,
+        reason: "new row contract",
+      })),
+      () => {},
+    );
+    const after = parsePlanBlocks(plan());
+    expect(allocated.map((n) => after.tasks.find((t) => t.task === n)?.group)).toEqual([4, 4]);
+    expect(after.tasks.filter((t) => t.group === 3)).toHaveLength(5);
+    expect(checkPlanText(plan()).problems).toEqual([]);
+  });
+
+  it("a refusal batch opens one fresh takeover group when the last group is at the test cap", () => {
+    setup();
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({ bkit: { workflows: { tasks: { maxTestsPerGroup: 2 } } } }),
+    );
+    takeover("old case");
+    const text = plan()
+      .replace(
+        `    - \`${TEST}\` \`old case\` fails until`,
+        `    - \`${TEST}\` \`old extra\` fails on old behavior\n    - \`${TEST}\` \`old case\` fails until`,
+      )
+      .replace(
+        "## Implementation Tasks",
+        `| old extra | Unit | \`${TEST}\` | 3 |\n\n## Implementation Tasks`,
+      );
+    fs.writeFileSync(path.join(cwd, "plan.md"), text);
+    const allocated = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      ["batch first", "batch second"].map((name) => ({
+        test: TEST,
+        name,
+        from: 1,
+        task: 2,
+        reason: "new row contract",
+      })),
+      () => {},
+    );
+    const after = parsePlanBlocks(plan());
+    expect(allocated.map((n) => after.tasks.find((t) => t.task === n)?.group)).toEqual([4, 4]);
+  });
+
+  it("pending takeovers recognizes a red recorded under the same key in another group", async () => {
+    setup();
+    takeover("adds a row");
+    recordRed(2, 3, "adds a row");
+    expect((await pending()).json.pending).toBeNull();
+  });
+
+  it("a takeover reuses an open later task whose TEST FIRST already names the test", () => {
+    setup();
+    const before = plan();
+    expect(takeover("counts rows")).toEqual([2]);
+    expect(plan()).toBe(before);
+    expect(rows()).toEqual([expect.objectContaining({ task: 2, test: TEST, name: "counts rows" })]);
+  });
+
+  it("a conflicting takeover allocation preserves the plan and status", () => {
+    setup();
+    const text = PLAN.replace(
+      "## Tail",
+      [...group(3, testTask(3, "later case", " ")), "", "## Tail"].join("\n"),
+    ).replace(
+      "## Implementation Tasks",
+      `| later case | Unit | \`${TEST}\` | 3 |\n\n## Implementation Tasks`,
+    );
+    fs.writeFileSync(path.join(cwd, "plan.md"), text);
+    fs.writeFileSync(path.join(cwd, STATUS), "");
+    const allocate = () =>
+      addTakeoverTasks(
+        cwd,
+        path.join(cwd, "plan.md"),
+        path.join(cwd, STATUS),
+        ["fresh case", "counts rows", "later case"].map((name) => ({
+          test: TEST,
+          name,
+          from: 1,
+          task: 1,
+          reason: "new row contract",
+        })),
+        () => {},
+      );
+    expect(allocate).toThrow();
+    expect(plan()).toBe(text);
+    expect(read(path.join(cwd, STATUS))).toBe("");
+  });
+
+  it("packs a refusal larger than the task cap and records every test exactly once", () => {
+    setup();
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        bkit: {
+          workflows: {
+            tasks: {
+              maxPerGroup: 3,
+              maxTestsPerGroup: 6,
+              maxTestsPerTask: 2,
+              maxTestFilesPerTask: 1,
+            },
+          },
+        },
+      }),
+    );
+    const entries = Array.from({ length: 6 }, (_, i) => ({
+      test: TEST,
+      name: `batch case ${i}`,
+      from: 1,
+      task: 2,
+      reason: "new contract",
+    }));
+    const allocate = () =>
+      addTakeoverTasks(cwd, path.join(cwd, "plan.md"), path.join(cwd, STATUS), entries, () => {});
+    const assigned = allocate();
+    expect(new Set(assigned).size).toBe(3);
+    const tasks = parsePlanBlocks(plan()).tasks.filter((t) => assigned.includes(t.task));
+    expect(tasks.map((t) => t.group)).toEqual([3, 3, 3]);
+    expect(tasks.map((t) => t.testFirst?.tests.length)).toEqual([2, 2, 2]);
+    expect(rows()).toHaveLength(6);
+    const once = plan();
+    expect(allocate()).toEqual(assigned);
+    expect(plan()).toBe(once);
+    expect(rows()).toHaveLength(6);
+    expect(checkPlanText(plan()).problems).toEqual([]);
+  });
+
+  it("packs a feasible mixed-file refusal after reconsidering an earlier task", () => {
+    setup();
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        bkit: {
+          workflows: {
+            tasks: {
+              maxPerGroup: 2,
+              maxTestsPerGroup: 6,
+              maxTestsPerTask: 3,
+              maxTestFilesPerTask: 2,
+            },
+          },
+        },
+      }),
+    );
+    const entries = ["a", "b", "c", "c", "d", "d"].map((file, index) => ({
+      test: `src/${file}.test.ts`,
+      name: `mixed case ${index}`,
+      from: 1,
+      task: 2,
+      reason: "new contract",
+    }));
+    const allocate = () =>
+      addTakeoverTasks(cwd, path.join(cwd, "plan.md"), path.join(cwd, STATUS), entries, () => {});
+    const assigned = allocate();
+    const tasks = parsePlanBlocks(plan()).tasks.filter((task) => assigned.includes(task.task));
+    expect(tasks).toHaveLength(2);
+    expect(tasks.map((task) => task.group)).toEqual([3, 3]);
+    expect(tasks.map((task) => task.testFirst?.tests.length)).toEqual([3, 3]);
+    for (const task of tasks) {
+      expect(new Set(task.testFirst?.tests.map((test) => test.test)).size).toBeLessThanOrEqual(2);
+    }
+    expect(rows()).toHaveLength(6);
+    const once = plan();
+    expect(allocate()).toEqual(assigned);
+    expect(plan()).toBe(once);
+    expect(rows()).toHaveLength(6);
+    expect(checkPlanText(plan()).problems).toEqual([]);
+  });
+
+  it("an oversized refusal leaves the plan and status byte-identical", () => {
+    setup();
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        bkit: { workflows: { tasks: { maxTestsPerGroup: 2 } } },
+      }),
+    );
+    fs.writeFileSync(path.join(cwd, STATUS), "");
+    const before = plan();
+    expect(() =>
+      addTakeoverTasks(
+        cwd,
+        path.join(cwd, "plan.md"),
+        path.join(cwd, STATUS),
+        ["one", "two", "three"].map((name) => ({
+          test: TEST,
+          name,
+          from: 1,
+          task: 2,
+          reason: "new contract",
+        })),
+        () => {},
+      ),
+    ).toThrow(/takeover allocation conflict/);
+    expect(plan()).toBe(before);
+    expect(read(path.join(cwd, STATUS))).toBe("");
+  });
+
   /** The tests step's red row for the takeover task, as `steps finish` records it. */
   const recordRed = (group: number, task: number, name: string) =>
     fs.appendFileSync(
@@ -986,10 +1203,10 @@ describe("bkit tasks takeover", () => {
   it("addTakeoverTasks puts a second contradiction into the same pending group", () => {
     setup();
     expect(takeover("adds a row")).toEqual([3]);
-    expect(takeover("counts rows", null)).toEqual([4]);
+    expect(takeover("fresh rows", null)).toEqual([4]);
     const text = plan();
     expect(text).not.toContain("<!-- bkit:group 4 start -->");
-    expect(text).toContain("- [ ] **TASK 4:** Take over `counts rows` from TASK 1");
+    expect(text).toContain("- [ ] **TASK 4:** Take over `fresh rows` from TASK 1");
     expect(checkPlanText(text).problems).toEqual([]);
   });
 
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index 83038b953..4061804b9 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -37,6 +37,7 @@ import {
   readTestFirst,
   redEntries,
   redKey,
+  planCaps,
   sameTestName,
   TAKEOVER_STEP,
 } from "./tests.js";
@@ -250,8 +251,8 @@ function pendingTakeovers(
   const named = new Set(takeoverRows(statusPath).map((r) => r.task));
   const tasks = parsePlanBlocks(text).tasks.filter((t) => named.has(t.task));
   const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => b - a);
+  const reds = redEntries(statusPath, "build");
   for (const group of groups) {
-    const reds = redEntries(statusPath, "build", group);
     const open = readTestFirst(text, group).some(
       (s) =>
         named.has(s.task) &&
@@ -267,23 +268,21 @@ function pendingTakeovers(
 const planWords = (s: string) => s.replace(/\s+/g, " ").replace(/[`|]/g, "'").trim();
 
 /** The lines of one pure takeover task block. */
-function takeoverTask(
-  n: number,
-  t: { test: string; name: string; from: number; reason: string },
-  dependsOn: number | undefined,
-): string[] {
-  const until =
-    dependsOn === undefined
-      ? "the change that contradicts it exists"
-      : `TASK ${dependsOn}'s code exists`;
+function takeoverTask(n: number, entries: readonly TakeoverEntry[]): string[] {
+  const first = entries[0]!;
+  const dependencies = [...new Set(entries.flatMap((e) => (e.task === null ? [] : [e.task])))];
   return [
     `<!-- bkit:task ${n} start -->`,
     "",
-    `- [ ] **TASK ${n}:** Take over ${codeSpan(t.name)} from TASK ${t.from}`,
-    ...(dependsOn === undefined ? [] : [`  - **DEPENDS ON:** ${dependsOn}`]),
-    `  - **DONE WHEN:** ${codeSpan(t.test)} ${codeSpan(t.name)} passes`,
+    `- [ ] **TASK ${n}:** Take over ${codeSpan(first.name)} from TASK ${first.from}`,
+    ...(dependencies.length === 0 ? [] : [`  - **DEPENDS ON:** ${dependencies.join(", ")}`]),
+    `  - **DONE WHEN:** ${entries.map((e) => `${codeSpan(e.test)} ${codeSpan(e.name)} passes`).join(", ")}`,
     "  - **TEST FIRST:**",
-    `    - ${codeSpan(t.test)} ${codeSpan(t.name)} fails until ${until}: ${planWords(t.reason)}`,
+    ...entries.map((e) => {
+      const until =
+        e.task === null ? "the change that contradicts it exists" : `TASK ${e.task}'s code exists`;
+      return `    - ${codeSpan(e.test)} ${codeSpan(e.name)} fails until ${until}: ${planWords(e.reason)}`;
+    }),
     "",
     `<!-- bkit:task ${n} end -->`,
   ];
@@ -300,7 +299,7 @@ function withTakeoverTask(
   n: number,
   group: number,
   into: boolean,
-  row: { name: string; test: string; from: number },
+  rows: readonly TakeoverEntry[],
 ): string {
   const eol = text.includes("\r\n") ? "\r\n" : "\n";
   const lines = text.split(/\r?\n/);
@@ -310,7 +309,10 @@ function withTakeoverTask(
     lines.splice(
       at,
       0,
-      `| Take over ${planWords(row.name)} from TASK ${row.from} | ${testTier(row.test)} | \`${row.test}\` | ${n} |`,
+      ...rows.map(
+        (row) =>
+          `| Take over ${planWords(row.name)} from TASK ${row.from} | ${testTier(row.test)} | \`${row.test}\` | ${n} |`,
+      ),
     );
   }
   const endMarker = (g: number) =>
@@ -343,19 +345,15 @@ export interface TakeoverEntry {
   from: number;
   /** The task whose change contradicts the test; null for a `Gap N` line. */
   task: number | null;
-  /** Why the earlier test no longer holds: the BLOCKED line's reason. */
+  /** The recorded-test change and code-step context that require the rewrite. */
   reason: string;
 }
 
 /**
- * Adds one pure takeover task per entry to the plan at `planFile`, plus its Derived Test
- * Matrix row and its `build-takeover` row in `statusPath`. Safe to repeat: an open takeover
- * task whose `TEST FIRST` already names the entry's file and name is reused while its test has
- * no red record for that task (a recorded test is rewritten by a new takeover task), and only a
- * missing row is written, so a second run or a run stopped between the two writes leaves one
- * task and one row. The task goes into the plan's last group while that group is a takeover
- * group whose tests half has not run, else into a new last group. Returns the takeover task
- * number per entry, in entry order.
+ * Allocates a refusal batch in one group before writing its plan and takeover rows.
+ * An open later owner is reused until its test has a red record. New tasks share a
+ * pending last group when the whole batch fits, or start a new group. Large batches
+ * pack tests within the task caps. Returns the task number per entry in input order.
  */
 export function addTakeoverTasks(
   cwd: string,
@@ -364,51 +362,142 @@ export function addTakeoverTasks(
   entries: readonly TakeoverEntry[],
   log: (m: string) => void,
 ): number[] {
-  const out: number[] = [];
-  for (const e of entries) {
-    const test = path.posix.normalize(e.test);
-    const text = fs.readFileSync(planFile, "utf-8");
-    const plan = parsePlanBlocks(text);
-    const reds = redEntries(statusPath, "build");
+  if (entries.length === 0) return [];
+  const original = fs.readFileSync(planFile, "utf-8");
+  const plan = parsePlanBlocks(original);
+  const caps = planCaps(cwd);
+  const reds = redEntries(statusPath, "build");
+  const unique = new Map<string, TakeoverEntry>();
+  const identity = (e: TakeoverEntry) => JSON.stringify([path.posix.normalize(e.test), e.name]);
+  for (const e of entries) unique.set(identity(e), { ...e, test: path.posix.normalize(e.test) });
+  const allocated = new Map<string, number>();
+  const destinations = new Set<number>();
+  const missing: TakeoverEntry[] = [];
+  for (const [key, e] of unique) {
     const open = plan.tasks.find(
       (t) =>
         !t.done &&
-        t.title.startsWith("Take over ") &&
+        t.task > e.from &&
         (t.testFirst?.tests ?? []).some(
           (x) =>
-            path.posix.normalize(x.test) === test &&
+            path.posix.normalize(x.test) === e.test &&
             sameTestName(x.name, e.name) &&
             !reds.has(redKey(t.task, x.test, x.name)),
         ),
     );
-    let n: number;
-    if (open !== undefined) {
-      n = open.task;
-      log(`TASK ${n} already takes over "${e.name}" in ${test}`);
-    } else {
-      n = Math.max(...plan.tasks.map((t) => t.task)) + 1;
-      const lastGroup = Math.max(...plan.groups.map((g) => g.group));
-      const pending = pendingTakeovers(text, statusPath);
-      const into = pending !== null && pending.group === lastGroup;
-      const group = into ? lastGroup : lastGroup + 1;
-      const dependsOn =
-        e.task !== null && plan.tasks.some((t) => t.task === e.task) ? e.task : undefined;
-      fs.writeFileSync(
-        planFile,
-        withTakeoverTask(
-          text,
-          takeoverTask(n, { test, name: e.name, from: e.from, reason: e.reason }, dependsOn),
-          n,
-          group,
-          into,
-          { name: e.name, test, from: e.from },
-        ),
-      );
-      log(
-        `added TASK ${n} in group ${group}: takes over "${e.name}" in ${test} from TASK ${e.from}`,
+    if (open === undefined) missing.push(e);
+    else {
+      allocated.set(key, open.task);
+      destinations.add(open.group);
+    }
+  }
+  const conflict = (detail: string): never => {
+    throw new CommandError(EXIT.NO, `takeover allocation conflict: ${detail} (nothing written)`);
+  };
+  if (destinations.size > 1) conflict("the open later owners are in different groups");
+  const lastGroup = Math.max(...plan.groups.map((g) => g.group));
+  const pending = pendingTakeovers(original, statusPath);
+  const existingGroup = [...destinations][0];
+  let group = existingGroup ?? (pending?.group === lastGroup ? lastGroup : lastGroup + 1);
+  const groupSize = (n: number) => {
+    const tasks = plan.tasks.filter((t) => t.group === n);
+    return {
+      tasks: tasks.length,
+      tests: tasks.reduce((sum, t) => sum + (t.testFirst?.tests.length ?? 0), 0),
+    };
+  };
+  const pack = (slots: number): TakeoverEntry[][] | null => {
+    if (missing.length === 0) return [];
+    if (slots <= 0) return null;
+    if (missing.length <= slots) return missing.map((e) => [e]);
+    const bins: TakeoverEntry[][] = [];
+    const byFile = [...missing].sort((a, b) => a.test.localeCompare(b.test));
+    for (const e of byFile) {
+      const bin = bins.find(
+        (items) =>
+          items.length < caps.maxTestsPerTask &&
+          (items.some((x) => x.test === e.test) ||
+            new Set(items.map((x) => x.test)).size < caps.maxTestFilesPerTask),
       );
+      if (bin !== undefined) bin.push(e);
+      else bins.push([e]);
     }
-    if (!takeoverRows(statusPath).some((r) => r.task === n))
+    if (bins.length <= slots) return bins;
+    if (
+      missing.length > slots * caps.maxTestsPerTask ||
+      new Set(byFile.map((e) => e.test)).size > slots * caps.maxTestFilesPerTask
+    )
+      return null;
+    bins.length = 0;
+    const failed = new Set<string>();
+    const shape = (items: TakeoverEntry[]) =>
+      JSON.stringify([items.length, [...new Set(items.map((e) => e.test))].sort()]);
+    const place = (index: number): boolean => {
+      if (index === byFile.length) return true;
+      const state = JSON.stringify([index, bins.map(shape).sort()]);
+      if (failed.has(state)) return false;
+      const entry = byFile[index]!;
+      const tried = new Set<string>();
+      for (const bin of bins) {
+        const key = shape(bin);
+        if (
+          tried.has(key) ||
+          bin.length === caps.maxTestsPerTask ||
+          (!bin.some((e) => e.test === entry.test) &&
+            new Set(bin.map((e) => e.test)).size === caps.maxTestFilesPerTask)
+        )
+          continue;
+        tried.add(key);
+        bin.push(entry);
+        if (place(index + 1)) return true;
+        bin.pop();
+      }
+      if (bins.length < slots) {
+        bins.push([entry]);
+        if (place(index + 1)) return true;
+        bins.pop();
+      }
+      failed.add(state);
+      return false;
+    };
+    return place(0) ? bins : null;
+  };
+  let size = groupSize(group);
+  let batches = pack(caps.maxPerGroup - size.tasks);
+  if (size.tests + missing.length > caps.maxTestsPerGroup || batches === null) {
+    if (existingGroup !== undefined)
+      conflict("the open later owners' group cannot hold the whole refusal");
+    group = lastGroup + 1;
+    size = groupSize(group);
+    batches = pack(caps.maxPerGroup - size.tasks);
+  }
+  if (size.tests + missing.length > caps.maxTestsPerGroup || batches === null)
+    conflict("the refusal exceeds the configured group or task caps");
+  let text = original;
+  let nextTask = Math.max(...plan.tasks.map((t) => t.task));
+  for (const batch of batches ?? []) {
+    const n = ++nextTask;
+    const safe = batch.map((e) => ({
+      ...e,
+      task: e.task !== null && plan.tasks.some((t) => t.task === e.task) ? e.task : null,
+    }));
+    text = withTakeoverTask(
+      text,
+      takeoverTask(n, safe),
+      n,
+      group,
+      parsePlanBlocks(text).groups.some((g) => g.group === group),
+      safe,
+    );
+    for (const e of batch) allocated.set(identity(e), n);
+  }
+  const parsed = parsePlanBlocks(text);
+  if (parsed.errors.length > 0) conflict(parsed.errors[0]!.message);
+  if (text !== original) fs.writeFileSync(planFile, text);
+  const rows = takeoverRows(statusPath);
+  for (const [key, e] of unique) {
+    const n = allocated.get(key)!;
+    if (!rows.some((r) => r.task === n && r.test === e.test && sameTestName(r.name, e.name)))
       writeStepRow(
         cwd,
         {
@@ -416,14 +505,14 @@ export function addTakeoverTasks(
           workflow: "build",
           step: TAKEOVER_STEP,
           artifacts: [path.relative(cwd, planFile)],
-          extras: { task: n, from: e.from, test, name: e.name, reason: e.reason },
+          extras: { task: n, from: e.from, test: e.test, name: e.name, reason: e.reason },
           commit: "none",
         },
         log,
       );
-    out.push(n);
+    log(`TASK ${n} takes over "${e.name}" in ${e.test} from TASK ${e.from}`);
   }
-  return out;
+  return entries.map((e) => allocated.get(identity(e))!);
 }
 
 export const tasksCommand: CommandSpec = {
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 68df97b6a..2e92d1458 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -22,7 +22,6 @@ import { getCoreRoot } from "../../shared/package-roots";
 import { taskCapDefaultsNamed } from "../../checks/before/repo";
 import {
   blockHash,
-  blockedTests,
   checkPlanText,
   gateScope,
   planTakeovers,
@@ -3539,43 +3538,6 @@ describe("testBlock — a planned test's own lines, by name and indentation", ()
   });
 });
 
-describe("blockedTests", () => {
-  it("reads the file, name, reason and task from a TASK or Gap BLOCKED test line", () => {
-    const log = [
-      "# Log",
-      "BLOCKED — TASK 2: test `src/a.test.ts` `adds a row` — new setup line",
-      "BLOCKED — Gap 3: test `src/b.test.ts` `suite > counts` — fixture moved",
-      "BLOCKED - TASK 4: test `src/c.test.ts` `plain hyphen` — x",
-    ].join("\n");
-    expect(blockedTests(log)).toEqual([
-      { test: "src/a.test.ts", name: "adds a row", reason: "new setup line", task: 2 },
-      { test: "src/b.test.ts", name: "suite > counts", reason: "fixture moved", task: null },
-      { test: "src/c.test.ts", name: "plain hyphen", reason: "x", task: 4 },
-    ]);
-  });
-
-  it("reads a name holding escaped backticks whole, with real backticks", () => {
-    const log =
-      "BLOCKED — TASK 2: test `src/a.test.ts` `ASK on \\`git reset HEAD~1 --soft\\` — all five hosts` — rows moved";
-    expect(blockedTests(log)).toEqual([
-      {
-        test: "src/a.test.ts",
-        name: "ASK on `git reset HEAD~1 --soft` — all five hosts",
-        reason: "rows moved",
-        task: 2,
-      },
-    ]);
-  });
-
-  it("ignores a BLOCKED line that names no test", () => {
-    const log = [
-      "BLOCKED — TASK 1: Add a row — the fixture cannot be built",
-      "BLOCKED — TASK 2: test `src/a.test.ts` `adds a row`",
-    ].join("\n");
-    expect(blockedTests(log)).toEqual([]);
-  });
-});
-
 describe("bkit tests red / green", () => {
   const STATUS = "logs/status.jsonl";
   const TEST = "src/clamp.test.ts";
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 58ddc341e..890a29bde 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -455,7 +455,7 @@ export interface TouchedTest {
   name: string;
 }
 
-/** A changed planned test, with what `finish` records when a BLOCKED line lets it through. */
+/** A changed planned test with its recorded baseline and any retained change history. */
 export interface TouchedDetail extends TouchedTest {
   task: number;
   /** The test's current block hash; null when no line names it. */
@@ -1872,7 +1872,7 @@ interface Unproven {
   detail: string;
 }
 
-/** A planned test a code step changed under a BLOCKED line: the owner answers it at the end of the build. */
+/** A planned-test change retained from an earlier code-step record. */
 interface Changed {
   task: number;
   test: string;
@@ -1963,32 +1963,11 @@ interface PassesLine extends PlannedTest {
   reason: string;
 }
 
-/** A ``BLOCKED — {TASK N|Gap N}: test `{file}` `{name}` — {why}`` line of a code step's log. */
-export interface BlockedTest extends PlannedTest {
-  reason: string;
-  /** The task a `TASK N` line names; null for a `Gap N` line. */
-  task: number | null;
-}
-
-const BLOCKED_LINE = new RegExp(
-  String.raw`^BLOCKED\s*[—–-]+\s*(TASK|Gap)\s+(\d+):\s*test\s+${CODE_SPAN}\s+${CODE_SPAN}\s*[—–-]+\s*(.+)$`,
-  "gm",
-);
 const PASSES_LINE = new RegExp(
   String.raw`^PASSES\s*[—–-]+\s*TASK\s+(\d+):\s*${CODE_SPAN}\s+${CODE_SPAN}\s*:\s*(.+)$`,
   "gm",
 );
 
-/** Every BLOCKED line of a code step's log that names a planned test, with its reason. */
-export function blockedTests(log: string): BlockedTest[] {
-  return [...log.matchAll(BLOCKED_LINE)].map((m) => ({
-    test: spanValue(m[3]!).trim(),
-    name: spanValue(m[4]!).trim(),
-    reason: m[5]!.trim(),
-    task: m[1] === "TASK" ? Number(m[2]) : null,
-  }));
-}
-
 /** Every PASSES line of a tests step's log: the tests the writer saw passing and vouches for. */
 function passesLines(log: string): PassesLine[] {
   return [...log.matchAll(PASSES_LINE)].map((m) => ({
@@ -2157,9 +2136,7 @@ function writeAuditReport(
     );
   if (o.changed.length > 0) out.push("", "## Changed by a code step", "");
   for (const c of o.changed) {
-    out.push(
-      `- Task ${c.task} \`${c.test}\` "${c.name}" — a code step changed it under a BLOCKED line: ${c.reason}; the owner answers it at the end of the build`,
-    );
+    out.push(`- Task ${c.task} \`${c.test}\` "${c.name}" — recorded code-step change: ${c.reason}`);
     if (c.diff !== null) {
       const fence = fenceFor(c.diff);
       out.push("", `  ${fence}diff`, ...c.diff.split("\n").map((l) => `  ${l}`), `  ${fence}`, "");
@@ -3006,7 +2983,7 @@ export const testsCommand: CommandSpec = {
         unproven:
           "[{task, test, name, detail}]: tests with no proven red (no build-tests-red row, or a state other than red, red-not-loaded, updated or passed-accepted) and no honoured TEST EXCEPTION; never a gap — the owner answers them once, at the end of the build",
         changed:
-          "[{task, test, name, reason, diff, additive}]: plan-named tests (every group) a code step changed under a BLOCKED line naming them (the step's changedTests record), with the diff of the test's own lines since its baseline and whether it only adds lines; never a gap — the owner answers them once, at the end of the build",
+          "[{task, test, name, reason, diff, additive}]: retained changedTests records from earlier code steps, with each test's own-line diff and whether it only adds lines; advisory evidence",
         takenOver:
           "[{task, from, test, name, state, diff, additive}]: planned tests a later task took over (a red entry with from); diff / additive compare the test's own lines at the earlier owner's red with the file now (null when a side cannot be read); never a gap, never unproven",
         updated:
diff --git a/DETAILS.md b/DETAILS.md
index a8ad8bc7b..9a60939ca 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2058 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2056 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index bc28bfa54..35d09cd59 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -32,9 +32,16 @@ import { readHolder, resolveMonth, workflowLockPath } from "./locks.js";
 import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraField, nonNegativeInt, positiveInt, readRuns, readStatusRows, readRunsAt, statusFile, str, } from "./status.js";
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
 import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
-import { blockedTests, PLAN_TASKS_STEP, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, baselineDiff, } from "./tests.js";
+import { PLAN_TASKS_STEP, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
 import { addTakeoverTasks } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
+/** The recorded file blob an agent can inspect while restoring one locked test. */
+function recordedTestBaseline(test) {
+    const baseline = test.fromChange ? "recorded change" : "recorded red";
+    return test.text === null
+        ? `${codeSpan(test.test)} ${codeSpan(test.name)} has no recorded file blob. Read its TASK ${test.task} red record before restoring it.`
+        : `${codeSpan(test.test)} ${codeSpan(test.name)} ${baseline} is blob ${test.text}. Inspect it with \`git show ${test.text}\`.`;
+}
 /**
  * An `agent-rework` friction row for a refused planned-test edit: the step reruns, so
  * `bkit stats` counts it. Best effort — a ledger that cannot be written never changes
@@ -1478,72 +1485,32 @@ async function finish(ctx) {
             ? runPlanPath(path.resolve(ctx.cwd, file))
             : path.resolve(ctx.cwd, planArg);
         const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
+        const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
+        const completed = execution?.ok ? doneTasks(execution.text) : [];
+        const changingTask = parsePlanBlocks(plan ?? "")
+            .tasks.filter((t) => t.group === group && completed.includes(t.task))
+            .at(-1)?.task ?? null;
         const changed = touchedTests(top, file, workflow, plan);
-        // A BLOCKED line of the step's log naming a changed test lets it through (recorded on the
-        // row), unless an earlier record of that test already carries the line's reason.
-        const logRead = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
-        const blocked = logRead?.ok ? blockedTests(logRead.text) : [];
-        const changedTests = [];
-        const tests = [];
-        /** Why each refused test is refused, in step with `tests`. */
-        const why = [];
-        /**
-         * Refused tests a later task contradicts: a BLOCKED line names the test, the change removes
-         * lines, and the owning task's box is ticked. One entry per test, from its latest owner
-         * (a chain of takeovers gives every owner the same baseline).
-         */
         const latestOwner = new Map();
-        const ticked = new Set(parsePlanBlocks(plan ?? "")
-            .tasks.filter((t) => t.done)
-            .map((t) => t.task));
         for (const c of changed) {
-            const last = c.name.split(">").pop().trim();
-            const naming = blocked.filter((b) => b.test === c.test && (b.name === c.name || b.name === last));
-            const line = naming.find((b) => !c.reasons.includes(b.reason));
-            const diff = line === undefined ? null : baselineDiff(top, c.text, c.test, c.name);
-            // A test gone from the file (or renamed) against a recorded baseline removes its lines.
-            const removes = diff === null ? c.text !== null : !diff.additive;
-            if (line === undefined || removes) {
-                if (!tests.some((t) => t.test === c.test && t.name === c.name)) {
-                    tests.push({ test: c.test, name: c.name });
-                    why.push({
-                        fromChange: c.fromChange,
-                        removed: line !== undefined,
-                        reused: line === undefined ? (naming[0]?.reason ?? null) : null,
-                    });
-                }
-                const key = `${c.test}\0${c.name}`;
-                if (line !== undefined && ticked.has(c.task) && c.task > (latestOwner.get(key)?.from ?? 0))
-                    latestOwner.set(key, {
-                        test: c.test,
-                        name: c.name,
-                        from: c.task,
-                        task: line.task,
-                        reason: line.reason,
-                    });
-            }
-            else {
-                const after = git(top, ["hash-object", "-w", "--", c.test]);
-                changedTests.push({
-                    task: c.task,
-                    test: c.test,
-                    testName: c.name,
-                    block: c.block,
-                    reason: line.reason,
-                    blob: c.text,
-                    ...(after === null ? {} : { after }),
-                });
-            }
+            const key = JSON.stringify([c.test, c.name]);
+            if (c.task > (latestOwner.get(key)?.task ?? 0))
+                latestOwner.set(key, c);
         }
-        if (tests.length === 0 && changedTests.length > 0)
-            extras.changedTests = changedTests;
+        const locked = [...latestOwner.values()];
+        const tests = locked.map((c) => ({ test: c.test, name: c.name }));
         if (tests.length > 0) {
             const touched = [...new Set(tests.map((t) => t.test))];
-            const nameOf = (t) => `\`${t.test}\` "${t.name}"`;
-            const named = tests.map(nameOf).join(", ");
-            // The build hands each contradicted test to a takeover task before it re-asks.
-            const entries = [...latestOwner.values()];
-            // An entry needs a ticked owner, so the plan exists whenever there is one.
+            const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
+            const entries = plan === undefined
+                ? []
+                : locked.map((c) => ({
+                    test: c.test,
+                    name: c.name,
+                    from: c.task,
+                    task: changingTask,
+                    reason: `${step}${group === undefined ? "" : ` in group ${group}`} changed the recorded planned test from TASK ${c.task}${c.text === null ? "" : ` at blob ${c.text}`}`,
+                }));
             const takeovers = addTakeoverTasks(ctx.cwd, planFile, path.resolve(ctx.cwd, file), entries, ctx.log);
             const contradicts = entries.map((e, i) => ({
                 test: e.test,
@@ -1552,49 +1519,11 @@ async function finish(ctx) {
                 task: e.task,
                 takeover: takeovers[i],
             }));
-            const isContradicted = (t) => contradicts.some((x) => x.test === t.test && x.name === t.name);
-            const contradictedPart = () => {
-                if (contradicts.length === 0)
-                    return "";
-                const many = contradicts.length > 1;
-                const them = many ? "them" : "it";
-                const owners = contradicts.map((x) => `TASK ${x.from}`).join(", ");
-                const added = [...new Set(contradicts.map((x) => x.takeover))].join(", ");
-                return `${contradicts.map(nameOf).join(", ")} ${many ? "are" : "is"} owned by an earlier, ticked task (${owners}) and this change contradicts ${them}: the build added takeover TASK ${added}, which rewrites ${them} in its own tests step — put ${them} back as the tests step left ${them} (other edits to the file stay); a BLOCKED line does not keep ${them}, so the keep-the-edit choice does not apply to ${them}`;
-            };
-            const logLines = (list) => list
-                .map((t) => `BLOCKED — TASK {N}: test ${codeSpan(t.test)} ${codeSpan(t.name)} — {why}`)
-                .join("; ");
-            const part = (fromChange) => {
-                const list = tests.filter((t, i) => why[i].fromChange === fromChange && !isContradicted(t));
-                if (list.length === 0)
-                    return "";
-                const many = list.length > 1;
-                const subject = `${list.map(nameOf).join(", ")} differ${many ? "" : "s"} from`;
-                const them = many ? "those tests" : "that test";
-                const it = many ? "them" : "it";
-                return fromChange
-                    ? `${subject} the change a code step already recorded for ${many ? "them" : "it"} (changedTests): put ${them} back as that recorded change left ${it}, or keep the edit and log one line per test in the step's log: ${logLines(list)}`
-                    : `${subject} what the group's tests step recorded at its red: a code step never edits a planned test case — put ${them} back as the tests step left ${it} (other edits to the file stay), or keep the edit and log one line per test in the step's log: ${logLines(list)}`;
-            };
-            const notes = [];
-            for (const [i, t] of tests.entries()) {
-                const w = why[i];
-                if (isContradicted(t))
-                    continue;
-                if (w.removed)
-                    notes.push(`${nameOf(t)}: the engine refuses a BLOCKED-named change that removes a line of a planned test; it lets through only a change that adds lines, and verify reads every added line`);
-                if (w.reused !== null)
-                    notes.push(`${nameOf(t)}: the BLOCKED line's reason "${w.reused}" is already recorded for that test — log a new reason`);
-            }
-            const refused = [part(false), part(true)].filter(Boolean);
-            const refusedText = refused.length > 0
-                ? `${refused.join(" | ")}${notes.length ? ` (${notes.join("; ")})` : ""} (Gap {N} in a gaps fix)`
-                : "";
-            const written = contradicts.length > 0
-                ? "(no step row written; the plan and its build-takeover rows are)"
-                : "(nothing written)";
-            const problem = `${[contradictedPart(), refusedText].filter(Boolean).join(" | ")} ${written}`;
+            const baselines = locked.map((c) => recordedTestBaseline(c));
+            const handover = takeovers.length === 0
+                ? ""
+                : ` The build assigned takeover TASK ${[...new Set(takeovers)].join(", ")} to rewrite the tests in its tests step.`;
+            const problem = `${named} ${tests.length === 1 ? "differs" : "differ"} from the recorded planned-test baseline. Restore each test's recorded lines before retrying the code step. Other edits to those files stay. ${baselines.join(" ")}${handover} ${takeovers.length === 0 ? "(nothing written)" : "(no code-step row written; the plan and build-takeover rows are recorded)"}`;
             ctx.log(problem);
             recordTestLockFriction(top, step, named);
             ctx.emit({
@@ -1638,14 +1567,14 @@ async function finish(ctx) {
         // Only a per-test lock binds here: an earlier group's test held by its whole file's blob
         // (no line carries its name, or the file was missing) cannot tell this group's own new
         // tests in that file from an edit to it.
-        const tests = touchedTests(top, file, workflow, planText)
+        const locked = touchedTests(top, file, workflow, planText)
             .filter((c) => !c.wholeFile || inGroup.has(c.task))
-            .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)))
-            .map((c) => ({ test: c.test, name: c.name }));
+            .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)));
+        const tests = locked.map((c) => ({ test: c.test, name: c.name }));
         if (tests.length > 0) {
             const touched = [...new Set(tests.map((t) => t.test))];
             const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
-            const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names: the tests step never changes it — put it back as the earlier task's red left it (other edits to the file stay); to change what it asserts, the plan names it on this group's task TEST FIRST (a takeover) (nothing written)`;
+            const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names. Restore its recorded lines; other edits to the file stay. ${locked.map(recordedTestBaseline).join(" ")} To change its assertions, an open task of this group must name it on TEST FIRST (a takeover). (nothing written)`;
             ctx.log(problem);
             recordTestLockFriction(top, step, named);
             ctx.emit({
@@ -2149,7 +2078,7 @@ export const stepsCommand = {
                 [EXIT_FOREIGN_PATH]: "nothing written, nothing committed: a path that was dirty before an in-place run changed during it",
                 [EXIT_NO_RECORD]: "a debug run on dev/main with no shared-checkout record: nothing written or committed",
                 [EXIT_OUTSIDE_DOCS]: "--docs-only and the step staged a file outside the artifact tree (nothing written)",
-                [EXIT_TESTS_TOUCHED]: "build plan-execute / plan-gaps-remediate: a planned test case (of any group) differs from the lines recorded in status.jsonl (`tests`: [{test, name}]; `touched`: their files) — re-ask `reask.agent` to put that test back, or to keep the edit and log ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` (Gap {N} in a gaps fix) in the step's log, which lets that change through and records it in the row's `changedTests`; other edits to the file stay (nothing written; an agent-rework friction row is appended). A BLOCKED test that removes lines of a ticked task's planned test is contradicted instead: no BLOCKED line keeps it, the engine adds a takeover task and its build-takeover row (once per test, however often the finish runs) and lists it in `contradicts`; the agent puts it back",
+                [EXIT_TESTS_TOUCHED]: "a recorded planned test changed (`tests` names tests, `touched` names files). Re-ask `reask.agent` with `problem` to restore the recorded baseline. The problem names its blob and a git show command. A code or fix refusal assigns the test to an open later owner or adds a takeover task, including when the current owner is open; `contradicts` names the allocation. The tests step performs the rewrite. No code-step row is written; takeover plan and status records may be written",
                 [EXIT_LATER_ATTEMPT]: "this run saved an artifact of a later attempt (`later`) than the one finished (nothing written)",
                 [EXIT_WORKFLOWS_CHANGED]: "the commit would change bkit.workflows in package.json: the step's own edit, or a change `bkit:generate` made (`changed` names the keys); in bkit's own repository a generated change that only adds keys (a working difference `bkit:generate` reproduces from HEAD's values counts as generated) rides the commit instead and is listed in `generatedWorkflows` (nothing written)",
                 [EXIT_SOURCE_TOUCHED]: "build plan-tests: the tests step changed a file no TEST FIRST line of the group's open tasks names, or added one a CREATE line of the plan names (`source`) (nothing written)",
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index cc6190d97..931d4c009 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -21,7 +21,7 @@ const DIFF_BASE = "origin/dev";
 import { codeSpan, derivedTestMatrix, NO_MARKERS_REASON, parsePlanBlocks, testTier, } from "./plan-blocks.js";
 import { positiveInt, readStatusRows, str } from "./status.js";
 import { writeStepRow } from "./steps.js";
-import { doneTasks, readTestFirst, redEntries, redKey, sameTestName, TAKEOVER_STEP, } from "./tests.js";
+import { doneTasks, readTestFirst, redEntries, redKey, planCaps, sameTestName, TAKEOVER_STEP, } from "./tests.js";
 /** A task's heading line: the box and the number the tick addresses. */
 const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
 /** A `tests green` report's gap line: `- Task {N} \`{kind}\` — …`. */
@@ -206,8 +206,8 @@ function pendingTakeovers(text, statusPath) {
     const named = new Set(takeoverRows(statusPath).map((r) => r.task));
     const tasks = parsePlanBlocks(text).tasks.filter((t) => named.has(t.task));
     const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => b - a);
+    const reds = redEntries(statusPath, "build");
     for (const group of groups) {
-        const reds = redEntries(statusPath, "build", group);
         const open = readTestFirst(text, group).some((s) => named.has(s.task) &&
             s.kind === "test" &&
             s.tests.some((t) => !reds.has(redKey(s.task, t.test, t.name))));
@@ -219,18 +219,20 @@ function pendingTakeovers(text, statusPath) {
 /** A plan line's text: one line, no backticks or pipes, so it never breaks a field or a table cell. */
 const planWords = (s) => s.replace(/\s+/g, " ").replace(/[`|]/g, "'").trim();
 /** The lines of one pure takeover task block. */
-function takeoverTask(n, t, dependsOn) {
-    const until = dependsOn === undefined
-        ? "the change that contradicts it exists"
-        : `TASK ${dependsOn}'s code exists`;
+function takeoverTask(n, entries) {
+    const first = entries[0];
+    const dependencies = [...new Set(entries.flatMap((e) => (e.task === null ? [] : [e.task])))];
     return [
         `<!-- bkit:task ${n} start -->`,
         "",
-        `- [ ] **TASK ${n}:** Take over ${codeSpan(t.name)} from TASK ${t.from}`,
-        ...(dependsOn === undefined ? [] : [`  - **DEPENDS ON:** ${dependsOn}`]),
-        `  - **DONE WHEN:** ${codeSpan(t.test)} ${codeSpan(t.name)} passes`,
+        `- [ ] **TASK ${n}:** Take over ${codeSpan(first.name)} from TASK ${first.from}`,
+        ...(dependencies.length === 0 ? [] : [`  - **DEPENDS ON:** ${dependencies.join(", ")}`]),
+        `  - **DONE WHEN:** ${entries.map((e) => `${codeSpan(e.test)} ${codeSpan(e.name)} passes`).join(", ")}`,
         "  - **TEST FIRST:**",
-        `    - ${codeSpan(t.test)} ${codeSpan(t.name)} fails until ${until}: ${planWords(t.reason)}`,
+        ...entries.map((e) => {
+            const until = e.task === null ? "the change that contradicts it exists" : `TASK ${e.task}'s code exists`;
+            return `    - ${codeSpan(e.test)} ${codeSpan(e.name)} fails until ${until}: ${planWords(e.reason)}`;
+        }),
         "",
         `<!-- bkit:task ${n} end -->`,
     ];
@@ -240,13 +242,13 @@ function takeoverTask(n, t, dependsOn) {
  * whose tests half has not run (`into`), else as a new last group after the last group's
  * end marker; plus a Derived Test Matrix row when the plan has a matrix.
  */
-function withTakeoverTask(text, task, n, group, into, row) {
+function withTakeoverTask(text, task, n, group, into, rows) {
     const eol = text.includes("\r\n") ? "\r\n" : "\n";
     const lines = text.split(/\r?\n/);
     const matrix = derivedTestMatrix(text);
     if (matrix !== null) {
         const at = matrix.rows.at(-1)?.number ?? matrix.line + 1;
-        lines.splice(at, 0, `| Take over ${planWords(row.name)} from TASK ${row.from} | ${testTier(row.test)} | \`${row.test}\` | ${n} |`);
+        lines.splice(at, 0, ...rows.map((row) => `| Take over ${planWords(row.name)} from TASK ${row.from} | ${testTier(row.test)} | \`${row.test}\` | ${n} |`));
     }
     const endMarker = (g) => lines.findIndex((l) => l.trim() === `<!-- bkit:group ${g} end -->`);
     if (into) {
@@ -258,54 +260,155 @@ function withTakeoverTask(text, task, n, group, into, row) {
     return lines.join(eol);
 }
 /**
- * Adds one pure takeover task per entry to the plan at `planFile`, plus its Derived Test
- * Matrix row and its `build-takeover` row in `statusPath`. Safe to repeat: an open takeover
- * task whose `TEST FIRST` already names the entry's file and name is reused while its test has
- * no red record for that task (a recorded test is rewritten by a new takeover task), and only a
- * missing row is written, so a second run or a run stopped between the two writes leaves one
- * task and one row. The task goes into the plan's last group while that group is a takeover
- * group whose tests half has not run, else into a new last group. Returns the takeover task
- * number per entry, in entry order.
+ * Allocates a refusal batch in one group before writing its plan and takeover rows.
+ * An open later owner is reused until its test has a red record. New tasks share a
+ * pending last group when the whole batch fits, or start a new group. Large batches
+ * pack tests within the task caps. Returns the task number per entry in input order.
  */
 export function addTakeoverTasks(cwd, planFile, statusPath, entries, log) {
-    const out = [];
-    for (const e of entries) {
-        const test = path.posix.normalize(e.test);
-        const text = fs.readFileSync(planFile, "utf-8");
-        const plan = parsePlanBlocks(text);
-        const reds = redEntries(statusPath, "build");
+    if (entries.length === 0)
+        return [];
+    const original = fs.readFileSync(planFile, "utf-8");
+    const plan = parsePlanBlocks(original);
+    const caps = planCaps(cwd);
+    const reds = redEntries(statusPath, "build");
+    const unique = new Map();
+    const identity = (e) => JSON.stringify([path.posix.normalize(e.test), e.name]);
+    for (const e of entries)
+        unique.set(identity(e), { ...e, test: path.posix.normalize(e.test) });
+    const allocated = new Map();
+    const destinations = new Set();
+    const missing = [];
+    for (const [key, e] of unique) {
         const open = plan.tasks.find((t) => !t.done &&
-            t.title.startsWith("Take over ") &&
-            (t.testFirst?.tests ?? []).some((x) => path.posix.normalize(x.test) === test &&
+            t.task > e.from &&
+            (t.testFirst?.tests ?? []).some((x) => path.posix.normalize(x.test) === e.test &&
                 sameTestName(x.name, e.name) &&
                 !reds.has(redKey(t.task, x.test, x.name))));
-        let n;
-        if (open !== undefined) {
-            n = open.task;
-            log(`TASK ${n} already takes over "${e.name}" in ${test}`);
-        }
+        if (open === undefined)
+            missing.push(e);
         else {
-            n = Math.max(...plan.tasks.map((t) => t.task)) + 1;
-            const lastGroup = Math.max(...plan.groups.map((g) => g.group));
-            const pending = pendingTakeovers(text, statusPath);
-            const into = pending !== null && pending.group === lastGroup;
-            const group = into ? lastGroup : lastGroup + 1;
-            const dependsOn = e.task !== null && plan.tasks.some((t) => t.task === e.task) ? e.task : undefined;
-            fs.writeFileSync(planFile, withTakeoverTask(text, takeoverTask(n, { test, name: e.name, from: e.from, reason: e.reason }, dependsOn), n, group, into, { name: e.name, test, from: e.from }));
-            log(`added TASK ${n} in group ${group}: takes over "${e.name}" in ${test} from TASK ${e.from}`);
+            allocated.set(key, open.task);
+            destinations.add(open.group);
+        }
+    }
+    const conflict = (detail) => {
+        throw new CommandError(EXIT.NO, `takeover allocation conflict: ${detail} (nothing written)`);
+    };
+    if (destinations.size > 1)
+        conflict("the open later owners are in different groups");
+    const lastGroup = Math.max(...plan.groups.map((g) => g.group));
+    const pending = pendingTakeovers(original, statusPath);
+    const existingGroup = [...destinations][0];
+    let group = existingGroup ?? (pending?.group === lastGroup ? lastGroup : lastGroup + 1);
+    const groupSize = (n) => {
+        const tasks = plan.tasks.filter((t) => t.group === n);
+        return {
+            tasks: tasks.length,
+            tests: tasks.reduce((sum, t) => sum + (t.testFirst?.tests.length ?? 0), 0),
+        };
+    };
+    const pack = (slots) => {
+        if (missing.length === 0)
+            return [];
+        if (slots <= 0)
+            return null;
+        if (missing.length <= slots)
+            return missing.map((e) => [e]);
+        const bins = [];
+        const byFile = [...missing].sort((a, b) => a.test.localeCompare(b.test));
+        for (const e of byFile) {
+            const bin = bins.find((items) => items.length < caps.maxTestsPerTask &&
+                (items.some((x) => x.test === e.test) ||
+                    new Set(items.map((x) => x.test)).size < caps.maxTestFilesPerTask));
+            if (bin !== undefined)
+                bin.push(e);
+            else
+                bins.push([e]);
         }
-        if (!takeoverRows(statusPath).some((r) => r.task === n))
+        if (bins.length <= slots)
+            return bins;
+        if (missing.length > slots * caps.maxTestsPerTask ||
+            new Set(byFile.map((e) => e.test)).size > slots * caps.maxTestFilesPerTask)
+            return null;
+        bins.length = 0;
+        const failed = new Set();
+        const shape = (items) => JSON.stringify([items.length, [...new Set(items.map((e) => e.test))].sort()]);
+        const place = (index) => {
+            if (index === byFile.length)
+                return true;
+            const state = JSON.stringify([index, bins.map(shape).sort()]);
+            if (failed.has(state))
+                return false;
+            const entry = byFile[index];
+            const tried = new Set();
+            for (const bin of bins) {
+                const key = shape(bin);
+                if (tried.has(key) ||
+                    bin.length === caps.maxTestsPerTask ||
+                    (!bin.some((e) => e.test === entry.test) &&
+                        new Set(bin.map((e) => e.test)).size === caps.maxTestFilesPerTask))
+                    continue;
+                tried.add(key);
+                bin.push(entry);
+                if (place(index + 1))
+                    return true;
+                bin.pop();
+            }
+            if (bins.length < slots) {
+                bins.push([entry]);
+                if (place(index + 1))
+                    return true;
+                bins.pop();
+            }
+            failed.add(state);
+            return false;
+        };
+        return place(0) ? bins : null;
+    };
+    let size = groupSize(group);
+    let batches = pack(caps.maxPerGroup - size.tasks);
+    if (size.tests + missing.length > caps.maxTestsPerGroup || batches === null) {
+        if (existingGroup !== undefined)
+            conflict("the open later owners' group cannot hold the whole refusal");
+        group = lastGroup + 1;
+        size = groupSize(group);
+        batches = pack(caps.maxPerGroup - size.tasks);
+    }
+    if (size.tests + missing.length > caps.maxTestsPerGroup || batches === null)
+        conflict("the refusal exceeds the configured group or task caps");
+    let text = original;
+    let nextTask = Math.max(...plan.tasks.map((t) => t.task));
+    for (const batch of batches ?? []) {
+        const n = ++nextTask;
+        const safe = batch.map((e) => ({
+            ...e,
+            task: e.task !== null && plan.tasks.some((t) => t.task === e.task) ? e.task : null,
+        }));
+        text = withTakeoverTask(text, takeoverTask(n, safe), n, group, parsePlanBlocks(text).groups.some((g) => g.group === group), safe);
+        for (const e of batch)
+            allocated.set(identity(e), n);
+    }
+    const parsed = parsePlanBlocks(text);
+    if (parsed.errors.length > 0)
+        conflict(parsed.errors[0].message);
+    if (text !== original)
+        fs.writeFileSync(planFile, text);
+    const rows = takeoverRows(statusPath);
+    for (const [key, e] of unique) {
+        const n = allocated.get(key);
+        if (!rows.some((r) => r.task === n && r.test === e.test && sameTestName(r.name, e.name)))
             writeStepRow(cwd, {
                 file: statusPath,
                 workflow: "build",
                 step: TAKEOVER_STEP,
                 artifacts: [path.relative(cwd, planFile)],
-                extras: { task: n, from: e.from, test, name: e.name, reason: e.reason },
+                extras: { task: n, from: e.from, test: e.test, name: e.name, reason: e.reason },
                 commit: "none",
             }, log);
-        out.push(n);
+        log(`TASK ${n} takes over "${e.name}" in ${e.test} from TASK ${e.from}`);
     }
-    return out;
+    return entries.map((e) => allocated.get(identity(e)));
 }
 export const tasksCommand = {
     noun: "tasks",
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 7140d0114..236f255b9 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -1464,17 +1464,7 @@ function takenOverEntry(top, reds, red) {
         diff: d?.diff ?? null,
     };
 }
-const BLOCKED_LINE = new RegExp(String.raw `^BLOCKED\s*[—–-]+\s*(TASK|Gap)\s+(\d+):\s*test\s+${CODE_SPAN}\s+${CODE_SPAN}\s*[—–-]+\s*(.+)$`, "gm");
 const PASSES_LINE = new RegExp(String.raw `^PASSES\s*[—–-]+\s*TASK\s+(\d+):\s*${CODE_SPAN}\s+${CODE_SPAN}\s*:\s*(.+)$`, "gm");
-/** Every BLOCKED line of a code step's log that names a planned test, with its reason. */
-export function blockedTests(log) {
-    return [...log.matchAll(BLOCKED_LINE)].map((m) => ({
-        test: spanValue(m[3]).trim(),
-        name: spanValue(m[4]).trim(),
-        reason: m[5].trim(),
-        task: m[1] === "TASK" ? Number(m[2]) : null,
-    }));
-}
 /** Every PASSES line of a tests step's log: the tests the writer saw passing and vouches for. */
 function passesLines(log) {
     return [...log.matchAll(PASSES_LINE)].map((m) => ({
@@ -1602,7 +1592,7 @@ function writeAuditReport(log, o) {
     if (o.changed.length > 0)
         out.push("", "## Changed by a code step", "");
     for (const c of o.changed) {
-        out.push(`- Task ${c.task} \`${c.test}\` "${c.name}" — a code step changed it under a BLOCKED line: ${c.reason}; the owner answers it at the end of the build`);
+        out.push(`- Task ${c.task} \`${c.test}\` "${c.name}" — recorded code-step change: ${c.reason}`);
         if (c.diff !== null) {
             const fence = fenceFor(c.diff);
             out.push("", `  ${fence}diff`, ...c.diff.split("\n").map((l) => `  ${l}`), `  ${fence}`, "");
@@ -2374,7 +2364,7 @@ export const testsCommand = {
                 gaps: "[{task, kind, detail, fixable, logLine}]: no-test-first | test-first-malformed | test-first-unread (task null: a plan-level format problem) | not-green | exception-refused (a task whose only test field is a TEST EXCEPTION not honoured) | delete-still-referenced (a DELETE line's file still exists, or its name is still found in the tree); fixable is null when the gap needs a diff read; logLine is the line the verifier appends",
                 alreadyLanded: "[{task, test, name, reason}]: tests the tests step accepted as passing before any task code (passed-accepted on the red row); no red is due for them",
                 unproven: "[{task, test, name, detail}]: tests with no proven red (no build-tests-red row, or a state other than red, red-not-loaded, updated or passed-accepted) and no honoured TEST EXCEPTION; never a gap — the owner answers them once, at the end of the build",
-                changed: "[{task, test, name, reason, diff, additive}]: plan-named tests (every group) a code step changed under a BLOCKED line naming them (the step's changedTests record), with the diff of the test's own lines since its baseline and whether it only adds lines; never a gap — the owner answers them once, at the end of the build",
+                changed: "[{task, test, name, reason, diff, additive}]: retained changedTests records from earlier code steps, with each test's own-line diff and whether it only adds lines; advisory evidence",
                 takenOver: "[{task, from, test, name, state, diff, additive}]: planned tests a later task took over (a red entry with from); diff / additive compare the test's own lines at the earlier owner's red with the file now (null when a side cannot be read); never a gap, never unproven",
                 updated: "[{task, test, name, base, additive, diff}]: existing tests the tests step changed (updated on the red row); base is the group's start commit; additive = the test's own lines since base gained lines and lost none (null when a side cannot be read), diff = their unified line diff; the verifier judges each diff — it may add expectations, never remove or loosen one",
                 log: "where the report was written (as given)",
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 33a42ab6c..7d0b85d00 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -94,11 +94,11 @@ Not scanned; run the rollup with `--reachability`.
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 231 | 140 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 212 | 130 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 212 | 130 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 212 | 130 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 212 | 130 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 232 | 141 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 213 | 131 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 213 | 131 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 213 | 131 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 213 | 131 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2058 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2056 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
@@ -295,11 +295,11 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_status["status<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>15 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_steps["steps<br/>90 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_steps["steps<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>37 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>23 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>130 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>127 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>10 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>90 symbols · 1 files"]
@@ -370,8 +370,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_decisions -->|23| n_bkit_core_engine_commands_workflow_open_decision
-  n_bkit_core_engine_commands_workflow_tests -->|23| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_checks_after_tools -->|22| n_bkit_core_engine_install_project_docs
+  n_bkit_core_engine_commands_workflow_tests -->|22| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
@@ -390,10 +390,10 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|17| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|17| n_bkit_core_engine_commands_workflow_ledgers
-  n_bkit_core_engine_commands_workflow_steps -->|17| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_roadmap -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
+  n_bkit_core_engine_commands_workflow_steps -->|16| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
@@ -407,6 +407,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_prs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_roadmap -->|15| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_tasks -->|15| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_install_modules_opencode -->|15| n_bkit_core_engine_install_write
   n_bkit_core_engine_checks_tips_catalogue -->|15| n_bkit_core_engine_checks_tips_detect
@@ -428,7 +429,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_summary -->|13| n_bkit_core_engine_commands_workflow_open_decision
-  n_bkit_core_engine_commands_workflow_tasks -->|13| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests_changed -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
@@ -463,6 +463,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runtime -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_ledgers_journal
+  n_bkit_core_engine_commands_workflow_tasks -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_install_modules_antigravity -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_install_modules_claude -->|10| n_bkit_core_engine_install_modules_core
@@ -483,7 +484,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
-  n_bkit_core_engine_commands_workflow_tasks -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_base -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
@@ -770,7 +770,7 @@ flowchart LR
   linkStyle 76 stroke:#59636e,stroke-width:6px
   linkStyle 77 stroke:#59636e,stroke-width:6px
   linkStyle 78 stroke:#59636e,stroke-width:6px
-  linkStyle 79 stroke:#59636eb3,stroke-width:3px
+  linkStyle 79 stroke:#59636e,stroke-width:6px
   linkStyle 80 stroke:#59636eb3,stroke-width:3px
   linkStyle 81 stroke:#59636eb3,stroke-width:3px
   linkStyle 82 stroke:#59636eb3,stroke-width:3px
