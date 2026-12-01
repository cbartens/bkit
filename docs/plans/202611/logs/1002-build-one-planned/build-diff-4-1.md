diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 398814bb3..744baaa18 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1820,7 +1820,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | --- | --- | --- |
 | Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case or only non-passing cases whose name contains the file's stem — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
-| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state (else listed `unproven`, never a gap, its detail naming the recorded state or that no row exists); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`. The `changed` field reads persisted records for compatibility. |
+| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`. Persisted `changedTests` records apply only when approved by an answered `CHANGED_TESTS` decision or an honoured `TEST EXCEPTION`. |
 | Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
@@ -1831,7 +1831,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
 - **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause.
-- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. A refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within the configured task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
+- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
 - **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-change.yml` showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming the number to change in the form. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index 5d2bbdce6..04157449e 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -201,6 +201,27 @@ describe("the planned-test lock across groups", () => {
         ],
       }) + "\n",
     );
+    write(
+      "logs/build-decision-1-1.md",
+      [
+        "Question: CHANGED_TESTS",
+        "From: summary",
+        "Pause step: 15",
+        "Plan: plan.md",
+        "",
+        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (the new src/c.ts needs setup()). Accept the change?`,
+        "A) Accept — keep the recorded test change",
+        "B) Stop — stop the build and hand over",
+        "Recommended: A) Accept — legacy changedTests approval",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    expect(bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md").status).toBe(0);
+    expect(
+      bkit("decisions", "apply", "--by=owner", "--file=logs/build-decision-1-1.md", "--answer=Q1=A")
+        .status,
+    ).toBe(0);
     git("add", "-A");
     git("commit", "-q", "-m", "legacy code change");
     const rows = fs
@@ -825,4 +846,223 @@ describe("a takeover of an earlier task's planned test", () => {
     );
     expect(red2.status, red2.stderr).toBe(0);
   });
