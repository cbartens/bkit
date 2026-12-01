diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 521b78e9b..46a450050 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -5291,3 +5291,381 @@ describe("lockBaselines across build restarts", () => {
     ]);
   });
 });
+
+describe("changedTests approval matching and ordering", () => {
+  const GIT_ENV = {
+    ...process.env,
+    GIT_AUTHOR_NAME: "t",
+    GIT_AUTHOR_EMAIL: "t@t",
+    GIT_COMMITTER_NAME: "t",
+    GIT_COMMITTER_EMAIL: "t@t",
+  };
+
+  interface SeedTest {
+    test: string;
+    name: string;
+  }
+
+  function setupDecisionRepo(tests: SeedTest[], itemLines: string[]) {
+    const repo = tmp("bkit-tests-g6-");
+    const gitIn = (...args: string[]) => {
+      const res = spawnSync("git", args, { cwd: repo, env: GIT_ENV, encoding: "utf-8" });
+      expect(res.status, res.stderr).toBe(0);
+      return res.stdout.trim();
+    };
+    gitIn("init", "-q");
+    gitIn("config", "commit.gpgsign", "false");
+
+    const STATUS = "logs/status.jsonl";
+    const PLAN_REL = "plan.md";
+    const statusAbs = path.join(repo, STATUS);
+    const planAbs = path.join(repo, PLAN_REL);
+    const lineFor = (name: string, n: number) =>
+      `it(${JSON.stringify(name)}, () => {\n  expect(rows()).toBe(${n});\n});\n`;
+    const renderFile = (file: string, n: number) =>
+      tests
+        .filter((t) => t.test === file)
+        .map((t) => lineFor(t.name, n))
+        .join("\n");
+
+    const uniqueFiles = [...new Set(tests.map((t) => t.test))];
+    for (const file of uniqueFiles) {
+      fs.mkdirSync(path.dirname(path.join(repo, file)), { recursive: true });
+      fs.writeFileSync(path.join(repo, file), renderFile(file, 1));
+    }
+    fs.mkdirSync(path.join(repo, "logs"), { recursive: true });
+    const planBody = [
+      "# Plan",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### TASK GROUP 1: Rows",
+      "<!-- bkit:task 1 start -->",
+      "- [x] **TASK 1:** Update tests",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      ...tests.map((t) => `    - \`${t.test}\` \`${t.name}\` fails on the stub`),
+      "<!-- bkit:task 1 end -->",
+      "<!-- bkit:group 1 end -->",
+      "",
+    ].join("\n");
+    fs.writeFileSync(planAbs, planBody);
+    gitIn("add", "-A");
+    gitIn("commit", "-q", "-m", "initial");
+
+    const redBlobs = new Map<string, string>();
+    for (const file of uniqueFiles) {
+      redBlobs.set(file, gitIn("hash-object", "-w", file));
+    }
+    fs.writeFileSync(
+      statusAbs,
+      [
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-11-01T04:00:00Z",
+          parentSha: gitIn("rev-parse", "HEAD"),
+          decisionLayout: "rows",
+        }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          status: "DONE",
+          at: "2026-11-01T05:00:00Z",
+          parentSha: gitIn("rev-parse", "HEAD"),
+          group: 1,
+          attempt: 1,
+          enforced: true,
+          artifacts: ["logs/build-tests-red-1-1.md"],
+          tests: tests.map((t) => ({
+            task: 1,
+            test: t.test,
+            testName: t.name,
+            state: "red",
+            blob: redBlobs.get(t.test)!,
+            block: blockHash(renderFile(t.test, 1), t.name),
+          })),
+        }),
+      ].join("\n") + "\n",
+    );
+    gitIn("add", "-A");
+    gitIn("commit", "-q", "-m", "chore(1-x): tests-red group 1");
+
+    const afterBlobs = new Map<string, string>();
+    for (const file of uniqueFiles) {
+      fs.writeFileSync(path.join(repo, file), renderFile(file, 2));
+      afterBlobs.set(file, gitIn("hash-object", "-w", file));
+    }
+    fs.appendFileSync(
+      statusAbs,
+      JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tasks",
+        status: "DONE",
+        at: "2026-11-01T05:05:00Z",
+        parentSha: gitIn("rev-parse", "HEAD"),
+        group: 1,
+        attempt: 1,
+        artifacts: ["logs/build-plan-tasks-1-log.md"],
+        changedTests: tests.map((t) => ({
+          task: 1,
+          test: t.test,
+          testName: t.name,
+          reason: "setup update",
+          blob: redBlobs.get(t.test)!,
+          after: afterBlobs.get(t.test)!,
+          block: blockHash(renderFile(t.test, 2), t.name),
+        })),
+      }) + "\n",
+    );
+    gitIn("add", "-A");
+    gitIn("commit", "-q", "-m", "chore(1-x): plan-tasks group 1");
+
+    fs.writeFileSync(
+      path.join(repo, "logs/build-decision-1-1.md"),
+      [
+        "Question: CHANGED_TESTS",
+        "From: summary",
+        "Pause step: 15",
+        "Plan: plan.md",
+        "",
+        ...itemLines,
+        "A) Accept — keep the recorded test change",
+        "B) Stop — stop the build and hand over",
+        "Recommended: A) Accept — legacy changedTests approval",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    fs.appendFileSync(
+      statusAbs,
+      [
+        JSON.stringify({
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-11-01T05:10:00Z",
+          file: "logs/build-decision-1-1.md",
+        }),
+        JSON.stringify({
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-11-01T05:10:01Z",
+          file: "logs/build-decision-1-1.md",
+          q: 1,
+          answer: "Accept — the owner's choice (owner, 2026-11-01)",
+          by: "owner",
+        }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-decision",
+          status: "DONE",
+          at: "2026-11-01T05:10:02Z",
+          parentSha: gitIn("rev-parse", "HEAD"),
+          attempt: 1,
+          route: "summary",
+          artifacts: ["logs/build-decision-1-1.md"],
+        }),
+      ].join("\n") + "\n",
+    );
+    gitIn("add", "logs/build-decision-1-1.md", STATUS);
+    gitIn("commit", "-q", "-m", "chore(1-x): changed-tests decision");
+
+    const buildRows = () =>
+      fs
+        .readFileSync(statusAbs, "utf-8")
+        .trim()
+        .split("\n")
+        .map((l) => JSON.parse(l) as Record<string, unknown>)
+        .filter((r) => r.workflow === "build");
+    const baselines = () =>
+      lockBaselines(buildRows(), null, {
+        top: repo,
+        statusFile: statusAbs,
+        workflow: "build",
+        planText: planBody,
+        planFile: planAbs,
+      });
+    const touched = () =>
+      touchedTests(repo, STATUS, "build", planBody, planAbs).map((t) => `${t.test}:${t.name}`);
+
+    return {
+      repo,
+      gitIn,
+      statusAbs,
+      planBody,
+      planAbs,
+      STATUS,
+      renderFile,
+      afterBlobs,
+      buildRows,
+      baselines,
+      touched,
+    };
+  }
+
+  it("changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles", () => {
+    const plain = setupDecisionRepo(
+      [
+        { test: "src/a.test.ts", name: "adds a row when empty" },
+        { test: "src/b.test.ts", name: "adds a row" },
+      ],
+      [
+        "**Q1 — Task 1 — adds a row when empty:** Planned test was modified by a code step.",
+        "Updated `adds a row when empty` in `src/a.test.ts`. Accept the change?",
+        "```diff",
+        "- // `src/b.test.ts` `adds a row`",
+        "+ expect(rows()).toBe(2);",
+        "```",
+      ],
+    );
+    expect(
+      plain.baselines().get(redKey(1, "src/a.test.ts", "adds a row when empty"))?.fromChange,
+    ).toBe(true);
+    expect(plain.baselines().get(redKey(1, "src/b.test.ts", "adds a row"))?.fromChange).toBe(false);
+    expect(plain.touched()).toEqual(["src/b.test.ts:adds a row"]);
+
+    const noSpans = setupDecisionRepo(
+      [
+        { test: "src/a.test.ts", name: "adds a row when empty" },
+        { test: "src/b.test.ts", name: "adds a row" },
+      ],
+      [
+        "**Q1 — Task 1 — adds a row when empty:** Planned test adds a row when empty was modified by a code step. Accept the change?",
+      ],
+    );
+    expect(noSpans.baselines().get(redKey(1, "src/b.test.ts", "adds a row"))?.fromChange).toBe(
+      false,
+    );
+    expect(noSpans.touched()).toContain("src/b.test.ts:adds a row");
+
+    const nameFirst = setupDecisionRepo(
+      [
+        { test: "src/a.test.ts", name: "adds a row" },
+        { test: "src/b.test.ts", name: "adds a row" },
+      ],
+      [
+        "**Q1 — Task 1 `adds a row` in `src/a.test.ts`:** Planned test `adds a row` in `src/a.test.ts` was modified by a code step. Accept the change?",
+      ],
+    );
+    expect(nameFirst.baselines().get(redKey(1, "src/a.test.ts", "adds a row"))?.fromChange).toBe(
+      true,
+    );
+    expect(nameFirst.baselines().get(redKey(1, "src/b.test.ts", "adds a row"))?.fromChange).toBe(
+      false,
+    );
+    expect(nameFirst.touched()).toEqual(["src/b.test.ts:adds a row"]);
+  });
+
+  it("changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item", () => {
+    const prose = setupDecisionRepo(
+      [
+        { test: "src/auth.test.ts", name: "validates user session" },
+        { test: "src/admin.test.ts", name: "validates user" },
+        { test: "src/other.test.ts", name: "validates user session" },
+      ],
+      [
+        "**Q1 — Task 1 — validates user session:** Planned test in `src/auth.test.ts` was modified by a code step. Accept the change?",
+      ],
+    );
+    expect(
+      prose.baselines().get(redKey(1, "src/admin.test.ts", "validates user"))?.fromChange,
+    ).toBe(false);
+    expect(
+      prose.baselines().get(redKey(1, "src/other.test.ts", "validates user session"))?.fromChange,
+    ).toBe(false);
+    expect(prose.touched()).toContain("src/admin.test.ts:validates user");
+    expect(prose.touched()).toContain("src/other.test.ts:validates user session");
+
+    const rowsWithEmptyName = prose.buildRows();
+    (rowsWithEmptyName[2]!.changedTests as Array<Record<string, unknown>>).push({
+      task: 1,
+      test: "src/auth.test.ts",
+      testName: "",
+      reason: "empty name",
+      blob: null,
+      after: null,
+      block: null,
+    });
+    expect(
+      lockBaselines(rowsWithEmptyName, null, {
+        top: prose.repo,
+        statusFile: prose.statusAbs,
+        workflow: "build",
+        planText: prose.planBody,
+        planFile: prose.planAbs,
+      }).has(redKey(1, "src/auth.test.ts", "")),
+    ).toBe(false);
+
+    const singleSpan = setupDecisionRepo(
+      [{ test: "src/other.test.ts", name: "checks permissions" }],
+      [
+        "**Q1 — Task 1 `checks permissions`:** Planned test `checks permissions` was modified by a code step. Accept the change?",
+      ],
+    );
+    expect(
+      singleSpan.baselines().get(redKey(1, "src/other.test.ts", "checks permissions"))?.fromChange,
+    ).toBe(false);
+    expect(singleSpan.touched()).toEqual(["src/other.test.ts:checks permissions"]);
+  });
+
+  it("a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision", () => {
+    const TEST = "src/a.test.ts";
+    const NAME = "adds a row";
+    const fixture = setupDecisionRepo(
+      [{ test: TEST, name: NAME }],
+      [
+        `**Q1 — Task 1 \`${TEST}\` \`${NAME}\`:** Planned test \`${TEST}\` \`${NAME}\` was modified by a code step (setup update). Accept the change?`,
+      ],
+    );
+    const approvedBlock = blockHash(fixture.renderFile(TEST, 2), NAME)!;
+    expect(fixture.touched()).toEqual([]);
+    expect(fixture.baselines().get(redKey(1, TEST, NAME))).toEqual(
+      expect.objectContaining({
+        fromChange: true,
+        block: approvedBlock,
+      }),
+    );
+
+    fs.writeFileSync(path.join(fixture.repo, TEST), fixture.renderFile(TEST, 3));
+    const afterPostDecisionBlob = fixture.gitIn("hash-object", "-w", TEST);
+    const postDecisionBlock = blockHash(fixture.renderFile(TEST, 3), NAME)!;
+    fs.appendFileSync(
+      fixture.statusAbs,
+      JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-gaps-remediate",
+        status: "DONE",
+        at: "2026-11-01T05:20:00Z",
+        parentSha: fixture.gitIn("rev-parse", "HEAD"),
+        group: 1,
+        attempt: 1,
+        artifacts: ["logs/build-plan-gaps-remediate-1-log.md"],
+        changedTests: [
+          {
+            task: 1,
+            test: TEST,
+            testName: NAME,
+            reason: "post-decision weakening",
+            blob: fixture.afterBlobs.get(TEST)!,
+            after: afterPostDecisionBlob,
+            block: postDecisionBlock,
+          },
+        ],
+      }) + "\n",
+    );
+    fixture.gitIn("add", TEST, fixture.STATUS);
+    fixture.gitIn("commit", "-q", "-m", "chore(1-x): post-decision changedTests");
+
+    expect(fixture.baselines().get(redKey(1, TEST, NAME))).toEqual(
+      expect.objectContaining({
+        fromChange: true,
+        block: approvedBlock,
+        reasons: ["setup update"],
+      }),
+    );
+    expect(fixture.touched()).toEqual([`${TEST}:${NAME}`]);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 98217dc9f..29f7a5a02 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -495,34 +495,92 @@ export interface LockApprovalContext {
 
 const ACCEPTED_DECISION = /^Accept(?: \(assumed\))?(?:$|[ \t]+—)/;
 
+const ITEM_BODY_STOP =
+  /^\s*(?:`{3,}|~{3,}|[A-Z]\)[ \t]+|(?:Options|Recommended|Default if unanswered|Decision|Fix task|Rejected|Deferred):[ \t]*)/;
+
+const TEST_FILE_SPAN = /(?:^|\/)(?:__tests__\/|test_)|(?:\.(?:test|spec)|_test)\.[^/\s]+$|\.bats$/i;
+
+function strippedTaskTitle(title: string, withSingleSpan = false): string | null {
+  const pattern = withSingleSpan
+    ? new RegExp(String.raw`^\s*Task\s+\d+\s*\(?${CODE_SPAN}\)?\s*(?:[—–:-]\s*|\s+)(.+?)\s*$`, "i")
+    : /^\s*Task\s+\d+\s*(?:[—–:-]\s*|\s+)(.+?)\s*$/i;
+  const m = pattern.exec(title);
+  const candidate = (withSingleSpan ? m?.[2] : m?.[1])?.trim() ?? "";
+  return candidate === "" ? null : candidate;
+}
+
 function changedTestItemMatches(
   title: string,
-  headLine: string,
+  itemText: string,
   task: number,
   test: string,
   testName: string,
 ): boolean {
-  const taskMatch = /\bTask\s+(\d+)\b/i.exec(title) ?? /\bTask\s+(\d+)\b/i.exec(headLine);
+  if (test.trim() === "" || testName.trim() === "") return false;
+  const proseLines: string[] = [];
+  for (const line of itemText.split(/\r?\n/)) {
+    if (ITEM_BODY_STOP.test(line)) break;
+    proseLines.push(line);
+  }
+  const proseText = proseLines.join("\n");
+  const taskMatch = /\bTask\s+(\d+)\b/i.exec(title) ?? /\bTask\s+(\d+)\b/i.exec(proseText);
   if (taskMatch === null || Number(taskMatch[1]) !== task) return false;
+
   const normTest = path.posix.normalize(test);
-  const titleSpans = spansOf(title);
+  const titleSpans = spansOf(title).filter((s) => s !== "");
   if (titleSpans.length >= 2) {
+    const s0 = titleSpans[0]!;
+    const s1 = titleSpans[1]!;
     return (
-      path.posix.normalize(titleSpans[0]!) === normTest && sameTestName(titleSpans[1]!, testName)
+      (path.posix.normalize(s0) === normTest && sameTestName(s1, testName)) ||
+      (sameTestName(s0, testName) && path.posix.normalize(s1) === normTest)
     );
   }
-  const headSpans = spansOf(headLine);
+
+  const headPrefix = /^\*\*Q\d+ — .+?:\*\*[ \t]*/.exec(proseText);
+  const bodyProse = headPrefix === null ? proseText : proseText.slice(headPrefix[0].length);
+  const bodySpans = spansOf(bodyProse).filter((s) => s !== "");
+
   if (titleSpans.length === 1) {
-    if (!sameTestName(titleSpans[0]!, testName)) return false;
-    const otherSpans = headSpans.filter((s) => !sameTestName(s, testName));
-    return otherSpans.length === 0 || otherSpans.some((s) => path.posix.normalize(s) === normTest);
+    const only = titleSpans[0]!;
+    if (sameTestName(only, testName)) {
+      const otherSpans = bodySpans.filter((s) => !sameTestName(s, testName));
+      return (
+        otherSpans.some((s) => path.posix.normalize(s) === normTest) &&
+        !otherSpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest)
+      );
+    }
+    if (path.posix.normalize(only) === normTest) {
+      if (bodySpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest))
+        return false;
+      const proseName = strippedTaskTitle(title, true);
+      return (
+        (proseName !== null && sameTestName(proseName, testName)) ||
+        bodySpans.some((s) => path.posix.normalize(s) !== normTest && sameTestName(s, testName))
+      );
+    }
+    return false;
   }
-  if (headSpans.length >= 2) {
-    return (
-      path.posix.normalize(headSpans[0]!) === normTest && sameTestName(headSpans[1]!, testName)
-    );
+
+  if (bodySpans.length >= 2) {
+    const b0 = bodySpans[0]!;
+    const b1 = bodySpans[1]!;
+    if (
+      (path.posix.normalize(b0) === normTest && sameTestName(b1, testName)) ||
+      (sameTestName(b0, testName) && path.posix.normalize(b1) === normTest)
+    ) {
+      const rest = bodySpans.slice(2);
+      return !rest.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest);
+    }
   }
-  return title.includes(testName);
+
+  const proseName = strippedTaskTitle(title);
+  if (proseName === null || !sameTestName(proseName, testName)) return false;
+  const otherSpans = bodySpans.filter((s) => !sameTestName(s, testName));
+  return (
+    otherSpans.some((s) => path.posix.normalize(s) === normTest) &&
+    !otherSpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest)
+  );
 }
 
 function decisionCommitAllowed(top: string, rel: string, statusRel: string): boolean {
@@ -570,10 +628,58 @@ function decisionCommitAllowed(top: string, rel: string, statusRel: string): boo
   return true;
 }
 
+function decisionApprovalRowIndex(
+  rows: Array<Record<string, unknown>>,
+  workflow: string,
+  decisionFileName: string,
+  questionNumber: number,
+): number {
+  const decisionStep = `${workflow}-decision`;
+  let firstCountsIdx = -1;
+  let stepIdx = -1;
+  let answerIdx = -1;
+  for (const [i, r] of rows.entries()) {
+    if (r.workflow !== undefined && r.workflow !== workflow) continue;
+    if (
+      r.type === "decision-counts" &&
+      typeof r.file === "string" &&
+      path.basename(r.file) === decisionFileName &&
+      firstCountsIdx < 0
+    ) {
+      firstCountsIdx = i;
+    } else if (
+      r.type === "decision-answer" &&
+      typeof r.file === "string" &&
+      path.basename(r.file) === decisionFileName &&
+      (r.q === undefined || Number(r.q) === questionNumber) &&
+      r.rejected !== true &&
+      answerIdx < 0
+    ) {
+      answerIdx = i;
+    } else if (
+      r.type === "step-done" &&
+      r.step === decisionStep &&
+      Array.isArray(r.artifacts) &&
+      r.artifacts.some((a) => typeof a === "string" && path.basename(a) === decisionFileName)
+    ) {
+      stepIdx = i;
+    }
+  }
+  if (stepIdx >= 0) return stepIdx;
+  if (firstCountsIdx >= 0) return firstCountsIdx;
+  return answerIdx;
+}
+
 function buildChangedTestApprovals(
   rows: Array<Record<string, unknown>>,
   approval: LockApprovalContext | undefined,
-): (task: number, test: string, testName: string, rowRun: number) => boolean {
+): (
+  task: number,
+  test: string,
+  testName: string,
+  rowRun: number,
+  changedRowIndex: number,
+) => boolean {
   if (approval === undefined) return () => false;
   const statusAbs = path.resolve(approval.top, approval.statusFile);
   const logDir = path.dirname(statusAbs);
@@ -603,7 +709,12 @@ function buildChangedTestApprovals(
     }
     return readHead(norm);
   };
-  const decisionApprovedItems: Array<{ run: number; title: string; headLine: string }> = [];
+  const decisionApprovedItems: Array<{
+    run: number;
+    rowIndex: number;
+    title: string;
+    text: string;
+  }> = [];
   if (!logDirRel.startsWith("../") && !path.isAbsolute(logDirRel)) {
     const treeSpec = logDirRel === "" ? "HEAD" : `HEAD:${logDirRel}`;
     const tree = runGit(approval.top, ["ls-tree", "--name-only", treeSpec]);
@@ -627,10 +738,13 @@ function buildChangedTestApprovals(
         for (const item of decisionItems(read, rel)) {
           if (item.rejected || item.decision === null || !ACCEPTED_DECISION.test(item.decision))
             continue;
+          const rowIndex = decisionApprovalRowIndex(rows, approval.workflow, f, item.n);
+          if (rowIndex < 0) continue;
           decisionApprovedItems.push({
             run,
+            rowIndex,
             title: item.title,
-            headLine: item.text.split("\n", 1)[0] ?? "",
+            text: item.text,
           });
         }
       }
@@ -659,7 +773,7 @@ function buildChangedTestApprovals(
       }
     }
   }
-  return (task, test, testName, rowRun) => {
+  return (task, test, testName, rowRun, changedRowIndex) => {
     const norm = path.posix.normalize(test);
     if (
       exceptionApproved.some(
@@ -671,7 +785,8 @@ function buildChangedTestApprovals(
       (it) =>
         it.run >= rowRun &&
         it.run <= currentRun &&
-        changedTestItemMatches(it.title, it.headLine, task, norm, testName),
+        it.rowIndex > changedRowIndex &&
+        changedTestItemMatches(it.title, it.text, task, norm, testName),
     );
   };
 }
@@ -692,8 +807,15 @@ export function lockBaselines(
   const newestBlob = new Map<string, string>();
   let startedRuns = 0;
   let approvedChange:
-    ((task: number, test: string, testName: string, rowRun: number) => boolean) | undefined;
-  for (const row of rows) {
+    | ((
+        task: number,
+        test: string,
+        testName: string,
+        rowRun: number,
+        changedRowIndex: number,
+      ) => boolean)
+    | undefined;
+  for (const [rowIndex, row] of rows.entries()) {
     if (
       row.type === "workflow-started" &&
       (approval === undefined || row.workflow === undefined || row.workflow === approval.workflow)
@@ -742,10 +864,11 @@ export function lockBaselines(
       const rowRun = startedRuns > 0 ? startedRuns : 1;
       approvedChange ??= buildChangedTestApprovals(rows, approval);
       for (const c of row.changedTests as Array<Record<string, unknown>>) {
-        if (typeof c.task !== "number" || typeof c.test !== "string") continue;
-        if (typeof c.testName !== "string") continue;
+        if (typeof c.task !== "number" || typeof c.test !== "string" || c.test.trim() === "")
+          continue;
+        if (typeof c.testName !== "string" || c.testName.trim() === "") continue;
         if (typeof c.reason !== "string" || c.reason === "") continue;
-        if (!approvedChange(c.task, c.test, c.testName, rowRun)) continue;
+        if (!approvedChange(c.task, c.test, c.testName, rowRun, rowIndex)) continue;
         const key = redKey(c.task, c.test, c.testName);
         if (planned !== null && !planned.has(key)) continue;
         const earlier = out.get(key);
diff --git a/DETAILS.md b/DETAILS.md
index b1cb9c9fc..5a7f393b9 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2063 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2064 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
@@ -355,7 +355,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
   n_bkit_core_engine_commands -->|504| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|440| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|441| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|224| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 103d47a1d..24480ed44 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -284,26 +284,71 @@ export function runPlanPath(statusFile) {
     return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
 }
 const ACCEPTED_DECISION = /^Accept(?: \(assumed\))?(?:$|[ \t]+—)/;
-function changedTestItemMatches(title, headLine, task, test, testName) {
-    const taskMatch = /\bTask\s+(\d+)\b/i.exec(title) ?? /\bTask\s+(\d+)\b/i.exec(headLine);
+const ITEM_BODY_STOP = /^\s*(?:`{3,}|~{3,}|[A-Z]\)[ \t]+|(?:Options|Recommended|Default if unanswered|Decision|Fix task|Rejected|Deferred):[ \t]*)/;
+const TEST_FILE_SPAN = /(?:^|\/)(?:__tests__\/|test_)|(?:\.(?:test|spec)|_test)\.[^/\s]+$|\.bats$/i;
+function strippedTaskTitle(title, withSingleSpan = false) {
+    const pattern = withSingleSpan
+        ? new RegExp(String.raw `^\s*Task\s+\d+\s*\(?${CODE_SPAN}\)?\s*(?:[—–:-]\s*|\s+)(.+?)\s*$`, "i")
+        : /^\s*Task\s+\d+\s*(?:[—–:-]\s*|\s+)(.+?)\s*$/i;
+    const m = pattern.exec(title);
+    const candidate = (withSingleSpan ? m?.[2] : m?.[1])?.trim() ?? "";
+    return candidate === "" ? null : candidate;
+}
+function changedTestItemMatches(title, itemText, task, test, testName) {
+    if (test.trim() === "" || testName.trim() === "")
+        return false;
+    const proseLines = [];
+    for (const line of itemText.split(/\r?\n/)) {
+        if (ITEM_BODY_STOP.test(line))
+            break;
+        proseLines.push(line);
+    }
+    const proseText = proseLines.join("\n");
+    const taskMatch = /\bTask\s+(\d+)\b/i.exec(title) ?? /\bTask\s+(\d+)\b/i.exec(proseText);
     if (taskMatch === null || Number(taskMatch[1]) !== task)
         return false;
     const normTest = path.posix.normalize(test);
-    const titleSpans = spansOf(title);
+    const titleSpans = spansOf(title).filter((s) => s !== "");
     if (titleSpans.length >= 2) {
-        return (path.posix.normalize(titleSpans[0]) === normTest && sameTestName(titleSpans[1], testName));
+        const s0 = titleSpans[0];
+        const s1 = titleSpans[1];
+        return ((path.posix.normalize(s0) === normTest && sameTestName(s1, testName)) ||
+            (sameTestName(s0, testName) && path.posix.normalize(s1) === normTest));
     }
-    const headSpans = spansOf(headLine);
+    const headPrefix = /^\*\*Q\d+ — .+?:\*\*[ \t]*/.exec(proseText);
+    const bodyProse = headPrefix === null ? proseText : proseText.slice(headPrefix[0].length);
+    const bodySpans = spansOf(bodyProse).filter((s) => s !== "");
     if (titleSpans.length === 1) {
-        if (!sameTestName(titleSpans[0], testName))
-            return false;
-        const otherSpans = headSpans.filter((s) => !sameTestName(s, testName));
-        return otherSpans.length === 0 || otherSpans.some((s) => path.posix.normalize(s) === normTest);
+        const only = titleSpans[0];
+        if (sameTestName(only, testName)) {
+            const otherSpans = bodySpans.filter((s) => !sameTestName(s, testName));
+            return (otherSpans.some((s) => path.posix.normalize(s) === normTest) &&
+                !otherSpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest));
+        }
+        if (path.posix.normalize(only) === normTest) {
+            if (bodySpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest))
+                return false;
+            const proseName = strippedTaskTitle(title, true);
+            return ((proseName !== null && sameTestName(proseName, testName)) ||
+                bodySpans.some((s) => path.posix.normalize(s) !== normTest && sameTestName(s, testName)));
+        }
+        return false;
     }
