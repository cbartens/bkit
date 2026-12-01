diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index 79eade005..2bac53cdd 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -91,8 +91,8 @@ tools:
    - `FINAL` → run `pnpm bkit:deps:outdated`. Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the gaps of the tests it names, and give every other gap the `STANDARD` treatment.
    - All strategies: do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
-   - **If** a correct fix forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the gap's `DONE` line. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-   - **If** a correct fix must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the fix and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+   - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+   - **If** the engine refuses the fix → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - Apply a targeted fix by editing or creating source.
@@ -131,7 +131,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A planned test your code change forced you to edit is ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}``. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push, and do not expand scope.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index 822027b1c..29b06057d 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -104,8 +104,8 @@ tools:
    - The task's `TEST FIRST` tests are already on disk: the tests step wrote them, and the engine recorded each one red before this step. Do not edit, rename, move or delete a planned test, and NEVER touch a `TEST EXCEPTION` field.
      - Other tests in the same file are yours to change, for example to fix a test your code breaks: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
      - **If** a planned test is wrong (it asserts what the task's `DONE WHEN` does not ask for, or fakes a value the real code cannot return) → append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` with Bash `echo >>`, and build the rest of the task.
-     - **If** a correct code change forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the task's `DONE` line, because `tasks open` counts any `BLOCKED` line as closed. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-     - **If** a correct code change must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the change and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+     - **If** a correct code change requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+     - **If** the engine refuses the change → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - Build the task in this order:
      - Edit or create the source until the task's tests pass.
      - Refactor, keeping the tests green.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
index 3489c69d0..5662b9759 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
@@ -86,11 +86,6 @@ tools:
      - **Else** → `Fixable: true`.
    - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
-   - `Changed by a code step` section → list each test and its reason in `Notes`; its entry carries the engine's line diff since its baseline, and you read the added lines of that diff the way the `Updated tests` rule reads an update.
-     - **If** the added lines only add setup or expectations → No gap, because the owner answers the change once, at the end of the build.
-     - **Else** → an added line disables or loosens the test (an early `return`, a skip, a comment pair around assertions, `expect.assertions(0)`, a reassignment of the value under test):
-       - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test, **or** the test belongs to a task of an earlier group (the tests step cannot record a restore of it in this group) → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, so the owner decides.
-       - **Else** → raise a `test-loosened` gap: ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step to restore.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 9d69a1586..f300dc6b1 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -186,7 +186,6 @@ description: "Build Feature — Autonomous implementation"
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
-   - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -695,7 +694,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    "{BKIT}" steps finish --workflow=build --step=build-plan-tests --file="{STATUS}" --attempt-of=build-plan-tests:next --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --agent=bkit-build-plan-tests --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md --number=7 --post --title="Plan Execute — tests" --message="chore({FID}): plan-tests group {GROUP} attempt <attempt>"
    ```
    **If** exit 15 → the diff changes a file no `TEST FIRST` line of the group names (`source`): invoke `@bkit-build-plan-tests` again with `"<problem> Undo your edits to each file in <source>: restore it to its committed content, or delete it when you created it. Write no source code."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   **If** exit 11 → the diff changes an earlier task's recorded test that no open task of the group names (`tests`): invoke `@bkit-build-plan-tests` again with `"<problem> Put each test in <tests> back as it was committed; change only the tests a TEST FIRST line of group {GROUP} names."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tests` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `WRITE_VERDICT`.
    **If** `WRITE_RESUMED` is not held for `GROUP` **and** `WRITE_VERDICT` = HANDOVER → the agent stopped at its turn cap. This is a handover, not a failed attempt: `WRITE_RESUMED` = `GROUP`, then re-run from step 3. Its brief leaves out the tests the log records `WROTE`.
 6. Record the reds, before any task code exists:
@@ -721,7 +720,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-tasks --file="{STATUS}" --attempt-of=build-plan-tasks:next --group={GROUP} --agent=bkit-build-plan-tasks --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md --number=7 --post --title="Plan Execute — code" --message="chore({FID}): plan-execute group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the code step edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-tasks` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — TASK {N}: test `{file}` `{name}` — {why} to '<reask.artifact>', then append DONE — TASK {N} again. Do not redo other tasks."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tasks` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `TASKS_VERDICT`.
 9. Read the group's open tasks:
    ```bash
@@ -901,7 +900,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
 5. Check that the attempt changed source files, not only logs and ledgers:
    ```bash
@@ -1011,7 +1010,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
-    **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
 12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
     ```bash
@@ -1231,13 +1230,12 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests a code step changed, then once about the planned tests that never failed before their code existed. **Skip if** `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` files hold both the line `Question: CHANGED_TESTS` and the line `Question: UNPROVEN`, because the owner already answered both this run → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
-   **If** exit >= 2 → **Failure Path**. Hold `changed` as `CHANGED_TESTS` and `unproven` as `UNPROVEN_TESTS`.
+   **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
-   - **If** `CHANGED_TESTS` is not empty **and** no decision file holds the line `Question: CHANGED_TESTS` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `CHANGED_TESTS` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
@@ -1272,7 +1270,6 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ### 🔒 Gate 15 — Summary
 
-- [ ] Changed planned tests asked once, or none left
 - [ ] Unproven planned tests asked once, or none left
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index a9a9dbc1e..fa4d6e132 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -186,7 +186,6 @@ description: "Build Feature — Autonomous implementation"
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
-   - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -695,7 +694,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    "{BKIT}" steps finish --workflow=build --step=build-plan-tests --file="{STATUS}" --attempt-of=build-plan-tests:next --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --agent=bkit-build-plan-tests --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md --number=7 --post --title="Plan Execute — tests" --message="chore({FID}): plan-tests group {GROUP} attempt <attempt>"
    ```
    **If** exit 15 → the diff changes a file no `TEST FIRST` line of the group names (`source`): invoke `@bkit-build-plan-tests` again with `"<problem> Undo your edits to each file in <source>: restore it to its committed content, or delete it when you created it. Write no source code."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   **If** exit 11 → the diff changes an earlier task's recorded test that no open task of the group names (`tests`): invoke `@bkit-build-plan-tests` again with `"<problem> Put each test in <tests> back as it was committed; change only the tests a TEST FIRST line of group {GROUP} names."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tests` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `WRITE_VERDICT`.
    **If** `WRITE_RESUMED` is not held for `GROUP` **and** `WRITE_VERDICT` = HANDOVER → the agent stopped at its turn cap. This is a handover, not a failed attempt: `WRITE_RESUMED` = `GROUP`, then re-run from step 3. Its brief leaves out the tests the log records `WROTE`.
 6. Record the reds, before any task code exists:
@@ -721,7 +720,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-tasks --file="{STATUS}" --attempt-of=build-plan-tasks:next --group={GROUP} --agent=bkit-build-plan-tasks --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md --number=7 --post --title="Plan Execute — code" --message="chore({FID}): plan-execute group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the code step edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-tasks` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — TASK {N}: test `{file}` `{name}` — {why} to '<reask.artifact>', then append DONE — TASK {N} again. Do not redo other tasks."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tasks` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `TASKS_VERDICT`.
 9. Read the group's open tasks:
    ```bash
@@ -901,7 +900,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
 5. Check that the attempt changed source files, not only logs and ledgers:
    ```bash
@@ -1011,7 +1010,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
-    **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
 12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
     ```bash
@@ -1231,13 +1230,12 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests a code step changed, then once about the planned tests that never failed before their code existed. **Skip if** `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` files hold both the line `Question: CHANGED_TESTS` and the line `Question: UNPROVEN`, because the owner already answered both this run → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
-   **If** exit >= 2 → **Failure Path**. Hold `changed` as `CHANGED_TESTS` and `unproven` as `UNPROVEN_TESTS`.
+   **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
-   - **If** `CHANGED_TESTS` is not empty **and** no decision file holds the line `Question: CHANGED_TESTS` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `CHANGED_TESTS` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
@@ -1272,7 +1270,6 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ### 🔒 Gate 15 — Summary
 
-- [ ] Changed planned tests asked once, or none left
 - [ ] Unproven planned tests asked once, or none left
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 610111ffb..84b8cb457 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -333,9 +333,9 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | `bkit-build-plan-current` | Judge whether changes landed on `origin/dev` since the plan's `bkit:anchor` `baseSha` leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against=origin/dev` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...origin/dev`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. |
 | `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
-| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11), except that a correct code change forcing a planned-test edit is kept and logged ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` plus the task's `DONE` line, which the owner answers at the end of the build; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
-| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end; `Changed by a code step` entries → `Notes`, no gap when the added lines only add setup or expectations, else a `test-loosened` gap (`Fixable: false` for a test of an earlier group or one an earlier verify logged). Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
-| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; Standard / Pivot / Final escalation, Pivot and Final applied only to the gaps of the Context's `Repeat tests`. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. No strategy records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change, and a planned-test edit its code change forces is kept and logged ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}`` plus the gap's `DONE` line; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
+| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
+| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
+| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; Standard / Pivot / Final escalation, Pivot and Final applied only to the gaps of the Context's `Repeat tests`. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. No strategy records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
 | `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.tasks` caps the workflow passes in Context — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
 | `bkit-build-challenge-2` | Same as `-1` — security lens; effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 7b02e2df4..84965186e 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1005,7 +1005,6 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
   - **If** `ask` is false or the run is headless → `bkit decisions apply --by=headless` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
-- **Changed tests (Step 15):** before the unproven ones, `bkit tests green` over the whole plan lists each planned test a code step changed under a `BLOCKED` line (`changed`). One pause, `Question: CHANGED_TESTS`, one item per test with the step's reason and the diff of its own lines since its baseline (`changed` carries `diff` and `additive`), options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: CHANGED_TESTS` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. The opening skip needs both `CHANGED_TESTS` and `UNPROVEN` answers, so `tests green` still runs when only one is answered.
 - **Unproven tests (Step 15):** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary` → Step 15.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
@@ -1821,21 +1820,19 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | --- | --- | --- |
 | Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case or only non-passing cases whose name contains the file's stem — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
-| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state (else listed `unproven`, never a gap, its detail naming the recorded state or that no row exists); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`; `changed` lists each plan-named test (every group) a code step's `changedTests` record changed, with its reason, never a gap, and the report gets a `Changed by a code step` section when it is non-empty. |
-| Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Changed by a code step` → noted, no gap when its added lines only add setup or expectations, else `test-loosened` (`Fixable: true` and the test on the `Loosened` line, or `Fixable: false` for a test of an earlier group or one an earlier verify logged); `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
-| Changed tests (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `changed` non-empty → one § Decision Pause (`CHANGED_TESTS`), one `Accept` / `Stop` item per test. Asked once per run, before the Unproven pause. |
+| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state (else listed `unproven`, never a gap, its detail naming the recorded state or that no row exists); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`. The `changed` field reads persisted records for compatibility. |
+| Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
 - **The report, never the exit code:** a misspelled path, a syntax error, and an import of unwritten code all exit non-zero like a real failure; a test-name filter matching nothing exits 0 with the test skipped. Only the named test's own outcome counts, except that when no case carries the planned name and the report holds no case, or every case is non-passing with a name containing the file's stem, the file is `red-not-loaded` (per-runner commands: `docs/testing.md` § Test first): the tests step writes no source, so an import of unwritten code is the expected shape of a red.
-- **Each planned test case is locked, not its file:** the red row records each planned test file's git blob, written into the local object store (`hash-object -w`) so the content is recoverable while something references it, and each test's `block`: the sha-1 of its own lines. Its lines start on the first line naming it as a quoted string (else as a whole word) that is no comment and opens no suite (`describe`, `context`, `suite`, a class), or on the line before when that line ends with `(`; else by an each-title (**Literal names**), whose lines start on the line that opens its table; they run through every deeper-indented line plus one closing line (`}`, `)`, `]`, `end`) at the start's indent; the reader needs only the name and indentation, so it works for any framework. `steps finish` on the code steps (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`) re-hashes each planned test the plan names, of every group with a red row, and refuses the step when one differs from its baseline (the block its red recorded, or the block of a later `changedTests` record): exit 11, `tests` names each `{test, name}`, `touched` their files, nothing committed, `reask` names the agent; a test named by a ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` line (`Gap {N}` for the gap fixes) in the step's log is let through instead, only when it adds lines to the test's own lines and removes none (a removal or rewrite is refused even under that line; a reason already recorded for the test does not count again), and recorded in the step row's `changedTests` (its reason, its new block, the baseline `blob` stored with `hash-object -w` and the `after` blob), which becomes the test's next baseline; the orchestrator re-asks once (put that test back, keep the other edits, or log that line and the `DONE` line again), then Failure Path. Each refusal appends an `agent-rework` friction row. Other tests in the same file, helpers and new tests are free to change. A row with no `block` (no line carried the name, or the row predates per-test locking) derives the block from the recorded blob at check time (a `changedTests` record from its `after` blob); only when that holds no block either does the check fall back to the whole-file blob.
+- **Each planned test case is locked, not its file:** `steps finish` compares every recorded planned test with its baseline and refuses any code-step change, including formatting, with exit 11. Its `problem` names the test and recorded red, gives a `git show` command, and directs the agent to restore those lines while preserving other source edits. The workflow passes that problem unchanged in one re-ask, then takes Failure Path on another refusal. Other tests, helpers and new tests in the file remain editable. A missing recorded block is derived from the stored blob, falling back to the whole file only when no block can be found.
 - **Literal names:** a planned name must be a `<testcase name>` the repo's `bkit:test:file` writes (red and green match a case whose name equals it or ends with ` {name}`); a runner that reports one case per file means the plan names the file (per-runner commands: `docs/testing.md` § Test first). The lock finds a test by its name, so a new planned test carries its name as a literal string. A plan may name a test by its suite path as a JUnit report does (`suite > test`); red and green match that path as a suffix of the case name, and the lock finds the test by the last `>` segment when no line carries the whole path, before it tries an each-title against the whole path. A name found no way (a `${…}` template string, a table held in a variable, `@pytest.mark.parametrize`) locks the whole file. An existing test titled by an `it.each` / `test.each` / `describe.each` template (an each-title) is found by the name the runner reports, at the first title where all three hold, test lines in file order before suite lines:
   - the title is the first argument of the curried call: the text before it, spaces ignored, ends with `)(` or a backtick and `(`, on its line or, when the title opens its line, on the line before;
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
 - **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause.
-- **Taking over an earlier task's test:** a later task whose `TEST FIRST` names the same test file and name as an earlier task's takes that test over (`tests plan-check` lists it under `takeovers`, reported only; a bare test name matches a suite path on its last segment, while two suite paths match only whole). The tests brief lists it under `Planned tests taken over from earlier tasks`, and the tests step may rewrite it, old expectations included. Its red entry carries `from` (the nearest earlier task with a recorded red); a takeover that passes after the rewrite is recorded `taken-over`, and `tests green` lists it under `takenOver` with its diff against the earlier task's red, never as a gap or `unproven`. The lock follows the takeover whether or not the entry carries `from`: the earlier task's baseline gives way to the later task's red.
+- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. A refused code or fix step allocates every changed recorded test together in one takeover group, whether its owner is done or open. It reuses an eligible open later owner and otherwise packs new tasks within the configured task, test and file caps. An allocation conflict writes nothing. The reason comes from the refused step, group, original owner and recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries record pending takeover tests first; holistic fixes return through Step 7. The summary lists the tests that changed hands.
 - **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
-- **A takeover added mid-build:** a code step whose `BLOCKED` line names a test a ticked (`[x]`) task owns, with a change that removes or rewrites its lines, is contradicted. `steps finish` itself adds one takeover task per test (its `TEST FIRST` that test, `DEPENDS ON` the contradicting task when a `TASK N` line names one) in a new last group `Planned tests the build took over`, or in that group while its tests are unrecorded, plus a `Derived Test Matrix` row with the tier the file's name gives and a `build-takeover` status row. A chain of takeovers gives one entry, from the latest owner. The write is safe to repeat: an open takeover task naming the same file and name is reused while its test has no red record, and only a missing row is written. The finish still exits 11, lists the test in `tests` and in `contradicts` (`{test, name, from, task, takeover}`), and its `problem` tells the agent to put the test back, since a BLOCKED line does not keep it; the workflow's plain exit-11 re-ask carries that `problem`. Step 8 and a resumed gate re-run run § Pending takeovers (`tasks takeover --pending`, which runs Step 7 sub-steps 3-6 for the group) first. A holistic fix round goes back through Step 7, which runs a takeover group it added (its code step, verify and tick) and goes straight to Step 10 when no group is open. No owner pause: the summary lists each test that changed hands under `## Tests that changed hands`, saying whether its red proved it failing (`red`), changed hands without a failing run (`taken-over`), updated a passing existing test (`updated`), or was not recorded red.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-change.yml` showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming the number to change in the form. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
 - **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
diff --git a/.bkit/core/docs/templates/bkit-plan.md b/.bkit/core/docs/templates/bkit-plan.md
index d5c949905..059198a96 100644
--- a/.bkit/core/docs/templates/bkit-plan.md
+++ b/.bkit/core/docs/templates/bkit-plan.md
@@ -345,7 +345,7 @@ Carry each required read and each doc update into the runbook task that needs it
 - [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
 - [ ] **No gate weakened:** no gate was weakened.
 - [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
-- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
+- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
 - [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
 - [ ] **Gate 2 — Verified:** every box above is checked.
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 10e335b0f..37af38d12 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -5,11 +5,13 @@ import { execFileSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
 
-import { describe, expect, it } from "vitest";
+import { beforeAll, describe, expect, it } from "vitest";
 
 import { callWords, stepSections } from "../../checks/status-holes";
 import { COMMANDS } from "../../commands/registry";
 import { WORKFLOW_STEPS } from "../../commands/workflow/step-table";
+import { applyCodexSkill } from "../../install/modules/codex";
+import { applyAntigravitySkill, applyOpencodeCommand, applyT1, applyT2 } from "../../render/hosts";
 import { substituteWorkflow } from "../../render/trackers";
 
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
@@ -3066,123 +3068,92 @@ describe("questions never re-run a check without a change", () => {
   });
 });
 
-describe("planned tests a code step changed", () => {
-  const prompt = (name: string) =>
-    fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");
-  const FORM = (kind: "TASK" | "Gap") =>
-    new RegExp(`BLOCKED — ${kind} \\{N\\}: test \`\\{file\\}\` \`\\{name\\}\` — \\{why\\}`);
-  /** The line holding the keep-and-log case (a correct code change forces a planned-test edit), with the lines under it. */
-  const keepCase = (text: string) => {
-    const lines = text.split("\n");
-    const at = lines.findIndex((l) => /\bkeep\b/i.test(l) && /\bforces?\b|\bforced\b/i.test(l));
-    expect(
-      at,
-      "no line says a code change that forces a planned-test edit keeps the edit",
-    ).toBeGreaterThanOrEqual(0);
-    return lines.slice(at, at + 5).join("\n");
-  };
-
-  it("an exit 11 re-ask offers the BLOCKED test line the engine reads", () => {
-    const reasks = workflow("build")
-      .split("\n")
-      .filter((l) => l.includes("**If** exit 11 →"))
-      .filter((l) => l.includes("planned test case"));
-    expect(reasks).toHaveLength(3);
-    const kinds = ["TASK", "Gap", "Gap"] as const;
-    reasks.forEach((line, i) => {
-      const kind = kinds[i]!;
-      const form = FORM(kind).exec(line.replaceAll("``", ""));
-      expect(form, `exit 11 re-ask ${i + 1} offers no ${kind} test line form`).not.toBeNull();
-      // The agent appends its DONE line again after the BLOCKED one.
-      const after = line.slice(line.indexOf(form![0]) + form![0].length);
-      expect(after).toMatch(new RegExp(`DONE — ${kind} \\{N\\}`));
-      expect(after).toMatch(/again/);
-    });
-  });
-
-  it("Step 15 asks once about planned tests a code step changed, before the unproven ones", () => {
-    const step = stepBody(workflow("build"), /Step 15 — Summary/);
-    const skip = step.split("\n").find((l) => l.includes("**Skip if**"))!;
-    expect(skip).toContain("`Question: CHANGED_TESTS`");
-    expect(skip).toContain("`Question: UNPROVEN`");
-    expect(step).toMatch(/Hold `changed` as `CHANGED_TESTS`/);
-    const changedAt = step.indexOf("`PAUSE_QUESTION` = `CHANGED_TESTS`");
-    const unprovenAt = step.indexOf("`PAUSE_QUESTION` = `UNPROVEN`");
-    expect(changedAt).toBeGreaterThanOrEqual(0);
-    expect(unprovenAt).toBeGreaterThan(changedAt);
-    // A CHANGED_TESTS answer alone never skips `tests green`: the opening skip needs both answers.
-    expect(skip).toMatch(/both/i);
-  });
-
-  it("a changed-test item offers Accept or Stop, recommended Accept", () => {
-    const pause = section(workflow("build"), /Decision Pause/);
-    const rule = pause.split("\n").find((l) => l.includes("`PAUSE_QUESTION` = `CHANGED_TESTS`"));
-    expect(rule, "§ Decision Pause has no CHANGED_TESTS item rule").toBeDefined();
-    expect(rule).toContain("Options `Accept` and `Stop`");
-    expect(rule).toMatch(/recommended `Accept`/);
-  });
-
-  it("the execute prompt's BLOCKED test line is one the engine reads", () => {
-    const text = keepCase(prompt("bkit-build-plan-tasks"));
-    const form = FORM("TASK").exec(text.replaceAll("``", ""));
-    expect(form, "the keep-and-log case has no TASK test line form").not.toBeNull();
-    expect(text).toMatch(/DONE/);
-    expect(text).toMatch(/prettier/);
+describe("rendered build planned-test lock", () => {
+  let renders: readonly Readonly<{ label: string; body: string }>[] = [];
+
+  beforeAll(() => {
+    const source = workflow("build");
+    renders = Object.freeze(
+      (["github", "linear", "jira", "none"] as const).flatMap((tracker) => {
+        const resolved = substituteWorkflow(source, tracker);
+        expect(resolved.orphans, tracker).toEqual([]);
+        return [
+          { host: "claude", body: resolved.output },
+          { host: "cursor", body: applyT2(applyT1(resolved.output)) },
+          { host: "codex", body: applyCodexSkill(source, "bkit-build", tracker) },
+          { host: "antigravity", body: applyAntigravitySkill(resolved.output, "bkit-build") },
+          { host: "opencode", body: applyOpencodeCommand(resolved.output) },
+        ].map(({ host, body }) => Object.freeze({ label: `${tracker}/${host}`, body }));
+      }),
+    );
+  });
+
+  it("build exit 11 re-asks pass the engine problem without the planned-test escape", () => {
+    expect(renders).toHaveLength(4 * 5);
+    for (const { label, body } of renders) {
+      const reasks = body.split("\n").filter((line) => /\*\*If\*\* exit 11 →/.test(line));
+      // Tests, execution, group remediation and holistic remediation each handle the refusal.
+      expect(reasks, label).toHaveLength(4);
+      for (const [index, line] of reasks.entries()) {
+        const context = `${label}: exit 11 route ${index + 1}`;
+        expect(line, context).toMatch(/invoke/i);
+        expect(line, context).toMatch(/"<problem>"/);
+        expect(line, context).toMatch(/re-run the block/);
+        expect(line, context).toContain("Failure Path");
+        expect(line, context).not.toMatch(/BLOCKED|DONE —|keep (?:it|the edit)|Put each test/i);
+      }
+    }
   });
 
-  it("the remediate prompt's BLOCKED test line is one the engine reads", () => {
-    const whole = prompt("bkit-build-plan-gaps-remediate");
-    const text = keepCase(whole);
-    const form = FORM("Gap").exec(text.replaceAll("``", ""));
-    expect(form, "the keep-and-log case has no Gap test line form").not.toBeNull();
-    expect(text).toMatch(/DONE/);
-    expect(text).toMatch(/prettier/);
-    const log = whole.slice(whole.indexOf("## Remediation Log"));
-    expect(FORM("Gap").test(log.replaceAll("``", ""))).toBe(true);
+  it("the build summary asks about unproven tests without creating a changed-test question", () => {
+    expect(renders).toHaveLength(4 * 5);
+    for (const { label, body } of renders) {
+      const summary = stepBody(body, /Step 15 — Summary/);
+      const skip = summary.split("\n").find((line) => line.includes("**Skip if**"));
+      expect(skip, label).toContain("`Question: UNPROVEN`");
+      expect(commandLines(summary, "tests green"), label).toHaveLength(1);
+      expect(summary, label).toMatch(/Hold `unproven` as `UNPROVEN_TESTS`/);
+      expect(summary, label).toMatch(/`PAUSE_QUESTION` = `UNPROVEN` → \*\*Decision Pause\*\*/);
+      expect(summary, label).not.toMatch(/CHANGED_TESTS|Hold `changed`/);
+      const pause = section(body, /Decision Pause/);
+      expect(pause, label).not.toMatch(/`PAUSE_QUESTION` = `CHANGED_TESTS`/);
+      expect(pause, label).toMatch(/`PAUSE_QUESTION` = `UNPROVEN`/);
+      expect(pause, label).toContain("TEST EXCEPTION");
+    }
   });
+});
 
-  it("a changed-test item shows the test's line diff since its baseline", () => {
-    const pause = section(workflow("build"), /Decision Pause/);
-    const rule = pause.split("\n").find((l) => l.includes("`PAUSE_QUESTION` = `CHANGED_TESTS`"));
-    expect(rule, "§ Decision Pause has no CHANGED_TESTS item rule").toBeDefined();
-    expect(rule).toMatch(/\bdiff\b/);
-    expect(rule).toMatch(/baseline/);
-  });
+describe("recorded planned-test instructions", () => {
+  const prompt = (name: string) =>
+    fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");
 
-  it("the code prompts say a BLOCKED line lets through only a change that adds lines", () => {
+  it("code agents follow the engine refusal and preserve source changes", () => {
     for (const name of ["bkit-build-plan-tasks", "bkit-build-plan-gaps-remediate"]) {
-      const text = keepCase(prompt(name));
-      expect(text, `${name}: no add-only guidance`).toMatch(/adds? lines|only adds|additive/i);
-      expect(text, `${name}: no refusal of removed lines`).toMatch(
-        /(removes?|rewrites?)[^.\n]*(planned test's lines|lines)[^.\n]*refused|refused[^.\n]*(removes?|rewrites?)/i,
-      );
+      const text = prompt(name);
+      expect(text).toContain("refuses changes to recorded tests, including formatting");
+      expect(text).toContain("restore the recorded test and preserve the source changes");
+      expect(text).toContain("whether its owner is done or open");
+      expect(text).not.toContain("Under a `BLOCKED` line");
+      expect(text).not.toContain("keeps the edit");
+      expect(text).not.toContain("keep the edit");
     }
   });
 
-  it("the verify prompt notes a planned test a code step changed and raises no gap", () => {
-    const lines = prompt("bkit-build-plan-verify").split("\n");
-    const at = lines.findIndex((l) => l.includes("`Changed by a code step` section"));
-    expect(at, "no `Changed by a code step` section rule").toBeGreaterThanOrEqual(0);
-    const rule = lines.slice(at, at + 2).join("\n");
-    expect(rule).toContain("`Notes`");
-    expect(rule).toMatch(/No gap/);
-    expect(rule).not.toMatch(/append ``?TASK/);
+  it("summary creates only the unproven test question", () => {
+    const summary = stepBody(workflow("build"), /Step 15 — Summary/);
+    expect(summary).toContain("`PAUSE_QUESTION` = `UNPROVEN`");
+    expect(summary).not.toContain("CHANGED_TESTS");
+    expect(section(workflow("build"), /Decision Pause/)).not.toContain("CHANGED_TESTS");
   });
 
-  it("the verify prompt reads a changed test's added lines for a skip, an early return or a reassignment", () => {
-    const lines = prompt("bkit-build-plan-verify").split("\n");
-    const at = lines.findIndex((l) => l.includes("`Changed by a code step` section"));
-    expect(at, "no `Changed by a code step` section rule").toBeGreaterThanOrEqual(0);
-    const rule = lines
-      .slice(at)
-      .join("\n")
-      .split(/\n {3}- `Updated tests`/)[0]!;
-    expect(rule).toMatch(/added lines?/);
-    expect(rule).toMatch(/\bdiff\b/);
-    expect(rule).toMatch(/early `?return/);
-    expect(rule).toMatch(/skip/);
-    expect(rule).toMatch(/reassign/);
-    expect(rule).toContain("test-loosened");
+  it("verify reviews updates made before a recorded baseline for loosened expectations", () => {
+    const text = prompt("bkit-build-plan-verify");
+    expect(text).not.toContain("`Changed by a code step` section");
+    const updated = text.slice(text.indexOf("`Updated tests` section"));
+    expect(updated).toContain("test-loosened");
+    expect(updated).toContain("an early return, a reassignment");
+    expect(updated).toContain("`Loosened` line");
+    expect(updated).toContain("Fixable: false");
   });
 });
 
@@ -3197,7 +3168,7 @@ describe("build planned-test takeovers", () => {
       l.includes("@bkit-build-plan-tests"),
     );
     expect(testsStep).toHaveLength(1);
-    expect(testsStep[0]).toContain("<tests>");
+    expect(testsStep[0]).toContain("<problem>");
     expect(testsStep[0]).toMatch(/\*\*Failure Path\*\*/);
     // Step 9's restore routes its exits the same way, by pointing at Step 7 sub-step 5.
     expect(stepBody(build, /Step 9 — Plan Gaps Remediate/)).toContain(
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index fe519ca1f..95e1f42ab 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -177,7 +177,6 @@ _No tracker connected, skip step._
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
-   - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -651,7 +650,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    "{BKIT}" steps finish --workflow=build --step=build-plan-tests --file="{STATUS}" --attempt-of=build-plan-tests:next --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --agent=bkit-build-plan-tests --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md --number=7 --post --title="Plan Execute — tests" --message="chore({FID}): plan-tests group {GROUP} attempt <attempt>"
    ```
    **If** exit 15 → the diff changes a file no `TEST FIRST` line of the group names (`source`): invoke `@bkit-build-plan-tests` again with `"<problem> Undo your edits to each file in <source>: restore it to its committed content, or delete it when you created it. Write no source code."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   **If** exit 11 → the diff changes an earlier task's recorded test that no open task of the group names (`tests`): invoke `@bkit-build-plan-tests` again with `"<problem> Put each test in <tests> back as it was committed; change only the tests a TEST FIRST line of group {GROUP} names."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tests` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `WRITE_VERDICT`.
    **If** `WRITE_RESUMED` is not held for `GROUP` **and** `WRITE_VERDICT` = HANDOVER → the agent stopped at its turn cap. This is a handover, not a failed attempt: `WRITE_RESUMED` = `GROUP`, then re-run from step 3. Its brief leaves out the tests the log records `WROTE`.
 6. Record the reds, before any task code exists:
@@ -677,7 +676,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-tasks --file="{STATUS}" --attempt-of=build-plan-tasks:next --group={GROUP} --agent=bkit-build-plan-tasks --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md --number=7 --post --title="Plan Execute — code" --message="chore({FID}): plan-execute group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the code step edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-tasks` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — TASK {N}: test `{file}` `{name}` — {why} to '<reask.artifact>', then append DONE — TASK {N} again. Do not redo other tasks."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tasks` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `TASKS_VERDICT`.
 9. Read the group's open tasks:
    ```bash
@@ -857,7 +856,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
 5. Check that the attempt changed source files, not only logs and ledgers:
    ```bash
@@ -967,7 +966,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
-    **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
 12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
     ```bash
@@ -1187,13 +1186,12 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests a code step changed, then once about the planned tests that never failed before their code existed. **Skip if** `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` files hold both the line `Question: CHANGED_TESTS` and the line `Question: UNPROVEN`, because the owner already answered both this run → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
-   **If** exit >= 2 → **Failure Path**. Hold `changed` as `CHANGED_TESTS` and `unproven` as `UNPROVEN_TESTS`.
+   **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
-   - **If** `CHANGED_TESTS` is not empty **and** no decision file holds the line `Question: CHANGED_TESTS` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `CHANGED_TESTS` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
@@ -1228,7 +1226,6 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ### 🔒 Gate 15 — Summary
 
-- [ ] Changed planned tests asked once, or none left
 - [ ] Unproven planned tests asked once, or none left
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index d507f9f3b..7dc9ec332 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -93,8 +93,8 @@ autoCompactWindow: 300000
    - `FINAL` → run `pnpm bkit:deps:outdated`. Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the gaps of the tests it names, and give every other gap the `STANDARD` treatment.
    - All strategies: do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
-   - **If** a correct fix forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the gap's `DONE` line. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-   - **If** a correct fix must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the fix and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+   - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+   - **If** the engine refuses the fix → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - Apply a targeted fix by editing or creating source.
@@ -133,7 +133,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A planned test your code change forced you to edit is ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}``. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push, and do not expand scope.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index a4e7dceb1..93da23abb 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -106,8 +106,8 @@ autoCompactWindow: 300000
    - The task's `TEST FIRST` tests are already on disk: the tests step wrote them, and the engine recorded each one red before this step. Do not edit, rename, move or delete a planned test, and NEVER touch a `TEST EXCEPTION` field.
      - Other tests in the same file are yours to change, for example to fix a test your code breaks: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
      - **If** a planned test is wrong (it asserts what the task's `DONE WHEN` does not ask for, or fakes a value the real code cannot return) → append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` with Bash `echo >>`, and build the rest of the task.
-     - **If** a correct code change forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the task's `DONE` line, because `tasks open` counts any `BLOCKED` line as closed. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-     - **If** a correct code change must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the change and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+     - **If** a correct code change requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+     - **If** the engine refuses the change → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - Build the task in this order:
      - Edit or create the source until the task's tests pass.
      - Refactor, keeping the tests green.
diff --git a/.bkit/core/prompts/bkit-build-plan-verify.md b/.bkit/core/prompts/bkit-build-plan-verify.md
index 249502a4d..2cdf41e58 100644
--- a/.bkit/core/prompts/bkit-build-plan-verify.md
+++ b/.bkit/core/prompts/bkit-build-plan-verify.md
@@ -88,11 +88,6 @@ autoCompactWindow: 300000
      - **Else** → `Fixable: true`.
    - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
-   - `Changed by a code step` section → list each test and its reason in `Notes`; its entry carries the engine's line diff since its baseline, and you read the added lines of that diff the way the `Updated tests` rule reads an update.
-     - **If** the added lines only add setup or expectations → No gap, because the owner answers the change once, at the end of the build.
-     - **Else** → an added line disables or loosens the test (an early `return`, a skip, a comment pair around assertions, `expect.assertions(0)`, a reassignment of the value under test):
-       - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test, **or** the test belongs to a task of an earlier group (the tests step cannot record a restore of it in this group) → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, so the owner decides.
-       - **Else** → raise a `test-loosened` gap: ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step to restore.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 193a97794..a31fc9849 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -204,7 +204,6 @@ description: "Build Feature — Autonomous implementation"
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
-   - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -736,7 +735,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    "{BKIT}" steps finish --workflow=build --step=build-plan-tests --file="{STATUS}" --attempt-of=build-plan-tests:next --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --agent=bkit-build-plan-tests --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md --number=7 --post --title="Plan Execute — tests" --message="chore({FID}): plan-tests group {GROUP} attempt <attempt>"
    ```
    **If** exit 15 → the diff changes a file no `TEST FIRST` line of the group names (`source`): invoke `@bkit-build-plan-tests` again with `"<problem> Undo your edits to each file in <source>: restore it to its committed content, or delete it when you created it. Write no source code."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   **If** exit 11 → the diff changes an earlier task's recorded test that no open task of the group names (`tests`): invoke `@bkit-build-plan-tests` again with `"<problem> Put each test in <tests> back as it was committed; change only the tests a TEST FIRST line of group {GROUP} names."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tests` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `WRITE_VERDICT`.
    **If** `WRITE_RESUMED` is not held for `GROUP` **and** `WRITE_VERDICT` = HANDOVER → the agent stopped at its turn cap. This is a handover, not a failed attempt: `WRITE_RESUMED` = `GROUP`, then re-run from step 3. Its brief leaves out the tests the log records `WROTE`.
 6. Record the reds, before any task code exists:
@@ -762,7 +761,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-tasks --file="{STATUS}" --attempt-of=build-plan-tasks:next --group={GROUP} --agent=bkit-build-plan-tasks --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md --number=7 --post --title="Plan Execute — code" --message="chore({FID}): plan-execute group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the code step edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-tasks` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — TASK {N}: test `{file}` `{name}` — {why} to '<reask.artifact>', then append DONE — TASK {N} again. Do not redo other tasks."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tasks` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `TASKS_VERDICT`.
 9. Read the group's open tasks:
    ```bash
@@ -942,7 +941,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
 5. Check that the attempt changed source files, not only logs and ledgers:
    ```bash
@@ -1052,7 +1051,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
-    **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
 12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
     ```bash
@@ -1272,13 +1271,12 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests a code step changed, then once about the planned tests that never failed before their code existed. **Skip if** `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` files hold both the line `Question: CHANGED_TESTS` and the line `Question: UNPROVEN`, because the owner already answered both this run → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
-   **If** exit >= 2 → **Failure Path**. Hold `changed` as `CHANGED_TESTS` and `unproven` as `UNPROVEN_TESTS`.
+   **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
-   - **If** `CHANGED_TESTS` is not empty **and** no decision file holds the line `Question: CHANGED_TESTS` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `CHANGED_TESTS` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
@@ -1313,7 +1311,6 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ### 🔒 Gate 15 — Summary
 
-- [ ] Changed planned tests asked once, or none left
 - [ ] Unproven planned tests asked once, or none left
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 47994ec08..52b4d46f4 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1146,7 +1146,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-adoption`, `bkit-audit-dependencies`, `bkit-audit-usability`
 - drift:
-  - `bkit-build:522`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
+  - `bkit-build:521`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:209`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -4308,6 +4308,10 @@ Never write `TEST EXCEPTION` of your own; copy each `TEST EXCEPTION` field an in
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`
 
 ```text
+**If** a correct {{change}} requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+```
+
+```retired
 **If** a correct {{change}} forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — {{label}} {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the {{unit}}'s `DONE` line{{reason?}}. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
 ```
 
@@ -4317,10 +4321,11 @@ Never write `TEST EXCEPTION` of your own; copy each `TEST EXCEPTION` field an in
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`
 
 ```text
-**If** a correct {{change}} must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the {{refused}} and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+**If** the engine refuses the {{refused}} → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
 ```
 
 ```retired
+**If** a correct {{change}} must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the {{refused}} and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
 **If** a correct {{change}} must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the {{refused}}, and the build adds a task that takes the test over and asks you to put the test back.
 ```
 
@@ -10443,7 +10448,12 @@ Record the reds, before any task code exists:
 **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
 **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
 **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
-**If** exit 11 → the code step edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-tasks` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — TASK {N}: test `{file}` `{name}` — {why} to '<reask.artifact>', then append DONE — TASK {N} again. Do not redo other tasks."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+**If** exit 11 → invoke `@bkit-build-plan-tests` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+**If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
+**If** exit 11 → invoke `@bkit-build-plan-tasks` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+**If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+**If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
 Read the group's open tasks:
 **If** `TASKS_RESUMED` is not held for `GROUP` **and** either `TASKS_VERDICT` = HANDOVER **or** `TASKS_HANDOVER` = true → the agent stopped at its turn cap. This is a handover, not a failed attempt:
 `TASKS_RESUMED` = `GROUP`.
@@ -10483,7 +10493,6 @@ Read status.jsonl and derive the next `STRATEGY`:
 **Else** → read the group gate's verdict:
 **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
 Finish. The command records the header's `Strategy`:
-**If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
 Check that the attempt changed source files, as Step 9 sub-step 5 does:
 Check that the attempt changed source files, not only logs and ledgers:
 Strategy computed before invocation
@@ -10526,8 +10535,6 @@ Tests executed
 Exhausted test loop asked in a session, or sent to the Failure Path
 Finish, then re-run Step 12:
 Strategy read before invocation
-Ask once about the planned tests a code step changed, then once about the planned tests that never failed before their code existed. **Skip if** `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` files hold both the line `Question: CHANGED_TESTS` and the line `Question: UNPROVEN`, because the owner already answered both this run → sub-step 2.
-**If** exit >= 2 → **Failure Path**. Hold `changed` as `CHANGED_TESTS` and `unproven` as `UNPROVEN_TESTS`.
 **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
 **Else** → sub-step 2.
 **If** `PUBLISH` = false → sub-step 5.
@@ -10563,22 +10570,18 @@ Re-read the issue's labels after the push, to report a removed `bkit:auto`:
 Labels re-read before the close commit
 Lock released
 PR created
-**If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
 **If** the file is a reopened `DECIDED` / `ASSUMED` one → an item `"{BKIT}" decisions answers --file=…` lists as answered was applied in an earlier pass: write nothing already written — no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`; a plan tick already made stays.
 **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
 Right after the task block is written or rewritten, before `tests plan-check`, record `{N}`, the task that carries the fix. Drop `--answer` when `decisions answers` already lists the item answered `Fix now`:
 Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
 **If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.
 Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
-**If** `CHANGED_TESTS` is not empty **and** no decision file holds the line `Question: CHANGED_TESTS` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `CHANGED_TESTS` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
-Changed planned tests asked once, or none left
 Read the takeover group whose tests are not recorded yet:
 **If** `pending` != null → record the group's tests now:
 Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
 Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
 Set `GROUP` = `TAKEOVER_RETURN`.
 Go back to where this section was run from.
-**If** exit 11 → the diff changes an earlier task's recorded test that no open task of the group names (`tests`): invoke `@bkit-build-plan-tests` again with `"<problem> Put each test in <tests> back as it was committed; change only the tests a TEST FIRST line of group {GROUP} names."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
 ```
 
 #### bkit-debug
@@ -11435,11 +11438,6 @@ Set `Verdict` from the `Fixable` values you decided, never from the report's `nu
 **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
 **If** `Mode` = `Holistic` **and** the `Groups Verified` count differs from the plan's group count → `CONCERNS`.
 **Else** → `PASS`.
-`Changed by a code step` section → list each test and its reason in `Notes`; its entry carries the engine's line diff since its baseline, and you read the added lines of that diff the way the `Updated tests` rule reads an update.
-**If** the added lines only add setup or expectations → No gap, because the owner answers the change once, at the end of the build.
-**Else** → an added line disables or loosens the test (an early `return`, a skip, a comment pair around assertions, `expect.assertions(0)`, a reassignment of the value under test):
-**If** a supplied earlier verify report of the group already logged `test-loosened` for that test, **or** the test belongs to a task of an earlier group (the tests step cannot record a restore of it in this group) → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, so the owner decides.
-**Else** → raise a `test-loosened` gap: ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step to restore.
 `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
 ```
 
@@ -15507,7 +15505,7 @@ Default if unanswered: [the plan assumes A | the plan stops at Gate 1 until you
 **Extensions landed:** every `EXTEND` landed in the artifact its row names.
 **No gate weakened:** no gate was weakened.
 **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
-**Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
+**Tests unchanged:** every planned test case matches the lines its red row recorded.
 **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
 [fit `audit-gate-2-verified` 0.81; keep: plan gates verify against the plan] **Gate 2 — Verified:** every box above is checked.
 **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index cfba4a67c..6bbba39f6 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -333,9 +333,9 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | `bkit-build-plan-current` | Judge whether changes landed on `origin/dev` since the plan's `bkit:anchor` `baseSha` leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against=origin/dev` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...origin/dev`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. |
 | `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
-| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11), except that a correct code change forcing a planned-test edit is kept and logged ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` plus the task's `DONE` line, which the owner answers at the end of the build; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
-| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end; `Changed by a code step` entries → `Notes`, no gap when the added lines only add setup or expectations, else a `test-loosened` gap (`Fixable: false` for a test of an earlier group or one an earlier verify logged). Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
-| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; Standard / Pivot / Final escalation, Pivot and Final applied only to the gaps of the Context's `Repeat tests`. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. No strategy records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change, and a planned-test edit its code change forces is kept and logged ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}`` plus the gap's `DONE` line; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
+| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
+| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
+| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; Standard / Pivot / Final escalation, Pivot and Final applied only to the gaps of the Context's `Repeat tests`. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. No strategy records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
 | `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.tasks` caps the workflow passes in Context — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
 | `bkit-build-challenge-2` | Same as `-1` — security lens; effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
 
diff --git a/.bkit/version b/.bkit/version
index c4ace75f6..3a29bd9fa 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "37a299e11dd7e9d28fd3a212fdf3ac990ba656998263d47731285d30192f0397",
     ".claude/commands/bkit-auto.md": "f2aa1e46de71f54fae568cd71c6c3ac140496f1a8050b837491fff650e522502",
-    ".claude/commands/bkit-build.md": "9a3ae1654526b186b7f18449bb97040b364346bd2863a55e0bba3b3ccf079e86",
+    ".claude/commands/bkit-build.md": "5344e5578f30f1f64d3b81826c3d611b390412980e4330f7f416084985bb3bc6",
     ".claude/commands/bkit-debug.md": "df642cc97120a7f2d7177003a3781fa58843f0b5c6598993fabda5e5279884a6",
     ".claude/commands/bkit-design.md": "361627d1618c65f49a237f0d6d0a4e997c1da3877161ca25694eac62be620b8a",
     ".claude/commands/bkit-plan.md": "b4cd61431aebf5df6026cf7797173d2baa9ba6c235f90524483b9bb1b0d2af4e",
@@ -20,8 +20,8 @@
     ".claude/agents/bkit-build-challenge-1.md": "7540a2eae8b996a3b5848961f7101efdb23eb309eee43e61a8b4c7be3a3e48ba",
     ".claude/agents/bkit-build-challenge-2.md": "a0f360ebc9bfdefe95a155586bbd9dca999b9f6421ab7c62935a7de597f653c8",
     ".claude/agents/bkit-build-install-skills.md": "318b878acd9e0ba42cb6c467c3de143ff5b3343946f6afbb320814c3fb6fa3db",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "a50ede60b78da15805f9cfd571e1c29d8781b6f55217221114b59666dc3e6be5",
-    ".claude/agents/bkit-build-plan-verify.md": "0f57c491271ccbab472b74b2917ce3d735a585f023df17b5972ae831ddc80a70",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "f82617127109f87ef5ad43ac046051a24cdc47cadd2d2333b2e6ff8e9b89188e",
+    ".claude/agents/bkit-build-plan-verify.md": "ef2f1552ebf37ece866ec153d95699a865a4417c0a1c2b565f04bbc9cab58132",
     ".claude/agents/bkit-debug-abort-handover.md": "31245474cb4fdf9cce8822c5d4e4f2102ad728a00bb7763d01a8a9b0a7199096",
     ".claude/agents/bkit-debug-failure-diagnose.md": "b39b0468dd3a2e88ea931adb99ce7b03c6f78f95a114713ff3c2de0f99d92960",
     ".claude/agents/bkit-debug-failure-remediate.md": "198514c6f1fda737ed017ad017ee427bee44cb40ac607405673759d8e1fbdb82",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "5113731129b6a2542782d25175ee464473319ecbd97c57ea911fc34c847b2a60",
     ".claude/agents/bkit-utility-update-documentation.md": "7ccab242f23d766647f853ba4aab0ae0d0ef2abd7e37e939f1548643d7a2b063",
     ".cursor/commands/bkit-auto.md": "d76e790a128b58c31609579aca53f6bfec3a2926e13e7880bcb2682c7f4af984",
-    ".cursor/commands/bkit-build.md": "f0d85f521428295101ec283ac86f4e20169dc23989c7fbb71db36d085d87bba5",
+    ".cursor/commands/bkit-build.md": "5124678cf3f761bc58fdf1959bd5b586f8b89e6b6110932465bfa8123287bea5",
     ".cursor/commands/bkit-debug.md": "6027fd882feee314a43c663a2e2caa8c15eda900a2a4bb018f1a7714915d560c",
     ".cursor/commands/bkit-design.md": "11132164c3a2ee2c84e0769ff6fe6ef1ee92aaeb12b19b66065afc073af79c62",
     ".cursor/commands/bkit-plan.md": "915fe6ff1899ed91fd6bfc6b82815fd915cb19c19b9ffc5859bc1143e5848231",
@@ -52,8 +52,8 @@
     ".cursor/agents/bkit-build-challenge-1.md": "fe8d0a74b4454a641e8c9e03f3f98252f2f78d3df0936723ab507495d4188814",
     ".cursor/agents/bkit-build-challenge-2.md": "b86a296067ab4e2211295f633a46076f6d387a280b9be8ae4f8cdbc7cc3be95f",
     ".cursor/agents/bkit-build-install-skills.md": "006fed481642f229996293a6e2647b064499a65901f768f8c792392961312ae9",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "63076b6a08c7112149194547f0eccc3944aab1e2ab65cb1a2f26f729b8d0f77f",
-    ".cursor/agents/bkit-build-plan-verify.md": "0a1cb4bb337566d5283b21c2ffca015f4bdc1a9261a59c9b3f3ea07a23692542",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "0e420ff876aa35d1a758ee7ca4c0857b9f3bda40eedbc732b9abd8750b932b31",
+    ".cursor/agents/bkit-build-plan-verify.md": "160aaef4b09b2d620d5084a6e8ea86668bbf650eac5f65ec2feced961046eb4e",
     ".cursor/agents/bkit-debug-abort-handover.md": "b9964b41c2532ac3364c162ba1eb723b5c1c162c5578b81f15f62a2e44a81f14",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "bd112dfbb8f82ceb782c8b2e7457fa7fbd15b9411f59702ca2db12524693b1a0",
     ".cursor/agents/bkit-debug-failure-remediate.md": "ca900b86be8945fb1de88ac338ada0273e65cae01b88a9a73e2b4c8611ed455d",
@@ -78,8 +78,8 @@
     ".opencode/agents/bkit-build-challenge-1.md": "8e5bc57f66c266bf1760e448f2a38f26caf5d6ae49691351c869496aab59dbe4",
     ".opencode/agents/bkit-build-challenge-2.md": "aca969854c05ce73b9c991e83f17649da05d27291f34a7f5415a7aaf7917b322",
     ".opencode/agents/bkit-build-install-skills.md": "5f16151d46b12c9bb4d0e14da668521d85567cf0fc3c3572c8155a64da6e67d0",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "70dab3ff5de9db46fbbd780ae8037dca1783411f8d9998bc40469bb9fe02779e",
-    ".opencode/agents/bkit-build-plan-verify.md": "919c4a59d6bb6d88380693b1123da9feab4a1bf676679193816568e756b098fc",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "ab737e870cdcc94d4cfc6a62d22e8de9eaa6a5b05ddd4d3cdfff554d7005bd4a",
+    ".opencode/agents/bkit-build-plan-verify.md": "1ae7fc2559f24e09afcfa074cc3a3881ce8f3144f4e5d9303e34153a20078544",
     ".opencode/agents/bkit-debug-abort-handover.md": "6fff41653a382dd0111c4e663e31c9f36fa34e0e3d1b049185fe082731d9b23c",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "bf7aca353440ed8d137998b970534dbac221b480b48c72d6831a91a03f516e34",
     ".opencode/agents/bkit-debug-failure-remediate.md": "c2562277a5de42b741aeb7acc1cf8cb430caf8e08e258bc1b421b556d64864c4",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "56c75d6c1175937e00d11772a2c295eca2bf642b8adfdeb5c1d53f38ad96c077",
     ".opencode/agents/bkit-utility-update-documentation.md": "2857fbe6cc3e595b33029a136a52d69f0a78a36d5cdbe096da7ced591dfdb9a0",
     ".opencode/commands/bkit-auto.md": "eb3191c50708fde3dd6fe462205f0f21cb50d4868512acb1d5fd1d9a7412877c",
-    ".opencode/commands/bkit-build.md": "61047f2c6d728bf68c55feeaf666a4ebc442e9b6d4f039f2b35821f6fc7928a4",
+    ".opencode/commands/bkit-build.md": "8d92074d9a81076d167e625d140d0be73a7181aeec4c782ef77b9521bd607b2e",
     ".opencode/commands/bkit-debug.md": "7479dc667577bb7d74193124552cec6aaf68f267b42e7fb0f69569b7085b632c",
     ".opencode/commands/bkit-design.md": "67fcc54b08942c2328ec8370ebd6a042cce33fb37b72073b820bc0ad9febe268",
     ".opencode/commands/bkit-plan.md": "1ef61f9fe5ef2c3f7a7817be9e371e4047726f52e6b6ce33e78ecf1433f08ef7",
@@ -118,8 +118,8 @@
     ".codex/agents/bkit-build-challenge-2.toml": "cd2be8888f3cecd528dd6d291c1c492deb00a6542529f5eec8f86e7fb4170184",
     ".codex/agents/bkit-build-install-skills.toml": "1ba88167fe3ac5f465365e15f85ab2a7b8aad26db3581f3c26be820e7418f795",
     ".codex/agents/bkit-build-plan-current.toml": "c66056d4791def6bf344db26b1d88057815064c0395c67be53c1337a0b3e0500",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "1781e746e1301cabc9615d30fe3f12aa35b5cc3a78548d7423a7988b819a48dd",
-    ".codex/agents/bkit-build-plan-verify.toml": "3e9db60464bc4fd852af688dc0c59f9c113ea2e5527029c7d82c9bd2de534093",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "c78ef4286b82c8027a96bcba281b5153ad8bf8e0444dc8939734a8de87c1bf95",
+    ".codex/agents/bkit-build-plan-verify.toml": "64de1ae82cb4ac05e58df2942dc41a2c657fccfe762b6bd41291637681f9f193",
     ".codex/agents/bkit-debug-abort-handover.toml": "6afdbff4bec1f394050b5f1f8ac402cc5105cce31854419c29ce88b2ff78d81b",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "2066bb2ac06f1bf704999f1b20358728165214911c38b624774461cbdf204a05",
     ".codex/agents/bkit-debug-failure-remediate.toml": "b7767f1f86b62d8c4ec9d2be865d63f0da84abc0e932e4412044dac41f956ff5",
@@ -161,7 +161,7 @@
     ".cursor/agents/bkit-utility-update-knowledge.md": "8e713c55c8fe2e7e1dcbf020525ea62f11b347799cc0551bdc0c6b6da8ee637a",
     ".opencode/agents/bkit-audit-generate.md": "0f9b3d13cf9a1ec88c4699e07f84571bf68a7499f4417813e6669c3623b934da",
     ".codex/agents/bkit-audit-generate.toml": "04e9e4f5b776de7df2627291d0f46ed4aeca53376b05ef25f287ca4d30fa98cf",
-    "docs/templates/bkit-plan.md": "707f5a32241974c1984b9486081079b9ff157fa7b44aa255c1b2d834fa6ae83d",
+    "docs/templates/bkit-plan.md": "1335f9bee1973202d7a9625f015cdd4032086188f054449fc83773dc2753720b",
     ".claude/agents/bkit-audit-generate.md": "14bbb164eff7769e4a8ec63f36b387183af975942bfca43c988ae7d03fd613a9",
     ".cursor/agents/bkit-audit-generate.md": "8577be243fb7cf307fd1099c8b255c0fb0f797139cbb4f4d968064022bf24349",
     "docs/templates/bkit-audit-accessibility.md": "5187888aeab3607476cf6b653371735e0c9eb61f6bcfbf1328a820c06162c2bd",
@@ -209,9 +209,9 @@
     ".bkit/install.md": "13157854cc2de92f31b1f535113b6ef563ea5e86536f547f8515540e3e58b8f5",
     ".bkit/jsonl.md": "aa9f286b55863d81a97d83096bf2d915382edd0d3b1e108fa1744bee1aa8f5d9",
     ".bkit/providers.md": "beb175bb3d2c95d53a292da7dc1d22b481d19820e5d73bce92d4ea8a99c7fb42",
-    ".bkit/prompts.md": "cc14a9184c32432b1fe811b50011688143c7b7bdadd6eb9ca63a2b78ca1815ad",
+    ".bkit/prompts.md": "584fd60b983b592d27e4cea487470fb959641423753ce5c850d43c66e4daa40e",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "8ffc8d3b7c97e3236756b15180fe661c9d8f8d74e1a06c4f4cab28a993392548",
+    ".bkit/workflows.md": "8a09a585597979f7c6f05e8fd574a89885a655751ece1351c4a5e2dbcaf12b68",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
@@ -256,10 +256,10 @@
     ".cursor/agents/bkit-build-plan-tests.md": "2e2bb1d03256e5eb6fee8d8e0386e75928502e89dd3e6e7d767b47701ea44e4c",
     ".opencode/agents/bkit-build-plan-tests.md": "a6b77c4d5574f0ebe5e7c0dae79f446e52705f4ed79a92828c443fb8d9cbace3",
     ".codex/agents/bkit-build-plan-tests.toml": "b045cab9a9e93622cb2ceb3c7234cdcb2579fd92a46c9350fa74834aa70f6c9c",
-    ".claude/agents/bkit-build-plan-tasks.md": "586f2667b6d3bd6a113b926f588ffdaad5ea074abc0f6341fa83d4d5a58ce776",
-    ".cursor/agents/bkit-build-plan-tasks.md": "7bbb7950c5f656d38da0010b8c7861041bbb1d39ae66d83f116b3af898f3e896",
-    ".opencode/agents/bkit-build-plan-tasks.md": "c060b668a3314c54adbc1bacaac8f883c28056e153f8a4fe48c16a46dc114ab2",
-    ".codex/agents/bkit-build-plan-tasks.toml": "15d23445475c6c25a448dab856c98bcfc412bfcbb5af0fd36d721bd99a0cecee",
+    ".claude/agents/bkit-build-plan-tasks.md": "3f34533b1cadfe4f1e5d84cad0dfda5a8a91d946fb190684a835dd121cee4162",
+    ".cursor/agents/bkit-build-plan-tasks.md": "add2b61e56fdbb669ddd99c3f45c0f724f4574dd09ccebabcca1fee42f46fb36",
+    ".opencode/agents/bkit-build-plan-tasks.md": "1042381dd625c967b3c0e34dc6e5c590e9a4350c465d16bde3e521e2df028fab",
+    ".codex/agents/bkit-build-plan-tasks.toml": "059eed3a1b32d8e02d8d9b19661092f86d31e1c00854279a18a2820f04c38f14",
     ".opencode/plugin/bkit-guardrails.js": "fa2dcd0c2f23778b803fda2d5fed2b3c8a704c673ef5e02014880bac49e0492d"
   },
   "claudeAllowDerived": [
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index fcd08fa6b..3d6731822 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1005,7 +1005,6 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
   - **If** `ask` is false or the run is headless → `bkit decisions apply --by=headless` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
-- **Changed tests (Step 15):** before the unproven ones, `bkit tests green` over the whole plan lists each planned test a code step changed under a `BLOCKED` line (`changed`). One pause, `Question: CHANGED_TESTS`, one item per test with the step's reason and the diff of its own lines since its baseline (`changed` carries `diff` and `additive`), options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: CHANGED_TESTS` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. The opening skip needs both `CHANGED_TESTS` and `UNPROVEN` answers, so `tests green` still runs when only one is answered.
 - **Unproven tests (Step 15):** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary` → Step 15.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
@@ -1821,21 +1820,19 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | --- | --- | --- |
 | Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case or only non-passing cases whose name contains the file's stem — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
-| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state (else listed `unproven`, never a gap, its detail naming the recorded state or that no row exists); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`; `changed` lists each plan-named test (every group) a code step's `changedTests` record changed, with its reason, never a gap, and the report gets a `Changed by a code step` section when it is non-empty. |
-| Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Changed by a code step` → noted, no gap when its added lines only add setup or expectations, else `test-loosened` (`Fixable: true` and the test on the `Loosened` line, or `Fixable: false` for a test of an earlier group or one an earlier verify logged); `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
-| Changed tests (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `changed` non-empty → one § Decision Pause (`CHANGED_TESTS`), one `Accept` / `Stop` item per test. Asked once per run, before the Unproven pause. |
+| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state (else listed `unproven`, never a gap, its detail naming the recorded state or that no row exists); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`. The `changed` field reads persisted records for compatibility. |
+| Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
 - **The report, never the exit code:** a misspelled path, a syntax error, and an import of unwritten code all exit non-zero like a real failure; a test-name filter matching nothing exits 0 with the test skipped. Only the named test's own outcome counts, except that when no case carries the planned name and the report holds no case, or every case is non-passing with a name containing the file's stem, the file is `red-not-loaded` (per-runner commands: `docs/testing.md` § Test first): the tests step writes no source, so an import of unwritten code is the expected shape of a red.
-- **Each planned test case is locked, not its file:** the red row records each planned test file's git blob, written into the local object store (`hash-object -w`) so the content is recoverable while something references it, and each test's `block`: the sha-1 of its own lines. Its lines start on the first line naming it as a quoted string (else as a whole word) that is no comment and opens no suite (`describe`, `context`, `suite`, a class), or on the line before when that line ends with `(`; else by an each-title (**Literal names**), whose lines start on the line that opens its table; they run through every deeper-indented line plus one closing line (`}`, `)`, `]`, `end`) at the start's indent; the reader needs only the name and indentation, so it works for any framework. `steps finish` on the code steps (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`) re-hashes each planned test the plan names, of every group with a red row, and refuses the step when one differs from its baseline (the block its red recorded, or the block of a later `changedTests` record): exit 11, `tests` names each `{test, name}`, `touched` their files, nothing committed, `reask` names the agent; a test named by a ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` line (`Gap {N}` for the gap fixes) in the step's log is let through instead, only when it adds lines to the test's own lines and removes none (a removal or rewrite is refused even under that line; a reason already recorded for the test does not count again), and recorded in the step row's `changedTests` (its reason, its new block, the baseline `blob` stored with `hash-object -w` and the `after` blob), which becomes the test's next baseline; the orchestrator re-asks once (put that test back, keep the other edits, or log that line and the `DONE` line again), then Failure Path. Each refusal appends an `agent-rework` friction row. Other tests in the same file, helpers and new tests are free to change. A row with no `block` (no line carried the name, or the row predates per-test locking) derives the block from the recorded blob at check time (a `changedTests` record from its `after` blob); only when that holds no block either does the check fall back to the whole-file blob.
+- **Each planned test case is locked, not its file:** `steps finish` compares every recorded planned test with its baseline and refuses any code-step change, including formatting, with exit 11. Its `problem` names the test and recorded red, gives a `git show` command, and directs the agent to restore those lines while preserving other source edits. The workflow passes that problem unchanged in one re-ask, then takes Failure Path on another refusal. Other tests, helpers and new tests in the file remain editable. A missing recorded block is derived from the stored blob, falling back to the whole file only when no block can be found.
 - **Literal names:** a planned name must be a `<testcase name>` the repo's `bkit:test:file` writes (red and green match a case whose name equals it or ends with ` {name}`); a runner that reports one case per file means the plan names the file (per-runner commands: `docs/testing.md` § Test first). The lock finds a test by its name, so a new planned test carries its name as a literal string. A plan may name a test by its suite path as a JUnit report does (`suite > test`); red and green match that path as a suffix of the case name, and the lock finds the test by the last `>` segment when no line carries the whole path, before it tries an each-title against the whole path. A name found no way (a `${…}` template string, a table held in a variable, `@pytest.mark.parametrize`) locks the whole file. An existing test titled by an `it.each` / `test.each` / `describe.each` template (an each-title) is found by the name the runner reports, at the first title where all three hold, test lines in file order before suite lines:
   - the title is the first argument of the curried call: the text before it, spaces ignored, ends with `)(` or a backtick and `(`, on its line or, when the title opens its line, on the line before;
   - the table opens inside the test's lines: when the call's first line starts with `]`, `)`, `}` or a backtick, the lines start at the nearest earlier line of the same indent, past deeper or blank lines only;
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
 - **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause.
-- **Taking over an earlier task's test:** a later task whose `TEST FIRST` names the same test file and name as an earlier task's takes that test over (`tests plan-check` lists it under `takeovers`, reported only; a bare test name matches a suite path on its last segment, while two suite paths match only whole). The tests brief lists it under `Planned tests taken over from earlier tasks`, and the tests step may rewrite it, old expectations included. Its red entry carries `from` (the nearest earlier task with a recorded red); a takeover that passes after the rewrite is recorded `taken-over`, and `tests green` lists it under `takenOver` with its diff against the earlier task's red, never as a gap or `unproven`. The lock follows the takeover whether or not the entry carries `from`: the earlier task's baseline gives way to the later task's red.
+- **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. A refused code or fix step allocates every changed recorded test together in one takeover group, whether its owner is done or open. It reuses an eligible open later owner and otherwise packs new tasks within the configured task, test and file caps. An allocation conflict writes nothing. The reason comes from the refused step, group, original owner and recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries record pending takeover tests first; holistic fixes return through Step 7. The summary lists the tests that changed hands.
 - **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
-- **A takeover added mid-build:** a code step whose `BLOCKED` line names a test a ticked (`[x]`) task owns, with a change that removes or rewrites its lines, is contradicted. `steps finish` itself adds one takeover task per test (its `TEST FIRST` that test, `DEPENDS ON` the contradicting task when a `TASK N` line names one) in a new last group `Planned tests the build took over`, or in that group while its tests are unrecorded, plus a `Derived Test Matrix` row with the tier the file's name gives and a `build-takeover` status row. A chain of takeovers gives one entry, from the latest owner. The write is safe to repeat: an open takeover task naming the same file and name is reused while its test has no red record, and only a missing row is written. The finish still exits 11, lists the test in `tests` and in `contradicts` (`{test, name, from, task, takeover}`), and its `problem` tells the agent to put the test back, since a BLOCKED line does not keep it; the workflow's plain exit-11 re-ask carries that `problem`. Step 8 and a resumed gate re-run run § Pending takeovers (`tasks takeover --pending`, which runs Step 7 sub-steps 3-6 for the group) first. A holistic fix round goes back through Step 7, which runs a takeover group it added (its code step, verify and tick) and goes straight to Step 10 when no group is open. No owner pause: the summary lists each test that changed hands under `## Tests that changed hands`, saying whether its red proved it failing (`red`), changed hands without a failing run (`taken-over`), updated a passing existing test (`updated`), or was not recorded red.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-change.yml` showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming the number to change in the form. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
 - **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index c902f8459..7b2a0284c 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -94,8 +94,8 @@ autoCompactWindow: 300000
    - `FINAL` → run `pnpm bkit:deps:outdated`. Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the gaps of the tests it names, and give every other gap the `STANDARD` treatment.
    - All strategies: do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
-   - **If** a correct fix forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the gap's `DONE` line. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-   - **If** a correct fix must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the fix and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+   - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+   - **If** the engine refuses the fix → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - Apply a targeted fix by editing or creating source.
@@ -134,7 +134,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A planned test your code change forced you to edit is ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}``. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push, and do not expand scope.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index 4ed3c5a53..a7b27f426 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -107,8 +107,8 @@ autoCompactWindow: 300000
    - The task's `TEST FIRST` tests are already on disk: the tests step wrote them, and the engine recorded each one red before this step. Do not edit, rename, move or delete a planned test, and NEVER touch a `TEST EXCEPTION` field.
      - Other tests in the same file are yours to change, for example to fix a test your code breaks: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
      - **If** a planned test is wrong (it asserts what the task's `DONE WHEN` does not ask for, or fakes a value the real code cannot return) → append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` with Bash `echo >>`, and build the rest of the task.
-     - **If** a correct code change forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the task's `DONE` line, because `tasks open` counts any `BLOCKED` line as closed. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-     - **If** a correct code change must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the change and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+     - **If** a correct code change requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+     - **If** the engine refuses the change → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - Build the task in this order:
      - Edit or create the source until the task's tests pass.
      - Refactor, keeping the tests green.
diff --git a/.claude/agents/bkit-build-plan-verify.md b/.claude/agents/bkit-build-plan-verify.md
index 24dd9a2d4..a4c5519a6 100644
--- a/.claude/agents/bkit-build-plan-verify.md
+++ b/.claude/agents/bkit-build-plan-verify.md
@@ -89,11 +89,6 @@ autoCompactWindow: 300000
      - **Else** → `Fixable: true`.
    - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
-   - `Changed by a code step` section → list each test and its reason in `Notes`; its entry carries the engine's line diff since its baseline, and you read the added lines of that diff the way the `Updated tests` rule reads an update.
-     - **If** the added lines only add setup or expectations → No gap, because the owner answers the change once, at the end of the build.
-     - **Else** → an added line disables or loosens the test (an early `return`, a skip, a comment pair around assertions, `expect.assertions(0)`, a reassignment of the value under test):
-       - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test, **or** the test belongs to a task of an earlier group (the tests step cannot record a restore of it in this group) → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, so the owner decides.
-       - **Else** → raise a `test-loosened` gap: ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step to restore.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 1e8646dcb..50d2d6a0d 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -185,7 +185,6 @@ description: "Build Feature — Autonomous implementation"
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
-   - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -694,7 +693,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    "{BKIT}" steps finish --workflow=build --step=build-plan-tests --file="{STATUS}" --attempt-of=build-plan-tests:next --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --agent=bkit-build-plan-tests --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md --number=7 --post --title="Plan Execute — tests" --message="chore({FID}): plan-tests group {GROUP} attempt <attempt>"
    ```
    **If** exit 15 → the diff changes a file no `TEST FIRST` line of the group names (`source`): invoke `@bkit-build-plan-tests` again with `"<problem> Undo your edits to each file in <source>: restore it to its committed content, or delete it when you created it. Write no source code."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   **If** exit 11 → the diff changes an earlier task's recorded test that no open task of the group names (`tests`): invoke `@bkit-build-plan-tests` again with `"<problem> Put each test in <tests> back as it was committed; change only the tests a TEST FIRST line of group {GROUP} names."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tests` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `WRITE_VERDICT`.
    **If** `WRITE_RESUMED` is not held for `GROUP` **and** `WRITE_VERDICT` = HANDOVER → the agent stopped at its turn cap. This is a handover, not a failed attempt: `WRITE_RESUMED` = `GROUP`, then re-run from step 3. Its brief leaves out the tests the log records `WROTE`.
 6. Record the reds, before any task code exists:
@@ -720,7 +719,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-tasks --file="{STATUS}" --attempt-of=build-plan-tasks:next --group={GROUP} --agent=bkit-build-plan-tasks --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md --number=7 --post --title="Plan Execute — code" --message="chore({FID}): plan-execute group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the code step edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-tasks` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — TASK {N}: test `{file}` `{name}` — {why} to '<reask.artifact>', then append DONE — TASK {N} again. Do not redo other tasks."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tasks` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `TASKS_VERDICT`.
 9. Read the group's open tasks:
    ```bash
@@ -900,7 +899,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
 5. Check that the attempt changed source files, not only logs and ledgers:
    ```bash
@@ -1010,7 +1009,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
-    **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
 12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
     ```bash
@@ -1230,13 +1229,12 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests a code step changed, then once about the planned tests that never failed before their code existed. **Skip if** `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` files hold both the line `Question: CHANGED_TESTS` and the line `Question: UNPROVEN`, because the owner already answered both this run → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
-   **If** exit >= 2 → **Failure Path**. Hold `changed` as `CHANGED_TESTS` and `unproven` as `UNPROVEN_TESTS`.
+   **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
-   - **If** `CHANGED_TESTS` is not empty **and** no decision file holds the line `Question: CHANGED_TESTS` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `CHANGED_TESTS` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
@@ -1271,7 +1269,6 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ### 🔒 Gate 15 — Summary
 
-- [ ] Changed planned tests asked once, or none left
 - [ ] Unproven planned tests asked once, or none left
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index bc9027913..5b494d0a2 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -81,8 +81,8 @@ developer_instructions = """
    - `FINAL` → run `pnpm bkit:deps:outdated`. Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the gaps of the tests it names, and give every other gap the `STANDARD` treatment.
    - All strategies: do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
-   - **If** a correct fix forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the gap's `DONE` line. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-   - **If** a correct fix must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the fix and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+   - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+   - **If** the engine refuses the fix → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - Apply a targeted fix by editing or creating source.
@@ -121,7 +121,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A planned test your code change forced you to edit is ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}``. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push, and do not expand scope.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index df83a40cb..ba06089bf 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -94,8 +94,8 @@ developer_instructions = """
    - The task's `TEST FIRST` tests are already on disk: the tests step wrote them, and the engine recorded each one red before this step. Do not edit, rename, move or delete a planned test, and NEVER touch a `TEST EXCEPTION` field.
      - Other tests in the same file are yours to change, for example to fix a test your code breaks: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
      - **If** a planned test is wrong (it asserts what the task's `DONE WHEN` does not ask for, or fakes a value the real code cannot return) → append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` with Bash `echo >>`, and build the rest of the task.
-     - **If** a correct code change forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the task's `DONE` line, because `tasks open` counts any `BLOCKED` line as closed. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-     - **If** a correct code change must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the change and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+     - **If** a correct code change requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+     - **If** the engine refuses the change → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - Build the task in this order:
      - Edit or create the source until the task's tests pass.
      - Refactor, keeping the tests green.
diff --git a/.codex/agents/bkit-build-plan-verify.toml b/.codex/agents/bkit-build-plan-verify.toml
index 9845a763b..309a980dd 100644
--- a/.codex/agents/bkit-build-plan-verify.toml
+++ b/.codex/agents/bkit-build-plan-verify.toml
@@ -76,11 +76,6 @@ developer_instructions = """
      - **Else** → `Fixable: true`.
    - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
-   - `Changed by a code step` section → list each test and its reason in `Notes`; its entry carries the engine's line diff since its baseline, and you read the added lines of that diff the way the `Updated tests` rule reads an update.
-     - **If** the added lines only add setup or expectations → No gap, because the owner answers the change once, at the end of the build.
-     - **Else** → an added line disables or loosens the test (an early `return`, a skip, a comment pair around assertions, `expect.assertions(0)`, a reassignment of the value under test):
-       - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test, **or** the test belongs to a task of an earlier group (the tests step cannot record a restore of it in this group) → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, so the owner decides.
-       - **Else** → raise a `test-loosened` gap: ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step to restore.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 65977839c..9a7d38165 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -91,8 +91,8 @@ tools:
    - `FINAL` → run `pnpm bkit:deps:outdated`. Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the gaps of the tests it names, and give every other gap the `STANDARD` treatment.
    - All strategies: do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
-   - **If** a correct fix forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the gap's `DONE` line. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-   - **If** a correct fix must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the fix and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+   - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+   - **If** the engine refuses the fix → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - Apply a targeted fix by editing or creating source.
@@ -131,7 +131,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A planned test your code change forced you to edit is ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}``. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push, and do not expand scope.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index c563af125..90ce3e4d5 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -104,8 +104,8 @@ tools:
    - The task's `TEST FIRST` tests are already on disk: the tests step wrote them, and the engine recorded each one red before this step. Do not edit, rename, move or delete a planned test, and NEVER touch a `TEST EXCEPTION` field.
      - Other tests in the same file are yours to change, for example to fix a test your code breaks: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
      - **If** a planned test is wrong (it asserts what the task's `DONE WHEN` does not ask for, or fakes a value the real code cannot return) → append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` with Bash `echo >>`, and build the rest of the task.
-     - **If** a correct code change forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the task's `DONE` line, because `tasks open` counts any `BLOCKED` line as closed. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-     - **If** a correct code change must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the change and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+     - **If** a correct code change requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+     - **If** the engine refuses the change → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - Build the task in this order:
      - Edit or create the source until the task's tests pass.
      - Refactor, keeping the tests green.
diff --git a/.cursor/agents/bkit-build-plan-verify.md b/.cursor/agents/bkit-build-plan-verify.md
index e79fb7e13..138918614 100644
--- a/.cursor/agents/bkit-build-plan-verify.md
+++ b/.cursor/agents/bkit-build-plan-verify.md
@@ -86,11 +86,6 @@ tools:
      - **Else** → `Fixable: true`.
    - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
-   - `Changed by a code step` section → list each test and its reason in `Notes`; its entry carries the engine's line diff since its baseline, and you read the added lines of that diff the way the `Updated tests` rule reads an update.
-     - **If** the added lines only add setup or expectations → No gap, because the owner answers the change once, at the end of the build.
-     - **Else** → an added line disables or loosens the test (an early `return`, a skip, a comment pair around assertions, `expect.assertions(0)`, a reassignment of the value under test):
-       - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test, **or** the test belongs to a task of an earlier group (the tests step cannot record a restore of it in this group) → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, so the owner decides.
-       - **Else** → raise a `test-loosened` gap: ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step to restore.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index d022b56a5..fd784ba37 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -184,7 +184,6 @@ Build Feature — Autonomous implementation
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
-   - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -693,7 +692,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    "{BKIT}" steps finish --workflow=build --step=build-plan-tests --file="{STATUS}" --attempt-of=build-plan-tests:next --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --agent=bkit-build-plan-tests --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md --number=7 --post --title="Plan Execute — tests" --message="chore({FID}): plan-tests group {GROUP} attempt <attempt>"
    ```
    **If** exit 15 → the diff changes a file no `TEST FIRST` line of the group names (`source`): invoke `@bkit-build-plan-tests` again with `"<problem> Undo your edits to each file in <source>: restore it to its committed content, or delete it when you created it. Write no source code."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   **If** exit 11 → the diff changes an earlier task's recorded test that no open task of the group names (`tests`): invoke `@bkit-build-plan-tests` again with `"<problem> Put each test in <tests> back as it was committed; change only the tests a TEST FIRST line of group {GROUP} names."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tests` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `WRITE_VERDICT`.
    **If** `WRITE_RESUMED` is not held for `GROUP` **and** `WRITE_VERDICT` = HANDOVER → the agent stopped at its turn cap. This is a handover, not a failed attempt: `WRITE_RESUMED` = `GROUP`, then re-run from step 3. Its brief leaves out the tests the log records `WROTE`.
 6. Record the reds, before any task code exists:
@@ -719,7 +718,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-tasks --file="{STATUS}" --attempt-of=build-plan-tasks:next --group={GROUP} --agent=bkit-build-plan-tasks --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md --number=7 --post --title="Plan Execute — code" --message="chore({FID}): plan-execute group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the code step edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-tasks` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — TASK {N}: test `{file}` `{name}` — {why} to '<reask.artifact>', then append DONE — TASK {N} again. Do not redo other tasks."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tasks` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `TASKS_VERDICT`.
 9. Read the group's open tasks:
    ```bash
@@ -899,7 +898,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
 5. Check that the attempt changed source files, not only logs and ledgers:
    ```bash
@@ -1009,7 +1008,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
-    **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
 12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
     ```bash
@@ -1229,13 +1228,12 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests a code step changed, then once about the planned tests that never failed before their code existed. **Skip if** `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` files hold both the line `Question: CHANGED_TESTS` and the line `Question: UNPROVEN`, because the owner already answered both this run → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
-   **If** exit >= 2 → **Failure Path**. Hold `changed` as `CHANGED_TESTS` and `unproven` as `UNPROVEN_TESTS`.
+   **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
-   - **If** `CHANGED_TESTS` is not empty **and** no decision file holds the line `Question: CHANGED_TESTS` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `CHANGED_TESTS` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
@@ -1270,7 +1268,6 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ### 🔒 Gate 15 — Summary
 
-- [ ] Changed planned tests asked once, or none left
 - [ ] Unproven planned tests asked once, or none left
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index e537e800a..01c04cabf 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -92,8 +92,8 @@ tools:
    - `FINAL` → run `pnpm bkit:deps:outdated`. Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the gaps of the tests it names, and give every other gap the `STANDARD` treatment.
    - All strategies: do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
-   - **If** a correct fix forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the gap's `DONE` line. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-   - **If** a correct fix must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the fix and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+   - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+   - **If** the engine refuses the fix → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - Apply a targeted fix by editing or creating source.
@@ -132,7 +132,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A planned test your code change forced you to edit is ``BLOCKED — Gap {N}: test `{file}` `{name}` — {why}``. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push, and do not expand scope.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index ca16ee433..5960eee8a 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -105,8 +105,8 @@ tools:
    - The task's `TEST FIRST` tests are already on disk: the tests step wrote them, and the engine recorded each one red before this step. Do not edit, rename, move or delete a planned test, and NEVER touch a `TEST EXCEPTION` field.
      - Other tests in the same file are yours to change, for example to fix a test your code breaks: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
      - **If** a planned test is wrong (it asserts what the task's `DONE WHEN` does not ask for, or fakes a value the real code cannot return) → append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` with Bash `echo >>`, and build the rest of the task.
-     - **If** a correct code change forces an edit to a planned test (for example new setup lines, with the assertions unchanged) → keep the edit, and finish the code first. Then append ``BLOCKED — TASK {N}: test `{file}` `{name}` — {why}`` (why the edit is needed) and the task's `DONE` line, because `tasks open` counts any `BLOCKED` line as closed. Formatting a planned test file (for example `prettier --write`) counts as an edit. Under a `BLOCKED` line the engine passes an edit that only adds lines to the test's own lines; an edit that removes or rewrites any of the test's lines is refused, whatever the line says. The owner answers the edit at the end of the build.
-     - **If** a correct code change must remove or rewrite lines of a planned test that a done task (`[x]` in the plan) owns → keep the `BLOCKED` line naming the test and why it no longer holds. The engine refuses the change and adds a task that takes the test over and rewrites it. When you are asked again, put that test back as the tests step left it: the `BLOCKED` line does not keep it.
+     - **If** a correct code change requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
+     - **If** the engine refuses the change → follow its `problem`: restore the recorded test and preserve the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
    - Build the task in this order:
      - Edit or create the source until the task's tests pass.
      - Refactor, keeping the tests green.
diff --git a/.opencode/agents/bkit-build-plan-verify.md b/.opencode/agents/bkit-build-plan-verify.md
index dfacb1a85..b4eaf80c4 100644
--- a/.opencode/agents/bkit-build-plan-verify.md
+++ b/.opencode/agents/bkit-build-plan-verify.md
@@ -87,11 +87,6 @@ tools:
      - **Else** → `Fixable: true`.
    - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
    - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
-   - `Changed by a code step` section → list each test and its reason in `Notes`; its entry carries the engine's line diff since its baseline, and you read the added lines of that diff the way the `Updated tests` rule reads an update.
-     - **If** the added lines only add setup or expectations → No gap, because the owner answers the change once, at the end of the build.
-     - **Else** → an added line disables or loosens the test (an early `return`, a skip, a comment pair around assertions, `expect.assertions(0)`, a reassignment of the value under test):
-       - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test, **or** the test belongs to a task of an earlier group (the tests step cannot record a restore of it in this group) → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, so the owner decides.
-       - **Else** → raise a `test-loosened` gap: ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step to restore.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 518b8df46..310a4cd74 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -188,7 +188,6 @@ $ARGUMENTS
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
-   - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
    `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
@@ -697,7 +696,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    "{BKIT}" steps finish --workflow=build --step=build-plan-tests --file="{STATUS}" --attempt-of=build-plan-tests:next --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --agent=bkit-build-plan-tests --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md --number=7 --post --title="Plan Execute — tests" --message="chore({FID}): plan-tests group {GROUP} attempt <attempt>"
    ```
    **If** exit 15 → the diff changes a file no `TEST FIRST` line of the group names (`source`): invoke `@bkit-build-plan-tests` again with `"<problem> Undo your edits to each file in <source>: restore it to its committed content, or delete it when you created it. Write no source code."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   **If** exit 11 → the diff changes an earlier task's recorded test that no open task of the group names (`tests`): invoke `@bkit-build-plan-tests` again with `"<problem> Put each test in <tests> back as it was committed; change only the tests a TEST FIRST line of group {GROUP} names."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tests` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `WRITE_VERDICT`.
    **If** `WRITE_RESUMED` is not held for `GROUP` **and** `WRITE_VERDICT` = HANDOVER → the agent stopped at its turn cap. This is a handover, not a failed attempt: `WRITE_RESUMED` = `GROUP`, then re-run from step 3. Its brief leaves out the tests the log records `WROTE`.
 6. Record the reds, before any task code exists:
@@ -723,7 +722,7 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-tasks --file="{STATUS}" --attempt-of=build-plan-tasks:next --group={GROUP} --agent=bkit-build-plan-tasks --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md --number=7 --post --title="Plan Execute — code" --message="chore({FID}): plan-execute group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the code step edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-tasks` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — TASK {N}: test `{file}` `{name}` — {why} to '<reask.artifact>', then append DONE — TASK {N} again. Do not redo other tasks."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-tasks` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `verdict` as `TASKS_VERDICT`.
 9. Read the group's open tasks:
    ```bash
@@ -903,7 +902,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
-   **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+   **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
    Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
 5. Check that the attempt changed source files, not only logs and ledgers:
    ```bash
@@ -1013,7 +1012,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
-    **If** exit 11 → the fix edited a planned test case the tests step recorded (`tests`; the engine logs an `agent-rework` friction row): invoke `@bkit-build-plan-gaps-remediate` again with ``"<problem> Put each test in <tests> back as the tests step left it; your other edits to those files stay. Or, when a correct code change forces the edit, keep it and append the line BLOCKED — Gap {N}: test `{file}` `{name}` — {why} to your log, then append DONE — Gap {N} again. Correct the Fixed count and verdict in your log to match."`` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
 12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
     ```bash
@@ -1233,13 +1232,12 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests a code step changed, then once about the planned tests that never failed before their code existed. **Skip if** `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` files hold both the line `Question: CHANGED_TESTS` and the line `Question: UNPROVEN`, because the owner already answered both this run → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
-   **If** exit >= 2 → **Failure Path**. Hold `changed` as `CHANGED_TESTS` and `unproven` as `UNPROVEN_TESTS`.
+   **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
-   - **If** `CHANGED_TESTS` is not empty **and** no decision file holds the line `Question: CHANGED_TESTS` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `CHANGED_TESTS` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
@@ -1274,7 +1272,6 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ### 🔒 Gate 15 — Summary
 
-- [ ] Changed planned tests asked once, or none left
 - [ ] Unproven planned tests asked once, or none left
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
diff --git a/docs/templates/bkit-plan.md b/docs/templates/bkit-plan.md
index 184d47823..569553b6f 100644
--- a/docs/templates/bkit-plan.md
+++ b/docs/templates/bkit-plan.md
@@ -345,7 +345,7 @@ Carry each required read and each doc update into the runbook task that needs it
 - [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
 - [ ] **No gate weakened:** no gate was weakened.
 - [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
-- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
+- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
 - [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
 - [ ] **Gate 2 — Verified:** every box above is checked.
 
diff --git a/docs/testing.md b/docs/testing.md
index 3ba3bb0fb..66fc10975 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -506,8 +506,8 @@ Each tier lists the rule to follow, then a **Not:** line naming the failure the
 - **Call the runner directly:** a task runner that caches results, or runs dependent packages' suites first, breaks the one-file contract. A monorepo routes the path to the package and config that own it. An integration file gets the same environment setup that the integration suite gets.
 - **Judged by the report, never the exit code:** a misspelled path, a syntax error and an import of unwritten code all exit non-zero, just like a real failure. A red counts when the named test ran and failed, or when its file failed to load: no case carries the planned name, and the report holds no case, or only non-passing cases whose name contains the file's stem (the tests step writes no source, so an import of unwritten code is the expected shape of a red); a green only when it ran and passed.
 - **Test name:** use the name as the runner reports it, or its last segment (`clamp > keeps a value inside the range` → `keeps a value inside the range`).
-- **The red test stays:** after the red, the test may gain tests or formatting. A weakened, removed or rewritten assertion fails the build's verify. A code step that must change a planned test (for example new setup lines a correct code change forces) keeps the edit and logs a `BLOCKED` line naming the test and why; `steps finish` lets it through only when the change adds lines and removes none (a removed or rewritten line is refused even under a `BLOCKED` line), verify reads the added lines of that change and raises `test-loosened` for one that disables or loosens the test (an early `return`, a skip, a reassignment), and the owner answers the change, shown as a diff, at the end of the build.
-- **A later task can take a test over:** when a later task changes what an earlier task's planned test asserts, its `TEST FIRST` names that same test, and the tests step rewrites it to fail until the later task's code exists. The red records the nearest earlier task with a recorded red as `from`; one that passes after the rewrite is `taken-over`, listed under `takenOver`, never a gap. When a code step finds the contradiction mid-build, its `steps finish` adds the takeover task itself, and the build records the task's test before the next verify, with no owner pause.
+- **The red test stays:** every recorded planned test is immutable during code and fix steps, including added setup and formatting. `steps finish` refuses any change with exit 11. Its problem names the recorded red and how to inspect it, and directs the agent to restore the test while preserving source changes. Verify retains `test-loosened` review for existing-test updates before their baseline was recorded and for tests outside the recorded lock.
+- **A later task can take a test over:** its `TEST FIRST` names the same test, and the tests step rewrites it before recording the new baseline. A refused code or fix step allocates the tests it changed together in one group, including an open owner's test. It reuses an eligible open later owner, packs new tasks within the configured caps, and refuses an infeasible allocation without writing. Its reason identifies the refused step, group, original owner and baseline blob. The build records these takeover tests before the next verify, with no owner pause.
 
 ## Design assertions are a dimension, not a lane
 
@@ -890,7 +890,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | Integration | Fresh plan reads, saved-run isolation and frozen allowances, cross-run soak attempts/grants, specialized completion producers, numeric gates preserving validation and command journaling, invalid inputs and refused commits without false completion. |
 | `.bkit/core/engine/render/hosts.test.ts` | Unit | Progress narration and explicit gate numbers survive Claude, Codex, Antigravity, Cursor and OpenCode rendering; sole completion output remains observable. |
 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | Integration | Real consumer gate wrapping, wait budgets and exit mapping, lock lifetime, CI and light-run bypass, inherited workers and nested wrappers; a file blocking the queue folder (exit 4 naming it); `bkit tests jump` moving a real waiting run to the front, and refusing a name no waiting run carries or two waiting runs share; a real lock wait through `bkit tests run` exiting 81 with the holder read from the status file. |
-| `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | Integration | The planned-test lock through the real `bkit` CLI in a temp git repo: a cross-group change logged `BLOCKED` passes its own step and every later one, and `tests green` lists it as `changed`. |
+| `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | Integration | The planned-test lock through the real `bkit` CLI in a temporary git repository: all recorded code-step edits are refused, open and done owners receive takeovers together, and refusals name the recorded red. |
 | `.bkit/core/engine/commands/workflow/tests-jump.test.ts` | Unit | `bkit tests jump` through the template's copy of the script: it reads the queue and jumps, no match and several matches report in the `EXIT.NO` style (several ask for `--checkout`), and a marker the script cannot write exits 3 with the script's reason. |
 | `.bkit/core/engine/audits/repo/vitest-child-deadline.test.ts` | Unit | Remaining-time `timeout` given to `spawnSync`, `execSync` and `execFileSync` when the caller passes none; an explicit `timeout` is kept. |
 | `.bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts` | Integration | A test that waits on a never-exiting child fails inside its Vitest limit in a real worker. |
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 1f0cd86b3..0064e0986 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,10 +1,10 @@
 {
   "prompts": {
-    "ceiling": 77649,
+    "ceiling": 77181,
     "reason": "initial baseline for #1028"
   },
   "workflows": {
-    "ceiling": 57160,
+    "ceiling": 56731,
     "reason": "initial baseline for #1028"
   }
 }
