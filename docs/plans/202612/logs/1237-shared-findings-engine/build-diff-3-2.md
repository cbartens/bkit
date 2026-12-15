diff --git a/.agents/plugins/bkit/agents/bkit-build-challenge-1.md b/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
index 2defebc2b..7d6b7257b 100644
--- a/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
+++ b/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
@@ -76,6 +76,7 @@ tools:
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -112,7 +113,7 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
index a02a89337..23f59d84c 100644
--- a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
+++ b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
@@ -80,6 +80,7 @@ tools:
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -117,7 +118,7 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 7ac820da8..29315a0a8 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -62,7 +62,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -205,11 +205,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
      - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now — step 1: {reason}` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
      - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
-     - Title each item with its task number, if any, then its `Location` in brackets.
+     - Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}]`.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -256,7 +258,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
      - **If** the owner says stop, **or** answers `Stop` → step 7.
-     - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
+     - **If** the loop question or `UNSETTLED` is answered `Try again`, **or** `CHECK_HARM` is answered `Run check` or `Skip check` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
        - Record the wait with the `owner-pause` block above.
@@ -1043,10 +1045,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Route:
    - **If** exit 0 → hold `size` as `CHALLENGE_SIZE` → sub-step 3.
    - **Else** → **Failure Path**.
-3. Write the run's diff to the file the agent reads
+3. Write the diff the agents read. **If** `CHALLENGE_ROUND` = 1 → write the run's diff:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=build-challenge >/dev/null || exit 2
    ```
+   **Else** → write round 2's scoped diff and open findings (falls back to whole-run diff if base is unresolved):
+   ```bash
+   cd "{WORKTREE_PATH}" && "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --reset-log >/dev/null || exit 2
+   ```
    Launch these subagents in parallel using `invoke_subagent` / `swarm` route (per **Subagent spawns**): **If** `CHALLENGE_SIZE` = small → launch `@bkit-build-challenge-2` only.
    - **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-challenge-1.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
      Context: You are a subagent in the Build phase running in parallel with another agent. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -1056,7 +1062,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      Context: You are a subagent in the Build phase running in parallel with another agent. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. Hold `attempt` as `CHALLENGE_ATTEMPT`. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
@@ -1073,6 +1079,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → **Failure Path**.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
+   - **If** `MERGE_ROUTE` = `validate`:
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
+     - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`. Check each `needsValidation` finding highest-severity-first up to budget with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree files; held lock, timeout or refusal → `unsettled`).
+     - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+     - Record each check, then loop back to sub-step 5:
+       ```bash
+       "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}"
+       ```
    - **If** `MERGE_ROUTE` = `none` → Step 12.
    - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
@@ -1214,14 +1228,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → check unsettled findings below.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
-   - **Else** → sub-step 2.
+   - **Else** → check unsettled `HIGH`/`CRITICAL` challenge findings:
+     ```bash
+     "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
+     ```
+     **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` decision file or one settled after the latest `build-challenge` `step-done` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause** (`From: summary`, no `Accept (assumed)`).
+     - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index a97680256..1a7a3db8d 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -63,7 +63,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -206,11 +206,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
      - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now — step 1: {reason}` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
      - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
-     - Title each item with its task number, if any, then its `Location` in brackets.
+     - Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}]`.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -257,7 +259,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
      - **If** the owner says stop, **or** answers `Stop` → step 7.
-     - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
+     - **If** the loop question or `UNSETTLED` is answered `Try again`, **or** `CHECK_HARM` is answered `Run check` or `Skip check` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
        - Record the wait with the `owner-pause` block above.
@@ -1044,10 +1046,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Route:
    - **If** exit 0 → hold `size` as `CHALLENGE_SIZE` → sub-step 3.
    - **Else** → **Failure Path**.
-3. Write the run's diff to the file the agent reads
+3. Write the diff the agents read. **If** `CHALLENGE_ROUND` = 1 → write the run's diff:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=build-challenge >/dev/null || exit 2
    ```
+   **Else** → write round 2's scoped diff and open findings (falls back to whole-run diff if base is unresolved):
+   ```bash
+   cd "{WORKTREE_PATH}" && "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --reset-log >/dev/null || exit 2
+   ```
    Launch these subagents in parallel using `spawn_agent` tool (`fork_turns: "none"`): **If** `CHALLENGE_SIZE` = small → launch `@bkit-build-challenge-2` only.
    - **Subagent:** Invoke `@bkit-build-challenge-1` using `spawn_agent` tool (`fork_turns: "none"`):
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -1057,7 +1063,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. Hold `attempt` as `CHALLENGE_ATTEMPT`. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
@@ -1074,6 +1080,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → **Failure Path**.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
+   - **If** `MERGE_ROUTE` = `validate`:
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
+     - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`. Check each `needsValidation` finding highest-severity-first up to budget with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree files; held lock, timeout or refusal → `unsettled`).
+     - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+     - Record each check, then loop back to sub-step 5:
+       ```bash
+       "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}"
+       ```
    - **If** `MERGE_ROUTE` = `none` → Step 12.
    - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
@@ -1215,14 +1229,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → check unsettled findings below.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
-   - **Else** → sub-step 2.
+   - **Else** → check unsettled `HIGH`/`CRITICAL` challenge findings:
+     ```bash
+     "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
+     ```
+     **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` decision file or one settled after the latest `build-challenge` `step-done` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause** (`From: summary`, no `Accept (assumed)`).
+     - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
diff --git a/.bkit/cli.md b/.bkit/cli.md
index f8e4ecf6d..c812cc0e8 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -441,3 +441,14 @@ Set up and remove the per-feature worktrees under .worktrees/.
 | `remove` | workflow | **`--fid`** `--branch` | Remove a workflow-owned worktree when its work is safely on dev; conditionally delete its local and remote branch at their proved landed tips. |
 
 <!-- cli:end -->
+
+## Review & Challenge Notes
+
+### `review`
+
+- `bkit review open` derives active-run finding statuses on read, returns open findings with `id`, `location`, `status`, `statusBasis` (`check`, `red-test`, or `owner`), `checks`, and `unsettledHigh` (with plan task numbers and full check history for build Step 15), and with `--artifact` writes round 2's scoped diff plus open findings and stale-evidence widened file diffs (falling back to the whole-run diff when round 1's base commit is unresolved).
+- `bkit review check` validates `id` and `key` against the active run's snapshot, requires `why` and evidence on `rejected`, scrubs `why` and `evidence.run` (capped at 500 characters), replays identical retries (`replayed: true`), refuses conflicting results or a spent check budget, and appends an engine-only `finding-check` row to `status.jsonl`.
+
+### `challenge`
+
+- `bkit challenge merge` assigns stable finding ids before accept filtering, omits `rejected` findings, matches accepted items by finding `key` (falling back to location for legacy pauses), routes `validate` (writing nothing) when any `needs-validation` finding lacks a check this round, and prints `needsValidation`, `rejected`, `cameBack`, `new`, `matchedByText`, `matchedBySeverity`, `unknownPrior`, `unmarkedConfidence`, `overBudget`, and `widened` alongside `fixTaskIds` and `overflowIds`.
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index dc6b30d80..4c9eec54f 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -441,3 +441,14 @@ Set up and remove the per-feature worktrees under .worktrees/.
 | `remove` | workflow | **`--fid`** `--branch` | Remove a workflow-owned worktree when its work is safely on dev; conditionally delete its local and remote branch at their proved landed tips. |
 
 <!-- cli:end -->
+
+## Review & Challenge Notes
+
+### `review`
+
+- `bkit review open` derives active-run finding statuses on read, returns open findings with `id`, `location`, `status`, `statusBasis` (`check`, `red-test`, or `owner`), `checks`, and `unsettledHigh` (with plan task numbers and full check history for build Step 15), and with `--artifact` writes round 2's scoped diff plus open findings and stale-evidence widened file diffs (falling back to the whole-run diff when round 1's base commit is unresolved).
+- `bkit review check` validates `id` and `key` against the active run's snapshot, requires `why` and evidence on `rejected`, scrubs `why` and `evidence.run` (capped at 500 characters), replays identical retries (`replayed: true`), refuses conflicting results or a spent check budget, and appends an engine-only `finding-check` row to `status.jsonl`.
+
+### `challenge`
+
+- `bkit challenge merge` assigns stable finding ids before accept filtering, omits `rejected` findings, matches accepted items by finding `key` (falling back to location for legacy pauses), routes `validate` (writing nothing) when any `needs-validation` finding lacks a check this round, and prints `needsValidation`, `rejected`, `cameBack`, `new`, `matchedByText`, `matchedBySeverity`, `unknownPrior`, `unmarkedConfidence`, `overBudget`, and `widened` alongside `fixTaskIds` and `overflowIds`.
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 1dccec2cc..84b1508d4 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -438,6 +438,16 @@ This is not a ledger but a row in a run's `status.jsonl` (`.bkit/workflows.md` 
 - **Same `key`, new `hash`** → a deliberate edit: act again, append another row.
 - **Helpers:** `actionKey`, `actionHash`, `alreadyDone`, `recordAction` in `.bkit/core/engine/ledgers/status.ts`. The row has no `workflow`; the fold, `runStatusRows`, `counters rows` and the status-holes audit all read by `type`, so they skip it.
 
