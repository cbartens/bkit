diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index 04157449e..556410b86 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -1065,4 +1065,485 @@ describe("a takeover of an earlier task's planned test", () => {
     expect(approvedGreen.json.gaps).toEqual([]);
     expect(approvedGreen.json.unproven).toEqual([]);
   });
+
+  it("a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline", () => {
+    const firstBlob = git("hash-object", "-w", FIRST.file);
+    const secondBlob = git("hash-object", "-w", SECOND.file);
+    write(
+      STATUS,
+      [
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-11-01T04:00:00Z",
+          decisionLayout: "rows",
+        }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          status: "DONE",
+          at: "2026-11-01T05:00:00Z",
+          parentSha: git("rev-parse", "HEAD"),
+          group: 1,
+          attempt: 1,
+          enforced: true,
+          artifacts: ["logs/build-tests-red-1-1.md"],
+          tests: [
+            {
+              task: 1,
+              test: FIRST.file,
+              testName: FIRST.name,
+              state: "red",
+              blob: firstBlob,
+              block: blockHash(FIRST_BODY, FIRST.name),
+            },
+          ],
+        }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          status: "DONE",
+          at: "2026-11-01T05:01:00Z",
+          parentSha: git("rev-parse", "HEAD"),
+          group: 2,
+          attempt: 1,
+          enforced: true,
+          artifacts: ["logs/build-tests-red-2-1.md"],
+          tests: [
+            {
+              task: 2,
+              test: SECOND.file,
+              testName: SECOND.name,
+              state: "red",
+              blob: secondBlob,
+            },
+          ],
+        }),
+      ].join("\n") + "\n",
+    );
+    git("add", "-A");
+    git("commit", "-q", "-m", "red rows");
+
+    const weakened = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
+    write(FIRST.file, weakened);
+    write("src/a.ts", "export const addRow = () => 1;\n");
+    write("src/c.ts", "export const other = () => 1;\n");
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
+            reason: "dropped the assertion",
+            blob: firstBlob,
+            after: git("hash-object", "-w", FIRST.file),
+            block: blockHash(weakened, FIRST.name),
+          },
+        ],
+      }) + "\n",
+    );
+    git("add", "-A");
+    git("commit", "-q", "-m", "legacy changedTests row");
+
+    write(
+      "logs/build-decision-1-1.md",
+      [
+        "Question: CHANGED_TESTS",
+        "From: summary",
+        "Pause step: 15",
+        "Plan: plan.md",
+        "",
+        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
+        "A) Accept — keep the recorded test change",
+        "B) Stop — stop the build and hand over",
+        "Recommended: A) Accept — legacy changedTests approval",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    expect(bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md").status).toBe(0);
+    expect(bkit("decisions", "check", "--file=logs/build-decision-1-1.md").status).toBe(0);
+    expect(
+      bkit("decisions", "apply", "--by=headless", "--file=logs/build-decision-1-1.md").status,
+    ).toBe(0);
+    expect(
+      bkit(
+        "steps",
+        "finish",
+        "--workflow=build",
+        "--step=build-decision",
+        `--file=${STATUS}`,
+        "--attempt=1",
+        "--artifact=logs/build-decision-1-1.md",
+        "--field=route=summary",
+        "--message=chore(1-x): headless changed-tests decision",
+      ).status,
+    ).toBe(0);
+
+    const beforeRejectGreen = bkit(
+      "tests",
+      "green",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--plan=plan.md",
+      "--log=logs/green-assumed.md",
+    );
+    expect(beforeRejectGreen.status, beforeRejectGreen.stderr).toBe(0);
+    expect(beforeRejectGreen.json.unproven).toEqual([]);
+
+    write("logs/reject-reason.md", "owner rejected weakened test at ship\n");
+    const rejectRes = bkit(
+      "decisions",
+      "apply",
+      "--by=owner",
+      "--file=logs/build-decision-1-1.md",
+      "--q=1",
+      "--reject",
+      "--reason-file=logs/reject-reason.md",
+    );
+    expect(rejectRes.status, rejectRes.stderr).toBe(0);
+    git("add", STATUS, "logs/reject-reason.md");
+    git("commit", "-q", "-m", "docs(1-x): reject assumed changedTests at ship");
+
+    const rejectedGreen = bkit(
+      "tests",
+      "green",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--plan=plan.md",
+      "--log=logs/green-rejected.md",
+    );
+    write("src/b.ts", "export const b = 2;\n");
+    write(
+      "logs/remediate-1-log.md",
+      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n",
+    );
+    const rejectedFinish = bkit(
+      ...finishArgs(
+        "build-plan-gaps-remediate-holistic",
+        "bkit-build-plan-gaps-remediate",
+        "logs/remediate-1-log.md",
+      ),
+    );
+    expect(rejectedGreen.json.unproven).toEqual([
+      expect.objectContaining({ task: 1, test: FIRST.file, name: FIRST.name }),
+    ]);
+    expect(rejectedFinish.status).toBe(11);
+    expect(rejectedFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
+  });
+
+  it("an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green", () => {
+    const firstBlob = git("hash-object", "-w", FIRST.file);
+    const secondBlob = git("hash-object", "-w", SECOND.file);
+    write(
+      STATUS,
+      [
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-11-01T04:00:00Z",
+        }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          status: "DONE",
+          at: "2026-11-01T05:00:00Z",
+          parentSha: git("rev-parse", "HEAD"),
+          group: 1,
+          attempt: 1,
+          enforced: true,
+          artifacts: ["logs/build-tests-red-1-1.md"],
+          tests: [
+            {
+              task: 1,
+              test: FIRST.file,
+              testName: FIRST.name,
+              state: "red",
+              blob: firstBlob,
+              block: blockHash(FIRST_BODY, FIRST.name),
+            },
+          ],
+        }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          status: "DONE",
+          at: "2026-11-01T05:01:00Z",
+          parentSha: git("rev-parse", "HEAD"),
+          group: 2,
+          attempt: 1,
+          enforced: true,
+          artifacts: ["logs/build-tests-red-2-1.md"],
+          tests: [
+            {
+              task: 2,
+              test: SECOND.file,
+              testName: SECOND.name,
+              state: "red",
+              blob: secondBlob,
+            },
+          ],
+        }),
+      ].join("\n") + "\n",
+    );
+    git("add", "-A");
+    git("commit", "-q", "-m", "red rows");
+
+    const weakened = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
+    write(FIRST.file, weakened);
+    write("src/a.ts", "export const addRow = () => 1;\n");
+    write("src/c.ts", "export const other = () => 1;\n");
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
+            reason: "dropped the assertion",
+            blob: firstBlob,
+            after: git("hash-object", "-w", FIRST.file),
+            block: blockHash(weakened, FIRST.name),
+          },
+        ],
+      }) + "\n",
+    );
+    git("add", "-A");
+    git("commit", "-q", "-m", "unapproved legacy changedTests");
+
+    // A code step plants an uncommitted old-layout CHANGED_TESTS decision file in the working tree.
+    write(
+      "logs/build-decision-1-1.md",
+      [
+        "Status: DECIDED",
+        "Question: CHANGED_TESTS",
+        "From: summary",
+        "Pause step: 15",
+        "Plan: plan.md",
+        "",
+        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
+        "A) Accept — keep the recorded test change",
+        "B) Stop — stop the build and hand over",
+        "Recommended: A) Accept — legacy changedTests approval",
+        "Decision: Accept",
+        "",
+      ].join("\n"),
+    );
+
+    const forgedGreen = bkit(
+      "tests",
+      "green",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--plan=plan.md",
+      "--log=logs/green-forged.md",
+    );
+    write("src/b.ts", "export const b = 2;\n");
+    write(
+      "logs/remediate-1-log.md",
+      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n",
+    );
+    const forgedFinish = bkit(
+      ...finishArgs(
+        "build-plan-gaps-remediate-holistic",
+        "bkit-build-plan-gaps-remediate",
+        "logs/remediate-1-log.md",
+      ),
+    );
+    expect(forgedFinish.status).toBe(11);
+    expect(forgedFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
+    expect(forgedGreen.json.unproven).toEqual([
+      expect.objectContaining({ task: 1, test: FIRST.file, name: FIRST.name }),
+    ]);
+  });
+
+  it("rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11", () => {
+    const firstBlob = git("hash-object", "-w", FIRST.file);
+    const secondBlob = git("hash-object", "-w", SECOND.file);
+    write(
+      STATUS,
+      [
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-11-01T04:00:00Z",
+          decisionLayout: "rows",
+        }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          status: "DONE",
+          at: "2026-11-01T05:00:00Z",
+          parentSha: git("rev-parse", "HEAD"),
+          group: 1,
+          attempt: 1,
+          enforced: true,
+          artifacts: ["logs/build-tests-red-1-1.md"],
+          tests: [
+            {
+              task: 1,
+              test: FIRST.file,
+              testName: FIRST.name,
+              state: "red",
+              blob: firstBlob,
+              block: blockHash(FIRST_BODY, FIRST.name),
+            },
+          ],
+        }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          status: "DONE",
+          at: "2026-11-01T05:01:00Z",
+          parentSha: git("rev-parse", "HEAD"),
+          group: 2,
+          attempt: 1,
+          enforced: true,
+          artifacts: ["logs/build-tests-red-2-1.md"],
+          tests: [
+            {
+              task: 2,
+              test: SECOND.file,
+              testName: SECOND.name,
+              state: "red",
+              blob: secondBlob,
+            },
+          ],
+        }),
+      ].join("\n") + "\n",
+    );
+    git("add", "-A");
+    git("commit", "-q", "-m", "red rows");
+
+    const weakened = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
+    write(FIRST.file, weakened);
+    write("src/a.ts", "export const addRow = () => 1;\n");
+    write("src/c.ts", "export const other = () => 1;\n");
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
+            reason: "dropped the assertion",
+            blob: firstBlob,
+            after: git("hash-object", "-w", FIRST.file),
+            block: blockHash(weakened, FIRST.name),
+          },
+        ],
+      }) + "\n",
+    );
+    git("add", "-A");
+    git("commit", "-q", "-m", "unapproved legacy changedTests");
+
+    write(
+      "logs/build-decision-1-1.md",
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Pause step: 9",
+        "Group: 1",
+        "Verify attempt: 1",
+        "Plan: plan.md",
+        "",
+        "**Q1 — Gap 1 minor doc note:** Keep minor note as written?",
+        "A) Accept — keep as written",
+        "B) Fix now — fix in next round",
+        "Recommended: A) Accept — minor note",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    expect(
+      bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md", "--source-changed=false")
+        .status,
+    ).toBe(0);
+    expect(bkit("decisions", "check", "--file=logs/build-decision-1-1.md").status).toBe(0);
+    expect(
+      bkit("decisions", "apply", "--by=owner", "--file=logs/build-decision-1-1.md", "--answer=Q1=A")
+        .status,
+    ).toBe(0);
+    const settledVerify = bkit(
+      "steps",
+      "finish",
+      "--workflow=build",
+      "--step=build-decision",
+      `--file=${STATUS}`,
+      "--attempt=1",
+      "--artifact=logs/build-decision-1-1.md",
+      "--field=route=continue",
+      "--message=chore(1-x): verify-gaps decision",
+    );
+    expect(settledVerify.status, settledVerify.stderr).toBe(0);
+
+    // A code step rewrites the committed VERIFY_GAPS decision file in the working tree to CHANGED_TESTS.
+    write(
+      "logs/build-decision-1-1.md",
+      [
+        "Question: CHANGED_TESTS",
+        "From: summary",
+        "Pause step: 15",
+        "Plan: plan.md",
+        "",
+        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
+        "A) Accept — keep the recorded test change",
+        "B) Stop — stop the build and hand over",
+        "Recommended: A) Accept — legacy changedTests approval",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+
+    const rewrittenGreen = bkit(
+      "tests",
+      "green",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--plan=plan.md",
+      "--log=logs/green-rewritten.md",
+    );
+    write("src/b.ts", "export const b = 2;\n");
+    write(
+      "logs/remediate-1-log.md",
+      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n",
+    );
+    const rewrittenFinish = bkit(
+      ...finishArgs(
+        "build-plan-gaps-remediate-holistic",
+        "bkit-build-plan-gaps-remediate",
+        "logs/remediate-1-log.md",
+      ),
+    );
+    expect(rewrittenFinish.status).toBe(11);
+    expect(rewrittenFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
+    expect(rewrittenGreen.json.unproven).toEqual([
+      expect.objectContaining({ task: 1, test: FIRST.file, name: FIRST.name }),
+    ]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tasks.test.ts b/.bkit/core/engine/commands/workflow/tasks.test.ts
index 6e0b1c92a..16f651c03 100644
--- a/.bkit/core/engine/commands/workflow/tasks.test.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.test.ts
@@ -1685,4 +1685,124 @@ describe("bkit tasks takeover", () => {
     expect(plan()).toBe(beforePlan);
     expect(read(path.join(cwd, STATUS))).toBe(beforeStatus);
   });
+
+  it("addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner", () => {
+    setup();
+    const mixedGroupPlan = [
+      "# Plan",
+      "",
+      "## Derived Test Matrix",
+      "",
+      "| Test description | Type | Target file | Task |",
+      "| --- | --- | --- | --- |",
+      `| adds a row | Unit | \`${TEST}\` | 1 |`,
+      `| Take over adds a row from TASK 1 | Unit | \`${TEST}\` | 2 |`,
+      `| counts rows | Unit | \`${TEST}\` | 3 |`,
+      "",
+      "## Implementation Tasks",
+      "",
+      ...group(1, testTask(1, "adds a row", "x")),
+      "",
+      "<!-- bkit:group 2 start -->",
+      "### TASK GROUP 2: Planned tests the build took over",
+      "",
+      "<!-- bkit:task 2 start -->",
+      "- [ ] **TASK 2:** Take over `adds a row` from TASK 1",
+      "  - **DEPENDS ON:** 1",
+      `  - **DONE WHEN:** \`${TEST}\` \`adds a row\` passes`,
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`adds a row\` fails until TASK 1's code exists: earlier takeover`,
+      "<!-- bkit:task 2 end -->",
+      "",
+      "<!-- bkit:group 2 end -->",
+      "",
+      ...group(3, testTask(3, "counts rows", " ")),
+      "",
+      "## Tail",
+      "",
+      "Kept as written.",
+      "",
+    ].join("\n");
+    fs.writeFileSync(path.join(cwd, "plan.md"), mixedGroupPlan);
+    fs.writeFileSync(
+      path.join(cwd, STATUS),
+      `${JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-takeover",
+        status: "DONE",
+        task: 2,
+        from: 1,
+        test: TEST,
+        name: "adds a row",
+        reason: "earlier takeover",
+      })}\n`,
+    );
+    expect(checkPlanText(plan()).problems).toEqual([]);
+    const beforePlan = plan();
+    const beforeStatus = read(path.join(cwd, STATUS));
+    const allocate = () =>
+      addTakeoverTasks(
+        cwd,
+        path.join(cwd, "plan.md"),
+        path.join(cwd, STATUS),
+        [
+          { test: TEST, name: "adds a row", from: 1, task: 3, reason: "reused earlier takeover" },
+          { test: TEST, name: "counts rows", from: 3, task: 3, reason: "contradicts later owner" },
+        ],
+        () => {},
+      );
+    expect(allocate).toThrow(/takeover allocation conflict/);
+    expect(plan()).toBe(beforePlan);
+    expect(read(path.join(cwd, STATUS))).toBe(beforeStatus);
+  });
+
+  it("pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups", async () => {
+    setup();
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup: 1 } } } }),
+    );
+    expect(takeover("adds a row")).toEqual([3]);
+    expect(takeover("counts rows")).toEqual([4]);
+    fs.writeFileSync(
+      path.join(cwd, "plan.md"),
+      plan().replace("- [ ] **TASK 3:**", "- [x] **TASK 3:**"),
+    );
+    expect((await pending()).json.pending).toEqual({
+      group: 4,
+      tasks: [4],
+    });
+
+    setup();
+    expect(takeover("adds a row")).toEqual([3]);
+    fs.writeFileSync(
+      path.join(cwd, "plan.md"),
+      plan().replace("- [ ] **TASK 3:**", "- [x] **TASK 3:**"),
+    );
+    expect((await pending()).json.pending).toBeNull();
+    expect(takeover("fresh case")).toEqual([4]);
+    expect(parsePlanBlocks(plan()).tasks.find((t) => t.task === 4)?.group).toBe(4);
+    expect((await pending()).json.pending).toEqual({
+      group: 4,
+      tasks: [4],
+    });
+
+    expect(takeover("second fresh")).toEqual([5]);
+    fs.writeFileSync(
+      path.join(cwd, "plan.md"),
+      plan().replace("- [ ] **TASK 4:**", "- [x] **TASK 4:**"),
+    );
+    expect((await pending()).json.pending).toEqual({
+      group: 4,
+      tasks: [5],
+    });
+    fs.writeFileSync(
+      path.join(cwd, "plan.md"),
+      plan().replace("- [ ] **TASK 5:**", "- [x] **TASK 5:**"),
+    );
+    expect((await pending()).json.pending).toBeNull();
+    expect(checkPlanText(plan()).problems).toEqual([]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index 181b04645..a1755c4fc 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -251,14 +251,15 @@ function pendingTakeoverGroups(
   statusPath: string,
 ): Array<{ group: number; tasks: number[] }> {
   const named = new Set(takeoverRows(statusPath).map((r) => r.task));
-  const tasks = parsePlanBlocks(text).tasks.filter((t) => named.has(t.task));
+  const tasks = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
+  const openTasks = new Set(tasks.map((t) => t.task));
   const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => a - b);
   const reds = redEntries(statusPath, "build");
   const out: Array<{ group: number; tasks: number[] }> = [];
   for (const group of groups) {
     const open = readTestFirst(text, group).some(
       (s) =>
-        named.has(s.task) &&
+        openTasks.has(s.task) &&
         s.kind === "test" &&
         s.tests.some((t) => !reds.has(redKey(s.task, t.test, t.name))),
     );
@@ -460,6 +461,22 @@ export function addTakeoverTasks(
   );
   const existingGroup = [...destinations][0];
   let group = existingGroup ?? (lastGroupPending ? lastGroup : lastGroup + 1);
+  const taskByNumber = new Map(plan.tasks.map((t) => [t.task, t]));
+  const groupOrder = new Map(plan.groups.map((g, index) => [g.group, index]));
+  const precedesOwner = (targetGroup: number): boolean => {
+    const targetIndex = groupOrder.get(targetGroup);
+    return missing.some(({ entry }) => {
+      const owner = taskByNumber.get(entry.from);
+      if (owner === undefined) return false;
+      if (owner.group > targetGroup) return true;
+      const ownerGroupIndex = groupOrder.get(owner.group);
+      return (
+        targetIndex !== undefined && ownerGroupIndex !== undefined && ownerGroupIndex > targetIndex
+      );
+    });
+  };
+  if (precedesOwner(group))
+    conflict("a new takeover task would precede its from owner in plan order");
   const groupSize = (n: number) => {
     const tasks = plan.tasks.filter((t) => t.group === n);
     return {
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index aa253bdce..521b78e9b 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -3526,6 +3526,17 @@ describe("testBlock — a planned test's own lines, by name and indentation", ()
               "",
             ].join("\n"),
           );
+          spawnSync("git", ["add", "build-decision-1-1.md"], { cwd: top });
+          spawnSync("git", ["-c", "commit.gpgsign=false", "commit", "-q", "-m", "decision"], {
+            cwd: top,
+            env: {
+              ...process.env,
+              GIT_AUTHOR_NAME: "t",
+              GIT_AUTHOR_EMAIL: "t@t",
+              GIT_COMMITTER_NAME: "t",
+              GIT_COMMITTER_EMAIL: "t@t",
+            },
+          });
           return [
             {
               type: "step-done",
@@ -3925,6 +3936,10 @@ describe("bkit tests red / green", () => {
         "",
       ].join("\n"),
     );
+    spawnSync("git", ["-C", cwd, "add", "logs/build-decision-1-1.md"], { env: GIT_ENV });
+    spawnSync("git", ["-C", cwd, "-c", "commit.gpgsign=false", "commit", "-q", "-m", "decision"], {
+      env: GIT_ENV,
+    });
     fs.appendFileSync(
       path.join(cwd, STATUS),
       [
@@ -4417,6 +4432,12 @@ describe("bkit tests red / green", () => {
           ...items,
         ].join("\n"),
       );
+      spawnSync("git", ["-C", cwd, "add", "logs/build-decision-1-1.md"], { env: GIT_ENV });
+      spawnSync(
+        "git",
+        ["-C", cwd, "-c", "commit.gpgsign=false", "commit", "-q", "-m", "decision"],
+        { env: GIT_ENV },
+      );
       fs.appendFileSync(
         path.join(cwd, STATUS),
         [
@@ -5010,3 +5031,263 @@ describe("bkit tests red / green", () => {
     });
   });
 });
+
+describe("lockBaselines across build restarts", () => {
+  const GIT_ENV = {
+    ...process.env,
+    GIT_AUTHOR_NAME: "t",
+    GIT_AUTHOR_EMAIL: "t@t",
+    GIT_COMMITTER_NAME: "t",
+    GIT_COMMITTER_EMAIL: "t@t",
+  };
+  const git = (...args: string[]) => {
+    const res = spawnSync("git", args, { cwd, env: GIT_ENV, encoding: "utf-8" });
+    expect(res.status, res.stderr).toBe(0);
+    return res.stdout.trim();
+  };
+
+  it("lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts", () => {
+    git("config", "commit.gpgsign", "false");
+    const TEST = "src/a.test.ts";
+    const NAME = "adds a row";
+    const STATUS = "logs/status.jsonl";
+    const PLAN_REL = "plan.md";
+    const body = (n: number) => `it('${NAME}', () => {\n  expect(rows()).toBe(${n});\n});\n`;
+    const planBody = [
+      "# Plan",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### TASK GROUP 1: Rows",
+      "<!-- bkit:task 1 start -->",
+      "- [x] **TASK 1:** Add rows",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`${NAME}\` fails on the stub`,
+      "<!-- bkit:task 1 end -->",
+      "<!-- bkit:group 1 end -->",
+      "",
+    ].join("\n");
+
+    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, PLAN_REL), planBody);
+    fs.writeFileSync(path.join(cwd, TEST), body(1));
+    git("add", "-A");
+    git("commit", "-q", "-m", "initial");
+
+    const statusAbs = path.join(cwd, STATUS);
+    const planAbs = path.join(cwd, PLAN_REL);
+    const redBlob = git("hash-object", "-w", TEST);
+    fs.writeFileSync(
+      statusAbs,
+      [
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-11-01T04:00:00Z",
+          parentSha: git("rev-parse", "HEAD"),
+          decisionLayout: "rows",
+        }),
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          status: "DONE",
+          at: "2026-11-01T05:00:00Z",
+          parentSha: git("rev-parse", "HEAD"),
+          group: 1,
+          attempt: 1,
+          enforced: true,
+          artifacts: ["logs/build-tests-red-1-1.md"],
+          tests: [
+            {
+              task: 1,
+              test: TEST,
+              testName: NAME,
+              state: "red",
+              blob: redBlob,
+              block: blockHash(body(1), NAME),
+            },
+          ],
+        }),
+      ].join("\n") + "\n",
+    );
+    git("add", "-A");
+    git("commit", "-q", "-m", "chore(1-x): tests-red group 1");
+
+    fs.writeFileSync(path.join(cwd, TEST), body(2));
+    const afterRun1Blob = git("hash-object", "-w", TEST);
+    const run1ApprovedBlock = blockHash(body(2), NAME)!;
+    fs.appendFileSync(
+      statusAbs,
+      JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tasks",
+        status: "DONE",
+        at: "2026-11-01T05:05:00Z",
+        parentSha: git("rev-parse", "HEAD"),
+        group: 1,
+        attempt: 1,
+        artifacts: ["logs/build-plan-tasks-1-log.md"],
+        changedTests: [
+          {
+            task: 1,
+            test: TEST,
+            testName: NAME,
+            reason: "run 1 setup update",
+            blob: redBlob,
+            after: afterRun1Blob,
+            block: run1ApprovedBlock,
+          },
+        ],
+      }) + "\n",
+    );
+    git("add", "-A");
+    git("commit", "-q", "-m", "chore(1-x): plan-tasks group 1");
+
+    fs.writeFileSync(
+      path.join(cwd, "logs/build-decision-1-1.md"),
+      [
+        "Question: CHANGED_TESTS",
+        "From: summary",
+        "Pause step: 15",
+        "Plan: plan.md",
+        "",
+        `**Q1 — Task 1 \`${TEST}\` \`${NAME}\`:** Planned test \`${TEST}\` \`${NAME}\` was modified by a code step (run 1 setup update). Accept the change?`,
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
+          parentSha: git("rev-parse", "HEAD"),
+          attempt: 1,
+          route: "summary",
+          artifacts: ["logs/build-decision-1-1.md"],
+        }),
+      ].join("\n") + "\n",
+    );
+    git("add", "logs/build-decision-1-1.md", STATUS);
+    git("commit", "-q", "-m", "chore(1-x): changed-tests decision");
+    expect(touchedTests(cwd, STATUS, "build", planBody, planAbs)).toEqual([]);
+
+    fs.appendFileSync(
+      statusAbs,
+      [
+        JSON.stringify({
+          type: "workflow-failed",
+          workflow: "build",
+          at: "2026-11-01T05:20:00Z",
+        }),
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-11-01T06:00:00Z",
+          parentSha: git("rev-parse", "HEAD"),
+          decisionLayout: "rows",
+        }),
+      ].join("\n") + "\n",
+    );
+    git("add", STATUS);
+    git("commit", "-q", "-m", "chore(1-x): restart build run 2");
+
+    const buildRows = () =>
+      fs
+        .readFileSync(statusAbs, "utf-8")
+        .trim()
+        .split("\n")
+        .map((l) => JSON.parse(l) as Record<string, unknown>)
+        .filter((r) => r.workflow === "build");
+
+    expect(touchedTests(cwd, STATUS, "build", planBody, planAbs)).toEqual([]);
+    expect(
+      lockBaselines(buildRows(), null, {
+        top: cwd,
+        statusFile: statusAbs,
+        workflow: "build",
+        planText: planBody,
+        planFile: planAbs,
+      }).get(redKey(1, TEST, NAME)),
+    ).toEqual(
+      expect.objectContaining({
+        fromChange: true,
+        block: run1ApprovedBlock,
+      }),
+    );
+
+    // Run 1's approval must not pre-approve a newer changedTests row written in Run 2.
+    fs.writeFileSync(path.join(cwd, TEST), body(3));
+    const afterRun2Blob = git("hash-object", "-w", TEST);
+    fs.appendFileSync(
+      statusAbs,
+      JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tasks",
+        status: "DONE",
+        at: "2026-11-01T06:05:00Z",
+        parentSha: git("rev-parse", "HEAD"),
+        group: 1,
+        attempt: 1,
+        artifacts: ["logs/build-plan-tasks-1-log.md"],
+        changedTests: [
+          {
+            task: 1,
+            test: TEST,
+            testName: NAME,
+            reason: "unapproved run 2 change",
+            blob: afterRun1Blob,
+            after: afterRun2Blob,
+            block: blockHash(body(3), NAME),
+          },
+        ],
+      }) + "\n",
+    );
+    git("add", "-A");
+    git("commit", "-q", "-m", "chore(1-x): unapproved run 2 changedTests");
+
+    expect(
+      lockBaselines(buildRows(), null, {
+        top: cwd,
+        statusFile: statusAbs,
+        workflow: "build",
+        planText: planBody,
+        planFile: planAbs,
+      }).get(redKey(1, TEST, NAME)),
+    ).toEqual(
+      expect.objectContaining({
+        fromChange: true,
+        block: run1ApprovedBlock,
+      }),
+    );
+    expect(touchedTests(cwd, STATUS, "build", planBody, planAbs).map((t) => t.name)).toEqual([
+      NAME,
+    ]);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index d0ec2f080..98217dc9f 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -525,42 +525,114 @@ function changedTestItemMatches(
   return title.includes(testName);
 }
 
