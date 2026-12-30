diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-convert.md b/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
index 5dc417cb2..2faf1679c 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
@@ -72,6 +72,7 @@ tools:
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
    - Carry over every input end state and test in order. You may tighten them, never weaken them.
+   - Copy each Success Criteria line and `Decided (owner …)` line word for word, quoting one a newer comment replaced under `### Dropped` with its link.
    - Mark up to two risky assumptions, names or revision `Dropped` items inline with `[check this first]`, and omit missing sections.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the Context plan caps (`bkit.workflows.plan.tasks`: tasks and total `TEST FIRST` tests).
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md
index 184c2ce19..0e414f020 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -93,7 +93,7 @@ tools:
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+   - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index 24097dfaf..4eff09599 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -93,7 +93,7 @@ tools:
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+   - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index f06abbb5c..4120d4fab 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -80,8 +80,9 @@ tools:
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
 5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
-   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
-     - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
+   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
+     - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
+     - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
      - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
      - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
index b07b9fae4..db17e6a53 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
@@ -93,6 +93,8 @@ tools:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
+   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+     - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → an existing test the tests step changed. Read its line diff since `base`, or the supplied group diff when its lines could not be read:
@@ -120,7 +122,7 @@ tools:
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
+    - Set `Loosened` = tests logged `test-loosened` or `test-wrong` at `Fixable: true`, as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
@@ -134,7 +136,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 Failures: <count of Fixable lines under ## Identified Gaps Log>
 Fixable: true | false
 Tasks: <the task numbers you judged satisfied, comma-separated; none when there are none>
-Loosened: <the tests logged test-loosened at Fixable: true, each as `{file}` `{name}`, comma-separated; none when there are none>
+Loosened: <tests logged test-loosened or test-wrong at Fixable: true, each as `{file}` `{name}`, comma-separated; none if none>
 
 <!-- verdict:end -->
 
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 34afe9cd8..87392863b 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -231,7 +231,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - A fixable gap → options `Accept` and `Fix now`, with a recommendation per item.
      - `forbids it` gap: hard blocker; title it with its one file and rule; `Fix now` adds opt-out.
      - A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) → write a hard blocker titled `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when untasked. State `{change}` on `{file}` in plain English, with options `Accept` and `Fix now` (where `Fix now` approves that change) and `Recommended: none — only you can approve a sensitive-file change`. In an active managed run, the manager may answer `Fix now` with `--words` and `--evidence` only when the edit carries out an earlier owner decision (never CI workflows or environment files).
-     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
+     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, `test-wrong`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per listed location.
@@ -597,6 +597,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```bash
    "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
    ```
+   **If** `CONVERTED` is held → add `--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
    - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
@@ -604,7 +605,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
 2. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-convert.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
-   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"`.
+   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md" --input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md` (if present), `docs/templates/bkit-plan.md`.
    Create or Update: `docs/plans/{YYYYMM}/{FID}-plan.md`.
 3. Finish, then re-run sub-step 1 with `CONVERTED` = true:
@@ -916,10 +917,10 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters progress --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG}
    ```
    Hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`. Set `{TREND_FLAG}` = `--trend={FIX_TREND}` when `FIX_TREND` is non-empty, else empty.
-2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore these tests with sub-steps below; no fixer runs this round. Each is a `test-loosened` (lost an expectation) or `test-wrong` (looks in the wrong place) gap, `Fixable: true`, and no code step rewrites a planned test:
    1. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-tests.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
-      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
-      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
+      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened` or `test-wrong`: `{VERIFY_LOOSENED}`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`.
       Update: the tests named, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
    2. Record the restore. The command reads the group's `TEST FIRST` files from the plan and commits the diff:
       ```bash
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index aef6b91c0..d02b41f7c 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -230,7 +230,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - A fixable gap → options `Accept` and `Fix now`, with a recommendation per item.
      - `forbids it` gap: hard blocker; title it with its one file and rule; `Fix now` adds opt-out.
      - A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) → write a hard blocker titled `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when untasked. State `{change}` on `{file}` in plain English, with options `Accept` and `Fix now` (where `Fix now` approves that change) and `Recommended: none — only you can approve a sensitive-file change`. In an active managed run, the manager may answer `Fix now` with `--words` and `--evidence` only when the edit carries out an earlier owner decision (never CI workflows or environment files).
-     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
+     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, `test-wrong`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per listed location.
@@ -596,6 +596,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```bash
    "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
    ```
+   **If** `CONVERTED` is held → add `--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
    - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
@@ -603,7 +604,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
 2. **Subagent:** Invoke `@bkit-build-plan-convert` using `spawn_agent` tool (`fork_turns: "none"`):
-   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"`.
+   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md" --input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md` (if present), `docs/templates/bkit-plan.md`.
    Create or Update: `docs/plans/{YYYYMM}/{FID}-plan.md`.
 3. Finish, then re-run sub-step 1 with `CONVERTED` = true:
@@ -915,10 +916,10 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters progress --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG}
    ```
    Hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`. Set `{TREND_FLAG}` = `--trend={FIX_TREND}` when `FIX_TREND` is non-empty, else empty.
-2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore these tests with sub-steps below; no fixer runs this round. Each is a `test-loosened` (lost an expectation) or `test-wrong` (looks in the wrong place) gap, `Fixable: true`, and no code step rewrites a planned test:
    1. **Subagent:** Invoke `@bkit-build-plan-tests` using `spawn_agent` tool (`fork_turns: "none"`):
-      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
-      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
+      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened` or `test-wrong`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`.
       Update: the tests named, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
    2. Record the restore. The command reads the group's `TEST FIRST` files from the plan and commits the diff:
       ```bash
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 106282be6..11a75a79b 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -426,7 +426,7 @@ Run the deepest declared local gate, or one test file to record a red and audit
 | `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers, 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
-| `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.plan.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
+| `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--input` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.plan.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
 
 ### `workflows`
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 53f6f7aaa..71b16e5d9 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -426,7 +426,7 @@ Run the deepest declared local gate, or one test file to record a red and audit
 | `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers, 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
-| `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.plan.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
+| `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--input` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.plan.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
 
 ### `workflows`
 
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index add77cfe8..9d175a225 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -409,13 +409,13 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 <!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
-| `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.plan.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
+| `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.plan.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Copies each Success Criteria line and `Decided (owner …)` line word for word, quoting one a newer comment replaced under `### Dropped`, because the supplied check refuses a plan that lost one. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
 | `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. Maps every plan task group to the `.agents/skills/<skill>/SKILL.md` paths its tasks use (`## Skills by Group`), which the group's brief lists for the build agents to read. |
-| `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` accepts the exact `tests/fixtures/` files an open task of the group names on a `CREATE` / `UPDATE` line and refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
+| `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` accepts the exact `tests/fixtures/` files an open task of the group names on a `CREATE` / `UPDATE` line and refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. Re-invoked with the tests verify named → restores each `test-loosened` one, and corrects each `test-wrong` one without loosening an expectation. |
 | `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
-| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Production and first reviews stay full with unchanged model, effort and turn pins; disabled candidate observations stay observational under `## Review Coverage` (fresh checks vs retained evidence bound to its actual source report, source revision and applicability reason, plus unchanged affected contracts and docs), cannot tick tasks or complete production verification, and persist any uncertain expansion as a pending full review that resumes full within the existing attempt allowance and Decision Pause contract until a matching completed full report clears it. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because they are answered once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; an adversarial-only spelling that needs a deliberate guard circumvention → `Notes`, no gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it (an explicitly named requirement stays a gap when unmet); `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
-| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
+| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Production and first reviews stay full with unchanged model, effort and turn pins; disabled candidate observations stay observational under `## Review Coverage` (fresh checks vs retained evidence bound to its actual source report, source revision and applicability reason, plus unchanged affected contracts and docs), cannot tick tasks or complete production verification, and persist any uncertain expansion as a pending full review that resumes full within the existing attempt allowance and Decision Pause contract until a matching completed full report clears it. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; a `not-green` gap whose code meets the task but whose test looks in the wrong place → `test-wrong`, named on the `Loosened` line for the tests step, and `Fixable: false` when an earlier verify of the group logged it; `Unproven` tests → `Notes`, no gap, because they are answered once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; an adversarial-only spelling that needs a deliberate guard circumvention → `Notes`, no gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it (an explicitly named requirement stays a gap when unmet); `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
+| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. `test-loosened` and `test-wrong` gaps are skipped, because the tests step fixes them. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
 | `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.plan.tasks` caps the workflow passes in Context (never a status) — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
 | `bkit-build-challenge-2` | Same as `-1` — security lens (`Goal` adds `unnamed-attacker`; `Evidence` names location only, never an exploit payload); effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
 | `bkit-build-test-proof` | Single-pass independent reviewer of Step 15's sealed untrusted evidence packet (`build-unproven-evidence-{RUN}.md`) for unproven planned tests. Has no `Bash` tool; judges each test's pre-fix replay failure or historical diff against the plan's `fails on` clause and emits `REPLAY_PROVEN`, `HISTORY_EQUIVALENT`, or `OWNER_REQUIRED` bound to the packet's `evidenceHash`. `bkit tests replay --apply` verifies every verdict against receipts and live hashes fail-closed. |
diff --git a/.bkit/core/.bkit/trackers.md b/.bkit/core/.bkit/trackers.md
index 2f75bdb37..fe5a8a84c 100644
--- a/.bkit/core/.bkit/trackers.md
+++ b/.bkit/core/.bkit/trackers.md
@@ -170,6 +170,7 @@ Workflows read an issue's body and comments (`bkit issues text`), never its titl
 **Change shape syntax** (the plan keeps it word for word):
 
 - Success Criteria: <=5 bullets, each an observable outcome.
+- Open Questions & Assumptions: record an owner's decision as `**Decided (owner, {YYYY-MM-DD}):** {decision}`. A plan converted at build start keeps each such line.
 - Edge Cases: `| Scenario | Expected Behavior |`.
 - Derived Test Matrix: `| Test description | Type | Target file |` in the issue; the plan form is the four columns `Test description | Type | Target file | Task`, with `Task` last. Type = the lowest tier that exercises the test, named as in `docs/testing.md`. Exactly one task covers each row.
 - Tasks, in build order, as task group and task blocks (`docs/templates/bkit-plan.md` § Agent Execution Runbook), sized by `package.json` `bkit.workflows.plan.tasks`:
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 0e74d345c..c1569732f 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -807,7 +807,7 @@ Verdict-bearing agents with a meaningful "addressable" middle state use the 3-wa

<!-- prettier-ignore -->
 | Agent | `Verdict` values | Routing |
 | --- | --- | --- |
 | `@bkit-build-plan-current` | PASS / CONCERNS / FAIL | PASS → Step 6. CONCERNS / FAIL → Step 6 too — advisory only: recorded on the `step-done` row, posted to the tracker with `Affected`, echoed as a console advisory, never blocking. The findings flow into Step 7: `@bkit-build-plan-tasks` reads `build-plan-current.md` and treats it as fact about the codebase, the plan as intent. Build never revises the plan file — that belongs to `/bkit-plan`, whose own close re-stamps the anchor. Never invokes `@bkit-plan-update`. |
-| `@bkit-build-plan-verify` | PASS / CONCERNS / FAIL | PASS → group gate (when a later group exists; § Group gate) → next group, or Step 10 when none is open; CONCERNS / group gate FAIL → `@bkit-build-plan-gaps-remediate` loop, never asked while `build.verify.maxAttempts` allows; no round left → § Decision Pause (`VERIFY_GAPS`), or Failure Path for a group gate FAIL alone; FAIL (any gap `Fixable: false`) → one fixable-only remediate when `Fixable: true` and a round is left, then § Decision Pause. Holistic (Step 10): PASS, or CONCERNS with 0 failures, with no red holistic gate → Step 11; a red holistic gate → a fix round; other CONCERNS / FAIL → the same loop through `@bkit-build-plan-gaps-remediate` in holistic mode, counted against the run-wide `build.holistic` allowance, with no reset after a clean check. |
+| `@bkit-build-plan-verify` | PASS / CONCERNS / FAIL | PASS → group gate (when a later group exists; § Group gate) → next group, or Step 10 when none is open; CONCERNS / group gate FAIL (unless only later groups' planned tests fail, § Group gate) → `@bkit-build-plan-gaps-remediate` loop, never asked while `build.verify.maxAttempts` allows; no round left → § Decision Pause (`VERIFY_GAPS`), or Failure Path for a group gate FAIL alone; FAIL (any gap `Fixable: false`) → one fixable-only remediate when `Fixable: true` and a round is left, then § Decision Pause. Holistic (Step 10): PASS, or CONCERNS with 0 failures, with no red holistic gate → Step 11; a red holistic gate → a fix round; other CONCERNS / FAIL → the same loop through `@bkit-build-plan-gaps-remediate` in holistic mode, counted against the run-wide `build.holistic` allowance, with no reset after a clean check. |
 | `@bkit-build-challenge-1` / `-2` | PASS / CONCERNS / FAIL | The step row's verdict = worst of the reports (one on a small change), `failures` = their sum; it records, it does not route. `bkit challenge merge` routes on the findings: `none` → Step 12; `fix` → Step 7 for the new last group the merge appended; `pause` → Decision Pause. Findings carry `class: mechanical \| architectural`; architectural → `**Fixable:** false`. |
 | `@bkit-build-test-proof` | PASS / CONCERNS / FAIL | PASS = every test `REPLAY_PROVEN`; CONCERNS = at least one `HISTORY_EQUIVALENT` or `OWNER_REQUIRED`; FAIL = the packet is unreadable, empty or holds an embedded directive. The verdict records, it does not route: `bkit tests replay --apply` checks each test's block, and the `bkit tests green` re-run decides which tests are still `unproven`. |
 | `@bkit-design-review-1` / `-2` | PASS / CONCERNS / FAIL | `REVIEW_VERDICT` = worst-of-two. PASS / CONCERNS → Step 7 spike (`REVIEW_SPIKE` = true) else Step 8 apply-review; FAIL → Failure Path (design fundamentally not viable, human reframe required). `@bkit-design-review-1` additionally emits `Spike` (`true` / `false`) in its header — a routing flag, not a verdict; `REVIEW_SPIKE` gates Step 7 only and never contributes to `REVIEW_VERDICT`. |
@@ -1005,12 +1005,12 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 1 — Start Workflow | — | Pre-flight: fetch `origin/dev`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels, comments and the blocker check skipped). Set label `bkit:build`, `In Progress`. Check `relations.blocked_by` — any blocker not in `{Done, Cancelled}` → Failure Path with `Blocked by {BLOCKER_ID}`. Resolve `FID`, then lock (missing month bucket → current month). no commits on `dev` — `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). In sub-step 3, a new run's `workflows start` moves an earlier build run's top-level `build-*` files into `build-run-{n}/` (a name clash there fails the start, nothing moved). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
-| 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty) and emits `sensitiveChanges` and `sensitiveConfirmed`; when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. When `sensitiveChanges` is non-empty and `sensitiveConfirmed` is false, Step 4 `PLAN_REVIEW` lists those exact changes as owner-only (`Recommended: none — only you can approve a sensitive-file change`) even when `build.plan.ask` is false or headless, and an owner `Accept` carries `approvedSensitive` (`bkit decisions answers`) into Steps 7, 8, 9, 10, and 14 across resumes. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
+| 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs with `--input` = `build-input-{RUN}.md`, which refuses a converted plan that lost a Success Criteria line or a `Decided (owner …)` line (problem `accepted`), here and in the converter's own check. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty) and emits `sensitiveChanges` and `sensitiveConfirmed`; when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. When `sensitiveChanges` is non-empty and `sensitiveConfirmed` is false, Step 4 `PLAN_REVIEW` lists those exact changes as owner-only (`Recommended: none — only you can approve a sensitive-file change`) even when `build.plan.ask` is false or headless, and an owner `Accept` carries `approvedSensitive` (`bkit decisions answers`) into Steps 7, 8, 9, 10, and 14 across resumes. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. Maps new and permanent SKILL.md paths per group. Gate 6 checks the installed list and the per-group mapping as separate items. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. Briefs supply Skills to read; workers read files and log SKILL — read:. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | Audits the group's planned tests with `tests green`, reviews its diff from the group start, and ticks satisfied tasks through `steps finish --plan --green`. PASS checks the plan and runs the group gate when a later group exists. `loops next --loop=verify` then routes `continue` to Step 7, `fix` to shared Step 9, `pause` to Decision Pause and `failure` to Failure Path. The engine owns allowances, skipped-gate state and progress. Production group reviews stay full; disabled candidate observations cannot tick tasks or complete production verification, keep retained evidence at its actual source revision, and persist any pending full review so `status resume` restarts full within the existing attempt allowance until a matching completed full report clears it. |
-| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` | Serves verify and holistic loops. `loops next` restores attempt, gate verdict, loosened tests, scope, repeatLine and gateCommand without routing the resume read. Verify restores loosened tests through the tests writer first. The fixer reads the relevant report and prior logs, including owner sensitive-file decisions, and receives the engine's gate command on a red gate. Verify writes `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; holistic writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`. Both finish at Step 9. The post-fix engine route sends progress to Step 8 for verify or Step 7 for holistic, and no progress to Decision Pause. The post-fix route measures source and plan edits from the preceding step's base, so intermediate commits count, and a missing baseline or failed comparison exits 2 even when `Fixed` is 0. A completed matching repair outranks an older `Gate rerun` for the same group and both answer paths, and a later check starts a new round. Only the tests loop pauses early on a `stuck` or `worse` trend, and only with `ask` on; with `ask` off it goes on to a raised fix round. `repeatLine` is empty or `Repeat tests: {names}`, and a resume returns it unchanged. `bkit decisions route` is the only allowance grant. Holistic remediation reads the newest brief (`build-brief-{group}-{n}.md`, highest `{n}`) of each group a gap names, when present. |
+| 8 — Plan Verify | `@bkit-build-plan-verify` | Audits the group's planned tests with `tests green`, reviews its diff from the group start, and ticks satisfied tasks through `steps finish --plan --green`. PASS checks the plan and runs the group gate when a later group exists. `loops next --loop=verify` then routes `continue` to Step 7 (also for a gate red only on later groups' tests, § Group gate), `fix` to shared Step 9, `pause` to Decision Pause and `failure` to Failure Path. The engine owns allowances, skipped-gate state and progress. Production group reviews stay full; disabled candidate observations cannot tick tasks or complete production verification, keep retained evidence at its actual source revision, and persist any pending full review so `status resume` restarts full within the existing attempt allowance until a matching completed full report clears it. |
+| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` | Serves verify and holistic loops. `loops next` restores attempt, gate verdict, loosened tests, scope, repeatLine and gateCommand without routing the resume read. Verify sends `test-loosened` and `test-wrong` tests to the tests writer first. The fixer reads the relevant report and prior logs, including owner sensitive-file decisions, and receives the engine's gate command on a red gate. Verify writes `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; holistic writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`. Both finish at Step 9. The post-fix engine route sends progress to Step 8 for verify or Step 7 for holistic, and no progress to Decision Pause. The post-fix route measures source and plan edits from the preceding step's base, so intermediate commits count, and a missing baseline or failed comparison exits 2 even when `Fixed` is 0. A completed matching repair outranks an older `Gate rerun` for the same group and both answer paths, and a later check starts a new round. Only the tests loop pauses early on a `stuck` or `worse` trend, and only with `ask` on; with `ask` off it goes on to a raised fix round. `repeatLine` is empty or `Repeat tests: {names}`, and a resume returns it unchanged. `bkit decisions route` is the only allowance grant. Holistic remediation reads the newest brief (`build-brief-{group}-{n}.md`, highest `{n}`) of each group a gap names, when present. |
 | 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode) | Reviews the full feature and cross-group integration without running tests. Writes `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`; `steps finish --plan` ticks satisfied tasks. The holistic gate runs every round from the latest passing gate or fix snapshot, falling back to the feature base. `loops next --loop=holistic` routes clean completion to Step 11, fixes to shared Step 9, pauses to Decision Pause and unexpected verdicts to Failure Path. A completed holistic fix resumes at Step 7 to execute any takeover group before verification. Production holistic reviews stay full with unchanged gate ordering; disabled candidate observations stay observational and resume any pending full review within `build.holistic.maxAttempts` and § Decision Pause until a matching completed full report clears it. |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --round={CHALLENGE_ROUND} --artifact=tmp/bkit-diff-{FID}.md` writes the feature's own changes since round 1 (each file the branch's own commits or a hand-resolved merge changed since round 1, diffed against the feature's start commit, so nothing a `dev` merge brought in), open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH` / `CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck` / `worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. After `steps finish`, `bkit loops next --loop=tests` routes `continue` to Step 15, `fix` to Step 13 and `pause` to § Decision Pause; `failure` enters Failure Path. The engine derives round allowances and progress from persisted rows. |
@@ -1953,11 +1953,11 @@ Build does not run the live tier (post-merge `bkit-tests-live` canary). Every `b
 
 ### Group gate
 