+## `finding-check` rows and `challengeFindings` snapshots
+
+These records live in a run's `status.jsonl` rather than a ledger. `bkit review check` is the sole writer of `finding-check` rows (`status row` refuses `--type=finding-check`), and `steps finish --step=build-challenge` writes the `challengeFindings` snapshot array on its `step-done` row.
+
+<!-- prettier-ignore -->
+| Record | Fields | Notes |
+| --- | --- | --- |
+| `finding-check` | `type`, `workflow`, `step`, `round`, `attempt`, `id`, `key`, `result` (`confirmed\|rejected\|unsettled`), `basis` (`ran\|read`), `why`, `evidence` (`{run, files}`), `sha`, `at` | Active-run status is derived on read from the latest `workflow-started` row. Identical union-merged duplicates collapse before budget counting; `why` and `evidence.run` are secret-scrubbed and capped at 500 characters; `sha` records `HEAD` at check time for stale-evidence detection. |
+| `challengeFindings` | `id`, `key`, `severity`, `location`, `title`, `goal`, `confidence` (`proven\|likely\|possible`), `confidenceMarked`, optional `prior`, `match` (`cited\|key\|text\|new`) | Stores parsed findings without derived status. Legacy entries containing only `severity`, `location`, `title` and `goal` remain valid on read, with missing `confidence` treated as unmarked `likely`. |
+
 ## Versioning
 
 `schema: 3` = the row format, and `bkit.version` = the bkit that wrote it. `schema: 2` rows differ only in the `plan` block (§ Shared Blocks). They are read as stored and never rewritten.
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 31b3016ce..4d288e93c 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -370,8 +370,8 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 | `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
 | `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
 | `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; Standard / Pivot / Final escalation, Pivot and Final applied only to the gaps of the Context's `Repeat tests`. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. No strategy records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
-| `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.tasks` caps the workflow passes in Context — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
-| `bkit-build-challenge-2` | Same as `-1` — security lens; effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
+| `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.tasks` caps the workflow passes in Context (never a status) — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
+| `bkit-build-challenge-2` | Same as `-1` — security lens (`Goal` adds `unnamed-attacker`; `Evidence` names location only, never an exploit payload); effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
 
 > **Cross-phase reuse:** Build Steps 13-14 invoke `bkit-debug-failure-diagnose` / `bkit-debug-failure-remediate` (in-build test failures). See the Debug Phase entries.
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 74fd070fb..d14c2e7b8 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -996,11 +996,11 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
 | 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
-| 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, the `Goal` mark (`in`, `out`, or `unnamed-attacker` from the security reviewer), `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the in-goal `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), writes each out-of-goal finding (`out`, or `unnamed-attacker` below `HIGH`) as a deferral row with `reason` `out-of-goal` and never a task (the build summary lists them), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, an in-goal count that did not fall from round 1 to round 2 (`trend` `stuck` or `worse`, held as `CHALLENGE_TREND` with `CHALLENGE_IN_GOAL_COUNTS`; the Decision Pause asks about each task of `CHALLENGE_TASKS`), or more findings than one merge takes, which writes the round's `LOW` and `out-of-goal` deferral rows, then lists the in-goal locations as `CHALLENGE_OVERFLOW_LOCATIONS`) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
+| 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --artifact=tmp/bkit-diff-{FID}.md` writes the scoped diff since round 1, open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH`/`CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck`/`worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Gets `Strategy` and, when any test failed in an earlier round too, `Repeat tests` (`status route` `nextStrategy` / `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
 | 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Gets the diagnosis's `Strategy` in its Context (`status route --step=build-failure-diagnose` `strategy`). Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven and may pick a different strategy. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
-| 15 — Summary | `bkit workflows summary` | A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
+| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH`/`CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH`/`CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
 | 16 — Close Workflow & Create PR | — | `bkit:auto` re-read before close-workflow commit; open-PR probe; `bkit branches scan-diff --base=origin/dev --paths='(^\|/)(migrations\|migrate)/'` (case-insensitive, any depth — covers Supabase, Prisma, Drizzle, Rails) → `FORCE_BUILD`. `bkit prs open` (base pinned `dev`; the title is read from `{SESSION_DIR}/pr-title.txt` (`--title-file`), written with the file-write tool so it never passes through a shell command; body = the `bkit:issue` / `bkit:fid` marker + plan path; retries the create once; reads the base back → exit 6 when it is not `dev`, guarding repos whose default base is `main`); exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`. `FORCE_BUILD` → `bkit branches force-build --open-pr=<n>` after the PR opens: ` bkit [force build]` into the PR title (`gh pr edit`; exit 80 → `update_pull_request`, re-run `--title-set`), then an empty `chore({FID}): force build bkit [force build]` commit (auto-route suffix from `--label`) pushed — its `synchronize` event starts the run that reads the new title. Never amends; an `engine-action` row skips the commit on a re-run. Then CI-Dispatch Gate (`bkit runs dispatch`). After the push, the labels are re-read once more; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Set state `In Review`; phase label `Build` persists. Worktree persists for follow-up `/bkit-debug` or `/bkit-ship`. Final return displays `build-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
 
 **Failure Path includes handover:** when exhausted retry counts trigger it, it invokes `@bkit-debug-abort-handover` and posts the `Workflow Handover` comment. `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`.
@@ -1365,6 +1365,7 @@ To unwind a bad ship surface (the gate command, managed config, or a rewritten `
 2. **Hold `bkit upgrade` for `.bkit/core/workflows/bkit-ship.md`** until the regression is fixed upstream. The gate (`bkit runs gate`) and ship's waits ship inside the `@cbartens/bkit` package (`dist/`), not as files in your repo, so the version pin in step 1 is what rolls them back. Other bkit upgrades are independent.
 3. **Audit any `BKIT_SHIP_GATE_OVERRIDE` rows** written in the meantime in `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. Each `type:"ship-gate-override"` row is a sanctioned escape that turned a refusal into a merge. Treat every row as a PR whose capstone was not green at the merged head, and re-verify it against the pinned-good gate (`bkit runs gate --head=<sha>`). `[bkit-runs] override honoured for head …` is the matching `docs/observability.md` grep key.
 4. **No per-workflow pin or revert exists.** The package pin plus the selective `bkit upgrade` hold is the recovery path. Document any incident in `docs/failures.jsonl`.
+5. **Build-challenge findings rollback:** Pin the previous `@cbartens/bkit` version and revert `bkit-build.md` together so `challenge merge` never emits `validate` without its workflow handler; older versions ignore `finding-check` status rows and extra `challengeFindings` snapshot keys.
 
 Ship's docs sync, summaries, `SHIPPED` roadmap row and skill removals ride the PR as one `[skip ci]` commit on the feature branch before the merge. The other pre-merge pushes are opening a missing PR, the Path B merge push, a `bkit:generate` commit (Path A, and the regenerate round after a red CI run). Status rows (`status.jsonl`) go to the feature worktree's tree on every runtime (`BOOK_ROOT` = `{WORKTREE_PATH}`), and ship never checks out `dev`. See `.bkit/workflows.md` § `status.jsonl` — workflow state SoT. The post-merge tail is one `[skip ci]` close commit, built in a throwaway checkout of `origin/dev`, that carries the book:
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 818231576..1ff08526b 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -4012,3 +4012,140 @@ describe("verify ceiling record exemption", () => {
     expect(bullet).not.toContain("origin/dev");
   });
 });
+
+describe("build challenge shared findings workflow shape", () => {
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
+  it("bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2", () => {
+    expect(renders).toHaveLength(4 * 5);
+    for (const { label, body } of renders) {
+      const step11 = stepBody(body, /Step 11 — Build Challenge/);
+      expect(commandLines(step11, "challenge merge"), label).toHaveLength(1);
+      expect(commandLines(step11, "challenge gate"), label).toHaveLength(1);
+
+      const reviewOpen = commandLines(step11, "review open");
+      expect(reviewOpen.length, `${label}: Step 11 needs bkit review open`).toBeGreaterThanOrEqual(
+        1,
+      );
+      expect(reviewOpen[0], label).toContain("--step=build-challenge");
+      expect(reviewOpen[0], label).toContain("--artifact=");
+
+      const reviewCheck = commandLines(step11, "review check");
+      expect(
+        reviewCheck.length,
+        `${label}: Step 11 validate arm needs bkit review check`,
+      ).toBeGreaterThanOrEqual(1);
+      expect(reviewCheck[0], label).toContain("--step=build-challenge");
+
+      const validateAt = step11.search(/`MERGE_ROUTE`\s*=\s*`validate`/);
+      expect(validateAt, `${label}: Step 11 needs MERGE_ROUTE = validate arm`).toBeGreaterThan(-1);
+      const validateArm = step11.slice(validateAt);
+      expect(validateArm, label).toMatch(/sub-step 5/);
+      expect(validateArm, label).toContain("Failure Path");
+    }
+  });
+
+  const pauseItemBlock = (pause: string, question: string, label: string): string => {
+    const start = pause.search(new RegExp(`\`PAUSE_QUESTION\`\\s*=\\s*\`${question}\``));
+    expect(start, `${label}: Decision Pause needs ${question} items`).toBeGreaterThan(-1);
+    const tail = pause.slice(start);
+    const nextIdx = tail.search(/\n\s*-\s+\*\*If\*\*\s+`PAUSE_QUESTION`|\n\s*`\{COUNT_FLAGS\}`/);
+    return nextIdx > 0 ? tail.slice(0, nextIdx) : tail;
+  };
+
+  it("bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED", () => {
+    expect(renders).toHaveLength(4 * 5);
+    for (const { label, body } of renders) {
+      const summary = stepBody(body, /Step 15 — Summary/);
+      const firstSkip = summary.split("\n").find((line) => line.includes("**Skip if**"));
+      expect(firstSkip, label).toContain("`Question: UNPROVEN`");
+
+      const reviewOpen = commandLines(summary, "review open");
+      expect(reviewOpen.length, `${label}: Step 15 needs bkit review open`).toBeGreaterThanOrEqual(
+        1,
+      );
+      expect(reviewOpen[0], label).toContain("--step=build-challenge");
+      expect(reviewOpen[0], label).toContain("--file=");
+
+      expect(summary, label).toMatch(/`PAUSE_POINT`\s*=\s*`build\.challenge`/);
+      expect(summary, label).toMatch(
+        /`PAUSE_QUESTION`\s*=\s*`UNSETTLED`[^\n]*\*\*Decision Pause\*\*/,
+      );
+      expect(summary, label).toContain("`Question: UNSETTLED`");
+      expect(summary, label).toMatch(/build-challenge/);
+
+      const pause = section(body, /Decision Pause/);
+      const unsettledBlock = pauseItemBlock(pause, "UNSETTLED", label);
+      expect(unsettledBlock, label).toContain("Try again");
+      expect(unsettledBlock, label).toContain("Stop");
+      expect(unsettledBlock, label).toMatch(/no `Accept`|without `Accept`|hard blocker/i);
+      expect(unsettledBlock, label).toMatch(/Task \{N\} \{id\} \[\{loc(?:ation)?\}\]/);
+
+      const step4 = pause.slice(
+        pause.indexOf("\n4. Ask the owner"),
+        pause.indexOf("\n5. Apply each decision"),
+      );
+      expect(step4, label).toMatch(/`UNSETTLED`[^\n]*step 6|`Try again`[^\n]*step 6/);
+    }
+  });
+
+  it("bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items", () => {
+    expect(renders).toHaveLength(4 * 5);
+    for (const { label, body } of renders) {
+      const pause = section(body, /Decision Pause/);
+      const challengeBlock = pauseItemBlock(pause, "CHALLENGE", label);
+      expect(challengeBlock, label).toMatch(/`Task \{N\} \{id\} \[\{loc(?:ation)?\}\]`/);
+      expect(challengeBlock, label).toMatch(/`\{id\} \[\{loc(?:ation)?\}\]`/);
+    }
+  });
+
+  it("bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge", () => {
+    expect(renders).toHaveLength(4 * 5);
+    for (const { label, body } of renders) {
+      const step11 = stepBody(body, /Step 11 — Build Challenge/);
+      expect(step11, label).toMatch(
+        /`PAUSE_QUESTION`\s*=\s*`CHECK_HARM`[^\n]*\*\*Decision Pause\*\*/,
+      );
+      expect(step11, label).toMatch(/`PAUSE_POINT`\s*=\s*`build\.challenge`/);
+
+      const pause = section(body, /Decision Pause/);
+      const checkHarmBlock = pauseItemBlock(pause, "CHECK_HARM", label);
+      expect(checkHarmBlock, label).toContain("Run check");
+      expect(checkHarmBlock, label).toContain("Skip check");
+      expect(checkHarmBlock, label).toContain("Stop");
+
+      const step4 = pause.slice(
+        pause.indexOf("\n4. Ask the owner"),
+        pause.indexOf("\n5. Apply each decision"),
+      );
+      expect(step4, label).toMatch(/(?:`CHECK_HARM`|`Run check`[^\n]*`Skip check`)[^\n]*step 6/);
+      expect(step4, label).toMatch(/`Stop`[^\n]*step 7/);
+
+      const resume = bulletBlock(body, "Resume");
+      expect(resume, label).toMatch(
+        /`Question: UNSETTLED`[^\n]*`build\.challenge`|`UNSETTLED`[^\n]*`build\.challenge`/,
+      );
+      expect(resume, label).toMatch(
+        /`Question: UNPROVEN`[^\n]*`build\.verify`|`UNPROVEN`[^\n]*`build\.verify`/,
+      );
+      expect(resume, label).toContain("Step 11 sub-steps 2 and 5");
+    }
+  });
+});
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index cd42878ea..242dd7f98 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -58,7 +58,7 @@ description: "Build Feature — Autonomous implementation"
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -193,11 +193,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
      - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now — step 1: {reason}` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
      - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
-     - Title each item with its task number, if any, then its `Location` in brackets.
+     - Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}]`.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -244,7 +246,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
      - **If** the owner says stop, **or** answers `Stop` → step 7.