+
+  it("an unapproved legacy changedTests row cannot silently clear a weakened planned test through green", () => {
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
+    // A legacy code-step row weakens TASK 1's planned test without owner approval.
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
+    const unapprovedGreen = bkit(
+      "tests",
+      "green",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--plan=plan.md",
+      "--log=logs/green-unapproved.md",
+    );
+    expect(unapprovedGreen.json.gaps.length + unapprovedGreen.json.unproven.length).toBeGreaterThan(
+      0,
+    );
+
+    const planBefore = fs.readFileSync(path.join(cwd, "plan.md"), "utf-8");
+    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+    write("src/b.ts", "export const b = 2;\n");
+    write(
+      "logs/remediate-1-log.md",
+      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n",
+    );
+    const unapprovedFinish = bkit(
+      ...finishArgs(
+        "build-plan-gaps-remediate-holistic",
+        "bkit-build-plan-gaps-remediate",
+        "logs/remediate-1-log.md",
+      ),
+    );
+    expect(unapprovedFinish.status).toBe(11);
+    expect(unapprovedFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
+
+    // Restore clean plan and status after the refused code-step finish.
+    write("plan.md", planBefore);
+    write(STATUS, statusBefore);
+
+    // A human-committed TEST EXCEPTION (not touching status.jsonl) approves the test.
+    write(
+      "plan.md",
+      PLAN.replace(
+        "<!-- bkit:task 1 end -->",
+        [
+          "  - **TEST EXCEPTION:**",
+          `    - \`${FIRST.file}\` \`${FIRST.name}\` — owner approved legacy test change`,
+          "<!-- bkit:task 1 end -->",
+        ].join("\n"),
+      ),
+    );
+    git("add", "plan.md");
+    git("commit", "-q", "-m", "human test exception");
+    const exceptionGreen = bkit(
+      "tests",
+      "green",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--plan=plan.md",
+      "--log=logs/green-exception.md",
+    );
+    expect(exceptionGreen.status, exceptionGreen.stderr).toBe(0);
+    expect(exceptionGreen.json.verdict).toBe("PASS");
+    expect(exceptionGreen.json.gaps).toEqual([]);
+    expect(exceptionGreen.json.unproven).toEqual([]);
+
+    // Remove the TEST EXCEPTION and approve through an answered legacy CHANGED_TESTS decision instead.
+    write("plan.md", planBefore);
+    git("add", "plan.md");
+    git("commit", "-q", "-m", "restore plan without exception");
+    write(
+      "logs/build-decision-1-1.md",
+      [
+        "Question: CHANGED_TESTS",
+        "From: summary",
+        "Pause step: 15",
+        "Plan: plan.md",
+        "",
+        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
+        "```diff",
+        "-    expect(addRow()).toBe(1);",
+        "```",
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
+      bkit("decisions", "apply", "--by=owner", "--file=logs/build-decision-1-1.md", "--answer=Q1=A")
+        .status,
+    ).toBe(0);
+    const settledDecision = bkit(
+      "steps",
+      "finish",
+      "--workflow=build",
+      "--step=build-decision",
+      `--file=${STATUS}`,
+      "--attempt=1",
+      "--artifact=logs/build-decision-1-1.md",
+      "--field=route=summary",
+      "--message=chore(1-x): changed-tests decision",
+    );
+    expect(settledDecision.status, settledDecision.stderr).toBe(0);
+
+    write("src/b.ts", "export const b = 3;\n");
+    write(
+      "logs/remediate-1-log.md",
+      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n",
+    );
+    const approvedFinish = bkit(
+      ...finishArgs(
+        "build-plan-gaps-remediate-holistic",
+        "bkit-build-plan-gaps-remediate",
+        "logs/remediate-1-log.md",
+      ),
+    );
+    expect(approvedFinish.status, approvedFinish.stderr).toBe(0);
+
+    const approvedGreen = bkit(
+      "tests",
+      "green",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--plan=plan.md",
+      "--log=logs/green-approved.md",
+    );
+    expect(approvedGreen.status, approvedGreen.stderr).toBe(0);
+    expect(approvedGreen.json.verdict).toBe("PASS");
+    expect(approvedGreen.json.gaps).toEqual([]);
+    expect(approvedGreen.json.unproven).toEqual([]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 7488dfb8a..60f038d18 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -3276,30 +3276,64 @@ describe("bkit steps finish — the tests step touches only tests, the code step
   const later = (argv: string[], from: string, to: string) => argv.map((a) => a.replace(from, to));
   const textOfTest = (cwd: string) => fs.readFileSync(path.join(cwd, TEST.file), "utf-8");
 
-  /** A persisted code-step change written by an earlier engine. */
+  /** A persisted code-step change written by an earlier engine and accepted at CHANGED_TESTS. */
   const legacyChange = (cwd: string) => {
     const blob = git(cwd, "rev-parse", `HEAD:${TEST.file}`);
+    write(
+      cwd,
+      "logs/build-decision-1-1.md",
+      [
+        "Question: CHANGED_TESTS",
+        "From: summary",
+        "Pause step: 15",
+        "Plan: plan.md",
+        "",
+        `**Q1 — Task 1 \`${TEST.file}\` \`${TEST.name}\`:** Planned test \`${TEST.file}\` \`${TEST.name}\` was modified by a code step (legacy setup). Accept the change?`,
+        "A) Accept — keep the recorded test change",
+        "B) Stop — stop the build and hand over",
+        "Recommended: A) Accept — legacy changedTests approval",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
     fs.appendFileSync(
       path.join(cwd, STATUS),
-      JSON.stringify({
-        type: "step-done",
-        workflow: "build",
-        step: "build-plan-tasks",
-        status: "DONE",
-        group: 1,
-        attempt: 1,
-        changedTests: [
-          {
-            task: 1,
-            test: TEST.file,
-            testName: TEST.name,
-            block: blockHash(textOfTest(cwd), TEST.name),
-            reason: "legacy setup",
-            blob,
-            after: blobOf(cwd, TEST.file),
-          },
-        ],
-      }) + "\n",
+      [
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-tasks",
+          status: "DONE",
+          group: 1,
+          attempt: 1,
+          changedTests: [
+            {
+              task: 1,
+              test: TEST.file,
+              testName: TEST.name,
+              block: blockHash(textOfTest(cwd), TEST.name),
+              reason: "legacy setup",
+              blob,
+              after: blobOf(cwd, TEST.file),
+            },
+          ],
+        }),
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
+          answer: "Accept — keep the recorded test change",
+          by: "owner",
+        }),
+      ].join("\n") + "\n",
     );
     git(cwd, "add", "-A");
     git(cwd, "commit", "-qm", "legacy recorded change");
@@ -4096,6 +4130,165 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(planOf(cwd)).toBe(once);
     expect(stepRows(cwd, "build-takeover")).toHaveLength(1);
   });
+
+  it("code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason", async () => {
+    const injected = "deadbeef; touch pwned #";
+    const { cwd, body } = twoTests();
+    write(cwd, "plan.md", TWO_GROUP_PLAN);
+    git(cwd, "commit", "-qam", "plan");
+    fs.writeFileSync(
+      path.join(cwd, STATUS),
+      `${JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        status: "DONE",
+        at: "2026-11-01T05:00:00Z",
+        parentSha: git(cwd, "rev-parse", "HEAD"),
+        group: 1,
+        attempt: 1,
+        enforced: true,
+        artifacts: ["logs/build-tests-red-1-1.md"],
+        tests: [
+          {
+            task: 1,
+            test: TEST.file,
+            testName: TEST.name,
+            state: "red",
+            blob: injected,
+            block: blockHash(textOfTest(cwd), TEST.name),
+          },
+        ],
+      })}\n`,
+    );
+    write(cwd, TEST.file, body("2", "0"));
+    const r = await run(cwd, [...EXECUTE, "--plan=plan.md"]);
+    expect(r.code).toBe(EXIT_TESTS_TOUCHED);
+    expect(r.json.problem).toContain(
+      "`src/a.test.ts` `adds a row` has no recorded file blob. Read its TASK 1 red record before restoring it.",
+    );
+    expect(r.json.problem).not.toContain(injected);
+    expect(r.json.problem).not.toContain("git show");
+    expect(fs.existsSync(path.join(cwd, "pwned"))).toBe(false);
+    const takeovers = stepRows(cwd, "build-takeover");
+    expect(takeovers).toHaveLength(1);
+    expect(takeovers[0]!.reason).toBe(
+      "build-plan-tasks in group 1 changed the recorded planned test from TASK 1",
+    );
+    expect(String(takeovers[0]!.reason)).not.toContain("at blob");
+    expect(String(takeovers[0]!.reason)).not.toContain(injected);
+    const updatedPlan = planOf(cwd);
+    expect(updatedPlan).toContain("changed the recorded planned test from TASK 1");
+    expect(updatedPlan).not.toContain("at blob");
+    expect(updatedPlan).not.toContain(injected);
+
+    // Non-SHA git revspecs must also be rejected in blobText when deriving an unrecorded block.
+    const revspecRepo = planned();
+    redRow(revspecRepo, {
+      tests: [
+        {
+          task: 1,
+          test: TEST.file,
+          testName: TEST.name,
+          state: "red",
+          blob: `HEAD:${TEST.file}`,
+          block: null,
+        },
+      ],
+    });
+    write(revspecRepo, "src/a.ts", "export const addRow = () => 1;\n");
+    const revspecResult = await run(revspecRepo, [...EXECUTE, "--plan=plan.md"]);
+    expect(revspecResult.code).toBe(EXIT_TESTS_TOUCHED);
+    expect(revspecResult.json.problem).toContain("has no recorded file blob");
+    expect(revspecResult.json.problem).not.toContain(`HEAD:${TEST.file}`);
+    expect(revspecResult.json.problem).not.toContain("git show");
+  });
+
+  it("tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show", async () => {
+    const injected = "--output=pwned HEAD";
+    const { cwd, body, args } = testsStepInGroup2();
+    const statusPath = path.join(cwd, STATUS);
+    fs.writeFileSync(
+      statusPath,
+      fs.readFileSync(statusPath, "utf-8").replace(/"blob":"[0-9a-f]+"/, `"blob":"${injected}"`),
+    );
+    write(cwd, TEST.file, body("2", "1"));
+    const head = git(cwd, "rev-parse", "HEAD");
+    const r = await run(cwd, args);
+    expect(r.code).toBe(EXIT_TESTS_TOUCHED);
+    expect(r.json.problem).toContain(
+      "`src/a.test.ts` `adds a row` has no recorded file blob. Read its TASK 1 red record before restoring it.",
+    );
+    expect(r.json.problem).not.toContain(injected);
+    expect(r.json.problem).not.toContain("git show");
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+  });
+
+  it("refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status", async () => {
+    const { cwd, body } = twoTests();
+    const capsPkg = (maxTestsPerGroup: number) =>
+      `${JSON.stringify(
+        {
+          name: "x",
+          bkit: {
+            workflows: {
+              tasks: {
+                maxPerGroup: 5,
+                maxTestsPerGroup,
+                maxTestsPerTask: 10,
+                maxTestFilesPerTask: 3,
+              },
+            },
+          },
+        },
+        null,
+        2,
+      )}\n`;
+    write(cwd, "plan.md", SHARED_FILE_PLAN);
+    write(cwd, "package.json", capsPkg(1));
+    git(cwd, "add", "plan.md", "package.json");
+    git(cwd, "commit", "-qm", "plan and head task caps");
+    redRow(cwd, {
+      group: 2,
+      tests: [
+        {
+          task: 2,
+          test: TEST.file,
+          testName: "counts rows",
+          state: "red",
+          blob: blobOf(cwd, TEST.file),
+          block: blockHash(textOfTest(cwd), "counts rows"),
+        },
+      ],
+    });
+    const head = git(cwd, "rev-parse", "HEAD");
+    const planBefore = planOf(cwd);
+    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+
+    write(cwd, "package.json", capsPkg(10));
+    write(cwd, TEST.file, body("2", "5"));
+    const r = await run(cwd, [...EXECUTE, "--plan=plan.md"]);
+    expect(r.code).toBe(13);
+    expect(r.json.changed).toContain("tasks.maxTestsPerGroup");
+    expect(planOf(cwd)).toBe(planBefore);
+    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);
+    expect(stepRows(cwd, "build-takeover")).toEqual([]);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+
+    // Even when package.json was pre-dirty in a shared checkout, takeover allocation reads HEAD caps.
+    write(cwd, TEST.file, body("1", "0"));
+    writeRecord(cwd, newRecord(cwd, "1-x", "feat/1-x"));
+    const sharedStatus = "docs/plans/202611/logs/1-x/status.jsonl";
+    fs.mkdirSync(path.join(cwd, path.dirname(sharedStatus)), { recursive: true });
+    fs.writeFileSync(path.join(cwd, sharedStatus), statusBefore);
+    write(cwd, TEST.file, body("2", "5"));
+    const shared = await run(cwd, [...later(EXECUTE, STATUS, sharedStatus), "--plan=plan.md"]);
+    expect(shared.code).toBe(1);
+    expect(shared.err).toContain("takeover allocation conflict");
+    expect(planOf(cwd)).toBe(planBefore);
+    expect(fs.readFileSync(path.join(cwd, sharedStatus), "utf-8")).toBe(statusBefore);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+  });
 });
 
 describe("bkit steps finish — the attempt matches the saved artifacts", () => {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 0c2483ec2..73bad6e9f 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -87,6 +87,8 @@ import {
 import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
 import {
   PLAN_TASKS_STEP,
+  isGitObjectSha,
+  planCaps,
   readTestFirst,
   resolveGate,
   runPlanPath,
@@ -101,7 +103,7 @@ import { addAllButCopied } from "./worktrees.js";
 /** The recorded file blob an agent can inspect while restoring one locked test. */
 function recordedTestBaseline(test: TouchedDetail): string {
   const baseline = test.fromChange ? "recorded change" : "recorded red";
-  return test.text === null
+  return !isGitObjectSha(test.text)
     ? `${codeSpan(test.test)} ${codeSpan(test.name)} has no recorded file blob. Read its TASK ${test.task} red record before restoring it.`
     : `${codeSpan(test.test)} ${codeSpan(test.name)} ${baseline} is blob ${test.text}. Inspect it with \`git show ${test.text}\`.`;
 }
@@ -1792,85 +1794,6 @@ async function finish(ctx: RunContext): Promise<number> {
     }
   }
 
-  if (workflow === "build" && CODE_STEPS.has(step)) {
-    const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-    const planArg = str(f.plan);
-    const planFile =
-      planArg === undefined
-        ? runPlanPath(path.resolve(ctx.cwd, file))
-        : path.resolve(ctx.cwd, planArg);
-    const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
-    const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
-    const completed = execution?.ok ? doneTasks(execution.text) : [];
-    const planBlocks = parsePlanBlocks(plan ?? "");
-    const taskOrder = new Map(planBlocks.tasks.map((t, index) => [t.task, index]));
-    const isLaterTask = (a: number, b: number): boolean => {
-      const ai = taskOrder.get(a);
-      const bi = taskOrder.get(b);
-      return ai !== undefined && bi !== undefined ? ai > bi : a > b;
-    };
-    const changingTask =
-      planBlocks.tasks.filter((t) => t.group === group && completed.includes(t.task)).at(-1)
-        ?.task ?? null;
-    const changed = touchedTests(top, file, workflow, plan);
-    const locked: Array<(typeof changed)[number]> = [];
-    for (const c of changed) {
-      const at = locked.findIndex(
-        (existing) =>
-          path.posix.normalize(existing.test) === path.posix.normalize(c.test) &&
-          sameTestName(existing.name, c.name),
-      );
-      if (at < 0) locked.push(c);
-      else if (isLaterTask(c.task, locked[at]!.task)) locked[at] = c;
-    }
-    const tests = locked.map((c) => ({ test: c.test, name: c.name }));
-    if (tests.length > 0) {
-      const touched = [...new Set(tests.map((t) => t.test))];
-      const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
-      const entries: TakeoverEntry[] =
-        plan === undefined
-          ? []
-          : locked.map((c) => ({
-              test: c.test,
-              name: c.name,
-              from: c.task,
-              task: changingTask,
-              reason: `${step}${group === undefined ? "" : ` in group ${group}`} changed the recorded planned test from TASK ${c.task}${c.text === null ? "" : ` at blob ${c.text}`}`,
-            }));
-      const takeovers = addTakeoverTasks(
-        ctx.cwd,
-        planFile,
-        path.resolve(ctx.cwd, file),
-        entries,
-        ctx.log,
-      );
-      const contradicts = entries.map((e, i) => ({
-        test: e.test,
-        name: e.name,
-        from: e.from,
-        task: e.task,
-        takeover: takeovers[i]!,
-      }));
-      const baselines = locked.map((c) => recordedTestBaseline(c));
-      const handover =
-        takeovers.length === 0
-          ? ""
-          : ` The build assigned takeover TASK ${[...new Set(takeovers)].join(", ")} to rewrite the tests in its tests step.`;
-      const problem = `${named} ${tests.length === 1 ? "differs" : "differ"} from the recorded planned-test baseline. Restore each test's recorded lines before retrying the code step. Other edits to those files stay. ${baselines.join(" ")}${handover} ${takeovers.length === 0 ? "(nothing written)" : "(no code-step row written; the plan and build-takeover rows are recorded)"}`;
-      ctx.log(problem);
-      recordTestLockFriction(top, step, named);
-      ctx.emit({
-        pass: false,
-        reask: agents.length ? { agent: agents[0], artifact: artifacts[0] } : null,
-        problem,
-        touched,
-        tests,
-        contradicts,
-      });
-      return EXIT_TESTS_TOUCHED;
-    }
-  }
-
   // The tests step writes the group's tests: its commit may change those files, its own
   // artifacts and the run's logs only, and add files no CREATE line of the plan names.
   if (workflow === "build" && step === PLAN_TESTS_STEP && commit === "auto") {
@@ -1905,7 +1828,7 @@ async function finish(ctx: RunContext): Promise<number> {
     // Only a per-test lock binds here: an earlier group's test held by its whole file's blob
     // (no line carries its name, or the file was missing) cannot tell this group's own new
     // tests in that file from an edit to it.
-    const locked = touchedTests(top, file, workflow, planText)
+    const locked = touchedTests(top, path.resolve(ctx.cwd, file), workflow, planText, planPath)
       .filter((c) => !c.wholeFile || inGroup.has(c.task))
       .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)));
     const tests = locked.map((c) => ({ test: c.test, name: c.name }));
@@ -1983,6 +1906,86 @@ async function finish(ctx: RunContext): Promise<number> {
     }
   }
 
+  if (workflow === "build" && CODE_STEPS.has(step)) {
+    const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+    const planArg = str(f.plan);
+    const planFile =
+      planArg === undefined
+        ? runPlanPath(path.resolve(ctx.cwd, file))
+        : path.resolve(ctx.cwd, planArg);
+    const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
+    const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
+    const completed = execution?.ok ? doneTasks(execution.text) : [];
+    const planBlocks = parsePlanBlocks(plan ?? "");
+    const taskOrder = new Map(planBlocks.tasks.map((t, index) => [t.task, index]));
+    const isLaterTask = (a: number, b: number): boolean => {
+      const ai = taskOrder.get(a);
+      const bi = taskOrder.get(b);
+      return ai !== undefined && bi !== undefined ? ai > bi : a > b;
+    };
+    const changingTask =
+      planBlocks.tasks.filter((t) => t.group === group && completed.includes(t.task)).at(-1)
+        ?.task ?? null;
+    const changed = touchedTests(top, path.resolve(ctx.cwd, file), workflow, plan, planFile);
+    const locked: Array<(typeof changed)[number]> = [];
+    for (const c of changed) {
+      const at = locked.findIndex(
+        (existing) =>
+          path.posix.normalize(existing.test) === path.posix.normalize(c.test) &&
+          sameTestName(existing.name, c.name),
+      );
+      if (at < 0) locked.push(c);
+      else if (isLaterTask(c.task, locked[at]!.task)) locked[at] = c;
+    }
+    const tests = locked.map((c) => ({ test: c.test, name: c.name }));
+    if (tests.length > 0) {
+      const touched = [...new Set(tests.map((t) => t.test))];
+      const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
+      const entries: TakeoverEntry[] =
+        plan === undefined
+          ? []
+          : locked.map((c) => ({
+              test: c.test,
+              name: c.name,
+              from: c.task,
+              task: changingTask,
+              reason: `${step}${group === undefined ? "" : ` in group ${group}`} changed the recorded planned test from TASK ${c.task}${isGitObjectSha(c.text) ? ` at blob ${c.text}` : ""}`,
+            }));
+      const takeovers = addTakeoverTasks(
+        ctx.cwd,
+        planFile,
+        path.resolve(ctx.cwd, file),
+        entries,
+        ctx.log,
+        planCaps(top, "head"),
+      );
+      const contradicts = entries.map((e, i) => ({
+        test: e.test,
+        name: e.name,
+        from: e.from,
+        task: e.task,
+        takeover: takeovers[i]!,
+      }));
+      const baselines = locked.map((c) => recordedTestBaseline(c));
+      const handover =
+        takeovers.length === 0
+          ? ""
+          : ` The build assigned takeover TASK ${[...new Set(takeovers)].join(", ")} to rewrite the tests in its tests step.`;
+      const problem = `${named} ${tests.length === 1 ? "differs" : "differ"} from the recorded planned-test baseline. Restore each test's recorded lines before retrying the code step. Other edits to those files stay. ${baselines.join(" ")}${handover} ${takeovers.length === 0 ? "(nothing written)" : "(no code-step row written; the plan and build-takeover rows are recorded)"}`;
+      ctx.log(problem);
+      recordTestLockFriction(top, step, named);
+      ctx.emit({
+        pass: false,
+        reask: agents.length ? { agent: agents[0], artifact: artifacts[0] } : null,
+        problem,
+        touched,
+        tests,
+        contradicts,
+      });
+      return EXIT_TESTS_TOUCHED;
+    }
+  }
+
   if (f.docsOnly === true && commit === "auto") {
     addAllButCopied(ctx.cwd);
     const outside = runGit(ctx.cwd, ["diff", "--cached", "--name-only"])
diff --git a/.bkit/core/engine/commands/workflow/tasks.test.ts b/.bkit/core/engine/commands/workflow/tasks.test.ts
index 95b021234..6e0b1c92a 100644
--- a/.bkit/core/engine/commands/workflow/tasks.test.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.test.ts
@@ -1557,4 +1557,132 @@ describe("bkit tasks takeover", () => {
     for (let i = 0; i < 3; i++) recordRed(4, 8 + i, `g4-${i}`);
     expect((await pending()).json.pending).toBeNull();
   });
+
+  const worktreeRoot = path.resolve(__dirname, "../../../../..");
+  const runBoundedTakeover = (
+    entries: Array<{
+      test: string;
+      name: string;
+      from: number;
+      task: number | null;
+      reason: string;
+    }>,
+  ) => {
+    const script = [
+      'import "./.bkit/core/engine/commands/registry.ts";',
+      'import { addTakeoverTasks } from "./.bkit/core/engine/commands/workflow/tasks.ts";',
+      'const entries = JSON.parse(process.env.BKIT_TAKEOVER_ENTRIES ?? "[]");',
+      "try {",
+      "  addTakeoverTasks(process.env.BKIT_REPO_CWD, process.env.BKIT_PLAN_FILE, process.env.BKIT_STATUS_FILE, entries, () => {});",
+      "  process.stdout.write(JSON.stringify({ threw: false }));",
+      "} catch (err) {",
+      "  const message = err instanceof Error ? err.message : String(err);",
+      '  const code = typeof err === "object" && err !== null && "code" in err ? err.code : null;',
+      "  process.stdout.write(JSON.stringify({ threw: true, code, message }));",
+      "}",
+    ].join("\n");
+    return spawnSync(process.execPath, ["--import", "tsx", "--input-type=module", "-e", script], {
+      cwd: worktreeRoot,
+      encoding: "utf-8",
+      timeout: 2000,
+      env: {
+        ...process.env,
+        BKIT_REPO_CWD: cwd,
+        BKIT_PLAN_FILE: path.join(cwd, "plan.md"),
+        BKIT_STATUS_FILE: path.join(cwd, STATUS),
+        BKIT_TAKEOVER_ENTRIES: JSON.stringify(entries),
+      },
+    });
+  };
+
+  it("pack rejects an infeasible multi-file refusal batch without exponential backtracking", () => {
+    setup();
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        bkit: {
+          workflows: {
+            tasks: {
+              maxPerGroup: 5,
+              maxTestsPerGroup: 30,
+              maxTestsPerTask: 6,
+              maxTestFilesPerTask: 3,
+            },
+          },
+        },
+      }),
+    );
+    commit(cwd, "caps");
+    fs.writeFileSync(path.join(cwd, STATUS), "");
+    const singleFileEntries = Array.from({ length: 12 }, (_, i) => ({
+      test: `src/f${String(i + 1).padStart(2, "0")}.test.ts`,
+      name: "single case",
+      from: 1,
+      task: 2,
+      reason: "infeasible multi-file batch",
+    }));
+    const fiveTestFileEntries = Array.from({ length: 3 }, (_, f) =>
+      Array.from({ length: 5 }, (__, j) => ({
+        test: `src/z${String(f + 1).padStart(2, "0")}.test.ts`,
+        name: `five case ${j + 1}`,
+        from: 1,
+        task: 2,
+        reason: "infeasible multi-file batch",
+      })),
+    ).flat();
+    const entries = [...singleFileEntries, ...fiveTestFileEntries];
+    expect(entries).toHaveLength(27);
+    expect(new Set(entries.map((e) => e.test)).size).toBe(15);
+
+    const beforePlan = plan();
+    const beforeStatus = read(path.join(cwd, STATUS));
+    const res = runBoundedTakeover(entries);
+    expect(res.error).toBeUndefined();
+    expect(res.signal).toBeNull();
+    expect(res.status, res.stderr).toBe(0);
+    expect(JSON.parse(res.stdout)).toEqual({
+      threw: true,
+      code: 1,
+      message: expect.stringContaining("takeover allocation conflict"),
+    });
+    expect(plan()).toBe(beforePlan);
+    expect(read(path.join(cwd, STATUS))).toBe(beforeStatus);
+  });
+
+  it("rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking", () => {
+    setup();
+    fs.writeFileSync(path.join(cwd, STATUS), "");
+    const singleFileEntries = Array.from({ length: 14 }, (_, i) => ({
+      test: `src/f${String(i + 1).padStart(2, "0")}.test.ts`,
+      name: "single case",
+      from: 1,
+      task: 2,
+      reason: "default-cap infeasible batch",
+    }));
+    const elevenTestFileEntries = Array.from({ length: 11 }, (_, j) => ({
+      test: "src/z01.test.ts",
+      name: `heavy case ${j + 1}`,
+      from: 1,
+      task: 2,
+      reason: "default-cap infeasible batch",
+    }));
+    const entries = [...singleFileEntries, ...elevenTestFileEntries];
+    expect(entries).toHaveLength(25);
+    expect(new Set(entries.map((e) => e.test)).size).toBe(15);
+
+    const beforePlan = plan();
+    const beforeStatus = read(path.join(cwd, STATUS));
+    const res = runBoundedTakeover(entries);
+    expect(res.error).toBeUndefined();
+    expect(res.signal).toBeNull();
+    expect(res.status, res.stderr).toBe(0);
+    expect(JSON.parse(res.stdout)).toEqual({
+      threw: true,
+      code: 1,
+      message: expect.stringContaining("takeover allocation conflict"),
+    });
+    expect(plan()).toBe(beforePlan);
+    expect(read(path.join(cwd, STATUS))).toBe(beforeStatus);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index 9853f58e0..f59ef7534 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -16,6 +16,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 
 import { parseJson } from "../../shared/json.js";
+import type { TaskCaps } from "../../shared/settings.js";
 import { CommandError, EXIT, type CommandSpec, git, runGit } from "../lib.js";
 import { EXIT_DIFF_FAILED, fetchRemoteRef } from "./branches.js";
 import { decisionFileHeader, decisionItems } from "./open-decision.js";
@@ -366,6 +367,11 @@ export interface TakeoverEntry {
   reason: string;
 }
 
+/** Upper bound on backtracking steps inside `pack` so infeasible batches fail closed promptly. */
+const MAX_PACK_STEPS = 50_000;
+
+const codePointOrder = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
+
 /**
  * Allocates a refusal batch in one group before writing its plan and takeover rows.
  * An open later owner is reused until its test has a red record. New tasks share a
@@ -378,11 +384,12 @@ export function addTakeoverTasks(
   statusPath: string,
   entries: readonly TakeoverEntry[],
   log: (m: string) => void,
+  capsOverride?: TaskCaps,
 ): number[] {
   if (entries.length === 0) return [];
   const original = fs.readFileSync(planFile, "utf-8");
   const plan = parsePlanBlocks(original);
-  const caps = planCaps(cwd);
+  const caps = capsOverride ?? planCaps(cwd);
   const reds = redEntries(statusPath, "build");
   const rows = takeoverRows(statusPath);
   const named = new Set(rows.map((r) => r.task));
@@ -465,7 +472,7 @@ export function addTakeoverTasks(
     if (slots <= 0) return null;
     if (missing.length <= slots) return missing.map((item) => [item]);
     const bins: IndexedTakeover[][] = [];
-    const byFile = [...missing].sort((a, b) => a.entry.test.localeCompare(b.entry.test));
+    const byFile = [...missing].sort((a, b) => codePointOrder(a.entry.test, b.entry.test));
     for (const item of byFile) {
       const bin = bins.find(
         (items) =>
@@ -477,39 +484,56 @@ export function addTakeoverTasks(
       else bins.push([item]);
     }
     if (bins.length <= slots) return bins;
+    const countsByFile = new Map<string, number>();
+    for (const item of byFile) {
+      countsByFile.set(item.entry.test, (countsByFile.get(item.entry.test) ?? 0) + 1);
+    }
+    let minFileSlots = 0;
+    for (const count of countsByFile.values()) {
+      minFileSlots += Math.ceil(count / caps.maxTestsPerTask);
+    }
     if (
       missing.length > slots * caps.maxTestsPerTask ||
-      new Set(byFile.map((item) => item.entry.test)).size > slots * caps.maxTestFilesPerTask
+      minFileSlots > slots * caps.maxTestFilesPerTask
     )
       return null;
     bins.length = 0;
     const failed = new Set<string>();
-    const shape = (items: IndexedTakeover[]) =>
-      JSON.stringify([items.length, [...new Set(items.map((item) => item.entry.test))].sort()]);
+    const shape = (items: IndexedTakeover[], currentFile: string): string => {
+      const files = new Set<string>();
+      for (const item of items) files.add(item.entry.test);
+      return `${items.length}:${files.size}:${files.has(currentFile) ? 1 : 0}`;
+    };
+    let steps = 0;
+    let exhausted = false;
     const place = (index: number): boolean => {
       if (index === byFile.length) return true;
-      const state = JSON.stringify([index, bins.map(shape).sort()]);
-      if (failed.has(state)) return false;
+      if (exhausted || ++steps > MAX_PACK_STEPS) {
+        exhausted = true;
+        return false;
+      }
       const candidate = byFile[index]!;
+      const currentFile = candidate.entry.test;
+      const binShapes = bins.map((bin) => shape(bin, currentFile));
+      const state = `${index}|${[...binShapes].sort(codePointOrder).join(",")}`;
+      if (failed.has(state)) return false;
       const tried = new Set<string>();
-      for (const bin of bins) {
-        const key = shape(bin);
-        if (
-          tried.has(key) ||
-          bin.length === caps.maxTestsPerTask ||
-          (!bin.some((item) => item.entry.test === candidate.entry.test) &&
-            new Set(bin.map((item) => item.entry.test)).size === caps.maxTestFilesPerTask)
-        )
-          continue;
+      for (let i = 0; i < bins.length; i += 1) {
+        const bin = bins[i]!;
+        const key = binShapes[i]!;
+        if (tried.has(key) || bin.length === caps.maxTestsPerTask) continue;
+        if (!key.endsWith(":1") && Number(key.split(":")[1]) === caps.maxTestFilesPerTask) continue;
         tried.add(key);
         bin.push(candidate);
         if (place(index + 1)) return true;
         bin.pop();
+        if (exhausted) return false;
       }
       if (bins.length < slots) {
         bins.push([candidate]);
         if (place(index + 1)) return true;
         bins.pop();
+        if (exhausted) return false;
       }
       failed.add(state);
       return false;
@@ -517,16 +541,21 @@ export function addTakeoverTasks(
     return place(0) ? bins : null;
   };
   let size = groupSize(group);
-  let batches = pack(caps.maxPerGroup - size.tasks);
-  if (size.tests + missing.length > caps.maxTestsPerGroup || batches === null) {
+  let batches =
+    size.tests + missing.length > caps.maxTestsPerGroup
+      ? null
+      : pack(caps.maxPerGroup - size.tasks);
+  if (batches === null) {
     if (existingGroup !== undefined)
       conflict("the open later owners' group cannot hold the whole refusal");
     group = lastGroup + 1;
     size = groupSize(group);
-    batches = pack(caps.maxPerGroup - size.tasks);
+    batches =
+      size.tests + missing.length > caps.maxTestsPerGroup
+        ? null
+        : pack(caps.maxPerGroup - size.tasks);
   }
-  if (size.tests + missing.length > caps.maxTestsPerGroup || batches === null)
-    conflict("the refusal exceeds the configured group or task caps");
+  if (batches === null) conflict("the refusal exceeds the configured group or task caps");
   let text = original;
   let nextTask = Math.max(...plan.tasks.map((t) => t.task));
   for (const batch of batches ?? []) {
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 2e92d1458..aa253bdce 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -3269,7 +3269,7 @@ describe("testBlock — a planned test's own lines, by name and indentation", ()
       const lockRepo = (
         base: string,
         name: string,
-        extra: (blob: string) => object[] = () => [],
+        extra: (blob: string, top: string) => object[] = () => [],
       ) => {
         const top = tmp("bkit-touched-each-");
         const TEST = "src/a.test.ts";
@@ -3290,7 +3290,7 @@ describe("testBlock — a planned test's own lines, by name and indentation", ()
           tests: [{ task: 1, test: TEST, testName: name, state: "red", blob, block: null }],
         };
         const file = path.join(top, "status.jsonl");
-        const rows = [red, ...extra(blob)];
+        const rows = [red, ...extra(blob, top)];
         fs.writeFileSync(file, `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`);
         return (text: string) => {
           expect(text).not.toBe(base);
@@ -3509,26 +3509,59 @@ describe("testBlock — a planned test's own lines, by name and indentation", ()
 
       it("derives a change record's missing block from its after blob: no edit since it is no touch", () => {
         const name = "build: commits a thing";
-        const touched = lockRepo(EACH, name, (blob) => [
-          {
-            type: "step-done",
-            workflow: "build",
-            step: "build-plan-tasks",
-            status: "DONE",
-            group: 1,
-            changedTests: [
-              {
-                task: 1,
-                test: "src/a.test.ts",
-                testName: name,
-                block: null,
-                reason: "needs a new row",
-                blob,
-                after: blob,
-              },
-            ],
-          },
-        ]);
+        const touched = lockRepo(EACH, name, (blob, top) => {
+          fs.writeFileSync(
+            path.join(top, "build-decision-1-1.md"),
+            [
+              "Question: CHANGED_TESTS",
+              "From: summary",
+              "Pause step: 15",
+              "Plan: plan.md",
+              "",
+              `**Q1 — Task 1 \`src/a.test.ts\` \`${name}\`:** Planned test \`src/a.test.ts\` \`${name}\` was modified by a code step (needs a new row). Accept the change?`,
+              "A) Accept — keep the recorded test change",
+              "B) Stop — stop the build and hand over",
+              "Recommended: A) Accept — legacy changedTests approval",
+              "Default if unanswered: the run waits for you",
+              "",
+            ].join("\n"),
+          );
+          return [
+            {
+              type: "step-done",
+              workflow: "build",
+              step: "build-plan-tasks",
+              status: "DONE",
+              group: 1,
+              changedTests: [
+                {
+                  task: 1,
+                  test: "src/a.test.ts",
+                  testName: name,
+                  block: null,
+                  reason: "needs a new row",
+                  blob,
+                  after: blob,
+                },
+              ],
+            },
+            {
+              type: "decision-counts",
+              workflow: "build",
+              at: "2026-11-01T05:10:00Z",
+              file: "build-decision-1-1.md",
+            },
+            {
+              type: "decision-answer",
+              workflow: "build",
+              at: "2026-11-01T05:10:01Z",
+              file: "build-decision-1-1.md",
+              q: 1,
+              answer: "Accept — keep the recorded test change",
+              by: "owner",
+            },
+          ];
+        });
         expect(touched(otherEdit(`${EACH}\n${OTHER.join("\n")}`))).toEqual([]);
         expect(touched(`${EACH.replace("toBe(1)", "toBe(2)")}\n${OTHER.join("\n")}`)).toEqual([
           name,
@@ -3874,21 +3907,60 @@ describe("bkit tests red / green", () => {
     vi.stubEnv("FAKE_EXIT", "1");
     vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
     expect((await red()).code).toBe(0);
-    // A code step changed the test's lines under a BLOCKED line, and its row recorded them.
+    // A code step changed the test's lines under an approved legacy CHANGED_TESTS pause.
     fs.writeFileSync(path.join(cwd, TEST), body(6));
+    fs.writeFileSync(
+      path.join(cwd, "logs/build-decision-1-1.md"),
+      [
+        "Question: CHANGED_TESTS",
+        "From: summary",
+        "Pause step: 15",
+        "Plan: plan.md",
+        "",
+        `**Q1 — Task 1 \`${TEST}\` \`${NAME}\`:** Planned test \`${TEST}\` \`${NAME}\` was modified by a code step (setup). Accept the change?`,
+        "A) Accept — keep the recorded test change",
+        "B) Stop — stop the build and hand over",
+        "Recommended: A) Accept — legacy changedTests approval",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
     fs.appendFileSync(
       path.join(cwd, STATUS),
-      `${JSON.stringify({
-        type: "step-done",
-        workflow: "build",
-        step: "build-plan-tasks",
-        status: "DONE",
-        group: 1,
-        attempt: 1,
-        changedTests: [
-          { task: 1, test: TEST, testName: NAME, block: blockHash(body(6), NAME), reason: "setup" },
-        ],
-      })}\n`,
+      [
+        JSON.stringify({
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-tasks",
+          status: "DONE",
+          group: 1,
+          attempt: 1,
+          changedTests: [
+            {
+              task: 1,
+              test: TEST,
+              testName: NAME,
+              block: blockHash(body(6), NAME),
+              reason: "setup",
+            },
+          ],
+        }),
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
+          answer: "Accept — keep the recorded test change",
+          by: "owner",
+        }),
+      ].join("\n") + "\n",
     );
     const second = await red([], "logs/build-tests-red-1-2.md");
     expect(second.code).toBe(0);
@@ -4322,8 +4394,56 @@ describe("bkit tests red / green", () => {
   describe("tests a code step changed", () => {
     const body = (n: number) =>
       `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(${n});\n});\n`;
+    /** Approve legacy `changedTests` entries through an answered `CHANGED_TESTS` decision. */
+    const approveChanged = (
+      changed: Array<{ task?: number; test: string; testName: string; reason: string }>,
+    ) => {
+      const items = changed.flatMap((c, i) => [
+        `**Q${i + 1} — Task ${c.task ?? 1} \`${c.test}\` \`${c.testName}\`:** Planned test \`${c.test}\` \`${c.testName}\` was modified by a code step (${c.reason}). Accept the change?`,
+        "A) Accept — keep the recorded test change",
+        "B) Stop — stop the build and hand over",
+        "Recommended: A) Accept — legacy changedTests approval",
+        "Default if unanswered: the run waits for you",
+        "",
+      ]);
+      fs.writeFileSync(
+        path.join(cwd, "logs/build-decision-1-1.md"),
+        [
+          "Question: CHANGED_TESTS",
+          "From: summary",
+          "Pause step: 15",
+          "Plan: plan.md",
+          "",
+          ...items,
+        ].join("\n"),
+      );
+      fs.appendFileSync(
+        path.join(cwd, STATUS),
+        [
+          JSON.stringify({
+            type: "decision-counts",
+            workflow: "build",
+            at: "2026-11-01T05:10:00Z",
+            file: "logs/build-decision-1-1.md",
+          }),
+          ...changed.map((_, i) =>
+            JSON.stringify({
+              type: "decision-answer",
+              workflow: "build",
+              at: "2026-11-01T05:10:01Z",
+              file: "logs/build-decision-1-1.md",
+              q: i + 1,
+              answer: "Accept — keep the recorded test change",
+              by: "owner",
+            }),
+          ),
+        ].join("\n") + "\n",
+      );
+    };
     /** A `build-plan-tasks` row carrying `changedTests`, written by the row builder `steps finish` uses. */
-    const codeStepRow = (changed: Array<{ test: string; testName: string; reason: string }>) =>
+    const codeStepRow = (
+      changed: Array<{ task?: number; test: string; testName: string; reason: string }>,
+    ) => {
       writeStepRow(
         cwd,
         {
@@ -4335,7 +4455,7 @@ describe("bkit tests red / green", () => {
           artifacts: [],
           extras: {
             changedTests: changed.map((c) => ({
-              task: 1,
+              task: c.task ?? 1,
               test: c.test,
               testName: c.testName,
               block: blockHash(fs.readFileSync(path.join(cwd, c.test), "utf-8"), c.testName),
@@ -4346,6 +4466,8 @@ describe("bkit tests red / green", () => {
         },
         () => {},
       );
+      approveChanged(changed);
+    };
     /** The red body with one setup line added before its expectation: a change that only adds. */
     const withSetup = (n: number) => body(n).replace("  expect(", "  setup();\n  expect(");
     const provenRed = async () => {
@@ -4405,6 +4527,7 @@ describe("bkit tests red / green", () => {
         },
         () => {},
       );
+      approveChanged([{ test: TEST, testName: NAME, reason: "an added check" }]);
       vi.stubEnv("FAKE_EXIT", "0");
       vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
       const r = await green();
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 890a29bde..d0ec2f080 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -39,7 +39,7 @@ import { parseJson } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
-import { CONFIG_DEFAULTS, readBkitConfig, type TaskCaps } from "../../shared/settings.js";
+import { CONFIG_DEFAULTS, readBkitConfig, taskCaps, type TaskCaps } from "../../shared/settings.js";
 import {
   FILE_FLAG,
   GROUP_FLAG,
@@ -57,10 +57,12 @@ import {
   fenceNeverClosed,
   parsePlanBlocks,
   reuseInventory,
+  spansOf,
   spanValue,
   supersessionInventory,
   type PlanTaskBlock,
 } from "./plan-blocks.js";
+import { decisionFileHeader, decisionItems, type ReadText } from "./open-decision.js";
 import { writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import {
@@ -482,24 +484,144 @@ export interface LockBaseline extends RedTest {
   origin: string | null;
 }
 
+/** Context needed to check whether a retained `changedTests` entry was approved by the owner. */
+export interface LockApprovalContext {
+  top: string;
+  statusFile: string;
+  workflow: string;
+  planText?: string;
+  planFile?: string;
+}
+
+const ACCEPTED_DECISION = /^Accept(?: \(assumed\))?(?:$|[ \t]+—)/;
+
+function changedTestItemMatches(
+  title: string,
+  headLine: string,
+  task: number,
+  test: string,
+  testName: string,
+): boolean {
+  const taskMatch = /\bTask\s+(\d+)\b/i.exec(title) ?? /\bTask\s+(\d+)\b/i.exec(headLine);
+  if (taskMatch === null || Number(taskMatch[1]) !== task) return false;
+  const normTest = path.posix.normalize(test);
+  const titleSpans = spansOf(title);
+  if (titleSpans.length >= 2) {
+    return (
+      path.posix.normalize(titleSpans[0]!) === normTest && sameTestName(titleSpans[1]!, testName)
+    );
+  }
+  const headSpans = spansOf(headLine);
+  if (titleSpans.length === 1) {
+    if (!sameTestName(titleSpans[0]!, testName)) return false;
+    const otherSpans = headSpans.filter((s) => !sameTestName(s, testName));
+    return otherSpans.length === 0 || otherSpans.some((s) => path.posix.normalize(s) === normTest);
+  }
+  if (headSpans.length >= 2) {
+    return (
+      path.posix.normalize(headSpans[0]!) === normTest && sameTestName(headSpans[1]!, testName)
+    );
+  }
+  return title.includes(testName);
+}
+
+function buildChangedTestApprovals(
+  rows: Array<Record<string, unknown>>,
+  approval: LockApprovalContext | undefined,
+): (task: number, test: string, testName: string) => boolean {
+  if (approval === undefined) return () => false;
+  const statusAbs = path.resolve(approval.top, approval.statusFile);
+  const logDir = path.dirname(statusAbs);
+  const startedCount = rows.filter(
+    (r) => r.type === "workflow-started" && r.workflow === approval.workflow,
+  ).length;
+  const run = startedCount > 0 ? startedCount : 1;
+  const decisionPattern = new RegExp(
+    `^${escapeRegExp(approval.workflow)}-decision-${run}-([0-9]+)\\.md$`,
+  );
+  const expectedBeside = path.relative(approval.top, path.join(logDir, "status.jsonl"));
+  const read: ReadText = (rel) => {
+    const abs = rel === expectedBeside ? statusAbs : path.resolve(approval.top, rel);
+    return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+  };
+  const decisionApprovedItems: Array<{ title: string; headLine: string }> = [];
+  if (fs.existsSync(logDir)) {
+    const files = fs
+      .readdirSync(logDir)
+      .map((f) => ({ f, m: decisionPattern.exec(f) }))
+      .filter((x): x is { f: string; m: RegExpExecArray } => x.m !== null)
+      .sort((a, b) => Number(a.m[1]) - Number(b.m[1]));
+    for (const { f } of files) {
+      const rel = path.relative(approval.top, path.join(logDir, f));
+      if (decisionFileHeader(read, rel).Question !== "CHANGED_TESTS") continue;
+      for (const item of decisionItems(read, rel, approval.workflow)) {
+        if (item.rejected || item.decision === null || !ACCEPTED_DECISION.test(item.decision))
+          continue;
+        decisionApprovedItems.push({
+          title: item.title,
+          headLine: item.text.split("\n", 1)[0] ?? "",
+        });
+      }
+    }
+  }
+  const exceptionApproved: Array<{ task: number; test: string; name: string }> = [];
+  const candidatePlanFile =
+    approval.planFile ??
+    (fs.existsSync(runPlanPath(statusAbs)) ? runPlanPath(statusAbs) : undefined);
+  const planText =
+    approval.planText ??
+    (candidatePlanFile !== undefined && fs.existsSync(candidatePlanFile)
+      ? fs.readFileSync(candidatePlanFile, "utf-8")
+      : undefined);
+  if (
+    planText !== undefined &&
+    candidatePlanFile !== undefined &&
+    fs.existsSync(candidatePlanFile)
+  ) {
+    const planRel = repoRel(approval.top, approval.top, candidatePlanFile);
+    const statusRel = repoRel(approval.top, approval.top, statusAbs);
+    for (const s of readTestFirst(planText)) {
+      if (s.kind !== "test" || s.exception === undefined) continue;
+      if (exceptionRefusal(approval.top, planRel, s.exception.lines, statusRel) !== null) continue;
+      for (const t of s.exception.tests) {
+        exceptionApproved.push({ task: s.task, test: path.posix.normalize(t.test), name: t.name });
+      }
+    }
+  }
+  return (task, test, testName) => {
+    const norm = path.posix.normalize(test);
+    if (
+      exceptionApproved.some(
+        (e) => e.task === task && e.test === norm && sameTestName(e.name, testName),
+      )
+    )
+      return true;
+    return decisionApprovedItems.some((it) =>
+      changedTestItemMatches(it.title, it.headLine, task, norm, testName),
+    );
+  };
+}
+
 /**
  * The lock's baseline per planned test, from the status rows in order: every `build-tests-red`
  * entry (a proven red is never replaced by an unproven result for the same lines) and every
- * `changedTests` record of a code step; the latest per key wins. `planned` (the plan-named key
- * set) limits the keys; null keeps them all.
+ * approved `changedTests` record of a code step; the latest per key wins. `planned` (the
+ * plan-named key set) limits the keys; null keeps them all.
  */
 export function lockBaselines(
   rows: Array<Record<string, unknown>>,
   planned: Set<string> | null,
+  approval?: LockApprovalContext,
 ): Map<string, LockBaseline> {
   const out = new Map<string, LockBaseline>();
   /** The newest blob any red recorded per test file (a later tests step's additions included). */
   const newestBlob = new Map<string, string>();
+  let approvedChange: ((task: number, test: string, testName: string) => boolean) | undefined;
   for (const row of rows) {
     if (row.type !== "step-done") continue;
     if (row.step === RED_STEP && typeof row.group === "number") {
       for (const t of redTestsOf(row)) {
-        if (t.blob !== null) newestBlob.set(t.test, t.blob);
+        if (isGitObjectSha(t.blob)) newestBlob.set(t.test, t.blob);
         const key = redKey(t.task, t.test, t.testName);
         if (planned !== null && !planned.has(key)) continue;
         const earlier = out.get(key);
@@ -534,10 +656,12 @@ export function lockBaselines(
       }
     }
     if (CODE_STEPS.has(String(row.step)) && Array.isArray(row.changedTests)) {
+      approvedChange ??= buildChangedTestApprovals(rows, approval);
       for (const c of row.changedTests as Array<Record<string, unknown>>) {
         if (typeof c.task !== "number" || typeof c.test !== "string") continue;
         if (typeof c.testName !== "string") continue;
         if (typeof c.reason !== "string" || c.reason === "") continue;
+        if (!approvedChange(c.task, c.test, c.testName)) continue;
         const key = redKey(c.task, c.test, c.testName);
         if (planned !== null && !planned.has(key)) continue;
         const earlier = out.get(key);
@@ -611,6 +735,7 @@ export function touchedTests(
   file: string,
   workflow: string,
   plan?: string,
+  planFile?: string,
 ): Array<TouchedDetail & { reasons: string[] }> {
   const touched: Array<TouchedDetail & { reasons: string[] }> = [];
   const texts = new Map<string, string | null>();
@@ -621,7 +746,18 @@ export function touchedTests(
     }
     return texts.get(test)!;
   };
-  for (const t of lockBaselines(workflowRows(file, workflow), plannedKeys(plan)).values()) {
+  const statusAbs = path.isAbsolute(file)
+    ? file
+    : fs.existsSync(path.join(top, file))
+      ? path.join(top, file)
+      : path.resolve(file);
+  for (const t of lockBaselines(workflowRows(statusAbs, workflow), plannedKeys(plan), {
+    top,
+    statusFile: statusAbs,
+    workflow,
+    planText: plan,
+    planFile,
+  }).values()) {
     const now = blockHash(textOf(t.test), t.testName);
     const hit = (wholeFile: boolean) =>
       touched.push({
@@ -669,9 +805,13 @@ export function baselineDiff(
   return { additive: d.removed === 0, diff: d.text };
 }
 
-/** The text a recorded blob holds, untrimmed; null when the object store lacks it. */
+/** Strict Git object hash: 40-hex SHA-1 or 64-hex SHA-256. */
+export const isGitObjectSha = (blob: string | null | undefined): blob is string =>
+  typeof blob === "string" && /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/.test(blob);
+
+/** The text a recorded blob holds, untrimmed; null when it is not a SHA or the object store lacks it. */
 function blobText(top: string, blob: string | null): string | null {
-  if (blob === null) return null;
+  if (!isGitObjectSha(blob)) return null;
   const res = spawnSync("git", ["cat-file", "-p", blob], { cwd: top, encoding: "utf-8" });
   return res.status === 0 ? res.stdout : null;
 }
@@ -1067,8 +1207,18 @@ export type TestFirst =
 export const TEST_FIRST = "**TEST FIRST:**";
 export const TEST_EXCEPTION = "**TEST EXCEPTION:**";
 
-/** The plan caps `package.json` `bkit.workflows.tasks` sets for the checkout `cwd` sits in. */
-export const planCaps = (cwd: string): TaskCaps => readBkitConfig(toplevel(cwd)).tasks;
+const asObject = (v: unknown): Record<string, unknown> =>
+  v !== null && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
+
+/** The plan caps `package.json` `bkit.workflows.tasks` sets for the checkout `cwd` sits in (`work` or committed `head`). */
+export function planCaps(cwd: string, side: "work" | "head" = "work"): TaskCaps {
+  const top = toplevel(cwd);
+  if (side === "work") return readBkitConfig(top).tasks;
+  if (!runGit(top, ["cat-file", "-e", "HEAD:package.json"]).ok) return { ...CONFIG_DEFAULTS.tasks };
+  const parsed = parseJson(runGit(top, ["show", "HEAD:package.json"]).stdout);
+  const workflows = parsed.ok ? asObject(asObject(parsed.value).bkit).workflows : undefined;
+  return taskCaps(asObject(workflows).tasks);
+}
 
 /** `ledgers check` on the plan text as plan-check problems: the line absent or unfilled, or each key with no row. */
 function ledgerRowProblems(root: string, text: string): PlanProblem[] {
@@ -2708,7 +2858,13 @@ export const testsCommand: CommandSpec = {
         // retry, a handover or a task added to the group runs only what is left, and an edit
         // to another test of the same file costs no proof. A test whose lines could not be
         // found, and rows from before per-test locking, stand while the whole file is unchanged.
-        const proven = lockBaselines(workflowRows(status, workflow), null);
+        const proven = lockBaselines(workflowRows(status, workflow), null, {
+          top,
+          statusFile: status,
+          workflow,
+          planText,
+          planFile: plan === undefined ? undefined : path.resolve(ctx.cwd, plan),
+        });
         const textOf = (test: string) => {
           const abs = path.join(top, test);
           return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
@@ -3019,8 +3175,21 @@ export const testsCommand: CommandSpec = {
           (resolveGate(top, [BKIT_TEST_FILE_SCRIPT]) === null
             ? `\`${BKIT_TEST_FILE_SCRIPT}\` is not declared in package.json`
             : undefined);
+        const statusPath = statusFile(ctx);
+        const planAbs = plan === undefined ? undefined : path.resolve(ctx.cwd, plan);
+        const approval: LockApprovalContext = {
+          top,
+          statusFile: statusPath,
+          workflow,
+          planText,
+          planFile: planAbs,
+        };
         const changed: Changed[] = [
-          ...lockBaselines(workflowRows(statusFile(ctx), workflow), plannedKeys(planText)).values(),
+          ...lockBaselines(
+            workflowRows(statusPath, workflow),
+            plannedKeys(planText),
+            approval,
+          ).values(),
         ]
           .filter((b) => b.fromChange && b.reasons.length > 0)
           .map((b) => ({
@@ -3064,7 +3233,12 @@ export const testsCommand: CommandSpec = {
           return refusal === undefined ? EXIT.OK : EXIT.NO;
         }
 
-        const reds = redEntries(statusFile(ctx), workflow);
+        const reds = redEntries(statusPath, workflow);
+        const drifted = new Set(
+          touchedTests(top, statusPath, workflow, planText, planAbs).map((c) =>
+            redKey(c.task, c.test, c.name),
+          ),
+        );
         const groupOf = (task: number) => parsed.tasks.find((b) => b.task === task)?.group;
         const landed: Landed[] = [];
         const unproven: Unproven[] = [];
@@ -3165,12 +3339,21 @@ export const testsCommand: CommandSpec = {
                 clearing.cleared.push(`the red for \`${t.test}\` "${t.name}"`);
               else unproven.push({ task: s.task, test: t.test, name: t.name, detail });
             };
-            const red = reds.get(redKey(s.task, t.test, t.name));
+            const key = redKey(s.task, t.test, t.name);
+            const red = reds.get(key);
             if (red === undefined)
               noRed(
                 `no tests step recorded a red for it (\`bkit tests red --group=${groupOf(s.task) ?? "N"}\`)`,
               );
-            else if (red.state === "passed-accepted") {
+            else if (
+              (red.state === "passed-accepted" || RED_PROVEN.has(red.state)) &&
+              drifted.has(key)
+            ) {
+              row.red = "changed";
+              noRed(
+                "the test's lines changed after its recorded red without an approved takeover, CHANGED_TESTS decision or TEST EXCEPTION",
+              );
+            } else if (red.state === "passed-accepted") {
               row.red = red.state;
               landed.push({ task: s.task, test: t.test, name: t.name, reason: red.reason ?? "" });
             } else if (RED_PROVEN.has(red.state)) {
diff --git a/.bkit/core/engine/shared/settings.ts b/.bkit/core/engine/shared/settings.ts
index d77a2a2ec..61993c35a 100644
--- a/.bkit/core/engine/shared/settings.ts
+++ b/.bkit/core/engine/shared/settings.ts
@@ -286,7 +286,7 @@ function buildPublish(raw: unknown): BuildPublish {
 }
 
 /** `bkit.workflows.tasks` read key by key; a missing or invalid key takes its default. */
-function taskCaps(raw: unknown): TaskCaps {
+export function taskCaps(raw: unknown): TaskCaps {
   const set = record(raw);
   const caps = { ...CONFIG_DEFAULTS.tasks };
   for (const k of TASK_CAP_KEYS) if (validCap(set[k])) caps[k] = set[k];
diff --git a/.bkit/version b/.bkit/version
index 174f36768..10058662a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "beb175bb3d2c95d53a292da7dc1d22b481d19820e5d73bce92d4ea8a99c7fb42",
     ".bkit/prompts.md": "584fd60b983b592d27e4cea487470fb959641423753ce5c850d43c66e4daa40e",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "1838b4f33c24ab04ee73ede1682ad823d4fc609f04b1d5211ed4bf98fa4770e4",
+    ".bkit/workflows.md": "d5902ce0f4ca7bd690542c603c97f34354c3ac1ca726f55a84934e3a7266cbee",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 71968516e..a310ef017 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1820,7 +1820,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | --- | --- | --- |
 | Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case or only non-passing cases whose name contains the file's stem — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
-| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state (else listed `unproven`, never a gap, its detail naming the recorded state or that no row exists); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`. The `changed` field reads persisted records for compatibility. |
+| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`. Persisted `changedTests` records apply only when approved by an answered `CHANGED_TESTS` decision or an honoured `TEST EXCEPTION`. |
 | Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
@@ -1831,7 +1831,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
 - **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause.
-- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. A refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within the configured task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
+- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
 - **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-change.yml` showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming the number to change in the form. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
diff --git a/DETAILS.md b/DETAILS.md
index 9a60939ca..36391ed65 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2056 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2057 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 8564a4b95..a5937fa61 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -32,13 +32,13 @@ import { readHolder, resolveMonth, workflowLockPath } from "./locks.js";
 import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraField, nonNegativeInt, positiveInt, readRuns, readStatusRows, readRunsAt, statusFile, str, } from "./status.js";
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
 import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
-import { PLAN_TASKS_STEP, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
+import { PLAN_TASKS_STEP, isGitObjectSha, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
 import { addTakeoverTasks } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
 /** The recorded file blob an agent can inspect while restoring one locked test. */
 function recordedTestBaseline(test) {
     const baseline = test.fromChange ? "recorded change" : "recorded red";
-    return test.text === null
+    return !isGitObjectSha(test.text)
         ? `${codeSpan(test.test)} ${codeSpan(test.name)} has no recorded file blob. Read its TASK ${test.task} red record before restoring it.`
         : `${codeSpan(test.test)} ${codeSpan(test.name)} ${baseline} is blob ${test.text}. Inspect it with \`git show ${test.text}\`.`;
 }
@@ -1478,73 +1478,6 @@ async function finish(ctx) {
             }
         }
     }
-    if (workflow === "build" && CODE_STEPS.has(step)) {
-        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-        const planArg = str(f.plan);
-        const planFile = planArg === undefined
-            ? runPlanPath(path.resolve(ctx.cwd, file))
-            : path.resolve(ctx.cwd, planArg);
-        const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
-        const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
-        const completed = execution?.ok ? doneTasks(execution.text) : [];
-        const planBlocks = parsePlanBlocks(plan ?? "");
-        const taskOrder = new Map(planBlocks.tasks.map((t, index) => [t.task, index]));
-        const isLaterTask = (a, b) => {
-            const ai = taskOrder.get(a);
-            const bi = taskOrder.get(b);
-            return ai !== undefined && bi !== undefined ? ai > bi : a > b;
-        };
-        const changingTask = planBlocks.tasks.filter((t) => t.group === group && completed.includes(t.task)).at(-1)
-            ?.task ?? null;
-        const changed = touchedTests(top, file, workflow, plan);
-        const locked = [];
-        for (const c of changed) {
-            const at = locked.findIndex((existing) => path.posix.normalize(existing.test) === path.posix.normalize(c.test) &&
-                sameTestName(existing.name, c.name));
-            if (at < 0)
-                locked.push(c);
-            else if (isLaterTask(c.task, locked[at].task))
-                locked[at] = c;
-        }
-        const tests = locked.map((c) => ({ test: c.test, name: c.name }));
-        if (tests.length > 0) {
-            const touched = [...new Set(tests.map((t) => t.test))];
-            const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
-            const entries = plan === undefined
-                ? []
-                : locked.map((c) => ({
-                    test: c.test,
-                    name: c.name,
-                    from: c.task,
-                    task: changingTask,
-                    reason: `${step}${group === undefined ? "" : ` in group ${group}`} changed the recorded planned test from TASK ${c.task}${c.text === null ? "" : ` at blob ${c.text}`}`,
-                }));
-            const takeovers = addTakeoverTasks(ctx.cwd, planFile, path.resolve(ctx.cwd, file), entries, ctx.log);
-            const contradicts = entries.map((e, i) => ({
-                test: e.test,
-                name: e.name,
-                from: e.from,
-                task: e.task,
-                takeover: takeovers[i],
-            }));
-            const baselines = locked.map((c) => recordedTestBaseline(c));
-            const handover = takeovers.length === 0
-                ? ""
-                : ` The build assigned takeover TASK ${[...new Set(takeovers)].join(", ")} to rewrite the tests in its tests step.`;
-            const problem = `${named} ${tests.length === 1 ? "differs" : "differ"} from the recorded planned-test baseline. Restore each test's recorded lines before retrying the code step. Other edits to those files stay. ${baselines.join(" ")}${handover} ${takeovers.length === 0 ? "(nothing written)" : "(no code-step row written; the plan and build-takeover rows are recorded)"}`;
-            ctx.log(problem);
-            recordTestLockFriction(top, step, named);
-            ctx.emit({
-                pass: false,
-                reask: agents.length ? { agent: agents[0], artifact: artifacts[0] } : null,
-                problem,
-                touched,
-                tests,
-                contradicts,
-            });
-            return EXIT_TESTS_TOUCHED;
-        }
-    }
     // The tests step writes the group's tests: its commit may change those files, its own
     // artifacts and the run's logs only, and add files no CREATE line of the plan names.
     if (workflow === "build" && step === PLAN_TESTS_STEP && commit === "auto") {
@@ -1575,7 +1508,7 @@ async function finish(ctx) {
         // Only a per-test lock binds here: an earlier group's test held by its whole file's blob
         // (no line carries its name, or the file was missing) cannot tell this group's own new
         // tests in that file from an edit to it.
-        const locked = touchedTests(top, file, workflow, planText)
+        const locked = touchedTests(top, path.resolve(ctx.cwd, file), workflow, planText, planPath)
             .filter((c) => !c.wholeFile || inGroup.has(c.task))
             .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)));
         const tests = locked.map((c) => ({ test: c.test, name: c.name }));
@@ -1640,6 +1573,73 @@ async function finish(ctx) {
             }
         }
     }
+    if (workflow === "build" && CODE_STEPS.has(step)) {
+        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+        const planArg = str(f.plan);
+        const planFile = planArg === undefined
+            ? runPlanPath(path.resolve(ctx.cwd, file))
+            : path.resolve(ctx.cwd, planArg);
+        const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
+        const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
+        const completed = execution?.ok ? doneTasks(execution.text) : [];
+        const planBlocks = parsePlanBlocks(plan ?? "");
+        const taskOrder = new Map(planBlocks.tasks.map((t, index) => [t.task, index]));
+        const isLaterTask = (a, b) => {
+            const ai = taskOrder.get(a);
+            const bi = taskOrder.get(b);
+            return ai !== undefined && bi !== undefined ? ai > bi : a > b;
+        };
+        const changingTask = planBlocks.tasks.filter((t) => t.group === group && completed.includes(t.task)).at(-1)
+            ?.task ?? null;
+        const changed = touchedTests(top, path.resolve(ctx.cwd, file), workflow, plan, planFile);
+        const locked = [];
+        for (const c of changed) {
+            const at = locked.findIndex((existing) => path.posix.normalize(existing.test) === path.posix.normalize(c.test) &&
+                sameTestName(existing.name, c.name));
+            if (at < 0)
+                locked.push(c);
+            else if (isLaterTask(c.task, locked[at].task))
+                locked[at] = c;
+        }
+        const tests = locked.map((c) => ({ test: c.test, name: c.name }));
+        if (tests.length > 0) {
+            const touched = [...new Set(tests.map((t) => t.test))];
+            const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
+            const entries = plan === undefined
+                ? []
+                : locked.map((c) => ({
+                    test: c.test,
+                    name: c.name,
+                    from: c.task,
+                    task: changingTask,
+                    reason: `${step}${group === undefined ? "" : ` in group ${group}`} changed the recorded planned test from TASK ${c.task}${isGitObjectSha(c.text) ? ` at blob ${c.text}` : ""}`,
+                }));
+            const takeovers = addTakeoverTasks(ctx.cwd, planFile, path.resolve(ctx.cwd, file), entries, ctx.log, planCaps(top, "head"));
+            const contradicts = entries.map((e, i) => ({
+                test: e.test,
+                name: e.name,
+                from: e.from,
+                task: e.task,
+                takeover: takeovers[i],
+            }));
+            const baselines = locked.map((c) => recordedTestBaseline(c));
+            const handover = takeovers.length === 0
+                ? ""
+                : ` The build assigned takeover TASK ${[...new Set(takeovers)].join(", ")} to rewrite the tests in its tests step.`;
+            const problem = `${named} ${tests.length === 1 ? "differs" : "differ"} from the recorded planned-test baseline. Restore each test's recorded lines before retrying the code step. Other edits to those files stay. ${baselines.join(" ")}${handover} ${takeovers.length === 0 ? "(nothing written)" : "(no code-step row written; the plan and build-takeover rows are recorded)"}`;
+            ctx.log(problem);
+            recordTestLockFriction(top, step, named);
+            ctx.emit({
+                pass: false,
+                reask: agents.length ? { agent: agents[0], artifact: artifacts[0] } : null,
+                problem,
+                touched,
+                tests,
+                contradicts,
+            });
+            return EXIT_TESTS_TOUCHED;
+        }
+    }
     if (f.docsOnly === true && commit === "auto") {
         addAllButCopied(ctx.cwd);
         const outside = runGit(ctx.cwd, ["diff", "--cached", "--name-only"])
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index 5e2c7dfba..027793250 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -270,18 +270,21 @@ function withTakeoverTask(text, task, n, group, into, rows) {
     lines.splice(endMarker(last) + 1, 0, "", `<!-- bkit:group ${group} start -->`, "", `### TASK GROUP ${group}: ${TAKEOVER_GROUP_TITLE}`, "", ...task, "", `<!-- bkit:group ${group} end -->`);
     return lines.join(eol);
 }
+/** Upper bound on backtracking steps inside `pack` so infeasible batches fail closed promptly. */
+const MAX_PACK_STEPS = 50_000;
+const codePointOrder = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
 /**
  * Allocates a refusal batch in one group before writing its plan and takeover rows.
  * An open later owner is reused until its test has a red record. New tasks share a
  * pending last group when the whole batch fits, or start a new group. Large batches
  * pack tests within the task caps. Returns the task number per entry in input order.
  */
-export function addTakeoverTasks(cwd, planFile, statusPath, entries, log) {
+export function addTakeoverTasks(cwd, planFile, statusPath, entries, log, capsOverride) {
     if (entries.length === 0)
         return [];
     const original = fs.readFileSync(planFile, "utf-8");
     const plan = parsePlanBlocks(original);
-    const caps = planCaps(cwd);
+    const caps = capsOverride ?? planCaps(cwd);
     const reds = redEntries(statusPath, "build");
     const rows = takeoverRows(statusPath);
     const named = new Set(rows.map((r) => r.task));
@@ -353,7 +356,7 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log) {
         if (missing.length <= slots)
             return missing.map((item) => [item]);
         const bins = [];
-        const byFile = [...missing].sort((a, b) => a.entry.test.localeCompare(b.entry.test));
+        const byFile = [...missing].sort((a, b) => codePointOrder(a.entry.test, b.entry.test));
         for (const item of byFile) {
             const bin = bins.find((items) => items.length < caps.maxTestsPerTask &&
                 (items.some((x) => x.entry.test === item.entry.test) ||
@@ -365,38 +368,63 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log) {
         }
         if (bins.length <= slots)
             return bins;
+        const countsByFile = new Map();
+        for (const item of byFile) {
+            countsByFile.set(item.entry.test, (countsByFile.get(item.entry.test) ?? 0) + 1);
+        }
+        let minFileSlots = 0;
+        for (const count of countsByFile.values()) {
+            minFileSlots += Math.ceil(count / caps.maxTestsPerTask);
+        }
         if (missing.length > slots * caps.maxTestsPerTask ||
-            new Set(byFile.map((item) => item.entry.test)).size > slots * caps.maxTestFilesPerTask)
+            minFileSlots > slots * caps.maxTestFilesPerTask)
             return null;
         bins.length = 0;
         const failed = new Set();
-        const shape = (items) => JSON.stringify([items.length, [...new Set(items.map((item) => item.entry.test))].sort()]);
+        const shape = (items, currentFile) => {
+            const files = new Set();
+            for (const item of items)
+                files.add(item.entry.test);
+            return `${items.length}:${files.size}:${files.has(currentFile) ? 1 : 0}`;
+        };
+        let steps = 0;
+        let exhausted = false;
         const place = (index) => {
             if (index === byFile.length)
                 return true;
-            const state = JSON.stringify([index, bins.map(shape).sort()]);
-            if (failed.has(state))
+            if (exhausted || ++steps > MAX_PACK_STEPS) {
+                exhausted = true;
                 return false;
+            }
             const candidate = byFile[index];
+            const currentFile = candidate.entry.test;
+            const binShapes = bins.map((bin) => shape(bin, currentFile));
+            const state = `${index}|${[...binShapes].sort(codePointOrder).join(",")}`;
+            if (failed.has(state))
+                return false;
             const tried = new Set();
-            for (const bin of bins) {
-                const key = shape(bin);
-                if (tried.has(key) ||
-                    bin.length === caps.maxTestsPerTask ||
-                    (!bin.some((item) => item.entry.test === candidate.entry.test) &&
-                        new Set(bin.map((item) => item.entry.test)).size === caps.maxTestFilesPerTask))
+            for (let i = 0; i < bins.length; i += 1) {
+                const bin = bins[i];
+                const key = binShapes[i];
+                if (tried.has(key) || bin.length === caps.maxTestsPerTask)
+                    continue;
+                if (!key.endsWith(":1") && Number(key.split(":")[1]) === caps.maxTestFilesPerTask)
                     continue;
                 tried.add(key);
                 bin.push(candidate);
                 if (place(index + 1))
                     return true;
                 bin.pop();
+                if (exhausted)
+                    return false;
             }
             if (bins.length < slots) {
                 bins.push([candidate]);
                 if (place(index + 1))
                     return true;
                 bins.pop();
+                if (exhausted)
+                    return false;
             }
             failed.add(state);
             return false;
@@ -404,15 +432,20 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log) {
         return place(0) ? bins : null;
     };
     let size = groupSize(group);
-    let batches = pack(caps.maxPerGroup - size.tasks);
-    if (size.tests + missing.length > caps.maxTestsPerGroup || batches === null) {
+    let batches = size.tests + missing.length > caps.maxTestsPerGroup
+        ? null
+        : pack(caps.maxPerGroup - size.tasks);
+    if (batches === null) {
         if (existingGroup !== undefined)
             conflict("the open later owners' group cannot hold the whole refusal");
         group = lastGroup + 1;
         size = groupSize(group);
-        batches = pack(caps.maxPerGroup - size.tasks);
+        batches =
+            size.tests + missing.length > caps.maxTestsPerGroup
+                ? null
+                : pack(caps.maxPerGroup - size.tasks);
     }
-    if (size.tests + missing.length > caps.maxTestsPerGroup || batches === null)
+    if (batches === null)
         conflict("the refusal exceeds the configured group or task caps");
     let text = original;
     let nextTask = Math.max(...plan.tasks.map((t) => t.task));
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 236f255b9..1ec6081ae 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -28,9 +28,10 @@ import { parseJson } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
-import { CONFIG_DEFAULTS, readBkitConfig } from "../../shared/settings.js";
+import { CONFIG_DEFAULTS, readBkitConfig, taskCaps } from "../../shared/settings.js";
 import { FILE_FLAG, GROUP_FLAG, WORKFLOW_FLAG, positiveInt, readStatusRows, readRuns, statusFile, str, } from "./status.js";
-import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
+import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, parsePlanBlocks, reuseInventory, spansOf, spanValue, supersessionInventory, } from "./plan-blocks.js";
+import { decisionFileHeader, decisionItems } from "./open-decision.js";
 import { writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import { REPORT_ENV, reportFailures, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
@@ -282,22 +283,108 @@ export function runPlanPath(statusFile) {
     const logs = path.dirname(statusFile);
     return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
 }
+const ACCEPTED_DECISION = /^Accept(?: \(assumed\))?(?:$|[ \t]+—)/;
+function changedTestItemMatches(title, headLine, task, test, testName) {
+    const taskMatch = /\bTask\s+(\d+)\b/i.exec(title) ?? /\bTask\s+(\d+)\b/i.exec(headLine);
+    if (taskMatch === null || Number(taskMatch[1]) !== task)
+        return false;
+    const normTest = path.posix.normalize(test);
+    const titleSpans = spansOf(title);
+    if (titleSpans.length >= 2) {
+        return (path.posix.normalize(titleSpans[0]) === normTest && sameTestName(titleSpans[1], testName));
+    }
+    const headSpans = spansOf(headLine);
+    if (titleSpans.length === 1) {
+        if (!sameTestName(titleSpans[0], testName))
+            return false;
+        const otherSpans = headSpans.filter((s) => !sameTestName(s, testName));
+        return otherSpans.length === 0 || otherSpans.some((s) => path.posix.normalize(s) === normTest);
+    }
+    if (headSpans.length >= 2) {
+        return (path.posix.normalize(headSpans[0]) === normTest && sameTestName(headSpans[1], testName));
+    }
+    return title.includes(testName);
+}
+function buildChangedTestApprovals(rows, approval) {
+    if (approval === undefined)
+        return () => false;
+    const statusAbs = path.resolve(approval.top, approval.statusFile);
+    const logDir = path.dirname(statusAbs);
+    const startedCount = rows.filter((r) => r.type === "workflow-started" && r.workflow === approval.workflow).length;
+    const run = startedCount > 0 ? startedCount : 1;
+    const decisionPattern = new RegExp(`^${escapeRegExp(approval.workflow)}-decision-${run}-([0-9]+)\\.md$`);
+    const expectedBeside = path.relative(approval.top, path.join(logDir, "status.jsonl"));
+    const read = (rel) => {
+        const abs = rel === expectedBeside ? statusAbs : path.resolve(approval.top, rel);
+        return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+    };
+    const decisionApprovedItems = [];
+    if (fs.existsSync(logDir)) {
+        const files = fs
+            .readdirSync(logDir)
+            .map((f) => ({ f, m: decisionPattern.exec(f) }))
+            .filter((x) => x.m !== null)
+            .sort((a, b) => Number(a.m[1]) - Number(b.m[1]));
+        for (const { f } of files) {
+            const rel = path.relative(approval.top, path.join(logDir, f));
+            if (decisionFileHeader(read, rel).Question !== "CHANGED_TESTS")
+                continue;
+            for (const item of decisionItems(read, rel, approval.workflow)) {
+                if (item.rejected || item.decision === null || !ACCEPTED_DECISION.test(item.decision))
+                    continue;
+                decisionApprovedItems.push({
+                    title: item.title,
+                    headLine: item.text.split("\n", 1)[0] ?? "",
+                });
+            }
+        }
+    }
+    const exceptionApproved = [];
+    const candidatePlanFile = approval.planFile ??
+        (fs.existsSync(runPlanPath(statusAbs)) ? runPlanPath(statusAbs) : undefined);
+    const planText = approval.planText ??
+        (candidatePlanFile !== undefined && fs.existsSync(candidatePlanFile)
+            ? fs.readFileSync(candidatePlanFile, "utf-8")
+            : undefined);
+    if (planText !== undefined &&
+        candidatePlanFile !== undefined &&
+        fs.existsSync(candidatePlanFile)) {
+        const planRel = repoRel(approval.top, approval.top, candidatePlanFile);
+        const statusRel = repoRel(approval.top, approval.top, statusAbs);
+        for (const s of readTestFirst(planText)) {
+            if (s.kind !== "test" || s.exception === undefined)
+                continue;
+            if (exceptionRefusal(approval.top, planRel, s.exception.lines, statusRel) !== null)
+                continue;
+            for (const t of s.exception.tests) {
+                exceptionApproved.push({ task: s.task, test: path.posix.normalize(t.test), name: t.name });
+            }
+        }
+    }
+    return (task, test, testName) => {
+        const norm = path.posix.normalize(test);
+        if (exceptionApproved.some((e) => e.task === task && e.test === norm && sameTestName(e.name, testName)))
+            return true;
+        return decisionApprovedItems.some((it) => changedTestItemMatches(it.title, it.headLine, task, norm, testName));
+    };
+}
 /**
  * The lock's baseline per planned test, from the status rows in order: every `build-tests-red`
  * entry (a proven red is never replaced by an unproven result for the same lines) and every
- * `changedTests` record of a code step; the latest per key wins. `planned` (the plan-named key
- * set) limits the keys; null keeps them all.
+ * approved `changedTests` record of a code step; the latest per key wins. `planned` (the
+ * plan-named key set) limits the keys; null keeps them all.
  */
-export function lockBaselines(rows, planned) {
+export function lockBaselines(rows, planned, approval) {
     const out = new Map();
     /** The newest blob any red recorded per test file (a later tests step's additions included). */
     const newestBlob = new Map();
+    let approvedChange;
     for (const row of rows) {
         if (row.type !== "step-done")
             continue;
         if (row.step === RED_STEP && typeof row.group === "number") {
             for (const t of redTestsOf(row)) {
-                if (t.blob !== null)
+                if (isGitObjectSha(t.blob))
                     newestBlob.set(t.test, t.blob);
                 const key = redKey(t.task, t.test, t.testName);
                 if (planned !== null && !planned.has(key))
@@ -333,6 +420,7 @@ export function lockBaselines(rows, planned) {
             }
         }
         if (CODE_STEPS.has(String(row.step)) && Array.isArray(row.changedTests)) {
+            approvedChange ??= buildChangedTestApprovals(rows, approval);
             for (const c of row.changedTests) {
                 if (typeof c.task !== "number" || typeof c.test !== "string")
                     continue;
@@ -340,6 +428,8 @@ export function lockBaselines(rows, planned) {
                     continue;
                 if (typeof c.reason !== "string" || c.reason === "")
                     continue;
+                if (!approvedChange(c.task, c.test, c.testName))
+                    continue;
                 const key = redKey(c.task, c.test, c.testName);
                 if (planned !== null && !planned.has(key))
                     continue;
@@ -399,7 +489,7 @@ function plannedKeys(plan) {
  * line still names are checked: a name the plan dropped locks nothing. Each result carries the
  * test's task, its current block and the reasons already recorded, for `finish`.
  */
-export function touchedTests(top, file, workflow, plan) {
+export function touchedTests(top, file, workflow, plan, planFile) {
     const touched = [];
     const texts = new Map();
     const textOf = (test) => {
@@ -409,7 +499,18 @@ export function touchedTests(top, file, workflow, plan) {
         }
         return texts.get(test);
     };
-    for (const t of lockBaselines(workflowRows(file, workflow), plannedKeys(plan)).values()) {
+    const statusAbs = path.isAbsolute(file)
+        ? file
+        : fs.existsSync(path.join(top, file))
+            ? path.join(top, file)
+            : path.resolve(file);
+    for (const t of lockBaselines(workflowRows(statusAbs, workflow), plannedKeys(plan), {
+        top,
+        statusFile: statusAbs,
+        workflow,
+        planText: plan,
+        planFile,
+    }).values()) {
         const now = blockHash(textOf(t.test), t.testName);
         const hit = (wholeFile) => touched.push({
             test: t.test,
@@ -454,9 +555,11 @@ export function baselineDiff(top, blob, test, name) {
     const d = lineDiff(was, now);
     return { additive: d.removed === 0, diff: d.text };
 }
-/** The text a recorded blob holds, untrimmed; null when the object store lacks it. */
+/** Strict Git object hash: 40-hex SHA-1 or 64-hex SHA-256. */
+export const isGitObjectSha = (blob) => typeof blob === "string" && /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/.test(blob);
+/** The text a recorded blob holds, untrimmed; null when it is not a SHA or the object store lacks it. */
 function blobText(top, blob) {
-    if (blob === null)
+    if (!isGitObjectSha(blob))
         return null;
     const res = spawnSync("git", ["cat-file", "-p", blob], { cwd: top, encoding: "utf-8" });
     return res.status === 0 ? res.stdout : null;
@@ -806,8 +909,18 @@ export function judgeGreen(cases, want) {
 /** The task field naming a task's tests, and the one recording an accepted missing red. */
 export const TEST_FIRST = "**TEST FIRST:**";
 export const TEST_EXCEPTION = "**TEST EXCEPTION:**";
-/** The plan caps `package.json` `bkit.workflows.tasks` sets for the checkout `cwd` sits in. */
-export const planCaps = (cwd) => readBkitConfig(toplevel(cwd)).tasks;
+const asObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v) ? v : {};
+/** The plan caps `package.json` `bkit.workflows.tasks` sets for the checkout `cwd` sits in (`work` or committed `head`). */
+export function planCaps(cwd, side = "work") {
+    const top = toplevel(cwd);
+    if (side === "work")
+        return readBkitConfig(top).tasks;
+    if (!runGit(top, ["cat-file", "-e", "HEAD:package.json"]).ok)
+        return { ...CONFIG_DEFAULTS.tasks };
+    const parsed = parseJson(runGit(top, ["show", "HEAD:package.json"]).stdout);
+    const workflows = parsed.ok ? asObject(asObject(parsed.value).bkit).workflows : undefined;
+    return taskCaps(asObject(workflows).tasks);
+}
 /** `ledgers check` on the plan text as plan-check problems: the line absent or unfilled, or each key with no row. */
 function ledgerRowProblems(root, text) {
     const r = readPlanRows(root, text);
@@ -2112,7 +2225,13 @@ export const testsCommand = {
                 // retry, a handover or a task added to the group runs only what is left, and an edit
                 // to another test of the same file costs no proof. A test whose lines could not be
                 // found, and rows from before per-test locking, stand while the whole file is unchanged.
-                const proven = lockBaselines(workflowRows(status, workflow), null);
+                const proven = lockBaselines(workflowRows(status, workflow), null, {
+                    top,
+                    statusFile: status,
+                    workflow,
+                    planText,
+                    planFile: plan === undefined ? undefined : path.resolve(ctx.cwd, plan),
+                });
                 const textOf = (test) => {
                     const abs = path.join(top, test);
                     return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
@@ -2399,8 +2518,17 @@ export const testsCommand = {
                     (resolveGate(top, [BKIT_TEST_FILE_SCRIPT]) === null
                         ? `\`${BKIT_TEST_FILE_SCRIPT}\` is not declared in package.json`
                         : undefined);
+                const statusPath = statusFile(ctx);
+                const planAbs = plan === undefined ? undefined : path.resolve(ctx.cwd, plan);
+                const approval = {
+                    top,
+                    statusFile: statusPath,
+                    workflow,
+                    planText,
+                    planFile: planAbs,
+                };
                 const changed = [
-                    ...lockBaselines(workflowRows(statusFile(ctx), workflow), plannedKeys(planText)).values(),
+                    ...lockBaselines(workflowRows(statusPath, workflow), plannedKeys(planText), approval).values(),
                 ]
                     .filter((b) => b.fromChange && b.reasons.length > 0)
                     .map((b) => ({
@@ -2443,7 +2571,8 @@ export const testsCommand = {
                     ctx.log(`test-first not enforced: ${reason}`);
                     return refusal === undefined ? EXIT.OK : EXIT.NO;
                 }
-                const reds = redEntries(statusFile(ctx), workflow);
+                const reds = redEntries(statusPath, workflow);
+                const drifted = new Set(touchedTests(top, statusPath, workflow, planText, planAbs).map((c) => redKey(c.task, c.test, c.name)));
                 const groupOf = (task) => parsed.tasks.find((b) => b.task === task)?.group;
                 const landed = [];
                 const unproven = [];
@@ -2523,9 +2652,15 @@ export const testsCommand = {
                             else
                                 unproven.push({ task: s.task, test: t.test, name: t.name, detail });
                         };
-                        const red = reds.get(redKey(s.task, t.test, t.name));
+                        const key = redKey(s.task, t.test, t.name);
+                        const red = reds.get(key);
                         if (red === undefined)
                             noRed(`no tests step recorded a red for it (\`bkit tests red --group=${groupOf(s.task) ?? "N"}\`)`);
+                        else if ((red.state === "passed-accepted" || RED_PROVEN.has(red.state)) &&
+                            drifted.has(key)) {
+                            row.red = "changed";
+                            noRed("the test's lines changed after its recorded red without an approved takeover, CHANGED_TESTS decision or TEST EXCEPTION");
+                        }
                         else if (red.state === "passed-accepted") {
                             row.red = red.state;
                             landed.push({ task: s.task, test: t.test, name: t.name, reason: red.reason ?? "" });
diff --git a/dist/shared/settings.js b/dist/shared/settings.js
index 6dcd3a137..73e8495f4 100644
--- a/dist/shared/settings.js
+++ b/dist/shared/settings.js
@@ -133,7 +133,7 @@ function buildPublish(raw) {
     };
 }
 /** `bkit.workflows.tasks` read key by key; a missing or invalid key takes its default. */
-function taskCaps(raw) {
+export function taskCaps(raw) {
     const set = record(raw);
     const caps = { ...CONFIG_DEFAULTS.tasks };
     for (const k of TASK_CAP_KEYS)
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 7d0b85d00..7e4c759fd 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2056 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2057 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
@@ -298,7 +298,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_steps["steps<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>37 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tasks["tasks<br/>23 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tasks["tasks<br/>24 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests["tests<br/>127 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>10 symbols · 1 files"]
@@ -390,6 +390,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|17| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|17| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_tasks -->|17| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_roadmap -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
@@ -407,7 +408,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_prs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_roadmap -->|15| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_tasks -->|15| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_install_modules_opencode -->|15| n_bkit_core_engine_install_write
   n_bkit_core_engine_checks_tips_catalogue -->|15| n_bkit_core_engine_checks_tips_detect
diff --git a/docs/testing.md b/docs/testing.md
index 66fc10975..829fbe6c1 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -507,7 +507,7 @@ Each tier lists the rule to follow, then a **Not:** line naming the failure the
 - **Judged by the report, never the exit code:** a misspelled path, a syntax error and an import of unwritten code all exit non-zero, just like a real failure. A red counts when the named test ran and failed, or when its file failed to load: no case carries the planned name, and the report holds no case, or only non-passing cases whose name contains the file's stem (the tests step writes no source, so an import of unwritten code is the expected shape of a red); a green only when it ran and passed.
 - **Test name:** use the name as the runner reports it, or its last segment (`clamp > keeps a value inside the range` → `keeps a value inside the range`).
 - **The red test stays:** every recorded planned test is immutable during code and fix steps, including added setup and formatting. `steps finish` refuses any change with exit 11. Its problem names the recorded red and how to inspect it, and directs the agent to restore the test while preserving source changes. Verify retains `test-loosened` review for existing-test updates before their baseline was recorded and for tests outside the recorded lock.
-- **A later task can take a test over:** its `TEST FIRST` names the same test, and the tests step rewrites it before recording the new baseline. A refused code or fix step allocates the tests it changed together in one group, including an open owner's test. It reuses an eligible open later owner, packs new tasks within the configured caps, and refuses an infeasible allocation without writing. Its reason identifies the refused step, group, original owner and baseline blob. The build records these takeover tests before the next verify, with no owner pause.
+- **A later task can take a test over:** its `TEST FIRST` names the same test, and the tests step rewrites it before recording the new baseline. After checking `bkit.workflows` changes, a refused code or fix step allocates the tests it changed together in one group, including an open owner's test. It reuses an eligible open later pure takeover task, packs new tasks within committed `HEAD` caps, and refuses an infeasible allocation without writing. Its reason identifies the refused step, group, latest owner and validated SHA baseline blob. Persisted `changedTests` records apply only when approved by an answered `CHANGED_TESTS` decision or a human-committed `TEST EXCEPTION`. The build records takeover tests before the next verify, with no owner pause.
 
 ## Design assertions are a dimension, not a lane
 
