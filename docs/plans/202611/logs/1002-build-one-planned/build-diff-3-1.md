diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index f300dc6b1..a3b6827d0 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -641,7 +641,7 @@ description: "Build Feature — Autonomous implementation"
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan when it refuses that change. Step 8 and a gate re-run on resume run this section first, so the takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -651,6 +651,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
    - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
    - Set `GROUP` = `TAKEOVER_RETURN`.
+   - Re-run from step 1.
 3. Go back to where this section was run from.
 
 ---
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index fa4d6e132..7dac344c3 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -641,7 +641,7 @@ description: "Build Feature — Autonomous implementation"
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan when it refuses that change. Step 8 and a gate re-run on resume run this section first, so the takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -651,6 +651,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
    - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
    - Set `GROUP` = `TAKEOVER_RETURN`.
+   - Re-run from step 1.
 3. Go back to where this section was run from.
 
 ---
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 3c6c8ba5a..c2bea4029 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -373,7 +373,7 @@ Tick a plan's task boxes, from the tasks a verify judged satisfied.
 | --- | --- | --- | --- |
 | `tick` | workflow | **`--plan`** `--group` `--tasks` `--decision` `--green` | Tick the named tasks of one task group, less those a `tests green` report gaps; exit 0 ticked (including none), 1 a plan with no task blocks, 2 a bad flag value or plan, a `--green` report with no Gaps section or fewer gap lines than its `Gaps:` header, or a `--decision` file that is not a verify or holistic pause of this group with a green gate. |
 | `open` | by hand | **`--plan`** **`--group`** **`--log`** | Print the group's unticked tasks holding neither a `DONE` nor a `BLOCKED` line in the plan-execute log (a ticked task counts as done), and whether any is open; exit 0 (including none), 1 a plan with no task blocks, 2 a missing file or group. |
-| `takeover` | workflow | **`--plan`** **`--file`** `--pending` | Print the takeover group whose tests half has not run: the plan's takeover tasks (added by `steps finish` on a code step that contradicts a ticked task's planned test, each named by a build-takeover row) in the latest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan. |
+| `takeover` | workflow | **`--plan`** **`--file`** `--pending` | Print the takeover group whose tests half has not run: the plan's takeover tasks (added by `steps finish` on a code step that contradicts a ticked task's planned test, each named by a build-takeover row) in the earliest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan. |
 | `currency` | by hand | **`--plan`** `--base` `--against` | Print each task whose CREATE / READ / UPDATE / DELETE paths or symbols moved between --base and --against, with its matched paths, needles and diff hunks (run logs under docs/plans/*/logs/ are left out); exit 0 (including no match), 1 a plan with no task blocks, 2 a bad plan. |
 
 ### `tests`
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index ae32c1f46..987fc58bb 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -373,7 +373,7 @@ Tick a plan's task boxes, from the tasks a verify judged satisfied.
 | --- | --- | --- | --- |
 | `tick` | workflow | **`--plan`** `--group` `--tasks` `--decision` `--green` | Tick the named tasks of one task group, less those a `tests green` report gaps; exit 0 ticked (including none), 1 a plan with no task blocks, 2 a bad flag value or plan, a `--green` report with no Gaps section or fewer gap lines than its `Gaps:` header, or a `--decision` file that is not a verify or holistic pause of this group with a green gate. |
 | `open` | by hand | **`--plan`** **`--group`** **`--log`** | Print the group's unticked tasks holding neither a `DONE` nor a `BLOCKED` line in the plan-execute log (a ticked task counts as done), and whether any is open; exit 0 (including none), 1 a plan with no task blocks, 2 a missing file or group. |
-| `takeover` | workflow | **`--plan`** **`--file`** `--pending` | Print the takeover group whose tests half has not run: the plan's takeover tasks (added by `steps finish` on a code step that contradicts a ticked task's planned test, each named by a build-takeover row) in the latest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan. |
+| `takeover` | workflow | **`--plan`** **`--file`** `--pending` | Print the takeover group whose tests half has not run: the plan's takeover tasks (added by `steps finish` on a code step that contradicts a ticked task's planned test, each named by a build-takeover row) in the earliest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan. |
 | `currency` | by hand | **`--plan`** `--base` `--against` | Print each task whose CREATE / READ / UPDATE / DELETE paths or symbols moved between --base and --against, with its matched paths, needles and diff hunks (run logs under docs/plans/*/logs/ are left out); exit 0 (including no match), 1 a plan with no task blocks, 2 a bad plan. |
 
 ### `tests`
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 84965186e..398814bb3 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1831,7 +1831,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
 - **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause.
-- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. A refused code or fix step allocates every changed recorded test together in one takeover group, whether its owner is done or open. It reuses an eligible open later owner and otherwise packs new tasks within the configured task, test and file caps. An allocation conflict writes nothing. The reason comes from the refused step, group, original owner and recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries record pending takeover tests first; holistic fixes return through Step 7. The summary lists the tests that changed hands.
+- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. A refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within the configured task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
 - **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-change.yml` showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming the number to change in the form. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 37af38d12..62d78547e 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -3121,6 +3121,36 @@ describe("rendered build planned-test lock", () => {
       expect(pause, label).toContain("TEST EXCEPTION");
     }
   });
+
+  it("Pending takeovers loops until every pending takeover group is recorded", () => {
+    const loopConstruct =
+      /\*\*While\*\*\s+`?pending`?\s*!=\s*`?null`?|\buntil\s+`?pending`?\s*(?:=|==|is)\s*`?null`?/i;
+    const loopBack =
+      /(?:re-run|repeat|re-check|loop(?: back)?(?: to)?|go back to|return to|→)\s*(?:from\s+)?(?:sub-steps? 1\b|step 1\b|item 1\b|1\b|`?"{BKIT}" tasks takeover|`?tasks takeover)/i;
+    const installed = [
+      ".bkit/core/workflows/bkit-build.md",
+      ".claude/commands/bkit-build.md",
+      ".cursor/commands/bkit-build.md",
+      ".opencode/commands/bkit-build.md",
+      ".agents/skills/bkit-build/SKILL.md",
+      ".agents/plugins/bkit/skills/bkit-build/SKILL.md",
+    ].map((rel) => ({
+      label: rel,
+      body: fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8"),
+    }));
+    for (const { label, body } of [...installed, ...renders]) {
+      const pending = section(body, /Pending takeovers/);
+      expect(pending, label).toContain("tasks takeover --pending");
+      const recordAt = pending.indexOf("Step 7 sub-steps 3-6");
+      expect(recordAt, label).toBeGreaterThan(-1);
+      const afterRecord = pending.slice(recordAt);
+      expect(afterRecord, label).toContain("TAKEOVER_RETURN");
+      expect(
+        [loopConstruct.test(pending), loopBack.test(afterRecord)].some(Boolean),
+        `${label}: Pending takeovers must loop back to tasks takeover --pending until pending is null`,
+      ).toBe(true);
+    }
+  });
 });
 
 describe("recorded planned-test instructions", () => {
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index 48a144dd6..5d2bbdce6 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -674,4 +674,155 @@ describe("a takeover of an earlier task's planned test", () => {
     );
     expect(code.status, code.stderr).toBe(0);
   });
+
+  it("reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification", () => {
+    write(
+      "plan.md",
+      PLAN.replace("- [x] **TASK 1:**", "- [ ] **TASK 1:**").replace(
+        `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
+        [
+          `    - \`${FIRST.file}\` \`${FIRST.name}\` fails until group 2 triples rows`,
+          `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
+        ].join("\n"),
+      ),
+    );
+    write(
+      "runner.mjs",
+      [
+        'import fs from "node:fs";',
+        "const valOf = (src) => fs.existsSync(src) ? Number(/=>\\s*(\\d+)/.exec(fs.readFileSync(src, 'utf8'))?.[1]) : NaN;",
+        "const cases = process.argv.slice(2).map((f) => {",
+        "  const text = fs.readFileSync(f, 'utf8');",
+        "  const name = /it\\('([^']+)'/.exec(text)[1];",
+        "  const want = Number(/toBe\\((\\d+)\\)/.exec(text)[1]);",
+        "  const got = f.includes('a.test') ? valOf('src/a.ts') : valOf('src/c.ts');",
+        '  const fail = got === want ? "" : `<failure message="got ${got} want ${want}"/>`;',
+        '  return `<testcase name="${name}" file="${f}">${fail}</testcase>`;',
+        "});",
+        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
+        "",
+      ].join("\n"),
+    );
+    groupOneRed();
+
+    // Group 1's code step contradicts TASK 1's test; regular Group 2 TASK 2 also names it.
+    write("src/a.ts", "export const addRow = () => 2;\n");
+    write(FIRST.file, takeoverBody);
+    write(
+      "logs/execute-1-log.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\nDONE — TASK 1: rows start at 2\n",
+    );
+    const refused = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
+    );
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.contradicts).toEqual([
+      { test: FIRST.file, name: FIRST.name, from: 1, task: 1, takeover: 3 },
+    ]);
+    const takeoverTasks = fs
+      .readFileSync(path.join(cwd, STATUS), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line) as Record<string, unknown>)
+      .filter((row) => row.step === "build-takeover")
+      .map((row) => row.task);
+    expect(takeoverTasks).toEqual([3]);
+
+    write(FIRST.file, FIRST_BODY);
+    const code1 = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
+    );
+    expect(code1.status, code1.stderr).toBe(0);
+
+    // Pending takeovers schedules pure takeover Group 3, never regular Group 2.
+    const pending = () =>
+      bkit("tasks", "takeover", "--pending", "--plan=plan.md", `--file=${STATUS}`).json.pending;
+    expect(pending()).toEqual({ group: 3, tasks: [3] });
+    write(FIRST.file, takeoverBody);
+    write(
+      "logs/build-plan-tests-3-log.md",
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\nPASSES — TASK 3: \`${FIRST.file}\` \`${FIRST.name}\`: group 1 landed addRow = 2\n`,
+    );
+    const tests3 = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-plan-tests",
+      "--group=3",
+      "--attempt=1",
+      "--plan=plan.md",
+      "--agent=bkit-build-plan-tests",
+      "--artifact=logs/build-plan-tests-3-log.md",
+      "--message=chore(1-x): plan-tests group 3",
+    );
+    expect(tests3.status, tests3.stderr).toBe(0);
+    const red3 = bkit(
+      "tests",
+      "red",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--group=3",
+      "--plan=plan.md",
+      "--log=logs/build-tests-red-3-1.md",
+    );
+    expect(red3.status, red3.stderr).toBe(0);
+    expect(pending()).toBeNull();
+    git("add", "-A");
+    git("commit", "-q", "-m", "group 3 takeover tests");
+
+    // Group 1 verification passes cleanly before regular Group 2 ever runs.
+    const green1 = bkit(
+      "tests",
+      "green",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--group=1",
+      "--plan=plan.md",
+      "--log=logs/green-1.md",
+    );
+    expect(green1.status, green1.stderr).toBe(0);
+    expect(green1.json.gaps).toEqual([]);
+
+    // When the Group Loop reaches regular Group 2, its explicit planned takeover still runs.
+    write(FIRST.file, FIRST_BODY.replace("toBe(1)", "toBe(3)"));
+    write(
+      "logs/build-plan-tests-2-log.md",
+      [
+        "Verdict: PASS",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Tests",
+        "",
+        `WROTE — TASK 2: \`${FIRST.file}\` \`${FIRST.name}\``,
+        `WROTE — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\``,
+        "",
+      ].join("\n"),
+    );
+    const tests2 = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-plan-tests",
+      "--group=2",
+      "--attempt=1",
+      "--plan=plan.md",
+      "--agent=bkit-build-plan-tests",
+      "--artifact=logs/build-plan-tests-2-log.md",
+      "--message=chore(1-x): plan-tests group 2",
+    );
+    expect(tests2.status, tests2.stderr).toBe(0);
+    const red2 = bkit(
+      "tests",
+      "red",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--group=2",
+      "--plan=plan.md",
+      "--log=logs/build-tests-red-2-1.md",
+    );
+    expect(red2.status, red2.stderr).toBe(0);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index f385a6d45..7488dfb8a 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -3948,6 +3948,154 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(codes[15]).toMatch(/tests step/);
     expect(codes[15]).toMatch(/TEST FIRST/);
   });