-     - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
+     - **If** the loop question or `UNSETTLED` is answered `Try again`, **or** `CHECK_HARM` is answered `Run check` or `Skip check` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
        - Record the wait with the `owner-pause` block above.
@@ -996,10 +998,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Route:
    - **If** exit 0 → hold `size` as `CHALLENGE_SIZE` → sub-step 3.
    - **Else** → **Failure Path**.
-3. Write the run's diff to the file the agent reads
+3. Write the diff the agents read. **If** `CHALLENGE_ROUND` = 1 → write the run's diff:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=build-challenge >/dev/null || exit 2
    ```
+   **Else** → write round 2's scoped diff and open findings (falls back to whole-run diff if base is unresolved):
+   ```bash
+   cd "{WORKTREE_PATH}" && "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --reset-log >/dev/null || exit 2
+   ```
    Launch these subagents in parallel using `Agent` tool: **If** `CHALLENGE_SIZE` = small → launch `@bkit-build-challenge-2` only.
    - **Subagent:** Invoke `@bkit-build-challenge-1` using `Agent` tool:
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -1009,7 +1015,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. Hold `attempt` as `CHALLENGE_ATTEMPT`. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
@@ -1026,6 +1032,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → **Failure Path**.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
+   - **If** `MERGE_ROUTE` = `validate`:
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
+     - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`. Check each `needsValidation` finding highest-severity-first up to budget with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree files; held lock, timeout or refusal → `unsettled`).
+     - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+     - Record each check, then loop back to sub-step 5:
+       ```bash
+       "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}"
+       ```
    - **If** `MERGE_ROUTE` = `none` → Step 12.
    - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
@@ -1167,14 +1181,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → check unsettled findings below.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
-   - **Else** → sub-step 2.
+   - **Else** → check unsettled `HIGH`/`CRITICAL` challenge findings:
+     ```bash
+     "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
+     ```
+     **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` decision file or one settled after the latest `build-challenge` `step-done` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause** (`From: summary`, no `Accept (assumed)`).
+     - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
diff --git a/.bkit/core/prompts/bkit-build-challenge-1.md b/.bkit/core/prompts/bkit-build-challenge-1.md
index 9a6976e00..13ca59071 100644
--- a/.bkit/core/prompts/bkit-build-challenge-1.md
+++ b/.bkit/core/prompts/bkit-build-challenge-1.md
@@ -78,6 +78,7 @@ autoCompactWindow: 300000
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -114,7 +115,7 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.bkit/core/prompts/bkit-build-challenge-2.md b/.bkit/core/prompts/bkit-build-challenge-2.md
index a8f2c05db..63ec164d0 100644
--- a/.bkit/core/prompts/bkit-build-challenge-2.md
+++ b/.bkit/core/prompts/bkit-build-challenge-2.md
@@ -82,6 +82,7 @@ autoCompactWindow: 300000
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -119,7 +120,7 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index c8a8bdeeb..a7668574e 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -58,7 +58,7 @@ description: "Build Feature — Autonomous implementation"
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -221,11 +221,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
      - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now — step 1: {reason}` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
      - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