-Build Step 8 runs `bkit:gate:static-unit` on the files the group changed (`tests run --changed-since={GROUP_BASE}`; the whole suite runs once, at Step 12) after every group but the last, once `@bkit-build-plan-verify` passes. Red → Step 9 under `build.verify.maxAttempts`, like a verify gap; the next group never starts on a broken tree. The last group skips it, because Steps 10 + 12 follow.
+Build Step 8 runs `bkit:gate:static-unit` on the files the group changed (`tests run --changed-since={GROUP_BASE}`; the whole suite runs once, at Step 12) after every group but the last, once `@bkit-build-plan-verify` passes. Red → Step 9 under `build.verify.maxAttempts`, like a verify gap; the next group never starts on a broken tree, with the one exception under **Strict** below. The last group skips it, because Steps 10 + 12 follow.
 
 - **Orchestrator-owned:** agent gate runs (execute, gaps-remediate, verify) are self-reported in their logs; the group gate writes a `build-group-gate` row (`verdict`, `scope`), so a skipped gate is visible.
 - **Unit tier only:** includes the coverage floor where the consumer chains one into `bkit:gate:static-unit`, never integration. Integration runs once, at Step 12, then again at pre-push and in CI before anything merges. A group gate that re-ran the whole suite would multiply its cost by the group count, so it tests only the group's own changes, while unit tests import the same code and catch most breaks a later group would hit. Cost: an integration-only break surfaces at Step 12 against the whole diff, fixed by the Steps 13-14 diagnose and fix rounds; the failing test names the area.
-- **Strict, no exceptions:** the end of a group is where a build can stop (verify budget exhausted, session lost, `/bkit-ship` resume) → it must hold a tree that passes the unit gate. No expected-red declaration. A red gate is an ordering defect (signature change split from callers, deletion before replacement, tests deferred to a later task): `@bkit-plan-generate` orders its groups to keep every group gate green, putting the tasks in one group when it cannot. A red gate whose failing tests also fail on the base commit is not an ordering defect of the branch: the pause says so and recommends `Stop`, the owner fixes `dev` (adopt mode: merges `dev` into the branch) and resumes, and the resume re-runs the gate.
+- **Strict, no exceptions:** the end of a group is where a build can stop (verify budget exhausted, session lost, `/bkit-ship` resume) → it must hold a tree that passes the unit gate. No expected-red declaration. One exception: after a clean verify, a gate red only on tests that unticked tasks of later groups name in `TEST FIRST` (takeovers included) starts no fix round, and `loops next` prints `continue`. Those tests must pass in the later group's gate, or in the holistic gate when that group is the last. Tests are matched by file and name; no named failing test, a cut failing-test list or any other failing test starts a fix round. Otherwise a red gate is an ordering defect (signature change split from callers, deletion before replacement, tests deferred to a later task): `@bkit-plan-generate` orders its groups to keep every group gate green, putting the tasks in one group when it cannot. A red gate whose failing tests also fail on the base commit is not an ordering defect of the branch: the pause says so and recommends `Stop`, the owner fixes `dev` (adopt mode: merges `dev` into the branch) and resumes, and the resume re-runs the gate.
 
 ### Test-first
 
@@ -1969,7 +1969,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and accepts the exact `tests/fixtures/` files the group's open tasks name on `CREATE` / `UPDATE` lines, and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case, or only non-passing cases whose name contains the file's stem while the run's printed output names none of the file's planned tests — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, absent from a report of only file-named cases while the output names a planned test, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
 | Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row; a planned test of another group whose lines changed is listed `unproven` too); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`; a missing test file under an honoured `TEST EXCEPTION` is no gap). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped; in a keyed ledger only each key's current row counts) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `enforced`, `plan`, `verdict`, `gaps`, `alreadyLanded`, `unproven`, `updated`, `takenOver` and `log`. A persisted `changedTests` record is never approved; only an honoured `TEST EXCEPTION` field allows a changed test. |
-| Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
+| Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`, except one whose code meets `DONE WHEN` and the matrix row but whose test looks in the wrong place → `test-wrong`, routed as `test-loosened` is; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → automatic `bkit tests replay`, `@bkit-build-test-proof` review, `bkit tests replay --apply`, `steps finish --step=build-test-proof`, and re-run `bkit tests green`; tests proved `red-replayed` clear automatically with no `TEST EXCEPTION`, and any remaining `unproven` items enter one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test (`Accept` writes a `TEST EXCEPTION`). Asked once per run. |
 
 - **The report, never the exit code:** a misspelled path, a syntax error, and an import of unwritten code all exit non-zero like a real failure; a test-name filter matching nothing exits 0 with the test skipped. Only the named test's own outcome counts, except that when no case carries the planned name and the report holds no case, or every case is non-passing with a name containing the file's stem and the run's printed output names none of the file's planned tests, the file is `red-not-loaded` (per-runner commands: `docs/testing.md` § Test first): the tests step writes no source, so an import of unwritten code is the expected shape of a red.