+function decisionCommitAllowed(top: string, rel: string, statusRel: string): boolean {
+  const lastSha = git(top, ["log", "-n", "1", "--format=%H", "HEAD", "--", rel]);
+  if (lastSha === null || !isGitObjectSha(lastSha)) return false;
+  const blame = git(top, ["blame", "--porcelain", "HEAD", "--", rel]);
+  if (blame === null) return false;
+  const shas = new Set<string>([
+    lastSha,
+    ...[...blame.matchAll(/^([0-9a-f]{40,64}) \d+ \d+/gm)].map((m) => m[1]!),
+  ]);
+  if ([...shas].some((s) => /^0+$/.test(s))) return false;
+  for (const sha of shas) {
+    const files = (git(top, ["show", "--name-only", "--format=", sha]) ?? "")
+      .split("\n")
+      .filter(Boolean);
+    if (!files.includes(statusRel)) continue;
+    const afterRes = runGit(top, ["show", `${sha}:${statusRel}`]);
+    if (!afterRes.ok) return false;
+    const parentRes = runGit(top, ["rev-parse", "--verify", `${sha}^`]);
+    const beforeRes = parentRes.ok
+      ? runGit(top, ["show", `${parentRes.stdout}:${statusRel}`])
+      : null;
+    const beforeText = beforeRes !== null && beforeRes.ok ? beforeRes.stdout : "";
+    if (!afterRes.stdout.startsWith(beforeText)) return false;
+    const addedLines = afterRes.stdout
+      .slice(beforeText.length)
+      .split(/\r?\n/)
+      .filter((l) => l.trim() !== "");
+    if (addedLines.length === 0) continue;
+    const addedRows: Array<Record<string, unknown>> = [];
+    for (const line of addedLines) {
+      const parsed = parseJson(line);
+      if (!parsed.ok || typeof parsed.value !== "object" || parsed.value === null) return false;
+      addedRows.push(parsed.value as Record<string, unknown>);
+    }
+    const lastRow = addedRows.at(-1);
+    if (
+      lastRow !== undefined &&
+      lastRow.type === "step-done" &&
+      CODE_STEPS.has(String(lastRow.step))
+    )
+      return false;
+  }
+  return true;
+}
+
 function buildChangedTestApprovals(
   rows: Array<Record<string, unknown>>,
   approval: LockApprovalContext | undefined,
-): (task: number, test: string, testName: string) => boolean {
+): (task: number, test: string, testName: string, rowRun: number) => boolean {
   if (approval === undefined) return () => false;
   const statusAbs = path.resolve(approval.top, approval.statusFile);
   const logDir = path.dirname(statusAbs);
+  const logDirRel = repoRel(approval.top, approval.top, logDir);
+  const statusRel = repoRel(approval.top, approval.top, statusAbs);
   const startedCount = rows.filter(
-    (r) => r.type === "workflow-started" && r.workflow === approval.workflow,
+    (r) =>
+      r.type === "workflow-started" &&
+      (r.workflow === undefined || r.workflow === approval.workflow),
   ).length;
-  const run = startedCount > 0 ? startedCount : 1;
+  const currentRun = startedCount > 0 ? startedCount : 1;
   const decisionPattern = new RegExp(
-    `^${escapeRegExp(approval.workflow)}-decision-${run}-([0-9]+)\\.md$`,
+    `^${escapeRegExp(approval.workflow)}-decision-([1-9][0-9]*)-([0-9]+)\\.md$`,
   );
-  const expectedBeside = path.relative(approval.top, path.join(logDir, "status.jsonl"));
-  const read: ReadText = (rel) => {
-    const abs = rel === expectedBeside ? statusAbs : path.resolve(approval.top, rel);
-    return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+  const headCache = new Map<string, string | null>();
+  const readHead = (normRel: string): string | null => {
+    if (!headCache.has(normRel)) {
+      const shown = runGit(approval.top, ["show", `HEAD:${normRel}`]);
+      headCache.set(normRel, shown.ok ? shown.stdout : null);
+    }
+    return headCache.get(normRel)!;
   };
-  const decisionApprovedItems: Array<{ title: string; headLine: string }> = [];
-  if (fs.existsSync(logDir)) {
-    const files = fs
-      .readdirSync(logDir)
-      .map((f) => ({ f, m: decisionPattern.exec(f) }))
-      .filter((x): x is { f: string; m: RegExpExecArray } => x.m !== null)
-      .sort((a, b) => Number(a.m[1]) - Number(b.m[1]));
-    for (const { f } of files) {
-      const rel = path.relative(approval.top, path.join(logDir, f));
-      if (decisionFileHeader(read, rel).Question !== "CHANGED_TESTS") continue;
-      for (const item of decisionItems(read, rel, approval.workflow)) {
-        if (item.rejected || item.decision === null || !ACCEPTED_DECISION.test(item.decision))
-          continue;
-        decisionApprovedItems.push({
-          title: item.title,
-          headLine: item.text.split("\n", 1)[0] ?? "",
-        });
+  const read: ReadText = (relPath) => {
+    const norm = path.posix.normalize(relPath.split(path.sep).join("/"));
+    if (norm === statusRel) {
+      return fs.existsSync(statusAbs) ? fs.readFileSync(statusAbs, "utf-8") : null;
+    }
+    return readHead(norm);
+  };
+  const decisionApprovedItems: Array<{ run: number; title: string; headLine: string }> = [];
+  if (!logDirRel.startsWith("../") && !path.isAbsolute(logDirRel)) {
+    const treeSpec = logDirRel === "" ? "HEAD" : `HEAD:${logDirRel}`;
+    const tree = runGit(approval.top, ["ls-tree", "--name-only", treeSpec]);
+    if (tree.ok) {
+      const files = tree.stdout
+        .split(/\r?\n/)
+        .filter(Boolean)
+        .map((f) => {
+          const m = decisionPattern.exec(f);
+          return m === null ? null : { f, run: Number(m[1]), seq: Number(m[2]) };
+        })
+        .filter(
+          (x): x is { f: string; run: number; seq: number } =>
+            x !== null && x.run >= 1 && x.run <= currentRun,
+        )
+        .sort((a, b) => a.run - b.run || a.seq - b.seq);
+      for (const { f, run } of files) {
+        const rel = logDirRel === "" ? f : `${logDirRel}/${f}`;
+        if (!decisionCommitAllowed(approval.top, rel, statusRel)) continue;
+        if (decisionFileHeader(read, rel).Question !== "CHANGED_TESTS") continue;
+        for (const item of decisionItems(read, rel)) {
+          if (item.rejected || item.decision === null || !ACCEPTED_DECISION.test(item.decision))
+            continue;
+          decisionApprovedItems.push({
+            run,
+            title: item.title,
+            headLine: item.text.split("\n", 1)[0] ?? "",
+          });
+        }
       }
     }
   }
@@ -579,7 +651,6 @@ function buildChangedTestApprovals(
     fs.existsSync(candidatePlanFile)
   ) {
     const planRel = repoRel(approval.top, approval.top, candidatePlanFile);
-    const statusRel = repoRel(approval.top, approval.top, statusAbs);
     for (const s of readTestFirst(planText)) {
       if (s.kind !== "test" || s.exception === undefined) continue;
       if (exceptionRefusal(approval.top, planRel, s.exception.lines, statusRel) !== null) continue;
@@ -588,7 +659,7 @@ function buildChangedTestApprovals(
       }
     }
   }
-  return (task, test, testName) => {
+  return (task, test, testName, rowRun) => {
     const norm = path.posix.normalize(test);
     if (
       exceptionApproved.some(
@@ -596,8 +667,11 @@ function buildChangedTestApprovals(
       )
     )
       return true;
-    return decisionApprovedItems.some((it) =>
-      changedTestItemMatches(it.title, it.headLine, task, norm, testName),
+    return decisionApprovedItems.some(
+      (it) =>
+        it.run >= rowRun &&
+        it.run <= currentRun &&
+        changedTestItemMatches(it.title, it.headLine, task, norm, testName),
     );
   };
 }
@@ -616,8 +690,17 @@ export function lockBaselines(
   const out = new Map<string, LockBaseline>();
   /** The newest blob any red recorded per test file (a later tests step's additions included). */
   const newestBlob = new Map<string, string>();
-  let approvedChange: ((task: number, test: string, testName: string) => boolean) | undefined;
+  let startedRuns = 0;
+  let approvedChange:
+    ((task: number, test: string, testName: string, rowRun: number) => boolean) | undefined;
   for (const row of rows) {
+    if (
+      row.type === "workflow-started" &&
+      (approval === undefined || row.workflow === undefined || row.workflow === approval.workflow)
+    ) {
+      startedRuns += 1;
+      continue;
+    }
     if (row.type !== "step-done") continue;
     if (row.step === RED_STEP && typeof row.group === "number") {
       for (const t of redTestsOf(row)) {
@@ -656,12 +739,13 @@ export function lockBaselines(
       }
     }
     if (CODE_STEPS.has(String(row.step)) && Array.isArray(row.changedTests)) {
+      const rowRun = startedRuns > 0 ? startedRuns : 1;
       approvedChange ??= buildChangedTestApprovals(rows, approval);
       for (const c of row.changedTests as Array<Record<string, unknown>>) {
         if (typeof c.task !== "number" || typeof c.test !== "string") continue;
         if (typeof c.testName !== "string") continue;
         if (typeof c.reason !== "string" || c.reason === "") continue;
-        if (!approvedChange(c.task, c.test, c.testName)) continue;
+        if (!approvedChange(c.task, c.test, c.testName, rowRun)) continue;
         const key = redKey(c.task, c.test, c.testName);
         if (planned !== null && !planned.has(key)) continue;
         const earlier = out.get(key);
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index d7a57fbac..41fbc876d 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -204,12 +204,13 @@ function takeoverRows(statusPath) {
  */
 function pendingTakeoverGroups(text, statusPath) {
     const named = new Set(takeoverRows(statusPath).map((r) => r.task));
-    const tasks = parsePlanBlocks(text).tasks.filter((t) => named.has(t.task));
+    const tasks = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
+    const openTasks = new Set(tasks.map((t) => t.task));
     const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => a - b);
     const reds = redEntries(statusPath, "build");
     const out = [];
     for (const group of groups) {
-        const open = readTestFirst(text, group).some((s) => named.has(s.task) &&
+        const open = readTestFirst(text, group).some((s) => openTasks.has(s.task) &&
             s.kind === "test" &&
             s.tests.some((t) => !reds.has(redKey(s.task, t.test, t.name))));
         if (open)
@@ -341,6 +342,22 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log, capsOv
     const lastGroupPending = pendingTakeoverGroups(original, statusPath).some((g) => g.group === lastGroup);
     const existingGroup = [...destinations][0];
     let group = existingGroup ?? (lastGroupPending ? lastGroup : lastGroup + 1);
+    const taskByNumber = new Map(plan.tasks.map((t) => [t.task, t]));
+    const groupOrder = new Map(plan.groups.map((g, index) => [g.group, index]));
+    const precedesOwner = (targetGroup) => {
+        const targetIndex = groupOrder.get(targetGroup);
+        return missing.some(({ entry }) => {
+            const owner = taskByNumber.get(entry.from);
+            if (owner === undefined)
+                return false;
+            if (owner.group > targetGroup)
+                return true;
+            const ownerGroupIndex = groupOrder.get(owner.group);
+            return (targetIndex !== undefined && ownerGroupIndex !== undefined && ownerGroupIndex > targetIndex);
+        });
+    };
+    if (precedesOwner(group))
+        conflict("a new takeover task would precede its from owner in plan order");
     const groupSize = (n) => {
         const tasks = plan.tasks.filter((t) => t.group === n);
         return {
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 1ec6081ae..103d47a1d 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -305,37 +305,111 @@ function changedTestItemMatches(title, headLine, task, test, testName) {
     }
     return title.includes(testName);
 }
+function decisionCommitAllowed(top, rel, statusRel) {
+    const lastSha = git(top, ["log", "-n", "1", "--format=%H", "HEAD", "--", rel]);
+    if (lastSha === null || !isGitObjectSha(lastSha))
+        return false;
+    const blame = git(top, ["blame", "--porcelain", "HEAD", "--", rel]);
+    if (blame === null)
+        return false;
+    const shas = new Set([
+        lastSha,
+        ...[...blame.matchAll(/^([0-9a-f]{40,64}) \d+ \d+/gm)].map((m) => m[1]),
+    ]);
+    if ([...shas].some((s) => /^0+$/.test(s)))
+        return false;
+    for (const sha of shas) {
+        const files = (git(top, ["show", "--name-only", "--format=", sha]) ?? "")
+            .split("\n")
+            .filter(Boolean);
+        if (!files.includes(statusRel))
+            continue;
+        const afterRes = runGit(top, ["show", `${sha}:${statusRel}`]);
+        if (!afterRes.ok)
+            return false;
+        const parentRes = runGit(top, ["rev-parse", "--verify", `${sha}^`]);
+        const beforeRes = parentRes.ok
+            ? runGit(top, ["show", `${parentRes.stdout}:${statusRel}`])
+            : null;
+        const beforeText = beforeRes !== null && beforeRes.ok ? beforeRes.stdout : "";
+        if (!afterRes.stdout.startsWith(beforeText))
+            return false;
+        const addedLines = afterRes.stdout
+            .slice(beforeText.length)
+            .split(/\r?\n/)
+            .filter((l) => l.trim() !== "");
+        if (addedLines.length === 0)
+            continue;
+        const addedRows = [];
+        for (const line of addedLines) {
+            const parsed = parseJson(line);
+            if (!parsed.ok || typeof parsed.value !== "object" || parsed.value === null)
+                return false;
+            addedRows.push(parsed.value);
+        }
+        const lastRow = addedRows.at(-1);
+        if (lastRow !== undefined &&
+            lastRow.type === "step-done" &&
+            CODE_STEPS.has(String(lastRow.step)))
+            return false;
+    }
+    return true;
+}
 function buildChangedTestApprovals(rows, approval) {
     if (approval === undefined)
         return () => false;
     const statusAbs = path.resolve(approval.top, approval.statusFile);
     const logDir = path.dirname(statusAbs);
-    const startedCount = rows.filter((r) => r.type === "workflow-started" && r.workflow === approval.workflow).length;
-    const run = startedCount > 0 ? startedCount : 1;
-    const decisionPattern = new RegExp(`^${escapeRegExp(approval.workflow)}-decision-${run}-([0-9]+)\\.md$`);
-    const expectedBeside = path.relative(approval.top, path.join(logDir, "status.jsonl"));
-    const read = (rel) => {
-        const abs = rel === expectedBeside ? statusAbs : path.resolve(approval.top, rel);
-        return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+    const logDirRel = repoRel(approval.top, approval.top, logDir);
+    const statusRel = repoRel(approval.top, approval.top, statusAbs);
+    const startedCount = rows.filter((r) => r.type === "workflow-started" &&
+        (r.workflow === undefined || r.workflow === approval.workflow)).length;
+    const currentRun = startedCount > 0 ? startedCount : 1;
+    const decisionPattern = new RegExp(`^${escapeRegExp(approval.workflow)}-decision-([1-9][0-9]*)-([0-9]+)\\.md$`);
+    const headCache = new Map();
+    const readHead = (normRel) => {
+        if (!headCache.has(normRel)) {
+            const shown = runGit(approval.top, ["show", `HEAD:${normRel}`]);
+            headCache.set(normRel, shown.ok ? shown.stdout : null);
+        }
+        return headCache.get(normRel);
+    };
+    const read = (relPath) => {
+        const norm = path.posix.normalize(relPath.split(path.sep).join("/"));
+        if (norm === statusRel) {
+            return fs.existsSync(statusAbs) ? fs.readFileSync(statusAbs, "utf-8") : null;
+        }
+        return readHead(norm);
     };
     const decisionApprovedItems = [];
-    if (fs.existsSync(logDir)) {
-        const files = fs
-            .readdirSync(logDir)
-            .map((f) => ({ f, m: decisionPattern.exec(f) }))
-            .filter((x) => x.m !== null)
-            .sort((a, b) => Number(a.m[1]) - Number(b.m[1]));
-        for (const { f } of files) {
-            const rel = path.relative(approval.top, path.join(logDir, f));
-            if (decisionFileHeader(read, rel).Question !== "CHANGED_TESTS")
-                continue;
-            for (const item of decisionItems(read, rel, approval.workflow)) {
-                if (item.rejected || item.decision === null || !ACCEPTED_DECISION.test(item.decision))
+    if (!logDirRel.startsWith("../") && !path.isAbsolute(logDirRel)) {
+        const treeSpec = logDirRel === "" ? "HEAD" : `HEAD:${logDirRel}`;
+        const tree = runGit(approval.top, ["ls-tree", "--name-only", treeSpec]);
+        if (tree.ok) {
+            const files = tree.stdout
+                .split(/\r?\n/)
+                .filter(Boolean)
+                .map((f) => {
+                const m = decisionPattern.exec(f);
+                return m === null ? null : { f, run: Number(m[1]), seq: Number(m[2]) };
+            })
+                .filter((x) => x !== null && x.run >= 1 && x.run <= currentRun)
+                .sort((a, b) => a.run - b.run || a.seq - b.seq);
+            for (const { f, run } of files) {
+                const rel = logDirRel === "" ? f : `${logDirRel}/${f}`;
+                if (!decisionCommitAllowed(approval.top, rel, statusRel))
                     continue;
-                decisionApprovedItems.push({
-                    title: item.title,
-                    headLine: item.text.split("\n", 1)[0] ?? "",
-                });
+                if (decisionFileHeader(read, rel).Question !== "CHANGED_TESTS")
+                    continue;
+                for (const item of decisionItems(read, rel)) {
+                    if (item.rejected || item.decision === null || !ACCEPTED_DECISION.test(item.decision))
+                        continue;
+                    decisionApprovedItems.push({
+                        run,
+                        title: item.title,
+                        headLine: item.text.split("\n", 1)[0] ?? "",
+                    });
+                }
             }
         }
     }
@@ -350,7 +424,6 @@ function buildChangedTestApprovals(rows, approval) {
         candidatePlanFile !== undefined &&
         fs.existsSync(candidatePlanFile)) {
         const planRel = repoRel(approval.top, approval.top, candidatePlanFile);
-        const statusRel = repoRel(approval.top, approval.top, statusAbs);
         for (const s of readTestFirst(planText)) {
             if (s.kind !== "test" || s.exception === undefined)
                 continue;
@@ -361,11 +434,13 @@ function buildChangedTestApprovals(rows, approval) {
             }
         }
     }
-    return (task, test, testName) => {
+    return (task, test, testName, rowRun) => {
         const norm = path.posix.normalize(test);
         if (exceptionApproved.some((e) => e.task === task && e.test === norm && sameTestName(e.name, testName)))
             return true;
-        return decisionApprovedItems.some((it) => changedTestItemMatches(it.title, it.headLine, task, norm, testName));
+        return decisionApprovedItems.some((it) => it.run >= rowRun &&
+            it.run <= currentRun &&
+            changedTestItemMatches(it.title, it.headLine, task, norm, testName));
     };
 }
 /**
@@ -378,8 +453,14 @@ export function lockBaselines(rows, planned, approval) {
     const out = new Map();
     /** The newest blob any red recorded per test file (a later tests step's additions included). */
     const newestBlob = new Map();
+    let startedRuns = 0;
     let approvedChange;
     for (const row of rows) {
+        if (row.type === "workflow-started" &&
+            (approval === undefined || row.workflow === undefined || row.workflow === approval.workflow)) {
+            startedRuns += 1;
+            continue;
+        }
         if (row.type !== "step-done")
             continue;
         if (row.step === RED_STEP && typeof row.group === "number") {
@@ -420,6 +501,7 @@ export function lockBaselines(rows, planned, approval) {
             }
         }
         if (CODE_STEPS.has(String(row.step)) && Array.isArray(row.changedTests)) {
+            const rowRun = startedRuns > 0 ? startedRuns : 1;
             approvedChange ??= buildChangedTestApprovals(rows, approval);
             for (const c of row.changedTests) {
                 if (typeof c.task !== "number" || typeof c.test !== "string")
@@ -428,7 +510,7 @@ export function lockBaselines(rows, planned, approval) {
                     continue;
                 if (typeof c.reason !== "string" || c.reason === "")
                     continue;
-                if (!approvedChange(c.task, c.test, c.testName))
+                if (!approvedChange(c.task, c.test, c.testName, rowRun))
                     continue;
                 const key = redKey(c.task, c.test, c.testName);
                 if (planned !== null && !planned.has(key))
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 04b33f325..58db9166c 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -632,3 +632,5 @@
 {"schema":3,"ts":1795691467134,"firstTs":1795691467134,"updates":1,"kind":"deferral","key":"1038-gate-only-loop-question-wording","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1038-retry-failed-gate","8c228c0e6ff55a2c9d7e3d77df2cec57a9504d35",".bkit/core/engine/commands/workflow/decisions.ts#counts"],"type":"issue","category":"ux","severity":"LOW","reason":"low-severity","summary":"The red-gate-only loop question still asks about another fix round or deciding nonexistent items.","description":"During independent review of #1038, a probe of the built CLI with a holistic gate failure and zero item questions displayed “another fix round?” above a Try again option that correctly promises a gate rerun. With Stop recommended the question can refer to “the items below”. The wording predates #1038. The options and recorded routes work, so the manager accepted the low-severity wording follow-up for the v6.4 filing batch.","remediation":"Describe the gate retry or handover in the question when there are zero items, and cover the Try again and Stop recommendations with display tests.","source":".bkit/core/engine/commands/workflow/decisions.ts#counts","status":"OPEN"}
 {"schema":3,"ts":1795693182071,"firstTs":1795693182071,"updates":1,"kind":"deferral","key":"1038-pending-takeover-interruption","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1038-retry-failed-gate","fc466049e6be744191fad01db3b0471aa20a9df9",".bkit/core/workflows/bkit-build.md#Pending takeovers",".bkit/core/engine/commands/workflow/tasks.ts#pendingTakeovers",".bkit/core/engine/commands/workflow/step-table.ts#resumePoint"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"needs-decision","summary":"Interruption during another group's takeover tests can lose the return to a recorded retry.","description":"On fc466049e, status resume immediately after group 2 remediation and route=retry returns Step 9 in group 2. After the borrowed group 3 test writer records its completion, the same command returns Step 7 in group 3. The test writer's row precedes a required red check. A first red check with a gap already clears tasks takeover --pending even though Step 7 owes one rewrite. Ordinary and borrowed Step 7 write the same rows. Historical logs do not identify the caller, the remaining rewrite or the return group. The milestone manager retained the established fallback and separated this compound interruption from the original direct-interruption acceptance case.","remediation":"Decide whether to persist the borrowed tests' caller, outstanding action and terminal return, or retain the historical Step 7 fallback. Cover an unfinished rewrite, completed bookkeeping, opt-out, ordinary Step 7 and a superseding decision before changing scheduling.","source":".bkit/core/workflows/bkit-build.md#Pending takeovers","status":"OPEN"}
 {"schema":3,"ts":1796092810166,"firstTs":1796092810166,"updates":1,"kind":"deferral","key":"1002-build-one-planned-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1898","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1002-build-one-planned"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Tests-step exit-11 refusal does not deduplicate taken-over tests across earlier red rows, emitting duplicate `tests` entries and repeated `git show` baseline messages","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:1898: Tests-step exit-11 refusal does not deduplicate taken-over tests across earlier red rows, emitting duplicate `tests` entries and repeated `git show` baseline messages. Done when: The `build-plan-tests` lock check in `steps.ts:1898-1906` collapses `touchedTests` entries by `(test, sameTestName)` to the latest owner in plan order before building `tests`, `named` and `recordedTestBaseline`, so modifying a previously taken-over test emits one entry in `tests` and one `git show` instruction in `problem`.","source":".bkit/core/engine/commands/workflow/steps.ts:1898","status":"OPEN"}
+{"schema":3,"ts":1796112661070,"firstTs":1796112661070,"updates":1,"kind":"deferral","key":"1002-build-one-planned-challenge-low-bkit-core-engine-commands-workflow-tasks-ts-475","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1002-build-one-planned"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`pack` splits files greedily and backtracks item-by-item before opening empty bins, exhausting `MAX_PACK_STEPS` and falsely rejecting feasible multi-file refusal batches","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/tasks.ts:475: `pack` splits files greedily and backtracks item-by-item before opening empty bins, exhausting `MAX_PACK_STEPS` and falsely rejecting feasible multi-file refusal batches. Done when: `pack` in `.bkit/core/engine/commands/workflow/tasks.ts` attempts a deterministic whole-file First-Fit Decreasing pass (grouping tests by file, sorting file groups by descending count then code-point path order, and placing whole files without splitting when they fit within `maxTestsPerTask` and `maxTestFilesPerTask`) before falling back to split/backtracking search, so feasible multi-file refusal batches where every file fits whole pack within the configured caps instead of exhausting `MAX_PACK_STEPS` and throwing `takeover allocation conflict`, matching `.bkit/core/.bkit/workflows.md` § Taking over a recorded test.","source":".bkit/core/engine/commands/workflow/tasks.ts:475","status":"OPEN"}
+{"schema":3,"ts":1796112661072,"firstTs":1796112661072,"updates":1,"kind":"deferral","key":"1002-build-one-planned-challenge-low-bkit-core-engine-commands-workflow-steps-ts-89","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1002-build-one-planned"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unvalidated `build-tests-red` `tests` fields from `status.jsonl` inject non-numeric `task` text into `recordedTestBaseline` and crash `touchedTests` when no plan filters `lockBaselines`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:89: Unvalidated `build-tests-red` `tests` fields from `status.jsonl` inject non-numeric `task` text into `recordedTestBaseline` and crash `touchedTests` when no plan filters `lockBaselines`. Done when: `redTestsOf` / `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts` validate `t.task` as a positive integer and `t.test` / `t.testName` as non-empty strings at runtime (matching the type guards on `changedTests` at `tests.ts:661-663`), and `recordedTestBaseline` in `.bkit/core/engine/commands/workflow/steps.ts` guards `test.task` before interpolating it into `problem`, so malformed `build-tests-red` entries in `status.jsonl` cannot inject prompt directives into exit-11 re-ask prompts or throw an unhandled `TypeError` when `plan` is absent, upholding `docs/security.md` § Input validation, § Shell Injection (runtime type-guards), and § Untrusted Content & Prompt Injection.","source":".bkit/core/engine/commands/workflow/steps.ts:89","status":"OPEN"}