-     - Title each item with its task number, if any, then its `Location` in brackets.
+     - Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}]`.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -272,7 +274,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
      - **If** the owner says stop, **or** answers `Stop` → step 7.
-     - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
+     - **If** the loop question or `UNSETTLED` is answered `Try again`, **or** `CHECK_HARM` is answered `Run check` or `Skip check` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
        - Record the wait with the `owner-pause` block above.
@@ -1082,10 +1084,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Route:
    - **If** exit 0 → hold `size` as `CHALLENGE_SIZE` → sub-step 3.
    - **Else** → **Failure Path**.
-3. Write the run's diff to the file the agent reads
+3. Write the diff the agents read. **If** `CHALLENGE_ROUND` = 1 → write the run's diff:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=build-challenge >/dev/null || exit 2
    ```
+   **Else** → write round 2's scoped diff and open findings (falls back to whole-run diff if base is unresolved):
+   ```bash
+   cd "{WORKTREE_PATH}" && "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --reset-log >/dev/null || exit 2
+   ```
    Launch these subagents in parallel using `Agent` tool: **If** `CHALLENGE_SIZE` = small → launch `@bkit-build-challenge-2` only.
    - **Subagent:** Invoke `@bkit-build-challenge-1` using `Agent` tool:
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -1095,7 +1101,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. Hold `attempt` as `CHALLENGE_ATTEMPT`. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
@@ -1112,6 +1118,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → **Failure Path**.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
+   - **If** `MERGE_ROUTE` = `validate`:
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
+     - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`. Check each `needsValidation` finding highest-severity-first up to budget with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree files; held lock, timeout or refusal → `unsettled`).
+     - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+     - Record each check, then loop back to sub-step 5:
+       ```bash
+       "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}"
+       ```
    - **If** `MERGE_ROUTE` = `none` → Step 12.
    - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
@@ -1253,14 +1267,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → check unsettled findings below.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
-   - **Else** → sub-step 2.
+   - **Else** → check unsettled `HIGH`/`CRITICAL` challenge findings:
+     ```bash
+     "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
+     ```
+     **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` decision file or one settled after the latest `build-challenge` `step-done` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause** (`From: summary`, no `Accept (assumed)`).
+     - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 31a5addd9..7e185d8cc 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1285,7 +1285,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:492`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:494`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:210`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -4021,6 +4021,15 @@ The title: the failure in one line, as an exploit scenario.
 `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
 ```
 
+### challenge-field-confidence
+
+- prompt: where-used
+- carriers: prompt `bkit-build-challenge-*`
+
+```text
+`confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
+```
+
 ### challenge-goal-accident
 
 - prompt: where-used
@@ -10843,11 +10852,13 @@ A group-gate failure is never an item: the loop question carries it.
 **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
 **If** either exit 1 **or** `TEST_ROUNDS` = `PAUSE_MAX` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause** — `build.tests.maxAttempts` is used up.
 **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
-Title each item with its task number, if any, then its `Location` in brackets.
+Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}]`.
 **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
 **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
 **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
 **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+**If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
+**If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
 Check a red gate against the base commit, before the file exists. **If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL → `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`; `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10; else `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log`:
 One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
 Offer only the file's options for each question; NEVER add one.
@@ -10872,7 +10883,7 @@ Route on `status resume`:
 On success → **Decision Pause** step 2's final hold, then step 3.
 **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
-**If** the loop question is answered `Try again` → step 6. The items then need no decision.
+**If** the loop question or `UNSETTLED` is answered `Try again`, **or** `CHECK_HARM` is answered `Run check` or `Skip check` → step 6. The items then need no decision.
 **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
 Record the wait with the `owner-pause` block above.
 **Wait:** End the turn and wait for the answers.
@@ -10985,7 +10996,7 @@ Record the reds, before any task code exists:
 **If** exit 11 → invoke `@bkit-build-plan-tasks` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
 **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
 **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
+Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → check unsettled findings below.
 Read the group's open tasks:
 **If** `TASKS_RESUMED` is not held for `GROUP` **and** either `TASKS_VERDICT` = HANDOVER **or** `TASKS_HANDOVER` = true → the agent stopped at its turn cap. This is a handover, not a failed attempt:
 `TASKS_RESUMED` = `GROUP`.
@@ -11039,12 +11050,19 @@ Set `CHALLENGE_ROUND` = `challengeRound`.
 **If** `challengeDone` = true → Step 12.
 Hold `value` as `CHALLENGE_MAX` → sub-step 2. Sub-step 5's `challenge merge --round` refuses a round over the limit with exit 2 → **Failure Path**.
 Size the change. A change under 300 lines and 10 files, not counting `docs/plans/**`, is small:
+Write the diff the agents read. **If** `CHALLENGE_ROUND` = 1 → write the run's diff:
+**Else** → write round 2's scoped diff and open findings (falls back to whole-run diff if base is unresolved):
 Merge the findings into the plan. `CRITICAL` / `HIGH` / `MEDIUM` findings become task blocks in new groups of at most `MAX_TASKS_PER_GROUP` tasks, and `LOW` findings become deferral rows.
 **If** `CHALLENGE_SIZE` = small → drop the `--report` for `build-challenge-1.md`:
 **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
 **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
 **If** exit 23 → hold the printed `problems` and add `Your last findings failed the plan check: {problems}. Give every finding a TEST FIRST within the plan caps.`
 Clear `CHALLENGE_REFORMAT`.
+**If** `MERGE_ROUTE` = `validate`:
+**If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
+Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`. Check each `needsValidation` finding highest-severity-first up to budget with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree files; held lock, timeout or refusal → `unsettled`).
+**If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+Record each check, then loop back to sub-step 5:
 **If** `MERGE_ROUTE` = `none` → Step 12.
 **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
 **If** `MERGE_ROUTE` = `fix`:
@@ -11063,6 +11081,8 @@ Exhausted test loop sent to the Decision Pause
 Finish, then re-run Step 12:
 Strategy read before invocation
 **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+**Else** → check unsettled `HIGH`/`CRITICAL` challenge findings:
+**If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` decision file or one settled after the latest `build-challenge` `step-done` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause** (`From: summary`, no `Accept (assumed)`).
 **Else** → sub-step 2.
 **If** `PUBLISH` = false → sub-step 5.
 **If** one is found → **Failure Path**.
@@ -11112,7 +11132,7 @@ Re-run from step 1.
 Go back to where this section was run from.
 **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
 Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-Set `PAUSE_POINT` = `build.{from}`.
+`PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
 **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
 Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
 Run step 6's `steps finish --step=build-decision` block, then its jump.
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index ce8b942f4..4f40d588f 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -438,6 +438,16 @@ This is not a ledger but a row in a run's `status.jsonl` (`.bkit/workflows.md` 
 - **Same `key`, new `hash`** → a deliberate edit: act again, append another row.
 - **Helpers:** `actionKey`, `actionHash`, `alreadyDone`, `recordAction` in `.bkit/core/engine/ledgers/status.ts`. The row has no `workflow`; the fold, `runStatusRows`, `counters rows` and the status-holes audit all read by `type`, so they skip it.
 
+## `finding-check` rows and `challengeFindings` snapshots
+
+These records live in a run's `status.jsonl` rather than a ledger. `bkit review check` is the sole writer of `finding-check` rows (`status row` refuses `--type=finding-check`), and `steps finish --step=build-challenge` writes the `challengeFindings` snapshot array on its `step-done` row.
+
+<!-- prettier-ignore -->
+| Record | Fields | Notes |
+| --- | --- | --- |
+| `finding-check` | `type`, `workflow`, `step`, `round`, `attempt`, `id`, `key`, `result` (`confirmed\|rejected\|unsettled`), `basis` (`ran\|read`), `why`, `evidence` (`{run, files}`), `sha`, `at` | Active-run status is derived on read from the latest `workflow-started` row. Identical union-merged duplicates collapse before budget counting; `why` and `evidence.run` are secret-scrubbed and capped at 500 characters; `sha` records `HEAD` at check time for stale-evidence detection. |
+| `challengeFindings` | `id`, `key`, `severity`, `location`, `title`, `goal`, `confidence` (`proven\|likely\|possible`), `confidenceMarked`, optional `prior`, `match` (`cited\|key\|text\|new`) | Stores parsed findings without derived status. Legacy entries containing only `severity`, `location`, `title` and `goal` remain valid on read, with missing `confidence` treated as unmarked `likely`. |
+
 ## Versioning
 
 `schema: 3` = the row format, and `bkit.version` = the bkit that wrote it. `schema: 2` rows differ only in the `plan` block (§ Shared Blocks). They are read as stored and never rewritten.
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index f5d1ccd78..c43070516 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -370,8 +370,8 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 | `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
 | `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
 | `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; Standard / Pivot / Final escalation, Pivot and Final applied only to the gaps of the Context's `Repeat tests`. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. No strategy records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
-| `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.tasks` caps the workflow passes in Context — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
-| `bkit-build-challenge-2` | Same as `-1` — security lens; effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
+| `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.tasks` caps the workflow passes in Context (never a status) — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
+| `bkit-build-challenge-2` | Same as `-1` — security lens (`Goal` adds `unnamed-attacker`; `Evidence` names location only, never an exploit payload); effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
 
 > **Cross-phase reuse:** Build Steps 13-14 invoke `bkit-debug-failure-diagnose` / `bkit-debug-failure-remediate` (in-build test failures). See the Debug Phase entries.
 
