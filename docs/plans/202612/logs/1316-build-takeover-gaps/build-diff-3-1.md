diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index 4120d4fab..1539f61a6 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -83,8 +83,8 @@ tools:
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
      - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
      - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
-     - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
-     - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
+       - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
+       - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
      - Lint the file and run it, as for a test you write.
      - Append ``WROTE — TASK {N}: `{file}` `{name}` `` with Bash `echo >>`.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
index db17e6a53..7b221a108 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
@@ -93,7 +93,7 @@ tools:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+   - `not-green` gap, even non-`null`, whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on `Loosened`.
      - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c1428d5fc..2470d6b3d 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1980,7 +1980,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
 - **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause. A planned test that is itself wrong is `test-wrong` and takes the same route: the tests step corrects only what the gap names, without loosening an expectation.
 - **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. A `Fix now` task can take over a test without a row: in a group holding the `fixTask` of a build `decision-answer` row, each open task that takes over an earlier task's test counts as a takeover task, so its group stays pending until its reds are recorded. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
-- **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. Its `problem` also names the takeover route: a change left to the code step, whose refused `steps finish --step=build-plan-tasks` adds a takeover task. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
+- **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. Its `problem` also names the takeover route: a change left to the code step, whose refused `steps finish --step=build-plan-tasks` adds a takeover task. The same route covers Step 9's test-loosened and test-wrong restores. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.plan.tasks`:** up to `bkit.workflows.plan.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.plan.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.plan.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.plan.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-task.yml` (and a legacy `.github/ISSUE_TEMPLATE/bkit-change.yml` not yet migrated to it) showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming each affected file and the number to change. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
 - **Compaction window, `package.json` `bkit.providers.autoCompactWindow`:** whole number from 100,000 to 1,000,000 tokens (default `400000`). Drives the `autoCompactWindow` frontmatter key on rendered Claude `bkit-*` subagent files and the `compaction-window` setup tip. Any other value falls back to `400000`, and `bkit check` reports advisory `bkit-auto-compact-window-invalid`.
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 23c42cb36..60091597a 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -3850,6 +3850,94 @@ describe("bkit tests plan-check", () => {
     expect(await compared()).toEqual(unreadAt(at));
   });
 