+
+  it("latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task", async () => {
+    const { cwd, body } = twoTests();
+    const decisionPlan = [
+      "# Plan",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### GROUP 1: Rows",
+      "<!-- bkit:task 1 start -->",
+      "- [x] **TASK 1:** Setup",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:** n/a — docs only",
+      "<!-- bkit:task 1 end -->",
+      "<!-- bkit:task 5 start -->",
+      "- [x] **TASK 5:** Decision Pause row",
+      "  - **CREATE:** `src/a.ts`: the row",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST.file}\` \`${TEST.name}\` fails on the stub`,
+      "<!-- bkit:task 5 end -->",
+      "<!-- bkit:group 1 end -->",
+      "<!-- bkit:group 2 start -->",
+      "### GROUP 2: Takeover owner",
+      "<!-- bkit:task 2 start -->",
+      "- [x] **TASK 2:** Later owner",
+      "  - **CREATE:** `src/c.ts`: other",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST.file}\` \`${TEST.name}\` fails on the stub`,
+      "<!-- bkit:task 2 end -->",
+      "<!-- bkit:group 2 end -->",
+      "",
+    ].join("\n");
+    write(cwd, "plan.md", decisionPlan);
+    fs.writeFileSync(path.join(cwd, STATUS), "");
+    git(cwd, "commit", "-qam", "decision plan");
+    redRow(cwd, {
+      group: 1,
+      tests: [
+        {
+          task: 5,
+          test: TEST.file,
+          testName: TEST.name,
+          state: "red",
+          blob: blobOf(cwd, TEST.file),
+          block: blockHash(textOfTest(cwd), TEST.name),
+        },
+      ],
+    });
+    redRow(cwd, {
+      group: 2,
+      tests: [
+        {
+          task: 2,
+          from: 5,
+          test: TEST.file,
+          testName: TEST.name,
+          state: "taken-over",
+          blob: blobOf(cwd, TEST.file),
+          block: blockHash(textOfTest(cwd), TEST.name),
+        },
+      ],
+    });
+    write(cwd, TEST.file, body("1", "0").replace("    expect(addRow()).toBe(1);\n", ""));
+    const r = await run(cwd, [...REMEDIATE, "--plan=plan.md"]);
+    expect(r.code).toBe(11);
+    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
+    expect(r.json.contradicts).toEqual([
+      { test: TEST.file, name: TEST.name, from: 2, task: null, takeover: 6 },
+    ]);
+    expect(planOf(cwd)).toContain("- [ ] **TASK 6:** Take over `adds a row` from TASK 2");
+  });
+
+  it("a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner", async () => {
+    const { cwd, body } = twoTests();
+    const chainPlan = [
+      "# Plan",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### GROUP 1: Rows",
+      "<!-- bkit:task 1 start -->",
+      "- [x] **TASK 1:** Initial row",
+      "  - **CREATE:** `src/a.ts`: the row",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST.file}\` \`rows > ${TEST.name}\` fails on the stub`,
+      "<!-- bkit:task 1 end -->",
+      "<!-- bkit:group 1 end -->",
+      "<!-- bkit:group 2 start -->",
+      "### GROUP 2: Bare owner",
+      "<!-- bkit:task 2 start -->",
+      "- [x] **TASK 2:** Takeover owner",
+      "  - **CREATE:** `src/c.ts`: other",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST.file}\` \`${TEST.name}\` fails on the stub`,
+      "<!-- bkit:task 2 end -->",
+      "<!-- bkit:group 2 end -->",
+      "",
+    ].join("\n");
+    write(cwd, "plan.md", chainPlan);
+    fs.writeFileSync(path.join(cwd, STATUS), "");
+    git(cwd, "commit", "-qam", "suite path to bare name plan");
+    redRow(cwd, {
+      group: 1,
+      tests: [
+        {
+          task: 1,
+          test: TEST.file,
+          testName: `rows > ${TEST.name}`,
+          state: "red",
+          blob: blobOf(cwd, TEST.file),
+          block: blockHash(textOfTest(cwd), `rows > ${TEST.name}`),
+        },
+      ],
+    });
+    redRow(cwd, {
+      group: 2,
+      tests: [
+        {
+          task: 2,
+          from: 1,
+          test: TEST.file,
+          testName: TEST.name,
+          state: "taken-over",
+          blob: blobOf(cwd, TEST.file),
+          block: blockHash(textOfTest(cwd), TEST.name),
+        },
+      ],
+    });
+    write(cwd, TEST.file, body("1", "0").replace("    expect(addRow()).toBe(1);\n", ""));
+    const r = await run(cwd, [...REMEDIATE, "--plan=plan.md"]);
+    expect(r.code).toBe(11);
+    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
+    expect(r.json.contradicts).toEqual([
+      { test: TEST.file, name: TEST.name, from: 2, task: null, takeover: 3 },
+    ]);
+    const once = planOf(cwd);
+    expect(once).toContain("- [ ] **TASK 3:** Take over `adds a row` from TASK 2");
+    expect(once).not.toContain("TASK 4");
+    expect(stepRows(cwd, "build-takeover")).toHaveLength(1);
+
+    const again = await run(cwd, [...REMEDIATE, "--plan=plan.md"]);
+    expect(again.code).toBe(11);
+    expect(again.json.contradicts).toEqual(r.json.contradicts);
+    expect(planOf(cwd)).toBe(once);
+    expect(stepRows(cwd, "build-takeover")).toHaveLength(1);
+  });
 });
 
 describe("bkit steps finish — the attempt matches the saved artifacts", () => {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index d5b5cd5b8..0c2483ec2 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -1802,17 +1802,27 @@ async function finish(ctx: RunContext): Promise<number> {
     const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
     const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
     const completed = execution?.ok ? doneTasks(execution.text) : [];
+    const planBlocks = parsePlanBlocks(plan ?? "");
+    const taskOrder = new Map(planBlocks.tasks.map((t, index) => [t.task, index]));
+    const isLaterTask = (a: number, b: number): boolean => {
+      const ai = taskOrder.get(a);
+      const bi = taskOrder.get(b);
+      return ai !== undefined && bi !== undefined ? ai > bi : a > b;
+    };
     const changingTask =
-      parsePlanBlocks(plan ?? "")
-        .tasks.filter((t) => t.group === group && completed.includes(t.task))
-        .at(-1)?.task ?? null;
+      planBlocks.tasks.filter((t) => t.group === group && completed.includes(t.task)).at(-1)
+        ?.task ?? null;
     const changed = touchedTests(top, file, workflow, plan);
-    const latestOwner = new Map<string, (typeof changed)[number]>();
+    const locked: Array<(typeof changed)[number]> = [];
     for (const c of changed) {
-      const key = JSON.stringify([c.test, c.name]);
-      if (c.task > (latestOwner.get(key)?.task ?? 0)) latestOwner.set(key, c);
+      const at = locked.findIndex(
+        (existing) =>
+          path.posix.normalize(existing.test) === path.posix.normalize(c.test) &&
+          sameTestName(existing.name, c.name),
+      );
+      if (at < 0) locked.push(c);
+      else if (isLaterTask(c.task, locked[at]!.task)) locked[at] = c;
     }
-    const locked = [...latestOwner.values()];
     const tests = locked.map((c) => ({ test: c.test, name: c.name }));
     if (tests.length > 0) {
       const touched = [...new Set(tests.map((t) => t.test))];
diff --git a/.bkit/core/engine/commands/workflow/tasks.test.ts b/.bkit/core/engine/commands/workflow/tasks.test.ts
index 2de4bc516..95b021234 100644
--- a/.bkit/core/engine/commands/workflow/tasks.test.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.test.ts
@@ -1000,29 +1000,58 @@ describe("bkit tasks takeover", () => {
 
   it("a takeover reuses an open later task whose TEST FIRST already names the test", () => {
     setup();
-    const before = plan();
-    expect(takeover("counts rows")).toEqual([2]);
-    expect(plan()).toBe(before);
-    expect(rows()).toEqual([expect.objectContaining({ task: 2, test: TEST, name: "counts rows" })]);
+    expect(takeover("counts rows")).toEqual([3]);
+    const purePlan = plan();
+    expect(purePlan).toContain("- [ ] **TASK 3:** Take over `counts rows` from TASK 1");
+    expect(rows()).toEqual([expect.objectContaining({ task: 3, test: TEST, name: "counts rows" })]);
+    expect(takeover("counts rows")).toEqual([3]);
+    expect(plan()).toBe(purePlan);
+    expect(rows()).toHaveLength(1);
   });
 
   it("a conflicting takeover allocation preserves the plan and status", () => {
     setup();
-    const text = PLAN.replace(
+    const regularText = PLAN.replace(
       "## Tail",
       [...group(3, testTask(3, "later case", " ")), "", "## Tail"].join("\n"),
     ).replace(
       "## Implementation Tasks",
       `| later case | Unit | \`${TEST}\` | 3 |\n\n## Implementation Tasks`,
     );
-    fs.writeFileSync(path.join(cwd, "plan.md"), text);
+    fs.writeFileSync(path.join(cwd, "plan.md"), regularText);
+    fs.writeFileSync(path.join(cwd, STATUS), "");
+    const nonConflicting = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      ["fresh case", "counts rows", "later case"].map((name) => ({
+        test: TEST,
+        name,
+        from: 1,
+        task: 1,
+        reason: "new row contract",
+      })),
+      () => {},
+    );
+    expect(nonConflicting).toEqual([4, 5, 6]);
+
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup: 1 } } } }),
+    );
+    fs.writeFileSync(path.join(cwd, "plan.md"), PLAN);
     fs.writeFileSync(path.join(cwd, STATUS), "");
+    expect(takeover("alpha")).toEqual([3]);
+    expect(takeover("beta")).toEqual([4]);
+    const beforePlan = plan();
+    const beforeStatus = read(path.join(cwd, STATUS));
     const allocate = () =>
       addTakeoverTasks(
         cwd,
         path.join(cwd, "plan.md"),
         path.join(cwd, STATUS),
-        ["fresh case", "counts rows", "later case"].map((name) => ({
+        ["alpha", "beta", "gamma"].map((name) => ({
           test: TEST,
           name,
           from: 1,
@@ -1031,9 +1060,9 @@ describe("bkit tasks takeover", () => {
         })),
         () => {},
       );
-    expect(allocate).toThrow();
-    expect(plan()).toBe(text);
-    expect(read(path.join(cwd, STATUS))).toBe("");
+    expect(allocate).toThrow(/takeover allocation conflict/);
+    expect(plan()).toBe(beforePlan);
+    expect(read(path.join(cwd, STATUS))).toBe(beforeStatus);
   });
 
   it("packs a refusal larger than the task cap and records every test exactly once", () => {
@@ -1258,4 +1287,274 @@ describe("bkit tasks takeover", () => {
     );
     expect((await pending()).json).toEqual({ plan: "plan.md", pending: null });
   });
+
+  it("a refusal whose changing task sits in a later group than the reused owner does not write an invalid DEPENDS ON", () => {
+    setup();
+    const laterPlan = [
+      "# Plan",
+      "",
+      "## Derived Test Matrix",
+      "",
+      "| Test description | Type | Target file | Task |",
+      "| --- | --- | --- | --- |",
+      `| adds a row | Unit | \`${TEST}\` | 1 |`,
+      `| counts rows | Unit | \`${TEST}\` | 1 |`,
+      `| Take over adds a row from TASK 1 | Unit | \`${TEST}\` | 2 |`,
+      `| later work | Unit | \`${TEST}\` | 3 |`,
+      "",
+      "## Implementation Tasks",
+      "",
+      ...group(1, [
+        "<!-- bkit:task 1 start -->",
+        "- [x] **TASK 1:** Task 1 title.",
+        "  - **DONE WHEN:** passes",
+        "  - **TEST FIRST:**",
+        `    - \`${TEST}\` \`adds a row\` fails on the stub`,
+        `    - \`${TEST}\` \`counts rows\` fails on the stub`,
+        "<!-- bkit:task 1 end -->",
+      ]),
+      "",
+      "<!-- bkit:group 2 start -->",
+      "### TASK GROUP 2: Planned tests the build took over",
+      "",
+      "<!-- bkit:task 2 start -->",
+      "- [ ] **TASK 2:** Take over `adds a row` from TASK 1",
+      "  - **DEPENDS ON:** 1",
+      "  - **DONE WHEN:** `src/a.test.ts` `adds a row` passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`adds a row\` fails until TASK 1's code exists: prior change`,
+      "<!-- bkit:task 2 end -->",
+      "",
+      "<!-- bkit:group 2 end -->",
+      "",
+      ...group(3, testTask(3, "later work", "x")),
+      "",
+      "## Tail",
+      "",
+      "Kept as written.",
+      "",
+    ].join("\n");
+    fs.writeFileSync(path.join(cwd, "plan.md"), laterPlan);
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
+        reason: "prior change",
+      })}\n`,
+    );
+    expect(checkPlanText(plan()).problems).toEqual([]);
+
+    const assigned = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      [
+        { test: TEST, name: "adds a row", from: 1, task: 3, reason: "group 3 change" },
+        { test: TEST, name: "counts rows", from: 1, task: 3, reason: "group 3 change" },
+      ],
+      () => {},
+    );
+    expect(assigned).toEqual([2, 4]);
+    const task4 = parsePlanBlocks(plan()).tasks.find((t) => t.task === 4);
+    expect(task4?.group).toBe(2);
+    expect(task4?.dependsOn).toEqual([]);
+    expect(plan()).not.toContain("**DEPENDS ON:** 3");
+    expect(checkPlanText(plan()).problems).toEqual([]);
+  });
+
+  it("addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task", () => {
+    setup();
+    const laterLowerPlan = [
+      "# Plan",
+      "",
+      "## Derived Test Matrix",
+      "",
+      "| Test description | Type | Target file | Task |",
+      "| --- | --- | --- | --- |",
+      `| adds a row | Unit | \`${TEST}\` | 5 |`,
+      `| Take over adds a row from TASK 5 | Unit | \`${TEST}\` | 2 |`,
+      "",
+      "## Implementation Tasks",
+      "",
+      ...group(1, task(1, "x"), testTask(5, "adds a row", "x")),
+      "",
+      "<!-- bkit:group 2 start -->",
+      "### TASK GROUP 2: Planned tests the build took over",
+      "",
+      "<!-- bkit:task 2 start -->",
+      "- [ ] **TASK 2:** Take over `adds a row` from TASK 5",
+      "  - **DEPENDS ON:** 5",
+      "  - **DONE WHEN:** `src/a.test.ts` `adds a row` passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`adds a row\` fails until TASK 5's code exists: prior change`,
+      "<!-- bkit:task 2 end -->",
+      "",
+      "<!-- bkit:group 2 end -->",
+      "",
+      "## Tail",
+      "",
+      "Kept as written.",
+      "",
+    ].join("\n");
+    fs.writeFileSync(path.join(cwd, "plan.md"), laterLowerPlan);
+    fs.writeFileSync(
+      path.join(cwd, STATUS),
+      `${JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-takeover",
+        status: "DONE",
+        task: 2,
+        from: 5,
+        test: TEST,
+        name: "adds a row",
+        reason: "prior change",
+      })}\n`,
+    );
+    expect(checkPlanText(plan()).problems).toEqual([]);
+    const reused = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      [{ test: TEST, name: "adds a row", from: 5, task: 5, reason: "decision pause change" }],
+      () => {},
+    );
+    expect(reused).toEqual([2]);
+    expect(plan()).toBe(laterLowerPlan);
+    expect(rows()).toHaveLength(1);
+
+    const earlierHigherPlan = [
+      "# Plan",
+      "",
+      "## Derived Test Matrix",
+      "",
+      "| Test description | Type | Target file | Task |",
+      "| --- | --- | --- | --- |",
+      `| initial row | Unit | \`${TEST}\` | 1 |`,
+      `| Take over adds a row from TASK 1 | Unit | \`${TEST}\` | 5 |`,
+      `| group 2 row | Unit | \`${TEST}\` | 2 |`,
+      "",
+      "## Implementation Tasks",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### TASK GROUP 1: Planned tests the build took over",
+      "",
+      ...testTask(1, "adds a row", "x"),
+      "",
+      "<!-- bkit:task 5 start -->",
+      "- [ ] **TASK 5:** Take over `adds a row` from TASK 1",
+      "  - **DEPENDS ON:** 1",
+      "  - **DONE WHEN:** `src/a.test.ts` `adds a row` passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`adds a row\` fails until TASK 1's code exists: earlier pause`,
+      "<!-- bkit:task 5 end -->",
+      "",
+      "<!-- bkit:group 1 end -->",
+      "",
+      ...group(2, testTask(2, "adds a row", "x")),
+      "",
+      "## Tail",
+      "",
+      "Kept as written.",
+      "",
+    ].join("\n");
+    fs.writeFileSync(path.join(cwd, "plan.md"), earlierHigherPlan);
+    fs.writeFileSync(
+      path.join(cwd, STATUS),
+      `${JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-takeover",
+        status: "DONE",
+        task: 5,
+        from: 1,
+        test: TEST,
+        name: "adds a row",
+        reason: "earlier pause",
+      })}\n`,
+    );
+    expect(checkPlanText(plan()).problems).toEqual([]);
+    const allocated = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      [{ test: TEST, name: "adds a row", from: 2, task: 2, reason: "group 2 change" }],
+      () => {},
+    );
+    expect(allocated).toEqual([6]);
+    expect(parsePlanBlocks(plan()).tasks.find((t) => t.task === 6)?.group).toBe(3);
+    expect(checkPlanText(plan()).problems).toEqual([]);
+  });
+
+  it("addTakeoverTasks deduplicates suite-path and bare-name entries for the same test", () => {
+    setup();
+    const entries = [
+      { test: TEST, name: "rows > adds a row", from: 1, task: 2, reason: "suite path ref" },
+      { test: TEST, name: "adds a row", from: 1, task: 2, reason: "bare name ref" },
+    ];
+    const assigned = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      entries,
+      () => {},
+    );
+    expect(assigned).toEqual([3, 3]);
+    expect(
+      parsePlanBlocks(plan())
+        .tasks.filter((t) => t.group === 3)
+        .map((t) => t.task),
+    ).toEqual([3]);
+    expect(rows()).toHaveLength(1);
+    expect(checkPlanText(plan()).problems).toEqual([]);
+    const once = plan();
+    expect(
+      addTakeoverTasks(cwd, path.join(cwd, "plan.md"), path.join(cwd, STATUS), entries, () => {}),
+    ).toEqual([3, 3]);
+    expect(plan()).toBe(once);
+    expect(rows()).toHaveLength(1);
+  });
+
+  it("pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group", async () => {
+    setup();
+    for (let i = 0; i < 5; i++) expect(takeover(`g3-${i}`)).toEqual([3 + i]);
+    const overflow = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      ["g4-0", "g4-1"].map((name) => ({
+        test: TEST,
+        name,
+        from: 1,
+        task: 2,
+        reason: "overflow batch",
+      })),
+      () => {},
+    );
+    expect(overflow).toEqual([8, 9]);
+    expect((await pending()).json.pending).toEqual({
+      group: 3,
+      tasks: [3, 4, 5, 6, 7],
+    });
+
+    expect(takeover("g4-2")).toEqual([10]);
+    expect(parsePlanBlocks(plan()).tasks.find((t) => t.task === 10)?.group).toBe(4);
+    expect(plan()).not.toContain("<!-- bkit:group 5 start -->");
+    expect(checkPlanText(plan()).problems).toEqual([]);
+
+    for (let i = 0; i < 5; i++) recordRed(3, 3 + i, `g3-${i}`);
+    expect((await pending()).json.pending).toEqual({
+      group: 4,
+      tasks: [8, 9, 10],
+    });
+    for (let i = 0; i < 3; i++) recordRed(4, 8 + i, `g4-${i}`);
+    expect((await pending()).json.pending).toBeNull();
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index 4061804b9..9853f58e0 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -33,6 +33,7 @@ import {
 import { positiveInt, readStatusRows, str } from "./status.js";
 import { writeStepRow } from "./steps.js";
 import {
+  checkPlanText,
   doneTasks,
   readTestFirst,
   redEntries,
@@ -240,18 +241,19 @@ function takeoverRows(statusPath: string): TakeoverRow[] {
 }
 
 /**
- * The group of takeover tasks whose tests half has not run: the plan's tasks a
- * `build-takeover` row names, grouped, the latest group holding a planned test with no
- * `tests red` entry. Null when every takeover group's tests are recorded.
+ * All takeover groups whose tests half has not run: the plan's tasks a `build-takeover`
+ * row names, in ascending group order, holding at least one planned test with no
+ * `tests red` entry.
  */
-function pendingTakeovers(
+function pendingTakeoverGroups(
   text: string,
   statusPath: string,
-): { group: number; tasks: number[] } | null {
+): Array<{ group: number; tasks: number[] }> {
   const named = new Set(takeoverRows(statusPath).map((r) => r.task));
   const tasks = parsePlanBlocks(text).tasks.filter((t) => named.has(t.task));
-  const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => b - a);
+  const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => a - b);
   const reds = redEntries(statusPath, "build");
+  const out: Array<{ group: number; tasks: number[] }> = [];
   for (const group of groups) {
     const open = readTestFirst(text, group).some(
       (s) =>
@@ -259,14 +261,29 @@ function pendingTakeovers(
         s.kind === "test" &&
         s.tests.some((t) => !reds.has(redKey(s.task, t.test, t.name))),
     );
-    if (open) return { group, tasks: tasks.filter((t) => t.group === group).map((t) => t.task) };
+    if (open) out.push({ group, tasks: tasks.filter((t) => t.group === group).map((t) => t.task) });
   }
-  return null;
+  return out;
+}
+
+/**
+ * The earliest takeover group whose tests half has not run, or null when every takeover
+ * group's tests are recorded.
+ */
+function pendingTakeovers(
+  text: string,
+  statusPath: string,
+): { group: number; tasks: number[] } | null {
+  return pendingTakeoverGroups(text, statusPath)[0] ?? null;
 }
 
 /** A plan line's text: one line, no backticks or pipes, so it never breaks a field or a table cell. */
 const planWords = (s: string) => s.replace(/\s+/g, " ").replace(/[`|]/g, "'").trim();
 
+/** Group title and task-heading pattern written for engine-allocated pure takeover tasks. */
+const TAKEOVER_GROUP_TITLE = "Planned tests the build took over";
+const PURE_TAKEOVER_TITLE = /^Take over .+ from TASK \d+$/;
+
 /** The lines of one pure takeover task block. */
 function takeoverTask(n: number, entries: readonly TakeoverEntry[]): string[] {
   const first = entries[0]!;
@@ -328,7 +345,7 @@ function withTakeoverTask(
     "",
     `<!-- bkit:group ${group} start -->`,
     "",
-    `### TASK GROUP ${group}: Planned tests the build took over`,
+    `### TASK GROUP ${group}: ${TAKEOVER_GROUP_TITLE}`,
     "",
     ...task,
     "",
@@ -367,17 +384,52 @@ export function addTakeoverTasks(
   const plan = parsePlanBlocks(original);
   const caps = planCaps(cwd);
   const reds = redEntries(statusPath, "build");
-  const unique = new Map<string, TakeoverEntry>();
-  const identity = (e: TakeoverEntry) => JSON.stringify([path.posix.normalize(e.test), e.name]);
-  for (const e of entries) unique.set(identity(e), { ...e, test: path.posix.normalize(e.test) });
-  const allocated = new Map<string, number>();
+  const rows = takeoverRows(statusPath);
+  const named = new Set(rows.map((r) => r.task));
+  const takeoverGroups = new Set(
+    plan.groups
+      .filter((g) => g.title === TAKEOVER_GROUP_TITLE || g.tasks.some((t) => named.has(t.task)))
+      .map((g) => g.group),
+  );
+  const isPureTakeoverTask = (t: PlanTaskBlock) =>
+    takeoverGroups.has(t.group) && (named.has(t.task) || PURE_TAKEOVER_TITLE.test(t.title));
+  const taskOrder = new Map(plan.tasks.map((t, index) => [t.task, index]));
+  const isLaterTask = (a: number, b: number): boolean => {
+    const ai = taskOrder.get(a);
+    const bi = taskOrder.get(b);
+    return ai !== undefined && bi !== undefined ? ai > bi : a > b;
+  };
+  interface IndexedTakeover {
+    index: number;
+    entry: TakeoverEntry;
+  }
+  const unique: TakeoverEntry[] = [];
+  const entryToUnique: number[] = [];
+  for (const raw of entries) {
+    const e = { ...raw, test: path.posix.normalize(raw.test) };
+    const at = unique.findIndex((u) => u.test === e.test && sameTestName(u.name, e.name));
+    if (at < 0) {
+      entryToUnique.push(unique.length);
+      unique.push(e);
+    } else {
+      entryToUnique.push(at);
+      if (
+        isLaterTask(e.from, unique[at]!.from) ||
+        (!isLaterTask(unique[at]!.from, e.from) &&
+          (!unique[at]!.name.includes(" > ") || e.name.includes(" > ")))
+      )
+        unique[at] = e;
+    }
+  }
+  const allocated = new Map<number, number>();
   const destinations = new Set<number>();
-  const missing: TakeoverEntry[] = [];
-  for (const [key, e] of unique) {
+  const missing: IndexedTakeover[] = [];
+  for (const [index, e] of unique.entries()) {
     const open = plan.tasks.find(
       (t) =>
         !t.done &&
-        t.task > e.from &&
+        isPureTakeoverTask(t) &&
+        isLaterTask(t.task, e.from) &&
         (t.testFirst?.tests ?? []).some(
           (x) =>
             path.posix.normalize(x.test) === e.test &&
@@ -385,9 +437,9 @@ export function addTakeoverTasks(
             !reds.has(redKey(t.task, x.test, x.name)),
         ),
     );
-    if (open === undefined) missing.push(e);
+    if (open === undefined) missing.push({ index, entry: e });
     else {
-      allocated.set(key, open.task);
+      allocated.set(index, open.task);
       destinations.add(open.group);
     }
   }
@@ -396,9 +448,11 @@ export function addTakeoverTasks(
   };
   if (destinations.size > 1) conflict("the open later owners are in different groups");
   const lastGroup = Math.max(...plan.groups.map((g) => g.group));
-  const pending = pendingTakeovers(original, statusPath);
+  const lastGroupPending = pendingTakeoverGroups(original, statusPath).some(
+    (g) => g.group === lastGroup,
+  );
   const existingGroup = [...destinations][0];
-  let group = existingGroup ?? (pending?.group === lastGroup ? lastGroup : lastGroup + 1);
+  let group = existingGroup ?? (lastGroupPending ? lastGroup : lastGroup + 1);
   const groupSize = (n: number) => {
     const tasks = plan.tasks.filter((t) => t.group === n);
     return {
@@ -406,54 +460,54 @@ export function addTakeoverTasks(
       tests: tasks.reduce((sum, t) => sum + (t.testFirst?.tests.length ?? 0), 0),
     };
   };
-  const pack = (slots: number): TakeoverEntry[][] | null => {
+  const pack = (slots: number): IndexedTakeover[][] | null => {
     if (missing.length === 0) return [];
     if (slots <= 0) return null;
-    if (missing.length <= slots) return missing.map((e) => [e]);
-    const bins: TakeoverEntry[][] = [];
-    const byFile = [...missing].sort((a, b) => a.test.localeCompare(b.test));
-    for (const e of byFile) {
+    if (missing.length <= slots) return missing.map((item) => [item]);
+    const bins: IndexedTakeover[][] = [];
+    const byFile = [...missing].sort((a, b) => a.entry.test.localeCompare(b.entry.test));
+    for (const item of byFile) {
       const bin = bins.find(
         (items) =>
           items.length < caps.maxTestsPerTask &&
-          (items.some((x) => x.test === e.test) ||
-            new Set(items.map((x) => x.test)).size < caps.maxTestFilesPerTask),
+          (items.some((x) => x.entry.test === item.entry.test) ||
+            new Set(items.map((x) => x.entry.test)).size < caps.maxTestFilesPerTask),
       );
-      if (bin !== undefined) bin.push(e);
-      else bins.push([e]);
+      if (bin !== undefined) bin.push(item);
+      else bins.push([item]);
     }
     if (bins.length <= slots) return bins;
     if (
       missing.length > slots * caps.maxTestsPerTask ||
-      new Set(byFile.map((e) => e.test)).size > slots * caps.maxTestFilesPerTask
+      new Set(byFile.map((item) => item.entry.test)).size > slots * caps.maxTestFilesPerTask
     )
       return null;
     bins.length = 0;
     const failed = new Set<string>();
-    const shape = (items: TakeoverEntry[]) =>
-      JSON.stringify([items.length, [...new Set(items.map((e) => e.test))].sort()]);
+    const shape = (items: IndexedTakeover[]) =>
+      JSON.stringify([items.length, [...new Set(items.map((item) => item.entry.test))].sort()]);
     const place = (index: number): boolean => {
       if (index === byFile.length) return true;
       const state = JSON.stringify([index, bins.map(shape).sort()]);
       if (failed.has(state)) return false;
-      const entry = byFile[index]!;
+      const candidate = byFile[index]!;
       const tried = new Set<string>();
       for (const bin of bins) {
         const key = shape(bin);
         if (
           tried.has(key) ||
           bin.length === caps.maxTestsPerTask ||
-          (!bin.some((e) => e.test === entry.test) &&
-            new Set(bin.map((e) => e.test)).size === caps.maxTestFilesPerTask)
+          (!bin.some((item) => item.entry.test === candidate.entry.test) &&
+            new Set(bin.map((item) => item.entry.test)).size === caps.maxTestFilesPerTask)
         )
           continue;
         tried.add(key);
-        bin.push(entry);
+        bin.push(candidate);
         if (place(index + 1)) return true;
         bin.pop();
       }
       if (bins.length < slots) {
-        bins.push([entry]);
+        bins.push([candidate]);
         if (place(index + 1)) return true;
         bins.pop();
       }
@@ -477,9 +531,12 @@ export function addTakeoverTasks(
   let nextTask = Math.max(...plan.tasks.map((t) => t.task));
   for (const batch of batches ?? []) {
     const n = ++nextTask;
-    const safe = batch.map((e) => ({
+    const safe = batch.map(({ entry: e }) => ({
       ...e,
-      task: e.task !== null && plan.tasks.some((t) => t.task === e.task) ? e.task : null,
+      task:
+        e.task !== null && plan.tasks.some((t) => t.task === e.task && t.group <= group)
+          ? e.task
+          : null,
     }));
     text = withTakeoverTask(
       text,
@@ -489,14 +546,25 @@ export function addTakeoverTasks(
       parsePlanBlocks(text).groups.some((g) => g.group === group),
       safe,
     );
-    for (const e of batch) allocated.set(identity(e), n);
+    for (const item of batch) allocated.set(item.index, n);
   }
   const parsed = parsePlanBlocks(text);
   if (parsed.errors.length > 0) conflict(parsed.errors[0]!.message);
-  if (text !== original) fs.writeFileSync(planFile, text);
-  const rows = takeoverRows(statusPath);
-  for (const [key, e] of unique) {
-    const n = allocated.get(key)!;
+  if (text !== original) {
+    const checked = new Set(["field", "depends", "cap", "matrix"]);
+    const prior = new Set(
+      checkPlanText(original, caps)
+        .problems.filter((p) => checked.has(p.kind))
+        .map((p) => `${p.kind}:${p.message}`),
+    );
+    const problem = checkPlanText(text, caps).problems.find(
+      (p) => checked.has(p.kind) && !prior.has(`${p.kind}:${p.message}`),
+    );
+    if (problem !== undefined) conflict(problem.message);
+    fs.writeFileSync(planFile, text);
+  }
+  for (const [index, e] of unique.entries()) {
+    const n = allocated.get(index)!;
     if (!rows.some((r) => r.task === n && r.test === e.test && sameTestName(r.name, e.name)))
       writeStepRow(
         cwd,
@@ -512,7 +580,7 @@ export function addTakeoverTasks(
       );
     log(`TASK ${n} takes over "${e.name}" in ${e.test} from TASK ${e.from}`);
   }
-  return entries.map((e) => allocated.get(identity(e))!);
+  return entryToUnique.map((index) => allocated.get(index)!);
 }
 
 export const tasksCommand: CommandSpec = {
@@ -707,7 +775,7 @@ export const tasksCommand: CommandSpec = {
     },
     takeover: {
       summary:
-        "Print the takeover group whose tests half has not run: the plan's takeover tasks (added by `steps finish` on a code step that contradicts a ticked task's planned test, each named by a build-takeover row) in the latest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan.",
+        "Print the takeover group whose tests half has not run: the plan's takeover tasks (added by `steps finish` on a code step that contradicts a ticked task's planned test, each named by a build-takeover row) in the earliest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan.",
       use: "workflow",
       flags: [
         {
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 95e1f42ab..7afde9853 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -597,7 +597,7 @@ _No tracker connected, skip step._
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan when it refuses that change. Step 8 and a gate re-run on resume run this section first, so the takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -607,6 +607,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
    - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
    - Set `GROUP` = `TAKEOVER_RETURN`.
+   - Re-run from step 1.
 3. Go back to where this section was run from.
 
 ---
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index a31fc9849..a1c461dff 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -682,7 +682,7 @@ description: "Build Feature — Autonomous implementation"
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan when it refuses that change. Step 8 and a gate re-run on resume run this section first, so the takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -692,6 +692,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
    - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
    - Set `GROUP` = `TAKEOVER_RETURN`.
+   - Re-run from step 1.
 3. Go back to where this section was run from.
 
 ---
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 52b4d46f4..3be985e29 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10581,6 +10581,7 @@ Read the takeover group whose tests are not recorded yet:
 Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
 Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
 Set `GROUP` = `TAKEOVER_RETURN`.
+Re-run from step 1.
 Go back to where this section was run from.
 ```
 
diff --git a/.bkit/version b/.bkit/version
index 3a29bd9fa..174f36768 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "37a299e11dd7e9d28fd3a212fdf3ac990ba656998263d47731285d30192f0397",
     ".claude/commands/bkit-auto.md": "f2aa1e46de71f54fae568cd71c6c3ac140496f1a8050b837491fff650e522502",
-    ".claude/commands/bkit-build.md": "5344e5578f30f1f64d3b81826c3d611b390412980e4330f7f416084985bb3bc6",
+    ".claude/commands/bkit-build.md": "846c69be13d2b0389562e45bdfb918d718d986cd71a47081e864a7e995522487",
     ".claude/commands/bkit-debug.md": "df642cc97120a7f2d7177003a3781fa58843f0b5c6598993fabda5e5279884a6",
     ".claude/commands/bkit-design.md": "361627d1618c65f49a237f0d6d0a4e997c1da3877161ca25694eac62be620b8a",
     ".claude/commands/bkit-plan.md": "b4cd61431aebf5df6026cf7797173d2baa9ba6c235f90524483b9bb1b0d2af4e",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "5113731129b6a2542782d25175ee464473319ecbd97c57ea911fc34c847b2a60",
     ".claude/agents/bkit-utility-update-documentation.md": "7ccab242f23d766647f853ba4aab0ae0d0ef2abd7e37e939f1548643d7a2b063",
     ".cursor/commands/bkit-auto.md": "d76e790a128b58c31609579aca53f6bfec3a2926e13e7880bcb2682c7f4af984",
-    ".cursor/commands/bkit-build.md": "5124678cf3f761bc58fdf1959bd5b586f8b89e6b6110932465bfa8123287bea5",
+    ".cursor/commands/bkit-build.md": "a907a052c1668bf105ccd340c10676bdd996c9dd26910cfb5105788e87332977",
     ".cursor/commands/bkit-debug.md": "6027fd882feee314a43c663a2e2caa8c15eda900a2a4bb018f1a7714915d560c",
     ".cursor/commands/bkit-design.md": "11132164c3a2ee2c84e0769ff6fe6ef1ee92aaeb12b19b66065afc073af79c62",
     ".cursor/commands/bkit-plan.md": "915fe6ff1899ed91fd6bfc6b82815fd915cb19c19b9ffc5859bc1143e5848231",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "56c75d6c1175937e00d11772a2c295eca2bf642b8adfdeb5c1d53f38ad96c077",
     ".opencode/agents/bkit-utility-update-documentation.md": "2857fbe6cc3e595b33029a136a52d69f0a78a36d5cdbe096da7ced591dfdb9a0",
     ".opencode/commands/bkit-auto.md": "eb3191c50708fde3dd6fe462205f0f21cb50d4868512acb1d5fd1d9a7412877c",
-    ".opencode/commands/bkit-build.md": "8d92074d9a81076d167e625d140d0be73a7181aeec4c782ef77b9521bd607b2e",
+    ".opencode/commands/bkit-build.md": "7b25d94948d59b9602256aafd56cd97b17441f2bfdf4d4989d5afee56385154f",
     ".opencode/commands/bkit-debug.md": "7479dc667577bb7d74193124552cec6aaf68f267b42e7fb0f69569b7085b632c",
     ".opencode/commands/bkit-design.md": "67fcc54b08942c2328ec8370ebd6a042cce33fb37b72073b820bc0ad9febe268",
     ".opencode/commands/bkit-plan.md": "1ef61f9fe5ef2c3f7a7817be9e371e4047726f52e6b6ce33e78ecf1433f08ef7",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "beb175bb3d2c95d53a292da7dc1d22b481d19820e5d73bce92d4ea8a99c7fb42",
     ".bkit/prompts.md": "584fd60b983b592d27e4cea487470fb959641423753ce5c850d43c66e4daa40e",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "8a09a585597979f7c6f05e8fd574a89885a655751ece1351c4a5e2dbcaf12b68",
+    ".bkit/workflows.md": "1838b4f33c24ab04ee73ede1682ad823d4fc609f04b1d5211ed4bf98fa4770e4",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "ef7b8598e4c3c2fb365fbb7e32a8a308fb5108d8a8bbd079a2acb46ac6a1a515",
+    ".bkit/cli.md": "44ceca9e27d9eca03f98dece18a0eef861a2ac9a01f566efe4db4d8527bb5d05",
     ".claude/agents/bkit-build-plan-tests.md": "7677cf7c30261f5f2e5eb6eadfa3d13d90e69255d4e84141a35dda3ff92d6720",
     ".cursor/agents/bkit-build-plan-tests.md": "2e2bb1d03256e5eb6fee8d8e0386e75928502e89dd3e6e7d767b47701ea44e4c",
     ".opencode/agents/bkit-build-plan-tests.md": "a6b77c4d5574f0ebe5e7c0dae79f446e52705f4ed79a92828c443fb8d9cbace3",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 3d6731822..71968516e 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1831,7 +1831,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
 - **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause.
-- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. A refused code or fix step allocates every changed recorded test together in one takeover group, whether its owner is done or open. It reuses an eligible open later owner and otherwise packs new tasks within the configured task, test and file caps. An allocation conflict writes nothing. The reason comes from the refused step, group, original owner and recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries record pending takeover tests first; holistic fixes return through Step 7. The summary lists the tests that changed hands.
+- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. A refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within the configured task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
 - **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-change.yml` showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming the number to change in the form. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 50d2d6a0d..0afff38c4 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -640,7 +640,7 @@ description: "Build Feature — Autonomous implementation"
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan when it refuses that change. Step 8 and a gate re-run on resume run this section first, so the takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -650,6 +650,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
    - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
    - Set `GROUP` = `TAKEOVER_RETURN`.
+   - Re-run from step 1.
 3. Go back to where this section was run from.
 
 ---
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index fd784ba37..d20354e14 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -639,7 +639,7 @@ Build Feature — Autonomous implementation
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan when it refuses that change. Step 8 and a gate re-run on resume run this section first, so the takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -649,6 +649,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
    - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
    - Set `GROUP` = `TAKEOVER_RETURN`.
+   - Re-run from step 1.
 3. Go back to where this section was run from.
 
 ---
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 310a4cd74..a37a83a92 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -643,7 +643,7 @@ $ARGUMENTS
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan when it refuses that change. Step 8 and a gate re-run on resume run this section first, so the takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -653,6 +653,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
    - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
    - Set `GROUP` = `TAKEOVER_RETURN`.
+   - Re-run from step 1.
 3. Go back to where this section was run from.
 
 ---
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 35d09cd59..8564a4b95 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -1487,17 +1487,25 @@ async function finish(ctx) {
         const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
         const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
         const completed = execution?.ok ? doneTasks(execution.text) : [];
-        const changingTask = parsePlanBlocks(plan ?? "")
-            .tasks.filter((t) => t.group === group && completed.includes(t.task))
-            .at(-1)?.task ?? null;
+        const planBlocks = parsePlanBlocks(plan ?? "");
+        const taskOrder = new Map(planBlocks.tasks.map((t, index) => [t.task, index]));
+        const isLaterTask = (a, b) => {
+            const ai = taskOrder.get(a);
+            const bi = taskOrder.get(b);
+            return ai !== undefined && bi !== undefined ? ai > bi : a > b;
+        };
+        const changingTask = planBlocks.tasks.filter((t) => t.group === group && completed.includes(t.task)).at(-1)
+            ?.task ?? null;
         const changed = touchedTests(top, file, workflow, plan);
-        const latestOwner = new Map();
+        const locked = [];
         for (const c of changed) {
-            const key = JSON.stringify([c.test, c.name]);
-            if (c.task > (latestOwner.get(key)?.task ?? 0))
-                latestOwner.set(key, c);
+            const at = locked.findIndex((existing) => path.posix.normalize(existing.test) === path.posix.normalize(c.test) &&
+                sameTestName(existing.name, c.name));
+            if (at < 0)
+                locked.push(c);
+            else if (isLaterTask(c.task, locked[at].task))
+                locked[at] = c;
         }
-        const locked = [...latestOwner.values()];
         const tests = locked.map((c) => ({ test: c.test, name: c.name }));
         if (tests.length > 0) {
             const touched = [...new Set(tests.map((t) => t.test))];
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index 931d4c009..5e2c7dfba 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -21,7 +21,7 @@ const DIFF_BASE = "origin/dev";
 import { codeSpan, derivedTestMatrix, NO_MARKERS_REASON, parsePlanBlocks, testTier, } from "./plan-blocks.js";
 import { positiveInt, readStatusRows, str } from "./status.js";
 import { writeStepRow } from "./steps.js";
-import { doneTasks, readTestFirst, redEntries, redKey, planCaps, sameTestName, TAKEOVER_STEP, } from "./tests.js";
+import { checkPlanText, doneTasks, readTestFirst, redEntries, redKey, planCaps, sameTestName, TAKEOVER_STEP, } from "./tests.js";
 /** A task's heading line: the box and the number the tick addresses. */
 const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
 /** A `tests green` report's gap line: `- Task {N} \`{kind}\` — …`. */
@@ -198,26 +198,37 @@ function takeoverRows(statusPath) {
     }));
 }
 /**
- * The group of takeover tasks whose tests half has not run: the plan's tasks a
- * `build-takeover` row names, grouped, the latest group holding a planned test with no
- * `tests red` entry. Null when every takeover group's tests are recorded.
+ * All takeover groups whose tests half has not run: the plan's tasks a `build-takeover`
+ * row names, in ascending group order, holding at least one planned test with no
+ * `tests red` entry.
  */
-function pendingTakeovers(text, statusPath) {
+function pendingTakeoverGroups(text, statusPath) {
     const named = new Set(takeoverRows(statusPath).map((r) => r.task));
     const tasks = parsePlanBlocks(text).tasks.filter((t) => named.has(t.task));
-    const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => b - a);
+    const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => a - b);
     const reds = redEntries(statusPath, "build");
+    const out = [];
     for (const group of groups) {
         const open = readTestFirst(text, group).some((s) => named.has(s.task) &&
             s.kind === "test" &&
             s.tests.some((t) => !reds.has(redKey(s.task, t.test, t.name))));
         if (open)
-            return { group, tasks: tasks.filter((t) => t.group === group).map((t) => t.task) };
+            out.push({ group, tasks: tasks.filter((t) => t.group === group).map((t) => t.task) });
     }
-    return null;
+    return out;
+}
+/**
+ * The earliest takeover group whose tests half has not run, or null when every takeover
+ * group's tests are recorded.
+ */
+function pendingTakeovers(text, statusPath) {
+    return pendingTakeoverGroups(text, statusPath)[0] ?? null;
 }
 /** A plan line's text: one line, no backticks or pipes, so it never breaks a field or a table cell. */
 const planWords = (s) => s.replace(/\s+/g, " ").replace(/[`|]/g, "'").trim();
+/** Group title and task-heading pattern written for engine-allocated pure takeover tasks. */
+const TAKEOVER_GROUP_TITLE = "Planned tests the build took over";
+const PURE_TAKEOVER_TITLE = /^Take over .+ from TASK \d+$/;
 /** The lines of one pure takeover task block. */
 function takeoverTask(n, entries) {
     const first = entries[0];
@@ -256,7 +267,7 @@ function withTakeoverTask(text, task, n, group, into, rows) {
         return lines.join(eol);
     }
     const last = Math.max(...parsePlanBlocks(text).groups.map((g) => g.group));
-    lines.splice(endMarker(last) + 1, 0, "", `<!-- bkit:group ${group} start -->`, "", `### TASK GROUP ${group}: Planned tests the build took over`, "", ...task, "", `<!-- bkit:group ${group} end -->`);
+    lines.splice(endMarker(last) + 1, 0, "", `<!-- bkit:group ${group} start -->`, "", `### TASK GROUP ${group}: ${TAKEOVER_GROUP_TITLE}`, "", ...task, "", `<!-- bkit:group ${group} end -->`);
     return lines.join(eol);
 }
 /**
@@ -272,23 +283,49 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log) {
     const plan = parsePlanBlocks(original);
     const caps = planCaps(cwd);
     const reds = redEntries(statusPath, "build");
-    const unique = new Map();
-    const identity = (e) => JSON.stringify([path.posix.normalize(e.test), e.name]);
-    for (const e of entries)
-        unique.set(identity(e), { ...e, test: path.posix.normalize(e.test) });
+    const rows = takeoverRows(statusPath);
+    const named = new Set(rows.map((r) => r.task));
+    const takeoverGroups = new Set(plan.groups
+        .filter((g) => g.title === TAKEOVER_GROUP_TITLE || g.tasks.some((t) => named.has(t.task)))
+        .map((g) => g.group));
+    const isPureTakeoverTask = (t) => takeoverGroups.has(t.group) && (named.has(t.task) || PURE_TAKEOVER_TITLE.test(t.title));
+    const taskOrder = new Map(plan.tasks.map((t, index) => [t.task, index]));
+    const isLaterTask = (a, b) => {
+        const ai = taskOrder.get(a);
+        const bi = taskOrder.get(b);
+        return ai !== undefined && bi !== undefined ? ai > bi : a > b;
+    };
+    const unique = [];
+    const entryToUnique = [];
+    for (const raw of entries) {
+        const e = { ...raw, test: path.posix.normalize(raw.test) };
+        const at = unique.findIndex((u) => u.test === e.test && sameTestName(u.name, e.name));
+        if (at < 0) {
+            entryToUnique.push(unique.length);
+            unique.push(e);
+        }
+        else {
+            entryToUnique.push(at);
+            if (isLaterTask(e.from, unique[at].from) ||
+                (!isLaterTask(unique[at].from, e.from) &&
+                    (!unique[at].name.includes(" > ") || e.name.includes(" > "))))
+                unique[at] = e;
+        }
+    }
     const allocated = new Map();
     const destinations = new Set();
     const missing = [];
-    for (const [key, e] of unique) {
+    for (const [index, e] of unique.entries()) {
         const open = plan.tasks.find((t) => !t.done &&
-            t.task > e.from &&
+            isPureTakeoverTask(t) &&
+            isLaterTask(t.task, e.from) &&
             (t.testFirst?.tests ?? []).some((x) => path.posix.normalize(x.test) === e.test &&
                 sameTestName(x.name, e.name) &&
                 !reds.has(redKey(t.task, x.test, x.name))));
         if (open === undefined)
-            missing.push(e);
+            missing.push({ index, entry: e });
         else {
-            allocated.set(key, open.task);
+            allocated.set(index, open.task);
             destinations.add(open.group);
         }
     }
@@ -298,9 +335,9 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log) {
     if (destinations.size > 1)
         conflict("the open later owners are in different groups");
     const lastGroup = Math.max(...plan.groups.map((g) => g.group));
-    const pending = pendingTakeovers(original, statusPath);
+    const lastGroupPending = pendingTakeoverGroups(original, statusPath).some((g) => g.group === lastGroup);
     const existingGroup = [...destinations][0];
-    let group = existingGroup ?? (pending?.group === lastGroup ? lastGroup : lastGroup + 1);
+    let group = existingGroup ?? (lastGroupPending ? lastGroup : lastGroup + 1);
     const groupSize = (n) => {
         const tasks = plan.tasks.filter((t) => t.group === n);
         return {
@@ -314,49 +351,49 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log) {
         if (slots <= 0)
             return null;
         if (missing.length <= slots)
-            return missing.map((e) => [e]);
+            return missing.map((item) => [item]);
         const bins = [];
-        const byFile = [...missing].sort((a, b) => a.test.localeCompare(b.test));
-        for (const e of byFile) {
+        const byFile = [...missing].sort((a, b) => a.entry.test.localeCompare(b.entry.test));
+        for (const item of byFile) {
             const bin = bins.find((items) => items.length < caps.maxTestsPerTask &&
-                (items.some((x) => x.test === e.test) ||
-                    new Set(items.map((x) => x.test)).size < caps.maxTestFilesPerTask));
+                (items.some((x) => x.entry.test === item.entry.test) ||
+                    new Set(items.map((x) => x.entry.test)).size < caps.maxTestFilesPerTask));
             if (bin !== undefined)
-                bin.push(e);
+                bin.push(item);
             else
-                bins.push([e]);
+                bins.push([item]);
         }
         if (bins.length <= slots)
             return bins;
         if (missing.length > slots * caps.maxTestsPerTask ||
-            new Set(byFile.map((e) => e.test)).size > slots * caps.maxTestFilesPerTask)
+            new Set(byFile.map((item) => item.entry.test)).size > slots * caps.maxTestFilesPerTask)
             return null;
         bins.length = 0;
         const failed = new Set();
-        const shape = (items) => JSON.stringify([items.length, [...new Set(items.map((e) => e.test))].sort()]);
+        const shape = (items) => JSON.stringify([items.length, [...new Set(items.map((item) => item.entry.test))].sort()]);
         const place = (index) => {
             if (index === byFile.length)
                 return true;
             const state = JSON.stringify([index, bins.map(shape).sort()]);
             if (failed.has(state))
                 return false;
-            const entry = byFile[index];
+            const candidate = byFile[index];
             const tried = new Set();
             for (const bin of bins) {
                 const key = shape(bin);
                 if (tried.has(key) ||
                     bin.length === caps.maxTestsPerTask ||
-                    (!bin.some((e) => e.test === entry.test) &&
-                        new Set(bin.map((e) => e.test)).size === caps.maxTestFilesPerTask))
+                    (!bin.some((item) => item.entry.test === candidate.entry.test) &&
+                        new Set(bin.map((item) => item.entry.test)).size === caps.maxTestFilesPerTask))
                     continue;
                 tried.add(key);
-                bin.push(entry);
+                bin.push(candidate);
                 if (place(index + 1))
                     return true;
                 bin.pop();
             }
             if (bins.length < slots) {
-                bins.push([entry]);
+                bins.push([candidate]);
                 if (place(index + 1))
                     return true;
                 bins.pop();
@@ -381,22 +418,31 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log) {
     let nextTask = Math.max(...plan.tasks.map((t) => t.task));
     for (const batch of batches ?? []) {
         const n = ++nextTask;
-        const safe = batch.map((e) => ({
+        const safe = batch.map(({ entry: e }) => ({
             ...e,
-            task: e.task !== null && plan.tasks.some((t) => t.task === e.task) ? e.task : null,
+            task: e.task !== null && plan.tasks.some((t) => t.task === e.task && t.group <= group)
+                ? e.task
+                : null,
         }));
         text = withTakeoverTask(text, takeoverTask(n, safe), n, group, parsePlanBlocks(text).groups.some((g) => g.group === group), safe);
-        for (const e of batch)
-            allocated.set(identity(e), n);
+        for (const item of batch)
+            allocated.set(item.index, n);
     }
     const parsed = parsePlanBlocks(text);
     if (parsed.errors.length > 0)
         conflict(parsed.errors[0].message);
-    if (text !== original)
+    if (text !== original) {
+        const checked = new Set(["field", "depends", "cap", "matrix"]);
+        const prior = new Set(checkPlanText(original, caps)
+            .problems.filter((p) => checked.has(p.kind))
+            .map((p) => `${p.kind}:${p.message}`));
+        const problem = checkPlanText(text, caps).problems.find((p) => checked.has(p.kind) && !prior.has(`${p.kind}:${p.message}`));
+        if (problem !== undefined)
+            conflict(problem.message);
         fs.writeFileSync(planFile, text);
-    const rows = takeoverRows(statusPath);
-    for (const [key, e] of unique) {
-        const n = allocated.get(key);
+    }
+    for (const [index, e] of unique.entries()) {
+        const n = allocated.get(index);
         if (!rows.some((r) => r.task === n && r.test === e.test && sameTestName(r.name, e.name)))
             writeStepRow(cwd, {
                 file: statusPath,
@@ -408,7 +454,7 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log) {
             }, log);
         log(`TASK ${n} takes over "${e.name}" in ${e.test} from TASK ${e.from}`);
     }
-    return entries.map((e) => allocated.get(identity(e)));
+    return entryToUnique.map((index) => allocated.get(index));
 }
 export const tasksCommand = {
     noun: "tasks",
@@ -594,7 +640,7 @@ export const tasksCommand = {
             },
         },
         takeover: {
-            summary: "Print the takeover group whose tests half has not run: the plan's takeover tasks (added by `steps finish` on a code step that contradicts a ticked task's planned test, each named by a build-takeover row) in the latest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan.",
+            summary: "Print the takeover group whose tests half has not run: the plan's takeover tasks (added by `steps finish` on a code step that contradicts a ticked task's planned test, each named by a build-takeover row) in the earliest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan.",
             use: "workflow",
             flags: [
                 {