diff --git a/.bkit/version b/.bkit/version
index 9fb8786d6..8fdc94fa7 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,13 +12,13 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "71121b3d04f6f13ff82c9a02d3be18ba48165033b1d1601738e3b622bd462f98",
+    ".claude/commands/bkit-build.md": "b5410261e151028ee6bb32b62daae1d6215dca1f2478e6e585687ef979205f15",
     ".claude/commands/bkit-debug.md": "a4beb9a61c0e8ae7918dcf79a9f1e7b3b720bb712fac0c3ae837dc0df7455948",
     ".claude/commands/bkit-design.md": "c4de419175bf91b5d7d1528fbd5093301b4c63a69fd0c9b3556a490ca2fa954a",
     ".claude/commands/bkit-plan.md": "0812d5cbbd6fb9fa95dfda1d2f3f184fb128d88ba36d180da53e7dbb4192491a",
     ".claude/commands/bkit-ship.md": "28b58ada75ea6ade99934f3ba400efd2e7c89fd4058b673518135bfd58272167",
-    ".claude/agents/bkit-build-challenge-1.md": "800768ac13cb26be235ca5f9a932cd9072c879a929776ee171dd82b483cb7709",
-    ".claude/agents/bkit-build-challenge-2.md": "2512c68e28fed0c5f9dd7e623570c1b09800585a16490085ed1973634239eaa5",
+    ".claude/agents/bkit-build-challenge-1.md": "71bd75f88ab2cdce2bd7346f334e830b1a88da2e0785ee53c790abe3e3838229",
+    ".claude/agents/bkit-build-challenge-2.md": "cd46bbf6abecddc10da2915212b550f4f793cddea22176ead2cbdd62c5549943",
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "fa904207992738587ebf3512f3393d54ac69a101a9633e428f99debb56ccc435",
     ".claude/agents/bkit-build-plan-verify.md": "27901c0dd76b8597405e2a938463876ae8f59f47e568e64f113bbdb05d3e6c49",
@@ -44,13 +44,13 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "06dcb2f23fd19ced0c65604b3cd6f7721554320d65c6dd6358e123fae2e83e86",
+    ".cursor/commands/bkit-build.md": "a8757858db7b8f12ccf18535f066dfce2c9a302a43a43726ac8bcbfa7dfb720f",
     ".cursor/commands/bkit-debug.md": "1b490fe60a2e6583ca7ecf110740b3d5e1c3a09f3d1fd7470c063b2941791f0c",
     ".cursor/commands/bkit-design.md": "2ac0dac1e100859089b6b864d9ae3f8bab60fdfd33d355d6150f4906b39865ec",
     ".cursor/commands/bkit-plan.md": "8fd1abbca32f0b18c8789511b71c0ad032daa2582e9292ad1a9ff0311ce78f53",
     ".cursor/commands/bkit-ship.md": "6eaa80eb74d29e4b09bfd54b27e20d6429603406a842e6f48816e16102a03064",
-    ".cursor/agents/bkit-build-challenge-1.md": "22af18e2aa9b5134c3cf12d8bd5d4ba978b12db311da2ed65d660592b302b2de",
-    ".cursor/agents/bkit-build-challenge-2.md": "c84e4c1059f99b9a4475e4c4c61ac69ce50ee0f4f93aa8075a4cf694f2420c1a",
+    ".cursor/agents/bkit-build-challenge-1.md": "75f0a20ce8bcdd8e35506207dd8e02a81bd526b1b48318d8558480c646eef6f5",
+    ".cursor/agents/bkit-build-challenge-2.md": "df96bf839e426120cec4eb320f4bbff245ffc267548f4a02fc1ed89e12096299",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "2dd9a4684e85999a040df0cf81be0c08d2d33c848f11b7308680fe898462cd10",
     ".cursor/agents/bkit-build-plan-verify.md": "19dc74f9172d1d7add07d6bd2b5aa7a251f2a246466d6dc0afd4a5a373fddecf",
@@ -75,8 +75,8 @@
     ".cursor/agents/bkit-ship-update-docs.md": "6cfce69fb5c31ed5a759540d19a2a969d091bcb666b7c56ab7196741e7aba734",
     ".cursor/agents/bkit-utility-compress-markdown.md": "003fb3ed3b5bcbdb6dc3b9564411434cad009db312d76cc15dcc8890720fc8b0",
     ".cursor/agents/bkit-utility-update-documentation.md": "331877b1350d46ae28b23b29f7fa2df9bc110d176e56271d55287bbd606c510b",
-    ".opencode/agents/bkit-build-challenge-1.md": "b4e0469459e83cfba254d05912c946e661b00a29528fb20968b06ec6a8a815ce",
-    ".opencode/agents/bkit-build-challenge-2.md": "efb311c27af98553d83b6d8472018f2ee1f9479ebd2245b9395d88f18ece0d70",
+    ".opencode/agents/bkit-build-challenge-1.md": "69a1b464f4914a70ce04866a09fd5185b478362eab3e076a926cf6709f04573e",
+    ".opencode/agents/bkit-build-challenge-2.md": "575685cb9135dca79798c93de175831edc9057342339fbf271092f3b2292dc71",
     ".opencode/agents/bkit-build-install-skills.md": "0708da65441cd8554bf20b19bdcdb7dd81efd95346ec9a8721b52a33d4b2378a",
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "45cd5a59ca3b272a7c2c54c2ebf3fead4ea8a5365ffa50bb8978b64c7b1a82b7",
     ".opencode/agents/bkit-build-plan-verify.md": "dd5c269059c37ac55d6094fa7fc8249c26542b4ecfa80b50814d0fcb8042c375",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "87cc52a4f50ad046dd7680cc727c3dda6d854065ebc4fd969faa30af7ed51a46",
+    ".opencode/commands/bkit-build.md": "c00ae51b253b9e09d16fa26d5438275d8c3302495aa05d7e86e95dab7e38c89c",
     ".opencode/commands/bkit-debug.md": "f7e2bc4afff68db80d5b17ee58a9ed36a3a8465de52e76461e5b6f57045405b2",
     ".opencode/commands/bkit-design.md": "e4410c449804165eecb0624ad57b51ffd3377df91d7f90b2d37d9060f866cc3b",
     ".opencode/commands/bkit-plan.md": "7dc117fb50fe3f28a88252c3d86aeb0a86d89797a094c74e54752d7db03b02e1",
@@ -114,8 +114,8 @@
     ".cursor/agents/bkit-build-plan-current.md": "07084679e94dabb3a141711356c7fd684a913f0b5c40966d5a8b834b29a0e6a3",
     ".opencode/agents/bkit-build-plan-current.md": "d5ceff3e24e270b9175111edfd0aae58ba3a0a9b4754100a2595d54ed0aaf51f",
     "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
-    ".codex/agents/bkit-build-challenge-1.toml": "f2ed38b2b25673af85382f8c945a04c642b80ebb55f7e62c5e793c947ac74fcd",
-    ".codex/agents/bkit-build-challenge-2.toml": "a5b364d194c70d0eb75ab070bd9ead935a87f45e58969bd5513bb3cfd064a4ee",
+    ".codex/agents/bkit-build-challenge-1.toml": "8695b613ace04c393f1dd73274c18e2b1d1c41a70262b166e721805d271d50ab",
+    ".codex/agents/bkit-build-challenge-2.toml": "edea0206a469d448cfa9bdf35ff673f81419c7789b6edf88f3968aeac96bc48f",
     ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
     ".codex/agents/bkit-build-plan-current.toml": "c85145d717ee2a5f39d472714a4807179563bac4d44c28f9cea268b556753724",
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "630c3e354d0371e33d4aefc2dd031905f2fa184cc5f44b66cde3f900070772c3",
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "4634b5dcf0e52589f06e814bb3f7436485f22a1140e725d71c3753c64f1381a1",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
-    ".bkit/jsonl.md": "38091f78746f00ec8e340992853238c894cdde2c27c96cc2b7222f0f5a21f80b",
+    ".bkit/jsonl.md": "487d8a23c691a58832bd2b6f42ce8890ccb24c69a4d0e445d2a1d424f079675a",
     ".bkit/providers.md": "fd001b78edfdb5c5bd3bfdb8e27f3737f055e8e63e16f4701e75f7fdff582e12",
-    ".bkit/prompts.md": "e477c8f77aa9769394abbfa763bb6a4c58051bf406a17c4fb373b59d7aa5ed00",
+    ".bkit/prompts.md": "1897c653ba08218c01c4a22491df10f99198fa28c3467024174da2ef2493dbba",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "b7b1c0931903596b7c0ce70585be72d85f8c6274097e34efe7fe486e7451347d",
+    ".bkit/workflows.md": "18c7937ea181fb11899415bcba3801c1d7adca90aeb0564dff4557c91321f372",
     ".bkit/README.md": "8c07b62f9bab1bf0e28e21ddb52f6930bfd212ffa396f6b9a3d77b7d7cbf585b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "ad3e92e8c47c3056b29f1029a4dd00b4955316212ccc4579a82d502add0b549e",