+  /** An input as `bkit workflow input` writes it: each part under its own heading. */
+  const writeParts = (...parts: Array<[heading: string, ...lines: string[]]>) =>
+    fs.writeFileSync(
+      path.join(cwd, "input.md"),
+      parts.map(([heading, ...lines]) => `## ${heading}\n\n${lines.join("\n")}\n`).join("\n"),
+    );
+  const PROMPT = "Session Prompt — this run's, newer than everything below";
+  const DESCRIPTION = "Issue description — oldest";
+  const FIRST_COMMENT = "Issue comment — posted 2026-12-28T09:00:00Z";
+  const LAST_COMMENT = "Issue comment — posted 2026-12-29T09:00:00Z";
+  const PLAN_PART = "Plan — docs/plans/202612/1316-x-plan.md — last committed 2026-12-29T10:00:00Z";
+  /** A code block that no line of its part closes. */
+  const LEFT_OPEN = ["The log ends here:", "", "```text", "npm test"];
+
+  it("plan-check still finds a lost criterion after an unclosed fence in an earlier part", async () => {
+    // The open block hides the later criteria, so the check stops at their heading.
+    for (const earlier of [DESCRIPTION, FIRST_COMMENT]) {
+      writeParts(
+        [PROMPT, "Build it."],
+        [earlier, ...LEFT_OPEN],
+        [LAST_COMMENT, "## Success Criteria", "", KEPT, LOST],
+      );
+      const at = lineOf("input.md", "## Success Criteria");
+      converted("## Success Criteria", "", KEPT);
+      expect(await compared(), earlier).toEqual(unreadAt(at));
+      converted("## Success Criteria", "", KEPT, LOST);
+      expect(await compared(), earlier).toEqual(unreadAt(at));
+    }
+  });
+
+  it("plan-check reads the criteria after a session prompt that leaves a code fence open", async () => {
+    writeParts(
+      [PROMPT, ...LEFT_OPEN],
+      [DESCRIPTION, "### Success Criteria", "", KEPT, LOST],
+      [LAST_COMMENT, "```md", "## Success Criteria", "- X y z.", "```"],
+    );
+    // A later block's closing marks end the open one, so the check stops at the hidden heading.
+    const at = lineOf("input.md", "### Success Criteria");
+    converted("## Success Criteria", "", KEPT);
+    expect(await compared()).toEqual(unreadAt(at));
+    converted("## Success Criteria", "", KEPT, LOST);
+    expect(await compared()).toEqual(unreadAt(at));
+  });
+
+  it("plan-check reads the existing plan's criteria after a comment that leaves a code fence open", async () => {
+    writeParts(
+      [PROMPT, "Build it."],
+      [DESCRIPTION, "### Success Criteria", "", "- A criterion the plan replaced."],
+      [FIRST_COMMENT, ...LEFT_OPEN],
+      [PLAN_PART, "# X Implementation Plan", "", "## Success Criteria", "", KEPT, LOST],
+    );
+    // The open block hides the plan's heading, two lines below its title, so the check stops there.
+    const at = lineOf("input.md", "# X Implementation Plan") + 2;
+    converted("## Success Criteria", "", KEPT);
+    expect(await compared()).toEqual(unreadAt(at));
+    converted("## Success Criteria", "", KEPT, LOST);
+    expect(await compared()).toEqual(unreadAt(at));
+  });
+
+  it("plan-check says it could not read an input whose code block holds a line that leaves its list item", async () => {
+    writeParts(
+      [PROMPT, "Build it."],
+      [
+        DESCRIPTION,
+        ...["1. Run the command:", "   ```bash", "npm test", "   ```", ""],
+        ...["## Success Criteria", "", KEPT, LOST],
+      ],
+    );
+    converted("## Success Criteria", "", KEPT);
+    // The hidden heading is the first missed line, counted from the start of the file.
+    const at = lineOf("input.md", "## Success Criteria");
+    expect(await compared()).toEqual(unreadAt(at));
+  });
+
+  it("plan-check says it could not read an input whose code block closes outside its list item", async () => {
+    writeParts(
+      [PROMPT, "Build it."],
+      [
+        DESCRIPTION,
+        ...["- Run the command:", "  ```", "  npm test", "```", ""],
+        ...["## Success Criteria", "", KEPT, LOST],
+      ],
+    );
+    converted("## Success Criteria", "", KEPT);
+    const at = lineOf("input.md", "## Success Criteria");
+    expect(await compared()).toEqual(unreadAt(at));
+  });
+
   it("plan-check ignores a comment that runs on after text or a list marker", async () => {
     converted("## Success Criteria", "", "- A b c. Then d.", "- e");
 
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index 77eef5e59..fc4c5d483 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -84,8 +84,8 @@ maxTurns: 100
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
      - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
      - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
-     - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
-     - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
+       - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
+       - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
      - Lint the file and run it, as for a test you write.
      - Append ``WROTE — TASK {N}: `{file}` `{name}` `` with Bash `echo >>`.
diff --git a/.bkit/core/prompts/bkit-build-plan-verify.md b/.bkit/core/prompts/bkit-build-plan-verify.md
index 77672af2b..bf1b07ff2 100644
--- a/.bkit/core/prompts/bkit-build-plan-verify.md
+++ b/.bkit/core/prompts/bkit-build-plan-verify.md
@@ -94,7 +94,7 @@ maxTurns: 100
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+   - `not-green` gap, even non-`null`, whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on `Loosened`.
      - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index c8d28f912..a8c16d6f3 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -40,3 +40,6 @@
 {"schema":3,"ts":1798629860587,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":40,"lastConfirmed":1798629860587}
 {"schema":3,"ts":1798630350809,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":41,"lastConfirmed":1798630350809}
 {"schema":3,"ts":1798630933383,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":42,"lastConfirmed":1798630933383}
+{"schema":3,"ts":1798631217353,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":43,"lastConfirmed":1798631217353}
+{"schema":3,"ts":1798632081063,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":44,"lastConfirmed":1798632081063}
+{"schema":3,"ts":1798633936877,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":45,"lastConfirmed":1798633936877}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 759c64190..facffa45f 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -12495,7 +12495,7 @@ After an interruption, resume the pending full review within the existing attemp
 `delete-still-referenced` → read each hit:
 **If** the hit is a different thing with the same name → no gap.
 **Else** → `Fixable: true`.
-`not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+`not-green` gap, even non-`null`, whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on `Loosened`.
 **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
 `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
 `Updated tests` section → an existing test the tests step changed. Read its line diff since `base`, or the supplied group diff when its lines could not be read:
diff --git a/.bkit/version b/.bkit/version
index 158c6cb23..c778814e8 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -21,7 +21,7 @@
     ".claude/agents/bkit-build-challenge-2.md": "3e536c3ccd239d6a7b445eb222f863a6c341240001c9f9532e43d5f066d15bef",
     ".claude/agents/bkit-build-install-skills.md": "c1b42440efb961be87b118c4ecc8a15e86140bac52e343bd3cbdc49d2c32ef74",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "8c3e67f0180291f06401f512633d2fa219a8b87faeb8ffca3bfff6e0e5b4fbf0",
-    ".claude/agents/bkit-build-plan-verify.md": "e6f5b58f2fe6a6ea2d386496538f87ade8fb6e77353d164dfe44bc5612a1ed08",
+    ".claude/agents/bkit-build-plan-verify.md": "ed5f5541cf60891ad4de1d817b363c3790f7800bc7170ce2d729adc4685ad52c",
     ".claude/agents/bkit-debug-abort-handover.md": "7bc7f9554dae466f961633ae9e76d7e5269eb35b026f9e3e921b63ff2c437bce",
     ".claude/agents/bkit-debug-failure-diagnose.md": "80202fa0319f0bc51279a1744204a19af1616bd872c7904a80e81ebe26e85bac",
     ".claude/agents/bkit-debug-failure-remediate.md": "f40b49ed3086dc6df2e3c485b61d582bc249ff5f73c8a5fdf0e20ee8e96f224c",
@@ -53,7 +53,7 @@
     ".cursor/agents/bkit-build-challenge-2.md": "af16d94a7c04396b73513affb7942234b68b578c9a67d68083ad6078fc7f04e3",
     ".cursor/agents/bkit-build-install-skills.md": "593b29a9b385763ccc35869ae75b881777455218bd131e74009d6a87649b6c00",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "b909efede2b267e5f783a375952e56ef356f28cc6dd3774292d996b7f9150ead",
-    ".cursor/agents/bkit-build-plan-verify.md": "e9b67c9d6944b208a88b9a1c24c62448fc712fd2e384dc508acb8b56414d1a5a",
+    ".cursor/agents/bkit-build-plan-verify.md": "045ef4121188a1a327e902abb74700574df1ed95ae9d2a02e09ba85c07172d89",
     ".cursor/agents/bkit-debug-abort-handover.md": "a3298314f956a405743b4eee6f79865be654d37097df942ff681ced8feb9120e",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "950754bb906f194549ac4044509cbda0d815a668d62f5f22074a84a13345bdad",
     ".cursor/agents/bkit-debug-failure-remediate.md": "64a3916b9a3578b5952068b5d1591b15cd4fe71db4d10a978778563114728058",
@@ -79,7 +79,7 @@
     ".opencode/agents/bkit-build-challenge-2.md": "9dd7379028d9ec285854970424c9347504e1df17f956e87b2ee2ed864cf116b4",
     ".opencode/agents/bkit-build-install-skills.md": "90abe204ad40a4dd64e19add1f6e9a770ebb05b9b189ded248a4db518dd7a719",
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "c1e7f7132b7be533c2d884b7ebcf4fc9500cb62b30c7bde91f7c7d2f892ca8ff",
-    ".opencode/agents/bkit-build-plan-verify.md": "d3a13c5ff0d10c7b159bfe5d89f1c8eeab2983ca85e363e61d79a99dad64c061",
+    ".opencode/agents/bkit-build-plan-verify.md": "57d0e4358726838f89275512824f107110b713192fd9dd6a2f4d028d3770d6f8",
     ".opencode/agents/bkit-debug-abort-handover.md": "935f2866546155718f9a4eb8c0342c023ba7863aef919c3b96e836f7637f7a97",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "c5d8e8eec32f4cecb8f5acc33bf51d364404e8b462faa5f47f988fd261213053",
     ".opencode/agents/bkit-debug-failure-remediate.md": "306481abac2c72b57ed656fdb74697892ee3d2ef3cb06c872ed9ece6346b6211",
@@ -119,7 +119,7 @@
     ".codex/agents/bkit-build-install-skills.toml": "86541655fa96dd120b1bd36b9ad56d73026ef4bdd12f66d852cb0b0922977095",
     ".codex/agents/bkit-build-plan-current.toml": "ce83f2853bdd28aa84b3755f70ea05333de070b7fa4c4361fb20d99b5bc17b99",
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "bf68491450b27001412325738a89bcdef3a693793e9c95e487e5fbb79f2e42e4",
-    ".codex/agents/bkit-build-plan-verify.toml": "68b54435f29fe4c11c496aa0833bf3216158cd28d23656523570e6824838f172",
+    ".codex/agents/bkit-build-plan-verify.toml": "b5018acaa330ef9d239dcaa4d6b8566607ee636091d80affc9504acc7b582eb5",
     ".codex/agents/bkit-debug-abort-handover.toml": "ab0a8447f9ab5c2e86c2a7f7869bccbd0156a1851096fc7657bb7beeafb4fb1a",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "840abaf2add905b1ccc8a585c1bbae65c961111f1ad9456213d15607c580540d",
     ".codex/agents/bkit-debug-failure-remediate.toml": "e59c05da57f86e98cd68e81f6f16eb00e0f6752378133ee5e93a055e8103baa5",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
     ".bkit/prompts.md": "2e46664793b9b02599cbc766f5f172c2de05572a45f336d608092365760db3c1",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "7b4b372d6c67768517fcfdcd0d783e6418d4fab5ad330ba6e6d290a7b34f365f",
+    ".bkit/workflows.md": "11c112da1da86de7085734ff6827867d0d602cf6ed0ec0a024c0667dc6fb8ab2",
     ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -252,10 +252,10 @@
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
     ".bkit/cli.md": "848122697caef376070405f76c7413cf9ee60d118d615f21c68048a584338b25",
-    ".claude/agents/bkit-build-plan-tests.md": "3bce468073da5e07956968f7647b0e4a22a5c0b5a9403f8c4045d321440ce49b",
-    ".cursor/agents/bkit-build-plan-tests.md": "1138a5afd9f4150460a97131b770eb29a46fdf097b6f2b6c36d1b156b287a8e2",
-    ".opencode/agents/bkit-build-plan-tests.md": "d403044e896f3e743c36081dd8812f7e4d70a10279a0866e3df2f0c7d33aa379",
-    ".codex/agents/bkit-build-plan-tests.toml": "d5c365abe571696f7b11784005a0382f2af9a4e2d807d1b9cd2746aee9d3a8d1",
+    ".claude/agents/bkit-build-plan-tests.md": "7d73c723c88b6b95fe2f3c5e2689d744752016190b01591cd582584bf1fdf3ae",
+    ".cursor/agents/bkit-build-plan-tests.md": "80f3fa8ba08f2d4ad63ba31c9e2c0680b236c210819f66ebc81cf99f509358db",
+    ".opencode/agents/bkit-build-plan-tests.md": "b86d856dbe4fba2edd26430556f6697be8e09a939069bc3bbb36562da632aadb",
+    ".codex/agents/bkit-build-plan-tests.toml": "970db7a6ad5b64284d217c79d44ca4cb576442da7da10e1e7ac7eb732f059dcd",
     ".claude/agents/bkit-build-plan-tasks.md": "482515d70d29253f58cff8b20bcb9ae9c65db65ba839d72cdbe26403e32f77f8",
     ".cursor/agents/bkit-build-plan-tasks.md": "d7e647cd0217f9d89a67d182360ec5148df6c2ed7f9e053dac09be88c21a27cb",
     ".opencode/agents/bkit-build-plan-tasks.md": "1e84a8daed1ab8b5ab29fc4a9e850e99ae09531b3988dfd26f82e19eb190cb86",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index cf42d3094..656c9a3b7 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1980,7 +1980,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
 - **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause. A planned test that is itself wrong is `test-wrong` and takes the same route: the tests step corrects only what the gap names, without loosening an expectation.
 - **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. A `Fix now` task can take over a test without a row: in a group holding the `fixTask` of a build `decision-answer` row, each open task that takes over an earlier task's test counts as a takeover task, so its group stays pending until its reds are recorded. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
-- **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. Its `problem` also names the takeover route: a change left to the code step, whose refused `steps finish --step=build-plan-tasks` adds a takeover task. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
+- **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. Its `problem` also names the takeover route: a change left to the code step, whose refused `steps finish --step=build-plan-tasks` adds a takeover task. The same route covers Step 9's test-loosened and test-wrong restores. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.plan.tasks`:** up to `bkit.workflows.plan.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.plan.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.plan.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.plan.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-task.yml` (and a legacy `.github/ISSUE_TEMPLATE/bkit-change.yml` not yet migrated to it) showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming each affected file and the number to change. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
 - **Compaction window, `package.json` `bkit.providers.autoCompactWindow`:** whole number from 100,000 to 1,000,000 tokens (default `400000`). Drives the `autoCompactWindow` frontmatter key on rendered Claude `bkit-*` subagent files and the `compaction-window` setup tip. Any other value falls back to `400000`, and `bkit check` reports advisory `bkit-auto-compact-window-invalid`.
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index e029de6a8..638fc1464 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -86,8 +86,8 @@ autoCompactWindow: 400000
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
      - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
      - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
-     - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
-     - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
+       - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
+       - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
      - Lint the file and run it, as for a test you write.
      - Append ``WROTE — TASK {N}: `{file}` `{name}` `` with Bash `echo >>`.
diff --git a/.claude/agents/bkit-build-plan-verify.md b/.claude/agents/bkit-build-plan-verify.md
index 1dcbbde36..05dd9e18c 100644
--- a/.claude/agents/bkit-build-plan-verify.md
+++ b/.claude/agents/bkit-build-plan-verify.md
@@ -96,7 +96,7 @@ autoCompactWindow: 400000
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+   - `not-green` gap, even non-`null`, whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on `Loosened`.
      - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index fa2457757..16fd2e32c 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -73,8 +73,8 @@ developer_instructions = """
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
      - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
      - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
-     - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
-     - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
+       - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
+       - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
      - Lint the file and run it, as for a test you write.
      - Append ``WROTE — TASK {N}: `{file}` `{name}` `` with Bash `echo >>`.
diff --git a/.codex/agents/bkit-build-plan-verify.toml b/.codex/agents/bkit-build-plan-verify.toml
index 858139864..e4ee01950 100644
--- a/.codex/agents/bkit-build-plan-verify.toml
+++ b/.codex/agents/bkit-build-plan-verify.toml
@@ -83,7 +83,7 @@ developer_instructions = """
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+   - `not-green` gap, even non-`null`, whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on `Loosened`.
      - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index ac66c1a79..b5fa60834 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -83,8 +83,8 @@ tools:
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
      - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
      - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
-     - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
-     - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
+       - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
+       - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
      - Lint the file and run it, as for a test you write.
      - Append ``WROTE — TASK {N}: `{file}` `{name}` `` with Bash `echo >>`.
diff --git a/.cursor/agents/bkit-build-plan-verify.md b/.cursor/agents/bkit-build-plan-verify.md
index e1611b2ff..1b88828d2 100644
--- a/.cursor/agents/bkit-build-plan-verify.md
+++ b/.cursor/agents/bkit-build-plan-verify.md
@@ -93,7 +93,7 @@ tools:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+   - `not-green` gap, even non-`null`, whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on `Loosened`.
      - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index a9ebf9d45..4e9fc0da1 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -84,8 +84,8 @@ tools:
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
      - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
      - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
-     - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
-     - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
+       - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
+       - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
      - Lint the file and run it, as for a test you write.
      - Append ``WROTE — TASK {N}: `{file}` `{name}` `` with Bash `echo >>`.
diff --git a/.opencode/agents/bkit-build-plan-verify.md b/.opencode/agents/bkit-build-plan-verify.md
index 62b5f88d1..6b1d879db 100644
--- a/.opencode/agents/bkit-build-plan-verify.md
+++ b/.opencode/agents/bkit-build-plan-verify.md
@@ -94,7 +94,7 @@ tools:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+   - `not-green` gap, even non-`null`, whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on `Loosened`.
      - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 355127042..386309097 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1252,3 +1252,4 @@
 {"schema":3,"ts":1798599033840,"firstTs":1798599033840,"updates":1,"kind":"decision","key":"1316-interrupted-takeover-keeps-step-7-fallback","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"status":"ACTIVE","type":"workflow","category":"workflow","summary":"A takeover interrupted inside another group's tests resumes at Step 7 of the takeover group, and its rows do not record a return group.","rationale":"The owner accepted this with the plan of #1316 (Task 4) in managed run #1147 on 2026-12-30: https://github.com/cbartens/bkit/issues/1316#issuecomment-8205065360","alternatives":"Record the calling step and group on the takeover rows, so that resume returns to them.","decided":{"by":"owner"}}
 {"schema":3,"ts":1798619614177,"firstTs":1798619614177,"updates":1,"kind":"decision","key":"1316-plan-check-reads-markdown-with-marked","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1316#issuecomment-8214780884",".bkit/core/engine/commands/workflow/tests.ts","package.json"],"status":"ACTIVE","type":"technical","category":"workflow","summary":"`bkit tests plan-check` reads Markdown with the package `marked`, not with a reader of its own.","description":"`marked` is a runtime dependency with an exact version. A short reader over its tokens gives the headings and items that the plan check compares. One rule stays bkit's own: a `Success Criteria` heading after a code block without its own end is reported as `could not read the input`.","rationale":"The owner answered \"Q67 A\" in the manager's chat of managed run #1147 on 2026-12-30. Six checks of the hand-written reader found 1, 1, 1, 1, 2 and 7 gaps, each rarer than the last (`Decision order` steps 5 and 6).","alternatives":"Keep the hand-written reader and accept or repair its rare gaps.","decided":{"by":"owner"}}
 {"schema":3,"ts":1798628860858,"firstTs":1798628860858,"updates":1,"kind":"decision","key":"1316-plan-check-reader-limits-accepted-missed-heading-needs-hash","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1316#issuecomment-8218551392",".bkit/core/engine/commands/workflow/tests.ts","docs/plans/202612/logs/1316-build-takeover-gaps/build-decision-1-10.md"],"status":"ACTIVE","type":"technical","category":"workflow","summary":"The reader of `bkit tests plan-check` keeps three known limits, and a missed heading counts only when its line has a `#`.","description":"Two forms refuse a good plan: a closed code block that quotes a `Success Criteria` heading with a comment on the same line, and one that quotes the heading and holds a line that only looks like the opening of another block. One form passes a lost condition: a criteria section indented as a whole by four spaces, which Markdown reads as code. A bold line such as `- **Success criteria:**` is no missed heading.","rationale":"accepted by owner: \"Q70 A\" in the manager's chat of managed run #1147 on 2026-12-30, for Task 8 of 1316-build-takeover-gaps, step 8, verify attempt 9 (`Decision order` step 6). None of 376 stored files has one of the three forms, and three rounds of fixes each turned up new rare forms.","alternatives":"Repair both refusals in one more round, or accept them without the `#` condition.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798633104167,"firstTs":1798633104167,"updates":1,"kind":"decision","key":"1316-plan-check-stops-at-an-open-code-block","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1316#issuecomment-8220285818","https://github.com/cbartens/bkit/issues/1316#issuecomment-8220253080",".bkit/core/engine/commands/workflow/tests.ts"],"status":"ACTIVE","type":"technical","category":"tooling","summary":"The plan check stops with \"could not read the input\" when an open code block in any part of the build input hides a later criteria heading or owner decision.","description":"`tests plan-check --input` does not read the parts of the build input on their own. Someone closes the block, and the check runs again. The three planned tests on an open fence in an earlier part expect this message.","rationale":"The owner answered \"Q72 A\" in the manager's chat of managed run #1147 on 2026-12-30. Reading by parts accepted a plan that lost a criterion when a comment quoted an earlier input in a block that was never closed (Decision order step 1, Smallest change).","alternatives":"Read each part on its own with an extra rule about the order of the parts, or accept both faults as known limits.","decided":{"by":"owner"}}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index c36fbe381..fed8ecb2f 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -529,3 +529,5 @@
 {"schema":3,"ts":1798612529449,"firstTs":1798608047935,"updates":2,"kind":"failure","key":"plan-check-misses-a-fence-that-opens-after-a-list-marker","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":["https://github.com/cbartens/bkit/issues/1316",".bkit/core/engine/commands/workflow/tests.ts","docs/plans/202612/logs/1316-build-takeover-gaps/build-plan-gaps-remediate-2-3-log.md"],"category":"correctness","severity":"MEDIUM","summary":"tests plan-check --input does not see a code fence that opens right after a list marker, so its closing fence hides every later Success Criteria heading","description":"markdownBlocks passes the line with its list marker to nextFence. For the input `- ```js` / `  x` / `  ``` ` the first line is read as text and the closing fence as an opening one, so a later Success Criteria section is not compared and a plan that lost a criterion passes. A fence in a quote also stays open after the quote ends.","remediation":"Fixed: markdownBlocks reads fences on the text inside the open containers and ends a fence with its list item or quote. Test: `plan-check ends a code fence with the quote or list item it opens in`.","status":"CLOSED"}
 {"schema":3,"ts":1798616426916,"firstTs":1798616426916,"updates":1,"kind":"failure","key":"second-used-up-verify-pause-refuses-its-own-gap-items","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["https://github.com/cbartens/bkit/issues/1316",".bkit/core/engine/commands/workflow/decisions.ts",".bkit/core/engine/commands/workflow/open-decision.ts",".bkit/core/workflows/bkit-build.md"],"category":"workflow","severity":"MEDIUM","summary":"At a second used-up verify pause, a decision file with one question per gap can never pass `decisions check`","description":"Decision Pause step 2 of bkit-build.md asks for one question per verify gap. When an earlier pause of the same loop and group had already met the limit, `decisions counts` (repeatStop in decisions.ts) always builds the loop question with the options Try again and Stop. `itemProblem` in open-decision.ts refuses that loop question as soon as the file holds an item, with the message that it was built for a different question count, and running `decisions counts` again gives the same result. Seen in the #1316 build at group 2, verify attempt 5.","remediation":"Let one of the two give way: accept gap items beside a Stop loop question, or have the workflow text and `decisions counts` say that a repeated used-up pause takes no items.","status":"OPEN"}
 {"schema":3,"ts":1798622507907,"firstTs":1798622507907,"updates":1,"kind":"failure","key":"gate-changed-test-file-ends-before-its-last-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["https://github.com/cbartens/bkit/issues/1316","scripts/gate/bkit-gate-changed.test.mjs","scripts/ci/bkit-test-limits.mjs"],"category":"testing","severity":"LOW","summary":"One run of scripts/gate/bkit-gate-changed.test.mjs ended without its last tests, so `bkit tests green` reported two passing tests as not run","description":"Seen once in the #1316 build on 2026-12-30 in a cloud container, in `bkit tests green` for group 2, attempt 7. The run ended after 114 seconds and its report held no entry for the last planned tests. The same file, unchanged, then passed 28 of 28 on its own (118 seconds) and passed in a second `bkit tests green`. The limit of 180 seconds was not reached. The cause is unknown; `--test-force-exit` is a candidate that nobody has checked.","remediation":"Find out why the runner ended early, for example by running the file repeatedly with and without `--test-force-exit`. Then make a cut-off run fail as such instead of reporting tests as not run.","status":"OPEN"}
+{"schema":3,"ts":1798631925548,"firstTs":1798631925548,"updates":1,"kind":"failure","key":"1316-plan-check-unclosed-quoted-input-passes-a-lost-criterion","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["https://github.com/cbartens/bkit/issues/1316",".bkit/core/engine/commands/workflow/tests.ts"],"category":"tooling","severity":"LOW","summary":"`tests plan-check --input` accepts a plan that lost a criterion when a comment quotes an earlier build input in a code block that Markdown does not close","description":"Each part of the input is read from its part heading to the next, so a quoted `## Issue comment` heading starts a new part and the quoted `Success Criteria` section wins. It needs a quoted input inside a block that is never closed, or one that an unrelated open block in the same part hides. The reader of commit 36164f29 reported such an input as unreadable. A never-closed quote has the same shape as an open block before a real part, which the planned tests require to be read.","remediation":"Decide whether a part heading that breaks the order `workflow input` writes (a comment older than the one before it) makes the input unreadable.","status":"OPEN"}
+{"schema":3,"ts":1798633766700,"firstTs":1798631925548,"updates":2,"kind":"failure","key":"1316-plan-check-unclosed-quoted-input-passes-a-lost-criterion","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["https://github.com/cbartens/bkit/issues/1316",".bkit/core/engine/commands/workflow/tests.ts"],"category":"tooling","severity":"LOW","summary":"`tests plan-check --input` accepts a plan that lost a criterion when a comment quotes an earlier build input in a code block that Markdown does not close","description":"Each part of the input is read from its part heading to the next, so a quoted `## Issue comment` heading starts a new part and the quoted `Success Criteria` section wins. It needs a quoted input inside a block that is never closed, or one that an unrelated open block in the same part hides. The reader of commit 36164f29 reported such an input as unreadable. A never-closed quote has the same shape as an open block before a real part, which the planned tests require to be read.","remediation":"Fixed: the code that read each part of the input on its own is gone, and the plan check reads the whole input again (owner's answer \"Q72 A\", https://github.com/cbartens/bkit/issues/1316#issuecomment-8220285818).","status":"CLOSED"}