-    if (headSpans.length >= 2) {
-        return (path.posix.normalize(headSpans[0]) === normTest && sameTestName(headSpans[1], testName));
+    if (bodySpans.length >= 2) {
+        const b0 = bodySpans[0];
+        const b1 = bodySpans[1];
+        if ((path.posix.normalize(b0) === normTest && sameTestName(b1, testName)) ||
+            (sameTestName(b0, testName) && path.posix.normalize(b1) === normTest)) {
+            const rest = bodySpans.slice(2);
+            return !rest.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest);
+        }
     }
-    return title.includes(testName);
+    const proseName = strippedTaskTitle(title);
+    if (proseName === null || !sameTestName(proseName, testName))
+        return false;
+    const otherSpans = bodySpans.filter((s) => !sameTestName(s, testName));
+    return (otherSpans.some((s) => path.posix.normalize(s) === normTest) &&
+        !otherSpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest));
 }
 function decisionCommitAllowed(top, rel, statusRel) {
     const lastSha = git(top, ["log", "-n", "1", "--format=%H", "HEAD", "--", rel]);
@@ -355,6 +400,41 @@ function decisionCommitAllowed(top, rel, statusRel) {
     }
     return true;
 }
+function decisionApprovalRowIndex(rows, workflow, decisionFileName, questionNumber) {
+    const decisionStep = `${workflow}-decision`;
+    let firstCountsIdx = -1;
+    let stepIdx = -1;
+    let answerIdx = -1;
+    for (const [i, r] of rows.entries()) {
+        if (r.workflow !== undefined && r.workflow !== workflow)
+            continue;
+        if (r.type === "decision-counts" &&
+            typeof r.file === "string" &&
+            path.basename(r.file) === decisionFileName &&
+            firstCountsIdx < 0) {
+            firstCountsIdx = i;
+        }
+        else if (r.type === "decision-answer" &&
+            typeof r.file === "string" &&
+            path.basename(r.file) === decisionFileName &&
+            (r.q === undefined || Number(r.q) === questionNumber) &&
+            r.rejected !== true &&
+            answerIdx < 0) {
+            answerIdx = i;
+        }
+        else if (r.type === "step-done" &&
+            r.step === decisionStep &&
+            Array.isArray(r.artifacts) &&
+            r.artifacts.some((a) => typeof a === "string" && path.basename(a) === decisionFileName)) {
+            stepIdx = i;
+        }
+    }
+    if (stepIdx >= 0)
+        return stepIdx;
+    if (firstCountsIdx >= 0)
+        return firstCountsIdx;
+    return answerIdx;
+}
 function buildChangedTestApprovals(rows, approval) {
     if (approval === undefined)
         return () => false;
@@ -404,10 +484,14 @@ function buildChangedTestApprovals(rows, approval) {
                 for (const item of decisionItems(read, rel)) {
                     if (item.rejected || item.decision === null || !ACCEPTED_DECISION.test(item.decision))
                         continue;
+                    const rowIndex = decisionApprovalRowIndex(rows, approval.workflow, f, item.n);
+                    if (rowIndex < 0)
+                        continue;
                     decisionApprovedItems.push({
                         run,
+                        rowIndex,
                         title: item.title,
-                        headLine: item.text.split("\n", 1)[0] ?? "",
+                        text: item.text,
                     });
                 }
             }
@@ -434,13 +518,14 @@ function buildChangedTestApprovals(rows, approval) {
             }
         }
     }