+    ".bkit/cli.md": "d56590bc0aae4a50ab2f2bbe98368332d5a65dca2f70ff8d85b198b60c96e068",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 6981f6412..075d7576e 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -996,11 +996,11 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
 | 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
-| 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, the `Goal` mark (`in`, `out`, or `unnamed-attacker` from the security reviewer), `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the in-goal `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), writes each out-of-goal finding (`out`, or `unnamed-attacker` below `HIGH`) as a deferral row with `reason` `out-of-goal` and never a task (the build summary lists them), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, an in-goal count that did not fall from round 1 to round 2 (`trend` `stuck` or `worse`, held as `CHALLENGE_TREND` with `CHALLENGE_IN_GOAL_COUNTS`; the Decision Pause asks about each task of `CHALLENGE_TASKS`), or more findings than one merge takes, which writes the round's `LOW` and `out-of-goal` deferral rows, then lists the in-goal locations as `CHALLENGE_OVERFLOW_LOCATIONS`) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
+| 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --artifact=tmp/bkit-diff-{FID}.md` writes the scoped diff since round 1, open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH`/`CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck`/`worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Gets `Strategy` and, when any test failed in an earlier round too, `Repeat tests` (`status route` `nextStrategy` / `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
 | 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Gets the diagnosis's `Strategy` in its Context (`status route --step=build-failure-diagnose` `strategy`). Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven and may pick a different strategy. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
-| 15 — Summary | `bkit workflows summary` | A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
+| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH`/`CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH`/`CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
 | 16 — Close Workflow & Create PR | — | `bkit:auto` re-read before close-workflow commit; open-PR probe; `bkit branches scan-diff --base=origin/dev --paths='(^\|/)(migrations\|migrate)/'` (case-insensitive, any depth — covers Supabase, Prisma, Drizzle, Rails) → `FORCE_BUILD`. `bkit prs open` (base pinned `dev`; the title is read from `{SESSION_DIR}/pr-title.txt` (`--title-file`), written with the file-write tool so it never passes through a shell command; body = the `bkit:issue` / `bkit:fid` marker + plan path; retries the create once; reads the base back → exit 6 when it is not `dev`, guarding repos whose default base is `main`); exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`. `FORCE_BUILD` → `bkit branches force-build --open-pr=<n>` after the PR opens: ` bkit [force build]` into the PR title (`gh pr edit`; exit 80 → `update_pull_request`, re-run `--title-set`), then an empty `chore({FID}): force build bkit [force build]` commit (auto-route suffix from `--label`) pushed — its `synchronize` event starts the run that reads the new title. Never amends; an `engine-action` row skips the commit on a re-run. Then CI-Dispatch Gate (`bkit runs dispatch`). After the push, the labels are re-read once more; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Set state `In Review`; phase label `Build` persists. Worktree persists for follow-up `/bkit-debug` or `/bkit-ship`. Final return displays `build-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
 
 **Failure Path includes handover:** when exhausted retry counts trigger it, it invokes `@bkit-debug-abort-handover` and posts the `Workflow Handover` comment. `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`.
@@ -1365,6 +1365,7 @@ To unwind a bad ship surface (the gate command, managed config, or a rewritten `
 2. **Hold `bkit upgrade` for `.bkit/core/workflows/bkit-ship.md`** until the regression is fixed upstream. The gate (`bkit runs gate`) and ship's waits ship inside the `@cbartens/bkit` package (`dist/`), not as files in your repo, so the version pin in step 1 is what rolls them back. Other bkit upgrades are independent.
 3. **Audit any `BKIT_SHIP_GATE_OVERRIDE` rows** written in the meantime in `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. Each `type:"ship-gate-override"` row is a sanctioned escape that turned a refusal into a merge. Treat every row as a PR whose capstone was not green at the merged head, and re-verify it against the pinned-good gate (`bkit runs gate --head=<sha>`). `[bkit-runs] override honoured for head …` is the matching `docs/observability.md` grep key.
 4. **No per-workflow pin or revert exists.** The package pin plus the selective `bkit upgrade` hold is the recovery path. Document any incident in `docs/failures.jsonl`.
+5. **Build-challenge findings rollback:** Pin the previous `@cbartens/bkit` version and revert `bkit-build.md` together so `challenge merge` never emits `validate` without its workflow handler; older versions ignore `finding-check` status rows and extra `challengeFindings` snapshot keys.
 
 Ship's docs sync, summaries, `SHIPPED` roadmap row and skill removals ride the PR as one `[skip ci]` commit on the feature branch before the merge. The other pre-merge pushes are opening a missing PR, the Path B merge push, a `bkit:generate` commit (Path A, and the regenerate round after a red CI run). Status rows (`status.jsonl`) go to the feature worktree's tree on every runtime (`BOOK_ROOT` = `{WORKTREE_PATH}`), and ship never checks out `dev`. See `.bkit/workflows.md` § `status.jsonl` — workflow state SoT. The post-merge tail is one `[skip ci]` close commit, built in a throwaway checkout of `origin/dev`, that carries the book:
 
diff --git a/.claude/agents/bkit-build-challenge-1.md b/.claude/agents/bkit-build-challenge-1.md
index 5a3d0e45b..828b341a5 100644
--- a/.claude/agents/bkit-build-challenge-1.md
+++ b/.claude/agents/bkit-build-challenge-1.md
@@ -79,6 +79,7 @@ autoCompactWindow: 300000
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -115,7 +116,7 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.claude/agents/bkit-build-challenge-2.md b/.claude/agents/bkit-build-challenge-2.md
index 1efda8a31..61ffd8af5 100644
--- a/.claude/agents/bkit-build-challenge-2.md
+++ b/.claude/agents/bkit-build-challenge-2.md
@@ -83,6 +83,7 @@ autoCompactWindow: 300000
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -120,7 +121,7 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 6556c2636..dd940a65c 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -59,7 +59,7 @@ description: "Build Feature — Autonomous implementation"
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -202,11 +202,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
      - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now — step 1: {reason}` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
      - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
-     - Title each item with its task number, if any, then its `Location` in brackets.
+     - Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}]`.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -253,7 +255,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
      - **If** the owner says stop, **or** answers `Stop` → step 7.
-     - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
+     - **If** the loop question or `UNSETTLED` is answered `Try again`, **or** `CHECK_HARM` is answered `Run check` or `Skip check` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
        - Record the wait with the `owner-pause` block above.
@@ -1040,10 +1042,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Route:
    - **If** exit 0 → hold `size` as `CHALLENGE_SIZE` → sub-step 3.
    - **Else** → **Failure Path**.
-3. Write the run's diff to the file the agent reads
+3. Write the diff the agents read. **If** `CHALLENGE_ROUND` = 1 → write the run's diff:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=build-challenge >/dev/null || exit 2
    ```
+   **Else** → write round 2's scoped diff and open findings (falls back to whole-run diff if base is unresolved):
+   ```bash
+   cd "{WORKTREE_PATH}" && "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --reset-log >/dev/null || exit 2
+   ```
    Launch these subagents in parallel using `Agent` tool: **If** `CHALLENGE_SIZE` = small → launch `@bkit-build-challenge-2` only.
    - **Subagent:** Invoke `@bkit-build-challenge-1` using `Agent` tool:
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -1053,7 +1059,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. Hold `attempt` as `CHALLENGE_ATTEMPT`. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
@@ -1070,6 +1076,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → **Failure Path**.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
+   - **If** `MERGE_ROUTE` = `validate`:
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
+     - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`. Check each `needsValidation` finding highest-severity-first up to budget with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree files; held lock, timeout or refusal → `unsettled`).
+     - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+     - Record each check, then loop back to sub-step 5:
+       ```bash
+       "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}"
+       ```
    - **If** `MERGE_ROUTE` = `none` → Step 12.
    - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