@@ -1978,8 +1978,8 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
   - the title is the first argument of the curried call: the text before it, spaces ignored, ends with `)(` or a backtick and `(`, on its line or, when the title opens its line, on the line before;
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
-- **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause.
-- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
+- **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause. A planned test that is itself wrong is `test-wrong` and takes the same route: the tests step corrects only what the gap names, without loosening an expectation.
+- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. A `Fix now` task can take over a test without a row: in a group holding the `fixTask` of a build `decision-answer` row, each open task that takes over an earlier task's test counts as a takeover task, so its group stays pending until its reds are recorded. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
 - **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. Its `problem` also names the takeover route: a change left to the code step, whose refused `steps finish --step=build-plan-tasks` adds a takeover task. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.plan.tasks`:** up to `bkit.workflows.plan.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.plan.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.plan.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.plan.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-task.yml` (and a legacy `.github/ISSUE_TEMPLATE/bkit-change.yml` not yet migrated to it) showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming each affected file and the number to change. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index c26f406da..a59007f75 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -5932,3 +5932,73 @@ describe("fix-loop tier raising and trend recording (#1192)", () => {
     expect(step2).toContain("`LOOP_CHOSE` = `A) Stop`");
   });
 });
+
+describe("a planned test that is itself wrong", () => {
+  const prompt = (name: string) =>
+    fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/prompts", `${name}.md`), "utf-8");
+
+  it("verify sends a wrong planned test back to the tests step", () => {
+    const verify = prompt("bkit-build-plan-verify").split("\n");
+    const wrong = verify.filter((line) => line.includes("test-wrong"));
+    const first = wrong.find((line) => /test-wrong:[^\n]*Fixable: true/.test(line));
+    expect(String(first), "no first-time test-wrong log line").toContain("`Loosened`");
+    expect(
+      wrong.some((line) => /earlier[^\n]*`test-wrong`[^\n]*Fixable: false/.test(line)),
+      "a repeated test-wrong does not go to the owner",
+    ).toBe(true);
+    // The header line holds both labels.
+    expect(verify.find((line) => line.includes("Set `Loosened` ="))).toContain("test-wrong");
+    expect(verify.find((line) => line.startsWith("Loosened: "))).toContain("test-wrong");
+
+    const build = workflow("build");
+    const route = stepBody(build, /Step 9 —/).split("\n");
+    const restore = route.find((line) => line.includes("`VERIFY_LOOSENED` != `none`"));
+    expect(restore).toContain("test-wrong");
+    expect(restore).toContain("test-loosened");
+    const context = route.find((line) => line.includes("`{VERIFY_LOOSENED}`"));
+    expect(context).toContain("`test-wrong`");
+    expect(context).toContain("`test-loosened`");
+    const unfixable = section(build, /Decision Pause/)
+      .split("\n")
+      .find((line) => line.includes("Any unfixable gap"));
+    expect(unfixable).toContain("`test-wrong`");
+
+    const writer = prompt("bkit-build-plan-tests")
+      .split("\n")
+      .find((line) => line.includes("asks you to restore tests"));
+    expect(writer).toContain("`test-wrong`");
+  });
+
+  it("the fixer skips a wrong planned test", () => {
+    const skip = prompt("bkit-build-plan-gaps-remediate")
+      .split("\n")
+      .find((line) => line.includes("Skip each gap logged `test-loosened`"));
+    expect(skip).toContain("`test-wrong`");
+  });
+});
+
+describe("accepted conditions at Plan Convert", () => {
+  it("Step 4 compares a converted plan with its input", () => {
+    const build = workflow("build");
+    const step4 = section(build, /Step 4 — Plan Convert/);
+    const flag = '--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"';
+    const convert = step4.indexOf("Invoke `@bkit-build-plan-convert`");
+    // The engine's own check takes it only for a converted plan.
+    const own = step4
+      .slice(0, convert)
+      .split("\n")
+      .filter((line) => line.includes(flag));
+    expect(own.length, "Step 4 passes no --input").toBeGreaterThan(0);
+    for (const line of own) expect(line).toContain("`CONVERTED`");
+    expect(commandLines(step4, "tests plan-check")[0]).not.toContain("--input=");
+    // The converter's check command takes it too.
+    expect(
+      step4
+        .slice(convert)
+        .split("\n")
+        .find((line) => line.includes("Check command:")),
+    ).toContain(flag);
+    for (const line of commandLines(section(build, /Decision Pause/), "tests plan-check"))
+      expect(line).not.toContain("--input=");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts b/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
index 23ae34cfa..2f8e8ef0c 100644
--- a/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
@@ -208,3 +208,229 @@ it("same-attempt holistic gate rerun accepts both rows and updates the gate arti
   expect(artifact).toContain("Gate recovered");
   expect(artifact).not.toContain("First gate failure");
 });
+
+const PLAN = "docs/plans/202611/1-gate-rerun-plan.md";
+const GROUP_STEP = "build-group-gate-1";
+type FailingCase = { file: string; name: string };
+/** The test group 2's open task names; the gate reports it as `{file} > {name}`. */
+const LATER: FailingCase = { file: "src/gate.test.ts", name: "later suite > gate assertion" };
+
+const planTask = (n: number, file: string, name: string, box = " ") =>
+  [
+    `<!-- bkit:task ${n} start -->`,
+    `- [${box}] **TASK ${n}:** a task`,
+    "  - **DONE WHEN:** passes",
+    "  - **TEST FIRST:**",
+    `    - \`${file}\` \`${name}\` fails`,
+    `<!-- bkit:task ${n} end -->`,
+  ].join("\n");
+const planGroup = (n: number, ...tasks: string[]) =>
+  [
+    `<!-- bkit:group ${n} start -->`,
+    `### TASK GROUP ${n}: group`,
+    ...tasks,
+    `<!-- bkit:group ${n} end -->`,
+  ].join("\n");
+
+/** A build whose group 1 verify is recorded and whose group gate is red on `failing`. */
+function redGroupGate(failing: FailingCase[], verify: object = { verdict: "PASS" }) {
+  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-group-gate-")));
+  dirs.push(cwd);
+  const env = {
+    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_"))),
+    BKIT_ENGINE_JOURNAL: "off",
+  };
+  const git = (...args: string[]) => {
+    const result = spawnSync(
+      "git",
+      ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", ...args],
+      { cwd, env, encoding: "utf-8" },
+    );
+    expect(result.status, result.stderr).toBe(0);
+  };
+  git("init", "-q", "-b", "feat/1-gate-rerun");
+  git("-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init");
+  fs.mkdirSync(path.join(cwd, LOG), { recursive: true });
+  fs.mkdirSync(path.join(cwd, "tmp"), { recursive: true });
+  fs.writeFileSync(path.join(cwd, "tmp/failing.json"), JSON.stringify(failing));
+  fs.writeFileSync(
+    path.join(cwd, "package.json"),
+    JSON.stringify({ scripts: { [GATE]: "exit 23", "bkit:gate:changed": 'node gate.mjs "$@"' } }),
+  );
+  fs.writeFileSync(
+    path.join(cwd, "gate.mjs"),
+    [
+      'import fs from "node:fs";',
+      'import path from "node:path";',
+      'const failing = JSON.parse(fs.readFileSync("tmp/failing.json", "utf-8"));',
+      'const xml = (s) => s.replaceAll(">", "&gt;");',
+      'const cases = failing.map((c) => `<testcase name="${xml(c.name)}" file="${c.file}"><failure message="red"/></testcase>`);',
+      'if (cases.length === 0) cases.push(\'<testcase name="passes" file="src/ok.test.ts"/>\');',
+      'fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "gate.xml"), `<testsuite tests="${cases.length}" failures="${failing.length}">${cases.join("")}</testsuite>`);',
+      "process.exit(1);",
+    ].join("\n"),
+  );
+  fs.writeFileSync(path.join(cwd, ".gitignore"), "docs/plans/\ntmp/\n");
+  fs.writeFileSync(path.join(cwd, "feature.ts"), "export const version = 1;\n");
+  git("add", ".gitignore", "package.json", "gate.mjs", "feature.ts");
+  git("-c", "commit.gpgsign=false", "commit", "-qm", "declare consumer gates");
+  fs.writeFileSync(
+    path.join(cwd, PLAN),
+    [
+      "# Plan",
+      planGroup(1, planTask(1, "src/own.test.ts", "own case")),
+      planGroup(
+        2,
+        planTask(2, LATER.file, "gate assertion"),
+        planTask(3, "src/done.test.ts", "done case", "x"),
+      ),
+    ].join("\n\n") + "\n",
+  );
+  const append = (...rows: object[]) =>
+    fs.appendFileSync(
+      path.join(cwd, STATUS),
+      rows.map((row) => JSON.stringify(row) + "\n").join(""),
+    );
+  append(
+    { type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z", run: 1 },
+    {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-verify",
+      at: "2026-11-01T00:01:00Z",
+      status: "DONE",
+      attempt: 1,
+      group: 1,
+      ...verify,
+    },
+  );
+  const run = (...args: string[]) => {
+    const result = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
+      cwd,
+      env,
+      encoding: "utf-8",
+      timeout: tierTimeouts(true).testTimeout,
+    });
+    expect(result.error, result.stderr).toBeUndefined();
+    expect(result.stdout, `CLI exit ${result.status}: ${result.stderr}`).not.toBe("");
+    return { ...result, json: JSON.parse(result.stdout) };
+  };
+  const gate = () => {
+    const result = run(
+      "tests",
+      "run",
+      `--gate=${GATE}`,
+      "--log=tmp/gate.log",
+      `--artifact=${LOG}/build-group-gate-1-1.md`,
+      "--fid=1-gate-rerun",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      `--step=${GROUP_STEP}`,
+      "--attempt=1",
+      "--changed-since=HEAD^",
+      `--since-pass-of=${GROUP_STEP},${GROUP_STEP}-fix`,
+    );
+    expect(result.status, result.stderr).toBe(1);
+  };
+  /** The gate's last `test-run` row, as the engine wrote it. */
+  const gateRow = () =>
+    fs
+      .readFileSync(path.join(cwd, STATUS), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line))
+      .filter((row) => row.type === "test-run" && row.step === GROUP_STEP)
+      .at(-1);
+  const next = () => {
+    const result = run(
+      "loops",
+      "next",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--loop=verify",
+      "--group=1",
+      "--outbox=tmp",
+      "--bkit=bkit",
+    );
+    expect(result.status, result.stderr).toBe(0);
+    return result.json as { next: string; gateVerdict: string; pauseQuestion: string | null };
+  };
+  /** A pause answered by running the gate again. */
+  const pauseForRerun = () => {
+    const file = `${LOG}/build-decision-1-1.md`;
+    fs.writeFileSync(path.join(cwd, file), "From: verify\nGroup: 1\n");
+    const at = "2026-11-01T00:02:00Z";
+    append(
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at,
+        file,
+        q: 1,
+        answer: "Try again",
+        by: "rerun",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-decision",
+        at,
+        status: "DONE",
+        route: "retry",
+        artifacts: [file],
+      },
+    );
+  };
+  gate();
+  return { gate, gateRow, next, pauseForRerun };
+}
+
+it("a gate red only on a later group's tests goes on to that group", () => {
+  const { gate, gateRow, next, pauseForRerun } = redGroupGate([LATER]);
+  expect(gateRow()).toMatchObject({
+    verdict: "FAIL",
+    failedTests: [`${LATER.file} > ${LATER.name}`],
+  });
+  expect(next()).toMatchObject({ next: "continue", gateVerdict: "FAIL", pauseQuestion: null });
+
+  // The same holds for the gate run again after a pause.
+  pauseForRerun();
+  gate();
+  expect(next()).toMatchObject({ next: "continue", gateVerdict: "FAIL", pauseQuestion: null });
+});
+
+it("a gate also red on another test starts a fix round", () => {
+  expect(redGroupGate([LATER]).next().next).toBe("continue");
+
+  const others: FailingCase[] = [
+    { file: "src/other.test.ts", name: "other case" },
+    // The later group's test name in another file.
+    { file: "src/other.test.ts", name: "gate assertion" },
+    // Another test in the later group's file.
+    { file: LATER.file, name: "another assertion" },
+    // Named by this group's own task, and by a later task that is already ticked.
+    { file: "src/own.test.ts", name: "own case" },
+    { file: "src/done.test.ts", name: "done case" },
+  ];
+  for (const other of others)
+    expect(redGroupGate([LATER, other]).next().next, `${other.file} ${other.name}`).toBe("fix");
+
+  const unnamed = redGroupGate([]);
+  expect(unnamed.gateRow()).toMatchObject({ verdict: "FAIL" });
+  expect(unnamed.gateRow()).not.toHaveProperty("failedTests");
+  expect(unnamed.next().next).toBe("fix");
+
+  // Every listed name is the later task's, but the list is cut.
+  const cut = redGroupGate(
+    Array.from({ length: 101 }, (_, k) => ({
+      file: LATER.file,
+      name: `suite ${k} > gate assertion`,
+    })),
+  );
+  expect(cut.gateRow()).toMatchObject({ failedTestsTruncated: true });
+  expect(cut.next().next).toBe("fix");
+
+  // A verify that is not clean still has gaps to fix.
+  const gaps = redGroupGate([LATER], { verdict: "CONCERNS", failures: 1 });
+  expect(gaps.next().next).toBe("fix");
+});
diff --git a/.bkit/core/engine/commands/workflow/loops.ts b/.bkit/core/engine/commands/workflow/loops.ts
index 8aabc1d71..98327e396 100644
--- a/.bkit/core/engine/commands/workflow/loops.ts
+++ b/.bkit/core/engine/commands/workflow/loops.ts
@@ -1,13 +1,14 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { CommandError, EXIT, runGit, type CommandSpec } from "../lib.js";
-import { repeatTests } from "../../ledgers/status.js";
+import { repeatTests, type StatusRow } from "../../ledgers/status.js";
 import { limitOf, loopProgress, usedFixRounds } from "./counters.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
 import {
   checkoutOf,
   decisionHeader,
   gateRerunAtCounts,
+  readRunPlan,
   resolveGroupStartSha,
   runPlanPath,
   SOURCE_PATHS,
@@ -16,6 +17,8 @@ import { resolveBkitBinary } from "./repo.js";
 import { stepBase } from "./step-base.js";
 import { WORKFLOW_STEPS } from "./step-table.js";
 import { FILE_FLAG, GROUP_FLAG, readStatusRows, positiveInt } from "./status.js";
+import { parsePlanBlocks } from "./plan-blocks.js";
+import { sameTestName } from "./test-identity.js";
 
 export {
   LOOPS,
@@ -30,6 +33,29 @@ export {
 
 const quote = (value: string) => "'" + value.replaceAll("'", "'\\''") + "'";
 
+/**
+ * Whether a red gate's `test-run` row names failing tests (`{file} > {name}`), the list is whole,
+ * and an unticked task of a group after `group` names each one in TEST FIRST.
+ */
+function redOnLaterTestsOnly(gate: StatusRow, statusPath: string, group: number): boolean {
+  const { failedTests } = gate;
+  if (!Array.isArray(failedTests) || failedTests.length === 0) return false;
+  if (gate.failedTestsTruncated === true) return false;
+  const plan = readRunPlan(statusPath);
+  if (plan === null) return false;
+  const later = parsePlanBlocks(plan.text)
+    .tasks.filter((t) => !t.done && t.group > group)
+    .flatMap((t) => t.testFirst?.tests ?? []);
+  return failedTests.every((label) => {
+    const [file, ...name] = String(label).split(" > ");
+    return later.some(
+      (t) =>
+        path.posix.normalize(t.test) === path.posix.normalize(file!) &&
+        sameTestName(t.name, name.join(" > ")),
+    );
+  });
+}
+
 export const loopsCommand: CommandSpec = {
   noun: "loops",
   summary: "Route the next build fix-loop round.",
@@ -198,9 +224,9 @@ export const loopsCommand: CommandSpec = {
               }),
           );
         const known = ["PASS", "CONCERNS", "FAIL"].includes(String(check.verdict));
-        const clean =
-          (check.verdict === "PASS" || (check.verdict === "CONCERNS" && check.failures === 0)) &&
-          gateVerdict !== "FAIL";
+        const checkClean =
+          check.verdict === "PASS" || (check.verdict === "CONCERNS" && check.failures === 0);
+        const clean = checkClean && gateVerdict !== "FAIL";
         const progress = loopProgress(
           file,
           root,
@@ -244,7 +270,14 @@ export const loopsCommand: CommandSpec = {
               fixed = decisionHeader(fs.readFileSync(target, "utf8")).Fixed;
           }
           next = fixed !== "0" && changed ? "continue" : "pause";
-        } else if (gateRerun && gateVerdict === "PASS") next = "continue";
+        } else if (
+          name === "verify" &&
+          gate?.verdict === "FAIL" &&
+          checkClean &&
+          redOnLaterTestsOnly(gate, file, group!)
+        )
+          next = "continue";
+        else if (gateRerun && gateVerdict === "PASS") next = "continue";
         else if (gateRerun) next = exhausted ? "pause" : "fix";
         else if (clean) next = "continue";
         else if (
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 52fec3548..193fe0eac 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -19,10 +19,12 @@ import {
   loopAutoStopped,
   newPauseProblem,
   openDecision,
+  openTakeoverGroups,
   optionAnswer,
   parseDecisionItems,
   parseUnprovenTitle,
   pauseStatus,
+  pendingTakeoverGroups,
   planReviewSensitiveChanges,
   planUntickedSensitiveChanges,
   resolveGroupStartSha,
@@ -3668,3 +3670,73 @@ describe("the questionHash of a plan review answer", () => {
     expect(problemOf(oneLinePlan, [...oneLine, "Choosing Accept approves them."])).toBeNull();
   });
 });
+
+describe("takeover groups that a Fix now task adds", () => {
+  /** One task in its own group, or several sharing one; each names one test per `[file, name]`. */
+  const takeoverPlan = (groups: Array<Array<[task: number, tests: Array<[string, string]>]>>) =>
+    groups
+      .map((tasks, g) =>
+        [
+          `<!-- bkit:group ${g + 1} start -->`,
+          `### TASK GROUP ${g + 1}: group`,
+          ...tasks.map(([n, tests]) =>
+            [
+              `<!-- bkit:task ${n} start -->`,
+              `- [ ] **TASK ${n}:** a task`,
+              "  - **DONE WHEN:** passes",
+              "  - **TEST FIRST:**",
+              ...tests.map(([file, name]) => `    - \`${file}\` \`${name}\` fails`),
+              `<!-- bkit:task ${n} end -->`,
+            ].join("\n"),
+          ),
+          `<!-- bkit:group ${g + 1} end -->`,
+        ].join("\n"),
+      )
+      .join("\n\n");
+  /** The row `decisions apply --fix-task` writes for a `Fix now` answer. */
+  const fixNow = (fixTask: number) => answerRow(1, "Fix now", { fixTask });
+  const redRow = (group: number, task: number, test: string, testName: string) =>
+    statusRow("step-done", {
+      step: "build-tests-red",
+      status: "DONE",
+      group,
+      tests: [{ task, test, testName }],
+    });
+  const statusOfRows = (rows: object[]) => path.join(rowDir("", rows).logDir, "status.jsonl");
+  const A: [string, string] = ["src/a.test.ts", "adds a row"];
+  const B: [string, string] = ["src/b.test.ts", "counts rows"];
+
+  it("a Fix now takeover group with no build-takeover row is pending until its red is recorded", () => {
+    const plan = takeoverPlan([[[1, [A]]], [[2, [A]]]]);
+    const pending = statusOfRows([fixNow(2)]);
+    expect(pendingTakeoverGroups(plan, pending)).toEqual([{ group: 2, tasks: [2] }]);
+    expect(openTakeoverGroups(plan, pending)).toEqual(new Set([2]));
+
+    const recorded = statusOfRows([fixNow(2), redRow(2, 2, ...A)]);
+    expect(pendingTakeoverGroups(plan, recorded)).toEqual([]);
+
+    // The answer names one task of the group; another task of that group takes the test over.
+    const sibling = takeoverPlan([
+      [[1, [A]]],
+      [
+        [2, [B]],
+        [3, [A]],
+      ],
+    ]);
+    expect(pendingTakeoverGroups(sibling, pending)).toEqual([{ group: 2, tasks: [3] }]);
+  });
+
+  it("only the Fix now takeover is pending when a later group plans its own takeover", () => {
+    const plan = takeoverPlan([
+      [
+        [1, [A]],
+        [4, [B]],
+      ],
+      [[2, [A]]],
+      [[3, [B]]],
+    ]);
+    const status = statusOfRows([fixNow(2)]);
+    expect(pendingTakeoverGroups(plan, status)).toEqual([{ group: 2, tasks: [2] }]);
+    expect(openTakeoverGroups(plan, status)).toEqual(new Set([2]));
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 421f794f9..dbe51c33f 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -32,6 +32,7 @@ import {
   normalizeSensitiveLines,
   parsePlanBlocks,
   SEVERITY,
+  type PlanTaskBlock,
 } from "./plan-blocks.js";
 import {
   activeRunRows,
@@ -46,7 +47,7 @@ import {
   OWNER_ONLY_QUESTIONS,
 } from "../../shared/settings.js";
 import { headlessRun } from "./runtime.js";
-import { blockHash, redKey, safeRelative } from "./test-identity.js";
+import { blockHash, redKey, safeRelative, sameTestName } from "./test-identity.js";
 
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
 export const EXIT_NO_STATUS = 3;
@@ -1126,33 +1127,96 @@ export function openChallengeTasks(text: string, round: number): number[] {
 
 const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
 
-/** The `build-takeover` rows' task numbers and the `build-tests-red` entry keys of a status file. */
-function takeoverState(statusPath: string): { named: Set<number>; reds: Set<string> } {
+/** A later task's planned test that an earlier task of the plan also names. */
+export interface Takeover {
+  /** The later task, whose TEST FIRST names the test. */
+  task: number;
+  /** The nearest earlier task (plan order) naming the same test. */
+  from: number;
+  test: string;
+  /** The name as the later task writes it. */
+  name: string;
+  /** 1-based plan line of the later task's TEST FIRST entry. */
+  line: number;
+  /** True when both tasks sit in one group. */
+  sameGroup: boolean;
+}
+
+/**
+ * Every planned test a later task names that an earlier task (plan order, done tasks
+ * included) also names in the same file: the later task takes the test over. `from` is
+ * the nearest earlier task naming it. Paths compare posix-normalized; names compare per
+ * `sameTestName`.
+ */
+export function planTakeovers(text: string): Takeover[] {
+  const seen: Array<{ task: number; group: number; test: string; name: string }> = [];
+  const out: Takeover[] = [];
+  for (const t of parsePlanBlocks(text).tasks) {
+    const mine = t.testFirst?.tests ?? [];
+    for (const x of mine) {
+      const test = path.posix.normalize(x.test);
+      const owner = [...seen]
+        .reverse()
+        .find((s) => s.test === test && sameTestName(s.name, x.name));
+      if (owner !== undefined)
+        out.push({
+          task: t.task,
+          from: owner.task,
+          test,
+          name: x.name,
+          line: x.line,
+          sameGroup: owner.group === t.group,
+        });
+    }
+    for (const x of mine)
+      seen.push({ task: t.task, group: t.group, test: path.posix.normalize(x.test), name: x.name });
+  }
+  return out;
+}
+
+/**
+ * The open takeover tasks of a status file and its `build-tests-red` entry keys. A takeover task is
+ * an unticked task that a `build-takeover` row names, or one that `planTakeovers` lists whose group
+ * holds a task a build `decision-answer` row names as `fixTask`.
+ */
+function takeoverState(
+  text: string,
+  statusPath: string,
+): { open: PlanTaskBlock[]; reds: Set<string> } {
   const named = new Set<number>();
+  const fixes = new Set<number>();
   const reds = new Set<string>();
-  if (!fs.existsSync(statusPath)) return { named, reds };
-  const parsed = parseStatusLines(fs.readFileSync(statusPath, "utf-8"), statusPath);
-  if ("line" in parsed) return { named, reds };
+  const parsed = fs.existsSync(statusPath)
+    ? parseStatusLines(fs.readFileSync(statusPath, "utf-8"), statusPath)
+    : { rows: [] };
+  if ("line" in parsed) return { open: [], reds };
   for (const r of parsed.rows) {
+    if (r.type === "decision-answer" && r.workflow === "build" && typeof r.fixTask === "number")
+      fixes.add(r.fixTask);
     if (r.type !== "step-done" || r.workflow !== "build") continue;
     if (r.step === "build-takeover" && typeof r.task === "number") named.add(r.task);
     if (r.step === "build-tests-red" && typeof r.group === "number" && Array.isArray(r.tests))
       for (const t of r.tests as Array<{ task: number; test: string; testName: string }>)
         reds.add(JSON.stringify([t.task, t.test, t.testName]));
   }
-  return { named, reds };
+  const { tasks } = parsePlanBlocks(text);
+  const fixGroups = new Set(tasks.filter((t) => fixes.has(t.task)).map((t) => t.group));
+  const takesOver = new Set(planTakeovers(text).map((k) => k.task));
+  const open = tasks.filter(
+    (t) => !t.done && (named.has(t.task) || (fixGroups.has(t.group) && takesOver.has(t.task))),
+  );
+  return { open, reds };
 }
 
 /**
- * All takeover groups whose tests half has not run: the plan's unticked tasks a `build-takeover`
- * row names, in ascending group order, holding a planned test with no `build-tests-red` entry.
+ * All takeover groups whose tests half has not run: the groups of the open takeover tasks
+ * (`takeoverState`), in ascending order, holding a planned test with no `build-tests-red` entry.
  */
 export function pendingTakeoverGroups(
   text: string,
   statusPath: string,
 ): Array<{ group: number; tasks: number[] }> {
-  const { named, reds } = takeoverState(statusPath);
-  const open = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
+  const { open, reds } = takeoverState(text, statusPath);
   const out: Array<{ group: number; tasks: number[] }> = [];
   for (const group of [...new Set(open.map((t) => t.group))].sort((a, b) => a - b)) {
     const mine = open.filter((t) => t.group === group);
@@ -1199,17 +1263,12 @@ export function readRunPlan(statusFile: string): { file: string; text: string }
   return file === null ? null : { file, text: fs.readFileSync(file, "utf-8") };
 }
 
-/** Groups holding an unticked takeover task named by a `build-takeover` row. */
+/** Groups holding an open takeover task (`takeoverState`). */
 export function openTakeoverGroups(text: string, statusPath: string): Set<number> {
-  const { named } = takeoverState(statusPath);
-  return new Set(
-    parsePlanBlocks(text)
-      .tasks.filter((t) => !t.done && named.has(t.task))
-      .map((t) => t.group),
-  );
+  return new Set(takeoverState(text, statusPath).open.map((t) => t.group));
 }
 
-/** Whether any takeover task a `build-takeover` row names is still unticked. */
+/** Whether any takeover task (`takeoverState`) is still unticked. */
 export function hasOpenTakeover(text: string, statusPath: string): boolean {
   return openTakeoverGroups(text, statusPath).size > 0;
 }
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index ada0ab0d9..563e532fb 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -3446,6 +3446,99 @@ describe("bkit tests plan-check", () => {
     ).toEqual([]);
   });
 
+  /** A build input file: an older issue body, then the one whose conditions the owner accepted. */
+  const writeInput = (criteria: string[], decisions: string[]) =>
+    fs.writeFileSync(
+      path.join(cwd, "input.md"),
+      [
+        "## Session Prompt",
+        "",
+        "Build it.",
+        "",
+        "## Issue description",
+        "",
+        "### Success Criteria",
+        "",
+        "- A criterion an earlier version of the issue dropped.",
+        "",
+        "## Issue description",
+        "",
+        "### Success Criteria",
+        "",
+        ...criteria,
+        "",
+        "### Open Questions & Assumptions",
+        "",
+        ...decisions,
+        "- **Assumption:** A condition written only in a task line is not checked.",
+        "",
+      ].join("\n"),
+    );
+  /** A plan that passes the check, with `lines` outside its task blocks. */
+  const converted = (...lines: string[]) =>
+    write("plan.md", lines.join("\n"), groupBlock(1, okTask(1)));
+  const KEPT = "- A takeover group that a `Fix now` task adds is reported pending.";
+  const LOST = "- A converted plan that lost a line is refused.";
+  const DECIDED =
+    "- **Decided (owner, 2026-12-29):** An interrupted takeover keeps today's fallback.";
+
+  it("plan-check refuses a converted plan that lost a success criterion", async () => {
+    writeInput([KEPT, LOST], []);
+    converted("## Success Criteria", "", KEPT);
+    expect((await check()).code).toBe(0);
+    const r = await check("--input=input.md");
+    expect(r.code, r.err).toBe(1);
+    expect(r.json.problems).toEqual([
+      expect.objectContaining({
+        kind: "accepted",
+        message: expect.stringContaining("A converted plan that lost a line is refused."),
+      }),
+    ]);
+    expect(report()).toContain("`accepted`");
+
+    const missing = await check("--input=nope.md");
+    expect(missing.code).toBe(2);
+    expect(missing.err).toContain("nope.md does not exist");
+  });
+
+  it("plan-check refuses a converted plan that lost an owner decision", async () => {
+    writeInput([KEPT], [DECIDED]);
+    converted("## Success Criteria", "", KEPT);
+    const r = await check("--input=input.md");
+    expect(r.code, r.err).toBe(1);
+    expect(r.json.problems).toEqual([
+      expect.objectContaining({
+        kind: "accepted",
+        message: expect.stringContaining("An interrupted takeover keeps today's fallback."),
+      }),
+    ]);
+  });
+
+  it("plan-check accepts a condition with other markers or quoted under Dropped", async () => {
+    writeInput([KEPT, LOST], [DECIDED]);
+    converted(
+      "## Success Criteria",
+      "",
+      "1. A takeover group   that a `Fix now` task adds is reported pending.",
+      "",
+      "Decided (owner, 2026-12-29): An interrupted takeover keeps today's fallback.",
+      "",
+      "### Dropped",
+      "",
+      "* **A converted plan that lost a line is refused.**",
+      "  Replaced by https://github.com/o/r/issues/1#issuecomment-2",
+    );
+    const r = await check("--input=input.md");
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.problems).toEqual([]);
+
+    // An input holding no accepted condition changes nothing.
+    fs.writeFileSync(path.join(cwd, "input.md"), "## Session Prompt\n\nBuild it.\n");
+    const none = await check("--input=input.md");
+    expect(none.code, none.err).toBe(0);
+    expect(none.json.problems).toEqual([]);
+  });
+
   it("plan-check refuses a task without DONE WHEN", async () => {
     write("plan.md", groupBlock(1, okTask(1), taskBlock(2, testFirstField(1))));
     const r = await check();
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 5224fa5f5..7aeeba9c4 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -71,6 +71,7 @@ import {
   derivedTestMatrix,
   fenceNeverClosed,
   isEngineAppendedGroupTitle,
+  nextFence,
   parsePlanBlocks,
   reuseInventory,
   spanValue,
@@ -100,7 +101,7 @@ import {
   type RedTest,
 } from "./test-identity.js";
 import { activeRunStart } from "./counters.js";
-import { resolveGroupStartSha } from "./open-decision.js";
+import { planTakeovers, resolveGroupStartSha } from "./open-decision.js";
 import {
   BKIT_LOAD_CHECKED,
   FAILED_TESTS_CAP,
@@ -785,7 +786,7 @@ export function redEntries(
   return out;
 }
 
-export { runPlanPath } from "./open-decision.js";
+export { planTakeovers, runPlanPath, type Takeover } from "./open-decision.js";
 
 /** A planned test that differs from how the group's tests step left it. */
 export interface TouchedTest {
@@ -1240,57 +1241,59 @@ function ledgerRowProblems(root: string, text: string): PlanProblem[] {
   ];
 }
 
-/** The caps as the plan-check report and help state them. */
-export const capsText = (c: TaskCaps) =>
-  `${c.maxPerGroup} tasks and ${c.maxTestsPerGroup} TEST FIRST tests per group; ${c.maxTestsPerTask} tests across ${c.maxTestFilesPerTask} test files per task`;
-
-/** A later task's planned test that an earlier task of the plan also names. */
-export interface Takeover {
-  /** The later task, whose TEST FIRST names the test. */
-  task: number;
-  /** The nearest earlier task (plan order) naming the same test. */
-  from: number;
-  test: string;
-  /** The name as the later task writes it. */
-  name: string;
-  /** 1-based plan line of the later task's TEST FIRST entry. */
-  line: number;
-  /** True when both tasks sit in one group. */
-  sameGroup: boolean;
-}
+/** A line without its list marker and bold marks, its spaces collapsed. */
+const conditionText = (line: string) =>
+  line
+    .replace(/^\s*(?:(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?)?/, "")
+    .replace(/\*\*|__/g, "")
+    .replace(/\s+/g, " ")
+    .trim();
 
 /**
- * Every planned test a later task names that an earlier task (plan order, done tasks
- * included) also names in the same file: the later task takes the test over. `from` is
- * the nearest earlier task naming it. Paths compare posix-normalized; names compare per
- * `sameTestName`.
+ * The accepted conditions of a build input file: each line of its last `Success Criteria`
+ * section, and each line anywhere in it that starts with `Decided (owner`.
  */
-export function planTakeovers(text: string): Takeover[] {
-  const seen: Array<{ task: number; group: number; test: string; name: string }> = [];
-  const out: Takeover[] = [];
-  for (const t of parsePlanBlocks(text).tasks) {
-    const mine = t.testFirst?.tests ?? [];
-    for (const x of mine) {
-      const test = path.posix.normalize(x.test);
-      const owner = [...seen]
-        .reverse()
-        .find((s) => s.test === test && sameTestName(s.name, x.name));
-      if (owner !== undefined)
-        out.push({
-          task: t.task,
-          from: owner.task,
-          test,
-          name: x.name,
-          line: x.line,
-          sameGroup: owner.group === t.group,
-        });
+function acceptedConditions(input: string): string[] {
+  let criteria: string[] = [];
+  const decided: string[] = [];
+  /** The heading level of the open `Success Criteria` section; 0 outside one. */
+  let level = 0;
+  let fence: string | null = null;
+  for (const line of input.split(/\r?\n/)) {
+    const fenced = fence !== null;
+    fence = nextFence(line, fence);
+    const heading = fenced || fence !== null ? null : /^(#{1,6})\s+(.*)$/.exec(line);
+    if (heading !== null) {
+      if (/^\**Success Criteria\**:?$/i.test(heading[2]!.trim())) {
+        level = heading[1]!.length;
+        criteria = [];
+      } else if (heading[1]!.length <= level) level = 0;
+      continue;
     }
-    for (const x of mine)
-      seen.push({ task: t.task, group: t.group, test: path.posix.normalize(x.test), name: x.name });
+    const text = conditionText(line);
+    if (text === "" || text.startsWith("<!--")) continue;
+    if (text.startsWith("Decided (owner")) decided.push(text);
+    else if (level > 0) criteria.push(text);
   }
-  return out;
+  return [...new Set([...criteria, ...decided])];
+}
+
+/** One plan-check problem for each accepted condition of the input that no plan line holds. */
+function acceptedProblems(input: string, plan: string): PlanProblem[] {
+  const held = plan.split(/\r?\n/).map(conditionText);
+  return acceptedConditions(input)
+    .filter((condition) => !held.some((line) => line.includes(condition)))
+    .map((condition) => ({
+      line: 1,
+      kind: "accepted",
+      message: `the plan lost an accepted condition of the input — copy it word for word: ${condition}`,
+    }));
 }
 
+/** The caps as the plan-check report and help state them. */
+export const capsText = (c: TaskCaps) =>
+  `${c.maxPerGroup} tasks and ${c.maxTestsPerGroup} TEST FIRST tests per group; ${c.maxTestsPerTask} tests across ${c.maxTestFilesPerTask} test files per task`;
+
 /**
  * Planned tests of open tasks whose name a test in their file already carries: the tests
  * step cannot write a new test under that name, so it either updates the existing one or
@@ -1385,7 +1388,8 @@ export interface PlanProblem {
     | "matrix"
     | "supersession"
     | "markers"
-    | "ledger";
+    | "ledger"
+    | "accepted";
   message: string;
 }
 
@@ -4274,6 +4278,11 @@ export const testsCommand: CommandSpec = {
           type: "boolean",
           help: "also refuse a plan whose `**Ledger rows:**` line is absent, unfilled or names a key with no docs/decisions.jsonl or docs/deferrals.jsonl row (the `ledgers check` test)",
         },
+        {
+          name: "input",
+          type: "string",
+          help: "the build input file: also refuse a converted plan that lost a line of its last Success Criteria section or a line starting `Decided (owner`, comparing without list markers, bold marks or extra spaces",
+        },
         {
           name: "no-packing",
           type: "boolean",
@@ -4286,7 +4295,7 @@ export const testsCommand: CommandSpec = {
           "[{group, title, tasks, tests, kb}]: each group's tasks, planned TEST FIRST tests and size",
         tasks: "[{task, group, tests, files}]: each task's planned tests and distinct test files",
         problems:
-          "[{line, kind, message}]: format | stray | field | depends | cap | packing | inventory | matrix | supersession | markers | ledger (--ledger-rows only) — each refuses the plan",
+          "[{line, kind, message}]: format | stray | field | depends | cap | packing | inventory | matrix | supersession | markers | ledger (--ledger-rows only) | accepted (--input only) — each refuses the plan",
         existence:
           "[{line, task, message}]: READ / UPDATE / DELETE files or symbols not found; refuses only with --existence=refuse",
         existing:
@@ -4315,6 +4324,13 @@ export const testsCommand: CommandSpec = {
         });
         if (ctx.flags.ledgerRows === true)
           problems.push(...ledgerRowProblems(toplevel(ctx.cwd), text));
+        const input = str(ctx.flags.input);
+        if (input !== undefined) {
+          const inputAbs = path.resolve(ctx.cwd, input);
+          if (!fs.statSync(inputAbs, { throwIfNoEntry: false })?.isFile())
+            throw new CommandError(EXIT.USAGE, `--input ${input} does not exist`);
+          problems.push(...acceptedProblems(fs.readFileSync(inputAbs, "utf-8"), text));
+        }
         const existence = planExistence(text, toplevel(ctx.cwd));
         const existing = existingTestNames(text, toplevel(ctx.cwd));
         const takeovers = planTakeovers(text);
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 18e234170..3c9681a85 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -217,7 +217,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - A fixable gap → options `Accept` and `Fix now`, with a recommendation per item.
      - `forbids it` gap: hard blocker; title it with its one file and rule; `Fix now` adds opt-out.
      - A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) → write a hard blocker titled `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when untasked. State `{change}` on `{file}` in plain English, with options `Accept` and `Fix now` (where `Fix now` approves that change) and `Recommended: none — only you can approve a sensitive-file change`. In an active managed run, the manager may answer `Fix now` with `--words` and `--evidence` only when the edit carries out an earlier owner decision (never CI workflows or environment files).
-     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
+     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, `test-wrong`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per listed location.
@@ -548,6 +548,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```bash
    "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
    ```
+   **If** `CONVERTED` is held → add `--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
    - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
@@ -555,7 +556,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
 2. **Subagent:** Invoke `@bkit-build-plan-convert` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"`.
+   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md" --input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md` (if present), `docs/templates/bkit-plan.md`.
    Create or Update: `docs/plans/{YYYYMM}/{FID}-plan.md`.
 3. Finish, then re-run sub-step 1 with `CONVERTED` = true:
@@ -862,10 +863,10 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters progress --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG}
    ```
    Hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`. Set `{TREND_FLAG}` = `--trend={FIX_TREND}` when `FIX_TREND` is non-empty, else empty.
-2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore these tests with sub-steps below; no fixer runs this round. Each is a `test-loosened` (lost an expectation) or `test-wrong` (looks in the wrong place) gap, `Fixable: true`, and no code step rewrites a planned test:
    1. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
-      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
-      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
+      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened` or `test-wrong`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`.
       Update: the tests named, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
    2. Record the restore. The command reads the group's `TEST FIRST` files from the plan and commits the diff:
       ```bash
diff --git a/.bkit/core/prompts/bkit-build-plan-convert.md b/.bkit/core/prompts/bkit-build-plan-convert.md
index 3f1f346b8..d373caa9c 100644
--- a/.bkit/core/prompts/bkit-build-plan-convert.md
+++ b/.bkit/core/prompts/bkit-build-plan-convert.md
@@ -73,6 +73,7 @@ maxTurns: 50
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
    - Carry over every input end state and test in order. You may tighten them, never weaken them.
+   - Copy each Success Criteria line and `Decided (owner …)` line word for word, quoting one a newer comment replaced under `### Dropped` with its link.
    - Mark up to two risky assumptions, names or revision `Dropped` items inline with `[check this first]`, and omit missing sections.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the Context plan caps (`bkit.workflows.plan.tasks`: tasks and total `TEST FIRST` tests).
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index ca147eff4..d5786bd74 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -94,7 +94,7 @@ maxTurns: 100
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+   - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index 223842577..77eef5e59 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -81,8 +81,9 @@ maxTurns: 100
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
 5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
-   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
-     - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
+   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
+     - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
+     - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
      - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
      - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
diff --git a/.bkit/core/prompts/bkit-build-plan-verify.md b/.bkit/core/prompts/bkit-build-plan-verify.md
index bb6fb2201..77672af2b 100644
--- a/.bkit/core/prompts/bkit-build-plan-verify.md
+++ b/.bkit/core/prompts/bkit-build-plan-verify.md
@@ -94,6 +94,8 @@ maxTurns: 100
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
+   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+     - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → an existing test the tests step changed. Read its line diff since `base`, or the supplied group diff when its lines could not be read:
@@ -121,7 +123,7 @@ maxTurns: 100
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
+    - Set `Loosened` = tests logged `test-loosened` or `test-wrong` at `Fixable: true`, as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
@@ -135,7 +137,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 Failures: <count of Fixable lines under ## Identified Gaps Log>
 Fixable: true | false
 Tasks: <the task numbers you judged satisfied, comma-separated; none when there are none>
-Loosened: <the tests logged test-loosened at Fixable: true, each as `{file}` `{name}`, comma-separated; none when there are none>
+Loosened: <tests logged test-loosened or test-wrong at Fixable: true, each as `{file}` `{name}`, comma-separated; none if none>
 
 <!-- verdict:end -->
 
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index b2e6fd742..ce0f8f51c 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -245,7 +245,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - A fixable gap → options `Accept` and `Fix now`, with a recommendation per item.
      - `forbids it` gap: hard blocker; title it with its one file and rule; `Fix now` adds opt-out.
      - A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) → write a hard blocker titled `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when untasked. State `{change}` on `{file}` in plain English, with options `Accept` and `Fix now` (where `Fix now` approves that change) and `Recommended: none — only you can approve a sensitive-file change`. In an active managed run, the manager may answer `Fix now` with `--words` and `--evidence` only when the edit carries out an earlier owner decision (never CI workflows or environment files).
-     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
+     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, `test-wrong`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per listed location.
@@ -634,6 +634,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```bash
    "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
    ```
+   **If** `CONVERTED` is held → add `--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
    - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
@@ -641,7 +642,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
 2. **Subagent:** Invoke `@bkit-build-plan-convert` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"`.
+   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md" --input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md` (if present), `docs/templates/bkit-plan.md`.
    Create or Update: `docs/plans/{YYYYMM}/{FID}-plan.md`.
 3. Finish, then re-run sub-step 1 with `CONVERTED` = true:
@@ -955,10 +956,10 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters progress --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG}
    ```
    Hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`. Set `{TREND_FLAG}` = `--trend={FIX_TREND}` when `FIX_TREND` is non-empty, else empty.
-2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore these tests with sub-steps below; no fixer runs this round. Each is a `test-loosened` (lost an expectation) or `test-wrong` (looks in the wrong place) gap, `Fixable: true`, and no code step rewrites a planned test:
    1. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
-      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
-      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
+      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened` or `test-wrong`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`.
       Update: the tests named, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
    2. Record the restore. The command reads the group's `TEST FIRST` files from the plan and commits the diff:
       ```bash
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 30160334a..8d6960133 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -13,3 +13,4 @@
 {"schema":3,"ts":1798590984488,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":15,"lastConfirmed":1798590984488}
 {"schema":3,"ts":1798591013861,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":45,"lastConfirmed":1798591013861}
 {"schema":3,"ts":1798596435819,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":16,"lastConfirmed":1798596435819}
+{"schema":3,"ts":1798596723508,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":17,"lastConfirmed":1798596723508}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index d849641d3..759c64190 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11299,7 +11299,7 @@ For either `VERIFY_GAPS` list:
 Title each item `Task {N}` from its `TASK {N}` gap line, so a decision tick finds the task. A gap with no task number gets its description as the title.
 A fixable gap → options `Accept` and `Fix now`, with a recommendation per item.
 `forbids it` gap: hard blocker; title it with its one file and rule; `Fix now` adds opt-out.
-Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
+Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, `test-wrong`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
 A group-gate failure is never an item: the loop question carries it.
 **If** `PAUSE_QUESTION` = `CHALLENGE`:
 **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per listed location.
@@ -11396,6 +11396,7 @@ Input file written (`workflows input`)
 Merge `origin/dev` when the feature branch's `docs/` is behind it. The command resolves conflicts itself: ledgers by union, and other `docs/` files on `dev`'s side:
 Docs synced (`branches sync`)
 Check that the plan is in task-block form and within the group caps:
+**If** `CONVERTED` is held → add `--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
 **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
 **If** `CONVERTED` is not held **and** (exit 0 with `NEWER_COMMENTS` > 0, **or** exit 2 with no `docs/plans/{YYYYMM}/{FID}-plan.md`, **or** exit 1 with `markers`, `packing`, `matrix` or `supersession` problems) → sub-step 2.
 **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
@@ -11593,7 +11594,7 @@ Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` a
 **If** `LOOP_NEXT` = continue → Step 7 without asking.
 **If** `LOOP_NEXT` = fix → set `LOOP` = verify → Step 9.
 **If** `LOOP_NEXT` = pause → **Decision Pause**.
-**If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+**If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore these tests with sub-steps below; no fixer runs this round. Each is a `test-loosened` (lost an expectation) or `test-wrong` (looks in the wrong place) gap, `Fixable: true`, and no code step rewrites a planned test:
 Finish for verify:
 Route the completed fix:
 **If** `LOOP_NEXT` = continue → Step 8 for verify, Step 7 for holistic.
@@ -12307,6 +12308,7 @@ Write **Create** in the Output format.
 Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 Set up the plan file:
 Carry over every input end state and test in order. You may tighten them, never weaken them.
+Copy each Success Criteria line and `Decided (owner …)` line word for word, quoting one a newer comment replaced under `### Dropped` with its link.
 Split the work into tasks, each one a testable change, and group the tasks in build order:
 Keep each group within the Context plan caps (`bkit.workflows.plan.tasks`: tasks and total `TEST FIRST` tests).
 In each group, `DEPENDS ON` names only earlier or same-group tasks.
@@ -12397,7 +12399,7 @@ In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`b
 **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
 Resume at the first gap that is not `DONE`.
 **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 Fix the gaps in `priority` order. For each gap:
 **If** the gap suggests missing tests → implement them before the fix.
 Apply a targeted fix by editing or creating source.
@@ -12428,8 +12430,9 @@ Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each b
 Its `Derived Test Matrix rows` say what each test asserts.
 **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
 **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
-**If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
-Read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
+**If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
+**If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
+**Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
 **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
 **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
 Keep the expectations the update added.
@@ -12492,6 +12495,8 @@ After an interruption, resume the pending full review within the existing attemp
 `delete-still-referenced` → read each hit:
 **If** the hit is a different thing with the same name → no gap.
 **Else** → `Fixable: true`.
+`not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+**If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
 `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
 `Updated tests` section → an existing test the tests step changed. Read its line diff since `base`, or the supplied group diff when its lines could not be read:
 **If** it only adds expectations → no gap, unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
@@ -12518,7 +12523,7 @@ Set `Failures` = the count of unresolved gaps.
 Set `Fixable`:
 **If** any of those gaps is `Fixable: true` → `true`.
 **Else** → `false`.
-Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
+Set `Loosened` = tests logged `test-loosened` or `test-wrong` at `Fixable: true`, as the header line shows.
 Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
 **If** any unresolved gap is `Fixable: false` → `FAIL`.
 **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 55a0651f3..a698b1d29 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -409,13 +409,13 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 <!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
-| `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.plan.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
+| `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.plan.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Copies each Success Criteria line and `Decided (owner …)` line word for word, quoting one a newer comment replaced under `### Dropped`, because the supplied check refuses a plan that lost one. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
 | `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. Maps every plan task group to the `.agents/skills/<skill>/SKILL.md` paths its tasks use (`## Skills by Group`), which the group's brief lists for the build agents to read. |
-| `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` accepts the exact `tests/fixtures/` files an open task of the group names on a `CREATE` / `UPDATE` line and refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
+| `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` accepts the exact `tests/fixtures/` files an open task of the group names on a `CREATE` / `UPDATE` line and refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. Re-invoked with the tests verify named → restores each `test-loosened` one, and corrects each `test-wrong` one without loosening an expectation. |
 | `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
-| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Production and first reviews stay full with unchanged model, effort and turn pins; disabled candidate observations stay observational under `## Review Coverage` (fresh checks vs retained evidence bound to its actual source report, source revision and applicability reason, plus unchanged affected contracts and docs), cannot tick tasks or complete production verification, and persist any uncertain expansion as a pending full review that resumes full within the existing attempt allowance and Decision Pause contract until a matching completed full report clears it. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because they are answered once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; an adversarial-only spelling that needs a deliberate guard circumvention → `Notes`, no gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it (an explicitly named requirement stays a gap when unmet); `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
-| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
+| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Production and first reviews stay full with unchanged model, effort and turn pins; disabled candidate observations stay observational under `## Review Coverage` (fresh checks vs retained evidence bound to its actual source report, source revision and applicability reason, plus unchanged affected contracts and docs), cannot tick tasks or complete production verification, and persist any uncertain expansion as a pending full review that resumes full within the existing attempt allowance and Decision Pause contract until a matching completed full report clears it. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; a `not-green` gap whose code meets the task but whose test looks in the wrong place → `test-wrong`, named on the `Loosened` line for the tests step, and `Fixable: false` when an earlier verify of the group logged it; `Unproven` tests → `Notes`, no gap, because they are answered once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; an adversarial-only spelling that needs a deliberate guard circumvention → `Notes`, no gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it (an explicitly named requirement stays a gap when unmet); `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
+| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. `test-loosened` and `test-wrong` gaps are skipped, because the tests step fixes them. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
 | `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.plan.tasks` caps the workflow passes in Context (never a status) — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
 | `bkit-build-challenge-2` | Same as `-1` — security lens (`Goal` adds `unnamed-attacker`; `Evidence` names location only, never an exploit payload); effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
 | `bkit-build-test-proof` | Single-pass independent reviewer of Step 15's sealed untrusted evidence packet (`build-unproven-evidence-{RUN}.md`) for unproven planned tests. Has no `Bash` tool; judges each test's pre-fix replay failure or historical diff against the plan's `fails on` clause and emits `REPLAY_PROVEN`, `HISTORY_EQUIVALENT`, or `OWNER_REQUIRED` bound to the packet's `evidenceHash`. `bkit tests replay --apply` verifies every verdict against receipts and live hashes fail-closed. |
diff --git a/.bkit/trackers.md b/.bkit/trackers.md
index 3b2c1ef9b..f4bc091ef 100644
--- a/.bkit/trackers.md
+++ b/.bkit/trackers.md
@@ -170,6 +170,7 @@ Workflows read an issue's body and comments (`bkit issues text`), never its titl
 **Change shape syntax** (the plan keeps it word for word):
 
 - Success Criteria: <=5 bullets, each an observable outcome.
+- Open Questions & Assumptions: record an owner's decision as `**Decided (owner, {YYYY-MM-DD}):** {decision}`. A plan converted at build start keeps each such line.
 - Edge Cases: `| Scenario | Expected Behavior |`.
 - Derived Test Matrix: `| Test description | Type | Target file |` in the issue; the plan form is the four columns `Test description | Type | Target file | Task`, with `Task` last. Type = the lowest tier that exercises the test, named as in `docs/testing.md`. Exactly one task covers each row.
 - Tasks, in build order, as task group and task blocks (`docs/templates/bkit-plan.md` § Agent Execution Runbook), sized by `package.json` `bkit.workflows.plan.tasks`:
diff --git a/.bkit/version b/.bkit/version
index 8a8f784ab..f0e69847f 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "aa79d27e21d9bd967ea814dd45ae846f3ca6a7564b07f9bcde050438b0805e31",
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "ef687d8f108136c52104dcc51fca5138dcd0beda7d14acdc0a72b29c49fe75a3",
-    ".claude/commands/bkit-build.md": "366e64abf285e02e28e3898e0b5677176b91dca0eabb2922317096667e2cdcc5",
+    ".claude/commands/bkit-build.md": "6b224446089b2925e0940ac5733297fec2894985720fc9929a9e8fcb9162f3f5",
     ".claude/commands/bkit-debug.md": "cfedd1891fa7f9024b96b5dc546923699f5696188c98f67a522b8674b1b5f03d",
     ".claude/commands/bkit-design.md": "1c60b3b3ae6cf2f974377b14584d4f355989d386900242d7f37f6e11012b3f23",
     ".claude/commands/bkit-plan.md": "c6a63218e0082d613e1bdd2d19e4db426e999e8c8eafef4379c46dff93f413af",
@@ -20,8 +20,8 @@
     ".claude/agents/bkit-build-challenge-1.md": "5b7aa8148cf730c258bfd964aa6490a287999f7c4a567c60fdbfd745fffc8efe",
     ".claude/agents/bkit-build-challenge-2.md": "3e536c3ccd239d6a7b445eb222f863a6c341240001c9f9532e43d5f066d15bef",
     ".claude/agents/bkit-build-install-skills.md": "c1b42440efb961be87b118c4ecc8a15e86140bac52e343bd3cbdc49d2c32ef74",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "c95e59bab51ac81605dc0764a919c14f9003e88c9034d704e31c6a3e4b77ad52",
-    ".claude/agents/bkit-build-plan-verify.md": "be2099c4a11dfc4f2474889a52512f35ad4024382d992c36940990b287c5510a",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "8c3e67f0180291f06401f512633d2fa219a8b87faeb8ffca3bfff6e0e5b4fbf0",
+    ".claude/agents/bkit-build-plan-verify.md": "e6f5b58f2fe6a6ea2d386496538f87ade8fb6e77353d164dfe44bc5612a1ed08",
     ".claude/agents/bkit-debug-abort-handover.md": "7bc7f9554dae466f961633ae9e76d7e5269eb35b026f9e3e921b63ff2c437bce",
     ".claude/agents/bkit-debug-failure-diagnose.md": "80202fa0319f0bc51279a1744204a19af1616bd872c7904a80e81ebe26e85bac",
     ".claude/agents/bkit-debug-failure-remediate.md": "f40b49ed3086dc6df2e3c485b61d582bc249ff5f73c8a5fdf0e20ee8e96f224c",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "fe03b235b10f00509e019ef48f9d1fdf16c6d330e3f68266e20ac6caafa8b92d",
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
     ".cursor/commands/bkit-auto.md": "3ca714babcce31ee28148f8346ad45357dc87064e3aa440398a6281a6e87f876",
-    ".cursor/commands/bkit-build.md": "b8e27b8fbb3ae7aaf493b734b18caf39c99b57161c70c2241f3888a0d3498945",
+    ".cursor/commands/bkit-build.md": "e96bc4fbe694285d060a04abaf3a39b13efc9a70d1c441105e2d625d57d64a3d",
     ".cursor/commands/bkit-debug.md": "df5de9852d1bb5582bb325b74548dae8e2d6550a0cc9d5c042979710dd35cfc0",
     ".cursor/commands/bkit-design.md": "3200909a3fd85a6a65693fb4325e4a000249075dca70bbb270ed5f15da9ab0bb",
     ".cursor/commands/bkit-plan.md": "45ea9a4d4df4678cea01ef505231aedddd442ed1e32c5edded65d033f55badb4",
@@ -52,8 +52,8 @@
     ".cursor/agents/bkit-build-challenge-1.md": "00717b14771683ab32d44cbba11772d78fcbd5ca3a3d916be97a9c4686339fa5",
     ".cursor/agents/bkit-build-challenge-2.md": "af16d94a7c04396b73513affb7942234b68b578c9a67d68083ad6078fc7f04e3",
     ".cursor/agents/bkit-build-install-skills.md": "593b29a9b385763ccc35869ae75b881777455218bd131e74009d6a87649b6c00",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "ae176c87d8380edf8ce26b6a63ac2d1ad6f9a651547e42c75e00c0ceb8f8d853",
-    ".cursor/agents/bkit-build-plan-verify.md": "8386327858401146c915efa64adc5366fd22af24916054c007a5d57f33d77cf8",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "b909efede2b267e5f783a375952e56ef356f28cc6dd3774292d996b7f9150ead",
+    ".cursor/agents/bkit-build-plan-verify.md": "e9b67c9d6944b208a88b9a1c24c62448fc712fd2e384dc508acb8b56414d1a5a",
     ".cursor/agents/bkit-debug-abort-handover.md": "a3298314f956a405743b4eee6f79865be654d37097df942ff681ced8feb9120e",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "950754bb906f194549ac4044509cbda0d815a668d62f5f22074a84a13345bdad",
     ".cursor/agents/bkit-debug-failure-remediate.md": "64a3916b9a3578b5952068b5d1591b15cd4fe71db4d10a978778563114728058",
@@ -78,8 +78,8 @@
     ".opencode/agents/bkit-build-challenge-1.md": "f208313e98acc41b4deba50980fd6696e4ddc75c882d908fefcc4ca08812f013",
     ".opencode/agents/bkit-build-challenge-2.md": "9dd7379028d9ec285854970424c9347504e1df17f956e87b2ee2ed864cf116b4",
     ".opencode/agents/bkit-build-install-skills.md": "90abe204ad40a4dd64e19add1f6e9a770ebb05b9b189ded248a4db518dd7a719",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "be70eaf8a5fcd20def220bd8c0c62f71e01f11089e685563d39a038dff1c8209",
-    ".opencode/agents/bkit-build-plan-verify.md": "3d9d75690574a413cb44100541cc9760ffad4fd6eee075e40e741482ec30158e",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "c1e7f7132b7be533c2d884b7ebcf4fc9500cb62b30c7bde91f7c7d2f892ca8ff",
+    ".opencode/agents/bkit-build-plan-verify.md": "d3a13c5ff0d10c7b159bfe5d89f1c8eeab2983ca85e363e61d79a99dad64c061",
     ".opencode/agents/bkit-debug-abort-handover.md": "935f2866546155718f9a4eb8c0342c023ba7863aef919c3b96e836f7637f7a97",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "c5d8e8eec32f4cecb8f5acc33bf51d364404e8b462faa5f47f988fd261213053",
     ".opencode/agents/bkit-debug-failure-remediate.md": "306481abac2c72b57ed656fdb74697892ee3d2ef3cb06c872ed9ece6346b6211",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "af812d9212e14f0b4a23a834e41dd50420d879d40c509750dc0cf401ded182ef",
     ".opencode/agents/bkit-utility-update-documentation.md": "c65ee616c339011a0d05548f418ef3985cae741dac24408dff9ff7b4e048ff05",
     ".opencode/commands/bkit-auto.md": "ae41bd1b3f901ba94dee36e75cecc47411dea947f82b9f2ff8f3ead373630be9",
-    ".opencode/commands/bkit-build.md": "7aa6bc897d6a009700b8befc6a8f9dddffa567fa846da5982ed8200297c8f65a",
+    ".opencode/commands/bkit-build.md": "68ba6106b0ecc4a91a88ca4ecf4374dee2921e83900d52c7e0e847d8e0422402",
     ".opencode/commands/bkit-debug.md": "7f96774b740ceaf286eb7347b207ad507fe9b4134126a2fc3d6d1f63c29aa445",
     ".opencode/commands/bkit-design.md": "5ba9cd2a75190867c4a6ca8ee5eb6bf23b7bc5b5ef8068ae87e4c3ab5667be19",
     ".opencode/commands/bkit-plan.md": "30009454f1bb76e0705c9f3e5fca646a8b14788fea2a90c2f12c23a2c795ae3f",
@@ -118,8 +118,8 @@
     ".codex/agents/bkit-build-challenge-2.toml": "f6b00b23b338025f6ed4e0e3547d5d889eb13cc30ff1f69c427679b233a34e34",
     ".codex/agents/bkit-build-install-skills.toml": "86541655fa96dd120b1bd36b9ad56d73026ef4bdd12f66d852cb0b0922977095",
     ".codex/agents/bkit-build-plan-current.toml": "ce83f2853bdd28aa84b3755f70ea05333de070b7fa4c4361fb20d99b5bc17b99",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "fe1e5a4fe46905199159d48d5c6914f6ec8e358fc57862c2b89c619ba3d8bd24",
-    ".codex/agents/bkit-build-plan-verify.toml": "95699519a2307359ba0ff4f62cd727ea56c2733791c17148d316d7fcad6fd7ca",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "bf68491450b27001412325738a89bcdef3a693793e9c95e487e5fbb79f2e42e4",
+    ".codex/agents/bkit-build-plan-verify.toml": "68b54435f29fe4c11c496aa0833bf3216158cd28d23656523570e6824838f172",
     ".codex/agents/bkit-debug-abort-handover.toml": "ab0a8447f9ab5c2e86c2a7f7869bccbd0156a1851096fc7657bb7beeafb4fb1a",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "840abaf2add905b1ccc8a585c1bbae65c961111f1ad9456213d15607c580540d",
     ".codex/agents/bkit-debug-failure-remediate.toml": "e59c05da57f86e98cd68e81f6f16eb00e0f6752378133ee5e93a055e8103baa5",
@@ -209,9 +209,9 @@
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
     ".bkit/jsonl.md": "e2f92a6b1c207efa07ca8befed65a64b77553530a0f26e04a4f33fcc9ee341ed",
     ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
-    ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
-    ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
+    ".bkit/prompts.md": "2e46664793b9b02599cbc766f5f172c2de05572a45f336d608092365760db3c1",
+    ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
+    ".bkit/workflows.md": "65c5e54679fc4d47944e8de3283387d8da75aeb06d92348bf20ae15032907883",
     ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -243,19 +243,19 @@
     ".cursor/agents/bkit-plan-scope-check.md": "5624e4a0ae50b34547f447f058698dfadf4ff58188113af93a1af6a62cdfb2af",
     ".opencode/agents/bkit-plan-scope-check.md": "6b807dfc8b26da2822d2b9f9a2bef4614307c4e94747a088adda7f6746373622",
     ".codex/agents/bkit-plan-scope-check.toml": "99ea23dd10e7d1726dbb385300b540fd0b9b542af6afb8762199a2e26d48317c",
-    ".claude/agents/bkit-build-plan-convert.md": "d344c887a44378ce06c8bf1b340c98fe24749d80dd5c34e5f01ffbb4b129a8e7",
-    ".cursor/agents/bkit-build-plan-convert.md": "d18e79811d5b9ac23fbd887770a42414126b771e455bb95d9d230d87d8eaa757",
-    ".opencode/agents/bkit-build-plan-convert.md": "4b47adcb8c2d1d92cac3ffe490f7e4b48ab562322a6d3110da7579309b729b31",
-    ".codex/agents/bkit-build-plan-convert.toml": "6a50e118b51b642388021caf178635665f4b86a0b5355dcb0faf8adabdd5ccfa",
+    ".claude/agents/bkit-build-plan-convert.md": "76b3ad07d43e38b2b5a32a64ad323ed9e7b21da9865c2e4d14c3352e122c06f4",
+    ".cursor/agents/bkit-build-plan-convert.md": "79133d91ce1168d2719164c2b66310f7dd993555b46928702dbe86d08cf5c14c",
+    ".opencode/agents/bkit-build-plan-convert.md": "20915aa7aa1d2d638561f2344258080530edc482c895dac597636c188e395b0f",
+    ".codex/agents/bkit-build-plan-convert.toml": "1a5c18e89eaf6e3d71a2e00be77e9337a7a3cbd19f791bf79dfb38daa4b83df3",
     ".bkit/authoring.md": "cd5a109a0f793c8a5f007d31e7f885a498465f021e94cee7d53a407cd81d3aae",
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "a7682cb81cde4399dfd3a8cff49261846f8fb41e0975910be5498e8c1ae44e38",
-    ".claude/agents/bkit-build-plan-tests.md": "e3381dce9b724790b62883edb7dc7fe4a8da494cf14659ce2c32e3a4e1bbc45f",
-    ".cursor/agents/bkit-build-plan-tests.md": "b4f53d112a23a1f439233290a9316903423c5acdca5feafb04bca7a311e50fda",
-    ".opencode/agents/bkit-build-plan-tests.md": "dc295695468fb0c3f5fd757a70615feac8650bfce462369bf9e4e19f31cd975b",
-    ".codex/agents/bkit-build-plan-tests.toml": "1badcc19d63069f9a00ecb073f7a4f85c020bfbe6f4c5f8abe89c6123d1f8634",
+    ".bkit/cli.md": "848122697caef376070405f76c7413cf9ee60d118d615f21c68048a584338b25",
+    ".claude/agents/bkit-build-plan-tests.md": "3bce468073da5e07956968f7647b0e4a22a5c0b5a9403f8c4045d321440ce49b",
+    ".cursor/agents/bkit-build-plan-tests.md": "1138a5afd9f4150460a97131b770eb29a46fdf097b6f2b6c36d1b156b287a8e2",
+    ".opencode/agents/bkit-build-plan-tests.md": "d403044e896f3e743c36081dd8812f7e4d70a10279a0866e3df2f0c7d33aa379",
+    ".codex/agents/bkit-build-plan-tests.toml": "d5c365abe571696f7b11784005a0382f2af9a4e2d807d1b9cd2746aee9d3a8d1",
     ".claude/agents/bkit-build-plan-tasks.md": "482515d70d29253f58cff8b20bcb9ae9c65db65ba839d72cdbe26403e32f77f8",
     ".cursor/agents/bkit-build-plan-tasks.md": "d7e647cd0217f9d89a67d182360ec5148df6c2ed7f9e053dac09be88c21a27cb",
     ".opencode/agents/bkit-build-plan-tasks.md": "1e84a8daed1ab8b5ab29fc4a9e850e99ae09531b3988dfd26f82e19eb190cb86",
@@ -266,13 +266,13 @@
     ".cursor/agents/bkit-build-test-proof.md": "803503429d42479c03619cb0fe1b0d0fc4299dfc090dad0c1d8e7fbd5eb85601",
     ".opencode/agents/bkit-build-test-proof.md": "0d10dfd433f8a9ca11d6f29a03fe308a15806b2eef47f04d9e4126823e7d5c81",
     ".codex/agents/bkit-build-test-proof.toml": "abe718d46fddb48da5b7d7b40a43a2cd48e1e52f04fbd95fedaac32be24ae4da",
-    ".claude/agents/bkit-build-plan-gaps-remediate-raised.md": "636951d0061962ee297b196fef8e4cfa4f3a8e3f235041cc0a532e01c2a0f36c",
+    ".claude/agents/bkit-build-plan-gaps-remediate-raised.md": "8ff0f3659d8d1906dcb5145b707306d7e9117730afc2764a43c831dc44829c6d",
     ".claude/agents/bkit-debug-failure-diagnose-raised.md": "713925dd94df4310923bfa0cc3ac7c8fb9229f4ecf16108c78c121fe824e3265",
-    ".cursor/agents/bkit-build-plan-gaps-remediate-raised.md": "083b2920153751f5cc3379b2d60678e343afbdea05a8ea5484d363c514fcc7a9",
+    ".cursor/agents/bkit-build-plan-gaps-remediate-raised.md": "6f2a3dcc5109f82ee3c7820c3a436a2f835f27776dae9ffdd9dd7b2bdf08a797",
     ".cursor/agents/bkit-debug-failure-diagnose-raised.md": "df396f680a4991072544d138e1e6070fb81d873289d669ac29e6d6e7498455b0",
-    ".opencode/agents/bkit-build-plan-gaps-remediate-raised.md": "52bb916f3bef869660c6cd5adf7cf83dfb91ef6fa3d10ae95c2be416df36fcde",
+    ".opencode/agents/bkit-build-plan-gaps-remediate-raised.md": "04182995dcea7d1f5c58314d66b6f17c4a12a280be2067e0c6b9f6931e5ac217",
     ".opencode/agents/bkit-debug-failure-diagnose-raised.md": "6703687b34293415113ef423ad4a319d2421bd16a0eaf4d3100785417b6fd6c4",
-    ".codex/agents/bkit-build-plan-gaps-remediate-raised.toml": "0f19f22ac97b09d10ea843e0ea1db37cb840087525d0318c3777689eeaa2f18a",
+    ".codex/agents/bkit-build-plan-gaps-remediate-raised.toml": "546a6ce0c8e8afa6f8d51e6f80f95cbe3398dcad8e4209dc462aa03b7801690c",
     ".codex/agents/bkit-debug-failure-diagnose-raised.toml": "e7b61ed127cc2adf8edde39552eee5834afab78fa058b4dcd06573d9ecb3874c"
   },
   "claudeAllowDerived": [
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 6b97f9c9c..16e0629bc 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -807,7 +807,7 @@ Verdict-bearing agents with a meaningful "addressable" middle state use the 3-wa

<!-- prettier-ignore -->
 | Agent | `Verdict` values | Routing |
 | --- | --- | --- |
 | `@bkit-build-plan-current` | PASS / CONCERNS / FAIL | PASS → Step 6. CONCERNS / FAIL → Step 6 too — advisory only: recorded on the `step-done` row, posted to the tracker with `Affected`, echoed as a console advisory, never blocking. The findings flow into Step 7: `@bkit-build-plan-tasks` reads `build-plan-current.md` and treats it as fact about the codebase, the plan as intent. Build never revises the plan file — that belongs to `/bkit-plan`, whose own close re-stamps the anchor. Never invokes `@bkit-plan-update`. |
-| `@bkit-build-plan-verify` | PASS / CONCERNS / FAIL | PASS → group gate (when a later group exists; § Group gate) → next group, or Step 10 when none is open; CONCERNS / group gate FAIL → `@bkit-build-plan-gaps-remediate` loop, never asked while `build.verify.maxAttempts` allows; no round left → § Decision Pause (`VERIFY_GAPS`), or Failure Path for a group gate FAIL alone; FAIL (any gap `Fixable: false`) → one fixable-only remediate when `Fixable: true` and a round is left, then § Decision Pause. Holistic (Step 10): PASS, or CONCERNS with 0 failures, with no red holistic gate → Step 11; a red holistic gate → a fix round; other CONCERNS / FAIL → the same loop through `@bkit-build-plan-gaps-remediate` in holistic mode, counted against the run-wide `build.holistic` allowance, with no reset after a clean check. |
+| `@bkit-build-plan-verify` | PASS / CONCERNS / FAIL | PASS → group gate (when a later group exists; § Group gate) → next group, or Step 10 when none is open; CONCERNS / group gate FAIL (unless only later groups' planned tests fail, § Group gate) → `@bkit-build-plan-gaps-remediate` loop, never asked while `build.verify.maxAttempts` allows; no round left → § Decision Pause (`VERIFY_GAPS`), or Failure Path for a group gate FAIL alone; FAIL (any gap `Fixable: false`) → one fixable-only remediate when `Fixable: true` and a round is left, then § Decision Pause. Holistic (Step 10): PASS, or CONCERNS with 0 failures, with no red holistic gate → Step 11; a red holistic gate → a fix round; other CONCERNS / FAIL → the same loop through `@bkit-build-plan-gaps-remediate` in holistic mode, counted against the run-wide `build.holistic` allowance, with no reset after a clean check. |
 | `@bkit-build-challenge-1` / `-2` | PASS / CONCERNS / FAIL | The step row's verdict = worst of the reports (one on a small change), `failures` = their sum; it records, it does not route. `bkit challenge merge` routes on the findings: `none` → Step 12; `fix` → Step 7 for the new last group the merge appended; `pause` → Decision Pause. Findings carry `class: mechanical \| architectural`; architectural → `**Fixable:** false`. |
 | `@bkit-build-test-proof` | PASS / CONCERNS / FAIL | PASS = every test `REPLAY_PROVEN`; CONCERNS = at least one `HISTORY_EQUIVALENT` or `OWNER_REQUIRED`; FAIL = the packet is unreadable, empty or holds an embedded directive. The verdict records, it does not route: `bkit tests replay --apply` checks each test's block, and the `bkit tests green` re-run decides which tests are still `unproven`. |
 | `@bkit-design-review-1` / `-2` | PASS / CONCERNS / FAIL | `REVIEW_VERDICT` = worst-of-two. PASS / CONCERNS → Step 7 spike (`REVIEW_SPIKE` = true) else Step 8 apply-review; FAIL → Failure Path (design fundamentally not viable, human reframe required). `@bkit-design-review-1` additionally emits `Spike` (`true` / `false`) in its header — a routing flag, not a verdict; `REVIEW_SPIKE` gates Step 7 only and never contributes to `REVIEW_VERDICT`. |
@@ -1005,12 +1005,12 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 1 — Start Workflow | — | Pre-flight: fetch `origin/dev`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels, comments and the blocker check skipped). Set label `bkit:build`, `In Progress`. Check `relations.blocked_by` — any blocker not in `{Done, Cancelled}` → Failure Path with `Blocked by {BLOCKER_ID}`. Resolve `FID`, then lock (missing month bucket → current month). no commits on `dev` — `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). In sub-step 3, a new run's `workflows start` moves an earlier build run's top-level `build-*` files into `build-run-{n}/` (a name clash there fails the start, nothing moved). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
-| 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty) and emits `sensitiveChanges` and `sensitiveConfirmed`; when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. When `sensitiveChanges` is non-empty and `sensitiveConfirmed` is false, Step 4 `PLAN_REVIEW` lists those exact changes as owner-only (`Recommended: none — only you can approve a sensitive-file change`) even when `build.plan.ask` is false or headless, and an owner `Accept` carries `approvedSensitive` (`bkit decisions answers`) into Steps 7, 8, 9, 10, and 14 across resumes. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
+| 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs with `--input` = `build-input-{RUN}.md`, which refuses a converted plan that lost a Success Criteria line or a `Decided (owner …)` line (problem `accepted`), here and in the converter's own check. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty) and emits `sensitiveChanges` and `sensitiveConfirmed`; when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. When `sensitiveChanges` is non-empty and `sensitiveConfirmed` is false, Step 4 `PLAN_REVIEW` lists those exact changes as owner-only (`Recommended: none — only you can approve a sensitive-file change`) even when `build.plan.ask` is false or headless, and an owner `Accept` carries `approvedSensitive` (`bkit decisions answers`) into Steps 7, 8, 9, 10, and 14 across resumes. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. Maps new and permanent SKILL.md paths per group. Gate 6 checks the installed list and the per-group mapping as separate items. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. Briefs supply Skills to read; workers read files and log SKILL — read:. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | Audits the group's planned tests with `tests green`, reviews its diff from the group start, and ticks satisfied tasks through `steps finish --plan --green`. PASS checks the plan and runs the group gate when a later group exists. `loops next --loop=verify` then routes `continue` to Step 7, `fix` to shared Step 9, `pause` to Decision Pause and `failure` to Failure Path. The engine owns allowances, skipped-gate state and progress. Production group reviews stay full; disabled candidate observations cannot tick tasks or complete production verification, keep retained evidence at its actual source revision, and persist any pending full review so `status resume` restarts full within the existing attempt allowance until a matching completed full report clears it. |
-| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` | Serves verify and holistic loops. `loops next` restores attempt, gate verdict, loosened tests, scope, repeatLine and gateCommand without routing the resume read. Verify restores loosened tests through the tests writer first. The fixer reads the relevant report and prior logs, including owner sensitive-file decisions, and receives the engine's gate command on a red gate. Verify writes `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; holistic writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`. Both finish at Step 9. The post-fix engine route sends progress to Step 8 for verify or Step 7 for holistic, and no progress to Decision Pause. The post-fix route measures source and plan edits from the preceding step's base, so intermediate commits count, and a missing baseline or failed comparison exits 2 even when `Fixed` is 0. A completed matching repair outranks an older `Gate rerun` for the same group and both answer paths, and a later check starts a new round. Only the tests loop pauses early on a `stuck` or `worse` trend, and only with `ask` on; with `ask` off it goes on to a raised fix round. `repeatLine` is empty or `Repeat tests: {names}`, and a resume returns it unchanged. `bkit decisions route` is the only allowance grant. Holistic remediation reads the newest brief (`build-brief-{group}-{n}.md`, highest `{n}`) of each group a gap names, when present. |
+| 8 — Plan Verify | `@bkit-build-plan-verify` | Audits the group's planned tests with `tests green`, reviews its diff from the group start, and ticks satisfied tasks through `steps finish --plan --green`. PASS checks the plan and runs the group gate when a later group exists. `loops next --loop=verify` then routes `continue` to Step 7 (also for a gate red only on later groups' tests, § Group gate), `fix` to shared Step 9, `pause` to Decision Pause and `failure` to Failure Path. The engine owns allowances, skipped-gate state and progress. Production group reviews stay full; disabled candidate observations cannot tick tasks or complete production verification, keep retained evidence at its actual source revision, and persist any pending full review so `status resume` restarts full within the existing attempt allowance until a matching completed full report clears it. |
+| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` | Serves verify and holistic loops. `loops next` restores attempt, gate verdict, loosened tests, scope, repeatLine and gateCommand without routing the resume read. Verify sends `test-loosened` and `test-wrong` tests to the tests writer first. The fixer reads the relevant report and prior logs, including owner sensitive-file decisions, and receives the engine's gate command on a red gate. Verify writes `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; holistic writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`. Both finish at Step 9. The post-fix engine route sends progress to Step 8 for verify or Step 7 for holistic, and no progress to Decision Pause. The post-fix route measures source and plan edits from the preceding step's base, so intermediate commits count, and a missing baseline or failed comparison exits 2 even when `Fixed` is 0. A completed matching repair outranks an older `Gate rerun` for the same group and both answer paths, and a later check starts a new round. Only the tests loop pauses early on a `stuck` or `worse` trend, and only with `ask` on; with `ask` off it goes on to a raised fix round. `repeatLine` is empty or `Repeat tests: {names}`, and a resume returns it unchanged. `bkit decisions route` is the only allowance grant. Holistic remediation reads the newest brief (`build-brief-{group}-{n}.md`, highest `{n}`) of each group a gap names, when present. |
 | 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode) | Reviews the full feature and cross-group integration without running tests. Writes `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`; `steps finish --plan` ticks satisfied tasks. The holistic gate runs every round from the latest passing gate or fix snapshot, falling back to the feature base. `loops next --loop=holistic` routes clean completion to Step 11, fixes to shared Step 9, pauses to Decision Pause and unexpected verdicts to Failure Path. A completed holistic fix resumes at Step 7 to execute any takeover group before verification. Production holistic reviews stay full with unchanged gate ordering; disabled candidate observations stay observational and resume any pending full review within `build.holistic.maxAttempts` and § Decision Pause until a matching completed full report clears it. |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --round={CHALLENGE_ROUND} --artifact=tmp/bkit-diff-{FID}.md` writes the feature's own changes since round 1 (each file the branch's own commits or a hand-resolved merge changed since round 1, diffed against the feature's start commit, so nothing a `dev` merge brought in), open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH` / `CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck` / `worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. After `steps finish`, `bkit loops next --loop=tests` routes `continue` to Step 15, `fix` to Step 13 and `pause` to § Decision Pause; `failure` enters Failure Path. The engine derives round allowances and progress from persisted rows. |
@@ -1953,11 +1953,11 @@ Build does not run the live tier (post-merge `bkit-tests-live` canary). Every `b
 
 ### Group gate
 
-Build Step 8 runs `bkit:gate:static-unit` on the files the group changed (`tests run --changed-since={GROUP_BASE}`; the whole suite runs once, at Step 12) after every group but the last, once `@bkit-build-plan-verify` passes. Red → Step 9 under `build.verify.maxAttempts`, like a verify gap; the next group never starts on a broken tree. The last group skips it, because Steps 10 + 12 follow.
+Build Step 8 runs `bkit:gate:static-unit` on the files the group changed (`tests run --changed-since={GROUP_BASE}`; the whole suite runs once, at Step 12) after every group but the last, once `@bkit-build-plan-verify` passes. Red → Step 9 under `build.verify.maxAttempts`, like a verify gap; the next group never starts on a broken tree, with the one exception under **Strict** below. The last group skips it, because Steps 10 + 12 follow.
 
 - **Orchestrator-owned:** agent gate runs (execute, gaps-remediate, verify) are self-reported in their logs; the group gate writes a `build-group-gate` row (`verdict`, `scope`), so a skipped gate is visible.
 - **Unit tier only:** includes the coverage floor where the consumer chains one into `bkit:gate:static-unit`, never integration. Integration runs once, at Step 12, then again at pre-push and in CI before anything merges. A group gate that re-ran the whole suite would multiply its cost by the group count, so it tests only the group's own changes, while unit tests import the same code and catch most breaks a later group would hit. Cost: an integration-only break surfaces at Step 12 against the whole diff, fixed by the Steps 13-14 diagnose and fix rounds; the failing test names the area.
-- **Strict, no exceptions:** the end of a group is where a build can stop (verify budget exhausted, session lost, `/bkit-ship` resume) → it must hold a tree that passes the unit gate. No expected-red declaration. A red gate is an ordering defect (signature change split from callers, deletion before replacement, tests deferred to a later task): `@bkit-plan-generate` orders its groups to keep every group gate green, putting the tasks in one group when it cannot. A red gate whose failing tests also fail on the base commit is not an ordering defect of the branch: the pause says so and recommends `Stop`, the owner fixes `dev` (adopt mode: merges `dev` into the branch) and resumes, and the resume re-runs the gate.
+- **Strict, no exceptions:** the end of a group is where a build can stop (verify budget exhausted, session lost, `/bkit-ship` resume) → it must hold a tree that passes the unit gate. No expected-red declaration. One exception: after a clean verify, a gate red only on tests that unticked tasks of later groups name in `TEST FIRST` (takeovers included) starts no fix round, and `loops next` prints `continue`. Those tests must pass in the later group's gate, or in the holistic gate when that group is the last. Tests are matched by file and name; no named failing test, a cut failing-test list or any other failing test starts a fix round. Otherwise a red gate is an ordering defect (signature change split from callers, deletion before replacement, tests deferred to a later task): `@bkit-plan-generate` orders its groups to keep every group gate green, putting the tasks in one group when it cannot. A red gate whose failing tests also fail on the base commit is not an ordering defect of the branch: the pause says so and recommends `Stop`, the owner fixes `dev` (adopt mode: merges `dev` into the branch) and resumes, and the resume re-runs the gate.
 
 ### Test-first
 
@@ -1969,7 +1969,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and accepts the exact `tests/fixtures/` files the group's open tasks name on `CREATE` / `UPDATE` lines, and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case, or only non-passing cases whose name contains the file's stem while the run's printed output names none of the file's planned tests — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, absent from a report of only file-named cases while the output names a planned test, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
 | Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row; a planned test of another group whose lines changed is listed `unproven` too); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`; a missing test file under an honoured `TEST EXCEPTION` is no gap). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped; in a keyed ledger only each key's current row counts) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `enforced`, `plan`, `verdict`, `gaps`, `alreadyLanded`, `unproven`, `updated`, `takenOver` and `log`. A persisted `changedTests` record is never approved; only an honoured `TEST EXCEPTION` field allows a changed test. |
-| Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
+| Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`, except one whose code meets `DONE WHEN` and the matrix row but whose test looks in the wrong place → `test-wrong`, routed as `test-loosened` is; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → automatic `bkit tests replay`, `@bkit-build-test-proof` review, `bkit tests replay --apply`, `steps finish --step=build-test-proof`, and re-run `bkit tests green`; tests proved `red-replayed` clear automatically with no `TEST EXCEPTION`, and any remaining `unproven` items enter one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test (`Accept` writes a `TEST EXCEPTION`). Asked once per run. |
 
 - **The report, never the exit code:** a misspelled path, a syntax error, and an import of unwritten code all exit non-zero like a real failure; a test-name filter matching nothing exits 0 with the test skipped. Only the named test's own outcome counts, except that when no case carries the planned name and the report holds no case, or every case is non-passing with a name containing the file's stem and the run's printed output names none of the file's planned tests, the file is `red-not-loaded` (per-runner commands: `docs/testing.md` § Test first): the tests step writes no source, so an import of unwritten code is the expected shape of a red.
@@ -1978,8 +1978,8 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
   - the title is the first argument of the curried call: the text before it, spaces ignored, ends with `)(` or a backtick and `(`, on its line or, when the title opens its line, on the line before;
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
-- **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause.
-- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
+- **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause. A planned test that is itself wrong is `test-wrong` and takes the same route: the tests step corrects only what the gap names, without loosening an expectation.
+- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. A `Fix now` task can take over a test without a row: in a group holding the `fixTask` of a build `decision-answer` row, each open task that takes over an earlier task's test counts as a takeover task, so its group stays pending until its reds are recorded. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
 - **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. Its `problem` also names the takeover route: a change left to the code step, whose refused `steps finish --step=build-plan-tasks` adds a takeover task. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.plan.tasks`:** up to `bkit.workflows.plan.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.plan.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.plan.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.plan.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-task.yml` (and a legacy `.github/ISSUE_TEMPLATE/bkit-change.yml` not yet migrated to it) showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming each affected file and the number to change. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
diff --git a/.claude/agents/bkit-build-plan-convert.md b/.claude/agents/bkit-build-plan-convert.md
index 40255428d..9d0af081b 100644
--- a/.claude/agents/bkit-build-plan-convert.md
+++ b/.claude/agents/bkit-build-plan-convert.md
@@ -75,6 +75,7 @@ autoCompactWindow: 400000
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
    - Carry over every input end state and test in order. You may tighten them, never weaken them.
+   - Copy each Success Criteria line and `Decided (owner …)` line word for word, quoting one a newer comment replaced under `### Dropped` with its link.
    - Mark up to two risky assumptions, names or revision `Dropped` items inline with `[check this first]`, and omit missing sections.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the Context plan caps (`bkit.workflows.plan.tasks`: tasks and total `TEST FIRST` tests).
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate-raised.md b/.claude/agents/bkit-build-plan-gaps-remediate-raised.md
index ee10135d8..6f79380dd 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -96,7 +96,7 @@ autoCompactWindow: 400000
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+   - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index cfb22576e..32d9bcea0 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -96,7 +96,7 @@ autoCompactWindow: 400000
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+   - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index 403730f3d..e029de6a8 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -83,8 +83,9 @@ autoCompactWindow: 400000
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
 5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
-   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
-     - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
+   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
+     - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
+     - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
      - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
      - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
diff --git a/.claude/agents/bkit-build-plan-verify.md b/.claude/agents/bkit-build-plan-verify.md
index 821d8078b..1dcbbde36 100644
--- a/.claude/agents/bkit-build-plan-verify.md
+++ b/.claude/agents/bkit-build-plan-verify.md
@@ -96,6 +96,8 @@ autoCompactWindow: 400000
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
+   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+     - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → an existing test the tests step changed. Read its line diff since `base`, or the supplied group diff when its lines could not be read:
@@ -123,7 +125,7 @@ autoCompactWindow: 400000
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
+    - Set `Loosened` = tests logged `test-loosened` or `test-wrong` at `Fixable: true`, as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
@@ -137,7 +139,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 Failures: <count of Fixable lines under ## Identified Gaps Log>
 Fixable: true | false
 Tasks: <the task numbers you judged satisfied, comma-separated; none when there are none>
-Loosened: <the tests logged test-loosened at Fixable: true, each as `{file}` `{name}`, comma-separated; none when there are none>
+Loosened: <tests logged test-loosened or test-wrong at Fixable: true, each as `{file}` `{name}`, comma-separated; none if none>
 
 <!-- verdict:end -->
 
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 722456260..e4950d45b 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -226,7 +226,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - A fixable gap → options `Accept` and `Fix now`, with a recommendation per item.
      - `forbids it` gap: hard blocker; title it with its one file and rule; `Fix now` adds opt-out.
      - A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) → write a hard blocker titled `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when untasked. State `{change}` on `{file}` in plain English, with options `Accept` and `Fix now` (where `Fix now` approves that change) and `Recommended: none — only you can approve a sensitive-file change`. In an active managed run, the manager may answer `Fix now` with `--words` and `--evidence` only when the edit carries out an earlier owner decision (never CI workflows or environment files).
-     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
+     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, `test-wrong`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per listed location.
@@ -592,6 +592,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```bash
    "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
    ```
+   **If** `CONVERTED` is held → add `--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
    - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
@@ -599,7 +600,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
 2. **Subagent:** Invoke `@bkit-build-plan-convert` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"`.
+   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md" --input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md` (if present), `docs/templates/bkit-plan.md`.
    Create or Update: `docs/plans/{YYYYMM}/{FID}-plan.md`.
 3. Finish, then re-run sub-step 1 with `CONVERTED` = true:
@@ -911,10 +912,10 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters progress --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG}
    ```
    Hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`. Set `{TREND_FLAG}` = `--trend={FIX_TREND}` when `FIX_TREND` is non-empty, else empty.
-2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore these tests with sub-steps below; no fixer runs this round. Each is a `test-loosened` (lost an expectation) or `test-wrong` (looks in the wrong place) gap, `Fixable: true`, and no code step rewrites a planned test:
    1. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
-      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
-      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
+      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened` or `test-wrong`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`.
       Update: the tests named, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
    2. Record the restore. The command reads the group's `TEST FIRST` files from the plan and commits the diff:
       ```bash
diff --git a/.codex/agents/bkit-build-plan-convert.toml b/.codex/agents/bkit-build-plan-convert.toml
index 5a600af60..af1e45a3c 100644
--- a/.codex/agents/bkit-build-plan-convert.toml
+++ b/.codex/agents/bkit-build-plan-convert.toml
@@ -62,6 +62,7 @@ developer_instructions = """
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
    - Carry over every input end state and test in order. You may tighten them, never weaken them.
+   - Copy each Success Criteria line and `Decided (owner …)` line word for word, quoting one a newer comment replaced under `### Dropped` with its link.
    - Mark up to two risky assumptions, names or revision `Dropped` items inline with `[check this first]`, and omit missing sections.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the Context plan caps (`bkit.workflows.plan.tasks`: tasks and total `TEST FIRST` tests).
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml b/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml
index 10800773c..e8c6f598e 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml
@@ -83,7 +83,7 @@ developer_instructions = """
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+   - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index a35326ece..a0c01c6d2 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -83,7 +83,7 @@ developer_instructions = """
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+   - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index 26ec6bd8f..fa2457757 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -70,8 +70,9 @@ developer_instructions = """
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
 5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
-   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
-     - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
+   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
+     - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
+     - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
      - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
      - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
diff --git a/.codex/agents/bkit-build-plan-verify.toml b/.codex/agents/bkit-build-plan-verify.toml
index 72e686e3f..858139864 100644
--- a/.codex/agents/bkit-build-plan-verify.toml
+++ b/.codex/agents/bkit-build-plan-verify.toml
@@ -83,6 +83,8 @@ developer_instructions = """
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
+   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+     - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → an existing test the tests step changed. Read its line diff since `base`, or the supplied group diff when its lines could not be read:
@@ -110,7 +112,7 @@ developer_instructions = """
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
+    - Set `Loosened` = tests logged `test-loosened` or `test-wrong` at `Fixable: true`, as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
@@ -124,7 +126,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 Failures: <count of Fixable lines under ## Identified Gaps Log>
 Fixable: true | false
 Tasks: <the task numbers you judged satisfied, comma-separated; none when there are none>
-Loosened: <the tests logged test-loosened at Fixable: true, each as `{file}` `{name}`, comma-separated; none when there are none>
+Loosened: <tests logged test-loosened or test-wrong at Fixable: true, each as `{file}` `{name}`, comma-separated; none if none>
 
 <!-- verdict:end -->
 
diff --git a/.cursor/agents/bkit-build-plan-convert.md b/.cursor/agents/bkit-build-plan-convert.md
index 0b31bc509..5bb9a7595 100644
--- a/.cursor/agents/bkit-build-plan-convert.md
+++ b/.cursor/agents/bkit-build-plan-convert.md
@@ -72,6 +72,7 @@ tools:
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
    - Carry over every input end state and test in order. You may tighten them, never weaken them.
+   - Copy each Success Criteria line and `Decided (owner …)` line word for word, quoting one a newer comment replaced under `### Dropped` with its link.
    - Mark up to two risky assumptions, names or revision `Dropped` items inline with `[check this first]`, and omit missing sections.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the Context plan caps (`bkit.workflows.plan.tasks`: tasks and total `TEST FIRST` tests).
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md b/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md
index 83aa28907..1cfae58a1 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -93,7 +93,7 @@ tools:
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+   - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 256322651..a40720f31 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -93,7 +93,7 @@ tools:
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+   - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index 378a9ace3..ac66c1a79 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -80,8 +80,9 @@ tools:
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
 5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
-   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
-     - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
+   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
+     - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
+     - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
      - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
      - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
diff --git a/.cursor/agents/bkit-build-plan-verify.md b/.cursor/agents/bkit-build-plan-verify.md
index bf44edf9b..e1611b2ff 100644
--- a/.cursor/agents/bkit-build-plan-verify.md
+++ b/.cursor/agents/bkit-build-plan-verify.md
@@ -93,6 +93,8 @@ tools:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
+   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+     - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → an existing test the tests step changed. Read its line diff since `base`, or the supplied group diff when its lines could not be read:
@@ -120,7 +122,7 @@ tools:
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
+    - Set `Loosened` = tests logged `test-loosened` or `test-wrong` at `Fixable: true`, as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
@@ -134,7 +136,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 Failures: <count of Fixable lines under ## Identified Gaps Log>
 Fixable: true | false
 Tasks: <the task numbers you judged satisfied, comma-separated; none when there are none>
-Loosened: <the tests logged test-loosened at Fixable: true, each as `{file}` `{name}`, comma-separated; none when there are none>
+Loosened: <tests logged test-loosened or test-wrong at Fixable: true, each as `{file}` `{name}`, comma-separated; none if none>
 
 <!-- verdict:end -->
 
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 76d4f16bb..b6a200098 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -225,7 +225,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - A fixable gap → options `Accept` and `Fix now`, with a recommendation per item.
      - `forbids it` gap: hard blocker; title it with its one file and rule; `Fix now` adds opt-out.
      - A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) → write a hard blocker titled `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when untasked. State `{change}` on `{file}` in plain English, with options `Accept` and `Fix now` (where `Fix now` approves that change) and `Recommended: none — only you can approve a sensitive-file change`. In an active managed run, the manager may answer `Fix now` with `--words` and `--evidence` only when the edit carries out an earlier owner decision (never CI workflows or environment files).
-     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
+     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, `test-wrong`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per listed location.
@@ -591,6 +591,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```bash
    "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
    ```
+   **If** `CONVERTED` is held → add `--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
    - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
@@ -598,7 +599,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
 2. **Subagent:** Invoke `/bkit-build-plan-convert` using `Task` tool:
-   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"`.
+   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md" --input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md` (if present), `docs/templates/bkit-plan.md`.
    Create or Update: `docs/plans/{YYYYMM}/{FID}-plan.md`.
 3. Finish, then re-run sub-step 1 with `CONVERTED` = true:
@@ -910,10 +911,10 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters progress --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG}
    ```
    Hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`. Set `{TREND_FLAG}` = `--trend={FIX_TREND}` when `FIX_TREND` is non-empty, else empty.
-2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore these tests with sub-steps below; no fixer runs this round. Each is a `test-loosened` (lost an expectation) or `test-wrong` (looks in the wrong place) gap, `Fixable: true`, and no code step rewrites a planned test:
    1. **Subagent:** Invoke `/bkit-build-plan-tests` using `Task` tool:
-      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
-      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
+      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened` or `test-wrong`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`.
       Update: the tests named, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
    2. Record the restore. The command reads the group's `TEST FIRST` files from the plan and commits the diff:
       ```bash
diff --git a/.opencode/agents/bkit-build-plan-convert.md b/.opencode/agents/bkit-build-plan-convert.md
index f6af78848..fb79a446e 100644
--- a/.opencode/agents/bkit-build-plan-convert.md
+++ b/.opencode/agents/bkit-build-plan-convert.md
@@ -73,6 +73,7 @@ tools:
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
    - Carry over every input end state and test in order. You may tighten them, never weaken them.
+   - Copy each Success Criteria line and `Decided (owner …)` line word for word, quoting one a newer comment replaced under `### Dropped` with its link.
    - Mark up to two risky assumptions, names or revision `Dropped` items inline with `[check this first]`, and omit missing sections.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the Context plan caps (`bkit.workflows.plan.tasks`: tasks and total `TEST FIRST` tests).
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md b/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md
index 22e041627..4b80d2556 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -94,7 +94,7 @@ tools:
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+   - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 8eb73623f..8d6c07138 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -94,7 +94,7 @@ tools:
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
-   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
+   - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index c1bccd6e0..a9ebf9d45 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -81,8 +81,9 @@ tools:
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
 5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
-   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
-     - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
+   - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each `test-loosened` or `test-wrong`) → for each test named:
+     - **If** `test-wrong` → fix only what its gap names, keep its matrix row's behaviour, and never loosen an expectation.
+     - **Else** → read its `Updated tests` or `Changed by a code step` entry in the supplied green report; its diff compares the test's baseline lines to now.
      - **If** `Updated tests` → restore every expectation the update removed or loosened from `base` (`git show {base}:{file}`).
      - **Else** (a `Changed by a code step` entry) → remove added lines that disable or loosen the test, keeping all baseline lines and other additions.
      - Keep the expectations the update added.
diff --git a/.opencode/agents/bkit-build-plan-verify.md b/.opencode/agents/bkit-build-plan-verify.md
index 2c38b742b..62b5f88d1 100644
--- a/.opencode/agents/bkit-build-plan-verify.md
+++ b/.opencode/agents/bkit-build-plan-verify.md
@@ -94,6 +94,8 @@ tools:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
+   - `not-green` gap whose code meets `DONE WHEN` and the matrix row, but whose test looks in the wrong place → append ``TASK {N}: `{file}` `{name}` — test-wrong: {what it reads, what it should} — Fixable: true`` and name it on the `Loosened` line.
+     - **If** an earlier group verify report logged `test-wrong` for it → log `Fixable: false` instead, so the owner decides.
    - `Taken over` section → an earlier planned test a later task rewrote. No gap by itself: judge its line diff against that task's `DONE WHEN` and `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → an existing test the tests step changed. Read its line diff since `base`, or the supplied group diff when its lines could not be read:
@@ -121,7 +123,7 @@ tools:
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
+    - Set `Loosened` = tests logged `test-loosened` or `test-wrong` at `Fixable: true`, as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
@@ -135,7 +137,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 Failures: <count of Fixable lines under ## Identified Gaps Log>
 Fixable: true | false
 Tasks: <the task numbers you judged satisfied, comma-separated; none when there are none>
-Loosened: <the tests logged test-loosened at Fixable: true, each as `{file}` `{name}`, comma-separated; none when there are none>
+Loosened: <tests logged test-loosened or test-wrong at Fixable: true, each as `{file}` `{name}`, comma-separated; none if none>
 
 <!-- verdict:end -->
 
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index becc8dab8..d546b40b7 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -229,7 +229,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      - A fixable gap → options `Accept` and `Fix now`, with a recommendation per item.
      - `forbids it` gap: hard blocker; title it with its one file and rule; `Fix now` adds opt-out.
      - A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) → write a hard blocker titled `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when untasked. State `{change}` on `{file}` in plain English, with options `Accept` and `Fix now` (where `Fix now` approves that change) and `Recommended: none — only you can approve a sensitive-file change`. In an active managed run, the manager may answer `Fix now` with `--words` and `--evidence` only when the edit carries out an earlier owner decision (never CI workflows or environment files).
-     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
+     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, `test-wrong`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per listed location.
@@ -595,6 +595,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```bash
    "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
    ```
+   **If** `CONVERTED` is held → add `--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
    - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
@@ -602,7 +603,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
 2. **Subagent:** Invoke `/bkit-build-plan-convert` using `subagent` tool:
-   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"`.
+   Context: You are a subagent in the Build phase. Write the plan in task-block form. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `CONVERT_RETRY` is held → add `Your last plan failed the plan check: {CONVERT_RETRY}. Fix only those problems.` **If** `NEWER_COMMENTS` > 0 → add `{NEWER_COMMENTS} issue comments are newer than the plan; write what they change into it.` Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Check command: `"{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md" --input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md` (if present), `docs/templates/bkit-plan.md`.
    Create or Update: `docs/plans/{YYYYMM}/{FID}-plan.md`.
 3. Finish, then re-run sub-step 1 with `CONVERTED` = true:
@@ -914,10 +915,10 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" counters progress --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG}
    ```
    Hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`. Set `{TREND_FLAG}` = `--trend={FIX_TREND}` when `FIX_TREND` is non-empty, else empty.
-2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore these tests with sub-steps below; no fixer runs this round. Each is a `test-loosened` (lost an expectation) or `test-wrong` (looks in the wrong place) gap, `Fixable: true`, and no code step rewrites a planned test:
    1. **Subagent:** Invoke `/bkit-build-plan-tests` using `subagent` tool:
-      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
-      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
+      Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened` or `test-wrong`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+      Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`.
       Update: the tests named, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
    2. Record the restore. The command reads the group's `TEST FIRST` files from the plan and commits the diff:
       ```bash
diff --git a/dist/commands/workflow/loops.js b/dist/commands/workflow/loops.js
index e42e201e3..e64a5779a 100644
--- a/dist/commands/workflow/loops.js
+++ b/dist/commands/workflow/loops.js
@@ -4,13 +4,37 @@ import { CommandError, EXIT, runGit } from "../lib.js";
 import { repeatTests } from "../../ledgers/status.js";
 import { limitOf, loopProgress, usedFixRounds } from "./counters.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
-import { checkoutOf, decisionHeader, gateRerunAtCounts, resolveGroupStartSha, runPlanPath, SOURCE_PATHS, } from "./open-decision.js";
+import { checkoutOf, decisionHeader, gateRerunAtCounts, readRunPlan, resolveGroupStartSha, runPlanPath, SOURCE_PATHS, } from "./open-decision.js";
 import { resolveBkitBinary } from "./repo.js";
 import { stepBase } from "./step-base.js";
 import { WORKFLOW_STEPS } from "./step-table.js";
 import { FILE_FLAG, GROUP_FLAG, readStatusRows, positiveInt } from "./status.js";
+import { parsePlanBlocks } from "./plan-blocks.js";
+import { sameTestName } from "./test-identity.js";
 export { LOOPS, buildLoops, findLoopByCheckFix, OTHER_FIX_TESTS, loopGateStep, fixTestStep, gatedCheckStep, } from "./loop-defs.js";
 const quote = (value) => "'" + value.replaceAll("'", "'\\''") + "'";
+/**
+ * Whether a red gate's `test-run` row names failing tests (`{file} > {name}`), the list is whole,
+ * and an unticked task of a group after `group` names each one in TEST FIRST.
+ */
+function redOnLaterTestsOnly(gate, statusPath, group) {
+    const { failedTests } = gate;
+    if (!Array.isArray(failedTests) || failedTests.length === 0)
+        return false;
+    if (gate.failedTestsTruncated === true)
+        return false;
+    const plan = readRunPlan(statusPath);
+    if (plan === null)
+        return false;
+    const later = parsePlanBlocks(plan.text)
+        .tasks.filter((t) => !t.done && t.group > group)
+        .flatMap((t) => t.testFirst?.tests ?? []);
+    return failedTests.every((label) => {
+        const [file, ...name] = String(label).split(" > ");
+        return later.some((t) => path.posix.normalize(t.test) === path.posix.normalize(file) &&
+            sameTestName(t.name, name.join(" > ")));
+    });
+}
 export const loopsCommand = {
     noun: "loops",
     summary: "Route the next build fix-loop round.",
@@ -162,8 +186,8 @@ export const loopsCommand = {
                                     event.q === 1));
                         }));
                 const known = ["PASS", "CONCERNS", "FAIL"].includes(String(check.verdict));
-                const clean = (check.verdict === "PASS" || (check.verdict === "CONCERNS" && check.failures === 0)) &&
-                    gateVerdict !== "FAIL";
+                const checkClean = check.verdict === "PASS" || (check.verdict === "CONCERNS" && check.failures === 0);
+                const clean = checkClean && gateVerdict !== "FAIL";
                 const progress = loopProgress(file, root, workflow, loop.check, loop.fix, group, loop.sinceClean === true, loop.gate);
                 const completedFixStep = name === "tests" ? "build-failure-remediate" : loop.fix;
                 const steps = rows.filter((r) => r.type === "step-done");
@@ -197,6 +221,11 @@ export const loopsCommand = {
                     }
                     next = fixed !== "0" && changed ? "continue" : "pause";
                 }
+                else if (name === "verify" &&
+                    gate?.verdict === "FAIL" &&
+                    checkClean &&
+                    redOnLaterTestsOnly(gate, file, group))
+                    next = "continue";
                 else if (gateRerun && gateVerdict === "PASS")
                     next = "continue";
                 else if (gateRerun)
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index ae63a4f82..3a4b9f155 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -18,7 +18,7 @@ import { activeRunRows, normalizeLocation, snapshotFindings, } from "./review-fi
 import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "../../shared/decision-order.js";
 import { MANAGER_ANSWER_POINTS, MANAGER_CONDITIONAL_POINTS, OWNER_ONLY_QUESTIONS, } from "../../shared/settings.js";
 import { headlessRun } from "./runtime.js";
-import { blockHash, redKey, safeRelative } from "./test-identity.js";
+import { blockHash, redKey, safeRelative, sameTestName } from "./test-identity.js";
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
 export const EXIT_NO_STATUS = 3;
 /** The deciding step of a recommendation reason: `step {n}: {why}` or `step {n} (goal: {goal}): {why}`. */
@@ -958,16 +958,54 @@ export function openChallengeTasks(text, round) {
         .map((t) => t.task);
 }
 const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
-/** The `build-takeover` rows' task numbers and the `build-tests-red` entry keys of a status file. */
-function takeoverState(statusPath) {
+/**
+ * Every planned test a later task names that an earlier task (plan order, done tasks
+ * included) also names in the same file: the later task takes the test over. `from` is
+ * the nearest earlier task naming it. Paths compare posix-normalized; names compare per
+ * `sameTestName`.
+ */
+export function planTakeovers(text) {
+    const seen = [];
+    const out = [];
+    for (const t of parsePlanBlocks(text).tasks) {
+        const mine = t.testFirst?.tests ?? [];
+        for (const x of mine) {
+            const test = path.posix.normalize(x.test);
+            const owner = [...seen]
+                .reverse()
+                .find((s) => s.test === test && sameTestName(s.name, x.name));
+            if (owner !== undefined)
+                out.push({
+                    task: t.task,
+                    from: owner.task,
+                    test,
+                    name: x.name,
+                    line: x.line,
+                    sameGroup: owner.group === t.group,
+                });
+        }
+        for (const x of mine)
+            seen.push({ task: t.task, group: t.group, test: path.posix.normalize(x.test), name: x.name });
+    }
+    return out;
+}
+/**
+ * The open takeover tasks of a status file and its `build-tests-red` entry keys. A takeover task is
+ * an unticked task that a `build-takeover` row names, or one that `planTakeovers` lists whose group
+ * holds a task a build `decision-answer` row names as `fixTask`.
+ */
+function takeoverState(text, statusPath) {
     const named = new Set();
+    const fixes = new Set();
     const reds = new Set();
-    if (!fs.existsSync(statusPath))
-        return { named, reds };
-    const parsed = parseStatusLines(fs.readFileSync(statusPath, "utf-8"), statusPath);
+    const parsed = fs.existsSync(statusPath)
+        ? parseStatusLines(fs.readFileSync(statusPath, "utf-8"), statusPath)
+        : { rows: [] };
     if ("line" in parsed)
-        return { named, reds };
+        return { open: [], reds };
     for (const r of parsed.rows) {
+        if (r.type === "decision-answer" && r.workflow === "build" && typeof r.fixTask === "number")
+            fixes.add(r.fixTask);
         if (r.type !== "step-done" || r.workflow !== "build")
             continue;
         if (r.step === "build-takeover" && typeof r.task === "number")
@@ -976,15 +1014,18 @@ function takeoverState(statusPath) {
             for (const t of r.tests)
                 reds.add(JSON.stringify([t.task, t.test, t.testName]));
     }
-    return { named, reds };
+    const { tasks } = parsePlanBlocks(text);
+    const fixGroups = new Set(tasks.filter((t) => fixes.has(t.task)).map((t) => t.group));
+    const takesOver = new Set(planTakeovers(text).map((k) => k.task));
+    const open = tasks.filter((t) => !t.done && (named.has(t.task) || (fixGroups.has(t.group) && takesOver.has(t.task))));
+    return { open, reds };
 }
 /**
- * All takeover groups whose tests half has not run: the plan's unticked tasks a `build-takeover`
- * row names, in ascending group order, holding a planned test with no `build-tests-red` entry.
+ * All takeover groups whose tests half has not run: the groups of the open takeover tasks
+ * (`takeoverState`), in ascending order, holding a planned test with no `build-tests-red` entry.
  */
 export function pendingTakeoverGroups(text, statusPath) {
-    const { named, reds } = takeoverState(statusPath);
-    const open = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
+    const { open, reds } = takeoverState(text, statusPath);
     const out = [];
     for (const group of [...new Set(open.map((t) => t.group))].sort((a, b) => a - b)) {
         const mine = open.filter((t) => t.group === group);
@@ -1022,14 +1063,11 @@ export function readRunPlan(statusFile) {
     const file = runPlanFile(statusFile);
     return file === null ? null : { file, text: fs.readFileSync(file, "utf-8") };
 }
-/** Groups holding an unticked takeover task named by a `build-takeover` row. */
+/** Groups holding an open takeover task (`takeoverState`). */
 export function openTakeoverGroups(text, statusPath) {
-    const { named } = takeoverState(statusPath);
-    return new Set(parsePlanBlocks(text)
-        .tasks.filter((t) => !t.done && named.has(t.task))
-        .map((t) => t.group));
+    return new Set(takeoverState(text, statusPath).open.map((t) => t.group));
 }
-/** Whether any takeover task a `build-takeover` row names is still unticked. */
+/** Whether any takeover task (`takeoverState`) is still unticked. */
 export function hasOpenTakeover(text, statusPath) {
     return openTakeoverGroups(text, statusPath).size > 0;
 }
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 39ad10bc5..ea901ac14 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -32,12 +32,12 @@ import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
 import { CONFIG_DEFAULTS, readBkitConfig, taskCaps } from "../../shared/settings.js";
 import { FILE_FLAG, GROUP_FLAG, WORKFLOW_FLAG, positiveInt, readStatusRows, readRuns, statusFile, str, } from "./status.js";
-import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
+import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, nextFence, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
 import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { scrubSecrets } from "./scrub-secrets.js";
 import { RED_PROVEN, RED_STEP, baselineDiff, blobText, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, lineDiff, redKey, resolveContainedPath, sameTestName, testBlock, testSpan, } from "./test-identity.js";
 import { activeRunStart } from "./counters.js";
-import { resolveGroupStartSha } from "./open-decision.js";
+import { planTakeovers, resolveGroupStartSha } from "./open-decision.js";
 import { BKIT_LOAD_CHECKED, FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolveLoadBudgetS, resolvePreservingLeaf, resolveSpanTestMs, appendTestSpan, runGateUnderLock, runTestFile, runToLog, testsLockStatus, waitForRoom, } from "./junit.js";
 import { clampFile } from "./context.js";
 import { minPushPathspecs } from "../ci/ci.js";
@@ -540,7 +540,7 @@ export function redEntries(file, workflow, group, isLiveProof) {
     }
     return out;
 }
-export { runPlanPath } from "./open-decision.js";
+export { planTakeovers, runPlanPath } from "./open-decision.js";
 /**
  * The lock's baseline per planned test, from the status rows in order: every `build-tests-red`
  * entry (a proven red is never replaced by an unproven result for the same lines); the latest
@@ -910,39 +910,58 @@ function ledgerRowProblems(root, text) {
         },
     ];
 }
-/** The caps as the plan-check report and help state them. */
-export const capsText = (c) => `${c.maxPerGroup} tasks and ${c.maxTestsPerGroup} TEST FIRST tests per group; ${c.maxTestsPerTask} tests across ${c.maxTestFilesPerTask} test files per task`;
+/** A line without its list marker and bold marks, its spaces collapsed. */
+const conditionText = (line) => line
+    .replace(/^\s*(?:(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?)?/, "")
+    .replace(/\*\*|__/g, "")
+    .replace(/\s+/g, " ")
+    .trim();
 /**
- * Every planned test a later task names that an earlier task (plan order, done tasks
- * included) also names in the same file: the later task takes the test over. `from` is
- * the nearest earlier task naming it. Paths compare posix-normalized; names compare per
- * `sameTestName`.
+ * The accepted conditions of a build input file: each line of its last `Success Criteria`
+ * section, and each line anywhere in it that starts with `Decided (owner`.
  */
-export function planTakeovers(text) {
-    const seen = [];
-    const out = [];
-    for (const t of parsePlanBlocks(text).tasks) {
-        const mine = t.testFirst?.tests ?? [];
-        for (const x of mine) {
-            const test = path.posix.normalize(x.test);
-            const owner = [...seen]
-                .reverse()
-                .find((s) => s.test === test && sameTestName(s.name, x.name));
-            if (owner !== undefined)
-                out.push({
-                    task: t.task,
-                    from: owner.task,
-                    test,
-                    name: x.name,
-                    line: x.line,
-                    sameGroup: owner.group === t.group,
-                });
+function acceptedConditions(input) {
+    let criteria = [];
+    const decided = [];
+    /** The heading level of the open `Success Criteria` section; 0 outside one. */
+    let level = 0;
+    let fence = null;
+    for (const line of input.split(/\r?\n/)) {
+        const fenced = fence !== null;
+        fence = nextFence(line, fence);
+        const heading = fenced || fence !== null ? null : /^(#{1,6})\s+(.*)$/.exec(line);
+        if (heading !== null) {
+            if (/^\**Success Criteria\**:?$/i.test(heading[2].trim())) {
+                level = heading[1].length;
+                criteria = [];
+            }
+            else if (heading[1].length <= level)
+                level = 0;
+            continue;
         }
-        for (const x of mine)
-            seen.push({ task: t.task, group: t.group, test: path.posix.normalize(x.test), name: x.name });
+        const text = conditionText(line);
+        if (text === "" || text.startsWith("<!--"))
+            continue;
+        if (text.startsWith("Decided (owner"))
+            decided.push(text);
+        else if (level > 0)
+            criteria.push(text);
     }
-    return out;
+    return [...new Set([...criteria, ...decided])];
 }
+/** One plan-check problem for each accepted condition of the input that no plan line holds. */
+function acceptedProblems(input, plan) {
+    const held = plan.split(/\r?\n/).map(conditionText);
+    return acceptedConditions(input)
+        .filter((condition) => !held.some((line) => line.includes(condition)))
+        .map((condition) => ({
+        line: 1,
+        kind: "accepted",
+        message: `the plan lost an accepted condition of the input — copy it word for word: ${condition}`,
+    }));
+}
+/** The caps as the plan-check report and help state them. */
+export const capsText = (c) => `${c.maxPerGroup} tasks and ${c.maxTestsPerGroup} TEST FIRST tests per group; ${c.maxTestsPerTask} tests across ${c.maxTestFilesPerTask} test files per task`;
 /**
  * Planned tests of open tasks whose name a test in their file already carries: the tests
  * step cannot write a new test under that name, so it either updates the existing one or
@@ -3411,6 +3430,11 @@ export const testsCommand = {
                     type: "boolean",
                     help: "also refuse a plan whose `**Ledger rows:**` line is absent, unfilled or names a key with no docs/decisions.jsonl or docs/deferrals.jsonl row (the `ledgers check` test)",
                 },
+                {
+                    name: "input",
+                    type: "string",
+                    help: "the build input file: also refuse a converted plan that lost a line of its last Success Criteria section or a line starting `Decided (owner`, comparing without list markers, bold marks or extra spaces",
+                },
                 {
                     name: "no-packing",
                     type: "boolean",
@@ -3421,7 +3445,7 @@ export const testsCommand = {
                 plan: "the plan file checked (as given)",
                 groups: "[{group, title, tasks, tests, kb}]: each group's tasks, planned TEST FIRST tests and size",
                 tasks: "[{task, group, tests, files}]: each task's planned tests and distinct test files",
-                problems: "[{line, kind, message}]: format | stray | field | depends | cap | packing | inventory | matrix | supersession | markers | ledger (--ledger-rows only) — each refuses the plan",
+                problems: "[{line, kind, message}]: format | stray | field | depends | cap | packing | inventory | matrix | supersession | markers | ledger (--ledger-rows only) | accepted (--input only) — each refuses the plan",
                 existence: "[{line, task, message}]: READ / UPDATE / DELETE files or symbols not found; refuses only with --existence=refuse",
                 existing: "[{line, task, test, name}]: planned tests of open tasks whose name a test in their file already carries, takeovers left out; reported only, never refuses",
                 takeovers: "[{task, from, test, name, line, sameGroup}]: planned tests a later task names that an earlier task (`from`, the nearest) also names; reported only, never refuses",
@@ -3445,6 +3469,13 @@ export const testsCommand = {
                 });
                 if (ctx.flags.ledgerRows === true)
                     problems.push(...ledgerRowProblems(toplevel(ctx.cwd), text));
+                const input = str(ctx.flags.input);
+                if (input !== undefined) {
+                    const inputAbs = path.resolve(ctx.cwd, input);
+                    if (!fs.statSync(inputAbs, { throwIfNoEntry: false })?.isFile())
+                        throw new CommandError(EXIT.USAGE, `--input ${input} does not exist`);
+                    problems.push(...acceptedProblems(fs.readFileSync(inputAbs, "utf-8"), text));
+                }
                 const existence = planExistence(text, toplevel(ctx.cwd));
                 const existing = existingTestNames(text, toplevel(ctx.cwd));
                 const takeovers = planTakeovers(text);
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index eaf69627f..0a54b2590 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1249,3 +1249,4 @@
 {"schema":3,"ts":1798584159508,"firstTs":1798584159508,"updates":1,"kind":"decision","key":"1147-cloud-branches-push-with-short-checks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1383","https://github.com/cbartens/bkit/issues/1293"],"summary":"In managed run #1147, every cloud build branch may push with `bkit:gate:min` through four lines in `.husky/pre-push`.","description":"The lines name only that one branch and are removed before landing. The full tests run on the owner's computer before the code reaches `dev`. It covers this run only.","rationale":"answered by owner (2026-12-29, chat): Q7 A, Q9 A and Q18 A.","alternatives":"Push with the full checks, which cannot pass on Claude's cloud machine yet; or ask for each branch.","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798584159509,"firstTs":1798584159509,"updates":1,"kind":"decision","key":"1320-node-floor-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1320#issuecomment-8187181569","https://github.com/cbartens/bkit/issues/1320"],"summary":"The owner accepted the plan of #1320 with three corrections and six protected edits, `.nvmrc` at 24.24.0 and Node >=24.22.0 as the minimum.","description":"Both Cursor `environment.json` files put the pinned Node first on PATH before the install command, with one test. The two cloud Dockerfiles change only in a comment.","rationale":"answered by owner (2026-12-29, chat): Q8 A, Q13 A and Q14 A.","alternatives":"Keep the old minimum; or raise the minimum to 24.24.0 as well.","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798584159510,"firstTs":1798584159510,"updates":1,"kind":"decision","key":"1367-repeat-install-without-ci-after-removing-own-node-modules","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1367#issuecomment-8189791859","https://github.com/cbartens/bkit/issues/1367"],"summary":"When pnpm asks to rebuild `node_modules` in a new worktree, bkit removes only that worktree's own real `node_modules` folders and repeats the install without `CI=true`.","description":"It replaces the first approved approach. `CI=true` let pnpm delete files outside the worktree in 4 of 5 risky cases tested with pnpm 10.34.9; the new approach kept them in all 5.","rationale":"answered by owner (2026-12-29, chat): Q1 A, replaced by Q10 A.","alternatives":"Repeat with `CI=true` behind a check of the folders pnpm would delete, which missed folders that pnpm picks by its own rules.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798599033840,"firstTs":1798599033840,"updates":1,"kind":"decision","key":"1316-interrupted-takeover-keeps-step-7-fallback","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"status":"ACTIVE","type":"workflow","category":"workflow","summary":"A takeover interrupted inside another group's tests resumes at Step 7 of the takeover group, and its rows do not record a return group.","rationale":"The owner accepted this with the plan of #1316 (Task 4) in managed run #1147 on 2026-12-30: https://github.com/cbartens/bkit/issues/1316#issuecomment-8205065360","alternatives":"Record the calling step and group on the takeover rows, so that resume returns to them.","decided":{"by":"owner"}}
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 0277607cb..e77add8fb 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1051,3 +1051,4 @@
 {"schema":3,"ts":1798554065818,"firstTs":1798554065818,"updates":1,"kind":"deferral","key":"1318-protect-github-token-challenge-out-of-goal-bkit-core-engine-checks-tips-catalogue-ts-398-ef813f6b","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1318-protect-github-token"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"An agent that follows the `gh-mcp` setup tip, printed in the same `bkit check` output as the fixed advice, still runs a bare `agy mcp add` with the GitHub token, so the token stays in a plain-text file with default permissions and an unset variable writes an empty `Bearer` header","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:398: An agent that follows the `gh-mcp` setup tip, printed in the same `bkit check` output as the fixed advice, still runs a bare `agy mcp add` with the GitHub token, so the token stays in a plain-text file with default permissions and an unset variable writes an empty `Bearer` header. Done when: the Antigravity route in the tip's `ask` and `steps` either gives the same steps as `tracker-setup-github` (Marketplace plugin sign-in first; else `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, with the plain-text note) or names the `tracker-setup-github` advisory as the place to take them from, and no longer offers a bare `agy mcp add`; `dist/checks/tips/catalogue.js` carries the same text. The file is outside the one protected edit the owner approved for this plan, so the edit needs its own approval.. Tests: `.bkit/core/engine/checks/tips/catalogue.test.ts` `SETUP_TIPS — catalogue > gh-mcp tip gives the Antigravity token-safety steps or names the advisory that does` fails on the tip's `ask` and `steps` holding neither `${BKIT_GH_TOKEN:?}` with `chmod 600` nor `tracker-setup-github`","remediation":"the Antigravity route in the tip's `ask` and `steps` either gives the same steps as `tracker-setup-github` (Marketplace plugin sign-in first; else `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, with the plain-text note) or names the `tracker-setup-github` advisory as the place to take them from, and no longer offers a bare `agy mcp add`; `dist/checks/tips/catalogue.js` carries the same text. The file is outside the one protected edit the owner approved for this plan, so the edit needs its own approval.","source":".bkit/core/engine/checks/tips/catalogue.ts:398","status":"OPEN"}
 {"schema":3,"ts":1798583954724,"firstTs":1797733098235,"updates":3,"kind":"deferral","key":"1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"ship","step":"ship-deferred-sweep"},"references":["1041-host-neutral-install","#1318 — Protect the GitHub token in the Antigravity setup advice","https://github.com/cbartens/bkit/issues/1318"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"unjustified","summary":"An agent following the new `tracker-setup-github` action on an Antigravity-only install runs `agy mcp add` with the GitHub PAT and stops there: the token lands in plaintext in `~/.gemini/config/mcp_config.json` with no `chmod 600`, and an unset variable writes an empty `Bearer` header","remediation":"the `tracker-setup-github` action's Antigravity clause puts the token-safety steps from `.bkit/core/.bkit/providers.md:637-645` inline: prefer Marketplace plugin sign-in where offered; otherwise `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, noting that the token is stored in plaintext.","source":".bkit/core/engine/checks/after/github.ts:104","status":"TRIAGED","description":"Adjudicated unjustified by bkit ledgers triage for 1318-protect-github-token: every deferral test holds (bounded-remediation, in-scope-surface, no-external-blocker, own-declaration)."}
 {"schema":3,"ts":1798584006964,"firstTs":1797733098235,"updates":4,"kind":"deferral","key":"1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow","subagent":"bkit-ship-deferred-sweep","modelSource":"unavailable"},"references":["1041-host-neutral-install","#1318 — Protect the GitHub token in the Antigravity setup advice","https://github.com/cbartens/bkit/issues/1318","1318-protect-github-token","fe9d1a9fa","docs/plans/202612/1318-protect-github-token-plan.md"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"unjustified","summary":"An agent following the new `tracker-setup-github` action on an Antigravity-only install runs `agy mcp add` with the GitHub PAT and stops there: the token lands in plaintext in `~/.gemini/config/mcp_config.json` with no `chmod 600`, and an unset variable writes an empty `Bearer` header","description":"Out-of-goal MEDIUM build challenge finding of 1041-host-neutral-install at .bkit/core/engine/checks/after/github.ts:104. Fixed in #1318: the Antigravity clause of the `tracker-setup-github` action names the Marketplace plugin account sign-in first, else `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, and says that the file holds the token in plain text; `dist/checks/after/github.js` carries the same text. Test: `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline` passes. The reason `unjustified` comes from `bkit ledgers triage` for 1318-protect-github-token, where every deferral test holds (bounded-remediation, in-scope-surface, no-external-blocker, own-declaration). The command exempts an `out-of-goal` challenge row only when its key starts with the feature or issue being triaged, so it tested this row, which the challenge of 1041-host-neutral-install wrote with the reason `out-of-goal`.","remediation":"the `tracker-setup-github` action's Antigravity clause puts the token-safety steps from `.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker inline: prefer Marketplace plugin sign-in where offered; otherwise `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, noting that the token is stored in plaintext.","source":".bkit/core/engine/checks/after/github.ts:104","status":"CLOSED"}
+{"schema":3,"ts":1798599034798,"firstTs":1795693182071,"updates":3,"kind":"deferral","key":"1038-pending-takeover-interruption","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1038-retry-failed-gate","fc466049e6be744191fad01db3b0471aa20a9df9",".bkit/core/workflows/bkit-build.md#Pending takeovers",".bkit/core/engine/commands/workflow/tasks.ts#pendingTakeovers",".bkit/core/engine/commands/workflow/step-table.ts#resumePoint","#1316 — Close the build workflow's takeover, verify and plan-convert gaps","https://github.com/cbartens/bkit/issues/1316"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"needs-decision","summary":"Interruption during another group's takeover tests can lose the return to a recorded retry.","description":"On fc466049e, status resume immediately after group 2 remediation and route=retry returns Step 9 in group 2. After the borrowed group 3 test writer records its completion, the same command returns Step 7 in group 3. The test writer's row precedes a required red check. A first red check with a gap already clears tasks takeover --pending even though Step 7 owes one rewrite. Ordinary and borrowed Step 7 write the same rows. Historical logs do not identify the caller, the remaining rewrite or the return group. The milestone manager retained the established fallback and separated this compound interruption from the original direct-interruption acceptance case. Tracked by #1316 (Close the build workflow's takeover, verify and plan-convert gaps), filed 2026-12-21 from the 202612 triage audit.","remediation":"Closed without a code change: the owner keeps the fallback, recorded in docs/decisions.jsonl (#1316).","source":".bkit/core/workflows/bkit-build.md#Pending takeovers","status":"CLOSED"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 98b1ac661..5779fd576 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -519,3 +519,9 @@
 {"schema":3,"ts":1798584159623,"firstTs":1798584159623,"updates":1,"kind":"failure","key":"claude-deny-git-push-plus-matches-later-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1320","https://github.com/cbartens/bkit/issues/1399",".claude/settings.json"],"category":"tooling","severity":"MEDIUM","status":"OPEN","summary":"The Claude deny pattern `Bash(git push * +*)` also refuses commands that push nothing with force, because it matches any ` +` after `git push` in the same command text.","description":"In managed run #1147 a cloud worker's plain push was denied because the same shell call later ran `date -u +%FT%TZ`. A read-only text search whose pattern held the words was refused as well. A deny rule has no retry, so the build stopped for 41 minutes and asked the owner (Q15). Checked with a harmless copy of the pattern on `ls`: same refusal text.","remediation":"Decide whether the pattern can go, because the guard hook already denies a `+ref` force push by reading the parsed command. If it stays, narrow it. Done when: a plain push followed by `date +%F` in one call runs, and `git push origin +dev` is still denied on Claude."}
 {"schema":3,"ts":1798584159624,"firstTs":1798584159624,"updates":1,"kind":"failure","key":"decisions-route-rerun-in-cloud-records-manager-answer-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1318",".bkit/core/engine/commands/workflow/decisions.ts","https://github.com/cbartens/bkit/issues/1293"],"category":"correctness","severity":"MEDIUM","status":"OPEN","summary":"In a cloud build of a managed run, `bkit decisions route --rerun` records the manager's answer as the owner's, because the clone holds no `active` file.","description":"`answerRerun` in `.bkit/core/engine/commands/workflow/decisions.ts` writes `by: manager` only when `managedRunFor` finds the run's `active` file in the outbox under the Git folder. That file exists only on the manager's computer. In the cloud build of #1318 the manager directed the rerun of a red gate, and the `decision-answer` row of `build-decision-1-2.md` holds `by: owner`. The answer text says \"the owner resumed the run\" in every case, also with `by: manager`.","remediation":"Give a cloud worker a way to state that its run is managed, such as `--by=manager` on `route --rerun`, and let the answer text name who answered. Done when: a rerun directed by the manager in a clone without an `active` file writes `by: manager`, and its text does not name the owner."}
 {"schema":3,"ts":1798584071142,"firstTs":1798584071142,"updates":1,"kind":"failure","key":"ledgers-triage-tests-carried-over-out-of-goal-challenge-row","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"references":["1318-protect-github-token",".bkit/core/engine/commands/workflow/ledgers.ts",".bkit/jsonl.md","1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"`bkit ledgers triage` marks an out-of-goal challenge deferral `unjustified` when another feature's build challenge wrote it","description":".bkit/jsonl.md § Deferral Reason says the four tests never apply to an `out-of-goal` row from `build-challenge`. The exemption at .bkit/core/engine/commands/workflow/ledgers.ts:3107-3111 holds only when the row's key starts with the feature or issue being triaged. When the issue filed for such a finding is built, triage for that later feature tests the row and appends an `unjustified` verdict, which every later row must carry. Seen on 2026-12-30 in the deferred sweep of 1318-protect-github-token, on the row that 1041-host-neutral-install's challenge wrote. Effect: the unjustified rate counts one deferral too many.","remediation":"Exempt every `out-of-goal` row whose key holds `-challenge-out-of-goal-`, whichever feature wrote it, with a test that triages feature B over a row from feature A.","source":".bkit/core/engine/commands/workflow/ledgers.ts:3107"}
+{"schema":3,"ts":1798597152519,"firstTs":1797040590875,"updates":4,"kind":"failure","key":"build-plan-added-takeover-never-pending","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1001-build-engine-routes",".bkit/core/engine/commands/workflow/open-decision.ts",".bkit/core/engine/commands/workflow/tasks.ts","docs/plans/202612/1001-build-engine-routes-plan.md","15c497544","#1316 — Close the build workflow's takeover, verify and plan-convert gaps","https://github.com/cbartens/bkit/issues/1316"],"category":"workflow","severity":"MEDIUM","summary":"A takeover group the plan adds is never pending, so the build's Pending takeovers route cannot run it before a verify or a Decision Pause","description":"Found by the 1001 build (group 4) on 2026-12-12. An owner's Fix now direction changed what 11 planned tests from earlier tasks must assert, and the code steps did not edit those tests, so `steps finish` refused nothing and wrote no `build-takeover` row. The build added takeover group 5 (TASKS 12-13, commit 15c497544) to the plan and `tests plan-check` lists all 11 as takeovers, but `pendingTakeoverGroups` (`.bkit/core/engine/commands/workflow/open-decision.ts:946`) counts a task only when a `build-takeover` status row names it, and only `steps finish` writes that row; no verb records one. So `tasks takeover --pending` prints null and Step 8's Pending takeovers section cannot run the tests step for the group before the verify or the Decision Pause; the planned tests stay red until the Group Loop reaches the group in plan order. `tests red` itself accepts such a group: it derives takeovers from the plan (`planTakeovers`) and records a passing rewrite as taken-over or updated (`.bkit/core/engine/commands/workflow/tests.ts:3862-3880`). Open work: let a plan-added takeover task count as pending. Tracked by #1316 (Close the build workflow's takeover, verify and plan-convert gaps), filed 2026-12-21 from the 202612 triage audit.","status":"CLOSED","remediation":"Fixed in #1316: a takeover task in the group of a Fix now answer's task is pending until its reds are recorded."}
+{"schema":3,"ts":1798597152522,"firstTs":1797120712603,"updates":4,"kind":"failure","key":"build-verify-no-route-for-wrong-planned-test","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["https://github.com/cbartens/bkit/issues/1208",".bkit/core/workflows/bkit-build.md:941",".bkit/core/engine/commands/stats.test.ts:203","docs/plans/202612/logs/1208-record-each-workflow/build-plan-gaps-remediate-3-1-log.md","#1316 — Close the build workflow's takeover, verify and plan-convert gaps","https://github.com/cbartens/bkit/issues/1316"],"category":"workflow","severity":"MEDIUM","status":"CLOSED","summary":"A planned test whose own locator is wrong stays not-green every verify round: only test-loosened gaps route back to the tests step, and the fix step may not rewrite a planned test","description":"In #1208 group 3, the planned test stats.test.ts 'renderStatsMarkdown shows host, model and effort per run' takes the first line starting '| build |', which is the Rows table's '| build | 1 |', so it fails although the hosts table renders the expected row. The test-first audit marks it not-green Fixable: true; Step 9 of bkit-build.md sends it to the fix step, which logged it BLOCKED because only the tests step may rewrite a planned test; Step 9 sub-step 2 routes back to the tests step only for the verify report's Loosened tests. The gap repeats until the verify rounds run out and the owner is asked. Tracked by #1316 (Close the build workflow's takeover, verify and plan-convert gaps), filed 2026-12-21 from the 202612 triage audit.","remediation":"Fixed in #1316: verify logs test-wrong and Step 9 sends the test back to the tests step once; the second time the owner decides."}
+{"schema":3,"ts":1798597152523,"firstTs":1797641929842,"updates":4,"kind":"failure","key":"build-plan-convert-drops-owner-accepted-condition","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1234-owner-answer-chat","docs/plans/202612/1234-owner-answer-chat-plan.md:82","docs/plans/202612/1234-owner-answer-chat-plan.md:252","docs/plans/202612/1234-owner-answer-chat-plan.md:309",".bkit/core/prompts/bkit-build-plan-convert.md","1094","#1316 — Close the build workflow's takeover, verify and plan-convert gaps","https://github.com/cbartens/bkit/issues/1316"],"category":"workflow","severity":"MEDIUM","status":"CLOSED","summary":"Build Step 4 plan convert can drop a condition the owner accepted in the issue plan, and tests plan-check passes because it checks the plan's shape, not that each accepted condition survived.","description":"build Step 4 plan convert rewrote an owner-accepted condition as unconditional: the #1234 issue plan said the managed-run refusal lifts for Claude, Cursor and, once verified, Codex/OpenCode, and the task-block plan lifts it for Codex and OpenCode with no verification task or test; plan-check passes because it checks shape, not that the convert kept each accepted condition. Caught only because the #1234 builder compared the plan against its build input before asking PLAN_REVIEW; the pause question then framed Accept as accepting the plan as written, so an owner relying on the earlier acceptance would have approved the dropped condition. An honest convert mistake triggers it, so it keeps its severity under the Threat model. MEDIUM: it silently departs from an owner decision on a guard. Owner answered on 2026-12-19 to restore the condition in the #1234 plan; the convert behaviour itself is unchanged. Tracked by #1316 (Close the build workflow's takeover, verify and plan-convert gaps), filed 2026-12-21 from the 202612 triage audit.","remediation":"Fixed in #1316: tests plan-check --input refuses a converted plan that lost a Success Criteria or Decided (owner) line."}
+{"schema":3,"ts":1798597227808,"firstTs":1798550778807,"updates":2,"kind":"failure","key":"cross-group-test-dependency","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["docs/audits/202612/friction.md",".bkit/core/prompts/bkit-plan-review-1.md",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-build.md"],"category":"correctness","severity":"MEDIUM","status":"CLOSED","summary":"A build has no route for a red test that only a later task group can clear","description":"The plan reviewer is told to flag this (.bkit/core/prompts/bkit-plan-review-1.md:90, since 1 November, before this row), but it was missed. `tests plan-check` (.bkit/core/engine/commands/workflow/tests.ts:1421) has no such check, and .bkit/core/workflows/bkit-build.md:916-925 has no route for a red that only a later group clears.","remediation":"Fixed in #1316: after a clean verify, a group gate red only on tests that later groups' open tasks name in TEST FIRST goes on to that group without a fix round."}
+{"schema":3,"ts":1798597227811,"firstTs":1797820025525,"updates":2,"kind":"failure","key":"later-group-takeover-invisible-to-gate-rerun","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1288","1288-opencode-v2-plugins","1300","https://github.com/cbartens/bkit/issues/1300","docs/plans/202612/logs/1288-opencode-v2-plugins/build-decision-1-4.md",".bkit/core/workflows/bkit-build.md"],"category":"tooling","severity":"MEDIUM","summary":"A takeover task for a planned test that keeps a group's gate red cannot fix that gate: the group cap forces it into a later group, and the gate rerun ignores later groups","description":"Group 1's gate failed only on a type error inside a planned Task 2 test (TS2339 at gateguard-opencode.test.ts:1180). The Step 9 fixer may not rewrite a planned test, so the fix needs a takeover task whose TEST FIRST names the same test. Group 1 already held the 5-task cap, so the takeover (Task 7) went into group 2. At decision pause 4 a Try again then routed with granted: false, gateRerun: true and pendingTakeovers: false: the rerun only looks for pending takeovers in the current group, so it would re-run group 1's gate with the error still in place and loop back to the same pause. Recording the answer also needed `--point=build.verify` on `decisions apply --by=headless --answer=Q1=A`; without it the command exited 2 ('--by=headless needs --point').","rootCause":"`pendingTakeovers` in `decisions route` is scoped to the current group, and the group cap (`bkit.workflows.tasks.maxPerGroup`) stops a takeover from joining a full current group. No route lets a later group's takeover run before an earlier group's gate rerun.","remediation":"Solved in #1316: a red gate whose every named failing test a later group's open task names goes on to that group, also on a gate re-run. Not solved: a red without a named failing test, such as a type error inside a planned test, still starts a fix round, and decisions route looks for pending takeovers in the current group only.","status":"OPEN"}
+{"schema":3,"ts":1798598606947,"firstTs":1798598606947,"updates":1,"kind":"failure","key":"plan-task-ledger-rows-refused-for-build-execute-agent","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["https://github.com/cbartens/bkit/issues/1316","docs/plans/202612/1316-build-takeover-gaps-plan.md",".bkit/jsonl.md"],"category":"workflow","severity":"MEDIUM","summary":"A plan task that adds a decision row or closes a deferral row cannot be finished by the build's execute agent, because the ledger writer check refuses it","description":"Task 4 of the #1316 plan asks for a docs/decisions.jsonl row and a closed docs/deferrals.jsonl row. bkit ledgers append refuses both for bkit-build-plan-tasks and accepts the failures rows of the same task.","remediation":"Route such rows to the build orchestrator or a ledger utility agent, or have the plan review refuse a task that asks the execute agent for them.","status":"OPEN"}
