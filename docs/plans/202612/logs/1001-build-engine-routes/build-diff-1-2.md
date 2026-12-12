diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index d3ce80e90..388eea939 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -55,13 +55,14 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
   - Route — first match wins:
+    - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    2. Set `PAUSE_POINT` = `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -74,15 +75,9 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
-  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate, with no `counters grant`:
-    1. Set `DECISION_ROUTE` = `rerunFrom`.
-    2. Run § Pending takeovers.
-    3. Run **Decision Pause** step 6's `steps finish --step=build-decision` block.
-    4. Run `"{BKIT}" decisions apply --by=rerun --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`. An interruption before it leaves the pause `OPEN`, so the next resume re-runs the gate.
-    5. Route:
-       - **If** `rerunFrom` = `verify` → `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-       - **If** `rerunFrom` = `holistic` → `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
-       - **Else** → Step 12, the tests gate.
+  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook). Each group holds at most `MAX_TASKS_PER_GROUP` tasks and at most `MAX_TESTS_PER_GROUP` `TEST FIRST` tests (`bkit.workflows.tasks`, held at Step 1). One group runs per pass of Steps 7-9. Only the verify steps and the **Decision Pause** tick a task `[x]`. The pause ticks a challenge task it accepts, whether the owner accepts it or the run assumes the accept.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `group`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
@@ -168,6 +163,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
+A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+
 1. Derive the decision number:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
@@ -214,7 +211,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -225,7 +222,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
 
    - `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) outputs, including empty or null: `rerunFrom` as `RERUN_FROM` and `show` as `PAUSE_SHOW`.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
 
 3. Read the runtime:
    ```bash
@@ -255,7 +252,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
-     - **If** the owner says stop, **or** answers `Stop` → step 8.
+     - **If** the owner says stop, **or** answers `Stop` → step 7.
      - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
@@ -315,63 +312,14 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" ledgers commit --root="{WORKTREE_PATH}" --month={YYYYMM} --fid={FID} --mode=commit --path="docs/plans/{YYYYMM}/{FID}-plan.md" --message="docs({FID}): test exception accepted by owner bkit [skip ci]" >/dev/null || exit 1
    ```
 
-   Set the route — first match wins:
-   - **If** `From: challenge` **and** either an item was answered `Fix now` **or** a task of `CHALLENGE_TASKS` was not an item:
-     - `DECISION_ROUTE` = `fix`.
-     - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
-     - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
-   - **If** any item was answered `Fix now` → `DECISION_ROUTE` = `fix`.
-   - **If** the loop question was answered `Try again` → `DECISION_ROUTE` = `retry`.
-   - **If** `From: verify` **or** `From: holistic` → ask the engine whether the answers settle the check, so the run can skip its re-run:
-
-     ```bash
-     "{BKIT}" decisions skip --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-     - **If** exit 0 → `DECISION_ROUTE` = `continue`.
-     - **If** exit 1 → keep the re-run: the next rule sets the route. The printed fact says why the check runs again.
-     - **Else** → **Failure Path**.
-
-   - **If** `From: holistic` → `DECISION_ROUTE` = `holistic`.
-   - **If** `From: verify` → `DECISION_ROUTE` = `verify`.
-   - **If** `From: summary` → `DECISION_ROUTE` = `summary`.
-   - **Else** → `DECISION_ROUTE` = `tests`. This covers `From: tests` and `From: challenge`.
-
-   Clear `PAUSE_LOOP`. **If** `From: verify`, `From: holistic` **or** `From: tests` → the owner chose to go on, so give that loop one more full allowance when its limit is used up. Below the limit, or with `ask` = false, the command grants nothing and exits 1; both exits go on:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" counters grant --name=VERIFY_ATTEMPT --of=build-plan-verify:current --group={GROUP} --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   - **If** `From: holistic` → count the allowance over the run's holistic fix rounds:
-
-     ```bash
-     "{BKIT}" counters grant --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --point=build.holistic --file="{STATUS}" --workflow=build
-     ```
+   Route the answers through the engine. It picks the route, gives a used-up verify, holistic or tests loop one more allowance, ticks the accepted tasks once, and settles the challenge round, so run it once:
 
-   - **Else**:
-
-     ```bash
-     "{BKIT}" counters grant --name=TEST_ATTEMPT --of=build-run-tests:current --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   **If** exit >= 2 → **Failure Path**.
-
-   **If** `DECISION_ROUTE` = `continue` → tick the accepted gaps' tasks before the decision is recorded, so a resume either reopens the unrecorded decision (the tick already made is kept) or finds the tasks ticked:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-   - **If** `From: holistic` → the accepted gaps span groups, so each task is ticked in its own group:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
+   ```bash
+   "{BKIT}" decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
 
-   **If** exit != 0 → **Failure Path**.
+   - Exit 6 → fix `problem`, retry once. Other failures or a failed retry → **Failure Path**.
+   - Hold `record` as `DECISION_ROUTE`, `number` as `ROUTE_NUMBER`, `subStep` as `ROUTE_SUB_STEP`, `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
 
    Record the decision and its route. The loop counts are not reset:
 
@@ -379,19 +327,11 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-7. Route — first match wins:
-   - **If** `DECISION_ROUTE` = `fix` → Step 7.
-   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
-   - **If** `DECISION_ROUTE` = `retry` → Step 13.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: holistic` → Step 11.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: verify` → run step 6's verify `tasks tick` again (it ticks nothing twice), **If** exit != 0 → **Failure Path**, else Step 7.
-   - **If** `DECISION_ROUTE` = `verify` → re-run Step 8.
-   - **If** `DECISION_ROUTE` = `holistic` → Step 7, which runs a takeover group a holistic fix added, else goes to Step 10.
-   - **If** `DECISION_ROUTE` = `summary` → Step 15.
-   - **Else** → Step 12.
-8. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
+   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
+7. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
@@ -400,8 +340,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
      ```
-   Route as **Failure Path** step 5 does, but go on to step 9 where it goes to its step 6.
-9. Release the lock. NEVER run `workflows fail`:
+   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
    ```
@@ -414,8 +354,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
-- [ ] Verify or holistic pause routed `continue` only when `decisions skip` exited 0: the accepted tasks ticked (`tasks tick --decision`, made before the decision is recorded), then holistic to Step 11 and verify to Step 7, with no new verify round
-- [ ] Used-up verify, holistic or tests loop given its allowance on a go-on answer (`counters grant`)
+- [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
 - [ ] Mechanical checks passed (`steps finish`), or run handed over and lock released
 
 ---
@@ -847,7 +786,7 @@ Run § Pending takeovers first.
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
     Hold `value` as `VERIFY_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-    Set `PAUSE_STEP` = 8, `PAUSE_POINT` = `build.verify` and `SOURCE_CHANGED` = false.
+    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
     **If** `LIMIT_ASK` = true **and** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
     Route — first match wins:
     - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up, so the owner decides.
@@ -941,7 +880,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
    ```
-   Exit 1 means no source file changed. Hold `SOURCE_CHANGED` = true on exit 0, else false.
+   Exit 1 means no source file changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
@@ -1017,7 +956,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
    Hold `value` as `HOLISTIC_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-   Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `SOURCE_CHANGED` = false.
+   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
    **If** `LIMIT_ASK` = true **and** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
    Route — first match wins:
    - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up, so the owner decides.
@@ -1054,7 +993,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
     ```
-    Hold `SOURCE_CHANGED` = true on exit 0, else false.
+    Exit 1 means no source file changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 47da2a29b..93db3002b 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -122,43 +122,30 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
 ## 🤖 Loop Question
 
-1. Read the loop's progress:
+1. Compose the loop question from the status rows; it writes nothing:
 
    ```bash
-   "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
+   "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
    Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
-   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `progress could not be read` → step 2.
 
-   Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+   Hold `askNow` as `LOOP_ASK_NOW`, `trend` as `LOOP_TREND` and `show` as `LOOP_SHOW`.
+   **If** `LOOP_ASK_NOW` = false → `LOOP_ROUTINE` = true → step 2.
 
 2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
    if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
    if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
-   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND}" "$@" >/dev/null || exit 1
    ```
-   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
-   - The question — first match wins:
-     - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
-     - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-     - **If** `LOOP_POINT` = `soak` **and** `{LOOP_ATTEMPT}` = 1 → `**Q1 — Soak:** The fix attempts are used up. {LOOP_TREND_LINE} Stop here instead of starting soak (a slower, step-by-step investigation)?`.
-     - **Else** → `**Q1 — Soak:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-   - The two answers, one per line:
-     ```text
-     A) Stop — the run ends here with a handover; the next run resumes here
-     B) Try again — one more attempt runs
-     ```
-   - The recommendation, first match wins:
-     - **If** `LOOP_LIMIT` = true → `Recommended: A) Stop — the attempts set aside for this are used up`.
-     - **Else** → `Recommended: A) Stop — the attempts so far have not brought the failures down through a code change`.
-   - `Default if unanswered: the run waits for you`.
+   - `LOOP_SHOW` word for word: the attempt line, the failure counts, Q1, its two answers, the recommendation and the default.
+   - `LOOP_ARTIFACT` in one line.
    - The line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
      Record the wait → end turn → wait for the answer:
    ```bash
@@ -193,7 +180,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
 ### 🔒 Gate — Loop Question
 
-- [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Asked only with `ask` = true, not headless, and `askNow` true (`decisions counts --loop`): trend stuck or worse, or the soak limit used up
 - [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
@@ -430,7 +417,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 **and** `{LOOP_ATTEMPT}` = 1 → Step 4.
-   - **If** exit 0 → `LOOP_POINT` = `fix`, `LOOP_FIX` = `debug-failure-remediate` → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `fix` → **Loop Question** → Step 4.
    - **If** exit 1 (it printed `soak-escalation`: the fix attempts are used up) → record the switch → `DEBUG_MODE` = SOAK → sub-step 5:
      ```bash
      "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-mode=SOAK >/dev/null || exit 1
@@ -443,8 +430,8 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    ```
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
-   - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `soak` → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 06e146bca..9be93a2c3 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -56,13 +56,14 @@ description: "Build Feature — Autonomous implementation (Codex)"
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
   - Route — first match wins:
+    - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    2. Set `PAUSE_POINT` = `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -75,15 +76,9 @@ description: "Build Feature — Autonomous implementation (Codex)"
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
-  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate, with no `counters grant`:
-    1. Set `DECISION_ROUTE` = `rerunFrom`.
-    2. Run § Pending takeovers.
-    3. Run **Decision Pause** step 6's `steps finish --step=build-decision` block.
-    4. Run `"{BKIT}" decisions apply --by=rerun --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`. An interruption before it leaves the pause `OPEN`, so the next resume re-runs the gate.
-    5. Route:
-       - **If** `rerunFrom` = `verify` → `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-       - **If** `rerunFrom` = `holistic` → `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
-       - **Else** → Step 12, the tests gate.
+  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook). Each group holds at most `MAX_TASKS_PER_GROUP` tasks and at most `MAX_TESTS_PER_GROUP` `TEST FIRST` tests (`bkit.workflows.tasks`, held at Step 1). One group runs per pass of Steps 7-9. Only the verify steps and the **Decision Pause** tick a task `[x]`. The pause ticks a challenge task it accepts, whether the owner accepts it or the run assumes the accept.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `group`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
@@ -169,6 +164,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
+A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+
 1. Derive the decision number:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
@@ -215,7 +212,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -226,7 +223,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
 
    - `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) outputs, including empty or null: `rerunFrom` as `RERUN_FROM` and `show` as `PAUSE_SHOW`.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
 
 3. Read the runtime:
    ```bash
@@ -256,7 +253,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
-     - **If** the owner says stop, **or** answers `Stop` → step 8.
+     - **If** the owner says stop, **or** answers `Stop` → step 7.
      - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
@@ -316,63 +313,14 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" ledgers commit --root="{WORKTREE_PATH}" --month={YYYYMM} --fid={FID} --mode=commit --path="docs/plans/{YYYYMM}/{FID}-plan.md" --message="docs({FID}): test exception accepted by owner bkit [skip ci]" >/dev/null || exit 1
    ```
 
-   Set the route — first match wins:
-   - **If** `From: challenge` **and** either an item was answered `Fix now` **or** a task of `CHALLENGE_TASKS` was not an item:
-     - `DECISION_ROUTE` = `fix`.
-     - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
-     - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
-   - **If** any item was answered `Fix now` → `DECISION_ROUTE` = `fix`.
-   - **If** the loop question was answered `Try again` → `DECISION_ROUTE` = `retry`.
-   - **If** `From: verify` **or** `From: holistic` → ask the engine whether the answers settle the check, so the run can skip its re-run:
-
-     ```bash
-     "{BKIT}" decisions skip --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-     - **If** exit 0 → `DECISION_ROUTE` = `continue`.
-     - **If** exit 1 → keep the re-run: the next rule sets the route. The printed fact says why the check runs again.
-     - **Else** → **Failure Path**.
-
-   - **If** `From: holistic` → `DECISION_ROUTE` = `holistic`.
-   - **If** `From: verify` → `DECISION_ROUTE` = `verify`.
-   - **If** `From: summary` → `DECISION_ROUTE` = `summary`.
-   - **Else** → `DECISION_ROUTE` = `tests`. This covers `From: tests` and `From: challenge`.
-
-   Clear `PAUSE_LOOP`. **If** `From: verify`, `From: holistic` **or** `From: tests` → the owner chose to go on, so give that loop one more full allowance when its limit is used up. Below the limit, or with `ask` = false, the command grants nothing and exits 1; both exits go on:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" counters grant --name=VERIFY_ATTEMPT --of=build-plan-verify:current --group={GROUP} --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   - **If** `From: holistic` → count the allowance over the run's holistic fix rounds:
-
-     ```bash
-     "{BKIT}" counters grant --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --point=build.holistic --file="{STATUS}" --workflow=build
-     ```
+   Route the answers through the engine. It picks the route, gives a used-up verify, holistic or tests loop one more allowance, ticks the accepted tasks once, and settles the challenge round, so run it once:
 
-   - **Else**:
-
-     ```bash
-     "{BKIT}" counters grant --name=TEST_ATTEMPT --of=build-run-tests:current --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   **If** exit >= 2 → **Failure Path**.
-
-   **If** `DECISION_ROUTE` = `continue` → tick the accepted gaps' tasks before the decision is recorded, so a resume either reopens the unrecorded decision (the tick already made is kept) or finds the tasks ticked:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-   - **If** `From: holistic` → the accepted gaps span groups, so each task is ticked in its own group:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
+   ```bash
+   "{BKIT}" decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
 
-   **If** exit != 0 → **Failure Path**.
+   - Exit 6 → fix `problem`, retry once. Other failures or a failed retry → **Failure Path**.
+   - Hold `record` as `DECISION_ROUTE`, `number` as `ROUTE_NUMBER`, `subStep` as `ROUTE_SUB_STEP`, `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
 
    Record the decision and its route. The loop counts are not reset:
 
@@ -380,19 +328,11 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-7. Route — first match wins:
-   - **If** `DECISION_ROUTE` = `fix` → Step 7.
-   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
-   - **If** `DECISION_ROUTE` = `retry` → Step 13.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: holistic` → Step 11.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: verify` → run step 6's verify `tasks tick` again (it ticks nothing twice), **If** exit != 0 → **Failure Path**, else Step 7.
-   - **If** `DECISION_ROUTE` = `verify` → re-run Step 8.
-   - **If** `DECISION_ROUTE` = `holistic` → Step 7, which runs a takeover group a holistic fix added, else goes to Step 10.
-   - **If** `DECISION_ROUTE` = `summary` → Step 15.
-   - **Else** → Step 12.
-8. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
+   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
+7. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
@@ -401,8 +341,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
      ```
-   Route as **Failure Path** step 5 does, but go on to step 9 where it goes to its step 6.
-9. Release the lock. NEVER run `workflows fail`:
+   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
    ```
@@ -415,8 +355,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
-- [ ] Verify or holistic pause routed `continue` only when `decisions skip` exited 0: the accepted tasks ticked (`tasks tick --decision`, made before the decision is recorded), then holistic to Step 11 and verify to Step 7, with no new verify round
-- [ ] Used-up verify, holistic or tests loop given its allowance on a go-on answer (`counters grant`)
+- [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
 - [ ] Mechanical checks passed (`steps finish`), or run handed over and lock released
 
 ---
@@ -848,7 +787,7 @@ Run § Pending takeovers first.
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
     Hold `value` as `VERIFY_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-    Set `PAUSE_STEP` = 8, `PAUSE_POINT` = `build.verify` and `SOURCE_CHANGED` = false.
+    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
     **If** `LIMIT_ASK` = true **and** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
     Route — first match wins:
     - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up, so the owner decides.
@@ -942,7 +881,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
    ```
-   Exit 1 means no source file changed. Hold `SOURCE_CHANGED` = true on exit 0, else false.
+   Exit 1 means no source file changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
@@ -1018,7 +957,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
    Hold `value` as `HOLISTIC_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-   Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `SOURCE_CHANGED` = false.
+   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
    **If** `LIMIT_ASK` = true **and** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
    Route — first match wins:
    - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up, so the owner decides.
@@ -1055,7 +994,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
     ```
-    Hold `SOURCE_CHANGED` = true on exit 0, else false.
+    Exit 1 means no source file changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 7f005b276..8807a6c74 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -123,43 +123,30 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
 ## 🤖 Loop Question
 
-1. Read the loop's progress:
+1. Compose the loop question from the status rows; it writes nothing:
 
    ```bash
-   "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
+   "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
    Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
-   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `progress could not be read` → step 2.
 
-   Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+   Hold `askNow` as `LOOP_ASK_NOW`, `trend` as `LOOP_TREND` and `show` as `LOOP_SHOW`.
+   **If** `LOOP_ASK_NOW` = false → `LOOP_ROUTINE` = true → step 2.
 
 2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
    if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
    if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
-   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND}" "$@" >/dev/null || exit 1
    ```
-   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
-   - The question — first match wins:
-     - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
-     - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-     - **If** `LOOP_POINT` = `soak` **and** `{LOOP_ATTEMPT}` = 1 → `**Q1 — Soak:** The fix attempts are used up. {LOOP_TREND_LINE} Stop here instead of starting soak (a slower, step-by-step investigation)?`.
-     - **Else** → `**Q1 — Soak:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-   - The two answers, one per line:
-     ```text
-     A) Stop — the run ends here with a handover; the next run resumes here
-     B) Try again — one more attempt runs
-     ```
-   - The recommendation, first match wins:
-     - **If** `LOOP_LIMIT` = true → `Recommended: A) Stop — the attempts set aside for this are used up`.
-     - **Else** → `Recommended: A) Stop — the attempts so far have not brought the failures down through a code change`.
-   - `Default if unanswered: the run waits for you`.
+   - `LOOP_SHOW` word for word: the attempt line, the failure counts, Q1, its two answers, the recommendation and the default.
+   - `LOOP_ARTIFACT` in one line.
    - The line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
      Record the wait → end turn → wait for the answer:
    ```bash
@@ -194,7 +181,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
 ### 🔒 Gate — Loop Question
 
-- [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Asked only with `ask` = true, not headless, and `askNow` true (`decisions counts --loop`): trend stuck or worse, or the soak limit used up
 - [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
@@ -431,7 +418,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 **and** `{LOOP_ATTEMPT}` = 1 → Step 4.
-   - **If** exit 0 → `LOOP_POINT` = `fix`, `LOOP_FIX` = `debug-failure-remediate` → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `fix` → **Loop Question** → Step 4.
    - **If** exit 1 (it printed `soak-escalation`: the fix attempts are used up) → record the switch → `DEBUG_MODE` = SOAK → sub-step 5:
      ```bash
      "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-mode=SOAK >/dev/null || exit 1
@@ -444,8 +431,8 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    ```
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
-   - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `soak` → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 11f14267b..25efa78f8 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -174,11 +174,12 @@ Build decision files: check the orchestrator's questions, write the engine's cou

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
-| `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
+| `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
 | `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
+| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written. |
 | `pending` | workflow | **`--fid`** **`--month`** `--root` `--defer` | List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item. |
 
 ### `disk`
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 04aec1da4..761be6e28 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -174,11 +174,12 @@ Build decision files: check the orchestrator's questions, write the engine's cou

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
-| `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
+| `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
 | `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
+| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written. |
 | `pending` | workflow | **`--fid`** **`--month`** `--root` `--defer` | List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item. |
 
 ### `disk`
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index ab7fc09b4..d69940c92 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -267,7 +267,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 <!-- prettier-ignore -->
 | Invariant | Rule |
 | --- | --- |
-| **Re-runs follow answers** | build, debug, ship: after an owner answer or an automatic one (`ask: false`, headless), a check or test runs again only when the answer changes code (`Fix now`), asks for another round (`Try again`), or a red gate is still unsettled. Otherwise the workflow goes on. Build routes a verify or holistic pause to `continue` only when `bkit decisions skip` exits 0 on its decision file, and resumes a pause that only asks to try a red gate again by re-running that gate (`status resume` `gateRerun` / `rerunFrom`); debug's Loop Question and ship's Merge Question and Confirm Assumed Items offer no answer that re-runs a check without a change. `workflow-shape.test.ts` guards the debug and ship options. |
+| **Re-runs follow answers** | build, debug, ship: after an owner answer or an automatic one (`ask: false`, headless), a check or test runs again only when the answer changes code (`Fix now`), asks for another round (`Try again`), or a red gate is still unsettled. Otherwise the workflow goes on. Build routes a verify or holistic pause through `bkit decisions route`, which sends it to `continue` only when the answers settle the check, and resumes a pause that only asks to try a red gate again by re-running that gate (`status resume` `gateRerun` / `rerunFrom`); debug's Loop Question and ship's Merge Question and Confirm Assumed Items offer no answer that re-runs a check without a change. `workflow-shape.test.ts` guards the debug and ship options. |
 | **Diff per reader** | build, debug, ship: Every agent that reads the run's diff gets `tmp/bkit-diff-{FID}.md`, written by `bkit context diff --reset-log` in the same sub-step, just before it: build Steps 10, 11 and the Failure Path; debug Step 10 and the Failure Path; ship Step 5 and the Failure Path. Build's group verify (Step 8) reads `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md` instead: `bkit context diff --base=` the group's start commit (`status route --step=build-group-start --group=N` `parentSha`), so a group's review reads only that group's commits. Past 10000 lines the file is a per-file budget: line 1 says `partial diff coverage`, line 2 lists the files not shown whole, and the whole diff stays in `{OUTBOX}` (§ Context artifact clamping). Debug passes `{BASE_FLAG}` (`--base={startSha}` when the run has a start commit, else empty). Ship Step 5 and the ship Failure Path pass `--base=origin/dev`, so the sweep reads the PR's full merge diff. |
 | **Locks** | Step 1 takes the per-feature `.lock` with `bkit locks acquire --kind=workflow` once `FID` is resolved; hold `token` as `{LOCK_TOKEN}`. The lock path is absolute (`$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock`, ship included, because the lock file is gitignored and never rides a commit), so acquire / release resolve to the same inode whatever the cwd. Lock line `{at} {workflow} {fid} {token}`. A taken lock prints `route` `go`; an error exit (a feature split across month buckets, exit 7) prints no `route` → **Failure Path**. Existing lock → its owning workflow's folded status.jsonl decides: `IN_PROGRESS` + last step <30min → refused with exit 8 (`workflow already running for {FID}`), `heldBy` (`workflow`, `since`, `lastStepAt`, `idleSeconds`), `route` `stop` and a `message` naming the holder → the run tells the owner `message` and stops, with no Failure Path, label, comment or status row, because the other run is healthy and keeps its lock; any other holder (`DONE` / `FAILED`, idle `IN_PROGRESS`, no run in the log) is reclaimed as soon as it is idle; the lock file's own age is not checked. Released in Close Workflow (`bkit locks release --token=`) and Failure Path (`bkit workflows fail --token=`, skipped when `{LOCK_TOKEN}` is empty — the run never took the lock). Release removes only the caller's own lock (another owner's stays, exit 4); a lock file that survives removal exits 5 → `Lock removal failed`. |
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
@@ -1009,20 +1009,20 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit in a session, and the planned tests still unproven at Step 15. A used-up limit asks, and a go-on answer grants that loop one more allowance (§ Ask points).
 
 - **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming), `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
-- **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions apply --by=rerun`, no `counters grant`); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`, the `Source changed` header from `--source-changed`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
+- **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
 - **Resume after the answers:** a run stopped after step 6 wrote the answers (`Status: DECIDED` or `ASSUMED`) but before `steps finish --step=build-decision` has a decision file no `build-decision` row names; `openDecision` returns it, so the resume goes back to step 3 and step 5 reuses the task each `fixTask` names. An item `bkit decisions answers` already lists as answered writes nothing again: no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`. A decided file a `build-decision` row names is not reopened, and `decisions counts` is unchanged.
 - **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=headless`, `owner` or `rerun`) writes no row for a file `decisions check` refuses and exits 6 (owner and rerun pass an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
   - **If** `ask` is false or the run is headless → `bkit decisions apply --by=headless` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
-- **Unproven tests (Step 15):** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary` → Step 15.
+- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary`: the summary step.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
 - **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
-- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, re-run that gate first through **Gate rerun** step 5. Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
-- **Allowance:** every route but Stop from a verify, holistic or tests pause runs `counters grant` for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
-- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → Step 7 (`fix`), the `tasks tick --decision` tick of the accepted gaps' tasks, made before the decision is recorded, then Step 11 (`continue` from a holistic pause, each task ticked in its own group) or Step 7 (`continue` from a verify pause), only when `bkit decisions skip` exits 0 on the decision file. A `retry` with `rerunFrom` = `verify` or `holistic` runs Pending takeovers and follows **Gate rerun** step 5 first; a gate that remains red enters its fix round. Other retries take Step 9 (verify or group-gate loop), Step 10's fix round (holistic loop) or Step 13 (tests loop). Other routes re-run Step 8 (`verify`), re-run Step 10 (`holistic`), take Step 12 (`tests`) or Step 15 (`summary`). The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so Step 11 goes on to Step 12.
+- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 8 or Step 10 sub-step 5, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
+- **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
+- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`); the command reads it, ticks the accepted gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
 - **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). The `STANDARD → PIVOT → FINAL` ladder reads every run and is not reset by a decision: each further round moves up a rung, `FINAL` stays `FINAL`.
 - **Stop:** the owner says stop → the question message and the decision file → `build-handover.md` → `workflows handover --push` (comment posted) → lock released → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` resumes at the open decision file and asks. The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
 
@@ -1096,7 +1096,7 @@ The following table describes the local discovery route and shared step mechanic
 | --- | --- | --- |
 | 1 — Start Workflow | — | Pre-flight: `bkit repo info --fetch`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels and comments skipped). `bkit issues labels --phase=debug`: sets `bkit:debug`, drops the prior phase label, `next:*` and `bkit:failed`; state `In Progress`. PR-mode: `PR_NUMBER` → `PUSH_MODE`; on `dev` / `main` no `prs probe`, `PUSH_MODE` = LOCAL. `DEBUG_ATTEMPT` + `DEBUG_MODE` per Mode detection above. No commits on `dev`: the `start-workflow` step entry waits for Step 2, inside the worktree. |
 | 2 — Worktree Setup | — | Debug creates no branch. An explicit `--branch` safely adopts the named existing branch; otherwise resume `.worktrees/{FID}`, adopt an existing `feat/{FID}`, or adopt the current branch in place. `main` is ineligible. Another feature's in-place run blocks adoption. Hold `startSha` as `START_SHA`; `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty. Write the debug input and persist the attempt, modes and validated evidence selection before downstream resume. |
-| 3 — Run Tests | — | **Loop head (both modes).** `NORMAL_ATTEMPT` = this row's `attempt` (`steps done --attempt=next`). A resume past Step 3 holds `NORMAL_ATTEMPT`, `TEST_VERDICT` and `TEST_SOURCE` from `status resume --workflow=debug` (`normalAttempt`, `testVerdict`, `testSource`: the active run's `debug-run-tests` DONE-row count and its last row's `verdict` and `source`); exit 4 when that round cannot be read back → Failure Path. `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration-e2e-live`, `static-unit-integration-e2e`, `static-unit-integration`, `static-unit`; `[live=off]` drops the live candidate (§ Local gate scripts). Iteration 1 = reproduce. Records `verdict` + `failures` + `scope` (the gate script name; ends `:live` only when the live gate ran); writes the status row but does not commit it — a `chore(...)` HEAD here would let a preview host's `^chore:` ignore rule cancel the preview and demote CI to a partial tier, skipping the suites the loop is proving; `parentSha` advances transitively through Steps 4-7. PASS routes on active-run rows, not the attempt count: a fix step ran (`debug-failure-remediate` / `debug-failure-soak`, one `counters route --of=<step>,<step>:count`) → Step 9; Failure Reproduce ran, no fix since (reproduce tests passed on the re-run — intermittent) → Step 10 (CONCERNS); neither + `REPRO` → Step 4; neither → Step 10; FAIL + NORMAL + `FIX_ATTEMPT` (`counters route --of=debug-failure-remediate:next --all-runs --point=debug.fix`) within the limit → Loop Question (from the second attempt; asks only when `counters progress` `trend` is `stuck` or `worse`) → Step 4; FAIL + NORMAL + used up → `bkit status meta --debug-mode=SOAK` → the SOAK check; FAIL + SOAK + `SOAK_ATTEMPT` (`--of=debug-failure-soak:next --all-runs --point=debug.soak`) within the limit → Loop Question → Step 4; used up with `debug.soak.ask` true in a session → Loop Question (`LOOP_LIMIT`) → Step 4; else → Failure Path. |
+| 3 — Run Tests | — | **Loop head (both modes).** `NORMAL_ATTEMPT` = this row's `attempt` (`steps done --attempt=next`). A resume past Step 3 holds `NORMAL_ATTEMPT`, `TEST_VERDICT` and `TEST_SOURCE` from `status resume --workflow=debug` (`normalAttempt`, `testVerdict`, `testSource`: the active run's `debug-run-tests` DONE-row count and its last row's `verdict` and `source`); exit 4 when that round cannot be read back → Failure Path. `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration-e2e-live`, `static-unit-integration-e2e`, `static-unit-integration`, `static-unit`; `[live=off]` drops the live candidate (§ Local gate scripts). Iteration 1 = reproduce. Records `verdict` + `failures` + `scope` (the gate script name; ends `:live` only when the live gate ran); writes the status row but does not commit it — a `chore(...)` HEAD here would let a preview host's `^chore:` ignore rule cancel the preview and demote CI to a partial tier, skipping the suites the loop is proving; `parentSha` advances transitively through Steps 4-7. PASS routes on active-run rows, not the attempt count: a fix step ran (`debug-failure-remediate` / `debug-failure-soak`, one `counters route --of=<step>,<step>:count`) → Step 9; Failure Reproduce ran, no fix since (reproduce tests passed on the re-run — intermittent) → Step 10 (CONCERNS); neither + `REPRO` → Step 4; neither → Step 10; FAIL + NORMAL + `FIX_ATTEMPT` (`counters route --of=debug-failure-remediate:next --all-runs --point=debug.fix`) within the limit → Loop Question (from the second attempt; asks only when `decisions counts --loop={LOOP_POINT}` prints `askNow` true: `trend` `stuck` or `worse`, or the limit used up) → Step 4; FAIL + NORMAL + used up → `bkit status meta --debug-mode=SOAK` → the SOAK check; FAIL + SOAK + `SOAK_ATTEMPT` (`--of=debug-failure-soak:next --all-runs --point=debug.soak`) within the limit → Loop Question → Step 4; used up with `debug.soak.ask` true in a session → Loop Question (`LOOP_LIMIT`) → Step 4; else → Failure Path. |
 | 4 — Fetch Context | — | (on FAIL with budget, or before Reproduce) Mode-agnostic. Every consumer `context-fetch` block (`bkit context list-blocks` → `fetch`, fenced + clamped) + a related-issues tracker search → per-context `context-*-{DEBUG_ATTEMPT}.md` written only when content exists; `bkit context finalise` → `FETCH_VERDICT`, `contextsConfigured`, `clamped`. Routes: PASS → Step 5; SOAK → Step 8; else → Step 6. |
 | 5 — Failure Reproduce | `@bkit-debug-failure-reproduce` (only if `REPRO`, and the local Run Tests passed or selected CI has no reproduction for this generation yet) | Writes `debug-failure-reproduce-{NORMAL_ATTEMPT}.md` + tests failing on the reported symptoms (`Mode: SOAK` → they repeat the scenario until they fail reliably); no implementation changes. `steps finish` commits `test({FID}): reproduce reported failure`, holds `Reproduced`. Local path: `YES` → Step 3 (its FAIL row = the red; its PASS row with no fix since → Step 10); `NO` → test changes removed → Step 10. Selected CI: `YES` → Step 8 in SOAK, else Step 6; `NO` → Failure Path with the reproduction blocker. |
 | 6 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if `DEBUG_MODE` = NORMAL) | `STRATEGY` comes from the tests failing now: `STANDARD` when none of them failed in an earlier attempt, `PIVOT` when one earlier attempt lists a test, `FINAL` when two or more do. `Repeat tests` in its Context names the tests that failed in an earlier attempt too. Writes `debug-failure-diagnose-{NORMAL_ATTEMPT}.md`; when a live tier failed on a functional assertion, anchors on that real-boundary ground truth (treats infra / credential failures as environment, not feature-broken). Sets `Mode` (NORMAL / SOAK) — `SOAK` when the cause is not localisable (gated on `Verdict` != PASS); in `NORMAL` the orchestrator then records the switch (`status meta --debug-mode=SOAK`) and fast-tracks to Step 8 (Soak), else → Step 7. |
diff --git a/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts b/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
index ff1e3d3a0..3f7ea740e 100644
--- a/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
@@ -804,17 +804,19 @@ describe("9. holistic loop wiring (build Step 10)", () => {
   it("holistic rounds route and grant on build.holistic within the run", () => {
     const lines = build()
       .split("\n")
-      .filter((l) => /counters (?:route|grant)\b.*HOLISTIC_ATTEMPT/.test(l));
-    const route = lines.filter((l) => /counters route\b/.test(l));
-    const grant = lines.filter((l) => /counters grant\b/.test(l));
-    expect(route.length).toBeGreaterThan(0);
-    expect(grant.length).toBeGreaterThan(0);
-    for (const l of [...route, ...grant]) {
+      .filter((l) => /counters route\b.*HOLISTIC_ATTEMPT/.test(l));
+    expect(lines.length).toBeGreaterThan(0);
+    for (const l of lines) {
       expect(l).toContain("--of=build-plan-gaps-remediate-holistic:next");
       expect(l).toContain("--point=build.holistic");
       expect(l).not.toContain("--since-clean");
       expect(l).not.toContain("--all-runs");
     }
+    // The grant is the engine's: `decisions route` runs it for the holistic loop.
+    expect(build()).not.toMatch(/counters grant\b.*HOLISTIC_ATTEMPT/);
+    const engine = readRepo(".bkit/core/engine/commands/workflow/decisions.ts");
+    expect(engine).toContain("grantLoopAllowance");
+    expect(engine).toContain('point: "build.holistic"');
     expect(build()).not.toContain("--since-clean");
   });
 
diff --git a/.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts b/.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts
index 886e0949d..2c328361e 100644
--- a/.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts
@@ -455,13 +455,15 @@ describe("Debug CI evidence sequence", () => {
     const local = f.round();
     expect(local).toMatchObject({ code: 1, json: { source: "local", failures: null } });
     expect(f.finishRound().code).toBe(0);
-    f.vars.LOOP_FIX = "debug-failure-remediate";
-    const question = /^\s*"\{BKIT\}" counters progress .*$/m.exec(WORKFLOW)?.[0];
+    f.vars.LOOP_POINT = "fix";
+    f.vars.LOOP_ATTEMPT = "2";
+    f.vars.LOOP_MAX = "2";
+    const question = /^\s*"\{BKIT\}" decisions counts --loop=.*$/m.exec(WORKFLOW)?.[0];
     expect(question).toBeTruthy();
     const progress = f.runLine(String(question).trim());
     expect(progress.code).toBe(0);
-    expect(progress.json).toMatchObject({ counts: "2 → ?", trend: "unknown" });
-    expect(progress.json.recommend).not.toBe("stop");
+    expect(progress.json).toMatchObject({ askNow: false, trend: "unknown" });
+    expect(String(progress.json.show)).toContain("Failures per test round: 2 → ?");
   });
 
   it("finishes replacement CI evidence with the unchanged debug run number", () => {
diff --git a/.bkit/core/engine/audits/workflows/question-option-format.test.ts b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
index db401a722..27565df7b 100644
--- a/.bkit/core/engine/audits/workflows/question-option-format.test.ts
+++ b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
@@ -19,10 +19,14 @@
  */
 
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 
 import { describe, expect, it } from "vitest";
 
+import { runCommand } from "../../commands/lib";
+import { COMMANDS } from "../../commands/registry";
+
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 
 const WORKFLOWS = ".bkit/core/workflows";
@@ -708,20 +712,46 @@ describe("question option format: the debug questions in the shared shape", () =
   const step2 = () => section(workflow("bkit-debug"), /Step 2 — Worktree Setup/);
   const branchQuestion = () => bulletFrom(step1(), /Q1 — Branch/, 0) || step1();
 
-  it("bkit-debug: the loop question gives each option its effect and the recommendation a reason", () => {
-    const step = loop();
-    expect(step).toMatch(/B\) Try again — \S/);
-    expect(step).toMatch(/Recommended: A\) Stop — \S/);
-  });
-
-  it("bkit-debug: the loop question's recommendation reason matches its trigger", () => {
-    const step = loop();
-    expect(step).toMatch(
-      /`LOOP_LIMIT` = true[\s\S]{0,300}?Recommended: A\) Stop — the attempts set aside for this are used up/,
-    );
-    expect(step).toContain(
-      "Recommended: A) Stop — the attempts so far have not brought the failures down through a code change",
-    );
+  /** The `show` lines `decisions counts --loop=` prints for a soak loop with the given attempt. */
+  const loopShow = async (attempt: number) => {
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-loop-q-"));
+    try {
+      fs.writeFileSync(path.join(dir, "status.jsonl"), "");
+      const out: string[] = [];
+      const code = await runCommand(
+        [
+          "decisions",
+          "counts",
+          "--loop=soak",
+          `--file=${path.join(dir, "status.jsonl")}`,
+          `--attempt=${attempt}`,
+          "--max=2",
+          "--json",
+        ],
+        COMMANDS,
+        { classicVerbs: new Set(), cwd: dir, io: { stdout: (t) => out.push(t), stderr: () => {} } },
+      );
+      expect(code).toBe(0);
+      return (JSON.parse(out.join("")) as { show: string[] }).show.join("\n");
+    } finally {
+      fs.rmSync(dir, { recursive: true, force: true });
+    }
+  };
+
+  it("bkit-debug: the loop question gives each option its effect and the recommendation a reason", async () => {
+    expect(loop()).toMatch(/`LOOP_SHOW` word for word/);
+    const shown = await loopShow(3);
+    expect(shown).toMatch(/A\) Stop — \S/);
+    expect(shown).toMatch(/B\) Try again — \S/);
+    expect(shown).toMatch(/Recommended: A\) Stop — \S/);
+    expect(shown).toContain("Default if unanswered:");
+  });
+
+  it("bkit-debug: the loop question's recommendation reason matches its trigger", async () => {
+    const limit = await loopShow(3);
+    expect(limit).toContain("Recommended: A) Stop — the attempts set aside for this are used up");
+    const stuck = await loopShow(1);
+    expect(stuck).toContain("**Q1 — Soak:** The fix attempts are used up.");
   });
 
   it("bkit-debug: the branch check asks a formatted question", () => {
diff --git a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
index a1cc40f5e..b34d2b1b5 100644
--- a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
@@ -408,7 +408,7 @@ describe("choices taken without the owner reach the summary (headless, built CLI
       PAUSE_POINT: "build.challenge",
       LOOP_POINT: "fix",
       LOOP_ARTIFACT: `${LOG_REL}/debug-loop-1.md`,
-      LOOP_TREND_LINE: "progress is stuck: the same two tests keep failing",
+      LOOP_TREND: "progress is stuck: the same two tests keep failing",
       PUBLISH: "false",
       BRANCH: `feat/${WF_FID}`,
       PR_NUMBER: "7",
@@ -497,9 +497,7 @@ describe("choices taken without the owner reach the summary (headless, built CLI
     runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" decisions record --file='));
     startRun("build");
     write(`${LOG_REL}/build-decision-1-1.md`, DECISION_MD);
-    runLine(
-      `"{BKIT}" decisions counts --decision=${LOG_REL}/build-decision-1-1.md --source-changed=false`,
-    );
+    runLine(`"{BKIT}" decisions counts --decision=${LOG_REL}/build-decision-1-1.md`);
     runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=headless'));
   }
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index d357f85ed..b06d43f47 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -12,7 +12,7 @@ import { callWords, stepSections } from "../../checks/status-holes";
 import { COMMANDS } from "../../commands/registry";
 import { parseFindings } from "../../commands/workflow/challenge";
 import { BRIEF_SECTIONS } from "../../commands/workflow/context";
-import { WORKFLOW_STEPS } from "../../commands/workflow/step-table";
+import { DECISION_ROUTES, WORKFLOW_STEPS } from "../../commands/workflow/step-table";
 import { applyCodexSkill } from "../../install/modules/codex";
 import { applyAntigravitySkill, applyOpencodeCommand, applyT1, applyT2 } from "../../render/hosts";
 import * as trackersMod from "../../render/trackers";
@@ -634,13 +634,12 @@ describe("resume facts", () => {
   it("build re-runs a red gate pause instead of asking it", () => {
     const text = workflow("build");
     const resume = bulletBlock(text, "Resume");
-    expect(resume).toContain("decisions apply --by=rerun");
+    expect(resume).toContain("`decisions route` block with `--rerun` added");
+    expect(resume).not.toContain("decisions apply --by=rerun");
     expect(resume).toContain("`gateRerun` = true");
     expect(resume).toContain("steps finish");
-    expect(resume.indexOf("steps finish")).toBeLessThan(
-      resume.indexOf("decisions apply --by=rerun"),
-    );
-    expect(resume).toContain("counters grant");
+    expect(resume.indexOf("`decisions route` block")).toBeLessThan(resume.indexOf("steps finish"));
+    expect(resume).not.toContain("counters grant");
   });
 
   it("resume takes every pause returned by the engine, including a readable uncounted legacy pause", () => {
@@ -697,14 +696,15 @@ describe("resume facts", () => {
     },
   );
 
-  it("the Decision Pause holds rerunFrom from decisions counts", () => {
+  it("the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route", () => {
     const pause = section(workflow("build"), /Decision Pause/);
     const step2 = pause.slice(pause.indexOf("\n2. "), pause.indexOf("\n3. "));
     const counts = step2.indexOf('"{BKIT}" decisions counts');
-    const hold = step2.indexOf("`rerunFrom` as `RERUN_FROM`");
+    const hold = step2.indexOf("`show` as `PAUSE_SHOW`");
     expect(counts).toBeGreaterThanOrEqual(0);
     expect(hold).toBeGreaterThan(counts);
     expect(step2.slice(counts, hold)).toContain("latest `decisions counts` (ordinary)");
+    expect(step2).not.toContain("RERUN_FROM");
   });
 
   it("each ordinary pause replaces its display and route after its final successful check", () => {
@@ -721,45 +721,34 @@ describe("resume facts", () => {
     expect(step2.slice(hold)).toContain(
       "`decisions counts` (ordinary) or `decisions check` (resume)",
     );
-    expect(step2.slice(hold)).toMatch(
-      /empty or null.*`rerunFrom` as `RERUN_FROM` and `show` as `PAUSE_SHOW`/,
-    );
+    expect(step2.slice(hold)).toMatch(/`show` as `PAUSE_SHOW`, empty when null/);
     const ask = pause.slice(pause.indexOf("\n4. Ask the owner"), pause.indexOf("\n5. "));
     expect(ask).toMatch(/word for word[^\n]*`PAUSE_SHOW`/);
     expect(ask).not.toMatch(/after repair|decisions counts/);
   });
 
-  it("a Try again on a gate-only verify or holistic pause takes the Gate rerun route before the fix-round routes", () => {
+  it("a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route", () => {
     const pause = section(workflow("build"), /Decision Pause/);
-    const routes = pause.slice(pause.indexOf("\n7. Route"), pause.indexOf("\n8. "));
-    const lines = routes.split("\n");
-    const gate = lines.findIndex((line) => /`retry`.*`RERUN_FROM`/.test(line));
-    const fix = lines.findIndex((line) => line.includes("`DECISION_ROUTE` = `fix`"));
-    const verify = lines.findIndex((line) => /`retry`.*`From: verify`/.test(line));
-    const holistic = lines.findIndex((line) => /`retry`.*`From: holistic`/.test(line));
-    expect(gate).toBeGreaterThan(fix);
-    expect(verify).toBeGreaterThan(gate);
-    expect(holistic).toBeGreaterThan(gate);
-    expect(lines[gate]).toContain("`verify`");
-    expect(lines[gate]).toContain("`holistic`");
-    expect(lines[gate]).toContain("Pending takeovers");
-    expect(lines[gate]).toMatch(/Gate rerun\*\* step 5/);
-    expect(lines[verify]).toContain("Step 9");
-    expect(lines[holistic]).toContain("Step 10 sub-step 9");
-    expect(routes).toMatch(/`DECISION_ROUTE` = `retry` → Step 13/);
+    const jump = pause.slice(pause.indexOf("Go to Step `ROUTE_NUMBER`"), pause.indexOf("\n7. "));
+    const lines = jump.split("\n");
+    const verify = lines.find((line) => /`rerunFrom` = `verify`/.test(line))!;
+    const holistic = lines.find((line) => /`rerunFrom` = `holistic`/.test(line))!;
+    expect(verify).toContain("Pending takeovers");
+    expect(verify).toMatch(/`VERIFY_VERDICT` = PASS[^\n]*Step 8 sub-step 8/);
+    expect(holistic).toContain("Pending takeovers");
+    expect(holistic).toMatch(/`HOLISTIC_VERDICT` = PASS[^\n]*Step 10 sub-step 5/);
+    expect(jump).toMatch(/\*\*Else\*\* → the printed step and sub-step/);
     const resume = bulletBlock(workflow("build"), "Resume");
-    expect(resume).toMatch(/`rerunFrom` = `verify` → [^\n]*Step 8 sub-step 8/);
-    expect(resume).toMatch(/`rerunFrom` = `holistic` → [^\n]*Step 10 sub-step 5/);
+    expect(resume).toContain("`--rerun` added");
+    expect(resume).toMatch(/then its jump/);
   });
 
-  it("a resumed counted pause restores RERUN_FROM before owner-answer routing", () => {
+  it("a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing", () => {
     const resume = bulletBlock(workflow("build"), "Resume");
     const open = resume.slice(0, resume.indexOf("**Gate rerun:**"));
-    const hold = open.indexOf("`rerunFrom` as `RERUN_FROM`");
-    const answer = open.lastIndexOf("Decision Pause** step 3");
-    expect(hold).toBeGreaterThanOrEqual(0);
-    expect(answer).toBeGreaterThan(hold);
-    expect(open.slice(0, hold)).not.toMatch(/`counted` = false/);
+    expect(open).not.toContain("RERUN_FROM");
+    expect(open.lastIndexOf("Decision Pause** step 3")).toBeGreaterThan(0);
+    expect(open).toMatch(/`gateRerun` = true → the \*\*Gate rerun\*\* steps below/);
   });
 
   it("a repaired pause uses the successful check's route and word-for-word loop display", () => {
@@ -816,11 +805,10 @@ describe("resume facts", () => {
     const line = bulletBlock(workflow("build"), "Resume");
     expect(line).toContain('"{BKIT}" status resume --workflow=build --file="{STATUS}"');
     expect(line).toContain("`gateRerun`");
-    expect(line).toContain("`rerunFrom`");
-    // Each place the engine can name has its own target.
-    expect(line).toMatch(/`rerunFrom` = `verify` → [^;]*Step 8 sub-step 8/);
-    expect(line).toMatch(/`rerunFrom` = `holistic` → [^;]*Step 10 sub-step 5/);
-    expect(line).toMatch(/\*\*Else\*\* → Step 12, the tests gate/);
+    expect(line).toContain("`verificationRecovery`");
+    // The Gate rerun steps ask the engine for the target and share the pause's jumps.
+    expect(line).toContain("`decisions route` block with `--rerun` added");
+    expect(line).not.toContain("RERUN_FROM");
   });
 });
 
@@ -1113,20 +1101,15 @@ describe("build", () => {
     const finish = commandLines(pause, "steps finish");
     expect(finish).toHaveLength(1);
     expect(finish[0]).toContain("--field=route={DECISION_ROUTE}");
-    for (const route of [
-      "`DECISION_ROUTE` = `fix`",
-      "`DECISION_ROUTE` = `verify`",
-      "`DECISION_ROUTE` = `tests`",
-    ])
-      expect(pause, route).toContain(route);
-    expect(pause.indexOf("`DECISION_ROUTE` = `fix`")).toBeLessThan(pause.indexOf("--field=route="));
+    // The engine prints the route to record; the workflow holds it and records it once.
+    expect(pause).toContain("Hold `record` as `DECISION_ROUTE`");
+    expect(pause.indexOf("decisions route --file=")).toBeLessThan(pause.indexOf("--field=route="));
   });
 
   it("the last allowed challenge round never runs another", () => {
     const pause = section(build, /Decision Pause/);
-    expect(pause).toContain(
-      "`CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true",
-    );
+    expect(pause).toContain("`challengeRound` as `CHALLENGE_ROUND`");
+    expect(pause).toContain("`challengeDone` as `CHALLENGE_DONE`");
     expect(section(build, /Step 11 — Build Challenge/)).toContain(
       '"{BKIT}" counters max --point=build.challenge',
     );
@@ -1477,7 +1460,7 @@ describe("build", () => {
     expect(step10).not.toContain("`DECISION_ROUTE`");
     const pause = section(build, /Decision Pause/);
     expect(pause).toMatch(/--base-check="\{OUTBOX\}\/base-check\.json"` \(base check ran\)/);
-    expect(pause).toMatch(/decisions skip[\s\S]*exit 0 → `DECISION_ROUTE` = `continue`/);
+    expect(pause).toMatch(/decisions route --file=[\s\S]*`DECISION_ROUTE`/);
   });
 
   it("the Decision Pause reads a red holistic gate's log for the base check", () => {
@@ -2976,36 +2959,28 @@ describe("fix loops ask only when the last round made no progress", () => {
     expect(step12).toContain("**Else** → Step 13");
   });
 
-  it("debug takes a further fix or soak attempt without asking unless the trend is stuck or worse", () => {
+  it("debug takes a further fix or soak attempt without asking unless the engine says askNow", () => {
     const loop = section(workflow("debug"), /Loop Question/);
-    expect(commandLines(loop, "counters progress").map((l) => l.trim())).toEqual([
-      '"{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}',
+    expect(commandLines(loop, "decisions counts").map((l) => l.trim())).toEqual([
+      '"{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}',
     ]);
-    expect(loop).toContain(
-      "**If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` →",
-    );
+    expect(loop).toContain("**If** `LOOP_ASK_NOW` = false → `LOOP_ROUTINE` = true → step 2.");
     const step3 = section(workflow("debug"), /Step 3 — Run Tests/);
-    expect(step3).toContain("`LOOP_POINT` = `fix`, `LOOP_FIX` = `debug-failure-remediate`");
-    expect(step3).toContain("`LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`");
+    expect(step3).toContain("`LOOP_POINT` = `fix` → **Loop Question**");
+    expect(step3).toContain("`LOOP_POINT` = `soak` → **Loop Question**");
   });
 
-  it("debug Loop Question states the engine's trend line, never a fixed claim", () => {
+  it("debug Loop Question shows the engine's lines word for word, never a fixed claim", () => {
     const loop = section(workflow("debug"), /Loop Question/);
-    expect(loop).toContain("`trendLine` as `LOOP_TREND_LINE`");
-    const questions = loop.split("\n").filter((l) => l.includes("**Q1 — "));
-    expect(questions.length).toBeGreaterThanOrEqual(4);
-    for (const q of questions) {
-      expect(q, q).toContain("{LOOP_TREND_LINE}");
-    }
-    expect(loop).toMatch(/taken without asking \([^\n]*\{LOOP_TREND_LINE\}/);
+    expect(loop).toContain("`show` as `LOOP_SHOW`");
+    expect(loop).toMatch(/`LOOP_SHOW` word for word/);
+    expect(loop).toMatch(/taken without asking \([^\n]*\{LOOP_TREND\}/);
   });
 
-  it("debug Loop Question at the used-up soak limit states the trend line", () => {
+  it("debug Loop Question grants soak one more allowance on Try again at the used-up limit", () => {
     const loop = section(workflow("debug"), /Loop Question/);
-    expect(loop).toMatch(
-      /`LOOP_LIMIT` = true.*\*\*Q1 — Soak:\*\* The soak attempts are used up[^\n]*\{LOOP_TREND_LINE\}/,
-    );
-    expect(loop).toContain("`Recommended: A) Stop — the attempts set aside for this are used up`");
+    expect(loop).toMatch(/`Try again` \*\*and\*\* `LOOP_LIMIT` = true/);
+    expect(loop).toContain("counters grant --name=SOAK_ATTEMPT");
   });
 
   it("ship asks the Merge Question only when the merge attempts are used up", () => {
@@ -3140,74 +3115,30 @@ describe("build publish ending", () => {
 
 describe("build Decision Pause continue route", () => {
   const pause = () => section(workflow("build"), /Decision Pause/);
-  /** The line number and text of the rule that sets `DECISION_ROUTE` to `route`. */
-  const routeRule = (text: string, route: string) => {
-    const lines = text.split("\n");
-    const at = lines.findIndex((l) => l.includes(`\`DECISION_ROUTE\` = \`${route}\``));
-    expect(at, `no rule setting DECISION_ROUTE = ${route}`).toBeGreaterThanOrEqual(0);
-    return { at, line: lines.at(at) ?? "" };
-  };
-  /** The routing lines of step 7 that mention `continue`, continuation lines joined. */
-  const continueRoutes = (text: string) =>
-    text
-      .slice(text.indexOf("7. Route"))
-      .replace(/\\\n\s*/g, " ")
-      .split("\n")
-      .filter((l) => l.includes("`continue`"));
-
-  it("a verify or holistic pause routes continue before the verify and holistic re-runs", () => {
-    const text = pause();
-    const cont = routeRule(text, "continue");
-    expect(cont.at).toBeGreaterThan(routeRule(text, "retry").at);
-    expect(cont.at).toBeLessThan(routeRule(text, "holistic").at);
-    expect(cont.at).toBeLessThan(routeRule(text, "verify").at);
-  });
 
-  it("the Decision Pause continue route is taken only through decisions skip", () => {
+  it("the Decision Pause takes the continue route only through decisions route", () => {
     const text = pause();
-    const skip = commandLines(text, "decisions skip");
-    expect(skip).toHaveLength(1);
-    expect(skip[0]).toContain(
-      'decisions skip --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"',
+    const route = commandLines(text, "decisions route");
+    expect(route).toHaveLength(1);
+    expect(route[0]).toContain(
+      'decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"',
     );
-    const lines = text.split("\n");
-    const call = lines.findIndex((l) => l.includes('"{BKIT}" decisions skip'));
-    const cont = routeRule(text, "continue");
-    // The route is set on the skip's exit 0, right below the call.
-    expect(cont.at).toBeGreaterThan(call);
-    expect(cont.line).toMatch(/exit 0 → `DECISION_ROUTE` = `continue`/);
-    expect(lines.slice(call, call + 8).join("\n")).toMatch(/exit 1 →[^\n]*re-run/);
+    expect(text).not.toContain("decisions skip");
     // The conditions live in the engine, not in the prose.
     expect(text).not.toMatch(/no `Gate: FAIL` header/);
     expect(text).not.toMatch(/holds `Source changed: false` \(read from the file/);
   });
 
-  it("continue sends holistic to Step 11 and verify to the decision tick then Step 7", () => {
-    const routes = continueRoutes(pause()).join("\n");
-    expect(routes).toMatch(/holistic[^\n]*Step 11/);
-    expect(routes).toMatch(/verify[^\n]*tasks tick[^\n]*Step 7/);
-  });
-
-  it("the continue decision tick runs before the build-decision row is recorded", () => {
+  it("the engine ticks the accepted tasks before the build-decision row is recorded", () => {
     const lines = pause().split("\n");
-    const tick = lines.findIndex((l) => /tasks tick[^\n]*--decision=/.test(l));
+    const route = lines.findIndex((l) => l.includes('"{BKIT}" decisions route'));
     const record = lines.findIndex((l) =>
       l.includes("steps finish --workflow=build --step=build-decision"),
     );
-    expect(tick, "no tasks tick --decision line").toBeGreaterThanOrEqual(0);
+    expect(route, "no decisions route line").toBeGreaterThanOrEqual(0);
     expect(record, "no build-decision steps finish line").toBeGreaterThanOrEqual(0);
-    expect(tick).toBeLessThan(record);
-  });
-
-  it("the holistic continue tick runs without --group before the build-decision row is recorded", () => {
-    const lines = pause().split("\n");
-    const tick = lines.findIndex((l) => /"\{BKIT\}" tasks tick --plan="[^"]*" --decision=/.test(l));
-    const record = lines.findIndex((l) =>
-      l.includes("steps finish --workflow=build --step=build-decision"),
-    );
-    expect(tick, "no holistic tasks tick --decision line").toBeGreaterThanOrEqual(0);
-    expect(tick).toBeLessThan(record);
-    expect(lines.slice(Math.max(0, tick - 4), tick).join("\n")).toContain("From: holistic");
+    expect(route).toBeLessThan(record);
+    expect(lines.slice(route, route + 8).join("\n")).toMatch(/Exit 6[^\n]*\*\*Failure Path\*\*/);
   });
 
   it("both VERIFY_GAPS lists title an item Task {N} for the decision tick", () => {
@@ -3217,25 +3148,10 @@ describe("build Decision Pause continue route", () => {
     );
   });
 
-  it("a verify or holistic decision file records Source changed and a resume holds it", () => {
-    const text = pause().replace(/\\\n\s*/g, " ");
-    expect(text).toContain("--source-changed={SOURCE_CHANGED}");
-    const headerLines = text
-      .split("\n")
-      .filter((l) => l.includes("--source-changed={SOURCE_CHANGED}"));
-    expect(headerLines.join("\n")).toMatch(/verify/);
-    expect(headerLines.join("\n")).toMatch(/holistic/);
-    const resume = bulletBlock(workflow("build"), "Resume");
-    expect(resume).toMatch(/`sourceChanged` as `SOURCE_CHANGED`/);
-  });
-
-  it("the continue decision tick routes a non-zero exit to the Failure Path", () => {
-    const verifyRoute = continueRoutes(pause())
-      .filter((l) => /From: verify/.test(l))
-      .join("\n");
-    expect(verifyRoute).not.toBe("");
-    expect(verifyRoute).toMatch(/non-zero|exit/i);
-    expect(verifyRoute).toContain("Failure Path");
+  it("a verify or holistic decision file leaves Source changed to the engine", () => {
+    const build = workflow("build");
+    expect(build).not.toContain("SOURCE_CHANGED");
+    expect(build).not.toContain("--source-changed");
   });
 });
 
@@ -3247,7 +3163,8 @@ describe("questions never re-run a check without a change", () => {
       const offered = [...workflow(name).matchAll(/^[ \t]*[A-Z]\) ([^\n]+?) — /gm)].map((m) =>
         String(m[1]).trim(),
       );
-      expect(offered.length, `${name} has no option lines`).toBeGreaterThan(0);
+      // Debug's loop options come from `decisions counts --loop`, so its text lists none.
+      if (name === "ship") expect(offered.length, `${name} has no option lines`).toBeGreaterThan(0);
       expect(
         offered.filter((o) => !allowed.has(o)),
         `${name} offers an unexpected answer`,
@@ -3406,14 +3323,16 @@ describe("build planned-test takeovers", () => {
     const step10 = stepBody(build, /Step 10 — Plan Verify Holistic/);
     expect(step10).not.toContain("§ Pending takeovers");
     expect(step10).not.toContain("re-run Step 10");
-    expect(build).toContain(
-      "- **If** `DECISION_ROUTE` = `holistic` → Step 7, which runs a takeover group",
+    // The engine routes a holistic pause to Step 7 while a takeover task is unticked.
+    expect(section(build, /Decision Pause/)).toContain(
+      "a printed Step 7 runs a takeover group's code first",
     );
-    // A resumed gate re-run records the pending takeover's tests before the gate runs.
-    const resume = bulletBlock(build, "Resume");
-    const rerun = resume.slice(resume.indexOf("`gateRerun` = true"));
-    expect(rerun.indexOf("§ Pending takeovers")).toBeGreaterThan(-1);
-    expect(rerun.indexOf("§ Pending takeovers")).toBeLessThan(rerun.indexOf("decisions apply"));
+    // A gate re-run records the pending takeover's tests before the gate runs.
+    const jump = section(build, /Decision Pause/)
+      .split("\n")
+      .filter((l) => /`rerunFrom` = /.test(l));
+    expect(jump).toHaveLength(2);
+    for (const line of jump) expect(line).toContain("run § Pending takeovers");
   });
 });
 
@@ -3592,3 +3511,116 @@ describe("plan conversion goal sections", () => {
       expect(step3, `step 3 names ## ${name}`).toContain(`## ${name}`);
   });
 });
+
+describe("Decision Pause routing and Debug loop questions live in the engine", () => {
+  const ROUTE_ARGS =
+    'decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"';
+  /** The index's `#### Decision Pause` section: its heading to the next `#### ` or `### ` heading. */
+  const indexSection = (index: string) => {
+    const lines = index.split("\n");
+    const start = lines.findIndex((l) => l === "#### Decision Pause");
+    const end = lines.findIndex((l, i) => i > start && /^#{3,4} /.test(l));
+    return lines.slice(start, end).join("\n");
+  };
+  const conditionLines = (text: string) =>
+    text.split("\n").filter((l) => /\*\*(?:If|Else)\*\*/.test(l)).length;
+
+  it("bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed", () => {
+    const build = workflow("build");
+    const pause = section(build, /Decision Pause/);
+    expect(pause).toContain(ROUTE_ARGS);
+    expect(pause).not.toContain("decisions skip");
+    expect(pause).not.toContain("tasks tick");
+    expect(pause).not.toContain("counters grant");
+    expect(build).not.toContain("--source-changed");
+    // The route the engine prints is held, and the gate re-run jumps keep their PASS holds.
+    expect(pause).toMatch(/`DECISION_ROUTE`/);
+    expect(pause).toMatch(
+      /`VERIFY_VERDICT` = `?PASS`?[^\n]*(?:sub-step 8)|(?:sub-step 8)[^\n]*`VERIFY_VERDICT` = `?PASS/,
+    );
+    expect(pause).toMatch(
+      /`HOLISTIC_VERDICT` = `?PASS`?[^\n]*(?:sub-step 5)|(?:sub-step 5)[^\n]*`HOLISTIC_VERDICT` = `?PASS/,
+    );
+    // No prose route table: no line picks a step from the route and `From:`.
+    const table = pause
+      .split("\n")
+      .filter((l) =>
+        /`DECISION_ROUTE` = `(?:retry|continue|verify|holistic|summary)`.*Step \d+/.test(l),
+      );
+    expect(table).toEqual([]);
+    // Resume's Gate rerun asks the engine for the route too.
+    expect(bulletBlock(build, "Resume")).toContain("decisions route");
+    expect(bulletBlock(build, "Resume")).not.toMatch(/with no `counters grant`/);
+  });
+
+  it("bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table", () => {
+    const pause = section(workflow("build"), /Decision Pause/);
+    expect(conditionLines(pause)).toBeLessThan(72);
+    expect(conditionLines(pause)).toBeLessThan(76);
+    // The engine's table holds every route the prose used to list.
+    expect(Object.keys(DECISION_ROUTES.build!.routes).sort()).toEqual([
+      "continue",
+      "fix",
+      "holistic",
+      "retry",
+      "summary",
+      "tests",
+      "verify",
+    ]);
+    // The workflow index no longer lists the routes: it names the command and the table.
+    const index = fs.readFileSync(
+      path.join(REPO_ROOT, ".bkit", "core", ".bkit", "workflows.md"),
+      "utf-8",
+    );
+    const decisionSection = indexSection(index);
+    expect(decisionSection).toContain("decisions route");
+    expect(decisionSection).toContain("DECISION_ROUTES");
+    expect(decisionSection).not.toContain("--source-changed");
+    expect(decisionSection).not.toMatch(/`continue`[^\n]*Step 11|Step 15[^\n]*`summary`/);
+  });
+
+  it("bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options", () => {
+    const debug = workflow("debug");
+    const loop = section(debug, /Loop Question/);
+    expect(loop).toContain(
+      'decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}',
+    );
+    expect(loop).not.toContain("counters progress");
+    expect(loop).not.toContain("**Q1 —");
+    expect(debug).not.toContain("LOOP_FIX");
+    // The wait the question records stays as it was.
+    expect(loop).toContain("--type=owner-pause --field=reason=loop");
+    // Every answer the debug workflow offers still changes something.
+    const allowed = new Set(["Stop", "Try again"]);
+    const offered = [...loop.matchAll(/^[ \t]*[A-Z]\) ([^\n]+?) — /gm)].map((m) =>
+      String(m[1]).trim(),
+    );
+    expect(offered.filter((o) => !allowed.has(o))).toEqual([]);
+  });
+
+  it("bkit-build resumes missing verification commits through full verification and fresh verdicts", () => {
+    const build = workflow("build");
+    const resume = bulletBlock(build, "Resume");
+    const pause = section(build, /Decision Pause/);
+    // Resume reads the signal before any open-decision branch; the pause before it asks or answers.
+    expect(resume).toContain("verificationRecovery");
+    expect(resume.indexOf("verificationRecovery")).toBeLessThan(
+      resume.indexOf("**Open decision:**"),
+    );
+    expect(pause).toContain("verificationRecovery");
+    expect(pause.indexOf("verificationRecovery")).toBeLessThan(
+      pause.indexOf("decisions apply --by=owner"),
+    );
+    // The recovery path runs the full check from its first sub-step and never answers the old pause.
+    const lines = build.split("\n").filter((l) => l.includes("verificationRecovery"));
+    expect(lines.length).toBeGreaterThanOrEqual(2);
+    for (const line of lines) {
+      expect(line).toMatch(/sub-step 1/);
+      expect(line).not.toMatch(/--rerun|apply --by=rerun|decisions skip/);
+      expect(line).not.toMatch(/synthes/i);
+    }
+    // The saved verdicts and the gate-only holds stay with the gate-only path.
+    expect(build).toMatch(/fresh|newly recorded/i);
+    expect(resume).toMatch(/decisions route --rerun|--rerun/);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 412b766d2..53b5a7afc 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -33,6 +33,7 @@ import {
 } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
+import { checkoutOf, SOURCE_PATHS, supersededDecisionNumber } from "./open-decision.js";
 import { headlessRun } from "./runtime.js";
 import {
   CommandError,
@@ -76,14 +77,6 @@ export function askSetting(cwd: string, point: AskPoint): AskSetting {
   return readBkitConfig(checkoutRoot(cwd)).asks[point];
 }
 
-/** Paths a fix round's code change is judged on: everything but plan logs and ledgers. */
-const SOURCE_PATHS = [
-  ".",
-  ":(exclude)docs/plans",
-  ":(exclude)docs/*.jsonl",
-  ":(exclude).bkit/*.jsonl",
-];
-
 /** Exit code: `--position=current` found no row — the step's own row is missing. */
 export const EXIT_NO_OWN_ROW = 4;
 
@@ -301,13 +294,6 @@ function derivedRows(ctx: RunContext): number {
   return typedRowCount(statusFile(ctx), String(ctx.flags.workflow), type);
 }
 
-/** The checkout a status.jsonl under `docs/plans/` belongs to; `cwd` when it is elsewhere. */
-function checkoutOf(file: string, cwd: string): string {
-  const abs = path.resolve(cwd, file);
-  const at = abs.lastIndexOf(`${path.sep}docs${path.sep}plans${path.sep}`);
-  return at < 0 ? cwd : abs.slice(0, at);
-}
-
 export type LoopTrend = "first-round" | "closing" | "stuck" | "worse" | "unknown";
 
 /**
@@ -551,32 +537,81 @@ function pointLimit(
   ctx: RunContext,
 ): { point: AskPoint; max: number; ask: boolean; out: Record<string, unknown> } | undefined {
   if (ctx.flags.point === undefined) return undefined;
-  const point = askPoint(String(ctx.flags.point));
   const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
-  const frozen = inRun
-    ? frozenAskSetting(statusFile(ctx), String(ctx.flags.workflow), point)
-    : undefined;
-  const setting = frozen ?? askSetting(ctx.cwd, point);
-  const grants = inRun
-    ? grantCount(
-        statusFile(ctx),
-        String(ctx.flags.workflow),
-        point,
-        positiveInt(ctx.flags.group, "group"),
-        ctx.flags.allRuns === true,
-      )
-    : 0;
+  return limitOf({
+    cwd: ctx.cwd,
+    point: askPoint(String(ctx.flags.point)),
+    run: inRun ? { file: statusFile(ctx), workflow: String(ctx.flags.workflow) } : undefined,
+    group: inRun ? positiveInt(ctx.flags.group, "group") : undefined,
+    allRuns: ctx.flags.allRuns === true,
+  });
+}
+
+function limitOf(o: {
+  cwd: string;
+  point: AskPoint;
+  run: { file: string; workflow: string } | undefined;
+  group: number | undefined;
+  allRuns: boolean;
+}): { point: AskPoint; max: number; ask: boolean; out: Record<string, unknown> } {
+  const { point, run } = o;
+  const frozen = run ? frozenAskSetting(run.file, run.workflow, point) : undefined;
+  const setting = frozen ?? askSetting(o.cwd, point);
+  const grants = run ? grantCount(run.file, run.workflow, point, o.group, o.allRuns) : 0;
   return {
     point,
     max: setting.max * (1 + grants),
-    ask: setting.ask && !headlessRun(ctx.cwd),
+    ask: setting.ask && !headlessRun(o.cwd),
     out: {
       limitsFrom: frozen ? "run" : "package.json",
-      ...(inRun ? { grants, allowance: setting.max } : {}),
+      ...(run ? { grants, allowance: setting.max } : {}),
     },
   };
 }
 
+/**
+ * One more full allowance for a loop whose limit is used up, after the owner chose to go on:
+ * appends the `allowance-granted` row and reports it. A value below the limit, or `ask` off,
+ * grants nothing, so a repeat call after a grant grants nothing again.
+ */
+export function grantLoopAllowance(o: {
+  cwd: string;
+  file: string;
+  workflow: string;
+  point: AskPoint;
+  value: number;
+  group?: number;
+  allRuns?: boolean;
+}): { granted: boolean; reason: string | null; max: number; grants: number } {
+  const limit = limitOf({
+    cwd: o.cwd,
+    point: o.point,
+    run: { file: o.file, workflow: o.workflow },
+    group: o.group,
+    allRuns: o.allRuns === true,
+  });
+  const grants = Number(limit.out.grants);
+  if (!limit.ask) return { granted: false, reason: "ask-off", max: limit.max, grants };
+  if (o.value < limit.max) return { granted: false, reason: "below-limit", max: limit.max, grants };
+  fs.appendFileSync(
+    o.file,
+    appendLine({
+      type: ALLOWANCE_ROW,
+      workflow: o.workflow,
+      at: statusTimestamp(),
+      point: o.point,
+      ...(o.group === undefined ? {} : { group: o.group }),
+      value: o.value,
+    }),
+  );
+  return {
+    granted: true,
+    reason: null,
+    max: limit.max + Number(limit.out.allowance),
+    grants: grants + 1,
+  };
+}
+
 /** The flags route and grant share: the counter's value, and the limit it is compared to. */
 const VALUE_FLAGS = [
   { name: "name", type: "string", required: true, help: "counter name, for the log line" },
@@ -656,7 +691,20 @@ export const countersCommand: CommandSpec = {
           );
           return EXIT_NO_OWN_ROW;
         }
-        ctx.emit({ value: position === "next" ? count + 1 : count, count });
+        let value = position === "next" ? count + 1 : count;
+        if (
+          position === "next" &&
+          ctx.flags.step === "build-decision" &&
+          ctx.flags.workflow === "build"
+        ) {
+          const file = statusFile(ctx);
+          const run = runNumber(readRuns(file), "build");
+          value = Math.max(
+            value,
+            supersededDecisionNumber(path.dirname(file), checkoutRoot(ctx.cwd), "build", run) + 1,
+          );
+        }
+        ctx.emit({ value, count });
         return EXIT.OK;
       },
     },
@@ -755,30 +803,37 @@ export const countersCommand: CommandSpec = {
         const file = statusFile(ctx);
         if (!fs.existsSync(file)) throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
         const value = counterValue(ctx);
-        const limit = pointLimit(ctx)!;
-        const grants = Number(limit.out.grants);
-        const refuse = (reason: string) => {
-          ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${reason})`);
-          ctx.emit({ granted: false, reason, value, max: limit.max, grants });
-          return EXIT.NO;
-        };
-        if (!limit.ask) return refuse("ask-off");
-        if (value < limit.max) return refuse("below-limit");
         const group = positiveInt(ctx.flags.group, "group");
-        const row = {
-          type: ALLOWANCE_ROW,
+        const result = grantLoopAllowance({
+          cwd: ctx.cwd,
+          file,
           workflow: String(ctx.flags.workflow),
-          at: statusTimestamp(),
-          point: limit.point,
-          ...(group === undefined ? {} : { group }),
+          point: askPoint(String(ctx.flags.point)),
           value,
-        };
-        fs.appendFileSync(file, appendLine(row));
-        const max = limit.max + Number(limit.out.allowance);
+          group,
+          allRuns: ctx.flags.allRuns === true,
+        });
+        if (!result.granted) {
+          ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${result.reason})`);
+          ctx.emit({
+            granted: false,
+            reason: result.reason,
+            value,
+            max: result.max,
+            grants: result.grants,
+          });
+          return EXIT.NO;
+        }
         ctx.log(
-          `counter ${String(ctx.flags.name)}: one more allowance for ${limit.point}, max=${max}`,
+          `counter ${String(ctx.flags.name)}: one more allowance for ${String(ctx.flags.point)}, max=${result.max}`,
         );
-        ctx.emit({ granted: true, reason: null, value, max, grants: grants + 1 });
+        ctx.emit({
+          granted: true,
+          reason: null,
+          value,
+          max: result.max,
+          grants: result.grants,
+        });
         return EXIT.OK;
       },
     },
@@ -963,7 +1018,20 @@ export const countersCommand: CommandSpec = {
           String(ctx.flags.workflow),
           String(ctx.flags.type),
         );
-        ctx.emit({ value: position === "next" ? count + 1 : count, count });
+        let value = position === "next" ? count + 1 : count;
+        if (
+          position === "next" &&
+          ctx.flags.step === "build-decision" &&
+          ctx.flags.workflow === "build"
+        ) {
+          const file = statusFile(ctx);
+          const run = runNumber(readRuns(file), "build");
+          value = Math.max(
+            value,
+            supersededDecisionNumber(path.dirname(file), checkoutRoot(ctx.cwd), "build", run) + 1,
+          );
+        }
+        ctx.emit({ value, count });
         return EXIT.OK;
       },
     },
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index b5a1f1e68..f18b742f4 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -427,7 +427,7 @@ describe("bkit decisions skip", () => {
     const { root, logs } = checkout();
     const file = path.join(logs, "build-decision-1-1.md");
     fs.writeFileSync(file, text);
-    seedStatus(logs);
+    fs.appendFileSync(seedStatus(logs), `${JSON.stringify(verifiedAt(commitAll(root)))}\n`);
     return run(["decisions", "skip", `--file=${file}`], root);
   };
 
@@ -500,10 +500,8 @@ describe("bkit decisions skip", () => {
       status,
       `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-17T00:00:00Z" })}\n`,
     );
-    const counted = await run(
-      ["decisions", "counts", `--decision=${file}`, "--source-changed=false"],
-      root,
-    );
+    fs.appendFileSync(status, `${JSON.stringify(verifiedAt(commitAll(root)))}\n`);
+    const counted = await run(["decisions", "counts", `--decision=${file}`], root);
     expect(counted.code).toBe(0);
     const named = (
       JSON.parse(fs.readFileSync(status, "utf-8").trim().split("\n").at(-1)!) as { file: string }
@@ -1472,6 +1470,39 @@ describe("bkit decisions counts", () => {
     );
     return status;
   }
+  /**
+   * `statusOf` with each round's `parentSha` set to a real commit of `root`: every round at one
+   * commit, or with `changeCode` a new source commit per round. `dirty` edits the source after.
+   */
+  function roundsAt(
+    root: string,
+    logs: string,
+    counts: number[],
+    o: { changeCode?: boolean; dirty?: boolean } = {},
+  ) {
+    fs.mkdirSync(path.join(root, "src"), { recursive: true });
+    const src = path.join(root, "src/a.ts");
+    fs.writeFileSync(src, "export const a = 0;\n");
+    const shas = counts.map((_, i) => {
+      if (o.changeCode) fs.writeFileSync(src, `export const a = ${i};\n`);
+      return commitAll(root, `round ${i}`);
+    });
+    const status = path.join(logs, "status.jsonl");
+    fs.writeFileSync(
+      status,
+      [
+        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+        ...counts.map((c, i) => ({
+          ...verifyRow(`2026-10-01T00:${10 + 10 * i}:00Z`, c),
+          parentSha: shas[i],
+        })),
+      ]
+        .map((x) => JSON.stringify(x))
+        .join("\n") + "\n",
+    );
+    if (o.dirty) fs.writeFileSync(src, "export const a = 99;\n");
+    return status;
+  }
   const baseFile = (root: string, over: Record<string, unknown>) => {
     const f = path.join(root, "base-check.json");
     fs.writeFileSync(
@@ -1554,7 +1585,6 @@ describe("bkit decisions counts", () => {
         root,
         file,
         status,
-        "--source-changed=false",
         `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
       );
       expect(counted.code).toBe(0);
@@ -1782,13 +1812,7 @@ describe("bkit decisions counts", () => {
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 2);
     const before = fs.readFileSync(out, "utf-8");
     const base = baseFile(root, { verdict: "none", baseRed: 0, branch: 3 });
-    const r = await countsAt(
-      root,
-      out,
-      statusOf(logs, [4, 4]),
-      "--source-changed=false",
-      `--base-check=${base}`,
-    );
+    const r = await countsAt(root, out, roundsAt(root, logs, [4, 4]), `--base-check=${base}`);
     expect(r.code).toBe(0);
     expect(fs.readFileSync(out, "utf-8")).toBe(before);
     expect(fs.existsSync(engineOf(out))).toBe(false);
@@ -1819,7 +1843,7 @@ describe("bkit decisions counts", () => {
   it("carries the attempt, max and progress numbers in the row's loop", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 2);
-    await countsAt(root, out, statusOf(logs, [4, 4]), "--source-changed=false");
+    await countsAt(root, out, statusOf(logs, [4, 4]));
     expect(countsRows(logs)[0]!.loop).toMatchObject({
       attempt: "2",
       max: "2",
@@ -1834,7 +1858,7 @@ describe("bkit decisions counts", () => {
   it("recommends Decide when the last round changed no source", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 2);
-    const r = await countsAt(root, out, statusOf(logs, [4, 4]), "--source-changed=false");
+    const r = await countsAt(root, out, roundsAt(root, logs, [4, 4]));
     expect(r.code).toBe(0);
     const rows = countsRows(logs);
     expect(rows[0]).toMatchObject({ sourceChanged: false, loop: { recommended: "Decide" } });
@@ -1845,7 +1869,11 @@ describe("bkit decisions counts", () => {
   it("recommends Try again when the last round made progress", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 2);
-    const r = await countsAt(root, out, statusOf(logs, [5, 2]), "--source-changed=true");
+    const r = await countsAt(
+      root,
+      out,
+      roundsAt(root, logs, [5, 2], { changeCode: true, dirty: true }),
+    );
     expect(r.code).toBe(0);
     const rows = countsRows(logs);
     expect(rows[0]).toMatchObject({ sourceChanged: true, loop: { recommended: "Try again" } });
@@ -1893,14 +1921,15 @@ describe("bkit decisions counts", () => {
       path.join(logs, "status.jsonl"),
       `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`,
     );
+    fs.mkdirSync(path.join(root, "src"));
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
+    fs.appendFileSync(
+      path.join(logs, "status.jsonl"),
+      `${JSON.stringify(verifiedAt(commitAll(root)))}\n`,
+    );
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 2;\n");
     const r = await run(
-      [
-        "decisions",
-        "counts",
-        `--decision=${out}`,
-        "--source-changed=true",
-        `--base-check=${baseFile(root, {})}`,
-      ],
+      ["decisions", "counts", `--decision=${out}`, `--base-check=${baseFile(root, {})}`],
       root,
     );
     expect(r.code).toBe(0);
@@ -1920,7 +1949,6 @@ describe("bkit decisions counts", () => {
       root,
       out,
       statusOf(logs, [4, 4]),
-      "--source-changed=false",
       `--base-check=${baseFile(root, {})}`,
     );
     expect(r.code).toBe(0);
@@ -3539,3 +3567,981 @@ describe("bkit decisions apply --by=headless", () => {
     expect(fs.existsSync(path.join(logs, "status.jsonl"))).toBe(false);
   });
 });
+
+/** Commits everything in `root` (or an empty commit) and returns the new `HEAD`. */
+function commitAll(root: string, message = "base") {
+  const g = (...args: string[]) =>
+    spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+      cwd: root,
+      encoding: "utf-8",
+    }).stdout.trim();
+  g("add", "-A");
+  g("commit", "-q", "--allow-empty", "-m", message);
+  return g("rev-parse", "HEAD");
+}
+
+/** A `build-plan-verify` step row for group 1 verified at commit `sha`. */
+const verifiedAt = (sha: string, extra: Record<string, unknown> = {}) => ({
+  type: "step-done",
+  workflow: "build",
+  step: "build-plan-verify",
+  status: "DONE",
+  at: "2026-10-01T00:10:00Z",
+  artifacts: [],
+  group: 1,
+  failures: 4,
+  parentSha: sha,
+  ...extra,
+});
+
+/** Writes `rows` to the `status.jsonl` in `logs`, after a run-start row. */
+function writeStatus(logs: string, rows: object[]) {
+  const status = path.join(logs, "status.jsonl");
+  fs.writeFileSync(
+    status,
+    [{ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }, ...rows]
+      .map((r) => JSON.stringify(r))
+      .join("\n") + "\n",
+  );
+  return status;
+}
+
+describe("bkit decisions source change from git", () => {
+  /** A checkout with `src/a.ts` committed, and the verify row naming that commit. */
+  function verifiedCheckout() {
+    const { root, logs } = checkout();
+    fs.mkdirSync(path.join(root, "src"));
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
+    const sha = commitAll(root);
+    return { root, logs, sha, src: path.join(root, "src/a.ts") };
+  }
+  const countsRowsOf = (logs: string) =>
+    fs
+      .readFileSync(path.join(logs, "status.jsonl"), "utf-8")
+      .split("\n")
+      .filter(Boolean)
+      .map((l) => JSON.parse(l) as Record<string, unknown>)
+      .filter((r) => r.type === "decision-counts");
+
+  it("decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed", async () => {
+    const { root, logs, sha, src } = verifiedCheckout();
+    const file = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
+    const status = writeStatus(logs, [verifiedAt(sha)]);
+
+    // The flag is gone: the orchestrator no longer supplies the fact.
+    const before = fs.readFileSync(status, "utf-8");
+    const flagged = await run(
+      ["decisions", "counts", `--decision=${file}`, "--source-changed=false"],
+      root,
+    );
+    expect(flagged.code).toBe(2);
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+
+    // A pause with no loop, no --file and no --group: the status log and group come from the pause.
+    const clean = await run(["decisions", "counts", `--decision=${file}`], root);
+    expect(clean.code).toBe(0);
+    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: false });
+
+    fs.writeFileSync(src, "export const a = 2;\n");
+    const changed = await run(["decisions", "counts", `--decision=${file}`], root);
+    expect(changed.code).toBe(0);
+    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: true });
+
+    // A loop question reads the same fact from the verified rounds' commit.
+    const loop = await run(
+      [
+        "decisions",
+        "counts",
+        `--decision=${file}`,
+        "--loop=verify",
+        `--file=${status}`,
+        "--group=1",
+        "--attempt=2",
+        "--max=2",
+      ],
+      root,
+    );
+    expect(loop.code).toBe(0);
+    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: true });
+
+    // Unknown evidence is omitted, never false, null or "null", and an older clean value is not kept.
+    fs.writeFileSync(src, "export const a = 1;\n");
+    writeStatus(logs, [...countsRowsOf(logs), { ...verifiedAt(sha), parentSha: "0".repeat(40) }]);
+    const unknown = await run(["decisions", "counts", `--decision=${file}`], root);
+    expect(unknown.code).toBe(0);
+    const last = countsRowsOf(logs).at(-1)!;
+    expect(last).not.toHaveProperty("sourceChanged");
+    expect(JSON.stringify(unknown.json)).not.toMatch(/"sourceChanged":\s*(false|null|"null")/);
+  });
+
+  it("decisions skip refuses continue when a decision header says no source change while git diff shows modified source", async () => {
+    const { root, logs, sha, src } = verifiedCheckout();
+    const file = path.join(logs, "build-decision-1-1.md");
+    fs.writeFileSync(
+      file,
+      [
+        "Status: DECIDED",
+        "From: verify",
+        "Group: 1",
+        "Source changed: false",
+        "",
+        "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — the caller already caps it",
+        "Decision: Accept — the caller caps it",
+        "",
+      ].join("\n"),
+    );
+    const skip = () => run(["decisions", "skip", `--file=${file}`], root);
+
+    writeStatus(logs, [verifiedAt(sha)]);
+    const clean = await skip();
+    expect(clean.code).toBe(0);
+    expect(clean.json).toEqual({ route: "continue", problem: null });
+
+    fs.writeFileSync(src, "export const a = 2;\n");
+    const changed = await skip();
+    expect(changed.code).toBe(1);
+    expect(changed.json.route).toBeNull();
+    expect(changed.json.problem).toMatch(/source/i);
+
+    // No applicable verification evidence: the saved false header is no proof.
+    fs.writeFileSync(src, "export const a = 1;\n");
+    writeStatus(logs, []);
+    const unknown = await skip();
+    expect(unknown.code).toBe(1);
+    expect(unknown.json.route).toBeNull();
+    expect(unknown.json.problem).toMatch(/verif/i);
+  });
+});
+
+describe("bkit decisions route", () => {
+  const TEST_FILE = "src/a.test.ts";
+  type Item = [title: string, answer: string | null];
+  const taskBlock = (
+    n: number,
+    o: { ticked?: boolean; round?: number; takeover?: boolean } = {},
+  ) => [
+    `<!-- bkit:task ${n} start -->`,
+    `- [${o.ticked === true ? "x" : " "}] **TASK ${n}:** ${o.takeover === true ? "Take over `case 1` from TASK 1" : `Task ${n} title.`}`,
+    ...(o.round === undefined
+      ? []
+      : [
+          `  **Severity:** HIGH · **Fixable:** true · **Location:** \`src/a.ts:1\` · **Round:** ${o.round}`,
+        ]),
+    "  - **DONE WHEN:** passes",
+    "  - **TEST FIRST:**",
+    `    - \`${TEST_FILE}\` \`case ${o.takeover === true ? 1 : n}\` fails on the stub`,
+    `<!-- bkit:task ${n} end -->`,
+    "",
+  ];
+  const planOf = (o: { challenge?: Array<{ n: number; round: number }>; takeover?: boolean }) =>
+    [
+      "# Plan",
+      "",
+      "## The work",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### GROUP 1: Group 1 title",
+      "",
+      ...taskBlock(1),
+      ...taskBlock(2),
+      ...taskBlock(3),
+      ...(o.challenge ?? []).flatMap((c) => taskBlock(c.n, { round: c.round })),
+      "<!-- bkit:group 1 end -->",
+      "",
+      ...(o.takeover === true
+        ? [
+            "<!-- bkit:group 2 start -->",
+            "### GROUP 2: Planned tests the build took over",
+            "",
+            ...taskBlock(9, { takeover: true }),
+            "<!-- bkit:group 2 end -->",
+            "",
+          ]
+        : []),
+    ].join("\n");
+  /** An old-layout settled pause: headers, the loop question when `loop` is given, then one item per `items`. */
+  const pauseText = (o: { from: string; headers?: string[]; loop?: string; items?: Item[] }) =>
+    [
+      "Status: DECIDED",
+      `From: ${o.from}`,
+      ...(o.from === "holistic" || o.from === "summary" ? [] : ["Group: 1"]),
+      ...(o.headers ?? ["Source changed: false"]),
+      "",
+      ...(o.loop === undefined
+        ? []
+        : [
+            "## Progress",
+            "",
+            "**Q1 — Verify loop:** decide the items below instead of another round?",
+            "A) Try again — another fix round runs",
+            "B) Decide — the questions below are asked instead of another round",
+            "Recommended: B) Decide — another round is unlikely to help",
+            `Decision: ${o.loop}`,
+            "",
+          ]),
+      ...(o.items ?? []).flatMap(([title, answer], i) => [
+        `**Q${i + (o.loop === undefined ? 1 : 2)} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — the caller already caps it",
+        ...(answer === null ? [] : [`Decision: ${answer}`]),
+        "",
+      ]),
+    ].join("\n");
+  const at = (n: number) => `2026-10-01T00:${String(10 + n).padStart(2, "0")}:00Z`;
+  const rowOf = (step: string, n: number, sha: string, extra: Record<string, unknown> = {}) => ({
+    type: "step-done",
+    workflow: "build",
+    step,
+    status: "DONE",
+    at: at(n),
+    artifacts: [],
+    parentSha: sha,
+    failures: 4,
+    ...extra,
+  });
+
+  /** A checkout with `src/a.ts` committed, the plan beside the logs, the pause file and the status rows. */
+  function fixture(o: {
+    pause: string;
+    plan?: Parameters<typeof planOf>[0];
+    rows?: (sha: string) => object[];
+    /** The verify rows the status log starts with, instead of two group-1 rounds and one holistic. */
+    verified?: (sha: string) => object[];
+  }) {
+    const { root, logs } = checkout();
+    fs.mkdirSync(path.join(root, "src"));
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
+    const sha = commitAll(root);
+    const plan = path.join(root, "docs/plans/202610/7-x-plan.md");
+    fs.writeFileSync(plan, planOf(o.plan ?? {}));
+    const file = path.join(logs, "build-decision-1-1.md");
+    fs.writeFileSync(file, o.pause);
+    const status = writeStatus(logs, [
+      ...(o.verified?.(sha) ?? [
+        rowOf("build-plan-verify", 1, sha, { group: 1 }),
+        rowOf("build-plan-verify", 2, sha, { group: 1 }),
+        rowOf("build-plan-verify-holistic", 3, sha),
+      ]),
+      ...(o.rows?.(sha) ?? []),
+    ]);
+    const bytes = () => [status, plan, file].map((f) => fs.readFileSync(f, "utf-8"));
+    const route = (...extra: string[]) =>
+      run(["decisions", "route", `--file=${file}`, ...extra], root);
+    const allowances = () =>
+      fs
+        .readFileSync(status, "utf-8")
+        .split("\n")
+        .filter(Boolean)
+        .map((l) => JSON.parse(l) as Record<string, unknown>)
+        .filter((r) => r.type === "allowance-granted");
+    return { root, logs, sha, plan, file, status, bytes, route, allowances };
+  }
+  const ticks = (plan: string) =>
+    [...fs.readFileSync(plan, "utf-8").matchAll(/- \[([ x])\] \*\*TASK (\d+):/g)]
+      .filter((m) => m[1] === "x")
+      .map((m) => Number(m[2]));
+  const takeoverRows = (red: boolean) => (sha: string) => [
+    rowOf("build-takeover", 6, sha, {
+      task: 9,
+      from: 1,
+      test: TEST_FILE,
+      name: "case 1",
+      failures: undefined,
+    }),
+    ...(red
+      ? [
+          rowOf("build-tests-red", 7, sha, {
+            group: 2,
+            failures: undefined,
+            tests: [{ task: 9, test: TEST_FILE, testName: "case 1", state: "red", blob: null }],
+          }),
+        ]
+      : []),
+  ];
+
+  const ACCEPT: Item[] = [
+    ["Task 1 gap", "Accept — minor"],
+    ["Task 3 gap", "Accept (assumed) — headless"],
+  ];
+
+  it("decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once", async () => {
+    const cases: Array<{
+      name: string;
+      pause: string;
+      route: string;
+      step: string;
+      number: number;
+      shape?: { subStep: number };
+      ticked: number[];
+    }> = [
+      {
+        name: "verify settled",
+        pause: pauseText({ from: "verify", loop: "B", items: ACCEPT }),
+        route: "continue",
+        step: "build-plan-tasks",
+        number: 7,
+        ticked: [1, 3],
+      },
+      {
+        name: "holistic settled",
+        pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
+        route: "continue",
+        step: "build-challenge",
+        number: 11,
+        ticked: [1, 3],
+      },
+      {
+        name: "fix now",
+        pause: pauseText({
+          from: "verify",
+          loop: "B",
+          items: [ACCEPT[0]!, ["Task 2 gap", "Fix now — add it"]],
+        }),
+        route: "fix",
+        step: "build-plan-tasks",
+        number: 7,
+        shape: { subStep: 1 },
+        ticked: [],
+      },
+      {
+        name: "verify unsettled",
+        pause: pauseText({
+          from: "verify",
+          headers: ["Gate: FAIL", "Source changed: false"],
+          loop: "B",
+          items: ACCEPT,
+        }),
+        route: "verify",
+        step: "build-plan-verify",
+        number: 8,
+        ticked: [],
+      },
+      {
+        name: "holistic unsettled",
+        pause: pauseText({
+          from: "holistic",
+          headers: ["Gate: FAIL", "Source changed: false"],
+          loop: "B",
+          items: ACCEPT,
+        }),
+        route: "holistic",
+        step: "build-plan-verify-holistic",
+        number: 10,
+        ticked: [],
+      },
+      {
+        name: "verify retry",
+        pause: pauseText({ from: "verify", loop: "A", items: ACCEPT }),
+        route: "retry",
+        step: "build-plan-gaps-remediate",
+        number: 9,
+        ticked: [],
+      },
+      {
+        name: "holistic retry",
+        pause: pauseText({ from: "holistic", loop: "A", items: ACCEPT }),
+        route: "retry",
+        step: "build-plan-gaps-remediate-holistic",
+        number: 10,
+        ticked: [],
+      },
+      {
+        name: "tests retry",
+        pause: pauseText({ from: "tests", loop: "A", items: [] }),
+        route: "retry",
+        step: "build-failure-diagnose",
+        number: 13,
+        ticked: [],
+      },
+      {
+        name: "tests",
+        pause: pauseText({ from: "tests", loop: "B", items: [] }),
+        route: "tests",
+        step: "build-run-tests",
+        number: 12,
+        ticked: [],
+      },
+      {
+        name: "summary",
+        pause: pauseText({ from: "summary", items: [["Changed tests", "Accept — fine"]] }),
+        route: "summary",
+        step: "build-summary",
+        number: 15,
+        ticked: [],
+      },
+    ];
+    for (const c of cases) {
+      const f = fixture({ pause: c.pause });
+      const r = await f.route();
+      expect(r.code, c.name).toBe(0);
+      expect(r.json, c.name).toMatchObject({
+        route: c.route,
+        step: c.step,
+        number: c.number,
+        ticked: c.ticked,
+        ...c.shape,
+      });
+      expect(ticks(f.plan), c.name).toEqual(c.ticked);
+      // A second call ticks nothing again and routes the same way.
+      const again = await f.route();
+      expect(again.json, c.name).toMatchObject({ route: c.route, step: c.step, ticked: [] });
+      expect(ticks(f.plan), c.name).toEqual(c.ticked);
+    }
+
+    // An OPEN pause, and an invalid one, are refused with exit 6 and no write.
+    const invalid = [
+      "Status: DECIDED",
+      "From: verify",
+      "Group: 1",
+      "Source changed: false",
+      "",
+      "**Q1 — Task 1 gap:** accept it?",
+      "Recommended: Accept — minor",
+      "Decision: Accept — minor",
+      "",
+    ].join("\n");
+    for (const pause of [pauseText({ from: "verify", items: [["Task 1 gap", null]] }), invalid]) {
+      const f = fixture({ pause });
+      const before = f.bytes();
+      const r = await f.route();
+      expect(r.code).toBe(EXIT_BAD_DECISION);
+      expect(f.bytes()).toEqual(before);
+    }
+  });
+
+  it("decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone", async () => {
+    const used = [
+      {
+        from: "verify",
+        point: "build.verify",
+        items: ACCEPT,
+        shape: { group: 1 },
+        rows: (sha: string) => [rowOf("build-plan-verify", 4, sha, { group: 1 })],
+      },
+      {
+        from: "holistic",
+        point: "build.holistic",
+        items: ACCEPT,
+        shape: {},
+        rows: (sha: string) => [
+          rowOf("build-plan-gaps-remediate-holistic", 4, sha),
+          rowOf("build-plan-gaps-remediate-holistic", 5, sha),
+        ],
+      },
+      {
+        from: "tests",
+        point: "build.tests",
+        items: [] as Item[],
+        shape: {},
+        rows: (sha: string) => [rowOf("build-run-tests", 4, sha), rowOf("build-run-tests", 5, sha)],
+      },
+    ];
+    for (const u of used) {
+      const f = fixture({
+        pause: pauseText({ from: u.from, loop: "B", items: u.items }),
+        rows: u.rows,
+      });
+      const first = await f.route();
+      expect(first.code, u.from).toBe(0);
+      expect(first.json, u.from).toMatchObject({ granted: true });
+      expect(f.allowances(), u.from).toHaveLength(1);
+      expect(f.allowances()[0], u.from).toMatchObject({
+        workflow: "build",
+        point: u.point,
+        ...u.shape,
+      });
+      const again = await f.route();
+      expect(again.code, u.from).toBe(0);
+      expect(again.json, u.from).toMatchObject({ granted: false, ticked: [] });
+      expect(f.allowances(), u.from).toHaveLength(1);
+    }
+    // Below the limit nothing is granted.
+    const below = fixture({ pause: pauseText({ from: "tests", loop: "B", items: [] }) });
+    expect((await below.route()).json).toMatchObject({ granted: false });
+    expect(below.allowances()).toHaveLength(0);
+
+    // A challenge pause: an open task of the active round that no item names sends the run to fix.
+    const challengePause = (items: Item[]) =>
+      pauseText({ from: "challenge", headers: [], items }).replace("Group: 1\n", "");
+    const challengeRow = (round: number) => (sha: string) => [
+      rowOf("build-challenge", 4, sha, { round }),
+    ];
+    const roundOne = fixture({
+      pause: challengePause([["Task 4 [src/a.ts:1]", "Accept — fine"]]),
+      plan: {
+        challenge: [
+          { n: 4, round: 1 },
+          { n: 5, round: 1 },
+        ],
+      },
+      rows: challengeRow(1),
+    });
+    expect((await roundOne.route()).json).toMatchObject({
+      route: "fix",
+      challengeRound: 2,
+      challengeDone: false,
+    });
+    const lastRound = fixture({
+      pause: challengePause([["Task 4 [src/a.ts:1]", "Fix now — add the cap"]]),
+      plan: { challenge: [{ n: 4, round: 2 }] },
+      rows: challengeRow(2),
+    });
+    expect((await lastRound.route()).json).toMatchObject({
+      route: "fix",
+      challengeRound: 2,
+      challengeDone: true,
+    });
+    // A task left from an earlier round is not the active round's: the pause goes on to tests.
+    const oldRound = fixture({
+      pause: challengePause([["Task 4 [src/a.ts:1]", "Accept — fine"]]),
+      plan: {
+        challenge: [
+          { n: 4, round: 2 },
+          { n: 5, round: 1 },
+        ],
+      },
+      rows: challengeRow(2),
+    });
+    expect((await oldRound.route()).json).toMatchObject({
+      route: "tests",
+      challengeRound: 2,
+      challengeDone: false,
+    });
+    // A non-challenge pause leaves the challenge state as the rows give it.
+    const verifyPause = fixture({
+      pause: pauseText({ from: "verify", loop: "B", items: ACCEPT }),
+      rows: challengeRow(1),
+    });
+    expect((await verifyPause.route()).json).toMatchObject({
+      challengeRound: 1,
+      challengeDone: false,
+    });
+  });
+
+  it("decisions route overrides a header claiming no source change when git diff shows a source change since verify", async () => {
+    for (const from of ["verify", "holistic"] as const) {
+      const f = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
+      const clean = await f.route();
+      expect(clean.json, from).toMatchObject({ route: "continue" });
+      // A fresh pause whose header still says false, with the source edited since verify.
+      const g = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
+      fs.writeFileSync(path.join(g.root, "src/a.ts"), "export const a = 2;\n");
+      const before = fs.readFileSync(g.plan, "utf-8");
+      const r = await g.route();
+      expect(r.code, from).toBe(0);
+      expect(r.json, from).toMatchObject({ route: from, ticked: [] });
+      expect(fs.readFileSync(g.plan, "utf-8"), from).toBe(before);
+      // An untracked source file counts the same way.
+      const h = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
+      fs.writeFileSync(path.join(h.root, "src/new.ts"), "export const n = 1;\n");
+      expect((await h.route()).json, from).toMatchObject({ route: from, ticked: [] });
+    }
+  });
+
+  it("decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses", async () => {
+    const gateFail = ["Gate: FAIL", "Source changed: false"];
+    const cases = [
+      {
+        name: "gate-only verify",
+        pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: [] }),
+        step: "build-plan-verify",
+        number: 8,
+        shape: { subStep: 8 },
+        gateRerun: true,
+      },
+      {
+        name: "gate-only holistic",
+        pause: pauseText({ from: "holistic", headers: gateFail, loop: "A", items: [] }),
+        step: "build-plan-verify-holistic",
+        number: 10,
+        shape: { subStep: 5 },
+        gateRerun: true,
+      },
+      {
+        name: "mixed verify",
+        pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: ACCEPT }),
+        step: "build-plan-gaps-remediate",
+        number: 9,
+        gateRerun: false,
+      },
+      {
+        name: "mixed holistic",
+        pause: pauseText({ from: "holistic", headers: gateFail, loop: "A", items: ACCEPT }),
+        step: "build-plan-gaps-remediate-holistic",
+        number: 10,
+        shape: { subStep: 9 },
+        gateRerun: false,
+      },
+    ];
+    for (const c of cases) {
+      const f = fixture({ pause: c.pause });
+      const r = await f.route();
+      expect(r.code, c.name).toBe(0);
+      expect(r.json, c.name).toMatchObject({
+        route: "retry",
+        step: c.step,
+        number: c.number,
+        gateRerun: c.gateRerun,
+        ...c.shape,
+      });
+    }
+    // A takeover whose tests are not recorded red is reported as pending, not skipped.
+    const withTakeover = (red: boolean) =>
+      fixture({
+        pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: [] }),
+        plan: { takeover: true },
+        rows: takeoverRows(red),
+      });
+    const unrecorded = await withTakeover(false).route();
+    expect(unrecorded.json).toMatchObject({
+      step: "build-plan-verify",
+      subStep: 8,
+      pendingTakeovers: true,
+    });
+    const recorded = await withTakeover(true).route();
+    expect(recorded.json).toMatchObject({
+      step: "build-plan-verify",
+      subStep: 8,
+      pendingTakeovers: false,
+    });
+  });
+
+  it("decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red", async () => {
+    const toStep7 = { step: "build-plan-tasks", number: 7, subStep: 1 };
+    for (const [red, label] of [
+      [false, "before it"],
+      [true, "after build-tests-red"],
+    ] as const) {
+      // holistic: the gate would run again, but the takeover group is built first.
+      const holistic = fixture({
+        pause: pauseText({
+          from: "holistic",
+          headers: ["Gate: FAIL", "Source changed: false"],
+          loop: "B",
+          items: ACCEPT,
+        }),
+        plan: { takeover: true },
+        rows: takeoverRows(red),
+      });
+      expect((await holistic.route()).json, `holistic ${label}`).toMatchObject({
+        route: "holistic",
+        ...toStep7,
+      });
+      // holistic continue: Step 7 instead of Step 11.
+      const cont = fixture({
+        pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
+        plan: { takeover: true },
+        rows: takeoverRows(red),
+      });
+      expect((await cont.route()).json, `continue ${label}`).toMatchObject({
+        route: "continue",
+        ...toStep7,
+      });
+      // --rerun on an OPEN gate-only holistic pause: Step 7, not Step 10 sub-step 5.
+      const rerun = fixture({
+        pause: pauseText({
+          from: "holistic",
+          headers: ["Status: OPEN", "Gate: FAIL"],
+          loop: "B",
+          items: [],
+        })
+          .replace("Status: DECIDED\n", "Status: OPEN\n")
+          .replace("Status: OPEN\nGate", "Gate")
+          .replace(/Decision: B\n/, ""),
+        plan: { takeover: true },
+        rows: takeoverRows(red),
+      });
+      expect((await rerun.route("--rerun")).json, `--rerun ${label}`).toMatchObject({
+        route: "holistic",
+        ...toStep7,
+      });
+    }
+    // With the takeover task ticked, the same pauses go where they did before.
+    const built = fixture({
+      pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
+      plan: { takeover: true },
+      rows: takeoverRows(true),
+    });
+    fs.writeFileSync(
+      built.plan,
+      fs.readFileSync(built.plan, "utf-8").replace("- [ ] **TASK 9:**", "- [x] **TASK 9:**"),
+    );
+    expect((await built.route()).json).toMatchObject({
+      route: "continue",
+      step: "build-challenge",
+      number: 11,
+    });
+  });
+});
+
+describe("bkit decisions route with missing verification evidence", () => {
+  it("decisions route restarts full applicable verification without grants or ticks when its commit is missing", async () => {
+    const GONE = "0".repeat(40);
+    const gone =
+      (step: string, extra: object = {}) =>
+      () => [
+        {
+          type: "step-done",
+          workflow: "build",
+          step,
+          status: "DONE",
+          at: "2026-10-01T00:11:00Z",
+          artifacts: [],
+          parentSha: GONE,
+          failures: 4,
+          ...extra,
+        },
+      ];
+    const none = () => [] as object[];
+    const gateFail = ["Gate: FAIL", "Source changed: false"];
+    const cases = [
+      {
+        name: "settled verify pause, commit unresolvable",
+        pause: pauseTextOf("verify", ["Source changed: false"], "B", ACCEPT_ITEMS),
+        verified: gone("build-plan-verify", { group: 1 }),
+        route: "verify",
+        step: "build-plan-verify",
+        number: 8,
+      },
+      {
+        name: "settled verify pause, no verify row",
+        pause: pauseTextOf("verify", ["Source changed: false"], "B", ACCEPT_ITEMS),
+        verified: none,
+        route: "verify",
+        step: "build-plan-verify",
+        number: 8,
+      },
+      {
+        name: "settled holistic pause, whole-build commit unresolvable",
+        pause: pauseTextOf("holistic", ["Source changed: false"], "B", ACCEPT_ITEMS),
+        verified: gone("build-plan-verify-holistic"),
+        route: "holistic",
+        step: "build-plan-verify-holistic",
+        number: 10,
+      },
+      {
+        name: "gate-only verify retry, commit unresolvable",
+        pause: pauseTextOf("verify", gateFail, "A", []),
+        verified: gone("build-plan-verify", { group: 1 }),
+        route: "verify",
+        step: "build-plan-verify",
+        number: 8,
+      },
+    ];
+    for (const c of cases) {
+      const { root, logs } = checkout();
+      fs.mkdirSync(path.join(root, "src"));
+      fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
+      commitAll(root);
+      const plan = path.join(root, "docs/plans/202610/7-x-plan.md");
+      fs.writeFileSync(plan, recoveryPlan);
+      const file = path.join(logs, "build-decision-1-1.md");
+      fs.writeFileSync(file, c.pause);
+      const status = writeStatus(logs, c.verified());
+      const before = [status, plan, file].map((f) => fs.readFileSync(f, "utf-8"));
+      const r = await run(["decisions", "route", `--file=${file}`], root);
+      expect(r.code, c.name).toBe(0);
+      expect(r.json, c.name).toMatchObject({
+        route: c.route,
+        step: c.step,
+        number: c.number,
+        subStep: 1,
+        ticked: [],
+        granted: false,
+      });
+      // No tick, no grant, no write: the saved false header proved nothing.
+      expect(
+        [status, plan, file].map((f) => fs.readFileSync(f, "utf-8")),
+        c.name,
+      ).toEqual(before);
+    }
+  });
+});
+
+/** An old-layout settled pause for the recovery cases. */
+function pauseTextOf(
+  from: string,
+  headers: string[],
+  loop: string,
+  items: Array<[string, string]>,
+) {
+  return [
+    "Status: DECIDED",
+    `From: ${from}`,
+    "Group: 1",
+    ...headers,
+    "",
+    "**Q1 — Verify loop:** decide the items below instead of another round?",
+    "A) Try again — another fix round runs",
+    "B) Decide — the questions below are asked instead of another round",
+    "Recommended: B) Decide — another round is unlikely to help",
+    `Decision: ${loop}`,
+    "",
+    ...items.flatMap(([title, answer], i) => [
+      `**Q${i + 2} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — the caller already caps it",
+      `Decision: ${answer}`,
+      "",
+    ]),
+  ].join("\n");
+}
+const ACCEPT_ITEMS: Array<[string, string]> = [
+  ["Task 1 gap", "Accept — minor"],
+  ["Task 3 gap", "Accept (assumed) — headless"],
+];
+const recoveryPlan = [
+  "# Plan",
+  "",
+  "## The work",
+  "",
+  "<!-- bkit:group 1 start -->",
+  "### GROUP 1: Group 1 title",
+  "",
+  ...[1, 2, 3].flatMap((n) => [
+    `<!-- bkit:task ${n} start -->`,
+    `- [ ] **TASK ${n}:** Task ${n} title.`,
+    "  - **DONE WHEN:** passes",
+    "  - **TEST FIRST:**",
+    `    - \`src/a.test.ts\` \`case ${n}\` fails on the stub`,
+    `<!-- bkit:task ${n} end -->`,
+    "",
+  ]),
+  "<!-- bkit:group 1 end -->",
+  "",
+].join("\n");
+
+describe("bkit decisions counts --loop for the debug fix and soak loops", () => {
+  const debugRow = (step: string, n: number, extra: Record<string, unknown> = {}) => ({
+    type: "step-done",
+    workflow: "debug",
+    step,
+    status: "DONE",
+    at: `2026-10-01T00:${String(10 + n).padStart(2, "0")}:00Z`,
+    artifacts: [],
+    parentSha: "a".repeat(40),
+    ...extra,
+  });
+  /** A debug status log whose test rounds ended at `counts` failures, a fix step between rounds. */
+  function debugStatus(fixStep: string, counts: number[]) {
+    const { root, logs } = checkout();
+    const status = path.join(logs, "status.jsonl");
+    const rows = counts.flatMap((c, i) => [
+      debugRow("debug-run-tests", 2 * i, { failures: c, verdict: "FAIL" }),
+      debugRow(fixStep, 2 * i + 1),
+    ]);
+    fs.writeFileSync(
+      status,
+      [{ type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" }, ...rows]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+    return { root, status };
+  }
+  const FIX_STEP = { fix: "debug-failure-remediate", soak: "debug-failure-soak" } as const;
+  const countsFor = (
+    f: { root: string; status: string },
+    loop: string,
+    attempt: string,
+    max: string,
+  ) =>
+    run(
+      [
+        "decisions",
+        "counts",
+        `--loop=${loop}`,
+        `--file=${f.status}`,
+        `--attempt=${attempt}`,
+        `--max=${max}`,
+      ],
+      f.root,
+    );
+  const said = (json: { show?: unknown }) => JSON.stringify(json.show);
+
+  it("decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse", async () => {
+    for (const loop of ["fix", "soak"] as const) {
+      // Closing progress: the failures fell, so the loop goes on without asking, even at attempt = max.
+      const closing = debugStatus(FIX_STEP[loop], [5, 2]);
+      const bytes = fs.readFileSync(closing.status, "utf-8");
+      for (const attempt of ["1", "2"]) {
+        const r = await countsFor(closing, loop, attempt, "2");
+        expect(r.code, `${loop} ${attempt}`).toBe(0);
+        expect(r.json, `${loop} ${attempt}`).toMatchObject({ askNow: false });
+      }
+      // The loop question is composed, never recorded as a counts row.
+      expect(fs.readFileSync(closing.status, "utf-8")).toBe(bytes);
+
+      // Stuck and worse rounds ask, with Stop first and no strategy line anywhere.
+      for (const counts of [
+        [4, 4],
+        [2, 5],
+      ]) {
+        const asked = debugStatus(FIX_STEP[loop], counts);
+        const r = await countsFor(asked, loop, "2", "2");
+        expect(r.code, `${loop} ${counts}`).toBe(0);
+        expect(r.json, `${loop} ${counts}`).toMatchObject({
+          askNow: true,
+          options: ["Stop", "Try again"],
+        });
+        const shown = said(r.json);
+        expect(shown).toContain(`debug ${loop}: attempt 2 of 2`);
+        expect(shown).toContain(`**Q1 — ${loop.charAt(0).toUpperCase()}${loop.slice(1)}:**`);
+        expect(shown).toContain(
+          "A) Stop — the run ends here with a handover; the next run resumes here",
+        );
+        expect(shown).toContain("B) Try again — one more attempt runs");
+        expect(shown).toContain("Default if unanswered: the run waits for you");
+        expect(shown).not.toMatch(/Strategy/i);
+        expect(shown).not.toMatch(/STANDARD|PIVOT|FINAL/);
+        expect(shown.indexOf("A) Stop")).toBeLessThan(shown.indexOf("B) Try again"));
+      }
+    }
+
+    // A bad --attempt or --max is refused with exit 2 and the status log is not touched.
+    const f = debugStatus(FIX_STEP.fix, [4, 4]);
+    const bytes = fs.readFileSync(f.status, "utf-8");
+    for (const bad of ["", "0", "-1", "1.5", "two"]) {
+      for (const [attempt, max] of [
+        [bad, "2"],
+        ["2", bad],
+      ]) {
+        const r = await countsFor(f, "fix", attempt, max);
+        expect(r.code, `attempt=${attempt} max=${max}`).toBe(2);
+        expect(fs.readFileSync(f.status, "utf-8")).toBe(bytes);
+      }
+    }
+  });
+
+  it("decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max", async () => {
+    const f = debugStatus(FIX_STEP.soak, [4, 4]);
+    const starting = await countsFor(f, "soak", "1", "2");
+    expect(starting.code).toBe(0);
+    expect(starting.json).toMatchObject({ askNow: true });
+    expect(said(starting.json)).toContain("**Q1 — Soak:** The fix attempts are used up.");
+    expect(said(starting.json)).toContain("starting soak (a slower, step-by-step investigation)");
+    expect(said(starting.json)).not.toContain("The soak attempts are used up");
+
+    // attempt = max is a round that may still run: the plain question, not the used-up one.
+    const atMax = await countsFor(f, "soak", "2", "2");
+    expect(atMax.json).toMatchObject({ askNow: true });
+    expect(said(atMax.json)).toContain("Stop here instead of trying again?");
+    expect(said(atMax.json)).not.toContain("used up");
+    expect(said(atMax.json)).toContain(
+      "Recommended: A) Stop — the attempts so far have not brought the failures down through a code change",
+    );
+
+    // attempt > max: the limit refused a round, so the soak attempts are used up.
+    const over = await countsFor(f, "soak", "3", "2");
+    expect(over.json).toMatchObject({ askNow: true });
+    expect(said(over.json)).toContain("**Q1 — Soak:** The soak attempts are used up.");
+    expect(said(over.json)).toContain("Stop here instead of trying one more set of attempts?");
+    expect(said(over.json)).toContain(
+      "Recommended: A) Stop — the attempts set aside for this are used up",
+    );
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index fa5b541dd..7e15a110d 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -32,6 +32,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 
 import {
+  activeDoneSteps,
   appendLine,
   appendLocked,
   parseStatusLines,
@@ -40,10 +41,10 @@ import {
   type DecisionCountsRow,
 } from "../../ledgers/status.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
-import { CommandError, EXIT, git, type CommandSpec } from "../lib.js";
-import { askPoint, loopProgress } from "./counters.js";
+import { CommandError, EXIT, git, type CommandSpec, type RunContext } from "../lib.js";
+import { askPoint, grantLoopAllowance, loopProgress } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
-import { LOOPS, loopGateStep } from "./loops.js";
+import { type FixLoop, LOOPS, loopGateStep } from "./loops.js";
 import {
   checkProblem,
   decisionFileHeader,
@@ -51,17 +52,34 @@ import {
   decisionRows,
   EXIT_NO_STATUS,
   gateRerun,
+  gateRerunAtCounts,
+  hasOpenTakeover,
   letterAt,
   loopItemOf,
+  openChallengeTasks,
   pauseProblem,
+  pauseSourceChanged,
   pauseStatus,
   parseDecisionItems,
+  pendingTakeoverGroup,
+  readRunPlan,
+  routeProblem,
+  runPlanPath,
   skipProblem,
+  tickDecisionTasks,
   undecidedBesidesLoop,
   type DecisionItem,
 } from "./open-decision.js";
 import { classifyAt } from "./runtime.js";
-import { positiveInt, str } from "./status.js";
+import { positiveInt, readRuns, str } from "./status.js";
+import {
+  nextChallengeState,
+  resolveDecisionTarget,
+  resumePoint,
+  WORKFLOW_STEPS,
+  recoveryTarget,
+} from "./step-table.js";
+import { readBkitConfig } from "../../shared/settings.js";
 
 /** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
@@ -185,6 +203,52 @@ function loopQuestionLines(o: {
 }
 
 /** The recorded counts and loop question, with the option effect the current pause qualifies for. */
+/**
+ * The debug loop question (`--loop=fix|soak`): the attempt line, the progress counts and Q1, composed
+ * from the status rows. Nothing is written; `askNow` is false while the attempts are within the limit
+ * and the failures are not stuck or worse.
+ */
+function debugLoopQuestion(ctx: RunContext, loop: FixLoop): number {
+  if (ctx.flags.file === undefined) throw new CommandError(EXIT.USAGE, "--loop needs --file");
+  const attempt = positiveInt(ctx.flags.attempt, "attempt");
+  const max = positiveInt(ctx.flags.max, "max");
+  if (attempt === undefined || max === undefined)
+    throw new CommandError(EXIT.USAGE, "--loop=fix|soak needs --attempt and --max");
+  const p = loopProgress(
+    path.resolve(ctx.cwd, String(ctx.flags.file)),
+    ctx.cwd,
+    "debug",
+    loop.check,
+    loop.fix,
+    undefined,
+  );
+  const limit = attempt > max;
+  const askNow = limit || p.trend === "stuck" || p.trend === "worse";
+  const name = loop.title;
+  const question = limit
+    ? `**Q1 — Soak:** The soak attempts are used up. ${p.trendLine} Stop here instead of trying one more set of attempts?`
+    : loop.point === "fix"
+      ? `**Q1 — Fix:** ${p.trendLine} Stop here instead of trying again?`
+      : attempt === 1
+        ? `**Q1 — Soak:** The fix attempts are used up. ${p.trendLine} Stop here instead of starting soak (a slower, step-by-step investigation)?`
+        : `**Q1 — Soak:** ${p.trendLine} Stop here instead of trying again?`;
+  const show = [
+    `debug ${loop.point}: attempt ${attempt} of ${max}`,
+    "",
+    `Failures per test round: ${p.counts}`,
+    "",
+    question,
+    "A) Stop — the run ends here with a handover; the next run resumes here",
+    "B) Try again — one more attempt runs",
+    limit
+      ? "Recommended: A) Stop — the attempts set aside for this are used up"
+      : "Recommended: A) Stop — the attempts so far have not brought the failures down through a code change",
+    "Default if unanswered: the run waits for you",
+  ];
+  ctx.emit({ loop: name, askNow, options: ["Stop", "Try again"], trend: p.trend, show });
+  return EXIT.OK;
+}
+
 function pauseDisplay(file: string) {
   const counts = decisionRows(readIf, file)
     .filter((r): r is DecisionCountsRow => r.type === "decision-counts")
@@ -198,7 +262,7 @@ function pauseDisplay(file: string) {
   const show: string[] = [];
   const loop = counts?.loop;
   if (loop === undefined) return { ...rerun, show };
-  const config = Object.values(LOOPS).find((l) => l.title === loop.title);
+  const config = Object.values(LOOPS).find((l) => l.workflow === "build" && l.title === loop.title);
   if (config !== undefined && loop.attempt !== undefined && loop.max !== undefined)
     show.push(`build ${config.point}: attempt ${loop.attempt} of ${loop.max}`, "");
   const p = loop.progress;
@@ -282,6 +346,35 @@ const answerRow = (
   extra: Record<string, unknown> = {},
 ) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
 
+/** `--by=rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
+function answerRerun(file: string, cwd: string): void {
+  const name = path.basename(file);
+  const header = decisionFileHeader(readIf, file);
+  if (!/^FAIL\b/.test(header.Gate ?? ""))
+    throw new CommandError(EXIT.USAGE, `${name} has no Gate: FAIL header`);
+  const status = pauseStatus(readIf, file);
+  if (status !== "OPEN")
+    throw new CommandError(EXIT.USAGE, `${name} is Status: ${status}, not OPEN`);
+  const { hasLoop, undecided } = undecidedBesidesLoop(readIf, file);
+  if (!hasLoop)
+    throw new CommandError(
+      EXIT.USAGE,
+      `${name}: Q1 is not the loop question (no decision-counts loop), so a re-run cannot answer it; undecided: ${undecided.join(", ") || "none"}`,
+    );
+  if (undecided.length > 0)
+    throw new CommandError(
+      EXIT.USAGE,
+      `${name} has undecided questions besides the loop question: ${undecided.join(", ")}`,
+    );
+  answerRow(
+    file,
+    cwd,
+    1,
+    `Try again — the owner resumed the run, so the gate runs again first (${today()})`,
+    "rerun",
+  );
+}
+
 /** A headless `decision-answer` row before `appendRow` adds its workflow, time and file. */
 export type HeadlessAnswer = Pick<
   DecisionAnswerRow,
@@ -468,24 +561,18 @@ export const decisionsCommand: CommandSpec = {
     },
     counts: {
       summary:
-        "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
+        "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
       use: "workflow",
       flags: [
         {
           name: "decision",
           type: "string",
-          required: true,
-          help: "the orchestrator's decision file",
-        },
-        {
-          name: "source-changed",
-          type: "string",
-          help: "true | false: whether the last fix round changed source",
+          help: "the orchestrator's decision file; not used with --loop=fix|soak",
         },
         {
           name: "loop",
           type: "string",
-          help: "verify | holistic | tests: add the progress block and the loop question as Q1",
+          help: "verify | holistic | tests: add the progress block and the loop question as Q1; fix | soak (debug): print the loop question, writing nothing",
         },
         { name: "file", type: "string", help: "status.jsonl, with --loop" },
         { name: "group", type: "string", help: "with --loop=verify: the task group" },
@@ -514,11 +601,13 @@ export const decisionsCommand: CommandSpec = {
           "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
       },
       run: (ctx) => {
+        const debugLoop = LOOPS[str(ctx.flags.loop) ?? ""];
+        if (debugLoop?.workflow === "debug") return debugLoopQuestion(ctx, debugLoop);
+        if (ctx.flags.decision === undefined)
+          throw new CommandError(EXIT.USAGE, "--decision is required");
         const decision = path.resolve(ctx.cwd, String(ctx.flags.decision));
         const own = parseDecisionItems(readText(decision)).length;
-        const sourceChanged = str(ctx.flags.sourceChanged);
-        if (sourceChanged !== undefined && sourceChanged !== "true" && sourceChanged !== "false")
-          throw new CommandError(EXIT.USAGE, "--source-changed must be true or false");
+        const sourceChanged = pauseSourceChanged(decision, ctx.cwd);
         const baseFlag = str(ctx.flags.baseCheck);
         const baseCheck =
           baseFlag === undefined ? undefined : readBaseCheck(path.resolve(ctx.cwd, baseFlag));
@@ -611,7 +700,7 @@ export const decisionsCommand: CommandSpec = {
         }
         appendRow(decision, ctx.cwd, {
           type: "decision-counts",
-          ...(sourceChanged === undefined ? {} : { sourceChanged: sourceChanged === "true" }),
+          ...(sourceChanged === null ? {} : { sourceChanged }),
           ...(baseCheck === undefined ? {} : { gate: "FAIL", baseCheck }),
           ...(loopRow === undefined ? {} : { loop: loopRow }),
         });
@@ -855,31 +944,7 @@ export const decisionsCommand: CommandSpec = {
           return EXIT_BAD_DECISION;
         }
         if (by === "rerun") {
-          const name = path.basename(file);
-          const header = decisionFileHeader(readIf, file);
-          if (!/^FAIL\b/.test(header.Gate ?? ""))
-            throw new CommandError(EXIT.USAGE, `${name} has no Gate: FAIL header`);
-          const status = statusNow();
-          if (status !== "OPEN")
-            throw new CommandError(EXIT.USAGE, `${name} is Status: ${status}, not OPEN`);
-          const { hasLoop, undecided } = undecidedBesidesLoop(readIf, file);
-          if (!hasLoop)
-            throw new CommandError(
-              EXIT.USAGE,
-              `${name}: Q1 is not the loop question (no decision-counts loop), so a re-run cannot answer it; undecided: ${undecided.join(", ") || "none"}`,
-            );
-          if (undecided.length > 0)
-            throw new CommandError(
-              EXIT.USAGE,
-              `${name} has undecided questions besides the loop question: ${undecided.join(", ")}`,
-            );
-          answerRow(
-            file,
-            ctx.cwd,
-            1,
-            `Try again — the owner resumed the run, so the gate runs again first (${today()})`,
-            "rerun",
-          );
+          answerRerun(file, ctx.cwd);
           ctx.emit({ status: statusNow() });
           return EXIT.OK;
         }
@@ -1071,12 +1136,259 @@ export const decisionsCommand: CommandSpec = {
         const file = path.resolve(ctx.cwd, String(ctx.flags.file));
         const read = readTextFile(file);
         if (!read.ok) throw new CommandError(EXIT.USAGE, `${file} is missing or unreadable`);
-        const problem = skipProblem(readIf, file);
+        const problem = skipProblem(readIf, file, {
+          sourceChanged: pauseSourceChanged(file, ctx.cwd),
+        });
         if (problem !== null) ctx.log(`${path.basename(file)}: ${problem}`);
         ctx.emit({ route: problem === null ? "continue" : null, problem });
         return problem === null ? EXIT.OK : EXIT.NO;
       },
     },
+    route: {
+      summary:
+        "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written.",
+      use: "workflow",
+      flags: [
+        { name: "file", type: "string", required: true, help: "the decision file" },
+        {
+          name: "rerun",
+          type: "boolean",
+          help: "answer the loop question of an open gate-only red pause Try again (the gate runs again), then route it",
+        },
+        {
+          name: "root",
+          type: "string",
+          help: "the checkout the config lives in (default: the repo top)",
+        },
+      ],
+      output: {
+        route:
+          "fix | verify | holistic | tests | summary | retry | continue; with --rerun, the check whose gate runs again; null when refused",
+        record:
+          "the route to record on the build-decision row: the re-run check for a gate re-run, else route",
+        step: "the step row name the route leads to",
+        number: "that step's number",
+        subStep: "the sub-step to start at (1 unless a gate re-run or a holistic fix round)",
+        ticked: "[task numbers] ticked by this call; none on a repeat",
+        granted: "true when this call gave the used-up loop one more allowance",
+        gateRerun: "whether the pause only asked to retry a red gate, read before it was answered",
+        rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
+        pendingTakeovers: "true while a takeover group's tests are not recorded red",
+        challengeRound: "the round Step 11's challenge runs as after this route",
+        challengeDone: "true once the last allowed challenge round has merged",
+        recovery:
+          "true when no applicable verification commit resolves: the full group or whole-build verification runs again, with nothing granted or ticked",
+        problem: "with exit 6: the first fact that refuses the pause",
+      },
+      exitCodes: {
+        [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or malformed",
+        [EXIT_BAD_DECISION]:
+          "the pause is open or breaks an item rule: answer or fix it as `problem` says; nothing written",
+      },
+      run: (ctx) => {
+        const file = path.resolve(ctx.cwd, String(ctx.flags.file));
+        const top = root(ctx.cwd, ctx.flags.root);
+        const statusFile = path.join(path.dirname(file), "status.jsonl");
+        if (!fs.existsSync(statusFile))
+          throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
+        readText(file);
+        const refuse = (problem: string) => {
+          ctx.emit({ route: null, problem });
+          ctx.log(`${path.basename(file)}: ${problem}`);
+          return EXIT_BAD_DECISION;
+        };
+        const header = decisionFileHeader(readIf, file);
+        const from = header.From ?? "";
+        const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
+        const plan = readRunPlan(statusFile);
+        const planFile = plan?.file ?? runPlanPath(statusFile);
+        const planText = plan?.text ?? null;
+        const openTakeover = planText !== null && hasOpenTakeover(planText, statusFile);
+        const pendingTakeovers =
+          planText !== null && pendingTakeoverGroup(planText, statusFile) !== null;
+        const challengeMax = readBkitConfig(top).asks["build.challenge"].max;
+        const runs = readRuns(statusFile);
+        const rows = resumePoint(runs, "build", challengeMax);
+        let state = { round: rows.challengeRound ?? 1, done: rows.challengeDone ?? false };
+        const stepAt = (step: string) => WORKFLOW_STEPS.build.find((x) => x.step === step)!;
+        const live = pauseSourceChanged(file, ctx.cwd);
+        const onVerifyOrHolistic = from === "verify" || from === "holistic";
+        const base = {
+          ticked: [] as number[],
+          granted: false,
+          pendingTakeovers,
+          challengeRound: state.round,
+          challengeDone: state.done,
+        };
+        const recover = () => {
+          const target = recoveryTarget(from === "holistic" ? "build" : "group", openTakeover);
+          ctx.emit({
+            ...base,
+            route: from,
+            record: from,
+            step: target,
+            number: stepAt(target).number,
+            subStep: 1,
+            gateRerun: false,
+            rerunFrom: null,
+            recovery: true,
+          });
+          return EXIT.OK;
+        };
+
+        if (ctx.flags.rerun === true) {
+          const refused = pauseProblem(readIf, file);
+          if (refused !== null) return refuse(refused);
+          const g = gateRerun(
+            { gate: header.Gate ?? null, status: pauseStatus(readIf, file), from },
+            readIf,
+            file,
+          );
+          if (!g.gateRerun || g.rerunFrom === null)
+            throw new CommandError(
+              EXIT.USAGE,
+              `${path.basename(file)} is not an open pause that only asks to retry a red gate`,
+            );
+          if (onVerifyOrHolistic && live === null) return recover();
+          answerRerun(file, ctx.cwd);
+          const target = resolveDecisionTarget("build", g.rerunFrom, undefined, { openTakeover })!;
+          ctx.emit({
+            ...base,
+            route: g.rerunFrom,
+            record: g.rerunFrom,
+            step: target,
+            number: stepAt(target).number,
+            subStep:
+              target === "build-plan-tasks"
+                ? 1
+                : g.rerunFrom === "verify"
+                  ? 8
+                  : g.rerunFrom === "holistic"
+                    ? 5
+                    : 1,
+            gateRerun: true,
+            rerunFrom: g.rerunFrom,
+            recovery: false,
+          });
+          return EXIT.OK;
+        }
+
+        const problem = routeProblem(readIf, file);
+        if (problem !== null) return refuse(problem);
+        const items = decisionItems(readIf, file);
+        const loop = loopItemOf(items, undecidedBesidesLoop(readIf, file).hasLoop);
+        const gaps = items.filter((i) => i !== loop);
+        const named = new Set(
+          items
+            .map((i) => /^task\s+(\d+)\b/i.exec(i.title.trim())?.[1])
+            .filter((n): n is string => n !== undefined)
+            .map(Number),
+        );
+        const unnamedChallenge =
+          from === "challenge" &&
+          planText !== null &&
+          openChallengeTasks(planText, state.round).some((n) => !named.has(n));
+        const fixNow = gaps.some((i) => /^Fix now\b/.test(i.decision ?? ""));
+        const skipOk =
+          onVerifyOrHolistic && skipProblem(readIf, file, { sourceChanged: false }) === null;
+        let route: string;
+        if (from === "challenge" && (fixNow || unnamedChallenge)) {
+          route = "fix";
+          state = nextChallengeState(state, challengeMax, from, route);
+        } else if (fixNow) route = "fix";
+        else if (/^Try again\b/.test(loop?.decision ?? "")) route = "retry";
+        else if (skipOk && live === false) route = "continue";
+        else if (from === "holistic" || from === "verify" || from === "summary") route = from;
+        else route = "tests";
+
+        const rerun =
+          route === "retry"
+            ? gateRerunAtCounts(readIf, file)
+            : { gateRerun: false, rerunFrom: null };
+        if (
+          onVerifyOrHolistic &&
+          live === null &&
+          ((skipOk && route !== "fix" && route !== "retry") ||
+            (route === "retry" && rerun.gateRerun))
+        )
+          return recover();
+
+        const prior =
+          from === "verify"
+            ? "build-plan-verify"
+            : from === "holistic"
+              ? "build-plan-verify-holistic"
+              : from === "tests"
+                ? "build-run-tests"
+                : undefined;
+        let target = resolveDecisionTarget("build", route, prior, {
+          openTakeover,
+          pendingTakeover: pendingTakeovers,
+        });
+        let subStep = 1;
+        if (route === "retry" && rerun.gateRerun && rerun.rerunFrom !== null) {
+          target = resolveDecisionTarget("build", rerun.rerunFrom, undefined, { openTakeover });
+          if (target !== "build-plan-tasks")
+            subStep = rerun.rerunFrom === "verify" ? 8 : rerun.rerunFrom === "holistic" ? 5 : 1;
+        } else if (target === "build-plan-gaps-remediate-holistic") subStep = 9;
+        if (target === undefined)
+          return refuse(`no step follows route ${route} from a ${from || "headerless"} pause`);
+
+        let granted = false;
+        const loops: Record<
+          string,
+          { point: "build.verify" | "build.holistic" | "build.tests"; value?: number }
+        > = {
+          verify: {
+            point: "build.verify",
+            value:
+              group === undefined
+                ? undefined
+                : activeDoneSteps(runs, "build", { step: "build-plan-verify", group }).length,
+          },
+          holistic: {
+            point: "build.holistic",
+            value:
+              activeDoneSteps(runs, "build", { step: "build-plan-gaps-remediate-holistic" })
+                .length + 1,
+          },
+          tests: {
+            point: "build.tests",
+            value: activeDoneSteps(runs, "build", { step: "build-run-tests" }).length,
+          },
+        };
+        const owed = loops[from];
+        if (owed?.value !== undefined)
+          granted = grantLoopAllowance({
+            cwd: top,
+            file: statusFile,
+            workflow: "build",
+            point: owed.point,
+            value: owed.value,
+            group: from === "verify" ? group : undefined,
+          }).granted;
+        const ticked =
+          route === "continue" && planText !== null
+            ? tickDecisionTasks(planFile, readIf, file, from === "verify" ? group : undefined)
+            : [];
+        ctx.emit({
+          ...base,
+          ticked,
+          granted,
+          challengeRound: state.round,
+          challengeDone: state.done,
+          route,
+          record: route === "retry" && rerun.gateRerun ? rerun.rerunFrom : route,
+          step: target,
+          number: stepAt(target).number,
+          subStep,
+          gateRerun: rerun.gateRerun,
+          rerunFrom: rerun.rerunFrom,
+          recovery: false,
+        });
+        return EXIT.OK;
+      },
+    },
     pending: {
       summary:
         "List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item.",
diff --git a/.bkit/core/engine/commands/workflow/loops.ts b/.bkit/core/engine/commands/workflow/loops.ts
index fe28fb2c5..5e65dd3a3 100644
--- a/.bkit/core/engine/commands/workflow/loops.ts
+++ b/.bkit/core/engine/commands/workflow/loops.ts
@@ -2,6 +2,8 @@
 // Kept apart from decisions.ts and status.ts so both can import it without an import cycle.
 
 export interface FixLoop {
+  /** The workflow whose decision or loop question the loop belongs to. */
+  workflow: "build" | "debug";
   /** The loop question's title in a decision file. */
   title: string;
   /** The step that counts the loop's problems. */
@@ -22,6 +24,7 @@ export interface FixLoop {
 
 export const LOOPS: Readonly<Record<string, FixLoop>> = {
   verify: {
+    workflow: "build",
     title: "Verify",
     check: "build-plan-verify",
     fix: "build-plan-gaps-remediate",
@@ -32,6 +35,7 @@ export const LOOPS: Readonly<Record<string, FixLoop>> = {
   },
   // The whole-feature check reopens after each clean round, so its loop starts there. Its allowance is `build.holistic`.
   holistic: {
+    workflow: "build",
     title: "Holistic verify",
     check: "build-plan-verify-holistic",
     fix: "build-plan-gaps-remediate-holistic",
@@ -41,13 +45,31 @@ export const LOOPS: Readonly<Record<string, FixLoop>> = {
     gateTitle: "Holistic gate",
   },
   tests: {
+    workflow: "build",
     title: "Tests",
     check: "build-run-tests",
     fix: "build-failure-diagnose",
     point: "tests",
   },
+  // The debug loop questions have no decision file: `decisions counts --loop=fix|soak` composes them.
+  fix: {
+    workflow: "debug",
+    title: "Fix",
+    check: "debug-run-tests",
+    fix: "debug-failure-remediate",
+    point: "fix",
+  },
+  soak: {
+    workflow: "debug",
+    title: "Soak",
+    check: "debug-run-tests",
+    fix: "debug-failure-soak",
+    point: "soak",
+  },
 };
 
+const buildLoops = () => Object.values(LOOPS).filter((l) => l.workflow === "build");
+
 /** Fix steps outside the build loops, and the test step each one's rounds are judged by. */
 const OTHER_FIX_TESTS: Readonly<Record<string, string>> = {
   "debug-failure-diagnose": "debug-run-tests",
@@ -71,7 +93,7 @@ export function loopGateStep(loop: FixLoop, group?: number): string | undefined
 export function fixTestStep(fix: string, group?: number): string | undefined {
   const other = OTHER_FIX_TESTS[fix];
   if (other !== undefined) return other;
-  const loop = Object.values(LOOPS).find((l) => l.fix === fix);
+  const loop = buildLoops().find((l) => l.fix === fix);
   if (loop === undefined) return undefined;
   return loop.gate === undefined ? loop.check : loopGateStep(loop, group);
 }
@@ -82,6 +104,6 @@ export function fixTestStep(fix: string, group?: number): string | undefined {
  * Undefined for a loop with no gate, whose test step is the check itself.
  */
 export function gatedCheckStep(fix: string): string | undefined {
-  const loop = Object.values(LOOPS).find((l) => l.fix === fix);
+  const loop = buildLoops().find((l) => l.fix === fix);
   return loop?.gate === undefined ? undefined : loop.check;
 }
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 9e0cb99b9..1de6018c9 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1,3 +1,4 @@
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -8,11 +9,14 @@ import {
   decisionHeader,
   decisionItems,
   gateRerun,
+  isPauseSettled,
   openDecision,
   optionAnswer,
   parseDecisionItems,
   pauseStatus,
+  settledPause,
   skipProblem,
+  sourceChangedSinceVerify,
   statusOf,
   undecidedBesidesLoop,
 } from "./open-decision.js";
@@ -684,3 +688,158 @@ describe("decision rows", () => {
     });
   });
 });
+
+describe("pause settlement and live source change", () => {
+  /** A pause whose rows are `rows`; Q1 is the loop question and Q2 the one gap item. */
+  const settleRows = (rows: object[], o: { from?: string } = {}) =>
+    rowDir(orchestratorFile({ from: o.from }), [startRow(true), ...rows]);
+  const CLEAN = () => countsRow({ gate: undefined });
+
+  it("settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks", () => {
+    const accepted = [answerRow(1, "Decide"), answerRow(2, "Accept — the caller caps it")];
+    const cases: Array<[string, { read: (r: string) => string | null; rel: string }, boolean]> = [
+      ["all Accept, Source changed false, Q1 Decide", settleRows([CLEAN(), ...accepted]), true],
+      [
+        "Source changed header missing",
+        settleRows([countsRow({ gate: undefined, sourceChanged: undefined }), ...accepted]),
+        false,
+      ],
+      ["Gate: FAIL header", settleRows([countsRow(), ...accepted]), false],
+      [
+        "a rejected item on a ship row",
+        settleRows([
+          CLEAN(),
+          answerRow(1, "Decide"),
+          answerRow(2, "Accept — the owner confirmed it", { workflow: "ship", rejected: true }),
+        ]),
+        false,
+      ],
+      [
+        "Q1 answered Try again",
+        settleRows([CLEAN(), answerRow(1, "Try again"), answerRow(2, "Accept — fine")]),
+        false,
+      ],
+      ["Q2 undecided", settleRows([CLEAN(), answerRow(1, "Decide")]), false],
+      [
+        "verify pause with Fix now",
+        settleRows([CLEAN(), answerRow(1, "Decide"), answerRow(2, "Fix now — add the cap")]),
+        true,
+      ],
+      [
+        "holistic pause with Fix now",
+        settleRows([CLEAN(), answerRow(1, "Decide"), answerRow(2, "Fix now — add the cap")], {
+          from: "holistic",
+        }),
+        false,
+      ],
+    ];
+    for (const [name, { read, rel }, expected] of cases) {
+      expect(settledPause(read, rel), name).toBe(expected);
+      expect(isPauseSettled(read, rel), name).toBe(expected);
+    }
+    // A pause holding no gap item at all settles nothing: there is nothing to have answered.
+    const bare = [
+      "Question: CHALLENGE",
+      "From: verify",
+      "Group: 1",
+      "",
+      'Reply with a letter per question, or "yes" to take every recommendation.',
+      "",
+    ].join("\n");
+    const zero = rowDir(bare, [startRow(true), CLEAN()]);
+    expect(settledPause(zero.read, zero.rel)).toBe(false);
+    expect(isPauseSettled(zero.read, zero.rel)).toBe(false);
+  });
+
+  /** A git checkout with `src/a.ts` committed and a plan log folder; returns helpers. */
+  function repo() {
+    const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-source-changed-"));
+    tmpDirs.push(root);
+    const git = (...args: string[]) =>
+      spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+        cwd: root,
+        encoding: "utf-8",
+      }).stdout.trim();
+    git("init", "-q", "-b", "dev");
+    fs.mkdirSync(path.join(root, "src"), { recursive: true });
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
+    fs.writeFileSync(path.join(root, ".gitignore"), "ignored.log\n");
+    git("add", "-A");
+    git("commit", "-q", "-m", "base");
+    const sha = git("rev-parse", "HEAD");
+    const logs = path.join(root, "docs/plans/202610/logs/7-x");
+    fs.mkdirSync(logs, { recursive: true });
+    const status = path.join(logs, "status.jsonl");
+    const write = (rows: object[]) =>
+      fs.writeFileSync(status, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+    const verify = (o: Record<string, unknown>) => ({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-verify",
+      status: "DONE",
+      at: "2026-10-01T00:10:00Z",
+      artifacts: [],
+      parentSha: sha,
+      group: 1,
+      ...o,
+    });
+    return { root, git, sha, logs, status, write, verify };
+  }
+
+  it("sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source", () => {
+    const r = repo();
+    r.write([startRow(true), r.verify({})]);
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
+    // Plan logs and ignored files are never source.
+    fs.writeFileSync(path.join(r.root, "ignored.log"), "noise\n");
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
+
+    const settled = rowDir(orchestratorFile(), [
+      startRow(true),
+      countsRow({ gate: undefined, sourceChanged: false }),
+      answerRow(1, "Decide"),
+      answerRow(2, "Accept — the caller caps it"),
+    ]);
+    expect(skipProblem(settled.read, settled.rel)).toBeNull();
+    expect(skipProblem(settled.read, settled.rel, { sourceChanged: false })).toBeNull();
+
+    fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
+    const modified = sourceChangedSinceVerify(r.status, r.root, 1);
+    expect(modified).toBe(true);
+    expect(skipProblem(settled.read, settled.rel, { sourceChanged: modified })).toMatch(/source/i);
+
+    r.git("checkout", "--", "src/a.ts");
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
+    fs.writeFileSync(path.join(r.root, "src/new.ts"), "export const n = 1;\n");
+    const untracked = sourceChangedSinceVerify(r.status, r.root, 1);
+    expect(untracked).toBe(true);
+    expect(skipProblem(settled.read, settled.rel, { sourceChanged: untracked })).not.toBeNull();
+    // Unknown evidence refuses too, whatever the header says.
+    expect(skipProblem(settled.read, settled.rel, { sourceChanged: null })).not.toBeNull();
+  });
+
+  it("sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers", () => {
+    const r = repo();
+    r.write([startRow(true)]);
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
+    expect(sourceChangedSinceVerify(r.status, r.root, null)).toBeNull();
+
+    r.write([startRow(true), r.verify({ parentSha: "0".repeat(40) })]);
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
+
+    // Another group's verification commit is no evidence for group 1.
+    r.write([startRow(true), r.verify({ group: 2 })]);
+    expect(sourceChangedSinceVerify(r.status, r.root, 2)).toBe(false);
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
+
+    // A group verification is no evidence for the whole build.
+    expect(sourceChangedSinceVerify(r.status, r.root, null)).toBeNull();
+    r.write([startRow(true), r.verify({ step: "build-plan-verify-holistic", group: undefined })]);
+    expect(sourceChangedSinceVerify(r.status, r.root, null)).toBe(false);
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
+
+    // A saved header that says false never turns unknown into verified.
+    const saved = rowDir(orchestratorFile(), [startRow(true), countsRow({ gate: undefined })]);
+    expect(skipProblem(saved.read, saved.rel, { sourceChanged: null })).not.toBeNull();
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index c23bd7134..f59fa9970 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -19,7 +19,8 @@ import {
   type StatusEvent,
   type StatusRow,
 } from "../../ledgers/status.js";
-import { CommandError } from "../lib.js";
+import { CommandError, runGit } from "../lib.js";
+import { parsePlanBlocks } from "./plan-blocks.js";
 
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
 export const EXIT_NO_STATUS = 3;
@@ -407,7 +408,7 @@ export function itemProblem(text: string, loop: { options: string[] } | null): s
     const offersStop = loop.options.includes("Stop");
     const offersDecide = loop.options.includes("Decide");
     if ((own > 0 && offersStop) || (own === 0 && offersDecide))
-      return "the `decision-counts` row's loop question was built for a different question count; re-run Decision Pause step 2's `decisions counts` block with the pause's own count flags, since the last row wins and a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`, the `Source changed` header from `--source-changed`), then check again; a resume does not re-run it, so there this ends in the Failure Path";
+      return "the `decision-counts` row's loop question was built for a different question count; re-run Decision Pause step 2's `decisions counts` block with the pause's own count flags, since the last row wins and a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`), then check again; a resume does not re-run it, so there this ends in the Failure Path";
   }
   for (const part of text.split(ITEM_SPLIT).slice(1)) {
     const n = Number(/^\*\*Q(\d+) — /.exec(part)?.[1] ?? 0);
@@ -499,11 +500,16 @@ const ACCEPTED = /^Accept(?: \(assumed\))?(?:$|[ \t]+—)/;
 /**
  * The first fact that stops a settled pause from routing `continue`, or null when all five
  * hold: `From` is `verify` or `holistic`; every item is `Accept` or `Accept (assumed)`; the
- * loop question, when asked, is `Decide`; no `Gate: FAIL` header; and a `Source changed`
- * header that reads `false`. Headers count only in the header block, so a line inside an item
- * never stands in for one. A missing fact refuses; it is never guessed.
+ * loop question, when asked, is `Decide`; no `Gate: FAIL` header; and no source change since
+ * the verification. With `live`, `live.sourceChanged` is the repository's own reading
+ * (`sourceChangedSinceVerify`): `true` and `null` (unknown) refuse whatever the header says, and the
+ * header only has to be present. Without `live`, the header must read `false`. A missing fact refuses; it is never guessed.
  */
-export function skipProblem(source: DecisionSource, rel?: string): string | null {
+export function skipProblem(
+  source: DecisionSource,
+  rel?: string,
+  live?: { sourceChanged?: boolean | null },
+): string | null {
   const { read, rel: r, text } = sourceOf(source, rel);
   const { items, header, hasLoop } = foldDecision(read, r, undefined, text);
   const from = header.From;
@@ -521,10 +527,318 @@ export function skipProblem(source: DecisionSource, rel?: string): string | null
   if (/^FAIL\b/.test(header.Gate ?? "")) return "Gate: FAIL header: the gate is red";
   const changed = header["Source changed"];
   if (changed === undefined) return "no Source changed header";
-  if (changed !== "false") return `Source changed is "${changed}", not false`;
+  if (live === undefined)
+    return changed === "false" ? null : `Source changed is "${changed}", not false`;
+  if (live.sourceChanged === true) return "source changed since the verification (git diff)";
+  if (live.sourceChanged === null || live.sourceChanged === undefined)
+    return "the applicable verification commit is missing or unresolvable, so run the full verification again";
+  return null;
+}
+
+/**
+ * Whether a verify or holistic pause is answered in full: `From` is `verify` or `holistic`, it
+ * holds at least one gap item (any item besides the loop question), the loop question reads
+ * `Decide`, no `Gate: FAIL` header, no item is rejected, and every gap is `Accept` (with or
+ * without words) or, on a verify pause, `Fix now`. A pause with no `Fix now` also needs a
+ * `Source changed` header of `false`. Answer rows of every workflow count.
+ */
+export function settledPause(read: ReadText, rel: string): boolean {
+  const { items, header, hasLoop } = foldDecision(read, rel);
+  const from = header.From;
+  if (from !== "verify" && from !== "holistic") return false;
+  const loop = loopItemOf(items, hasLoop);
+  const gaps = items.filter((i) => i !== loop);
+  if (gaps.length === 0) return false;
+  if (loop !== undefined && !/^Decide\b/.test(loop.decision ?? "")) return false;
+  if (/^FAIL\b/.test(header.Gate ?? "")) return false;
+  const fixNow = (i: DecisionItem) => from === "verify" && /^Fix now\b/.test(i.decision ?? "");
+  if (gaps.some((i) => i.rejected)) return false;
+  if (!gaps.every((i) => fixNow(i) || /^Accept\b/.test(i.decision ?? ""))) return false;
+  return gaps.some(fixNow) || header["Source changed"] === "false";
+}
+
+/** `settledPause`, the one rule `summary.ts`, `decisions` and `steps` share. */
+export const isPauseSettled = (read: ReadText, rel: string): boolean => settledPause(read, rel);
+
+/**
+ * `gateRerun` read from a pause as its last `decision-counts` row saw it: the rows after that row
+ * (answers) are dropped, so a settled `retry` pause still reports the gate re-run it answered.
+ */
+export function gateRerunAtCounts(
+  read: ReadText,
+  rel: string,
+): { gateRerun: boolean; rerunFrom: RerunFrom | null } {
+  const text = read(rel);
+  const statusRel = path.join(path.dirname(rel), "status.jsonl");
+  const rows = decisionRows(read, rel);
+  const lastCounts = rows.map((r) => r.type).lastIndexOf("decision-counts");
+  if (text === null) return { gateRerun: false, rerunFrom: null };
+  if (lastCounts < 0) {
+    // An old file is read as written: its pre-answer state is the text with every `Decision:` line gone.
+    const header = decisionHeader(text);
+    if (!isOldLayout(read, rel, header, rows)) return { gateRerun: false, rerunFrom: null };
+    return gateRerun(
+      { gate: header.Gate ?? null, status: "OPEN", from: header.From ?? "" },
+      text.replace(/^Decision:.*\r?\n/gm, ""),
+    );
+  }
+  const named = new Set(rows.map((r) => JSON.stringify(r)));
+  const kept = new Set(rows.slice(0, lastCounts + 1).map((r) => JSON.stringify(r)));
+  const status = statusRowsBeside(read, rel)
+    .map((r) => JSON.stringify(r))
+    .filter((line) => !named.has(line) || kept.has(line))
+    .join("\n");
+  const atCounts: ReadText = (p) => (p === rel ? text : p === statusRel ? status : read(p));
+  const header = decisionFileHeader(atCounts, rel);
+  return gateRerun(
+    { gate: header.Gate ?? null, status: pauseStatus(atCounts, rel), from: header.From ?? "" },
+    atCounts,
+    rel,
+  );
+}
+
+/** The pause's own status, read from its folded items (an old file's written `Status:` line is not trusted). */
+export function foldedStatus(read: ReadText, rel: string): "OPEN" | "ASSUMED" | "DECIDED" {
+  return statusOf(decisionItems(read, rel), undecidedBesidesLoop(read, rel).hasLoop);
+}
+
+/**
+ * The first fact that stops a pause from routing: a file `pauseProblem` refuses, a question with no
+ * lettered options (an old file passes `pauseProblem` as written), or a question left open.
+ */
+export function routeProblem(read: ReadText, rel: string): string | null {
+  if (read(rel) === null) return `${path.basename(rel)} does not exist`;
+  const refused = pauseProblem(read, rel);
+  if (refused !== null) return refused;
+  const items = decisionItems(read, rel);
+  const bare = items.find((i) => i.options.length === 0);
+  if (bare !== undefined) return `Q${bare.n} has no lettered options`;
+  if (items.length === 0) return "the file holds no question";
+  const status = foldedStatus(read, rel);
+  return status === "OPEN" ? "the pause still has unanswered questions" : null;
+}
+
+/** Paths a code change is judged on: everything but plan logs and ledgers. */
+export const SOURCE_PATHS = [
+  ".",
+  ":(exclude)docs/plans",
+  ":(exclude)docs/*.jsonl",
+  ":(exclude).bkit/*.jsonl",
+];
+
+/** The checkout a status.jsonl under `docs/plans/` belongs to; `cwd` when it is elsewhere. */
+export function checkoutOf(file: string, cwd: string): string {
+  const abs = path.resolve(cwd, file);
+  const at = abs.lastIndexOf(`${path.sep}docs${path.sep}plans${path.sep}`);
+  return at < 0 ? cwd : abs.slice(0, at);
+}
+
+/**
+ * Whether source changed since the applicable verification: the last `DONE` `build-plan-verify`
+ * row of `group` (`build-plan-verify-holistic` when `group` is null) names a commit, and git shows
+ * a tracked change or an untracked, non-ignored file against it. Null when the row, its
+ * `parentSha` or the commit is missing: the verification has to run again.
+ */
+export function sourceChangedSinceVerify(
+  statusFile: string,
+  cwd: string,
+  group: number | null,
+): boolean | null {
+  if (!fs.existsSync(statusFile)) return null;
+  const parsed = parseStatusLines(fs.readFileSync(statusFile, "utf-8"), statusFile);
+  if ("line" in parsed) return null;
+  const step = group === null ? "build-plan-verify-holistic" : "build-plan-verify";
+  const row = parsed.rows
+    .filter(
+      (r) =>
+        r.type === "step-done" &&
+        r.workflow === "build" &&
+        r.step === step &&
+        r.status === "DONE" &&
+        (group === null || r.group === group),
+    )
+    .at(-1);
+  const sha = row?.parentSha;
+  if (typeof sha !== "string" || !/^[0-9a-f]{7,64}$/i.test(sha)) return null;
+  const top = checkoutOf(statusFile, cwd);
+  if (!runGit(top, ["cat-file", "-e", `${sha}^{commit}`]).ok) return null;
+  // The run's own log folder is never source, wherever it sits.
+  const logDir = path.relative(fs.realpathSync(top), fs.realpathSync(path.dirname(statusFile)));
+  const paths = [...SOURCE_PATHS, ...(logDir === "" ? [] : [`:(exclude)${logDir}`])];
+  const diff = runGit(top, ["diff", "--quiet", sha, "--", ...paths]);
+  if (!diff.ok) return diff.stderr === "" ? true : null;
+  const untracked = runGit(top, ["ls-files", "--others", "--exclude-standard", "--", ...paths]);
+  if (!untracked.ok) return null;
+  return untracked.stdout !== "";
+}
+
+/**
+ * Whether source changed since the verification a verify or holistic pause judged, read from git
+ * and the `status.jsonl` beside `decision`; null when the pause is neither or no applicable
+ * verification commit resolves.
+ */
+export function pauseSourceChanged(decision: string, cwd: string): boolean | null {
+  if (!fs.existsSync(decision)) return null;
+  const header = decisionHeader(fs.readFileSync(decision, "utf-8"));
+  const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+  const statusFile = path.join(path.dirname(decision), "status.jsonl");
+  if (header.From === "holistic") return sourceChangedSinceVerify(statusFile, cwd, null);
+  if (header.From !== "verify" || group === null) return null;
+  return sourceChangedSinceVerify(statusFile, cwd, group);
+}
+
+/** The unticked tasks of the plan whose `**Round:**` meta names `round`: the build challenge's open tasks. */
+export function openChallengeTasks(text: string, round: number): number[] {
+  return parsePlanBlocks(text)
+    .tasks.filter((t) => {
+      if (t.done) return false;
+      const m = /\*\*Round:\*\*\s*([0-9][0-9,\s]*)/.exec(t.text);
+      return m !== null && m[1]!.split(",").some((r) => Number(r.trim()) === round);
+    })
+    .map((t) => t.task);
+}
+
+const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
+
+/** The `build-takeover` rows' task numbers and the `build-tests-red` entry keys of a status file. */
+function takeoverState(statusPath: string): { named: Set<number>; reds: Set<string> } {
+  const named = new Set<number>();
+  const reds = new Set<string>();
+  if (!fs.existsSync(statusPath)) return { named, reds };
+  const parsed = parseStatusLines(fs.readFileSync(statusPath, "utf-8"), statusPath);
+  if ("line" in parsed) return { named, reds };
+  for (const r of parsed.rows) {
+    if (r.type !== "step-done" || r.workflow !== "build") continue;
+    if (r.step === "build-takeover" && typeof r.task === "number") named.add(r.task);
+    if (r.step === "build-tests-red" && typeof r.group === "number" && Array.isArray(r.tests))
+      for (const t of r.tests as Array<{ task: number; test: string; testName: string }>)
+        reds.add(JSON.stringify([t.task, t.test, t.testName]));
+  }
+  return { named, reds };
+}
+
+/**
+ * All takeover groups whose tests half has not run: the plan's unticked tasks a `build-takeover`
+ * row names, in ascending group order, holding a planned test with no `build-tests-red` entry.
+ */
+export function pendingTakeoverGroups(
+  text: string,
+  statusPath: string,
+): Array<{ group: number; tasks: number[] }> {
+  const { named, reds } = takeoverState(statusPath);
+  const open = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
+  const out: Array<{ group: number; tasks: number[] }> = [];
+  for (const group of [...new Set(open.map((t) => t.group))].sort((a, b) => a - b)) {
+    const mine = open.filter((t) => t.group === group);
+    const unrecorded = mine.some((t) => {
+      const tf = t.testFirst;
+      return (
+        tf !== undefined &&
+        tf.malformed.length === 0 &&
+        tf.tests.some((x) => !reds.has(JSON.stringify([t.task, x.test, x.name])))
+      );
+    });
+    if (unrecorded) out.push({ group, tasks: mine.map((t) => t.task) });
+  }
+  return out;
+}
+
+/** The earliest takeover group with unrecorded red tests, else null. */
+export const pendingTakeoverGroup = (
+  text: string,
+  statusPath: string,
+): { group: number; tasks: number[] } | null => pendingTakeoverGroups(text, statusPath)[0] ?? null;
+
+/**
+ * The plan beside a run's status file: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` →
+ * `docs/plans/{YYYYMM}/{FID}-plan.md`.
+ */
+export function runPlanPath(statusFile: string): string {
+  const logs = path.dirname(statusFile);
+  return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
+}
+
+/**
+ * The text of a run's plan: the plan beside its logs (`runPlanPath`), else `plan.md` one folder
+ * above a log folder kept outside `docs/plans`; null when neither exists.
+ */
+export function readRunPlan(statusFile: string): { file: string; text: string } | null {
+  const flat = path.join(path.dirname(path.dirname(statusFile)), "plan.md");
+  for (const file of [runPlanPath(statusFile), flat])
+    if (fs.existsSync(file)) return { file, text: fs.readFileSync(file, "utf-8") };
   return null;
 }
 
+/** Whether any takeover task a `build-takeover` row names is still unticked. */
+export function hasOpenTakeover(text: string, statusPath: string): boolean {
+  const { named } = takeoverState(statusPath);
+  return parsePlanBlocks(text).tasks.some((t) => !t.done && named.has(t.task));
+}
+
+/** The task numbers of the items answered `Accept`, each named at the start of its title (`Task {N}`). */
+export function acceptedTaskNumbers(read: ReadText, rel: string): number[] {
+  return decisionItems(read, rel)
+    .filter((it) => it.decision !== null && /^Accept\b/.test(it.decision))
+    .map((it) => /^task\s+(\d+)\b/i.exec(it.title.trim()))
+    .filter((m): m is RegExpExecArray => m !== null)
+    .map((m) => Number(m[1]));
+}
+
+/**
+ * The first header fact that stops `--decision` from ticking, or null: `From` is `verify` or
+ * `holistic`, no `Gate: FAIL` header, and a verify file's `Group` is `group`. Headers count
+ * only in the header block, merged with the `decision-counts` row (`decisionFileHeader`).
+ */
+export function decisionProblem(
+  header: Record<string, string>,
+  group: number | undefined,
+): string | null {
+  const from = header.From;
+  if (from === undefined) return "no From header";
+  if (from !== "verify" && from !== "holistic") return `From is "${from}", not verify or holistic`;
+  if (/^FAIL\b/.test(header.Gate ?? "")) return "Gate: FAIL header: the gate is red";
+  if (from === "holistic") return null;
+  if (header.Group === undefined) return "no Group header";
+  if (group === undefined) return "missing required flag --group for a From: verify file";
+  if (header.Group !== String(group)) return `Group is "${header.Group}", not group ${group}`;
+  return null;
+}
+
+/**
+ * Ticks, once, the tasks a settled verify (its own `group`) or holistic pause accepted: each item
+ * answered `Accept` whose title starts `Task {N}` and whose task is in scope. Returns the numbers
+ * ticked, none for a pause with `Gate: FAIL`, another group or a `From` besides verify or holistic.
+ */
+export function tickDecisionTasks(
+  planFile: string,
+  read: ReadText,
+  rel: string,
+  group?: number,
+): number[] {
+  if (decisionProblem(decisionFileHeader(read, rel), group) !== null) return [];
+  const text = fs.readFileSync(planFile, "utf-8");
+  const tasks = parsePlanBlocks(text).tasks.filter((t) => group === undefined || t.group === group);
+  const accepted = acceptedTaskNumbers(read, rel);
+  const lines = text.split(/\r?\n/);
+  const ticked: number[] = [];
+  for (const n of accepted) {
+    const task = tasks.find((t) => t.task === n);
+    if (task === undefined || ticked.includes(n)) continue;
+    for (let i = task.line - 1; i < task.end; i++) {
+      const box = TASK_BOX.exec(lines[i]!);
+      if (box === null || Number(box[3]) !== n) continue;
+      if (box[2] === " ") {
+        lines[i] = lines[i]!.replace(/^(\s*)- \[ \] /, "$1- [x] ");
+        ticked.push(n);
+      }
+      break;
+    }
+  }
+  if (ticked.length > 0)
+    fs.writeFileSync(planFile, lines.join(text.includes("\r\n") ? "\r\n" : "\n"));
+  return ticked;
+}
+
 /** An OPEN Decision Pause file of the current run, as `workflows start` prints it. */
 export interface OpenDecision {
   file: string;
@@ -561,6 +875,62 @@ export function unwrittenPause(read: ReadText, rel: string): boolean {
   return pauseProblem(read, rel) !== null || items.length === 0;
 }
 
+/**
+ * Whether a verify or holistic pause's finding snapshot is replaced: a later `DONE` verification
+ * of the same group (the whole build, for a holistic pause) than the pause's creation, which is its
+ * first `decision-counts` row, else its file's last write. Another group's result never replaces it.
+ */
+function supersededPause(
+  read: ReadText,
+  rel: string,
+  abs: string,
+  header: Record<string, string>,
+): boolean {
+  const from = header.From;
+  if (from !== "verify" && from !== "holistic") return false;
+  if (from === "verify" && !/^[0-9]+$/.test(header.Group ?? "")) return false;
+  const counts = decisionRows(read, rel).find((r) => r.type === "decision-counts");
+  const made = counts === undefined ? fs.statSync(abs).mtimeMs : Date.parse(String(counts.at));
+  if (!Number.isFinite(made)) return false;
+  const step = from === "verify" ? "build-plan-verify" : "build-plan-verify-holistic";
+  return statusRowsBeside(read, rel).some(
+    (r) =>
+      r.type === "step-done" &&
+      r.workflow === "build" &&
+      r.step === step &&
+      r.status === "DONE" &&
+      (from === "holistic" || String(r.group) === header.Group) &&
+      Date.parse(String(r.at)) > made,
+  );
+}
+
+/**
+ * The highest decision number among the run's pause files a later verification replaced
+ * (`supersededPause`), 0 when none: a new pause takes the number after it and never overwrites it.
+ */
+export function supersededDecisionNumber(
+  logDir: string,
+  tree: string,
+  workflow: string,
+  run: number,
+): number {
+  if (!fs.existsSync(logDir)) return 0;
+  const name = new RegExp(`^${workflow}-decision-${run}-([0-9]+)\\.md$`);
+  let highest = 0;
+  for (const f of fs.readdirSync(logDir)) {
+    const m = name.exec(f);
+    if (m === null) continue;
+    const rel = path.relative(tree, path.join(logDir, f));
+    const read: ReadText = (r) => {
+      const abs = path.join(tree, r);
+      return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+    };
+    if (supersededPause(read, rel, path.join(logDir, f), decisionHeader(read(rel) ?? "")))
+      highest = Math.max(highest, Number(m[1]));
+  }
+  return highest;
+}
+
 /**
  * The highest-numbered `{workflow}-decision-{run}-{N}.md` in `logDir` whose header holds
  * `Status: OPEN`, or a `DECIDED` / `ASSUMED` file that none of the run's `{workflow}-decision`
@@ -596,6 +966,7 @@ export function openDecision(
     const status = pauseStatus(read, rel);
     const unfinished = (status === "DECIDED" || status === "ASSUMED") && !finished.includes(rel);
     if ((status !== "OPEN" && !unfinished) || unwrittenPause(read, rel)) continue;
+    if (workflow === "build" && supersededPause(read, rel, path.join(logDir, f), header)) continue;
     const counted = decisionRows(read, rel).some((r) => r.type === "decision-counts");
     const questions = pauseProblem(read, rel) === null ? items.length : 0;
     const num = (key: string) => {
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index 149ed6e2c..d2a32fb6c 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -1079,3 +1079,187 @@ describe("a takeover of an earlier task's planned test", () => {
     expect(exceptionGreen.json.unproven).toEqual([]);
   });
 });
+
+describe("missing verification evidence recovery over the real CLI", () => {
+  const GONE = "0".repeat(40);
+  const DECISION = "logs/build-decision-1-1.md";
+  /** An open mixed pause saved with a header that says nothing changed: Q1 answered, Q2 not. */
+  const MIXED = (from: string) =>
+    [
+      "Status: OPEN",
+      `From: ${from}`,
+      "Group: 1",
+      "Source changed: false",
+      "",
+      "**Q1 — Task 1 gap:** accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — minor",
+      "Decision: Accept — minor",
+      "",
+      "**Q2 — Task 2 gap:** accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — minor",
+      "",
+    ].join("\n");
+  /** The local verification fixture: it writes its entry marker first, then the report. */
+  const VERIFY_FIXTURE = [
+    'import fs from "node:fs";',
+    "const [scope, group, outcome, n] = process.argv.slice(2);",
+    "fs.writeFileSync(`logs/verify-entered-${scope}-${group}.marker`, `${scope} ${group}\\n`);",
+    'const pass = outcome === "PASS";',
+    "fs.writeFileSync(`logs/verify-${n}.md`, [",
+    "  `Verdict: ${outcome}`,",
+    "  `Failures: ${pass ? 0 : 1}`,",
+    '  `Fixable: ${pass ? "false" : "true"}`, "Tasks: none", "Loosened: none", "",',
+    '  "<!-- verdict:end -->", "", "# Verify", "", "## Scope", "", `Group ${group}`, "",',
+    '  "## Groups Verified", "", "None", "", "## Integration Gaps", "", "None", "",',
+    '  "## Previously Attempted", "", "None", "", "## Notes", "", "Checked.", "",',
+    '  "## Identified Gaps Log", "", ...(pass ? ["None"] : ["- Gap one at `a.ts:1` — Fixable: true"]), "",',
+    '].join("\\n"));',
+    "",
+  ].join("\n");
+
+  /** Seeds a run whose `step` row names a commit that no longer exists, plus the saved mixed pause. */
+  const seed = (step: string, from: string, extra: object[] = []) => {
+    write("verify-fixture.mjs", VERIFY_FIXTURE);
+    write(DECISION, MIXED(from));
+    const rows = [
+      { type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step,
+        status: "DONE",
+        at: "2026-11-01T00:10:00Z",
+        parentSha: GONE,
+        attempt: 1,
+        verdict: "PASS",
+        failures: 0,
+        artifacts: [],
+        ...(step === "build-plan-verify" ? { group: 1 } : {}),
+      },
+      ...extra,
+    ];
+    write(STATUS, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+    git("add", "-A");
+    git("commit", "-q", "-m", `seed ${step}`);
+  };
+  const resume = () => bkit("status", "resume", "--workflow=build", `--file=${STATUS}`);
+  const read = (rel: string) => fs.readFileSync(path.join(cwd, rel), "utf-8");
+
+  it(
+    "real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer",
+    () => {
+      for (const outcome of ["PASS", "FAIL"] as const) {
+        // Group scope: the saved pause is not asked; full group verification comes first.
+        fs.rmSync(path.join(cwd, "logs/verify-entered-group-1.marker"), { force: true });
+        seed("build-plan-verify", "verify");
+        const decisionBefore = read(DECISION);
+        const planBefore = read("plan.md");
+        const recovery = resume();
+        expect(recovery.status, recovery.stderr).toBe(0);
+        expect(recovery.json).toMatchObject({
+          step: "build-plan-verify",
+          number: 8,
+          verificationRecovery: { scope: "group", group: 1 },
+        });
+        expect(String(recovery.json.verificationRecovery.file)).toContain("build-decision-1-1.md");
+        // Recovery asks nothing, answers nothing and writes nothing.
+        expect(read(DECISION)).toBe(decisionBefore);
+        expect(resume().json.verificationRecovery).toMatchObject({ scope: "group", group: 1 });
+
+        // Run the verification for real: the entry marker proves it ran before any result exists.
+        expect(fs.existsSync(path.join(cwd, "logs/verify-entered-group-1.marker"))).toBe(false);
+        const ran = spawnSync("node", ["verify-fixture.mjs", "group", "1", outcome, "2"], {
+          cwd,
+          env,
+          encoding: "utf-8",
+        });
+        expect(ran.status, ran.stderr).toBe(0);
+        expect(read("logs/verify-entered-group-1.marker")).toBe("group 1\n");
+        expect(read(STATUS)).not.toContain('"attempt":2');
+
+        // Only now is the fresh result recorded.
+        const finished = bkit(
+          "steps",
+          "finish",
+          `--file=${STATUS}`,
+          "--workflow=build",
+          "--step=build-plan-verify",
+          "--group=1",
+          "--attempt=2",
+          "--agent=bkit-build-plan-verify",
+          "--artifact=logs/verify-2.md",
+          "--commit=none",
+        );
+        expect(finished.status, finished.stderr).toBe(0);
+        expect(finished.json).toMatchObject({ verdict: outcome, attempt: 2 });
+
+        // After a restart (a new process), the fresh result decides: no recovery, the stale
+        // questions are not asked, no tick or grant happened, and the old answers are intact.
+        const after = resume();
+        expect(after.status, after.stderr).toBe(0);
+        expect(after.json.verificationRecovery).toBeFalsy();
+        expect(after.json.questions).toBeNull();
+        expect(read(DECISION)).toBe(decisionBefore);
+        expect(read("plan.md")).toBe(planBefore);
+        expect(read(STATUS)).not.toContain("allowance-granted");
+        git("add", "-A");
+        git("commit", "-q", "-m", `fresh ${outcome}`);
+      }
+
+      // Whole-build scope with an unfinished takeover task: its code is built first.
+      seed("build-plan-verify-holistic", "holistic", [
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-takeover",
+          status: "DONE",
+          at: "2026-11-01T00:11:00Z",
+          parentSha: GONE,
+          artifacts: [],
+          task: 2,
+          from: 1,
+          test: SECOND.file,
+          name: SECOND.name,
+          reason: "prior change",
+        },
+      ]);
+      expect(resume().json).toMatchObject({
+        step: "build-plan-tasks",
+        number: 7,
+        verificationRecovery: { scope: "build" },
+      });
+      // The takeover task ticked: whole-build verification is the target.
+      write("plan.md", read("plan.md").replace("- [ ] **TASK 2:**", "- [x] **TASK 2:**"));
+      expect(resume().json).toMatchObject({
+        step: "build-plan-verify-holistic",
+        number: 10,
+        verificationRecovery: { scope: "build" },
+      });
+      const ranBuild = spawnSync("node", ["verify-fixture.mjs", "build", "0", "PASS", "3"], {
+        cwd,
+        env,
+        encoding: "utf-8",
+      });
+      expect(ranBuild.status, ranBuild.stderr).toBe(0);
+      expect(fs.existsSync(path.join(cwd, "logs/verify-entered-build-0.marker"))).toBe(true);
+      const wholeFinished = bkit(
+        "steps",
+        "finish",
+        `--file=${STATUS}`,
+        "--workflow=build",
+        "--step=build-plan-verify-holistic",
+        "--attempt=2",
+        "--agent=bkit-build-plan-verify",
+        "--artifact=logs/verify-3.md",
+        "--commit=none",
+      );
+      expect(wholeFinished.status, wholeFinished.stderr).toBe(0);
+      expect(resume().json.verificationRecovery).toBeFalsy();
+    },
+    BUDGET.testTimeout * 4,
+  );
+});
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 35af425d9..a31321252 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -2072,3 +2072,292 @@ describe("bkit status invocation", () => {
     });
   });
 });
+
+describe("bkit status resume with an unticked takeover task", () => {
+  const TEST = "src/a.test.ts";
+  const takeoverPlan = (ticked: boolean) =>
+    [
+      "# Plan",
+      "",
+      "## The work",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### GROUP 1: Group 1 title",
+      "",
+      "<!-- bkit:task 1 start -->",
+      "- [x] **TASK 1:** Task 1 title.",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`adds a row\` fails on the stub`,
+      "<!-- bkit:task 1 end -->",
+      "",
+      "<!-- bkit:group 1 end -->",
+      "",
+      "<!-- bkit:group 2 start -->",
+      "### GROUP 2: Planned tests the build took over",
+      "",
+      "<!-- bkit:task 2 start -->",
+      `- [${ticked ? "x" : " "}] **TASK 2:** Take over \`adds a row\` from TASK 1`,
+      "  - **DEPENDS ON:** 1",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`adds a row\` fails until TASK 1's code exists: prior change`,
+      "<!-- bkit:task 2 end -->",
+      "",
+      "<!-- bkit:group 2 end -->",
+      "",
+    ].join("\n");
+  const takeoverRow = {
+    type: "step-done",
+    workflow: "build",
+    step: "build-takeover",
+    status: "DONE",
+    at: "2026-11-01T00:11:00Z",
+    parentSha: SHA,
+    artifacts: [],
+    task: 2,
+    from: 1,
+    test: TEST,
+    name: "adds a row",
+    reason: "prior change",
+  };
+  const redRow = {
+    type: "step-done",
+    workflow: "build",
+    step: "build-tests-red",
+    status: "DONE",
+    at: "2026-11-01T00:12:00Z",
+    parentSha: SHA,
+    artifacts: [],
+    group: 2,
+    tests: [{ task: 2, test: TEST, testName: "adds a row", state: "red", blob: null }],
+  };
+  /** A red holistic pause: the loop question the only one undecided. */
+  const holisticPause = [
+    "Status: OPEN",
+    "From: holistic",
+    "Group: 1",
+    "Gate: FAIL",
+    "",
+    "build holistic: attempt 3 of 3",
+    "",
+    "## Progress",
+    "",
+    "**Q1 — Holistic loop:** another fix round?",
+    "A) Try again — another fix round runs",
+    "B) Stop — the run ends here",
+    "Recommended: A) Try again — the last round made progress",
+    "",
+  ].join("\n");
+
+  /** A checkout laid out as a feature's logs: status rows, the run plan beside them, and `pause` when given. */
+  function feature(o: { rows: object[]; ticked?: boolean; pause?: string }) {
+    const root = tmp();
+    const logs = path.join(root, "docs/plans/202612/logs/9-x");
+    fs.mkdirSync(logs, { recursive: true });
+    const status = path.join(logs, "status.jsonl");
+    fs.writeFileSync(status, o.rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+    fs.writeFileSync(
+      path.join(root, "docs/plans/202612/9-x-plan.md"),
+      takeoverPlan(o.ticked === true),
+    );
+    if (o.pause !== undefined) fs.writeFileSync(path.join(logs, "build-decision-1-1.md"), o.pause);
+    return { root, status };
+  }
+  const resume = (f: { root: string; status: string }) =>
+    run(["status", "resume", "--workflow=build", `--file=${f.status}`], f.root);
+  const holisticRows = [
+    started("build", "2026-11-01T00:00:00Z"),
+    done("build", "build-plan-verify-holistic", "2026-11-01T00:10:00Z", { verdict: "FAIL" }),
+    takeoverRow,
+  ];
+
+  it("status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red", async () => {
+    const plain = await resume(feature({ rows: holisticRows, pause: holisticPause }));
+    expect(plain.code).toBe(0);
+    expect(plain.json).toMatchObject({
+      gateRerun: true,
+      rerunFrom: "holistic",
+      step: "build-plan-tasks",
+      number: 7,
+      title: "Plan Execute",
+    });
+    const recorded = await resume(
+      feature({ rows: [...holisticRows, redRow], pause: holisticPause }),
+    );
+    expect(recorded.json).toMatchObject({
+      gateRerun: true,
+      rerunFrom: "holistic",
+      step: "build-plan-tasks",
+      number: 7,
+    });
+    // Every takeover task ticked: the holistic gate re-runs at Step 10 as before.
+    const built = await resume(
+      feature({ rows: [...holisticRows, redRow], ticked: true, pause: holisticPause }),
+    );
+    expect(built.json).toMatchObject({ gateRerun: true, rerunFrom: "holistic", number: 10 });
+  });
+
+  it("status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked", async () => {
+    const decided = (route: string, extra: object[] = []) => [
+      ...holisticRows,
+      ...extra,
+      done("build", "build-decision", "2026-11-01T00:20:00Z", { route }),
+    ];
+    for (const route of ["continue", "holistic"]) {
+      const r = await resume(feature({ rows: decided(route) }));
+      expect(r.code, route).toBe(0);
+      expect(r.json, route).toMatchObject({
+        step: "build-plan-tasks",
+        number: 7,
+        title: "Plan Execute",
+      });
+      const afterRed = await resume(feature({ rows: decided(route, [redRow]) }));
+      expect(afterRed.json, route).toMatchObject({ step: "build-plan-tasks", number: 7 });
+    }
+    // With every takeover task ticked the recorded routes stand.
+    const cont = await resume(feature({ rows: decided("continue", [redRow]), ticked: true }));
+    expect(cont.json).toMatchObject({ step: "build-challenge", number: 11 });
+    const hol = await resume(feature({ rows: decided("holistic", [redRow]), ticked: true }));
+    expect(hol.json).toMatchObject({ step: "build-plan-verify-holistic", number: 10 });
+  });
+
+  /** `feature`, in a git checkout whose HEAD is the commit a verify row can name. */
+  function recoverable(o: {
+    rows: (sha: string) => object[];
+    pause?: string;
+    ticked?: boolean;
+    resolvable: boolean;
+  }) {
+    const root = tmp();
+    const git = (...args: string[]) =>
+      spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+        cwd: root,
+        encoding: "utf-8",
+      }).stdout.trim();
+    git("init", "-q", "-b", "dev");
+    fs.writeFileSync(path.join(root, "a.ts"), "export const a = 1;\n");
+    git("add", "-A");
+    git("commit", "-q", "-m", "base");
+    const sha = o.resolvable ? git("rev-parse", "HEAD") : "0".repeat(40);
+    const logs = path.join(root, "docs/plans/202612/logs/9-x");
+    fs.mkdirSync(logs, { recursive: true });
+    const status = path.join(logs, "status.jsonl");
+    fs.writeFileSync(
+      status,
+      o
+        .rows(sha)
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+    fs.writeFileSync(
+      path.join(root, "docs/plans/202612/9-x-plan.md"),
+      takeoverPlan(o.ticked === true),
+    );
+    if (o.pause !== undefined) fs.writeFileSync(path.join(logs, "build-decision-1-1.md"), o.pause);
+    return { root, status };
+  }
+  const verifyRow = (sha: string, step: string, extra: Record<string, unknown> = {}) =>
+    done("build", step, "2026-11-01T00:10:00Z", { verdict: "FAIL", parentSha: sha, ...extra });
+  /** An open pause with one answered item and one unanswered one: a mixed pause. */
+  const mixedPause = (from: string) =>
+    [
+      "Status: OPEN",
+      `From: ${from}`,
+      "Group: 1",
+      "Source changed: false",
+      "",
+      "**Q1 — Task 1 gap:** accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — minor",
+      "Decision: Accept — minor",
+      "",
+      "**Q2 — Task 3 gap:** accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — minor",
+      "",
+    ].join("\n");
+
+  it("status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers", async () => {
+    // An open mixed pause whose group verification commit cannot be resolved: the signal comes
+    // before the unanswered question, names the group, and leaves the questions as they are.
+    const mixed = recoverable({
+      resolvable: false,
+      rows: (sha) => [
+        started("build", "2026-11-01T00:00:00Z"),
+        verifyRow(sha, "build-plan-verify", { group: 1 }),
+      ],
+      pause: mixedPause("verify"),
+    });
+    const decisionBefore = fs.readFileSync(
+      path.join(path.dirname(mixed.status), "build-decision-1-1.md"),
+      "utf-8",
+    );
+    const open = await resume(mixed);
+    expect(open.code).toBe(0);
+    expect(open.json).toMatchObject({
+      step: "build-plan-verify",
+      number: 8,
+      verificationRecovery: { scope: "group", group: 1 },
+    });
+    expect(String(open.json.verificationRecovery.file)).toMatch(/build-decision-1-1\.md$/);
+    expect(
+      fs.readFileSync(path.join(path.dirname(mixed.status), "build-decision-1-1.md"), "utf-8"),
+    ).toBe(decisionBefore);
+
+    // The same pause with a resolvable commit asks its question as before: no recovery signal.
+    const known = recoverable({
+      resolvable: true,
+      rows: (sha) => [
+        started("build", "2026-11-01T00:00:00Z"),
+        verifyRow(sha, "build-plan-verify", { group: 1 }),
+      ],
+      pause: mixedPause("verify"),
+    });
+    expect((await resume(known)).json.verificationRecovery).toBeFalsy();
+
+    // A recorded settled decision: continue does not skip the verification whose commit is gone.
+    const recorded = (route: string, step: string, group?: object) =>
+      recoverable({
+        resolvable: false,
+        rows: (sha) => [
+          started("build", "2026-11-01T00:00:00Z"),
+          verifyRow(sha, step, group),
+          done("build", "build-decision", "2026-11-01T00:20:00Z", { route, parentSha: sha }),
+        ],
+      });
+    const group = await resume(recorded("continue", "build-plan-verify", { group: 1 }));
+    expect(group.json).toMatchObject({
+      step: "build-plan-verify",
+      number: 8,
+      verificationRecovery: { scope: "group", group: 1 },
+    });
+    const whole = await resume(recorded("continue", "build-plan-verify-holistic"));
+    expect(whole.json).toMatchObject({
+      step: "build-plan-verify-holistic",
+      number: 10,
+      verificationRecovery: { scope: "build" },
+    });
+
+    // Unfinished takeover code is built first; verification follows it.
+    const takeover = recoverable({
+      resolvable: false,
+      rows: (sha) => [
+        started("build", "2026-11-01T00:00:00Z"),
+        verifyRow(sha, "build-plan-verify-holistic"),
+        { ...takeoverRow, parentSha: sha },
+        done("build", "build-decision", "2026-11-01T00:20:00Z", {
+          route: "continue",
+          parentSha: sha,
+        }),
+      ],
+    });
+    expect((await resume(takeover)).json).toMatchObject({
+      step: "build-plan-tasks",
+      number: 7,
+      verificationRecovery: { scope: "build" },
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index a77388267..c0104aec0 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -44,8 +44,21 @@ import {
   type RunContext,
 } from "../lib.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
-import { gateRerun, openDecision } from "./open-decision.js";
-import { WORKFLOW_STEPS, isResumable, resumePoint } from "./step-table.js";
+import {
+  gateRerun,
+  hasOpenTakeover,
+  type OpenDecision,
+  openDecision,
+  readRunPlan,
+  sourceChangedSinceVerify,
+} from "./open-decision.js";
+import {
+  WORKFLOW_STEPS,
+  isResumable,
+  recoveryTarget,
+  resumePoint,
+  type ResumePoint,
+} from "./step-table.js";
 
 // ---------------------------------------------------------------------------
 // Shared with counters / steps
@@ -420,6 +433,59 @@ function oneOf(v: string, allowed: string[], flag: string): string {
 // Command
 // ---------------------------------------------------------------------------
 
+/** The decision rows' prior verification step names, by scope. */
+const HOLISTIC_STEPS = new Set([
+  "build-plan-verify-holistic",
+  "build-holistic-gate",
+  "build-plan-gaps-remediate-holistic",
+]);
+
+/**
+ * Whether the verification an open or just-recorded pause relied on has no commit to compare with:
+ * the full group or whole-build verification has to run again. Null when the verification commit
+ * resolves or no pause relies on one. `target` is the verify step that runs again.
+ */
+function verificationRecovery(
+  runs: WorkflowRun[],
+  point: ResumePoint,
+  open: OpenDecision | null,
+  file: string,
+  root: string,
+): { file: string | null; scope: "group" | "build"; group: number | null; target: string } | null {
+  let scope: "group" | "build" | null = null;
+  let group: number | null = null;
+  let pauseFile: string | null = null;
+  if (open !== null && (open.from === "verify" || open.from === "holistic")) {
+    scope = open.from === "verify" ? "group" : "build";
+    group = open.from === "verify" ? open.group : null;
+    pauseFile = open.file;
+  } else if (open === null && point.after === "build-decision") {
+    const steps = lastRun(runs, "build")?.steps ?? [];
+    const decision = steps.filter((s) => s.step === "build-decision" && s.status === "DONE").at(-1);
+    if ((decision as { route?: unknown } | undefined)?.route !== "continue") return null;
+    const known = new Set(WORKFLOW_STEPS.build.map((s) => s.step));
+    const prior = steps
+      .slice(0, steps.lastIndexOf(decision!))
+      .filter((s) => s.status === "DONE" && s.step !== "build-decision" && known.has(s.step))
+      .at(-1);
+    if (prior === undefined) return null;
+    scope = HOLISTIC_STEPS.has(prior.step) ? "build" : "group";
+    group = scope === "group" ? ((prior.group as number | undefined) ?? point.group) : null;
+  }
+  if (scope === null || (scope === "group" && group === null)) return null;
+  // Only a log inside a git checkout names commits that can be compared.
+  const inside = (p: string) => fs.realpathSync(p);
+  if (!inside(path.dirname(file)).startsWith(inside(root) + path.sep)) return null;
+  if (git(root, ["rev-parse", "--git-dir"]) === null) return null;
+  if (sourceChangedSinceVerify(file, root, group) !== null) return null;
+  return {
+    file: pauseFile,
+    scope,
+    group,
+    target: recoveryTarget(scope, false),
+  };
+}
+
 export const statusCommand: CommandSpec = {
   noun: "status",
   summary: "Read and annotate a workflow's status.jsonl.",
@@ -831,6 +897,8 @@ export const statusCommand: CommandSpec = {
           "build: the round Step 11's challenge runs as (1 up to bkit.workflows.build.challenge.maxAttempts), from the build-challenge rows' round field; null for other workflows",
         challengeDone:
           "build: true once the last allowed challenge round has merged, so Step 11 goes on to Step 12; null for other workflows",
+        verificationRecovery:
+          "build: {file, scope: group|build, group} when the open pause, or the recorded continue the run resumes after, relied on a verification whose commit is missing or unresolvable (step and number then name the full verification, or Step 7 while a takeover task is unticked); null otherwise",
         gateRerun:
           "true when the active run's open decision file (as `workflows start` prints it in openDecision) has a Gate: FAIL header, Status: OPEN, From verify, holistic or tests, and the loop question as its only undecided question: re-run that gate instead of asking again; else false",
         rerunFrom:
@@ -861,8 +929,10 @@ export const statusCommand: CommandSpec = {
         const root = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const challengeMax = readBkitConfig(root).asks["build.challenge"].max;
         const runs = fs.existsSync(file) ? readRuns(file) : [];
-        const point = resumePoint(runs, workflow, challengeMax);
-        const current = point.active ? lastRun(runs, workflow) : undefined;
+        const plan = workflow === "build" ? readRunPlan(file) : null;
+        const openTakeover = plan !== null && hasOpenTakeover(plan.text, file);
+        const resumed = resumePoint(runs, workflow, challengeMax, openTakeover);
+        const current = resumed.active ? lastRun(runs, workflow) : undefined;
         const open =
           current === undefined
             ? null
@@ -875,19 +945,40 @@ export const statusCommand: CommandSpec = {
                   .filter((s) => s.step === `${workflow}-decision`)
                   .flatMap((s) => s.artifacts),
               );
+        const rerun = gateRerun(
+          open,
+          open === null
+            ? ""
+            : (rel) => {
+                const abs = path.resolve(root, rel);
+                return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+              },
+          open?.file,
+        );
+        const buildStep = (step: string) => WORKFLOW_STEPS.build.find((s) => s.step === step)!;
+        const at = (step: string, extra: Partial<ResumePoint>): ResumePoint => {
+          const entry = buildStep(step);
+          return { ...resumed, step, number: entry.number, title: entry.title, ...extra };
+        };
+        const recovery =
+          workflow === "build" && resumed.active
+            ? verificationRecovery(runs, resumed, open, file, root)
+            : null;
+        let point = resumed;
+        if (recovery !== null)
+          point = at(openTakeover ? "build-plan-tasks" : recovery.target, {
+            group: recovery.group ?? resumed.group,
+          });
+        else if (rerun.gateRerun && rerun.rerunFrom === "holistic" && openTakeover)
+          point = at("build-plan-tasks", {});
         const round = debugTestRound(runs, workflow);
         ctx.emit({
           ...point,
-          ...gateRerun(
-            open,
-            open === null
-              ? ""
-              : (rel) => {
-                  const abs = path.resolve(root, rel);
-                  return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
-                },
-            open?.file,
-          ),
+          ...rerun,
+          verificationRecovery:
+            recovery === null
+              ? null
+              : { file: recovery.file, scope: recovery.scope, group: recovery.group },
           questions: open?.questions ?? null,
           counted: open?.counted ?? null,
           ...round,
diff --git a/.bkit/core/engine/commands/workflow/step-table.test.ts b/.bkit/core/engine/commands/workflow/step-table.test.ts
index 69d66d595..b4233091d 100644
--- a/.bkit/core/engine/commands/workflow/step-table.test.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.test.ts
@@ -6,7 +6,15 @@ import { afterEach, describe, expect, it } from "vitest";
 
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
-import { WORKFLOW_STEPS, runProgress, type ResumableWorkflow } from "./step-table";
+import type { Step, WorkflowRun } from "../../ledgers/status";
+import {
+  DECISION_ROUTES,
+  WORKFLOW_STEPS,
+  resolveDecisionTarget,
+  resumePoint,
+  runProgress,
+  type ResumableWorkflow,
+} from "./step-table";
 
 const dirs: string[] = [];
 afterEach(() => {
@@ -632,3 +640,83 @@ describe("bkit status resume", () => {
     expect((await resume("build", bad)).code).toBe(3);
   });
 });
+
+describe("Decision Pause routing table", () => {
+  /** An active build run whose DONE rows are `rows`. */
+  const buildRun = (rows: Array<Record<string, unknown>>): WorkflowRun[] => [
+    {
+      workflow: "build",
+      startedAt: "2026-10-01T00:00:00Z",
+      status: "IN_PROGRESS",
+      steps: rows.map((r, i) => ({
+        status: "DONE",
+        at: `2026-10-01T00:00:${String(i + 1).padStart(2, "0")}Z`,
+        parentSha: SHA,
+        artifacts: [],
+        ...r,
+      })) as Step[],
+    },
+  ];
+  const stepsOf = (route: string, step?: string) =>
+    buildRun([
+      ...setUp("build")
+        .slice(1)
+        .map((r) => ({ step: (r as { step: string }).step })),
+      { step: step ?? "build-plan-verify-holistic" },
+      { step: "build-decision", route },
+    ]);
+
+  it("DECISION_ROUTES and resolveDecisionTarget resolve summary and route holistic, holistic continue, and holistic resume to build-plan-tasks when openTakeover is true", () => {
+    expect(DECISION_ROUTES.build?.routes.summary).toBe("build-summary");
+    expect(DECISION_ROUTES.build?.routes.fix).toBe("build-plan-tasks");
+
+    const resolve = (
+      route: string,
+      prior: string | undefined,
+      flags: { pendingTakeover?: boolean; openTakeover?: boolean } = {},
+    ) => resolveDecisionTarget("build", route, prior, flags);
+    expect(resolve("summary", undefined)).toBe("build-summary");
+    expect(resolve("fix", undefined)).toBe("build-plan-tasks");
+    expect(resolve("verify", undefined)).toBe("build-plan-verify");
+    expect(resolve("tests", undefined)).toBe("build-run-tests");
+    expect(resolve("retry", "build-plan-verify")).toBe("build-plan-gaps-remediate");
+    expect(resolve("nonsense", undefined)).toBeUndefined();
+
+    // Without an unticked takeover task, holistic and holistic continue keep their routes.
+    expect(resolve("holistic", undefined)).toBe("build-plan-verify-holistic");
+    expect(resolve("continue", "build-plan-verify-holistic")).toBe("build-challenge");
+    expect(resolve("continue", "build-holistic-gate")).toBe("build-challenge");
+    expect(resolve("continue", "build-plan-verify")).toBe("build-plan-tasks");
+
+    // An unticked takeover task sends the holistic routes to Step 7 first.
+    expect(resolve("holistic", undefined, { openTakeover: true })).toBe("build-plan-tasks");
+    expect(resolve("continue", "build-plan-verify-holistic", { openTakeover: true })).toBe(
+      "build-plan-tasks",
+    );
+    expect(resolve("continue", "build-holistic-gate", { openTakeover: true })).toBe(
+      "build-plan-tasks",
+    );
+    // Other routes are untouched by it.
+    expect(resolve("tests", undefined, { openTakeover: true })).toBe("build-run-tests");
+    expect(resolve("summary", undefined, { openTakeover: true })).toBe("build-summary");
+
+    // pendingTakeover is only about unrecorded red tests: alone it moves nothing.
+    expect(resolve("holistic", undefined, { pendingTakeover: true })).toBe(
+      "build-plan-verify-holistic",
+    );
+    expect(resolve("continue", "build-plan-verify-holistic", { pendingTakeover: true })).toBe(
+      "build-challenge",
+    );
+
+    // resumePoint reads the recorded row the same way.
+    const point = (route: string, openTakeover?: boolean) =>
+      resumePoint(stepsOf(route), "build", undefined, openTakeover);
+    expect(point("holistic", true)).toMatchObject({ step: "build-plan-tasks", number: 7 });
+    expect(point("continue", true)).toMatchObject({ step: "build-plan-tasks", number: 7 });
+    expect(point("holistic", false)).toMatchObject({
+      step: "build-plan-verify-holistic",
+      number: 10,
+    });
+    expect(point("continue", false)).toMatchObject({ step: "build-challenge", number: 11 });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/step-table.ts b/.bkit/core/engine/commands/workflow/step-table.ts
index c3a2df72a..8ba3a0960 100644
--- a/.bkit/core/engine/commands/workflow/step-table.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.ts
@@ -229,6 +229,7 @@ export const DECISION_ROUTES: Readonly<
       verify: "build-plan-verify",
       holistic: "build-plan-verify-holistic",
       tests: "build-run-tests",
+      summary: "build-summary",
       // Try again: a verify loop goes on to its gaps fix (Step 9 or Step 10's), a tests loop to Step 13.
       retry: {
         "build-plan-verify": "build-plan-gaps-remediate",
@@ -253,6 +254,53 @@ export const DECISION_ROUTES: Readonly<
   },
 };
 
+/**
+ * The verification step that runs again when its commit is missing: the group's for a verify
+ * pause, the whole build's for a holistic one; Plan Execute first while a takeover task is unticked.
+ */
+export function recoveryTarget(scope: "group" | "build", openTakeover: boolean): string {
+  if (openTakeover) return "build-plan-tasks";
+  return scope === "group" ? "build-plan-verify" : "build-plan-verify-holistic";
+}
+
+/** The step a decision `route` leads to, given the step before the pause and any open takeover. */
+export function resolveDecisionTarget(
+  workflow: ResumableWorkflow,
+  route: string,
+  priorStep: string | undefined,
+  flags: { pendingTakeover?: boolean; openTakeover?: boolean } = {},
+): string | undefined {
+  const table = DECISION_ROUTES[workflow];
+  if (table === undefined || !Object.hasOwn(table.routes, route)) return undefined;
+  const target = table.routes[route]!;
+  const resolved =
+    typeof target === "string"
+      ? target
+      : priorStep === undefined
+        ? undefined
+        : Object.hasOwn(target, priorStep)
+          ? target[priorStep]
+          : undefined;
+  if (
+    flags.openTakeover === true &&
+    (resolved === "build-plan-verify-holistic" ||
+      (route === "continue" && resolved === "build-challenge"))
+  )
+    return "build-plan-tasks";
+  return resolved;
+}
+
+/** The challenge state after a pause routed `route` from `from`: a challenge `fix` starts the next round. */
+export function nextChallengeState(
+  state: { round: number; done: boolean },
+  max: number,
+  from: string | null,
+  route: string,
+): { round: number; done: boolean } {
+  if (from !== "challenge" || route !== "fix") return state;
+  return { round: Math.min(state.round + 1, max), done: state.round >= max };
+}
+
 export const isResumable = (w: string): w is ResumableWorkflow => w in WORKFLOW_STEPS;
 
 /** A completed numbered position, with build groups expanded in plan order. */
@@ -354,6 +402,7 @@ export function resumePoint(
   runs: WorkflowRun[],
   workflow: ResumableWorkflow,
   challengeMax = CONFIG_DEFAULTS.asks["build.challenge"].max,
+  openTakeover = false,
 ): ResumePoint {
   const table = WORKFLOW_STEPS[workflow];
   const retired = RETIRED_STEPS[workflow] ?? {};
@@ -374,13 +423,13 @@ export function resumePoint(
   });
   const routeOf = (s: WorkflowRun["steps"][number]): string | undefined => {
     if (decision === undefined || s.step !== decision.step) return undefined;
-    const route = decision.routes[String((s as { route?: unknown }).route)];
-    if (typeof route !== "object") return route;
     const prior = steps
       .slice(0, steps.lastIndexOf(s))
       .filter((r) => r.status === "DONE" && r.step !== decision.step && byStep.has(r.step))
       .at(-1);
-    return prior === undefined ? undefined : route[prior.step];
+    return resolveDecisionTarget(workflow, String((s as { route?: unknown }).route), prior?.step, {
+      openTakeover,
+    });
   };
   const done = steps.filter(
     (s) =>
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index bba5e46b7..5fb1098d0 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -1834,7 +1834,17 @@ describe("bkit steps finish", () => {
       ].join("\n");
     // Run 1 started before the engine marked its start row, so these old files read as written.
     const started = `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`;
-    write(cwd, "logs/status.jsonl", started);
+    const verified = `${JSON.stringify({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-verify",
+      status: "DONE",
+      at: "2026-10-01T00:10:00Z",
+      artifacts: [],
+      parentSha: git(cwd, "rev-parse", "HEAD"),
+      group: 1,
+    })}\n`;
+    write(cwd, "logs/status.jsonl", started + verified);
     write(cwd, "logs/build-decision-1-1.md", pause(["Gate: FAIL"]));
     write(cwd, "logs/build-decision-1-2.md", pause([]));
     const finishDecision = (n: number) =>
@@ -1849,12 +1859,79 @@ describe("bkit steps finish", () => {
     const refused = await finishDecision(1);
     expect(refused.code).toBe(1);
     expect(refused.err).toContain("Gate: FAIL");
-    expect(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")).toBe(started);
+    expect(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")).toBe(started + verified);
     const clean = await finishDecision(2);
     expect(clean.code).toBe(0);
     expect(clean.json.row).toMatchObject({ step: "build-decision", route: "continue" });
   });
 
+  it("steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false", async () => {
+    const cwd = repo();
+    write(cwd, "a.ts", "export const a = 1;\n");
+    git(cwd, "add", "a.ts");
+    git(cwd, "commit", "-q", "-m", "source");
+    const sha = git(cwd, "rev-parse", "HEAD");
+    write(
+      cwd,
+      "logs/build-decision-1-1.md",
+      [
+        "Status: DECIDED",
+        "From: verify",
+        "Group: 1",
+        "Source changed: false",
+        "",
+        "**Q1 — Task 3 gap:** accept it?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — minor",
+        "Decision: Accept — minor",
+        "",
+      ].join("\n"),
+    );
+    const started = `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`;
+    const verified = `${JSON.stringify({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-verify",
+      status: "DONE",
+      at: "2026-10-01T00:10:00Z",
+      artifacts: [],
+      parentSha: sha,
+      group: 1,
+    })}\n`;
+    const finish = () =>
+      run(cwd, [
+        ...FINISH,
+        "--step=build-decision",
+        "--attempt=1",
+        "--artifact=logs/build-decision-1-1.md",
+        "--field=route=continue",
+        "--commit=none",
+      ]);
+    const statusFile = path.join(cwd, "logs/status.jsonl");
+
+    // No applicable verification row: the evidence is unknown, so the saved false header refuses.
+    write(cwd, "logs/status.jsonl", started);
+    const unknown = await finish();
+    expect(unknown.code).toBe(1);
+    expect(unknown.err).toMatch(/verif/i);
+    expect(fs.readFileSync(statusFile, "utf-8")).toBe(started);
+
+    // The verified commit is known, and the source changed since: the engine's reading wins.
+    write(cwd, "logs/status.jsonl", started + verified);
+    write(cwd, "a.ts", "export const a = 2;\n");
+    const changed = await finish();
+    expect(changed.code).toBe(1);
+    expect(changed.err).toMatch(/source/i);
+    expect(fs.readFileSync(statusFile, "utf-8")).toBe(started + verified);
+
+    // Source back at the verified commit: the same pause settles.
+    git(cwd, "checkout", "--", "a.ts");
+    const clean = await finish();
+    expect(clean.code).toBe(0);
+    expect(clean.json.row).toMatchObject({ step: "build-decision", route: "continue" });
+  });
+
   it("reads the agent's header, derives the attempt, writes and commits the row, prints the comment", async () => {
     const cwd = repo();
     const before = git(cwd, "rev-parse", "HEAD");
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index a3bcac9da..7cfc59bab 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -48,7 +48,7 @@ import { activeRunStart, savedPointLimit } from "./counters.js";
 import type { AskPoint } from "../../shared/settings.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
-import { skipProblem } from "./open-decision.js";
+import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
 import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
@@ -1382,16 +1382,27 @@ const list = (v: FlagValue) => (v as string[] | undefined) ?? [];
  * A build decision row may say `route=continue` only when `bkit decisions skip` would pass
  * its decision file (the step's first artifact): the same `skipProblem` rule, read here.
  */
-function continueCheck(cwd: string, decisionFile: string | undefined): Check {
+function continueCheck(cwd: string, decisionFile: string | undefined, statusFile: string): Check {
   const check = "route=continue";
   if (decisionFile === undefined)
     return { check, ok: false, detail: "no decision file: pass it as the first --artifact" };
   const read = readTextFile(path.resolve(cwd, decisionFile));
   if (!read.ok) return { check, ok: false, detail: `${decisionFile} is missing or unreadable` };
-  const problem = skipProblem((rel) => {
-    const text = readTextFile(path.resolve(cwd, rel));
-    return text.ok ? text.text : null;
-  }, decisionFile);
+  const header = decisionHeader(read.text);
+  const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+  const sourceChanged = sourceChangedSinceVerify(
+    statusFile,
+    cwd,
+    header.From === "holistic" ? null : group,
+  );
+  const problem = skipProblem(
+    (rel) => {
+      const text = readTextFile(path.resolve(cwd, rel));
+      return text.ok ? text.text : null;
+    },
+    decisionFile,
+    { sourceChanged },
+  );
   return problem === null
     ? { check, ok: true, detail: `${decisionFile} passes decisions skip` }
     : { check, ok: false, detail: `${decisionFile}: ${problem}` };
@@ -1790,7 +1801,7 @@ async function finish(ctx: RunContext): Promise<number> {
   if (missing.length)
     pre.push({ check: "status row", ok: false, detail: `row would miss ${missing.join(", ")}` });
   if (workflow === "build" && step === "build-decision" && extras.route === "continue")
-    pre.push(continueCheck(ctx.cwd, artifacts[0]));
+    pre.push(continueCheck(ctx.cwd, artifacts[0], file));
   if (pre.some((c) => !c.ok)) {
     for (const c of pre.filter((x) => !x.ok)) ctx.log(`${c.check}: ${c.detail}`);
     ctx.emit({ pass: false, checks: pre });
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 774456460..984152c39 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -1215,8 +1215,11 @@ describe("buildSummary", () => {
         }),
       );
 
+    const unchanged = (text: string) =>
+      text.replace("Pause step: 10", "Pause step: 10\nSource changed: false");
+
     it("an all-Accept holistic pause settles the holistic FAIL before it", () => {
-      const s = run(pause("Accept — minor", "Accept (assumed) — headless"));
+      const s = run(unchanged(pause("Accept — minor", "Accept (assumed) — headless")));
       expect(s.reasons).not.toContain("build-plan-verify-holistic FAIL");
       expect(s.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
       const resolved = s.markdown.split("## Resolved Findings")[1]!.split("## ")[0]!;
@@ -1230,14 +1233,24 @@ describe("buildSummary", () => {
 
     it("an all-Accept holistic pause with a Decide loop question settles the holistic FAIL", () => {
       const loop = (answer: string) => [
-        "**Q3 — Holistic verify:** the round limit is used up, go on?",
+        "## Progress",
+        "",
+        "Trend: flat",
+        "",
+        "**Q1 — Holistic verify:** the round limit is used up, go on?",
         "Options: A) Decide / B) Try again",
         "Recommended: A) Decide",
         `Decision: ${answer}`,
         "",
       ];
-      const withLoop = (answer: string) =>
-        [pause("Accept — minor", "Accept (assumed) — headless"), ...loop(answer)].join("\n");
+      const withLoop = (answer: string) => {
+        const gaps = unchanged(pause("Accept — minor", "Accept (assumed) — headless")).replace(
+          /\*\*Q(\d) —/g,
+          (_m, n: string) => `**Q${Number(n) + 1} —`,
+        );
+        const at = gaps.indexOf("**Q2 —");
+        return gaps.slice(0, at) + loop(answer).join("\n") + gaps.slice(at);
+      };
       const settled = run(withLoop("Decide"));
       expect(settled.reasons).not.toContain("build-plan-verify-holistic FAIL");
       expect(settled.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
@@ -1259,6 +1272,32 @@ describe("buildSummary", () => {
       expect(s.verdict).toBe("FAIL");
     });
 
+    it("buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items", () => {
+      const accepted = () => pause("Accept — minor", "Accept (assumed) — headless");
+      const withHeader = (line: string) =>
+        accepted().replace("Pause step: 10", `Pause step: 10\n${line}`);
+      // Control: the same pause with Source changed false is settled.
+      const settled = run(withHeader("Source changed: false"));
+      expect(settled.reasons).not.toContain("build-plan-verify-holistic FAIL");
+      expect(settled.verdict).not.toBe("FAIL");
+
+      const refused = {
+        "no Source changed header": accepted(),
+        "Gate: FAIL header": withHeader("Source changed: false\nGate: FAIL"),
+        "a rejected item": withHeader("Source changed: false").replace(
+          "Decision: Accept — minor\n",
+          "Decision: Accept — minor\nRejected: the owner rejected the assumed accept at ship\n",
+        ),
+      };
+      for (const [name, text] of Object.entries(refused)) {
+        const s = run(text);
+        expect(s.reasons, name).toContain("build-plan-verify-holistic FAIL");
+        expect(s.reasons, name).toContain("build-plan-gaps-remediate-holistic FAIL");
+        expect(s.markdown, name).not.toContain("resolved by the Decision Pause");
+        expect(s.verdict, name).toBe("FAIL");
+      }
+    });
+
     it("a holistic pause settled by an accepted pause resolves the whole-run failed rows before it", () => {
       const withSource = (value: string) =>
         pause("Accept — minor", "Accept (assumed) — headless").replace(
@@ -2473,6 +2512,7 @@ describe("buildSummary", () => {
         "Plan: docs/plans/p-plan.md",
         `Group: ${opts.group ?? "9"}`,
         "Verify attempt: 2",
+        "Source changed: false",
         "",
       ];
       let n = 1;
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 60d25d080..69a7c160a 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -8,8 +8,8 @@ import { issueIdOf, type FidTracker } from "./fids.js";
 import {
   decisionFileHeader,
   decisionItems,
-  gateRerun,
-  pauseStatus,
+  gateRerunAtCounts,
+  settledPause,
   unwrittenPause,
   type RerunFrom,
 } from "./open-decision.js";
@@ -417,18 +417,12 @@ function gateRerunPause(
       continue;
     const counted = events.filter((r) => r.type === "decision-counts").at(-1);
     if (counted === undefined || events.indexOf(counted) >= events.indexOf(answer)) continue;
-    // Use the pause as counts saw it. Answers recorded since then can settle other items.
-    const status = events
-      .slice(0, events.indexOf(counted) + 1)
-      .map((r) => JSON.stringify(r))
-      .join("\n");
-    const atCounts = (rel: string) => (rel === file ? text : status);
-    const header = decisionFileHeader(atCounts, file);
-    const rerun = gateRerun(
-      { gate: header.Gate ?? null, status: pauseStatus(atCounts, file), from: header.From ?? "" },
-      atCounts,
-      file,
-    );
+    // Use the pause as counts saw it: answers recorded since then can settle other items.
+    const statusRel = `${file.slice(0, file.lastIndexOf("/") + 1)}status.jsonl`;
+    const status = events.map((r) => JSON.stringify(r)).join("\n");
+    const scoped = (rel: string) => (rel === file ? text : rel === statusRel ? status : null);
+    const header = decisionFileHeader(scoped, file);
+    const rerun = gateRerunAtCounts(scoped, file);
     if (
       rerun.rerunFrom === rule.from &&
       header.Group === (sub === undefined ? undefined : String(sub)) &&
@@ -618,20 +612,11 @@ export function buildSummary(input: SummaryInput): Summary {
         if (rule === undefined) continue;
         const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
         if (rule.grouped && group === undefined) continue;
-        const items = decisionItems(read, rel, "build");
-        const gaps = items.filter((i) => i.title !== rule.loop);
-        const loop = items.filter((i) => i.title === rule.loop);
-        if (gaps.length === 0) continue;
-        const loopAnswered = (d: string | null) =>
-          rule.loopDecide ? /^Decide\b/.test(d ?? "") : d !== null;
-        if (!loop.every((i) => loopAnswered(i.decision))) continue;
+        if (!settledPause(read, rel)) continue;
+        const gaps = decisionItems(read, rel, "build").filter((i) => i.title !== rule.loop);
         const fixes = rule.fixNow ? gaps.filter((i) => /^Fix now\b/.test(i.decision ?? "")) : [];
-        if (!gaps.every((i) => fixes.includes(i) || /^Accept\b/.test(i.decision ?? ""))) continue;
         let how = "every item accepted";
-        if (fixes.length === 0) {
-          const source = header["Source changed"];
-          if (source !== undefined && source !== "false") continue;
-        } else {
+        if (fixes.length > 0) {
           const fixTasks = fixes.map((i) => tasks.find((t) => t.task === i.fixTask));
           if (fixTasks.some((t) => t === undefined || !taskVerified(input, t, index))) continue;
           how = `task ${fixes.map((i) => i.fixTask).join(", ")} verified`;
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index 1ad1c967c..c22c84358 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -19,7 +19,13 @@ import { parseJson } from "../../shared/json.js";
 import type { TaskCaps } from "../../shared/settings.js";
 import { CommandError, EXIT, type CommandSpec, git, runGit } from "../lib.js";
 import { EXIT_DIFF_FAILED, fetchRemoteRef } from "./branches.js";
-import { decisionFileHeader, decisionItems } from "./open-decision.js";
+import {
+  acceptedTaskNumbers,
+  decisionProblem,
+  decisionFileHeader,
+  pendingTakeoverGroup,
+  pendingTakeoverGroups,
+} from "./open-decision.js";
 const DIFF_BASE = "origin/dev";
 import {
   codeSpan,
@@ -37,7 +43,6 @@ import { writeStepRow } from "./steps.js";
 import {
   checkPlanText,
   doneTasks,
-  readTestFirst,
   redEntries,
   redKey,
   planCaps,
@@ -159,23 +164,6 @@ export function gapsShortfall(text: string): string | null {
     : null;
 }
 
-/**
- * The first header fact that stops `--decision` from ticking, or null: `From` is `verify` or
- * `holistic`, no `Gate: FAIL` header, and a verify file's `Group` is `group`. Headers count
- * only in the header block, merged with the `decision-counts` row (`decisionFileHeader`).
- */
-function decisionProblem(header: Record<string, string>, group: number | undefined): string | null {
-  const from = header.From;
-  if (from === undefined) return "no From header";
-  if (from !== "verify" && from !== "holistic") return `From is "${from}", not verify or holistic`;
-  if (/^FAIL\b/.test(header.Gate ?? "")) return "Gate: FAIL header: the gate is red";
-  if (from === "holistic") return null;
-  if (header.Group === undefined) return "no Group header";
-  if (group === undefined) return "missing required flag --group for a From: verify file";
-  if (header.Group !== String(group)) return `Group is "${header.Group}", not group ${group}`;
-  return null;
-}
-
 /** `task`'s heading line inside its block: its box and number, or null when the block holds none. */
 function headBox(lines: string[], task: PlanTaskBlock): { index: number; ticked: boolean } | null {
   for (let i = task.line - 1; i < task.end; i++) {
@@ -242,44 +230,6 @@ function takeoverRows(statusPath: string): TakeoverRow[] {
     }));
 }
 
-/**
- * All takeover groups whose tests half has not run: the plan's tasks a `build-takeover`
- * row names, in ascending group order, holding at least one planned test with no
- * `tests red` entry.
- */
-function pendingTakeoverGroups(
-  text: string,
-  statusPath: string,
-): Array<{ group: number; tasks: number[] }> {
-  const named = new Set(takeoverRows(statusPath).map((r) => r.task));
-  const tasks = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
-  const openTasks = new Set(tasks.map((t) => t.task));
-  const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => a - b);
-  const reds = redEntries(statusPath, "build");
-  const out: Array<{ group: number; tasks: number[] }> = [];
-  for (const group of groups) {
-    const open = readTestFirst(text, group).some(
-      (s) =>
-        openTasks.has(s.task) &&
-        s.kind === "test" &&
-        s.tests.some((t) => !reds.has(redKey(s.task, t.test, t.name))),
-    );
-    if (open) out.push({ group, tasks: tasks.filter((t) => t.group === group).map((t) => t.task) });
-  }
-  return out;
-}
-
-/**
- * The earliest takeover group whose tests half has not run, or null when every takeover
- * group's tests are recorded.
- */
-function pendingTakeovers(
-  text: string,
-  statusPath: string,
-): { group: number; tasks: number[] } | null {
-  return pendingTakeoverGroups(text, statusPath)[0] ?? null;
-}
-
 /** A plan line's text: one line, no backticks or pipes, so it never breaks a field or a table cell. */
 const planWords = (s: string) => s.replace(/\s+/g, " ").replace(/[`|]/g, "'").trim();
 
@@ -716,12 +666,7 @@ export const tasksCommand: CommandSpec = {
               EXIT.USAGE,
               `--decision ${decisionArg}: ${problem}, so nothing is ticked`,
             );
-          // A title names its task only at its start (`Task {N}`): a gap that mentions a task elsewhere ticks nothing.
-          const accepted = decisionItems(readDecision, decisionFile)
-            .filter((it) => it.decision !== null && /^Accept\b/.test(it.decision))
-            .map((it) => /^task\s+(\d+)\b/i.exec(it.title.trim()))
-            .filter((m): m is RegExpExecArray => m !== null)
-            .map((m) => Number(m[1]));
+          const accepted = acceptedTaskNumbers(readDecision, decisionFile);
           named = [
             ...(named ?? []),
             ...accepted.filter((n) => candidates.some((t) => t.task === n)),
@@ -857,7 +802,7 @@ export const tasksCommand: CommandSpec = {
             "tasks takeover only reads, with --pending: steps finish adds the takeover tasks",
           );
         const plan = readPlan(ctx.cwd, planArg);
-        const pending = pendingTakeovers(plan.text, path.resolve(ctx.cwd, statusArg));
+        const pending = pendingTakeoverGroup(plan.text, path.resolve(ctx.cwd, statusArg));
         if (pending !== null)
           ctx.log(
             `takeover group ${pending.group} has tests to record: TASK ${pending.tasks.join(", ")}`,
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 0d7da0245..9bbfc7555 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -701,14 +701,7 @@ export function redEntries(file: string, workflow: string, group?: number): Map<
   return out;
 }
 
-/**
- * The plan beside a run's status file: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` →
- * `docs/plans/{YYYYMM}/{FID}-plan.md`.
- */
-export function runPlanPath(statusFile: string): string {
-  const logs = path.dirname(statusFile);
-  return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
-}
+export { runPlanPath } from "./open-decision.js";
 
 /** A planned test that differs from how the group's tests step left it. */
 export interface TouchedTest {
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index d417f5931..aa11e764d 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -51,13 +51,14 @@ description: "Build Feature — Autonomous implementation"
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
   - Route — first match wins:
+    - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    2. Set `PAUSE_POINT` = `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -70,15 +71,9 @@ description: "Build Feature — Autonomous implementation"
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
-  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate, with no `counters grant`:
-    1. Set `DECISION_ROUTE` = `rerunFrom`.
-    2. Run § Pending takeovers.
-    3. Run **Decision Pause** step 6's `steps finish --step=build-decision` block.
-    4. Run `"{BKIT}" decisions apply --by=rerun --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`. An interruption before it leaves the pause `OPEN`, so the next resume re-runs the gate.
-    5. Route:
-       - **If** `rerunFrom` = `verify` → `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-       - **If** `rerunFrom` = `holistic` → `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
-       - **Else** → Step 12, the tests gate.
+  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook). Each group holds at most `MAX_TASKS_PER_GROUP` tasks and at most `MAX_TESTS_PER_GROUP` `TEST FIRST` tests (`bkit.workflows.tasks`, held at Step 1). One group runs per pass of Steps 7-9. Only the verify steps and the **Decision Pause** tick a task `[x]`. The pause ticks a challenge task it accepts, whether the owner accepts it or the run assumes the accept.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `group`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
@@ -156,6 +151,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
+A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+
 1. Derive the decision number:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
@@ -202,7 +199,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -213,7 +210,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
 
    - `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) outputs, including empty or null: `rerunFrom` as `RERUN_FROM` and `show` as `PAUSE_SHOW`.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
 
 3. Read the runtime:
    ```bash
@@ -243,7 +240,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
-     - **If** the owner says stop, **or** answers `Stop` → step 8.
+     - **If** the owner says stop, **or** answers `Stop` → step 7.
      - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
@@ -303,63 +300,14 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" ledgers commit --root="{WORKTREE_PATH}" --month={YYYYMM} --fid={FID} --mode=commit --path="docs/plans/{YYYYMM}/{FID}-plan.md" --message="docs({FID}): test exception accepted by owner bkit [skip ci]" >/dev/null || exit 1
    ```
 
-   Set the route — first match wins:
-   - **If** `From: challenge` **and** either an item was answered `Fix now` **or** a task of `CHALLENGE_TASKS` was not an item:
-     - `DECISION_ROUTE` = `fix`.
-     - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
-     - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
-   - **If** any item was answered `Fix now` → `DECISION_ROUTE` = `fix`.
-   - **If** the loop question was answered `Try again` → `DECISION_ROUTE` = `retry`.
-   - **If** `From: verify` **or** `From: holistic` → ask the engine whether the answers settle the check, so the run can skip its re-run:
-
-     ```bash
-     "{BKIT}" decisions skip --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-     - **If** exit 0 → `DECISION_ROUTE` = `continue`.
-     - **If** exit 1 → keep the re-run: the next rule sets the route. The printed fact says why the check runs again.
-     - **Else** → **Failure Path**.
-
-   - **If** `From: holistic` → `DECISION_ROUTE` = `holistic`.
-   - **If** `From: verify` → `DECISION_ROUTE` = `verify`.
-   - **If** `From: summary` → `DECISION_ROUTE` = `summary`.
-   - **Else** → `DECISION_ROUTE` = `tests`. This covers `From: tests` and `From: challenge`.
-
-   Clear `PAUSE_LOOP`. **If** `From: verify`, `From: holistic` **or** `From: tests` → the owner chose to go on, so give that loop one more full allowance when its limit is used up. Below the limit, or with `ask` = false, the command grants nothing and exits 1; both exits go on:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" counters grant --name=VERIFY_ATTEMPT --of=build-plan-verify:current --group={GROUP} --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   - **If** `From: holistic` → count the allowance over the run's holistic fix rounds:
-
-     ```bash
-     "{BKIT}" counters grant --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --point=build.holistic --file="{STATUS}" --workflow=build
-     ```
+   Route the answers through the engine. It picks the route, gives a used-up verify, holistic or tests loop one more allowance, ticks the accepted tasks once, and settles the challenge round, so run it once:
 
-   - **Else**:
-
-     ```bash
-     "{BKIT}" counters grant --name=TEST_ATTEMPT --of=build-run-tests:current --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   **If** exit >= 2 → **Failure Path**.
-
-   **If** `DECISION_ROUTE` = `continue` → tick the accepted gaps' tasks before the decision is recorded, so a resume either reopens the unrecorded decision (the tick already made is kept) or finds the tasks ticked:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-   - **If** `From: holistic` → the accepted gaps span groups, so each task is ticked in its own group:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
+   ```bash
+   "{BKIT}" decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
 
-   **If** exit != 0 → **Failure Path**.
+   - Exit 6 → fix `problem`, retry once. Other failures or a failed retry → **Failure Path**.
+   - Hold `record` as `DECISION_ROUTE`, `number` as `ROUTE_NUMBER`, `subStep` as `ROUTE_SUB_STEP`, `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
 
    Record the decision and its route. The loop counts are not reset:
 
@@ -367,19 +315,11 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-7. Route — first match wins:
-   - **If** `DECISION_ROUTE` = `fix` → Step 7.
-   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
-   - **If** `DECISION_ROUTE` = `retry` → Step 13.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: holistic` → Step 11.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: verify` → run step 6's verify `tasks tick` again (it ticks nothing twice), **If** exit != 0 → **Failure Path**, else Step 7.
-   - **If** `DECISION_ROUTE` = `verify` → re-run Step 8.
-   - **If** `DECISION_ROUTE` = `holistic` → Step 7, which runs a takeover group a holistic fix added, else goes to Step 10.
-   - **If** `DECISION_ROUTE` = `summary` → Step 15.
-   - **Else** → Step 12.
-8. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
+   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
+7. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
@@ -388,8 +328,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
      ```
-   Route as **Failure Path** step 5 does, but go on to step 9 where it goes to its step 6.
-9. Release the lock. NEVER run `workflows fail`:
+   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
    ```
@@ -402,8 +342,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
-- [ ] Verify or holistic pause routed `continue` only when `decisions skip` exited 0: the accepted tasks ticked (`tasks tick --decision`, made before the decision is recorded), then holistic to Step 11 and verify to Step 7, with no new verify round
-- [ ] Used-up verify, holistic or tests loop given its allowance on a go-on answer (`counters grant`)
+- [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
 - [ ] Mechanical checks passed (`steps finish`), or run handed over and lock released
 
 ---
@@ -800,7 +739,7 @@ Run § Pending takeovers first.
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
     Hold `value` as `VERIFY_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-    Set `PAUSE_STEP` = 8, `PAUSE_POINT` = `build.verify` and `SOURCE_CHANGED` = false.
+    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
     **If** `LIMIT_ASK` = true **and** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
     Route — first match wins:
     - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up, so the owner decides.
@@ -894,7 +833,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
    ```
-   Exit 1 means no source file changed. Hold `SOURCE_CHANGED` = true on exit 0, else false.
+   Exit 1 means no source file changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
@@ -970,7 +909,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
    Hold `value` as `HOLISTIC_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-   Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `SOURCE_CHANGED` = false.
+   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
    **If** `LIMIT_ASK` = true **and** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
    Route — first match wins:
    - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up, so the owner decides.
@@ -1007,7 +946,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
     ```
-    Hold `SOURCE_CHANGED` = true on exit 0, else false.
+    Exit 1 means no source file changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 33a314d77..94add9e42 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -110,43 +110,30 @@ _No tracker connected, skip step._
 
 ## 🤖 Loop Question
 
-1. Read the loop's progress:
+1. Compose the loop question from the status rows; it writes nothing:
 
    ```bash
-   "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
+   "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
    Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
-   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `progress could not be read` → step 2.
 
-   Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+   Hold `askNow` as `LOOP_ASK_NOW`, `trend` as `LOOP_TREND` and `show` as `LOOP_SHOW`.
+   **If** `LOOP_ASK_NOW` = false → `LOOP_ROUTINE` = true → step 2.
 
 2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
    if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
    if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
-   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND}" "$@" >/dev/null || exit 1
    ```
-   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
-   - The question — first match wins:
-     - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
-     - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-     - **If** `LOOP_POINT` = `soak` **and** `{LOOP_ATTEMPT}` = 1 → `**Q1 — Soak:** The fix attempts are used up. {LOOP_TREND_LINE} Stop here instead of starting soak (a slower, step-by-step investigation)?`.
-     - **Else** → `**Q1 — Soak:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-   - The two answers, one per line:
-     ```text
-     A) Stop — the run ends here with a handover; the next run resumes here
-     B) Try again — one more attempt runs
-     ```
-   - The recommendation, first match wins:
-     - **If** `LOOP_LIMIT` = true → `Recommended: A) Stop — the attempts set aside for this are used up`.
-     - **Else** → `Recommended: A) Stop — the attempts so far have not brought the failures down through a code change`.
-   - `Default if unanswered: the run waits for you`.
+   - `LOOP_SHOW` word for word: the attempt line, the failure counts, Q1, its two answers, the recommendation and the default.
+   - `LOOP_ARTIFACT` in one line.
    - The line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
      Record the wait → end turn → wait for the answer:
    ```bash
@@ -181,7 +168,7 @@ _No tracker connected, skip step._
 
 ### 🔒 Gate — Loop Question
 
-- [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Asked only with `ask` = true, not headless, and `askNow` true (`decisions counts --loop`): trend stuck or worse, or the soak limit used up
 - [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
@@ -392,7 +379,7 @@ _No tracker connected, skip step._
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 **and** `{LOOP_ATTEMPT}` = 1 → Step 4.
-   - **If** exit 0 → `LOOP_POINT` = `fix`, `LOOP_FIX` = `debug-failure-remediate` → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `fix` → **Loop Question** → Step 4.
    - **If** exit 1 (it printed `soak-escalation`: the fix attempts are used up) → record the switch → `DEBUG_MODE` = SOAK → sub-step 5:
      ```bash
      "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-mode=SOAK >/dev/null || exit 1
@@ -405,8 +392,8 @@ _No tracker connected, skip step._
    ```
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
-   - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `soak` → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 7d3b4eefe..f90ef600c 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -51,13 +51,14 @@ description: "Build Feature — Autonomous implementation"
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
   - Route — first match wins:
+    - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    2. Set `PAUSE_POINT` = `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -70,15 +71,9 @@ description: "Build Feature — Autonomous implementation"
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
-  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate, with no `counters grant`:
-    1. Set `DECISION_ROUTE` = `rerunFrom`.
-    2. Run § Pending takeovers.
-    3. Run **Decision Pause** step 6's `steps finish --step=build-decision` block.
-    4. Run `"{BKIT}" decisions apply --by=rerun --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`. An interruption before it leaves the pause `OPEN`, so the next resume re-runs the gate.
-    5. Route:
-       - **If** `rerunFrom` = `verify` → `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-       - **If** `rerunFrom` = `holistic` → `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
-       - **Else** → Step 12, the tests gate.
+  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook). Each group holds at most `MAX_TASKS_PER_GROUP` tasks and at most `MAX_TESTS_PER_GROUP` `TEST FIRST` tests (`bkit.workflows.tasks`, held at Step 1). One group runs per pass of Steps 7-9. Only the verify steps and the **Decision Pause** tick a task `[x]`. The pause ticks a challenge task it accepts, whether the owner accepts it or the run assumes the accept.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `group`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
@@ -184,6 +179,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
+A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+
 1. Derive the decision number:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
@@ -230,7 +227,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -241,7 +238,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
 
    - `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) outputs, including empty or null: `rerunFrom` as `RERUN_FROM` and `show` as `PAUSE_SHOW`.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
 
 3. Read the runtime:
    ```bash
@@ -271,7 +268,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
-     - **If** the owner says stop, **or** answers `Stop` → step 8.
+     - **If** the owner says stop, **or** answers `Stop` → step 7.
      - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
@@ -331,63 +328,14 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" ledgers commit --root="{WORKTREE_PATH}" --month={YYYYMM} --fid={FID} --mode=commit --path="docs/plans/{YYYYMM}/{FID}-plan.md" --message="docs({FID}): test exception accepted by owner bkit [skip ci]" >/dev/null || exit 1
    ```
 
-   Set the route — first match wins:
-   - **If** `From: challenge` **and** either an item was answered `Fix now` **or** a task of `CHALLENGE_TASKS` was not an item:
-     - `DECISION_ROUTE` = `fix`.
-     - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
-     - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
-   - **If** any item was answered `Fix now` → `DECISION_ROUTE` = `fix`.
-   - **If** the loop question was answered `Try again` → `DECISION_ROUTE` = `retry`.
-   - **If** `From: verify` **or** `From: holistic` → ask the engine whether the answers settle the check, so the run can skip its re-run:
-
-     ```bash
-     "{BKIT}" decisions skip --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-     - **If** exit 0 → `DECISION_ROUTE` = `continue`.
-     - **If** exit 1 → keep the re-run: the next rule sets the route. The printed fact says why the check runs again.
-     - **Else** → **Failure Path**.
-
-   - **If** `From: holistic` → `DECISION_ROUTE` = `holistic`.
-   - **If** `From: verify` → `DECISION_ROUTE` = `verify`.
-   - **If** `From: summary` → `DECISION_ROUTE` = `summary`.
-   - **Else** → `DECISION_ROUTE` = `tests`. This covers `From: tests` and `From: challenge`.
-
-   Clear `PAUSE_LOOP`. **If** `From: verify`, `From: holistic` **or** `From: tests` → the owner chose to go on, so give that loop one more full allowance when its limit is used up. Below the limit, or with `ask` = false, the command grants nothing and exits 1; both exits go on:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" counters grant --name=VERIFY_ATTEMPT --of=build-plan-verify:current --group={GROUP} --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   - **If** `From: holistic` → count the allowance over the run's holistic fix rounds:
-
-     ```bash
-     "{BKIT}" counters grant --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --point=build.holistic --file="{STATUS}" --workflow=build
-     ```
-
-   - **Else**:
+   Route the answers through the engine. It picks the route, gives a used-up verify, holistic or tests loop one more allowance, ticks the accepted tasks once, and settles the challenge round, so run it once:
 
-     ```bash
-     "{BKIT}" counters grant --name=TEST_ATTEMPT --of=build-run-tests:current --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   **If** exit >= 2 → **Failure Path**.
-
-   **If** `DECISION_ROUTE` = `continue` → tick the accepted gaps' tasks before the decision is recorded, so a resume either reopens the unrecorded decision (the tick already made is kept) or finds the tasks ticked:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-   - **If** `From: holistic` → the accepted gaps span groups, so each task is ticked in its own group:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
+   ```bash
+   "{BKIT}" decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
 
-   **If** exit != 0 → **Failure Path**.
+   - Exit 6 → fix `problem`, retry once. Other failures or a failed retry → **Failure Path**.
+   - Hold `record` as `DECISION_ROUTE`, `number` as `ROUTE_NUMBER`, `subStep` as `ROUTE_SUB_STEP`, `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
 
    Record the decision and its route. The loop counts are not reset:
 
@@ -395,19 +343,12 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-7. Route — first match wins:
-   - **If** `DECISION_ROUTE` = `fix` → Step 7.
-   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
-   - **If** `DECISION_ROUTE` = `retry` → Step 13.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: holistic` → Step 11.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: verify` → run step 6's verify `tasks tick` again (it ticks nothing twice), **If** exit != 0 → **Failure Path**, else Step 7.
-   - **If** `DECISION_ROUTE` = `verify` → re-run Step 8.
-   - **If** `DECISION_ROUTE` = `holistic` → Step 7, which runs a takeover group a holistic fix added, else goes to Step 10.
-   - **If** `DECISION_ROUTE` = `summary` → Step 15.
-   - **Else** → Step 12.
-8. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
+   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
+
+7. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
@@ -416,8 +357,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
      ```
-   Route as **Failure Path** step 5 does, but go on to step 9 where it goes to its step 6.
-9. Release the lock. NEVER run `workflows fail`:
+   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
    ```
@@ -430,8 +371,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
-- [ ] Verify or holistic pause routed `continue` only when `decisions skip` exited 0: the accepted tasks ticked (`tasks tick --decision`, made before the decision is recorded), then holistic to Step 11 and verify to Step 7, with no new verify round
-- [ ] Used-up verify, holistic or tests loop given its allowance on a go-on answer (`counters grant`)
+- [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
 - [ ] Mechanical checks passed (`steps finish`), or run handed over and lock released
 
 ---
@@ -886,7 +826,7 @@ Run § Pending takeovers first.
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
     Hold `value` as `VERIFY_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-    Set `PAUSE_STEP` = 8, `PAUSE_POINT` = `build.verify` and `SOURCE_CHANGED` = false.
+    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
     **If** `LIMIT_ASK` = true **and** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
     Route — first match wins:
     - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up, so the owner decides.
@@ -980,7 +920,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
    ```
-   Exit 1 means no source file changed. Hold `SOURCE_CHANGED` = true on exit 0, else false.
+   Exit 1 means no source file changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
@@ -1056,7 +996,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
    Hold `value` as `HOLISTIC_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-   Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `SOURCE_CHANGED` = false.
+   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
    **If** `LIMIT_ASK` = true **and** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
    Route — first match wins:
    - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up, so the owner decides.
@@ -1093,7 +1033,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
     ```
-    Hold `SOURCE_CHANGED` = true on exit 0, else false.
+    Exit 1 means no source file changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index db3b6fb97..518bf5d36 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -138,43 +138,30 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ## 🤖 Loop Question
 
-1. Read the loop's progress:
+1. Compose the loop question from the status rows; it writes nothing:
 
    ```bash
-   "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
+   "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
    Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
-   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `progress could not be read` → step 2.
 
-   Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+   Hold `askNow` as `LOOP_ASK_NOW`, `trend` as `LOOP_TREND` and `show` as `LOOP_SHOW`.
+   **If** `LOOP_ASK_NOW` = false → `LOOP_ROUTINE` = true → step 2.
 
 2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
    if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
    if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
-   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND}" "$@" >/dev/null || exit 1
    ```
-   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
-   - The question — first match wins:
-     - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
-     - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-     - **If** `LOOP_POINT` = `soak` **and** `{LOOP_ATTEMPT}` = 1 → `**Q1 — Soak:** The fix attempts are used up. {LOOP_TREND_LINE} Stop here instead of starting soak (a slower, step-by-step investigation)?`.
-     - **Else** → `**Q1 — Soak:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-   - The two answers, one per line:
-     ```text
-     A) Stop — the run ends here with a handover; the next run resumes here
-     B) Try again — one more attempt runs
-     ```
-   - The recommendation, first match wins:
-     - **If** `LOOP_LIMIT` = true → `Recommended: A) Stop — the attempts set aside for this are used up`.
-     - **Else** → `Recommended: A) Stop — the attempts so far have not brought the failures down through a code change`.
-   - `Default if unanswered: the run waits for you`.
+   - `LOOP_SHOW` word for word: the attempt line, the failure counts, Q1, its two answers, the recommendation and the default.
+   - `LOOP_ARTIFACT` in one line.
    - The line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
      Record the wait → end turn → wait for the answer:
    ```bash
@@ -209,7 +196,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ### 🔒 Gate — Loop Question
 
-- [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Asked only with `ask` = true, not headless, and `askNow` true (`decisions counts --loop`): trend stuck or worse, or the soak limit used up
 - [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
@@ -470,7 +457,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 **and** `{LOOP_ATTEMPT}` = 1 → Step 4.
-   - **If** exit 0 → `LOOP_POINT` = `fix`, `LOOP_FIX` = `debug-failure-remediate` → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `fix` → **Loop Question** → Step 4.
    - **If** exit 1 (it printed `soak-escalation`: the fix attempts are used up) → record the switch → `DEBUG_MODE` = SOAK → sub-step 5:
      ```bash
      "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-mode=SOAK >/dev/null || exit 1
@@ -483,8 +470,8 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    ```
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
-   - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `soak` → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 5e91f5282..51e5bd253 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -93,3 +93,4 @@
 {"schema":3,"ts":1796870416027,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":18,"lastConfirmed":1796870416027}
 {"schema":3,"ts":1796884414130,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":19,"lastConfirmed":1796884414130}
 {"schema":3,"ts":1796901872879,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":7,"lastConfirmed":1796901872879}
+{"schema":3,"ts":1796944917222,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":12,"lastConfirmed":1796944917222}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 18a6be9b4..d99d84cd6 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1233,7 +1233,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:545`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:484`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:210`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -6296,15 +6296,6 @@ Record the failure, abort any rebase, release the lock
 {{attempts}} used up with `ask` = true and not headless → the **{{question}}**, where `Try again` gives {{loop}} one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too.
 ```
 
-### workflow-limit-question-stop
-
-- workflow: where-used
-- carriers: workflow `bkit-debug`, `bkit-ship`
-
-```text
-Stop here instead of trying one more set of attempts?`
-```
-
 ### workflow-post-comment
 
 - workflow: repeatable
@@ -10441,7 +10432,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 <!-- prettier-ignore -->
 | Invariant | Rule |
 | --- | --- |
-| **Re-runs follow answers** | build, debug, ship: after an owner answer or an automatic one (`ask: false`, headless), a check or test runs again only when the answer changes code (`Fix now`), asks for another round (`Try again`), or a red gate is still unsettled. Otherwise the workflow goes on. Build routes a verify or holistic pause to `continue` only when `bkit decisions skip` exits 0 on its decision file, and resumes a pause that only asks to try a red gate again by re-running that gate (`status resume` `gateRerun` / `rerunFrom`); debug's Loop Question and ship's Merge Question and Confirm Assumed Items offer no answer that re-runs a check without a change. `workflow-shape.test.ts` guards the debug and ship options. |
+| **Re-runs follow answers** | build, debug, ship: after an owner answer or an automatic one (`ask: false`, headless), a check or test runs again only when the answer changes code (`Fix now`), asks for another round (`Try again`), or a red gate is still unsettled. Otherwise the workflow goes on. Build routes a verify or holistic pause through `bkit decisions route`, which sends it to `continue` only when the answers settle the check, and resumes a pause that only asks to try a red gate again by re-running that gate (`status resume` `gateRerun` / `rerunFrom`); debug's Loop Question and ship's Merge Question and Confirm Assumed Items offer no answer that re-runs a check without a change. `workflow-shape.test.ts` guards the debug and ship options. |
 | **Diff per reader** | build, debug, ship: Every agent that reads the run's diff gets `tmp/bkit-diff-{FID}.md`, written by `bkit context diff --reset-log` in the same sub-step, just before it: build Steps 10, 11 and the Failure Path; debug Step 10 and the Failure Path; ship Step 5 and the Failure Path. Build's group verify (Step 8) reads `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md` instead: `bkit context diff --base=` the group's start commit (`status route --step=build-group-start --group=N` `parentSha`), so a group's review reads only that group's commits. Past 10000 lines the file is a per-file budget: line 1 says `partial diff coverage`, line 2 lists the files not shown whole, and the whole diff stays in `{OUTBOX}` (§ Context artifact clamping). Debug passes `{BASE_FLAG}` (`--base={startSha}` when the run has a start commit, else empty). Ship Step 5 and the ship Failure Path pass `--base=origin/dev`, so the sweep reads the PR's full merge diff. |
 | **Locks** | Step 1 takes the per-feature `.lock` with `bkit locks acquire --kind=workflow` once `FID` is resolved; hold `token` as `{LOCK_TOKEN}`. The lock path is absolute (`$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock`, ship included, because the lock file is gitignored and never rides a commit), so acquire / release resolve to the same inode whatever the cwd. Lock line `{at} {workflow} {fid} {token}`. A taken lock prints `route` `go`; an error exit (a feature split across month buckets, exit 7) prints no `route` → **Failure Path**. Existing lock → its owning workflow's folded status.jsonl decides: `IN_PROGRESS` + last step <30min → refused with exit 8 (`workflow already running for {FID}`), `heldBy` (`workflow`, `since`, `lastStepAt`, `idleSeconds`), `route` `stop` and a `message` naming the holder → the run tells the owner `message` and stops, with no Failure Path, label, comment or status row, because the other run is healthy and keeps its lock; any other holder (`DONE` / `FAILED`, idle `IN_PROGRESS`, no run in the log) is reclaimed as soon as it is idle; the lock file's own age is not checked. Released in Close Workflow (`bkit locks release --token=`) and Failure Path (`bkit workflows fail --token=`, skipped when `{LOCK_TOKEN}` is empty — the run never took the lock). Release removes only the caller's own lock (another owner's stays, exit 4); a lock file that survives removal exits 5 → `Lock removal failed`. |
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
@@ -10733,8 +10724,6 @@ Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DON
 **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
 **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
 **Open decision:** Resume the pause `openDecision` returned:
-Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
 **If** `from` = `challenge` → restore the tasks:
 Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
 Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -10742,13 +10731,8 @@ NEVER go on to Step 11 sub-step 6: the pause routes.
 **If** `gateRerun` = true → the **Gate rerun** steps below.
 **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
 **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
-**Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate, with no `counters grant`:
-Set `DECISION_ROUTE` = `rerunFrom`.
-Run § Pending takeovers.
-Run **Decision Pause** step 6's `steps finish --step=build-decision` block.
-Run `"{BKIT}" decisions apply --by=rerun --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`. An interruption before it leaves the pause `OPEN`, so the next resume re-runs the gate.
-**If** `rerunFrom` = `verify` → `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-**If** `rerunFrom` = `holistic` → `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+**If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
+**If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
 **If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
 Record the restore. The command reads the group's `TEST FIRST` files from the plan and commits the diff:
 Record the group's red again:
@@ -10786,7 +10770,6 @@ Check a red gate against the base commit, before the file exists. **If** `PAUSE_
 One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
 Offer only the file's options for each question; NEVER add one.
 `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) outputs, including empty or null: `rerunFrom` as `RERUN_FROM` and `show` as `PAUSE_SHOW`.
 **If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
 **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
 Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
@@ -10800,9 +10783,6 @@ Route — first match wins:
 **If** exit 0 **and** `VERIFY_VERDICT` = PASS **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left to fix the group gate, so the owner decides whether to try another round.
 **If** exit 0 **and** `VERIFY_VERDICT` = PASS → **Failure Path** — no round is left to fix the group gate.
 **If** `From: holistic`, `From: tests` **or** `From: challenge` → put it in a new last group, keeping each new group within the caps.
-**If** `From: holistic` → `DECISION_ROUTE` = `holistic`.
-Clear `PAUSE_LOOP`. **If** `From: verify`, `From: holistic` **or** `From: tests` → the owner chose to go on, so give that loop one more full allowance when its limit is used up. Below the limit, or with `ask` = false, the command grants nothing and exits 1; both exits go on:
-**If** `From: holistic` → count the allowance over the run's holistic fix rounds:
 Route — first match wins:
 Route on `status resume`:
 **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
@@ -10811,7 +10791,6 @@ Run step 2's `decisions check`. Exit 6 → fix per `problem` and retry once. Fai
 On success → **Decision Pause** step 2's final hold, then step 3.
 **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
-**If** the owner says stop, **or** answers `Stop` → step 8.
 **If** the loop question is answered `Try again` → step 6. The items then need no decision.
 **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
 Record the wait with the `owner-pause` block above.
@@ -10846,12 +10825,6 @@ A fix that changes what an earlier task's planned test asserts names that test (
 Check the plan:
 **If** exit non-zero → **Failure Path** naming each problem in the report.
 [commits] **If** a `TEST EXCEPTION` was written → commit the plan alone first:
-**If** `From: challenge` **and** either an item was answered `Fix now` **or** a task of `CHALLENGE_TASKS` was not an item:
-`DECISION_ROUTE` = `fix`.
-**If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
-**If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
-**If** `DECISION_ROUTE` = `holistic` → Step 7, which runs a takeover group a holistic fix added, else goes to Step 10.
-Used-up verify, holistic or tests loop given its allowance on a go-on answer (`counters grant`)
 Derive the attempt the holistic report is named for:
 **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
 **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 8.
@@ -10871,30 +10844,11 @@ Holistic fix invoked (`@bkit-build-plan-gaps-remediate`, holistic, no inline wor
 No-progress holistic round routed
 **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
 **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
-**If** any item was answered `Fix now` → `DECISION_ROUTE` = `fix`.
-**If** the loop question was answered `Try again` → `DECISION_ROUTE` = `retry`.
-**If** `From: verify` **or** `From: holistic` → ask the engine whether the answers settle the check, so the run can skip its re-run:
-**If** exit 1 → keep the re-run: the next rule sets the route. The printed fact says why the check runs again.
-**If** `From: verify` → `DECISION_ROUTE` = `verify`.
-**If** `From: summary` → `DECISION_ROUTE` = `summary`.
-**Else** → `DECISION_ROUTE` = `tests`. This covers `From: tests` and `From: challenge`.
-**If** `From: verify`:
 **If** exit >= 2 → **Failure Path**.
-**If** `DECISION_ROUTE` = `continue` → tick the accepted gaps' tasks before the decision is recorded, so a resume either reopens the unrecorded decision (the tick already made is kept) or finds the tasks ticked:
-**If** `From: holistic` → the accepted gaps span groups, so each task is ticked in its own group:
-**If** exit != 0 → **Failure Path**.
-**If** `DECISION_ROUTE` = `fix` → Step 7.
-**If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
-**If** `DECISION_ROUTE` = `retry` → Step 13.
-**If** `DECISION_ROUTE` = `continue` **and** `From: holistic` → Step 11.
-**If** `DECISION_ROUTE` = `continue` **and** `From: verify` → run step 6's verify `tasks tick` again (it ticks nothing twice), **If** exit != 0 → **Failure Path**, else Step 7.
-**If** `DECISION_ROUTE` = `verify` → re-run Step 8.
-**If** `DECISION_ROUTE` = `summary` → Step 15.
 [workflow-pushes] Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
 [workflow-pushes] **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
 [workflow-pushes] **Else** → push the record, but NEVER onto a branch with an open PR:
 Release the lock. NEVER run `workflows fail`:
-Verify or holistic pause routed `continue` only when `decisions skip` exited 0: the accepted tasks ticked (`tasks tick --decision`, made before the decision is recorded), then holistic to Step 11 and verify to Step 7, with no new verify round
 Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
 Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
 Hard blockers asked in a session, or sent to the Failure Path when headless
@@ -11081,6 +11035,18 @@ Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back h
 Set `GROUP` = `TAKEOVER_RETURN`.
 Re-run from step 1.
 Go back to where this section was run from.
+**If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
+Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+Set `PAUSE_POINT` = `build.{from}`.
+**Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
+Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+Run step 6's `steps finish --step=build-decision` block, then its jump.
+Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
+**If** the owner says stop, **or** answers `Stop` → step 7.
+Exit 6 → fix `problem`, retry once. Other failures or a failed retry → **Failure Path**.
+Hold `record` as `DECISION_ROUTE`, `number` as `ROUTE_NUMBER`, `subStep` as `ROUTE_SUB_STEP`, `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
+**Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
+Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
 ```
 
 #### bkit-debug
@@ -11129,28 +11095,14 @@ With selected CI, adapt legacy blocks only in this temporary script to honor all
 Final return: display `{FINAL_RETURN}` verbatim. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
 **Scope:** Fix the feature's failures, and push the fixes to its branch.
 **Modes:** Step 1 decides `PUSH_MODE` (`PR|LOCAL`) and `DEBUG_MODE` (`NORMAL|SOAK`). `DEBUG_MODE` selects the fix step: `NORMAL` → Diagnose (6) and Remediate (7); `SOAK` → Failure Remediate Soak (8). `REPRO` (`[repro]`) adds Failure Reproduce (5) after a first-attempt PASS, in either mode. A run starts in `SOAK` on `[soak]`, on an open run already soaking, or once the feature's runs hold `debug.fix.maxAttempts` Remediate rows. `NORMAL` switches to `SOAK` mid-run when the diagnose agent sets `Mode: SOAK`, or when the fix attempts are used up. `SOAK` is terminal.
-Read the loop's progress:
 **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
-**If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
-**If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
 **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
-**If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
-`debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
-**If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-**If** `LOOP_POINT` = `soak` **and** `{LOOP_ATTEMPT}` = 1 → `**Q1 — Soak:** The fix attempts are used up. {LOOP_TREND_LINE} Stop here instead of starting soak (a slower, step-by-step investigation)?`.
-**Else** → `**Q1 — Soak:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-The two answers, one per line:
-The recommendation, first match wins:
-**If** `LOOP_LIMIT` = true → `Recommended: A) Stop — the attempts set aside for this are used up`.
-**Else** → `Recommended: A) Stop — the attempts so far have not brought the failures down through a code change`.
-`Default if unanswered: the run waits for you`.
 The line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
 Record the wait → end turn → wait for the answer:
 **If** the answer is `Try again` **and** `LOOP_LIMIT` = true → give soak one more full allowance, clear `LOOP_LIMIT` → return to the calling step:
 **If** the answer is `Try again` → return to the calling step.
 **If** the answer is `Stop` → step 5.
 Create `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md` with the question, the answer, and the line `Stopped by the owner; run stays IN_PROGRESS. /bkit-debug {FID} resumes at Step 3.`
-Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
 Unasked non-routine choices recorded (`decisions record`)
 Used-up soak given its allowance on `Try again` (`counters grant`)
 Wait and reply recorded (`owner-pause`, `owner-answer`)
@@ -11180,7 +11132,6 @@ Hold `value` as `NORMAL_ATTEMPT`. Exit non-zero → **Failure Path**.
 **If** exit 0 **and** `{LOOP_ATTEMPT}` = 1 → Step 4.
 **If** exit 1 (it printed `soak-escalation`: the fix attempts are used up) → record the switch → `DEBUG_MODE` = SOAK → sub-step 5:
 **If** `TEST_VERDICT` = FAIL **and** `DEBUG_MODE` = SOAK → route on soak attempts across the feature's debug runs:
-**If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
 Current evidence round or local tests recorded (`tests run`)
 Current round artifact checked
 [debug-on-demand] Selected CI fail-then-pass proved at the pushed head, when selected
@@ -11253,6 +11204,14 @@ Auto-label presence re-read
 No-leak Assertion passed
 Live PR probe ran
 PR created or adopted
+Compose the loop question from the status rows; it writes nothing:
+**If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `progress could not be read` → step 2.
+**If** `LOOP_ASK_NOW` = false → `LOOP_ROUTINE` = true → step 2.
+**If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
+`LOOP_SHOW` word for word: the attempt line, the failure counts, Q1, its two answers, the recommendation and the default.
+`LOOP_ARTIFACT` in one line.
+Asked only with `ask` = true, not headless, and `askNow` true (`decisions counts --loop`): trend stuck or worse, or the soak limit used up
+**If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
 ```
 
 #### bkit-design
@@ -11527,6 +11486,7 @@ Guarded cleanup and retained paths/refs reported, back in the repo root
 **Else** → terminal stop → **Failure Path**, naming `MERGE_REASON`. Each attempted merge is counted by its one `ship-merge-pr` row; each refused gate is counted by its one `ship-gate-refusal` row. Do not add another refusal row for either event.
 **If** the answer is `Try again` → give the merge step one more full allowance, then clear `LIMIT_NEXT` and `NEXT_STEP` and go to the step `LIMIT_NEXT` named:
 **If** `NEXT_STEP` is held → add the line `Next step: {NEXT_STEP}` to the handover after the resume line, and end the final message with the same line.
+`ship merge: attempt {MERGE_ROUNDS} of {MERGE_MAX}`, then `**Q1 — Merge:** The merge attempts are used up ({the last refusal or failure in one line}). Stop here instead of trying one more set of attempts?`
 ```
 
 ### Prompts
diff --git a/.bkit/version b/.bkit/version
index 75ce15376..80d0b798a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,8 +12,8 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "24ea1ac3c56aad001e4d0561ed1aa9b3020ba28fe0bd13e78cb7401d3da6dcc3",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "d7227bf41d17c5bacb4949a8cc77495e5b4497ea12a978d90eaec1b96c17160e",
-    ".claude/commands/bkit-debug.md": "d80a842f3e31414a917d958f50b565e5e3a2868fe576417ecd86072f63c48e26",
+    ".claude/commands/bkit-build.md": "d315ac98789125a1a45f62ffc7b7f39495e1210b88478d7d71007b270a24959a",
+    ".claude/commands/bkit-debug.md": "d3bcf7193c22089f5386fa7480a68af6326cd3cce4591b03e6a91d09d1ba495d",
     ".claude/commands/bkit-design.md": "52f990c938114fe3564def92a4c989b0ddef3138cbcf30e6c5b2dcfb14b34532",
     ".claude/commands/bkit-plan.md": "01e3682214590f2b3a11ffd6848fc23fe168d294ea69308fddf53aa747d71c77",
     ".claude/commands/bkit-ship.md": "136bf14567d7625191169eed8326fb7a668db1fabd438e5781870e605bd081c5",
@@ -44,8 +44,8 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "815bef2be9ba4e7ba43ee4c6c70ccc4b65e13f9a323f55105aec0a995dc3ac2e",
     ".claude/agents/bkit-utility-update-documentation.md": "61d31b23b52542e52ee769e39d05b313e5658f942437471ed091d06c30fda57f",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "0fbc1192cbc4722581cb53003f7bd87badb7855837e48b01db1c5a6adac32c9c",
-    ".cursor/commands/bkit-debug.md": "993223c81d825280427cd0623c30745474ff32072d09d4ef4c53cdd942b880d3",
+    ".cursor/commands/bkit-build.md": "cc009454875fd487a2d26757ee689e16dda0f0f8b97d6e00cbcbfa0e8d4f1ec2",
+    ".cursor/commands/bkit-debug.md": "241ae9c311b070b6e5e8d29214b37ce3656c8232e4263de5cc94c6fb6024650a",
     ".cursor/commands/bkit-design.md": "bdf395fc072b94de3ee9147d57afb1e0fc4b6794b59174871cb243413a38e453",
     ".cursor/commands/bkit-plan.md": "845067ed3da87d6885f58e1d1669516dd855cda2bb558728ae6dfbbeb57eab26",
     ".cursor/commands/bkit-ship.md": "915bcbe510d4c9b925f3da98d52821eb0e91e78c3fc1514f2569d534f62b2117",
@@ -102,8 +102,8 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "57881b82b0b28b8ffcbd4c004d315ca67711f75bd78c02cb427f9e869779101e",
     ".opencode/agents/bkit-utility-update-documentation.md": "383445623dc675e75fca7a899fa4f76c328217d73041a94867c8a720fd39d5ab",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "9037875d88e1d920326409f89fbe20f29f3d2d1da1e5145977f7bad91c7737a5",
-    ".opencode/commands/bkit-debug.md": "32de055a7d2a1cf756b54ec03ee0597e5c99918b184545e0bb18dd30a1dcb220",
+    ".opencode/commands/bkit-build.md": "8f7fbf3692ea90ad0496741dc3ece32656a9ca88a0567f5b569a048b3e197e88",
+    ".opencode/commands/bkit-debug.md": "cc3e1cd0224e2e4983832e3bde506602bbf1a6785ba2cfc668d57d231756263a",
     ".opencode/commands/bkit-design.md": "37462bf35aa3f8e83c5972d004114a2cd1b5dcd0290861db69253414dd2d6531",
     ".opencode/commands/bkit-plan.md": "38ca1bf352463ab73a12ceead7f17f55667868859eaeae55404ca0539f272e05",
     ".opencode/commands/bkit-ship.md": "728ad8be173bffc37f1c2377d365d8d0b0d7adbd392c074637721e297b9fc3e2",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "509f2fceb2b37a58a169aba788f2304f635f6b81cb30ff1d1e5044a762631339",
     ".bkit/prompts.md": "e2e4b3d3ac9253d461d484a9edaef72a13de1424a0d4434834683ce0dab37d2e",
     ".bkit/trackers.md": "f33aa4d855d3da042c401ed0c4dc014c249e53b93de46a09e80a33280332f89a",
-    ".bkit/workflows.md": "c64d2d01e96b2f9c3260db05e214ef34bcec834433a41cc01a4167f653faebd1",
+    ".bkit/workflows.md": "ba76cb8b3b30df15313a866ec9e5336786f833f0378c95bd7e787b311c7130c9",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "a4dc7defdd6fe2666715fae5e806b709c2e650e700d3b7c42c4a55e9107ad540",
     ".opencode/plugin/bkit-rules.js": "b76a64a03ab6cfccfdde988bf8460d60e68dc83e77faf036506b5dc2c8f47b67",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "5d9c04bc13b679409fe40fce61041df63fae77198946076c159ac20c455be623",
+    ".bkit/cli.md": "f27a7313d9592eeca79945d82212c0960639adad4fc36789cfe51bf466f25425",
     ".claude/agents/bkit-build-plan-tests.md": "e228721bb7ec8e82250d4f069a2b615e928b20be2e5a507ce07eb29a7d43b709",
     ".cursor/agents/bkit-build-plan-tests.md": "1be51e80647a04eb71847ce37d52e46dafc9e48e605f7bea04f8ba08d0167ee2",
     ".opencode/agents/bkit-build-plan-tests.md": "37640e199e194059f67855b5362f75b2f59ce02f95a2d743c2c4e68b3bdaf184",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index d1f70b5de..9a7472767 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -267,7 +267,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 <!-- prettier-ignore -->
 | Invariant | Rule |
 | --- | --- |
-| **Re-runs follow answers** | build, debug, ship: after an owner answer or an automatic one (`ask: false`, headless), a check or test runs again only when the answer changes code (`Fix now`), asks for another round (`Try again`), or a red gate is still unsettled. Otherwise the workflow goes on. Build routes a verify or holistic pause to `continue` only when `bkit decisions skip` exits 0 on its decision file, and resumes a pause that only asks to try a red gate again by re-running that gate (`status resume` `gateRerun` / `rerunFrom`); debug's Loop Question and ship's Merge Question and Confirm Assumed Items offer no answer that re-runs a check without a change. `workflow-shape.test.ts` guards the debug and ship options. |
+| **Re-runs follow answers** | build, debug, ship: after an owner answer or an automatic one (`ask: false`, headless), a check or test runs again only when the answer changes code (`Fix now`), asks for another round (`Try again`), or a red gate is still unsettled. Otherwise the workflow goes on. Build routes a verify or holistic pause through `bkit decisions route`, which sends it to `continue` only when the answers settle the check, and resumes a pause that only asks to try a red gate again by re-running that gate (`status resume` `gateRerun` / `rerunFrom`); debug's Loop Question and ship's Merge Question and Confirm Assumed Items offer no answer that re-runs a check without a change. `workflow-shape.test.ts` guards the debug and ship options. |
 | **Diff per reader** | build, debug, ship: Every agent that reads the run's diff gets `tmp/bkit-diff-{FID}.md`, written by `bkit context diff --reset-log` in the same sub-step, just before it: build Steps 10, 11 and the Failure Path; debug Step 10 and the Failure Path; ship Step 5 and the Failure Path. Build's group verify (Step 8) reads `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md` instead: `bkit context diff --base=` the group's start commit (`status route --step=build-group-start --group=N` `parentSha`), so a group's review reads only that group's commits. Past 10000 lines the file is a per-file budget: line 1 says `partial diff coverage`, line 2 lists the files not shown whole, and the whole diff stays in `{OUTBOX}` (§ Context artifact clamping). Debug passes `{BASE_FLAG}` (`--base={startSha}` when the run has a start commit, else empty). Ship Step 5 and the ship Failure Path pass `--base=origin/dev`, so the sweep reads the PR's full merge diff. |
 | **Locks** | Step 1 takes the per-feature `.lock` with `bkit locks acquire --kind=workflow` once `FID` is resolved; hold `token` as `{LOCK_TOKEN}`. The lock path is absolute (`$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock`, ship included, because the lock file is gitignored and never rides a commit), so acquire / release resolve to the same inode whatever the cwd. Lock line `{at} {workflow} {fid} {token}`. A taken lock prints `route` `go`; an error exit (a feature split across month buckets, exit 7) prints no `route` → **Failure Path**. Existing lock → its owning workflow's folded status.jsonl decides: `IN_PROGRESS` + last step <30min → refused with exit 8 (`workflow already running for {FID}`), `heldBy` (`workflow`, `since`, `lastStepAt`, `idleSeconds`), `route` `stop` and a `message` naming the holder → the run tells the owner `message` and stops, with no Failure Path, label, comment or status row, because the other run is healthy and keeps its lock; any other holder (`DONE` / `FAILED`, idle `IN_PROGRESS`, no run in the log) is reclaimed as soon as it is idle; the lock file's own age is not checked. Released in Close Workflow (`bkit locks release --token=`) and Failure Path (`bkit workflows fail --token=`, skipped when `{LOCK_TOKEN}` is empty — the run never took the lock). Release removes only the caller's own lock (another owner's stays, exit 4); a lock file that survives removal exits 5 → `Lock removal failed`. |
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
@@ -1009,20 +1009,20 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit in a session, and the planned tests still unproven at Step 15. A used-up limit asks, and a go-on answer grants that loop one more allowance (§ Ask points).
 
 - **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming), `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
-- **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions apply --by=rerun`, no `counters grant`); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`, the `Source changed` header from `--source-changed`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
+- **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
 - **Resume after the answers:** a run stopped after step 6 wrote the answers (`Status: DECIDED` or `ASSUMED`) but before `steps finish --step=build-decision` has a decision file no `build-decision` row names; `openDecision` returns it, so the resume goes back to step 3 and step 5 reuses the task each `fixTask` names. An item `bkit decisions answers` already lists as answered writes nothing again: no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`. A decided file a `build-decision` row names is not reopened, and `decisions counts` is unchanged.
 - **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=headless`, `owner` or `rerun`) writes no row for a file `decisions check` refuses and exits 6 (owner and rerun pass an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
   - **If** `ask` is false or the run is headless → `bkit decisions apply --by=headless` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
-- **Unproven tests (Step 15):** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary` → Step 15.
+- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary`: the summary step.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
 - **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
-- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, re-run that gate first through **Gate rerun** step 5. Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
-- **Allowance:** every route but Stop from a verify, holistic or tests pause runs `counters grant` for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
-- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → Step 7 (`fix`), the `tasks tick --decision` tick of the accepted gaps' tasks, made before the decision is recorded, then Step 11 (`continue` from a holistic pause, each task ticked in its own group) or Step 7 (`continue` from a verify pause), only when `bkit decisions skip` exits 0 on the decision file. A `retry` with `rerunFrom` = `verify` or `holistic` runs Pending takeovers and follows **Gate rerun** step 5 first; a gate that remains red enters its fix round. Other retries take Step 9 (verify or group-gate loop), Step 10's fix round (holistic loop) or Step 13 (tests loop). Other routes re-run Step 8 (`verify`), re-run Step 10 (`holistic`), take Step 12 (`tests`) or Step 15 (`summary`). The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so Step 11 goes on to Step 12.
+- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 8 or Step 10 sub-step 5, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
+- **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
+- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`); the command reads it, ticks the accepted gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
 - **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). The `STANDARD → PIVOT → FINAL` ladder reads every run and is not reset by a decision: each further round moves up a rung, `FINAL` stays `FINAL`.
 - **Stop:** the owner says stop → the question message and the decision file → `build-handover.md` → `workflows handover --push` (comment posted) → lock released → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` resumes at the open decision file and asks. The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
 
@@ -1096,7 +1096,7 @@ The following table describes the local discovery route and shared step mechanic
 | --- | --- | --- |
 | 1 — Start Workflow | — | Pre-flight: `bkit repo info --fetch`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels and comments skipped). `bkit issues labels --phase=debug`: sets `bkit:debug`, drops the prior phase label, `next:*` and `bkit:failed`; state `In Progress`. PR-mode: `PR_NUMBER` → `PUSH_MODE`; on `dev` / `main` no `prs probe`, `PUSH_MODE` = LOCAL. `DEBUG_ATTEMPT` + `DEBUG_MODE` per Mode detection above. No commits on `dev`: the `start-workflow` step entry waits for Step 2, inside the worktree. |
 | 2 — Worktree Setup | — | Debug creates no branch. An explicit `--branch` safely adopts the named existing branch; otherwise resume `.worktrees/{FID}`, adopt an existing `feat/{FID}`, or adopt the current branch in place. `main` is ineligible. Another feature's in-place run blocks adoption. Hold `startSha` as `START_SHA`; `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty. Write the debug input and persist the attempt, modes and validated evidence selection before downstream resume. |
-| 3 — Run Tests | — | **Loop head (both modes).** `NORMAL_ATTEMPT` = this row's `attempt` (`steps done --attempt=next`). A resume past Step 3 holds `NORMAL_ATTEMPT`, `TEST_VERDICT` and `TEST_SOURCE` from `status resume --workflow=debug` (`normalAttempt`, `testVerdict`, `testSource`: the active run's `debug-run-tests` DONE-row count and its last row's `verdict` and `source`); exit 4 when that round cannot be read back → Failure Path. `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration-e2e-live`, `static-unit-integration-e2e`, `static-unit-integration`, `static-unit`; `[live=off]` drops the live candidate (§ Local gate scripts). Iteration 1 = reproduce. Records `verdict` + `failures` + `scope` (the gate script name; ends `:live` only when the live gate ran); writes the status row but does not commit it — a `chore(...)` HEAD here would let a preview host's `^chore:` ignore rule cancel the preview and demote CI to a partial tier, skipping the suites the loop is proving; `parentSha` advances transitively through Steps 4-7. PASS routes on active-run rows, not the attempt count: a fix step ran (`debug-failure-remediate` / `debug-failure-soak`, one `counters route --of=<step>,<step>:count`) → Step 9; Failure Reproduce ran, no fix since (reproduce tests passed on the re-run — intermittent) → Step 10 (CONCERNS); neither + `REPRO` → Step 4; neither → Step 10; FAIL + NORMAL + `FIX_ATTEMPT` (`counters route --of=debug-failure-remediate:next --all-runs --point=debug.fix`) within the limit → Loop Question (from the second attempt; asks only when `counters progress` `trend` is `stuck` or `worse`) → Step 4; FAIL + NORMAL + used up → `bkit status meta --debug-mode=SOAK` → the SOAK check; FAIL + SOAK + `SOAK_ATTEMPT` (`--of=debug-failure-soak:next --all-runs --point=debug.soak`) within the limit → Loop Question → Step 4; used up with `debug.soak.ask` true in a session → Loop Question (`LOOP_LIMIT`) → Step 4; else → Failure Path. |
+| 3 — Run Tests | — | **Loop head (both modes).** `NORMAL_ATTEMPT` = this row's `attempt` (`steps done --attempt=next`). A resume past Step 3 holds `NORMAL_ATTEMPT`, `TEST_VERDICT` and `TEST_SOURCE` from `status resume --workflow=debug` (`normalAttempt`, `testVerdict`, `testSource`: the active run's `debug-run-tests` DONE-row count and its last row's `verdict` and `source`); exit 4 when that round cannot be read back → Failure Path. `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration-e2e-live`, `static-unit-integration-e2e`, `static-unit-integration`, `static-unit`; `[live=off]` drops the live candidate (§ Local gate scripts). Iteration 1 = reproduce. Records `verdict` + `failures` + `scope` (the gate script name; ends `:live` only when the live gate ran); writes the status row but does not commit it — a `chore(...)` HEAD here would let a preview host's `^chore:` ignore rule cancel the preview and demote CI to a partial tier, skipping the suites the loop is proving; `parentSha` advances transitively through Steps 4-7. PASS routes on active-run rows, not the attempt count: a fix step ran (`debug-failure-remediate` / `debug-failure-soak`, one `counters route --of=<step>,<step>:count`) → Step 9; Failure Reproduce ran, no fix since (reproduce tests passed on the re-run — intermittent) → Step 10 (CONCERNS); neither + `REPRO` → Step 4; neither → Step 10; FAIL + NORMAL + `FIX_ATTEMPT` (`counters route --of=debug-failure-remediate:next --all-runs --point=debug.fix`) within the limit → Loop Question (from the second attempt; asks only when `decisions counts --loop={LOOP_POINT}` prints `askNow` true: `trend` `stuck` or `worse`, or the limit used up) → Step 4; FAIL + NORMAL + used up → `bkit status meta --debug-mode=SOAK` → the SOAK check; FAIL + SOAK + `SOAK_ATTEMPT` (`--of=debug-failure-soak:next --all-runs --point=debug.soak`) within the limit → Loop Question → Step 4; used up with `debug.soak.ask` true in a session → Loop Question (`LOOP_LIMIT`) → Step 4; else → Failure Path. |
 | 4 — Fetch Context | — | (on FAIL with budget, or before Reproduce) Mode-agnostic. Every consumer `context-fetch` block (`bkit context list-blocks` → `fetch`, fenced + clamped) + a related-issues tracker search → per-context `context-*-{DEBUG_ATTEMPT}.md` written only when content exists; `bkit context finalise` → `FETCH_VERDICT`, `contextsConfigured`, `clamped`. Routes: PASS → Step 5; SOAK → Step 8; else → Step 6. |
 | 5 — Failure Reproduce | `@bkit-debug-failure-reproduce` (only if `REPRO`, and the local Run Tests passed or selected CI has no reproduction for this generation yet) | Writes `debug-failure-reproduce-{NORMAL_ATTEMPT}.md` + tests failing on the reported symptoms (`Mode: SOAK` → they repeat the scenario until they fail reliably); no implementation changes. `steps finish` commits `test({FID}): reproduce reported failure`, holds `Reproduced`. Local path: `YES` → Step 3 (its FAIL row = the red; its PASS row with no fix since → Step 10); `NO` → test changes removed → Step 10. Selected CI: `YES` → Step 8 in SOAK, else Step 6; `NO` → Failure Path with the reproduction blocker. |
 | 6 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if `DEBUG_MODE` = NORMAL) | `STRATEGY` comes from the tests failing now: `STANDARD` when none of them failed in an earlier attempt, `PIVOT` when one earlier attempt lists a test, `FINAL` when two or more do. `Repeat tests` in its Context names the tests that failed in an earlier attempt too. Writes `debug-failure-diagnose-{NORMAL_ATTEMPT}.md`; when a live tier failed on a functional assertion, anchors on that real-boundary ground truth (treats infra / credential failures as environment, not feature-broken). Sets `Mode` (NORMAL / SOAK) — `SOAK` when the cause is not localisable (gated on `Verdict` != PASS); in `NORMAL` the orchestrator then records the switch (`status meta --debug-mode=SOAK`) and fast-tracks to Step 8 (Soak), else → Step 7. |
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 1aa6992ad..aeacce53a 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -52,13 +52,14 @@ description: "Build Feature — Autonomous implementation"
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
   - Route — first match wins:
+    - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    2. Set `PAUSE_POINT` = `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -71,15 +72,9 @@ description: "Build Feature — Autonomous implementation"
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
-  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate, with no `counters grant`:
-    1. Set `DECISION_ROUTE` = `rerunFrom`.
-    2. Run § Pending takeovers.
-    3. Run **Decision Pause** step 6's `steps finish --step=build-decision` block.
-    4. Run `"{BKIT}" decisions apply --by=rerun --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`. An interruption before it leaves the pause `OPEN`, so the next resume re-runs the gate.
-    5. Route:
-       - **If** `rerunFrom` = `verify` → `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-       - **If** `rerunFrom` = `holistic` → `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
-       - **Else** → Step 12, the tests gate.
+  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook). Each group holds at most `MAX_TASKS_PER_GROUP` tasks and at most `MAX_TESTS_PER_GROUP` `TEST FIRST` tests (`bkit.workflows.tasks`, held at Step 1). One group runs per pass of Steps 7-9. Only the verify steps and the **Decision Pause** tick a task `[x]`. The pause ticks a challenge task it accepts, whether the owner accepts it or the run assumes the accept.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `group`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
@@ -165,6 +160,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
+A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+
 1. Derive the decision number:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
@@ -211,7 +208,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -222,7 +219,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
 
    - `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) outputs, including empty or null: `rerunFrom` as `RERUN_FROM` and `show` as `PAUSE_SHOW`.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
 
 3. Read the runtime:
    ```bash
@@ -252,7 +249,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
-     - **If** the owner says stop, **or** answers `Stop` → step 8.
+     - **If** the owner says stop, **or** answers `Stop` → step 7.
      - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
@@ -312,63 +309,14 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" ledgers commit --root="{WORKTREE_PATH}" --month={YYYYMM} --fid={FID} --mode=commit --path="docs/plans/{YYYYMM}/{FID}-plan.md" --message="docs({FID}): test exception accepted by owner bkit [skip ci]" >/dev/null || exit 1
    ```
 
-   Set the route — first match wins:
-   - **If** `From: challenge` **and** either an item was answered `Fix now` **or** a task of `CHALLENGE_TASKS` was not an item:
-     - `DECISION_ROUTE` = `fix`.
-     - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
-     - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
-   - **If** any item was answered `Fix now` → `DECISION_ROUTE` = `fix`.
-   - **If** the loop question was answered `Try again` → `DECISION_ROUTE` = `retry`.
-   - **If** `From: verify` **or** `From: holistic` → ask the engine whether the answers settle the check, so the run can skip its re-run:
-
-     ```bash
-     "{BKIT}" decisions skip --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-     - **If** exit 0 → `DECISION_ROUTE` = `continue`.
-     - **If** exit 1 → keep the re-run: the next rule sets the route. The printed fact says why the check runs again.
-     - **Else** → **Failure Path**.
-
-   - **If** `From: holistic` → `DECISION_ROUTE` = `holistic`.
-   - **If** `From: verify` → `DECISION_ROUTE` = `verify`.
-   - **If** `From: summary` → `DECISION_ROUTE` = `summary`.
-   - **Else** → `DECISION_ROUTE` = `tests`. This covers `From: tests` and `From: challenge`.
-
-   Clear `PAUSE_LOOP`. **If** `From: verify`, `From: holistic` **or** `From: tests` → the owner chose to go on, so give that loop one more full allowance when its limit is used up. Below the limit, or with `ask` = false, the command grants nothing and exits 1; both exits go on:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" counters grant --name=VERIFY_ATTEMPT --of=build-plan-verify:current --group={GROUP} --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   - **If** `From: holistic` → count the allowance over the run's holistic fix rounds:
-
-     ```bash
-     "{BKIT}" counters grant --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --point=build.holistic --file="{STATUS}" --workflow=build
-     ```
+   Route the answers through the engine. It picks the route, gives a used-up verify, holistic or tests loop one more allowance, ticks the accepted tasks once, and settles the challenge round, so run it once:
 
-   - **Else**:
-
-     ```bash
-     "{BKIT}" counters grant --name=TEST_ATTEMPT --of=build-run-tests:current --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   **If** exit >= 2 → **Failure Path**.
-
-   **If** `DECISION_ROUTE` = `continue` → tick the accepted gaps' tasks before the decision is recorded, so a resume either reopens the unrecorded decision (the tick already made is kept) or finds the tasks ticked:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-   - **If** `From: holistic` → the accepted gaps span groups, so each task is ticked in its own group:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
+   ```bash
+   "{BKIT}" decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
 
-   **If** exit != 0 → **Failure Path**.
+   - Exit 6 → fix `problem`, retry once. Other failures or a failed retry → **Failure Path**.
+   - Hold `record` as `DECISION_ROUTE`, `number` as `ROUTE_NUMBER`, `subStep` as `ROUTE_SUB_STEP`, `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
 
    Record the decision and its route. The loop counts are not reset:
 
@@ -376,19 +324,11 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-7. Route — first match wins:
-   - **If** `DECISION_ROUTE` = `fix` → Step 7.
-   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
-   - **If** `DECISION_ROUTE` = `retry` → Step 13.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: holistic` → Step 11.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: verify` → run step 6's verify `tasks tick` again (it ticks nothing twice), **If** exit != 0 → **Failure Path**, else Step 7.
-   - **If** `DECISION_ROUTE` = `verify` → re-run Step 8.
-   - **If** `DECISION_ROUTE` = `holistic` → Step 7, which runs a takeover group a holistic fix added, else goes to Step 10.
-   - **If** `DECISION_ROUTE` = `summary` → Step 15.
-   - **Else** → Step 12.
-8. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
+   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
+7. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
@@ -397,8 +337,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
      ```
-   Route as **Failure Path** step 5 does, but go on to step 9 where it goes to its step 6.
-9. Release the lock. NEVER run `workflows fail`:
+   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
    ```
@@ -411,8 +351,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
-- [ ] Verify or holistic pause routed `continue` only when `decisions skip` exited 0: the accepted tasks ticked (`tasks tick --decision`, made before the decision is recorded), then holistic to Step 11 and verify to Step 7, with no new verify round
-- [ ] Used-up verify, holistic or tests loop given its allowance on a go-on answer (`counters grant`)
+- [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
 - [ ] Mechanical checks passed (`steps finish`), or run handed over and lock released
 
 ---
@@ -844,7 +783,7 @@ Run § Pending takeovers first.
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
     Hold `value` as `VERIFY_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-    Set `PAUSE_STEP` = 8, `PAUSE_POINT` = `build.verify` and `SOURCE_CHANGED` = false.
+    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
     **If** `LIMIT_ASK` = true **and** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
     Route — first match wins:
     - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up, so the owner decides.
@@ -938,7 +877,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
    ```
-   Exit 1 means no source file changed. Hold `SOURCE_CHANGED` = true on exit 0, else false.
+   Exit 1 means no source file changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
@@ -1014,7 +953,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
    Hold `value` as `HOLISTIC_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-   Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `SOURCE_CHANGED` = false.
+   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
    **If** `LIMIT_ASK` = true **and** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
    Route — first match wins:
    - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up, so the owner decides.
@@ -1051,7 +990,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
     ```
-    Hold `SOURCE_CHANGED` = true on exit 0, else false.
+    Exit 1 means no source file changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index bf53e81b7..53b628909 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -119,43 +119,30 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ## 🤖 Loop Question
 
-1. Read the loop's progress:
+1. Compose the loop question from the status rows; it writes nothing:
 
    ```bash
-   "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
+   "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
    Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
-   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `progress could not be read` → step 2.
 
-   Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+   Hold `askNow` as `LOOP_ASK_NOW`, `trend` as `LOOP_TREND` and `show` as `LOOP_SHOW`.
+   **If** `LOOP_ASK_NOW` = false → `LOOP_ROUTINE` = true → step 2.
 
 2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
    if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
    if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
-   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND}" "$@" >/dev/null || exit 1
    ```
-   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
-   - The question — first match wins:
-     - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
-     - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-     - **If** `LOOP_POINT` = `soak` **and** `{LOOP_ATTEMPT}` = 1 → `**Q1 — Soak:** The fix attempts are used up. {LOOP_TREND_LINE} Stop here instead of starting soak (a slower, step-by-step investigation)?`.
-     - **Else** → `**Q1 — Soak:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-   - The two answers, one per line:
-     ```text
-     A) Stop — the run ends here with a handover; the next run resumes here
-     B) Try again — one more attempt runs
-     ```
-   - The recommendation, first match wins:
-     - **If** `LOOP_LIMIT` = true → `Recommended: A) Stop — the attempts set aside for this are used up`.
-     - **Else** → `Recommended: A) Stop — the attempts so far have not brought the failures down through a code change`.
-   - `Default if unanswered: the run waits for you`.
+   - `LOOP_SHOW` word for word: the attempt line, the failure counts, Q1, its two answers, the recommendation and the default.
+   - `LOOP_ARTIFACT` in one line.
    - The line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
      Record the wait → end turn → wait for the answer:
    ```bash
@@ -190,7 +177,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ### 🔒 Gate — Loop Question
 
-- [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Asked only with `ask` = true, not headless, and `askNow` true (`decisions counts --loop`): trend stuck or worse, or the soak limit used up
 - [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
@@ -427,7 +414,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 **and** `{LOOP_ATTEMPT}` = 1 → Step 4.
-   - **If** exit 0 → `LOOP_POINT` = `fix`, `LOOP_FIX` = `debug-failure-remediate` → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `fix` → **Loop Question** → Step 4.
    - **If** exit 1 (it printed `soak-escalation`: the fix attempts are used up) → record the switch → `DEBUG_MODE` = SOAK → sub-step 5:
      ```bash
      "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-mode=SOAK >/dev/null || exit 1
@@ -440,8 +427,8 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    ```
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
-   - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `soak` → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 7e88ba13f..b92ae794b 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -51,13 +51,14 @@ Build Feature — Autonomous implementation
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
   - Route — first match wins:
+    - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    2. Set `PAUSE_POINT` = `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -70,15 +71,9 @@ Build Feature — Autonomous implementation
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
-  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate, with no `counters grant`:
-    1. Set `DECISION_ROUTE` = `rerunFrom`.
-    2. Run § Pending takeovers.
-    3. Run **Decision Pause** step 6's `steps finish --step=build-decision` block.
-    4. Run `"{BKIT}" decisions apply --by=rerun --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`. An interruption before it leaves the pause `OPEN`, so the next resume re-runs the gate.
-    5. Route:
-       - **If** `rerunFrom` = `verify` → `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-       - **If** `rerunFrom` = `holistic` → `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
-       - **Else** → Step 12, the tests gate.
+  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook). Each group holds at most `MAX_TASKS_PER_GROUP` tasks and at most `MAX_TESTS_PER_GROUP` `TEST FIRST` tests (`bkit.workflows.tasks`, held at Step 1). One group runs per pass of Steps 7-9. Only the verify steps and the **Decision Pause** tick a task `[x]`. The pause ticks a challenge task it accepts, whether the owner accepts it or the run assumes the accept.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `group`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
@@ -164,6 +159,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
+A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+
 1. Derive the decision number:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
@@ -210,7 +207,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -221,7 +218,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
 
    - `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) outputs, including empty or null: `rerunFrom` as `RERUN_FROM` and `show` as `PAUSE_SHOW`.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
 
 3. Read the runtime:
    ```bash
@@ -251,7 +248,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
-     - **If** the owner says stop, **or** answers `Stop` → step 8.
+     - **If** the owner says stop, **or** answers `Stop` → step 7.
      - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
@@ -311,63 +308,14 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" ledgers commit --root="{WORKTREE_PATH}" --month={YYYYMM} --fid={FID} --mode=commit --path="docs/plans/{YYYYMM}/{FID}-plan.md" --message="docs({FID}): test exception accepted by owner bkit [skip ci]" >/dev/null || exit 1
    ```
 
-   Set the route — first match wins:
-   - **If** `From: challenge` **and** either an item was answered `Fix now` **or** a task of `CHALLENGE_TASKS` was not an item:
-     - `DECISION_ROUTE` = `fix`.
-     - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
-     - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
-   - **If** any item was answered `Fix now` → `DECISION_ROUTE` = `fix`.
-   - **If** the loop question was answered `Try again` → `DECISION_ROUTE` = `retry`.
-   - **If** `From: verify` **or** `From: holistic` → ask the engine whether the answers settle the check, so the run can skip its re-run:
-
-     ```bash
-     "{BKIT}" decisions skip --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-     - **If** exit 0 → `DECISION_ROUTE` = `continue`.
-     - **If** exit 1 → keep the re-run: the next rule sets the route. The printed fact says why the check runs again.
-     - **Else** → **Failure Path**.
-
-   - **If** `From: holistic` → `DECISION_ROUTE` = `holistic`.
-   - **If** `From: verify` → `DECISION_ROUTE` = `verify`.
-   - **If** `From: summary` → `DECISION_ROUTE` = `summary`.
-   - **Else** → `DECISION_ROUTE` = `tests`. This covers `From: tests` and `From: challenge`.
-
-   Clear `PAUSE_LOOP`. **If** `From: verify`, `From: holistic` **or** `From: tests` → the owner chose to go on, so give that loop one more full allowance when its limit is used up. Below the limit, or with `ask` = false, the command grants nothing and exits 1; both exits go on:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" counters grant --name=VERIFY_ATTEMPT --of=build-plan-verify:current --group={GROUP} --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   - **If** `From: holistic` → count the allowance over the run's holistic fix rounds:
-
-     ```bash
-     "{BKIT}" counters grant --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --point=build.holistic --file="{STATUS}" --workflow=build
-     ```
+   Route the answers through the engine. It picks the route, gives a used-up verify, holistic or tests loop one more allowance, ticks the accepted tasks once, and settles the challenge round, so run it once:
 
-   - **Else**:
-
-     ```bash
-     "{BKIT}" counters grant --name=TEST_ATTEMPT --of=build-run-tests:current --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   **If** exit >= 2 → **Failure Path**.
-
-   **If** `DECISION_ROUTE` = `continue` → tick the accepted gaps' tasks before the decision is recorded, so a resume either reopens the unrecorded decision (the tick already made is kept) or finds the tasks ticked:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-   - **If** `From: holistic` → the accepted gaps span groups, so each task is ticked in its own group:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
+   ```bash
+   "{BKIT}" decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
 
-   **If** exit != 0 → **Failure Path**.
+   - Exit 6 → fix `problem`, retry once. Other failures or a failed retry → **Failure Path**.
+   - Hold `record` as `DECISION_ROUTE`, `number` as `ROUTE_NUMBER`, `subStep` as `ROUTE_SUB_STEP`, `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
 
    Record the decision and its route. The loop counts are not reset:
 
@@ -375,19 +323,11 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-7. Route — first match wins:
-   - **If** `DECISION_ROUTE` = `fix` → Step 7.
-   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
-   - **If** `DECISION_ROUTE` = `retry` → Step 13.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: holistic` → Step 11.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: verify` → run step 6's verify `tasks tick` again (it ticks nothing twice), **If** exit != 0 → **Failure Path**, else Step 7.
-   - **If** `DECISION_ROUTE` = `verify` → re-run Step 8.
-   - **If** `DECISION_ROUTE` = `holistic` → Step 7, which runs a takeover group a holistic fix added, else goes to Step 10.
-   - **If** `DECISION_ROUTE` = `summary` → Step 15.
-   - **Else** → Step 12.
-8. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
+   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
+7. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
@@ -396,8 +336,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
      ```
-   Route as **Failure Path** step 5 does, but go on to step 9 where it goes to its step 6.
-9. Release the lock. NEVER run `workflows fail`:
+   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
    ```
@@ -410,8 +350,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
-- [ ] Verify or holistic pause routed `continue` only when `decisions skip` exited 0: the accepted tasks ticked (`tasks tick --decision`, made before the decision is recorded), then holistic to Step 11 and verify to Step 7, with no new verify round
-- [ ] Used-up verify, holistic or tests loop given its allowance on a go-on answer (`counters grant`)
+- [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
 - [ ] Mechanical checks passed (`steps finish`), or run handed over and lock released
 
 ---
@@ -843,7 +782,7 @@ Run § Pending takeovers first.
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
     Hold `value` as `VERIFY_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-    Set `PAUSE_STEP` = 8, `PAUSE_POINT` = `build.verify` and `SOURCE_CHANGED` = false.
+    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
     **If** `LIMIT_ASK` = true **and** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
     Route — first match wins:
     - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up, so the owner decides.
@@ -937,7 +876,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
    ```
-   Exit 1 means no source file changed. Hold `SOURCE_CHANGED` = true on exit 0, else false.
+   Exit 1 means no source file changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
@@ -1013,7 +952,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
    Hold `value` as `HOLISTIC_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-   Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `SOURCE_CHANGED` = false.
+   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
    **If** `LIMIT_ASK` = true **and** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
    Route — first match wins:
    - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up, so the owner decides.
@@ -1050,7 +989,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
     ```
-    Hold `SOURCE_CHANGED` = true on exit 0, else false.
+    Exit 1 means no source file changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 2d50a3022..9cfc4b2ae 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -118,43 +118,30 @@ Debug Feature — Autonomous diagnosis and remediation
 
 ## 🤖 Loop Question
 
-1. Read the loop's progress:
+1. Compose the loop question from the status rows; it writes nothing:
 
    ```bash
-   "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
+   "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
    Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
-   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `progress could not be read` → step 2.
 
-   Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+   Hold `askNow` as `LOOP_ASK_NOW`, `trend` as `LOOP_TREND` and `show` as `LOOP_SHOW`.
+   **If** `LOOP_ASK_NOW` = false → `LOOP_ROUTINE` = true → step 2.
 
 2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
    if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
    if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
-   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND}" "$@" >/dev/null || exit 1
    ```
-   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
-   - The question — first match wins:
-     - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
-     - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-     - **If** `LOOP_POINT` = `soak` **and** `{LOOP_ATTEMPT}` = 1 → `**Q1 — Soak:** The fix attempts are used up. {LOOP_TREND_LINE} Stop here instead of starting soak (a slower, step-by-step investigation)?`.
-     - **Else** → `**Q1 — Soak:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-   - The two answers, one per line:
-     ```text
-     A) Stop — the run ends here with a handover; the next run resumes here
-     B) Try again — one more attempt runs
-     ```
-   - The recommendation, first match wins:
-     - **If** `LOOP_LIMIT` = true → `Recommended: A) Stop — the attempts set aside for this are used up`.
-     - **Else** → `Recommended: A) Stop — the attempts so far have not brought the failures down through a code change`.
-   - `Default if unanswered: the run waits for you`.
+   - `LOOP_SHOW` word for word: the attempt line, the failure counts, Q1, its two answers, the recommendation and the default.
+   - `LOOP_ARTIFACT` in one line.
    - The line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
      Record the wait → end turn → wait for the answer:
    ```bash
@@ -189,7 +176,7 @@ Debug Feature — Autonomous diagnosis and remediation
 
 ### 🔒 Gate — Loop Question
 
-- [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Asked only with `ask` = true, not headless, and `askNow` true (`decisions counts --loop`): trend stuck or worse, or the soak limit used up
 - [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
@@ -426,7 +413,7 @@ Debug Feature — Autonomous diagnosis and remediation
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 **and** `{LOOP_ATTEMPT}` = 1 → Step 4.
-   - **If** exit 0 → `LOOP_POINT` = `fix`, `LOOP_FIX` = `debug-failure-remediate` → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `fix` → **Loop Question** → Step 4.
    - **If** exit 1 (it printed `soak-escalation`: the fix attempts are used up) → record the switch → `DEBUG_MODE` = SOAK → sub-step 5:
      ```bash
      "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-mode=SOAK >/dev/null || exit 1
@@ -439,8 +426,8 @@ Debug Feature — Autonomous diagnosis and remediation
    ```
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
-   - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `soak` → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index a7818e0ad..685b5b848 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -55,13 +55,14 @@ $ARGUMENTS
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
   - Route — first match wins:
+    - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    2. Set `PAUSE_POINT` = `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
@@ -74,15 +75,9 @@ $ARGUMENTS
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
-  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate, with no `counters grant`:
-    1. Set `DECISION_ROUTE` = `rerunFrom`.
-    2. Run § Pending takeovers.
-    3. Run **Decision Pause** step 6's `steps finish --step=build-decision` block.
-    4. Run `"{BKIT}" decisions apply --by=rerun --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`. An interruption before it leaves the pause `OPEN`, so the next resume re-runs the gate.
-    5. Route:
-       - **If** `rerunFrom` = `verify` → `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-       - **If** `rerunFrom` = `holistic` → `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
-       - **Else** → Step 12, the tests gate.
+  - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook). Each group holds at most `MAX_TASKS_PER_GROUP` tasks and at most `MAX_TESTS_PER_GROUP` `TEST FIRST` tests (`bkit.workflows.tasks`, held at Step 1). One group runs per pass of Steps 7-9. Only the verify steps and the **Decision Pause** tick a task `[x]`. The pause ticks a challenge task it accepts, whether the owner accepts it or the run assumes the accept.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `group`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
@@ -168,6 +163,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 
 ## 🤖 Decision Pause
 
+A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.
+
 1. Derive the decision number:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
@@ -214,7 +211,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -225,7 +222,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
 
    - `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
-   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) outputs, including empty or null: `rerunFrom` as `RERUN_FROM` and `show` as `PAUSE_SHOW`.
+   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
 
 3. Read the runtime:
    ```bash
@@ -255,7 +252,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - Route — first match wins:
-     - **If** the owner says stop, **or** answers `Stop` → step 8.
+     - **If** the owner says stop, **or** answers `Stop` → step 7.
      - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
@@ -315,63 +312,14 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" ledgers commit --root="{WORKTREE_PATH}" --month={YYYYMM} --fid={FID} --mode=commit --path="docs/plans/{YYYYMM}/{FID}-plan.md" --message="docs({FID}): test exception accepted by owner bkit [skip ci]" >/dev/null || exit 1
    ```
 
-   Set the route — first match wins:
-   - **If** `From: challenge` **and** either an item was answered `Fix now` **or** a task of `CHALLENGE_TASKS` was not an item:
-     - `DECISION_ROUTE` = `fix`.
-     - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
-     - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
-   - **If** any item was answered `Fix now` → `DECISION_ROUTE` = `fix`.
-   - **If** the loop question was answered `Try again` → `DECISION_ROUTE` = `retry`.
-   - **If** `From: verify` **or** `From: holistic` → ask the engine whether the answers settle the check, so the run can skip its re-run:
-
-     ```bash
-     "{BKIT}" decisions skip --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-     - **If** exit 0 → `DECISION_ROUTE` = `continue`.
-     - **If** exit 1 → keep the re-run: the next rule sets the route. The printed fact says why the check runs again.
-     - **Else** → **Failure Path**.
-
-   - **If** `From: holistic` → `DECISION_ROUTE` = `holistic`.
-   - **If** `From: verify` → `DECISION_ROUTE` = `verify`.
-   - **If** `From: summary` → `DECISION_ROUTE` = `summary`.
-   - **Else** → `DECISION_ROUTE` = `tests`. This covers `From: tests` and `From: challenge`.
-
-   Clear `PAUSE_LOOP`. **If** `From: verify`, `From: holistic` **or** `From: tests` → the owner chose to go on, so give that loop one more full allowance when its limit is used up. Below the limit, or with `ask` = false, the command grants nothing and exits 1; both exits go on:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" counters grant --name=VERIFY_ATTEMPT --of=build-plan-verify:current --group={GROUP} --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   - **If** `From: holistic` → count the allowance over the run's holistic fix rounds:
-
-     ```bash
-     "{BKIT}" counters grant --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --point=build.holistic --file="{STATUS}" --workflow=build
-     ```
+   Route the answers through the engine. It picks the route, gives a used-up verify, holistic or tests loop one more allowance, ticks the accepted tasks once, and settles the challenge round, so run it once:
 
-   - **Else**:
-
-     ```bash
-     "{BKIT}" counters grant --name=TEST_ATTEMPT --of=build-run-tests:current --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
-     ```
-
-   **If** exit >= 2 → **Failure Path**.
-
-   **If** `DECISION_ROUTE` = `continue` → tick the accepted gaps' tasks before the decision is recorded, so a resume either reopens the unrecorded decision (the tick already made is kept) or finds the tasks ticked:
-   - **If** `From: verify`:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
-
-   - **If** `From: holistic` → the accepted gaps span groups, so each task is ticked in its own group:
-
-     ```bash
-     "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
-     ```
+   ```bash
+   "{BKIT}" decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
 
-   **If** exit != 0 → **Failure Path**.
+   - Exit 6 → fix `problem`, retry once. Other failures or a failed retry → **Failure Path**.
+   - Hold `record` as `DECISION_ROUTE`, `number` as `ROUTE_NUMBER`, `subStep` as `ROUTE_SUB_STEP`, `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
 
    Record the decision and its route. The loop counts are not reset:
 
@@ -379,19 +327,11 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-7. Route — first match wins:
-   - **If** `DECISION_ROUTE` = `fix` → Step 7.
-   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
-   - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
-   - **If** `DECISION_ROUTE` = `retry` → Step 13.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: holistic` → Step 11.
-   - **If** `DECISION_ROUTE` = `continue` **and** `From: verify` → run step 6's verify `tasks tick` again (it ticks nothing twice), **If** exit != 0 → **Failure Path**, else Step 7.
-   - **If** `DECISION_ROUTE` = `verify` → re-run Step 8.
-   - **If** `DECISION_ROUTE` = `holistic` → Step 7, which runs a takeover group a holistic fix added, else goes to Step 10.
-   - **If** `DECISION_ROUTE` = `summary` → Step 15.
-   - **Else** → Step 12.
-8. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
+   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
+7. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
@@ -400,8 +340,8 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
      ```
-   Route as **Failure Path** step 5 does, but go on to step 9 where it goes to its step 6.
-9. Release the lock. NEVER run `workflows fail`:
+   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
    ```
@@ -414,8 +354,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
-- [ ] Verify or holistic pause routed `continue` only when `decisions skip` exited 0: the accepted tasks ticked (`tasks tick --decision`, made before the decision is recorded), then holistic to Step 11 and verify to Step 7, with no new verify round
-- [ ] Used-up verify, holistic or tests loop given its allowance on a go-on answer (`counters grant`)
+- [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
 - [ ] Mechanical checks passed (`steps finish`), or run handed over and lock released
 
 ---
@@ -847,7 +786,7 @@ Run § Pending takeovers first.
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
     Hold `value` as `VERIFY_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-    Set `PAUSE_STEP` = 8, `PAUSE_POINT` = `build.verify` and `SOURCE_CHANGED` = false.
+    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
     **If** `LIMIT_ASK` = true **and** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
     Route — first match wins:
     - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up, so the owner decides.
@@ -941,7 +880,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
    ```
-   Exit 1 means no source file changed. Hold `SOURCE_CHANGED` = true on exit 0, else false.
+   Exit 1 means no source file changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
@@ -1017,7 +956,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
    Hold `value` as `HOLISTIC_ROUNDS`, `max` as `PAUSE_MAX` and `ask` as `LIMIT_ASK`.
-   Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `SOURCE_CHANGED` = false.
+   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
    **If** `LIMIT_ASK` = true **and** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
    Route — first match wins:
    - **If** exit 1 **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up, so the owner decides.
@@ -1054,7 +993,7 @@ This step checks the whole feature against the plan after the last group, and ag
     ```bash
     cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
     ```
-    Hold `SOURCE_CHANGED` = true on exit 0, else false.
+    Exit 1 means no source file changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index ce7163046..8cf4c6df5 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -122,43 +122,30 @@ $ARGUMENTS
 
 ## 🤖 Loop Question
 
-1. Read the loop's progress:
+1. Compose the loop question from the status rows; it writes nothing:
 
    ```bash
-   "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
+   "{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
    ```
 
    Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
-   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND` = `progress could not be read` → step 2.
 
-   Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+   Hold `askNow` as `LOOP_ASK_NOW`, `trend` as `LOOP_TREND` and `show` as `LOOP_SHOW`.
+   **If** `LOOP_ASK_NOW` = false → `LOOP_ROUTINE` = true → step 2.
 
 2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
    if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
    if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
-   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND}" "$@" >/dev/null || exit 1
    ```
-   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
-   - The question — first match wins:
-     - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
-     - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-     - **If** `LOOP_POINT` = `soak` **and** `{LOOP_ATTEMPT}` = 1 → `**Q1 — Soak:** The fix attempts are used up. {LOOP_TREND_LINE} Stop here instead of starting soak (a slower, step-by-step investigation)?`.
-     - **Else** → `**Q1 — Soak:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
-   - The two answers, one per line:
-     ```text
-     A) Stop — the run ends here with a handover; the next run resumes here
-     B) Try again — one more attempt runs
-     ```
-   - The recommendation, first match wins:
-     - **If** `LOOP_LIMIT` = true → `Recommended: A) Stop — the attempts set aside for this are used up`.
-     - **Else** → `Recommended: A) Stop — the attempts so far have not brought the failures down through a code change`.
-   - `Default if unanswered: the run waits for you`.
+   - `LOOP_SHOW` word for word: the attempt line, the failure counts, Q1, its two answers, the recommendation and the default.
+   - `LOOP_ARTIFACT` in one line.
    - The line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
      Record the wait → end turn → wait for the answer:
    ```bash
@@ -193,7 +180,7 @@ $ARGUMENTS
 
 ### 🔒 Gate — Loop Question
 
-- [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Asked only with `ask` = true, not headless, and `askNow` true (`decisions counts --loop`): trend stuck or worse, or the soak limit used up
 - [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
@@ -430,7 +417,7 @@ $ARGUMENTS
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 **and** `{LOOP_ATTEMPT}` = 1 → Step 4.
-   - **If** exit 0 → `LOOP_POINT` = `fix`, `LOOP_FIX` = `debug-failure-remediate` → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `fix` → **Loop Question** → Step 4.
    - **If** exit 1 (it printed `soak-escalation`: the fix attempts are used up) → record the switch → `DEBUG_MODE` = SOAK → sub-step 5:
      ```bash
      "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-mode=SOAK >/dev/null || exit 1
@@ -443,8 +430,8 @@ $ARGUMENTS
    ```
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
-   - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 0 → `LOOP_POINT` = `soak` → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
diff --git a/DETAILS.md b/DETAILS.md
index 369137eb9..f32997576 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2206 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2230 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -355,8 +355,8 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|545| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|458| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index d0556a305..ecf1d34ee 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -14,6 +14,7 @@ import { activeDoneSteps, activeDoneStepsSinceClean, allRunsDoneSteps, appendLin
 import { ASK_POINTS, readBkitConfig, } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
+import { checkoutOf, SOURCE_PATHS, supersededDecisionNumber } from "./open-decision.js";
 import { headlessRun } from "./runtime.js";
 import { CommandError, EXIT, git, runGit, wholeNumber, } from "../lib.js";
 import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, positiveInt, readRuns, readStatusRows, statusFile, str, } from "./status.js";
@@ -31,13 +32,6 @@ const checkoutRoot = (cwd) => git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
 export function askSetting(cwd, point) {
     return readBkitConfig(checkoutRoot(cwd)).asks[point];
 }
-/** Paths a fix round's code change is judged on: everything but plan logs and ledgers. */
-const SOURCE_PATHS = [
-    ".",
-    ":(exclude)docs/plans",
-    ":(exclude)docs/*.jsonl",
-    ":(exclude).bkit/*.jsonl",
-];
 /** Exit code: `--position=current` found no row — the step's own row is missing. */
 export const EXIT_NO_OWN_ROW = 4;
 const nonNegativeInt = (v, flag) => {
@@ -197,12 +191,6 @@ function derivedRows(ctx) {
         throw new CommandError(EXIT.USAGE, "--rows needs --file and --workflow");
     return typedRowCount(statusFile(ctx), String(ctx.flags.workflow), type);
 }
-/** The checkout a status.jsonl under `docs/plans/` belongs to; `cwd` when it is elsewhere. */
-function checkoutOf(file, cwd) {
-    const abs = path.resolve(cwd, file);
-    const at = abs.lastIndexOf(`${path.sep}docs${path.sep}plans${path.sep}`);
-    return at < 0 ? cwd : abs.slice(0, at);
-}
 /**
  * The loop's direction from its check rounds: `worse` when the problem count rose,
  * `closing` when it fell and the rounds changed code, `stuck` otherwise, and `unknown` when
@@ -399,25 +387,63 @@ export function loopProgress(file, cwd, workflow, check, fix, group, sinceClean
 function pointLimit(ctx) {
     if (ctx.flags.point === undefined)
         return undefined;
-    const point = askPoint(String(ctx.flags.point));
     const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
-    const frozen = inRun
-        ? frozenAskSetting(statusFile(ctx), String(ctx.flags.workflow), point)
-        : undefined;
-    const setting = frozen ?? askSetting(ctx.cwd, point);
-    const grants = inRun
-        ? grantCount(statusFile(ctx), String(ctx.flags.workflow), point, positiveInt(ctx.flags.group, "group"), ctx.flags.allRuns === true)
-        : 0;
+    return limitOf({
+        cwd: ctx.cwd,
+        point: askPoint(String(ctx.flags.point)),
+        run: inRun ? { file: statusFile(ctx), workflow: String(ctx.flags.workflow) } : undefined,
+        group: inRun ? positiveInt(ctx.flags.group, "group") : undefined,
+        allRuns: ctx.flags.allRuns === true,
+    });
+}
+function limitOf(o) {
+    const { point, run } = o;
+    const frozen = run ? frozenAskSetting(run.file, run.workflow, point) : undefined;
+    const setting = frozen ?? askSetting(o.cwd, point);
+    const grants = run ? grantCount(run.file, run.workflow, point, o.group, o.allRuns) : 0;
     return {
         point,
         max: setting.max * (1 + grants),
-        ask: setting.ask && !headlessRun(ctx.cwd),
+        ask: setting.ask && !headlessRun(o.cwd),
         out: {
             limitsFrom: frozen ? "run" : "package.json",
-            ...(inRun ? { grants, allowance: setting.max } : {}),
+            ...(run ? { grants, allowance: setting.max } : {}),
         },
     };
 }
+/**
+ * One more full allowance for a loop whose limit is used up, after the owner chose to go on:
+ * appends the `allowance-granted` row and reports it. A value below the limit, or `ask` off,
+ * grants nothing, so a repeat call after a grant grants nothing again.
+ */
+export function grantLoopAllowance(o) {
+    const limit = limitOf({
+        cwd: o.cwd,
+        point: o.point,
+        run: { file: o.file, workflow: o.workflow },
+        group: o.group,
+        allRuns: o.allRuns === true,
+    });
+    const grants = Number(limit.out.grants);
+    if (!limit.ask)
+        return { granted: false, reason: "ask-off", max: limit.max, grants };
+    if (o.value < limit.max)
+        return { granted: false, reason: "below-limit", max: limit.max, grants };
+    fs.appendFileSync(o.file, appendLine({
+        type: ALLOWANCE_ROW,
+        workflow: o.workflow,
+        at: statusTimestamp(),
+        point: o.point,
+        ...(o.group === undefined ? {} : { group: o.group }),
+        value: o.value,
+    }));
+    return {
+        granted: true,
+        reason: null,
+        max: limit.max + Number(limit.out.allowance),
+        grants: grants + 1,
+    };
+}
 /** The flags route and grant share: the counter's value, and the limit it is compared to. */
 const VALUE_FLAGS = [
     { name: "name", type: "string", required: true, help: "counter name, for the log line" },
@@ -489,7 +515,15 @@ export const countersCommand = {
                     ctx.log(`${String(ctx.flags.step)}: no DONE row in the active run — the step's own row is missing`);
                     return EXIT_NO_OWN_ROW;
                 }
-                ctx.emit({ value: position === "next" ? count + 1 : count, count });
+                let value = position === "next" ? count + 1 : count;
+                if (position === "next" &&
+                    ctx.flags.step === "build-decision" &&
+                    ctx.flags.workflow === "build") {
+                    const file = statusFile(ctx);
+                    const run = runNumber(readRuns(file), "build");
+                    value = Math.max(value, supersededDecisionNumber(path.dirname(file), checkoutRoot(ctx.cwd), "build", run) + 1);
+                }
+                ctx.emit({ value, count });
                 return EXIT.OK;
             },
         },
@@ -584,30 +618,35 @@ export const countersCommand = {
                 if (!fs.existsSync(file))
                     throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
                 const value = counterValue(ctx);
-                const limit = pointLimit(ctx);
-                const grants = Number(limit.out.grants);
-                const refuse = (reason) => {
-                    ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${reason})`);
-                    ctx.emit({ granted: false, reason, value, max: limit.max, grants });
-                    return EXIT.NO;
-                };
-                if (!limit.ask)
-                    return refuse("ask-off");
-                if (value < limit.max)
-                    return refuse("below-limit");
                 const group = positiveInt(ctx.flags.group, "group");
-                const row = {
-                    type: ALLOWANCE_ROW,
+                const result = grantLoopAllowance({
+                    cwd: ctx.cwd,
+                    file,
                     workflow: String(ctx.flags.workflow),
-                    at: statusTimestamp(),
-                    point: limit.point,
-                    ...(group === undefined ? {} : { group }),
+                    point: askPoint(String(ctx.flags.point)),
                     value,
-                };
-                fs.appendFileSync(file, appendLine(row));
-                const max = limit.max + Number(limit.out.allowance);
-                ctx.log(`counter ${String(ctx.flags.name)}: one more allowance for ${limit.point}, max=${max}`);
-                ctx.emit({ granted: true, reason: null, value, max, grants: grants + 1 });
+                    group,
+                    allRuns: ctx.flags.allRuns === true,
+                });
+                if (!result.granted) {
+                    ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${result.reason})`);
+                    ctx.emit({
+                        granted: false,
+                        reason: result.reason,
+                        value,
+                        max: result.max,
+                        grants: result.grants,
+                    });
+                    return EXIT.NO;
+                }
+                ctx.log(`counter ${String(ctx.flags.name)}: one more allowance for ${String(ctx.flags.point)}, max=${result.max}`);
+                ctx.emit({
+                    granted: true,
+                    reason: null,
+                    value,
+                    max: result.max,
+                    grants: result.grants,
+                });
                 return EXIT.OK;
             },
         },
@@ -763,7 +802,15 @@ export const countersCommand = {
                 if (!["next", "count"].includes(position))
                     throw new CommandError(EXIT.USAGE, "--position must be next or count");
                 const count = typedRowCount(statusFile(ctx), String(ctx.flags.workflow), String(ctx.flags.type));
-                ctx.emit({ value: position === "next" ? count + 1 : count, count });
+                let value = position === "next" ? count + 1 : count;
+                if (position === "next" &&
+                    ctx.flags.step === "build-decision" &&
+                    ctx.flags.workflow === "build") {
+                    const file = statusFile(ctx);
+                    const run = runNumber(readRuns(file), "build");
+                    value = Math.max(value, supersededDecisionNumber(path.dirname(file), checkoutRoot(ctx.cwd), "build", run) + 1);
+                }
+                ctx.emit({ value, count });
                 return EXIT.OK;
             },
         },
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index c1703c0a7..0835e3c11 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -29,15 +29,17 @@
 // deferral per item nobody confirmed.
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
+import { activeDoneSteps, appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git } from "../lib.js";
-import { askPoint, loopProgress } from "./counters.js";
+import { askPoint, grantLoopAllowance, loopProgress } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
-import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, letterAt, loopItemOf, pauseProblem, pauseStatus, parseDecisionItems, skipProblem, undecidedBesidesLoop, } from "./open-decision.js";
+import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopItemOf, openChallengeTasks, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, tickDecisionTasks, undecidedBesidesLoop, } from "./open-decision.js";
 import { classifyAt } from "./runtime.js";
-import { positiveInt, str } from "./status.js";
+import { positiveInt, readRuns, str } from "./status.js";
+import { nextChallengeState, resolveDecisionTarget, resumePoint, WORKFLOW_STEPS, recoveryTarget, } from "./step-table.js";
+import { readBkitConfig } from "../../shared/settings.js";
 /** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
 /** The option list as it is written: `A) {A} / B) {B}`. */
@@ -127,6 +129,45 @@ function loopQuestionLines(o) {
     ];
 }
 /** The recorded counts and loop question, with the option effect the current pause qualifies for. */
+/**
+ * The debug loop question (`--loop=fix|soak`): the attempt line, the progress counts and Q1, composed
+ * from the status rows. Nothing is written; `askNow` is false while the attempts are within the limit
+ * and the failures are not stuck or worse.
+ */
+function debugLoopQuestion(ctx, loop) {
+    if (ctx.flags.file === undefined)
+        throw new CommandError(EXIT.USAGE, "--loop needs --file");
+    const attempt = positiveInt(ctx.flags.attempt, "attempt");
+    const max = positiveInt(ctx.flags.max, "max");
+    if (attempt === undefined || max === undefined)
+        throw new CommandError(EXIT.USAGE, "--loop=fix|soak needs --attempt and --max");
+    const p = loopProgress(path.resolve(ctx.cwd, String(ctx.flags.file)), ctx.cwd, "debug", loop.check, loop.fix, undefined);
+    const limit = attempt > max;
+    const askNow = limit || p.trend === "stuck" || p.trend === "worse";
+    const name = loop.title;
+    const question = limit
+        ? `**Q1 — Soak:** The soak attempts are used up. ${p.trendLine} Stop here instead of trying one more set of attempts?`
+        : loop.point === "fix"
+            ? `**Q1 — Fix:** ${p.trendLine} Stop here instead of trying again?`
+            : attempt === 1
+                ? `**Q1 — Soak:** The fix attempts are used up. ${p.trendLine} Stop here instead of starting soak (a slower, step-by-step investigation)?`
+                : `**Q1 — Soak:** ${p.trendLine} Stop here instead of trying again?`;
+    const show = [
+        `debug ${loop.point}: attempt ${attempt} of ${max}`,
+        "",
+        `Failures per test round: ${p.counts}`,
+        "",
+        question,
+        "A) Stop — the run ends here with a handover; the next run resumes here",
+        "B) Try again — one more attempt runs",
+        limit
+            ? "Recommended: A) Stop — the attempts set aside for this are used up"
+            : "Recommended: A) Stop — the attempts so far have not brought the failures down through a code change",
+        "Default if unanswered: the run waits for you",
+    ];
+    ctx.emit({ loop: name, askNow, options: ["Stop", "Try again"], trend: p.trend, show });
+    return EXIT.OK;
+}
 function pauseDisplay(file) {
     const counts = decisionRows(readIf, file)
         .filter((r) => r.type === "decision-counts")
@@ -137,7 +178,7 @@ function pauseDisplay(file) {
     const loop = counts?.loop;
     if (loop === undefined)
         return { ...rerun, show };
-    const config = Object.values(LOOPS).find((l) => l.title === loop.title);
+    const config = Object.values(LOOPS).find((l) => l.workflow === "build" && l.title === loop.title);
     if (config !== undefined && loop.attempt !== undefined && loop.max !== undefined)
         show.push(`build ${config.point}: attempt ${loop.attempt} of ${loop.max}`, "");
     const p = loop.progress;
@@ -193,6 +234,22 @@ function appendRow(file, cwd, row) {
 }
 /** One `decision-answer` row for question `q` of the decision file. */
 const answerRow = (file, cwd, q, answer, by, extra = {}) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
+/** `--by=rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
+function answerRerun(file, cwd) {
+    const name = path.basename(file);
+    const header = decisionFileHeader(readIf, file);
+    if (!/^FAIL\b/.test(header.Gate ?? ""))
+        throw new CommandError(EXIT.USAGE, `${name} has no Gate: FAIL header`);
+    const status = pauseStatus(readIf, file);
+    if (status !== "OPEN")
+        throw new CommandError(EXIT.USAGE, `${name} is Status: ${status}, not OPEN`);
+    const { hasLoop, undecided } = undecidedBesidesLoop(readIf, file);
+    if (!hasLoop)
+        throw new CommandError(EXIT.USAGE, `${name}: Q1 is not the loop question (no decision-counts loop), so a re-run cannot answer it; undecided: ${undecided.join(", ") || "none"}`);
+    if (undecided.length > 0)
+        throw new CommandError(EXIT.USAGE, `${name} has undecided questions besides the loop question: ${undecided.join(", ")}`);
+    answerRow(file, cwd, 1, `Try again — the owner resumed the run, so the gate runs again first (${today()})`, "rerun");
+}
 /**
  * Each undecided item's recommendation as a `decision-answer` row; hard blockers left for the
  * owner. The loop question is `loopItemOf(items, hasLoop)`, the rule the pause's Status uses.
@@ -347,24 +404,18 @@ export const decisionsCommand = {
             },
         },
         counts: {
-            summary: "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
+            summary: "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
             use: "workflow",
             flags: [
                 {
                     name: "decision",
                     type: "string",
-                    required: true,
-                    help: "the orchestrator's decision file",
-                },
-                {
-                    name: "source-changed",
-                    type: "string",
-                    help: "true | false: whether the last fix round changed source",
+                    help: "the orchestrator's decision file; not used with --loop=fix|soak",
                 },
                 {
                     name: "loop",
                     type: "string",
-                    help: "verify | holistic | tests: add the progress block and the loop question as Q1",
+                    help: "verify | holistic | tests: add the progress block and the loop question as Q1; fix | soak (debug): print the loop question, writing nothing",
                 },
                 { name: "file", type: "string", help: "status.jsonl, with --loop" },
                 { name: "group", type: "string", help: "with --loop=verify: the task group" },
@@ -392,11 +443,14 @@ export const decisionsCommand = {
                 [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
             },
             run: (ctx) => {
+                const debugLoop = LOOPS[str(ctx.flags.loop) ?? ""];
+                if (debugLoop?.workflow === "debug")
+                    return debugLoopQuestion(ctx, debugLoop);
+                if (ctx.flags.decision === undefined)
+                    throw new CommandError(EXIT.USAGE, "--decision is required");
                 const decision = path.resolve(ctx.cwd, String(ctx.flags.decision));
                 const own = parseDecisionItems(readText(decision)).length;
-                const sourceChanged = str(ctx.flags.sourceChanged);
-                if (sourceChanged !== undefined && sourceChanged !== "true" && sourceChanged !== "false")
-                    throw new CommandError(EXIT.USAGE, "--source-changed must be true or false");
+                const sourceChanged = pauseSourceChanged(decision, ctx.cwd);
                 const baseFlag = str(ctx.flags.baseCheck);
                 const baseCheck = baseFlag === undefined ? undefined : readBaseCheck(path.resolve(ctx.cwd, baseFlag));
                 const loopName = str(ctx.flags.loop);
@@ -479,7 +533,7 @@ export const decisionsCommand = {
                 }
                 appendRow(decision, ctx.cwd, {
                     type: "decision-counts",
-                    ...(sourceChanged === undefined ? {} : { sourceChanged: sourceChanged === "true" }),
+                    ...(sourceChanged === null ? {} : { sourceChanged }),
                     ...(baseCheck === undefined ? {} : { gate: "FAIL", baseCheck }),
                     ...(loopRow === undefined ? {} : { loop: loopRow }),
                 });
@@ -703,19 +757,7 @@ export const decisionsCommand = {
                     return EXIT_BAD_DECISION;
                 }
                 if (by === "rerun") {
-                    const name = path.basename(file);
-                    const header = decisionFileHeader(readIf, file);
-                    if (!/^FAIL\b/.test(header.Gate ?? ""))
-                        throw new CommandError(EXIT.USAGE, `${name} has no Gate: FAIL header`);
-                    const status = statusNow();
-                    if (status !== "OPEN")
-                        throw new CommandError(EXIT.USAGE, `${name} is Status: ${status}, not OPEN`);
-                    const { hasLoop, undecided } = undecidedBesidesLoop(readIf, file);
-                    if (!hasLoop)
-                        throw new CommandError(EXIT.USAGE, `${name}: Q1 is not the loop question (no decision-counts loop), so a re-run cannot answer it; undecided: ${undecided.join(", ") || "none"}`);
-                    if (undecided.length > 0)
-                        throw new CommandError(EXIT.USAGE, `${name} has undecided questions besides the loop question: ${undecided.join(", ")}`);
-                    answerRow(file, ctx.cwd, 1, `Try again — the owner resumed the run, so the gate runs again first (${today()})`, "rerun");
+                    answerRerun(file, ctx.cwd);
                     ctx.emit({ status: statusNow() });
                     return EXIT.OK;
                 }
@@ -861,13 +903,238 @@ export const decisionsCommand = {
                 const read = readTextFile(file);
                 if (!read.ok)
                     throw new CommandError(EXIT.USAGE, `${file} is missing or unreadable`);
-                const problem = skipProblem(readIf, file);
+                const problem = skipProblem(readIf, file, {
+                    sourceChanged: pauseSourceChanged(file, ctx.cwd),
+                });
                 if (problem !== null)
                     ctx.log(`${path.basename(file)}: ${problem}`);
                 ctx.emit({ route: problem === null ? "continue" : null, problem });
                 return problem === null ? EXIT.OK : EXIT.NO;
             },
         },
+        route: {
+            summary: "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written.",
+            use: "workflow",
+            flags: [
+                { name: "file", type: "string", required: true, help: "the decision file" },
+                {
+                    name: "rerun",
+                    type: "boolean",
+                    help: "answer the loop question of an open gate-only red pause Try again (the gate runs again), then route it",
+                },
+                {
+                    name: "root",
+                    type: "string",
+                    help: "the checkout the config lives in (default: the repo top)",
+                },
+            ],
+            output: {
+                route: "fix | verify | holistic | tests | summary | retry | continue; with --rerun, the check whose gate runs again; null when refused",
+                record: "the route to record on the build-decision row: the re-run check for a gate re-run, else route",
+                step: "the step row name the route leads to",
+                number: "that step's number",
+                subStep: "the sub-step to start at (1 unless a gate re-run or a holistic fix round)",
+                ticked: "[task numbers] ticked by this call; none on a repeat",
+                granted: "true when this call gave the used-up loop one more allowance",
+                gateRerun: "whether the pause only asked to retry a red gate, read before it was answered",
+                rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
+                pendingTakeovers: "true while a takeover group's tests are not recorded red",
+                challengeRound: "the round Step 11's challenge runs as after this route",
+                challengeDone: "true once the last allowed challenge round has merged",
+                recovery: "true when no applicable verification commit resolves: the full group or whole-build verification runs again, with nothing granted or ticked",
+                problem: "with exit 6: the first fact that refuses the pause",
+            },
+            exitCodes: {
+                [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or malformed",
+                [EXIT_BAD_DECISION]: "the pause is open or breaks an item rule: answer or fix it as `problem` says; nothing written",
+            },
+            run: (ctx) => {
+                const file = path.resolve(ctx.cwd, String(ctx.flags.file));
+                const top = root(ctx.cwd, ctx.flags.root);
+                const statusFile = path.join(path.dirname(file), "status.jsonl");
+                if (!fs.existsSync(statusFile))
+                    throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
+                readText(file);
+                const refuse = (problem) => {
+                    ctx.emit({ route: null, problem });
+                    ctx.log(`${path.basename(file)}: ${problem}`);
+                    return EXIT_BAD_DECISION;
+                };
+                const header = decisionFileHeader(readIf, file);
+                const from = header.From ?? "";
+                const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
+                const plan = readRunPlan(statusFile);
+                const planFile = plan?.file ?? runPlanPath(statusFile);
+                const planText = plan?.text ?? null;
+                const openTakeover = planText !== null && hasOpenTakeover(planText, statusFile);
+                const pendingTakeovers = planText !== null && pendingTakeoverGroup(planText, statusFile) !== null;
+                const challengeMax = readBkitConfig(top).asks["build.challenge"].max;
+                const runs = readRuns(statusFile);
+                const rows = resumePoint(runs, "build", challengeMax);
+                let state = { round: rows.challengeRound ?? 1, done: rows.challengeDone ?? false };
+                const stepAt = (step) => WORKFLOW_STEPS.build.find((x) => x.step === step);
+                const live = pauseSourceChanged(file, ctx.cwd);
+                const onVerifyOrHolistic = from === "verify" || from === "holistic";
+                const base = {
+                    ticked: [],
+                    granted: false,
+                    pendingTakeovers,
+                    challengeRound: state.round,
+                    challengeDone: state.done,
+                };
+                const recover = () => {
+                    const target = recoveryTarget(from === "holistic" ? "build" : "group", openTakeover);
+                    ctx.emit({
+                        ...base,
+                        route: from,
+                        record: from,
+                        step: target,
+                        number: stepAt(target).number,
+                        subStep: 1,
+                        gateRerun: false,
+                        rerunFrom: null,
+                        recovery: true,
+                    });
+                    return EXIT.OK;
+                };
+                if (ctx.flags.rerun === true) {
+                    const refused = pauseProblem(readIf, file);
+                    if (refused !== null)
+                        return refuse(refused);
+                    const g = gateRerun({ gate: header.Gate ?? null, status: pauseStatus(readIf, file), from }, readIf, file);
+                    if (!g.gateRerun || g.rerunFrom === null)
+                        throw new CommandError(EXIT.USAGE, `${path.basename(file)} is not an open pause that only asks to retry a red gate`);
+                    if (onVerifyOrHolistic && live === null)
+                        return recover();
+                    answerRerun(file, ctx.cwd);
+                    const target = resolveDecisionTarget("build", g.rerunFrom, undefined, { openTakeover });
+                    ctx.emit({
+                        ...base,
+                        route: g.rerunFrom,
+                        record: g.rerunFrom,
+                        step: target,
+                        number: stepAt(target).number,
+                        subStep: target === "build-plan-tasks"
+                            ? 1
+                            : g.rerunFrom === "verify"
+                                ? 8
+                                : g.rerunFrom === "holistic"
+                                    ? 5
+                                    : 1,
+                        gateRerun: true,
+                        rerunFrom: g.rerunFrom,
+                        recovery: false,
+                    });
+                    return EXIT.OK;
+                }
+                const problem = routeProblem(readIf, file);
+                if (problem !== null)
+                    return refuse(problem);
+                const items = decisionItems(readIf, file);
+                const loop = loopItemOf(items, undecidedBesidesLoop(readIf, file).hasLoop);
+                const gaps = items.filter((i) => i !== loop);
+                const named = new Set(items
+                    .map((i) => /^task\s+(\d+)\b/i.exec(i.title.trim())?.[1])
+                    .filter((n) => n !== undefined)
+                    .map(Number));
+                const unnamedChallenge = from === "challenge" &&
+                    planText !== null &&
+                    openChallengeTasks(planText, state.round).some((n) => !named.has(n));
+                const fixNow = gaps.some((i) => /^Fix now\b/.test(i.decision ?? ""));
+                const skipOk = onVerifyOrHolistic && skipProblem(readIf, file, { sourceChanged: false }) === null;
+                let route;
+                if (from === "challenge" && (fixNow || unnamedChallenge)) {
+                    route = "fix";
+                    state = nextChallengeState(state, challengeMax, from, route);
+                }
+                else if (fixNow)
+                    route = "fix";
+                else if (/^Try again\b/.test(loop?.decision ?? ""))
+                    route = "retry";
+                else if (skipOk && live === false)
+                    route = "continue";
+                else if (from === "holistic" || from === "verify" || from === "summary")
+                    route = from;
+                else
+                    route = "tests";
+                const rerun = route === "retry"
+                    ? gateRerunAtCounts(readIf, file)
+                    : { gateRerun: false, rerunFrom: null };
+                if (onVerifyOrHolistic &&
+                    live === null &&
+                    ((skipOk && route !== "fix" && route !== "retry") ||
+                        (route === "retry" && rerun.gateRerun)))
+                    return recover();
+                const prior = from === "verify"
+                    ? "build-plan-verify"
+                    : from === "holistic"
+                        ? "build-plan-verify-holistic"
+                        : from === "tests"
+                            ? "build-run-tests"
+                            : undefined;
+                let target = resolveDecisionTarget("build", route, prior, {
+                    openTakeover,
+                    pendingTakeover: pendingTakeovers,
+                });
+                let subStep = 1;
+                if (route === "retry" && rerun.gateRerun && rerun.rerunFrom !== null) {
+                    target = resolveDecisionTarget("build", rerun.rerunFrom, undefined, { openTakeover });
+                    if (target !== "build-plan-tasks")
+                        subStep = rerun.rerunFrom === "verify" ? 8 : rerun.rerunFrom === "holistic" ? 5 : 1;
+                }
+                else if (target === "build-plan-gaps-remediate-holistic")
+                    subStep = 9;
+                if (target === undefined)
+                    return refuse(`no step follows route ${route} from a ${from || "headerless"} pause`);
+                let granted = false;
+                const loops = {
+                    verify: {
+                        point: "build.verify",
+                        value: group === undefined
+                            ? undefined
+                            : activeDoneSteps(runs, "build", { step: "build-plan-verify", group }).length,
+                    },
+                    holistic: {
+                        point: "build.holistic",
+                        value: activeDoneSteps(runs, "build", { step: "build-plan-gaps-remediate-holistic" })
+                            .length + 1,
+                    },
+                    tests: {
+                        point: "build.tests",
+                        value: activeDoneSteps(runs, "build", { step: "build-run-tests" }).length,
+                    },
+                };
+                const owed = loops[from];
+                if (owed?.value !== undefined)
+                    granted = grantLoopAllowance({
+                        cwd: top,
+                        file: statusFile,
+                        workflow: "build",
+                        point: owed.point,
+                        value: owed.value,
+                        group: from === "verify" ? group : undefined,
+                    }).granted;
+                const ticked = route === "continue" && planText !== null
+                    ? tickDecisionTasks(planFile, readIf, file, from === "verify" ? group : undefined)
+                    : [];
+                ctx.emit({
+                    ...base,
+                    ticked,
+                    granted,
+                    challengeRound: state.round,
+                    challengeDone: state.done,
+                    route,
+                    record: route === "retry" && rerun.gateRerun ? rerun.rerunFrom : route,
+                    step: target,
+                    number: stepAt(target).number,
+                    subStep,
+                    gateRerun: rerun.gateRerun,
+                    rerunFrom: rerun.rerunFrom,
+                    recovery: false,
+                });
+                return EXIT.OK;
+            },
+        },
         pending: {
             summary: "List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item.",
             use: "workflow",
diff --git a/dist/commands/workflow/loops.js b/dist/commands/workflow/loops.js
index 86b2b69f3..f29c864e8 100644
--- a/dist/commands/workflow/loops.js
+++ b/dist/commands/workflow/loops.js
@@ -2,6 +2,7 @@
 // Kept apart from decisions.ts and status.ts so both can import it without an import cycle.
 export const LOOPS = {
     verify: {
+        workflow: "build",
         title: "Verify",
         check: "build-plan-verify",
         fix: "build-plan-gaps-remediate",
@@ -12,6 +13,7 @@ export const LOOPS = {
     },
     // The whole-feature check reopens after each clean round, so its loop starts there. Its allowance is `build.holistic`.
     holistic: {
+        workflow: "build",
         title: "Holistic verify",
         check: "build-plan-verify-holistic",
         fix: "build-plan-gaps-remediate-holistic",
@@ -21,12 +23,29 @@ export const LOOPS = {
         gateTitle: "Holistic gate",
     },
     tests: {
+        workflow: "build",
         title: "Tests",
         check: "build-run-tests",
         fix: "build-failure-diagnose",
         point: "tests",
     },
+    // The debug loop questions have no decision file: `decisions counts --loop=fix|soak` composes them.
+    fix: {
+        workflow: "debug",
+        title: "Fix",
+        check: "debug-run-tests",
+        fix: "debug-failure-remediate",
+        point: "fix",
+    },
+    soak: {
+        workflow: "debug",
+        title: "Soak",
+        check: "debug-run-tests",
+        fix: "debug-failure-soak",
+        point: "soak",
+    },
 };
+const buildLoops = () => Object.values(LOOPS).filter((l) => l.workflow === "build");
 /** Fix steps outside the build loops, and the test step each one's rounds are judged by. */
 const OTHER_FIX_TESTS = {
     "debug-failure-diagnose": "debug-run-tests",
@@ -51,7 +70,7 @@ export function fixTestStep(fix, group) {
     const other = OTHER_FIX_TESTS[fix];
     if (other !== undefined)
         return other;
-    const loop = Object.values(LOOPS).find((l) => l.fix === fix);
+    const loop = buildLoops().find((l) => l.fix === fix);
     if (loop === undefined)
         return undefined;
     return loop.gate === undefined ? loop.check : loopGateStep(loop, group);
@@ -62,6 +81,6 @@ export function fixTestStep(fix, group) {
  * Undefined for a loop with no gate, whose test step is the check itself.
  */
 export function gatedCheckStep(fix) {
-    const loop = Object.values(LOOPS).find((l) => l.fix === fix);
+    const loop = buildLoops().find((l) => l.fix === fix);
     return loop?.gate === undefined ? undefined : loop.check;
 }
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index ca285db0e..ee14477cb 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -10,7 +10,8 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { fold, parseStatusLines, } from "../../ledgers/status.js";
-import { CommandError } from "../lib.js";
+import { CommandError, runGit } from "../lib.js";
+import { parsePlanBlocks } from "./plan-blocks.js";
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
 export const EXIT_NO_STATUS = 3;
 /** Splits a decision file before each `**Q{n} — ` item line. */
@@ -321,7 +322,7 @@ export function itemProblem(text, loop) {
         const offersStop = loop.options.includes("Stop");
         const offersDecide = loop.options.includes("Decide");
         if ((own > 0 && offersStop) || (own === 0 && offersDecide))
-            return "the `decision-counts` row's loop question was built for a different question count; re-run Decision Pause step 2's `decisions counts` block with the pause's own count flags, since the last row wins and a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`, the `Source changed` header from `--source-changed`), then check again; a resume does not re-run it, so there this ends in the Failure Path";
+            return "the `decision-counts` row's loop question was built for a different question count; re-run Decision Pause step 2's `decisions counts` block with the pause's own count flags, since the last row wins and a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`), then check again; a resume does not re-run it, so there this ends in the Failure Path";
     }
     for (const part of text.split(ITEM_SPLIT).slice(1)) {
         const n = Number(/^\*\*Q(\d+) — /.exec(part)?.[1] ?? 0);
@@ -403,11 +404,12 @@ const ACCEPTED = /^Accept(?: \(assumed\))?(?:$|[ \t]+—)/;
 /**
  * The first fact that stops a settled pause from routing `continue`, or null when all five
  * hold: `From` is `verify` or `holistic`; every item is `Accept` or `Accept (assumed)`; the
- * loop question, when asked, is `Decide`; no `Gate: FAIL` header; and a `Source changed`
- * header that reads `false`. Headers count only in the header block, so a line inside an item
- * never stands in for one. A missing fact refuses; it is never guessed.
+ * loop question, when asked, is `Decide`; no `Gate: FAIL` header; and no source change since
+ * the verification. With `live`, `live.sourceChanged` is the repository's own reading
+ * (`sourceChangedSinceVerify`): `true` and `null` (unknown) refuse whatever the header says, and the
+ * header only has to be present. Without `live`, the header must read `false`. A missing fact refuses; it is never guessed.
  */
-export function skipProblem(source, rel) {
+export function skipProblem(source, rel, live) {
     const { read, rel: r, text } = sourceOf(source, rel);
     const { items, header, hasLoop } = foldDecision(read, r, undefined, text);
     const from = header.From;
@@ -431,10 +433,303 @@ export function skipProblem(source, rel) {
     const changed = header["Source changed"];
     if (changed === undefined)
         return "no Source changed header";
-    if (changed !== "false")
-        return `Source changed is "${changed}", not false`;
+    if (live === undefined)
+        return changed === "false" ? null : `Source changed is "${changed}", not false`;
+    if (live.sourceChanged === true)
+        return "source changed since the verification (git diff)";
+    if (live.sourceChanged === null || live.sourceChanged === undefined)
+        return "the applicable verification commit is missing or unresolvable, so run the full verification again";
     return null;
 }
+/**
+ * Whether a verify or holistic pause is answered in full: `From` is `verify` or `holistic`, it
+ * holds at least one gap item (any item besides the loop question), the loop question reads
+ * `Decide`, no `Gate: FAIL` header, no item is rejected, and every gap is `Accept` (with or
+ * without words) or, on a verify pause, `Fix now`. A pause with no `Fix now` also needs a
+ * `Source changed` header of `false`. Answer rows of every workflow count.
+ */
+export function settledPause(read, rel) {
+    const { items, header, hasLoop } = foldDecision(read, rel);
+    const from = header.From;
+    if (from !== "verify" && from !== "holistic")
+        return false;
+    const loop = loopItemOf(items, hasLoop);
+    const gaps = items.filter((i) => i !== loop);
+    if (gaps.length === 0)
+        return false;
+    if (loop !== undefined && !/^Decide\b/.test(loop.decision ?? ""))
+        return false;
+    if (/^FAIL\b/.test(header.Gate ?? ""))
+        return false;
+    const fixNow = (i) => from === "verify" && /^Fix now\b/.test(i.decision ?? "");
+    if (gaps.some((i) => i.rejected))
+        return false;
+    if (!gaps.every((i) => fixNow(i) || /^Accept\b/.test(i.decision ?? "")))
+        return false;
+    return gaps.some(fixNow) || header["Source changed"] === "false";
+}
+/** `settledPause`, the one rule `summary.ts`, `decisions` and `steps` share. */
+export const isPauseSettled = (read, rel) => settledPause(read, rel);
+/**
+ * `gateRerun` read from a pause as its last `decision-counts` row saw it: the rows after that row
+ * (answers) are dropped, so a settled `retry` pause still reports the gate re-run it answered.
+ */
+export function gateRerunAtCounts(read, rel) {
+    const text = read(rel);
+    const statusRel = path.join(path.dirname(rel), "status.jsonl");
+    const rows = decisionRows(read, rel);
+    const lastCounts = rows.map((r) => r.type).lastIndexOf("decision-counts");
+    if (text === null)
+        return { gateRerun: false, rerunFrom: null };
+    if (lastCounts < 0) {
+        // An old file is read as written: its pre-answer state is the text with every `Decision:` line gone.
+        const header = decisionHeader(text);
+        if (!isOldLayout(read, rel, header, rows))
+            return { gateRerun: false, rerunFrom: null };
+        return gateRerun({ gate: header.Gate ?? null, status: "OPEN", from: header.From ?? "" }, text.replace(/^Decision:.*\r?\n/gm, ""));
+    }
+    const named = new Set(rows.map((r) => JSON.stringify(r)));
+    const kept = new Set(rows.slice(0, lastCounts + 1).map((r) => JSON.stringify(r)));
+    const status = statusRowsBeside(read, rel)
+        .map((r) => JSON.stringify(r))
+        .filter((line) => !named.has(line) || kept.has(line))
+        .join("\n");
+    const atCounts = (p) => (p === rel ? text : p === statusRel ? status : read(p));
+    const header = decisionFileHeader(atCounts, rel);
+    return gateRerun({ gate: header.Gate ?? null, status: pauseStatus(atCounts, rel), from: header.From ?? "" }, atCounts, rel);
+}
+/** The pause's own status, read from its folded items (an old file's written `Status:` line is not trusted). */
+export function foldedStatus(read, rel) {
+    return statusOf(decisionItems(read, rel), undecidedBesidesLoop(read, rel).hasLoop);
+}
+/**
+ * The first fact that stops a pause from routing: a file `pauseProblem` refuses, a question with no
+ * lettered options (an old file passes `pauseProblem` as written), or a question left open.
+ */
+export function routeProblem(read, rel) {
+    if (read(rel) === null)
+        return `${path.basename(rel)} does not exist`;
+    const refused = pauseProblem(read, rel);
+    if (refused !== null)
+        return refused;
+    const items = decisionItems(read, rel);
+    const bare = items.find((i) => i.options.length === 0);
+    if (bare !== undefined)
+        return `Q${bare.n} has no lettered options`;
+    if (items.length === 0)
+        return "the file holds no question";
+    const status = foldedStatus(read, rel);
+    return status === "OPEN" ? "the pause still has unanswered questions" : null;
+}
+/** Paths a code change is judged on: everything but plan logs and ledgers. */
+export const SOURCE_PATHS = [
+    ".",
+    ":(exclude)docs/plans",
+    ":(exclude)docs/*.jsonl",
+    ":(exclude).bkit/*.jsonl",
+];
+/** The checkout a status.jsonl under `docs/plans/` belongs to; `cwd` when it is elsewhere. */
+export function checkoutOf(file, cwd) {
+    const abs = path.resolve(cwd, file);
+    const at = abs.lastIndexOf(`${path.sep}docs${path.sep}plans${path.sep}`);
+    return at < 0 ? cwd : abs.slice(0, at);
+}
+/**
+ * Whether source changed since the applicable verification: the last `DONE` `build-plan-verify`
+ * row of `group` (`build-plan-verify-holistic` when `group` is null) names a commit, and git shows
+ * a tracked change or an untracked, non-ignored file against it. Null when the row, its
+ * `parentSha` or the commit is missing: the verification has to run again.
+ */
+export function sourceChangedSinceVerify(statusFile, cwd, group) {
+    if (!fs.existsSync(statusFile))
+        return null;
+    const parsed = parseStatusLines(fs.readFileSync(statusFile, "utf-8"), statusFile);
+    if ("line" in parsed)
+        return null;
+    const step = group === null ? "build-plan-verify-holistic" : "build-plan-verify";
+    const row = parsed.rows
+        .filter((r) => r.type === "step-done" &&
+        r.workflow === "build" &&
+        r.step === step &&
+        r.status === "DONE" &&
+        (group === null || r.group === group))
+        .at(-1);
+    const sha = row?.parentSha;
+    if (typeof sha !== "string" || !/^[0-9a-f]{7,64}$/i.test(sha))
+        return null;
+    const top = checkoutOf(statusFile, cwd);
+    if (!runGit(top, ["cat-file", "-e", `${sha}^{commit}`]).ok)
+        return null;
+    // The run's own log folder is never source, wherever it sits.
+    const logDir = path.relative(fs.realpathSync(top), fs.realpathSync(path.dirname(statusFile)));
+    const paths = [...SOURCE_PATHS, ...(logDir === "" ? [] : [`:(exclude)${logDir}`])];
+    const diff = runGit(top, ["diff", "--quiet", sha, "--", ...paths]);
+    if (!diff.ok)
+        return diff.stderr === "" ? true : null;
+    const untracked = runGit(top, ["ls-files", "--others", "--exclude-standard", "--", ...paths]);
+    if (!untracked.ok)
+        return null;
+    return untracked.stdout !== "";
+}
+/**
+ * Whether source changed since the verification a verify or holistic pause judged, read from git
+ * and the `status.jsonl` beside `decision`; null when the pause is neither or no applicable
+ * verification commit resolves.
+ */
+export function pauseSourceChanged(decision, cwd) {
+    if (!fs.existsSync(decision))
+        return null;
+    const header = decisionHeader(fs.readFileSync(decision, "utf-8"));
+    const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+    const statusFile = path.join(path.dirname(decision), "status.jsonl");
+    if (header.From === "holistic")
+        return sourceChangedSinceVerify(statusFile, cwd, null);
+    if (header.From !== "verify" || group === null)
+        return null;
+    return sourceChangedSinceVerify(statusFile, cwd, group);
+}
+/** The unticked tasks of the plan whose `**Round:**` meta names `round`: the build challenge's open tasks. */
+export function openChallengeTasks(text, round) {
+    return parsePlanBlocks(text)
+        .tasks.filter((t) => {
+        if (t.done)
+            return false;
+        const m = /\*\*Round:\*\*\s*([0-9][0-9,\s]*)/.exec(t.text);
+        return m !== null && m[1].split(",").some((r) => Number(r.trim()) === round);
+    })
+        .map((t) => t.task);
+}
+const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
+/** The `build-takeover` rows' task numbers and the `build-tests-red` entry keys of a status file. */
+function takeoverState(statusPath) {
+    const named = new Set();
+    const reds = new Set();
+    if (!fs.existsSync(statusPath))
+        return { named, reds };
+    const parsed = parseStatusLines(fs.readFileSync(statusPath, "utf-8"), statusPath);
+    if ("line" in parsed)
+        return { named, reds };
+    for (const r of parsed.rows) {
+        if (r.type !== "step-done" || r.workflow !== "build")
+            continue;
+        if (r.step === "build-takeover" && typeof r.task === "number")
+            named.add(r.task);
+        if (r.step === "build-tests-red" && typeof r.group === "number" && Array.isArray(r.tests))
+            for (const t of r.tests)
+                reds.add(JSON.stringify([t.task, t.test, t.testName]));
+    }
+    return { named, reds };
+}
+/**
+ * All takeover groups whose tests half has not run: the plan's unticked tasks a `build-takeover`
+ * row names, in ascending group order, holding a planned test with no `build-tests-red` entry.
+ */
+export function pendingTakeoverGroups(text, statusPath) {
+    const { named, reds } = takeoverState(statusPath);
+    const open = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
+    const out = [];
+    for (const group of [...new Set(open.map((t) => t.group))].sort((a, b) => a - b)) {
+        const mine = open.filter((t) => t.group === group);
+        const unrecorded = mine.some((t) => {
+            const tf = t.testFirst;
+            return (tf !== undefined &&
+                tf.malformed.length === 0 &&
+                tf.tests.some((x) => !reds.has(JSON.stringify([t.task, x.test, x.name]))));
+        });
+        if (unrecorded)
+            out.push({ group, tasks: mine.map((t) => t.task) });
+    }
+    return out;
+}
+/** The earliest takeover group with unrecorded red tests, else null. */
+export const pendingTakeoverGroup = (text, statusPath) => pendingTakeoverGroups(text, statusPath)[0] ?? null;
+/**
+ * The plan beside a run's status file: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` →
+ * `docs/plans/{YYYYMM}/{FID}-plan.md`.
+ */
+export function runPlanPath(statusFile) {
+    const logs = path.dirname(statusFile);
+    return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
+}
+/**
+ * The text of a run's plan: the plan beside its logs (`runPlanPath`), else `plan.md` one folder
+ * above a log folder kept outside `docs/plans`; null when neither exists.
+ */
+export function readRunPlan(statusFile) {
+    const flat = path.join(path.dirname(path.dirname(statusFile)), "plan.md");
+    for (const file of [runPlanPath(statusFile), flat])
+        if (fs.existsSync(file))
+            return { file, text: fs.readFileSync(file, "utf-8") };
+    return null;
+}
+/** Whether any takeover task a `build-takeover` row names is still unticked. */
+export function hasOpenTakeover(text, statusPath) {
+    const { named } = takeoverState(statusPath);
+    return parsePlanBlocks(text).tasks.some((t) => !t.done && named.has(t.task));
+}
+/** The task numbers of the items answered `Accept`, each named at the start of its title (`Task {N}`). */
+export function acceptedTaskNumbers(read, rel) {
+    return decisionItems(read, rel)
+        .filter((it) => it.decision !== null && /^Accept\b/.test(it.decision))
+        .map((it) => /^task\s+(\d+)\b/i.exec(it.title.trim()))
+        .filter((m) => m !== null)
+        .map((m) => Number(m[1]));
+}
+/**
+ * The first header fact that stops `--decision` from ticking, or null: `From` is `verify` or
+ * `holistic`, no `Gate: FAIL` header, and a verify file's `Group` is `group`. Headers count
+ * only in the header block, merged with the `decision-counts` row (`decisionFileHeader`).
+ */
+export function decisionProblem(header, group) {
+    const from = header.From;
+    if (from === undefined)
+        return "no From header";
+    if (from !== "verify" && from !== "holistic")
+        return `From is "${from}", not verify or holistic`;
+    if (/^FAIL\b/.test(header.Gate ?? ""))
+        return "Gate: FAIL header: the gate is red";
+    if (from === "holistic")
+        return null;
+    if (header.Group === undefined)
+        return "no Group header";
+    if (group === undefined)
+        return "missing required flag --group for a From: verify file";
+    if (header.Group !== String(group))
+        return `Group is "${header.Group}", not group ${group}`;
+    return null;
+}
+/**
+ * Ticks, once, the tasks a settled verify (its own `group`) or holistic pause accepted: each item
+ * answered `Accept` whose title starts `Task {N}` and whose task is in scope. Returns the numbers
+ * ticked, none for a pause with `Gate: FAIL`, another group or a `From` besides verify or holistic.
+ */
+export function tickDecisionTasks(planFile, read, rel, group) {
+    if (decisionProblem(decisionFileHeader(read, rel), group) !== null)
+        return [];
+    const text = fs.readFileSync(planFile, "utf-8");
+    const tasks = parsePlanBlocks(text).tasks.filter((t) => group === undefined || t.group === group);
+    const accepted = acceptedTaskNumbers(read, rel);
+    const lines = text.split(/\r?\n/);
+    const ticked = [];
+    for (const n of accepted) {
+        const task = tasks.find((t) => t.task === n);
+        if (task === undefined || ticked.includes(n))
+            continue;
+        for (let i = task.line - 1; i < task.end; i++) {
+            const box = TASK_BOX.exec(lines[i]);
+            if (box === null || Number(box[3]) !== n)
+                continue;
+            if (box[2] === " ") {
+                lines[i] = lines[i].replace(/^(\s*)- \[ \] /, "$1- [x] ");
+                ticked.push(n);
+            }
+            break;
+        }
+    }
+    if (ticked.length > 0)
+        fs.writeFileSync(planFile, lines.join(text.includes("\r\n") ? "\r\n" : "\n"));
+    return ticked;
+}
 /** The pauses whose `decisions counts` takes no flags, so a resume can write their row. */
 export const BARE_COUNT_QUESTIONS = ["CHALLENGE", "CHANGED_TESTS", "UNPROVEN"];
 /**
@@ -451,6 +746,52 @@ export function unwrittenPause(read, rel) {
         return false;
     return pauseProblem(read, rel) !== null || items.length === 0;
 }
+/**
+ * Whether a verify or holistic pause's finding snapshot is replaced: a later `DONE` verification
+ * of the same group (the whole build, for a holistic pause) than the pause's creation, which is its
+ * first `decision-counts` row, else its file's last write. Another group's result never replaces it.
+ */
+function supersededPause(read, rel, abs, header) {
+    const from = header.From;
+    if (from !== "verify" && from !== "holistic")
+        return false;
+    if (from === "verify" && !/^[0-9]+$/.test(header.Group ?? ""))
+        return false;
+    const counts = decisionRows(read, rel).find((r) => r.type === "decision-counts");
+    const made = counts === undefined ? fs.statSync(abs).mtimeMs : Date.parse(String(counts.at));
+    if (!Number.isFinite(made))
+        return false;
+    const step = from === "verify" ? "build-plan-verify" : "build-plan-verify-holistic";
+    return statusRowsBeside(read, rel).some((r) => r.type === "step-done" &&
+        r.workflow === "build" &&
+        r.step === step &&
+        r.status === "DONE" &&
+        (from === "holistic" || String(r.group) === header.Group) &&
+        Date.parse(String(r.at)) > made);
+}
+/**
+ * The highest decision number among the run's pause files a later verification replaced
+ * (`supersededPause`), 0 when none: a new pause takes the number after it and never overwrites it.
+ */
+export function supersededDecisionNumber(logDir, tree, workflow, run) {
+    if (!fs.existsSync(logDir))
+        return 0;
+    const name = new RegExp(`^${workflow}-decision-${run}-([0-9]+)\\.md$`);
+    let highest = 0;
+    for (const f of fs.readdirSync(logDir)) {
+        const m = name.exec(f);
+        if (m === null)
+            continue;
+        const rel = path.relative(tree, path.join(logDir, f));
+        const read = (r) => {
+            const abs = path.join(tree, r);
+            return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+        };
+        if (supersededPause(read, rel, path.join(logDir, f), decisionHeader(read(rel) ?? "")))
+            highest = Math.max(highest, Number(m[1]));
+    }
+    return highest;
+}
 /**
  * The highest-numbered `{workflow}-decision-{run}-{N}.md` in `logDir` whose header holds
  * `Status: OPEN`, or a `DECIDED` / `ASSUMED` file that none of the run's `{workflow}-decision`
@@ -482,6 +823,8 @@ export function openDecision(logDir, tree, workflow, run, finished = []) {
         const unfinished = (status === "DECIDED" || status === "ASSUMED") && !finished.includes(rel);
         if ((status !== "OPEN" && !unfinished) || unwrittenPause(read, rel))
             continue;
+        if (workflow === "build" && supersededPause(read, rel, path.join(logDir, f), header))
+            continue;
         const counted = decisionRows(read, rel).some((r) => r.type === "decision-counts");
         const questions = pauseProblem(read, rel) === null ? items.length : 0;
         const num = (key) => {
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index c0d958e40..12246cd59 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -9,8 +9,8 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { activeDoneSteps, validateCiSelection, ciSelectionIdentity, allRunsDoneSteps, appendLine, ENGINE_ROW_TYPES, fold, lastDoneStepAllRuns, lastRun, parseStatusLines, repeatStrategy, runNumber, runOrStepField, statusTimestamp, } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, parseJson, resolveActiveRun, statusLocation, worktreeFingerprint, writeInvocation, } from "../lib.js";
 import { fixTestStep, gatedCheckStep } from "./loops.js";
-import { gateRerun, openDecision } from "./open-decision.js";
-import { WORKFLOW_STEPS, isResumable, resumePoint } from "./step-table.js";
+import { gateRerun, hasOpenTakeover, openDecision, readRunPlan, sourceChangedSinceVerify, } from "./open-decision.js";
+import { WORKFLOW_STEPS, isResumable, recoveryTarget, resumePoint, } from "./step-table.js";
 // ---------------------------------------------------------------------------
 // Shared with counters / steps
 // ---------------------------------------------------------------------------
@@ -337,6 +337,58 @@ function oneOf(v, allowed, flag) {
 // ---------------------------------------------------------------------------
 // Command
 // ---------------------------------------------------------------------------
+/** The decision rows' prior verification step names, by scope. */
+const HOLISTIC_STEPS = new Set([
+    "build-plan-verify-holistic",
+    "build-holistic-gate",
+    "build-plan-gaps-remediate-holistic",
+]);
+/**
+ * Whether the verification an open or just-recorded pause relied on has no commit to compare with:
+ * the full group or whole-build verification has to run again. Null when the verification commit
+ * resolves or no pause relies on one. `target` is the verify step that runs again.
+ */
+function verificationRecovery(runs, point, open, file, root) {
+    let scope = null;
+    let group = null;
+    let pauseFile = null;
+    if (open !== null && (open.from === "verify" || open.from === "holistic")) {
+        scope = open.from === "verify" ? "group" : "build";
+        group = open.from === "verify" ? open.group : null;
+        pauseFile = open.file;
+    }
+    else if (open === null && point.after === "build-decision") {
+        const steps = lastRun(runs, "build")?.steps ?? [];
+        const decision = steps.filter((s) => s.step === "build-decision" && s.status === "DONE").at(-1);
+        if (decision?.route !== "continue")
+            return null;
+        const known = new Set(WORKFLOW_STEPS.build.map((s) => s.step));
+        const prior = steps
+            .slice(0, steps.lastIndexOf(decision))
+            .filter((s) => s.status === "DONE" && s.step !== "build-decision" && known.has(s.step))
+            .at(-1);
+        if (prior === undefined)
+            return null;
+        scope = HOLISTIC_STEPS.has(prior.step) ? "build" : "group";
+        group = scope === "group" ? (prior.group ?? point.group) : null;
+    }
+    if (scope === null || (scope === "group" && group === null))
+        return null;
+    // Only a log inside a git checkout names commits that can be compared.
+    const inside = (p) => fs.realpathSync(p);
+    if (!inside(path.dirname(file)).startsWith(inside(root) + path.sep))
+        return null;
+    if (git(root, ["rev-parse", "--git-dir"]) === null)
+        return null;
+    if (sourceChangedSinceVerify(file, root, group) !== null)
+        return null;
+    return {
+        file: pauseFile,
+        scope,
+        group,
+        target: recoveryTarget(scope, false),
+    };
+}
 export const statusCommand = {
     noun: "status",
     summary: "Read and annotate a workflow's status.jsonl.",
@@ -690,6 +742,7 @@ export const statusCommand = {
                 active: "whether the latest run is this workflow, still IN_PROGRESS",
                 challengeRound: "build: the round Step 11's challenge runs as (1 up to bkit.workflows.build.challenge.maxAttempts), from the build-challenge rows' round field; null for other workflows",
                 challengeDone: "build: true once the last allowed challenge round has merged, so Step 11 goes on to Step 12; null for other workflows",
+                verificationRecovery: "build: {file, scope: group|build, group} when the open pause, or the recorded continue the run resumes after, relied on a verification whose commit is missing or unresolvable (step and number then name the full verification, or Step 7 while a takeover task is unticked); null otherwise",
                 gateRerun: "true when the active run's open decision file (as `workflows start` prints it in openDecision) has a Gate: FAIL header, Status: OPEN, From verify, holistic or tests, and the loop question as its only undecided question: re-run that gate instead of asking again; else false",
                 rerunFrom: "verify | holistic | tests: the open decision file's From header, the check whose gate re-runs; null when gateRerun is false",
                 questions: "the number of questions in the active run's open decision file (the loop question included; 0 while its text or its missing decision-counts row fails decisions check), or null when no decision is open",
@@ -710,22 +763,43 @@ export const statusCommand = {
                 const root = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                 const challengeMax = readBkitConfig(root).asks["build.challenge"].max;
                 const runs = fs.existsSync(file) ? readRuns(file) : [];
-                const point = resumePoint(runs, workflow, challengeMax);
-                const current = point.active ? lastRun(runs, workflow) : undefined;
+                const plan = workflow === "build" ? readRunPlan(file) : null;
+                const openTakeover = plan !== null && hasOpenTakeover(plan.text, file);
+                const resumed = resumePoint(runs, workflow, challengeMax, openTakeover);
+                const current = resumed.active ? lastRun(runs, workflow) : undefined;
                 const open = current === undefined
                     ? null
                     : openDecision(path.dirname(file), root, workflow, runNumber(runs, workflow), current.steps
                         .filter((s) => s.step === `${workflow}-decision`)
                         .flatMap((s) => s.artifacts));
+                const rerun = gateRerun(open, open === null
+                    ? ""
+                    : (rel) => {
+                        const abs = path.resolve(root, rel);
+                        return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+                    }, open?.file);
+                const buildStep = (step) => WORKFLOW_STEPS.build.find((s) => s.step === step);
+                const at = (step, extra) => {
+                    const entry = buildStep(step);
+                    return { ...resumed, step, number: entry.number, title: entry.title, ...extra };
+                };
+                const recovery = workflow === "build" && resumed.active
+                    ? verificationRecovery(runs, resumed, open, file, root)
+                    : null;
+                let point = resumed;
+                if (recovery !== null)
+                    point = at(openTakeover ? "build-plan-tasks" : recovery.target, {
+                        group: recovery.group ?? resumed.group,
+                    });
+                else if (rerun.gateRerun && rerun.rerunFrom === "holistic" && openTakeover)
+                    point = at("build-plan-tasks", {});
                 const round = debugTestRound(runs, workflow);
                 ctx.emit({
                     ...point,
-                    ...gateRerun(open, open === null
-                        ? ""
-                        : (rel) => {
-                            const abs = path.resolve(root, rel);
-                            return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
-                        }, open?.file),
+                    ...rerun,
+                    verificationRecovery: recovery === null
+                        ? null
+                        : { file: recovery.file, scope: recovery.scope, group: recovery.group },
                     questions: open?.questions ?? null,
                     counted: open?.counted ?? null,
                     ...round,
diff --git a/dist/commands/workflow/step-table.js b/dist/commands/workflow/step-table.js
index a6c03d791..93c308f5f 100644
--- a/dist/commands/workflow/step-table.js
+++ b/dist/commands/workflow/step-table.js
@@ -200,6 +200,7 @@ export const DECISION_ROUTES = {
             verify: "build-plan-verify",
             holistic: "build-plan-verify-holistic",
             tests: "build-run-tests",
+            summary: "build-summary",
             // Try again: a verify loop goes on to its gaps fix (Step 9 or Step 10's), a tests loop to Step 13.
             retry: {
                 "build-plan-verify": "build-plan-gaps-remediate",
@@ -223,6 +224,40 @@ export const DECISION_ROUTES = {
         },
     },
 };
+/**
+ * The verification step that runs again when its commit is missing: the group's for a verify
+ * pause, the whole build's for a holistic one; Plan Execute first while a takeover task is unticked.
+ */
+export function recoveryTarget(scope, openTakeover) {
+    if (openTakeover)
+        return "build-plan-tasks";
+    return scope === "group" ? "build-plan-verify" : "build-plan-verify-holistic";
+}
+/** The step a decision `route` leads to, given the step before the pause and any open takeover. */
+export function resolveDecisionTarget(workflow, route, priorStep, flags = {}) {
+    const table = DECISION_ROUTES[workflow];
+    if (table === undefined || !Object.hasOwn(table.routes, route))
+        return undefined;
+    const target = table.routes[route];
+    const resolved = typeof target === "string"
+        ? target
+        : priorStep === undefined
+            ? undefined
+            : Object.hasOwn(target, priorStep)
+                ? target[priorStep]
+                : undefined;
+    if (flags.openTakeover === true &&
+        (resolved === "build-plan-verify-holistic" ||
+            (route === "continue" && resolved === "build-challenge")))
+        return "build-plan-tasks";
+    return resolved;
+}
+/** The challenge state after a pause routed `route` from `from`: a challenge `fix` starts the next round. */
+export function nextChallengeState(state, max, from, route) {
+    if (from !== "challenge" || route !== "fix")
+        return state;
+    return { round: Math.min(state.round + 1, max), done: state.round >= max };
+}
 export const isResumable = (w) => w in WORKFLOW_STEPS;
 /** A completed numbered position, with build groups expanded in plan order. */
 export function runProgress(input) {
@@ -281,7 +316,7 @@ function challengeRound(steps, max) {
     return done.length === 0 ? 1 : Math.min(Math.max(...done) + 1, max);
 }
 /** Where `workflow`'s active run resumes; Step 1 when no run is active or no known step is DONE. */
-export function resumePoint(runs, workflow, challengeMax = CONFIG_DEFAULTS.asks["build.challenge"].max) {
+export function resumePoint(runs, workflow, challengeMax = CONFIG_DEFAULTS.asks["build.challenge"].max, openTakeover = false) {
     const table = WORKFLOW_STEPS[workflow];
     const retired = RETIRED_STEPS[workflow] ?? {};
     const decision = DECISION_ROUTES[workflow];
@@ -302,14 +337,13 @@ export function resumePoint(runs, workflow, challengeMax = CONFIG_DEFAULTS.asks[
     const routeOf = (s) => {
         if (decision === undefined || s.step !== decision.step)
             return undefined;
-        const route = decision.routes[String(s.route)];
-        if (typeof route !== "object")
-            return route;
         const prior = steps
             .slice(0, steps.lastIndexOf(s))
             .filter((r) => r.status === "DONE" && r.step !== decision.step && byStep.has(r.step))
             .at(-1);
-        return prior === undefined ? undefined : route[prior.step];
+        return resolveDecisionTarget(workflow, String(s.route), prior?.step, {
+            openTakeover,
+        });
     };
     const done = steps.filter((s) => s.status === "DONE" && (byStep.has(s.step) || s.step in retired || routeOf(s) !== undefined));
     const last = done.filter((s) => byStep.get(s.step)?.setup !== true).at(-1) ?? done.at(-1);
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index ec57da7c4..2871b7461 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -23,7 +23,7 @@ import { CommandError, EXIT, git, isSharedBranch, parseJson, repoRoot, runGit, }
 import { activeRunStart, savedPointLimit } from "./counters.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
-import { skipProblem } from "./open-decision.js";
+import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
 import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
@@ -1107,17 +1107,20 @@ const list = (v) => v ?? [];
  * A build decision row may say `route=continue` only when `bkit decisions skip` would pass
  * its decision file (the step's first artifact): the same `skipProblem` rule, read here.
  */
-function continueCheck(cwd, decisionFile) {
+function continueCheck(cwd, decisionFile, statusFile) {
     const check = "route=continue";
     if (decisionFile === undefined)
         return { check, ok: false, detail: "no decision file: pass it as the first --artifact" };
     const read = readTextFile(path.resolve(cwd, decisionFile));
     if (!read.ok)
         return { check, ok: false, detail: `${decisionFile} is missing or unreadable` };
+    const header = decisionHeader(read.text);
+    const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+    const sourceChanged = sourceChangedSinceVerify(statusFile, cwd, header.From === "holistic" ? null : group);
     const problem = skipProblem((rel) => {
         const text = readTextFile(path.resolve(cwd, rel));
         return text.ok ? text.text : null;
-    }, decisionFile);
+    }, decisionFile, { sourceChanged });
     return problem === null
         ? { check, ok: true, detail: `${decisionFile} passes decisions skip` }
         : { check, ok: false, detail: `${decisionFile}: ${problem}` };
@@ -1463,7 +1466,7 @@ async function finish(ctx) {
     if (missing.length)
         pre.push({ check: "status row", ok: false, detail: `row would miss ${missing.join(", ")}` });
     if (workflow === "build" && step === "build-decision" && extras.route === "continue")
-        pre.push(continueCheck(ctx.cwd, artifacts[0]));
+        pre.push(continueCheck(ctx.cwd, artifacts[0], file));
     if (pre.some((c) => !c.ok)) {
         for (const c of pre.filter((x) => !x.ok))
             ctx.log(`${c.check}: ${c.detail}`);
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 89b912b70..962b0df2a 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -4,7 +4,7 @@
 // disk and passes `read` for the log files.
 import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
-import { decisionFileHeader, decisionItems, gateRerun, pauseStatus, unwrittenPause, } from "./open-decision.js";
+import { decisionFileHeader, decisionItems, gateRerunAtCounts, settledPause, unwrittenPause, } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { parseJson } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
@@ -326,14 +326,12 @@ function gateRerunPause(rows, groups, index, sub, rule, read) {
         const counted = events.filter((r) => r.type === "decision-counts").at(-1);
         if (counted === undefined || events.indexOf(counted) >= events.indexOf(answer))
             continue;
-        // Use the pause as counts saw it. Answers recorded since then can settle other items.
-        const status = events
-            .slice(0, events.indexOf(counted) + 1)
-            .map((r) => JSON.stringify(r))
-            .join("\n");
-        const atCounts = (rel) => (rel === file ? text : status);
-        const header = decisionFileHeader(atCounts, file);
-        const rerun = gateRerun({ gate: header.Gate ?? null, status: pauseStatus(atCounts, file), from: header.From ?? "" }, atCounts, file);
+        // Use the pause as counts saw it: answers recorded since then can settle other items.
+        const statusRel = `${file.slice(0, file.lastIndexOf("/") + 1)}status.jsonl`;
+        const status = events.map((r) => JSON.stringify(r)).join("\n");
+        const scoped = (rel) => (rel === file ? text : rel === statusRel ? status : null);
+        const header = decisionFileHeader(scoped, file);
+        const rerun = gateRerunAtCounts(scoped, file);
         if (rerun.rerunFrom === rule.from &&
             header.Group === (sub === undefined ? undefined : String(sub)) &&
             header[rule.grouped ? "Verify attempt" : "Holistic attempt"] === String(attempt) &&
@@ -502,24 +500,12 @@ export function buildSummary(input) {
                 const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
                 if (rule.grouped && group === undefined)
                     continue;
-                const items = decisionItems(read, rel, "build");
-                const gaps = items.filter((i) => i.title !== rule.loop);
-                const loop = items.filter((i) => i.title === rule.loop);
-                if (gaps.length === 0)
-                    continue;
-                const loopAnswered = (d) => rule.loopDecide ? /^Decide\b/.test(d ?? "") : d !== null;
-                if (!loop.every((i) => loopAnswered(i.decision)))
+                if (!settledPause(read, rel))
                     continue;
+                const gaps = decisionItems(read, rel, "build").filter((i) => i.title !== rule.loop);
                 const fixes = rule.fixNow ? gaps.filter((i) => /^Fix now\b/.test(i.decision ?? "")) : [];
-                if (!gaps.every((i) => fixes.includes(i) || /^Accept\b/.test(i.decision ?? "")))
-                    continue;
                 let how = "every item accepted";
-                if (fixes.length === 0) {
-                    const source = header["Source changed"];
-                    if (source !== undefined && source !== "false")
-                        continue;
-                }
-                else {
+                if (fixes.length > 0) {
                     const fixTasks = fixes.map((i) => tasks.find((t) => t.task === i.fixTask));
                     if (fixTasks.some((t) => t === undefined || !taskVerified(input, t, index)))
                         continue;
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index 590635cfe..c1b3a63ec 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -16,12 +16,12 @@ import * as path from "node:path";
 import { parseJson } from "../../shared/json.js";
 import { CommandError, EXIT, git, runGit } from "../lib.js";
 import { EXIT_DIFF_FAILED, fetchRemoteRef } from "./branches.js";
-import { decisionFileHeader, decisionItems } from "./open-decision.js";
+import { acceptedTaskNumbers, decisionProblem, decisionFileHeader, pendingTakeoverGroup, pendingTakeoverGroups, } from "./open-decision.js";
 const DIFF_BASE = "origin/dev";
 import { codeSpan, derivedTestMatrix, NO_MARKERS_REASON, parsePlanBlocks, TAKEOVER_GROUP_TITLE, testTier, } from "./plan-blocks.js";
 import { positiveInt, readStatusRows, str } from "./status.js";
 import { writeStepRow } from "./steps.js";
-import { checkPlanText, doneTasks, readTestFirst, redEntries, redKey, planCaps, sameTestName, TAKEOVER_STEP, } from "./tests.js";
+import { checkPlanText, doneTasks, redEntries, redKey, planCaps, sameTestName, TAKEOVER_STEP, } from "./tests.js";
 /** A task's heading line: the box and the number the tick addresses. */
 const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
 /** A `tests green` report's gap line: `- Task {N} \`{kind}\` — …`. */
@@ -120,29 +120,6 @@ export function gapsShortfall(text) {
         ? `the header says Gaps: ${want} but the Gaps section holds ${read} gap line${read === 1 ? "" : "s"}`
         : null;
 }
-/**
- * The first header fact that stops `--decision` from ticking, or null: `From` is `verify` or
- * `holistic`, no `Gate: FAIL` header, and a verify file's `Group` is `group`. Headers count
- * only in the header block, merged with the `decision-counts` row (`decisionFileHeader`).
- */
-function decisionProblem(header, group) {
-    const from = header.From;
-    if (from === undefined)
-        return "no From header";
-    if (from !== "verify" && from !== "holistic")
-        return `From is "${from}", not verify or holistic`;
-    if (/^FAIL\b/.test(header.Gate ?? ""))
-        return "Gate: FAIL header: the gate is red";
-    if (from === "holistic")
-        return null;
-    if (header.Group === undefined)
-        return "no Group header";
-    if (group === undefined)
-        return "missing required flag --group for a From: verify file";
-    if (header.Group !== String(group))
-        return `Group is "${header.Group}", not group ${group}`;
-    return null;
-}
 /** `task`'s heading line inside its block: its box and number, or null when the block holds none. */
 function headBox(lines, task) {
     for (let i = task.line - 1; i < task.end; i++) {
@@ -197,34 +174,6 @@ function takeoverRows(statusPath) {
         name: r.name,
     }));
 }
-/**
- * All takeover groups whose tests half has not run: the plan's tasks a `build-takeover`
- * row names, in ascending group order, holding at least one planned test with no
- * `tests red` entry.
- */
-function pendingTakeoverGroups(text, statusPath) {
-    const named = new Set(takeoverRows(statusPath).map((r) => r.task));
-    const tasks = parsePlanBlocks(text).tasks.filter((t) => !t.done && named.has(t.task));
-    const openTasks = new Set(tasks.map((t) => t.task));
-    const groups = [...new Set(tasks.map((t) => t.group))].sort((a, b) => a - b);
-    const reds = redEntries(statusPath, "build");
-    const out = [];
-    for (const group of groups) {
-        const open = readTestFirst(text, group).some((s) => openTasks.has(s.task) &&
-            s.kind === "test" &&
-            s.tests.some((t) => !reds.has(redKey(s.task, t.test, t.name))));
-        if (open)
-            out.push({ group, tasks: tasks.filter((t) => t.group === group).map((t) => t.task) });
-    }
-    return out;
-}
-/**
- * The earliest takeover group whose tests half has not run, or null when every takeover
- * group's tests are recorded.
- */
-function pendingTakeovers(text, statusPath) {
-    return pendingTakeoverGroups(text, statusPath)[0] ?? null;
-}
 /** A plan line's text: one line, no backticks or pipes, so it never breaks a field or a table cell. */
 const planWords = (s) => s.replace(/\s+/g, " ").replace(/[`|]/g, "'").trim();
 /** Task-heading pattern written for engine-allocated pure takeover tasks. */
@@ -586,12 +535,7 @@ export const tasksCommand = {
                     const problem = decisionProblem(decisionFileHeader(readDecision, decisionFile), group);
                     if (problem !== null)
                         throw new CommandError(EXIT.USAGE, `--decision ${decisionArg}: ${problem}, so nothing is ticked`);
-                    // A title names its task only at its start (`Task {N}`): a gap that mentions a task elsewhere ticks nothing.
-                    const accepted = decisionItems(readDecision, decisionFile)
-                        .filter((it) => it.decision !== null && /^Accept\b/.test(it.decision))
-                        .map((it) => /^task\s+(\d+)\b/i.exec(it.title.trim()))
-                        .filter((m) => m !== null)
-                        .map((m) => Number(m[1]));
+                    const accepted = acceptedTaskNumbers(readDecision, decisionFile);
                     named = [
                         ...(named ?? []),
                         ...accepted.filter((n) => candidates.some((t) => t.task === n)),
@@ -722,7 +666,7 @@ export const tasksCommand = {
                 if (ctx.flags.pending !== true)
                     throw new CommandError(EXIT.USAGE, "tasks takeover only reads, with --pending: steps finish adds the takeover tasks");
                 const plan = readPlan(ctx.cwd, planArg);
-                const pending = pendingTakeovers(plan.text, path.resolve(ctx.cwd, statusArg));
+                const pending = pendingTakeoverGroup(plan.text, path.resolve(ctx.cwd, statusArg));
                 if (pending !== null)
                     ctx.log(`takeover group ${pending.group} has tests to record: TASK ${pending.tasks.join(", ")}`);
                 ctx.emit({ plan: planArg, pending });
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index bf292234e..5a904df64 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -472,14 +472,7 @@ export function redEntries(file, workflow, group) {
         }
     return out;
 }
-/**
- * The plan beside a run's status file: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` →
- * `docs/plans/{YYYYMM}/{FID}-plan.md`.
- */
-export function runPlanPath(statusFile) {
-    const logs = path.dirname(statusFile);
-    return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
-}
+export { runPlanPath } from "./open-decision.js";
 /**
  * The lock's baseline per planned test, from the status rows in order: every `build-tests-red`
  * entry (a proven red is never replaced by an unproven result for the same lines); the latest
diff --git a/docs/capabilities.md b/docs/capabilities.md
index ef9dfc461..c7a7478f5 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2206 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2230 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -134,8 +134,8 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|545| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|458| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
@@ -279,7 +279,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>4 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>92 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>30 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>28 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>30 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>58 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
@@ -287,8 +287,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_junit["junit<br/>33 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>137 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_loops["loops<br/>7 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>41 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>61 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>57 symbols · 1 files"]
@@ -297,14 +297,14 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>34 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>88 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>20 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_status["status<br/>40 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_status["status<br/>42 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>7 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_step_table["step-table<br/>15 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_step_table["step-table<br/>17 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_steps["steps<br/>98 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tasks["tasks<br/>25 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>153 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tasks["tasks<br/>23 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>152 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>37 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>13 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
@@ -359,30 +359,29 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_ci_ci -->|39| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|36| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_decisions -->|35| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|34| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|32| n_bkit_core_engine_ledgers_telemetry
-  n_bkit_core_engine_commands_workflow_status -->|32| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests_base -->|32| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_branches -->|28| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|28| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_status -->|27| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_counters -->|24| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tests -->|23| n_bkit_core_engine_commands_workflow_junit
-  n_bkit_core_engine_commands_workflow_decisions -->|23| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_summary_findings -->|23| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_checks_after_tools -->|22| n_bkit_core_engine_install_project_docs
-  n_bkit_core_engine_commands_workflow_steps -->|22| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_commands_workflow_tests -->|21| n_bkit_core_engine_commands_lib
@@ -390,11 +389,12 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
+  n_bkit_core_engine_commands_workflow_steps -->|20| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_checks_before_index -->|19| n_bkit_core_engine_checks_before_repo
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_steps -->|19| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_tasks -->|19| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
   n_bkit_core_engine_commands_lib -->|18| n_bkit_core_engine_ledgers_journal
@@ -406,12 +406,13 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_context -->|17| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tasks -->|17| n_bkit_core_engine_commands_workflow_tests
+  n_bkit_core_engine_commands_workflow_decisions -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_base -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_ci_ci -->|16| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_roadmap -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
+  n_bkit_core_engine_commands_workflow_summary -->|16| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
@@ -432,17 +433,16 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_tests
-  n_bkit_core_engine_commands_workflow_summary -->|14| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_checks_after_index -->|13| n_bkit_core_engine_checks_after_tools
   n_bkit_core_engine_checks_before_index -->|13| n_bkit_core_engine_checks_before_files
   n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|13| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_commands_workflow_tasks -->|13| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
@@ -450,6 +450,7 @@ flowchart LR
   n_bkit_core_engine_render_hosts -->|13| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_install_upgrade -->|12| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_decisions -->|12| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|12| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
@@ -460,10 +461,10 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|11| n_bkit_core_engine_install_template_copies
   n_bkit_core_engine_checks_tips_detect -->|11| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_install_write
-  n_bkit_core_engine_commands_workflow_decisions -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_open_decision -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runs -->|11| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
@@ -495,9 +496,9 @@ flowchart LR
   n_bkit_core_engine_commands_install_uninstall -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
-  n_bkit_core_engine_commands_workflow_open_decision -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
+  n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_install_modules_antigravity -->|9| n_bkit_core_engine_shared_package_roots
@@ -512,6 +513,7 @@ flowchart LR
   n_bkit_core_engine_checks_tips_detect -->|8| n_bkit_core_engine_shared_package_json
   n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
+  n_bkit_core_engine_commands_workflow_status -->|8| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|8| n_bkit_core_engine_commands_workflow_worktrees
@@ -578,13 +580,18 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_context -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|6| n_bkit_core_engine_shared_settings
+  n_bkit_core_engine_commands_workflow_counters -->|6| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_decisions -->|6| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_decisions -->|6| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_disk -->|6| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_workflow_guard -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_commands_workflow_audit_report
+  n_bkit_core_engine_commands_workflow_open_decision -->|6| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_summary -->|6| n_bkit_core_engine_commands_workflow_summary_findings
+  n_bkit_core_engine_commands_workflow_tasks -->|6| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tests_base -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_commands_workflow_tests_jump
@@ -599,6 +606,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_opencode -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_tools_instructions_sources -->|6| n_bkit_core_engine_install_shell_permissions
   n_bkit_core_engine_checks_tips_catalogue -->|6| n_bkit_core_engine_checks_before_env
+  n_bkit_core_engine_commands_workflow_decisions -->|6| n_bkit_core_engine_commands_workflow_step_table
   style gncustom_health_checks fill:#8250df0a,stroke:#8250df,stroke-width:2px
   style gncustom_install_engine fill:#0a7b830a,stroke:#0a7b83,stroke-width:2px
   style gncustom_telemetry fill:#0969da0a,stroke:#0969da,stroke-width:2px
@@ -885,8 +893,8 @@ flowchart LR
   linkStyle 167 stroke:#59636eb3,stroke-width:3px
   linkStyle 168 stroke:#59636eb3,stroke-width:3px
   linkStyle 169 stroke:#59636eb3,stroke-width:3px
-  linkStyle 170 stroke:#59636e80,stroke-width:2px
-  linkStyle 171 stroke:#59636e80,stroke-width:2px
+  linkStyle 170 stroke:#59636eb3,stroke-width:3px
+  linkStyle 171 stroke:#59636eb3,stroke-width:3px
   linkStyle 172 stroke:#59636e80,stroke-width:2px
   linkStyle 173 stroke:#59636e80,stroke-width:2px
   linkStyle 174 stroke:#59636e80,stroke-width:2px
@@ -965,6 +973,14 @@ flowchart LR
   linkStyle 247 stroke:#59636e80,stroke-width:2px
   linkStyle 248 stroke:#59636e80,stroke-width:2px
   linkStyle 249 stroke:#59636e80,stroke-width:2px
+  linkStyle 250 stroke:#59636e80,stroke-width:2px
+  linkStyle 251 stroke:#59636e80,stroke-width:2px
+  linkStyle 252 stroke:#59636e80,stroke-width:2px
+  linkStyle 253 stroke:#59636e80,stroke-width:2px
+  linkStyle 254 stroke:#59636e80,stroke-width:2px
+  linkStyle 255 stroke:#59636e80,stroke-width:2px
+  linkStyle 256 stroke:#59636e80,stroke-width:2px
+  linkStyle 257 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/testing.md b/docs/testing.md
index 6526a9979..5f5534d55 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -753,7 +753,7 @@ CI evidence, reproduction and local verification have separate purposes:
 3. A DONE remediation or soak result for the active generation enables declared local gates. Known failed tiers guide their order, while `[live=off]` retains its live opt-out. The existing live-skipped warning and CONCERNS behavior still apply.
 4. After the final push, the configured gate and the selected workflow must both pass at the exact pushed head. Original failure and verifying run links remain distinct. Local success alone does not resolve a CI-only failure.
 
-`.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` runs real built CLI commands taken from the Debug workflow against fresh temporary consumers. It exercises selection, durable metadata and resume, exact-attempt context scripts, explicit local and reproduction overrides, generation-specific fixes, conditional local-gate execution, the CI round's failed-job count (the capstone left out) followed by an `unknown` Loop Question trend after an uncounted local round, and green or red pushed-head verification. The fixture replaces remote CI reads and agent-produced reports; it uses the actual selection, context validation, status fold and gate evaluation.
+`.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` runs real built CLI commands taken from the Debug workflow against fresh temporary consumers. It exercises selection, durable metadata and resume, exact-attempt context scripts, explicit local and reproduction overrides, generation-specific fixes, conditional local-gate execution, the CI round's failed-job count (the capstone left out) followed by an `unknown` Loop Question (the workflow's `decisions counts --loop=` line, which reports `askNow` false and an unknown trend after an uncounted local round), and green or red pushed-head verification. The fixture replaces remote CI reads and agent-produced reports; it uses the actual selection, context validation, status fold and gate evaluation.
 
 Run the focused integration file with `pnpm bkit:test:file .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`, then the complete `pnpm bkit:gate:static-unit-integration` and `pnpm bkit check`. Release dogfood also installs the built package into a scratch consumer under `tmp/` and inspects its metadata, artifacts and host files. Historical run replay is reported separately as available or unavailable; missing history or expired logs are never a passing smoke result.
 
@@ -798,8 +798,9 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 | --- | --- | --- |
 | `commands/workflow/counters.test.ts` | Unit | Row counting at the three positions (`current` refuses 0); fold dedup (retries survive / replays collapse); active-run scoping; group isolation; `--all-runs`; run numbering incl. resume + interleave; fail-closed value / max; `loopProgress` trend over rounds of the same scope and gate state (a round whose gate did not run reads `?`), `unknown` trend with `recommend` null, `trendLine` (a scope with a line break quoted on one line), the holistic gate's failing tests added to each holistic round (a clean verify with a red gate stays a round), `nextStrategy` equal to `status route`'s; `--point` (limit and `ask` from `package.json`, `ask` false when headless); `--of` + `--rows` summed |
 | `commands/workflow/status.test.ts` | Unit | `debugMode`/`pushMode` meta (run-level over step); last verdict / failures; all-runs strategy; `nextStrategy` and `repeatTests` from failing tests that repeat across distinct earlier attempts of every run (per group gate, a row without `failedTests` counting as none; a gate row from an older attempt or run than the round the fix follows gives `STANDARD`); `--require` failures |
-| `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `by` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed; the `## Decisions Taken Without You` section from `decision-answer` rows with a `point` (one line per choice, `None` when empty, ship rollup of the feature's earlier design, build and debug rows, a status file with no such rows still summarises) |
-| `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | Unit (markdown-invariant) | No prose `Init` / `Increment`, no bare `*_ATTEMPT` comparison outside fenced blocks; counters derived in the block that routes on them, or by the routing / writing command itself (`steps finish --attempt=next` / `--attempt-of`, `counters route --of`); each derived counter maps to the right step; counted steps commit in-block or are exempted |
+| `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `by` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed; the `## Decisions Taken Without You` section from `decision-answer` rows with a `point` (one line per choice, `None` when empty, ship rollup of the feature's earlier design, build and debug rows, a status file with no such rows still summarises) `buildSummary` takes its pause verdict from `settledPause`, so an all-Accept pause missing `Source changed`, carrying `Gate: FAIL` or holding rejected items is refused, and `gateRerunPause` reuses `gateRerunAtCounts`. |
+| `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | Unit (markdown-invariant) | No prose `Init` / `Increment`, no bare `*_ATTEMPT` comparison outside fenced blocks; counters derived in the block that routes on them, or by the routing / writing command itself (`steps finish --attempt=next` / `--attempt-of`, `counters route --of`); each derived counter maps to the right step; counted steps commit in-block or are exempted The holistic grant is asserted on `decisions route` (`grantLoopAllowance`), not on a `counters grant` line in `bkit-build.md`. |
+| `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Unit (markdown-invariant) | Every owner question lists lettered options with effects, a Recommended line and a Default line; Debug's Loop Question is checked on the lines `bkit decisions counts --loop=fix\|soak` prints. |
 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | Unit (markdown-invariant) | Every `ASK_POINTS` entry is classified, and each ask point's routing line in its workflow writes the choice record (`decisions apply --by=headless --point=`, `decisions record`) before it narrates; a new ask point without a record fails. |
 
 ### Deterministic bookkeeping test coverage
@@ -894,11 +895,11 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 <!-- prettier-ignore -->
 | File | Tier | Scope |
 | --- | --- | --- |
-| `.bkit/core/engine/commands/workflow/step-table.test.ts` | Unit | Exact progress strings across all five workflow tables, build groups and sparse markers, changing group totals, loop backtracking, retry suffixes, ten-cell width and final-only 100%; `status resume` after a `route=continue` decision row (Build Challenge after a holistic round, Plan Execute after a group verify); a holistic verify row of any verdict with no gate row after it, and a `build-holistic-gate` row, resuming at Plan Verify Holistic, a done holistic fix row resuming at Plan Execute (no group), with `retry` to the holistic fix round and `continue` to Build Challenge. |
+| `.bkit/core/engine/commands/workflow/step-table.test.ts` | Unit | Exact progress strings across all five workflow tables, build groups and sparse markers, changing group totals, loop backtracking, retry suffixes, ten-cell width and final-only 100%; `status resume` after a `route=continue` decision row (Build Challenge after a holistic round, Plan Execute after a group verify); a holistic verify row of any verdict with no gate row after it, and a `build-holistic-gate` row, resuming at Plan Verify Holistic, a done holistic fix row resuming at Plan Execute (no group), with `retry` to the holistic fix round and `continue` to Build Challenge. `DECISION_ROUTES` and `resolveDecisionTarget` send `holistic`, `holistic continue` and `holistic resume` to Plan Execute while a takeover task is unticked. |
 | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | Integration | Fresh plan reads, saved-run isolation and frozen allowances, cross-run soak attempts/grants, specialized completion producers, numeric gates preserving validation and command journaling, invalid inputs and refused commits without false completion. |
 | `.bkit/core/engine/render/hosts.test.ts` | Unit | Progress narration and explicit gate numbers survive Claude, Codex, Antigravity, Cursor and OpenCode rendering; sole completion output remains observable. |
 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | Integration | Real consumer gate wrapping, wait budgets and exit mapping, lock lifetime, CI and light-run bypass, inherited workers and nested wrappers; a file blocking the queue folder (exit 4 naming it); `bkit tests jump` moving a real waiting run to the front, and refusing a name no waiting run carries or two waiting runs share; a real lock wait through `bkit tests run` exiting 81 with the holder read from the status file. |
-| `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | Integration | The planned-test lock through the real `bkit` CLI in a temporary git repository: all recorded code-step edits are refused, open and done owners receive takeovers together, and refusals name the recorded red. |
+| `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | Integration | The planned-test lock through the real `bkit` CLI in a temporary git repository: all recorded code-step edits are refused, open and done owners receive takeovers together, and refusals name the recorded red. Recovery runs through the real CLI: a missing verification commit repeats the applicable verification and routes from its fresh result, not from a saved false answer. |
 | `.bkit/core/engine/commands/workflow/tests-jump.test.ts` | Unit | `bkit tests jump` through the template's copy of the script: it reads the queue and jumps, no match and several matches report in the `EXIT.NO` style (several ask for `--checkout`), and a marker the script cannot write exits 3 with the script's reason. |
 | `.bkit/core/engine/audits/repo/vitest-child-deadline.test.ts` | Unit | Remaining-time `timeout` given to `spawnSync`, `execSync` and `execFileSync` when the caller passes none; an explicit `timeout` is kept. |
 | `.bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts` | Integration | A test that waits on a never-exiting child fails inside its Vitest limit in a real worker. |
@@ -960,9 +961,9 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/commands/workflow/context.test.ts` | Unit | Untrusted-content fence: identical at every workflow write site, no second fence from shipped fetch blocks, `Context:` names untrusted `Read:` paths. |
 | `.bkit/core/engine/commands/conventions.test.ts` | Unit | `bkit <noun> <verb>` conventions over `commands/registry.ts`: kebab nouns / verbs / flags, camelCase output keys, own exit codes in 3-79, every exit code a source can return (its `EXIT_*` constants and exit-code maps) listed in some verb's `--help` table, every exported command present in `COMMANDS`, every source in `commands/{workflow,ci,setup}/` tested and writing only via `ctx.log` / `ctx.emit`, every `shared/*.ts` tested; checker negative controls (including a help check that fails). |
 | `commands/lib.test.ts` | Unit (boundary: real temp git repo + linked worktree) | Flag parsing and usage errors (a literal `{UPPER}` placeholder in any flag or positional value refused, exit 2), the `invocation-context/` folder is `0700` whether created or found, dispatch and classic-verb collision (`bkit status`), help rendering, exit-code mapping, UTC month, skip-CI tokens, repo root from a worktree, `status.jsonl` location per workflow kind, the active run a call is journaled under (`--fid` never matches another feature's run, and finds its own run from an earlier month); the tests-lock status file (`readLockStatus`, `classifyLockOutcome`): a give-up or refusal is read from the file and the exit code alone, a reworded script sentence changes nothing, and an absent, empty or other-lock file reads as a gate result. |
-| `commands/workflow/status.test.ts` | Unit | `bkit status path / route / meta / resume` (debug's resume prints Step 3's test round as `counters derive` and `status route` read it, exit 4 past Step 3 with none): location per workflow kind, active-run verdict / failures, the step's last `parentSha` and `source` per group, all-runs strategy, `nextStrategy` / `repeatTests` from repeated failing tests on the fix step's test step, run-level mode over step mode, `--require` failures, `route --expect=field=value` (exit 4 when it differs or is missing), meta append + validation; the fold skips a row it does not model, a line that is not JSON exits 3; `route --workflow=build` publish: the `publish=true\|false` token over `publish.local`, `local` read on LOCAL, `false` coerced to `true` on any other runtime, an unknown token value falling through to config, and `publishSource` (`token` / `local` / `remote` / `coerced`); `route --step` prints no `cleanBase` field; The engine-only row types `decision-counts` and `decision-answer` are refused by `status row`; `status resume` `gateRerun` true (with `rerunFrom` the `From` header, `holistic` included) only for the active run's `OPEN` `Gate: FAIL` pause whose loop question is its only undecided question (the pause may be laid out in two files), false when another question is undecided, the pause is closed or no run is active; a verify, holistic, tests or fix-step pause written before `decisions counts` ran resumes exactly as a run with no file does (Step 8, 10 or 12, or Step 8 after `build-plan-gaps-remediate` and Step 7 after `build-plan-gaps-remediate-holistic`), with `counters derive --step=build-decision --position=next` still on the same decision number. |
+| `commands/workflow/status.test.ts` | Unit | `bkit status path / route / meta / resume` (debug's resume prints Step 3's test round as `counters derive` and `status route` read it, exit 4 past Step 3 with none): location per workflow kind, active-run verdict / failures, the step's last `parentSha` and `source` per group, all-runs strategy, `nextStrategy` / `repeatTests` from repeated failing tests on the fix step's test step, run-level mode over step mode, `--require` failures, `route --expect=field=value` (exit 4 when it differs or is missing), meta append + validation; the fold skips a row it does not model, a line that is not JSON exits 3; `route --workflow=build` publish: the `publish=true\|false` token over `publish.local`, `local` read on LOCAL, `false` coerced to `true` on any other runtime, an unknown token value falling through to config, and `publishSource` (`token` / `local` / `remote` / `coerced`); `route --step` prints no `cleanBase` field; The engine-only row types `decision-counts` and `decision-answer` are refused by `status row`; `status resume` `gateRerun` true (with `rerunFrom` the `From` header, `holistic` included) only for the active run's `OPEN` `Gate: FAIL` pause whose loop question is its only undecided question (the pause may be laid out in two files), false when another question is undecided, the pause is closed or no run is active; a verify, holistic, tests or fix-step pause written before `decisions counts` ran resumes exactly as a run with no file does (Step 8, 10 or 12, or Step 8 after `build-plan-gaps-remediate` and Step 7 after `build-plan-gaps-remediate-holistic`), with `counters derive --step=build-decision --position=next` still on the same decision number. `status resume` routes a red-holistic gate rerun and a recorded `continue` / `holistic` decision to Step 7 while a takeover task is unticked, restarts full verification when its commit is missing (`verificationRecovery`), and ignores a saved `Source changed: false`. |
 | `commands/workflow/counters.test.ts` | Unit | `bkit counters derive / run / route / max`: the three positions, `current` refusing 0, active-run scoping, group isolation (empty `--group` rejected), `--all-runs`, de-dupe, metacharacter step names, run numbering incl. resume + interleave (a resumed build after an interleaved debug run keeps its run and budget), fail-closed value / max (max 0: value 0 continues, value 1 routes to `exceeded`), `--point` (limit and `ask`, `max --point`), `route --of=<step>:<pos>` deriving the value (group scoped, `current` with no own row → exit 4), `route --of=<step>,<step>:count` summing several steps (off `:count`, repeated or empty entry → exit 2), `--of` plus `--rows` summed; holistic fix rounds counted within the run with no reset after a clean check (`build.holistic`, falling back to the current `package.json` setting when the run's frozen limits lack it); `--since-clean` refused on `route` and `grant` as an unknown flag (exit 2). |
-| `commands/workflow/steps.test.ts` | Unit (boundary: real temp git repo + failing pre-commit hook) | `bkit steps done / verdict / gate`: `parentSha` captured before the commit, `--attempt=next`, `--attempt=0` written, `--commit=none`, extra fields, artifact / verdict / failures / strategy validation, a complexity `verdict` from the agent's own set, a PR URL in `artifacts`, `timeout_s` kept, commit failure exit (8: row rolled back and the index restored byte-for-byte — a pre-staged status.jsonl, a partly staged file, a caller-staged path a bracketed new path glob-matches, a status.jsonl the hook removed; 82: another writer's row appended during the commit stays), header parse + PENDING / missing / invalid exits, allowed values from the prompt's `Verdict:` line, gate pass + each failing check, gate failing a row missing its `attempt` / `strategy` / `scope` (a `build-holistic-gate` row without `scope` refused), `ROW_FIELDS` held to every workflow `steps done` / `steps finish` call (an `--agent` whose prompt declares `Strategy` counts). `bkit steps finish`: header read, each declared count rule checked against the report body (a wrong count or missing verdict is refused and handed back to its writer), attempt derived and `<attempt>` filled, row + commit + comment; PENDING (5) / missing declared field (6) re-ask with nothing written; a row missing a gate field refused before writing; worst verdict + summed failures across agents, a `true \| false` field true when any agent sets it; header `Strategy` on the row; `--count-field`; `<done>` + fallback; `--docs-only` (9). `bkit steps stub` (`--strip-header`, missing source 4). Gate `--placeholder` without a status file, `--fid` shape, `--attempt-of`, `--ref` reading the file as committed on a ref (3 when the ref lacks it). `steps finish` locks a recorded red test only while a `TEST FIRST` line in the run's plan (beside its status file, `runPlanPath`) still names it; a name the plan dropped locks nothing. `steps finish --step=build-decision --field=route=continue` refuses (exit 1, no row) a decision file `decisions skip` would refuse. A build code step's `steps finish` runs the repo's `bkit:generate` before the commit: declared (a stale-output hook lets the commit through), undeclared and empty (nothing runs, the hook still exits 8), not a code step, failing (the step still lands with a friction row and `generate: failed`, whatever its verdict), a generated `bkit.workflows` key (exit 13 outside bkit's own repo; in it an added key rides the commit and the row, an edited or removed one and the step's own edit exit 13; a working key the agent's own `bkit:generate` run or a refused finish left rides when `bkit:generate` reproduces it from HEAD's values, else exit 13 with `package.json` as the step wrote it, also after a failed generate; outside it `package.json` is never rewritten), a failed generate's friction row is its own row, not folded into the step's exit-11 row, an unrelated hook refusal (still 8), `--commit=none` (nothing runs). |
+| `commands/workflow/steps.test.ts` | Unit (boundary: real temp git repo + failing pre-commit hook) | `bkit steps done / verdict / gate`: `parentSha` captured before the commit, `--attempt=next`, `--attempt=0` written, `--commit=none`, extra fields, artifact / verdict / failures / strategy validation, a complexity `verdict` from the agent's own set, a PR URL in `artifacts`, `timeout_s` kept, commit failure exit (8: row rolled back and the index restored byte-for-byte — a pre-staged status.jsonl, a partly staged file, a caller-staged path a bracketed new path glob-matches, a status.jsonl the hook removed; 82: another writer's row appended during the commit stays), header parse + PENDING / missing / invalid exits, allowed values from the prompt's `Verdict:` line, gate pass + each failing check, gate failing a row missing its `attempt` / `strategy` / `scope` (a `build-holistic-gate` row without `scope` refused), `ROW_FIELDS` held to every workflow `steps done` / `steps finish` call (an `--agent` whose prompt declares `Strategy` counts). `bkit steps finish`: header read, each declared count rule checked against the report body (a wrong count or missing verdict is refused and handed back to its writer), attempt derived and `<attempt>` filled, row + commit + comment; PENDING (5) / missing declared field (6) re-ask with nothing written; a row missing a gate field refused before writing; worst verdict + summed failures across agents, a `true \| false` field true when any agent sets it; header `Strategy` on the row; `--count-field`; `<done>` + fallback; `--docs-only` (9). `bkit steps stub` (`--strip-header`, missing source 4). Gate `--placeholder` without a status file, `--fid` shape, `--attempt-of`, `--ref` reading the file as committed on a ref (3 when the ref lacks it). `steps finish` locks a recorded red test only while a `TEST FIRST` line in the run's plan (beside its status file, `runPlanPath`) still names it; a name the plan dropped locks nothing. `steps finish --step=build-decision --field=route=continue` refuses (exit 1, no row) a decision file `decisions skip` would refuse. A build code step's `steps finish` runs the repo's `bkit:generate` before the commit: declared (a stale-output hook lets the commit through), undeclared and empty (nothing runs, the hook still exits 8), not a code step, failing (the step still lands with a friction row and `generate: failed`, whatever its verdict), a generated `bkit.workflows` key (exit 13 outside bkit's own repo; in it an added key rides the commit and the row, an edited or removed one and the step's own edit exit 13; a working key the agent's own `bkit:generate` run or a refused finish left rides when `bkit:generate` reproduces it from HEAD's values, else exit 13 with `package.json` as the step wrote it, also after a failed generate; outside it `package.json` is never rewritten), a failed generate's friction row is its own row, not folded into the step's exit-11 row, an unrelated hook refusal (still 8), `--commit=none` (nothing runs). `steps finish --step=build-decision` refuses `route=continue` when git diff shows modified source despite `Source changed: false`. |
 | `commands/workflow/runtime.test.ts` | Unit (fake `gh` on `PATH`) | `bkit runtime detect / row / assert` — see § Runtime detection. |
 | `commands/workflow/repo.test.ts` | Unit (boundary: real temp git repo) | `bkit repo info`: owner / repo from `gh`, else the origin remote; neither → exit 3; detached HEAD → exit 4 unless `--allow-detached`; `behindDev` / `divergedAgo`, null (never a false 0) when `origin/dev` is unknown; `--fetch` failure logged, not fatal; `repoRoot` / `bkit` / `outboxRoot` name the main checkout from a worktree too; `sessionDir` is a new empty `sessions/<utc-time>-<random>/` folder per call, with name-stamped folders older than 7 days pruned; `bkitVersion` / `bkitLatest` / `bkitOutdated` / `bkitAdvisory` from a seeded cache: advisory printed when the pin is older, quiet when current or ahead, null (never an error) on a remembered registry failure or an unpinned repo; `buildPublishRemote` / `buildPublishLocal` printed, with the defaults when `package.json` omits them. |
 | `shared/bkit-latest.test.ts` | Unit (boundary: temp dirs, fake `pnpm` on PATH) | Outdated-bkit check: `compareSemver` numeric order (5.10.0 > 5.9.0) and prerelease order; unpinned and `BKIT_NO_UPDATE_CHECK` skip the registry (`0` does not); one lookup per day, a failed lookup remembered for an hour, corrupt / future-dated cache rewritten, no git dir → no cache; `lookupLatestPublished` null on a pnpm failure, non-version output, or no pnpm. |
@@ -973,9 +974,9 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/tests-base.integration.test.ts` | Integration (real git, real subprocess) | `bkit tests base` and `--diagnose`: local run at the base commit in a worktree, CI evidence at the base sha, pinned recursive nested-report order and numeric values, run mode and install setting; immutable `localEvidence` capture at completion, a complete capture read as recorded with no hash or resolved-path re-check and a capture file shorter than its manifest read as unknown, overlapping executed gates and raw-75 queue-only contenders sharing requested output paths, unambiguous report-replacement isolation, two distinct classes in one file run once, incomplete/legacy/tampered `failedTestsTruncated` unknown handling with preserved formal denominators, over-100-failure captures, same-journal same-log ambiguity and resume/retry boundary separation, producer-backed lock-wait and refusal preservation with runner-entry proof, and exact output provenance for passing-only XML, custom log suffixes, repeated `--out` receipts, `--artifact` tamper under `docs/plans/`, pre-existing source collisions, unsafe files and mid-run mutations. |
 | `commands/workflow/tests.test.ts` | Unit (boundary: real subprocess) | Run-start slop bases stay fixed when local dev advances or merges; debug runs, empty overrides, missing or invalid parents, non-ancestors, no file and mutable refs retain their specified behavior. Closed and superseded runs supply no slop base; a newer active debug run supplies its own start only to a matching debug call. `bkit tests run`: deepest declared gate wins, an empty script is not declared; PASS / FAIL with the log always saved; no gate declared → exit 3; runner could not run → exit 4 (never FAIL); runs at the checkout top; `--tail`; `--changed-since=<sha>` runs `bkit:gate:changed` on the files changed since that commit (the resolved gate whole when it is undeclared; no changed file → PASS row, nothing run; a sha naming no commit → exit 2; a lock wait read from the status file → exit 81, no row; exit 75 with no status file → a gate failure; a deleted file runs the gate on the files that mention it, a failed search runs it whole; `--changed-since=feature-base`; `--since-pass-of` measures from the newest passing run's `tested` snapshot, falling back to `--changed-since`). A `--file` row records its `tested` snapshot and optional `localEvidence` reference (preserving the formal verdict and count when capture is unavailable and leaving the formal `FAIL` row unchanged after a passing diagnostic); a FAIL row records `failedTests` (at most 100, `failedTestsTruncated` when cut); a CI evidence row lists each failed job as `job:{name}`. A passing run of the exact required push gate records a push-gate receipt for HEAD (uncommitted changes inside the min-push paths are tolerated, any other uncommitted change records none), a failing run leaves the `.failed` marker, a lock wait or a gate other than the required push gate records none. `bkit tests plan-check`: the group and task blocks, `DONE WHEN` / `TEST FIRST`, `DEPENDS ON` order, a `Reuse Inventory` `NEW` row per `CREATE` file, a `Supersession Inventory` row per `DELETE`, the matrix header exactly `Test description \| Type \| Target file \| Task` and a row per test-bearing task (a header with a missing, extra or reordered column or no closing pipe, a row without exactly 4 cells or with anything but task numbers in its `Task` cell, an unmapped row, two tasks, an undefined task and a test-bearing task with no row each refused), the caps from `bkit.workflows.tasks`, `packing` of adjacent unticked authored groups whose combined tasks and `TEST FIRST` tests fit within those caps including 0-test tail groups while ignoring groups with a ticked task or an engine-appended title, `--no-packing` skipping `packing` while keeping cap, format, matrix and supersession checks, symbol existence skipped on a ticked task, the change-issue form example accepted. `bkit tests red` / `green`: the named test decides, never the exit code alone; one red row per group run with a state and blob per planned test, a test an earlier row proved red skipped while its file is unchanged; green merges the group's rows per test, prints `verdict` and a `fixable` per gap, an empty `gaps` on a clean plan, and folds a multi-line failure message onto its gap line so a `## ` line never ends the `## Gaps` section. Takeovers: `plan-check` lists `takeovers` (a later task naming an earlier task's test, a suite-path name matched on its last segment); the red records `from` and `taken-over`; green lists `takenOver` with its diff, never a gap or `unproven`. `plan-check --ledger-rows`: a key on the `**Ledger rows:**` line with no row on disk is refused and named, a missing or unfilled line is refused, a plan whose keys all have a decision or deferral row passes, and the line stays unchecked without the flag. |
 | `commands/workflow/tasks.test.ts` | Unit (boundary: real temp git repo for `currency`) | `bkit tasks tick / open / currency`: `tick` marks only the named group tasks, refuses another group's task, a plan with no task blocks, a non-number and a missing file, narrows the group by `--tasks`, reads `--green` gaps only from the report's `## Gaps` section (a task listed only under `## Updated tests` or `## Already landed` is ticked; an empty section ticks every named task; a report with no `## Gaps` heading, or fewer gap lines than its `Gaps: N` header, exits 2 and ticks nothing), treats `--tasks=none` (the verify header's empty form) as nothing to tick, `--decision` ticks only the task each item with an `Accept` or assumed `Accept` row names at the start of its title (`Task {N}`, any case; a title that only mentions a task and a `Fix now` item's task stay open), still refuses an unknown or other-group `--tasks` number, refuses a file with no or another `From`, a `Gate: FAIL` header, or a verify `Group` that is missing or not `--group`, and ticks a `From: holistic` file's accepted tasks in their own groups without `--group` (twice ticks nothing new), leaves every other plan line byte-identical, idempotent on a ticked task; `open` lists each task holding neither a `DONE` nor a `BLOCKED` line and sets `handover` only when one is open; `currency` matches a task on a moved symbol, emits no hunk outside the matched set, judges `{base}...{against}`, exits 0 with no match, refuses a plan with no task blocks; `addTakeoverTasks` output passing `checkPlanText` under default caps after an open tail group or an earlier red-recorded takeover group. |
-| `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=headless`; `--by=owner` with `--answer`, `--fix-task` alone, `--confirm` or `--reject`; `--by=rerun`) on a file no counts row names; headless on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. |
-| `commands/workflow/open-decision.test.ts` | Unit | The decision-file readers: `decisionHeader` reads the header block only, `parseDecisionItems` each item's number, title and answer, `optionAnswer` a letter reply; one reader folds a decision file's `decision-counts` and `decision-answer` rows (the row appended last for a question wins, computed `Status`; a file with no readable question reads `OPEN` with `questions` 0); `openDecision` skips a file `unwrittenPause` reads as never written (`questions` 0, no `decision-counts` row names it, and its `Question` is not `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN`) (an old file with questions stays), so a lower open pause is found as if the file were absent; `gateRerun` true only for an open red-gate pause whose one undecided question is the loop question; `skipProblem` null when all five conditions hold, else the first failing fact |
-| `commands/workflow/loops.test.ts` | Unit | The build fix loops: `loopGateStep` per group for a grouped loop, `fixTestStep` for each fix step (the gate, else the check; debug's diagnose gives `debug-run-tests`), `gatedCheckStep` only for a loop with a gate |
+| `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=headless`; `--by=owner` with `--answer`, `--fix-task` alone, `--confirm` or `--reject`; `--by=rerun`) on a file no counts row names; headless on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. `decisions route` covers every route in `DECISION_ROUTES` (exit 6 for an open or invalid pause, grants once, ticks once, `--rerun`, takeover and missing-commit recovery); `decisions counts` derives `sourceChanged` from git and rejects `--source-changed`; `decisions counts --loop=fix|soak` prints the debug Loop Question with nothing written. |
+| `commands/workflow/open-decision.test.ts` | Unit | The decision-file readers: `decisionHeader` reads the header block only, `parseDecisionItems` each item's number, title and answer, `optionAnswer` a letter reply; one reader folds a decision file's `decision-counts` and `decision-answer` rows (the row appended last for a question wins, computed `Status`; a file with no readable question reads `OPEN` with `questions` 0); `openDecision` skips a file `unwrittenPause` reads as never written (`questions` 0, no `decision-counts` row names it, and its `Question` is not `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN`) (an old file with questions stays), so a lower open pause is found as if the file were absent; `gateRerun` true only for an open red-gate pause whose one undecided question is the loop question; `skipProblem` null when all five conditions hold, else the first failing fact `settledPause`, `isPauseSettled`, `sourceChangedSinceVerify`, `skipProblem` and `gateRerunAtCounts` share one rule across missing `Source changed`, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide and verify Fix now tasks. |
+| `commands/workflow/loops.test.ts` | Unit | The build fix loops: `loopGateStep` per group for a grouped loop, `fixTestStep` for each fix step (the gate, else the check; debug's diagnose gives `debug-run-tests`), `gatedCheckStep` only for a loop with a gate Loop names for `decisions counts --loop` (verify, holistic, tests, fix, soak) come from this table. |
 | `commands/workflow/plan-blocks.test.ts` | Unit (no file-system access) | `parsePlanBlocks`: group and task order, one `TEST FIRST` test per sub-bullet, `DEPENDS ON` bare numbers, CRLF plans read like LF, markers inside a fence ignored, a fence line with an info string, an unclosed fence, the file-only form, a repeated field keeping the first, task-like text outside a block, TASK 0 and GROUP 0, duplicate task numbers, mismatched markers; `reuseInventory`, `outOfScope` and `derivedTestMatrix` read the table under their own heading, never a later section's. |
 | `commands/workflow/challenge.integration.test.ts` | Integration (real `runCommand` with `COMMANDS`, temporary git checkout) | `bkit challenge merge` appends an `out-of-goal` deferral row to `docs/deferrals.jsonl`; the real ledger check accepts it and `ledgers triage` reports it `Exempt`. Two `steps finish` rows drive the round-2 merge to `pause` on a `stuck` trend. |
 | `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, repeats deduped by `path:line`, severity and normalized title, two distinct findings at one line kept, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), the round trend (`stuck` / `worse` → `pause`, `closing` → `fix`, `first-round`, `unknown`, accepted locations dropped, round 3 against the first recorded round, overflow merges), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
@@ -999,7 +1000,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; both runners reject uncommitted feature findings when the inferred start equals HEAD, while explicit flag, bare and inherited bases and clean trees retain the HEAD shortcut. An inferred marker must match the selected base. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktree.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
-| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; both `VERIFY_GAPS` lists titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, the four `status route --require=strategy` sites, each holding `repeatTests` and passing `Repeat tests` to its agent, with the gaps-remediate and failure-diagnose prompts applying `PIVOT` and `FINAL` to `Repeat tests` only, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 7 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to the holistic fix round with a `Holistic gate` Context line, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). |
+| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; both `VERIFY_GAPS` lists titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, the four `status route --require=strategy` sites, each holding `repeatTests` and passing `Repeat tests` to its agent, with the gaps-remediate and failure-diagnose prompts applying `PIVOT` and `FINAL` to `Repeat tests` only, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 7 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to the holistic fix round with a `Holistic gate` Context line, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). Build's Decision Pause delegates routing, grants and ticking to `decisions route` (no prose route table, `decisions skip`, `tasks tick` or `--source-changed`; fewer condition lines than 72 and 76); Debug's Loop Question calls `decisions counts --loop`; Resume reads `verificationRecovery` before any open-decision branch. |
 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | Unit (markdown-invariant) | Local gates in workflows and prompts: a build close push retry that repeats no `workflows close`, no toolchain command inlined, every call site dispatching through a gate install seeds, workflows running gates only through `bkit tests run`, every `tests run`, `bkit tests changed` and `branches push` site (a Context command included) re-run on exit 81, the deepest declared gate tried first; only the migration scan names `origin/dev`; Step 8's group gate and the remediate `Group gate` command testing from `GROUP_BASE` (re-derived first) and `--since-pass-of` the group gate and its fix run, the fix command writing `build-group-gate-{GROUP}-fix` rows; Step 10's holistic gate on every round from `--since-pass-of=build-holistic-gate,build-holistic-gate-fix` with `--changed-since=feature-base`, the `Holistic gate` command writing `build-holistic-gate-fix` rows, the holistic verifier running no tests and taking no `Test base`, the holistic remediate prompt running the `Holistic gate` command until exit 0 and again on exit 81; the soak prompt running the changed-files gate. |
 | `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts` | Unit (real `bash` / `zsh`) | Every fenced shell block in `.bkit/core/workflows/*.md`, placeholders replaced, parses under `bash -n` and `zsh -n` (zsh half skipped when zsh is absent). |
 | `.bkit/core/engine/audits/templates/template-ci-yml.test.ts` | Unit (YAML via the `yaml` devDependency; `tests/fixtures/gh/` stub) | The template `bkit-ci.yml`, placeholders filled, parses as YAML with the capstone needing every other job, passes actionlint (skipped when absent); `bkit runs gate` finds the capstone among the template's job names and refuses when it fails; in both the repo and the template workflow, `Check Capability Register` runs on `pull_request` (no event filter on its step or job `if:`, `pull_request` in `on:`). |
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index ad8a377ea..4b41753bd 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,7 +4,7 @@
     "reason": "1151 Task 6-7: Fix now on a forbids-it item adds the named line; wording in six fix prompts and bkit-build.md"
   },
   "workflows": {
-    "ceiling": 56663,
+    "ceiling": 56117,
     "reason": "1151 Task 6-7: Fix now on a forbids-it item adds the named line; wording in six fix prompts and bkit-build.md"
   }
 }