@@ -1211,14 +1225,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → check unsettled findings below.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
-   - **Else** → sub-step 2.
+   - **Else** → check unsettled `HIGH`/`CRITICAL` challenge findings:
+     ```bash
+     "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
+     ```
+     **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` decision file or one settled after the latest `build-challenge` `step-done` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause** (`From: summary`, no `Accept (assumed)`).
+     - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
diff --git a/.codex/agents/bkit-build-challenge-1.toml b/.codex/agents/bkit-build-challenge-1.toml
index a7e18a14e..f9e0626be 100644
--- a/.codex/agents/bkit-build-challenge-1.toml
+++ b/.codex/agents/bkit-build-challenge-1.toml
@@ -66,6 +66,7 @@ developer_instructions = """
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -102,7 +103,7 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.codex/agents/bkit-build-challenge-2.toml b/.codex/agents/bkit-build-challenge-2.toml
index 261dd3801..7f371a0e0 100644
--- a/.codex/agents/bkit-build-challenge-2.toml
+++ b/.codex/agents/bkit-build-challenge-2.toml
@@ -70,6 +70,7 @@ developer_instructions = """
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -107,7 +108,7 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.cursor/agents/bkit-build-challenge-1.md b/.cursor/agents/bkit-build-challenge-1.md
index 3b06bf777..0a9eca2d9 100644
--- a/.cursor/agents/bkit-build-challenge-1.md
+++ b/.cursor/agents/bkit-build-challenge-1.md
@@ -76,6 +76,7 @@ tools:
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -112,7 +113,7 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.cursor/agents/bkit-build-challenge-2.md b/.cursor/agents/bkit-build-challenge-2.md
index d0360804d..d56e43f25 100644
--- a/.cursor/agents/bkit-build-challenge-2.md
+++ b/.cursor/agents/bkit-build-challenge-2.md
@@ -80,6 +80,7 @@ tools:
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -117,7 +118,7 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 35e95c831..153a9759d 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -58,7 +58,7 @@ Build Feature — Autonomous implementation
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -201,11 +201,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
      - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now — step 1: {reason}` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
      - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
-     - Title each item with its task number, if any, then its `Location` in brackets.
+     - Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}]`.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -252,7 +254,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
      - **If** the owner says stop, **or** answers `Stop` → step 7.
-     - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
+     - **If** the loop question or `UNSETTLED` is answered `Try again`, **or** `CHECK_HARM` is answered `Run check` or `Skip check` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
        - Record the wait with the `owner-pause` block above.
@@ -1039,10 +1041,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Route:
    - **If** exit 0 → hold `size` as `CHALLENGE_SIZE` → sub-step 3.
    - **Else** → **Failure Path**.
-3. Write the run's diff to the file the agent reads
+3. Write the diff the agents read. **If** `CHALLENGE_ROUND` = 1 → write the run's diff:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=build-challenge >/dev/null || exit 2
    ```
+   **Else** → write round 2's scoped diff and open findings (falls back to whole-run diff if base is unresolved):
+   ```bash
+   cd "{WORKTREE_PATH}" && "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --reset-log >/dev/null || exit 2
+   ```
    Launch these subagents in parallel using `Task` tool: **If** `CHALLENGE_SIZE` = small → launch `@bkit-build-challenge-2` only.
    - **Subagent:** Invoke `/bkit-build-challenge-1` using `Task` tool:
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -1052,7 +1058,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. Hold `attempt` as `CHALLENGE_ATTEMPT`. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
@@ -1069,6 +1075,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → **Failure Path**.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
+   - **If** `MERGE_ROUTE` = `validate`:
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
+     - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`. Check each `needsValidation` finding highest-severity-first up to budget with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree files; held lock, timeout or refusal → `unsettled`).
+     - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+     - Record each check, then loop back to sub-step 5:
+       ```bash
+       "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}"
+       ```
    - **If** `MERGE_ROUTE` = `none` → Step 12.
    - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
@@ -1210,14 +1224,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → check unsettled findings below.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
-   - **Else** → sub-step 2.
+   - **Else** → check unsettled `HIGH`/`CRITICAL` challenge findings:
+     ```bash
+     "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
+     ```
+     **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` decision file or one settled after the latest `build-challenge` `step-done` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause** (`From: summary`, no `Accept (assumed)`).
+     - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
diff --git a/.opencode/agents/bkit-build-challenge-1.md b/.opencode/agents/bkit-build-challenge-1.md
index 3f5115ae6..043969479 100644
--- a/.opencode/agents/bkit-build-challenge-1.md
+++ b/.opencode/agents/bkit-build-challenge-1.md
@@ -77,6 +77,7 @@ tools:
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -113,7 +114,7 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.opencode/agents/bkit-build-challenge-2.md b/.opencode/agents/bkit-build-challenge-2.md
index 31ddc972d..156cd7781 100644
--- a/.opencode/agents/bkit-build-challenge-2.md
+++ b/.opencode/agents/bkit-build-challenge-2.md
@@ -81,6 +81,7 @@ tools:
      - `fixable` (`true|false`).
      - `location` (`file:line`).
      - `goal`: `in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`.
+     - `confidence` (`proven|likely|possible`: `proven` with evidence, `likely` from code read, `possible` when suspected), `evidence` (for security, location only, never an exploit payload), and on round 2 `prior` (returning finding id). Write no status.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
@@ -118,7 +119,7 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker} · **Confidence:** {proven|likely|possible} · **Evidence:** {evidence} · **Prior:** {prior id, round 2 only}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 60a57cce1..43e2c3c81 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -62,7 +62,7 @@ $ARGUMENTS
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -205,11 +205,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
      - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now — step 1: {reason}` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
      - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
-     - Title each item with its task number, if any, then its `Location` in brackets.
+     - Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}]`.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -256,7 +258,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
      - **If** the owner says stop, **or** answers `Stop` → step 7.
-     - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
+     - **If** the loop question or `UNSETTLED` is answered `Try again`, **or** `CHECK_HARM` is answered `Run check` or `Skip check` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
        - Record the wait with the `owner-pause` block above.
@@ -1043,10 +1045,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Route:
    - **If** exit 0 → hold `size` as `CHALLENGE_SIZE` → sub-step 3.
    - **Else** → **Failure Path**.
-3. Write the run's diff to the file the agent reads
+3. Write the diff the agents read. **If** `CHALLENGE_ROUND` = 1 → write the run's diff:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=build-challenge >/dev/null || exit 2
    ```
+   **Else** → write round 2's scoped diff and open findings (falls back to whole-run diff if base is unresolved):
+   ```bash
+   cd "{WORKTREE_PATH}" && "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --reset-log >/dev/null || exit 2
+   ```
    Launch these subagents in parallel using `subagent` tool: **If** `CHALLENGE_SIZE` = small → launch `@bkit-build-challenge-2` only.
    - **Subagent:** Invoke `/bkit-build-challenge-1` using `subagent` tool:
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -1056,7 +1062,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. Hold `attempt` as `CHALLENGE_ATTEMPT`. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
@@ -1073,6 +1079,14 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → **Failure Path**.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
+   - **If** `MERGE_ROUTE` = `validate`:
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
+     - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`. Check each `needsValidation` finding highest-severity-first up to budget with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree files; held lock, timeout or refusal → `unsettled`).
+     - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+     - Record each check, then loop back to sub-step 5:
+       ```bash
+       "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}"
+       ```
    - **If** `MERGE_ROUTE` = `none` → Step 12.
    - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
@@ -1214,14 +1228,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** all Step 12 tests PASS.
 