-    return (task, test, testName, rowRun) => {
+    return (task, test, testName, rowRun, changedRowIndex) => {
         const norm = path.posix.normalize(test);
         if (exceptionApproved.some((e) => e.task === task && e.test === norm && sameTestName(e.name, testName)))
             return true;
         return decisionApprovedItems.some((it) => it.run >= rowRun &&
             it.run <= currentRun &&
-            changedTestItemMatches(it.title, it.headLine, task, norm, testName));
+            it.rowIndex > changedRowIndex &&
+            changedTestItemMatches(it.title, it.text, task, norm, testName));
     };
 }
 /**
@@ -455,7 +540,7 @@ export function lockBaselines(rows, planned, approval) {
     const newestBlob = new Map();
     let startedRuns = 0;
     let approvedChange;
-    for (const row of rows) {
+    for (const [rowIndex, row] of rows.entries()) {
         if (row.type === "workflow-started" &&
             (approval === undefined || row.workflow === undefined || row.workflow === approval.workflow)) {
             startedRuns += 1;
@@ -504,13 +589,13 @@ export function lockBaselines(rows, planned, approval) {
             const rowRun = startedRuns > 0 ? startedRuns : 1;
             approvedChange ??= buildChangedTestApprovals(rows, approval);
             for (const c of row.changedTests) {
-                if (typeof c.task !== "number" || typeof c.test !== "string")
+                if (typeof c.task !== "number" || typeof c.test !== "string" || c.test.trim() === "")
                     continue;
-                if (typeof c.testName !== "string")
+                if (typeof c.testName !== "string" || c.testName.trim() === "")
                     continue;
                 if (typeof c.reason !== "string" || c.reason === "")
                     continue;
-                if (!approvedChange(c.task, c.test, c.testName, rowRun))
+                if (!approvedChange(c.task, c.test, c.testName, rowRun, rowIndex))
                     continue;
                 const key = redKey(c.task, c.test, c.testName);
                 if (planned !== null && !planned.has(key))
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 00b4c3b5e..7faecd6d8 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2063 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2064 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
@@ -134,7 +134,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
   n_bkit_core_engine_commands -->|504| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|440| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|441| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|224| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
@@ -299,7 +299,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_summary["summary<br/>37 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>25 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>132 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>133 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>10 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>90 symbols · 1 files"]
@@ -395,6 +395,7 @@ flowchart LR
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_roadmap -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
+  n_bkit_core_engine_commands_workflow_tests -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
@@ -429,7 +430,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_summary -->|13| n_bkit_core_engine_commands_workflow_open_decision
-  n_bkit_core_engine_commands_workflow_tests -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_changed -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
@@ -773,7 +773,7 @@ flowchart LR
   linkStyle 77 stroke:#59636e,stroke-width:6px
   linkStyle 78 stroke:#59636e,stroke-width:6px
   linkStyle 79 stroke:#59636e,stroke-width:6px
-  linkStyle 80 stroke:#59636eb3,stroke-width:3px
+  linkStyle 80 stroke:#59636e,stroke-width:6px
   linkStyle 81 stroke:#59636eb3,stroke-width:3px
   linkStyle 82 stroke:#59636eb3,stroke-width:3px
   linkStyle 83 stroke:#59636eb3,stroke-width:3px