-1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → sub-step 2.
+1. Ask once about the planned tests that never failed before their code existed. **Skip if** a `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` file holds the line `Question: UNPROVEN` → check unsettled findings below.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
-   - **Else** → sub-step 2.
+   - **Else** → check unsettled `HIGH`/`CRITICAL` challenge findings:
+     ```bash
+     "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
+     ```
+     **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` decision file or one settled after the latest `build-challenge` `step-done` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause** (`From: summary`, no `Accept (assumed)`).
+     - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
diff --git a/docs/data-schema.md b/docs/data-schema.md
index ef0c5fe4e..a208c71de 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -45,6 +45,8 @@ flowchart LR
 | Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
 | Status invocation event `id`, `worktree`, `bookRoot`, `statusPath` | Strings | The engine generates an ID per invocation. | The event stores a worktree fingerprint and checkout-relative paths. Its ID names a private receipt. |
 | Status `test-run` `localEvidence` | Optional `{version: 1, id, manifest, sha256}` | `id` is generated per executed local gate. | Present on executed local `test-run` rows when capture succeeds (`1052-local-gate-evidence-bound-at-completion` in [decisions.jsonl](decisions.jsonl)); omitted on legacy rows and absent on CI rows. Queue-only lock waits write no `test-run` row. A later read checks shape, `id`, kind and size. |
+| Status `finding-check` `step`, `round`, `attempt`, `id`, `key`, `result`, `basis`, `why`, `evidence`, `sha` | Strings, numbers, `{run, files}` | One per active-run finding `id`/`key`; identical retries replay. | Engine-only row appended by `bkit review check` (`status row` refuses it). `why` and `evidence.run` are secret-scrubbed and capped at 500 characters; `evidence.files` stores normalized repo-relative paths; `sha` records `HEAD` at check time for stale-evidence detection. |
+| Status `step-done` `challengeFindings` | Array of `{id, key, severity, location, title, goal, confidence, confidenceMarked, prior?, match?}` | Per `build-challenge` step-done row | Extended snapshot written by `steps finish --step=build-challenge` (never stores derived status). Legacy entries carrying only `severity`, `location`, `title` and `goal` remain valid on read. |
 | `.bkit/version` | JSON object | One per checkout | Records the installed version and managed file hashes. The install configuration lives under `package.json` → `bkit`. |
 
 **Indices and access.** The CLI reads and folds ledger files. The writer holds a file lock for append, compact and union. Filesystem permissions and repository access control who can read a checkout. Each ledger kind has designated writers. [Ledger types, fields and writers](../.bkit/jsonl.md)
diff --git a/docs/deployments.md b/docs/deployments.md
index 5ff2f116d..5816517dc 100644
--- a/docs/deployments.md
+++ b/docs/deployments.md
@@ -349,6 +349,7 @@ To unwind a bad ship surface (the gate command, managed config, or a rewritten `
 2. **Hold `bkit upgrade` for `.bkit/core/workflows/bkit-ship.md`** until the regression is fixed upstream. The gate (`bkit runs gate`) and ship's waits ship inside the `@cbartens/bkit` package (`dist/`), not as files in your repo, so the version pin in step 1 is what rolls them back. Other bkit upgrades are independent.
 3. **Audit any `BKIT_SHIP_GATE_OVERRIDE` rows** written in the meantime in `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. Each `type:"ship-gate-override"` row is a sanctioned escape that turned a refusal into a merge. Treat every row as a PR whose capstone was not green at the merged head, and re-verify it against the pinned-good gate (`bkit runs gate --head=<sha>`). `[bkit-runs] override honoured for head …` is the matching `docs/observability.md` grep key.
 4. **No per-workflow pin or revert exists.** The package pin plus the selective `bkit upgrade` hold is the recovery path. Document any incident in `docs/failures.jsonl`.
+5. **Build-challenge findings rollback:** Pin the previous `@cbartens/bkit` version and revert `bkit-build.md` together so `challenge merge` never emits `validate` without its workflow handler; older versions ignore `finding-check` status rows and extra `challengeFindings` snapshot keys.
 
 Ship's docs sync, summaries, `SHIPPED` roadmap row and skill removals ride the PR as one `[skip ci]` commit on the feature branch before the merge. The other pre-merge pushes are opening a missing PR, the Path B merge push, a `bkit:generate` commit (Path A, and the regenerate round after a red CI run). Status rows (`status.jsonl`) go to the feature worktree's tree on every runtime (`BOOK_ROOT` = `{WORKTREE_PATH}`), and ship never checks out `dev`. See `.bkit/workflows.md` § `status.jsonl` — workflow state SoT. The post-merge tail is one `[skip ci]` close commit, built in a throwaway checkout of `origin/dev`, that carries the book:
 
diff --git a/docs/observability.md b/docs/observability.md
index c7d790ad5..291a4984b 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -108,7 +108,17 @@ A `bkit` command that fails before any write prints a structured error with `eff
 
 `[{Context}]` brackets are load-bearing, because consumer CI log-drain / grep alerting depends on this pattern. NEVER drop the brackets.
 
-One prefix per verb / subsystem, named for module, not phase: `[bkit-install]` · `[bkit-check]` · `[bkit-doctor]` · `[bkit-status]` · `[bkit-upgrade]` · `[bkit-uninstall]` · `[bkit-modules]` · `[bkit-placeholders]` · `[bkit-status-holes]` · `[bkit-instructions]` · `[bkit-grammar]` · `[bkit-comply]` · `[bkit-harvest]` · `[bkit-analysis]` · `[bkit-telemetry]` · `[bkit-roadmap]`. Workflow commands log as `[bkit-<noun>]` on stderr (`[bkit-locks]`, `[bkit-worktrees]`, `[bkit-runs]`, `[bkit-ledgers]`, …); their stdout is one output object (text by default, one JSON line under `--json`), never a log line. New prefix only alongside new module or command noun; else reuse owning module's prefix.
+One prefix per verb / subsystem, named for module, not phase: `[bkit-install]` · `[bkit-check]` · `[bkit-doctor]` · `[bkit-status]` · `[bkit-upgrade]` · `[bkit-uninstall]` · `[bkit-modules]` · `[bkit-placeholders]` · `[bkit-status-holes]` · `[bkit-instructions]` · `[bkit-grammar]` · `[bkit-comply]` · `[bkit-harvest]` · `[bkit-analysis]` · `[bkit-telemetry]` · `[bkit-roadmap]`. Workflow commands log as `[bkit-<noun>]` on stderr (`[bkit-locks]`, `[bkit-worktrees]`, `[bkit-runs]`, `[bkit-ledgers]`, `[bkit-review]`, …); their stdout is one output object (text by default, one JSON line under `--json`), never a log line. New prefix only alongside new module or command noun; else reuse owning module's prefix.
+
+### `[bkit-review]` prefix
+
+Shared findings engine (`commands/workflow/review.ts`, `commands/workflow/review-findings.ts`). Canonical stderr grep patterns:
+
+- `[bkit-review] warning: {source}: all {N} finding(s) omit **Confidence:**; treating as likely` — every finding in a review report omitted `**Confidence:**`; `steps finish` also appends a best-effort `.bkit/friction.jsonl` row.
+- `[bkit-review] ignored finding-check for {id}: key mismatch (row={rowKey}, finding={findingKey})` — a `finding-check` row matched an active finding id whose key differed from the snapshot.
+- `[bkit-review] ignored finding-check for {id}: unknown id and key` — a `finding-check` row did not match any finding id or key in the active run's snapshot.
+- `[bkit-review] stale-evidence git diff failed for {sha}: treating all checked findings as stale` — `git diff --name-only` failed for a recorded check commit, so every checked finding is treated as stale.
+- `[bkit-review] round-{round} base commit "{sha|missing}" unresolved; falling back to whole-run diff` — `bkit review open` could not resolve the prior round's base commit and wrote the full run diff instead.
 
 ### `[bkit-comply]` prefix
 
diff --git a/docs/testing.md b/docs/testing.md
index 42fae4755..71f092933 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -896,6 +896,9 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur

<!-- prettier-ignore -->
 | File | Tier | Scope |
 | --- | --- | --- |
 | `.bkit/core/engine/commands/workflow/step-table.test.ts` | Unit | Exact progress strings across all five workflow tables, build groups and sparse markers, changing group totals, loop backtracking, retry suffixes, ten-cell width and final-only 100%; `status resume` after a `route=continue` decision row (Build Challenge after a holistic round, Plan Execute after a group verify); a holistic verify row of any verdict with no gate row after it, and a `build-holistic-gate` row, resuming at Plan Verify Holistic, a done holistic fix row resuming at Plan Execute (no group), with `retry` to the holistic fix round and `continue` to Build Challenge. `DECISION_ROUTES` and `resolveDecisionTarget` send `holistic`, `holistic continue` and `holistic resume` to Plan Execute while a takeover task is unticked. |
+| `.bkit/core/engine/commands/workflow/review-findings.test.ts` | Unit | Shared finding parser, first-line and own-line `Confidence`/`Evidence`/`Prior`, stronger-confidence deterministic merge, severity-pair matching, stable id assignment, active-run status derivation, `finding-check` binding, `build-tests-red` join, stale-evidence widening, check budget and floored `reviewVerdict`. |
+| `.bkit/core/engine/commands/workflow/review.test.ts` | Unit | `bkit review open` and `bkit review check` flag validation, secret scrubbing, replay/conflict/budget refusal, round-2 scope artifact generation and unresolved-base fallback. |
+| `.bkit/core/engine/commands/workflow/review.integration.test.ts` | Integration | End-to-end `bkit review open` and `bkit review check` CLI invocations against real temporary git checkouts, status logs and plan files. |
 | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | Integration | Fresh plan reads, saved-run isolation and frozen allowances, cross-run soak attempts/grants, specialized completion producers, numeric gates preserving validation and command journaling, invalid inputs and refused commits without false completion. |
 | `.bkit/core/engine/render/hosts.test.ts` | Unit | Progress narration and explicit gate numbers survive Claude, Codex, Antigravity, Cursor and OpenCode rendering; sole completion output remains observable. |
 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | Integration | Real consumer gate wrapping, wait budgets and exit mapping, lock lifetime, CI and light-run bypass, inherited workers and nested wrappers; a file blocking the queue folder (exit 4 naming it); `bkit tests jump` moving a real waiting run to the front, and refusing a name no waiting run carries or two waiting runs share; a real lock wait through `bkit tests run` exiting 81 with the holder read from the status file. |
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 37b735dad..c84f480c9 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,10 +1,10 @@
 {
   "prompts": {
-    "ceiling": 84100,
-    "reason": "885 landing: 885 own growth already raised on its branch (prompts +443, workflows +49) plus the owner's 11 Dec Decision order and Smallest change wording (prompts +127), on top of dev's 1180 limits"
+    "ceiling": 84192,
+    "reason": "1237: shared findings engine challenge prompts and build workflow validation"
   },
   "workflows": {
-    "ceiling": 56204,
-    "reason": "885 landing: 885 own growth already raised on its branch (prompts +443, workflows +49) plus the owner's 11 Dec Decision order and Smallest change wording (prompts +127), on top of dev's 1180 limits"
+    "ceiling": 56482,
+    "reason": "1237: shared findings engine challenge prompts and build workflow validation"
   }
 }
